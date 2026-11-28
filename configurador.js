(()=>{var ds={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},fs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Kf=0,fu=1,Jf=2;var ks=1,Qf=2,Fr=3,Gi=0,ri=1,Ke=2,Vt=0,Or=1,Gn=2,pu=3,mu=4,$l=5;var Wi=100,ep=101,tp=102,ip=103,np=104,Hs=200,sp=201,rp=202,ap=203,gu=204,xu=205,$a=206,op=207,qa=208,lp=209,cp=210,hp=211,up=212,dp=213,fp=214,ml=0,xr=1,gl=2,_r=3,xl=4,_l=5,vl=6,yl=7,_u=0,pp=1,mp=2,rn=0,Ya=1,Za=2,ja=3,Vs=4,Ka=5,Ja=6,Qa=7,Kh="attached",gp="detached",vu=300,ps=301,Gs=302,Br=303,ql=304,eo=306,Ut=1e3,Mi=1001,ss=1002,Pt=1003,Yl=1004;var Ws=1005;var ft=1006,zr=1007;var Xi=1008;var ui=1009,yu=1010,Mu=1011,kr=1012,Zl=1013,an=1014,di=1015,ut=1016,jl=1017,Kl=1018,ms=1020,bu=35902,Su=35899,wu=1021,Eu=1022,_i=1023,dn=1026,xn=1027,Jl=1028,Ql=1029,gs=1030,ec=1031;var tc=1033,to=33776,io=33777,no=33778,so=33779,ic=35840,nc=35841,sc=35842,rc=35843,ac=36196,oc=37492,lc=37496,cc=37488,hc=37489,ro=37490,uc=37491,dc=37808,fc=37809,pc=37810,mc=37811,gc=37812,xc=37813,_c=37814,vc=37815,yc=37816,Mc=37817,bc=37818,Sc=37819,wc=37820,Ec=37821,Tc=36492,Ac=36494,Rc=36495,Cc=36283,Pc=36284,ao=36285,Ic=36286;var Cs=2300,Ps=2301,dl=2302,Jh=2303,Qh=2400,eu=2401,tu=2402,xp=2500;var Tu=0,oo=1,Hr=2,_p=3200;var lo=0,vp=1,Wn="",it="srgb",si="srgb-linear",pa="linear",at="srgb";var fl=7680;var yp=519,Mp=512,bp=513,Sp=514,Lc=515,wp=516,Ep=517,Dc=518,Tp=519,Au=35044;var Ru="300 es",en=2e3,vr=2001;function h0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function u0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function yr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ap(){let s=yr("canvas");return s.style.display="block",s}var af={},Mr=null;function ma(...s){let e="THREE."+s.shift();Mr?Mr("log",e,...s):console.log(e,...s)}function Rp(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ie(...s){s=Rp(s);let e="THREE."+s.shift();if(Mr)Mr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function ze(...s){s=Rp(s);let e="THREE."+s.shift();if(Mr)Mr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Rs(...s){let e=s.join(" ");e in af||(af[e]=!0,Ie(...s))}function Cp(s,e,t){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Pp={[ml]:xr,[gl]:vl,[xl]:yl,[_r]:_l,[xr]:ml,[vl]:gl,[yl]:xl,[_l]:_r},nn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,e);e.target=null}}},ci=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],of=1234567,ha=Math.PI/180,Is=180/Math.PI;function tn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ci[s&255]+ci[s>>8&255]+ci[s>>16&255]+ci[s>>24&255]+"-"+ci[e&255]+ci[e>>8&255]+"-"+ci[e>>16&15|64]+ci[e>>24&255]+"-"+ci[t&63|128]+ci[t>>8&255]+"-"+ci[t>>16&255]+ci[t>>24&255]+ci[i&255]+ci[i>>8&255]+ci[i>>16&255]+ci[i>>24&255]).toLowerCase()}function Ge(s,e,t){return Math.max(e,Math.min(t,s))}function Cu(s,e){return(s%e+e)%e}function d0(s,e,t,i,n){return i+(s-e)*(n-i)/(t-e)}function f0(s,e,t){return s!==e?(t-s)/(e-s):0}function ua(s,e,t){return(1-t)*s+t*e}function p0(s,e,t,i){return ua(s,e,1-Math.exp(-t*i))}function m0(s,e=1){return e-Math.abs(Cu(s,e*2)-e)}function g0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function x0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function _0(s,e){return s+Math.floor(Math.random()*(e-s+1))}function v0(s,e){return s+Math.random()*(e-s)}function y0(s){return s*(.5-Math.random())}function M0(s){s!==void 0&&(of=s);let e=of+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function b0(s){return s*ha}function S0(s){return s*Is}function w0(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function E0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function T0(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function A0(s,e,t,i,n){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),f=r((i-e)/2),m=a((i-e)/2);switch(n){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*m,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*m,o*c);break;case"ZYZ":s.set(l*m,l*f,o*h,o*c);break;default:Ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Qi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:case Uint8ClampedArray:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function dt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var co={DEG2RAD:ha,RAD2DEG:Is,generateUUID:tn,clamp:Ge,euclideanModulo:Cu,mapLinear:d0,inverseLerp:f0,lerp:ua,damp:p0,pingpong:m0,smoothstep:g0,smootherstep:x0,randInt:_0,randFloat:v0,randFloatSpread:y0,seededRandom:M0,degToRad:b0,radToDeg:S0,isPowerOfTwo:w0,ceilPowerOfTwo:E0,floorPowerOfTwo:T0,setQuaternionFromProperEuler:A0,normalize:dt,denormalize:Qi},Uu=class Uu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ge(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*n+e.x,this.y=r*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Uu.prototype.isVector2=!0;var ne=Uu,Ht=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[a+0],f=r[a+1],m=r[a+2],_=r[a+3];if(u!==_||l!==d||c!==f||h!==m){let g=l*d+c*f+h*m+u*_;g<0&&(d=-d,f=-f,m=-m,_=-_,g=-g);let p=1-o;if(g<.9995){let M=Math.acos(g),v=Math.sin(M);p=Math.sin(p*M)/v,o=Math.sin(o*M)/v,l=l*p+d*o,c=c*p+f*o,h=h*p+m*o,u=u*p+_*o}else{l=l*p+d*o,c=c*p+f*o,h=h*p+m*o,u=u*p+_*o;let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-o*f,e[t+2]=c*m+h*f+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),d=l(i/2),f=l(n/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:Ie("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ge(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Fu=class Fu{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*n,this.y=r[1]*t+r[4]*i+r[7]*n,this.z=r[2]*t+r[5]*i+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*i),h=2*(o*t-r*n),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n,this.y=r[1]*t+r[5]*i+r[9]*n,this.z=r[2]*t+r[6]*i+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return wh.copy(this).projectOnVector(e),this.sub(wh)}reflect(e){return this.sub(wh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ge(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Fu.prototype.isVector3=!0;var C=Fu,wh=new C,lf=new Ht,Ou=class Ou{constructor(e,t,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,c)}set(e,t,i,n,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],_=n[0],g=n[3],p=n[6],M=n[1],v=n[4],x=n[7],b=n[2],w=n[5],T=n[8];return r[0]=a*_+o*M+l*b,r[3]=a*g+o*v+l*w,r[6]=a*p+o*x+l*T,r[1]=c*_+h*M+u*b,r[4]=c*g+h*v+u*w,r[7]=c*p+h*x+u*T,r[2]=d*_+f*M+m*b,r[5]=d*g+f*v+m*w,r[8]=d*p+f*x+m*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,m=t*u+i*d+n*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=u*_,e[1]=(n*c-h*i)*_,e[2]=(o*i-n*a)*_,e[3]=d*_,e[4]=(h*t-n*l)*_,e[5]=(n*r-o*t)*_,e[6]=f*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Rs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Eh.makeScale(e,t)),this}rotate(e){return Rs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Eh.makeRotation(-e)),this}translate(e,t){return Rs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Eh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ou.prototype.isMatrix3=!0;var He=Ou,Eh=new He,cf=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hf=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function R0(){let s={enabled:!0,workingColorSpace:si,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===at&&(n.r=Nn(n.r),n.g=Nn(n.g),n.b=Nn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===at&&(n.r=gr(n.r),n.g=gr(n.g),n.b=gr(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Wn?pa:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,r){return Rs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(n,r)},toWorkingColorSpace:function(n,r){return Rs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(n,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[si]:{primaries:e,whitePoint:i,transfer:pa,toXYZ:cf,fromXYZ:hf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:it},outputColorSpaceConfig:{drawingBufferColorSpace:it}},[it]:{primaries:e,whitePoint:i,transfer:at,toXYZ:cf,fromXYZ:hf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:it}}}),s}var $e=R0();function Nn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function gr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ir,Ml=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ir===void 0&&(ir=yr("canvas")),ir.width=e.width,ir.height=e.height;let n=ir.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=ir}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=yr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Nn(r[a]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Nn(t[i]/255)*255):t[i]=Nn(t[i]);return{data:t,width:e.width,height:e.height}}else return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},C0=0,br=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=tn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Th(n[a].image)):r.push(Th(n[a]))}else r=Th(n);i.url=r}return t||(e.images[this.uuid]=i),i}};function Th(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?Ml.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ie("Texture: Unable to serialize Texture."),{})}var P0=0,Ah=new C,Yt=class s extends nn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,i=Mi,n=Mi,r=ft,a=Xi,o=_i,l=ui,c=s.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=tn(),this.name="",this.source=new br(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ah).x}get height(){return this.source.getSize(Ah).y}get depth(){return this.source.getSize(Ah).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ie(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Ie(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ut:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case ss:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ut:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case ss:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=vu;Yt.DEFAULT_ANISOTROPY=1;var Bu=class Bu{constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,x=(f+1)/2,b=(p+1)/2,w=(h+d)/4,T=(u+_)/4,y=(m+g)/4;return v>x&&v>b?v<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(v),n=w/i,r=T/i):x>b?x<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(x),i=w/n,r=y/n):b<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(b),i=T/r,n=y/r),this.set(i,n,r,t),this}let M=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(u-_)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this.w=Ge(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this.w=Ge(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Bu.prototype.isVector4=!0;var ot=Bu,bl=class extends nn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ft,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t),this.textures=[];let n={width:e,height:t,depth:i.depth},r=new Yt(n),a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ft,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new br(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pt=class extends bl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ga=class extends Yt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sl=class extends Yt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Xl=class Xl{constructor(e,t,i,n,r,a,o,l,c,h,u,d,f,m,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,c,h,u,d,f,m,_,g)}set(e,t,i,n,r,a,o,l,c,h,u,d,f,m,_,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=n,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xl().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,n=1/nr.setFromMatrixColumn(e,0).length(),r=1/nr.setFromMatrixColumn(e,1).length(),a=1/nr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,m=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=c*h,_=c*u;t[0]=d+_*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=c*h,_=c*u;t[0]=d-_*o,t[4]=-a*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,m=o*h,_=o*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,m=o*l,_=o*c;t[0]=l*h,t[4]=_-d*u,t[8]=m*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-_*u}else if(e.order==="XZY"){let d=a*l,f=a*c,m=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=a*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(I0,e,L0)}lookAt(e,t,i){let n=this.elements;return Ci.subVectors(e,t),Ci.lengthSq()===0&&(Ci.z=1),Ci.normalize(),Kn.crossVectors(i,Ci),Kn.lengthSq()===0&&(Math.abs(i.z)===1?Ci.x+=1e-4:Ci.z+=1e-4,Ci.normalize(),Kn.crossVectors(i,Ci)),Kn.normalize(),zo.crossVectors(Ci,Kn),n[0]=Kn.x,n[4]=zo.x,n[8]=Ci.x,n[1]=Kn.y,n[5]=zo.y,n[9]=Ci.y,n[2]=Kn.z,n[6]=zo.z,n[10]=Ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],_=i[6],g=i[10],p=i[14],M=i[3],v=i[7],x=i[11],b=i[15],w=n[0],T=n[4],y=n[8],S=n[12],R=n[1],P=n[5],I=n[9],N=n[13],D=n[2],F=n[6],k=n[10],$=n[14],te=n[3],W=n[7],j=n[11],ie=n[15];return r[0]=a*w+o*R+l*D+c*te,r[4]=a*T+o*P+l*F+c*W,r[8]=a*y+o*I+l*k+c*j,r[12]=a*S+o*N+l*$+c*ie,r[1]=h*w+u*R+d*D+f*te,r[5]=h*T+u*P+d*F+f*W,r[9]=h*y+u*I+d*k+f*j,r[13]=h*S+u*N+d*$+f*ie,r[2]=m*w+_*R+g*D+p*te,r[6]=m*T+_*P+g*F+p*W,r[10]=m*y+_*I+g*k+p*j,r[14]=m*S+_*N+g*$+p*ie,r[3]=M*w+v*R+x*D+b*te,r[7]=M*T+v*P+x*F+b*W,r[11]=M*y+v*I+x*k+b*j,r[15]=M*S+v*N+x*$+b*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],_=e[7],g=e[11],p=e[15],M=l*f-c*d,v=o*f-c*u,x=o*d-l*u,b=a*f-c*h,w=a*d-l*h,T=a*u-o*h;return t*(_*M-g*v+p*x)-i*(m*M-g*b+p*w)+n*(m*v-_*b+p*T)-r*(m*x-_*w+g*T)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],_=e[13],g=e[14],p=e[15],M=t*o-i*a,v=t*l-n*a,x=t*c-r*a,b=i*l-n*o,w=i*c-r*o,T=n*c-r*l,y=h*_-u*m,S=h*g-d*m,R=h*p-f*m,P=u*g-d*_,I=u*p-f*_,N=d*p-f*g,D=M*N-v*I+x*P+b*R-w*S+T*y;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/D;return e[0]=(o*N-l*I+c*P)*F,e[1]=(n*I-i*N-r*P)*F,e[2]=(_*T-g*w+p*b)*F,e[3]=(d*w-u*T-f*b)*F,e[4]=(l*R-a*N-c*S)*F,e[5]=(t*N-n*R+r*S)*F,e[6]=(g*x-m*T-p*v)*F,e[7]=(h*T-d*x+f*v)*F,e[8]=(a*I-o*R+c*y)*F,e[9]=(i*R-t*I-r*y)*F,e[10]=(m*w-_*x+p*M)*F,e[11]=(u*x-h*w-f*M)*F,e[12]=(o*S-a*P-l*y)*F,e[13]=(t*P-i*S+n*y)*F,e[14]=(_*v-m*b-g*M)*F,e[15]=(h*b-u*v+d*M)*F,this}scale(e){let t=this.elements,i=e.x,n=e.y,r=e.z;return t[0]*=i,t[4]*=n,t[8]*=r,t[1]*=i,t[5]*=n,t[9]*=r,t[2]*=i,t[6]*=n,t[10]*=r,t[3]*=i,t[7]*=n,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,r,a){return this.set(1,i,r,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,m=r*u,_=a*h,g=a*u,p=o*u,M=l*c,v=l*h,x=l*u,b=i.x,w=i.y,T=i.z;return n[0]=(1-(_+p))*b,n[1]=(f+x)*b,n[2]=(m-v)*b,n[3]=0,n[4]=(f-x)*w,n[5]=(1-(d+p))*w,n[6]=(g+M)*w,n[7]=0,n[8]=(m+v)*T,n[9]=(g-M)*T,n[10]=(1-(d+_))*T,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=nr.set(n[0],n[1],n[2]).length(),o=nr.set(n[4],n[5],n[6]).length(),l=nr.set(n[8],n[9],n[10]).length();r<0&&(a=-a),ji.copy(this);let c=1/a,h=1/o,u=1/l;return ji.elements[0]*=c,ji.elements[1]*=c,ji.elements[2]*=c,ji.elements[4]*=h,ji.elements[5]*=h,ji.elements[6]*=h,ji.elements[8]*=u,ji.elements[9]*=u,ji.elements[10]*=u,t.setFromRotationMatrix(ji),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,n,r,a,o=en,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-n),d=(t+e)/(t-e),f=(i+n)/(i-n),m,_;if(l)m=r/(a-r),_=a*r/(a-r);else if(o===en)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===vr)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,n,r,a,o=en,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-n),d=-(t+e)/(t-e),f=-(i+n)/(i-n),m,_;if(l)m=1/(a-r),_=a/(a-r);else if(o===en)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===vr)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Xl.prototype.isMatrix4=!0;var Ue=Xl,nr=new C,ji=new Ue,I0=new C(0,0,0),L0=new C(1,1,1),Kn=new C,zo=new C,Ci=new C,uf=new Ue,df=new Ht,Fi=class s{constructor(e=0,t=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(t){case"XYZ":this._y=Math.asin(Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return uf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return df.setFromEuler(this),this.setFromQuaternion(df,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fi.DEFAULT_ORDER="XYZ";var Sr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},D0=0,ff=new C,sr=new Ht,An=new Ue,ko=new C,ta=new C,N0=new C,U0=new Ht,pf=new C(1,0,0),mf=new C(0,1,0),gf=new C(0,0,1),xf={type:"added"},F0={type:"removed"},rr={type:"childadded",child:null},Rh={type:"childremoved",child:null},It=class s extends nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=tn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new C,t=new Fi,i=new Ht,n=new C(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ue},normalMatrix:{value:new He}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.multiply(sr),this}rotateOnWorldAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.premultiply(sr),this}rotateX(e){return this.rotateOnAxis(pf,e)}rotateY(e){return this.rotateOnAxis(mf,e)}rotateZ(e){return this.rotateOnAxis(gf,e)}translateOnAxis(e,t){return ff.copy(e).applyQuaternion(this.quaternion),this.position.add(ff.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pf,e)}translateY(e){return this.translateOnAxis(mf,e)}translateZ(e){return this.translateOnAxis(gf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ko.copy(e):ko.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(ta,ko,this.up):An.lookAt(ko,ta,this.up),this.quaternion.setFromRotationMatrix(An),n&&(An.extractRotation(n.matrixWorld),sr.setFromRotationMatrix(An),this.quaternion.premultiply(sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xf),rr.child=e,this.dispatchEvent(rr),rr.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(F0),Rh.child=e,this.dispatchEvent(Rh),Rh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),An.multiply(e.parent.matrixWorld)),e.applyMatrix4(An),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xf),rr.child=e,this.dispatchEvent(rr),rr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,e,N0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,U0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,n=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*n,r[13]+=i-r[1]*t-r[5]*i-r[9]*n,r[14]+=n-r[2]*t-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));n.material=o}else n.material=r(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};It.DEFAULT_UP=new C(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var rt=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},O0={type:"move"},wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,i),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(O0)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new rt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ip={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},Ho={h:0,s:0,l:0};function Ch(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var oe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=it){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=$e.workingColorSpace){return this.r=e,this.g=t,this.b=i,$e.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=$e.workingColorSpace){if(e=Cu(e,1),t=Ge(t,0,1),i=Ge(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Ch(a,r,e+1/3),this.g=Ch(a,r,e),this.b=Ch(a,r,e-1/3)}return $e.colorSpaceToWorking(this,n),this}setStyle(e,t=it){function i(r){r!==void 0&&parseFloat(r)<1&&Ie("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ie("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ie("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=it){let i=Ip[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ie("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Nn(e.r),this.g=Nn(e.g),this.b=Nn(e.b),this}copyLinearToSRGB(e){return this.r=gr(e.r),this.g=gr(e.g),this.b=gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=it){return $e.workingToColorSpace(hi.copy(this),e),Math.round(Ge(hi.r*255,0,255))*65536+Math.round(Ge(hi.g*255,0,255))*256+Math.round(Ge(hi.b*255,0,255))}getHexString(e=it){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.workingToColorSpace(hi.copy(this),t);let i=hi.r,n=hi.g,r=hi.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=$e.workingColorSpace){return $e.workingToColorSpace(hi.copy(this),t),e.r=hi.r,e.g=hi.g,e.b=hi.b,e}getStyle(e=it){$e.workingToColorSpace(hi.copy(this),e);let t=hi.r,i=hi.g,n=hi.b;return e!==it?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(Jn),this.setHSL(Jn.h+e,Jn.s+t,Jn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Jn),e.getHSL(Ho);let i=ua(Jn.h,Ho.h,t),n=ua(Jn.s,Ho.s,t),r=ua(Jn.l,Ho.l,t);return this.setHSL(i,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*n,this.g=r[1]*t+r[4]*i+r[7]*n,this.b=r[2]*t+r[5]*i+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hi=new oe;oe.NAMES=Ip;var xa=class s{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new oe(e),this.near=t,this.far=i}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},rs=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ki=new C,Rn=new C,Ph=new C,Cn=new C,ar=new C,or=new C,_f=new C,Ih=new C,Lh=new C,Dh=new C,Nh=new ot,Uh=new ot,Fh=new ot,ns=class s{constructor(e=new C,t=new C,i=new C){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),Ki.subVectors(e,t),n.cross(Ki);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(e,t,i,n,r){Ki.subVectors(n,t),Rn.subVectors(i,t),Ph.subVectors(e,t);let a=Ki.dot(Ki),o=Ki.dot(Rn),l=Ki.dot(Ph),c=Rn.dot(Rn),h=Rn.dot(Ph),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Cn)===null?!1:Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(e,t,i,n,r,a,o,l){return this.getBarycoord(e,t,i,n,Cn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Cn.x),l.addScaledVector(a,Cn.y),l.addScaledVector(o,Cn.z),l)}static getInterpolatedAttribute(e,t,i,n,r,a){return Nh.setScalar(0),Uh.setScalar(0),Fh.setScalar(0),Nh.fromBufferAttribute(e,t),Uh.fromBufferAttribute(e,i),Fh.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(Nh,r.x),a.addScaledVector(Uh,r.y),a.addScaledVector(Fh,r.z),a}static isFrontFacing(e,t,i,n){return Ki.subVectors(i,t),Rn.subVectors(e,t),Ki.cross(Rn).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ki.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),Ki.cross(Rn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,r){return s.getInterpolation(e,this.a,this.b,this.c,t,i,n,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,r=this.c,a,o;ar.subVectors(n,i),or.subVectors(r,i),Ih.subVectors(e,i);let l=ar.dot(Ih),c=or.dot(Ih);if(l<=0&&c<=0)return t.copy(i);Lh.subVectors(e,n);let h=ar.dot(Lh),u=or.dot(Lh);if(h>=0&&u<=h)return t.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(ar,a);Dh.subVectors(e,r);let f=ar.dot(Dh),m=or.dot(Dh);if(m>=0&&f<=m)return t.copy(r);let _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(or,o);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return _f.subVectors(r,n),o=(u-h)/(u-h+(f-m)),t.copy(n).addScaledVector(_f,o);let p=1/(g+_+d);return a=_*p,o=d*p,t.copy(i).addScaledVector(ar,a).addScaledVector(or,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ti=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ji.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ji.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ji.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ji):Ji.fromBufferAttribute(r,a),Ji.applyMatrix4(e.matrixWorld),this.expandByPoint(Ji);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Vo.copy(i.boundingBox)),Vo.applyMatrix4(e.matrixWorld),this.union(Vo)}let n=e.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ji),Ji.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ia),Go.subVectors(this.max,ia),lr.subVectors(e.a,ia),cr.subVectors(e.b,ia),hr.subVectors(e.c,ia),Qn.subVectors(cr,lr),es.subVectors(hr,cr),ws.subVectors(lr,hr);let t=[0,-Qn.z,Qn.y,0,-es.z,es.y,0,-ws.z,ws.y,Qn.z,0,-Qn.x,es.z,0,-es.x,ws.z,0,-ws.x,-Qn.y,Qn.x,0,-es.y,es.x,0,-ws.y,ws.x,0];return!Oh(t,lr,cr,hr,Go)||(t=[1,0,0,0,1,0,0,0,1],!Oh(t,lr,cr,hr,Go))?!1:(Wo.crossVectors(Qn,es),t=[Wo.x,Wo.y,Wo.z],Oh(t,lr,cr,hr,Go))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ji).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ji).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Pn=[new C,new C,new C,new C,new C,new C,new C,new C],Ji=new C,Vo=new ti,lr=new C,cr=new C,hr=new C,Qn=new C,es=new C,ws=new C,ia=new C,Go=new C,Wo=new C,Es=new C;function Oh(s,e,t,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Es.fromArray(s,r);let o=n.x*Math.abs(Es.x)+n.y*Math.abs(Es.y)+n.z*Math.abs(Es.z),l=e.dot(Es),c=t.dot(Es),h=i.dot(Es);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Dn=B0();function B0(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,n[l]=-c-1,n[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,n[l]=13,n[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:n,mantissaTable:r,exponentTable:a,offsetTable:o}}function z0(s){Math.abs(s)>65504&&Ie("DataUtils.toHalfFloat(): Value out of range."),s=Ge(s,-65504,65504),Dn.floatView[0]=s;let e=Dn.uint32View[0],t=e>>23&511;return Dn.baseTable[t]+((e&8388607)>>Dn.shiftTable[t])}function k0(s){let e=s>>10;return Dn.uint32View[0]=Dn.mantissaTable[Dn.offsetTable[e]+(s&1023)]+Dn.exponentTable[e],Dn.floatView[0]}var as=class{static toHalfFloat(e){return z0(e)}static fromHalfFloat(e){return k0(e)}},$t=new C,Xo=new ne,H0=0,Ct=class extends nn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:H0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Au,this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Xo.fromBufferAttribute(this,t),Xo.applyMatrix3(e),this.setXY(t,Xo.x,Xo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Qi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=dt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qi(t,this.array)),t}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qi(t,this.array)),t}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qi(t,this.array)),t}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array),n=dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array),n=dt(n,this.array),r=dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var _a=class extends Ct{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var va=class extends Ct{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var de=class extends Ct{constructor(e,t,i){super(new Float32Array(e),t,i)}},V0=new ti,na=new C,Bh=new C,bi=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):V0.setFromPoints(e).getCenter(i);let n=0;for(let r=0,a=e.length;r<a;r++)n=Math.max(n,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;na.subVectors(e,this.center);let t=na.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(na,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(na.copy(e.center).add(Bh)),this.expandByPoint(na.copy(e.center).sub(Bh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},G0=0,Ui=new Ue,zh=new It,ur=new C,Pi=new ti,sa=new ti,ei=new C,Ve=class s extends nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=tn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(h0(e)?va:_a)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new He().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ui.makeRotationFromQuaternion(e),this.applyMatrix4(Ui),this}rotateX(e){return Ui.makeRotationX(e),this.applyMatrix4(Ui),this}rotateY(e){return Ui.makeRotationY(e),this.applyMatrix4(Ui),this}rotateZ(e){return Ui.makeRotationZ(e),this.applyMatrix4(Ui),this}translate(e,t,i){return Ui.makeTranslation(e,t,i),this.applyMatrix4(Ui),this}scale(e,t,i){return Ui.makeScale(e,t,i),this.applyMatrix4(Ui),this}lookAt(e){return zh.lookAt(e),zh.updateMatrix(),this.applyMatrix4(zh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,r=e.length;n<r;n++){let a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new de(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let r=t[i];Pi.setFromBufferAttribute(r),this.morphTargetsRelative?(ei.addVectors(this.boundingBox.min,Pi.min),this.boundingBox.expandByPoint(ei),ei.addVectors(this.boundingBox.max,Pi.max),this.boundingBox.expandByPoint(ei)):(this.boundingBox.expandByPoint(Pi.min),this.boundingBox.expandByPoint(Pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let i=this.boundingSphere.center;if(Pi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];sa.setFromBufferAttribute(o),this.morphTargetsRelative?(ei.addVectors(Pi.min,sa.min),Pi.expandByPoint(ei),ei.addVectors(Pi.max,sa.max),Pi.expandByPoint(ei)):(Pi.expandByPoint(sa.min),Pi.expandByPoint(sa.max))}Pi.getCenter(i);let n=0;for(let r=0,a=e.count;r<a;r++)ei.fromBufferAttribute(e,r),n=Math.max(n,i.distanceToSquared(ei));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ei.fromBufferAttribute(o,c),l&&(ur.fromBufferAttribute(e,c),ei.add(ur)),n=Math.max(n,i.distanceToSquared(ei))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,n=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ct(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let y=0;y<i.count;y++)o[y]=new C,l[y]=new C;let c=new C,h=new C,u=new C,d=new ne,f=new ne,m=new ne,_=new C,g=new C;function p(y,S,R){c.fromBufferAttribute(i,y),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,R),d.fromBufferAttribute(r,y),f.fromBufferAttribute(r,S),m.fromBufferAttribute(r,R),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let P=1/(f.x*m.y-m.x*f.y);isFinite(P)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(P),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(P),o[y].add(_),o[S].add(_),o[R].add(_),l[y].add(g),l[S].add(g),l[R].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let y=0,S=M.length;y<S;++y){let R=M[y],P=R.start,I=R.count;for(let N=P,D=P+I;N<D;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let v=new C,x=new C,b=new C,w=new C;function T(y){b.fromBufferAttribute(n,y),w.copy(b);let S=o[y];v.copy(S),v.sub(b.multiplyScalar(b.dot(S))).normalize(),x.crossVectors(w,S);let P=x.dot(l[y])<0?-1:1;a.setXYZW(y,v.x,v.y,v.z,P)}for(let y=0,S=M.length;y<S;++y){let R=M[y],P=R.start,I=R.count;for(let N=P,D=P+I;N<D;N+=3)T(e.getX(N+0)),T(e.getX(N+1)),T(e.getX(N+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,u=new C;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);n.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)n.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ei.fromBufferAttribute(e,t),ei.normalize(),e.setXYZ(t,ei.x,ei.y,ei.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new Ct(d,h,u)}if(this.index===null)return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(n[l]=h,r=!0)}r&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Er=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Au,this.updateRanges=[],this.version=0,this.uuid=tn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,r=this.stride;n<r;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=tn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=tn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},gi=new C,Tr=class s{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)gi.fromBufferAttribute(this,t),gi.applyMatrix4(e),this.setXYZ(t,gi.x,gi.y,gi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)gi.fromBufferAttribute(this,t),gi.applyNormalMatrix(e),this.setXYZ(t,gi.x,gi.y,gi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)gi.fromBufferAttribute(this,t),gi.transformDirection(e),this.setXYZ(t,gi.x,gi.y,gi.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Qi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=dt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Qi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Qi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Qi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Qi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array),n=dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array),n=dt(n,this.array),r=dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ma("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return new Ct(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ma("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},kh=new C,W0=new C,X0=new He,ni=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=kh.subVectors(i,t).cross(W0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let n=e.delta(kh),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||X0.getNormalMatrix(e),n=this.coplanarPoint(kh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},$0=0,xi=class extends nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=tn(),this.name="",this.type="Material",this.blending=Or,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gu,this.blendDst=xu,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fl,this.stencilZFail=fl,this.stencilZPass=fl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ie(`Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Ie(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=n(e.textures),a=n(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ni().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ne().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ne().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var In=new C,Hh=new C,$o=new C,qo=new C,fn=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,In)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=In.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(In.copy(this.origin).addScaledVector(this.direction,t),In.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Hh.copy(e).add(t).multiplyScalar(.5),$o.copy(t).sub(e).normalize(),qo.copy(this.origin).sub(Hh);let r=e.distanceTo(t)*.5,a=-this.direction.dot($o),o=qo.dot(this.direction),l=-qo.dot($o),c=qo.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Hh).addScaledVector($o,d),f}intersectSphere(e,t){if(e.radius<0)return null;In.subVectors(e.center,this.origin);let i=In.dot(this.direction),n=In.dot(In)-i*i,r=e.radius*e.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,n=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,n=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,In)!==null}intersectTriangle(e,t,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,m=t.x-a.x,_=t.y-a.y,g=t.z-a.z,p=i.x-a.x,M=i.y-a.y,v=i.z-a.z,x=Math.abs(l),b=Math.abs(c),w=Math.abs(h),T,y,S,R,P,I,N,D,F,k,$,te;if(x>=b&&x>=w?(S=l,I=u,F=m,te=p,l>=0?(T=c,y=h,R=d,P=f,N=_,D=g,k=M,$=v):(T=h,y=c,R=f,P=d,N=g,D=_,k=v,$=M)):b>=w?(S=c,I=d,F=_,te=M,c>=0?(T=h,y=l,R=f,P=u,N=g,D=m,k=v,$=p):(T=l,y=h,R=u,P=f,N=m,D=g,k=p,$=v)):(S=h,I=f,F=g,te=v,h>=0?(T=l,y=c,R=u,P=d,N=m,D=_,k=p,$=M):(T=c,y=l,R=d,P=u,N=_,D=m,k=M,$=p)),S===0)return null;let W=T/S,j=y/S,ie=1/S,xe=R-W*I,se=P-j*I,Ce=N-W*F,Te=D-j*F,qe=k-W*te,Y=$-j*te,J=qe*Te-Y*Ce,me=xe*Y-se*qe,Be=Ce*se-Te*xe;if(n){if(J<0||me<0||Be<0)return null}else if((J<0||me<0||Be<0)&&(J>0||me>0||Be>0))return null;let Me=J+me+Be;if(Me===0)return null;let We=ie*(J*I+me*F+Be*te);return(Me>0?We<0:We>0)?null:this.at(We/Me,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zt=class extends xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=_u,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},vf=new Ue,Ts=new fn,Yo=new bi,yf=new C,Zo=new C,jo=new C,Ko=new C,Vh=new C,Jo=new C,Mf=new C,Qo=new C,be=class extends It{constructor(e=new Ve,t=new Zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(r&&o){Jo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Vh.fromBufferAttribute(u,e),a?Jo.addScaledVector(Vh,h):Jo.addScaledVector(Vh.sub(t),h))}t.add(Jo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Yo.copy(i.boundingSphere),Yo.applyMatrix4(r),Ts.copy(e.ray).recast(e.near),!(Yo.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(Yo,yf)===null||Ts.origin.distanceToSquared(yf)>(e.far-e.near)**2))&&(vf.copy(r).invert(),Ts.copy(e.ray).applyMatrix4(vf),!(i.boundingBox!==null&&Ts.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ts)))}_computeIntersections(e,t,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=a[g.materialIndex],M=Math.max(g.start,f.start),v=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let x=M,b=v;x<b;x+=3){let w=o.getX(x),T=o.getX(x+1),y=o.getX(x+2);n=el(this,p,e,i,c,h,u,w,T,y),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=g.materialIndex,t.push(n))}}else{let m=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let M=o.getX(g),v=o.getX(g+1),x=o.getX(g+2);n=el(this,a,e,i,c,h,u,M,v,x),n&&(n.faceIndex=Math.floor(g/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=a[g.materialIndex],M=Math.max(g.start,f.start),v=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let x=M,b=v;x<b;x+=3){let w=x,T=x+1,y=x+2;n=el(this,p,e,i,c,h,u,w,T,y),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=g.materialIndex,t.push(n))}}else{let m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let M=g,v=g+1,x=g+2;n=el(this,a,e,i,c,h,u,M,v,x),n&&(n.faceIndex=Math.floor(g/3),t.push(n))}}}};function q0(s,e,t,i,n,r,a,o){let l;if(e.side===ri?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,e.side===Gi,o),l===null)return null;Qo.copy(o),Qo.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Qo);return c<t.near||c>t.far?null:{distance:c,point:Qo.clone(),object:s}}function el(s,e,t,i,n,r,a,o,l,c){s.getVertexPosition(o,Zo),s.getVertexPosition(l,jo),s.getVertexPosition(c,Ko);let h=q0(s,e,t,i,Zo,jo,Ko,Mf);if(h){let u=new C;ns.getBarycoord(Mf,Zo,jo,Ko,u),n&&(h.uv=ns.getInterpolatedAttribute(n,o,l,c,u,new ne)),r&&(h.uv1=ns.getInterpolatedAttribute(r,o,l,c,u,new ne)),a&&(h.normal=ns.getInterpolatedAttribute(a,o,l,c,u,new C),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new C,materialIndex:0};ns.getNormal(Zo,jo,Ko,d.normal),h.face=d,h.barycoord=u}return h}var ra=new ot,bf=new ot,Sf=new ot,Y0=new ot,wf=new Ue,tl=new C,Gh=new bi,Ef=new Ue,Wh=new fn,ya=class extends be{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Kh,this.bindMatrix=new Ue,this.bindMatrixInverse=new Ue,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ti),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,tl),this.boundingBox.expandByPoint(tl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new bi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,tl),this.boundingSphere.expandByPoint(tl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gh.copy(this.boundingSphere),Gh.applyMatrix4(n),e.ray.intersectsSphere(Gh)!==!1&&(Ef.copy(n).invert(),Wh.copy(e.ray).applyMatrix4(Ef),!(this.boundingBox!==null&&Wh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Wh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ot,t=this.geometry.attributes.skinWeight;for(let i=0,n=t.count;i<n;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Kh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===gp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ie("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,n=this.geometry;bf.fromBufferAttribute(n.attributes.skinIndex,e),Sf.fromBufferAttribute(n.attributes.skinWeight,e),t.isVector4?(ra.copy(t),t.set(0,0,0,0)):(ra.set(...t,1),t.set(0,0,0)),ra.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Sf.getComponent(r);if(a!==0){let o=bf.getComponent(r);wf.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(Y0.copy(ra).applyMatrix4(wf),a)}}return t.isVector4&&(t.w=ra.w),t.applyMatrix4(this.bindMatrixInverse)}},Ar=class extends It{constructor(){super(),this.isBone=!0,this.type="Bone"}},Oi=class extends Yt{constructor(e=null,t=1,i=1,n,r,a,o,l,c=Pt,h=Pt,u,d){super(null,a,o,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Tf=new Ue,Z0=new Ue,Ma=class s{constructor(e=[],t=[]){this.uuid=tn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ie("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Ue)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ue;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Z0;Tf.multiplyMatrices(o,t[r]),Tf.toArray(i,r*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Oi(t,e,e,_i,di);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,n=e.bones.length;i<n;i++){let r=e.bones[i],a=t[r];a===void 0&&(Ie("Skeleton: No bone found with UUID:",r),a=new Ar),this.bones.push(a),this.boneInverses.push(new Ue().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let n=0,r=t.length;n<r;n++){let a=t[n];e.bones.push(a.uuid);let o=i[n];e.boneInverses.push(o.toArray())}return e}},Un=class extends Ct{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},dr=new Ue,Af=new Ue,il=[],Rf=new ti,j0=new Ue,aa=new be,oa=new bi,Fn=class extends be{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Un(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,j0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,dr),Rf.copy(e.boundingBox).applyMatrix4(dr),this.boundingBox.union(Rf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,dr),oa.copy(e.boundingSphere).applyMatrix4(dr),this.boundingSphere.union(oa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(aa.geometry=this.geometry,aa.material=this.material,aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oa.copy(this.boundingSphere),oa.applyMatrix4(i),e.ray.intersectsSphere(oa)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,dr),Af.multiplyMatrices(i,dr),aa.matrixWorld=Af,aa.raycast(e,il);for(let a=0,o=il.length;a<o;a++){let l=il[a];l.instanceId=r,l.object=this,t.push(l)}il.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Un(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Oi(new Float32Array(n*this.count),n,this.count,Jl,di));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},As=new bi,K0=new ne(.5,.5),nl=new C,Rr=class{constructor(e=new ni,t=new ni,i=new ni,n=new ni,r=new ni,a=new ni){this.planes=[e,t,i,n,r,a]}set(e,t,i,n,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=en,i=!1){let n=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],_=r[9],g=r[10],p=r[11],M=r[12],v=r[13],x=r[14],b=r[15];if(n[0].setComponents(c-a,f-h,p-m,b-M).normalize(),n[1].setComponents(c+a,f+h,p+m,b+M).normalize(),n[2].setComponents(c+o,f+u,p+_,b+v).normalize(),n[3].setComponents(c-o,f-u,p-_,b-v).normalize(),i)n[4].setComponents(l,d,g,x).normalize(),n[5].setComponents(c-l,f-d,p-g,b-x).normalize();else if(n[4].setComponents(c-l,f-d,p-g,b-x).normalize(),t===en)n[5].setComponents(c+l,f+d,p+g,b+x).normalize();else if(t===vr)n[5].setComponents(l,d,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(e){As.center.set(0,0,0);let t=K0.distanceTo(e.center);return As.radius=.7071067811865476+t,As.applyMatrix4(e.matrixWorld),this.intersectsSphere(As)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(nl.x=n.normal.x>0?e.max.x:e.min.x,nl.y=n.normal.y>0?e.max.y:e.min.y,nl.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(nl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ls=class extends xi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},wl=new C,El=new C,Cf=new Ue,la=new fn,sl=new bi,Xh=new C,Pf=new C,Ds=class extends It{constructor(e=new Ve,t=new Ls){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let n=1,r=t.count;n<r;n++)wl.fromBufferAttribute(t,n-1),El.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=wl.distanceTo(El);e.setAttribute("lineDistance",new de(i,1))}else Ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),sl.copy(i.boundingSphere),sl.applyMatrix4(n),sl.radius+=r,e.ray.intersectsSphere(sl)===!1)return;Cf.copy(n).invert(),la.copy(e.ray).applyMatrix4(Cf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let _=f,g=m-1;_<g;_+=c){let p=h.getX(_),M=h.getX(_+1),v=rl(this,e,la,l,p,M,_);v&&t.push(v)}if(this.isLineLoop){let _=h.getX(m-1),g=h.getX(f),p=rl(this,e,la,l,_,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let _=f,g=m-1;_<g;_+=c){let p=rl(this,e,la,l,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=rl(this,e,la,l,m-1,f,m-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function rl(s,e,t,i,n,r,a){let o=s.geometry.attributes.position;if(wl.fromBufferAttribute(o,n),El.fromBufferAttribute(o,r),t.distanceSqToSegment(wl,El,Xh,Pf)>i)return;Xh.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Xh);if(!(c<e.near||c>e.far))return{distance:c,point:Pf.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var If=new C,Lf=new C,Cr=class extends Ds{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let n=0,r=t.count;n<r;n+=2)If.fromBufferAttribute(t,n),Lf.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+If.distanceTo(Lf);e.setAttribute("lineDistance",new de(i,1))}else Ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ba=class extends Ds{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Pr=class extends xi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Df=new Ue,iu=new fn,al=new bi,ol=new C,Sa=class extends It{constructor(e=new Ve,t=new Pr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),al.copy(i.boundingSphere),al.applyMatrix4(n),al.radius+=r,e.ray.intersectsSphere(al)===!1)return;Df.copy(n).invert(),iu.copy(e.ray).applyMatrix4(Df);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,_=f;m<_;m++){let g=c.getX(m);ol.fromBufferAttribute(u,g),Nf(ol,g,l,n,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,_=f;m<_;m++)ol.fromBufferAttribute(u,m),Nf(ol,m,l,n,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Nf(s,e,t,i,n,r,a){let o=iu.distanceSqToPoint(s);if(o<t){let l=new C;iu.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var wa=class extends Yt{constructor(e=[],t=ps,i,n,r,a,o,l,c,h){super(e,t,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ii=class extends Yt{constructor(e,t,i,n,r,a,o,l,c){super(e,t,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bi=class extends Yt{constructor(e,t,i=an,n,r,a,o=Pt,l=Pt,c,h=dn,u=1){if(h!==dn&&h!==xn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new br(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Tl=class extends Bi{constructor(e,t=an,i=ps,n,r,a=Pt,o=Pt,l,c=dn){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,n,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ea=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Et=class s extends Ve{constructor(e=1,t=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,n,a,2),m("x","z","y",1,-1,e,i,-t,n,a,3),m("x","y","z",1,-1,e,t,i,n,r,4),m("x","y","z",-1,-1,e,t,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(u,2));function m(_,g,p,M,v,x,b,w,T,y,S){let R=x/T,P=b/y,I=x/2,N=b/2,D=w/2,F=T+1,k=y+1,$=0,te=0,W=new C;for(let j=0;j<k;j++){let ie=j*P-N;for(let xe=0;xe<F;xe++){let se=xe*R-I;W[_]=se*M,W[g]=ie*v,W[p]=D,c.push(W.x,W.y,W.z),W[_]=0,W[g]=0,W[p]=w>0?1:-1,h.push(W.x,W.y,W.z),u.push(xe/T),u.push(1-j/y),$+=1}}for(let j=0;j<y;j++)for(let ie=0;ie<T;ie++){let xe=d+ie+F*j,se=d+ie+F*(j+1),Ce=d+(ie+1)+F*(j+1),Te=d+(ie+1)+F*j;l.push(xe,se,Te),l.push(se,Ce,Te),te+=6}o.addGroup(f,te,S),f+=te,d+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var zi=class s extends Ve{constructor(e=1,t=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new C,h=new ne;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*n;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new de(a,3)),this.setAttribute("normal",new de(o,3)),this.setAttribute("uv",new de(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},pn=class s extends Ve{constructor(e=1,t=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,_=[],g=i/2,p=0;M(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new de(u,3)),this.setAttribute("normal",new de(d,3)),this.setAttribute("uv",new de(f,2));function M(){let x=new C,b=new C,w=0,T=(t-e)/i;for(let y=0;y<=r;y++){let S=[],R=y/r,P=R*(t-e)+e;for(let I=0;I<=n;I++){let N=I/n,D=N*l+o,F=Math.sin(D),k=Math.cos(D);b.x=P*F,b.y=-R*i+g,b.z=P*k,u.push(b.x,b.y,b.z),x.set(F,T,k).normalize(),d.push(x.x,x.y,x.z),f.push(N,1-R),S.push(m++)}_.push(S)}for(let y=0;y<n;y++)for(let S=0;S<r;S++){let R=_[S][y],P=_[S+1][y],I=_[S+1][y+1],N=_[S][y+1];(e>0||S!==0)&&(h.push(R,P,N),w+=3),(t>0||S!==r-1)&&(h.push(P,I,N),w+=3)}c.addGroup(p,w,0),p+=w}function v(x){let b=m,w=new ne,T=new C,y=0,S=x===!0?e:t,R=x===!0?1:-1;for(let I=1;I<=n;I++)u.push(0,g*R,0),d.push(0,R,0),f.push(.5,.5),m++;let P=m;for(let I=0;I<=n;I++){let D=I/n*l+o,F=Math.cos(D),k=Math.sin(D);T.x=S*k,T.y=g*R,T.z=S*F,u.push(T.x,T.y,T.z),d.push(0,R,0),w.x=F*.5+.5,w.y=k*.5*R+.5,f.push(w.x,w.y),m++}for(let I=0;I<n;I++){let N=b+I,D=P+I;x===!0?h.push(D,D+1,N):h.push(D+1,D,N),y+=3}c.addGroup(p,y,x===!0?1:2),p+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ta=class s extends pn{constructor(e=1,t=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Aa=class s extends Ve{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let r=[],a=[];o(n),c(i),h(),this.setAttribute("position",new de(r,3)),this.setAttribute("normal",new de(r.slice(),3)),this.setAttribute("uv",new de(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let v=new C,x=new C,b=new C;for(let w=0;w<t.length;w+=3)f(t[w+0],v),f(t[w+1],x),f(t[w+2],b),l(v,x,b,M)}function l(M,v,x,b){let w=b+1,T=[];for(let y=0;y<=w;y++){T[y]=[];let S=M.clone().lerp(x,y/w),R=v.clone().lerp(x,y/w),P=w-y;for(let I=0;I<=P;I++)I===0&&y===w?T[y][I]=S:T[y][I]=S.clone().lerp(R,I/P)}for(let y=0;y<w;y++)for(let S=0;S<2*(w-y)-1;S++){let R=Math.floor(S/2);S%2===0?(d(T[y][R+1]),d(T[y+1][R]),d(T[y][R])):(d(T[y][R+1]),d(T[y+1][R+1]),d(T[y+1][R]))}}function c(M){let v=new C;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(M),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function h(){let M=new C;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];let x=g(M)/2/Math.PI+.5,b=p(M)/Math.PI+.5;a.push(x,1-b)}m(),u()}function u(){for(let M=0;M<a.length;M+=6){let v=a[M+0],x=a[M+2],b=a[M+4],w=Math.max(v,x,b),T=Math.min(v,x,b);w>.9&&T<.1&&(v<.2&&(a[M+0]+=1),x<.2&&(a[M+2]+=1),b<.2&&(a[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,v){let x=M*3;v.x=e[x+0],v.y=e[x+1],v.z=e[x+2]}function m(){let M=new C,v=new C,x=new C,b=new C,w=new ne,T=new ne,y=new ne;for(let S=0,R=0;S<r.length;S+=9,R+=6){M.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),x.set(r[S+6],r[S+7],r[S+8]),w.set(a[R+0],a[R+1]),T.set(a[R+2],a[R+3]),y.set(a[R+4],a[R+5]),b.copy(M).add(v).add(x).divideScalar(3);let P=g(b);_(w,R+0,M,P),_(T,R+2,v,P),_(y,R+4,x,P)}}function _(M,v,x,b){b<0&&M.x===1&&(a[v]=M.x-1),x.x===0&&x.z===0&&(a[v]=b/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}},Ra=class s extends Aa{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var ki=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ie("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(n),t.push(r),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),n=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);let h=i[n],d=i[n+1]-h,f=(a-h)/d;return(n+f)/(r-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),l=t||(a.isVector2?new ne:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new C,n=[],r=[],a=[],o=new C,l=new Ue;for(let f=0;f<=e;f++){let m=f/e;n[f]=this.getTangentAt(m,new C)}r[0]=new C,a[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(n[f-1],n[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Ge(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(n[f],r[f])}if(t===!0){let f=Math.acos(Ge(r[0].dot(r[e]),-1,1));f/=e,n[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(n[m],f*m)),a[m].crossVectors(n[m],r[m])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ca=class extends ki{constructor(e=0,t=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ne){let i=t,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Al=class extends Ca{constructor(e,t,i,n,r,a){super(e,t,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Pu(){let s=0,e=0,t=0,i=0;function n(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,n(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+i*o}}}var Uf=new C,Ff=new C,$h=new Pu,qh=new Pu,Yh=new Pu,mn=class extends ki{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new C){let i=t,n=this.points,r=n.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%r]:(Ff.subVectors(n[0],n[1]).add(n[0]),c=Ff);let u=n[o%r],d=n[(o+1)%r];if(this.closed||o+2<r?h=n[(o+2)%r]:(Uf.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=Uf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),$h.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,_,g),qh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,_,g),Yh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&($h.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),qh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Yh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set($h.calc(l),qh.calc(l),Yh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new C().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Of(s,e,t,i,n){let r=(i-e)*.5,a=(n-t)*.5,o=s*s,l=s*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*s+t}function J0(s,e){let t=1-s;return t*t*e}function Q0(s,e){return 2*(1-s)*s*e}function eg(s,e){return s*s*e}function da(s,e,t,i){return J0(s,e)+Q0(s,t)+eg(s,i)}function tg(s,e){let t=1-s;return t*t*t*e}function ig(s,e){let t=1-s;return 3*t*t*s*e}function ng(s,e){return 3*(1-s)*s*s*e}function sg(s,e){return s*s*s*e}function fa(s,e,t,i,n){return tg(s,e)+ig(s,t)+ng(s,i)+sg(s,n)}var Rl=class extends ki{constructor(e=new ne,t=new ne,i=new ne,n=new ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new ne){let i=t,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(fa(e,n.x,r.x,a.x,o.x),fa(e,n.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cl=class extends ki{constructor(e=new C,t=new C,i=new C,n=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new C){let i=t,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(fa(e,n.x,r.x,a.x,o.x),fa(e,n.y,r.y,a.y,o.y),fa(e,n.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Pl=class extends ki{constructor(e=new ne,t=new ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ne){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Il=class extends ki{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ll=class extends ki{constructor(e=new ne,t=new ne,i=new ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ne){let i=t,n=this.v0,r=this.v1,a=this.v2;return i.set(da(e,n.x,r.x,a.x),da(e,n.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},os=class extends ki{constructor(e=new C,t=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new C){let i=t,n=this.v0,r=this.v1,a=this.v2;return i.set(da(e,n.x,r.x,a.x),da(e,n.y,r.y,a.y),da(e,n.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dl=class extends ki{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ne){let i=t,n=this.points,r=(n.length-1)*e,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(Of(o,l.x,c.x,h.x,u.x),Of(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new ne().fromArray(n))}return this}},rg=Object.freeze({__proto__:null,ArcCurve:Al,CatmullRomCurve3:mn,CubicBezierCurve:Rl,CubicBezierCurve3:Cl,EllipseCurve:Ca,LineCurve:Pl,LineCurve3:Il,QuadraticBezierCurve:Ll,QuadraticBezierCurve3:os,SplineCurve:Dl});function ag(s,e,t=2){let i=e&&e.length,n=i?e[0]*t:s.length,r=Lp(s,0,n,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=ug(s,e,r,t)),s.length>80*t){o=s[0],l=s[1];let h=o,u=l;for(let d=t;d<n;d+=t){let f=s[d],m=s[d+1];f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Pa(r,a,t,o,l,c,0),a}function Lp(s,e,t,i,n){let r;if(n===bg(s,e,t,i)>0)for(let a=e;a<t;a+=i)r=Bf(a/i|0,s[a],s[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Bf(a/i|0,s[a],s[a+1],r);return r&&Ir(r,r.next)&&(La(r),r=r.next),r}function Ns(s,e){if(!s)return s;e||(e=s);let t=s,i;do if(i=!1,!t.steiner&&(Ir(t,t.next)||Nt(t.prev,t,t.next)===0)){if(La(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Pa(s,e,t,i,n,r,a){if(!s)return;!a&&r&&gg(s,i,n,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?lg(s,i,n,r):og(s)){e.push(l.i,s.i,c.i),La(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=cg(Ns(s),e),Pa(s,e,t,i,n,r,2)):a===2&&hg(s,e,t,i,n,r):Pa(Ns(s),e,t,i,n,r,1);break}}}function og(s){let e=s.prev,t=s,i=s.next;if(Nt(e,t,i)>=0)return!1;let n=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(n,r,a),u=Math.min(o,l,c),d=Math.max(n,r,a),f=Math.max(o,l,c),m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&ca(n,o,r,l,a,c,m.x,m.y)&&Nt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function lg(s,e,t,i){let n=s.prev,r=s,a=s.next;if(Nt(n,r,a)>=0)return!1;let o=n.x,l=r.x,c=a.x,h=n.y,u=r.y,d=a.y,f=Math.min(o,l,c),m=Math.min(h,u,d),_=Math.max(o,l,c),g=Math.max(h,u,d),p=nu(f,m,e,t,i),M=nu(_,g,e,t,i),v=s.prevZ,x=s.nextZ;for(;v&&v.z>=p&&x&&x.z<=M;){if(v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==n&&v!==a&&ca(o,h,l,u,c,d,v.x,v.y)&&Nt(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=f&&x.x<=_&&x.y>=m&&x.y<=g&&x!==n&&x!==a&&ca(o,h,l,u,c,d,x.x,x.y)&&Nt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==n&&v!==a&&ca(o,h,l,u,c,d,v.x,v.y)&&Nt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=M;){if(x.x>=f&&x.x<=_&&x.y>=m&&x.y<=g&&x!==n&&x!==a&&ca(o,h,l,u,c,d,x.x,x.y)&&Nt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function cg(s,e){let t=s;do{let i=t.prev,n=t.next.next;!Ir(i,n)&&Np(i,t,t.next,n)&&Ia(i,n)&&Ia(n,i)&&(e.push(i.i,t.i,n.i),La(t),La(t.next),t=s=n),t=t.next}while(t!==s);return Ns(t)}function hg(s,e,t,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&vg(a,o)){let l=Up(a,o);a=Ns(a,a.next),l=Ns(l,l.next),Pa(a,e,t,i,n,r,0),Pa(l,e,t,i,n,r,0);return}o=o.next}a=a.next}while(a!==s)}function ug(s,e,t,i){let n=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:s.length,c=Lp(s,o,l,i,!1);c===c.next&&(c.steiner=!0),n.push(_g(c))}n.sort(dg);for(let r=0;r<n.length;r++)t=fg(n[r],t);return t}function dg(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(e.next.y-e.y)/(e.next.x-e.x);t=i-n}return t}function fg(s,e){let t=pg(s,e);if(!t)return e;let i=Up(t,s);return Ns(i,i.next),Ns(t,t.next)}function pg(s,e){let t=e,i=s.x,n=s.y,r=-1/0,a;if(Ir(s,t))return t;do{if(Ir(s,t.next))return t.next;if(n<=t.y&&n>=t.next.y&&t.next.y!==t.y){let u=t.x+(n-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Dp(n<c?i:r,n,l,c,n<c?r:i,n,t.x,t.y)){let u=Math.abs(n-t.y)/(i-t.x);Ia(t,s)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&mg(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function mg(s,e){return Nt(s.prev,s,e.prev)<0&&Nt(e.next,s,s.next)<0}function gg(s,e,t,i){let n=s;do n.z===0&&(n.z=nu(n.x,n.y,e,t,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,xg(n)}function xg(s){let e,t=1;do{let i=s,n;s=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=a}r.nextZ=null,t*=2}while(e>1);return s}function nu(s,e,t,i,n){return s=(s-t)*n|0,e=(e-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function _g(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Dp(s,e,t,i,n,r,a,o){return(n-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(n-a)*(i-o)}function ca(s,e,t,i,n,r,a,o){return!(s===a&&e===o)&&Dp(s,e,t,i,n,r,a,o)}function vg(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!yg(s,e)&&(Ia(s,e)&&Ia(e,s)&&Mg(s,e)&&(Nt(s.prev,s,e.prev)||Nt(s,e.prev,e))||Ir(s,e)&&Nt(s.prev,s,s.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Ir(s,e){return s.x===e.x&&s.y===e.y}function Np(s,e,t,i){let n=cl(Nt(s,e,t)),r=cl(Nt(s,e,i)),a=cl(Nt(t,i,s)),o=cl(Nt(t,i,e));return!!(n!==r&&a!==o||n===0&&ll(s,t,e)||r===0&&ll(s,i,e)||a===0&&ll(t,s,i)||o===0&&ll(t,e,i))}function ll(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function cl(s){return s>0?1:s<0?-1:0}function yg(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Np(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Ia(s,e){return Nt(s.prev,s,s.next)<0?Nt(s,e,s.next)>=0&&Nt(s,s.prev,e)>=0:Nt(s,e,s.prev)<0||Nt(s,s.next,e)<0}function Mg(s,e){let t=s,i=!1,n=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&n<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==s);return i}function Up(s,e){let t=su(s.i,s.x,s.y),i=su(e.i,e.x,e.y),n=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=n,n.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Bf(s,e,t,i){let n=su(s,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function La(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function su(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bg(s,e,t,i){let n=0;for(let r=e,a=t-i;r<t;r+=i)n+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return n}var ru=class{static triangulate(e,t,i=2){return ag(e,t,i)}},Lr=class s{static area(e){let t=e.length,i=0;for(let n=t-1,r=0;r<t;n=r++)i+=e[n].x*e[r].y-e[r].x*e[n].y;return i*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let i=[],n=[],r=[];zf(e),kf(i,e);let a=e.length;t.forEach(zf);for(let l=0;l<t.length;l++)n.push(a),a+=t[l].length,kf(i,t[l]);let o=ru.triangulate(i,n);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function zf(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function kf(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Us=class s extends Aa{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Da=class s extends Ve{constructor(e=[new ne(0,-.5),new ne(.5,0),new ne(0,.5)],t=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=Ge(n,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new C,d=new ne,f=new C,m=new C,_=new C,g=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:g=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-g,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:g=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(m)}for(let M=0;M<=t;M++){let v=i+M*h*n,x=Math.sin(v),b=Math.cos(v);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*x,u.y=e[w].y,u.z=e[w].x*b,a.push(u.x,u.y,u.z),d.x=M/t,d.y=w/(e.length-1),o.push(d.x,d.y);let T=l[3*w+0]*x,y=l[3*w+1],S=l[3*w+0]*b;c.push(T,y,S)}}for(let M=0;M<t;M++)for(let v=0;v<e.length-1;v++){let x=v+M*e.length,b=x,w=x+e.length,T=x+e.length+1,y=x+1;r.push(b,w,y),r.push(T,y,w)}this.setIndex(r),this.setAttribute("position",new de(a,3)),this.setAttribute("uv",new de(o,2)),this.setAttribute("normal",new de(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var zt=class s extends Ve{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=e/o,d=t/l,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){let M=p*d-a;for(let v=0;v<c;v++){let x=v*u-r;m.push(x,-M,0),_.push(0,0,1),g.push(v/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let v=M+c*p,x=M+c*(p+1),b=M+1+c*(p+1),w=M+1+c*p;f.push(v,x,w),f.push(x,b,w)}this.setIndex(f),this.setAttribute("position",new de(m,3)),this.setAttribute("normal",new de(_,3)),this.setAttribute("uv",new de(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Na=class s extends Ve{constructor(e=.5,t=1,i=32,n=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/n,f=new C,m=new ne;for(let _=0;_<=n;_++){for(let g=0;g<=i;g++){let p=r+g/i*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let _=0;_<n;_++){let g=_*(i+1);for(let p=0;p<i;p++){let M=p+g,v=M,x=M+i+1,b=M+i+2,w=M+1;o.push(v,x,w),o.push(x,b,w)}}this.setIndex(o),this.setAttribute("position",new de(l,3)),this.setAttribute("normal",new de(c,3)),this.setAttribute("uv",new de(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ls=class s extends Ve{constructor(e=1,t=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new C,d=new C,f=[],m=[],_=[],g=[];for(let p=0;p<=i;p++){let M=[],v=p/i,x=a+v*o,b=e*Math.cos(x),w=Math.sqrt(e*e-b*b),T=0;p===0&&a===0?T=.5/t:p===i&&l===Math.PI&&(T=-.5/t);for(let y=0;y<=t;y++){let S=y/t,R=n+S*r;u.x=-w*Math.cos(R),u.y=b,u.z=w*Math.sin(R),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(S+T,1-v),M.push(c++)}h.push(M)}for(let p=0;p<i;p++)for(let M=0;M<t;M++){let v=h[p][M+1],x=h[p][M],b=h[p+1][M],w=h[p+1][M+1];(p!==0||a>0)&&f.push(v,x,w),(p!==i-1||l<Math.PI)&&f.push(x,b,w)}this.setIndex(f),this.setAttribute("position",new de(m,3)),this.setAttribute("normal",new de(_,3)),this.setAttribute("uv",new de(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Fs=class s extends Ve{constructor(e=1,t=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],u=[],d=new C,f=new C,m=new C;for(let _=0;_<=i;_++){let g=a+_/i*o;for(let p=0;p<=n;p++){let M=p/n*r;f.x=(e+t*Math.cos(g))*Math.cos(M),f.y=(e+t*Math.cos(g))*Math.sin(M),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),d.x=e*Math.cos(M),d.y=e*Math.sin(M),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(p/n),u.push(_/i)}}for(let _=1;_<=i;_++)for(let g=1;g<=n;g++){let p=(n+1)*_+g-1,M=(n+1)*(_-1)+g-1,v=(n+1)*(_-1)+g,x=(n+1)*_+g;l.push(p,M,x),l.push(M,v,x)}this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var cs=class s extends Ve{constructor(e=new os(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new C,l=new C,c=new ne,h=new C,u=[],d=[],f=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new de(u,3)),this.setAttribute("normal",new de(d,3)),this.setAttribute("uv",new de(f,2));function _(){for(let v=0;v<t;v++)g(v);g(r===!1?t:0),M(),p()}function g(v){h=e.getPointAt(v/t,h);let x=a.normals[v],b=a.binormals[v];for(let w=0;w<=n;w++){let T=w/n*Math.PI*2,y=Math.sin(T),S=-Math.cos(T);l.x=S*x.x+y*b.x,l.y=S*x.y+y*b.y,l.z=S*x.z+y*b.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let v=1;v<=t;v++)for(let x=1;x<=n;x++){let b=(n+1)*(v-1)+(x-1),w=(n+1)*v+(x-1),T=(n+1)*v+x,y=(n+1)*(v-1)+x;m.push(b,w,y),m.push(w,T,y)}}function M(){for(let v=0;v<=t;v++)for(let x=0;x<=n;x++)c.x=v/t,c.y=x/n,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new rg[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Xs(s){let e={};for(let t in s){e[t]={};for(let i in s[t]){let n=s[t][i];if(Hf(n))n.isRenderTargetTexture?(Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(Hf(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();e[t][i]=r}else e[t][i]=n.slice();else e[t][i]=n}}return e}function fi(s){let e={};for(let t=0;t<s.length;t++){let i=Xs(s[t]);for(let n in i)e[n]=i[n]}return e}function Hf(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Sg(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Iu(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}var ai={clone:Xs,merge:fi},wg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Eg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,je=class extends xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wg,this.fragmentShader=Eg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xs(e.uniforms),this.uniformsGroups=Sg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new oe().setHex(n.value);break;case"v2":this.uniforms[i].value=new ne().fromArray(n.value);break;case"v3":this.uniforms[i].value=new C().fromArray(n.value);break;case"v4":this.uniforms[i].value=new ot().fromArray(n.value);break;case"m3":this.uniforms[i].value=new He().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Ue().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Dr=class extends je{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ft=class extends xi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lo,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Si=class extends Ft{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ne(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ge(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ua=class extends xi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lo,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var Nl=class extends xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_p,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ul=class extends xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function is(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function pl(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Tg(s){function e(n,r){return s[n]-s[r]}let t=s.length,i=new Array(t);for(let n=0;n!==t;++n)i[n]=n;return i.sort(e),i}function Vf(s,e,t){let i=s.length,n=new s.constructor(i);for(let r=0,a=0;a!==i;++r){let o=t[r]*e;for(let l=0;l!==e;++l)n[a++]=s[o+l]}return n}function Ag(s,e,t,i){let n=1,r=s[0];for(;r!==void 0&&r[i]===void 0;)r=s[n++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[n++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[n++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=s[n++];while(r!==void 0)}var gn=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],r=t[i-1];i:{e:{let a;t:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=t[++i],e<n)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n;for(let a=0;a!==n;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fl=class extends gn{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qh,endingEnd:Qh}}intervalChanged_(e,t,i){let n=this.parameterPositions,r=e-2,a=e+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case eu:r=e,o=2*t-i;break;case tu:r=n.length-2,o=t+n[r]-n[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case eu:a=e,l=2*i-t;break;case tu:a=1,l=i+n[1]-n[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-t)/(n-t),_=m*m,g=_*m,p=-d*g+2*d*_-d*m,M=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*m+1,v=(-1-f)*g+(1.5+f)*_+.5*m,x=f*g-f*_;for(let b=0;b!==o;++b)r[b]=p*a[h+b]+M*a[c+b]+v*a[l+b]+x*a[u+b];return r}},Ol=class extends gn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(n-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Bl=class extends gn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},zl=class extends gn{interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-t)/(n-t),_=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*_+a[l+g]*m;return r}let d=o*2,f=e-1;for(let m=0;m!==o;++m){let _=a[c+m],g=a[l+m],p=f*d+m*2,M=u[p],v=u[p+1],x=e*d+m*2,b=h[x],w=h[x+1],T=Cg(i,t,M,b,n);r[m]=Fp(T,_,v,w,g)}return r}};function Fp(s,e,t,i,n){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*i+s*s*s*n}function Rg(s,e,t,i,n){let r=1-s;return 3*r*r*(t-e)+6*r*s*(i-t)+3*s*s*(n-i)}function Cg(s,e,t,i,n){let r=(s-e)/(n-e);for(let a=0;a<8;a++){let o=Fp(r,e,t,i,n)-s;if(Math.abs(o)<1e-10)break;let l=Rg(r,e,t,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var wi=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=is(t,this.TimeBufferType),this.values=is(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:is(e.times,Array),values:is(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n),pl(e.settings)&&(i.settings={inTangents:is(e.settings.inTangents,Array),outTangents:is(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new zl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Cs:t=this.InterpolantFactoryMethodDiscrete;break;case Ps:t=this.InterpolantFactoryMethodLinear;break;case dl:t=this.InterpolantFactoryMethodSmooth;break;case Jh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ie("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cs;case this.InterpolantFactoryMethodLinear:return Ps;case this.InterpolantFactoryMethodSmooth:return dl;case this.InterpolantFactoryMethodBezier:return Jh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e;pl(this.settings)&&(Gf(this.settings.inTangents,e),Gf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,r=i.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(n!==void 0&&u0(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===dl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(n)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){let _=t[u+m];if(_!==t[d+m]||_!==t[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,pl(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Gf(s,e){for(let t=0,i=s.length;t!==i;t+=2)s[t]*=e}wi.prototype.ValueTypeName="";wi.prototype.TimeBufferType=Float32Array;wi.prototype.ValueBufferType=Float32Array;wi.prototype.DefaultInterpolation=Ps;var On=class extends wi{constructor(e,t,i){super(e,t,i)}};On.prototype.ValueTypeName="bool";On.prototype.ValueBufferType=Array;On.prototype.DefaultInterpolation=Cs;On.prototype.InterpolantFactoryMethodLinear=void 0;On.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends wi{constructor(e,t,i,n){super(e,t,i,n)}};Fa.prototype.ValueTypeName="color";var Bn=class extends wi{constructor(e,t,i,n){super(e,t,i,n)}};Bn.prototype.ValueTypeName="number";var kl=class extends gn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ht.slerpFlat(r,0,a,c-o,a,c,l);return r}},zn=class extends wi{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new kl(this.times,this.values,this.getValueSize(),e)}};zn.prototype.ValueTypeName="quaternion";zn.prototype.InterpolantFactoryMethodSmooth=void 0;var kn=class extends wi{constructor(e,t,i){super(e,t,i)}};kn.prototype.ValueTypeName="string";kn.prototype.ValueBufferType=Array;kn.prototype.DefaultInterpolation=Cs;kn.prototype.InterpolantFactoryMethodLinear=void 0;kn.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends wi{constructor(e,t,i,n){super(e,t,i,n)}};hs.prototype.ValueTypeName="vector";var Oa=class{constructor(e="",t=-1,i=[],n=xp){this.name=e,this.tracks=i,this.duration=t,this.blendMode=n,this.uuid=tn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,n=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(Ig(i[a]).scale(n));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,n={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=i.length;r!==a;++r)t.push(wi.toJSON(i[r]));return n}static CreateFromMorphTargetSequence(e,t,i,n){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=Tg(l);l=Vf(l,1,h),c=Vf(c,1,h),!n&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Bn(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let n=e;i=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<i.length;n++)if(i[n].name===t)return i[n];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let n={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=n[u];d||(n[u]=d=[]),d.push(c)}}let a=[];for(let o in n)a.push(this.CreateFromMorphTargetSequence(o,n[o],t,i));return a}resetDuration(){let e=this.tracks,t=0;for(let i=0,n=e.length;i!==n;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Pg(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Bn;case"vector":case"vector2":case"vector3":case"vector4":return hs;case"color":return Fa;case"quaternion":return zn;case"bool":case"boolean":return On;case"string":return kn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Ig(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Pg(s.type);if(s.times===void 0){let i=[],n=[];Ag(s.keys,i,n,"value"),s.times=i,s.values=n}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),pl(s.settings)&&(t.settings={inTangents:is(s.settings.inTangents,Float32Array),outTangents:is(s.settings.outTangents,Float32Array)}),t}var un={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Wf(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Wf(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Wf(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Hl=class{constructor(e,t,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Op=new Hl,sn=class{constructor(e){this.manager=e!==void 0?e:Op,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,r){i.load(e,n,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};sn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ln={},au=class extends Error{constructor(e,t){super(e),this.response=t}},Os=class extends sn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=un.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ln[e]!==void 0){Ln[e].push({onLoad:t,onProgress:i,onError:n});return}Ln[e]=[],Ln[e].push({onLoad:t,onProgress:i,onError:n});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ie("FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ln[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,_=0,g=new ReadableStream({start(p){M();function M(){u.read().then(({done:v,value:x})=>{if(v)p.close();else{_+=x.byteLength;let b=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:f});for(let w=0,T=h.length;w<T;w++){let y=h[w];y.onProgress&&y.onProgress(b)}p.enqueue(x),M()}},v=>{p.error(v)})}}});return new Response(g)}else throw new au(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{un.add(`file:${e}`,c);let h=Ln[e];delete Ln[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Ln[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ln[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var fr=new WeakMap,Vl=class extends sn{constructor(e){super(e)}load(e,t,i,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=un.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=fr.get(a);u===void 0&&(u=[],fr.set(a,u)),u.push({onLoad:t,onError:n})}return a}let o=yr("img");function l(){h(),t&&t(this);let u=fr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}fr.delete(this),r.manager.itemEnd(e)}function c(u){h(),n&&n(u),un.remove(`image:${e}`);let d=fr.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}fr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),un.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var Ba=class extends sn{constructor(e){super(e)}load(e,t,i,n){let r=this,a=new Oi,o=new Os(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(l){let c;try{c=r.parse(l)}catch(h){n!==void 0?n(h):ze(h);return}r._applyTexData(a,c),t&&t(a,c)},i,n),a}createDataTexture(e){let t=new Oi;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:Mi,e.wrapT=t.wrapT!==void 0?t.wrapT:Mi,e.magFilter=t.magFilter!==void 0?t.magFilter:ft,e.minFilter=t.minFilter!==void 0?t.minFilter:ft,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=Xi),t.mipmapCount===1&&(e.minFilter=ft),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},Hn=class extends sn{constructor(e){super(e)}load(e,t,i,n){let r=new Yt,a=new Vl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,n),r}},Bs=class extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},za=class extends Bs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Zh=new Ue,Xf=new C,$f=new C,Nr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rr,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Xf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xf),$f.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($f),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,n){Zh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Zh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;e.coordinateSystem===vr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Zh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},hl=new C,ul=new Ht,hn=new C,ka=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=en,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(hl,ul,hn),hn.x===1&&hn.y===1&&hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hl,ul,hn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(hl,ul,hn),hn.x===1&&hn.y===1&&hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hl,ul,hn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ts=new C,qf=new ne,Yf=new ne,qt=class extends ka{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Is*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ha*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Is*2*Math.atan(Math.tan(ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ts.x,ts.y).multiplyScalar(-e/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ts.x,ts.y).multiplyScalar(-e/ts.z)}getViewSize(e,t){return this.getViewBounds(e,qf,Yf),t.subVectors(Yf,qf)}setViewOffset(e,t,i,n,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ha*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ou=class extends Nr{constructor(){super(new qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Is*2*e.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||n!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=n,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ha=class extends Bs{constructor(e,t,i=0,n=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.distance=i,this.angle=n,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new ou}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},lu=class extends Nr{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0}},Hi=class extends Bs{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new lu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Vi=class extends ka{constructor(e=-1,t=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},cu=class extends Nr{constructor(){super(new Vi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},us=class extends Bs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new cu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Vn=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var jh=new WeakMap,Va=class extends sn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&Ie("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&Ie("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=un.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{jh.has(a)===!0?(n&&n(jh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return un.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){n&&n(c),jh.set(l,c),un.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});un.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var pr=-90,mr=1,Gl=class extends It{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new qt(pr,mr,e,t);n.layers=this.layers,this.add(n);let r=new qt(pr,mr,e,t);r.layers=this.layers,this.add(r);let a=new qt(pr,mr,e,t);a.layers=this.layers,this.add(a);let o=new qt(pr,mr,e,t);o.layers=this.layers,this.add(o);let l=new qt(pr,mr,e,t);l.layers=this.layers,this.add(l);let c=new qt(pr,mr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===en)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===vr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Wl=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Ga=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Lg.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Lg(){this._document.hidden===!1&&this.reset()}var Lu="\\[\\]\\.:\\/",Dg=new RegExp("["+Lu+"]","g"),Du="[^"+Lu+"]",Ng="[^"+Lu.replace("\\.","")+"]",Ug=/((?:WC+[\/:])*)/.source.replace("WC",Du),Fg=/(WCOD+)?/.source.replace("WCOD",Ng),Og=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Du),Bg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Du),zg=new RegExp("^"+Ug+Fg+Og+Bg+"$"),kg=["material","materials","bones","map"],hu=class{constructor(e,t,i){let n=i||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},yt=class s{constructor(e,t,i){this.path=t,this.parsedPath=i||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,i):new s(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Dg,"")}static parseTrackName(e){let t=zg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);kg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[n];if(a===void 0){let c=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=hu;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var OM=new Float32Array(1);var Zf=new Ue,zs=class{constructor(e,t,i=0,n=1/0){this.ray=new fn(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new Sr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Zf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zf),this}intersectObject(e,t=!0,i=[]){return uu(e,this,i,t),i.sort(jf),i}intersectObjects(e,t=!0,i=[]){for(let n=0,r=e.length;n<r;n++)uu(e[n],this,i,t);return i.sort(jf),i}};function jf(s,e){return s.distance-e.distance}function uu(s,e,t,i){let n=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(n=!1),n===!0&&i===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)uu(r[a],e,t,!0)}}var Ur=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ge(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Ge(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var zu=class zu{constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=n,this}};zu.prototype.isMatrix2=!0;var du=zu;var Wa=class extends Cr{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),n=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new Ve;r.setIndex(new Ct(i,1)),r.setAttribute("position",new de(n,3)),super(r,new Ls({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var Xa=class extends nn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Nu(s,e,t,i){let n=Hg(i);switch(t){case wu:return s*e;case Jl:return s*e/n.components*n.byteLength;case Ql:return s*e/n.components*n.byteLength;case gs:return s*e*2/n.components*n.byteLength;case ec:return s*e*2/n.components*n.byteLength;case Eu:return s*e*3/n.components*n.byteLength;case _i:return s*e*4/n.components*n.byteLength;case tc:return s*e*4/n.components*n.byteLength;case to:case io:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case no:case so:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case nc:case rc:return Math.max(s,16)*Math.max(e,8)/4;case ic:case sc:return Math.max(s,8)*Math.max(e,8)/2;case ac:case oc:case cc:case hc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case lc:case ro:case uc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case dc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case fc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case pc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case mc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case gc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case xc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case _c:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case vc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case yc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case bc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Sc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case wc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ec:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Tc:case Ac:case Rc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Cc:case Pc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ao:case Ic:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hg(s){switch(s){case ui:case yu:return{byteLength:1,components:1};case kr:case Mu:case ut:return{byteLength:2,components:1};case jl:case Kl:return{byteLength:2,components:4};case an:case Zl:case di:return{byteLength:4,components:1};case bu:case Su:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window!="undefined"&&(window.__THREE__?Ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function rm(){let s=null,e=!1,t=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(i=s.requestAnimationFrame(n),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Gg(s){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],_=u[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let _=u[f];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}var Wg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xg=`#ifdef USE_ALPHAHASH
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
#endif`,$g=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jg=`#ifdef USE_AOMAP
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
#endif`,Kg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jg=`#ifdef USE_BATCHING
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
#endif`,Qg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ex=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ix=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nx=`#ifdef USE_IRIDESCENCE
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
#endif`,sx=`#ifdef USE_BUMPMAP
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
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ax=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ox=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,fx=`#define PI 3.141592653589793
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
} // validated`,px=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mx=`vec3 transformedNormal = objectNormal;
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
#endif`,gx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_x=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bx=`#ifdef USE_ENVMAP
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
#endif`,Sx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,wx=`#ifdef USE_ENVMAP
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
#endif`,Ex=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tx=`#ifdef USE_ENVMAP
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
#endif`,Ax=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Px=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ix=`#ifdef USE_GRADIENTMAP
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
}`,Lx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ux=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,Fx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Ox=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,Vx=`uniform sampler2D dfgLUT;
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
	vec3 f0 = material.specularColorBlended;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Gx=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Wx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Xx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$x=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,qx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,e_=`#if defined( USE_POINTS_UV )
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
#endif`,t_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,s_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,r_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a_=`#ifdef USE_MORPHTARGETS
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
#endif`,o_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,c_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,h_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,f_=`#ifdef USE_NORMALMAP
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
#endif`,p_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,m_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,g_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,x_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,__=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,v_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,y_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,M_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,b_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,S_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,w_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,E_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,T_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,A_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,C_=`float getShadowMask() {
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
}`,P_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,I_=`#ifdef USE_SKINNING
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
#endif`,L_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,D_=`#ifdef USE_SKINNING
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
#endif`,N_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,U_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,O_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,B_=`#ifdef USE_TRANSMISSION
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
#endif`,z_=`#ifdef USE_TRANSMISSION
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
#endif`,k_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,W_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,X_=`uniform sampler2D t2D;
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
}`,$_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j_=`#include <common>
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
}`,K_=`#if DEPTH_PACKING == 3200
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
}`,J_=`#define DISTANCE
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
}`,Q_=`#define DISTANCE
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
}`,ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iv=`uniform float scale;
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
}`,nv=`uniform vec3 diffuse;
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
}`,sv=`#include <common>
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
}`,rv=`uniform vec3 diffuse;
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
}`,av=`#define LAMBERT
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
}`,ov=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,lv=`#define MATCAP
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
}`,cv=`#define MATCAP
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
}`,hv=`#define NORMAL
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
}`,uv=`#define NORMAL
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
}`,dv=`#define PHONG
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
}`,fv=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,pv=`#define STANDARD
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
}`,mv=`#define STANDARD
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
}`,gv=`#define TOON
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
}`,xv=`#define TOON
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
}`,_v=`uniform float size;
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
}`,vv=`uniform vec3 diffuse;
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
}`,yv=`#include <common>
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
}`,Mv=`uniform vec3 color;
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
}`,bv=`uniform float rotation;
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
}`,Sv=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:Wg,alphahash_pars_fragment:Xg,alphamap_fragment:$g,alphamap_pars_fragment:qg,alphatest_fragment:Yg,alphatest_pars_fragment:Zg,aomap_fragment:jg,aomap_pars_fragment:Kg,batching_pars_vertex:Jg,batching_vertex:Qg,begin_vertex:ex,beginnormal_vertex:tx,bsdfs:ix,iridescence_fragment:nx,bumpmap_pars_fragment:sx,clipping_planes_fragment:rx,clipping_planes_pars_fragment:ax,clipping_planes_pars_vertex:ox,clipping_planes_vertex:lx,color_fragment:cx,color_pars_fragment:hx,color_pars_vertex:ux,color_vertex:dx,common:fx,cube_uv_reflection_fragment:px,defaultnormal_vertex:mx,displacementmap_pars_vertex:gx,displacementmap_vertex:xx,emissivemap_fragment:_x,emissivemap_pars_fragment:vx,colorspace_fragment:yx,colorspace_pars_fragment:Mx,envmap_fragment:bx,envmap_common_pars_fragment:Sx,envmap_pars_fragment:wx,envmap_pars_vertex:Ex,envmap_physical_pars_fragment:Fx,envmap_vertex:Tx,fog_vertex:Ax,fog_pars_vertex:Rx,fog_fragment:Cx,fog_pars_fragment:Px,gradientmap_pars_fragment:Ix,lightmap_pars_fragment:Lx,lights_lambert_fragment:Dx,lights_lambert_pars_fragment:Nx,lights_pars_begin:Ux,lights_toon_fragment:Ox,lights_toon_pars_fragment:Bx,lights_phong_fragment:zx,lights_phong_pars_fragment:kx,lights_physical_fragment:Hx,lights_physical_pars_fragment:Vx,lights_fragment_begin:Gx,lights_fragment_maps:Wx,lights_fragment_end:Xx,lightprobes_pars_fragment:$x,logdepthbuf_fragment:qx,logdepthbuf_pars_fragment:Yx,logdepthbuf_pars_vertex:Zx,logdepthbuf_vertex:jx,map_fragment:Kx,map_pars_fragment:Jx,map_particle_fragment:Qx,map_particle_pars_fragment:e_,metalnessmap_fragment:t_,metalnessmap_pars_fragment:i_,morphinstance_vertex:n_,morphcolor_vertex:s_,morphnormal_vertex:r_,morphtarget_pars_vertex:a_,morphtarget_vertex:o_,normal_fragment_begin:l_,normal_fragment_maps:c_,normal_pars_fragment:h_,normal_pars_vertex:u_,normal_vertex:d_,normalmap_pars_fragment:f_,clearcoat_normal_fragment_begin:p_,clearcoat_normal_fragment_maps:m_,clearcoat_pars_fragment:g_,iridescence_pars_fragment:x_,opaque_fragment:__,packing:v_,premultiplied_alpha_fragment:y_,project_vertex:M_,dithering_fragment:b_,dithering_pars_fragment:S_,roughnessmap_fragment:w_,roughnessmap_pars_fragment:E_,shadowmap_pars_fragment:T_,shadowmap_pars_vertex:A_,shadowmap_vertex:R_,shadowmask_pars_fragment:C_,skinbase_vertex:P_,skinning_pars_vertex:I_,skinning_vertex:L_,skinnormal_vertex:D_,specularmap_fragment:N_,specularmap_pars_fragment:U_,tonemapping_fragment:F_,tonemapping_pars_fragment:O_,transmission_fragment:B_,transmission_pars_fragment:z_,uv_pars_fragment:k_,uv_pars_vertex:H_,uv_vertex:V_,worldpos_vertex:G_,background_vert:W_,background_frag:X_,backgroundCube_vert:$_,backgroundCube_frag:q_,cube_vert:Y_,cube_frag:Z_,depth_vert:j_,depth_frag:K_,distance_vert:J_,distance_frag:Q_,equirect_vert:ev,equirect_frag:tv,linedashed_vert:iv,linedashed_frag:nv,meshbasic_vert:sv,meshbasic_frag:rv,meshlambert_vert:av,meshlambert_frag:ov,meshmatcap_vert:lv,meshmatcap_frag:cv,meshnormal_vert:hv,meshnormal_frag:uv,meshphong_vert:dv,meshphong_frag:fv,meshphysical_vert:pv,meshphysical_frag:mv,meshtoon_vert:gv,meshtoon_frag:xv,points_vert:_v,points_frag:vv,shadow_vert:yv,shadow_frag:Mv,sprite_vert:bv,sprite_frag:Sv},ge={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new C},probesMax:{value:new C},probesResolution:{value:new C}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},vn={basic:{uniforms:fi([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:fi([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new oe(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:fi([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:fi([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:fi([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new oe(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:fi([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:fi([ge.points,ge.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:fi([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:fi([ge.common,ge.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:fi([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:fi([ge.sprite,ge.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:fi([ge.common,ge.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:fi([ge.lights,ge.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};vn.physical={uniforms:fi([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var Nc={r:0,b:0,g:0},wv=new Ue,am=new He;am.set(-1,0,0,0,1,0,0,0,1);function Ev(s,e,t,i,n,r){let a=new oe(0),o=n===!0?0:1,l,c,h=null,u=0,d=null;function f(M){let v=M.isScene===!0?M.background:null;if(v&&v.isTexture){let x=M.backgroundBlurriness>0;v=e.get(v,x)}return v}function m(M){let v=!1,x=f(M);x===null?g(a,o):x&&x.isColor&&(g(x,1),v=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(M,v){let x=f(v);x&&(x.isCubeTexture||x.mapping===eo)?(c===void 0&&(c=new be(new Et(1,1,1),new je({name:"BackgroundCubeMaterial",uniforms:Xs(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(wv.makeRotationFromEuler(v.backgroundRotation)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(am),c.material.toneMapped=$e.getTransfer(x.colorSpace)!==at,(h!==x||u!==x.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new be(new zt(2,2),new je({name:"BackgroundMaterial",uniforms:Xs(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=$e.getTransfer(x.colorSpace)!==at,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=s.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function g(M,v){M.getRGB(Nc,Iu(s)),t.buffers.color.setClear(Nc.r,Nc.g,Nc.b,v,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),o=v,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,g(a,o)},render:m,addToRenderList:_,dispose:p}}function Tv(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,a=!1;function o(P,I,N,D,F){let k=!1,$=u(P,D,N,I);r!==$&&(r=$,c(r.object)),k=f(P,D,N,F),k&&m(P,D,N,F),F!==null&&e.update(F,s.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,x(P,I,N,D),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return s.createVertexArray()}function c(P){return s.bindVertexArray(P)}function h(P){return s.deleteVertexArray(P)}function u(P,I,N,D){let F=D.wireframe===!0,k=i[I.id];k===void 0&&(k={},i[I.id]=k);let $=P.isInstancedMesh===!0?P.id:0,te=k[$];te===void 0&&(te={},k[$]=te);let W=te[N.id];W===void 0&&(W={},te[N.id]=W);let j=W[F];return j===void 0&&(j=d(l()),W[F]=j),j}function d(P){let I=[],N=[],D=[];for(let F=0;F<t;F++)I[F]=0,N[F]=0,D[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:D,object:P,attributes:{},index:null}}function f(P,I,N,D){let F=r.attributes,k=I.attributes,$=0,te=N.getAttributes();for(let W in te)if(te[W].location>=0){let ie=F[W],xe=k[W];if(xe===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(xe=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(xe=P.instanceColor)),ie===void 0||ie.attribute!==xe||xe&&ie.data!==xe.data)return!0;$++}return r.attributesNum!==$||r.index!==D}function m(P,I,N,D){let F={},k=I.attributes,$=0,te=N.getAttributes();for(let W in te)if(te[W].location>=0){let ie=k[W];ie===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(ie=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(ie=P.instanceColor));let xe={};xe.attribute=ie,ie&&ie.data&&(xe.data=ie.data),F[W]=xe,$++}r.attributes=F,r.attributesNum=$,r.index=D}function _(){let P=r.newAttributes;for(let I=0,N=P.length;I<N;I++)P[I]=0}function g(P){p(P,0)}function p(P,I){let N=r.newAttributes,D=r.enabledAttributes,F=r.attributeDivisors;N[P]=1,D[P]===0&&(s.enableVertexAttribArray(P),D[P]=1),F[P]!==I&&(s.vertexAttribDivisor(P,I),F[P]=I)}function M(){let P=r.newAttributes,I=r.enabledAttributes;for(let N=0,D=I.length;N<D;N++)I[N]!==P[N]&&(s.disableVertexAttribArray(N),I[N]=0)}function v(P,I,N,D,F,k,$){$===!0?s.vertexAttribIPointer(P,I,N,F,k):s.vertexAttribPointer(P,I,N,D,F,k)}function x(P,I,N,D){_();let F=D.attributes,k=N.getAttributes(),$=I.defaultAttributeValues;for(let te in k){let W=k[te];if(W.location>=0){let j=F[te];if(j===void 0&&(te==="instanceMatrix"&&P.instanceMatrix&&(j=P.instanceMatrix),te==="instanceColor"&&P.instanceColor&&(j=P.instanceColor)),j!==void 0){let ie=j.normalized,xe=j.itemSize,se=e.get(j);if(se===void 0)continue;let Ce=se.buffer,Te=se.type,qe=se.bytesPerElement,Y=Te===s.INT||Te===s.UNSIGNED_INT||j.gpuType===Zl;if(j.isInterleavedBufferAttribute){let J=j.data,me=J.stride,Be=j.offset;if(J.isInstancedInterleavedBuffer){for(let Me=0;Me<W.locationSize;Me++)p(W.location+Me,J.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Me=0;Me<W.locationSize;Me++)g(W.location+Me);s.bindBuffer(s.ARRAY_BUFFER,Ce);for(let Me=0;Me<W.locationSize;Me++)v(W.location+Me,xe/W.locationSize,Te,ie,me*qe,(Be+xe/W.locationSize*Me)*qe,Y)}else{if(j.isInstancedBufferAttribute){for(let J=0;J<W.locationSize;J++)p(W.location+J,j.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let J=0;J<W.locationSize;J++)g(W.location+J);s.bindBuffer(s.ARRAY_BUFFER,Ce);for(let J=0;J<W.locationSize;J++)v(W.location+J,xe/W.locationSize,Te,ie,xe*qe,xe/W.locationSize*J*qe,Y)}}else if($!==void 0){let ie=$[te];if(ie!==void 0)switch(ie.length){case 2:s.vertexAttrib2fv(W.location,ie);break;case 3:s.vertexAttrib3fv(W.location,ie);break;case 4:s.vertexAttrib4fv(W.location,ie);break;default:s.vertexAttrib1fv(W.location,ie)}}}}M()}function b(){S();for(let P in i){let I=i[P];for(let N in I){let D=I[N];for(let F in D){let k=D[F];for(let $ in k)h(k[$].object),delete k[$];delete D[F]}}delete i[P]}}function w(P){if(i[P.id]===void 0)return;let I=i[P.id];for(let N in I){let D=I[N];for(let F in D){let k=D[F];for(let $ in k)h(k[$].object),delete k[$];delete D[F]}}delete i[P.id]}function T(P){for(let I in i){let N=i[I];for(let D in N){let F=N[D];if(F[P.id]===void 0)continue;let k=F[P.id];for(let $ in k)h(k[$].object),delete k[$];delete F[P.id]}}}function y(P){for(let I in i){let N=i[I],D=P.isInstancedMesh===!0?P.id:0,F=N[D];if(F!==void 0){for(let k in F){let $=F[k];for(let te in $)h($[te].object),delete $[te];delete F[k]}delete N[D],Object.keys(N).length===0&&delete i[I]}}}function S(){R(),a=!0,r!==n&&(r=n,c(r.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:S,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:g,disableUnusedAttributes:M}}function Av(s,e,t){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Rv(s,e,t,i){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(T){return!(T!==_i&&i.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let y=T===ut&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==ui&&T!==di&&!y&&i.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ie("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&Ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:x,maxSamples:b,samples:w}}function Cv(s){let e=this,t=null,i=0,n=!1,r=!1,a=new ni,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!n||m===null||m.length===0||r&&!g)r?h(null):c();else{let M=r?0:i,v=M*4,x=p.clippingState||null;l.value=x,x=h(m,d,v,f);for(let b=0;b!==v;++b)x[b]=t[b];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,m){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let p=f+_*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,x=f;v!==_;++v,x+=4)a.copy(u[v]).applyMatrix4(M,o),a.normal.toArray(g,x),g[x+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}var Gr=4,Pv=6,Iv=20,Lv=256,ho=new Vi,Bp=new oe,ku=null,Hu=0,Vu=0,Gu=!1,Dv=new C,$s=new C,xs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,n=100,r={}){let{size:a=256,position:o=Dv}=r;ku=this._renderer.getRenderTarget(),Hu=this._renderer.getActiveCubeFace(),Vu=this._renderer.getActiveMipmapLevel(),Gu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,n,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(ku,Hu,Vu),this._renderer.xr.enabled=Gu,e.scissorTest=!1,Vr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ps||e.mapping===Gs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ku=this._renderer.getRenderTarget(),Hu=this._renderer.getActiveCubeFace(),Vu=this._renderer.getActiveMipmapLevel(),Gu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ft,minFilter:ft,generateMipmaps:!1,type:ut,format:_i,colorSpace:si,depthBuffer:!1},n=zp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zp(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Nv(r)),this._blurMaterial=Fv(r,e,t),this._ggxMaterial=Uv(r,e,t)}return n}_compileMaterial(e){let t=new be(new Ve,e);this._renderer.compile(t,ho)}_sceneToCubeUV(e,t,i,n,r){let l=new qt(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Bp),u.toneMapping=rn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(n),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new be(new Et,new Zt({name:"PMREM.Background",side:ri,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,g=_.material,p=!1,M=e.background;M?M.isColor&&(g.color.copy(M),e.background=null,p=!0):(g.color.copy(Bp),p=!0);for(let v=0;v<6;v++){let x=v%3;x===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):x===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));let b=this._cubeSize;Vr(n,x*b,v>2?b:0,b,b),u.setRenderTarget(n),p&&u.render(_,l),u.render(e,l)}u.toneMapping=f,u.autoClear=d,e.background=M}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===ps||e.mapping===Gs;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kp());let r=n?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Vr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,ho)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let n=this._lodMeshes.length;for(let r=1;r<n;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let n=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let l=a.uniforms,c=i/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),d=c*1.25,f=u*d,{_lodMax:m}=this,_=this._sizeLods[i],g=3*_*(i>m-Gr?i-m+Gr:0),p=4*(this._cubeSize-_);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=m-t,Vr(r,g,p,3*_,2*_),n.setRenderTarget(r),n.render(o,ho),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=m-i,Vr(e,g,p,3*_,2*_),n.setRenderTarget(e),n.render(o,ho)}_blur(e,t,i,n){let r=this._pingPongRenderTarget,a=Math.min(n,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,i,a),this._blurPass(r,e,i,i,a)}_blurPass(e,t,i,n,r){let a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[n];l.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-i;let h=this._sizeLods[n],u=3*h*(n>this._lodMax-Gr?n-this._lodMax+Gr:0),d=4*(this._cubeSize-h);Vr(t,u,d,3*h,2*h),a.setRenderTarget(t),a.render(l,ho)}};function Nv(s){let e=[],t=[],i=s,n=s-Gr+1+Pv;for(let r=0;r<n;r++){let a=Math.pow(2,i);e.push(a);let o=1/(a-2),l=-o,c=1+o,h=[l,l,c,l,c,c,l,l,c,c,l,c],u=6,d=6,f=3,m=new Float32Array(f*d*u),_=new Float32Array(f*d*u);for(let p=0;p<u;p++){let M=p%3*2/3-1,v=p>2?0:-1,x=[M,v,0,M+2/3,v,0,M+2/3,v+1,0,M,v,0,M+2/3,v+1,0,M,v+1,0];m.set(x,f*d*p);for(let b=0;b<d;b++){let w=h[b*2]*2-1,T=h[b*2+1]*2-1;p===0?$s.set(1,T,w):p===1?$s.set(-w,1,-T):p===2?$s.set(-w,T,1):p===3?$s.set(-1,T,-w):p===4?$s.set(-w,-1,T):$s.set(w,T,-1),$s.toArray(_,(p*d+b)*f)}}let g=new Ve;g.setAttribute("position",new Ct(m,f)),g.setAttribute("outputDirection",new Ct(_,f)),t.push(new be(g,null)),i>Gr&&i--}return{lodMeshes:t,sizeLods:e}}function zp(s,e,t){let i=new pt(s,e,t);return i.texture.mapping=eo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Vr(s,e,t,i,n){s.viewport.set(e,t,i,n),s.scissor.set(e,t,i,n)}function Uv(s,e,t){return new je({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Lv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Bc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Vt,depthTest:!1,depthWrite:!1})}function Fv(s,e,t){return new je({name:"SphericalGaussianBlur",defines:{SAMPLES:Iv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Bc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Vt,depthTest:!1,depthWrite:!1})}function kp(){return new je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Vt,depthTest:!1,depthWrite:!1})}function Hp(){return new je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vt,depthTest:!1,depthWrite:!1})}function Bc(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Fc=class extends pt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new wa(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Et(5,5,5),r=new je({name:"CubemapFromEquirect",uniforms:Xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ri,blending:Vt});r.uniforms.tEquirect.value=t;let a=new be(n,r),o=t.minFilter;return t.minFilter===Xi&&(t.minFilter=ft),new Gl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(r)}};function Ov(s){let e=new WeakMap,t=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Br||f===ql)if(e.has(d)){let m=e.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let _=new Fc(m.height);return _.fromEquirectangularTexture(s,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture){let f=d.mapping,m=f===Br||f===ql,_=f===ps||f===Gs;if(m||_){let g=t.get(d),p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new xs(s)),g=m?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let M=d.image;return m&&M&&M.height>0||_&&M&&l(M)?(i===null&&(i=new xs(s)),g=m?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===Br?d.mapping=ps:f===ql&&(d.mapping=Gs),d}function l(d){let f=0,m=6;for(let _=0;_<m;_++)d[_]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function Bv(s){let e={};function t(i){if(e[i]!==void 0)return e[i];let n=s.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&Rs("WebGLRenderer: "+i+" extension not supported."),n}}}function zv(s,e,t,i){let n={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete n[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return n[d.id]===!0||(d.addEventListener("dispose",a),n[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)e.update(d[f],s.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,m=u.attributes.position,_=0;if(m===void 0)return;if(f!==null){let M=f.array;_=f.version;for(let v=0,x=M.length;v<x;v+=3){let b=M[v+0],w=M[v+1],T=M[v+2];d.push(b,w,w,T,T,b)}}else{let M=m.array;_=m.version;for(let v=0,x=M.length/3-1;v<x;v+=3){let b=v+0,w=v+1,T=v+2;d.push(b,w,w,T,T,b)}}let g=new(m.count>=65535?va:_a)(d,1);g.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function kv(s,e,t){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(i,d,r,u*a),t.update(d,i,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(i,d,r,u*a,f),t.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let _=0;for(let g=0;g<f;g++)_+=d[g];t.update(_,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Hv(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:ze("WebGLInfo: Unknown draw mode:",a);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function Vv(s,e,t){let i=new WeakMap,n=new ot;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let S=function(){T.dispose(),i.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],v=0;f===!0&&(v=1),m===!0&&(v=2),_===!0&&(v=3);let x=o.attributes.position.count*v,b=1;x>e.maxTextureSize&&(b=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let w=new Float32Array(x*b*4*u),T=new ga(w,x,b,u);T.type=di,T.needsUpdate=!0;let y=v*4;for(let R=0;R<u;R++){let P=g[R],I=p[R],N=M[R],D=x*b*4*R;for(let F=0;F<P.count;F++){let k=F*y;f===!0&&(n.fromBufferAttribute(P,F),w[D+k+0]=n.x,w[D+k+1]=n.y,w[D+k+2]=n.z,w[D+k+3]=0),m===!0&&(n.fromBufferAttribute(I,F),w[D+k+4]=n.x,w[D+k+5]=n.y,w[D+k+6]=n.z,w[D+k+7]=0),_===!0&&(n.fromBufferAttribute(N,F),w[D+k+8]=n.x,w[D+k+9]=n.y,w[D+k+10]=n.z,w[D+k+11]=N.itemSize===4?n.w:1)}}d={count:u,texture:T,size:new ne(x,b)},i.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Gv(s,e,t,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Wv={[Ya]:"LINEAR_TONE_MAPPING",[Za]:"REINHARD_TONE_MAPPING",[ja]:"CINEON_TONE_MAPPING",[Vs]:"ACES_FILMIC_TONE_MAPPING",[Ja]:"AGX_TONE_MAPPING",[Qa]:"NEUTRAL_TONE_MAPPING",[Ka]:"CUSTOM_TONE_MAPPING"};function Xv(s,e,t,i,n,r){let a=new pt(e,t,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new Ve;c.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new de([0,2,0,0,2,0],2));let h=new Dr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new be(c,h),d=new Vi(-1,1,1,-1,0,1),f=null,m=null,_=!1,g,p=null,M=[],v=!1;this.setSize=function(x,b){a.setSize(x,b),o!==null&&o.setSize(x,b),l!==null&&l.setSize(x,b);for(let w=0;w<M.length;w++){let T=M[w];T.setSize&&T.setSize(x,b)}},this.setEffects=function(x){M=x,v=M.length>0&&M[0].isRenderPass===!0;let b=a.width,w=a.height;M.length>0&&o===null&&(o=new pt(b,w,{type:ut,depthBuffer:!1,stencilBuffer:!1}),l=new pt(b,w,{type:ut,depthBuffer:!1,stencilBuffer:!1}));for(let T=0;T<M.length;T++){let y=M[T];y.setSize&&y.setSize(b,w)}},this.begin=function(x,b){if(_||x.toneMapping===rn&&M.length===0)return!1;if(p=b,b!==null){let w=b.width,T=b.height;(a.width!==w||a.height!==T)&&this.setSize(w,T)}return v===!1&&x.setRenderTarget(a),g=x.toneMapping,x.toneMapping=rn,!0},this.hasRenderPass=function(){return v},this.end=function(x,b){x.toneMapping=g,_=!0;let w=a,T=o;for(let y=0;y<M.length;y++){let S=M[y];S.enabled!==!1&&(S.render(x,T,w,b),S.needsSwap!==!1&&(w=T,T=T===o?l:o))}if(f!==x.outputColorSpace||m!==x.toneMapping){f=x.outputColorSpace,m=x.toneMapping,h.defines={},$e.getTransfer(f)===at&&(h.defines.SRGB_TRANSFER="");let y=Wv[m];y&&(h.defines[y]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=w.texture,x.setRenderTarget(p),x.render(u,d),p=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var om=new Yt,$u=new Bi(1,1),lm=new ga,cm=new Sl,hm=new wa,Vp=[],Gp=[],Wp=new Float32Array(16),Xp=new Float32Array(9),$p=new Float32Array(4);function Xr(s,e,t){let i=s[0];if(i<=0||i>0)return s;let n=e*t,r=Vp[n];if(r===void 0&&(r=new Float32Array(n),Vp[n]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function jt(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function Kt(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function zc(s,e){let t=Gp[e];t===void 0&&(t=new Int32Array(e),Gp[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function $v(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function qv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;s.uniform2fv(this.addr,e),Kt(t,e)}}function Yv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;s.uniform3fv(this.addr,e),Kt(t,e)}}function Zv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;s.uniform4fv(this.addr,e),Kt(t,e)}}function jv(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(jt(t,i))return;$p.set(i),s.uniformMatrix2fv(this.addr,!1,$p),Kt(t,i)}}function Kv(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(jt(t,i))return;Xp.set(i),s.uniformMatrix3fv(this.addr,!1,Xp),Kt(t,i)}}function Jv(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(jt(t,i))return;Wp.set(i),s.uniformMatrix4fv(this.addr,!1,Wp),Kt(t,i)}}function Qv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function ey(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;s.uniform2iv(this.addr,e),Kt(t,e)}}function ty(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;s.uniform3iv(this.addr,e),Kt(t,e)}}function iy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;s.uniform4iv(this.addr,e),Kt(t,e)}}function ny(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function sy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;s.uniform2uiv(this.addr,e),Kt(t,e)}}function ry(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;s.uniform3uiv(this.addr,e),Kt(t,e)}}function ay(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;s.uniform4uiv(this.addr,e),Kt(t,e)}}function oy(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?($u.compareFunction=t.isReversedDepthBuffer()?Dc:Lc,r=$u):r=om,t.setTexture2D(e||r,n)}function ly(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||cm,n)}function cy(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||hm,n)}function hy(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||lm,n)}function uy(s){switch(s){case 5126:return $v;case 35664:return qv;case 35665:return Yv;case 35666:return Zv;case 35674:return jv;case 35675:return Kv;case 35676:return Jv;case 5124:case 35670:return Qv;case 35667:case 35671:return ey;case 35668:case 35672:return ty;case 35669:case 35673:return iy;case 5125:return ny;case 36294:return sy;case 36295:return ry;case 36296:return ay;case 35678:case 36198:case 36298:case 36306:case 35682:return oy;case 35679:case 36299:case 36307:return ly;case 35680:case 36300:case 36308:case 36293:return cy;case 36289:case 36303:case 36311:case 36292:return hy}}function dy(s,e){s.uniform1fv(this.addr,e)}function fy(s,e){let t=Xr(e,this.size,2);s.uniform2fv(this.addr,t)}function py(s,e){let t=Xr(e,this.size,3);s.uniform3fv(this.addr,t)}function my(s,e){let t=Xr(e,this.size,4);s.uniform4fv(this.addr,t)}function gy(s,e){let t=Xr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function xy(s,e){let t=Xr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function _y(s,e){let t=Xr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function vy(s,e){s.uniform1iv(this.addr,e)}function yy(s,e){s.uniform2iv(this.addr,e)}function My(s,e){s.uniform3iv(this.addr,e)}function by(s,e){s.uniform4iv(this.addr,e)}function Sy(s,e){s.uniform1uiv(this.addr,e)}function wy(s,e){s.uniform2uiv(this.addr,e)}function Ey(s,e){s.uniform3uiv(this.addr,e)}function Ty(s,e){s.uniform4uiv(this.addr,e)}function Ay(s,e,t){let i=this.cache,n=e.length,r=zc(t,n);jt(i,r)||(s.uniform1iv(this.addr,r),Kt(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=$u:a=om;for(let o=0;o!==n;++o)t.setTexture2D(e[o]||a,r[o])}function Ry(s,e,t){let i=this.cache,n=e.length,r=zc(t,n);jt(i,r)||(s.uniform1iv(this.addr,r),Kt(i,r));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||cm,r[a])}function Cy(s,e,t){let i=this.cache,n=e.length,r=zc(t,n);jt(i,r)||(s.uniform1iv(this.addr,r),Kt(i,r));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||hm,r[a])}function Py(s,e,t){let i=this.cache,n=e.length,r=zc(t,n);jt(i,r)||(s.uniform1iv(this.addr,r),Kt(i,r));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||lm,r[a])}function Iy(s){switch(s){case 5126:return dy;case 35664:return fy;case 35665:return py;case 35666:return my;case 35674:return gy;case 35675:return xy;case 35676:return _y;case 5124:case 35670:return vy;case 35667:case 35671:return yy;case 35668:case 35672:return My;case 35669:case 35673:return by;case 5125:return Sy;case 36294:return wy;case 36295:return Ey;case 36296:return Ty;case 35678:case 36198:case 36298:case 36306:case 35682:return Ay;case 35679:case 36299:case 36307:return Ry;case 35680:case 36300:case 36308:case 36293:return Cy;case 36289:case 36303:case 36311:case 36292:return Py}}var qu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=uy(t.type)}},Yu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Iy(t.type)}},Zu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(e,t[o.id],i)}}},Wu=/(\w+)(\])?(\[|\.)?/g;function qp(s,e){s.seq.push(e),s.map[e.id]=e}function Ly(s,e,t){let i=s.name,n=i.length;for(Wu.lastIndex=0;;){let r=Wu.exec(i),a=Wu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){qp(t,c===void 0?new qu(o,s,e):new Yu(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new Zu(o),qp(t,u)),t=u}}}var Wr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Ly(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(e,t,i,n){let r=this.map[t];r!==void 0&&r.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,r=e.length;n!==r;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function Yp(s,e,t){let i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}var Dy=37297,Ny=0;function Uy(s,e){let t=s.split(`
`),i=[],n=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Zp=new He;function Fy(s){$e._getMatrix(Zp,$e.workingColorSpace,s);let e=`mat3( ${Zp.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(s)){case pa:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return Ie("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function jp(s,e,t){let i=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Uy(s.getShaderSource(e),o)}else return r}function Oy(s,e){let t=Fy(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var By={[Ya]:"Linear",[Za]:"Reinhard",[ja]:"Cineon",[Vs]:"ACESFilmic",[Ja]:"AgX",[Qa]:"Neutral",[Ka]:"Custom"};function zy(s,e){let t=By[e];return t===void 0?(Ie("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Uc=new C;function ky(){$e.getLuminanceCoefficients(Uc);let s=Uc.x.toFixed(4),e=Uc.y.toFixed(4),t=Uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fo).join(`
`)}function Vy(s){let e=[];for(let t in s){let i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Gy(s,e){let t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(e,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function fo(s){return s!==""}function Kp(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Jp(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Wy=/^[ \t]*#include +<([\w\d./]+)>/gm;function ju(s){return s.replace(Wy,$y)}var Xy=new Map;function $y(s,e){let t=Je[e];if(t===void 0){let i=Xy.get(e);if(i!==void 0)t=Je[i],Ie('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return ju(t)}var qy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qp(s){return s.replace(qy,Yy)}function Yy(s,e,t,i){let n="";for(let r=parseInt(e);r<parseInt(t);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function em(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Zy={[ks]:"SHADOWMAP_TYPE_PCF",[Fr]:"SHADOWMAP_TYPE_VSM"};function jy(s){return Zy[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ky={[ps]:"ENVMAP_TYPE_CUBE",[Gs]:"ENVMAP_TYPE_CUBE",[eo]:"ENVMAP_TYPE_CUBE_UV"};function Jy(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":Ky[s.envMapMode]||"ENVMAP_TYPE_CUBE"}var Qy={[Gs]:"ENVMAP_MODE_REFRACTION"};function e1(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Qy[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var t1={[_u]:"ENVMAP_BLENDING_MULTIPLY",[pp]:"ENVMAP_BLENDING_MIX",[mp]:"ENVMAP_BLENDING_ADD"};function i1(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":t1[s.combine]||"ENVMAP_BLENDING_NONE"}function n1(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function s1(s,e,t,i){let n=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=jy(t),c=Jy(t),h=e1(t),u=i1(t),d=n1(t),f=Hy(t),m=Vy(r),_=n.createProgram(),g,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(fo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(fo).join(`
`),p.length>0&&(p+=`
`)):(g=[em(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fo).join(`
`),p=[em(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==rn?"#define TONE_MAPPING":"",t.toneMapping!==rn?Je.tonemapping_pars_fragment:"",t.toneMapping!==rn?zy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,Oy("linearToOutputTexel",t.outputColorSpace),ky(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fo).join(`
`)),a=ju(a),a=Kp(a,t),a=Jp(a,t),o=ju(o),o=Kp(o,t),o=Jp(o,t),a=Qp(a),o=Qp(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Ru?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ru?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=M+g+a,x=M+p+o,b=Yp(n,n.VERTEX_SHADER,v),w=Yp(n,n.FRAGMENT_SHADER,x);n.attachShader(_,b),n.attachShader(_,w),t.index0AttributeName!==void 0?n.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(_,0,"position"),n.linkProgram(_);function T(P){if(s.debug.checkShaderErrors){let I=n.getProgramInfoLog(_)||"",N=n.getShaderInfoLog(b)||"",D=n.getShaderInfoLog(w)||"",F=I.trim(),k=N.trim(),$=D.trim(),te=!0,W=!0;if(n.getProgramParameter(_,n.LINK_STATUS)===!1)if(te=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,_,b,w);else{let j=jp(n,b,"vertex"),ie=jp(n,w,"fragment");ze("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(_,n.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+F+`
`+j+`
`+ie)}else F!==""?Ie("WebGLProgram: Program Info Log:",F):(k===""||$==="")&&(W=!1);W&&(P.diagnostics={runnable:te,programLog:F,vertexShader:{log:k,prefix:g},fragmentShader:{log:$,prefix:p}})}n.deleteShader(b),n.deleteShader(w),y=new Wr(n,_),S=Gy(n,_)}let y;this.getUniforms=function(){return y===void 0&&T(this),y};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=n.getProgramParameter(_,Dy)),R},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ny++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=w,this}var r1=0,Ku=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ju(e),t.set(e,i)),i}},Ju=class{constructor(e){this.id=r1++,this.code=e,this.usedTimes=0}};function a1(s){return s===gs||s===ro||s===ao}function o1(s,e,t,i,n,r){let a=new Sr,o=new Ku,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return l.add(y),y===0?"uv":`uv${y}`}function _(y,S,R,P,I,N){let D=P.fog,F=I.geometry,k=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?P.environment:null,$=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,te=e.get(y.envMap||k,$),W=te&&te.mapping===eo?te.image.height:null,j=f[y.type];y.precision!==null&&(d=i.getMaxPrecision(y.precision),d!==y.precision&&Ie("WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let ie=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,xe=ie!==void 0?ie.length:0,se=0;F.morphAttributes.position!==void 0&&(se=1),F.morphAttributes.normal!==void 0&&(se=2),F.morphAttributes.color!==void 0&&(se=3);let Ce,Te,qe,Y;if(j){let St=vn[j];Ce=St.vertexShader,Te=St.fragmentShader}else{Ce=y.vertexShader,Te=y.fragmentShader;let St=o.getVertexShaderStage(y),ct=o.getFragmentShaderStage(y);o.update(y,St,ct),qe=St.id,Y=ct.id}let J=s.getRenderTarget(),me=s.state.buffers.depth.getReversed(),Be=I.isInstancedMesh===!0,Me=I.isBatchedMesh===!0,We=!!y.map,Dt=!!y.matcap,Xe=!!te,tt=!!y.aoMap,lt=!!y.lightMap,Ye=!!y.bumpMap&&y.wireframe===!1,gt=!!y.normalMap,Bt=!!y.displacementMap,Qt=!!y.emissiveMap,_t=!!y.metalnessMap,Rt=!!y.roughnessMap,O=y.anisotropy>0,Wt=y.clearcoat>0,nt=y.dispersion>0,L=y.retroreflectivity>0,E=y.iridescence>0,z=y.sheen>0,X=y.transmission>0,Z=O&&!!y.anisotropyMap,ae=Wt&&!!y.clearcoatMap,he=Wt&&!!y.clearcoatNormalMap,K=Wt&&!!y.clearcoatRoughnessMap,ee=E&&!!y.iridescenceMap,ue=E&&!!y.iridescenceThicknessMap,Le=z&&!!y.sheenColorMap,ce=z&&!!y.sheenRoughnessMap,le=!!y.specularMap,Ee=!!y.specularColorMap,Ne=!!y.specularIntensityMap,ke=X&&!!y.transmissionMap,B=X&&!!y.thicknessMap,fe=!!y.gradientMap,Q=!!y.alphaMap,pe=y.alphaTest>0,ye=!!y.alphaHash,re=!!y.extensions,Fe=rn;y.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Fe=s.toneMapping);let Pe={shaderID:j,shaderType:y.type,shaderName:y.name,vertexShader:Ce,fragmentShader:Te,defines:y.defines,customVertexShaderID:qe,customFragmentShaderID:Y,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:Me,batchingColor:Me&&I._colorsTexture!==null,instancing:Be,instancingColor:Be&&I.instanceColor!==null,instancingMorph:Be&&I.morphTexture!==null,outputColorSpace:J===null?s.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:$e.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:We,matcap:Dt,envMap:Xe,envMapMode:Xe&&te.mapping,envMapCubeUVHeight:W,aoMap:tt,lightMap:lt,bumpMap:Ye,normalMap:gt,displacementMap:Bt,emissiveMap:Qt,normalMapObjectSpace:gt&&y.normalMapType===vp,normalMapTangentSpace:gt&&y.normalMapType===lo,packedNormalMap:gt&&y.normalMapType===lo&&a1(y.normalMap.format),metalnessMap:_t,roughnessMap:Rt,anisotropy:O,anisotropyMap:Z,clearcoat:Wt,clearcoatMap:ae,clearcoatNormalMap:he,clearcoatRoughnessMap:K,dispersion:nt,retroreflection:L,iridescence:E,iridescenceMap:ee,iridescenceThicknessMap:ue,sheen:z,sheenColorMap:Le,sheenRoughnessMap:ce,specularMap:le,specularColorMap:Ee,specularIntensityMap:Ne,transmission:X,transmissionMap:ke,thicknessMap:B,gradientMap:fe,opaque:y.transparent===!1&&y.blending===Or&&y.alphaToCoverage===!1,alphaMap:Q,alphaTest:pe,alphaHash:ye,combine:y.combine,mapUv:We&&m(y.map.channel),aoMapUv:tt&&m(y.aoMap.channel),lightMapUv:lt&&m(y.lightMap.channel),bumpMapUv:Ye&&m(y.bumpMap.channel),normalMapUv:gt&&m(y.normalMap.channel),displacementMapUv:Bt&&m(y.displacementMap.channel),emissiveMapUv:Qt&&m(y.emissiveMap.channel),metalnessMapUv:_t&&m(y.metalnessMap.channel),roughnessMapUv:Rt&&m(y.roughnessMap.channel),anisotropyMapUv:Z&&m(y.anisotropyMap.channel),clearcoatMapUv:ae&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:he&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&m(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ee&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:ce&&m(y.sheenRoughnessMap.channel),specularMapUv:le&&m(y.specularMap.channel),specularColorMapUv:Ee&&m(y.specularColorMap.channel),specularIntensityMapUv:Ne&&m(y.specularIntensityMap.channel),transmissionMapUv:ke&&m(y.transmissionMap.channel),thicknessMapUv:B&&m(y.thicknessMap.channel),alphaMapUv:Q&&m(y.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(gt||O),vertexNormals:!!F.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(We||Q),fog:!!D,useFog:y.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||F.attributes.normal===void 0&&gt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:me,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:se,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:N.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:Fe,decodeVideoTexture:We&&y.map.isVideoTexture===!0&&$e.getTransfer(y.map.colorSpace)===at,decodeVideoTextureEmissive:Qt&&y.emissiveMap.isVideoTexture===!0&&$e.getTransfer(y.emissiveMap.colorSpace)===at,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ke,flipSided:y.side===ri,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:re&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&y.extensions.multiDraw===!0||Me)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Pe.vertexUv1s=l.has(1),Pe.vertexUv2s=l.has(2),Pe.vertexUv3s=l.has(3),l.clear(),Pe}function g(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)S.push(R),S.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(p(S,y),M(S,y),S.push(s.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function p(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function M(y,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function v(y){let S=f[y.type],R;if(S){let P=vn[S];R=ai.clone(P.uniforms)}else R=y.uniforms;return R}function x(y,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new s1(s,S,y,n),c.push(R),h.set(S,R)),R}function b(y){if(--y.usedTimes===0){let S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function w(y){o.remove(y)}function T(){o.dispose()}return{getParameters:_,getProgramCacheKey:g,getUniforms:v,acquireProgram:x,releaseProgram:b,releaseShaderCache:w,programs:c,dispose:T}}function l1(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:r}}function c1(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function tm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function im(){let s=[],e=0,t=[],i=[],n=[];function r(){e=0,t.length=0,i.length=0,n.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,_,g,p){let M=s[e];return M===void 0?(M={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:p},s[e]=M):(M.id=d.id,M.object=d,M.geometry=f,M.material=m,M.materialVariant=a(d),M.groupOrder=_,M.renderOrder=d.renderOrder,M.z=g,M.group=p),e++,M}function l(d,f,m,_,g,p,M){M.reversedDepth===!0&&(g=-g);let v=o(d,f,m,_,g,p);m.transmission>0?i.push(v):m.transparent===!0?n.push(v):t.push(v)}function c(d,f,m,_,g,p){let M=o(d,f,m,_,g,p);m.transmission>0?i.unshift(M):m.transparent===!0?n.unshift(M):t.unshift(M)}function h(d,f){t.length>1&&t.sort(d||c1),i.length>1&&i.sort(f||tm),n.length>1&&n.sort(f||tm)}function u(){for(let d=e,f=s.length;d<f;d++){let m=s[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function h1(){let s=new WeakMap;function e(i,n){let r=s.get(i),a;return r===void 0?(a=new im,s.set(i,[a])):n>=r.length?(a=new im,r.push(a)):a=r[n],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function u1(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new oe};break;case"SpotLight":t={position:new C,direction:new C,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":t={color:new oe,position:new C,halfWidth:new C,halfHeight:new C};break}return s[e.id]=t,t}}}function d1(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var f1=0;function p1(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function m1(s){let e=new u1,t=d1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new C);let n=new C,r=new Ue,a=new Ue;function o(c){let h=0,u=0,d=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,M=0,v=0,x=0,b=0,w=0,T=0,y=0,S=0,R=0;c.sort(p1);for(let I=0,N=c.length;I<N;I++){let D=c[I],F=D.color,k=D.intensity,$=D.distance,te=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===gs?te=D.shadow.map.texture:te=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=F.r*k,u+=F.g*k,d+=F.b*k;else if(D.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(D.sh.coefficients[W],k);R++}else if(D.isSunLight){let W=e.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let j=D.shadow,ie=t.get(D);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),i.sunShadow[m]=ie,i.sunShadowMap[m]=te;let xe=j.getViewportCount();for(let se=0;se<xe;se++)i.sunShadowMatrix[_+se]=j.getMatrix(se),i.sunShadowCascade[_+se]=j._cascadeData[se];_+=xe,m++}i.sun[f]=W,f++}else if(D.isDirectionalLight){let W=e.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let j=D.shadow,ie=t.get(D);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize=j.mapSize,i.directionalShadow[g]=ie,i.directionalShadowMap[g]=te,i.directionalShadowMatrix[g]=D.shadow.matrix,b++}i.directional[g]=W,g++}else if(D.isSpotLight){let W=e.get(D);W.position.setFromMatrixPosition(D.matrixWorld),W.color.copy(F).multiplyScalar(k),W.distance=$,W.coneCos=Math.cos(D.angle),W.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),W.decay=D.decay,i.spot[M]=W;let j=D.shadow;if(D.map&&(i.spotLightMap[y]=D.map,y++,j.updateMatrices(D),D.castShadow&&S++),i.spotLightMatrix[M]=j.matrix,D.castShadow){let ie=t.get(D);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize=j.mapSize,i.spotShadow[M]=ie,i.spotShadowMap[M]=te,T++}M++}else if(D.isRectAreaLight){let W=e.get(D);W.color.copy(F).multiplyScalar(k),W.halfWidth.set(D.width*.5,0,0),W.halfHeight.set(0,D.height*.5,0),i.rectArea[v]=W,v++}else if(D.isPointLight){let W=e.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),W.distance=D.distance,W.decay=D.decay,D.castShadow){let j=D.shadow,ie=t.get(D);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize=j.mapSize,ie.shadowCameraNear=j.camera.near,ie.shadowCameraFar=j.camera.far,i.pointShadow[p]=ie,i.pointShadowMap[p]=te,i.pointShadowMatrix[p]=D.shadow.matrix,w++}i.point[p]=W,p++}else if(D.isHemisphereLight){let W=e.get(D);W.skyColor.copy(D.color).multiplyScalar(k),W.groundColor.copy(D.groundColor).multiplyScalar(k),i.hemi[x]=W,x++}}v>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let P=i.hash;(P.sunLength!==f||P.directionalLength!==g||P.pointLength!==p||P.spotLength!==M||P.rectAreaLength!==v||P.hemiLength!==x||P.numSunShadows!==m||P.numDirectionalShadows!==b||P.numPointShadows!==w||P.numSpotShadows!==T||P.numSpotMaps!==y||P.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=g,i.spot.length=M,i.rectArea.length=v,i.point.length=p,i.hemi.length=x,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=T,i.spotShadowMap.length=T,i.spotLightMatrix.length=T+y-S,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=R,P.sunLength=f,P.directionalLength=g,P.pointLength=p,P.spotLength=M,P.rectAreaLength=v,P.hemiLength=x,P.numSunShadows=m,P.numDirectionalShadows=b,P.numPointShadows=w,P.numSpotShadows=T,P.numSpotMaps=y,P.numLightProbes=R,i.version=f1++)}function l(c,h){let u=0,d=0,f=0,m=0,_=0,g=0,p=h.matrixWorldInverse;for(let M=0,v=c.length;M<v;M++){let x=c[M];if(x.isSunLight){let b=i.sun[u];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(p),u++}else if(x.isDirectionalLight){let b=i.directional[d];b.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(p),d++}else if(x.isSpotLight){let b=i.spot[m];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(p),m++}else if(x.isRectAreaLight){let b=i.rectArea[_];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(p),a.identity(),r.copy(x.matrixWorld),r.premultiply(p),a.extractRotation(r),b.halfWidth.set(x.width*.5,0,0),b.halfHeight.set(0,x.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),_++}else if(x.isPointLight){let b=i.point[f];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(p),f++}else if(x.isHemisphereLight){let b=i.hemi[g];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:i}}function nm(s){let e=new m1(s),t=[],i=[],n=[];function r(d){u.camera=d,t.length=0,i.length=0,n.length=0}function a(d){t.push(d)}function o(d){i.push(d)}function l(d){n.push(d)}function c(){e.setup(t)}function h(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function g1(s){let e=new WeakMap;function t(n,r=0){let a=e.get(n),o;return a===void 0?(o=new nm(s),e.set(n,[o])):r>=a.length?(o=new nm(s),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var x1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_1=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,v1=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],y1=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],sm=new Ue,uo=new C,Xu=new C;function M1(s,e,t){let i=new Rr,n=new ne,r=new ne,a=new ot,o=new Nl,l=new Ul,c={},h=t.maxTextureSize,u={[Gi]:ri,[ri]:Gi,[Ke]:Ke},d=new je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:x1,fragmentShader:_1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ve;m.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new be(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ks;let p=this.type;this.render=function(w,T,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Qf&&(Ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ks);let S=s.getRenderTarget(),R=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),I=s.state;I.setBlending(Vt),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let N=p!==this.type;N&&T.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(F=>F.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,F=w.length;D<F;D++){let k=w[D],$=k.shadow;if($===void 0){Ie("WebGLShadowMap:",k,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;n.copy($.mapSize);let te=$.getFrameExtents();n.multiply(te),r.copy($.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/te.x),n.x=r.x*te.x,$.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/te.y),n.y=r.y*te.y,$.mapSize.y=r.y));let W=s.state.buffers.depth.getReversed();if($.camera._reversedDepth=W,$.map===null||N===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===Fr){if(k.isPointLight){Ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new pt(n.x,n.y,{format:gs,type:ut,minFilter:ft,magFilter:ft,generateMipmaps:!1}),$.map.texture.name=k.name+".shadowMap",$.map.depthTexture=new Bi(n.x,n.y,di),$.map.depthTexture.name=k.name+".shadowMapDepth",$.map.depthTexture.format=dn,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Pt,$.map.depthTexture.magFilter=Pt}else k.isPointLight?($.map=new Fc(n.x),$.map.depthTexture=new Tl(n.x,an)):($.map=new pt(n.x,n.y),$.map.depthTexture=new Bi(n.x,n.y,an)),$.map.depthTexture.name=k.name+".shadowMap",$.map.depthTexture.format=dn,this.type===ks?($.map.depthTexture.compareFunction=W?Dc:Lc,$.map.depthTexture.minFilter=ft,$.map.depthTexture.magFilter=ft):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Pt,$.map.depthTexture.magFilter=Pt);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==n.x||$.map.height!==n.y)&&$.map.setSize(n.x,n.y);let j=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();k.isPointLight!==!0&&$.updateMatrices(k,y);for(let ie=0;ie<j;ie++){let xe=$.getCamera(ie);if(k.isPointLight){let se=$.camera,Ce=$.matrix,Te=k.distance||se.far;Te!==se.far&&(se.far=Te,se.updateProjectionMatrix()),uo.setFromMatrixPosition(k.matrixWorld),se.position.copy(uo),Xu.copy(se.position),Xu.add(v1[ie]),se.up.copy(y1[ie]),se.lookAt(Xu),se.updateMatrixWorld(),Ce.makeTranslation(-uo.x,-uo.y,-uo.z),sm.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),$._frustum.setFromProjectionMatrix(sm,se.coordinateSystem,se.reversedDepth)}if($.map.isWebGLCubeRenderTarget)s.setRenderTarget($.map,ie),s.clear();else{ie===0&&(s.setRenderTarget($.map),s.clear());let se=$.getViewport(ie);a.set(r.x*se.x,r.y*se.y,r.x*se.z,r.y*se.w),I.viewport(a)}i=$.getFrustum(ie),x(T,y,xe,k,this.type)}$.isPointLightShadow!==!0&&this.type===Fr&&M($,y),$.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(S,R,P)};function M(w,T){let y=e.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new pt(n.x,n.y,{format:gs,type:ut}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(T,null,y,d,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(T,null,y,f,_,null)}function v(w,T,y,S){let R=null,P=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)R=P;else if(R=y.isPointLight===!0?l:o,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let I=R.uuid,N=T.uuid,D=c[I];D===void 0&&(D={},c[I]=D);let F=D[N];F===void 0&&(F=R.clone(),D[N]=F,T.addEventListener("dispose",b)),R=F}if(R.visible=T.visible,R.wireframe=T.wireframe,S===Fr?R.side=T.shadowSide!==null?T.shadowSide:T.side:R.side=T.shadowSide!==null?T.shadowSide:u[T.side],R.alphaMap=T.alphaMap,R.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,R.map=T.map,R.clipShadows=T.clipShadows,R.clippingPlanes=T.clippingPlanes,R.clipIntersection=T.clipIntersection,R.displacementMap=T.displacementMap,R.displacementScale=T.displacementScale,R.displacementBias=T.displacementBias,R.wireframeLinewidth=T.wireframeLinewidth,R.linewidth=T.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let I=s.properties.get(R);I.light=y}return R}function x(w,T,y,S,R){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&R===Fr)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);let N=e.update(w),D=w.material;if(Array.isArray(D)){let F=N.groups;for(let k=0,$=F.length;k<$;k++){let te=F[k],W=D[te.materialIndex];if(W&&W.visible){let j=v(w,W,S,R);w.onBeforeShadow(s,w,T,y,N,j,te),s.renderBufferDirect(y,null,N,j,w,te),w.onAfterShadow(s,w,T,y,N,j,te)}}}else if(D.visible){let F=v(w,D,S,R);w.onBeforeShadow(s,w,T,y,N,F,null),s.renderBufferDirect(y,null,N,F,w,null),w.onAfterShadow(s,w,T,y,N,F,null)}}let I=w.children;for(let N=0,D=I.length;N<D;N++)x(I[N],T,y,S,R)}function b(w){w.target.removeEventListener("dispose",b);for(let y in c){let S=c[y],R=w.target.uuid;R in S&&(S[R].dispose(),delete S[R])}}}function b1(s,e){function t(){let B=!1,fe=new ot,Q=null,pe=new ot(0,0,0,0);return{setMask:function(ye){Q!==ye&&!B&&(s.colorMask(ye,ye,ye,ye),Q=ye)},setLocked:function(ye){B=ye},setClear:function(ye,re,Fe,Pe,St){St===!0&&(ye*=Pe,re*=Pe,Fe*=Pe),fe.set(ye,re,Fe,Pe),pe.equals(fe)===!1&&(s.clearColor(ye,re,Fe,Pe),pe.copy(fe))},reset:function(){B=!1,Q=null,pe.set(-1,0,0,0)}}}function i(){let B=!1,fe=!1,Q=null,pe=null,ye=null;return{setReversed:function(re){if(fe!==re){let Fe=e.get("EXT_clip_control");re?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),fe=re;let Pe=ye;ye=null,this.setClear(Pe)}},getReversed:function(){return fe},setTest:function(re){re?J(s.DEPTH_TEST):me(s.DEPTH_TEST)},setMask:function(re){Q!==re&&!B&&(s.depthMask(re),Q=re)},setFunc:function(re){if(fe&&(re=Pp[re]),pe!==re){switch(re){case ml:s.depthFunc(s.NEVER);break;case xr:s.depthFunc(s.ALWAYS);break;case gl:s.depthFunc(s.LESS);break;case _r:s.depthFunc(s.LEQUAL);break;case xl:s.depthFunc(s.EQUAL);break;case _l:s.depthFunc(s.GEQUAL);break;case vl:s.depthFunc(s.GREATER);break;case yl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pe=re}},setLocked:function(re){B=re},setClear:function(re){ye!==re&&(ye=re,fe&&(re=1-re),s.clearDepth(re))},reset:function(){B=!1,Q=null,pe=null,ye=null,fe=!1}}}function n(){let B=!1,fe=null,Q=null,pe=null,ye=null,re=null,Fe=null,Pe=null,St=null;return{setTest:function(ct){B||(ct?J(s.STENCIL_TEST):me(s.STENCIL_TEST))},setMask:function(ct){fe!==ct&&!B&&(s.stencilMask(ct),fe=ct)},setFunc:function(ct,Zi,ln){(Q!==ct||pe!==Zi||ye!==ln)&&(s.stencilFunc(ct,Zi,ln),Q=ct,pe=Zi,ye=ln)},setOp:function(ct,Zi,ln){(re!==ct||Fe!==Zi||Pe!==ln)&&(s.stencilOp(ct,Zi,ln),re=ct,Fe=Zi,Pe=ln)},setLocked:function(ct){B=ct},setClear:function(ct){St!==ct&&(s.clearStencil(ct),St=ct)},reset:function(){B=!1,fe=null,Q=null,pe=null,ye=null,re=null,Fe=null,Pe=null,St=null}}}let r=new t,a=new i,o=new n,l=new WeakMap,c=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],_=null,g=!1,p=null,M=null,v=null,x=null,b=null,w=null,T=null,y=new oe(0,0,0),S=0,R=!1,P=null,I=null,N=null,D=null,F=null,k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,te=0,W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(W)[1]),$=te>=1):W.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),$=te>=2);let j=null,ie={},xe=s.getParameter(s.SCISSOR_BOX),se=s.getParameter(s.VIEWPORT),Ce=new ot().fromArray(xe),Te=new ot().fromArray(se);function qe(B,fe,Q,pe){let ye=new Uint8Array(4),re=s.createTexture();s.bindTexture(B,re),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Fe=0;Fe<Q;Fe++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(fe,0,s.RGBA,1,1,pe,0,s.RGBA,s.UNSIGNED_BYTE,ye):s.texImage2D(fe+Fe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ye);return re}let Y={};Y[s.TEXTURE_2D]=qe(s.TEXTURE_2D,s.TEXTURE_2D,1),Y[s.TEXTURE_CUBE_MAP]=qe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[s.TEXTURE_2D_ARRAY]=qe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Y[s.TEXTURE_3D]=qe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(s.DEPTH_TEST),a.setFunc(_r),Ye(!1),gt(fu),J(s.CULL_FACE),tt(Vt);function J(B){h[B]!==!0&&(s.enable(B),h[B]=!0)}function me(B){h[B]!==!1&&(s.disable(B),h[B]=!1)}function Be(B,fe){return d[B]!==fe?(s.bindFramebuffer(B,fe),d[B]=fe,B===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=fe),B===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=fe),!0):!1}function Me(B,fe){let Q=m,pe=!1;if(B){Q=f.get(fe),Q===void 0&&(Q=[],f.set(fe,Q));let ye=B.textures;if(Q.length!==ye.length||Q[0]!==s.COLOR_ATTACHMENT0){for(let re=0,Fe=ye.length;re<Fe;re++)Q[re]=s.COLOR_ATTACHMENT0+re;Q.length=ye.length,pe=!0}}else Q[0]!==s.BACK&&(Q[0]=s.BACK,pe=!0);pe&&s.drawBuffers(Q)}function We(B){return _!==B?(s.useProgram(B),_=B,!0):!1}let Dt={[Wi]:s.FUNC_ADD,[ep]:s.FUNC_SUBTRACT,[tp]:s.FUNC_REVERSE_SUBTRACT};Dt[ip]=s.MIN,Dt[np]=s.MAX;let Xe={[Hs]:s.ZERO,[sp]:s.ONE,[rp]:s.SRC_COLOR,[gu]:s.SRC_ALPHA,[cp]:s.SRC_ALPHA_SATURATE,[qa]:s.DST_COLOR,[$a]:s.DST_ALPHA,[ap]:s.ONE_MINUS_SRC_COLOR,[xu]:s.ONE_MINUS_SRC_ALPHA,[lp]:s.ONE_MINUS_DST_COLOR,[op]:s.ONE_MINUS_DST_ALPHA,[hp]:s.CONSTANT_COLOR,[up]:s.ONE_MINUS_CONSTANT_COLOR,[dp]:s.CONSTANT_ALPHA,[fp]:s.ONE_MINUS_CONSTANT_ALPHA};function tt(B,fe,Q,pe,ye,re,Fe,Pe,St,ct){if(B===Vt){g===!0&&(me(s.BLEND),g=!1);return}if(g===!1&&(J(s.BLEND),g=!0),B!==$l){if(B!==p||ct!==R){if((M!==Wi||b!==Wi)&&(s.blendEquation(s.FUNC_ADD),M=Wi,b=Wi),ct)switch(B){case Or:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Gn:s.blendFunc(s.ONE,s.ONE);break;case pu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case mu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ze("WebGLState: Invalid blending: ",B);break}else switch(B){case Or:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Gn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case pu:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mu:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",B);break}v=null,x=null,w=null,T=null,y.set(0,0,0),S=0,p=B,R=ct}return}ye=ye||fe,re=re||Q,Fe=Fe||pe,(fe!==M||ye!==b)&&(s.blendEquationSeparate(Dt[fe],Dt[ye]),M=fe,b=ye),(Q!==v||pe!==x||re!==w||Fe!==T)&&(s.blendFuncSeparate(Xe[Q],Xe[pe],Xe[re],Xe[Fe]),v=Q,x=pe,w=re,T=Fe),(Pe.equals(y)===!1||St!==S)&&(s.blendColor(Pe.r,Pe.g,Pe.b,St),y.copy(Pe),S=St),p=B,R=!1}function lt(B,fe){B.side===Ke?me(s.CULL_FACE):J(s.CULL_FACE);let Q=B.side===ri;fe&&(Q=!Q),Ye(Q),B.blending===Or&&B.transparent===!1?tt(Vt):tt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let pe=B.stencilWrite;o.setTest(pe),pe&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Qt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?J(s.SAMPLE_ALPHA_TO_COVERAGE):me(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(B){P!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),P=B)}function gt(B){B!==Kf?(J(s.CULL_FACE),B!==I&&(B===fu?s.cullFace(s.BACK):B===Jf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):me(s.CULL_FACE),I=B}function Bt(B){B!==N&&($&&s.lineWidth(B),N=B)}function Qt(B,fe,Q){B?(J(s.POLYGON_OFFSET_FILL),(D!==fe||F!==Q)&&(D=fe,F=Q,a.getReversed()&&(fe=-fe),s.polygonOffset(fe,Q))):me(s.POLYGON_OFFSET_FILL)}function _t(B){B?J(s.SCISSOR_TEST):me(s.SCISSOR_TEST)}function Rt(B){B===void 0&&(B=s.TEXTURE0+k-1),j!==B&&(s.activeTexture(B),j=B)}function O(B,fe,Q){Q===void 0&&(j===null?Q=s.TEXTURE0+k-1:Q=j);let pe=ie[Q];pe===void 0&&(pe={type:void 0,texture:void 0},ie[Q]=pe),(pe.type!==B||pe.texture!==fe)&&(j!==Q&&(s.activeTexture(Q),j=Q),s.bindTexture(B,fe||Y[B]),pe.type=B,pe.texture=fe)}function Wt(){let B=ie[j];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function nt(){try{s.compressedTexImage2D(...arguments)}catch(B){ze("WebGLState:",B)}}function L(){try{s.compressedTexImage3D(...arguments)}catch(B){ze("WebGLState:",B)}}function E(){try{s.texSubImage2D(...arguments)}catch(B){ze("WebGLState:",B)}}function z(){try{s.texSubImage3D(...arguments)}catch(B){ze("WebGLState:",B)}}function X(){try{s.compressedTexSubImage2D(...arguments)}catch(B){ze("WebGLState:",B)}}function Z(){try{s.compressedTexSubImage3D(...arguments)}catch(B){ze("WebGLState:",B)}}function ae(){try{s.texStorage2D(...arguments)}catch(B){ze("WebGLState:",B)}}function he(){try{s.texStorage3D(...arguments)}catch(B){ze("WebGLState:",B)}}function K(){try{s.texImage2D(...arguments)}catch(B){ze("WebGLState:",B)}}function ee(){try{s.texImage3D(...arguments)}catch(B){ze("WebGLState:",B)}}function ue(B){return u[B]!==void 0?u[B]:s.getParameter(B)}function Le(B,fe){u[B]!==fe&&(s.pixelStorei(B,fe),u[B]=fe)}function ce(B){Ce.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),Ce.copy(B))}function le(B){Te.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),Te.copy(B))}function Ee(B,fe){let Q=c.get(fe);Q===void 0&&(Q=new WeakMap,c.set(fe,Q));let pe=Q.get(B);pe===void 0&&(pe=s.getUniformBlockIndex(fe,B.name),Q.set(B,pe))}function Ne(B,fe){let pe=c.get(fe).get(B);l.get(fe)!==pe&&(s.uniformBlockBinding(fe,pe,B.__bindingPointIndex),l.set(fe,pe))}function ke(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,ie={},d={},f=new WeakMap,m=[],_=null,g=!1,p=null,M=null,v=null,x=null,b=null,w=null,T=null,y=new oe(0,0,0),S=0,R=!1,P=null,I=null,N=null,D=null,F=null,Ce.set(0,0,s.canvas.width,s.canvas.height),Te.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:me,bindFramebuffer:Be,drawBuffers:Me,useProgram:We,setBlending:tt,setMaterial:lt,setFlipSided:Ye,setCullFace:gt,setLineWidth:Bt,setPolygonOffset:Qt,setScissorTest:_t,activeTexture:Rt,bindTexture:O,unbindTexture:Wt,compressedTexImage2D:nt,compressedTexImage3D:L,texImage2D:K,texImage3D:ee,pixelStorei:Le,getParameter:ue,updateUBOMapping:Ee,uniformBlockBinding:Ne,texStorage2D:ae,texStorage3D:he,texSubImage2D:E,texSubImage3D:z,compressedTexSubImage2D:X,compressedTexSubImage3D:Z,scissor:ce,viewport:le,reset:ke}}function S1(s,e,t,i,n,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ne,h=new WeakMap,u=new Set,d,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(L,E){return m?new OffscreenCanvas(L,E):yr("canvas")}function g(L,E,z){let X=1,Z=nt(L);if((Z.width>z||Z.height>z)&&(X=z/Math.max(Z.width,Z.height)),X<1)if(typeof HTMLImageElement!="undefined"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&L instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&L instanceof ImageBitmap||typeof VideoFrame!="undefined"&&L instanceof VideoFrame){let ae=Math.floor(X*Z.width),he=Math.floor(X*Z.height);d===void 0&&(d=_(ae,he));let K=E?_(ae,he):d;return K.width=ae,K.height=he,K.getContext("2d").drawImage(L,0,0,ae,he),Ie("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+ae+"x"+he+")."),K}else return"data"in L&&Ie("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),L;return L}function p(L){return L.generateMipmaps}function M(L){s.generateMipmap(L)}function v(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(L,E,z,X,Z,ae=!1){if(L!==null){if(s[L]!==void 0)return s[L];Ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let he;X&&(he=e.get("EXT_texture_norm16"),he||Ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=E;if(E===s.RED&&(z===s.FLOAT&&(K=s.R32F),z===s.HALF_FLOAT&&(K=s.R16F),z===s.UNSIGNED_BYTE&&(K=s.R8),z===s.UNSIGNED_SHORT&&he&&(K=he.R16_EXT),z===s.SHORT&&he&&(K=he.R16_SNORM_EXT)),E===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(K=s.R8UI),z===s.UNSIGNED_SHORT&&(K=s.R16UI),z===s.UNSIGNED_INT&&(K=s.R32UI),z===s.BYTE&&(K=s.R8I),z===s.SHORT&&(K=s.R16I),z===s.INT&&(K=s.R32I)),E===s.RG&&(z===s.FLOAT&&(K=s.RG32F),z===s.HALF_FLOAT&&(K=s.RG16F),z===s.UNSIGNED_BYTE&&(K=s.RG8),z===s.UNSIGNED_SHORT&&he&&(K=he.RG16_EXT),z===s.SHORT&&he&&(K=he.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(K=s.RG8UI),z===s.UNSIGNED_SHORT&&(K=s.RG16UI),z===s.UNSIGNED_INT&&(K=s.RG32UI),z===s.BYTE&&(K=s.RG8I),z===s.SHORT&&(K=s.RG16I),z===s.INT&&(K=s.RG32I)),E===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(K=s.RGB8UI),z===s.UNSIGNED_SHORT&&(K=s.RGB16UI),z===s.UNSIGNED_INT&&(K=s.RGB32UI),z===s.BYTE&&(K=s.RGB8I),z===s.SHORT&&(K=s.RGB16I),z===s.INT&&(K=s.RGB32I)),E===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),z===s.UNSIGNED_INT&&(K=s.RGBA32UI),z===s.BYTE&&(K=s.RGBA8I),z===s.SHORT&&(K=s.RGBA16I),z===s.INT&&(K=s.RGBA32I)),E===s.RGB&&(z===s.UNSIGNED_SHORT&&he&&(K=he.RGB16_EXT),z===s.SHORT&&he&&(K=he.RGB16_SNORM_EXT),z===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),z===s.UNSIGNED_INT_10F_11F_11F_REV&&(K=s.R11F_G11F_B10F)),E===s.RGBA){let ee=ae?pa:$e.getTransfer(Z);z===s.FLOAT&&(K=s.RGBA32F),z===s.HALF_FLOAT&&(K=s.RGBA16F),z===s.UNSIGNED_BYTE&&(K=ee===at?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT&&he&&(K=he.RGBA16_EXT),z===s.SHORT&&he&&(K=he.RGBA16_SNORM_EXT),z===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function b(L,E){let z;return L?E===null||E===an||E===ms?z=s.DEPTH24_STENCIL8:E===di?z=s.DEPTH32F_STENCIL8:E===kr&&(z=s.DEPTH24_STENCIL8,Ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===an||E===ms?z=s.DEPTH_COMPONENT24:E===di?z=s.DEPTH_COMPONENT32F:E===kr&&(z=s.DEPTH_COMPONENT16),z}function w(L,E){return p(L)===!0||L.isFramebufferTexture&&L.minFilter!==Pt&&L.minFilter!==ft?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function T(L){let E=L.target;E.removeEventListener("dispose",T),S(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&u.delete(E)}function y(L){let E=L.target;E.removeEventListener("dispose",y),P(E)}function S(L){let E=i.get(L);if(E.__webglInit===void 0)return;let z=L.source,X=f.get(z);if(X){let Z=X[E.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&R(L),Object.keys(X).length===0&&f.delete(z)}i.remove(L)}function R(L){let E=i.get(L);s.deleteTexture(E.__webglTexture);let z=L.source,X=f.get(z);delete X[E.__cacheKey],a.memory.textures--}function P(L){let E=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(E.__webglFramebuffer[X]))for(let Z=0;Z<E.__webglFramebuffer[X].length;Z++)s.deleteFramebuffer(E.__webglFramebuffer[X][Z]);else s.deleteFramebuffer(E.__webglFramebuffer[X]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[X])}else{if(Array.isArray(E.__webglFramebuffer))for(let X=0;X<E.__webglFramebuffer.length;X++)s.deleteFramebuffer(E.__webglFramebuffer[X]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let X=0;X<E.__webglColorRenderbuffer.length;X++)E.__webglColorRenderbuffer[X]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[X]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let z=L.textures;for(let X=0,Z=z.length;X<Z;X++){let ae=i.get(z[X]);ae.__webglTexture&&(s.deleteTexture(ae.__webglTexture),a.memory.textures--),i.remove(z[X])}i.remove(L)}let I=0;function N(){I=0}function D(){return I}function F(L){I=L}function k(){let L=I;return L>=n.maxTextures&&Ie("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+n.maxTextures),I+=1,L}function $(L){let E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function te(L,E){let z=i.get(L);if(L.isVideoTexture&&O(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&z.__version!==L.version){let X=L.image;if(X===null)Ie("WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)Ie("WebGLRenderer: Texture marked for update but image is incomplete");else{me(z,L,E);return}}else L.isExternalTexture&&(z.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+E)}function W(L,E){let z=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&z.__version!==L.version){me(z,L,E);return}else L.isExternalTexture&&(z.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+E)}function j(L,E){let z=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&z.__version!==L.version){me(z,L,E);return}t.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+E)}function ie(L,E){let z=i.get(L);if(L.isCubeDepthTexture!==!0&&L.version>0&&z.__version!==L.version){Be(z,L,E);return}t.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+E)}let xe={[Ut]:s.REPEAT,[Mi]:s.CLAMP_TO_EDGE,[ss]:s.MIRRORED_REPEAT},se={[Pt]:s.NEAREST,[Yl]:s.NEAREST_MIPMAP_NEAREST,[Ws]:s.NEAREST_MIPMAP_LINEAR,[ft]:s.LINEAR,[zr]:s.LINEAR_MIPMAP_NEAREST,[Xi]:s.LINEAR_MIPMAP_LINEAR},Ce={[Mp]:s.NEVER,[Tp]:s.ALWAYS,[bp]:s.LESS,[Lc]:s.LEQUAL,[Sp]:s.EQUAL,[Dc]:s.GEQUAL,[wp]:s.GREATER,[Ep]:s.NOTEQUAL};function Te(L,E){if(E.type===di&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===ft||E.magFilter===zr||E.magFilter===Ws||E.magFilter===Xi||E.minFilter===ft||E.minFilter===zr||E.minFilter===Ws||E.minFilter===Xi)&&Ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,xe[E.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,xe[E.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,xe[E.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,se[E.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,se[E.minFilter]),E.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,Ce[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Pt||E.minFilter!==Ws&&E.minFilter!==Xi||E.type===di&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,n.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function qe(L,E){let z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",T));let X=E.source,Z=f.get(X);Z===void 0&&(Z={},f.set(X,Z));let ae=$(E);if(ae!==L.__cacheKey){Z[ae]===void 0&&(Z[ae]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Z[ae].usedTimes++;let he=Z[L.__cacheKey];he!==void 0&&(Z[L.__cacheKey].usedTimes--,he.usedTimes===0&&R(E)),L.__cacheKey=ae,L.__webglTexture=Z[ae].texture}return z}function Y(L,E,z){return Math.floor(Math.floor(L/z)/E)}function J(L,E,z,X){let ae=L.updateRanges;if(ae.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,z,X,E.data);else{ae.sort((Le,ce)=>Le.start-ce.start);let he=0;for(let Le=1;Le<ae.length;Le++){let ce=ae[he],le=ae[Le],Ee=ce.start+ce.count,Ne=Y(le.start,E.width,4),ke=Y(ce.start,E.width,4);le.start<=Ee+1&&Ne===ke&&Y(le.start+le.count-1,E.width,4)===Ne?ce.count=Math.max(ce.count,le.start+le.count-ce.start):(++he,ae[he]=le)}ae.length=he+1;let K=t.getParameter(s.UNPACK_ROW_LENGTH),ee=t.getParameter(s.UNPACK_SKIP_PIXELS),ue=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let Le=0,ce=ae.length;Le<ce;Le++){let le=ae[Le],Ee=Math.floor(le.start/4),Ne=Math.ceil(le.count/4),ke=Ee%E.width,B=Math.floor(Ee/E.width),fe=Ne,Q=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,ke),t.pixelStorei(s.UNPACK_SKIP_ROWS,B),t.texSubImage2D(s.TEXTURE_2D,0,ke,B,fe,Q,z,X,E.data)}L.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,K),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(s.UNPACK_SKIP_ROWS,ue)}}function me(L,E,z){let X=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(X=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(X=s.TEXTURE_3D);let Z=qe(L,E),ae=E.source;t.bindTexture(X,L.__webglTexture,s.TEXTURE0+z);let he=i.get(ae);if(ae.version!==he.__version||Z===!0){if(t.activeTexture(s.TEXTURE0+z),(typeof ImageBitmap!="undefined"&&E.image instanceof ImageBitmap)===!1){let Q=$e.getPrimaries($e.workingColorSpace),pe=E.colorSpace===Wn?null:$e.getPrimaries(E.colorSpace),ye=E.colorSpace===Wn||Q===pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye)}t.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let ee=g(E.image,!1,n.maxTextureSize);ee=Wt(E,ee);let ue=r.convert(E.format,E.colorSpace),Le=r.convert(E.type),ce=x(E.internalFormat,ue,Le,E.normalized,E.colorSpace,E.isVideoTexture);Te(X,E);let le,Ee=E.mipmaps,Ne=E.isVideoTexture!==!0,ke=he.__version===void 0||Z===!0,B=ae.dataReady,fe=w(E,ee);if(E.isDepthTexture)ce=b(E.format===xn,E.type),ke&&(Ne?t.texStorage2D(s.TEXTURE_2D,1,ce,ee.width,ee.height):t.texImage2D(s.TEXTURE_2D,0,ce,ee.width,ee.height,0,ue,Le,null));else if(E.isDataTexture)if(Ee.length>0){Ne&&ke&&t.texStorage2D(s.TEXTURE_2D,fe,ce,Ee[0].width,Ee[0].height);for(let Q=0,pe=Ee.length;Q<pe;Q++)le=Ee[Q],Ne?B&&t.texSubImage2D(s.TEXTURE_2D,Q,0,0,le.width,le.height,ue,Le,le.data):t.texImage2D(s.TEXTURE_2D,Q,ce,le.width,le.height,0,ue,Le,le.data);E.generateMipmaps=!1}else Ne?(ke&&t.texStorage2D(s.TEXTURE_2D,fe,ce,ee.width,ee.height),B&&J(E,ee,ue,Le)):t.texImage2D(s.TEXTURE_2D,0,ce,ee.width,ee.height,0,ue,Le,ee.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Ne&&ke&&t.texStorage3D(s.TEXTURE_2D_ARRAY,fe,ce,Ee[0].width,Ee[0].height,ee.depth);for(let Q=0,pe=Ee.length;Q<pe;Q++)if(le=Ee[Q],E.format!==_i)if(ue!==null)if(Ne){if(B)if(E.layerUpdates.size>0){let ye=Nu(le.width,le.height,E.format,E.type);for(let re of E.layerUpdates){let Fe=le.data.subarray(re*ye/le.data.BYTES_PER_ELEMENT,(re+1)*ye/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,re,le.width,le.height,1,ue,Fe)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,le.width,le.height,ee.depth,ue,le.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Q,ce,le.width,le.height,ee.depth,0,le.data,0,0);else Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ne?B&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,le.width,le.height,ee.depth,ue,Le,le.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Q,ce,le.width,le.height,ee.depth,0,ue,Le,le.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Ne&&ke&&t.texStorage2D(s.TEXTURE_2D,fe,ce,Ee[0].width,Ee[0].height);for(let Q=0,pe=Ee.length;Q<pe;Q++)le=Ee[Q],E.format!==_i?ue!==null?Ne?B&&t.compressedTexSubImage2D(s.TEXTURE_2D,Q,0,0,le.width,le.height,ue,le.data):t.compressedTexImage2D(s.TEXTURE_2D,Q,ce,le.width,le.height,0,le.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ne?B&&t.texSubImage2D(s.TEXTURE_2D,Q,0,0,le.width,le.height,ue,Le,le.data):t.texImage2D(s.TEXTURE_2D,Q,ce,le.width,le.height,0,ue,Le,le.data)}else if(E.isDataArrayTexture)if(Ne){if(ke&&t.texStorage3D(s.TEXTURE_2D_ARRAY,fe,ce,ee.width,ee.height,ee.depth),B)if(E.layerUpdates.size>0){let Q=Nu(ee.width,ee.height,E.format,E.type);for(let pe of E.layerUpdates){let ye=ee.data.subarray(pe*Q/ee.data.BYTES_PER_ELEMENT,(pe+1)*Q/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,pe,ee.width,ee.height,1,ue,Le,ye)}E.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ue,Le,ee.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ce,ee.width,ee.height,ee.depth,0,ue,Le,ee.data);else if(E.isData3DTexture)Ne?(ke&&t.texStorage3D(s.TEXTURE_3D,fe,ce,ee.width,ee.height,ee.depth),B&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ue,Le,ee.data)):t.texImage3D(s.TEXTURE_3D,0,ce,ee.width,ee.height,ee.depth,0,ue,Le,ee.data);else if(E.isFramebufferTexture){if(ke)if(Ne)t.texStorage2D(s.TEXTURE_2D,fe,ce,ee.width,ee.height);else{let Q=ee.width,pe=ee.height;for(let ye=0;ye<fe;ye++)t.texImage2D(s.TEXTURE_2D,ye,ce,Q,pe,0,ue,Le,null),Q>>=1,pe>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in s){let Q=s.canvas;if(Q.hasAttribute("layoutsubtree")||Q.setAttribute("layoutsubtree","true"),ee.parentNode!==Q){Q.appendChild(ee),u.add(E),Q.onpaint=pe=>{let ye=pe.changedElements;for(let re of u)ye.includes(re.image)&&(re.needsUpdate=!0)},Q.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,ee);else{let ye=s.RGBA,re=s.RGBA,Fe=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,ye,re,Fe,ee)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Ee.length>0){if(Ne&&ke){let Q=nt(Ee[0]);t.texStorage2D(s.TEXTURE_2D,fe,ce,Q.width,Q.height)}for(let Q=0,pe=Ee.length;Q<pe;Q++)le=Ee[Q],Ne?B&&t.texSubImage2D(s.TEXTURE_2D,Q,0,0,ue,Le,le):t.texImage2D(s.TEXTURE_2D,Q,ce,ue,Le,le);E.generateMipmaps=!1}else if(Ne){if(ke){let Q=nt(ee);t.texStorage2D(s.TEXTURE_2D,fe,ce,Q.width,Q.height)}B&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ue,Le,ee)}else t.texImage2D(s.TEXTURE_2D,0,ce,ue,Le,ee);p(E)&&M(X),he.__version=ae.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function Be(L,E,z){if(E.image.length!==6)return;let X=qe(L,E),Z=E.source;t.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+z);let ae=i.get(Z);if(Z.version!==ae.__version||X===!0){t.activeTexture(s.TEXTURE0+z);let he=$e.getPrimaries($e.workingColorSpace),K=E.colorSpace===Wn?null:$e.getPrimaries(E.colorSpace),ee=E.colorSpace===Wn||he===K?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ue=E.isCompressedTexture||E.image[0].isCompressedTexture,Le=E.image[0]&&E.image[0].isDataTexture,ce=[];for(let re=0;re<6;re++)!ue&&!Le?ce[re]=g(E.image[re],!0,n.maxCubemapSize):ce[re]=Le?E.image[re].image:E.image[re],ce[re]=Wt(E,ce[re]);let le=ce[0],Ee=r.convert(E.format,E.colorSpace),Ne=r.convert(E.type),ke=x(E.internalFormat,Ee,Ne,E.normalized,E.colorSpace),B=E.isVideoTexture!==!0,fe=ae.__version===void 0||X===!0,Q=Z.dataReady,pe=w(E,le);Te(s.TEXTURE_CUBE_MAP,E);let ye;if(ue){B&&fe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,pe,ke,le.width,le.height);for(let re=0;re<6;re++){ye=ce[re].mipmaps;for(let Fe=0;Fe<ye.length;Fe++){let Pe=ye[Fe];E.format!==_i?Ee!==null?B?Q&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe,0,0,Pe.width,Pe.height,Ee,Pe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe,ke,Pe.width,Pe.height,0,Pe.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?Q&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe,0,0,Pe.width,Pe.height,Ee,Ne,Pe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe,ke,Pe.width,Pe.height,0,Ee,Ne,Pe.data)}}}else{if(ye=E.mipmaps,B&&fe){ye.length>0&&pe++;let re=nt(ce[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,pe,ke,re.width,re.height)}for(let re=0;re<6;re++)if(Le){B?Q&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,ce[re].width,ce[re].height,Ee,Ne,ce[re].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,ke,ce[re].width,ce[re].height,0,Ee,Ne,ce[re].data);for(let Fe=0;Fe<ye.length;Fe++){let St=ye[Fe].image[re].image;B?Q&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe+1,0,0,St.width,St.height,Ee,Ne,St.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe+1,ke,St.width,St.height,0,Ee,Ne,St.data)}}else{B?Q&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Ee,Ne,ce[re]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,ke,Ee,Ne,ce[re]);for(let Fe=0;Fe<ye.length;Fe++){let Pe=ye[Fe];B?Q&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe+1,0,0,Ee,Ne,Pe.image[re]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe+1,ke,Ee,Ne,Pe.image[re])}}}p(E)&&M(s.TEXTURE_CUBE_MAP),ae.__version=Z.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function Me(L,E,z,X,Z,ae){let he=r.convert(z.format,z.colorSpace),K=r.convert(z.type),ee=x(z.internalFormat,he,K,z.normalized,z.colorSpace),ue=i.get(E),Le=i.get(z);if(Le.__renderTarget=E,!ue.__hasExternalTextures){let ce=Math.max(1,E.width>>ae),le=Math.max(1,E.height>>ae);Z===s.TEXTURE_3D||Z===s.TEXTURE_2D_ARRAY?t.texImage3D(Z,ae,ee,ce,le,E.depth,0,he,K,null):t.texImage2D(Z,ae,ee,ce,le,0,he,K,null)}t.bindFramebuffer(s.FRAMEBUFFER,L),Rt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,X,Z,Le.__webglTexture,0,_t(E)):(Z===s.TEXTURE_2D||Z>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,X,Z,Le.__webglTexture,ae),t.bindFramebuffer(s.FRAMEBUFFER,null)}function We(L,E,z){if(s.bindRenderbuffer(s.RENDERBUFFER,L),E.depthBuffer){let X=E.depthTexture,Z=X&&X.isDepthTexture?X.type:null,ae=b(E.stencilBuffer,Z),he=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Rt(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_t(E),ae,E.width,E.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,_t(E),ae,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,ae,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,he,s.RENDERBUFFER,L)}else{let X=E.textures;for(let Z=0;Z<X.length;Z++){let ae=X[Z],he=r.convert(ae.format,ae.colorSpace),K=r.convert(ae.type),ee=x(ae.internalFormat,he,K,ae.normalized,ae.colorSpace);Rt(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_t(E),ee,E.width,E.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,_t(E),ee,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,ee,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Dt(L,E,z){let X=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=i.get(E.depthTexture);if(Z.__renderTarget=E,(!Z.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),X){if(Z.__webglInit===void 0&&(Z.__webglInit=!0,E.depthTexture.addEventListener("dispose",T)),Z.__webglTexture===void 0){Z.__webglTexture=s.createTexture(),t.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),Te(s.TEXTURE_CUBE_MAP,E.depthTexture);let ue=r.convert(E.depthTexture.format),Le=r.convert(E.depthTexture.type),ce;E.depthTexture.format===dn?ce=s.DEPTH_COMPONENT24:E.depthTexture.format===xn&&(ce=s.DEPTH24_STENCIL8);for(let le=0;le<6;le++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,ce,E.width,E.height,0,ue,Le,null)}}else te(E.depthTexture,0);let ae=Z.__webglTexture,he=_t(E),K=X?s.TEXTURE_CUBE_MAP_POSITIVE_X+z:s.TEXTURE_2D,ee=E.depthTexture.format===xn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===dn)Rt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ee,K,ae,0,he):s.framebufferTexture2D(s.FRAMEBUFFER,ee,K,ae,0);else if(E.depthTexture.format===xn)Rt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ee,K,ae,0,he):s.framebufferTexture2D(s.FRAMEBUFFER,ee,K,ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xe(L){let E=i.get(L),z=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){let X=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),X){let Z=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,X.removeEventListener("dispose",Z)};X.addEventListener("dispose",Z),E.__depthDisposeCallback=Z}E.__boundDepthTexture=X}if(L.depthTexture&&!E.__autoAllocateDepthBuffer)if(z)for(let X=0;X<6;X++)Dt(E.__webglFramebuffer[X],L,X);else{let X=L.texture.mipmaps;X&&X.length>0?Dt(E.__webglFramebuffer[0],L,0):Dt(E.__webglFramebuffer,L,0)}else if(z){E.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[X]),E.__webglDepthbuffer[X]===void 0)E.__webglDepthbuffer[X]=s.createRenderbuffer(),We(E.__webglDepthbuffer[X],L,!1);else{let Z=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ae=E.__webglDepthbuffer[X];s.bindRenderbuffer(s.RENDERBUFFER,ae),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,ae)}}else{let X=L.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),We(E.__webglDepthbuffer,L,!1);else{let Z=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ae=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ae),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,ae)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function tt(L,E,z){let X=i.get(L);E!==void 0&&Me(X.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&Xe(L)}function lt(L){let E=L.texture,z=i.get(L),X=i.get(E);L.addEventListener("dispose",y);let Z=L.textures,ae=L.isWebGLCubeRenderTarget===!0,he=Z.length>1;if(he||(X.__webglTexture===void 0&&(X.__webglTexture=s.createTexture()),X.__version=E.version,a.memory.textures++),ae){z.__webglFramebuffer=[];for(let K=0;K<6;K++)if(E.mipmaps&&E.mipmaps.length>0){z.__webglFramebuffer[K]=[];for(let ee=0;ee<E.mipmaps.length;ee++)z.__webglFramebuffer[K][ee]=s.createFramebuffer()}else z.__webglFramebuffer[K]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){z.__webglFramebuffer=[];for(let K=0;K<E.mipmaps.length;K++)z.__webglFramebuffer[K]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(he)for(let K=0,ee=Z.length;K<ee;K++){let ue=i.get(Z[K]);ue.__webglTexture===void 0&&(ue.__webglTexture=s.createTexture(),a.memory.textures++)}if(L.samples>0&&Rt(L)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let K=0;K<Z.length;K++){let ee=Z[K];z.__webglColorRenderbuffer[K]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[K]);let ue=r.convert(ee.format,ee.colorSpace),Le=r.convert(ee.type),ce=x(ee.internalFormat,ue,Le,ee.normalized,ee.colorSpace,L.isXRRenderTarget===!0),le=_t(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,le,ce,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+K,s.RENDERBUFFER,z.__webglColorRenderbuffer[K])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),We(z.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ae){t.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture),Te(s.TEXTURE_CUBE_MAP,E);for(let K=0;K<6;K++)if(E.mipmaps&&E.mipmaps.length>0)for(let ee=0;ee<E.mipmaps.length;ee++)Me(z.__webglFramebuffer[K][ee],L,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ee);else Me(z.__webglFramebuffer[K],L,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);p(E)&&M(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(he){for(let K=0,ee=Z.length;K<ee;K++){let ue=Z[K],Le=i.get(ue),ce=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ce=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ce,Le.__webglTexture),Te(ce,ue),Me(z.__webglFramebuffer,L,ue,s.COLOR_ATTACHMENT0+K,ce,0),p(ue)&&M(ce)}t.unbindTexture()}else{let K=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(K=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(K,X.__webglTexture),Te(K,E),E.mipmaps&&E.mipmaps.length>0)for(let ee=0;ee<E.mipmaps.length;ee++)Me(z.__webglFramebuffer[ee],L,E,s.COLOR_ATTACHMENT0,K,ee);else Me(z.__webglFramebuffer,L,E,s.COLOR_ATTACHMENT0,K,0);p(E)&&M(K),t.unbindTexture()}L.depthBuffer&&Xe(L)}function Ye(L){let E=L.textures;for(let z=0,X=E.length;z<X;z++){let Z=E[z];if(p(Z)){let ae=v(L),he=i.get(Z).__webglTexture;t.bindTexture(ae,he),M(ae),t.unbindTexture()}}}let gt=[],Bt=[];function Qt(L){if(L.samples>0){if(Rt(L)===!1){let E=L.textures,z=L.width,X=L.height,Z=s.COLOR_BUFFER_BIT,ae=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,he=i.get(L),K=E.length>1;if(K)for(let ue=0;ue<E.length;ue++)t.bindFramebuffer(s.FRAMEBUFFER,he.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,he.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer);let ee=L.texture.mipmaps;ee&&ee.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let ue=0;ue<E.length;ue++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Z|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Z|=s.STENCIL_BUFFER_BIT)),K){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,he.__webglColorRenderbuffer[ue]);let Le=i.get(E[ue]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Le,0)}s.blitFramebuffer(0,0,z,X,0,0,z,X,Z,s.NEAREST),l===!0&&(gt.length=0,Bt.length=0,gt.push(s.COLOR_ATTACHMENT0+ue),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&(gt.push(ae),Bt.push(ae),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Bt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,gt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),K)for(let ue=0;ue<E.length;ue++){t.bindFramebuffer(s.FRAMEBUFFER,he.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.RENDERBUFFER,he.__webglColorRenderbuffer[ue]);let Le=i.get(E[ue]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,he.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.TEXTURE_2D,Le,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let E=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function _t(L){return Math.min(n.maxSamples,L.samples)}function Rt(L){let E=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function O(L){let E=a.render.frame;h.get(L)!==E&&(h.set(L,E),L.update())}function Wt(L,E){let z=L.colorSpace,X=L.format,Z=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||z!==si&&z!==Wn&&($e.getTransfer(z)===at?(X!==_i||Z!==ui)&&Ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",z)),E}function nt(L){return typeof HTMLImageElement!="undefined"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame!="undefined"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=N,this.getTextureUnits=D,this.setTextureUnits=F,this.setTexture2D=te,this.setTexture2DArray=W,this.setTexture3D=j,this.setTextureCube=ie,this.rebindTextures=tt,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=Ye,this.updateMultisampleRenderTarget=Qt,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=Rt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function w1(s,e){function t(i,n=Wn){let r,a=$e.getTransfer(n);if(i===ui)return s.UNSIGNED_BYTE;if(i===jl)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Kl)return s.UNSIGNED_SHORT_5_5_5_1;if(i===bu)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Su)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===yu)return s.BYTE;if(i===Mu)return s.SHORT;if(i===kr)return s.UNSIGNED_SHORT;if(i===Zl)return s.INT;if(i===an)return s.UNSIGNED_INT;if(i===di)return s.FLOAT;if(i===ut)return s.HALF_FLOAT;if(i===wu)return s.ALPHA;if(i===Eu)return s.RGB;if(i===_i)return s.RGBA;if(i===dn)return s.DEPTH_COMPONENT;if(i===xn)return s.DEPTH_STENCIL;if(i===Jl)return s.RED;if(i===Ql)return s.RED_INTEGER;if(i===gs)return s.RG;if(i===ec)return s.RG_INTEGER;if(i===tc)return s.RGBA_INTEGER;if(i===to||i===io||i===no||i===so)if(a===at)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===to)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===to)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===no)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===so)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ic||i===nc||i===sc||i===rc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ic)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===sc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ac||i===oc||i===lc||i===cc||i===hc||i===ro||i===uc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ac||i===oc)return a===at?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===lc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===cc)return r.COMPRESSED_R11_EAC;if(i===hc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ro)return r.COMPRESSED_RG11_EAC;if(i===uc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===dc||i===fc||i===pc||i===mc||i===gc||i===xc||i===_c||i===vc||i===yc||i===Mc||i===bc||i===Sc||i===wc||i===Ec)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===dc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===fc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===pc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===mc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_c)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Mc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Sc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===wc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ec)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Tc||i===Ac||i===Rc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Tc)return a===at?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Cc||i===Pc||i===ao||i===Ic)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Cc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ao)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ms?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}var E1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,T1=`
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

}`,Qu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ea(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new je({vertexShader:E1,fragmentShader:T1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new be(new zt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ed=class extends nn{constructor(e,t){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,_=typeof XRWebGLBinding!="undefined",g=new Qu,p={},M=t.getContextAttributes(),v=null,x=null,b=[],w=[],T=new ne,y=null,S=null,R=new qt;R.viewport=new ot;let P=new qt;P.viewport=new ot;let I=[R,P],N=new Wl,D=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let J=b[Y];return J===void 0&&(J=new wr,b[Y]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Y){let J=b[Y];return J===void 0&&(J=new wr,b[Y]=J),J.getGripSpace()},this.getHand=function(Y){let J=b[Y];return J===void 0&&(J=new wr,b[Y]=J),J.getHandSpace()};function k(Y){let J=w.indexOf(Y.inputSource);if(J===-1)return;let me=b[J];me!==void 0&&(me.update(Y.inputSource,Y.frame,c||a),me.dispatchEvent({type:Y.type,data:Y.inputSource}))}function $(){n.removeEventListener("select",k),n.removeEventListener("selectstart",k),n.removeEventListener("selectend",k),n.removeEventListener("squeeze",k),n.removeEventListener("squeezestart",k),n.removeEventListener("squeezeend",k),n.removeEventListener("end",$),n.removeEventListener("inputsourceschange",te);for(let Y=0;Y<b.length;Y++){let J=w[Y];J!==null&&(w[Y]=null,b[Y].disconnect(J))}D=null,F=null,g.reset();for(let Y in p)delete p[Y];if(e.setRenderTarget(v),f=null,d=null,u=null,n=null,x=null,qe.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(T.width,T.height,!1),S!==null){let Y=S.camera;Y.fov=S.fov,Y.zoom=S.zoom,Y.updateProjectionMatrix(),S=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&Ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&Ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(n,t)),u},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(Y){if(n=Y,n!==null){if(v=e.getRenderTarget(),n.addEventListener("select",k),n.addEventListener("selectstart",k),n.addEventListener("selectend",k),n.addEventListener("squeeze",k),n.addEventListener("squeezestart",k),n.addEventListener("squeezeend",k),n.addEventListener("end",$),n.addEventListener("inputsourceschange",te),M.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(T),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Be=null,Me=null;M.depth&&(Me=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=M.stencil?xn:dn,Be=M.stencil?ms:an);let We={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(We),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new pt(d.textureWidth,d.textureHeight,{format:_i,type:ui,depthTexture:new Bi(d.textureWidth,d.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let me={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,t,me),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new pt(f.framebufferWidth,f.framebufferHeight,{format:_i,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),qe.setContext(n),qe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function te(Y){for(let J=0;J<Y.removed.length;J++){let me=Y.removed[J],Be=w.indexOf(me);Be>=0&&(w[Be]=null,b[Be].disconnect(me))}for(let J=0;J<Y.added.length;J++){let me=Y.added[J],Be=w.indexOf(me);if(Be===-1){for(let We=0;We<b.length;We++)if(We>=w.length){w.push(me),Be=We;break}else if(w[We]===null){w[We]=me,Be=We;break}if(Be===-1)break}let Me=b[Be];Me&&Me.connect(me)}}let W=new C,j=new C;function ie(Y,J,me){W.setFromMatrixPosition(J.matrixWorld),j.setFromMatrixPosition(me.matrixWorld);let Be=W.distanceTo(j),Me=J.projectionMatrix.elements,We=me.projectionMatrix.elements,Dt=Me[14]/(Me[10]-1),Xe=Me[14]/(Me[10]+1),tt=(Me[9]+1)/Me[5],lt=(Me[9]-1)/Me[5],Ye=(Me[8]-1)/Me[0],gt=(We[8]+1)/We[0],Bt=Dt*Ye,Qt=Dt*gt,_t=Be/(-Ye+gt),Rt=_t*-Ye;if(J.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Rt),Y.translateZ(_t),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Me[10]===-1)Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let O=Dt+_t,Wt=Xe+_t,nt=Bt-Rt,L=Qt+(Be-Rt),E=tt*Xe/Wt*O,z=lt*Xe/Wt*O;Y.projectionMatrix.makePerspective(nt,L,E,z,O,Wt),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function xe(Y,J){J===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(J.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(n===null)return;let J=Y.near,me=Y.far;g.texture!==null&&(g.depthNear>0&&(J=g.depthNear),g.depthFar>0&&(me=g.depthFar)),N.near=P.near=R.near=J,N.far=P.far=R.far=me,(D!==N.near||F!==N.far)&&(n.updateRenderState({depthNear:N.near,depthFar:N.far}),D=N.near,F=N.far),N.layers.mask=Y.layers.mask|6,R.layers.mask=N.layers.mask&-5,P.layers.mask=N.layers.mask&-3;let Be=Y.parent,Me=N.cameras;xe(N,Be);for(let We=0;We<Me.length;We++)xe(Me[We],Be);Me.length===2?ie(N,R,P):N.projectionMatrix.copy(R.projectionMatrix),S===null&&Y.isPerspectiveCamera&&(S={camera:Y,fov:Y.fov,zoom:Y.zoom}),se(Y,N,Be)};function se(Y,J,me){me===null?Y.matrix.copy(J.matrixWorld):(Y.matrix.copy(me.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(J.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Is*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(Y){return p[Y]};let Ce=null;function Te(Y,J){if(h=J.getViewerPose(c||a),m=J,h!==null){let me=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let Be=!1;me.length!==N.cameras.length&&(N.cameras.length=0,Be=!0);for(let Xe=0;Xe<me.length;Xe++){let tt=me[Xe],lt=null;if(f!==null)lt=f.getViewport(tt);else{let gt=u.getViewSubImage(d,tt);lt=gt.viewport,Xe===0&&(e.setRenderTargetTextures(x,gt.colorTexture,gt.depthStencilTexture),e.setRenderTarget(x))}let Ye=I[Xe];Ye===void 0&&(Ye=new qt,Ye.layers.enable(Xe),Ye.viewport=new ot,I[Xe]=Ye),Ye.matrix.fromArray(tt.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(tt.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set(lt.x,lt.y,lt.width,lt.height),Xe===0&&(N.matrix.copy(Ye.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Be===!0&&N.cameras.push(Ye)}let Me=n.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let Xe=u.getDepthInformation(me[0]);Xe&&Xe.isValid&&Xe.texture&&g.init(Xe,n.renderState)}if(Me&&Me.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let Xe=0;Xe<me.length;Xe++){let tt=me[Xe].camera;if(tt){let lt=p[tt];lt||(lt=new Ea,p[tt]=lt);let Ye=u.getCameraImage(tt);lt.sourceTexture=Ye}}}}for(let me=0;me<b.length;me++){let Be=w[me],Me=b[me];Be!==null&&Me!==void 0&&Me.update(Be,J,c||a)}Ce&&Ce(Y,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),m=null}let qe=new rm;qe.setAnimationLoop(Te),this.setAnimationLoop=function(Y){Ce=Y},this.dispose=function(){}}},A1=new Ue,um=new He;um.set(-1,0,0,0,1,0,0,0,1);function R1(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Iu(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function n(g,p,M,v,x){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,M,v):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===ri&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===ri&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let M=e.get(p),v=M.envMap,x=M.envMapRotation;v&&(g.envMap.value=v,g.envMapRotation.value.setFromMatrix4(A1.makeRotationFromEuler(x)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(um),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,M,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=v*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ri&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let M=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function C1(s,e,t,i){let n={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,b){let w=b.program;i.uniformBlockBinding(x,w)}function c(x,b){let w=n[x.id];w===void 0&&(g(x),w=h(x),n[x.id]=w,x.addEventListener("dispose",M));let T=b.program;i.updateUBOMapping(x,T);let y=e.render.frame;r[x.id]!==y&&(d(x),r[x.id]=y)}function h(x){let b=u();x.__bindingPointIndex=b;let w=s.createBuffer(),T=x.__size,y=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,T,y),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,w),w}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return ze("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let b=n[x.id],w=x.uniforms,T=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let y=0,S=w.length;y<S;y++){let R=w[y];if(Array.isArray(R))for(let P=0,I=R.length;P<I;P++)f(R[P],y,P,T);else f(R,y,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(x,b,w,T){if(_(x,b,w,T)===!0){let y=x.__offset,S=x.value;if(Array.isArray(S)){let R=0;for(let P=0;P<S.length;P++){let I=S[P],N=p(I);m(I,x.__data,R),typeof I!="number"&&typeof I!="boolean"&&!I.isMatrix3&&!ArrayBuffer.isView(I)&&(R+=N.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(S,x.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,y,x.__data)}}function m(x,b,w){typeof x=="number"||typeof x=="boolean"?b[0]=x:x.isMatrix3?(b[0]=x.elements[0],b[1]=x.elements[1],b[2]=x.elements[2],b[3]=0,b[4]=x.elements[3],b[5]=x.elements[4],b[6]=x.elements[5],b[7]=0,b[8]=x.elements[6],b[9]=x.elements[7],b[10]=x.elements[8],b[11]=0):ArrayBuffer.isView(x)?b.set(new x.constructor(x.buffer,x.byteOffset,b.length)):x.toArray(b,w)}function _(x,b,w,T){let y=x.value,S=b+"_"+w;if(T[S]===void 0)return typeof y=="number"||typeof y=="boolean"?T[S]=y:ArrayBuffer.isView(y)?T[S]=y.slice():T[S]=y.clone(),!0;{let R=T[S];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return T[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function g(x){let b=x.uniforms,w=0,T=16;for(let S=0,R=b.length;S<R;S++){let P=Array.isArray(b[S])?b[S]:[b[S]];for(let I=0,N=P.length;I<N;I++){let D=P[I],F=Array.isArray(D.value)?D.value:[D.value];for(let k=0,$=F.length;k<$;k++){let te=F[k],W=p(te),j=w%T,ie=j%W.boundary,xe=j+ie;w+=ie,xe!==0&&T-xe<W.storage&&(w+=T-xe),D.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=w,w+=W.storage}}}let y=w%T;return y>0&&(w+=T-y),x.__size=w,x.__cache={},this}function p(x){let b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=48,b.storage=48):x.isMatrix4?(b.boundary=64,b.storage=64):x.isTexture?Ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(b.boundary=16,b.storage=x.byteLength):Ie("WebGLRenderer: Unsupported uniform value type.",x),b}function M(x){let b=x.target;b.removeEventListener("dispose",M);let w=a.indexOf(b.__bindingPointIndex);a.splice(w,1),s.deleteBuffer(n[b.id]),delete n[b.id],delete r[b.id]}function v(){for(let x in n)s.deleteBuffer(n[x]);a=[],n={},r={}}return{bind:l,update:c,dispose:v}}var P1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_n=null;function I1(){return _n===null&&(_n=new Oi(P1,16,16,gs,ut),_n.name="DFG_LUT",_n.minFilter=ft,_n.magFilter=ft,_n.wrapS=Mi,_n.wrapT=Mi,_n.generateMipmaps=!1,_n.needsUpdate=!0),_n}var Oc=class{constructor(e={}){let{canvas:t=Ap(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ui}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let _=f,g=new Set([tc,ec,Ql]),p=new Set([ui,an,kr,ms,jl,Kl]),M=new Uint32Array(4),v=new Int32Array(4),x=new C,b=null,w=null,T=[],y=[],S=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,I=null,N=null,D=null,F=null;this._outputColorSpace=it;let k=0,$=0,te=null,W=-1,j=null,ie=new ot,xe=new ot,se=null,Ce=new oe(0),Te=0,qe=t.width,Y=t.height,J=1,me=null,Be=null,Me=new ot(0,0,qe,Y),We=new ot(0,0,qe,Y),Dt=!1,Xe=new Rr,tt=!1,lt=!1,Ye=new Ue,gt=new C,Bt=new ot,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_t=!1;function Rt(){return te===null?J:1}let O=i;function Wt(A,U){return t.getContext(A,U)}let nt,L,E,z,X,Z,ae,he,K,ee,ue,Le,ce,le,Ee,Ne,ke,B,fe,Q,pe,ye,re;try{let A={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",St,!1),t.addEventListener("webglcontextrestored",ct,!1),t.addEventListener("webglcontextcreationerror",Zi,!1),O===null){let U="webgl2";if(O=Wt(U,A),O===null)throw Wt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Fe()}catch(A){throw t.removeEventListener("webglcontextlost",St,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",Zi,!1),ze("WebGLRenderer: "+A.message),A}function Fe(){nt=new Bv(O),nt.init(),pe=new w1(O,nt),L=new Rv(O,nt,e,pe),E=new b1(O,nt),L.reversedDepthBuffer&&d&&E.buffers.depth.setReversed(!0),N=O.createFramebuffer(),D=O.createFramebuffer(),F=O.createFramebuffer(),z=new Hv(O),X=new l1,Z=new S1(O,nt,E,X,L,pe,z),ae=new Ov(R),he=new Gg(O),ye=new Tv(O,he),K=new zv(O,he,z,ye),ee=new Gv(O,K,he,ye,z),B=new Vv(O,L,Z),Ee=new Cv(X),ue=new o1(R,ae,nt,L,ye,Ee),Le=new R1(R,X),ce=new h1,le=new g1(nt),ke=new Ev(R,ae,E,ee,m,l),Ne=new M1(R,ee,L),re=new C1(O,z,L,E),fe=new Av(O,nt,z),Q=new kv(O,nt,z),z.programs=ue.programs,R.capabilities=L,R.extensions=nt,R.properties=X,R.renderLists=ce,R.shadowMap=Ne,R.state=E,R.info=z}_!==ui&&(S=new Xv(_,t.width,t.height,o,n,r));let Pe=new ed(R,O);this.xr=Pe,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let A=nt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=nt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(A){A!==void 0&&(J=A,this.setSize(qe,Y,!1))},this.getSize=function(A){return A.set(qe,Y)},this.setSize=function(A,U,q=!0){if(Pe.isPresenting){Ie("WebGLRenderer: Can't change size while VR device is presenting.");return}qe=A,Y=U,t.width=Math.floor(A*J),t.height=Math.floor(U*J),q===!0&&(t.style.width=A+"px",t.style.height=U+"px"),S!==null&&S.setSize(t.width,t.height),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(qe*J,Y*J).floor()},this.setDrawingBufferSize=function(A,U,q){qe=A,Y=U,J=q,t.width=Math.floor(A*q),t.height=Math.floor(U*q),this.setViewport(0,0,A,U)},this.setEffects=function(A){if(_===ui){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let U=0;U<A.length;U++)if(A[U].isOutputPass===!0){Ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ie)},this.getViewport=function(A){return A.copy(Me)},this.setViewport=function(A,U,q,V){A.isVector4?Me.set(A.x,A.y,A.z,A.w):Me.set(A,U,q,V),E.viewport(ie.copy(Me).multiplyScalar(J).round())},this.getScissor=function(A){return A.copy(We)},this.setScissor=function(A,U,q,V){A.isVector4?We.set(A.x,A.y,A.z,A.w):We.set(A,U,q,V),E.scissor(xe.copy(We).multiplyScalar(J).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(A){E.setScissorTest(Dt=A)},this.setOpaqueSort=function(A){me=A},this.setTransparentSort=function(A){Be=A},this.getClearColor=function(A){return A.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,q=!0){let V=0;if(A){let G=!1;if(te!==null){let ve=te.texture.format;G=g.has(ve)}if(G){let ve=te.texture.type,we=p.has(ve),_e=ke.getClearColor(),Ae=ke.getClearAlpha(),De=_e.r,Ze=_e.g,et=_e.b;we?(M[0]=De,M[1]=Ze,M[2]=et,M[3]=Ae,O.clearBufferuiv(O.COLOR,0,M)):(v[0]=De,v[1]=Ze,v[2]=et,v[3]=Ae,O.clearBufferiv(O.COLOR,0,v))}else V|=O.COLOR_BUFFER_BIT}U&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),I=A},this.dispose=function(){t.removeEventListener("webglcontextlost",St,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",Zi,!1),ke.dispose(),ce.dispose(),le.dispose(),X.dispose(),ae.dispose(),ee.dispose(),ye.dispose(),re.dispose(),ue.dispose(),Pe.dispose(),Pe.removeEventListener("sessionstart",jd),Pe.removeEventListener("sessionend",Kd),Ss.stop()};function St(A){A.preventDefault(),ma("WebGLRenderer: Context Lost."),P=!0}function ct(){ma("WebGLRenderer: Context Restored."),P=!1;let A=z.autoReset,U=Ne.enabled,q=Ne.autoUpdate,V=Ne.needsUpdate,G=Ne.type;Fe(),z.autoReset=A,Ne.enabled=U,Ne.autoUpdate=q,Ne.needsUpdate=V,Ne.type=G}function Zi(A){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ln(A){let U=A.target;U.removeEventListener("dispose",ln),n0(U)}function n0(A){s0(A),X.remove(A)}function s0(A){let U=X.get(A).programs;U!==void 0&&(U.forEach(function(q){ue.releaseProgram(q)}),A.isShaderMaterial&&ue.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,q,V,G,ve){U===null&&(U=Qt);let we=G.isMesh&&G.matrixWorld.determinantAffine()<0,_e=o0(A,U,q,V,G);E.setMaterial(V,we);let Ae=q.index,De=1;if(V.wireframe===!0){if(Ae=K.getWireframeAttribute(q),Ae===void 0)return;De=2}let Ze=q.drawRange,et=q.attributes.position,Re=Ze.start*De,ht=(Ze.start+Ze.count)*De;ve!==null&&(Re=Math.max(Re,ve.start*De),ht=Math.min(ht,(ve.start+ve.count)*De)),Ae!==null?(Re=Math.max(Re,0),ht=Math.min(ht,Ae.count)):et!=null&&(Re=Math.max(Re,0),ht=Math.min(ht,et.count));let Xt=ht-Re;if(Xt<0||Xt===1/0)return;ye.setup(G,V,_e,q,Ae);let At,vt=fe;if(Ae!==null&&(At=he.get(Ae),vt=Q,vt.setIndex(At)),G.isMesh)V.wireframe===!0?(E.setLineWidth(V.wireframeLinewidth*Rt()),vt.setMode(O.LINES)):vt.setMode(O.TRIANGLES);else if(G.isLine){let li=V.linewidth;li===void 0&&(li=1),E.setLineWidth(li*Rt()),G.isLineSegments?vt.setMode(O.LINES):G.isLineLoop?vt.setMode(O.LINE_LOOP):vt.setMode(O.LINE_STRIP)}else G.isPoints?vt.setMode(O.POINTS):G.isSprite&&vt.setMode(O.TRIANGLES);if(G.isBatchedMesh)if(nt.get("WEBGL_multi_draw"))vt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let li=G._multiDrawStarts,Se=G._multiDrawCounts,mi=G._multiDrawCount,st=Ae?he.get(Ae).bytesPerElement:1,Ni=X.get(V).currentProgram.getUniforms();for(let cn=0;cn<mi;cn++)Ni.setValue(O,"_gl_DrawID",cn),vt.render(li[cn]/st,Se[cn])}else if(G.isInstancedMesh)vt.renderInstances(Re,Xt,G.count);else if(q.isInstancedBufferGeometry){let li=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Se=Math.min(q.instanceCount,li);vt.renderInstances(Re,Xt,Se)}else vt.render(Re,Xt)};function Zd(A,U,q,V){I!==null&&A.isNodeMaterial&&I.setObject(V,A),tt===!0&&Ee.setState(A,q,!1),A.transparent===!0&&A.side===Ke&&A.forceSinglePass===!1?(A.side=ri,A.needsUpdate=!0,Bo(A,U,V),A.side=Gi,A.needsUpdate=!0,Bo(A,U,V),A.side=Ke):Bo(A,U,V)}this.compile=function(A,U,q=null){q===null&&(q=A),I!==null&&I.renderStart(A,U,q),w=le.get(q),w.init(U),y.push(w),q.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),A!==q&&A.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),w.setupLights(),I!==null&&I.updateLights(w.state.lightsArray),lt=this.localClippingEnabled,tt=Ee.init(this.clippingPlanes,lt),tt===!0&&Ee.setGlobalState(this.clippingPlanes,U),I!==null&&Ne.render(w.state.shadowsArray,q,U);let V=new Set;return A.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ve=G.material;if(ve)if(Array.isArray(ve))for(let we=0;we<ve.length;we++){let _e=ve[we];Zd(_e,q,U,G),V.add(_e)}else Zd(ve,q,U,G),V.add(ve)}),w=y.pop(),I!==null&&I.renderEnd(),V},this.compileAsync=function(A,U,q=null){let V=this.compile(A,U,q);return new Promise(G=>{function ve(){if(V.forEach(function(we){let Ae=X.get(we).currentProgram;(Ae===void 0||Ae.isReady())&&V.delete(we)}),V.size===0){G(A);return}setTimeout(ve,10)}nt.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let bh=null;function r0(A){bh&&bh(A)}function jd(){Ss.stop()}function Kd(){Ss.start()}let Ss=new rm;Ss.setAnimationLoop(r0),typeof self!="undefined"&&Ss.setContext(self),this.setAnimationLoop=function(A){bh=A,Pe.setAnimationLoop(A),A===null?Ss.stop():Ss.start()},Pe.addEventListener("sessionstart",jd),Pe.addEventListener("sessionend",Kd),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;I!==null&&I.renderStart(A,U);let q=Pe.enabled===!0&&Pe.isPresenting===!0,V=S!==null&&(te===null||q)&&S.begin(R,te);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Pe.enabled===!0&&Pe.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(Pe.cameraAutoUpdate===!0&&Pe.updateCamera(U),U=Pe.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,U,te),w=le.get(A,y.length),w.init(U),w.state.textureUnits=Z.getTextureUnits(),y.push(w),Ye.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Xe.setFromProjectionMatrix(Ye,en,U.reversedDepth),lt=this.localClippingEnabled,tt=Ee.init(this.clippingPlanes,lt),b=ce.get(A,T.length),b.init(),T.push(b),Pe.enabled===!0&&Pe.isPresenting===!0){let we=R.xr.getDepthSensingMesh();we!==null&&Sh(we,U,-1/0,R.sortObjects)}Sh(A,U,0,R.sortObjects),b.finish(),I!==null&&I.updateLights(w.state.lightsArray),R.sortObjects===!0&&b.sort(me,Be),_t=Pe.enabled===!1||Pe.isPresenting===!1||Pe.hasDepthSensing()===!1,_t&&ke.addToRenderList(b,A),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),tt===!0&&Ee.beginShadows();let G=w.state.shadowsArray;if(Ne.render(G,A,U),tt===!0&&Ee.endShadows(),(V&&S.hasRenderPass())===!1){let we=b.opaque,_e=b.transmissive;if(w.setupLights(),U.isArrayCamera){let Ae=U.cameras;if(_e.length>0)for(let De=0,Ze=Ae.length;De<Ze;De++){let et=Ae[De];Qd(we,_e,A,et)}_t&&ke.render(A);for(let De=0,Ze=Ae.length;De<Ze;De++){let et=Ae[De];Jd(b,A,et,et.viewport)}}else _e.length>0&&Qd(we,_e,A,U),_t&&ke.render(A),Jd(b,A,U)}te!==null&&$===0&&(Z.updateMultisampleRenderTarget(te),Z.updateRenderTargetMipmap(te)),V&&S.end(R),A.isScene===!0&&A.onAfterRender(R,A,U),ye.resetDefaultState(),W=-1,j=null,y.pop(),y.length>0?(w=y[y.length-1],Z.setTextureUnits(w.state.textureUnits),tt===!0&&Ee.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,T.pop(),T.length>0?b=T[T.length-1]:b=null,I!==null&&I.renderEnd()};function Sh(A,U,q,V){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLightProbeGrid)w.pushLightProbeGrid(A);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||A.intersectsFrustum(Xe)){V&&Bt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ye);let we=ee.update(A),_e=A.material;_e.visible&&b.push(A,we,_e,q,Bt.z,null,U)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||A.intersectsFrustum(Xe))){let we=ee.update(A),_e=A.material;if(V&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Bt.copy(A.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Bt.copy(we.boundingSphere.center)),Bt.applyMatrix4(A.matrixWorld).applyMatrix4(Ye)),Array.isArray(_e)){let Ae=we.groups;for(let De=0,Ze=Ae.length;De<Ze;De++){let et=Ae[De],Re=_e[et.materialIndex];Re&&Re.visible&&b.push(A,we,Re,q,Bt.z,et,U)}}else _e.visible&&b.push(A,we,_e,q,Bt.z,null,U)}}let ve=A.children;for(let we=0,_e=ve.length;we<_e;we++)Sh(ve[we],U,q,V)}function Jd(A,U,q,V){let{opaque:G,transmissive:ve,transparent:we}=A;w.setupLightsView(q),tt===!0&&Ee.setGlobalState(R.clippingPlanes,q),V&&E.viewport(ie.copy(V)),G.length>0&&Oo(G,U,q),ve.length>0&&Oo(ve,U,q),we.length>0&&Oo(we,U,q),E.buffers.depth.setTest(!0),E.buffers.depth.setMask(!0),E.buffers.color.setMask(!0),E.setPolygonOffset(!1)}function Qd(A,U,q,V){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[V.id]===void 0){let Re=nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[V.id]=new pt(1,1,{generateMipmaps:!0,type:Re?ut:ui,minFilter:Xi,samples:Math.max(4,L.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$e.workingColorSpace})}let ve=w.state.transmissionRenderTarget[V.id],we=V.viewport||ie;ve.setSize(we.z*R.transmissionResolutionScale,we.w*R.transmissionResolutionScale);let _e=R.getRenderTarget(),Ae=R.getActiveCubeFace(),De=R.getActiveMipmapLevel();R.setRenderTarget(ve),R.getClearColor(Ce),Te=R.getClearAlpha(),Te<1&&R.setClearColor(16777215,.5),R.clear(),_t&&ke.render(q);let Ze=R.toneMapping;R.toneMapping=rn;let et=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),w.setupLightsView(V),tt===!0&&Ee.setGlobalState(R.clippingPlanes,V),Oo(A,q,V),Z.updateMultisampleRenderTarget(ve),Z.updateRenderTargetMipmap(ve),nt.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let ht=0,Xt=U.length;ht<Xt;ht++){let At=U[ht],{object:vt,geometry:li,material:Se,group:mi}=At;if(Se.side===Ke&&vt.layers.test(V.layers)){let st=Se.side;Se.side=ri,Se.needsUpdate=!0,ef(vt,q,V,li,Se,mi),Se.side=st,Se.needsUpdate=!0,Re=!0}}Re===!0&&(Z.updateMultisampleRenderTarget(ve),Z.updateRenderTargetMipmap(ve))}R.setRenderTarget(_e,Ae,De),R.setClearColor(Ce,Te),et!==void 0&&(V.viewport=et),R.toneMapping=Ze}function Oo(A,U,q){let V=U.isScene===!0?U.overrideMaterial:null;for(let G=0,ve=A.length;G<ve;G++){let we=A[G],{object:_e,geometry:Ae,group:De}=we,Ze=we.material;Ze.allowOverride===!0&&V!==null&&(Ze=V),_e.layers.test(q.layers)&&ef(_e,U,q,Ae,Ze,De)}}function ef(A,U,q,V,G,ve){I!==null&&G.isNodeMaterial&&I.setObject(A,G),A.onBeforeRender(R,U,q,V,G,ve),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(R,U,q,V,A,ve),G.transparent===!0&&G.side===Ke&&G.forceSinglePass===!1?(G.side=ri,G.needsUpdate=!0,R.renderBufferDirect(q,U,V,G,A,ve),G.side=Gi,G.needsUpdate=!0,R.renderBufferDirect(q,U,V,G,A,ve),G.side=Ke):R.renderBufferDirect(q,U,V,G,A,ve),A.onAfterRender(R,U,q,V,G,ve)}function Bo(A,U,q){U.isScene!==!0&&(U=Qt);let V=X.get(A),G=w.state.lights,ve=w.state.shadowsArray,we=G.state.version,_e=ue.getParameters(A,G.state,ve,U,q,w.state.lightProbeGridArray),Ae=ue.getProgramCacheKey(_e),De=V.programs;V.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let Ze=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;V.envMap=ae.get(A.envMap||V.environment,Ze),V.envMapRotation=V.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,De===void 0&&(A.addEventListener("dispose",ln),De=new Map,V.programs=De);let et=De.get(Ae);if(et!==void 0){if(V.currentProgram===et&&V.lightsStateVersion===we)return nf(A,_e),et}else _e.uniforms=ue.getUniforms(A),I!==null&&A.isNodeMaterial&&I.build(A,q,_e),A.onBeforeCompile(_e,R),et=ue.acquireProgram(_e,Ae),De.set(Ae,et),V.uniforms=_e.uniforms;let Re=V.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Re.clippingPlanes=Ee.uniform),nf(A,_e),V.needsLights=c0(A),V.lightsStateVersion=we,V.needsLights&&(Re.ambientLightColor.value=G.state.ambient,Re.lightProbe.value=G.state.probe,Re.sunLights.value=G.state.sun,Re.sunLightShadows.value=G.state.sunShadow,Re.directionalLights.value=G.state.directional,Re.directionalLightShadows.value=G.state.directionalShadow,Re.spotLights.value=G.state.spot,Re.spotLightShadows.value=G.state.spotShadow,Re.rectAreaLights.value=G.state.rectArea,Re.ltc_1.value=G.state.rectAreaLTC1,Re.ltc_2.value=G.state.rectAreaLTC2,Re.pointLights.value=G.state.point,Re.pointLightShadows.value=G.state.pointShadow,Re.hemisphereLights.value=G.state.hemi,Re.sunShadowMatrix.value=G.state.sunShadowMatrix,Re.sunShadowCascade.value=G.state.sunShadowCascade,Re.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Re.spotLightMatrix.value=G.state.spotLightMatrix,Re.spotLightMap.value=G.state.spotLightMap,Re.pointShadowMatrix.value=G.state.pointShadowMatrix),V.lightProbeGrid=w.state.lightProbeGridArray.length>0,V.currentProgram=et,V.uniformsList=null,et}function tf(A){if(A.uniformsList===null){let U=A.currentProgram.getUniforms();A.uniformsList=Wr.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function nf(A,U){let q=X.get(A);q.outputColorSpace=U.outputColorSpace,q.batching=U.batching,q.batchingColor=U.batchingColor,q.instancing=U.instancing,q.instancingColor=U.instancingColor,q.instancingMorph=U.instancingMorph,q.skinning=U.skinning,q.morphTargets=U.morphTargets,q.morphNormals=U.morphNormals,q.morphColors=U.morphColors,q.morphTargetsCount=U.morphTargetsCount,q.numClippingPlanes=U.numClippingPlanes,q.numIntersection=U.numClipIntersection,q.vertexAlphas=U.vertexAlphas,q.vertexTangents=U.vertexTangents,q.toneMapping=U.toneMapping}function a0(A,U){if(A.length===0)return null;if(A.length===1)return A[0].texture!==null?A[0]:null;x.setFromMatrixPosition(U.matrixWorld);for(let q=0,V=A.length;q<V;q++){let G=A[q];if(G.texture!==null&&G.boundingBox.containsPoint(x))return G}return null}function o0(A,U,q,V,G){U.isScene!==!0&&(U=Qt),Z.resetTextureUnits();let ve=U.fog,we=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,_e=te===null?R.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:$e.workingColorSpace,Ae=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,De=ae.get(V.envMap||we,Ae),Ze=V.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,et=!!q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Re=!!q.morphAttributes.position,ht=!!q.morphAttributes.normal,Xt=!!q.morphAttributes.color,At=rn;V.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(At=R.toneMapping);let vt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,li=vt!==void 0?vt.length:0,Se=X.get(V),mi=w.state.lights;if(tt===!0&&(lt===!0||A!==j)){let wt=A===j&&V.id===W;Ee.setState(V,A,wt)}let st=!1;V.version===Se.__version?(Se.needsLights&&Se.lightsStateVersion!==mi.state.version||Se.outputColorSpace!==_e||G.isBatchedMesh&&Se.batching===!1||!G.isBatchedMesh&&Se.batching===!0||G.isBatchedMesh&&Se.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Se.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Se.instancing===!1||!G.isInstancedMesh&&Se.instancing===!0||G.isSkinnedMesh&&Se.skinning===!1||!G.isSkinnedMesh&&Se.skinning===!0||G.isInstancedMesh&&Se.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Se.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Se.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Se.instancingMorph===!1&&G.morphTexture!==null||Se.envMap!==De||V.fog===!0&&Se.fog!==ve||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==Ee.numPlanes||Se.numIntersection!==Ee.numIntersection)||Se.vertexAlphas!==Ze||Se.vertexTangents!==et||Se.morphTargets!==Re||Se.morphNormals!==ht||Se.morphColors!==Xt||Se.toneMapping!==At||Se.morphTargetsCount!==li||!!Se.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(st=!0):(st=!0,Se.__version=V.version);let Ni=Se.currentProgram;st===!0&&(Ni=Bo(V,U,G),I&&V.isNodeMaterial&&I.onUpdateProgram(V,Ni,Se));let cn=!1,Yn=!1,er=!1,xt=Ni.getUniforms(),kt=Se.uniforms;if(E.useProgram(Ni.program)&&(cn=!0,Yn=!0,er=!0),V.id!==W&&(W=V.id,Yn=!0),Se.needsLights){let wt=a0(w.state.lightProbeGridArray,G);Se.lightProbeGrid!==wt&&(Se.lightProbeGrid=wt,Yn=!0)}if(cn||j!==A){E.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),xt.setValue(O,"projectionMatrix",A.projectionMatrix),xt.setValue(O,"viewMatrix",A.matrixWorldInverse);let jn=xt.map.cameraPosition;jn!==void 0&&jn.setValue(O,gt.setFromMatrixPosition(A.matrixWorld)),L.logarithmicDepthBuffer&&xt.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&xt.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),j!==A&&(j=A,Yn=!0,er=!0)}if(Se.needsLights&&(mi.state.sunShadowMap.length>0&&xt.setValue(O,"sunShadowMap",mi.state.sunShadowMap,Z),mi.state.directionalShadowMap.length>0&&xt.setValue(O,"directionalShadowMap",mi.state.directionalShadowMap,Z),mi.state.spotShadowMap.length>0&&xt.setValue(O,"spotShadowMap",mi.state.spotShadowMap,Z),mi.state.pointShadowMap.length>0&&xt.setValue(O,"pointShadowMap",mi.state.pointShadowMap,Z)),G.isSkinnedMesh){xt.setOptional(O,G,"bindMatrix"),xt.setOptional(O,G,"bindMatrixInverse");let wt=G.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),xt.setValue(O,"boneTexture",wt.boneTexture,Z))}G.isBatchedMesh&&(xt.setOptional(O,G,"batchingTexture"),xt.setValue(O,"batchingTexture",G._matricesTexture,Z),xt.setOptional(O,G,"batchingIdTexture"),xt.setValue(O,"batchingIdTexture",G._indirectTexture,Z),xt.setOptional(O,G,"batchingColorTexture"),G._colorsTexture!==null&&xt.setValue(O,"batchingColorTexture",G._colorsTexture,Z));let Zn=q.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&B.update(G,q,Ni),(Yn||Se.receiveShadow!==G.receiveShadow)&&(Se.receiveShadow=G.receiveShadow,xt.setValue(O,"receiveShadow",G.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(kt.envMapIntensity.value=U.environmentIntensity),kt.dfgLUT!==void 0&&(kt.dfgLUT.value=I1()),Yn){if(xt.setValue(O,"toneMappingExposure",R.toneMappingExposure),Se.needsLights&&l0(kt,er),ve&&V.fog===!0&&Le.refreshFogUniforms(kt,ve),Le.refreshMaterialUniforms(kt,V,J,Y,w.state.transmissionRenderTarget[A.id]),Se.needsLights&&Se.lightProbeGrid){let wt=Se.lightProbeGrid;kt.probesSH.value=wt.texture,kt.probesMin.value.copy(wt.boundingBox.min),kt.probesMax.value.copy(wt.boundingBox.max),kt.probesResolution.value.copy(wt.resolution)}Wr.upload(O,tf(Se),kt,Z)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Wr.upload(O,tf(Se),kt,Z),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&xt.setValue(O,"center",G.center),xt.setValue(O,"modelViewMatrix",G.modelViewMatrix),xt.setValue(O,"normalMatrix",G.normalMatrix),xt.setValue(O,"modelMatrix",G.matrixWorld),V.uniformsGroups!==void 0){let wt=V.uniformsGroups;for(let jn=0,tr=wt.length;jn<tr;jn++){let rf=wt[jn];re.update(rf,Ni),re.bind(rf,Ni)}}return Ni}function l0(A,U){A.ambientLightColor.needsUpdate=U,A.lightProbe.needsUpdate=U,A.sunLights.needsUpdate=U,A.sunLightShadows.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function c0(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(A,U,q){let V=X.get(A);V.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),X.get(A.texture).__webglTexture=U,X.get(A.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){let q=X.get(A);q.__webglFramebuffer=U,q.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(A,U=0,q=0){te=A,k=U,$=q;let V=null,G=!1,ve=!1;if(A){let _e=X.get(A);if(_e.__useDefaultFramebuffer!==void 0){E.bindFramebuffer(O.FRAMEBUFFER,_e.__webglFramebuffer),ie.copy(A.viewport),xe.copy(A.scissor),se=A.scissorTest,E.viewport(ie),E.scissor(xe),E.setScissorTest(se),W=-1;return}else if(_e.__webglFramebuffer===void 0)Z.setupRenderTarget(A);else if(_e.__hasExternalTextures)Z.rebindTextures(A,X.get(A.texture).__webglTexture,X.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ze=A.depthTexture;if(_e.__boundDepthTexture!==Ze){if(Ze!==null&&X.has(Ze)&&(A.width!==Ze.image.width||A.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(A)}}let Ae=A.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(ve=!0);let De=X.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(De[U])?V=De[U][q]:V=De[U],G=!0):A.samples>0&&Z.useMultisampledRTT(A)===!1?V=X.get(A).__webglMultisampledFramebuffer:Array.isArray(De)?V=De[q]:V=De,ie.copy(A.viewport),xe.copy(A.scissor),se=A.scissorTest}else ie.copy(Me).multiplyScalar(J).floor(),xe.copy(We).multiplyScalar(J).floor(),se=Dt;if(q!==0&&(V=N),E.bindFramebuffer(O.FRAMEBUFFER,V)&&E.drawBuffers(A,V),E.viewport(ie),E.scissor(xe),E.setScissorTest(se),G){let _e=X.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,_e.__webglTexture,q)}else if(ve){let _e=U;for(let Ae=0;Ae<A.textures.length;Ae++){let De=X.get(A.textures[Ae]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ae,De.__webglTexture,q,_e)}}else if(A!==null&&q!==0){let _e=X.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,_e.__webglTexture,q)}W=-1};function sf(A){let U=X.get(A);return(U.__readFormat!==A.format||U.__readType!==A.type)&&(U.__readFormat=A.format,U.__readType=A.type,U.__formatReadable=L.textureFormatReadable(A.format),U.__typeReadable=L.textureTypeReadable(A.type)),U}this.readRenderTargetPixels=function(A,U,q,V,G,ve,we,_e=0){if(!(A&&A.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=X.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&we!==void 0&&(Ae=Ae[we]),Ae){E.bindFramebuffer(O.FRAMEBUFFER,Ae);try{let De=A.textures[_e],Ze=De.format,et=De.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+_e);let Re=sf(De);if(Re.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Re.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-V&&q>=0&&q<=A.height-G&&O.readPixels(U,q,V,G,pe.convert(Ze),pe.convert(et),ve)}finally{let De=te!==null?X.get(te).__webglFramebuffer:null;E.bindFramebuffer(O.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(A,U,q,V,G,ve,we,_e=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=X.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&we!==void 0&&(Ae=Ae[we]),Ae)if(U>=0&&U<=A.width-V&&q>=0&&q<=A.height-G){E.bindFramebuffer(O.FRAMEBUFFER,Ae);let De=A.textures[_e],Ze=De.format,et=De.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+_e);let Re=sf(De);if(Re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ht=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ht),O.bufferData(O.PIXEL_PACK_BUFFER,ve.byteLength,O.STREAM_READ),O.readPixels(U,q,V,G,pe.convert(Ze),pe.convert(et),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Xt=te!==null?X.get(te).__webglFramebuffer:null;E.bindFramebuffer(O.FRAMEBUFFER,Xt);let At=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Cp(O,At,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ht),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ve),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ht),O.deleteSync(At),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,q=0){let V=Math.pow(2,-q),G=Math.floor(A.image.width*V),ve=Math.floor(A.image.height*V),we=U!==null?U.x:0,_e=U!==null?U.y:0;Z.setTexture2D(A,0),O.copyTexSubImage2D(O.TEXTURE_2D,q,0,0,we,_e,G,ve),E.unbindTexture()},this.copyTextureToTexture=function(A,U,q=null,V=null,G=0,ve=0){let we,_e,Ae,De,Ze,et,Re,ht,Xt,At=A.isCompressedTexture?A.mipmaps[ve]:A.image;if(q!==null)we=q.max.x-q.min.x,_e=q.max.y-q.min.y,Ae=q.isBox3?q.max.z-q.min.z:1,De=q.min.x,Ze=q.min.y,et=q.isBox3?q.min.z:0;else{let kt=Math.pow(2,-G);we=Math.floor(At.width*kt),_e=Math.floor(At.height*kt),A.isDataArrayTexture?Ae=At.depth:A.isData3DTexture?Ae=Math.floor(At.depth*kt):Ae=1,De=0,Ze=0,et=0}V!==null?(Re=V.x,ht=V.y,Xt=V.z):(Re=0,ht=0,Xt=0);let vt=pe.convert(U.format),li=pe.convert(U.type),Se;U.isData3DTexture?(Z.setTexture3D(U,0),Se=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Z.setTexture2DArray(U,0),Se=O.TEXTURE_2D_ARRAY):(Z.setTexture2D(U,0),Se=O.TEXTURE_2D),E.activeTexture(O.TEXTURE0),E.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),E.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),E.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let mi=E.getParameter(O.UNPACK_ROW_LENGTH),st=E.getParameter(O.UNPACK_IMAGE_HEIGHT),Ni=E.getParameter(O.UNPACK_SKIP_PIXELS),cn=E.getParameter(O.UNPACK_SKIP_ROWS),Yn=E.getParameter(O.UNPACK_SKIP_IMAGES);E.pixelStorei(O.UNPACK_ROW_LENGTH,At.width),E.pixelStorei(O.UNPACK_IMAGE_HEIGHT,At.height),E.pixelStorei(O.UNPACK_SKIP_PIXELS,De),E.pixelStorei(O.UNPACK_SKIP_ROWS,Ze),E.pixelStorei(O.UNPACK_SKIP_IMAGES,et);let er=A.isDataArrayTexture||A.isData3DTexture,xt=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){let kt=X.get(A),Zn=X.get(U),wt=X.get(kt.__renderTarget),jn=X.get(Zn.__renderTarget);E.bindFramebuffer(O.READ_FRAMEBUFFER,wt.__webglFramebuffer),E.bindFramebuffer(O.DRAW_FRAMEBUFFER,jn.__webglFramebuffer);for(let tr=0;tr<Ae;tr++)er&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,X.get(A).__webglTexture,G,et+tr),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,X.get(U).__webglTexture,ve,Xt+tr)),O.blitFramebuffer(De,Ze,we,_e,Re,ht,we,_e,O.DEPTH_BUFFER_BIT,O.NEAREST);E.bindFramebuffer(O.READ_FRAMEBUFFER,null),E.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(G!==0||A.isRenderTargetTexture||X.has(A)){let kt=X.get(A),Zn=X.get(U);E.bindFramebuffer(O.READ_FRAMEBUFFER,D),E.bindFramebuffer(O.DRAW_FRAMEBUFFER,F);for(let wt=0;wt<Ae;wt++)er?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,kt.__webglTexture,G,et+wt):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,kt.__webglTexture,G),xt?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Zn.__webglTexture,ve,Xt+wt):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Zn.__webglTexture,ve),G!==0?O.blitFramebuffer(De,Ze,we,_e,Re,ht,we,_e,O.COLOR_BUFFER_BIT,O.NEAREST):xt?O.copyTexSubImage3D(Se,ve,Re,ht,Xt+wt,De,Ze,we,_e):O.copyTexSubImage2D(Se,ve,Re,ht,De,Ze,we,_e);E.bindFramebuffer(O.READ_FRAMEBUFFER,null),E.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else xt?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(Se,ve,Re,ht,Xt,we,_e,Ae,vt,li,At.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(Se,ve,Re,ht,Xt,we,_e,Ae,vt,At.data):O.texSubImage3D(Se,ve,Re,ht,Xt,we,_e,Ae,vt,li,At):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ve,Re,ht,we,_e,vt,li,At.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ve,Re,ht,At.width,At.height,vt,At.data):O.texSubImage2D(O.TEXTURE_2D,ve,Re,ht,we,_e,vt,li,At);E.pixelStorei(O.UNPACK_ROW_LENGTH,mi),E.pixelStorei(O.UNPACK_IMAGE_HEIGHT,st),E.pixelStorei(O.UNPACK_SKIP_PIXELS,Ni),E.pixelStorei(O.UNPACK_SKIP_ROWS,cn),E.pixelStorei(O.UNPACK_SKIP_IMAGES,Yn),ve===0&&U.generateMipmaps&&O.generateMipmap(Se),E.unbindTexture()},this.initRenderTarget=function(A){X.get(A).__webglFramebuffer===void 0&&Z.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Z.setTextureCube(A,0):A.isData3DTexture?Z.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Z.setTexture2DArray(A,0):Z.setTexture2D(A,0),E.unbindTexture()},this.resetState=function(){k=0,$=0,te=null,E.reset(),ye.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return en}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}};var dm={type:"change"},id={type:"start"},pm={type:"end"},kc=new fn,fm=new ni,L1=Math.cos(70*co.DEG2RAD),Jt=new C,Ei=2*Math.PI,mt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},td=1e-6,Hc=class extends Xa{constructor(e,t=null){super(e,t),this.state=mt.NONE,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ds.ROTATE,MIDDLE:ds.DOLLY,RIGHT:ds.PAN},this.touches={ONE:fs.ROTATE,TWO:fs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new Ht,this._lastTargetPosition=new C,this._quat=new Ht().setFromUnitVectors(e.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ur,this._sphericalDelta=new Ur,this._scale=1,this._panOffset=new C,this._rotateStart=new ne,this._rotateEnd=new ne,this._rotateDelta=new ne,this._panStart=new ne,this._panEnd=new ne,this._panDelta=new ne,this._dollyStart=new ne,this._dollyEnd=new ne,this._dollyDelta=new ne,this._dollyDirection=new C,this._mouse=new ne,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=N1.bind(this),this._onPointerDown=D1.bind(this),this._onPointerUp=U1.bind(this),this._onContextMenu=V1.bind(this),this._onMouseWheel=B1.bind(this),this._onKeyDown=z1.bind(this),this._onTouchStart=k1.bind(this),this._onTouchMove=H1.bind(this),this._onMouseDown=F1.bind(this),this._onMouseMove=O1.bind(this),this._interceptControlDown=G1.bind(this),this._interceptControlUp=W1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=mt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let e=this.domElement.getRootNode();e.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),e.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(dm),this.update(),this.state=mt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Jt.copy(t).sub(this.target),Jt.applyQuaternion(this._quat),this._spherical.setFromVector3(Jt),this.autoRotate&&this.state===mt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,n=this.maxAzimuthAngle;isFinite(i)&&isFinite(n)&&(i<-Math.PI?i+=Ei:i>Math.PI&&(i-=Ei),n<-Math.PI?n+=Ei:n>Math.PI&&(n-=Ei),i<=n?this._spherical.theta=Math.max(i,Math.min(n,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+n)/2?Math.max(i,this._spherical.theta):Math.min(n,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Jt.setFromSpherical(this._spherical),Jt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Jt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Jt.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new C(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new C(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Jt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(kc.origin.copy(this.object.position),kc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(kc.direction))<L1?this.object.lookAt(this.target):(fm.setFromNormalAndCoplanarPoint(this.object.up,this.target),kc.intersectPlane(fm,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>td||8*(1-this._lastQuaternion.dot(this.object.quaternion))>td||this._lastTargetPosition.distanceToSquared(this.target)>td?(this.dispatchEvent(dm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Ei/60*this.autoRotateSpeed*e:Ei/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Jt.setFromMatrixColumn(t,0),Jt.multiplyScalar(-e),this._panOffset.add(Jt)}_panUp(e,t){this.screenSpacePanning===!0?Jt.setFromMatrixColumn(t,1):(Jt.setFromMatrixColumn(t,0),Jt.crossVectors(this.object.up,Jt)),Jt.multiplyScalar(e),this._panOffset.add(Jt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let n=this.object.position;Jt.copy(n).sub(this.target);let r=Jt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),n=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=n/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ei*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ei*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._rotateStart.set(i,n)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._panStart.set(i,n)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,n=e.pageY-t.y,r=Math.sqrt(i*i+n*n);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),n=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ei*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ei*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._panEnd.set(i,n)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,n=e.pageY-t.y,r=Math.sqrt(i*i+n*n);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ne,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function D1(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function N1(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function U1(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(pm),this.state=mt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function F1(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ds.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=mt.DOLLY;break;case ds.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=mt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=mt.ROTATE}break;case ds.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=mt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=mt.PAN}break;default:this.state=mt.NONE}this.state!==mt.NONE&&this.dispatchEvent(id)}function O1(s){switch(this.state){case mt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case mt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case mt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function B1(s){this.enabled===!1||this.enableZoom===!1||this.state!==mt.NONE||(s.preventDefault(),this.dispatchEvent(id),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(pm))}function z1(s){this.enabled!==!1&&this._handleKeyDown(s)}function k1(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case fs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=mt.TOUCH_ROTATE;break;case fs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=mt.TOUCH_PAN;break;default:this.state=mt.NONE}break;case 2:switch(this.touches.TWO){case fs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=mt.TOUCH_DOLLY_PAN;break;case fs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=mt.TOUCH_DOLLY_ROTATE;break;default:this.state=mt.NONE}break;default:this.state=mt.NONE}this.state!==mt.NONE&&this.dispatchEvent(id)}function H1(s){switch(this._trackPointer(s),this.state){case mt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case mt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case mt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case mt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=mt.NONE}}function V1(s){this.enabled!==!1&&s.preventDefault()}function G1(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function W1(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var po=class s extends be{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let i=this,n=t.color!==void 0?new oe(t.color):new oe(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||s.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new ni,u=new C,d=new C,f=new C,m=new Ue,_=new C(0,0,-1),g=new ot,p=new C,M=new C,v=new ot,x=new Ue,b=new pt(r,a,{samples:c,type:ut}),w=new je({name:l.name!==void 0?l.name:"unspecified",uniforms:ai.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});w.uniforms.tDiffuse.value=b.texture,w.uniforms.color.value=n,w.uniforms.textureMatrix.value=x,this.material=w,this.onBeforeRender=function(T,y,S){let R=this.getReflectionCamera(S);if(d.setFromMatrixPosition(i.matrixWorld),f.setFromMatrixPosition(S.matrixWorld),m.extractRotation(i.matrixWorld),u.set(0,0,1),u.applyMatrix4(m),p.subVectors(d,f),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(d),m.extractRotation(S.matrixWorld),_.set(0,0,-1),_.applyMatrix4(m),_.add(f),M.subVectors(d,_),M.reflect(u).negate(),M.add(d),R.position.copy(p),R.up.set(0,1,0),R.up.applyMatrix4(m),R.up.reflect(u),R.lookAt(M),R.far=S.far,R.updateMatrixWorld(),R.projectionMatrix.copy(S.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(R.projectionMatrix),x.multiply(R.matrixWorldInverse),x.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(R.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let I=R.projectionMatrix;R.isOrthographicCamera?(v.x=(Math.sign(g.x)+I.elements[8])/I.elements[0],v.y=(Math.sign(g.y)+I.elements[9])/I.elements[5],v.z=-S.far,v.w=1):(v.x=(Math.sign(g.x)+I.elements[8])/I.elements[0],v.y=(Math.sign(g.y)+I.elements[9])/I.elements[5],v.z=-1,v.w=(1+I.elements[10])/I.elements[14]),g.multiplyScalar(2/g.dot(v)),I.elements[2]=g.x,I.elements[6]=g.y,R.isOrthographicCamera?(I.elements[10]=g.z-o,I.elements[14]=g.w-1):(I.elements[10]=g.z+1-o,I.elements[14]=g.w),i.visible=!1;let N=T.getRenderTarget(),D=T.xr.enabled,F=T.shadowMap.autoUpdate;T.xr.enabled=!1,T.shadowMap.autoUpdate=!1,T.setRenderTarget(b),T.state.buffers.depth.setMask(!0),T.autoClear===!1&&T.clear(),T.render(y,R),T.xr.enabled=D,T.shadowMap.autoUpdate=F,T.setRenderTarget(N);let k=S.viewport;k!==void 0&&T.state.viewport(k),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),i.material.dispose()},this.getReflectionCamera=function(T){let y=this._reflectionCameras.get(T);return y===void 0&&(y=T.clone(),this._reflectionCameras.set(T,y)),y}}};po.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var yn={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var vi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},X1=new Vi(-1,1,1,-1,0,1),nd=class extends Ve{constructor(){super(),this.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new de([0,2,0,0,2,0],2))}},$1=new nd,Mn=class{constructor(e){this._mesh=new be($1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,X1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Vc=class extends vi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof je?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ai.clone(e.uniforms),this.material=new je({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Mn(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var mo=class extends vi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let n=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}},Gc=class extends vi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Wc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new ne);this._width=i.width,this._height=i.height,t=new pt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ut}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Vc(yn),this.copyPass.material.blending=Vt,this.timer=new Ga}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let n=0,r=this.passes.length;n<r;n++){let a=this.passes[n];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}mo!==void 0&&(a instanceof mo?i=!0:a instanceof Gc&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ne);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Xc=class extends vi{constructor(e,t,i=null,n=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new oe}render(e,t,i){let n=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=n}};var go={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ne},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Ue},cameraProjectionMatrixInverse:{value:new Ue},cameraWorldMatrix:{value:new Ue},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new C(-1,-1,-1)},sceneBoxMax:{value:new C(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},xo={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},$c={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function mm(s=5){let e=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),t=q1(e),i=t.length,n=new Uint8Array(i*4);for(let a=0;a<i;++a){let o=t[a],l=2*Math.PI*o/i,c=new C(Math.cos(l),Math.sin(l),0).normalize();n[a*4]=(c.x*.5+.5)*255,n[a*4+1]=(c.y*.5+.5)*255,n[a*4+2]=127,n[a*4+3]=255}let r=new Oi(n,e,e);return r.wrapS=Ut,r.wrapT=Ut,r.needsUpdate=!0,r}function q1(s){let e=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),t=e*e,i=Array(t).fill(0),n=Math.floor(e/2),r=e-1;for(let a=1;a<=t;){if(n===-1&&r===e?(r=e-2,n=0):(r===e&&(r=0),n<0&&(n=e-1)),i[n*e+r]!==0){r-=2,n++;continue}else i[n*e+r]=a++;r++,n--}return i}var _o={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:sd(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ne},cameraProjectionMatrixInverse:{value:new Ue},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function sd(s,e,t){let i=Y1(s,e,t),n="vec3[SAMPLES](";for(let r=0;r<s;r++){let a=i[r];n+=`vec3(${a.x}, ${a.y}, ${a.z})${r<s-1?",":")"}`}return n}function Y1(s,e,t){let i=[];for(let n=0;n<s;n++){let r=2*Math.PI*e*n/s,a=Math.pow(n/(s-1),t);i.push(new C(Math.cos(r),Math.sin(r),a))}return i}var qc=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let i,n,r,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,l=Math.floor(e+o),c=Math.floor(t+o),h=(3-Math.sqrt(3))/6,u=(l+c)*h,d=l-u,f=c-u,m=e-d,_=t-f,g,p;m>_?(g=1,p=0):(g=0,p=1);let M=m-g+h,v=_-p+h,x=m-1+2*h,b=_-1+2*h,w=l&255,T=c&255,y=this.perm[w+this.perm[T]]%12,S=this.perm[w+g+this.perm[T+p]]%12,R=this.perm[w+1+this.perm[T+1]]%12,P=.5-m*m-_*_;P<0?i=0:(P*=P,i=P*P*this._dot(this.grad3[y],m,_));let I=.5-M*M-v*v;I<0?n=0:(I*=I,n=I*I*this._dot(this.grad3[S],M,v));let N=.5-x*x-b*b;return N<0?r=0:(N*=N,r=N*N*this._dot(this.grad3[R],x,b)),70*(i+n+r)}noise3d(e,t,i){let n,r,a,o,c=(e+t+i)*.3333333333333333,h=Math.floor(e+c),u=Math.floor(t+c),d=Math.floor(i+c),f=1/6,m=(h+u+d)*f,_=h-m,g=u-m,p=d-m,M=e-_,v=t-g,x=i-p,b,w,T,y,S,R;M>=v?v>=x?(b=1,w=0,T=0,y=1,S=1,R=0):M>=x?(b=1,w=0,T=0,y=1,S=0,R=1):(b=0,w=0,T=1,y=1,S=0,R=1):v<x?(b=0,w=0,T=1,y=0,S=1,R=1):M<x?(b=0,w=1,T=0,y=0,S=1,R=1):(b=0,w=1,T=0,y=1,S=1,R=0);let P=M-b+f,I=v-w+f,N=x-T+f,D=M-y+2*f,F=v-S+2*f,k=x-R+2*f,$=M-1+3*f,te=v-1+3*f,W=x-1+3*f,j=h&255,ie=u&255,xe=d&255,se=this.perm[j+this.perm[ie+this.perm[xe]]]%12,Ce=this.perm[j+b+this.perm[ie+w+this.perm[xe+T]]]%12,Te=this.perm[j+y+this.perm[ie+S+this.perm[xe+R]]]%12,qe=this.perm[j+1+this.perm[ie+1+this.perm[xe+1]]]%12,Y=.6-M*M-v*v-x*x;Y<0?n=0:(Y*=Y,n=Y*Y*this._dot3(this.grad3[se],M,v,x));let J=.6-P*P-I*I-N*N;J<0?r=0:(J*=J,r=J*J*this._dot3(this.grad3[Ce],P,I,N));let me=.6-D*D-F*F-k*k;me<0?a=0:(me*=me,a=me*me*this._dot3(this.grad3[Te],D,F,k));let Be=.6-$*$-te*te-W*W;return Be<0?o=0:(Be*=Be,o=Be*Be*this._dot3(this.grad3[qe],$,te,W)),32*(n+r+a+o)}noise4d(e,t,i,n){let r=this.grad4,a=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,u,d,f,m,_=(e+t+i+n)*l,g=Math.floor(e+_),p=Math.floor(t+_),M=Math.floor(i+_),v=Math.floor(n+_),x=(g+p+M+v)*c,b=g-x,w=p-x,T=M-x,y=v-x,S=e-b,R=t-w,P=i-T,I=n-y,N=S>R?32:0,D=S>P?16:0,F=R>P?8:0,k=S>I?4:0,$=R>I?2:0,te=P>I?1:0,W=N+D+F+k+$+te,j=a[W][0]>=3?1:0,ie=a[W][1]>=3?1:0,xe=a[W][2]>=3?1:0,se=a[W][3]>=3?1:0,Ce=a[W][0]>=2?1:0,Te=a[W][1]>=2?1:0,qe=a[W][2]>=2?1:0,Y=a[W][3]>=2?1:0,J=a[W][0]>=1?1:0,me=a[W][1]>=1?1:0,Be=a[W][2]>=1?1:0,Me=a[W][3]>=1?1:0,We=S-j+c,Dt=R-ie+c,Xe=P-xe+c,tt=I-se+c,lt=S-Ce+2*c,Ye=R-Te+2*c,gt=P-qe+2*c,Bt=I-Y+2*c,Qt=S-J+3*c,_t=R-me+3*c,Rt=P-Be+3*c,O=I-Me+3*c,Wt=S-1+4*c,nt=R-1+4*c,L=P-1+4*c,E=I-1+4*c,z=g&255,X=p&255,Z=M&255,ae=v&255,he=o[z+o[X+o[Z+o[ae]]]]%32,K=o[z+j+o[X+ie+o[Z+xe+o[ae+se]]]]%32,ee=o[z+Ce+o[X+Te+o[Z+qe+o[ae+Y]]]]%32,ue=o[z+J+o[X+me+o[Z+Be+o[ae+Me]]]]%32,Le=o[z+1+o[X+1+o[Z+1+o[ae+1]]]]%32,ce=.6-S*S-R*R-P*P-I*I;ce<0?h=0:(ce*=ce,h=ce*ce*this._dot4(r[he],S,R,P,I));let le=.6-We*We-Dt*Dt-Xe*Xe-tt*tt;le<0?u=0:(le*=le,u=le*le*this._dot4(r[K],We,Dt,Xe,tt));let Ee=.6-lt*lt-Ye*Ye-gt*gt-Bt*Bt;Ee<0?d=0:(Ee*=Ee,d=Ee*Ee*this._dot4(r[ee],lt,Ye,gt,Bt));let Ne=.6-Qt*Qt-_t*_t-Rt*Rt-O*O;Ne<0?f=0:(Ne*=Ne,f=Ne*Ne*this._dot4(r[ue],Qt,_t,Rt,O));let ke=.6-Wt*Wt-nt*nt-L*L-E*E;return ke<0?m=0:(ke*=ke,m=ke*ke*this._dot4(r[Le],Wt,nt,L,E)),27*(h+u+d+f+m)}_dot(e,t,i){return e[0]*t+e[1]*i}_dot3(e,t,i,n){return e[0]*t+e[1]*i+e[2]*n}_dot4(e,t,i,n,r){return e[0]*t+e[1]*i+e[2]*n+e[3]*r}};var vo=class s extends vi{constructor(e,t,i=512,n=512,r,a,o){super(),this.width=i,this.height=n,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=mm(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new pt(this.width,this.height,{type:ut,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new je({defines:Object.assign({},go.defines),uniforms:ai.clone(go.uniforms),vertexShader:go.vertexShader,fragmentShader:go.fragmentShader,blending:Vt,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Ua,this.normalMaterial.blending=Vt,this.pdMaterial=new je({defines:Object.assign({},_o.defines),uniforms:ai.clone(_o.uniforms),vertexShader:_o.vertexShader,fragmentShader:_o.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new je({defines:Object.assign({},xo.defines),uniforms:ai.clone(xo.uniforms),vertexShader:xo.vertexShader,fragmentShader:xo.fragmentShader,blending:Vt}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new je({uniforms:ai.clone(yn.uniforms),vertexShader:yn.vertexShader,fragmentShader:yn.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:qa,blendDst:Hs,blendEquation:Wi,blendSrcAlpha:$a,blendDstAlpha:Hs,blendEquationAlpha:Wi}),this.blendMaterial=new je({uniforms:ai.clone($c.uniforms),vertexShader:$c.vertexShader,fragmentShader:$c.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:$l,blendSrc:qa,blendDst:Hs,blendEquation:Wi,blendSrcAlpha:$a,blendDstAlpha:Hs,blendEquationAlpha:Wi}),this._fsQuad=new Mn(null),this._originalClearColor=new oe,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new Bi,this.depthTexture.format=xn,this.depthTexture.type=ms,this.normalRenderTarget=new pt(this.width,this.height,{minFilter:Pt,magFilter:Pt,type:ut,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let i=this.normalTexture?1:0,n=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.defines.DEPTH_SWIZZLING=n,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.defines.DEPTH_SWIZZLING=n,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=sd(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,i){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case s.OUTPUT.Off:break;case s.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=Vt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case s.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Vt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case s.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Vt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case s.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case s.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Vt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case s.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=Vt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,i,n,r){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,n!=null&&(e.setClearColor(n),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,i,n,r){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,n=t.clearColor||n,r=t.clearAlpha||r,n!=null&&(e.setClearColor(n),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(i){(i.isPoints||i.isLine||i.isLine2)&&i.visible&&(i.visible=!1,t.push(i))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new qc,i=e*e*4,n=new Uint8Array(i);for(let a=0;a<e;a++)for(let o=0;o<e;o++){let l=a,c=o;n[(a*e+o)*4]=(t.noise(l,c)*.5+.5)*255,n[(a*e+o)*4+1]=(t.noise(l+e,c)*.5+.5)*255,n[(a*e+o)*4+2]=(t.noise(l,c+e)*.5+.5)*255,n[(a*e+o)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}let r=new Oi(n,e,e,_i,ui);return r.wrapS=Ut,r.wrapT=Ut,r.needsUpdate=!0,r}};vo.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var gm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new oe(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var $r=class s extends vi{constructor(e,t=1,i,n){super(),this.strength=t,this.radius=i,this.threshold=n,this.resolution=e!==void 0?new ne(e.x,e.y):new ne(256,256),this.clearColor=new oe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new pt(r,a,{type:ut,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new pt(r,a,{type:ut,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new pt(r,a,{type:ut,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=gm;this.highPassUniforms=ai.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new je({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ne(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ai.clone(yn.uniforms),this.blendMaterial=new je({uniforms:this.copyUniforms,vertexShader:yn.vertexShader,fragmentShader:yn.fragmentShader,premultipliedAlpha:!0,blending:Gn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new oe,this._oldClearAlpha=1,this._basic=new Zt,this._fsQuad=new Mn(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),n=Math.round(t/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new ne(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(e,t,i,n,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let n=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;n.push((a*o+(a+1)*l)/c),r.push(c)}return new je({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new ne(.5,.5)},direction:{value:new ne(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:n},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new je({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};$r.BlurDirectionX=new ne(1,0);$r.BlurDirectionY=new ne(0,1);var yo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Yc=class extends vi{constructor(){super(),this.isOutputPass=!0,this.uniforms=ai.clone(yo.uniforms),this.material=new Dr({name:yo.name,uniforms:this.uniforms,vertexShader:yo.vertexShader,fragmentShader:yo.fragmentShader}),this._fsQuad=new Mn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},$e.getTransfer(this._outputColorSpace)===at&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ya?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Za?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ja?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Vs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ja?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Qa?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ka&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function xm(s){let e=0;for(let t=0;t<s.length;t++){let i=s[(t+1)%s.length];e+=s[t][0]*i[1]-i[0]*s[t][1]}return e/2}var _m=s=>Math.abs(xm(s));function rd(s){let e=0;for(let t=0;t<s.length;t++){let i=s[(t+1)%s.length];e+=Math.hypot(i[0]-s[t][0],i[1]-s[t][1])}return e}function qs(s){return xm(s)>=0?s:s.slice().reverse()}function Zc(s,e,t,i,n,r){let a=[];for(let o=0;o<=r;o++){let l=i+(n-i)*o/r;a.push([s+Math.cos(l)*t,e+Math.sin(l)*t])}return a}function Mo(s,e,t){let i=e/2,n=t/2;if(s==="rounded"){let r=Math.min(.9,t*.3);return qs([...Zc(i-r,n-r,r,0,Math.PI/2,8),...Zc(-i+r,n-r,r,Math.PI/2,Math.PI,8),...Zc(-i+r,-n+r,r,Math.PI,Math.PI*1.5,8),...Zc(i-r,-n+r,r,Math.PI*1.5,Math.PI*2,8)])}if(s==="L"){let r=Math.max(1.6,e*.3),a=t*.46;return qs([[-i,-n],[i,-n],[i,n-a],[i-r,n-a],[i-r,n],[-i,n]])}if(s==="organic"){let r=[[-.5,-.12],[-.38,-.46],[-.08,-.36],[.2,-.5],[.5,-.3],[.47,.08],[.28,.44],[-.02,.28],[-.28,.5],[-.5,.22]],o=new mn(r.map(g=>new C(g[0],0,g[1])),!0,"centripetal").getPoints(110).slice(0,-1).map(g=>[g.x,g.z]),l=1e9,c=-1e9,h=1e9,u=-1e9;o.forEach(([g,p])=>{l=Math.min(l,g),c=Math.max(c,g),h=Math.min(h,p),u=Math.max(u,p)});let d=e/(c-l),f=t/(u-h),m=(l+c)/2,_=(h+u)/2;return qs(o.map(([g,p])=>[(g-m)*d,(p-_)*f]))}return qs([[-i,-n],[i,-n],[i,n],[-i,n]])}function vm(s){let e=1e9,t=-1e9,i=1e9,n=-1e9;return s.forEach(([r,a])=>{e=Math.min(e,r),t=Math.max(t,r),i=Math.min(i,a),n=Math.max(n,a)}),{minX:e,maxX:t,minZ:i,maxZ:n}}function ym(s){let e=s.length,t=[];for(let i=0;i<e;i++){let n=s[(i-1+e)%e],r=s[i],a=s[(i+1)%e],o=[r[0]-n[0],r[1]-n[1]],l=[a[0]-r[0],a[1]-r[1]],c=Math.hypot(...o)||1,h=Math.hypot(...l)||1,u=[o[1]/c,-o[0]/c],d=[l[1]/h,-l[0]/h],f=u[0]+d[0],m=u[1]+d[1],_=Math.hypot(f,m)||1;f/=_,m/=_;let g=1/Math.max(.45,f*u[0]+m*u[1]);t.push([f*g,m*g])}return t}function jc(s,e,t){let i=new Ve;return i.setAttribute("position",new de(s,3)),i.setAttribute("uv",new de(e,2)),i.setIndex(t),i.computeVertexNormals(),i}function bn(s,e,t,i=!0){let n=qs(s).map(([d,f])=>new ne(d,f)),r=(e||[]).map(d=>qs(d).slice().reverse().map(([m,_])=>new ne(m,_))),a=Lr.triangulateShape(n,r),o=n.concat(...r),l=[],c=[];o.forEach(d=>{l.push(d.x,t,d.y),c.push(d.x,d.y)});let h=[];return a.forEach(d=>{i?h.push(d[0],d[2],d[1]):h.push(d[0],d[1],d[2])}),jc(l,c,h)}function Mm(s){let e=qs(s).map(([a,o])=>new ne(a,o)),t=Lr.triangulateShape(e,[]),i=[],n=[],r=[];return e.forEach(a=>{i.push(a.x,-a.y,0),n.push(a.x,a.y)}),t.forEach(a=>r.push(a[0],a[1],a[2])),jc(i,n,r)}function ad(s,e,t){let i=[],n=[],r=[],a=0;for(let o=0;o<=s.length;o++){let l=s[o%s.length];if(o>0){let c=s[o-1];a+=Math.hypot(l[0]-c[0],l[1]-c[1])}if(i.push(l[0],e,l[1],l[0],t,l[1]),n.push(a,e,a,t),o>0){let c=(o-1)*2;r.push(c,c+1,c+2,c+1,c+3,c+2)}}return jc(i,n,r)}function Kc(s,e,t,i,n){let r=ym(s),a=[],o=[],l=[],c=0;for(let h=0;h<=s.length;h++){let u=h%s.length,d=s[u],f=r[u];if(h>0){let m=s[h-1];c+=Math.hypot(d[0]-m[0],d[1]-m[1])}if(a.push(d[0]+f[0]*e,i,d[1]+f[1]*e,d[0]+f[0]*t,n,d[1]+f[1]*t),o.push(c,e,c,t),h>0){let m=(h-1)*2;l.push(m,m+1,m+2,m+1,m+3,m+2)}}return jc(a,o,l)}function Ii(s,e){let t=s.attributes.position,i=s.attributes.normal,n=s.attributes.uv,r=new C,a=new C;for(let o=0;o<t.count;o++){r.fromBufferAttribute(t,o).applyMatrix4(e),a.fromBufferAttribute(i,o);let l=Math.abs(a.x),c=Math.abs(a.y),h=Math.abs(a.z);c>=l&&c>=h?n.setXY(o,r.x,r.z):l>=h?n.setXY(o,r.z,r.y):n.setXY(o,r.x,r.y)}n.needsUpdate=!0}function bm(s,e){let t=rd(s),i=t/e,n=[],r=0,a=i/2,o=ym(s);for(let l=0;l<s.length&&n.length<e;l++){let c=s[l],h=s[(l+1)%s.length],u=Math.hypot(h[0]-c[0],h[1]-c[1]);for(;a<=r+u&&n.length<e;){let d=(a-r)/u,f=[o[l][0]*(1-d)+o[(l+1)%s.length][0]*d,o[l][1]*(1-d)+o[(l+1)%s.length][1]*d],m=Math.hypot(f[0],f[1])||1;n.push({x:c[0]+(h[0]-c[0])*d,z:c[1]+(h[1]-c[1])*d,nx:f[0]/m,nz:f[1]/m}),a+=i}r+=u}return n}function qr(s){let e=s>>>0||1;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}var So=s=>{let e=parseInt(s.slice(1),16);return[e>>16&255,e>>8&255,e&255]},bo=(s,e,t)=>[s[0]+(e[0]-s[0])*t,s[1]+(e[1]-s[1])*t,s[2]+(e[2]-s[2])*t],Ys=(s,e=1)=>`rgb(${Math.max(0,Math.min(255,s[0]*e))|0},${Math.max(0,Math.min(255,s[1]*e))|0},${Math.max(0,Math.min(255,s[2]*e))|0})`;function Sn(s){let e=document.createElement("canvas");return e.width=e.height=s,e}function Yr(s,e,t){let i=new ii(s);i.colorSpace=it,i.wrapS=i.wrapT=Ut,i.anisotropy=t;let n=null;return e&&(n=new ii(e),n.wrapS=n.wrapT=Ut,n.anisotropy=t),{map:i,bumpMap:n}}function Z1({base:s,n:e,gap:t,vari:i,seed:n,shine:r=0,big:a=!1,vein:o=0,S:l=1024},c){t=t*(l/512);let h=Sn(l),u=h.getContext("2d"),d=Sn(l),f=d.getContext("2d"),m=qr(n),_=So(s),g=bo(_,[235,235,232],.55);u.fillStyle=Ys(bo(_,[200,205,205],.35),.82),u.fillRect(0,0,l,l),f.fillStyle="#000",f.fillRect(0,0,l,l);let p=l/e;for(let M=0;M<e;M++)for(let v=0;v<e;v++){let x=(m()-.5)*2*i,b=bo(_,x>0?[255,255,255]:[20,40,60],Math.abs(x)),w=v*p+t/2,T=M*p+t/2,y=p-t,S=p-t;if(u.fillStyle=Ys(b),u.fillRect(w,T,y,S),r){let R=u.createLinearGradient(w,T,w+y,T+S);R.addColorStop(0,`rgba(255,255,255,${r})`),R.addColorStop(.5,"rgba(255,255,255,0)"),R.addColorStop(1,`rgba(0,0,0,${r*.6})`),u.fillStyle=R,u.fillRect(w,T,y,S)}if(o){u.strokeStyle=`rgba(255,255,255,${o})`,u.lineWidth=1+m()*1.5,u.beginPath();let R=w+m()*y,P=T+m()*S;u.moveTo(R,P),u.bezierCurveTo(w+m()*y,T+m()*S,w+m()*y,T+m()*S,w+m()*y,T+m()*S),u.stroke()}f.fillStyle="#fff",f.fillRect(w,T,y,S)}u.strokeStyle=Ys(g),u.lineWidth=t,u.globalAlpha=.9;for(let M=0;M<=e;M++)u.beginPath(),u.moveTo(M*p,0),u.lineTo(M*p,l),u.stroke(),u.beginPath(),u.moveTo(0,M*p),u.lineTo(l,M*p),u.stroke();return u.globalAlpha=1,Yr(h,d,c)}function j1({base:s,seed:e},t){let n=Sn(512),r=n.getContext("2d"),a=qr(e),o=So(s);for(let l=0;l<4;l++){let c=l%2===1;r.fillStyle=Ys(bo(o,c?[10,30,70]:[150,205,235],c?.15:.42),c?.85:1),r.fillRect(l*512/4,0,512/4,512)}for(let l=0;l<4e3;l++){let c=(a()-.5)*.07;r.fillStyle=c>0?`rgba(255,255,255,${c})`:`rgba(0,0,0,${-c})`,r.fillRect(a()*512,a()*512,2+a()*3,2+a()*3)}return Yr(n,null,t)}function od({base:s,seed:e,noise:t=.06},i){let r=Sn(512),a=r.getContext("2d"),o=qr(e),l=So(s);a.fillStyle=Ys(l),a.fillRect(0,0,512,512);for(let c=0;c<9e3;c++){let h=(o()-.5)*t*2;a.fillStyle=h>0?`rgba(255,255,255,${h})`:`rgba(0,0,0,${-h})`,a.fillRect(o()*512,o()*512,2+o()*3,2+o()*3)}return Yr(r,null,i)}function K1({base:s,seed:e},t){let n=Sn(768),r=n.getContext("2d"),a=Sn(768),o=a.getContext("2d"),l=qr(e),c=So(s);r.fillStyle=Ys(c,.55),r.fillRect(0,0,768,768),o.fillStyle="#000",o.fillRect(0,0,768,768);let h=[];for(let f=0;f<56;f++)h.push([l()*768,l()*768,l()]);let u=r.getImageData(0,0,768,768),d=o.getImageData(0,0,768,768);for(let f=0;f<768;f++)for(let m=0;m<768;m++){let _=1e9,g=1e9,p=0;for(let R=0;R<h.length;R++){let P=Math.abs(m-h[R][0]);P>768/2&&(P=768-P);let I=Math.abs(f-h[R][1]);I>768/2&&(I=768-I);let N=P*P+I*I;N<_?(g=_,_=N,p=R):N<g&&(g=N)}let M=Math.sqrt(g)-Math.sqrt(_),v=Math.min(1,M/7),x=.82+h[p][2]*.36,b=.94+l()*.12,w=(f*768+m)*4,T=bo(c,[255,255,255],(h[p][2]-.5)*.18),y=(.45+.55*v)*x*b;u.data[w]=T[0]*y,u.data[w+1]=T[1]*y,u.data[w+2]=T[2]*y,u.data[w+3]=255;let S=v*255;d.data[w]=d.data[w+1]=d.data[w+2]=S,d.data[w+3]=255}return r.putImageData(u,0,0),o.putImageData(d,0,0),Yr(n,a,t)}function J1({base:s,seed:e},t){let n=Sn(1024),r=n.getContext("2d"),a=Sn(1024),o=a.getContext("2d"),l=qr(e),c=So(s),h=8,u=1024/h;o.fillStyle="#000",o.fillRect(0,0,1024,1024);for(let d=0;d<h;d++){let f=.86+l()*.28;r.fillStyle=Ys(c,f),r.fillRect(0,d*u,1024,u);for(let _=0;_<26;_++){let g=d*u+l()*u;r.strokeStyle=`rgba(${l()>.5?"0,0,0":"255,255,255"},${.04+l()*.06})`,r.lineWidth=.6+l()*1.2,r.beginPath(),r.moveTo(0,g),r.bezierCurveTo(1024*.3,g+(l()-.5)*4,1024*.6,g+(l()-.5)*4,1024,g+(l()-.5)*3),r.stroke()}let m=l()*1024;r.fillStyle="rgba(0,0,0,0.35)",r.fillRect(m,d*u,2,u),o.fillStyle="#fff",o.fillRect(0,d*u+2,1024,u-4)}r.fillStyle="rgba(0,0,0,0.5)";for(let d=0;d<=h;d++)r.fillRect(0,d*u-1,1024,2.4);return Yr(n,a,t)}function Q1({base:s,seed:e},t){return od({base:s,seed:e,noise:.09},t)}function eM(s){let t=Sn(256),i=t.getContext("2d"),n=qr(77);i.fillStyle="#5d8a48",i.fillRect(0,0,256,256);for(let r=0;r<6e3;r++){let a=n();i.fillStyle=`rgba(${70+a*50|0},${120+a*50|0},${55+a*30|0},${.12+n()*.2})`,i.fillRect(n()*256,n()*256,1+n()*2,3+n()*5)}return Yr(t,null,s)}var tM=new Hn,Jc={onLoad:null};function Sm(s,e,t,i){let n=Sn(4),r=n.getContext("2d");r.fillStyle=e||"#888",r.fillRect(0,0,4,4);let a=new ii(n);return a.colorSpace=it,a.wrapS=a.wrapT=i?ss:Ut,a.anisotropy=t,tM.load(s,o=>{a.dispose(),a.image=o.image,a.generateMipmaps=!0,a.needsUpdate=!0,Jc.onLoad&&Jc.onLoad()},void 0,()=>{}),{map:a,bumpMap:null}}function Li(s,e=4){let t=s.kind;return t==="tiles"?Z1(s,e):t==="plain"?od(s,e):t==="stripes"?j1(s,e):t==="stone"?K1(s,e):t==="wood"?J1(s,e):t==="concrete"?Q1(s,e):t==="grass"?eM(e):od(s,e)}function ld(s,e,t){let i=e.c;switch(s){case"membrana":return{...Li({kind:"plain",base:i,seed:11,noise:.03},t),scale:1,rough:.5,metal:0};case"impresa":return e.img?{...Sm(e.img,i,t,e.mirror),scale:e.size||1,rough:.5,metal:0}:e.pattern==="stripes"?{...Li({kind:"stripes",base:i,seed:37},t),scale:4,rough:.35,metal:0}:e.pattern==="stone"?{...Li({kind:"stone",base:i,seed:23},t),scale:1.2,rough:.7,metal:0}:{...Li({kind:"tiles",base:i,n:20,gap:1.6,vari:.07,seed:31},t),scale:1,rough:.6,metal:0};case"mosaico":return e.img?{...Sm(e.img,i,t),scale:e.size||1,rough:.22,metal:.04}:{...Li({kind:"tiles",base:i,n:40,gap:1.1,vari:.14,seed:41,shine:.28,S:2048},t),scale:1,rough:.16,metal:.05};case"porcelanato":return{...Li({kind:"tiles",base:i,n:4,gap:2.4,vari:.05,seed:53,vein:.07},t),scale:2,rough:.35,metal:0};case"piedra":return{...Li({kind:"stone",base:i,seed:61},t),scale:1.4,rough:.78,metal:0};default:return{...Li({kind:"plain",base:i,seed:11},t),scale:1,rough:.5,metal:0}}}function wo(s,e){let t=s.c;switch(s.pattern){case"wood":return{...Li({kind:"wood",base:t,seed:71},e),scale:1.2,rough:.7};case"tiles":return{...Li({kind:"tiles",base:t,n:3,gap:3,vari:.06,seed:83,vein:.05},e),scale:1.8,rough:.6};case"stone":return{...Li({kind:"stone",base:t,seed:91},e),scale:1.2,rough:.8};case"concrete":return{...Li({kind:"concrete",base:t,seed:97},e),scale:2,rough:.8};default:return{...Li({kind:"plain",base:t,seed:101,noise:.05},e),scale:1.5,rough:.7}}}var wm=[{id:"cocos-niebla",name:"Cocos Niebla",fam:"Verde",c:"#3d4645",size:1.005},{id:"dk-72-niebla",name:"DK-72 Niebla",fam:"Gris",c:"#c2c2c5",size:1.005},{id:"dk-74-niebla",name:"DK-74 Niebla",fam:"Marron",c:"#d4ccb5",size:1.005},{id:"dk-75-niebla",name:"DK-75 Niebla",fam:"Negro",c:"#4a4e58",size:1.005},{id:"dk-84-niebla",name:"DK-84 Niebla",fam:"Verde",c:"#a3b596",size:1.005},{id:"dk-87-niebla",name:"DK-87 Niebla",fam:"Verde",c:"#54685d",size:1.005},{id:"giava-niebla",name:"Giava Niebla",fam:"Verde",c:"#84a49f",size:1.005},{id:"ka-01-calacatta",name:"KA-01 Calacatta",fam:"Blanco",c:"#c2c2c0",size:1.005},{id:"ka-01-calacatta-5x5",name:"KA-01 Calacatta \xB7 5\xD75",fam:"Blanco",c:"#bdbdbd",size:2.01},{id:"ka-02-travertine",name:"KA-02 Travertine",fam:"Marron",c:"#a0937e",size:1.005},{id:"ka-02-travertine-5x5",name:"KA-02 Travertine \xB7 5\xD75",fam:"Marron",c:"#9d8f74",size:2.01},{id:"ka-04-black-marble",name:"KA-04 Black Marble",fam:"Negro",c:"#272727",size:1.005},{id:"ka-04-black-marble-5x5",name:"KA-04 Black Marble \xB7 5\xD75",fam:"Negro",c:"#111111",size:2.01},{id:"ka-05-ura",name:"KA-05 Ura",fam:"Azul",c:"#8fa8ba",size:1.005},{id:"ka-06-moana",name:"KA-06 Moana",fam:"Azul",c:"#324f77",size:1.005},{id:"ka-07-bali-stone",name:"KA-07 Bali Stone",fam:"Verde",c:"#6f726a",size:1.005},{id:"ka-12-aquarela",name:"KA-12 Aquarela",fam:"Marron",c:"#5e5d59",size:1.005},{id:"ka-14-meghan",name:"KA-14 Meghan",fam:"Azul",c:"#7c8382",size:1.005},{id:"lm-01-swan",name:"LM-01 Swan",fam:"Blanco",c:"#a5a299",size:1.005},{id:"lm-02-dove",name:"LM-02 Dove",fam:"Blanco",c:"#989897",size:1.005},{id:"lm-03-albatros",name:"LM-03 Albatros",fam:"Azul",c:"#909492",size:1.005},{id:"lm-04-kiwi",name:"LM-04 Kiwi",fam:"Verde",c:"#909485",size:1.005},{id:"lm-05-flamingo",name:"LM-05 Flamingo",fam:"Rosa",c:"#6e6c69",size:1.005},{id:"lm-06-falcon",name:"LM-06 Falcon",fam:"Gris",c:"#7f817a",size:1.005},{id:"mix-aqua",name:"Mix Aqua",fam:"Azul",c:"#5f7691",size:1.005},{id:"mix-iris-danubio",name:"Mix Iris Danubio",fam:"Verde",c:"#66776e",size:1.005},{id:"mix-iris-indo",name:"Mix Iris Indo",fam:"Verde",c:"#83a4a6",size:1.005},{id:"mix-iris-lena",name:"Mix Iris Lena",fam:"Negro",c:"#737c83",size:1.005},{id:"mix-iris-murray",name:"Mix Iris Murray",fam:"Gris",c:"#75787f",size:1.005},{id:"mix-iris-nilo",name:"Mix Iris Nilo",fam:"Verde",c:"#5f7884",size:1.005},{id:"mix-iris-orinoco",name:"Mix Iris Orinoco",fam:"Marron",c:"#b8a48c",size:1.005},{id:"mix-iris-tamesis",name:"Mix Iris Tamesis",fam:"Marron",c:"#b3ab85",size:1.005},{id:"mix-iris-tiber",name:"Mix Iris Tiber",fam:"Verde",c:"#cbbfa5",size:1.005},{id:"mix-iris-volga",name:"Mix Iris Volga",fam:"Gris",c:"#c2c1c4",size:1.005},{id:"pa-01-aguamarina",name:"PA-01 Aguamarina",fam:"Azul",c:"#5d706d",size:1.005},{id:"pa-02-jade",name:"PA-02 Jade",fam:"Verde",c:"#586965",size:1.005},{id:"pa-03-zafiro",name:"PA-03 Zafiro",fam:"Azul",c:"#2f4459",size:1.005},{id:"pa-04-sandy-bali",name:"PA-04 Sandy Bali",fam:"Verde",c:"#767e71",size:1.005},{id:"pa-05-blue-bali",name:"PA-05 Blue Bali",fam:"Verde",c:"#505c58",size:1.005},{id:"pa-07-deep-river",name:"PA-07 Deep River",fam:"Marron",c:"#444545",size:1.005},{id:"pa-10-turquese-lagoon",name:"PA-10 Turquese Lagoon",fam:"Azul",c:"#3f4b52",size:1.005},{id:"pa-11-ok-stone",name:"PA-11 OK Stone",fam:"Gris",c:"#7f817e",size:1.005},{id:"pa-12-apatite",name:"PA-12 Apatite",fam:"Gris",c:"#7b7d78",size:1.005},{id:"pluton-fn-109-niebla",name:"Pluton Fn-109 Niebla",fam:"Gris",c:"#71747b",size:1.005},{id:"ps-25-liso",name:"PS-25 Liso",fam:"Blanco",c:"#d6d5d1",size:1.005},{id:"ps-26-liso",name:"PS-26 Liso",fam:"Negro",c:"#202021",size:1.005},{id:"ps-27-liso",name:"PS-27 Liso",fam:"Azul",c:"#1f306b",size:1.005},{id:"ps-40-liso",name:"PS-40 Liso",fam:"Verde",c:"#b6c2be",size:1.005},{id:"ps-41-niebla",name:"PS-41 Niebla",fam:"Azul",c:"#becbce",size:1.005},{id:"ps-50-niebla",name:"PS-50 Niebla",fam:"Azul",c:"#75a6c1",size:1.005},{id:"ps-53-niebla",name:"PS-53 Niebla",fam:"Azul",c:"#6a90cd",size:1.005},{id:"ps-55-niebla",name:"PS-55 Niebla",fam:"Azul",c:"#3e508c",size:1.005},{id:"ps-56-niebla",name:"PS-56 Niebla",fam:"Verde",c:"#63818f",size:1.005},{id:"ps-60-niebla",name:"PS-60 Niebla",fam:"Azul",c:"#3d64a6",size:1.005},{id:"ps-mix-iris-adur",name:"PS-Mix Iris Adur",fam:"Azul",c:"#8ea1a5",size:1.005},{id:"ps-mix-iris-chavon",name:"PS-Mix Iris Chavon",fam:"Verde",c:"#bfcccc",size:1.005},{id:"ps-mix-iris-ernio",name:"PS-Mix Iris Ernio",fam:"Blanco",c:"#cdcdc7",size:1.005},{id:"ps-mix-iris-oria",name:"PS-Mix Iris Oria",fam:"Azul",c:"#8cb3c8",size:1.005},{id:"ps-mix-iris-urola",name:"PS-Mix Iris Urola",fam:"Azul",c:"#3f4e82",size:1.005},{id:"ps-mix-iris-urumea",name:"PS-Mix Iris Urumea",fam:"Azul",c:"#809ed2",size:1.005},{id:"samoa-niebla",name:"Samoa Niebla",fam:"Marron",c:"#bea98e",size:1.005}];var Em=[{id:"2000-white",name:"2000 White",group:"2000",kind:"plain",c:"#efefef",thick:"1,5 mm"},{id:"2000-sand",name:"2000 Sand",group:"2000",kind:"plain",c:"#e4d4bb",thick:"1,5 mm"},{id:"2000-light-blue",name:"2000 Light Blue",group:"2000",kind:"plain",c:"#a9cddb",thick:"1,5 mm"},{id:"2000-adriatic-blue",name:"2000 Adriatic Blue",group:"2000",kind:"plain",c:"#018db9",thick:"1,5 mm"},{id:"2000-caribbean-green",name:"2000 Caribbean Green",group:"2000",kind:"plain",c:"#41b6b1",thick:"1,5 mm"},{id:"2000-light-grey",name:"2000 Light Grey",group:"2000",kind:"plain",c:"#aeaeae",thick:"1,5 mm"},{id:"2000-dark-grey",name:"2000 Dark Grey",group:"2000",kind:"plain",c:"#434343",thick:"1,5 mm"},{id:"extreme-ice",name:"Extreme Ice",group:"Extreme",kind:"plain",c:"#efefea",thick:"1,8 \u2013 2,0 mm"},{id:"extreme-sahara",name:"Extreme Sahara",group:"Extreme",kind:"plain",c:"#e1ca9f",thick:"1,8 \u2013 2,0 mm"},{id:"extreme-silver",name:"Extreme Silver",group:"Extreme",kind:"plain",c:"#929a9c",thick:"1,8 \u2013 2,0 mm"},{id:"extreme-volcano",name:"Extreme Volcano",group:"Extreme",kind:"plain",c:"#45434b",thick:"1,8 \u2013 2,0 mm"},{id:"extreme-onyx",name:"Extreme Onyx",group:"Extreme",kind:"plain",c:"#0e0e0e",thick:"1,8 \u2013 2,0 mm"},{id:"extreme-blue-fresh",name:"Extreme Blue Fresh",group:"Extreme",kind:"plain",c:"#91bcd8",thick:"1,8 \u2013 2,0 mm"},{id:"extreme-azur",name:"Extreme Azur",group:"Extreme",kind:"plain",c:"#5798c3",thick:"1,8 \u2013 2,0 mm"},{id:"ceramics-selene",name:"Ceramics Selene",group:"Ceramics",kind:"img",c:"#e0e0e0",thick:"1,8 \u2013 2,0 mm",size:.35,mirror:!0},{id:"ceramics-etna",name:"Ceramics Etna",group:"Ceramics",kind:"img",c:"#adaeb6",thick:"1,8 \u2013 2,0 mm",size:.325,mirror:!0},{id:"ceramics-sofia",name:"Ceramics Sofia",group:"Ceramics",kind:"img",c:"#f7e2bd",thick:"1,8 \u2013 2,0 mm",size:.35,mirror:!0},{id:"ceramics-atenea",name:"Ceramics Atenea",group:"Ceramics",kind:"img",c:"#4686eb",thick:"1,8 \u2013 2,0 mm",size:.35,mirror:!0},{id:"touch-authentic",name:"Touch Authentic",group:"Touch",kind:"img",c:"#8e5c35",thick:"1,8 \u2013 2,0 mm",size:.9,mirror:!0},{id:"touch-relax",name:"Touch Relax",group:"Touch",kind:"img",c:"#c9b482",thick:"1,8 \u2013 2,0 mm",size:.9,mirror:!0},{id:"touch-elegance",name:"Touch Elegance",group:"Touch",kind:"img",c:"#282c30",thick:"1,8 \u2013 2,0 mm",size:.9,mirror:!0},{id:"touch-vanity",name:"Touch Vanity",group:"Touch",kind:"img",c:"#d2d2cf",thick:"1,8 \u2013 2,0 mm",size:.9,mirror:!0},{id:"touch-sublime",name:"Touch Sublime",group:"Touch",kind:"img",c:"#c1ac8c",thick:"1,8 \u2013 2,0 mm",size:.5,mirror:!0},{id:"touch-prestige",name:"Touch Prestige",group:"Touch",kind:"img",c:"#5c5c5c",thick:"1,8 \u2013 2,0 mm",size:.9,mirror:!0},{id:"touch-origin",name:"Touch Origin",group:"Touch",kind:"img",c:"#cdcdcf",thick:"1,8 \u2013 2,0 mm",size:.9,mirror:!0}];var Oe=s=>typeof s=="string"?s:window.AQ_LANG==="en"?s.en:s.es,Eo=[{id:"rect",es:"Rectangular",en:"Rectangular"},{id:"rounded",es:"Esquinas suaves",en:"Soft corners"},{id:"L",es:"En L",en:"L-shaped"},{id:"organic",es:"Org\xE1nica",en:"Organic"}],Tm={es:"Membrana Renolit Alkorplan en rollos de 1,60 a 2,10 m de ancho y de 20 a 25 m de largo. Espesor de 1,5 mm para uso general y de 1,8 a 2,0 mm en l\xEDneas premium, texturizadas o comerciales.",en:"Renolit Alkorplan membrane in rolls 1.60 to 2.10 m wide and 20 to 25 m long. 1.5 mm thick for general use and 1.8 to 2.0 mm for premium, textured or commercial lines."},Am=s=>Em.filter(e=>s.includes(e.group)).map(e=>({id:e.id,es:e.name,en:e.name,c:e.c,fam:e.group,thick:e.thick,thumb:`/img/texturas/renolit/${e.id}-t.jpg`,...e.kind==="img"?{img:`/img/texturas/renolit/${e.id}.jpg`,size:e.size}:{}})),iM=[{id:"Azul",es:"Azul",en:"Blue"},{id:"Verde",es:"Verde",en:"Green"},{id:"Blanco",es:"Blanco",en:"White"},{id:"Gris",es:"Gris",en:"Grey"},{id:"Negro",es:"Negro",en:"Black"},{id:"Marron",es:"Marr\xF3n",en:"Brown"},{id:"Rosa",es:"Rosa",en:"Pink"}],Zs=[{id:"membrana",es:"Membrana lisa",en:"Smooth membrane",note:Tm,groups:[{id:"2000",es:"Serie 2000",en:"2000 series"},{id:"Extreme",es:"Extreme",en:"Extreme"}],colors:Am(["2000","Extreme"])},{id:"impresa",es:"Membrana con dise\xF1o",en:"Patterned membrane",note:Tm,groups:[{id:"Ceramics",es:"Ceramics",en:"Ceramics"},{id:"Touch",es:"Touch",en:"Touch"},{id:"Ejemplo",es:"Dise\xF1os de ejemplo",en:"Sample designs"}],colors:[...Am(["Ceramics","Touch"]),{id:"franjas-azul",es:"Franjas azules",en:"Blue stripes",c:"#1f6ea8",pattern:"stripes",fam:"Ejemplo"},{id:"franjas-gris",es:"Franjas grises",en:"Grey stripes",c:"#59707d",pattern:"stripes",fam:"Ejemplo"}]},{id:"mosaico",es:"Mosaico v\xEDtreo",en:"Glass mosaic",groups:iM,note:{es:"Mosaico v\xEDtreo Reviglass, en pa\xF1os de 33,5 \xD7 33,5 cm. Vidrio en piezas peque\xF1as, con brillo y profundidad.",en:"Reviglass glass mosaic in 33.5 \xD7 33.5 cm sheets. Small glass pieces with shine and depth."},colors:wm.map(s=>({id:s.id,es:s.name,en:s.name,c:s.c,fam:s.fam,size:s.size,img:`/img/texturas/reviglass/${s.id}.jpg`,thumb:`/img/texturas/reviglass/${s.id}-t.jpg`}))},{id:"porcelanato",es:"Porcelanato",en:"Porcelain tile",note:{es:"Formato grande y juntas finas; f\xE1cil de limpiar.",en:"Large format and fine joints; easy to clean."},colors:[{id:"cemento",es:"Gris cemento",en:"Cement grey",c:"#8c8e8e"},{id:"marmol",es:"Blanco m\xE1rmol",en:"Marble white",c:"#e3e3df"},{id:"beige",es:"Beige piedra",en:"Stone beige",c:"#c9bba3"},{id:"antracita",es:"Antracita",en:"Anthracite",c:"#4a4e52"}]},{id:"piedra",es:"Piedra natural",en:"Natural stone",note:{es:"Car\xE1cter natural, textura \xFAnica en cada pieza.",en:"Natural character, a unique texture in every piece."},colors:[{id:"bali",es:"Piedra Bali",en:"Bali stone",c:"#8e8f86"},{id:"lava",es:"Lava stone",en:"Lava stone",c:"#4a4a4b"},{id:"arenisca",es:"Arenisca",en:"Sandstone",c:"#c7a883"}]}],_s=[{id:"blanco",es:"Blanco",en:"White",c:"#ecebe6"},{id:"arena",es:"Arena",en:"Sand",c:"#d8c9a8"},{id:"gris",es:"Gris",en:"Grey",c:"#8f9396"},{id:"piedra",es:"Piedra",en:"Stone",c:"#a49d90",pattern:"stone"},{id:"ninguno",es:"Sin borde",en:"No coping",c:null}],wn=[{id:"madera-clara",es:"Madera clara",en:"Light wood",c:"#b48b5c",pattern:"wood"},{id:"madera-oscura",es:"Madera oscura",en:"Dark wood",c:"#5d4533",pattern:"wood"},{id:"travertino",es:"Travertino",en:"Travertine",c:"#dccdb3",pattern:"tiles"},{id:"travertino-claro",es:"Travertino blanco",en:"White travertine",c:"#d8d0bc",pattern:"tiles"},{id:"porcelanato",es:"Porcelanato gris",en:"Grey porcelain",c:"#8e9091",pattern:"tiles"},{id:"concreto",es:"Concreto pulido",en:"Polished concrete",c:"#a6a6a2",pattern:"concrete"},{id:"porcelanato-beige",es:"Porcelanato beige",en:"Beige porcelain",c:"#d3bd9b",pattern:"tiles"}],js=[{id:"cristalina",es:"Cristalina",en:"Crystal",shallow:"#86dcec",deep:"#1273a6",c:"#4fc3dc"},{id:"turquesa",es:"Turquesa",en:"Turquoise",shallow:"#62d8cc",deep:"#078a86",c:"#27c0b2"},{id:"profunda",es:"Azul profundo",en:"Deep blue",shallow:"#64aae6",deep:"#0a3d86",c:"#2a72ba"},{id:"esmeralda",es:"Esmeralda",en:"Emerald",shallow:"#78d2a2",deep:"#0c6c58",c:"#2fa57f"}],vs=[{id:"off",es:"Apagadas",en:"Off",c:"#7b8794"},{id:"calida",es:"Blanco c\xE1lido",en:"Warm white",c:"#ffd9a3",rgb:[1,.82,.58]},{id:"azul",es:"Azul",en:"Blue",c:"#4aa8ff",rgb:[.25,.62,1]},{id:"color",es:"Color cambiante",en:"Color shift",c:"conic-gradient(#ff5d73,#ffd24a,#4ade80,#4aa8ff,#a78bfa,#ff5d73)",rgb:null}],Rm=[{id:"casa",es:"Casa",en:"House"},{id:"mar",es:"Mar",en:"Sea"},{id:"jardin",es:"Jard\xEDn",en:"Garden"},{id:"montana",es:"Monta\xF1a",en:"Mountain"}],cd=[{id:"round",es:"Redondo",en:"Round"},{id:"square",es:"Cuadrado",en:"Square"}],hd=[{id:"raised",es:"Elevado",en:"Raised"},{id:"builtin",es:"Empotrado",en:"Built-in"},{id:"inside",es:"En la piscina",en:"In the pool"}],Cm=[{id:"left",es:"Extremo izquierdo",en:"Left end"},{id:"right",es:"Extremo derecho",en:"Right end"}],Pm=[{id:"start",es:"Esquina",en:"Corner"},{id:"center",es:"Centro",en:"Center"},{id:"end",es:"Esquina opuesta",en:"Far corner"}],Zr=[{id:"moderna",es:"Moderna",en:"Modern",d:{es:"L\xEDneas rectas, tonos grises y luz c\xE1lida.",en:"Straight lines, grey tones and warm light."},sw:["#8c8e8e","#33c4b8","#5d4533"],s:{shape:"rect",length:9,width:4,depth:1.5,finish:["porcelanato","cemento"],coping:"gris",deck:"madera-oscura",water:"turquesa",lights:"calida",stairs:!0,stairsSteps:3,stairsWidth:4,stairsEnd:"left",stairsPos:"start",spa:!1,loungers:!0}},{id:"desbordante",es:"Sin Fin",en:"Infinity",d:{es:"El agua se funde con el paisaje, con playa h\xFAmeda y cascadas.",en:"Water blends into the view, with a sun shelf and water features."},sw:["#d3bd9b","#27c0b2","#3d6b45"],s:{shape:"rect",length:10,width:5,depth:1.4,finish:["porcelanato","beige"],coping:"ninguno",deck:"porcelanato-beige",water:"turquesa",lights:"calida",stairs:!0,stairsSteps:3,stairsWidth:1.8,stairsEnd:"left",stairsPos:"start",spa:!1,loungers:!0,infinity:!0,playa:!0,cisne:!0,cascada:!0}},{id:"mediterranea",es:"Mediterr\xE1nea",en:"Mediterranean",d:{es:"Azul profundo, piedra clara y madera natural.",en:"Deep blue, light stone and natural wood."},sw:["#1d5f94","#ecebe6","#b48b5c"],s:{shape:"rounded",length:8,width:4,depth:1.5,finish:["mosaico","ps-27-liso"],coping:"blanco",deck:"travertino",water:"profunda",lights:"calida",stairs:!1,stairsSteps:3,stairsWidth:1.6,stairsEnd:"left",stairsPos:"start",spa:!1,loungers:!0}},{id:"resort",es:"Resort",en:"Resort",d:{es:"Piscina en L con spa adosado y luz azul.",en:"L-shaped pool with attached spa and blue light."},sw:["#25a8b8","#d8c9a8","#b48b5c"],s:{shape:"L",length:10,width:5,depth:1.4,finish:["mosaico","ps-53-niebla"],coping:"arena",deck:"madera-clara",water:"cristalina",lights:"azul",stairs:!0,stairsSteps:3,stairsWidth:1.6,stairsEnd:"left",stairsPos:"start",spa:!0,loungers:!0}},{id:"natural",es:"Natural",en:"Natural",d:{es:"Forma libre, piedra y verdes suaves.",en:"Free form, stone and soft greens."},sw:["#8e8f86","#3aa886","#a49d90"],s:{shape:"organic",length:8,width:5,depth:1.4,finish:["piedra","bali"],coping:"piedra",deck:"concreto",water:"esmeralda",lights:"calida",stairs:!1,stairsSteps:3,stairsWidth:1.6,stairsEnd:"left",stairsPos:"start",spa:!1,loungers:!0}}];Zr.forEach(s=>{s.s={grate:!1,infinity:!1,playa:!1,cisne:!1,cascada:!1,spaShape:"round",spaMount:"raised",...s.s}});var Ti=s=>!!s.infinity&&(s.shape==="rect"||s.shape==="L")&&(!s.spa||s.spaMount==="inside"),Xn=s=>s.shape!=="organic",Qc=()=>{let s=Zr[0].s;return{preset:Zr[0].id,night:!1,dusk:!1,env:"casa",pos:{},playaLen:16,playaAlto:0,spaL:2.3,spaW:2.3,playas:null,annex:[],lamps:null,...s,finish:[...s.finish],finishWalls:[...s.finish],finishStairs:[...s.finish]}};function Im(s){let e=Qc(),t={...e,...s||{}};if(t.finish=[...t.finish||e.finish],delete t.mirror,t.finishWalls=[...t.finishWalls||t.finish],t.finishStairs=[...t.finishStairs||t.finish],t.pos={...t.pos||{}},t.playas=Array.isArray(t.playas)&&t.playas.length?t.playas.slice(0,4).map(i=>({...i})):null,t.annex=Array.isArray(t.annex)?t.annex.slice(0,3).map(i=>({...i})):[],t.lamps=Array.isArray(t.lamps)&&t.lamps.length?t.lamps.slice(0,8).map(i=>({...i})):null,typeof t.stairs=="string"){let i=t.stairs==="full";t.stairs=t.stairs!=="none",i&&(t.stairsWidth=t.width)}return t}function $i(s,e="floor"){let i=(e==="walls"?s.finishWalls:e==="stairs"?s.finishStairs:s.finish)||s.finish,n=Zs.find(a=>a.id===i[0])||Zs[0],r=n.colors.find(a=>a.id===i[1])||n.colors[0];return{type:n,color:r}}var Ot=(s,e)=>s.find(t=>t.id===e)||s[0];function Ks(s,e=!1){let t=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Ve,c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Lm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][d]);let m=Lm(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function Lm(s){let e,t,i,n=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Ct(a,t,i),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let _=h.getComponent(d,m);o.setComponent(d+u,m,_)}}else a.set(h.array,l);l+=h.count*t}return n!==void 0&&(o.gpuType=n),o}function ud(s,e){if(e===Tu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Hr||e===oo){let t=s.getIndex();if(t===null){let r=[],a=s.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let i=t.count-2,n=[];if(e===Hr)for(let r=1;r<=i;r++)n.push(t.getX(0)),n.push(t.getX(r)),n.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(n.push(t.getX(r)),n.push(t.getX(r+1)),n.push(t.getX(r+2))):(n.push(t.getX(r+2)),n.push(t.getX(r+1)),n.push(t.getX(r)));return n.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(n),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function pi(s,e,t,i,n){let r=s.length,a=[];for(let f=0;f<r;f++){let m=[];f>0&&m.push([s[f][0]-s[f-1][0],s[f][1]-s[f-1][1]]),f<r-1&&m.push([s[f+1][0]-s[f][0],s[f+1][1]-s[f][1]]);let _=m.map(([x,b])=>{let w=Math.hypot(x,b)||1;return[b/w,-x/w]}),g=_.reduce((x,b)=>x+b[0],0),p=_.reduce((x,b)=>x+b[1],0),M=Math.hypot(g,p)||1;g/=M,p/=M;let v=1/Math.max(.45,g*_[0][0]+p*_[0][1]);a.push([g*v,p*v])}let o=[],l=[],c=[],h=Math.abs(e-t)<1e-4,u=0;for(let f=0;f<r;f++){f>0&&(u+=Math.hypot(s[f][0]-s[f-1][0],s[f][1]-s[f-1][1]));let[m,_]=a[f];if(o.push(s[f][0]+m*e,i,s[f][1]+_*e,s[f][0]+m*t,n,s[f][1]+_*t),l.push(u,h?i:e,u,h?n:t),f>0){let g=(f-1)*2;c.push(g,g+1,g+2,g+1,g+3,g+2)}}let d=new Ve;return d.setAttribute("position",new de(o,3)),d.setAttribute("uv",new de(l,2)),d.setIndex(c),d.computeVertexNormals(),d}function Ms(s,e,t){let i=e/2,n=t/2,r=Math.max(1.6,e*.3),a=t*.46,o=s==="L"?n-a:n,l=[[-i,-n],[i,-n],[i,o]],c=s==="L"?[[i,o],[i-r,o],[i-r,n],[-i,n],[-i,-n]]:[[i,n],[-i,n],[-i,-n]];return{over:l,land:c,zEnd:o,nearX:s==="L"?i-r:i}}function Dm(s,e,t,i,n=0){let r=e/2,a=t/2,o=Ms(s,e,t),l=s==="L"?[[-r,a],[o.nearX,a],[o.nearX,o.zEnd],[r,o.zEnd]]:[[-r,a],[r,a]],c=n?[[-r-n,i.z0],[-r-n,-a],[-r,-a]]:[[-r,i.z0]];return[[i.x0,i.z0],...c,...l,[r,i.z1],[i.x0,i.z1]]}var nM=`
float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }`,sM="varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }";function dd(s,e,t,i,n,r=10){let a=[];for(let o=0;o<r;o++){let l=o/r,c=(o+1)/r,h=e+(t-e)*Math.sqrt(l),u=e+(t-e)*Math.sqrt(c),d=i+(n-i)*l,f=i+(n-i)*c,m=pi(s,h,u,d,f),_=m.attributes.position,g=m.attributes.uv;for(let p=0;p<_.count;p++)g.setY(p,_.getY(p));a.push(m)}return Ks(a,!1)}function ys(s,e,t,i){let n={fall:`float d = max(-vUv.y - 0.03, 0.0), x = vUv.x;
  // el agua acelera al caer: la textura se estira hacia abajo
  float fall = sqrt(d + 0.015) * 5.2 - uTime * 3.1;
  float wob = (vn(vec2(x*2.6, uTime*1.4 + d*2.0)) - 0.5) * 0.14 * d;
  float s1 = vn(vec2((x + wob)*13.0, fall*1.5));
  float s2 = vn(vec2((x + wob)*37.0 + 4.0, fall*3.6));
  float s3 = vn(vec2((x + wob)*3.6 + 11.0, fall*0.8));
  float streak = smoothstep(0.5, 0.92, s1*0.6 + s2*0.4);
  float lip = exp(-d*26.0);
  float low = smoothstep(0.72, 1.12, d);
  float foam = smoothstep(0.42, 0.78, vn(vec2(x*28.0, d*26.0 - uTime*8.0))*0.65 + vn(vec2(x*61.0, d*55.0 - uTime*13.0))*0.35) * low;
  float a = clamp(0.04 + s3*0.09 + streak*0.46 + lip*0.5 + foam*0.55, 0.0, 0.93);
  vec3 c = mix(uTint*1.05, vec3(0.92, 0.98, 1.0), clamp(s3*0.35 + streak*0.8 + lip*0.75 + foam, 0.0, 1.0));`,sheet:`float fall = sqrt(vUv.y + 0.02)*4.0 - uTime*3.4;
  float s = vn(vec2(vUv.x*16.0, fall*1.6)); float s2 = vn(vec2(vUv.x*48.0, fall*4.2));
  float a = 0.34 + s*0.28 + smoothstep(0.55, 0.9, s2)*0.34 + smoothstep(0.72, 1.0, vUv.y)*0.25;
  vec3 c = mix(uTint, vec3(1.0), 0.55 + s2*0.45);`,film:`float edge = smoothstep(0.86, 0.98, vUv.y);
  float s = vn(vW.xz*9.0 + uTime*1.3)*0.6 + vn(vW.xz*23.0 - uTime*2.1)*0.4;
  float a = 0.2 + smoothstep(0.58, 0.86, s)*0.26 + edge*0.5;
  vec3 c = mix(uTint*0.9, vec3(0.94, 0.99, 1.0), clamp(smoothstep(0.55, 0.9, s)*0.65 + edge*0.85, 0.0, 1.0));`,jet:`float s = vn(vec2(vUv.x*30.0 - uTime*15.0, vUv.y*7.0)); float s2 = vn(vec2(vUv.x*80.0 - uTime*26.0, vUv.y*15.0));
  float a = 0.45 + s*0.32 + step(0.66, s2)*0.2; vec3 c = mix(uTint, vec3(1.0), 0.65 + s*0.35);`,foam:`vec2 q = vUv - 0.5; float r = length(q)*2.0;
  float s = vn(vW.xz*17.0 + uTime*3.8)*0.6 + vn(vW.xz*41.0 - uTime*5.6)*0.4;
  float ring = smoothstep(0.55, 1.0, sin(r*19.0 - uTime*8.0)) * (1.0 - r) * 0.5;
  float a = smoothstep(1.0, 0.15, r) * (smoothstep(0.3, 0.75, s + (1.0-r)*0.3)*0.95 + ring);
  vec3 c = vec3(0.97, 0.99, 1.0);`,splash:`float k = clamp((vUv.y - 0.21)/0.33, 0.0, 1.0);
  float s = vn(vec2(vUv.x*19.0 + uTime*0.8, vUv.y*34.0 - uTime*5.0))*0.6 + vn(vec2(vUv.x*47.0 - uTime*1.7, vUv.y*70.0 - uTime*8.0))*0.4;
  float a = smoothstep(0.34, 0.72, s + (1.0-k)*0.32 - k*0.22) * (1.0 - smoothstep(0.65, 1.0, k)) * 0.95;
  vec3 c = vec3(0.95, 0.99, 1.0);`,mist:`float k = clamp((vUv.y + 1.12)/0.24, 0.0, 1.0);
  float s = vn(vec2(vUv.x*55.0, vUv.y*60.0 - uTime*4.5)) * vn(vec2(vUv.x*23.0 + uTime*2.0, vUv.y*31.0 + uTime*3.0));
  float a = smoothstep(0.38, 0.62, s) * (1.0 - k) * 0.85; vec3 c = vec3(0.96, 0.99, 1.0);`,channel:`float s = vn(vW.xz*6.0 + uTime*1.9); float f = vn(vW.xz*15.0 - uTime*3.4)*0.6 + vn(vW.xz*7.0 + vec2(uTime*2.2, -uTime*1.6))*0.4;
  float a = 0.78; vec3 c = mix(uTint*0.62, vec3(0.9,0.97,1.0), smoothstep(0.6, 0.86, f)*0.55 + s*0.14);`}[s];return new je({transparent:!0,depthWrite:!1,side:Ke,uniforms:{uTime:e.uTime,uNight:{value:t},uTint:{value:new oe(i)}},vertexShader:sM,fragmentShader:`uniform float uTime, uNight; uniform vec3 uTint; varying vec2 vUv; varying vec3 vW; ${nM}
void main(){ ${n}
  c *= mix(1.0, 0.3, uNight);
  gl_FragColor = vec4(c, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`})}function Nm({x:s,z:e,wy:t,chrome:i,uni:n,night:r,tint:a,reach:o=1.32}){let l=new rt,c=[],h=(x,b,w)=>new C(x,b,w),u=new mn([h(s,0,e),h(s,.8,e),h(s,1.18,e-.04),h(s,1.34,e-.22),h(s,1.28,e-.46),h(s,1.1,e-.64)],!1,"centripetal"),d=new be(new cs(u,48,.038,14),i);d.castShadow=!0,l.add(d);let f=new be(new pn(.085,.085,.02,24),i);f.position.set(s,.01,e),l.add(f);let m=new be(new Et(.13,.035,.11),i);m.position.set(s,1.09,e-.66),m.rotation.x=-.75,l.add(m);let _=h(s,1.07,e-.67),g=h(s,t,e-o),p=new os(_,h(s,.96+Math.max(0,o-1.32)*.3,e-.67-(o-.67)*.69),g),M=new be(new cs(p,32,.034,10),ys("jet",n,r,a)),v=new be(new zi(.42,32),ys("foam",n,r,a));return v.rotation.x=-Math.PI/2,v.position.set(s,t+.012,g.z),[M,v].forEach(x=>{x.renderOrder=7,x.userData.noAO=!0,l.add(x),c.push(x)}),{group:l,flows:c}}function Um({x:s,z:e,wy:t,chrome:i,uni:n,night:r,tint:a,reach:o=.56}){let l=new rt,c=[],h=.62,u=new be(new Et(.1,.58,h+.06),i);u.position.set(s-.3,.29,e),l.add(u);let d=new be(new pn(.2,.2,h+.06,24,1,!0,Math.PI*.5,Math.PI*.5),i);d.rotation.x=Math.PI/2,d.position.set(s-.14,.52,e),l.add(d);let f=new be(new Et(.2,.045,h+.06),i);f.position.set(s-.07,.72,e),l.add(f),l.children.forEach(x=>{x.castShadow=!0});let m=new os(new C(s+.02,.71,0),new C(s+.02+(o-.02)*.67,.68+Math.max(0,o-.56)*.12,0),new C(s+o,t,0)),_=new zt(1,1,24,20),g=_.attributes.position,p=_.attributes.uv;for(let x=0;x<g.count;x++){let b=p.getX(x),w=1-p.getY(x),T=m.getPoint(w);g.setXYZ(x,T.x,T.y,e+(b-.5)*h*(1+w*.08)),p.setXY(x,b,w)}_.computeVertexNormals();let M=new be(_,ys("sheet",n,r,a)),v=new be(new zt(.55,h+.35),ys("foam",n,r,a));return v.rotation.x=-Math.PI/2,v.position.set(s+o+.02,t+.012,e),[M,v].forEach(x=>{x.renderOrder=7,x.userData.noAO=!0,l.add(x),c.push(x)}),{group:l,flows:c}}function Fm(s){let e=new Map,t=new Map,i=s.clone();return Om(s,i,function(n,r){e.set(r,n),t.set(n,r)}),i.traverse(function(n){if(!n.isSkinnedMesh)return;let r=n,a=e.get(n),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function Om(s,e,t){t(s,e);for(let i=0;i<s.children.length;i++)Om(s.children[i],e.children[i],t)}var eh=class extends sn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new vd(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new gd(t)}),this.register(function(t){return new th(t,Qe.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new th(t,Qe.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ld(t)})}load(e,t,i,n){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Vn.extractUrlBase(e);a=Vn.resolveURL(c,this.path)}else a=Vn.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){n?n(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Os(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,n){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Vm){try{a[Qe.KHR_BINARY_GLTF]=new Dd(e)}catch(u){n&&n(u);return}r=JSON.parse(a[Qe.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){n&&n(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new kd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Qe.KHR_MATERIALS_UNLIT:a[u]=new xd;break;case Qe.KHR_DRACO_MESH_COMPRESSION:a[u]=new Nd(r,this.dracoLoader);break;case Qe.KHR_TEXTURE_TRANSFORM:a[u]=new Ud;break;case Qe.KHR_MESH_QUANTIZATION:a[u]=new Fd;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(i,n)}parseAsync(e,t){let i=this;return new Promise(function(n,r){i.parse(e,t,n,r)})}};function rM(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Gt(s,e,t){let i=s.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var Qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},gd=class{constructor(e){this.parser=e,this.name=Qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,n=t.length;i<n;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,n=t.cache.get(i);if(n)return n;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new oe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],si);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new us(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Hi(h),c.distance=u;break;case"spot":c=new Ha(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),En(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),n=Promise.resolve(c),t.cache.add(i,n),n}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}},xd=class{constructor(){this.name=Qe.KHR_MATERIALS_UNLIT}getMaterialType(){return Zt}extendParams(e,t,i){let n=[];e.color=new oe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],si),e.opacity=a[3]}r.baseColorTexture!==void 0&&n.push(i.assignTexture(e,"map",r.baseColorTexture,it))}return Promise.all(n)}},_d=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=Gt(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},vd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Si:null}extendMaterialParams(e,t){let i=Gt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&n.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&n.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(n.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ne(r,r)}return Promise.all(n)}},yd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Si:null}extendMaterialParams(e,t){let i=Gt(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},Md=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Si:null}extendMaterialParams(e,t){let i=Gt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&n.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&n.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(n)}},bd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SHEEN}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Si:null}extendMaterialParams(e,t){let i=Gt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];if(t.sheenColor=new oe(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],si)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&n.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,it)),i.sheenRoughnessTexture!==void 0&&n.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(n)}},Sd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Si:null}extendMaterialParams(e,t){let i=Gt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&n.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(n)}},wd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_VOLUME}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Si:null}extendMaterialParams(e,t){let i=Gt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&n.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let r=i.attenuationColor||[1,1,1];return t.attenuationColor=new oe().setRGB(r[0],r[1],r[2],si),Promise.all(n)}},Ed=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IOR}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Si:null}extendMaterialParams(e,t){let i=Gt(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Td=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Si:null}extendMaterialParams(e,t){let i=Gt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&n.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let r=i.specularColorFactor||[1,1,1];return t.specularColor=new oe().setRGB(r[0],r[1],r[2],si),i.specularColorTexture!==void 0&&n.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,it)),Promise.all(n)}},Ad=class{constructor(e){this.parser=e,this.name=Qe.EXT_MATERIALS_BUMP}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Si:null}extendMaterialParams(e,t){let i=Gt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&n.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(n)}},Rd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Si:null}extendMaterialParams(e,t){let i=Gt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&n.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(n)}},Cd=class{constructor(e){this.parser=e,this.name=Qe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,n=i.textures[e];if(!n.extensions||!n.extensions[this.name])return null;let r=n.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Pd=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,n=i.json,r=n.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=n.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}},Id=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,n=i.json,r=n.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=n.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}},th=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let n=i.extensions[this.name],r=this.parser.getDependency("buffer",n.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=n.byteOffset||0,c=n.byteLength||0,h=n.count,u=n.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,n.mode,n.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,n.mode,n.filter),f})})}else return null}},Ld=class{constructor(e){this.name=Qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let n=t.meshes[i.mesh];for(let c of n.primitives)if(c.mode!==qi.TRIANGLES&&c.mode!==qi.TRIANGLE_STRIP&&c.mode!==qi.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let m of u){let _=new Ue,g=new C,p=new Ht,M=new C(1,1,1),v=new Fn(m.geometry,m.material,d);for(let b=0;b<d;b++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,b),l.SCALE&&M.fromBufferAttribute(l.SCALE,b),v.setMatrixAt(b,_.compose(g,p,M));let x=null;for(let b in l)if(b==="_COLOR_0"){let w=l[b];v.instanceColor=new Un(w.array,w.itemSize,w.normalized)}else if(b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"){if(x===null){let T=v.geometry;x=new Ve,x.name=T.name;for(let y in T.attributes)x.setAttribute(y,T.attributes[y]);for(let y in T.morphAttributes)x.morphAttributes[y]=T.morphAttributes[y];T.index!==null&&x.setIndex(T.index),x.morphTargetsRelative=T.morphTargetsRelative;for(let y of T.groups)x.addGroup(y.start,y.count,y.materialIndex);T.boundingBox!==null&&(x.boundingBox=T.boundingBox.clone()),T.boundingSphere!==null&&(x.boundingSphere=T.boundingSphere.clone()),x.drawRange.start=T.drawRange.start,x.drawRange.count=T.drawRange.count,x.userData=Object.assign({},T.userData),v.geometry=x}let w=l[b];x.setAttribute(b,new Un(w.array,w.itemSize,w.normalized))}It.prototype.copy.call(v,m),this.parser.assignFinalMaterial(v),f.push(v)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Vm="glTF",To=12,Bm={JSON:1313821514,BIN:5130562},Dd=class{constructor(e){this.name=Qe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,To),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Vm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let n=this.header.length-To,r=new DataView(e,To),a=0;for(;a<n;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Bm.JSON){let c=new Uint8Array(e,To+a,o);this.content=i.decode(c)}else if(l===Bm.BIN){let c=To+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Nd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,n=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=Bd[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Bd[h]||h.toLowerCase();if(a[h]!==void 0){let d=i.accessors[e.attributes[h]],f=jr[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){n.decodeDracoFile(h,function(f){for(let m in f.attributes){let _=f.attributes[m],g=l[m];g!==void 0&&(_.normalized=g)}u(f)},o,c,si,d)})})}},Ud=class{constructor(){this.name=Qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Fd=class{constructor(){this.name=Qe.KHR_MESH_QUANTIZATION}},ih=class extends gn{constructor(e,t,i,n){super(e,t,i,n)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n*3+n;for(let a=0;a!==n;a++)t[a]=i[r+a];return t}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=n-t,u=(i-t)/h,d=u*u,f=d*u,m=e*c,_=m-c,g=-2*f+3*d,p=f-d,M=1-g,v=p-d+u;for(let x=0;x!==o;x++){let b=a[_+x+o],w=a[_+x+l]*h,T=a[m+x+o],y=a[m+x]*h;r[x]=M*b+v*w+g*T+p*y}return r}},aM=new Ht,Od=class extends ih{interpolate_(e,t,i,n){let r=super.interpolate_(e,t,i,n);return aM.fromArray(r).normalize().toArray(r),r}},qi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},jr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},zm={9728:Pt,9729:ft,9984:Yl,9985:zr,9986:Ws,9987:Xi},km={33071:Mi,33648:ss,10497:Ut},fd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Bd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},bs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},oM={CUBICSPLINE:void 0,LINEAR:Ps,STEP:Cs},pd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function lM(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Ft({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Gi})),s.DefaultMaterial}function Js(s,e,t){for(let i in t.extensions)s[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function En(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function cM(s,e,t){let i=!1,n=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(n=!0),u.COLOR_0!==void 0&&(r=!0),i&&n&&r)break}if(!i&&!n&&!r)return Promise.resolve(s);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(i){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(d)}if(n){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return i&&(s.morphAttributes.position=h),n&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function hM(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let i=0,n=t.length;i<n;i++)s.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function uM(s){let e,t=s.extensions&&s.extensions[Qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+md(t.attributes):e=s.indices+":"+md(s.attributes)+":"+s.mode,s.targets!==void 0)for(let i=0,n=s.targets.length;i<n;i++)e+=":"+md(s.targets[i]);return e}function md(s){let e="",t=Object.keys(s).sort();for(let i=0,n=t.length;i<n;i++)e+=t[i]+":"+s[t[i]]+";";return e}function zd(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function dM(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var fM=new Ue,kd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new rM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,n=-1,r=!1,a=-1;if(typeof navigator!="undefined"&&typeof navigator.userAgent!="undefined"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);n=i&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap=="undefined"||i&&n<17||r&&a<98?this.textureLoader=new Hn(this.options.manager):this.textureLoader=new Va(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Os(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,n=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][n.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:n.asset,parser:i,userData:{}};return Js(r,o,n),En(o,n),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let a=t[n].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let n=0,r=e.length;n<r;n++){let a=e[n];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let n=i.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(i,n),n.name+="_instance_"+e.uses[t]++,n}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let n=e(t[i]);if(n)return n}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let n=0;n<t.length;n++){let r=e(t[n]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,n=this.cache.get(i);if(!n){switch(e){case"scene":n=this.loadScene(t);break;case"node":n=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":n=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":n=this.loadAccessor(t);break;case"bufferView":n=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":n=this.loadBuffer(t);break;case"material":n=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":n=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":n=this.loadSkin(t);break;case"animation":n=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":n=this.loadCamera(t);break;default:if(n=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!n)throw new Error("Unknown type: "+e);break}this.cache.add(i,n)}return n}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,n=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(n.map(function(r,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Qe.KHR_BINARY_GLTF].body);let n=this.options;return new Promise(function(r,a){i.load(Vn.resolveURL(t.uri,n.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let n=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+n)})}loadAccessor(e){let t=this,i=this.json,n=this.json.accessors[e];if(n.bufferView===void 0&&n.sparse===void 0){let a=fd[n.type],o=jr[n.componentType],l=n.normalized===!0,c=new o(n.count*a);return Promise.resolve(new Ct(c,a,l))}let r=[];return n.bufferView!==void 0?r.push(this.getDependency("bufferView",n.bufferView)):r.push(null),n.sparse!==void 0&&(r.push(this.getDependency("bufferView",n.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",n.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=fd[n.type],c=jr[n.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=n.byteOffset||0,f=n.bufferView!==void 0?i.bufferViews[n.bufferView].byteStride:void 0,m=n.normalized===!0,_,g;if(f&&f!==u){let p=Math.floor(d/f),M="InterleavedBuffer:"+n.bufferView+":"+n.componentType+":"+p+":"+n.count,v=t.cache.get(M);v||(_=new c(o,p*f,n.count*f/h),v=new Er(_,f/h),t.cache.add(M,v)),g=new Tr(v,l,d%f/h,m)}else o===null?_=new c(n.count*l):_=new c(o,d,n.count*l),g=new Ct(_,l,m);if(n.sparse!==void 0){let p=fd.SCALAR,M=jr[n.sparse.indices.componentType],v=n.sparse.indices.byteOffset||0,x=n.sparse.values.byteOffset||0,b=new M(a[1],v,n.sparse.count*p),w=new c(a[2],x,n.sparse.count*l);o!==null&&(g=new Ct(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let T=0,y=b.length;T<y;T++){let S=b[T];if(g.setX(S,w[T*l]),l>=2&&g.setY(S,w[T*l+1]),l>=3&&g.setZ(S,w[T*l+2]),l>=4&&g.setW(S,w[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=i.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,i){let n=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=zm[d.magFilter]||ft,h.minFilter=zm[d.minFilter]||Xi,h.wrapS=km[d.wrapS]||Ut,h.wrapT=km[d.wrapT]||Ut,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Pt&&h.minFilter!==ft,n.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,n=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=n.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(_){let g=new Yt(_);g.needsUpdate=!0,d(g)}),t.load(Vn.resolveURL(u,r.path),m,void 0,f)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),En(u,a),u.userData.mimeType=a.mimeType||dM(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,i,n){let r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[Qe.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[Qe.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[Qe.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return n!==void 0&&(a.colorSpace=n),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,n=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new Pr,xi.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new Ls,xi.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(n||r||a){let o="ClonedMaterial:"+i.uuid+":";n&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),n&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Ft}loadMaterial(e){let t=this,i=this.json,n=this.extensions,r=i.materials[e],a,o={},l=r.extensions||{},c=[];if(l[Qe.KHR_MATERIALS_UNLIT]){let u=n[Qe.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new oe(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],si),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,it)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Ke);let h=r.alphaMode||pd.OPAQUE;if(h===pd.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===pd.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Zt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ne(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Zt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Zt){let u=r.emissiveFactor;o.emissive=new oe().setRGB(u[0],u[1],u[2],si)}return r.emissiveTexture!==void 0&&a!==Zt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,it)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),En(u,r),t.associations.set(u,{materials:e}),r.extensions&&Js(n,u,r),u})}createUniqueName(e){let t=yt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,n=this.primitiveCache;function r(o){return i[Qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Hm(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=uM(c),u=n[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[Qe.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Hm(new Ve,c,t),c.mode===qi.TRIANGLE_STRIP?d=d.then(f=>ud(f,oo)):c.mode===qi.TRIANGLE_FAN&&(d=d.then(f=>ud(f,Hr))),n[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,n=this.extensions,r=i.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?lM(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,m=h.length;f<m;f++){let _=h[f],g=a[f],p,M=c[f];if(g.mode===qi.TRIANGLES||g.mode===qi.TRIANGLE_STRIP||g.mode===qi.TRIANGLE_FAN||g.mode===void 0){let v=r.isSkinnedMesh===!0,x=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");v&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=v&&x?new ya(_,M):new be(_,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(g.mode===qi.LINES)p=new Cr(_,M);else if(g.mode===qi.LINE_STRIP)p=new Ds(_,M);else if(g.mode===qi.LINE_LOOP)p=new ba(_,M);else if(g.mode===qi.POINTS)p=new Sa(_,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&hM(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),En(p,r),g.extensions&&Js(n,p,g),t.assignFinalMaterial(p),u.push(p)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Js(n,u[0],r),u[0];let d=new rt;r.extensions&&Js(n,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t,i=this.json.cameras[e],n=i[i.type];if(!n){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new qt(co.radToDeg(n.yfov),n.aspectRatio||1,n.znear||1,n.zfar||2e6):i.type==="orthographic"&&(t=new Vi(-n.xmag,n.xmag,n.ymag,-n.ymag,n.znear,n.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),En(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let n=0,r=t.joints.length;n<r;n++)i.push(this._loadNodeShallow(t.joints[n]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(n){let r=n.pop(),a=n,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new Ue;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ma(o,l)})}loadAnimation(e){let t=this.json,i=this,n=t.animations[e],r=n.name?n.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=n.channels.length;u<d;u++){let f=n.channels[u],m=n.samplers[f.sampler],_=f.target,g=_.node,p=n.parameters!==void 0?n.parameters[m.input]:m.input,M=n.parameters!==void 0?n.parameters[m.output]:m.output;_.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",M)),c.push(m),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],m=u[2],_=u[3],g=u[4],p=[];for(let v=0,x=d.length;v<x;v++){let b=d[v],w=f[v],T=m[v],y=_[v],S=g[v];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let R=i._createAnimationTracks(b,w,T,y,S);if(R)for(let P=0;P<R.length;P++)p.push(R[P])}let M=new Oa(r,void 0,p);return En(M,n),M})}createNodeMesh(e){let t=this.json,i=this,n=t.nodes[e];return n.mesh===void 0?null:i.getDependency("mesh",n.mesh).then(function(r){let a=i._getNodeRef(i.meshCache,n.mesh,r);return n.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=n.weights.length;l<c;l++)o.morphTargetInfluences[l]=n.weights[l]}),a})}loadNode(e){let t=this.json,i=this,n=t.nodes[e],r=i._loadNodeShallow(e),a=[],o=n.children||[];for(let c=0,h=o.length;c<h;c++)a.push(i.getDependency("node",o[c]));let l=n.skin===void 0?Promise.resolve(null):i.getDependency("skin",n.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,fM)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,m=u[0];h.pivot=new C().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],m.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,n=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?n.createUniqueName(r.name):"",o=[],l=n._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(n.getDependency("camera",r.camera).then(function(c){return n._getNodeRef(n.cameraCache,r.camera,c)})),n._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Ar:c.length>1?h=new rt:c.length===1?h=c[0]:h=new It,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),En(h,r),r.extensions&&Js(i,h,r),r.matrix!==void 0){let u=new Ue;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!n.associations.has(h))n.associations.set(h,{});else if(r.mesh!==void 0&&n.meshCache.refs[r.mesh]>1){let u=n.associations.get(h);n.associations.set(h,{...u})}return n.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],n=this,r=new rt;i.name&&(r.name=n.createUniqueName(i.name)),En(r,i),i.extensions&&Js(t,r,i);let a=i.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(n.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(Fm(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of n.associations)(d instanceof xi||d instanceof Yt)&&u.set(d,f);return h.traverse(d=>{let f=n.associations.get(d);f!=null&&u.set(d,f)}),u};return n.associations=c(r),r})}_createAnimationTracks(e,t,i,n,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}bs[r.path]===bs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(bs[r.path]){case bs.weights:h=Bn;break;case bs.rotation:h=zn;break;case bs.translation:case bs.scale:h=hs;break;default:i.itemSize===1?h=Bn:h=hs;break}let u=n.interpolation!==void 0?oM[n.interpolation]:Ps,d=this._getArrayFromAccessor(i);for(let f=0,m=l.length;f<m;f++){let _=new h(l[f]+"."+bs[r.path],t.array,d,u);n.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=zd(t.constructor),n=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)n[r]=t[r]*i;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let n=this instanceof zn?Od:ih;return new n(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function pM(s,e,t){let i=e.attributes,n=new ti;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(n.set(new C(l[0],l[1],l[2]),new C(c[0],c[1],c[2])),o.normalized){let h=zd(jr[o.componentType]);n.min.multiplyScalar(h),n.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new C,l=new C;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let _=zd(jr[d.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}n.expandByVector(o)}s.boundingBox=n;let a=new bi;n.getCenter(a.center),a.radius=n.min.distanceTo(n.max)/2,s.boundingSphere=a}function Hm(s,e,t){let i=e.attributes,n=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(let a in i){let o=Bd[a]||a.toLowerCase();o in s.attributes||n.push(r(i[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});n.push(a)}return $e.workingColorSpace!==si&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${$e.workingColorSpace}" not supported.`),En(s,e),pM(s,e,t),Promise.all(n).then(function(){return e.targets!==void 0?cM(s,e.targets,t):s})}var nh=class extends Ba{constructor(e){super(e),this.type=ut}parse(e){let a=function(y,S){switch(y){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(S||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(S||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(S||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(S||""))}},u=function(y,S,R){S=S||1024;let I=y.pos,N=-1,D=0,F="",k=String.fromCharCode.apply(null,new Uint16Array(y.subarray(I,I+128)));for(;0>(N=k.indexOf(`
`))&&D<S&&I<y.byteLength;)F+=k,D+=k.length,I+=128,k=String.fromCharCode.apply(null,new Uint16Array(y.subarray(I,I+128)));return-1<N?(R!==!1&&(y.pos+=D+N+1),F+k.slice(0,N)):!1},d=function(y){let S=/^#\?(\S+)/,R=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,P=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,I=/^\s*FORMAT=(\S+)\s*$/,N=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,D={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},F,k;for((y.pos>=y.byteLength||!(F=u(y)))&&a(1,"no header found"),(k=F.match(S))||a(3,"bad initial token"),D.valid|=1,D.programtype=k[1],D.string+=F+`
`;F=u(y),F!==!1;){if(D.string+=F+`
`,F.charAt(0)==="#"){D.comments+=F+`
`;continue}if((k=F.match(R))&&(D.gamma=parseFloat(k[1])),(k=F.match(P))&&(D.exposure=parseFloat(k[1])),(k=F.match(I))&&(D.valid|=2,D.format=k[1]),(k=F.match(N))&&(D.valid|=4,D.height=parseInt(k[1],10),D.width=parseInt(k[2],10)),D.valid&2&&D.valid&4)break}return D.valid&2||a(3,"missing format specifier"),D.valid&4||a(3,"missing image size specifier"),D},f=function(y,S,R){let P=S;if(P<8||P>32767||y[0]!==2||y[1]!==2||y[2]&128)return new Uint8Array(y);P!==(y[2]<<8|y[3])&&a(3,"wrong scanline width");let I=new Uint8Array(4*S*R);I.length||a(4,"unable to allocate buffer space");let N=0,D=0,F=4*P,k=new Uint8Array(4),$=new Uint8Array(F),te=R;for(;te>0&&D<y.byteLength;){D+4>y.byteLength&&a(1),k[0]=y[D++],k[1]=y[D++],k[2]=y[D++],k[3]=y[D++],(k[0]!=2||k[1]!=2||(k[2]<<8|k[3])!=P)&&a(3,"bad rgbe scanline format");let W=0,j;for(;W<F&&D<y.byteLength;){j=y[D++];let xe=j>128;if(xe&&(j-=128),(j===0||W+j>F)&&a(3,"bad scanline data"),xe){let se=y[D++];for(let Ce=0;Ce<j;Ce++)$[W++]=se}else $.set(y.subarray(D,D+j),W),W+=j,D+=j}let ie=P;for(let xe=0;xe<ie;xe++){let se=0;I[N]=$[xe+se],se+=P,I[N+1]=$[xe+se],se+=P,I[N+2]=$[xe+se],se+=P,I[N+3]=$[xe+se],N+=4}te--}return I},m=function(y,S,R,P){let I=y[S+3],N=Math.pow(2,I-128)/255;R[P+0]=y[S+0]*N,R[P+1]=y[S+1]*N,R[P+2]=y[S+2]*N,R[P+3]=1},_=function(y,S,R,P){let I=y[S+3],N=Math.pow(2,I-128)/255;R[P+0]=as.toHalfFloat(Math.min(y[S+0]*N,65504)),R[P+1]=as.toHalfFloat(Math.min(y[S+1]*N,65504)),R[P+2]=as.toHalfFloat(Math.min(y[S+2]*N,65504)),R[P+3]=as.toHalfFloat(1)},g=new Uint8Array(e);g.pos=0;let p=d(g),M=p.width,v=p.height,x=f(g.subarray(g.pos),M,v),b,w,T;switch(this.type){case di:T=x.length/4;let y=new Float32Array(T*4);for(let R=0;R<T;R++)m(x,R*4,y,R*4);b=y,w=di;break;case ut:T=x.length/4;let S=new Uint16Array(T*4);for(let R=0;R<T;R++)_(x,R*4,S,R*4);b=S,w=ut;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:M,height:v,data:b,header:p.string,gamma:p.gamma,exposure:p.exposure,type:w,colorSpace:si,minFilter:ft,magFilter:ft,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}};var Ao=new C;function Yi(s,e,t,i,n,r){let a=2*Math.PI*n/4,o=Math.max(r-2*n,0),l=Math.PI/4;Ao.copy(e),Ao[i]=0,Ao.normalize();let c=.5*a/(a+o),h=1-Ao.angleTo(s)/l;return Math.sign(Ao[t])===1?h*c:o/(a+o)+c+c*(1-h)}var sh=class s extends Et{constructor(e=1,t=1,i=1,n=2,r=.1){let a=n*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:n,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new C,c=new C,h=new C(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,_=new C,g=.5/a;for(let p=0,M=0;p<u.length;p+=3,M+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/m)){case 0:_.set(1,0,0),f[M+0]=Yi(_,c,"z","y",r,i),f[M+1]=1-Yi(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),f[M+0]=1-Yi(_,c,"z","y",r,i),f[M+1]=1-Yi(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),f[M+0]=1-Yi(_,c,"x","z",r,e),f[M+1]=Yi(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),f[M+0]=1-Yi(_,c,"x","z",r,e),f[M+1]=1-Yi(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),f[M+0]=1-Yi(_,c,"x","y",r,e),f[M+1]=1-Yi(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),f[M+0]=Yi(_,c,"x","y",r,e),f[M+1]=1-Yi(_,c,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};function oi(s){let e=s>>>0||1;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}var Xm=(s,e=s)=>{let t=document.createElement("canvas");return t.width=s,t.height=e,t},$m=s=>{let e=new ii(s);return e.colorSpace=it,e.anisotropy=4,e};function Kr(s,e,{n:t=85,len:i=46,wid:n=20}={}){let a=Xm(256),o=a.getContext("2d"),l=oi(e);for(let c=0;c<t;c++){let h=l()*Math.PI*2,u=Math.sqrt(l())*(256*.5-i*.7),d=256/2+Math.cos(h)*u,f=256/2+Math.sin(h)*u,m=h+(l()-.5)*1.8,_=i*(.7+l()*.5),g=n*(.7+l()*.5);o.save(),o.translate(d,f),o.rotate(m),o.fillStyle=s[l()*s.length|0],o.beginPath(),o.moveTo(-_/2,0),o.quadraticCurveTo(0,-g,_/2,0),o.quadraticCurveTo(0,g,-_/2,0),o.fill(),o.strokeStyle="rgba(255,255,255,0.18)",o.lineWidth=1.2,o.beginPath(),o.moveTo(-_/2,0),o.lineTo(_/2,0),o.stroke(),o.restore()}return $m(a)}function mM(s){let i=Xm(512,192),n=i.getContext("2d"),r=oi(s),a=["#2f6f2c","#3c8434","#4a9440","#5aa348"];for(let o=14;o<504;o+=7){let l=o/512,c=192*.48*Math.pow(Math.sin(Math.PI*Math.min(1,l*.92+.06)),.6);[-1,1].forEach(h=>{let u=o+34+r()*22,d=192/2+h*c*(.8+r()*.25);n.fillStyle=a[r()*a.length|0],n.beginPath(),n.moveTo(o-4,192/2),n.quadraticCurveTo(o+20,192/2+h*c*.65,u,d),n.quadraticCurveTo(o+18,192/2+h*c*.35,o+7,192/2),n.fill()})}return n.strokeStyle="#7c8c3a",n.lineWidth=6,n.beginPath(),n.moveTo(0,192/2),n.lineTo(502,192/2),n.stroke(),$m(i)}function rh(s,e,t,i){let n=oi(i),r=[],a=[],o=[],l=[],c=[],h=new Ht,u=new Fi,d=new C,f=new C;for(let _=0;_<s;_++){let{p:g,n:p,shade:M}=e(n);u.set(n()*Math.PI,n()*Math.PI,n()*Math.PI),h.setFromEuler(u);let v=t*(.75+n()*.5);d.set(v/2,0,0).applyQuaternion(h),f.set(0,v/2,0).applyQuaternion(h);let x=r.length/3;[[-1,-1,0,0],[1,-1,1,0],[1,1,1,1],[-1,1,0,1]].forEach(([b,w,T,y])=>{r.push(g.x+d.x*b+f.x*w,g.y+d.y*b+f.y*w,g.z+d.z*b+f.z*w),a.push(p.x,p.y,p.z),o.push(T,y),l.push(M,M,M)}),c.push(x,x+1,x+2,x,x+2,x+3,x,x+2,x+1,x,x+3,x+2)}let m=new Ve;return m.setAttribute("position",new de(r,3)),m.setAttribute("normal",new de(a,3)),m.setAttribute("uv",new de(o,2)),m.setAttribute("color",new de(l,3)),m.setIndex(c),m}var Gm=(s,e,t,i,n,r)=>a=>{let o=a()*2-1,l=a()*Math.PI*2,c=Math.sqrt(1-o*o),h=.55+.45*Math.pow(a(),.4),u=new C(c*Math.cos(l),o,c*Math.sin(l));return{p:new C(s+u.x*i*h,e+u.y*n*h,t+u.z*r*h),n:u.clone().setY(u.y+.35).normalize(),shade:.55+.45*((u.y+1)/2)*h+.12*a()}};function Wm(s){let e=[],t=[],i=[],n=[],r=[];s.forEach(o=>{let l=e.length/3;e.push(...o.attributes.position.array),t.push(...o.attributes.normal.array),i.push(...o.attributes.uv.array),n.push(...o.attributes.color.array);for(let c of o.index.array)r.push(l+c);o.dispose()});let a=new Ve;return a.setAttribute("position",new de(e,3)),a.setAttribute("normal",new de(t,3)),a.setAttribute("uv",new de(i,2)),a.setAttribute("color",new de(n,3)),a.setIndex(r),a}var ah=class{constructor(e,t){this.uni=e,this.mobile=t,this.geo=new Map,this.mat=new Map}material(e){if(this.mat.has(e))return this.mat.get(e);let t={oak:()=>Kr(["#3f7a2e","#548f36","#6aa341","#356a28","#7fb04c"],11),olive:()=>Kr(["#7d8f66","#97a67f","#65784f","#a9b694"],23,{n:130,len:38,wid:11}),pine:()=>Kr(["#2f5a2b","#3f6e32","#547f38","#27491f"],37,{n:190,len:44,wid:6}),hedge:()=>Kr(["#2c5a24","#3d6e2c","#4f8236","#254d1f"],41,{n:150,len:34,wid:18}),flower:()=>Kr(["#d6409f","#e96bb5","#b8308a","#f28fc9"],53,{n:90,len:30,wid:22}),white:()=>Kr(["#f4f1ea","#e6e0f0","#cfc6e8","#ffffff"],59,{n:80,len:28,wid:20}),frond:()=>mM(61)},i=new Ft({map:t[e](),alphaTest:.4,vertexColors:e!=="frond",roughness:.78,metalness:0,side:e==="frond"?Ke:Gi});return i.userData.shared=!0,this.mat.set(e,i),i}plain(e,t=.95){let i="c"+e;if(!this.mat.has(i)){let n=new Ft({color:e,roughness:t});n.userData.shared=!0,this.mat.set(i,n)}return this.mat.get(i)}cached(e,t){if(!this.geo.has(e)){let i=t();i.userData.shared=!0,this.geo.set(e,i)}return this.geo.get(e)}mesh(e,t,i=!0){let n=new be(e,t);return n.castShadow=i,n.receiveShadow=!0,n.userData.noAO=!0,n}tube(e,t,i,n=14){let r=new mn(e.map(h=>new C(...h))),a=new cs(r,n,t,9,!1),o=a.attributes.position,l=new C,c=new C;for(let h=0;h<=n;h++){r.getPointAt(h/n,l);let u=1+(i/t-1)*(h/n);for(let d=0;d<=9;d++){let f=h*10+d;c.fromBufferAttribute(o,f).sub(l).multiplyScalar(u).add(l),o.setXYZ(f,c.x,c.y,c.z)}}return a}tree(e,t=0){let i=this.mobile?.55:1,n=this.plain(e==="olive"?"#7a6a55":"#5d4632"),r=this.cached(`trunk:${e}:${t}`,()=>{let c=oi(100+t*7);return e==="pine"?this.tube([[0,0,0],[.15+c()*.2,1.4,0],[.55,2.6,c()*.3],[.7,3.5,.1]],.2,.07):e==="cypress"?this.tube([[0,0,0],[0,.8,0]],.09,.07,3):this.tube([[0,0,0],[c()*.2-.1,.9,c()*.2-.1],[c()*.3-.15,1.9,c()*.3-.15],[c()*.2-.1,2.7,0]],e==="olive"?.22:.18,.06)}),a=e==="cypress"?[]:[0,1,2].map(c=>this.cached(`branch:${e}:${t}:${c}`,()=>{let h=oi(200+t*11+c),u=c/3*Math.PI*2+h(),d=e==="pine"?.55:0,f=e==="pine"?2.6:1.7;return this.tube([[d,f,0],[d+Math.cos(u)*.5,f+.5,Math.sin(u)*.5],[d+Math.cos(u)*1.05,f+.85,Math.sin(u)*1.05]],.07,.025,8)})),o=this.cached(`crown:${e}:${t}`,()=>{let c=oi(300+t*13);return e==="cypress"?rh(Math.round(420*i),u=>{let d=u(),f=.55*Math.sin(Math.PI*Math.min(.97,d*.85+.12)),m=u()*Math.PI*2,_=new C(Math.cos(m),.3,Math.sin(m)).normalize();return{p:new C(Math.cos(m)*f*(.7+u()*.3),.35+d*4.2,Math.sin(m)*f*(.7+u()*.3)),n:_,shade:.55+.35*d+.1*u()}},.34,310+t):Wm((e==="pine"?[[.7,3.75,0,1.55,.55,1.35],[-.25,3.4,.4,.95,.4,.9],[1.6,3.45,-.3,1,.4,.9],[.6,4.1,.1,.9,.45,.85]]:[[0,3.1,0,1.25,1,1.25],[.85,2.65,.3,.85,.7,.85],[-.8,2.75,-.35,.9,.75,.9],[.1,2.6,-.85,.8,.65,.8],[-.2,3.75,.3,.8,.65,.8]]).map(([u,d,f,m,_,g],p)=>rh(Math.round((e==="olive"?120:140)*i*m),Gm(u+(c()-.5)*.2,d,f,m,_,g),e==="pine"?.55:.5,320+t*17+p)))}),l=new rt;return l.add(this.mesh(r,n)),a.forEach(c=>l.add(this.mesh(c,n))),l.add(this.mesh(o,this.material(e==="pine"||e==="cypress"?"pine":e))),l}bush(e,t=.45,i=0){let n=this.cached(`bush:${i}`,()=>rh(this.mobile?55:95,Gm(0,.7,0,1,.75,1),.7,400+i)),r=this.mesh(n,this.material(e));return r.scale.setScalar(t),r}hedge(e,t=1.5,i=.7,n=1){let r=new rt,a=new be(new Et(e-.1,t-.15,i-.2),this.plain("#1f3a19",1));a.position.y=(t-.15)/2,a.castShadow=!0,r.add(a);let o=e*t*2+e*i,l=rh(Math.min(2600,Math.round(o*(this.mobile?14:26))),c=>{let h=c()*o,u,d;return h<e*t?(u=new C((c()-.5)*e,c()*t,i/2),d=new C(0,.25,1)):h<e*t*2?(u=new C((c()-.5)*e,c()*t,-i/2),d=new C(0,.25,-1)):(u=new C((c()-.5)*e,t,(c()-.5)*i),d=new C(0,1,0)),u.z+=(c()-.5)*.12,u.y+=(c()-.5)*.08,{p:u,n:d.normalize(),shade:.5+.45*(u.y/t)+.15*c()}},.26,500+n);return r.add(this.mesh(l,this.material("hedge"),!1)),r}palm(e=1,t=0){let i=oi(600+t),n=new rt,r=[(i()-.5)*1.1,(i()-.5)*1.1],a=new C(r[0]*.9,4.8,r[1]*.9),o=this.cached(`palmtrunk:${t}`,()=>this.tube([[0,0,0],[r[0]*.15,1.6,r[1]*.15],[r[0]*.5,3.3,r[1]*.5],[a.x,a.y,a.z]],.17,.1,20));n.add(this.mesh(o,this.plain("#80684f")));for(let h=0;h<24;h++){let u=this.cached(`ring:${t}:${h}`,()=>new Fs(.15-h*.002,.018,5,12)),d=this.mesh(u,this.plain("#6a543e"),!1),f=(h+.5)/24;d.position.set(r[0]*.9*f*f,4.8*f,r[1]*.9*f*f),d.rotation.x=Math.PI/2,n.add(d)}let l=this.cached(`frond:${t}`,()=>{let h=[],u=oi(700+t);for(let d=0;d<13;d++){let f=d/13*Math.PI*2+u()*.35,m=2.5+u()*.8,_=.45+u()*.45,g=14,p=[],M=[],v=[];for(let b=0;b<=g;b++){let w=b/g,T=.62,y=Math.cos(f)*m*w,S=Math.sin(f)*m*w,R=m*(_*w-.9*w*w)+.1,P=-Math.sin(f)*T,I=Math.cos(f)*T;if(p.push(y+P,R-.18,S+I,y,R,S,y-P,R-.18,S-I),M.push(w,1,w,.5,w,0),b>0){let N=(b-1)*3;v.push(N,N+1,N+3,N+1,N+4,N+3,N+1,N+2,N+4,N+2,N+5,N+4)}}let x=new Ve;x.setAttribute("position",new de(p,3)),x.setAttribute("uv",new de(M,2)),x.setAttribute("color",new de(new Array(p.length).fill(1),3)),x.setIndex(v),x.computeVertexNormals(),h.push(x)}return Wm(h)}),c=this.mesh(l,this.material("frond"));return c.position.copy(a),n.add(c),n.scale.setScalar(e),n}grass(e,t,i,n=9){let r=this.cached("blade",()=>{let v=new Ve;return v.setAttribute("position",new de([-.011,0,0,.011,0,0,-.007,.055,.008,.007,.055,.008,0,.11,.03],3)),v.setAttribute("normal",new de([0,1,.25,0,1,.25,0,1,.25,0,1,.25,0,1,.25],3)),v.setAttribute("color",new de([.35,.35,.35,.35,.35,.35,.75,.75,.75,.75,.75,.75,1.15,1.15,1.15],3)),v.setIndex([0,1,2,1,3,2,2,3,4]),v});if(!this.mat.has("blade")){let v=new Ft({vertexColors:!0,roughness:.85,side:Ke,color:"#ffffff",envMapIntensity:.6});v.userData.shared=!0;let x=this.uni;v.onBeforeCompile=b=>{b.uniforms.uTime=x.uTime,b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float sway = sin(uTime*1.6 + instanceMatrix[3][0]*1.7 + instanceMatrix[3][2]*1.3) * 0.22;
transformed.x += sway * position.y * position.y * 4.0;`),b.fragmentShader=b.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);`)},v.customProgramCacheKey=()=>"grass-blades",this.mat.set("blade",v)}let a=oi(n),o=e.x1-e.x0,l=e.z1-e.z0,c=this.mobile?14e3:7e4,h=Math.min(c,Math.round(o*l*i)),u=new Fn(r,this.mat.get("blade"),h),d=new Ue,f=new Ht,m=new Fi,_=new C,g=new C,p=new oe,M=0;for(let v=0;v<h*2&&M<h;v++){if(_.set(e.x0+a()*o,-.02,e.z0+a()*l),t.some(b=>_.x>b.x0-.03&&_.x<b.x1+.03&&_.z>b.z0-.03&&_.z<b.z1+.03))continue;m.set((a()-.5)*.5,a()*Math.PI*2,(a()-.5)*.5),f.setFromEuler(m);let x=.65+a()*.75;g.set(1,x,1),d.compose(_,f,g),u.setMatrixAt(M,d),p.setHSL(.25+a()*.055,.48+a()*.18,.22+a()*.1),u.setColorAt(M,p),M++}return u.count=M,u.receiveShadow=!0,u.castShadow=!1,u.userData.noAO=!0,u.userData.instanced=!0,u.frustumCulled=!1,u}dispose(){this.geo.forEach(e=>e.dispose()),this.mat.forEach(e=>{e.map&&e.map.dispose(),e.dispose()}),this.geo.clear(),this.mat.clear()}};var qm=`
uniform sampler2D uDayMap, uDuskMap; uniform float uHasDay, uHasDusk, uSunset, uNight, uTime; uniform vec3 uSunDir;
float h3(vec3 p){ p = fract(p*0.3183099+.1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
vec3 skyColor(vec3 d){
  vec3 s = vec3(d.x, max(d.y, 0.012), d.z); s = normalize(s);
  vec2 uv = vec2(atan(s.z, s.x)*0.15915494 + 0.5, asin(clamp(s.y, -1.0, 1.0))*0.31830989 + 0.5);
  vec3 grad = mix(vec3(0.66,0.78,0.9), vec3(0.09,0.28,0.68), pow(s.y, 0.5));
  vec3 day = uHasDay > 0.5 ? texture2D(uDayMap, uv).rgb * 4.0 : grad;
  day *= mix(vec3(1.1,1.2,1.34), vec3(0.72,1.02,1.5), smoothstep(0.015, 0.3, s.y));
  float su = max(dot(d, normalize(uSunDir)), 0.0);
  vec3 warm = mix(vec3(1.0,0.5,0.24), vec3(0.17,0.2,0.43), pow(s.y, 0.45));
  vec3 dusk = uHasDusk > 0.5 ? texture2D(uDuskMap, uv).rgb * 4.0 : warm;
  dusk *= mix(vec3(1.08,0.66,0.46), vec3(0.42,0.46,0.74), smoothstep(0.0, 0.45, s.y));
  dusk += vec3(1.0,0.45,0.15) * pow(su, 24.0) * 1.2;
  vec3 c = mix(day, dusk, uSunset);
  vec3 night = mix(vec3(0.010,0.018,0.045), vec3(0.002,0.003,0.012), pow(s.y, 0.5));
  night += vec3(1.0) * step(0.9978, h3(floor(d*280.0))) * smoothstep(0.04, 0.3, d.y) * 0.8;
  vec3 moonDir = normalize(vec3(-0.55, 0.6, -0.58));
  float md = max(dot(d, moonDir), 0.0);
  night += vec3(0.8,0.86,1.0) * (smoothstep(0.99975, 0.99987, md) * 0.9 + pow(md, 300.0) * 0.05);
  return mix(c, night, uNight);
}`;function Hd(s){let e=new be(new ls(230,48,32),new je({uniforms:s,side:ri,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position.z = gl_Position.w * 0.999999; }",fragmentShader:`varying vec3 vDir; ${qm}
void main(){ gl_FragColor = vec4(skyColor(normalize(vDir)), 1.0);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));return e.renderOrder=100,e.frustumCulled=!1,e.userData.noAO=!0,e}function Ym(s,e){let t=new je({uniforms:s,vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`varying vec3 vW; ${qm}
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  float a = fract(sin(dot(i, vec2(127.1,311.7)))*43758.5453), b = fract(sin(dot(i+vec2(1,0), vec2(127.1,311.7)))*43758.5453),
        c = fract(sin(dot(i+vec2(0,1), vec2(127.1,311.7)))*43758.5453), d = fract(sin(dot(i+vec2(1,1), vec2(127.1,311.7)))*43758.5453);
  return mix(mix(a,b,f.x), mix(c,d,f.x), f.y); }
float height(vec2 p){ return n2(p*0.22 + vec2(uTime*0.12, uTime*0.07))*0.9 + n2(p*0.7 - vec2(uTime*0.22, uTime*0.05))*0.35 + n2(p*2.1 + vec2(uTime*0.4,-uTime*0.3))*0.09; }
void main(){
  vec2 p = vW.xz; float e = 0.35;
  float h0 = height(p);
  vec3 n = normalize(vec3(h0 - height(p+vec2(e,0.0)), e*1.35, h0 - height(p+vec2(0.0,e))));
  vec3 V = normalize(cameraPosition - vW);
  float dist = length(cameraPosition - vW);
  n = normalize(mix(n, vec3(0.0,1.0,0.0), smoothstep(40.0, 260.0, dist)*0.75));
  vec3 R = reflect(-V, n); R.y = abs(R.y);
  float fres = 0.03 + 0.97 * pow(1.0 - max(dot(n, V), 0.0), 5.0);
  vec3 deep = mix(vec3(0.006,0.052,0.115), vec3(0.016,0.12,0.19), clamp(h0*0.7, 0.0, 1.0));
  deep *= mix(1.0, 0.65, uSunset) * mix(1.0, 0.08, uNight);
  vec3 c = mix(deep, skyColor(R) * 0.85, fres);
  float spec = pow(max(dot(R, normalize(uSunDir)), 0.0), 380.0);
  c += mix(vec3(1.0,0.94,0.82)*5.0, vec3(1.0,0.5,0.18)*4.0, uSunset) * spec * (1.0 - uNight);
  c = mix(c, skyColor(normalize(vec3(-V.x, 0.0, -V.z))), smoothstep(150.0, 430.0, dist));
  gl_FragColor = vec4(c, 1.0);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),i=new be(new zi(440,96),t);return i.rotation.x=-Math.PI/2,i.position.y=e,i.userData.noAO=!0,i}var yi=190,hh=-1.45,Ro=(s,e,t)=>{let i=Math.min(1,Math.max(0,(t-s)/(e-s)));return i*i*(3-2*i)},Ai=(s,e)=>{let t=Math.imul(s|0,374761393)+Math.imul(e|0,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296};function Di(s,e){let t=Math.floor(s),i=Math.floor(e),n=s-t,r=e-i,a=n*n*(3-2*n),o=r*r*(3-2*r),l=Ai(t,i),c=Ai(t+1,i),h=Ai(t,i+1),u=Ai(t+1,i+1);return l+(c-l)*a+(h-l)*o+(l-c-h+u)*a*o}var ch=(s,e)=>Di(s,e)*.6+Di(s*2.1+17,e*2.1+5)*.28+Di(s*4.6+3,e*4.6+29)*.12,oh=17;function Wd(s,e){let t=s+(Di(s/11,e/11)-.5)*13,i=e+(Di(s/11+40,e/11+40)-.5)*13,n=Math.floor(t/oh),r=Math.floor(i/oh),a=1e9,o=0,l=0;for(let h=-1;h<=1;h++)for(let u=-1;u<=1;u++){let d=(n+h+Ai(n+h,r+u))*oh,f=(r+u+Ai(r+u+91,n+h+7))*oh,m=(t-d)**2+(i-f)**2;m<a&&(a=m,o=n+h,l=r+u)}let c=Ai(o*3+11,l*5+23);return{kind:c<.3?"pasture":c<.62?"coffee":c<.84?"forest":"grass",angle:Ai(o+5,l+9)*Math.PI,tone:Ai(o+31,l+13),wx:t,wz:i}}var jm=s=>s.wx*Math.cos(s.angle)+s.wz*Math.sin(s.angle),gM=s=>-s.wx*Math.sin(s.angle)+s.wz*Math.cos(s.angle);function xM(s,e){let t=document.createElement("canvas");t.width=t.height=s;let i=t.getContext("2d"),n=i.createImageData(s,s),r=n.data,a={pasture:[[112,138,52],[138,152,66]],coffee:[[104,112,54],[128,126,66]],forest:[[34,62,28],[50,80,34]],grass:[[78,112,42],[96,128,48]]},o=[86,118,44],l=[36,70,30];for(let u=0;u<s;u++)for(let d=0;d<s;d++){let f=d/s*yi*2-yi,m=u/s*yi*2-yi,_=Wd(f,m),g=a[_.kind],p=[0,1,2].map(w=>g[0][w]+(g[1][w]-g[0][w])*_.tone);if(_.kind==="coffee"){let w=Math.abs((jm(_)/1.7%1+1)%1-.5),T=Math.abs((gM(_)/1.1%1+1)%1-.5);w<.27&&T<.4&&(p=l)}let M=.86+Di(f*.9,m*.9)*.2+Di(f/6,m/6)*.12-(_.kind==="forest"?Di(f*1.7,m*1.7)*.3:0);p=p.map(w=>w*M);let v=1-Ro(13,24,Math.hypot(f,m)),x=.92+Di(f*1.4,m*1.4)*.16,b=(u*s+d)*4;for(let w=0;w<3;w++)r[b+w]=Math.min(255,p[w]+(o[w]*x-p[w])*v);r[b+3]=255}i.putImageData(n,0,0);let c=(u,d)=>[(u+yi)/(yi*2)*s,(d+yi)/(yi*2)*s];i.strokeStyle="rgba(168,138,96,0.9)",i.lineCap="round",i.lineWidth=1.5/(yi*2)*s,[[[-120,-40],[-60,-62],[-20,-48],[14,-74],[46,-62],[90,-96],[150,-90]],[[40,-38],[52,-70],[38,-104],[60,-140],[52,-185]]].forEach(u=>{i.beginPath(),i.moveTo(...c(...u[0]));for(let d=1;d<u.length-1;d++){let f=[(u[d][0]+u[d+1][0])/2,(u[d][1]+u[d+1][1])/2];i.quadraticCurveTo(...c(...u[d]),...c(...f))}i.lineTo(...c(...u[u.length-1])),i.stroke()});let h=new ii(t);return h.colorSpace=it,h.anisotropy=e,h.flipY=!1,h}function _M(s){let e=s.assets.tex.grassDiff||null,t=e?"land:detail":"land";if(!s.mats[t]){s.landMap||(s.landMap=xM(s.mobile?640:1024,s.aniso));let i=new Ft({map:s.landMap,roughness:1,envMapIntensity:.45});e&&(i.onBeforeCompile=n=>{n.uniforms.uDetail={value:e},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLand;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLand = (modelMatrix * vec4(transformed, 1.0)).xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uDetail; varying vec3 vLand;`).replace("#include <map_fragment>",`#include <map_fragment>
float lum = dot(texture2D(uDetail, vLand.xz / 2.6).rgb, vec3(0.3, 0.6, 0.1));
float avg = dot(textureLod(uDetail, vec2(0.5), 12.0).rgb, vec3(0.3, 0.6, 0.1));
float k = 1.0 - smoothstep(14.0, 55.0, length(vLand.xz));
diffuseColor.rgb *= mix(1.0, clamp(lum / max(avg, 0.02), 0.35, 1.9), k * 0.8);`)},i.customProgramCacheKey=()=>"land-detail"),i.userData.shared=!0,s.mats[t]=i}return s.mats[t]}function vM({deck:s,pool:e,infinity:t,depth:i,pit:n,wrap:r=0}){let a=e.maxX,o=e.maxZ,l=t?a+.045:s.x1+.05,c=t?-o-.045:s.z0-.05,h=s.z0-.05,u=-a-.06-r;return{h:(f,m)=>{if(n&&f>n.x0&&f<n.x1&&m>n.z0&&m<n.z1)return-1.6;if(t&&f>-a-.04&&f<a+.04&&m>-o-.04&&m<o+.04||!t&&f>e.minX-.04&&f<e.maxX+.04&&m>e.minZ-.04&&m<e.maxZ+.04)return-i-.5;let _=f<u?h:c,g=Math.max(0,f-l),p=Math.max(0,_-m),M=Math.hypot(g,p);if(M<=0){let T=Math.max(0,Math.max(s.x0-13-f,m-(s.z1+9)));return-.035+Ro(0,40,T)*(2+ch(f/26,m/26)*9)}let v=p>0?0:Ro(e.maxZ+.3,e.maxZ+4.5,m),x=hh+(-.035-hh)*v,b=ch(f/34+3.1,m/34+8.4),w=ch(f/15+11,m/15+2);return x-Ro(2.5,26,M)*9.5+Ro(20,85,M)*(b*17+w*4-3.2)},bx:l,bz:c,bzLeft:h,split:u}}function Zm(s){let e=[0];for(let i=0;i<yi;)i=Math.min(yi,i+Math.max(.65,i*.072)),e.push(i,-i);let t=[];return s.forEach(i=>t.push(i-.002,i+.002)),e.filter(i=>!t.some(n=>Math.abs(n-i)<.03)).concat(t).sort((i,n)=>i-n).filter((i,n,r)=>!n||i-r[n-1]>.001)}function yM(s,e,t,i){let n=Zm([e.bx,e.split,t.minX-.04,t.maxX+.04,...i?[i.x0,i.x1]:[]]),r=Zm([e.bz,e.bzLeft,t.minZ-.04,t.maxZ+.04,...i?[i.z0,i.z1]:[]]),a=n.length,o=r.length,l=new Float32Array(a*o*3),c=new Float32Array(a*o*2),h=[];for(let f=0;f<o;f++)for(let m=0;m<a;m++){let _=f*a+m;l.set([n[m],e.h(n[m],r[f]),r[f]],_*3),c.set([(n[m]+yi)/(yi*2),(r[f]+yi)/(yi*2)],_*2)}for(let f=0;f<o-1;f++)for(let m=0;m<a-1;m++){let _=f*a+m,g=_+1,p=_+a,M=p+1;h.push(_,p,g,g,p,M)}let u=new Ve;u.setAttribute("position",new Ct(l,3)),u.setAttribute("uv",new Ct(c,2)),u.setIndex(h),u.computeVertexNormals();let d=new be(u,_M(s));d.receiveShadow=!0,d.userData.noAO=!0,s.group.add(d)}function $n(s,e,t,i,n,r){let a=new Us(t,s),o=a.attributes.position,l=[],c=[],h=new C;for(let u=0;u<o.count;u++){h.fromBufferAttribute(o,u);let d=.78+Di(h.x*3.1/t+e,h.y*3.1/t+h.z*2.3/t)*.5;h.multiplyScalar(d);let f=.5+.65*Math.max(0,Math.min(1,(h.y/t+.8)/1.7));o.setXYZ(u,h.x+i,h.y+n,h.z+r),l.push(f,f,f);let m=h.clone().normalize(),_=Ai(u*13+e,e*7);c.push(m.x+(_-.5)*.7,m.y+.25,m.z+(Ai(e*3,u*11)-.5)*.7),l.splice(-3,3,f*(.8+_*.4),f*(.8+_*.4),f*(.8+_*.4))}return a.setAttribute("color",new de(l,3)),a.setAttribute("normal",new de(c,3)),a.deleteAttribute("uv"),a}function Vd(s,e,t,i,n){let r=new Fn(e,t,i.length),a=new Ue,o=new Ht,l=new C(0,1,0),c=new C,h=new C,u=new oe;i.forEach((d,f)=>{o.setFromAxisAngle(l,d.rot),c.set(d.x,d.y,d.z),h.set(d.s,d.s*d.tall,d.s),a.compose(c,o,h),r.setMatrixAt(f,a),u.setHSL(d.hue,d.sat,d.light),r.setColorAt(f,u)}),r.castShadow=!1,r.receiveShadow=!1,r.userData.noAO=!0,r.frustumCulled=!1,n&&(r.userData.instanced=!0),s.group.add(r)}function MM(s,e){let t=oi(4242),i=s.mobile,n=s.geo("crown",()=>Ks([$n(2,3,.8,0,.95,0),$n(1,9,.56,.62,.66,.2),$n(1,15,.54,-.55,.72,-.3),$n(1,27,.46,.1,.55,-.6),$n(1,33,.4,-.1,1.55,.1)],!1)),r=s.geo("crownfar",()=>Ks([$n(1,3,.85,0,.95,0),$n(0,9,.62,.6,.66,.2),$n(0,15,.6,-.55,.72,-.3)],!1)),a=s.geo("coffeebush",()=>$n(0,21,.5,0,.32,0)),o=s.mat("treeinst",{vertexColors:!0,roughness:1,envMapIntensity:.4}),l=(g,p)=>g>e.bx+1.5||p<(g<e.split?e.bzLeft:e.bz)-1.5,c=[],h=i?700:1900;for(let g=0;g<h*4&&c.length<h;g++){let p=t()*Math.PI*2,M=17+Math.pow(t(),.85)*145,v=Math.cos(p)*M,x=Math.sin(p)*M,b=v<e.split-12||x>16;if(!l(v,x)&&!b||Wd(v,x).kind!=="forest"&&t()>.07)continue;let T=M<28;c.push({x:v,z:x,y:e.h(v,x)-(T?.5:.25),s:(T?.45:.7)+t()*(T?.35:.75),tall:.8+t()*.55,rot:t()*6.28,hue:.22+t()*.09,sat:.42+t()*.2,light:.13+t()*.12})}let u=g=>!i&&Math.hypot(g.x,g.z)<42,d=c.filter(u),f=c.filter(g=>!u(g));d.length&&Vd(s,n,o,d),Vd(s,r,o,f);let m=[],_=i?1300:4200;for(let g=-70;g<=80&&m.length<_;g+=1.15)for(let p=-75;p<=24&&m.length<_;p+=1.15){if(!l(g,p)||Math.hypot(g,p)<13)continue;let M=Wd(g,p);M.kind==="coffee"&&(Math.abs((jm(M)/1.7%1+1)%1-.5)>.24||m.push({x:g,z:p,y:e.h(g,p)-.12,s:.62+Ai(g*9,p*9)*.35,tall:.95,rot:g+p,hue:.27+Ai(g*3,p*7)*.05,sat:.5,light:.12+Ai(p*5,g*5)*.07}))}m.length&&Vd(s,a,o,m,!0)}function bM(s,e,t,i){if(!s.mats[e]){let n=new je({uniforms:{uSunset:s.skyU.uSunset,uNight:s.skyU.uNight,uDay:{value:new oe(t)},uDusk:{value:new oe(i)}},side:Ke,fog:!1,vertexShader:"attribute float aTop; varying float vTop; varying vec3 vW; void main(){ vTop = aTop; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform float uSunset, uNight; uniform vec3 uDay, uDusk; varying float vTop; varying vec3 vW;
float h(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
void main(){
  vec2 p = vec2(atan(vW.z, vW.x)*60.0, vW.y*0.45);
  float t = n(p*0.55)*0.6 + n(p*1.9)*0.4;
  // ca\xF1adas y filos en diagonal para que la monta\xF1a tenga relieve
  float g = n(vec2(p.x*0.32 + vW.y*0.2, vW.y*0.07)) * 0.65 + n(vec2(p.x*1.1 - vW.y*0.3, vW.y*0.2)) * 0.35;
  float relief = smoothstep(0.32, 0.72, g);
  vec3 day = uDay * (0.74 + t*0.26 + relief*0.42);
  day = mix(vec3(0.36,0.5,0.68), day, smoothstep(0.0, 0.62, vTop));
  vec3 dusk = mix(vec3(0.42,0.24,0.24), uDusk * (0.75 + t*0.2 + relief*0.4), smoothstep(0.0, 0.62, vTop));
  vec3 c = mix(day, dusk, uSunset);
  c = mix(c, vec3(0.006,0.011,0.026) * (1.0 + (1.0-vTop)*0.8), uNight);
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`});n.userData.shared=!0,s.mats[e]=n}return s.mats[e]}function Gd(s,e,t,i,n,r,a,o,l,c=[]){let h=s.geo(e,()=>{let f=[],m=[],_=[];for(let p=0;p<=420;p++){let M=p/420*Math.PI*2,v=Math.cos(M),x=Math.sin(M),b=i+(ch(v*r+a,x*r+a*2)-.25)*n+(Di(M*17,a)-.5)*n*.2+(Di(M*48,a+5)-.5)*n*.07;if(c.forEach(([w,T,y])=>{let S=Math.abs(Math.atan2(Math.sin(M-w),Math.cos(M-w)));S<y&&(b=Math.max(b,T*Math.pow(1-S/y,1.15)+b*(S/y)+(Di(M*90,3)-.5)*.8))}),f.push(v*t,-16,x*t,v*t,b,x*t),m.push(0,1),p>0){let w=(p-1)*2;_.push(w,w+2,w+1,w+1,w+2,w+3)}}let g=new Ve;return g.setAttribute("position",new de(f,3)),g.setAttribute("aTop",new de(m,1)),g.setIndex(_),g}),u=new be(h,bM(s,e+":mat",o,l));u.userData.noAO=!0,u.frustumCulled=!1,s.group.add(u)}var lh=s=>s*Math.PI/180;function SM(s){Gd(s,"ridge-far",219,20,22,2.3,1.7,"#7f9cc0","#8a6a8c",[[lh(-62),48,.2],[lh(150),40,.5]]),Gd(s,"ridge-mid",204,11,20,3.4,8.3,"#4d7090","#5e4666",[[lh(-122),33,.17]]),Gd(s,"ridge-near",188,4,16,4.6,21.9,"#33584a","#33303a",[[lh(-35),19,.4]])}function wM(s,e){let t=s.common(),i=s.mat("concrete",{color:"#b7b2a5",roughness:.97}),n=s.mat("fascia",{color:"#53402f",roughness:.85}),r=s.tinted("timber","deck","#8a5c35",1.2),a=[s.mat("cane-a",{color:"#b79a68",roughness:.9}),s.mat("cane-b",{color:"#9d7f52",roughness:.9})],o=s.tinted("coral-stone","stone","#e0d2b4",1.5),l=s.mat("finca-wall",{color:"#ece6d8",roughness:.95}),c=s.mat("window",{color:"#9fc4d4",roughness:.02,metalness:.5,transparent:!0,opacity:.26,envMapIntensity:2.4,depthWrite:!1}),h=s.mat("finca-inner",{color:"#6d655a",roughness:.95,emissive:"#ffbf78",emissiveIntensity:0});s.glows.some(S=>S.m===h)||s.glows.push({m:h,day:.02,night:.6});let u=s.glow("down","#ffdcae",.05,7),d=e.z1-4.2,f=e.x0-.25,m=s.sub(f,0,d,Math.PI/2),_={parent:m},g=(S,R,P,I,N,D,F,k={})=>s.box(S,R,P,I,N,D,F,{..._,...k}),p=(S,R,P,I,N,D,F)=>{let k=g(S,R,P,I,N,D,F);return k.updateMatrixWorld(!0),Ii(k.geometry,k.matrixWorld),k},M=(S,R,P,I,N,D,F)=>{let k=R-S,$=k/D;g(k,I-P,.05,h,(S+R)/2,(P+I)/2,N-.35,{cast:!1});for(let te=0;te<D;te++)s.add(new zt($-.03,I-P-.04),c,S+$*(te+.5),(P+I)/2,N,{parent:m,cast:!1});for(let te=0;te<=D;te++)g(.05,I-P,.07,F,S+$*te,(P+I)/2,N);g(k,.06,.08,F,(S+R)/2,I,N),g(k,.05,.08,F,(S+R)/2,P+.02,N)};p(13.6,.06,5.2,s.tinted("finca-floor","stone","#d8c7a8",1.8),.6,-.01,-2.6),g(3.4,3,.22,l,-4.3,1.5,-1.5),M(-5.7,-3,.95,2.35,-1.36,2,t.dark),g(.22,3,3.6,l,-6,1.5,-3.2),[-2.55,1.15].forEach(S=>g(.28,3,.28,i,S,1.5,-4.9)),g(.28,3,.28,i,-2.55,1.5,-1.5),g(1.55,3,.22,l,1.9,1.5,-1.5),g(1.05,.95,.07,r,1.9,1.78,-1.34),[-.35,0,.35].forEach(S=>g(.03,.9,.02,n,1.9+S,1.78,-1.29)),g(1.75,.05,.05,t.dark,1.9,2.33,-1.33),[-.35,.35].forEach(S=>g(.05,.12,.04,t.dark,1.9+S,2.28,-1.31)),g(.9,.45,.4,r,1.9,.23,-1.15);let v=9.3,x=-1.75;g(v,.3,.42,i,x,3.15,.95),g(v,.14,5.9,i,x,3.28,-1.85),g(.3,.3,5.9,i,x-v/2+.15,3.1,-1.85),g(.3,.3,5.9,i,x+v/2-.15,3.1,-1.85);for(let S=x-v/2+.6;S<x+v/2-.4;S+=.62)g(.09,.17,5.5,r,S,3.125,-1.8,{cast:!1});g(v+.1,.07,.12,r,x,3.39,1.18),[.35,1.7,3.1,-1.1,-2.5].forEach(S=>s.cyl(.06,.06,.03,u,S-2.2,3.02,.1,{parent:m,cast:!1}));let b=8.7,w=-2;g(b,1.2,.1,h,w,3.95,-2.2,{cast:!1}),s.add(new zt(b,1.15),c,w,3.95,-.55,{parent:m,cast:!1});for(let S=0;S<=15;S++){let R=w-b/2+S*b/15;g(.09,1.24,.14,r,R,3.95,-.5),g(.07,.09,1,r,R,4.55,-.1,{cast:!1})}g(b,.1,.12,r,w,3.37,-.5),g(.12,1.25,3.6,l,w-b/2,3.95,-2.4),g(.12,1.25,3.6,l,w+b/2,3.95,-2.4),g(b+1,.34,5.6,n,w,4.78,-2),g(b+.9,.04,5.5,r,w,4.59,-2,{cast:!1}),g(4.9,.28,4.4,l,5.1,2.62,-2.55),g(.24,2.5,4.4,l,2.78,1.25,-2.55),g(.24,2.5,4.4,l,7.42,1.25,-2.55),g(4.9,2.5,.2,l,5.1,1.25,-4.65),M(2.9,4.65,.04,2.4,-.42,2,t.dark),p(1.95,2.55,.75,o,5.65,1.28,-.35),g(1.98,.3,.04,t.dark,5.65,1.68,.03),s.add(new zt(1.9,.24),c,5.65,1.68,.06,{parent:m,cast:!1}),M(6.68,7.32,.04,2.4,-.42,1,t.dark);for(let S=0;S<17;S++)g(4.86,.062,.08,a[S%2],5.1,2.8+S*.072,-.37,{cast:!1});g(4.86,1.24,4.2,a[1],5.1,3.38,-2.55),g(5.5,.24,5.3,n,5.2,4.18,-2.3);for(let S=2.8;S<=7.6;S+=.34)g(.07,.11,.5,r,S,4.02,.15,{cast:!1});let T=s.mat("rattan",{color:"#b88a52",roughness:.8}),y=(S,R,P)=>{let I=s.sub(0,0,0);m.add(I),I.position.set(S,0,R),I.rotation.y=P;let N={parent:I};s.add(new Fs(.33,.035,8,28),T,0,.72,-.2,{...N,rx:-.35});for(let D=-2;D<=2;D++)s.box(.03,.56,.02,T,D*.11,.7,-.19,{...N,rx:-.35});s.soft(.56,.09,.5,t.cream,0,.42,.05,N),[[-.25,.25],[.25,.25],[-.25,-.18],[.25,-.18]].forEach(([D,F])=>s.box(.035,.4,.035,t.dark,D,.2,F,N))};return y(0,-.4,.35),y(1,-.35,-.35),s.soft(1.7,.08,.8,r,-1.1,.74,-2.6,_),[-.7,.7].forEach(S=>g(.08,.72,.6,t.dark,-1.1+S,.36,-2.6)),y(4,.35,.5),y(6.9,.45,-.4),[[2.9,.25],[5,.3],[5.9,.35],[6.5,.2]].forEach(([S,R],P)=>{let I=s.foliage.bush(P%2?"olive":"hedge",.24+P%3*.07,P%3);I.position.set(S,-.03,R),m.add(I)}),{zc:d,front:f}}function EM(s,e,t,i,n){let r=s.common(),a=Math.hypot(i-e,n-t),o=Math.atan2(-(n-t),i-e),l=Math.max(1,Math.round(a/.9));for(let c=0;c<=l;c++)s.box(.045,1.05,.045,r.dark,e+(i-e)*c/l,.52,t+(n-t)*c/l,{ry:o});[.3,.55,.8,1.04].forEach(c=>s.box(a,.03,.03,r.dark,(e+i)/2,c,(t+n)/2,{ry:o}))}function Km(s,e,{pool:t,infinity:i,depth:n,shape:r,pit:a,wrap:o=0}){let l=s.common(),c=vM({deck:e,pool:t,infinity:i,depth:n,pit:a,wrap:o});yM(s,c,t,a),MM(s,c),SM(s);let h=s.mat("retaining",{color:"#bdb8ac",roughness:.97,side:Ke}),u=v=>{s.add(pi(v,.06,.06,-.004,hh-.3),h,0,0,0,{cast:!1}),s.add(pi(v,0,.06,-.003,-.004),h,0,0,0,{cast:!1})},d=t.maxX-t.minX,f=t.maxZ-t.minZ;if(i){let v=Ms(r,d,f);u([[e.x0,e.z0],[t.minX-o,e.z0],[t.minX-o,t.minZ-.01]]),u([[t.maxX,v.zEnd+.01+o],[t.maxX,e.z1]])}else u([[e.x0,e.z0],[e.x1,e.z0],[e.x1,e.z1]]);let m=wM(s,e);EM(s,e.x0+.5,e.z0+.12,t.minX-.12-o,e.z0+.12),s.grass({x0:e.x0-5,x1:i?t.maxX:e.x1,z0:e.z1,z1:e.z1+8},[],150);let _=(v,x)=>{let b=s.foliage.grass(v,[],110,x);b.position.y=hh+.03,s.group.add(b)},g=i?t.maxX+1.02:c.bx,p=i?t.minZ-1.02:c.bz;_({x0:g,x1:g+4.5,z0:p-2.4,z1:t.maxZ+.2},11),_({x0:t.minX,x1:g,z0:p-2.8,z1:p},12);let M=oi(31);for(let v=0;v<16;v++){let x=e.x0-1+v*((t.minX-e.x0+1)/8)+M(),b=c.bzLeft-1.4-M()*3.6;s.bush(v%3?"hedge":"olive",x,b,.65+M()*.6,v,c.h(x,b))}[[e.x0-2,c.bzLeft-3.5,.85],[e.x0+1.6,c.bzLeft-5.5,.7],[e.x0-6,c.bzLeft-2.5,1]].forEach(([v,x,b],w)=>s.tree(w%2?"oak":"olive",v,x,b,w,c.h(v,x)-.2));for(let v=0;v<14;v++){let x=t.minX+M()*(c.bx-t.minX+9),b=c.bz-4-M()*5;s.bush(v%4?"hedge":"olive",x,b,.5+M()*.55,v,c.h(x,b))}for(let v=0;v<8;v++){let x=c.bx+5+M()*7,b=c.bz+M()*(f+3);s.tree("olive",x,b,.3+M()*.22,v,c.h(x,b)-.1)}[[1.5,3.1,.2],[2,3.4,.16]].forEach(([v,x,b],w)=>s.bush(w?"white":"flower",g+v,t.maxZ+x,b,w,c.h(g+v,t.maxZ+x)));for(let v=0;v<5;v++)s.bush(v%2?"hedge":"flower",e.x0+.4+v%2*.4,e.z0+.7+v*.35,.22+v%3*.06,v);s.palm(e.x0-7.5,m.zc+1.5,1.05,0),s.palm(e.x0-8.5,m.zc-1.8,.85,1),s.palm(e.x0-.6,e.z1+3.4,1,2),s.tree("oak",e.x0-12,e.z1+3,1.4,1),s.tree("oak",e.x0-11,e.z0-.5,1.15,2,c.h(e.x0-11,e.z0-.5));for(let v=0;v<9;v++)s.bush(v%2?"hedge":"olive",e.x0-7.2-M(),m.zc-6+v*1.3,.55+M()*.35,v);return s.pot(e.x0+.45,e.z1-.5,3.6),s.farol(e.x0+.5,m.zc-1.2,2.1),s.lights[0].position.set(e.x0+.6,.9,m.zc),s.lights[1].position.set(m.front-.6,2.7,m.zc+.8),s.lights[2].position.set(m.front-.4,2.3,m.zc-4.8),l}var Co="/img/env/",TM=["sofa","comedor","farol","maceta","fogata","rocas"],uh=-11,Po=s=>new oe(s),dh=class{constructor(e,t,i,n,r){this.renderer=e,this.skyU=t,this.uni=i,this.mobile=n,this.aniso=r,this.group=new rt,this.setRoot=new rt,this.foliage=new ah(i,n),this.assets={tex:{},models:{},ibl:{},sun:null,horizon:null},this.mats={},this.geos={},this.glows=[],this.flames=[],this.night=0,this.sunset=0,this.lights=[new Hi("#ffa95a",0,9,1.6),new Hi("#ffc27a",0,11,1.5),new Hi("#ffc27a",0,11,1.5)],this.lightRoot=new rt,this.lights.forEach(a=>this.lightRoot.add(a)),this.version=0,this.disposed=!1}load(e,t){let i=0,n=null,r=()=>{clearTimeout(n),n=null,this.version++,this.disposed||e()},a=h=>{i++,h.then(()=>{n||(n=setTimeout(r,3500))}).catch(u=>console.warn("entorno:",u&&u.message)).finally(()=>{i--,i||(r(),t&&t())})},o=new Hn,l=(h,u,d)=>o.loadAsync(Co+u).then(f=>{f.wrapS=f.wrapT=Ut,f.anisotropy=this.aniso,d&&(f.colorSpace=it),this.assets.tex[h]=f});["deck","grass","stone"].forEach(h=>{a(l(h+"Diff",h+"-diff.jpg",!0)),a(l(h+"Nor",h+"-nor.jpg")),a(l(h+"Rough",h+"-rough.jpg"))}),["day","dusk"].forEach(h=>{a(o.loadAsync(`${Co}sky-${h}.jpg`).then(u=>{u.colorSpace=it,u.generateMipmaps=!1,u.minFilter=ft,u.wrapS=Ut;let d=h==="day"?"uDay":"uDusk";this.skyU[d+"Map"].value=u,this.skyU[h==="day"?"uHasDay":"uHasDusk"].value=1})),a(new nh().loadAsync(`${Co}ibl-${h}.hdr`).then(u=>{u.mapping=Br;let d=new xs(this.renderer);this.assets.ibl[h]=d.fromEquirectangular(u).texture,d.dispose(),u.dispose()}))}),a(fetch(Co+"env.json").then(h=>h.json()).then(h=>{this.assets.sun=h}));let c=new eh;TM.forEach(h=>a(c.loadAsync(`${Co}${h}.glb`).then(u=>{u.scene.traverse(d=>{d.isMesh&&(d.geometry.userData.shared=!0,d.material.userData.shared=!0,d.castShadow=!0,d.receiveShadow=!0,d.material.map&&(d.material.map.anisotropy=this.aniso),d.material.transparent&&(d.material.depthWrite=!1,d.material.opacity=.35,d.castShadow=!1,d.userData.noAO=!0))}),this.assets.models[h]=u.scene})))}model(e,t,i,n,r=0,a=1){if(this.blocked(t,n,.6))return!0;let o=this.assets.models[e];if(!o)return null;let l=o.clone(!0);o.userData.box||(o.userData.box=new ti().setFromObject(o));let c=o.userData.box,h=c.getCenter(new C);l.position.set(-h.x,-c.min.y,-h.z);let u=new rt;return u.add(l),u.position.set(t,i,n),u.rotation.y=r,u.scale.setScalar(a),this.group.add(u),u}rock(e,t,i,n,r,a=0){if(i>-.6&&this.blocked(t,n,r*.7))return null;let o=this.assets.models.rocas,l;if(o){this.rocks||(this.rocks=[],o.traverse(h=>{h.isMesh&&this.rocks.push(h)}));let c=this.rocks[e%this.rocks.length];l=new be(c.geometry,c.material)}else l=new be(this.geo("rockph",()=>new Ra(.6,1)),this.mat("rockph",{color:"#8b8478",roughness:1}));return l.position.set(t,i,n),l.rotation.y=a,l.scale.setScalar(r),l.castShadow=!0,l.receiveShadow=!0,this.group.add(l),l}mat(e,t){if(!this.mats[e]){let i=new Ft(t);i.userData.shared=!0,this.mats[e]=i}return this.mats[e]}geo(e,t){if(!this.geos[e]){let i=t();i.userData.shared=!0,this.geos[e]=i}return this.geos[e]}tinted(e,t,i,n,r={}){let a=this.assets.tex;if(!a[t+"Diff"])return this.mat(`${e}:ph`,{color:i,roughness:.8,...r});let o=`${e}:tex`;if(!this.mats[o]){let l=a[t+"Diff"];if(!l.userData.avg){let m=document.createElement("canvas");m.width=m.height=16;let _=m.getContext("2d");_.drawImage(l.image,0,0,16,16);let g=_.getImageData(0,0,16,16).data,p=[0,0,0];for(let M=0;M<g.length;M+=4)for(let v=0;v<3;v++)p[v]+=g[M+v]/255;l.userData.avg=new oe().setRGB(p[0]/256,p[1]/256,p[2]/256,it)}let c=l.userData.avg,h=Po(i),u=new oe(Math.min(4,h.r/Math.max(.02,c.r)),Math.min(4,h.g/Math.max(.02,c.g)),Math.min(4,h.b/Math.max(.02,c.b))),d=m=>{if(!m)return null;let _=m.clone();return _.repeat.set(1/n,1/n),_.needsUpdate=!0,_},f=new Ft({map:d(l),normalMap:d(a[t+"Nor"]),roughnessMap:d(a[t+"Rough"]),color:u,roughness:1,metalness:0,side:Ke,...r});f.userData.shared=!0,this.mats[o]=f}return this.mats[o]}deckMaterial(e){return e.pattern!=="wood"||!this.assets.tex.deckDiff?null:this.tinted("deck-"+e.id,"deck",e.c,1.7,{envMapIntensity:.6})}deckRect(e,t,i){return e==="mar"?{x0:t.x0-(i?3.2:1.6),x1:t.x1+26,z0:t.z0-2.4,z1:t.z1+26}:e==="montana"?{x0:t.x0-.5,x1:t.x1,z0:t.z0+.7,z1:t.z1+1.3}:i?{x0:t.x0-.5,x1:t.x1,z0:t.z0,z1:t.z1+1}:t}blocked(e,t,i=.35){let n=this.cut;return!!n&&e>n.x0-i&&e<n.x1+i&&t>n.z0-i&&t<n.z1+i&&!(n.deck&&e<n.deck.x+.05&&t>n.deck.z-.05)}excavate(e,{pool:t,shape:i}){let n=this.cut,r=this.common(),a=-1.45,o=t.maxX-t.minX,l=t.maxZ-t.minZ,c=Ms(i,o,l),h=t.maxX,u=t.maxZ,d=this.assets.tex.grassDiff?this.tinted("lawn","grass","#4f6e2c",2.6,{envMapIntensity:.5}):this.mat("lawn:ph",{color:"#4f6e2c",roughness:1,side:Ke}),f=n.x0;this.add(bn([[f,n.z0],[n.x1,n.z0],[n.x1,e.z1],[h,e.z1],[h,-u],[f,-u]],null,a),d,0,0,0,{cast:!1});let m=this.mat("retaining",{color:"#bdb8ac",roughness:.97,side:Ke}),_=[[f,-u-.01],[f,n.z0],[n.x1,n.z0],[n.x1,e.z1],[h,e.z1],[h,c.zEnd+.01+(this.wrap||0)]];this.add(pi(_,0,0,-.025,a-.05),m,0,0,0,{cast:!1});let g=this.tinted("slab","stone","#cfc8ba",1.8);[[n.z0,-h,n.x1],[e.z1,h,n.x1]].forEach(([x,b,w])=>this.box(w-b+.2,.07,.2,g,(b+w)/2,0,x,{cast:!1})),this.box(.2,.07,e.z1-n.z0,g,n.x1,0,(n.z0+e.z1)/2,{cast:!1});let p=(x,b)=>{let w=this.foliage.grass(x,[],120,b);w.position.y=a+.03,this.group.add(w)};p({x0:h+1.05,x1:n.x1-.1,z0:n.z0+.1,z1:e.z1-.1},21),p({x0:-h+.1,x1:h+1.05,z0:n.z0+.1,z1:-u-1.05},22);let M=oi(51),v=this.cut;this.cut=null;for(let x=0;x<Math.round(o/.8);x++)this.bush(x%4===0?"flower":x%2?"hedge":"olive",-h+.5+x*.8,n.z0+.55,.28+M()*.22,x,a);for(let x=0;x<Math.round((e.z1-n.z0)/.85);x++)this.bush(x%3===0?"white":x%2?"olive":"hedge",n.x1-.55,n.z0+.8+x*.85,.26+M()*.2,x,a);for(let x=0;x<4;x++)this.rock(x,h+1.6+M()*.9,a,u-.5-x*1.1,.2+M()*.14,x);this.cut=v}add(e,t,i,n,r,{cast:a=!0,recv:o=!0,rx:l=0,ry:c=0,rz:h=0,parent:u=null}={}){let d=new be(e,t);return d.position.set(i,n,r),d.rotation.set(l,c,h),d.castShadow=a,d.receiveShadow=o,t.transparent?(d.userData.noAO=!0,d.castShadow=!1):d.userData.merge=!0,(u||this.group).add(d),d}box(e,t,i,n,r,a,o,l){return this.add(new Et(e,t,i),n,r,a,o,l)}soft(e,t,i,n,r,a,o,l={}){return this.add(new sh(e,t,i,3,Math.min(.07,t*.45,e*.45,i*.45)),n,r,a,o,l)}cyl(e,t,i,n,r,a,o,l){return this.add(new pn(e,t,i,20),n,r,a,o,l)}sub(e,t,i,n=0){let r=new rt;return r.position.set(e,t,i),r.rotation.y=n,this.group.add(r),r}glow(e,t,i,n){let r=this.mat("glow-"+e,{color:"#fff6e6",emissive:t,emissiveIntensity:i,roughness:.6});return this.glows.some(a=>a.m===r)||this.glows.push({m:r,day:i,night:n}),r}common(){return{white:this.mat("white",{color:"#f1eee8",roughness:.82}),cream:this.mat("cream",{color:"#e8e0cf",roughness:.95}),teal:this.mat("teal",{color:"#1aa7a4",roughness:.95}),coral:this.mat("coral",{color:"#b5246a",roughness:.95}),grey:this.mat("grey",{color:"#8d8c88",roughness:.95}),dark:this.mat("dark",{color:"#2c3136",roughness:.5,metalness:.55}),chrome:this.mat("chrome",{color:"#cfd4d8",roughness:.22,metalness:1}),glass:this.mat("glass",{color:"#bfe0ea",roughness:.03,metalness:.3,transparent:!0,opacity:.16,envMapIntensity:2,depthWrite:!1,side:Ke}),curtain:this.mat("curtain",{color:"#fbf8f1",roughness:1,transparent:!0,opacity:.78,side:Ke}),wood:this.tinted("furnwood","deck","#9a6a41",1.4),lightwood:this.tinted("furnwood2","deck","#c29a6c",1.4),stone:this.tinted("walls","stone","#b9ab95",2.2),stucco:this.mat("stucco",{color:"#e9e2d4",roughness:.96})}}lounger(e,t,i,n){if(this.blocked(e,t,1))return;let r=this.common(),a=this.sub(e,0,t,i),o={parent:a};this.soft(.74,.09,1.95,r.lightwood,0,.26,0,o),[[-.3,.82],[.3,.82],[-.3,-.82],[.3,-.82]].forEach(([l,c])=>this.box(.06,.24,.07,r.lightwood,l,.12,c,o)),this.soft(.68,.13,1.3,r.cream,0,.37,.3,o),this.soft(.68,.13,.78,r.cream,0,.55,-.66,{parent:a,rx:.55}),this.soft(.46,.14,.26,r.white,0,.72,-.86,{parent:a,rx:.55}),n&&this.soft(.72,.035,.55,r[n],0,.45,.5,o)}parasol(e,t){if(this.blocked(e,t,.8))return;let i=this.common();this.cyl(.035,.035,2.4,i.chrome,e,1.2,t),this.cyl(.02,.05,.1,i.chrome,e,2.61,t),this.cyl(.28,.32,.07,i.dark,e,.035,t);let n=this.mat("canopy",{color:"#f4efe4",roughness:.92,side:Ke});this.add(new Ta(1.35,.38,8,1,!0),n,e,2.38,t),this.add(new pn(1.35,1.35,.13,8,1,!0),n,e,2.13,t)}sideTable(e,t){if(this.blocked(e,t))return;let i=this.common();this.cyl(.24,.24,.03,i.lightwood,e,.46,t),this.cyl(.03,.03,.45,i.dark,e,.23,t),this.cyl(.15,.17,.02,i.dark,e,.01,t);let n=this.mat("juice",{color:"#ff9a2e",roughness:.25,transparent:!0,opacity:.88});this.cyl(.032,.026,.12,n,e-.07,.535,t+.03),this.cyl(.032,.026,.12,n,e+.08,.535,t-.05)}pouf(e,t,i,n=.3){if(this.blocked(e,t,n))return null;let r=this.common(),a=this.geo("pouf",()=>{let l=[[0,0],[.86,0],[1,.14],[1.05,.55],[.96,1],[.72,1.18],[0,1.22]].map(([c,h])=>new ne(c,h));return new Da(l,28)}),o=this.add(a,r[i],e,0,t);return o.scale.set(n,n*.95,n),o}lanternCube(e,t,i=.42,n=0){if(this.blocked(e,t,i))return;if(!this.mats.lattice){let a=document.createElement("canvas");a.width=a.height=128;let o=a.getContext("2d");o.fillStyle="#f2efe8",o.fillRect(0,0,128,128),o.globalCompositeOperation="destination-out";for(let c=0;c<4;c++)for(let h=0;h<4;h++)o.save(),o.translate(16+c*32,16+h*32),o.rotate(Math.PI/4),o.fillRect(-9,-9,18,18),o.restore();for(let c=1;c<4;c++)for(let h=1;h<4;h++)o.beginPath(),o.arc(c*32,h*32,6,0,7),o.fill();let l=new ii(a);l.colorSpace=it,this.mats.lattice=new Ft({map:l,alphaTest:.5,roughness:.7,side:Ke}),this.mats.lattice.userData.shared=!0}let r=this.box(i,i*1.15,i,this.mats.lattice,e,n+i*.575,t,{ry:.4});r.userData.noAO=!0,this.cyl(i*.17,i*.17,i*.5,this.glow("candle","#ffb15e",.15,3.2),e,n+i*.3,t,{cast:!1})}farol(e,t,i=2.1,n=0){if(this.blocked(e,t))return;this.model("farol",e,n,t,e*3,i)&&this.add(this.geo("flamebulb",()=>new ls(.018,8,6)),this.glow("farol","#ff9c3a",0,9),e,n+.11*i,t,{cast:!1})}pot(e,t,i=3.4,n=0){this.blocked(e,t)||this.model("maceta",e,n,t,e*2,i)}planter(e,t,i,n){if(this.blocked(e,t,.4))return;let r=this.common();this.cyl(.33,.25,.6,r.stucco,e,.3,t);let a=this.foliage.bush(i,.42,n%3);a.position.set(e,.28,t),this.group.add(a)}tree(e,t,i,n,r=0,a=0){let o=this.foliage.tree(e,r%3);return o.position.set(t,a,i),o.scale.setScalar(n),o.rotation.y=t*1.7+i,this.group.add(o),o}palm(e,t,i,n){let r=this.foliage.palm(i,n%3);r.position.set(e,0,t),r.rotation.y=e+t*2,this.group.add(r)}bush(e,t,i,n,r=0,a=0){if(a>-.6&&this.blocked(t,i,n))return;let o=this.foliage.bush(e,n,r%3);o.position.set(t,a-n*.18,i),this.group.add(o)}hedge(e,t,i,n,r=0,a=1){let o=this.foliage.hedge(i,n,.75,a);o.position.set(e,0,t),o.rotation.y=r,this.group.add(o)}flowerBed(e,t,i,n=0,r=1){let a=oi(r),o=Math.cos(n),l=Math.sin(n),c=Math.round(i/.38);for(let h=0;h<c;h++){let u=(h/c-.5)*i,d=(a()-.5)*.3,f=a()<.4?"flower":a()<.5?"white":"hedge";this.bush(f,e+o*u+l*d,t-l*u+o*d,.2+a()*.14,h)}}bollard(e,t){if(this.blocked(e,t,.1))return;let i=this.common();this.cyl(.035,.035,.34,i.dark,e,.17,t),this.cyl(.05,.05,.05,this.glow("bollard","#ffd9a0",0,5),e,.36,t,{cast:!1}),this.cyl(.075,.075,.02,i.dark,e,.4,t)}flame(e,t,i,n){if(this.blocked(e,i,.3))return;if(!this.mats.flame){let a=document.createElement("canvas");a.width=128,a.height=192;let o=a.getContext("2d"),l=o.createRadialGradient(64,150,4,64,130,90);l.addColorStop(0,"rgba(255,248,200,1)"),l.addColorStop(.3,"rgba(255,180,50,0.95)"),l.addColorStop(.7,"rgba(240,80,10,0.55)"),l.addColorStop(1,"rgba(200,40,0,0)"),o.fillStyle=l,o.beginPath(),o.moveTo(64,6),o.bezierCurveTo(88,60,118,100,106,146),o.bezierCurveTo(96,188,32,188,22,146),o.bezierCurveTo(10,100,48,74,64,6),o.fill();let c=new ii(a);c.colorSpace=it,this.mats.flame=new Zt({map:c,transparent:!0,depthWrite:!1,blending:Gn,side:Ke,color:new oe(2.4,2.1,1.8)}),this.mats.flame.userData.shared=!0}let r=this.sub(e,t,i);for(let a=0;a<3;a++){let o=new be(this.geo("flameplane",()=>new zt(1,1.5).translate(0,.75,0)),this.mats.flame);o.rotation.y=a*Math.PI/3,o.userData.noAO=!0,r.add(o)}r.scale.setScalar(n),r.userData.base=n,this.flames.push(r)}fireTable(e,t,i){if(this.blocked(e,t,.8))return;let n=this.common(),r=this.sub(e,0,t,i),a={parent:r};this.box(.46,.08,1.35,n.white,0,.04,0,a),this.box(.46,.06,1.35,n.white,0,.74,0,a),this.box(.46,.7,.08,n.white,0,.39,.635,a),this.box(.46,.7,.08,n.white,0,.39,-.635,a),this.box(.3,.2,.9,n.dark,0,.18,0,a),this.box(.012,.32,1.19,n.glass,.2,.43,0,a);let o=new C;[-.3,0,.3].forEach(l=>{o.set(0,0,l).applyAxisAngle(new C(0,1,0),i),this.flame(e+o.x,.28,t+o.z,.2)})}sofaSet(e,t,i,n=!0){if(this.blocked(e,t,1.4))return;let r=this.common();if(n){let p=this.box(2.9,.015,2.3,this.mat("rug",{color:"#9a8d7a",roughness:1}),e,.008,t,{ry:i,cast:!1});p.receiveShadow=!0}let a=(p,M)=>{let v=new C(p,0,M).applyAxisAngle(new C(0,1,0),i);return[e+v.x,t+v.z]},[o,l]=a(0,-.62);this.model("sofa",o,.015,l,i,1.15)||this.soft(2.1,.45,.85,r.cream,o,.26,l,{ry:i});let[c,h]=a(-.62,-.62);this.soft(.38,.34,.14,r.teal,c,.6,h,{ry:i});let[u,d]=a(.62,-.62);this.soft(.38,.34,.14,r.coral,u,.6,d,{ry:i});let[f,m]=a(0,.35);this.soft(1.05,.06,.62,r.lightwood,f,.34,m,{ry:i}),this.box(.9,.3,.48,r.dark,f,.16,m,{ry:i}),this.lanternCube(f,m,.17,.37);let[_,g]=a(1.15,.45);this.pouf(_,g,"coral",.28)}daybed(e,t,i){let n=this.common(),r=this.sub(e,0,t,i),a={parent:r};[[-1.05,-.85],[1.05,-.85],[-1.05,.85],[1.05,.85]].forEach(([o,l])=>this.box(.09,2.15,.09,n.white,o,1.075,l,a)),[-.85,.85].forEach(o=>this.box(2.2,.09,.09,n.white,0,2.17,o,a));for(let o=0;o<11;o++)this.box(.09,.04,1.8,n.white,-1+o*.2,2.24,0,a);this.soft(2.1,.28,1.7,n.white,0,.2,0,a),this.soft(1.98,.17,1.58,n.cream,0,.42,0,a),[-.45,.45].forEach((o,l)=>this.soft(.62,.36,.2,n[l?"teal":"white"],o,.66,-.62,{parent:r,rx:-.2})),this.soft(.6,.04,1.62,n.teal,.68,.53,0,a),[-1.05,1.05].forEach(o=>{let l=new zt(.5,2,24,12),c=l.attributes.position;for(let h=0;h<c.count;h++){let u=c.getX(h),d=c.getY(h),f=.45+.55*Math.min(1,Math.abs(d+.2)*1.1);c.setXYZ(h,u*f,d,Math.sin(u*38)*.035)}l.computeVertexNormals(),this.add(l,n.curtain,o,1.12,-.86,{parent:r})})}pergola(e,t,i,n,r,a,{flowers:o=!1,curtains:l=!1,lights:c=!0}={}){let h=this.common(),u=this.sub(e,0,t,a),d={parent:u};[[-i/2,-n/2],[i/2,-n/2],[-i/2,n/2],[i/2,n/2]].forEach(([g,p])=>this.box(.13,r,.13,h.wood,g,r/2,p,d)),[-n/2,n/2].forEach(g=>this.box(i+.35,.16,.09,h.wood,0,r+.02,g,d));let f=Math.round(i/.28);for(let g=0;g<=f;g++)this.box(.07,.1,n+.4,h.wood,-i/2+g*i/f,r+.15,0,d);l&&[[-i/2,n/2],[i/2,n/2],[-i/2,-n/2]].forEach(([g,p])=>{let M=new zt(.46,r-.15,20,10),v=M.attributes.position;for(let x=0;x<v.count;x++){let b=v.getX(x),w=v.getY(x),T=.4+.6*Math.min(1,Math.abs(w+.15));v.setXYZ(x,b*T,w,Math.sin(b*42)*.04)}M.computeVertexNormals(),this.add(M,h.curtain,g,(r-.15)/2+.05,p+.1,d)});let m=new C,_=new C(0,1,0);if(o)for(let g=0;g<22;g++){let p=oi(900+g);m.set((p()-.5)*i,0,p()<.6?-n/2+p()*.4:(p()-.5)*n).applyAxisAngle(_,a),this.bush(p()<.75?"flower":"hedge",e+m.x,t+m.z,.22+p()*.16,g,r+.05)}if(c){let g=this.glow("string","#ffcf86",.05,6),p=this.geo("bulb",()=>new ls(.028,8,6));for(let M=0;M<=14;M++){let v=M/14;m.set(-i/2+v*i,r-.12-Math.sin(v*Math.PI)*.18,n/2).applyAxisAngle(_,a),this.add(p,g,e+m.x,m.y,t+m.z,{cast:!1})}}}dining(e,t,i){this.model("comedor",e,0,t,i,1.15)||this.cyl(.45,.45,.05,this.common().lightwood,e,.72,t)}rail(e,t,i,n){let r=this.common(),a=Math.hypot(i-e,n-t),o=Math.atan2(-(n-t),i-e),l=Math.max(1,Math.round(a/1.6));for(let c=0;c<l;c++){let h=(c+.5)/l;this.box(a/l-.05,.95,.018,r.glass,e+(i-e)*h,.55,t+(n-t)*h,{ry:o})}for(let c=0;c<=l;c++){let h=c/l;this.box(.045,1.06,.045,r.chrome,e+(i-e)*h,.53,t+(n-t)*h,{ry:o})}this.box(a,.035,.06,r.chrome,(e+i)/2,1.07,(t+n)/2,{ry:o})}lawn(e){let i=this.assets.tex.grassDiff?this.tinted("lawn","grass","#4f6e2c",2.6,{envMapIntensity:.5}):this.mat("lawn:ph",{color:"#4f6e2c",roughness:1,side:Ke}),n=this.cut,r=n?[[e.x0,e.z0],[n.x0,e.z0],[n.x0,n.z0],[n.x1,n.z0],[n.x1,e.z1],[e.x0,e.z1]]:[[e.x0,e.z0],[e.x1,e.z0],[e.x1,e.z1],[e.x0,e.z1]];if(this.add(bn([[-170,-170],[170,-170],[170,170],[-170,170]],[r],-.03),i,0,0,0,{cast:!1}),n)return;let a=this.common(),o=e.x1-e.x0,l=e.z1-e.z0,c=(e.x0+e.x1)/2,h=(e.z0+e.z1)/2;[[o+.1,.05,c,e.z0-.025],[o+.1,.05,c,e.z1+.025],[.05,l,e.x0-.025,h],[.05,l,e.x1+.025,h]].forEach(([u,d,f,m])=>this.box(u,.06,d,a.dark,f,-.03,m,{cast:!1}))}grass(e,t,i){this.group.add(this.foliage.grass(e,this.cut?[...t,this.cut]:t,i))}casa(e){let t=this.common(),i=(e.x0+e.x1)/2,n=(e.z0+e.z1)/2,r=e.z0-2.6;this.lawn(e),this.grass({x0:e.x0-7.5,x1:e.x1+7.5,z0:r+.2,z1:e.z1+8},[e],190);let a=this.tinted("slab","stone","#cfc8ba",1.8);for(let o=0;o<3;o++)this.blocked(i+1.2,e.z0-.45-o*.8)||this.soft(1.7,.05,.55,a,i+1.2,.02,e.z0-.45-o*.8,{cast:!1});this.villa(e,r),this.daybed(e.x0-2,n-.6,Math.PI/2-.25),this.sofaSet(e.x1+2.1,e.z0+.9,-Math.PI/4),this.fireTable(e.x0+.55,e.z1-1.15,.25),this.lanternCube(e.x1-1.05,e.z1-.55,.46),this.lanternCube(e.x1-.45,e.z1-1.15,.34),this.pouf(e.x1-.75,e.z0+2.3,"coral",.34),this.pot(e.x0+.55,e.z0+.55,4.2),this.pot(e.x1-.55,e.z0+.55,3.6),this.lounger(e.x0+2.6,e.z1-.85,1.75,"teal"),this.sideTable(e.x0+4.1,e.z1-.75),this.planter(e.x1+.7,e.z1-.4,"flower",4),this.farol(e.x0+1.1,e.z0+.5,2.3),this.farol(e.x1-.5,e.z1-2,2),this.hedge(e.x0-7.8,n-1,e.z1-r+12,1.7,Math.PI/2,2),this.hedge(e.x1+8.2,n-1,e.z1-r+12,1.7,Math.PI/2,3),this.hedge(e.x0-12,r-6.5,12,1.9,0,4),this.hedge(e.x1+12,r-6.5,12,1.9,0,5),this.flowerBed(e.x0-7.1,n-1,e.z1-r+8,Math.PI/2,3),this.flowerBed(e.x1+7.5,n-1,e.z1-r+8,Math.PI/2,7),this.tree("olive",e.x0-4.6,e.z0-.4,.9,0),this.tree("oak",e.x0-10.5,e.z0-1,1.35,1),this.tree("oak",e.x0-11,n+4,1.15,2),this.tree("oak",e.x1+11,e.z0,1.3,0),this.tree("oak",e.x1+12,n+5,1.5,1),this.tree("oak",e.x0-13,r-11,1.8,2),this.tree("oak",e.x1+13,r-10,1.7,0),this.tree("cypress",e.x0-8.6,r-4,1.25,0),this.tree("cypress",e.x0-9.6,r-4.6,1.05,1),this.palm(e.x0-3.6,r+.6,1.1,0),this.palm(e.x1+4.8,r+.9,1.25,1),[0,1,2,3].forEach(o=>this.bollard(e.x0-.45,e.z0+.4+o*((e.z1-e.z0-.8)/3))),[0,1,2].forEach(o=>this.bollard(e.x1+.45,n+o*((e.z1-n-.4)/2))),this.lights[0].position.set(e.x0+.9,.7,e.z1-1.15),this.lights[1].position.set(i-2.5,2.7,r+.9),this.lights[2].position.set(i+3.5,2.7,r+.9)}villa(e,t){let i=this.common(),n=e.x1-e.x0+4.5,r=(e.x0+e.x1)/2,a=3.1,o=5.2,l=this.mat("innerwall",{color:"#d9cdb8",roughness:.95,emissive:"#ffbf78",emissiveIntensity:0});this.glows.some(S=>S.m===l)||this.glows.push({m:l,day:.03,night:.55});let c=this.mat("window",{color:"#9fc4d4",roughness:.02,metalness:.5,transparent:!0,opacity:.26,envMapIntensity:2.4,depthWrite:!1}),h=r-n/2,u=r+n/2,d=n*.68,f=u-d-.35;this.box(n,a,.2,i.white,r,a/2,t-o),this.box(.25,a,o,i.white,h+.12,a/2,t-o/2),this.box(.25,a,o,i.white,u-.12,a/2,t-o/2),this.box(f-h,a,.2,i.white,(h+f)/2,a/2,t-.1),this.box(u-(f+d),a,.2,i.white,(u+f+d)/2,a/2,t-.1),this.box(n,.34,o+.1,i.white,r,a+.17,t-o/2),this.box(d,a,.05,l,f+d/2,a/2,t-3.3,{cast:!1}),this.box(d,.05,3.3,this.tinted("floorin","deck","#b08a62",1.6),f+d/2,.03,t-1.65,{cast:!1}),this.soft(2.4,.5,.9,i.cream,f+d*.28,.3,t-2.2),this.soft(2.4,.4,.22,i.cream,f+d*.28,.68,t-2.62),this.soft(.9,.07,.55,i.dark,f+d*.28,.32,t-1.2),this.soft(1.9,.07,.9,i.lightwood,f+d*.74,.75,t-1.9),this.box(.08,.72,.6,i.dark,f+d*.74-.75,.37,t-1.9),this.box(.08,.72,.6,i.dark,f+d*.74+.75,.37,t-1.9),[-.6,0,.6].forEach(S=>{[-.75,.75].forEach(R=>{this.soft(.4,.07,.42,i.cream,f+d*.74+S,.47,t-1.9+R),this.soft(.4,.45,.06,i.cream,f+d*.74+S,.72,t-1.9+R+Math.sign(R)*.2)})});let m=this.glow("lamp","#ffd49a",.5,5);[-.5,.5].forEach(S=>{this.cyl(.008,.008,.9,i.dark,f+d*.74+S,a-.45,t-1.9,{cast:!1}),this.cyl(.09,.17,.14,m,f+d*.74+S,a-.96,t-1.9,{cast:!1})}),this.box(1.3,.8,.03,this.mat("art",{color:"#2e5d70",roughness:.6}),f+d*.28,1.8,t-3.26,{cast:!1});let _=5,g=d/_;for(let S=0;S<_;S++)this.add(new zt(g-.04,a-.12),c,f+g*(S+.5),(a-.12)/2+.06,t-.08-S%2*.05,{cast:!1});for(let S=0;S<=_;S++)this.box(.05,a,.07,i.dark,f+g*S,a/2,t-.08);this.box(d,.08,.12,i.dark,f+d/2,a-.04,t-.08),this.box(d,.06,.12,i.dark,f+d/2,.03,t-.08);let p=Math.max(3,Math.floor((f-h-.5)/.13));for(let S=0;S<p;S++)this.box(.07,a-.1,.07,i.wood,h+.3+S*.13,a/2,t+.03,{cast:!1});this.box(n+.5,.22,1.5,i.white,r,a+.23,t+.65),this.box(n+.4,.03,1.4,i.lightwood,r,a+.105,t+.65,{cast:!1});let M=this.glow("down","#ffdcae",.1,7);for(let S=0;S<8;S++)this.cyl(.055,.055,.015,M,h+.6+S*((n-1.2)/7),a+.085,t+.9,{cast:!1});let v=n*.66,x=u-v/2-.2,b=2.75,w=a+.34;this.box(v,b,o-1.1,i.white,x,w+b/2,t-(o-1.1)/2-.75),this.box(v+.4,.2,o-.4,i.white,x,w+b+.1,t-o/2-.2),this.box(v+.42,.05,o-.38,i.dark,x,w+b+.22,t-o/2-.2);let T=3,y=(v-.8)/T;for(let S=0;S<T;S++){let R=x-v/2+.4+y*(S+.5),P=t-.74;this.box(y-.22,2.2,.05,l,R,w+1.2,P-.02,{cast:!1}),this.add(new zt(y-.28,2.14),c,R,w+1.2,P+.05,{cast:!1}),[-1,0,1].forEach(I=>this.box(.045,2.22,.06,i.dark,R+I*(y-.24)/2,w+1.2,P+.04)),this.box(y-.18,.06,.08,i.dark,R,w+2.31,P+.04),this.soft(.3,1.9,.07,i.cream,R-(y-.6)/2,w+1.1,P+.015,{cast:!1})}this.box(v,1,.015,i.glass,x,w+.52,t+.1),this.box(v,.04,.05,i.chrome,x,w+1.04,t+.1);for(let S=0;S<4;S++)this.planter(h+.7+S*1.05,t+.75,S%2?"olive":"hedge",S);this.dining(u-1.3,t+.9,Math.PI/2)}mar(e,t,i){let n=this.common(),r=(e.z0+e.z1)/2;this.sea=Ym(this.skyU,uh),this.group.add(this.sea);let a=(p,M,v,x,b,w)=>{let T=new Et(p,M,v),y=this.add(T,n.stone,x,b,w);y.updateMatrixWorld(),Ii(T,y.matrixWorld)},o=t.x1-t.x0,l=t.z1-t.z0;a(.5,3.4,l,t.x0-.1,-1.72,(t.z0+t.z1)/2),this.box(.3,.1,l,n.dark,t.x0-.02,-.04,(t.z0+t.z1)/2),this.rail(t.x0+.1,t.z1-12,t.x0+.1,t.z0+.1);let c=oi(77),h=(p,M,v,x)=>{for(let b=0;b<4;b++){let w=1.5+c()*1.4+b*.35,T=.6+b*1.5+c()*1.2;this.rock(c()*6|0,p+v*T+(c()-.5)*2,-4.4-b*2.3-c(),M+x*T+(c()-.5)*2,w,c()*6)}};for(let p=t.z0;p<t.z0+26;p+=3.1)h(t.x0,p,-1,0);if(i){let p=i.pool,M=Ms(i.shape,p.maxX-p.minX,p.maxZ-p.minZ),v=p.minX-(this.wrap||0),x=v-t.x0;a(x,3.4,.5,t.x0+x/2-.02,-1.72,t.z0-.1),this.rail(t.x0+.1,t.z0+.1,v-.15,t.z0+.1),a(.4,3.4,-p.minZ-1-t.z0,v-.2,-1.72,(t.z0+p.minZ-1)/2),a(.4,3.4,t.z1-p.maxZ,p.maxX-.2,-1.72,(t.z1+p.maxZ)/2),this.rail(p.maxX-.08,p.maxZ+.9,p.maxX-.08,p.maxZ+14),a(p.maxX-p.minX+1,1.9,.5,(p.minX+p.maxX+1)/2,-2.7,p.minZ-.75),a(.5,1.9,M.zEnd-p.minZ+.9,p.maxX+.74,-2.7,(M.zEnd+p.minZ-.9)/2),a(1.4,4.6,.5,p.maxX+.3,-4,M.zEnd-.2),this.rock(2,p.maxX+.4,-5.4,p.maxZ+.6,2.1,1.3);for(let b=p.minX;b<p.maxX+1;b+=2.6)h(b,p.minZ-1.4,0,-1);for(let b=p.minZ;b<t.z0+30;b+=2.8)h(p.maxX+(b>p.maxZ?.2:1.4),b,1,0)}else{a(o+.3,3.4,.5,(t.x0+t.x1)/2,-1.72,t.z0-.1),this.box(o+.45,.1,.3,n.dark,(t.x0+t.x1)/2,-.04,t.z0-.02),this.rail(t.x0+.1,t.z0+.1,t.x0+30,t.z0+.1);for(let p=t.x0;p<t.x0+34;p+=3.1)h(p,t.z0,0,-1)}this.tree("pine",t.x0-3.2,r-1.5,1.35,0,-4.4),this.tree("pine",t.x0-4.4,r+4.5,1.15,1,-4.2),this.tree("pine",t.x0-2.6,t.z0-3.4,1.3,2,-4.7),i||this.tree("pine",e.x1+6,t.z0-4.2,1.4,1,-4.6);for(let p=0;p<16;p++)this.bush(p%3?"hedge":"olive",t.x0-1-c()*2.4,t.z0+c()*14,.7+c()*.5,p,-3.6);for(let p=0;p<16;p++){let M=t.x0+c()*24,v=t.z0-1-c()*2.4,x=.7+c()*.5;(!i||M<i.pool.minX-1)&&this.bush(p%3?"hedge":"olive",M,v,x,p,-3.6)}let u=-34,d=-50;for(let p=0;p<26;p++){let M=c()*6.28,v=Math.sqrt(c())*11;this.rock(p,u+Math.cos(M)*v*1.5,uh-.6+(1-v/11)*3.4,d+Math.sin(M)*v*.8,1.7+c()*2.2*(1-v/14),c()*6)}for(let p=0;p<9;p++)this.tree("pine",u-7+c()*14,d-3+c()*6,.6+c()*.4,p,uh+2.6+c()*1.2);let f=this.mat("headland",{vertexColors:!0,roughness:1}),m=this.geo("headland",()=>{let p=new Us(1,28),M=p.attributes.position,v=new C,x=[],b=(P,I,N)=>Math.sin(P*7+I*3)*Math.cos(N*6-P*2)*.5+Math.sin(I*13+P*11+N*5)*.3+Math.sin(N*29-I*17)*Math.cos(P*31)*.2,w=Po("#8a7862"),T=Po("#5a4d3e"),y=Po("#1c3019"),S=Po("#3c5228"),R=new oe;for(let P=0;P<M.count;P++){v.fromBufferAttribute(M,P);let I=b(v.x,v.y,v.z),N=b(v.z*3.1,v.x*3.1,v.y*3.1),D=v.y+I*.22>.2;D?R.copy(y).lerp(S,Math.min(1,Math.max(0,N+.5))):R.copy(T).lerp(w,Math.min(1,Math.max(0,N+.55))),x.push(R.r,R.g,R.b),v.multiplyScalar(1+.16*I+.045*N+(D?.02:0)),M.setXYZ(P,v.x,v.y,v.z)}return p.setAttribute("color",new de(x,3)),p.computeVertexNormals(),p});if([[130,-230,70,20,36,0],[185,-190,66,30,40,2],[80,-280,46,13,24,4],[-260,-150,70,18,34,1],[-215,-185,42,11,22,3]].forEach(([p,M,v,x,b,w])=>{let T=this.add(m,f,p,uh-2,M,{cast:!1,recv:!1,ry:w});T.scale.set(v,x,b),T.userData.noAO=!0}),i){let p=i.pool,M=p.minX-3.7;this.pergola(M,0,3,2.8,2.5,0,{flowers:!0,curtains:!0}),this.sofaSet(M,.15,Math.PI/2,!1),this.planter(p.minX-.6,p.minZ-1.9,"flower",5),this.planter(p.minX-1.5,p.minZ-2,"olive",3),this.pot(t.x0+.7,p.minZ-2,4.2),this.farol(p.minX-.5,p.maxZ+.5,2.4),this.farol(M+1.7,-1.7,2.2),this.lanternCube(p.minX-.9,p.maxZ+1.1,.42),this.pouf(p.minX-1.6,p.maxZ+2,"teal",.34),this.lights[0].position.set(p.minX-.5,.8,p.maxZ+.5),this.lights[1].position.set(M,2.1,0),this.lights[2].position.set(p.maxX-1,1.2,p.maxZ+2.5);return}let _=e.x1+2,g=e.z0-.4;this.pergola(_,g,3.2,2.8,2.5,0,{flowers:!0,curtains:!0}),this.dining(_-.5,g,0),this.dining(_+.65,g,Math.PI),this.sofaSet(e.x1+2.3,r+1.4,-Math.PI/2),this.lounger(e.x0+.9,e.z1-.9,2.5,"teal"),this.lounger(e.x0+2.4,e.z1+.1,2.35,null),this.sideTable(e.x0+3.5,e.z1+.55),this.sofaSet(e.x0-.2,e.z1+2.6,2.3),this.pouf(e.x1-1.9,e.z1+.5,"teal",.36),this.pouf(e.x1+1.5,e.z1-3,"cream",.34),this.planter(e.x1+1,e.z1+.4,"flower",5),this.planter(e.x1+1.9,e.z1-.3,"olive",3),this.lanternCube(e.x1-.55,e.z1-.5,.46),this.lanternCube(e.x1+.1,e.z1-.1,.34),this.farol(e.x0+.35,e.z0-1.2,2.6),this.farol(e.x1-.6,e.z0-1,2.2),this.farol(e.x0-.7,r,2.2),this.pot(e.x0-.8,e.z0-1.4,4.4),this.pot(e.x1-.1,e.z0-1.5,3.8),this.planter(e.x1+4.3,e.z0-1.4,"olive",1),this.planter(e.x1+4.4,r-.6,"flower",2),this.tree("olive",e.x1+6.2,r+.5,.85,1),this.lights[0].position.set(e.x0+.3,.8,e.z0-1.1),this.lights[1].position.set(_,2.1,g),this.lights[2].position.set(e.x1+2.2,1.4,r+1.4)}jardin(e){let t=this.common(),i=(e.x0+e.x1)/2,n=(e.z0+e.z1)/2,r=e.z0-6.4;this.lawn(e),this.grass({x0:e.x0-7.5,x1:e.x1+8,z0:r+.7,z1:e.z1+8},[e],190);let a=e.x1-e.x0+22;this.box(a,2.3,.35,t.stucco,i,1.15,r-.5),this.box(a+.1,.1,.46,t.stone,i,2.35,r-.5),this.hedge(i,r,a-2,1.15,0,2),this.hedge(e.x0-8,n-1,e.z1-r+12,1.9,Math.PI/2,3),this.hedge(e.x1+9,n-1,e.z1-r+12,1.9,Math.PI/2,4);for(let m=0;m<11;m++)this.tree("cypress",i-a/2+1.5+m*((a-3)/10),r-1.7-m%2*.5,.95+m%3*.12,m);this.flowerBed(i,r+.65,a-5,0,5),this.flowerBed(e.x0-7.2,n-1,e.z1-r+6,Math.PI/2,9);let o=i-1.2,l=e.z0-3.3,c=new Et(4.2,.1,3.2),h=this.add(c,this.tinted("pfloor","deck","#a5754a",1.7),o,.02,l,{cast:!1});h.updateMatrixWorld(),Ii(c,h.matrixWorld),this.pergola(o,l,3.9,2.9,2.55,0,{}),this.sofaSet(o,l+.15,0,!1);let u=this.tinted("slab","stone","#cfc8ba",1.8);for(let m=0;m<2;m++)this.blocked(o+.5,e.z0-.4-m*.75)||this.soft(1.5,.05,.55,u,o+.5,.02,e.z0-.4-m*.75,{cast:!1});for(let m=0;m<6;m++)this.blocked(e.x1+.7+m*.62,n)||this.soft(.75,.05,.62,u,e.x1+.7+m*.62,.02,n+Math.sin(m)*.18,{cast:!1,ry:m*.2});let d=e.x1+4.8,f=n+.2;this.add(new zi(2.3,40),this.tinted("gravel","stone","#b7ab98",1.1),d,.012,f,{rx:-Math.PI/2,cast:!1}),this.model("fogata",d,0,f,0,1.05)||this.cyl(.75,.75,.32,t.stone,d,.16,f),this.flame(d,.24,f,.5),this.pouf(d-1.45,f+.55,"cream",.36),this.pouf(d+1.3,f-.8,"teal",.36),this.pouf(d+.5,f+1.5,"coral",.34);for(let m=0;m<9;m++)this.rock(m,e.x0-2.6-m%3*.5,0,e.z0+.4+m*.62,.22+m%4*.08,m);for(let m=0;m<10;m++)this.bush(m%4===0?"white":m%2?"olive":"hedge",e.x0-3.4-m%2*.5,e.z0+.1+m*.58,.26+m%3*.08,m);this.tree("olive",e.x0-4.4,e.z0-1.6,1.05,0),this.tree("olive",e.x1+4.2,e.z0-3.2,.95,2),this.tree("oak",e.x0-10.8,n-3,1.5,1),this.tree("oak",e.x1+12,e.z0-1,1.55,0),this.tree("oak",e.x0-11,n+5,1.25,2),this.tree("oak",i+9,r-4,1.9,2),this.tree("oak",i-10,r-4.5,2,0),this.palm(e.x1+2.6,r+1.6,1.15,2),this.palm(e.x0-5.6,r+1.4,.95,0),this.fireTable(e.x0+.55,e.z1-1.15,.25),this.lounger(e.x0+2.8,e.z1-.85,1.7,"teal"),this.sideTable(e.x0+4.3,e.z1-.75),this.pouf(e.x1-.8,e.z0+2.2,"coral",.32),this.lanternCube(e.x1-1,e.z1-.55,.46),this.pot(e.x0+.5,e.z0+.5,4.2),this.pot(e.x1-.5,e.z0+.5,3.8),this.farol(e.x0+1.1,e.z0+.45,2.2),this.farol(e.x1-.5,n+1.4,2.2),this.farol(o-1.7,l+1.4,2.4,.07),[0,1,2,3].forEach(m=>this.bollard(e.x0-.45,e.z0+.4+m*((e.z1-e.z0-.8)/3))),[0,1,2,3].forEach(m=>this.bollard(o-1.2+m*1.1,e.z0-.45)),this.lights[0].position.set(d,.8,f),this.lights[1].position.set(o,2.2,l+.4),this.lights[2].position.set(e.x0+.9,.8,e.z1-1.1)}build({env:e,deck:t,pool:i,loungers:n,infinity:r=!1,depth:a=1.5,shape:o="rect",pit:l=null,wrap:c=0}){let h=JSON.stringify([e,n,this.version,[r,r||e==="montana"?a:0,o],e==="montana"?l:0,c,...[t.x0,t.x1,t.z0,t.z1,i.minX,i.maxX,i.minZ,i.maxZ].map(f=>+f.toFixed(2))]);if(h===this.key)return;this.key=h,this.clear(),this.wrap=c;let u=this.deckRect(e,t,r);this.cut=null;let d=r&&(e==="casa"||e==="jardin");if(d&&(this.cut={x0:i.minX-c,x1:i.maxX+3.8,z0:i.minZ-3.4,z1:u.z1,deck:{x:i.maxX,z:i.maxZ}}),e==="montana")Km(this,u,{pool:i,infinity:r,depth:a,shape:o,pit:l,wrap:c});else if(e==="mar")this.mar(t,u,r?{pool:i,shape:o}:null);else{let f=r?u:t;e==="jardin"?this.jardin(f):this.casa(f),d&&this.excavate(u,{pool:i,shape:o})}this.cut=null,this.cut=null,n&&this.loungerSet(e==="montana"||r),this.mergeStatic(),this.setTime(this.night,this.sunset)}loungerSet(e){let t=this.group;this.group=this.setRoot,e?([-1.45,0,1.45].forEach((i,n)=>this.lounger(i,0,Math.PI,n===1?"teal":null)),this.sideTable(-.73,.45),this.sideTable(.73,.45)):(this.lounger(-.7,0,Math.PI,"teal"),this.lounger(.7,0,Math.PI,null),this.sideTable(0,.35),this.parasol(1.7,.55)),this.group=t}placeSet(e){this.setRoot.position.set(e.x,0,e.z),this.setRoot.rotation.y=e.ry,this.setRoot.updateMatrixWorld(!0)}mergeStatic(){this.group.updateMatrixWorld(!0);let e=new Map;this.group.traverse(t=>{if(!t.isMesh||!t.userData.merge||t.children.length)return;let i=`${t.material.uuid}:${t.castShadow}:${t.receiveShadow}`;e.has(i)||e.set(i,[]),e.get(i).push(t)}),e.forEach(t=>{if(t.length<2)return;let i=t.map(a=>{let o=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();return Object.keys(o.attributes).forEach(l=>{l!=="position"&&l!=="normal"&&l!=="uv"&&l!=="color"&&o.deleteAttribute(l)}),o.clearGroups(),o.applyMatrix4(a.matrixWorld),o}),n=Ks(i,!1);if(i.forEach(a=>a.dispose()),!n)return;let r=new be(n,t[0].material);r.castShadow=t[0].castShadow,r.receiveShadow=t[0].receiveShadow,t.forEach(a=>{a.removeFromParent(),a.geometry.userData.shared||a.geometry.dispose()}),this.group.add(r)})}setTime(e,t){this.night=e,this.sunset=t;let i=Math.max(e,t*.55);this.glows.forEach(({m:n,day:r,night:a})=>{n.emissiveIntensity=r+(a-r)*i}),this.lights[0].intensity=11*i,this.lights[1].intensity=9*i,this.lights[2].intensity=9*i,this.flames.forEach(n=>{n.visible=i>.08}),this.mats.window&&(this.mats.window.opacity=.26-.14*i)}tick(e){this.flames.forEach((t,i)=>{let n=t.userData.base*(.88+.12*Math.sin(e*9+i*2.1)+.08*Math.sin(e*23+i));t.scale.set(t.userData.base,n,t.userData.base),t.rotation.y=e*.8+i})}clear(){this.flames=[],this.sea=null;let e=t=>{t.isInstancedMesh&&t.dispose(),t.geometry&&!t.geometry.userData.shared&&t.geometry.dispose(),t.material&&!t.material.userData.shared&&t.material.dispose(),t.children.forEach(e)};this.group.children.forEach(e),this.group.clear(),this.setRoot.children.forEach(e),this.setRoot.clear()}dispose(){this.disposed=!0,this.clear(),Object.values(this.geos).forEach(e=>e.dispose()),Object.values(this.mats).forEach(e=>{e.map&&e.map.dispose(),e.dispose()}),Object.values(this.assets.tex).forEach(e=>e.dispose()),Object.values(this.assets.ibl).forEach(e=>e.dispose()),Object.values(this.assets.models).forEach(e=>e.traverse(t=>{t.isMesh&&(t.geometry.dispose(),t.material.map&&t.material.map.dispose(),t.material.dispose())})),this.foliage.dispose()}};var Mt=(s,e,t)=>Math.max(e,Math.min(t,s));function Io(s,e,t){let i=e/2,n=t/2,r=s==="L"?i-Math.max(1.6,e*.3):i,a=s==="L"?n-t*.46:n;return{left:{id:"left",axis:"z",at:-i,lo:-n,hi:n,n:[1,0],cross:e},right:{id:"right",axis:"z",at:i,lo:-n,hi:a,n:[-1,0],cross:e},far:{id:"far",axis:"x",at:-n,lo:-i,hi:i,n:[0,1],cross:t},near:{id:"near",axis:"x",at:n,lo:-i,hi:r,n:[0,-1],cross:t}}}function Ri(s,e,t=0){return s.axis==="z"?[s.at+s.n[0]*t,e]:[e,s.at+s.n[1]*t]}function Jm(s,e,t,i=s.lo,n=s.hi){let r=Math.max(0,n-i-e);return i+e/2+(Mt(t,-1,1)+1)/2*r}function Qm(s,e,t,i){let n=null;Object.values(s).forEach(l=>{let c=l.axis==="z"?t:e,h=l.axis==="z"?e:t,u=Math.hypot(h-l.at,c-Mt(c,l.lo,l.hi));(!n||u<n.d)&&(n={d:u,s:l,a:c})});let r=i(n.s),a=n.s.hi-n.s.lo-r,o=a>.02?Mt((n.a-r/2-n.s.lo)/a,0,1)*2-1:0;return Math.abs(o)>.9?o=Math.sign(o):Math.abs(o)<.08&&(o=0),{s:n.s.id,c:+o.toFixed(3)}}function fh(s,e,t,{L:i,W:n,infinity:r}={}){let a=null;for(let o=0;o<s.length;o++){let l=s[o],c=s[(o+1)%s.length],h=c[0]-l[0],u=c[1]-l[1],d=Math.hypot(h,u);if(d<1e-4||r&&(Math.abs(l[1]+n/2)<.01&&Math.abs(c[1]+n/2)<.01||Math.abs(l[0]-i/2)<.01&&Math.abs(c[0]-i/2)<.01))continue;let f=d>.9?.45/d:0,m=Mt(((e-l[0])*h+(t-l[1])*u)/(d*d),f,1-f),_=l[0]+h*m,g=l[1]+u*m,p=Math.hypot(e-_,t-g);(!a||p<a.d)&&(a={d:p,x:_,z:g,n:[-u/d,h/d]})}return a}function Xd(s,e,t,i,n=i){let r=s.minX-i,a=s.maxX+i,o=s.minZ-n,l=s.maxZ+n;if(e<=r||e>=a||t<=o||t>=l)return[e,t];let c=[e-r,a-e,t-o,l-t],h=c.indexOf(Math.min(...c));return h===0?[r,t]:h===1?[a,t]:h===2?[e,o]:[e,l]}function ph(s,e,{builtin:t=!1,gap:i=.06,a:n=1.15,b:r=1.15}={}){let a=n+(t?i:.12),o=r+(t?i:.12),l={x:s.maxX+(t?a:.95+n),z:(s.minZ+s.maxZ)/2},c=e||l,h=Mt(c.x,s.minX-n-3.2,s.maxX+n+3.2),u=Mt(c.z,s.minZ-r-3.2,s.maxZ+r+3.2);if([h,u]=Xd(s,h,u,a,o),t){let d=u>s.minZ-.4&&u<s.maxZ+.4,f=h>s.minX-.4&&h<s.maxX+.4;d&&h>s.maxX&&h-(s.maxX+a)<.8&&(h=s.maxX+a),d&&h<s.minX&&s.minX-a-h<.8&&(h=s.minX-a),f&&u>s.maxZ&&u-(s.maxZ+o)<.8&&(u=s.maxZ+o),f&&u<s.minZ&&s.minZ-o-u<.8&&(u=s.minZ-o)}return{x:+h.toFixed(2),z:+u.toFixed(2)}}function e0(s,e,t,{infinity:i,env:n,spa:r}){let a=i||n==="montana",o=a?{x:s.minX+2.15,z:s.maxZ+1.9}:{x:(s.minX+s.maxX)/2-(n==="mar"?1.15:1.35),z:s.minZ-1.5},l=t||o,c=Mt(l.x,e.x0+1,e.x1-1),h=Mt(l.z,e.z0+1,e.z1-1);if([c,h]=Xd(s,c,h,1.15),r){let _=a?2:1.6,g=1.15+_,p=1.15+1.15;if(Math.abs(c-r.x)<g&&Math.abs(h-r.z)<p){let M=r.x-g,v=r.x+g;c=Mt(Math.abs(c-M)<Math.abs(c-v)&&M>=e.x0+1?M:v,e.x0+1,e.x1-1),[c,h]=Xd(s,c,h,1.15)}}if(i){let _=s.minX-1.15,g=s.maxZ+1.15;c>_&&h<g&&(c-_<g-h?c=_:h=g),c=Math.min(c,s.maxX-1.3)}let u=Mt(c,s.minX,s.maxX)-c,d=Mt(h,s.minZ,s.maxZ)-h,f=0,m=0;return Math.abs(d)>=Math.abs(u)?m=Math.sign(d)||-1:f=Math.sign(u),{x:+c.toFixed(2),z:+h.toFixed(2),ry:Math.atan2(-f,-m),triple:a}}function t0(s,e,t){let i=[];Object.values(s).forEach(o=>{let l=[];e.forEach(h=>{h.side.id===o.id?l.push(h.along):h.side.axis!==o.axis&&(o.at>0?h.along[1]>o.at-.4:h.along[0]<o.at+.4)&&l.push(h.side.at<0?[h.side.at,h.side.at+h.depth]:[h.side.at-h.depth,h.side.at])}),l.sort((h,u)=>h[0]-u[0]);let c=o.lo;l.concat([[o.hi,o.hi]]).forEach(([h,u])=>{let d=Math.min(h,o.hi);d-c>.9&&i.push({side:o,lo:c,hi:d,len:d-c}),c=Math.max(c,u)})});let n={far:3,left:2,right:1,near:0};i.sort((o,l)=>Math.abs(l.len-o.len)>.3?l.len-o.len:n[l.side.id]-n[o.side.id]);let r=[],a=t;for(i.forEach((o,l)=>{if(!a)return;let c=l===i.length-1?a:Math.min(a,Math.max(1,Math.floor(o.len/1.7)));for(let h=0;h<c;h++){let[u,d]=Ri(o.side,o.lo+o.len*(h+.5)/c);r.push({x:u,z:d,nx:o.side.n[0],nz:o.side.n[1]})}a-=c});r.length<t&&r.length;)r.push(r[r.length-1]);return r}var Jr=1,Lo=class{constructor(e){this.r=e,this.size=new ne,this.targets={},this.current=null,this.camera=new Vi(-1,1,1,-1,0,1),this.material=new je({uniforms:{tColor:{value:null},tDepth:{value:null}},depthFunc:xr,depthWrite:!0,depthTest:!0,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform sampler2D tColor, tDepth; varying vec2 vUv;
void main(){
  gl_FragColor = texture2D(tColor, vUv);
  gl_FragDepth = texture2D(tDepth, vUv).x;
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`}),this.scene=new rs;let t=new be(new zt(2,2),this.material);t.frustumCulled=!1,this.scene.add(t)}target(e,t){this.r.getDrawingBufferSize(this.size);let i=Math.max(2,Math.round(this.size.x*t)),n=Math.max(2,Math.round(this.size.y*t)),r=this.targets[e];return(!r||r.width!==i||r.height!==n)&&(r&&(r.depthTexture.dispose(),r.dispose()),r=this.targets[e]=new pt(i,n,{type:ut,depthTexture:new Bi(i,n)}),r.isFresh=!1),r}render(e,t,i,n){let r=this.r,a=this.target(i?"low":"high",i?.55:1.35);(n||this.current!==a||!a.isFresh)&&(t.layers.set(0),r.setRenderTarget(a),r.clear(),r.render(e,t),r.setRenderTarget(null),a.isFresh=!0,this.current=a),this.material.uniforms.tColor.value=a.texture,this.material.uniforms.tDepth.value=a.depthTexture,r.autoClear=!1,r.clear(),r.render(this.scene,this.camera),t.layers.set(Jr),r.render(e,t),r.autoClear=!0,t.layers.set(0),t.layers.enable(Jr)}dispose(){Object.values(this.targets).forEach(e=>{e.depthTexture.dispose(),e.dispose()}),this.targets={},this.current=null,this.material.dispose()}};var mh=class{constructor(e){this.view=e,this.ray=new zs,this.ptr=new ne,this.box=new ti,this.active=null,this.hover=null,this.helper=new Wa(new ti,new oe("#ffffff")),this.helper.material.depthTest=!1,this.helper.material.transparent=!0,this.helper.material.opacity=.85,this.helper.renderOrder=20,this.helper.visible=!1,this.helper.userData.noAO=!0,e.scene.add(this.helper);let t=e.renderer.domElement;this.onDown=i=>this.down(i),this.onHover=i=>this.moveOver(i),this.onMove=i=>this.move(i),this.onUp=i=>this.up(i),e.host.addEventListener("pointerdown",this.onDown,!0),e.host.addEventListener("pointermove",this.onHover),window.addEventListener("pointermove",this.onMove),window.addEventListener("pointerup",this.onUp),window.addEventListener("pointercancel",this.onUp),this.el=t}aim(e){let t=this.el.getBoundingClientRect();this.ptr.set((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1),this.ray.setFromCamera(this.ptr,this.view.camera)}boxOf(e,t){return this.box.makeEmpty(),e.object.updateMatrixWorld(!0),e.object.traverse(i=>{i.isMesh&&!(e.water||[]).includes(i)&&this.box.expandByObject(i)}),this.box.expandByScalar(t)}pick(e){this.aim(e);let t=new C,i=null;return this.view.draggables().forEach(n=>{if(this.boxOf(n,.1),!this.ray.ray.intersectBox(this.box,t))return;let r=t.distanceTo(this.ray.ray.origin);(!i||n.rank<i.item.rank||n.rank===i.item.rank&&r<i.d)&&(i={item:n,d:r})}),i&&i.item}point(e){let t=new C;return this.ray.ray.intersectPlane(new ni(new C(0,1,0),-e),t)?t:null}show(e){if(!e){this.helper.visible&&(this.helper.visible=!1,this.view.redraw());return}this.helper.box.copy(this.boxOf(e,.06)),this.helper.visible=!0,this.view.cached?this.helper.layers.set(Jr):this.helper.layers.set(0)}moveOver(e){if(this.active||e.pointerType==="touch"||e.buttons)return;let t=this.pick(e);this.hover=t?t.id:null,this.el.style.cursor=t?"grab":"",this.show(t)}down(e){if(this.active||e.button!==void 0&&e.button!==0)return;let t=this.pick(e);if(!t)return;let i=this.point(t.y);if(!i)return;let n=this.view;this.active={id:t.id,pointer:e.pointerId,y:t.y,dx:t.anchor[0]-i.x,dz:t.anchor[1]-i.z,x0:e.clientX,y0:e.clientY,moved:!1,value:null,auto:n.controls.autoRotate},n.controls.enabled=!1,n.controls.autoRotate=!1,n.userMoved=!0,n.tween=null,n.dragging=!0,this.el.style.cursor="grabbing",this.show(t),n.onInteract&&n.onInteract(),e.preventDefault()}move(e){let t=this.active;if(!t||e.pointerId!==t.pointer||!t.moved&&Math.hypot(e.clientX-t.x0,e.clientY-t.y0)<4)return;t.moved=!0,this.aim(e);let i=this.point(t.y);if(!i)return;let n=this.view.dragTo(t.id,i.x+t.dx,i.z+t.dz);n&&(t.value=n),this.show(this.view.draggables().find(r=>r.id===t.id))}up(e){let t=this.active;if(!t||e.pointerId!==t.pointer)return;this.active=null;let i=this.view;i.dragging=!1,i.controls.enabled=!0,i.controls.autoRotate=t.auto,this.el.style.cursor="",this.show(null),t.moved&&t.value&&i.onMove&&i.onMove(t.id,t.value)}dispose(){this.view.host.removeEventListener("pointerdown",this.onDown,!0),this.view.host.removeEventListener("pointermove",this.onHover),window.removeEventListener("pointermove",this.onMove),window.removeEventListener("pointerup",this.onUp),window.removeEventListener("pointercancel",this.onUp),this.helper.geometry.dispose(),this.helper.material.dispose()}};function gh(s,e,t,i){let[n,r]=Ri(s,e-t/2,0),[a,o]=Ri(s,e+t/2,i);return{x0:Math.min(n,a),x1:Math.max(n,a),z0:Math.min(r,o),z1:Math.max(r,o)}}function AM(s,e,t){let i=gh(s,(s.lo+s.hi)/2,s.hi-s.lo,e),n=t.filter(o=>o.x0<i.x1-.01&&o.x1>i.x0+.01&&o.z0<i.z1-.01&&o.z1>i.z0+.01).map(o=>s.axis==="x"?[o.x0,o.x1]:[o.z0,o.z1]).sort((o,l)=>o[0]-l[0]),r=[],a=s.lo;return n.concat([[s.hi,s.hi]]).forEach(([o,l])=>{let c=Math.min(o,s.hi);c-a>.05&&r.push([a,c]),a=Math.max(a,l)}),r}function xh(s,e,t,i,n,r,a=0){let o=[e,...Object.keys(s).filter(l=>l!==e)];for(let l of o){let c=s[l];if(!c)continue;let h=i(c),u=Math.min(h.len,c.hi-c.lo-a*2),d=AM(c,h.depth,r).map(([v,x])=>[Math.max(v,c.lo+a),Math.min(x,c.hi-a)]).filter(([v,x])=>x-v>=n-.001);if(!d.length)continue;let f=Jm(c,u,t,c.lo+a,c.hi-a),m=d.filter(([v,x])=>x-v>=u-.001),_=([v,x])=>Math.abs(Mt(f,v+u/2,x-u/2)-f),g=m.length?m.sort((v,x)=>_(v)-_(x))[0]:d.sort((v,x)=>x[1]-x[0]-(v[1]-v[0]))[0],p=Math.min(u,g[1]-g[0]),M=Mt(f,g[0]+p/2,g[1]-p/2);return{side:c,len:p,center:M,depth:h.depth,info:h,rect:gh(c,M,p,h.depth)}}return null}var Qr=.3,$d=.24,Tn=Qr+$d;function _h(s,e,t,i,n){let r=s.length,a=e?r:r-1,o=_=>{let g=s[_],p=s[(_+1)%r],M=p[0]-g[0],v=p[1]-g[1],x=Math.hypot(M,v)||1;return[v/x,-M/x]},l=_=>{let g=[];(e||_>0)&&g.push(o((_-1+r)%r)),(e||_<r-1)&&g.push(o(_%r));let p=g.reduce((b,w)=>b+w[0],0),M=g.reduce((b,w)=>b+w[1],0),v=Math.hypot(p,M)||1;p/=v,M/=v;let x=1/Math.max(.45,p*g[0][0]+M*g[0][1]);return[p*x,M*x]},c=[],h=[],u=[],d=[],f=0;for(let _=0;_<a;_++){let g=(_+1)%r,p=s[_],M=s[g],v=M[0]-p[0],x=M[1]-p[1],b=Math.hypot(v,x);if(b<1e-4)continue;let w=[v/b,x/b],T=l(_),y=l(g),S=c.length/3;[[p,T,t,0],[p,T,i,1],[M,y,t,0],[M,y,i,1]].forEach(([R,P,I,N])=>{let D=R[0]+P[0]*I,F=R[1]+P[1]*I;c.push(D,n,F),u.push(0,1,0),h.push(f+(D-p[0])*w[0]+(F-p[1])*w[1],N)}),d.push(S,S+2,S+1,S+1,S+2,S+3),f+=b}let m=new Ve;return m.setAttribute("position",new de(c,3)),m.setAttribute("normal",new de(u,3)),m.setAttribute("uv",new de(h,2)),m.setIndex(d),m}function i0(s,e){let t=document.createElement("canvas");t.width=128,t.height=256;let i=t.getContext("2d");i.fillStyle="#20282c",i.fillRect(0,0,128,256),[0,64].forEach(r=>{i.fillStyle=s,i.fillRect(r+5,6,52,244),i.fillStyle="rgba(255,255,255,0.28)",i.fillRect(r+5,6,6,244),i.fillStyle="rgba(0,0,0,0.22)",i.fillRect(r+51,6,6,244),i.fillStyle="#1c2327",i.fillRect(r+22,76,18,104)});let n=new ii(t);return n.colorSpace=it,n.wrapS=Ut,n.anisotropy=e,n.repeat.set(1/.072,1),n}function qd(s,e,t,i){let n=s.length,r=[0];for(let y=0;y<n;y++){let S=s[(y+1)%n];r.push(r[y]+Math.hypot(S[0]-s[y][0],S[1]-s[y][1]))}let a=r[n],o=null;for(let y=0;y<n;y++){let S=s[y],R=s[(y+1)%n],P=R[0]-S[0],I=R[1]-S[1],N=P*P+I*I||1,D=Math.max(0,Math.min(1,((e.x-S[0])*P+(e.z-S[1])*I)/N)),F=Math.hypot(e.x-S[0]-P*D,e.z-S[1]-I*D);(!o||F<o.d)&&(o={d:F,s:r[y]+Math.sqrt(N)*D,x:S[0]+P*D,z:S[1]+I*D})}let l=Math.min(t,a/4)/2,c=y=>{y=(y%a+a)%a;let S=0;for(;S<n-1&&r[S+1]<y;)S++;let R=s[S],P=s[(S+1)%n],I=(y-r[S])/(r[S+1]-r[S]||1);return[R[0]+(P[0]-R[0])*I,R[1]+(P[1]-R[1])*I]},h=c(o.s-l),u=c(o.s+l),d=u[0]-h[0],f=u[1]-h[1],m=Math.hypot(d,f)||1,_=[d/m,f/m],g=[_[1],-_[0]],p=[(h[0]+u[0])/2,(h[1]+u[1])/2],M=y=>((y-(o.s+l))%a+a)%a,v=0,x=[];for(let y=0;y<n;y++){let S=M(r[y]);S>.02&&S<a-l*2-.02?x.push({r:S,p:s[y]}):v=Math.max(v,(s[y][0]-p[0])*g[0]+(s[y][1]-p[1])*g[1])}x.sort((y,S)=>y.r-S.r);let b=v+i,w=[h[0]+g[0]*b,h[1]+g[1]*b],T=[u[0]+g[0]*b,u[1]+g[1]*b];return{pts:[u,...x.map(y=>y.p),h,w,T],frame:{mid:p,out:g,width:m,outer:b,anchor:{x:o.x,z:o.z}}}}var Do=(s,e,t)=>s+(e-s)*t,qn=8,No=4,yh=3,RM=s=>s<.5?2*s*s:1-Math.pow(-2*s+2,2)/2,Qs=s=>new oe(s),CM=`
uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vW;
void main(){ vUv = textureMatrix * vec4(position, 1.0); vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,PM=`
uniform sampler2D tDiffuse; uniform vec3 color;
varying vec4 vUv; varying vec3 vW;
uniform float uTime, uNight, uLightAmt, uOpacity, uReflect;
uniform vec3 uTint, uDeep, uSunDir, uSunCol, uLight;
uniform vec2 uFlow; uniform vec3 uHitA, uHitB;
float wh(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float wn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(wh(i), wh(i+vec2(1,0)), f.x), mix(wh(i+vec2(0,1)), wh(i+vec2(1,1)), f.x), f.y); }
// ondas en anillo alrededor del punto donde golpea un chorro (hit.xy = punto, hit.z = fuerza)
vec2 ripple(vec2 p, vec3 hit, float t){
  vec2 d = p - hit.xy; float r = length(d);
  return (d / max(r, 0.02)) * sin(r*21.0 - t*10.0) * exp(-r*1.5) * hit.z * 0.11;
}
// destellos de luz que se mueven sobre el agua
float web(vec2 p, float t){
  vec2 q = p*2.3; float a = 0.0;
  for (int i = 0; i < 3; i++) { q += vec2(sin(q.y*1.6 + t*1.1 + float(i)), cos(q.x*1.4 - t*0.9 + float(i)*1.7))*0.6; a += abs(sin(q.x)*sin(q.y)); }
  return pow(max(1.0 - a/3.0, 0.0), 6.0);
}
void main(){
  vec2 p = vW.xz; float t = uTime;
  // la corriente va hacia los bordes que se desbordan
  vec2 f = p - uFlow * t * 0.42;
  vec2 g = vec2(0.0);
  g += vec2(cos((p.x+p.y)*1.15 + t*1.9), cos((p.x-p.y)*1.35 - t*1.6))*0.020;
  g += vec2(cos(p.x*1.7+t*1.5), sin(p.y*1.9+t*1.35))*0.022;
  g += vec2(cos(p.x*3.9-t*2.3+p.y*1.1), sin(p.y*4.3+t*2.0-p.x*0.7))*0.017;
  g += vec2(cos(p.x*9.0+t*3.4+p.y*2.0), sin(p.y*8.0-t*3.1))*0.007;
  g += (vec2(wn(f*2.6 + t*0.8), wn(f*2.6 + 19.0 - t*0.72)) - 0.5) * 0.062;
  g += (vec2(wn(f*7.0 - t*1.5), wn(f*7.0 + 7.0 + t*1.3)) - 0.5) * 0.030;
  g += ripple(p, uHitA, t) + ripple(p, uHitB, t);
  vec3 n = normalize(vec3(-g.x, 1.0, -g.y));
  vec3 V = normalize(cameraPosition - vW);
  float ndv = max(dot(n, V), 0.0);
  float fres = clamp(uReflect + pow(1.0 - ndv, 4.0) * (1.0 - uReflect), 0.0, 1.0);
  vec4 uv = vUv; uv.xy += g * uv.w * 1.8;
  vec3 refl = texture2DProj(tDiffuse, uv).rgb;
  vec3 R = reflect(-V, n);
  float spec = pow(max(dot(R, normalize(uSunDir)), 0.0), 420.0);
  vec3 body = mix(uTint, uDeep, 0.62);
  body = mix(body, body * uLight * 2.4 + uLight * 0.04, clamp(uLightAmt * 1.6, 0.0, 1.0));
  body *= mix(1.0, 0.5, uNight*(1.0-uLightAmt));
  vec3 c = mix(body, refl, fres) + uSunCol * spec * 3.0 * (1.0 - uNight*0.75);
  float day = 1.0 - uNight*0.8;
  float glint = web(p + g*2.5, t);
  vec3 shine = mix(vec3(0.75, 0.95, 1.0), uLight, clamp(uLightAmt*2.0, 0.0, 1.0));
  c += shine * glint * (0.2*day + uLightAmt*0.35) * (1.0 - fres);
  // chispas del sol en las crestas
  c += uSunCol * smoothstep(0.91, 0.99, wn(f*17.0 + g*30.0 + t*2.2)) * pow(max(dot(R, normalize(uSunDir)), 0.0), 18.0) * 1.6 * day;
  float a = clamp(mix(uOpacity*0.72, 0.96, fres) + uLightAmt*0.04 + glint*0.12, 0.0, 0.985);
  // de noche el agua se deja atravesar para que se vean las l\xE1mparas y el piso iluminado
  a *= 1.0 - uNight * 0.42 * (1.0 - fres);
  gl_FragColor = vec4(c, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,IM=`
varying vec3 vW; varying vec4 vUv;
uniform float uTime, uNight, uLightAmt, uOpacity;
uniform vec3 uTint, uDeep, uSkyTop, uSkyHor, uSunDir, uSunCol, uLight;
vec3 skyCol(vec3 d){ float t = clamp(d.y*1.6+0.05, 0.0, 1.0); return mix(uSkyHor, uSkyTop, pow(t, 0.7)); }
void main(){
  vec2 p = vW.xz; float t = uTime;
  vec2 g = vec2(cos(p.x*3.9-t*1.3+p.y*1.1), sin(p.y*4.3+t*1.1-p.x*0.7))*0.02 + vec2(cos(p.x*9.0+t*2.0), sin(p.y*8.0-t*1.8))*0.006;
  vec3 n = normalize(vec3(-g.x, 1.0, -g.y));
  vec3 V = normalize(cameraPosition - vW);
  float fres = pow(1.0 - max(dot(n, V), 0.0), 3.0) * 0.7 + 0.03;
  vec3 R = reflect(-V, n);
  vec3 body = mix(uTint, uDeep, 0.55) + uLight * uLightAmt; body *= mix(1.0, 0.5, uNight*(1.0-uLightAmt));
  vec3 c = mix(body, skyCol(R), fres) + uSunCol * pow(max(dot(R, normalize(uSunDir)), 0.0), 260.0) * 2.0 * (1.0 - uNight*0.75);
  gl_FragColor = vec4(c, clamp(mix(uOpacity*0.8, 0.96, fres), 0.0, 0.98));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,LM="varying vec3 vW; varying vec4 vUv; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; vUv = vec4(0.0); gl_Position = projectionMatrix * viewMatrix * w; }",vh=class{constructor(e){this.host=e,this.time=0,this.night=0,this.nightTarget=0,this.sunset=0,this.sunsetTarget=0,this.running=!1,this.disposed=!1,this.cache=new Map,this.waterOn=!0,this.lightsOn=!1,this.shift=!1,this.waterY=-.12,this.uni={uTime:{value:0},uCaus:{value:.7},uWY:{value:-.12}},this.lampU={uLampPos:{value:Array.from({length:qn},()=>new C)},uLampDir:{value:Array.from({length:qn},()=>new C(0,0,1))},uLampN:{value:0},uLampAmt:{value:0},uLampColor:{value:new oe(1,.82,.58)}},this.mobile=Math.min(window.innerWidth,window.innerHeight)<700;let t=this.renderer=new Oc({antialias:!0,alpha:!1,powerPreference:"high-performance"}),i=t.getContext().getExtension("WEBGL_debug_renderer_info"),n=i?String(t.getContext().getParameter(i.UNMASKED_RENDERER_WEBGL)):"";this.lite=this.mobile||/Intel(?!.*Arc)|SwiftShader|llvmpipe|Radeon\(TM\) Graphics|Vega \d+ Graphics|Mali|Adreno/i.test(n),t.setPixelRatio(this.pixelRatio()),t.outputColorSpace=it,t.toneMapping=Vs,t.toneMappingExposure=.92,t.shadowMap.enabled=!0,t.shadowMap.type=ks,t.shadowMap.autoUpdate=!1,e.appendChild(t.domElement),t.domElement.setAttribute("aria-label","Vista 3D de la piscina. Arrastra para girar, usa la rueda para acercar."),t.domElement.style.touchAction="none",this.aniso=Math.min(16,t.capabilities.getMaxAnisotropy()),this.maxShadow=Math.min(this.lite?2048:4096,t.capabilities.maxTextureSize),this.scene=new rs,this.camera=new qt(40,1,.1,500),this.camera.position.set(11,8,12),this.controls=new Hc(this.camera,t.domElement),Object.assign(this.controls,{enableDamping:!0,dampingFactor:.07,maxPolarAngle:Math.PI/2-.02,minDistance:2.5,maxDistance:60,rotateSpeed:.7,zoomSpeed:.8,panSpeed:.6,autoRotateSpeed:.7}),this.controls.target.set(0,-.2,0),this.userMoved=!1,t.domElement.tabIndex=0,this.controls.listenToKeyEvents(t.domElement),this.controls.keyPanSpeed=14,this.controls.addEventListener("start",()=>{this.userMoved=!0,this.tween=null,this.onInteract&&this.onInteract()}),Jc.onLoad=()=>{this.disposed||this.dirty()},this.buildSky(),this.buildLights(),this.env=new dh(t,this.skyU,this.uni,this.lite,this.aniso),this.scene.add(this.env.group,this.env.lightRoot,this.env.setRoot),this.poolGroup=new rt,this.scene.add(this.poolGroup),this.buildEnvMaps(),this.buildComposer(),this.applyTime(),this.env.load(()=>{this.state&&this.update(this.state)},()=>{this.assetsDone=!0,this.onAssets&&this.onAssets()}),this.drag=new mh(this),this.resize(),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(e),this.loop=this.loop.bind(this)}buildSky(){this.skyU={uDayMap:{value:null},uDuskMap:{value:null},uHasDay:{value:0},uHasDusk:{value:0},uSunset:{value:0},uNight:{value:0},uTime:this.uni.uTime,uSunDir:{value:new C(.55,.55,.45).normalize()},uSunCol:{value:Qs("#fff2d0")}},this.spaSky={top:{value:Qs("#4d9be6")},hor:{value:Qs("#d3e8f6")}},this.scene.add(Hd(this.skyU)),this.scene.fog=new xa("#c3d6e8",55,240)}buildLights(){this.hemi=new za("#d6e8ff","#8a8a6a",.35),this.scene.add(this.hemi),this.sun=new us("#fff0da",3),this.sun.castShadow=!0;let e=this.sun.shadow.camera;e.left=-18,e.right=18,e.top=18,e.bottom=-18,e.near=1,e.far=110,this.sun.shadow.mapSize.set(this.maxShadow,this.maxShadow),this.sun.shadow.bias=-2e-4,this.sun.shadow.normalBias=.025,this.sun.shadow.radius=2.5,this.scene.add(this.sun,this.sun.target),this.moon=new us("#7da2ff",0),this.moon.position.set(-20,22,10),this.scene.add(this.moon)}buildEnvMaps(){let e=new xs(this.renderer),t=i=>{let n=new rs,r={...this.skyU,uHasDay:{value:0},uHasDusk:{value:0},uNight:{value:i},uSunset:{value:0}};return n.add(Hd(r)),e.fromScene(n,.02,.1,400).texture};this.envDay=t(0),this.envNight=t(.9),e.dispose(),this.scene.environment=this.envDay}pixelRatio(){let e=window.devicePixelRatio||1;return this.lite?Math.min(e,1.25):Math.min(Math.max(e,1.5),2)}buildComposer(){if(this.lite){this.cached=new Lo(this.renderer);return}let e=this.renderer,t=new pt(4,4,{type:ut,samples:4}),i=this.composer=new Wc(e,t);i.addPass(new Xc(this.scene,this.camera));let n=this.ao=new vo(this.scene,this.camera,4,4);n.updateGtaoMaterial({radius:.45,distanceExponent:1.4,thickness:.8,scale:1,samples:12,distanceFallOff:1}),n.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:5,rings:2,samples:12}),n.blendIntensity=.8;let r=n._overrideVisibility.bind(n);n._overrideVisibility=()=>{r(),this.scene.traverse(a=>{a.visible&&(a.userData.noAO||a.isReflector||a.isMesh&&a.material&&a.material.transparent)&&(a.visible=!1,n._visibilityCache.push(a))})},i.addPass(n),this.bloom=new $r(new ne(256,256),.15,.5,1.6),i.addPass(this.bloom),i.addPass(new Yc)}dirty(){this.changed=!0,this.reflDirty=!0,this.renderer.shadowMap.needsUpdate=!0,this.movedAt=performance.now()}render(e=!1){if(this.cached){let t=this.changed||e;this.changed=!1,this.cached.render(this.scene,this.camera,e,t)}else this.composer?this.composer.render():this.renderer.render(this.scene,this.camera)}markLive(){this.cached&&[this.water,this.spaWater,...this.flows||[],...this.env.flames].forEach(e=>{e&&e.traverse(t=>t.layers.set(Jr))})}goLite(){this.lite=!0,this.env.mobile=!0,this.env.foliage.mobile=!0,this.env.key=null,this.composer&&(this.composer.dispose(),this.composer=null),this.renderer.setPixelRatio(this.pixelRatio()),this.cached=new Lo(this.renderer),this.resize(),this.state&&this.update(this.state)}setTime(e,t){this.nightTarget=e==="night"?1:0,this.sunsetTarget=e==="dusk"?1:0,t&&(this.night=this.nightTarget,this.sunset=this.sunsetTarget,this.applyTime())}applyTime(){let e=this.night,t=this.sunset,i=(h,u,d)=>new oe(h).lerp(new oe(u),t).lerp(new oe(d),e),n=(h,u,d)=>Do(Do(h,u,t),d,e),r=this.env.assets.sun,a=new C(...r?r.day.sun:[.55,.55,.45]).normalize(),o=new C(.77,.24,.63).normalize();this.skyU.uSunDir.value.copy(a).lerp(o,t).normalize(),this.skyU.uSunset.value=t,this.skyU.uNight.value=e,this.skyU.uSunCol.value.copy(i("#fff2d0","#ff9a48","#9fb6ff")),this.spaSky.top.value.copy(i("#4d9be6","#3b4a86","#050a1a")),this.spaSky.hor.value.copy(i("#d3e8f6","#f0a070","#18284a")),this.scene.fog.color.copy(i("#aecbea","#c98d76","#0a1020")),this.sun.color.copy(i("#fff0da","#ffa055","#000000")),this.sun.intensity=n(3,2.3,0),this.sun.position.copy(this.skyU.uSunDir.value).multiplyScalar(45),this.moon.intensity=Do(0,.45,e),this.hemi.intensity=n(.3,.25,.2),this.hemi.color.copy(i("#d6e8ff","#ffc9a8","#33468a")),this.hemi.groundColor.copy(i("#8a8a6a","#6a4a3a","#0d1426")),this.renderer.toneMappingExposure=n(.9,.95,1.15);let l=this.env.assets.ibl;this.scene.environment=e>.5?this.envNight:(t>.5?l.dusk:l.day)||this.envDay,this.scene.environmentIntensity=n(.85,.55,.35);let c=Math.max(e,t*.55);this.bloom&&(this.bloom.strength=Do(.12,.5,c),this.bloom.threshold=Do(2.2,.95,c)),this.env.setTime(e,t),this.waterMat&&(this.waterMat.uniforms.uNight.value=Math.max(e,t*.25)),this.spaMat&&(this.spaMat.uniforms.uNight.value=Math.max(e,t*.25)),this.flows&&this.flows.forEach(h=>{var u;h.material.uniforms.uNight.value=Math.max(e,t*.25)*((u=h.userData.nightScale)!=null?u:1)}),this.updateLightsAmount(),this.dirty()}updateLightsAmount(){let e=this.lightsOn?Math.max(this.night,this.sunset*.5):0;this.lightAmt=e,this.waterMat&&(this.waterMat.uniforms.uLightAmt.value=e*.2),this.spaMat&&(this.spaMat.uniforms.uLightAmt.value=e*.3),this.paintLamps(),this.spaLight&&(this.spaLight.intensity=e*3)}tex(e,t){return this.cache.has(e)||this.cache.set(e,t()),this.cache.get(e)}matFrom(e,t={}){return e.map.repeat.set(1/e.scale,1/e.scale),e.bumpMap&&e.bumpMap.repeat.set(1/e.scale,1/e.scale),new Ft({map:e.map,bumpMap:e.bumpMap||null,bumpScale:.9,roughness:e.rough,metalness:e.metal||0,side:Ke,...t})}interiorMaterial(e){let t=this.matFrom(e,{envMapIntensity:.9}),i=this.uni,n=this.lampU;return t.onBeforeCompile=r=>{r.uniforms.uTime=i.uTime,r.uniforms.uCaus=i.uCaus,r.uniforms.uWY=i.uWY,Object.assign(r.uniforms,n),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWP = (modelMatrix * vec4(transformed, 1.0)).xyz;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; uniform float uTime; uniform float uCaus; uniform float uWY;
uniform vec3 uLampPos[${qn}]; uniform vec3 uLampDir[${qn}]; uniform float uLampN; uniform float uLampAmt; uniform vec3 uLampColor;
// cada l\xE1mpara alumbra en cono hacia adentro, perdiendo fuerza con la distancia
float lampLight(vec3 p, vec3 n){
  float sum = 0.0;
  for (int i = 0; i < ${qn}; i++) {
    if (float(i) >= uLampN) break;
    vec3 d = p - uLampPos[i]; float r = length(d); vec3 u = d / max(r, 0.001);
    float cone = smoothstep(0.32, 0.93, dot(u, uLampDir[i]));
    float face = max(dot(n, -u), 0.0) * 0.75 + 0.25;
    sum += cone * face / (1.0 + r * r * 0.3);
  }
  return sum;
}
float caus(vec2 p, float t){ float a = 0.0; vec2 q = p*2.1; for(int i=0;i<3;i++){ q += vec2(sin(q.y*1.7+t*0.8+float(i)), cos(q.x*1.5-t*0.7+float(i)*1.7))*0.55; a += abs(sin(q.x)*sin(q.y)); } a /= 3.0; return pow(1.0 - a, 5.0); }`).replace("#include <map_fragment>",`#include <map_fragment>
float below = 1.0 - smoothstep(uWY - 0.03, uWY + 0.05, vWP.y);
float cz = caus(vWP.xz*0.9 + vec2(vWP.y*0.4, -vWP.y*0.3), uTime);
diffuseColor.rgb *= 1.0 + cz * uCaus * 0.85 * below;
diffuseColor.rgb *= mix(1.0, 0.9, below);
float deepK = clamp((uWY - vWP.y) / 2.0, 0.0, 1.0);
diffuseColor.rgb *= mix(vec3(1.0), vec3(0.58, 0.84, 0.95), deepK);`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directSpecular *= 0.08;
if (uLampAmt > 0.001) {
  vec3 wn = normalize(cross(dFdx(vWP), dFdy(vWP)));
  float lampK = 1.35 * pow(3.0 / max(uLampN, 3.0), 0.6);
  totalEmissiveRadiance += diffuseColor.rgb * uLampColor * min(lampLight(vWP, wn) * lampK, 1.35) * uLampAmt;
}`)},t.customProgramCacheKey=()=>"interior-lamps",t}partMaterial(e,t){let{type:i,color:n}=$i(e,t),r=`im:${i.id}:${n.id}`;if(!this.cache.has(r)){let a=this.tex(`f:${i.id}:${n.id}`,()=>ld(i.id,n,this.aniso));this.cache.set(r,this.interiorMaterial(a))}return this.cache.get(r)}disposeGroup(e){let t=new Set;for(this.cache.forEach(i=>{i&&i.isMaterial&&t.add(i)}),e.traverse(i=>{i.geometry&&!i.geometry.userData.shared&&i.geometry.dispose(),i.material&&(Array.isArray(i.material)?i.material:[i.material]).forEach(n=>{!t.has(n)&&!n.userData.shared&&n.dispose()}),i.isReflector&&i.dispose&&i.dispose(),i.isLight&&i.dispose&&i.dispose()});e.children.length;)e.remove(e.children[0])}update(e){this.state=e;let{shape:t,length:i,width:n,depth:r}=e;this.disposeGroup(this.poolGroup);let a=Mo(t,i,n);if(this.basePts=a,this.niche=null,e.stairs&&(t==="rounded"||t==="organic")){let se=Math.max(1,e.stairsSteps||3),Ce=(e.pos||{}).stairs,Te=a.reduce((J,me)=>me[0]<J[0]?me:J),qe=Ce&&Ce.x!==void 0?Ce:{x:Te[0],z:0},Y=qd(a,qe,Math.max(.9,e.stairsWidth||1.6),se*.34);a=Y.pts,this.niche=Y.frame}a=this.addAnnexes(a,e),this.pts=a;let o=this.bb=vm(a),l=this.partMaterial(e,"floor"),c=this.partMaterial(e,"walls"),h=this.partMaterial(e,"stairs"),u=this.poolGroup,d=Ti(e),f=!!e.grate,m=this.waterY=f?.008:d?-.03:-.12;this.uni.uWY.value=m;let _=d?Ms(t,i,n):null,g=this.wrap=d&&e.grate?Tn:0;if(g){let se=_.over[0],Ce=_.over[_.over.length-1];_.over=[[se[0]-g,se[1]],..._.over.slice(1,-1),[Ce[0],Ce[1]+g]]}this.flows=[],[new be(bn(a,null,-r),l),new be(ad(a,d&&!f?-.034:0,-r),c)].forEach(se=>{se.userData.lampSurface=!0,u.add(se)}),this.items={},this.stairsInfo=null,this.dragging||(this.live=null);let p=Ot(js,e.water),M={name:"AquaWater",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uTime:this.uni.uTime,uNight:{value:this.night},uLightAmt:{value:0},uOpacity:{value:.8},uReflect:{value:.1},uTint:{value:Qs(p.shallow)},uDeep:{value:Qs(p.deep)},uSunDir:this.skyU.uSunDir,uSunCol:this.skyU.uSunCol,uLight:{value:new oe(1,.82,.58)},uFlow:{value:new ne(d?.7:.18,d?-.7:.12)},uHitA:{value:new C},uHitB:{value:new C}},vertexShader:CM,fragmentShader:PM},v=this.lite?.4:.85,x=a;if(d){let se=i/2,Ce=n/2,Te=.2;x=t==="L"?[[-se,-Ce-Te],[se+Te,-Ce-Te],[se+Te,_.zEnd],[_.nearX,_.zEnd],[_.nearX,Ce],[-se,Ce]]:[[-se,-Ce-Te],[se+Te,-Ce-Te],[se+Te,Ce],[-se,Ce]]}let b=new po(Mm(x),{color:8947848,textureWidth:Math.round((this.host.clientWidth||900)*v),textureHeight:Math.round((this.host.clientHeight||600)*v),clipBias:.003,shader:M,multisample:this.lite?0:4});b.rotation.x=-Math.PI/2,b.position.y=m,b.renderOrder=5;let w=b.onBeforeRender;b.onBeforeRender=(...se)=>{if(this.cached&&!this.reflDirty)return;this.reflDirty=!1,this.cached&&b.getReflectionCamera(se[2]).layers.set(0);let Ce=this.env.group.children.filter(Te=>(Te.userData.instanced||this.lite&&Te.isInstancedMesh)&&Te.visible);Ce.forEach(Te=>{Te.visible=!1}),w.apply(b,se),Ce.forEach(Te=>{Te.visible=!0})},b.material.transparent=!0,b.material.depthWrite=!1,b.material.side=Ke,Object.assign(b.material.uniforms,{uTime:this.uni.uTime,uSunDir:this.skyU.uSunDir,uSunCol:this.skyU.uSunCol}),this.waterMat=b.material,this.water=b,u.add(b);let T=Ot(_s,e.coping);if(T.c&&!d&&!f){let se=this.tex(`c:${T.id}`,()=>wo({...T,pattern:T.pattern||"plain"},this.aniso)),Ce=this.matFrom(se,{envMapIntensity:.5}),Te=new be(Kc(a,-.03,.3,.05,.05),Ce),qe=new be(Kc(a,-.03,-.03,.05,-.05),Ce),Y=new be(Kc(a,.3,.3,.05,0),Ce);[Te,qe,Y].forEach(J=>{J.castShadow=!0,J.receiveShadow=!0,u.add(J)})}let y=2.9,S=this.spaMountOf(e),R=e.spa&&S!=="inside"?ph(o,(e.pos||{}).spa,this.spaOptions(e)):null,P=this.spaHalf(e),I=Ot(wn,e.deck),N=this.env.deckMaterial(I)||this.matFrom(this.tex(`d:${I.id}`,()=>wo(I,this.aniso)),{envMapIntensity:.6}),D=Math.max(P.a,P.b)+1.6,F=Math.min(o.minX-y,R?R.x-D:1e9),k=Math.max(o.maxX+y,R?R.x+D:-1e9),$=Math.min(o.minZ-y,R?R.z-D:1e9),te=Math.max(o.maxZ+y,R?R.z+D:-1e9);this.deckBox={x0:F,x1:k,z0:$,z1:te};let W=e.env||"casa",j=this.env.deckRect(W,this.deckBox,d);if(this.deckArgs={o:j,dm:N,pts:a,shape:t,L:i,W:n,infinity:d},this.deckMesh=null,this.buildDeck(S==="builtin"?R:null),d&&this.buildInfinity(_,p,N,this.claddingMaterial(e)),f){let se=a;d&&(se=_.land.map(Ce=>[...Ce]),se[0][0]+=.2,se[se.length-1][1]-=.2),this.buildGrate(T,p,se,!d),d&&this.capGrate(T,se)}this.spaLight=null,this.spaMat=null,this.spaWater=null,this.parts={floorM:l,wallM:c,stairM:h,wt:p,cp:T,wy:m,infinity:d},this.buildAnnexes(l,c,m),this.buildWallItems(),["cisne","cascada"].forEach(se=>this.buildItem(se)),this.poolLights=[],this.placeLamps();let ie=vs.find(se=>se.id===e.lights)||vs[0];this.lightsOn=ie.id!=="off",this.shift=ie.id==="color",this.setLightColor(ie.rgb||[1,.4,.4]);let xe=()=>{let se=R&&S==="builtin"?{x0:R.x-P.a+.07,x1:R.x+P.a-.07,z0:R.z-P.b+.07,z1:R.z+P.b-.07}:null;this.env.build({env:W,deck:this.deckBox,pool:o,loungers:!!e.loungers,infinity:d,depth:r,shape:t,pit:se,wrap:g});let[Ce,Te]=W==="mar"?[170,620]:W==="montana"?[60,520]:[55,240];this.scene.fog.near=Ce,this.scene.fog.far=Te,this.placeLoungers(),this.applyTime(),this.markLive(),this.dirty()};clearTimeout(this.envTimer),this.env.key?(this.envTimer=setTimeout(()=>{this.disposed||xe()},220),this.applyTime()):xe(),this.setWater(this.waterOn),this.placeLoungers(),this.markLive(),this.dirty(),this.fitInfo={size:Math.max(i,n),L:i,W:n,D:r},this.lastEnv&&this.lastEnv!==W&&(W==="montana"||this.lastEnv==="montana")&&(this.tween=null,this.userMoved=!1),d&&this.lastInfinity===!1&&(this.tween=null,this.userMoved=!1),this.lastInfinity=d,this.lastEnv=W,!this.userMoved&&!this.tween&&this.setView("aerial",!0)}buildGrate(e,t,i,n){let r=this.poolGroup,a=e.c?e:wn[2],o=`grate:${a.id}`;if(!this.cache.has(o)){let h=this.matFrom(this.tex(`c:${a.id}`,()=>wo({...a,pattern:a.pattern||"plain"},this.aniso)),{envMapIntensity:.7});this.cache.set(o,h),this.cache.set(`${o}:bars`,new Ft({map:i0(a.c,this.aniso),roughness:.6,side:Ke}))}let l=(h,u)=>{let d=new be(h,u);return d.receiveShadow=!0,r.add(d),d};l(_h(i,n,-.004,Qr,.004),this.cache.get(o)),l(_h(i,n,Qr,Qr+$d,.006),this.cache.get(`${o}:bars`));let c=l(_h(i,n,-.01,Qr-.012,.01),ys("film",this.uni,this.night,t.shallow));c.userData.noAO=!0,c.renderOrder=7,c.visible=this.waterOn,this.flows.push(c)}capGrate(e,t){let i=this.cache.get(`grate:${(e.c?e:wn[2]).id}`),n=t[0],r=t[t.length-1],a=(o,l)=>{let c=new Ve;c.setAttribute("position",new de([o[0],.006,o[1],l[0],.006,l[1],o[0],-.04,o[1],l[0],-.04,l[1]],3)),c.setAttribute("uv",new de([0,0,Tn,0,0,.05,Tn,.05],2)),c.setIndex([0,2,1,1,2,3]),c.computeVertexNormals(),this.poolGroup.add(new be(c,i))};a(n,[n[0],n[1]+Tn]),a(r,[r[0]-Tn,r[1]])}haloTexture(){if(!this.cache.has("halo")){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),i=t.createRadialGradient(64,64,4,64,64,64);i.addColorStop(0,"rgba(255,255,255,0.95)"),i.addColorStop(.25,"rgba(255,255,255,0.45)"),i.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=i,t.fillRect(0,0,128,128),this.cache.set("halo",new ii(e))}return this.cache.get("halo")}lampFixture(){let e=new rt,t=new be(new Na(.095,.135,28),new Ft({color:"#c9cfd3",roughness:.3,metalness:.9,side:Ke})),i=new be(new zi(.095,28),new Zt({color:"#dfe9ec",side:Ke})),n=new be(new zt(.95,.95),new Zt({map:this.haloTexture(),transparent:!0,opacity:0,blending:Gn,depthWrite:!1,side:Ke}));return t.position.z=.012,i.position.z=.011,n.position.z=.016,n.userData.noAO=!0,e.add(t,i,n),this.poolGroup.add(e),{disc:i,halo:n,group:e}}lampBlocks(){let e=this.state;if(!(e.shape==="rect"||e.shape==="L"))return[];let t=this.layouts(),i=[...t.mouths];return t.stairs&&i.push({side:t.stairs.side,along:[t.stairs.center-t.stairs.sw/2,t.stairs.center+t.stairs.sw/2],depth:t.stairs.tread*t.stairs.n}),t.spa&&i.push({side:t.spa.side,along:[t.spa.center-t.spa.size/2,t.spa.center+t.spa.size/2],depth:t.spa.depth}),i}surfaces(){let e=[];return this.poolGroup.traverse(t=>{t.isMesh&&t.userData.lampSurface&&e.push(t)}),e}onSurface(e){let t=new C(e.nx,e.ny||0,e.nz).normalize(),i=new C(e.x,-e.d,e.z).addScaledVector(t,.06);return this.poolGroup.updateMatrixWorld(!0),new zs(i,t.clone().negate(),0,.12).intersectObjects(this.surfaces(),!1).length>0}surfaceAt(e){this.poolGroup.updateMatrixWorld(!0);let t=e.intersectObjects(this.surfaces(),!1),i=this.bb;for(let n of t){let r=n.point;if(r.y>-.1||r.x<i.minX-.05||r.x>i.maxX+.05||r.z<i.minZ-.05||r.z>i.maxZ+.05)continue;let a=n.face.normal.clone().transformDirection(n.object.matrixWorld);return a.dot(e.ray.direction)>0&&a.negate(),{x:+r.x.toFixed(2),z:+r.z.toFixed(2),d:+(-r.y).toFixed(2),nx:+a.x.toFixed(2),ny:+a.y.toFixed(2),nz:+a.z.toFixed(2)}}return null}riserSpot(e,t){for(let i of this.playaLayouts()){let n=i.side.axis==="z",r=n?e.x:e.z,a=n?e.z:e.x,o=i.side.at+(n?i.side.n[0]:i.side.n[1])*i.depth;if(Math.abs(r-o)>.08||a<i.center-i.len/2||a>i.center+i.len/2)continue;let[l,c]=Ri(i.side,a,i.depth+.006);return{x:l,z:c,nx:i.side.n[0],nz:i.side.n[1],d:Math.max(t,.55)}}return null}overShelf(e){for(let t of this.playaLayouts()){let i=t.side.axis==="z",n=i?e.x:e.z,r=i?e.z:e.x;if(Math.abs(n-t.side.at)>.06||r<t.center-t.len/2-.1||r>t.center+t.len/2+.1)continue;let[a,o]=Ri(t.side,Mt(r,t.center-t.len/2+.18,t.center+t.len/2-.18),t.depth+.006),[,l]=this.lampDepthRange();return{...e,x:a,z:o,nx:t.side.n[0],nz:t.side.n[1],d:Math.min(l,Math.max(e.d,.55))}}return e}lampDepthRange(){return[.15,Math.max(.2,this.state.depth-.14)]}lampList(){let e=this.state,[t,i]=this.lampDepthRange(),n=Mt(Math.min(.75,e.depth*.52),t,i),r=this.live&&this.live.lamps||e.lamps;if(r&&r.length)return r.slice(0,qn).map(c=>{var d,f;if(c.nx!==void 0&&this.onSurface(c))return{x:c.x,z:c.z,d:c.d,nx:c.nx,ny:c.ny||0,nz:c.nz};let h=this.riserSpot(c,Mt((d=c.d)!=null?d:n,t,i));if(h)return h;let u=fh(this.pts,c.x,c.z,{});return this.overShelf({x:u.x,z:u.z,nx:u.n[0],nz:u.n[1],d:Mt((f=c.d)!=null?f:n,t,i)})});let a=3,o=this.playaLayouts().find(c=>c.len>=1.6&&(c.side.id==="far"||c.side.id==="left"));if(o)return Array.from({length:a},(c,h)=>{let[u,d]=Ri(o.side,o.center-o.len/2+o.len*(h+.5)/a,o.depth+.006);return{x:u,z:d,nx:o.side.n[0],nz:o.side.n[1],d:Mt(Math.max(n,.6),t,i)}});let l=null;return(e.shape==="rect"||e.shape==="L")&&(l=t0(Io(e.shape,e.length,e.width),this.lampBlocks(),a)),(!l||l.length<a)&&(l=bm(this.basePts,a).map(c=>({x:c.x,z:c.z,nx:-c.nx,nz:-c.nz}))),l.slice(0,a).map(c=>this.overShelf({x:c.x,z:c.z,nx:c.nx,nz:c.nz,d:n}))}placeLamps(){if(!this.poolLights||!this.pts)return;let e=this.lampList();for(;this.poolLights.length<e.length;)this.poolLights.push(this.lampFixture());for(;this.poolLights.length>e.length;){let i=this.poolLights.pop();this.poolGroup.remove(i.group),this.disposeGroup(i.group)}let t=this.lampU;e.forEach((i,n)=>{let r=this.poolLights[n],a=new C(i.nx,i.ny||0,i.nz).normalize();r.group.position.set(i.x,-i.d,i.z),r.group.quaternion.setFromUnitVectors(new C(0,0,1),a),r.at=i,t.uLampPos.value[n].set(i.x,-i.d,i.z).addScaledVector(a,.12),t.uLampDir.value[n].set(a.x,a.y-(Math.abs(a.y)<.5?.22:0),a.z).normalize()}),t.uLampN.value=e.length,this.paintLamps()}lampSpot(e,t,i){for(let o of this.playaLayouts()){let l=o.side.axis==="z",c=l?e:t,h=l?t:e,u=(c-o.side.at)*(l?o.side.n[0]:o.side.n[1]);if(u>-.4&&u<o.depth+.5&&h>o.center-o.len/2&&h<o.center+o.len/2){let[d,f]=Ri(o.side,Mt(h,o.center-o.len/2+.18,o.center+o.len/2-.18),o.depth+.006);return{x:+d.toFixed(2),z:+f.toFixed(2),d:+Math.max(i,.55).toFixed(2)}}}let n=fh(this.pts,e,t,{}),r=n.x,a=n.z;return i>.34&&this.lampBlocks().forEach(o=>{let l=o.side.axis==="z",c=l?r:a,h=l?a:r;if(Math.abs(c-o.side.at)>.05||h<=o.along[0]-.14||h>=o.along[1]+.14)return;let u=[o.along[0]-.16,o.along[1]+.16].filter(f=>f>o.side.lo+.2&&f<o.side.hi-.2);if(!u.length)return;let d=u.sort((f,m)=>Math.abs(f-h)-Math.abs(m-h))[0];l?a=d:r=d}),{x:+r.toFixed(2),z:+a.toFixed(2),d:+i.toFixed(2)}}paintLamps(){let e=this.lightAmt||0;(this.poolLights||[]).forEach(t=>{t.disc.material.color.set("#c6d3d8").lerp(this.lampTint||new oe("#fff0d0"),Math.min(1,e*1.4)),t.disc.material.toneMapped=e<.05,t.halo.material.color.copy(this.lampU.uLampColor.value),t.halo.material.opacity=e*.8*Math.pow(3/Math.max(3,this.poolLights.length),.35),t.halo.visible=e>.02}),this.lampU.uLampAmt.value=e}showLamp(e){let t=this.draggables().find(i=>i.id===`lamp:${e}`);this.drag.show(t||null),clearTimeout(this.lampTimer),this.lampTimer=setTimeout(()=>{!this.disposed&&!this.drag.active&&this.drag.show(null)},1600)}addAnnexes(e,t){if(this.annexes=[],t.infinity&&Ti(t))return e;let i=this.live&&this.live.annex||t.annex||[],r=t.shape==="rect"||t.shape==="L"?Io(t.shape,t.length,t.width):null,a=e;return i.slice(0,yh).forEach((o,l)=>{let c={x:o.x,z:o.z},h=o.w||2.4,u=null,d=0,f=o.l||2.2;if(r){if(Object.values(r).forEach(M=>{let v=M.axis==="x"?c.x:c.z,x=M.axis==="x"?c.z:c.x,b=Math.hypot(x-M.at,v-Mt(v,M.lo,M.hi));(!u||b<u.d)&&(u={...M,d:b})}),h=Math.min(h,u.hi-u.lo-.3),d=Mt(u.axis==="x"?c.x:c.z,u.lo+h/2+.15,u.hi-h/2-.15),this.annexes.some(M=>M.side&&M.side.id===u.id&&Math.abs(M.along-d)<(M.width+h)/2+.2))return;let[g,p]=Ri(u,d);c={x:g,z:p}}else if(this.annexes.some(_=>Math.hypot(_.mid[0]-c.x,_.mid[1]-c.z)<(_.width+h)/2+.3))return;let m=qd(a,c,h,f);a=m.pts,this.annexes.push({...m.frame,i:l,side:u,along:d,width:r?h:m.frame.width,run:f,depth:o.depth||.6,divider:o.divider!==!1})}),a}buildAnnexes(e,t,i){let n=this.state.depth;this.annexes.forEach(r=>{let a=new rt,o=Math.atan2(r.out[0],r.out[1]),l=(d,f,m,_,g,p)=>{let M=new Et(d,f,m),v=new be(M,_);return v.position.set(r.mid[0]+r.out[0]*g,p,r.mid[1]+r.out[1]*g),v.rotation.y=o,v.receiveShadow=!0,v.userData.lampSurface=!0,v.updateMatrixWorld(),Ii(M,v.matrixWorld),a.add(v),v},c=Math.min(r.depth,n),h=r.outer;c<n-.03&&l(r.width-.012,n-c,h-.012,e,h/2,-n+(n-c)/2),r.divider&&l(r.width-.012,i-.01+n,.15,t,.08,(i-.01-n)/2);let u=new be(new Et(r.width*.8,.1,h*.8),new Zt);u.position.set(r.mid[0]+r.out[0]*h/2,-.15,r.mid[1]+r.out[1]*h/2),u.rotation.y=o,u.visible=!1,a.add(u),this.poolGroup.add(a),this.items[`annex:${r.i}`]={id:`annex:${r.i}`,group:a,flows:[],rank:3,y:-.15,anchor:[r.anchor.x,r.anchor.z]}})}buildItem(e,t){let i=this.state,n=this.items[e];n&&(this.flows=this.flows.filter(c=>!n.flows.includes(c)),this.poolGroup.remove(n.group),this.disposeGroup(n.group),delete this.items[e]);let[r,a]=e.split(":"),o=t||this.posOf(e),l=this["make_"+r](o,+a||0);return l?(l.id=e,l.flows=l.flows||[],this.poolGroup.add(l.group),this.flows.push(...l.flows),this.items[e]=l,l):null}buildWallItems(){this.buildItem("spa"),this.buildItem("stairs");for(let e=0;e<No;e++)this.buildItem(`playa:${e}`)}posOf(e){return this.live&&this.live[e]||(this.state.pos||{})[e]}shelfTop(e){let t=this.state,i=this.waterY,n=t.depth+i-.03;return Mt(e||t.depth-.34,.2,Math.max(.25,n))-t.depth}shelfList(){let e=this.state;if(!e.playa||!(e.shape==="rect"||e.shape==="L"))return[];let t=this.live&&this.live.playas,i=(e.pos||{}).playa||{};return(t||e.playas||[{s:i.s||"near",c:i.c||0,len:e.playaLen>=16?0:e.playaLen,alto:e.playaAlto}]).slice(0,No)}layouts(){let e=this.state,t={spa:null,stairs:null,playas:[],mouths:[]};if(e.shape==="organic")return t;let i=Io(e.shape,e.length,e.width),n=e.shape!=="rounded",r=[];if((this.annexes||[]).forEach(o=>{if(!o.side)return;let l=i[o.side.id];t.mouths.push({side:l,along:[o.along-o.width/2,o.along+o.width/2],depth:.5}),r.push(gh(l,o.along,o.width,.5))}),e.spa&&this.spaMountOf(e)==="inside"){let o=this.posOf("spa"),l=o&&i[o.s]?o:{s:"far",c:1},c=this.spaHalf(e),h=e.shape==="rounded"?Math.min(.9,e.width*.3)*.35:0,u=xh(i,l.s,l.c,d=>{let f=d.axis==="x";return{len:(f?c.a:c.b)*2,depth:Math.min((f?c.b:c.a)*2,d.cross-.5)}},1.2,r,h);u&&(t.spa={side:u.side,v:l,size:u.len,depth:u.depth,margin:h,center:u.center,top:this.waterY-.01},r.push(u.rect))}if(!n)return t;let a=this.shelfList().map(o=>{let l=i[o.s]||i.near;return{...o,s:l.id,depth:Math.min(1.5,l.cross*.32),top:this.shelfTop(o.alto)}});if(e.stairs){let o=t.spa,l=this.posOf("stairs"),c=a.length?{s:a[0].s,c:e.stairsEnd==="right"?1:-1}:o?{s:o.side.id,c:e.stairsEnd==="right"||o.v.c>0?1:-1}:{s:e.shape==="L"?"left":e.stairsEnd||"left",c:e.stairsPos==="center"?0:e.stairsPos==="end"?1:-1},h=l&&i[l.s]?l:c,u=Math.max(1,e.stairsSteps||3),d=m=>o&&o.side.id===m.id?o:a.find(_=>_.s===m.id)||a[0]||o||null,f=xh(i,h.s,h.c,m=>{let _=d(m),g=m.hi-m.lo,p=a.some(v=>v.s===m.id)?g-1.1:g-.05,M=_?Math.min(.5,_.depth/u,(m.cross-.4)/u):Math.min(.34,(m.cross-.4)/u);return{len:Math.max(.8,Math.min(e.stairsWidth||1.6,p)),depth:M*u,tread:M,ref:_}},.8,r);f&&(t.stairs={side:f.side,v:h,sw:f.len,n:u,tread:f.info.tread,shelf:f.info.ref?{top:f.info.ref.top,depth:f.info.ref.depth}:null,center:f.center},r.push(f.rect))}return a.forEach((o,l)=>{let c=xh(i,o.s,o.c||0,h=>({len:o.len||99,depth:Math.min(1.5,h.cross*.32)}),.6,r);c&&(t.playas.push({i:l,side:c.side,v:o,depth:c.depth,len:c.len,center:c.center,top:o.top}),r.push(c.rect))}),t}stairsLayout(){return this.layouts().stairs}playaLayouts(){return this.layouts().playas}spaInside(){return this.layouts().spa}makeNicheStairs(){let e=this.niche,t=this.state,i=t.depth,{stairM:n}=this.parts,r=Math.max(1,t.stairsSteps||3),a=.34,o=Math.min(.28,(i-.2)/r),l=new rt,c=Math.atan2(e.out[0],e.out[1]);for(let h=1;h<=r;h++){let u=-o*h,d=u+i,f=e.outer-a*(h-1)-a/2-.004,m=new Et(e.width-.012,d,a),_=new be(m,n);_.position.set(e.mid[0]+e.out[0]*f,-i+d/2,e.mid[1]+e.out[1]*f),_.rotation.y=c,_.castShadow=!0,_.receiveShadow=!0,_.userData.lampSurface=!0,_.updateMatrixWorld(),Ii(m,_.matrixWorld),l.add(_)}return this.stairsInfo={width:e.width,steps:r,volume:0},{group:l,rank:1,y:-.2,anchor:[e.anchor.x,e.anchor.z],value:{x:+e.anchor.x.toFixed(2),z:+e.anchor.z.toFixed(2)}}}make_stairs(e){if(this.niche)return this.makeNicheStairs();let t=this.stairsLayout();if(!t)return this.stairsInfo=null,null;let{side:i,v:n,sw:r,n:a,tread:o,center:l,shelf:c}=t,h=this.state,u=h.depth,{stairM:d}=this.parts,f=new rt,m=c?Math.max(.05,(u+c.top)/a):Math.min(.28,(u-.2)/a),_=i.axis==="z",g=c?c.top:-m;for(let p=1;p<=a;p++){let M=g-m*(p-1),v=M+u,[x,b]=Ri(i,l,o*(p-1)+o/2+.004),w=new Et(_?o:r-.008,v,_?r-.008:o),T=new be(w,d);T.position.set(x,-u+v/2,b),T.castShadow=!0,T.receiveShadow=!0,T.userData.lampSurface=!0,T.updateMatrixWorld(),Ii(w,T.matrixWorld),f.add(T)}return this.stairsInfo={width:r,steps:a,volume:r*o*(a*(u+g)-m*a*(a-1)/2)},{group:f,rank:1,y:-.2,anchor:Ri(i,l,o*a/2),value:n}}make_playa(e,t){let i=this.playaLayouts().find(p=>p.i===t),n=this.state.depth;if(!i)return null;let{side:r,depth:a,len:o,center:l,top:c}=i,h=r.axis==="z",u=c+n;if(u<=.1)return null;let d=new rt,[f,m]=Ri(r,l,a/2+.004),_=new Et(h?a-.006:o-.006,u,h?o-.006:a-.006),g=new be(_,this.parts.floorM);return g.position.set(f,-n+u/2,m),g.receiveShadow=!0,g.updateMatrixWorld(),Ii(_,g.matrixWorld),g.userData.lampSurface=!0,d.add(g),{group:d,rank:2,y:c,anchor:[f,m],value:i.v}}spaMountOf(e){return e.spaMount==="inside"&&e.shape==="organic"?"builtin":e.spaMount}spaHalf(e){let t=Mt(e.spaL||2.3,1.6,3.6)/2;return{a:t,b:e.spaShape==="square"?Mt(e.spaW||2.3,1.6,3.6)/2:t}}spaOptions(e){let t=Ot(_s,e.coping);return{...this.spaHalf(e),builtin:this.spaMountOf(e)==="builtin",gap:e.grate?Tn+.04:t.c?.3:.06}}spaStone(){let{cp:e}=this.parts,t=e.c?e:wn[2],i=`spa:${t.id}`;return this.cache.has(i)||this.cache.set(i,this.matFrom(this.tex(`c:${t.id}`,()=>wo({...t,pattern:t.pattern||"plain"},this.aniso)))),this.cache.get(i)}buildDeck(e){let{o:t,dm:i,pts:n,shape:r,L:a,W:o,infinity:l}=this.deckArgs;this.deckMesh&&(this.poolGroup.remove(this.deckMesh),this.deckMesh.geometry.dispose());let c;if(l)c=bn(Dm(r,a,o,t,this.wrap),null,0);else{let u=[n];if(e){let{a:d,b:f}=this.spaHalf(this.state),m=d-.18,_=f-.18;u.push(this.state.spaShape==="square"?[[e.x-m,e.z-_],[e.x+m,e.z-_],[e.x+m,e.z+_],[e.x-m,e.z+_]]:Array.from({length:56},(g,p)=>{let M=p/56*Math.PI*2;return[e.x+Math.cos(M)*m,e.z+Math.sin(M)*m]}))}c=bn([[t.x0,t.z0],[t.x1,t.z0],[t.x1,t.z1],[t.x0,t.z1]],u,0)}let h=new be(c,i);h.receiveShadow=!0,this.poolGroup.add(h),this.deckMesh=h}spaKit(e,t){let i=(r,a,o=0)=>{let l=new be(r,a);return l.position.y=o,e.add(l),l.receiveShadow=!0,l},n=(r,a)=>t?[[-r,-a],[r,-a],[r,a],[-r,a]]:Array.from({length:64},(o,l)=>{let c=l/64*Math.PI*2;return[Math.cos(c)*r,Math.sin(c)*r]});return{add:i,wall:(r,a,o,l,c)=>{let h=ad(n(r,a),l,o),u=h.toNonIndexed();h.dispose(),t&&u.computeVertexNormals();let d=i(u,c);return e.updateMatrixWorld(!0),Ii(u,d.matrixWorld),d.userData.lampSurface=!0,d},rim:(r,a,o,l,c,h)=>i(bn(n(r,a),[n(o,l)],c),h),base:(r,a,o,l)=>{let c=i(bn(n(r,a),null,o),l);return c.userData.lampSurface=!0,c}}}spaWaterMaterial(e){let{wt:t}=this.parts;return this.spaMat=new je({vertexShader:LM,fragmentShader:IM,transparent:!0,depthWrite:!1,side:Ke,uniforms:{uTime:this.uni.uTime,uNight:{value:Math.max(this.night,this.sunset*.25)},uLightAmt:{value:(this.lightAmt||0)*.3},uOpacity:{value:e},uTint:{value:Qs(t.shallow)},uDeep:{value:Qs(t.deep)},uSkyTop:this.spaSky.top,uSkyHor:this.spaSky.hor,uSunDir:this.skyU.uSunDir,uSunCol:this.skyU.uSunCol,uLight:{value:new oe(1,.82,.58)}}})}spaBubbles(e,t,i,n){let{wt:r}=this.parts;return[[-.36,-.3],[.38,.22],[-.05,.42]].map(([a,o])=>{let l=new be(new zi(Math.min(t,i)*.22,24),ys("foam",this.uni,Math.max(this.night,this.sunset*.25)*.15,r.shallow));return l.rotation.x=-Math.PI/2,l.position.set(a*t,n,o*i),l.renderOrder=7,l.userData.noAO=!0,l.visible=this.waterOn,l.userData.nightScale=.15,e.add(l),l})}makeInsideSpa(e){let t=this.state,i=this.spaInside(),n=t.depth,{floorM:r,wallM:a,wy:o}=this.parts,l=t.spaShape==="square",c=i.size/2,h=i.depth/2,u=i.side.axis==="x",d=u?c:h,f=u?h:c,[m,_]=Ri(i.side,i.center,h+i.margin),g=new rt;g.position.set(m,0,_);let p=this.spaKit(g,l),M=o-.01,v=Math.max(-n+.06,o-.86),x=Math.max(v+.2,o-.45),b=d-.16,w=f-.16,T=b-.32,y=w-.32;p.wall(d,f,-n,M,a),p.rim(d,f,b,w,M,this.spaStone()),p.wall(b,w,v,M,a),p.rim(b,w,T,y,x,r),p.wall(T,y,v,x,a),p.base(T,y,v,r);let S=this.spaBubbles(g,b,w,o+.012);return this.spaWater=null,this.spaMat=null,this.spaLight=new Hi("#ffd9a3",(this.lightAmt||0)*2,4,1.8),this.spaLight.position.y=o-.25,g.add(this.spaLight),{group:g,flows:S,rank:0,y:M,anchor:[m,_],value:i.v}}make_spa(e){let t=this.state;if(!t.spa)return null;if(this.spaMountOf(t)==="inside")return this.spaInside()?this.makeInsideSpa(e):null;let{floorM:i,wallM:n}=this.parts,r=this.spaMountOf(t)==="builtin",a=t.spaShape==="square",{a:o,b:l}=this.spaHalf(t),c=ph(this.bb,e,this.spaOptions(t)),h=new rt;h.position.set(c.x,0,c.z);let u=this.spaKit(h,a),d=this.spaStone(),f=o-.2,m=l-.2,_;if(r){let M=o-.18,v=l-.18,x=M-.36,b=v-.36;u.rim(o,l,M,v,.016,d),u.wall(o,l,0,.016,d),u.wall(M,v,-.86,0,n),u.rim(M,v,x,b,-.46,i),u.wall(x,b,-.86,-.46,n),u.base(x,b,-.86,i),_=-.07}else u.wall(o,l,0,.5,d).castShadow=!0,u.rim(o+.02,l+.02,o-.22,l-.22,.5+.001,d),u.base(f,m,.5-.62,i),u.wall(f,m,.5-.62,.5,n),_=.5-.1;let g=u.add(bn(a?[[-f,-m],[f,-m],[f,m],[-f,m]]:Array.from({length:64},(M,v)=>{let x=v/64*Math.PI*2;return[Math.cos(x)*f,Math.sin(x)*f]}),null,_),this.spaWaterMaterial(.9));g.renderOrder=6,g.visible=this.waterOn,this.spaWater=g;let p=this.spaBubbles(h,f,m,_+.008);return this.spaLight=new Hi("#ffd9a3",(this.lightAmt||0)*3,6,1.8),this.spaLight.position.y=_-.3,h.add(this.spaLight),{group:h,flows:p,rank:0,y:r?0:.5,anchor:[c.x,c.z],value:c}}edgeItem(e,t,i,n,r){let a=this.state;if(!a[e]||!Xn(a))return null;let o=t||i,l=fh(this.pts,o.x,o.z,{L:a.length,W:a.width,infinity:this.parts.infinity}),c=a.grate?Tn+.14:0,h=t?-((o.x-l.x)*l.n[0]+(o.z-l.z)*l.n[1]):0,u=Mt(t&&t.b!==void 0?t.b:h>.05?h:n,Math.max(c,e==="cisne"?.2:0),r);return{...l,back:u}}chrome(){return this.cache.has("chrome")||this.cache.set("chrome",new Ft({color:"#dfe3e6",roughness:.16,metalness:1,side:Ke,envMapIntensity:1.4})),this.cache.get("chrome")}make_cisne(e){let t=this.state,i=t.shape==="L"?t.length/2-Math.max(1.6,t.length*.3):t.length/2,n=this.edgeItem("cisne",e,{x:i-.75,z:this.bb.maxZ},t.grate?Tn+.16:.28,1.8);if(this.waterMat&&this.waterMat.uniforms.uHitA.value.set(0,0,0),!n)return null;let{wt:r,wy:a}=this.parts,o=Nm({x:0,z:n.back,reach:n.back+1.04,wy:a,chrome:this.chrome(),uni:this.uni,night:Math.max(this.night,this.sunset*.25),tint:r.shallow});return o.group.position.set(n.x,0,n.z),o.group.rotation.y=Math.atan2(-n.n[0],-n.n[1]),o.flows.forEach(l=>{l.visible=this.waterOn}),this.waterMat.uniforms.uHitA.value.set(n.x+n.n[0]*1.04,n.z+n.n[1]*1.04,1),{group:o.group,flows:o.flows,rank:0,y:0,anchor:[n.x-n.n[0]*n.back,n.z-n.n[1]*n.back],value:{x:+n.x.toFixed(2),z:+n.z.toFixed(2),b:+n.back.toFixed(2)}}}make_cascada(e){let t=this.state,i=t.shape==="organic"?0:this.bb.minZ+Math.min(1.1,t.width*.28),n=this.edgeItem("cascada",e,{x:this.bb.minX,z:i},t.grate?Tn+.14:0,1.4);if(this.waterMat&&this.waterMat.uniforms.uHitB.value.set(0,0,0),!n)return null;let{wt:r,wy:a}=this.parts,o=Um({x:-n.back,z:0,reach:n.back+.56,wy:a,chrome:this.chrome(),uni:this.uni,night:Math.max(this.night,this.sunset*.25),tint:r.shallow});return o.group.position.set(n.x,0,n.z),o.group.rotation.y=Math.atan2(-n.n[1],n.n[0]),o.flows.forEach(l=>{l.visible=this.waterOn}),this.waterMat.uniforms.uHitB.value.set(n.x+n.n[0]*.58,n.z+n.n[1]*.58,.8),{group:o.group,flows:o.flows,rank:0,y:0,anchor:[n.x-n.n[0]*n.back,n.z-n.n[1]*n.back],value:{x:+n.x.toFixed(2),z:+n.z.toFixed(2),b:+n.back.toFixed(2)}}}loungerSpot(e){let t=this.state,i=this.env.deckRect(t.env||"casa",this.deckBox,this.parts.infinity),n=t.spa&&this.spaMountOf(t)!=="inside"?ph(this.bb,(t.pos||{}).spa,this.spaOptions(t)):null;return e0(this.bb,i,e,{infinity:this.parts.infinity,env:t.env||"casa",spa:n})}placeLoungers(e){!this.deckBox||!this.parts||this.env.placeSet(this.loungerSpot(e||(this.state.pos||{}).loungers))}draggables(){let e=Object.values(this.items||{}).map(t=>({id:t.id,object:t.group,water:t.flows,rank:t.rank,y:t.y,anchor:t.anchor}));if((this.poolLights||[]).forEach((t,i)=>{t.at&&e.push({id:`lamp:${i}`,object:t.group,water:[t.halo],rank:0,y:-t.at.d,anchor:[t.at.x,t.at.z]})}),this.state&&this.state.loungers&&this.env.setRoot.children.length){let t=this.env.setRoot;e.push({id:"loungers",object:t,rank:0,y:0,anchor:[t.position.x,t.position.z]})}return e}dragTo(e,t,i){if(e.startsWith("lamp:")){let h=+e.slice(5),u=this.lampList().map(f=>({x:+f.x.toFixed(2),z:+f.z.toFixed(2),d:+f.d.toFixed(2),nx:+f.nx.toFixed(2),ny:+(f.ny||0).toFixed(2),nz:+f.nz.toFixed(2)})),d=this.surfaceAt(this.drag.ray);return!u[h]||!d?null:(u[h]=d,this.live={...this.live||{},lamps:u},this.placeLamps(),this.markLive(),this.dirty(),u)}if(e==="loungers"){let h=this.loungerSpot({x:t,z:i});return this.env.placeSet(h),this.dirty(),{x:h.x,z:h.z}}let n={x:t,z:i},[r,a]=e.split(":"),o=+a||0;if(r==="annex"||e==="stairs"&&this.niche){let h,u;if(r==="annex"){let f=(this.state.annex||[]).map(m=>({...m}));if(!f[o])return null;f[o].x=+t.toFixed(2),f[o].z=+i.toFixed(2),h={annex:f},u=f}else u={x:+t.toFixed(2),z:+i.toFixed(2)},h={pos:{...this.state.pos||{},stairs:u}};let d=performance.now();return d-(this.lastRebuild||0)>110&&(this.lastRebuild=d,this.update({...this.state,...h})),u}let l=this.state;if(r==="playa"||e==="stairs"||e==="spa"&&this.spaMountOf(l)==="inside"){let h=Io(l.shape,l.length,l.width),u=this.layouts(),d=r==="playa"?u.playas.find(_=>_.i===o):e==="spa"?u.spa:u.stairs;if(!d)return null;let f=r==="playa"?d.len:e==="spa"?d.size:d.sw;n=Qm(h,t,i,_=>Math.min(f,_.hi-_.lo));let m=n;if(r==="playa"){let _=this.shelfList().map(g=>({...g}));_[o]={..._[o],...n},this.live={...this.live||{},playas:_},m=_}else this.live={...this.live||{},[e]:n};return this.buildWallItems(),this.placeLamps(),this.markLive(),this.dirty(),m}this.live={...this.live||{},[e]:n};let c=this.buildItem(e,n);return e==="spa"&&c&&this.spaMountOf(l)==="builtin"&&(c.group.position.y=.9,this.buildDeck(null)),e==="spa"&&c&&this.env.placeSet(this.loungerSpot((l.pos||{}).loungers)),this.markLive(),this.dirty(),c&&c.value}redraw(){this.changed=!0}claddingMaterial(e){let{type:t,color:i}=$i(e,"walls"),n=`om:${t.id}:${i.id}`;if(!this.cache.has(n)){let r=this.tex(`f:${t.id}:${i.id}`,()=>ld(t.id,i,this.aniso));this.cache.set(n,this.matFrom(r,{envMapIntensity:.55}))}return this.cache.get(n)}buildInfinity(e,t,i,n){let r=this.poolGroup,a=e.over,o=new Ft({color:"#b6b2a8",roughness:.96,side:Ke}),l=(f,m,_=!0)=>{let g=new be(f,m);return g.castShadow=_,g.receiveShadow=!0,r.add(g),g};l(pi(a,0,.2,-.034,-.036),n,!1),l(pi(a,.2,.2,-.036,-1.24),n),l(pi(a,.2,.84,-1.24,-1.24),n,!1),l(pi(a,.84,.84,-1.24,-.93),n),l(pi(a,.84,.99,-.93,-.93),n),l(pi(a,.99,.99,-.93,-1.8),o),l(pi(e.land,0,0,0,-.036),i,!1);let[c,h]=a,u=a[a.length-1];[[c,[c[0]-h[0],0]],[u,[0,1]]].forEach(([f],m)=>{let _=new Et(m?.99:.14,.9,m?.14:.99),g=l(_,n);m?g.position.set(f[0]+.5,-1.38,f[1]+.07):g.position.set(f[0]-.07,-1.38,f[1]-.5),g.updateMatrixWorld(),Ii(_,g.matrixWorld)}),[[[u[0]+.11,u[1]+.07],[.22,.14]],[[c[0]-.07,c[1]-.11],[.14,.22]]].forEach(([[f,m],[_,g]])=>{let p=new Et(_,1.8,g),M=l(p,n);M.position.set(f,-.904,m),M.updateMatrixWorld(),Ii(p,M.matrixWorld)});let d=f=>ys(f,this.uni,this.night,t.shallow);[[pi(a,.2,.83,-1.13,-1.13),"channel",6],[dd(a,.204,.29,-.028,-1.13),"fall",7],[pi(a,.21,.54,-1.118,-1.118),"splash",8],[dd(a,.31,.35,-.9,-1.125,3),"mist",9]].forEach(([f,m,_])=>{let g=l(f,d(m),!1);g.userData.noAO=!0,g.renderOrder=_,this.flows.push(g)})}setWater(e){this.waterOn=e,this.water&&(this.water.visible=e),this.spaWater&&(this.spaWater.visible=e),this.flows&&this.flows.forEach(t=>{t.visible=e}),this.uni.uWY.value=e?this.waterY:-100,this.dirty()}setLightColor(e){let t=new oe(e[0],e[1],e[2]);this.lampU.uLampColor.value.copy(t),this.lampTint=t.clone().lerp(new oe(1,1,1),.5),this.spaLight&&this.spaLight.color.copy(t),this.waterMat&&this.waterMat.uniforms.uLight.value.copy(t),this.spaMat&&this.spaMat.uniforms.uLight.value.copy(t),this.updateLightsAmount()}setView(e,t){let i=this.fitInfo||{size:9,L:9,W:4},n=i.size,r=i.L,a=i.W,o,l;if(e==="front")o=[0,2.3,a/2+n*1.05+3],l=[0,.3,0];else if(e==="top")o=[.01,n*1.55+6,.01],l=[0,0,0];else if(e==="water")o=[-r/2-.5,.85,a/2+.95],l=[r*.15,-.45,-a*.18];else if(e==="house")o=[r*.2,2,this.deckBox?this.deckBox.z1+4+n*.25:14],l=[r*.05,1.5,this.deckBox?this.deckBox.z0:-6];else{let c=this.state&&this.state.spa?1.3:0;o=[n*.58+3.1+c,n*.27+2.7+c*.4,n*.56+a*.5+3.5+c],l=[-.3+c,-.45,-.7],e="aerial"}if(this.state&&this.state.env==="montana"?e==="aerial"?(o=[n*.42+3.6,2.5+n*.12,a/2+n*.5+4.6],l=[-1.1,.35,-1]):e==="front"?(o=[.8,2.1,a/2+n*.65+4.2],l=[-.3,.55,-1.2]):e==="house"&&(o=[r/2+5.2+n*.28,.75,a/2+2.6],l=[-r/2,.75,-.9]):this.state&&Ti(this.state)&&(e==="aerial"?(o=[o[0]+2.4,o[1]+.5,o[2]-.8],l=[.4,-.8,-.8]):e==="house"&&(o=[r/2+7.2,2.1,a/2+3.4],l=[-r*.2,-.45,-.8])),this.currentView=e,this.controls.maxDistance=Math.max(30,n*4),t){this.camera.position.set(...o),this.controls.target.set(...l),this.controls.update();return}this.userMoved=!0,this.tween={t0:performance.now(),dur:1100,p0:this.camera.position.clone(),t0v:this.controls.target.clone(),p1:new C(...o),t1:new C(...l)}}resize(){let e=this.host.clientWidth||800,t=this.host.clientHeight||500;if(this.renderer.setSize(e,t,!1),this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.camera.aspect=e/t,this.camera.fov=e/t<.9?56:e/t<1.25?48:40,this.camera.updateProjectionMatrix(),this.water){let i=this.lite?.4:.85;this.water.getRenderTarget().setSize(Math.round(e*i),Math.round(t*i))}this.dirty(),this.composer&&(this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.composer.setSize(e,t))}start(){this.running||this.disposed||(this.running=!0,this.last=performance.now(),requestAnimationFrame(this.loop))}stop(){this.running=!1}loop(e){if(!this.running)return;if(this.cached&&!this.wasMoving&&e-this.last<30){requestAnimationFrame(this.loop);return}let t=(e-this.last)/1e3,i=Math.min(.05,t);this.last=e,this.composer&&this.assetsDone&&t<1&&(this.slow=(this.slow||0)*.9+t*.1,this.frames=(this.frames||0)+1,this.frames>40&&this.slow>.04&&(this.frames=0,this.ao.enabled?this.ao.enabled=!1:this.goLite()));let n=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;this.time+=i*(n?.3:1),this.uni.uTime.value=this.time;let r=(h,u)=>h+Math.sign(u-h)*Math.min(Math.abs(u-h),Math.min(.3,t)/1.3);if((Math.abs(this.night-this.nightTarget)>.001||Math.abs(this.sunset-this.sunsetTarget)>.001)&&(this.night=r(this.night,this.nightTarget),this.sunset=r(this.sunset,this.sunsetTarget),this.applyTime()),this.env.tick(this.time),this.shift&&this.lightsOn){let h=this.time*.08%1,u=new oe().setHSL(h,.9,.55);this.setLightColor([u.r,u.g,u.b]),this.cached&&Math.max(this.night,this.sunset)>.01&&e-(this.lastShift||0)>700&&(this.lastShift=e,this.changed=!0,this.reflDirty=!0)}if(this.tween){let h=Math.min(1,(e-this.tween.t0)/this.tween.dur),u=RM(h);this.camera.position.lerpVectors(this.tween.p0,this.tween.p1,u),this.controls.target.lerpVectors(this.tween.t0v,this.tween.t1,u),h>=1&&(this.tween=null)}this.controls.update();let a=this.camera.matrixWorld.elements,o=this.prevCam||(this.prevCam=new Float32Array(16)),l=0;for(let h=0;h<16;h++)l+=Math.abs(a[h]-o[h]),o[h]=a[h];this.camera.updateMatrixWorld(),l>.0015&&(this.movedAt=e,this.reflDirty=!0);let c=e-(this.movedAt||0)<220;this.wasMoving&&!c&&(this.changed=!0,this.reflDirty=!0),this.wasMoving=c,this.render(c),this.firstDone||(this.firstDone=!0,this.onFirst&&this.onFirst()),requestAnimationFrame(this.loop)}snapshot(){return this.dirty(),this.render(!1),this.renderer.domElement}dispose(){this.disposed=!0,this.running=!1,this.ro.disconnect(),this.drag.dispose(),this.controls.dispose(),clearTimeout(this.envTimer),this.disposeGroup(this.poolGroup),this.env.dispose(),this.composer&&this.composer.dispose(),this.cached&&this.cached.dispose(),this.renderer.dispose(),this.renderer.domElement.parentNode&&this.renderer.domElement.parentNode.removeChild(this.renderer.domElement)}};var Uo=()=>window.AQ_LANG==="en"?"en":"es",H=(s,e)=>Uo()==="en"?e:s,Tt=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;"),bt=(s,e=0)=>new Intl.NumberFormat(Uo()==="en"?"en-US":"es-CO",{maximumFractionDigits:e,minimumFractionDigits:e}).format(s),Lt={close:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',bulb:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4a5.5 5.5 0 0 0-3.2 10c.5.4.8 1 .8 1.6v.9h4.8v-.9c0-.6.3-1.2.8-1.6A5.5 5.5 0 0 0 12 4z"/><path d="M9.6 19h4.8M10.6 21.5h2.8"/></svg>',sun:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',dusk:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M7 16a5 5 0 0 1 10 0"/><path d="M3 16h18M6 20h12M12 5v3M5 9l1.8 1.8M19 9l-1.8 1.8"/></svg>',moon:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/></svg>',rotate:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v4h-4"/></svg>',cam:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l1.5-2h7L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',link:'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',wa:'<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.29-1.39a9.9 9.9 0 0 0 4.75 1.21h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2zm0 18.15a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.13.82.84-3.05-.2-.31a8.2 8.2 0 0 1-1.26-4.37c0-4.54 3.7-8.24 8.25-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.55-3.7 8.24-8.25 8.24zm4.52-6.17c-.25-.12-1.47-.72-1.7-.8-.23-.08-.4-.12-.56.13-.17.25-.64.8-.79.96-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.48-1.39-1.73-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.42.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43-.14-.01-.31-.01-.48-.01-.17 0-.43.06-.66.31-.23.25-.86.84-.86 2.04 0 1.2.88 2.36 1 2.53.12.17 1.73 2.64 4.2 3.7.59.25 1.04.4 1.4.51.59.19 1.12.16 1.55.1.47-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.16-.48-.28z"/></svg>',arrow:'<svg width="16" height="10" viewBox="0 0 16 10" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M1 5h14M10 1l4 4-4 4"/></svg>',back:'<svg width="16" height="10" viewBox="0 0 16 10" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M15 5H1M6 1L2 5l4 4"/></svg>',expand:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg>',shrink:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10h-6V4M4 14h6v6M14 10l7-7M10 14l-7 7"/></svg>',full:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',panel:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M14.5 4.5v15"/></svg>',drop:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c3 4 6 6.8 6 10.5a6 6 0 0 1-12 0C6 9.8 9 7 12 3z"/></svg>',dropoff:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c3 4 6 6.8 6 10.5a6 6 0 0 1-12 0C6 9.8 9 7 12 3z"/><path d="M3.5 3.5l17 17"/></svg>',reset:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>'},DM={rect:'<svg viewBox="0 0 44 28"><rect x="4" y="5" width="36" height="18" rx="1.5"/></svg>',rounded:'<svg viewBox="0 0 44 28"><rect x="4" y="5" width="36" height="18" rx="7"/></svg>',L:'<svg viewBox="0 0 44 28"><path d="M4 5h36v10H27v8H4z"/></svg>',organic:'<svg viewBox="0 0 44 28"><path d="M5 12C6 5 14 4 20 7s11-4 17 0 4 10-1 14-9 0-14 1-16 3-17-4z"/></svg>'},NM=[{id:"aerial",es:"Vista a\xE9rea",en:"Aerial view",ic:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M12 3l9 5-9 5-9-5z"/><path d="M3 12l9 5 9-5M3 16l9 5 9-5"/></svg>'},{id:"front",es:"Vista frontal",en:"Front view",ic:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 17h18M5 17V9l7-4 7 4v8"/></svg>'},{id:"top",es:"Planta",en:"Top view",ic:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3.5" y="5.5" width="17" height="13" rx="1.5"/><rect x="7" y="9" width="10" height="6" rx="1"/></svg>'},{id:"water",es:"A ras del agua",en:"Water level",ic:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 13c2 0 2-2 4.5-2S10 13 12 13s2.5-2 4.5-2S19 13 21 13"/><path d="M3 18c2 0 2-2 4.5-2S10 18 12 18s2.5-2 4.5-2S19 18 21 18"/><circle cx="12" cy="6" r="2"/></svg>'},{id:"house",es:"Desde la terraza",en:"From the terrace",ic:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M4 11l8-6 8 6v8H4z"/><path d="M10 19v-5h4v5"/></svg>'}],ea=[{id:"estilo",es:"Estilo",en:"Style"},{id:"forma",es:"Forma",en:"Shape"},{id:"acabado",es:"Revestimiento",en:"Finish"},{id:"entorno",es:"Borde y terraza",en:"Coping & deck"},{id:"agua",es:"Agua y luz",en:"Water & light"},{id:"extras",es:"Extras",en:"Extras"},{id:"resumen",es:"Resumen",en:"Summary"}],Mh=class{constructor(){this.state=Qc(),this.target="all",this.fam="all",this.waterOn=!0,this.step=0,this.lamp=0,this.shelf=0,this.ax=0,this.scene=null,this.rootEl=null,this.pending=!1,this.openState=!1,this.autoRotate=!1,this.wide=!1,this.noPanel=!1,this.build()}build(){let e=this.rootEl=document.createElement("div");e.id="cfg",e.className="cfg",e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),e.setAttribute("aria-label","Configurador de piscinas"),e.setAttribute("aria-hidden","true"),e.innerHTML=`
      <div class="cfg-stage">
        <div class="cfg-canvas" data-canvas></div>
        <div class="cfg-loading" data-loading><div class="cfg-drop"></div><p data-i>Preparando tu piscina\u2026</p></div>
        <div class="cfg-top">
          <button type="button" class="cfg-btn cfg-back" data-act="close">${Lt.back}<span data-lbl="close">Volver</span></button>
          <p class="cfg-title"><span data-lbl="title">Dise\xF1a tu piscina</span></p>
          <div class="cfg-top-r"><button type="button" class="cfg-ico" data-act="full" data-lbl-t="full">${Lt.full}</button><button type="button" class="cfg-ico" data-act="theme" aria-label="Fondo claro / oscuro" title="Fondo claro / oscuro">${Lt.bulb}</button><button type="button" class="cfg-ico" data-act="close" aria-label="Cerrar">${Lt.close}</button></div>
        </div>
        <div class="cfg-envs" data-envs role="group"></div>
        <div class="cfg-tools" data-tools role="toolbar"></div>
        <p class="cfg-hint" data-hint></p>
        <div class="cfg-fallback" data-fallback hidden></div>
      </div>
      <aside class="cfg-panel">
        <nav class="cfg-steps" data-steps aria-label="Pasos"></nav>
        <div class="cfg-body" data-body></div>
        <div class="cfg-foot" data-foot></div>
      </aside>`,document.body.appendChild(e),this.q=n=>e.querySelector(n),e.addEventListener("click",n=>this.onClick(n)),e.addEventListener("input",n=>this.onInput(n)),document.addEventListener("keydown",n=>{this.openState&&n.key==="Escape"&&!document.querySelector('#advisor-modal[aria-hidden="false"]')&&!document.querySelector('#cookie-modal[aria-hidden="false"]')&&(n.stopImmediatePropagation(),this.close())},!0),document.fullscreenEnabled||document.webkitFullscreenEnabled||(e.querySelector('[data-act="full"]').hidden=!0);let i=()=>{this.syncWide()};document.addEventListener("fullscreenchange",i),document.addEventListener("webkitfullscreenchange",i),document.addEventListener("aq:lang",()=>{this.openState&&this.renderAll()}),document.addEventListener("visibilitychange",()=>{this.scene&&(document.hidden?this.scene.stop():this.openState&&this.scene.start())})}open(e={}){e.state&&(this.state=Im(e.state)),this.lastFocus=document.activeElement,this.rootEl.classList.add("open"),this.rootEl.setAttribute("aria-hidden","false"),this.openState=!0,document.documentElement.classList.add("modal-open","cfg-open"),this.wide=!1,this.noPanel=!1,this.syncWide(),this.renderAll();let t=()=>{this.q("[data-loading]").classList.add("off"),this.showHint()};this.scene?(this.scene.setTime(this.timeMode(),!0),this.scene.update(this.state),this.scene.start(),this.updateStats(),t()):setTimeout(()=>{try{this.scene=new vh(this.q("[data-canvas]")),this.scene.onInteract=()=>this.hideHint(),this.scene.onMove=(a,o)=>{a.startsWith("lamp:")?(this.lamp=+a.slice(5),this.set({lamps:o,_keepPreset:!0})):a.startsWith("playa:")?(this.shelf=+a.slice(6),this.set({playas:o,_keepPreset:!0})):a.startsWith("annex:")?(this.ax=+a.slice(6),this.set({annex:o,_keepPreset:!0})):this.set({pos:{...this.state.pos,[a]:o},_keepPreset:!0})},this.scene.setTime(this.timeMode(),!0);let i=!1,n=!1,r=()=>{i&&n&&setTimeout(t,450)};this.scene.onFirst=()=>{i=!0,r()},this.scene.onAssets=()=>{n=!0,r()},this.scene.update(this.state),this.scene.start(),this.updateStats(),this.renderLabels(),setTimeout(t,9e3)}catch(i){console.error(i),this.showFallback()}},80),setTimeout(()=>{let i=this.q('.cfg-ico[data-act="close"]');i&&i.focus()},80)}close(){this.exitFull(),this.openState=!1,this.rootEl.classList.remove("open"),this.rootEl.setAttribute("aria-hidden","true"),document.documentElement.classList.remove("cfg-open"),document.querySelector('#catalog.open, #modal.open, #cookie-modal[aria-hidden="false"]')||document.documentElement.classList.remove("modal-open"),this.scene&&this.scene.stop(),this.lastFocus&&this.lastFocus.focus&&this.lastFocus.focus({preventScroll:!0})}isFull(){return!!(document.fullscreenElement||document.webkitFullscreenElement)}exitFull(){if(this.isFull())try{(document.exitFullscreen||document.webkitExitFullscreen).call(document)}catch{}}syncWide(){let e=this.isFull(),t=!1;this.rootEl.classList.toggle("wide",t),this.rootEl.classList.toggle("no-panel",t&&this.noPanel);let i=(n,r,a)=>{let o=this.rootEl.querySelector(`[data-lbl-t="${n}"]`);o&&(o.setAttribute("aria-label",r),o.title=r,a!==void 0&&(o.innerHTML=a),o.classList.toggle("on",n==="wide"?t:n==="full"?e:t&&!this.noPanel))};i("wide",t?H("Vista normal","Normal view"):H("Ampliar la vista 3D","Enlarge the 3D view"),t?Lt.shrink:Lt.expand),i("full",e?H("Salir de pantalla completa","Exit full screen"):H("Pantalla completa","Full screen")),i("panel",this.noPanel?H("Mostrar opciones","Show options"):H("Ocultar opciones","Hide options")),this.scene&&setTimeout(()=>this.scene.resize(),380)}toggleFull(){if(this.isFull()){this.exitFull();return}let e=this.rootEl,t=e.requestFullscreen||e.webkitRequestFullscreen;if(t)try{let i=t.call(e);i&&i.catch&&i.catch(()=>{})}catch{}this.syncWide()}showFallback(){let e=this.q("[data-fallback]");this.q("[data-loading]").classList.add("off"),e.hidden=!1,e.innerHTML=`<div><h3>${H("Tu navegador no pudo mostrar el 3D","Your browser could not show the 3D view")}</h3><p>${H("Prueba abrir la p\xE1gina en Chrome, Edge o Safari actualizados, o habla con un asesor y te ayudamos a dise\xF1arla.","Try opening the page in an up-to-date Chrome, Edge or Safari, or talk to an advisor and we will help you design it.")}</p><button type="button" class="cfg-btn cfg-primary" data-act="advisor">${Lt.wa}<span>${H("Hablar con un asesor","Talk to an advisor")}</span></button></div>`}set(e,{rebuild:t=!0,panel:i=!0}={}){this.state={...this.state,...e},e.preset===void 0&&!e._keepPreset&&(this.state.preset=null),delete this.state._keepPreset;let n=this.state;n.stairsWidth=Math.min(n.stairsWidth,Math.max(.8,n.width-.1)),t&&this.scene&&(this.pending||(this.pending=!0,requestAnimationFrame(()=>{this.pending=!1,this.scene.update(this.state)}))),this.updateStats(),i&&this.renderBody(),this.saveLocal()}metrics(){let e=this.state,t=Mo(e.shape,e.length,e.width),i=_m(t),n=rd(t),r=Ti(e)?[]:e.annex||[],a=r.reduce((l,c)=>l+(c.w||2.4)*(c.l||2.2),0),o=r.reduce((l,c)=>l+(c.w||2.4)*(c.l||2.2)*Math.min(c.depth||.6,e.depth),0);return{area:i+a,per:n,vol:(i*e.depth+o)*.93,surface:i+a+n*e.depth}}saveLocal(){try{sessionStorage.setItem("aq-cfg",JSON.stringify(this.state))}catch{}}encode(){try{return btoa(unescape(encodeURIComponent(JSON.stringify(this.state)))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}catch{return""}}link(){return`${location.origin}${location.pathname}?diseno=${this.encode()}`}posWithout(e){let t={...this.state.pos||{}};return delete t[e],t}onClick(e){let t=e.target.closest("[data-act]");if(!t)return;let i=t.dataset.act,n=t.dataset.val,r=this.state;switch(i){case"close":this.close();break;case"full":this.toggleFull();break;case"theme":{let a=document.getElementById("theme-toggle");a&&a.click();break}case"step":this.step=+n,this.renderAll(),this.q("[data-body]").scrollTop=0;break;case"next":this.step=Math.min(ea.length-1,this.step+1),this.renderAll(),this.q("[data-body]").scrollTop=0;break;case"prev":this.step=Math.max(0,this.step-1),this.renderAll(),this.q("[data-body]").scrollTop=0;break;case"preset":{let a=Zr.find(o=>o.id===n);a&&(this.target="all",this.set({...a.s,finish:[...a.s.finish],finishWalls:[...a.s.finish],finishStairs:[...a.s.finish],pos:{},playaLen:16,playaAlto:0,spaL:2.3,spaW:2.3,playas:null,annex:[],lamps:null,preset:a.id},{panel:!0}),this.renderEnvs());break}case"shape":this.set({shape:n});break;case"ftype":{this.fam="all";let a=Zs.find(o=>o.id===n);this.set(this.finishPatch([a.id,a.colors[0].id]));break}case"fcolor":this.set(this.finishPatch([this.finishOf(this.target)[0],n]));break;case"target":this.target=n,this.renderBody();break;case"fam":this.fam=n,this.renderBody();break;case"stairsmat":this.target="stairs",this.step=ea.findIndex(a=>a.id==="acabado"),this.renderAll(),this.q("[data-body]").scrollTop=0;break;case"sEnd":this.set({stairsEnd:n,pos:this.posWithout("stairs")});break;case"sPos":this.set({stairsPos:n,pos:this.posWithout("stairs")});break;case"spaShape":this.set({spaShape:n,_keepPreset:!0});break;case"spaMount":this.set({spaMount:n,pos:this.posWithout("spa"),infinity:n==="inside"?r.infinity:!1,_keepPreset:!0});break;case"resetpos":this.set({pos:{},playaLen:16,playas:null,_keepPreset:!0});break;case"shelfsel":this.shelf=+n,this.renderBody();break;case"shelfadd":this.addShelf();break;case"shelfdel":{let a=this.shelvesNow();a.length>1&&(a.splice(this.shelf,1),this.shelf=0,this.set({playas:a,_keepPreset:!0}));break}case"axsel":this.ax=+n,this.renderBody();break;case"axadd":this.addAnnex();break;case"axdel":{let a=(r.annex||[]).slice();a.splice(this.ax,1),this.ax=0,this.set({annex:a,_keepPreset:!0});break}case"axdiv":{let a=this.annexNow();a[this.ax]&&(a[this.ax].divider=a[this.ax].divider===!1,this.set({annex:a,_keepPreset:!0}));break}case"lampsel":this.lamp=+n,this.renderBody(),this.scene&&this.scene.showLamp(this.lamp);break;case"lampadd":this.addLamp();break;case"lampdel":{let a=this.lampsNow();a.length>1&&(a.splice(this.lamp,1),this.lamp=Math.max(0,this.lamp-1),this.set({lamps:a,_keepPreset:!0}));break}case"lampsame":{let a=this.lampsNow(),o=a[this.lamp].d;this.set({lamps:a.map(l=>({...l,d:o})),_keepPreset:!0});break}case"lampauto":this.lamp=0,this.set({lamps:null,_keepPreset:!0});break;case"coping":this.set({coping:n});break;case"deck":this.set({deck:n});break;case"water":this.set({water:n});break;case"lights":this.set({lights:n});break;case"dec":case"inc":{let a=t.dataset.k,o=this.rangeDef(a),l=Math.min(o.max,Math.max(o.min,+(this.val(a)+(i==="inc"?o.step:-o.step)).toFixed(2)));this.setVal(a,l),this.syncRange(a);break}case"view":this.scene&&this.scene.setView(n),this.markView(n);break;case"toggle":n==="night"?(this.set({night:!r.night,dusk:!1,_keepPreset:!0},{rebuild:!1}),this.scene&&this.scene.setTime(this.timeMode()),this.renderTools()):n==="infinity"?this.set(Ti(r)?{infinity:!1}:{infinity:!0,spa:r.spa&&r.spaMount==="inside"}):n==="grate"?this.set({grate:!r.grate}):n==="spa"?this.set({spa:!r.spa,infinity:!r.spa&&r.spaMount!=="inside"?!1:r.infinity}):this.set({[n]:!r[n]});break;case"time":{let a=this.timeMode()==="day"?"dusk":this.timeMode()==="dusk"?"night":"day";this.set({night:a==="night",dusk:a==="dusk",_keepPreset:!0},{rebuild:!1}),this.scene&&this.scene.setTime(a),this.renderTools();break}case"env":this.set({env:n,_keepPreset:!0}),this.renderEnvs();break;case"water-toggle":this.waterOn=!this.waterOn,this.scene&&this.scene.setWater(this.waterOn),this.renderTools(),ea[this.step].id==="agua"&&this.renderBody();break;case"rotate":this.autoRotate=!this.autoRotate,this.scene&&(this.scene.controls.autoRotate=this.autoRotate),this.renderTools();break;case"shot":this.capture();break;case"copy":this.copyLink(t);break;case"reset":this.state=Qc(),this.target="all",this.fam="all",this.waterOn=!0,this.scene&&this.scene.setWater(!0),this.scene&&this.scene.setTime("day",!0),this.scene&&(this.scene.userMoved=!1),this.step=0,this.renderAll(),this.scene&&this.scene.update(this.state),this.updateStats();break;case"quote":this.quote();break;case"advisor":window.AQAdvisors&&window.AQAdvisors.open({text:H("Hola, quisiera dise\xF1ar una piscina con AquaBruma.","Hi, I would like to design a pool with AquaBruma.")});break}}onInput(e){let t=e.target.closest("input[type=range][data-k]");if(!t)return;let i=t.dataset.k;this.setVal(i,+t.value),this.syncRange(i,!0)}lampsNow(){let e=this.state.lamps||(this.scene?this.scene.lampList():[]),t=Math.max(.2,this.state.depth-.14);return e.map(i=>({x:+i.x.toFixed(2),z:+i.z.toFixed(2),d:+Math.max(.12,Math.min(t,i.d)).toFixed(2),...i.nx!==void 0?{nx:i.nx,ny:i.ny||0,nz:i.nz}:{}}))}addLamp(){let e=this.lampsNow();if(!this.scene||e.length>=qn)return;let t=Mo(this.state.shape,this.state.length,this.state.width),i=e[this.lamp]?e[this.lamp].d:.7,n=null;for(let r=0;r<t.length;r++){let a=t[r],o=t[(r+1)%t.length],l=Math.max(1,Math.round(Math.hypot(o[0]-a[0],o[1]-a[1])/.5));for(let c=0;c<l;c++){let h=this.scene.lampSpot(a[0]+(o[0]-a[0])*(c+.5)/l,a[1]+(o[1]-a[1])*(c+.5)/l,i),u=Math.min(...e.map(d=>Math.hypot(d.x-h.x,d.z-h.z)));(!n||u>n.near)&&(n={near:u,spot:h})}}e.push(n.spot),this.lamp=e.length-1,this.set({lamps:e,_keepPreset:!0}),setTimeout(()=>{this.scene&&this.scene.showLamp(this.lamp)},120)}shelvesNow(){let e=this.state,t=(e.pos||{}).playa||{};return(e.playas||[{s:t.s||"near",c:t.c||0,len:e.playaLen>=16?0:e.playaLen,alto:e.playaAlto}]).map(i=>({...i}))}addShelf(){let e=this.shelvesNow();if(e.length>=No)return;let t=e.map(n=>n.s),i=["far","left","right","near"].find(n=>!t.includes(n))||"far";e.push({s:i,c:0,len:2.4,alto:e[this.shelf]?e[this.shelf].alto:0}),this.shelf=e.length-1,this.set({playas:e,_keepPreset:!0})}annexNow(){return(this.state.annex||[]).map(e=>({...e}))}addAnnex(){let e=this.annexNow(),t=this.state;if(e.length>=yh)return;let i=[[t.length/2,0],[0,-t.width/2],[-t.length/2,0],[0,t.width/2]],n=i.find(([r,a])=>!e.some(o=>Math.hypot(o.x-r,o.z-a)<1.5))||i[0];e.push({x:n[0],z:n[1],w:Math.min(2.6,t.width-.4),l:2.2,depth:.6,divider:!0}),this.ax=e.length-1,this.set({annex:e,_keepPreset:!0})}chips(e,t,i,n,r,a){return`<div class="cfg-lamps">${Array.from({length:e},(o,l)=>`<button type="button" class="${l===t?"on":""}" data-act="${i}" data-val="${l}" aria-pressed="${l===t}">${l+1}</button>`).join("")}<button type="button" class="add" data-act="${n}" ${e>=r?"disabled":""}>+ ${a}</button></div>`}shelvesPanel(){let e=this.shelvesNow();return this.shelf>=e.length&&(this.shelf=0),`<div class="cfg-sub"><h3 class="cfg-s">${H("Playas","Sun shelves")} \xB7 ${e.length}</h3>`+this.chips(e.length,this.shelf,"shelfsel","shelfadd",No,H("Agregar playa","Add shelf"))+this.range("playaLen",H(`Largo de la playa ${this.shelf+1}`,`Length of shelf ${this.shelf+1}`))+this.range("playaAlto",H("Altura de la playa (desde el fondo)","Shelf height (from the floor)"))+(e.length>1?`<button type="button" class="cfg-btn cfg-ghost" data-act="shelfdel"><span>${H(`Quitar la playa ${this.shelf+1}`,`Remove shelf ${this.shelf+1}`)}</span></button>`:"")+"</div>"}annexPanel(){let e=this.state,t=`<h3 class="cfg-s">${H("Piscinas combinadas","Combined pools")} \xB7 ${(e.annex||[]).length}</h3>`;if(Ti(e))return t+`<p class="cfg-note">${H("Con el borde Sin Fin no se pueden unir otras piscinas.","Other pools cannot be joined to an infinity edge.")}</p>`;let i=this.annexNow();this.ax>=i.length&&(this.ax=0);let n=i[this.ax];return t+`<p class="cfg-note">${H("Une otra piscina (por ejemplo una de ni\xF1os). Arr\xE1strala en la vista 3D para cambiarla de lado.","Join another pool (a kids pool, for instance). Drag it in the 3D view to move it.")}</p>`+this.chips(i.length,this.ax,"axsel","axadd",yh,H("Agregar piscina","Add pool"))+(n?this.range("axW",H("Ancho de la uni\xF3n","Joined width"))+this.range("axL",H("Largo hacia afuera","Length outwards"))+this.range("axD",H("Profundidad","Depth"))+`<button type="button" class="cfg-switch${n.divider!==!1?" on":""}" data-act="axdiv" role="switch" aria-checked="${n.divider!==!1}"><span><b>${H("Muro divisorio","Dividing wall")}</b><em>${H("Queda 1 cm bajo el agua.","Sits 1 cm under water.")}</em></span><i></i></button><button type="button" class="cfg-btn cfg-ghost" data-act="axdel"><span>${H(`Quitar la piscina ${this.ax+1}`,`Remove pool ${this.ax+1}`)}</span></button>`:"")}val(e){if(e==="playaLen"||e==="playaAlto"){let n=this.shelvesNow()[this.shelf]||{};return e==="playaLen"?+(n.len||this.state.length).toFixed(1):+(n.alto||this.state.depth-.34).toFixed(2)}if(e==="axW"||e==="axL"||e==="axD"){let n=(this.state.annex||[])[this.ax]||{};return e==="axW"?n.w||2.4:e==="axL"?n.l||2.2:n.depth||.6}if(e!=="lampDepth")return this.state[e];let t=this.lampsNow(),i=t[this.lamp]||t[0];return i?+(this.state.depth-i.d).toFixed(2):.7}setVal(e,t){if(e==="playaLen"||e==="playaAlto"){let n=this.shelvesNow();if(!n[this.shelf])return;n[this.shelf][e==="playaLen"?"len":"alto"]=t,this.set({playas:n,_keepPreset:!0},{panel:!1});return}if(e==="axW"||e==="axL"||e==="axD"){let n=this.annexNow();if(!n[this.ax])return;n[this.ax][e==="axW"?"w":e==="axL"?"l":"depth"]=t,this.set({annex:n,_keepPreset:!0},{panel:!1});return}if(e!=="lampDepth"){this.set({[e]:t},{panel:!1});return}let i=this.lampsNow();i[this.lamp]&&(i[this.lamp].d=+(this.state.depth-t).toFixed(2),this.set({lamps:i,_keepPreset:!0},{panel:!1}))}lampsPanel(){let e=this.lampsNow();return this.lamp>=e.length&&(this.lamp=0),`<h3 class="cfg-s">${H("Puntos de luz","Light points")} \xB7 ${e.length}</h3><p class="cfg-note">${H("Arrastra cada luz en la vista 3D y su\xE9ltala donde quieras: paredes, escalones, playa o fondo. \xABVer sin agua\xBB ayuda a ubicarlas y \xABVer de noche\xBB a verlas encendidas.","Drag each light in the 3D view and drop it anywhere: walls, steps, shelf or floor. Hide the water to place them and use the night view to see them lit.")}</p><div class="cfg-lamps">${e.map((t,i)=>`<button type="button" class="${i===this.lamp?"on":""}" data-act="lampsel" data-val="${i}" aria-pressed="${i===this.lamp}" aria-label="${H("Luz","Light")} ${i+1}">${i+1}</button>`).join("")}<button type="button" class="add" data-act="lampadd" ${e.length>=qn?"disabled":""}>+ ${H("Agregar","Add")}</button></div>`+this.range("lampDepth",H(`Altura de la luz ${this.lamp+1} (desde el fondo)`,`Height of light ${this.lamp+1} (from the floor)`))+`<div class="cfg-two"><button type="button" class="cfg-btn" data-act="lampsame"><span>${H("Igualar altura en todas","Same height for all")}</span></button><button type="button" class="cfg-btn" data-act="lampdel" ${e.length<=1?"disabled":""}><span>${H(`Quitar la luz ${this.lamp+1}`,`Remove light ${this.lamp+1}`)}</span></button></div>`+(this.state.lamps?`<button type="button" class="cfg-btn cfg-ghost" data-act="lampauto">${Lt.reset}<span>${H("Volver a la distribuci\xF3n autom\xE1tica","Restore automatic layout")}</span></button>`:"")}rangeDef(e){let t=UM[e];if(e==="lampDepth"){let i=this.state.depth;return{min:.14,max:+Math.max(.2,i-.15).toFixed(2),step:.05}}return e==="playaLen"?{...t,max:this.state.length}:e==="playaAlto"?{...t,max:+Math.max(.3,this.state.depth-.15).toFixed(2)}:e==="axD"?{...t,max:this.state.depth}:e==="stairsWidth"?{...t,max:Math.max(t.min+.1,Math.min(t.max,this.state.width-.1))}:t}fmt(e,t){return e==="lampDepth"||e==="playaAlto"||e==="axD"?`${bt(t,2)} m`:e==="stairsSteps"?`${t} ${t===1?H("pelda\xF1o","step"):H("pelda\xF1os","steps")}`:`${bt(t,1)} m`}syncRange(e,t){let i=this.rangeDef(e),n=this.val(e),r=this.rootEl.querySelector(`[data-out="${e}"]`);r&&(r.textContent=this.fmt(e,n));let a=this.rootEl.querySelector(`input[data-k="${e}"]`);a&&(t||(a.value=n),a.max=i.max,a.style.setProperty("--p",`${(n-i.min)/(i.max-i.min)*100}%`)),e==="width"&&this.syncRange("stairsWidth",!1)}finishOf(e){return e==="walls"?this.state.finishWalls:e==="stairs"?this.state.finishStairs:this.state.finish}finishPatch(e){let t=this.target,i={};return(t==="all"||t==="floor")&&(i.finish=[...e]),(t==="all"||t==="walls")&&(i.finishWalls=[...e]),(t==="all"||t==="stairs")&&(i.finishStairs=[...e]),i}renderAll(){this.renderLabels(),this.renderSteps(),this.renderBody(),this.renderTools(),this.renderEnvs(),this.updateStats()}timeMode(){return this.state.night?"night":this.state.dusk?"dusk":"day"}renderEnvs(){let e=this.q("[data-envs]"),t=this.state.env||"casa";e.setAttribute("aria-label",H("Escenario","Setting")),e.innerHTML=`<span>${H("Escenario","Setting")}</span>`+Rm.map(i=>`<button type="button" class="${t===i.id?"on":""}" data-act="env" data-val="${i.id}" aria-pressed="${t===i.id}">${Tt(Oe(i))}</button>`).join("")}renderLabels(){this.rootEl.setAttribute("aria-label",H("Configurador de piscinas","Pool configurator"));let e=this.rootEl.querySelector("canvas");e&&e.setAttribute("aria-label",H("Vista 3D de la piscina. Arrastra para girar, usa la rueda para acercar.","3D view of the pool. Drag to rotate, use the wheel to zoom."));let t=this.q("[data-steps]");t&&t.setAttribute("aria-label",H("Pasos","Steps")),this.rootEl.querySelectorAll('.cfg-ico[data-act="close"]').forEach(a=>a.setAttribute("aria-label",H("Cerrar","Close")));let i=this.rootEl.querySelector('.cfg-ico[data-act="theme"]');i&&(i.setAttribute("aria-label",H("Fondo claro / oscuro","Light / dark background")),i.title=i.getAttribute("aria-label"));let n=this.q("[data-hint]");n&&n.classList.contains("on")&&(n.textContent=H("Arrastra para girar o para mover elementos \xB7 rueda o pellizco para acercar","Drag to rotate or move items \xB7 wheel or pinch to zoom")),this.syncWide(),this.q('[data-lbl="close"]').textContent=H("Volver","Back"),this.q('[data-lbl="title"]').textContent=H("Dise\xF1a tu piscina","Design your pool");let r=this.q("[data-loading] [data-i]");r&&(r.textContent=H("Preparando tu piscina\u2026","Preparing your pool\u2026"))}renderSteps(){this.q("[data-steps]").innerHTML=ea.map((i,n)=>`<button type="button" class="cfg-step${n===this.step?" on":""}${n<this.step?" done":""}" data-act="step" data-val="${n}" title="${Tt(Oe(i))}" aria-label="${n+1}. ${Tt(Oe(i))}" ${n===this.step?'aria-current="step"':""}><b>${n+1}</b><span>${Tt(Oe(i))}</span></button>`).join("");let e=this.q(".cfg-step.on"),t=this.q("[data-steps]");if(e&&t){let i=e.getBoundingClientRect(),n=t.getBoundingClientRect();t.scrollLeft=Math.max(0,t.scrollLeft+(i.left-n.left)-t.clientWidth/2+i.width/2)}}renderTools(){let e=this.state,t=this.scene?this.scene.currentView:"aerial";this.q("[data-tools]").innerHTML=`
      <div class="cfg-group">${NM.map(i=>`<button type="button" class="cfg-tool${t===i.id?" on":""}" data-act="view" data-val="${i.id}" data-v="${i.id}" aria-label="${Tt(Oe(i))}" title="${Tt(Oe(i))}">${i.ic}</button>`).join("")}</div>
      <div class="cfg-group">
        <button type="button" class="cfg-tool${this.waterOn===!1?" on":""}" data-act="water-toggle" aria-pressed="${this.waterOn===!1}" aria-label="${this.waterOn===!1?H("Poner el agua","Show water"):H("Quitar el agua","Hide water")}" title="${this.waterOn===!1?H("Poner el agua","Show water"):H("Quitar el agua para ver el fondo y los contornos","Hide the water to see the floor and edges")}">${this.waterOn===!1?Lt.dropoff:Lt.drop}</button>
        <button type="button" class="cfg-tool${e.night||e.dusk?" on":""}" data-act="time" aria-label="${H("D\xEDa / atardecer / noche","Day / sunset / night")}" title="${H("D\xEDa / atardecer / noche","Day / sunset / night")}">${e.night?Lt.moon:e.dusk?Lt.dusk:Lt.sun}</button>
        <button type="button" class="cfg-tool${this.autoRotate?" on":""}" data-act="rotate" aria-pressed="${this.autoRotate}" aria-label="${H("Girar solo","Auto-rotate")}" title="${H("Girar solo","Auto-rotate")}">${Lt.rotate}</button>
        <button type="button" class="cfg-tool" data-act="shot" aria-label="${H("Descargar imagen","Download image")}" title="${H("Descargar imagen","Download image")}">${Lt.cam}</button>
      </div>`}markView(e){this.rootEl.querySelectorAll("[data-v]").forEach(t=>t.classList.toggle("on",t.dataset.v===e))}updateStats(){if(!this.q("[data-stats]"))return;let e=this.metrics(),t=this.state;this.q("[data-stats]").innerHTML=`<div><b>${bt(e.area,1)}</b><span>m\xB2</span></div><div><b>${bt(e.vol*1e3,0)}</b><span>${H("litros","liters")}</span></div><div><b>${bt(t.depth,1)}</b><span>${H("m prof.","m deep")}</span></div>`}showHint(){let e=this.q("[data-hint]");e.textContent=H("Arrastra para girar o para mover elementos \xB7 rueda o pellizco para acercar","Drag to rotate or move items \xB7 wheel or pinch to zoom"),e.classList.add("on"),clearTimeout(this.hintT),this.hintT=setTimeout(()=>this.hideHint(),6500)}hideHint(){this.q("[data-hint]").classList.remove("on")}sw(e,t,i,n=""){return`<div class="cfg-sws ${n}">${t.map(r=>{let a=r.c?(String(r.c).startsWith("conic"),r.c):"transparent";return`<button type="button" class="cfg-sw${i===r.id?" on":""}${r.c?"":" none"}" data-act="${e}" data-val="${r.id}" aria-pressed="${i===r.id}" aria-label="${Tt(Oe(r))}" title="${Tt(Oe(r))}"><i class="p-${r.pattern||""}" style="background-color:${r.c&&!String(r.c).startsWith("conic")?r.c:"transparent"};${String(r.c||"").startsWith("conic")?`background:${r.c}`:""}${r.thumb?`;background-image:url(${r.thumb});background-size:cover;background-position:center`:""}"></i><span>${Tt(Oe(r))}</span></button>`}).join("")}</div>`}range(e,t){let i=this.rangeDef(e),n=this.val(e),r=(n-i.min)/(i.max-i.min)*100;return`<div class="cfg-row"><div class="cfg-rl"><label for="r-${e}">${Tt(t)}</label><output data-out="${e}">${this.fmt(e,n)}</output></div>
      <div class="cfg-rr"><button type="button" class="cfg-pm" data-act="dec" data-k="${e}" aria-label="${H("Menos","Less")}">\u2212</button><input id="r-${e}" type="range" min="${i.min}" max="${i.max}" step="${i.step}" value="${n}" data-k="${e}" style="--p:${r}%"><button type="button" class="cfg-pm" data-act="inc" data-k="${e}" aria-label="${H("M\xE1s","More")}">+</button></div></div>`}seg(e,t,i,n){return`<div class="cfg-seg">${t.map(r=>`<button type="button" class="${i===r.id?"on":""}" data-act="${e}" data-val="${r.id}" aria-pressed="${i===r.id}" ${n?"disabled":""}>${Tt(Oe(r))}</button>`).join("")}</div>`}switchRow(e,t,i,n,r){return`<button type="button" class="cfg-switch${n?" on":""}" data-act="toggle" data-val="${e}" role="switch" aria-checked="${n}" ${r?"disabled":""}><span><b>${Tt(t)}</b><em>${Tt(i)}</em></span><i></i></button>`}renderBody(){let e=this.state,t=ea[this.step].id,i="",n=(a,o)=>`<h2 class="cfg-h">${Tt(a)}</h2><p class="cfg-d">${Tt(o)}</p>`;if(t==="estilo")i=n(H("Elige un estilo para empezar","Pick a style to start"),H("Cada uno arma una piscina completa. Despu\xE9s ajustas todo a tu gusto.","Each one builds a complete pool. Then fine-tune everything."))+`<div class="cfg-presets">${Zr.map(a=>`<button type="button" class="cfg-preset${e.preset===a.id?" on":""}" data-act="preset" data-val="${a.id}" aria-pressed="${e.preset===a.id}"><span class="dots">${a.sw.map(o=>`<i style="background:${o}"></i>`).join("")}</span><b>${Tt(Oe(a))}</b><em>${Tt(Oe(a.d))}</em></button>`).join("")}</div>`;else if(t==="forma")i=n(H("Forma y medidas","Shape and size"),H("Mueve los controles y mira c\xF3mo cambia el agua en tiempo real.","Move the controls and watch the water change in real time."))+`<div class="cfg-shapes">${Eo.map(a=>`<button type="button" class="cfg-shape${e.shape===a.id?" on":""}" data-act="shape" data-val="${a.id}" aria-pressed="${e.shape===a.id}">${DM[a.id]}<span>${Tt(Oe(a))}</span></button>`).join("")}</div>`+this.range("length",H("Largo","Length"))+this.range("width",H("Ancho","Width"))+this.range("depth",H("Profundidad","Depth"))+this.annexPanel()+`<p class="cfg-note">${H("Superficie","Surface")} \u2248 ${bt(this.metrics().area,1)} m\xB2 \xB7 ${H("Volumen","Volume")} \u2248 ${bt(this.metrics().vol*1e3,0)} ${H("litros","liters")}. ${H("Medidas de ejemplo; un asesor ajusta el dise\xF1o a tu terreno.","Sample sizes; an advisor adapts the design to your site.")}</p>`;else if(t==="acabado"){let a=this.finishOf(this.target),o=Zs.find(u=>u.id===a[0])||Zs[0],l=o.colors.find(u=>u.id===a[1])||o.colors[0],c=[{id:"all",es:"Todo",en:"All"},{id:"floor",es:"Piso",en:"Floor"},{id:"walls",es:"Paredes",en:"Walls"},{id:"stairs",es:"Escalera",en:"Steps"}],h=u=>{let d=$i(e,u);return`${Oe(d.type)} \xB7 ${Oe(d.color)}`};i=n(H("Revestimiento interior","Interior finish"),H("Combina materiales: elige a qu\xE9 parte se aplica y cambia el porcelanato, mosaico o membrana.","Mix materials: pick which part it applies to and change the porcelain, mosaic or membrane."))+`<h3 class="cfg-s">${H("Aplicar a","Apply to")}</h3>`+this.seg("target",c,this.target)+(this.target==="all"?"":`<p class="cfg-note">${Tt(Oe(c.find(u=>u.id===this.target)))}: ${Tt(h(this.target==="floor"?"floor":this.target))}${this.target==="stairs"&&!e.stairs?" \xB7 "+H("activa la escalera en Extras para verla","turn on the steps in Extras to see it"):""}</p>`)+`<div class="cfg-tabs" role="tablist">${Zs.map(u=>`<button type="button" role="tab" class="cfg-tab${o.id===u.id?" on":""}" aria-selected="${o.id===u.id}" data-act="ftype" data-val="${u.id}">${Tt(Oe(u))}</button>`).join("")}</div><p class="cfg-note">${Tt(Oe(o.note))}</p>`+(o.groups?`<div class="cfg-tabs cfg-fams" role="tablist" aria-label="${H("Colecci\xF3n","Collection")}">${[{id:"all",es:"Todos",en:"All"},...o.groups].map(u=>`<button type="button" class="cfg-tab${this.fam===u.id?" on":""}" data-act="fam" data-val="${u.id}" aria-pressed="${this.fam===u.id}">${Tt(Oe(u))}</button>`).join("")}</div>`:"")+this.sw("fcolor",o.colors.filter(u=>!o.groups||this.fam==="all"||u.fam===this.fam).map(u=>({...u,pattern:u.img?"":o.id==="mosaico"||u.pattern==="mosaic"?"mosaic":o.id==="porcelanato"?"tiles":o.id==="piedra"||u.pattern==="stone"?"stone":u.pattern==="stripes"?"stripes":""})),l.id)}else if(t==="entorno")i=n(H("Borde y terraza","Coping and deck"),H("Lo que rodea el agua: el borde de la piscina y el piso de la terraza.","What surrounds the water: the pool edge and the terrace floor."))+this.switchRow("infinity",H("Borde Sin Fin","Infinity edge"),e.shape==="rect"||e.shape==="L"?H("El agua cae por dos lados hacia un canal de recolecci\xF3n.","Water spills over two sides into a catch channel."):H("Disponible en formas rectangular y en L.","Available on rectangular and L shapes."),Ti(e),!(e.shape==="rect"||e.shape==="L"))+this.switchRow("grate",H("Desbordante con rejilla","Deck-level overflow"),H("El agua pasa sobre el borde y cae a una rejilla perimetral. Se puede combinar con Sin Fin.","Water spills over the edge into a perimeter grating. Can be combined with Infinity."),e.grate)+`<h3 class="cfg-s">${e.grate?H("Piedra del borde y la rejilla","Edge and grating stone"):H("Borde","Coping")}</h3>`+(Ti(e)&&!e.grate?`<p class="cfg-note">${H("Con el borde Sin Fin no se usa borde de piscina.","With an infinity edge no pool coping is used.")}</p>`:this.sw("coping",_s,e.coping))+`<h3 class="cfg-s">${H("Terraza","Deck")}</h3>`+this.sw("deck",wn,e.deck);else if(t==="agua")i=n(H("Agua y luz","Water and light"),H("El color del agua y las luces de la piscina. Prueba la vista de noche.","The water color and the pool lights. Try the night view."))+`<h3 class="cfg-s">${H("Color del agua","Water color")}</h3>`+this.sw("water",js,e.water)+`<h3 class="cfg-s">${H("Luces subacu\xE1ticas","Underwater lights")}</h3>`+this.sw("lights",vs,e.lights)+(e.lights==="off"?"":this.lampsPanel())+`<button type="button" class="cfg-switch${this.waterOn===!1?" on":""}" data-act="water-toggle" role="switch" aria-checked="${this.waterOn===!1}"><span><b>${H("Ver sin agua","View without water")}</b><em>${H("Quita el agua para ver el fondo, los muros y la escalera.","Hides the water so you can see the floor, walls and steps.")}</em></span><i></i></button>`+this.switchRow("night",H("Ver de noche","Night view"),H("Las luces se aprecian mejor sin sol.","Lights look best without sun."),e.night);else if(t==="extras"){let a=e.shape==="rect"||e.shape==="L";i=n(H("Extras","Extras"),H("Detalles que cambian la forma de usar tu piscina.","Details that change how you use your pool."))+`<p class="cfg-tip">${H("<b>Puedes moverlos:</b> arrastra en la vista 3D la escalera, la playa, el cuello de cisne, la cascada, el spa o las tumbonas. La vista \xABPlanta\xBB ayuda a ubicarlos.","<b>You can move them:</b> drag the steps, sun shelf, spout, waterfall, spa or loungers in the 3D view. The top view helps to place them.")}</p>`+(Object.keys(e.pos||{}).length?`<button type="button" class="cfg-btn cfg-ghost" data-act="resetpos">${Lt.reset}<span>${H("Volver a las posiciones originales","Restore original positions")}</span></button>`:"")+this.switchRow("stairs",H("Escalera de acceso","Entry steps"),a?H("Con medidas y material propios.","With its own size and material."):H("Va incrustada en el contorno, hacia afuera. Arr\xE1strala para cambiarla de sitio.","Built into the outline, outwards. Drag it to move it."),e.stairs)+(e.stairs?`<div class="cfg-sub">${this.range("stairsWidth",H("Ancho de la escalera","Steps width"))}${this.range("stairsSteps",H("Pelda\xF1os","Number of steps"))}`+(e.playa&&a?`<p class="cfg-note">${H("Con playa h\xFAmeda, la escalera empieza a su misma altura y no pasa de su ancho.","With a sun shelf, the steps start at its height and stay within its width.")}</p>`:"")+(e.shape==="rect"||e.playa&&a?`<h3 class="cfg-s">${H("Extremo","End")}</h3>${this.seg("sEnd",Cm,(e.pos||{}).stairs?null:e.stairsEnd)}`:"")+(e.playa||!a?"":`<h3 class="cfg-s">${H("Posici\xF3n a lo ancho","Position along the width")}</h3>${this.seg("sPos",Pm,(e.pos||{}).stairs?null:e.stairsPos)}`)+`<button type="button" class="cfg-btn cfg-ghost cfg-matbtn" data-act="stairsmat"><span>${H("Elegir el material de la escalera","Choose the steps material")} \xB7 ${Tt(Oe($i(e,"stairs").type))}</span>${Lt.arrow}</button></div>`:"")+this.switchRow("playa",H("Playa h\xFAmeda","Sun shelf"),H("Una zona de poca profundidad para sentarse en el agua.","A shallow ledge to sit in the water."),e.playa&&a,!a)+(e.playa&&a?this.shelvesPanel():"")+this.switchRow("cisne",H("Cuello de cisne","Swan-neck spout"),H("Chorro en acero. Arr\xE1stralo por el borde o hacia atr\xE1s, sobre la terraza.","A stainless jet. Drag it along the edge or back onto the deck."),e.cisne&&Xn(e),!Xn(e))+this.switchRow("cascada",H("Cascada de l\xE1mina","Sheet waterfall"),H("Cortina de agua. Arr\xE1strala por el borde o hacia atr\xE1s, sobre la terraza.","A water curtain. Drag it along the edge or back onto the deck."),e.cascada&&Xn(e),!Xn(e))+this.switchRow("spa",H("Spa adosado","Attached spa"),H("Junto a la piscina, elevado o empotrado.","Next to the pool, raised or built-in."),e.spa)+(e.spa?`<div class="cfg-sub"><h3 class="cfg-s">${H("Forma del spa","Spa shape")}</h3>${this.seg("spaShape",cd,e.spaShape)}<h3 class="cfg-s">${H("Instalaci\xF3n","Installation")}</h3>${this.seg("spaMount",hd,e.spaMount)}`+this.range("spaL",e.spaShape==="square"?H("Largo del spa","Spa length"):H("Di\xE1metro del spa","Spa diameter"))+(e.spaShape==="square"?this.range("spaW",H("Ancho del spa","Spa width")):"")+"</div>":"")+this.switchRow("loungers",H("Tumbonas y sombrilla","Loungers and parasol"),H("Para ver c\xF3mo se vive el espacio.","To see how the space feels."),e.loungers)}else{let a=this.metrics(),{type:o,color:l}=$i(e),c=$i(e,"walls"),h=$i(e,"stairs"),u=(d,f)=>`<div class="cfg-sum-r"><span>${Tt(d)}</span><b>${Tt(f)}</b></div>`;i=n(H("Tu dise\xF1o","Your design"),H("Esto es lo que armaste. Un asesor lo revisa contigo y te cotiza.","This is what you built. An advisor reviews it with you and quotes it."))+`<div class="cfg-sum">${u(H("Forma","Shape"),Oe(Ot(Eo,e.shape)))}${u(H("Medidas","Size"),`${bt(e.length,1)} \xD7 ${bt(e.width,1)} m \xB7 ${bt(e.depth,1)} m ${H("prof.","deep")}`)}${u(H("Superficie","Surface"),`\u2248 ${bt(a.area,1)} m\xB2`)}${u(H("Volumen","Volume"),`\u2248 ${bt(a.vol*1e3,0)} ${H("litros","liters")}`)}${u(H("Piso","Floor"),`${Oe(o)} \xB7 ${Oe(l)}`)}${l.thick?u(H("Espesor de la membrana","Membrane thickness"),l.thick):""}${u(H("Paredes","Walls"),`${Oe(c.type)} \xB7 ${Oe(c.color)}`)}${u(H("Borde","Coping"),Ti(e)?H("Sin Fin","Infinity edge")+(e.grate?H(" con rejilla"," with grating"):""):e.grate?H("Desbordante con rejilla","Deck-level overflow"):Oe(Ot(_s,e.coping)))}${u(H("Terraza","Deck"),Oe(Ot(wn,e.deck)))}${u(H("Agua","Water"),Oe(Ot(js,e.water)))}${u(H("Luces","Lights"),Oe(Ot(vs,e.lights))+(e.lights==="off"?"":` \xB7 ${this.lampsNow().length} ${H("puntos","points")}`))}${u(H("Escalera","Steps"),this.stairsText(!0))}${e.stairs?u(H("Material escalera","Steps material"),`${Oe(h.type)} \xB7 ${Oe(h.color)}`):""}${u(H("Spa adosado","Attached spa"),e.spa?this.spaText():H("No","No"))}${this.waterExtras()?u(H("Detalles de agua","Water features"),this.waterExtras()):""}</div><p class="cfg-note">${H("Los valores son aproximados y de referencia; no incluyen precios. Es una simulaci\xF3n con materiales de ejemplo.","Values are approximate references and do not include prices. This is a simulation using sample materials.")}</p><div class="cfg-actions"><button type="button" class="cfg-btn cfg-primary" data-act="quote">${Lt.wa}<span>${H("Pedir cotizaci\xF3n de este dise\xF1o","Request a quote for this design")}</span></button>
          <div class="cfg-two"><button type="button" class="cfg-btn" data-act="shot">${Lt.cam}<span>${H("Descargar imagen","Download image")}</span></button><button type="button" class="cfg-btn" data-act="copy">${Lt.link}<span>${H("Copiar enlace","Copy link")}</span></button></div>
          <button type="button" class="cfg-btn cfg-ghost" data-act="reset">${Lt.reset}<span>${H("Empezar de nuevo","Start over")}</span></button></div>`}this.q("[data-body]").innerHTML=i,["length","width","depth","stairsWidth","stairsSteps","playaLen","playaAlto","spaL","spaW","lampDepth","axW","axL","axD"].forEach(a=>{this.rootEl.querySelector(`input[data-k="${a}"]`)&&this.syncRange(a,!0)});let r=this.step===ea.length-1;this.q("[data-foot]").innerHTML=`<button type="button" class="cfg-btn cfg-ghost" data-act="prev" ${this.step===0?"disabled":""}>${Lt.back}<span>${H("Atr\xE1s","Back")}</span></button>
      ${r?`<button type="button" class="cfg-btn cfg-primary" data-act="quote">${Lt.wa}<span>${H("Cotizar","Get a quote")}</span></button>`:`<button type="button" class="cfg-btn cfg-primary" data-act="next"><span>${H("Siguiente","Next")}</span>${Lt.arrow}</button>`}`}spaText(){let e=this.state;return`${e.spaShape==="square"?`${bt(e.spaL,1)} \xD7 ${bt(e.spaW,1)} m`:`\u2300 ${bt(e.spaL,1)} m`}, ${Oe(Ot(cd,e.spaShape))}, ${Oe(Ot(hd,e.spaMount)).toLowerCase()}`}waterExtras(){let e=this.state,t=[];return e.playa&&(e.shape==="rect"||e.shape==="L")&&t.push(H("playa h\xFAmeda","sun shelf")),e.cisne&&Xn(e)&&t.push(H("cuello de cisne","swan-neck spout")),e.cascada&&Xn(e)&&t.push(H("cascada de l\xE1mina","sheet waterfall")),t.join(", ")}describe(){let e=this.state,t=this.metrics(),{type:i,color:n}=$i(e),r=Uo()==="en",a=this.stairsText(!1),o=a?`, ${a}`:"",l=$i(e,"walls"),c=$i(e,"stairs"),h=l.color.id!==n.id||l.type.id!==i.id?r?`, walls in ${Oe(l.type).toLowerCase()} ${Oe(l.color).toLowerCase()}`:`, paredes en ${Oe(l.type).toLowerCase()} ${Oe(l.color).toLowerCase()}`:"",u=a&&(c.color.id!==n.id||c.type.id!==i.id)?r?` in ${Oe(c.type).toLowerCase()} ${Oe(c.color).toLowerCase()}`:` en ${Oe(c.type).toLowerCase()} ${Oe(c.color).toLowerCase()}`:"",d=bt(e.length,1),f=bt(e.width,1),m=bt(e.depth,1),_=Ti(e)||e.grate||e.coping==="ninguno",g=(Ti(e)?r?", infinity edge":", borde Sin Fin":"")+(e.grate?r?", perimeter overflow grating":", desbordante con rejilla":"")+(!Ti(e)&&(e.annex||[]).length?r?`, ${e.annex.length} combined pool(s)`:`, ${e.annex.length} piscina(s) combinada(s)`:"")+(this.waterExtras()?`, ${this.waterExtras()}`:"");return r?`${Oe(Ot(Eo,e.shape)).toLowerCase()} shape, ${d} \xD7 ${f} m, ${m} m deep (\u2248 ${bt(t.area,1)} m\xB2, \u2248 ${bt(t.vol*1e3,0)} liters), ${Oe(i).toLowerCase()} finish in ${Oe(n).toLowerCase()}${n.thick?` (${n.thick} thick)`:""}, ${_?"no coping":`${Oe(Ot(_s,e.coping)).toLowerCase()} coping`}, ${Oe(Ot(wn,e.deck)).toLowerCase()} deck, ${Oe(Ot(js,e.water)).toLowerCase()} water, lights: ${Oe(Ot(vs,e.lights)).toLowerCase()}${o}${u}${h}${e.spa?`, attached spa (${this.spaText().toLowerCase()})`:""}${g}`:`forma ${Oe(Ot(Eo,e.shape)).toLowerCase()}, ${d} \xD7 ${f} m y ${m} m de profundidad (\u2248 ${bt(t.area,1)} m\xB2, \u2248 ${bt(t.vol*1e3,0)} litros), revestimiento ${Oe(i).toLowerCase()} ${Oe(n).toLowerCase()}${n.thick?` (espesor ${n.thick})`:""}, ${_?"sin borde":`borde ${Oe(Ot(_s,e.coping)).toLowerCase()}`}, terraza ${Oe(Ot(wn,e.deck)).toLowerCase()}, agua ${Oe(Ot(js,e.water)).toLowerCase()}, luces: ${Oe(Ot(vs,e.lights)).toLowerCase()}${o}${u}${h}${e.spa?`, con spa adosado (${this.spaText().toLowerCase()})`:""}${g}`}stairsText(e){let t=this.state;if(!t.stairs)return e?H("Sin escalera","None"):"";let i=bt(Math.min(t.stairsWidth,t.width-.1),1);return Uo()==="en"?`${t.stairsSteps} steps, ${i} m wide`:`${t.stairsSteps} pelda\xF1os, ${i} m de ancho`}quote(){let e=Uo()==="en"?`Hi, I designed a pool in the AquaBruma configurator: ${this.describe()}. My design: ${this.link()} . Could you advise me and give me a quote?`:`Hola, dise\xF1\xE9 una piscina en el configurador de AquaBruma: ${this.describe()}. Mi dise\xF1o: ${this.link()} . \xBFMe pueden asesorar y cotizar?`;window.AQAdvisors&&window.AQAdvisors.open({text:e})}copyLink(e){let t=this.link(),i=()=>{let n=e.querySelector("span");if(n){let r=n.textContent;n.textContent=H("\xA1Enlace copiado!","Link copied!"),setTimeout(()=>{n.textContent=r},1800)}};navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(t).then(i,()=>{prompt(H("Copia este enlace:","Copy this link:"),t)}):prompt(H("Copia este enlace:","Copy this link:"),t)}capture(){if(!this.scene)return;let e=this.scene.snapshot(),t=e.width,i=e.height,n=document.createElement("canvas");n.width=t,n.height=i;let r=n.getContext("2d");r.drawImage(e,0,0);let a=Math.round(i*.11),o=r.createLinearGradient(0,i-a*1.6,0,i);o.addColorStop(0,"rgba(6,20,33,0)"),o.addColorStop(1,"rgba(6,20,33,0.82)"),r.fillStyle=o,r.fillRect(0,i-a*1.6,t,a*1.6);let l=Math.max(14,Math.round(i*.03));r.fillStyle="#fff",r.font=`300 ${l*1.3}px Figtree, sans-serif`,r.textBaseline="alphabetic",r.fillText("aquabruma",l,i-a*.62),r.font=`400 ${l*.72}px Figtree, sans-serif`,r.fillStyle="rgba(255,255,255,0.85)";let c=this.metrics();r.fillText(`${bt(this.state.length,1)} \xD7 ${bt(this.state.width,1)} m \xB7 ${bt(this.state.depth,1)} m \xB7 \u2248 ${bt(c.area,1)} m\xB2  \u2014  ${H("Dise\xF1ado en el configurador de AquaBruma","Designed with the AquaBruma configurator")}`,l,i-a*.22),n.toBlob(h=>{if(!h)return;let u=document.createElement("a");u.href=URL.createObjectURL(h),u.download="mi-piscina-aquabruma.png",document.body.appendChild(u),u.click(),setTimeout(()=>{URL.revokeObjectURL(u.href),u.remove()},500)},"image/png")}},UM={length:{min:3,max:16,step:.5},width:{min:2,max:8,step:.5},depth:{min:.9,max:2.4,step:.1},stairsWidth:{min:.8,max:8,step:.1},stairsSteps:{min:1,max:5,step:1},playaLen:{min:1.2,max:16,step:.1},playaAlto:{min:.2,max:2.2,step:.05},axW:{min:1.2,max:6,step:.1},axL:{min:1,max:6,step:.1},axD:{min:.3,max:2.4,step:.05},spaL:{min:1.6,max:3.6,step:.1},spaW:{min:1.6,max:3.6,step:.1}};var Fo=null,Yd=()=>Fo||(Fo=new Mh);function FM(s){try{return JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g,"+").replace(/_/g,"/")))))}catch{return null}}window.AQCfg={open(s){Yd().open(s||{})},close(){Fo&&Fo.close()},instance(){return Fo},fromParam(s){let e=FM(s);e&&e.shape?Yd().open({state:e}):Yd().open({})}};})();
