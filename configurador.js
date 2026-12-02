(()=>{var vs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},_s={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},gp=0,Eu=1,xp=2;var jn=1,vp=2,kr=3,$i=0,Kt=1,Xe=2,Wt=0,Hr=1,Zn=2,Tu=3,Au=4,Ql=5;var Xi=100,_p=101,yp=102,bp=103,Mp=104,Ws=200,Sp=201,wp=202,Ep=203,Ru=204,Cu=205,eo=206,Tp=207,to=208,Ap=209,Rp=210,Cp=211,Pp=212,Ip=213,Lp=214,Ml=0,br=1,Sl=2,Mr=3,wl=4,El=5,Tl=6,Al=7,ec=0,Dp=1,Np=2,ln=0,io=1,no=2,so=3,Kn=4,ro=5,ao=6,oo=7,cu="attached",Up="detached",Pu=300,ys=301,$s=302,Vr=303,tc=304,lo=306,zt=1e3,Ti=1001,ds=1002,Nt=1003,ic=1004;var Xs=1005;var xt=1006,Gr=1007;var qi=1008;var pi=1009,Iu=1010,Lu=1011,Wr=1012,nc=1013,cn=1014,mi=1015,mt=1016,sc=1017,rc=1018,bs=1020,Du=35902,Nu=35899,Uu=1021,Fu=1022,Mi=1023,xn=1026,Mn=1027,ac=1028,oc=1029,Ms=1030,lc=1031;var cc=1033,co=33776,ho=33777,uo=33778,fo=33779,hc=35840,uc=35841,dc=35842,fc=35843,pc=36196,mc=37492,gc=37496,xc=37488,vc=37489,po=37490,_c=37491,yc=37808,bc=37809,Mc=37810,Sc=37811,wc=37812,Ec=37813,Tc=37814,Ac=37815,Rc=37816,Cc=37817,Pc=37818,Ic=37819,Lc=37820,Dc=37821,Nc=36492,Uc=36494,Fc=36495,Oc=36283,zc=36284,mo=36285,Bc=36286;var Ls=2300,Ds=2301,_l=2302,hu=2303,uu=2400,du=2401,fu=2402,Fp=2500;var Ou=0,go=1,$r=2,Op=3200;var Xr=0,zp=1,Jn="",et="srgb",oi="srgb-linear",Sa="linear",at="srgb";var yl=7680;var Bp=519,kp=512,Hp=513,Vp=514,kc=515,Gp=516,Wp=517,Hc=518,$p=519,zu=35044;var Bu="300 es",nn=2e3,Sr=2001;function I0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function L0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function wr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Xp(){let s=wr("canvas");return s.style.display="block",s}var Ef={},Er=null;function wa(...s){let e="THREE."+s.shift();Er?Er("log",e,...s):console.log(e,...s)}function qp(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Pe(...s){s=qp(s);let e="THREE."+s.shift();if(Er)Er("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Oe(...s){s=qp(s);let e="THREE."+s.shift();if(Er)Er("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Is(...s){let e=s.join(" ");e in Ef||(Ef[e]=!0,Pe(...s))}function Yp(s,e,t){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var jp={[Ml]:br,[Sl]:Tl,[wl]:Al,[Mr]:El,[br]:Ml,[Tl]:Sl,[Al]:wl,[El]:Mr},rn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,e);e.target=null}}},ui=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tf=1234567,_a=Math.PI/180,Ns=180/Math.PI;function sn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ui[s&255]+ui[s>>8&255]+ui[s>>16&255]+ui[s>>24&255]+"-"+ui[e&255]+ui[e>>8&255]+"-"+ui[e>>16&15|64]+ui[e>>24&255]+"-"+ui[t&63|128]+ui[t>>8&255]+"-"+ui[t>>16&255]+ui[t>>24&255]+ui[i&255]+ui[i>>8&255]+ui[i>>16&255]+ui[i>>24&255]).toLowerCase()}function $e(s,e,t){return Math.max(e,Math.min(t,s))}function ku(s,e){return(s%e+e)%e}function D0(s,e,t,i,n){return i+(s-e)*(n-i)/(t-e)}function N0(s,e,t){return s!==e?(t-s)/(e-s):0}function ya(s,e,t){return(1-t)*s+t*e}function U0(s,e,t,i){return ya(s,e,1-Math.exp(-t*i))}function F0(s,e=1){return e-Math.abs(ku(s,e*2)-e)}function O0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function z0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function B0(s,e){return s+Math.floor(Math.random()*(e-s+1))}function k0(s,e){return s+Math.random()*(e-s)}function H0(s){return s*(.5-Math.random())}function V0(s){s!==void 0&&(Tf=s);let e=Tf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function G0(s){return s*_a}function W0(s){return s*Ns}function $0(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function X0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function q0(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Y0(s,e,t,i,n){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),f=r((i-e)/2),p=a((i-e)/2);switch(n){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*f,o*h,o*c);break;default:Pe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function tn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:case Uint8ClampedArray:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function gt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var xo={DEG2RAD:_a,RAD2DEG:Ns,generateUUID:sn,clamp:$e,euclideanModulo:ku,mapLinear:D0,inverseLerp:N0,lerp:ya,damp:U0,pingpong:F0,smoothstep:O0,smootherstep:z0,randInt:B0,randFloat:k0,randFloatSpread:H0,seededRandom:V0,degToRad:G0,radToDeg:W0,isPowerOfTwo:$0,ceilPowerOfTwo:X0,floorPowerOfTwo:q0,setQuaternionFromProperEuler:Y0,normalize:gt,denormalize:tn},Xu=class Xu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*n+e.x,this.y=r*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Xu.prototype.isVector2=!0;var se=Xu,Gt=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let b=Math.acos(m),y=Math.sin(b);g=Math.sin(g*b)/y,o=Math.sin(o*b)/y,l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+x*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+x*o;let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),d=l(i/2),f=l(n/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Pe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},qu=class qu{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Af.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Af.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*n,this.y=r[1]*t+r[4]*i+r[7]*n,this.z=r[2]*t+r[5]*i+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*i),h=2*(o*t-r*n),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n,this.y=r[1]*t+r[5]*i+r[9]*n,this.z=r[2]*t+r[6]*i+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Fh.copy(this).projectOnVector(e),this.sub(Fh)}reflect(e){return this.sub(Fh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};qu.prototype.isVector3=!0;var C=qu,Fh=new C,Af=new Gt,Yu=class Yu{constructor(e,t,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,c)}set(e,t,i,n,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],x=n[0],m=n[3],g=n[6],b=n[1],y=n[4],v=n[7],S=n[2],w=n[5],T=n[8];return r[0]=a*x+o*b+l*S,r[3]=a*m+o*y+l*w,r[6]=a*g+o*v+l*T,r[1]=c*x+h*b+u*S,r[4]=c*m+h*y+u*w,r[7]=c*g+h*v+u*T,r[2]=d*x+f*b+p*S,r[5]=d*m+f*y+p*w,r[8]=d*g+f*v+p*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+i*d+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(n*c-h*i)*x,e[2]=(o*i-n*a)*x,e[3]=d*x,e[4]=(h*t-n*l)*x,e[5]=(n*r-o*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Is("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Oh.makeScale(e,t)),this}rotate(e){return Is("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Oh.makeRotation(-e)),this}translate(e,t){return Is("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Oh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Yu.prototype.isMatrix3=!0;var Ve=Yu,Oh=new Ve,Rf=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cf=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function j0(){let s={enabled:!0,workingColorSpace:oi,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===at&&(n.r=kn(n.r),n.g=kn(n.g),n.b=kn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===at&&(n.r=yr(n.r),n.g=yr(n.g),n.b=yr(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Jn?Sa:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,r){return Is("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(n,r)},toWorkingColorSpace:function(n,r){return Is("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(n,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[oi]:{primaries:e,whitePoint:i,transfer:Sa,toXYZ:Rf,fromXYZ:Cf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:et},outputColorSpaceConfig:{drawingBufferColorSpace:et}},[et]:{primaries:e,whitePoint:i,transfer:at,toXYZ:Rf,fromXYZ:Cf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:et}}}),s}var Ye=j0();function kn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function yr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ar,Rl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ar===void 0&&(ar=wr("canvas")),ar.width=e.width,ar.height=e.height;let n=ar.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=ar}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=wr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=kn(r[a]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(kn(t[i]/255)*255):t[i]=kn(t[i]);return{data:t,width:e.width,height:e.height}}else return Pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Z0=0,Tr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=sn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(zh(n[a].image)):r.push(zh(n[a]))}else r=zh(n);i.url=r}return t||(e.images[this.uuid]=i),i}};function zh(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?Rl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Pe("Texture: Unable to serialize Texture."),{})}var K0=0,Bh=new C,Zt=class s extends rn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,i=Ti,n=Ti,r=xt,a=qi,o=Mi,l=pi,c=s.DEFAULT_ANISOTROPY,h=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=sn(),this.name="",this.source=new Tr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Bh).x}get height(){return this.source.getSize(Bh).y}get depth(){return this.source.getSize(Bh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Pe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Pe(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zt:e.x=e.x-Math.floor(e.x);break;case Ti:e.x=e.x<0?0:1;break;case ds:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zt:e.y=e.y-Math.floor(e.y);break;case Ti:e.y=e.y<0?0:1;break;case ds:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=Pu;Zt.DEFAULT_ANISOTROPY=1;var ju=class ju{constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,v=(f+1)/2,S=(g+1)/2,w=(h+d)/4,T=(u+x)/4,_=(p+m)/4;return y>v&&y>S?y<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(y),n=w/i,r=T/i):v>S?v<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(v),i=w/n,r=_/n):S<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(S),i=T/r,n=_/r),this.set(i,n,r,t),this}let b=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-p)/b,this.y=(u-x)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ju.prototype.isVector4=!0;var ot=ju,Cl=class extends rn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t),this.textures=[];let n={width:e,height:t,depth:i.depth},r=new Zt(n),a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Tr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},vt=class extends Cl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ea=class extends Zt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pl=class extends Zt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Jl=class Jl{constructor(e,t,i,n,r,a,o,l,c,h,u,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,c,h,u,d,f,p,x,m)}set(e,t,i,n,r,a,o,l,c,h,u,d,f,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=n,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jl().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,n=1/or.setFromMatrixColumn(e,0).length(),r=1/or.setFromMatrixColumn(e,1).length(),a=1/or.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d+x*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(J0,e,Q0)}lookAt(e,t,i){let n=this.elements;return Li.subVectors(e,t),Li.lengthSq()===0&&(Li.z=1),Li.normalize(),rs.crossVectors(i,Li),rs.lengthSq()===0&&(Math.abs(i.z)===1?Li.x+=1e-4:Li.z+=1e-4,Li.normalize(),rs.crossVectors(i,Li)),rs.normalize(),Xo.crossVectors(Li,rs),n[0]=rs.x,n[4]=Xo.x,n[8]=Li.x,n[1]=rs.y,n[5]=Xo.y,n[9]=Li.y,n[2]=rs.z,n[6]=Xo.z,n[10]=Li.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],x=i[6],m=i[10],g=i[14],b=i[3],y=i[7],v=i[11],S=i[15],w=n[0],T=n[4],_=n[8],M=n[12],A=n[1],P=n[5],I=n[9],N=n[13],L=n[2],U=n[6],F=n[10],V=n[14],Y=n[3],G=n[7],K=n[11],ie=n[15];return r[0]=a*w+o*A+l*L+c*Y,r[4]=a*T+o*P+l*U+c*G,r[8]=a*_+o*I+l*F+c*K,r[12]=a*M+o*N+l*V+c*ie,r[1]=h*w+u*A+d*L+f*Y,r[5]=h*T+u*P+d*U+f*G,r[9]=h*_+u*I+d*F+f*K,r[13]=h*M+u*N+d*V+f*ie,r[2]=p*w+x*A+m*L+g*Y,r[6]=p*T+x*P+m*U+g*G,r[10]=p*_+x*I+m*F+g*K,r[14]=p*M+x*N+m*V+g*ie,r[3]=b*w+y*A+v*L+S*Y,r[7]=b*T+y*P+v*U+S*G,r[11]=b*_+y*I+v*F+S*K,r[15]=b*M+y*N+v*V+S*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],x=e[7],m=e[11],g=e[15],b=l*f-c*d,y=o*f-c*u,v=o*d-l*u,S=a*f-c*h,w=a*d-l*h,T=a*u-o*h;return t*(x*b-m*y+g*v)-i*(p*b-m*S+g*w)+n*(p*y-x*S+g*T)-r*(p*v-x*w+m*T)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],x=e[13],m=e[14],g=e[15],b=t*o-i*a,y=t*l-n*a,v=t*c-r*a,S=i*l-n*o,w=i*c-r*o,T=n*c-r*l,_=h*x-u*p,M=h*m-d*p,A=h*g-f*p,P=u*m-d*x,I=u*g-f*x,N=d*g-f*m,L=b*N-y*I+v*P+S*A-w*M+T*_;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/L;return e[0]=(o*N-l*I+c*P)*U,e[1]=(n*I-i*N-r*P)*U,e[2]=(x*T-m*w+g*S)*U,e[3]=(d*w-u*T-f*S)*U,e[4]=(l*A-a*N-c*M)*U,e[5]=(t*N-n*A+r*M)*U,e[6]=(m*v-p*T-g*y)*U,e[7]=(h*T-d*v+f*y)*U,e[8]=(a*I-o*A+c*_)*U,e[9]=(i*A-t*I-r*_)*U,e[10]=(p*w-x*v+g*b)*U,e[11]=(u*v-h*w-f*b)*U,e[12]=(o*M-a*P-l*_)*U,e[13]=(t*P-i*M+n*_)*U,e[14]=(x*y-p*S-m*b)*U,e[15]=(h*S-u*y+d*b)*U,this}scale(e){let t=this.elements,i=e.x,n=e.y,r=e.z;return t[0]*=i,t[4]*=n,t[8]*=r,t[1]*=i,t[5]*=n,t[9]*=r,t[2]*=i,t[6]*=n,t[10]*=r,t[3]*=i,t[7]*=n,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,r,a){return this.set(1,i,r,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,x=a*h,m=a*u,g=o*u,b=l*c,y=l*h,v=l*u,S=i.x,w=i.y,T=i.z;return n[0]=(1-(x+g))*S,n[1]=(f+v)*S,n[2]=(p-y)*S,n[3]=0,n[4]=(f-v)*w,n[5]=(1-(d+g))*w,n[6]=(m+b)*w,n[7]=0,n[8]=(p+y)*T,n[9]=(m-b)*T,n[10]=(1-(d+x))*T,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=or.set(n[0],n[1],n[2]).length(),o=or.set(n[4],n[5],n[6]).length(),l=or.set(n[8],n[9],n[10]).length();r<0&&(a=-a),Ji.copy(this);let c=1/a,h=1/o,u=1/l;return Ji.elements[0]*=c,Ji.elements[1]*=c,Ji.elements[2]*=c,Ji.elements[4]*=h,Ji.elements[5]*=h,Ji.elements[6]*=h,Ji.elements[8]*=u,Ji.elements[9]*=u,Ji.elements[10]*=u,t.setFromRotationMatrix(Ji),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,n,r,a,o=nn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-n),d=(t+e)/(t-e),f=(i+n)/(i-n),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===nn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Sr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,n,r,a,o=nn,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-n),d=-(t+e)/(t-e),f=-(i+n)/(i-n),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===nn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Sr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Jl.prototype.isMatrix4=!0;var Ne=Jl,or=new C,Ji=new Ne,J0=new C(0,0,0),Q0=new C(1,1,1),rs=new C,Xo=new C,Li=new C,Pf=new Ne,If=new Gt,Ni=class s{constructor(e=0,t=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(t){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Pf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return If.setFromEuler(this),this.setFromQuaternion(If,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ni.DEFAULT_ORDER="XYZ";var Ar=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},eg=0,Lf=new C,lr=new Gt,Dn=new Ne,qo=new C,ha=new C,tg=new C,ig=new Gt,Df=new C(1,0,0),Nf=new C(0,1,0),Uf=new C(0,0,1),Ff={type:"added"},ng={type:"removed"},cr={type:"childadded",child:null},kh={type:"childremoved",child:null},Ct=class s extends rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=sn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new C,t=new Ni,i=new Gt,n=new C(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ne},normalMatrix:{value:new Ve}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return lr.setFromAxisAngle(e,t),this.quaternion.multiply(lr),this}rotateOnWorldAxis(e,t){return lr.setFromAxisAngle(e,t),this.quaternion.premultiply(lr),this}rotateX(e){return this.rotateOnAxis(Df,e)}rotateY(e){return this.rotateOnAxis(Nf,e)}rotateZ(e){return this.rotateOnAxis(Uf,e)}translateOnAxis(e,t){return Lf.copy(e).applyQuaternion(this.quaternion),this.position.add(Lf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Df,e)}translateY(e){return this.translateOnAxis(Nf,e)}translateZ(e){return this.translateOnAxis(Uf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?qo.copy(e):qo.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),ha.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(ha,qo,this.up):Dn.lookAt(qo,ha,this.up),this.quaternion.setFromRotationMatrix(Dn),n&&(Dn.extractRotation(n.matrixWorld),lr.setFromRotationMatrix(Dn),this.quaternion.premultiply(lr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Oe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ff),cr.child=e,this.dispatchEvent(cr),cr.child=null):Oe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ng),kh.child=e,this.dispatchEvent(kh),kh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Dn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Dn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ff),cr.child=e,this.dispatchEvent(cr),cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,e,tg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,ig,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,n=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*n,r[13]+=i-r[1]*t-r[5]*i-r[9]*n,r[14]+=n-r[2]*t-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));n.material=o}else n.material=r(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ct.DEFAULT_UP=new C(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ke=class extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},sg={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sg)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ke;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Zp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},as={h:0,s:0,l:0},Yo={h:0,s:0,l:0};function Hh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var oe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ye.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ye.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=Ye.workingColorSpace){if(e=ku(e,1),t=$e(t,0,1),i=$e(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Hh(a,r,e+1/3),this.g=Hh(a,r,e),this.b=Hh(a,r,e-1/3)}return Ye.colorSpaceToWorking(this,n),this}setStyle(e,t=et){function i(r){r!==void 0&&parseFloat(r)<1&&Pe("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Pe("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Pe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=et){let i=Zp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Pe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=kn(e.r),this.g=kn(e.g),this.b=kn(e.b),this}copyLinearToSRGB(e){return this.r=yr(e.r),this.g=yr(e.g),this.b=yr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=et){return Ye.workingToColorSpace(di.copy(this),e),Math.round($e(di.r*255,0,255))*65536+Math.round($e(di.g*255,0,255))*256+Math.round($e(di.b*255,0,255))}getHexString(e=et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.workingToColorSpace(di.copy(this),t);let i=di.r,n=di.g,r=di.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ye.workingColorSpace){return Ye.workingToColorSpace(di.copy(this),t),e.r=di.r,e.g=di.g,e.b=di.b,e}getStyle(e=et){Ye.workingToColorSpace(di.copy(this),e);let t=di.r,i=di.g,n=di.b;return e!==et?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(as),this.setHSL(as.h+e,as.s+t,as.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(as),e.getHSL(Yo);let i=ya(as.h,Yo.h,t),n=ya(as.s,Yo.s,t),r=ya(as.l,Yo.l,t);return this.setHSL(i,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*n,this.g=r[1]*t+r[4]*i+r[7]*n,this.b=r[2]*t+r[5]*i+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},di=new oe;oe.NAMES=Zp;var Us=class s{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new oe(e),this.near=t,this.far=i}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Bi=class extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ni,this.environmentIntensity=1,this.environmentRotation=new Ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Qi=new C,Nn=new C,Vh=new C,Un=new C,hr=new C,ur=new C,Of=new C,Gh=new C,Wh=new C,$h=new C,Xh=new ot,qh=new ot,Yh=new ot,us=class s{constructor(e=new C,t=new C,i=new C){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),Qi.subVectors(e,t),n.cross(Qi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(e,t,i,n,r){Qi.subVectors(n,t),Nn.subVectors(i,t),Vh.subVectors(e,t);let a=Qi.dot(Qi),o=Qi.dot(Nn),l=Qi.dot(Vh),c=Nn.dot(Nn),h=Nn.dot(Vh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(e,t,i,n,r,a,o,l){return this.getBarycoord(e,t,i,n,Un)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Un.x),l.addScaledVector(a,Un.y),l.addScaledVector(o,Un.z),l)}static getInterpolatedAttribute(e,t,i,n,r,a){return Xh.setScalar(0),qh.setScalar(0),Yh.setScalar(0),Xh.fromBufferAttribute(e,t),qh.fromBufferAttribute(e,i),Yh.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(Xh,r.x),a.addScaledVector(qh,r.y),a.addScaledVector(Yh,r.z),a}static isFrontFacing(e,t,i,n){return Qi.subVectors(i,t),Nn.subVectors(e,t),Qi.cross(Nn).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qi.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),Qi.cross(Nn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,r){return s.getInterpolation(e,this.a,this.b,this.c,t,i,n,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,r=this.c,a,o;hr.subVectors(n,i),ur.subVectors(r,i),Gh.subVectors(e,i);let l=hr.dot(Gh),c=ur.dot(Gh);if(l<=0&&c<=0)return t.copy(i);Wh.subVectors(e,n);let h=hr.dot(Wh),u=ur.dot(Wh);if(h>=0&&u<=h)return t.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(hr,a);$h.subVectors(e,r);let f=hr.dot($h),p=ur.dot($h);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(ur,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Of.subVectors(r,n),o=(u-h)/(u-h+(f-p)),t.copy(n).addScaledVector(Of,o);let g=1/(m+x+d);return a=x*g,o=d*g,t.copy(i).addScaledVector(hr,a).addScaledVector(ur,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ni=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(en.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(en.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=en.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,en):en.fromBufferAttribute(r,a),en.applyMatrix4(e.matrixWorld),this.expandByPoint(en);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),jo.copy(i.boundingBox)),jo.applyMatrix4(e.matrixWorld),this.union(jo)}let n=e.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,en),en.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ua),Zo.subVectors(this.max,ua),dr.subVectors(e.a,ua),fr.subVectors(e.b,ua),pr.subVectors(e.c,ua),os.subVectors(fr,dr),ls.subVectors(pr,fr),As.subVectors(dr,pr);let t=[0,-os.z,os.y,0,-ls.z,ls.y,0,-As.z,As.y,os.z,0,-os.x,ls.z,0,-ls.x,As.z,0,-As.x,-os.y,os.x,0,-ls.y,ls.x,0,-As.y,As.x,0];return!jh(t,dr,fr,pr,Zo)||(t=[1,0,0,0,1,0,0,0,1],!jh(t,dr,fr,pr,Zo))?!1:(Ko.crossVectors(os,ls),t=[Ko.x,Ko.y,Ko.z],jh(t,dr,fr,pr,Zo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,en).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(en).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fn=[new C,new C,new C,new C,new C,new C,new C,new C],en=new C,jo=new ni,dr=new C,fr=new C,pr=new C,os=new C,ls=new C,As=new C,ua=new C,Zo=new C,Ko=new C,Rs=new C;function jh(s,e,t,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Rs.fromArray(s,r);let o=n.x*Math.abs(Rs.x)+n.y*Math.abs(Rs.y)+n.z*Math.abs(Rs.z),l=e.dot(Rs),c=t.dot(Rs),h=i.dot(Rs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Bn=rg();function rg(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,n[l]=-c-1,n[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,n[l]=13,n[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:n,mantissaTable:r,exponentTable:a,offsetTable:o}}function ag(s){Math.abs(s)>65504&&Pe("DataUtils.toHalfFloat(): Value out of range."),s=$e(s,-65504,65504),Bn.floatView[0]=s;let e=Bn.uint32View[0],t=e>>23&511;return Bn.baseTable[t]+((e&8388607)>>Bn.shiftTable[t])}function og(s){let e=s>>10;return Bn.uint32View[0]=Bn.mantissaTable[Bn.offsetTable[e]+(s&1023)]+Bn.exponentTable[e],Bn.floatView[0]}var fs=class{static toHalfFloat(e){return ag(e)}static fromHalfFloat(e){return og(e)}},Yt=new C,Jo=new se,lg=0,Dt=class extends rn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=zu,this.updateRanges=[],this.gpuType=mi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Jo.fromBufferAttribute(this,t),Jo.applyMatrix3(e),this.setXY(t,Jo.x,Jo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=tn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=gt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=tn(t,this.array)),t}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=tn(t,this.array)),t}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=tn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=tn(t,this.array)),t}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array),n=gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array),n=gt(n,this.array),r=gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var Ta=class extends Dt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Aa=class extends Dt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var pe=class extends Dt{constructor(e,t,i){super(new Float32Array(e),t,i)}},cg=new ni,da=new C,Zh=new C,Ai=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):cg.setFromPoints(e).getCenter(i);let n=0;for(let r=0,a=e.length;r<a;r++)n=Math.max(n,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;da.subVectors(e,this.center);let t=da.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(da,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(da.copy(e.center).add(Zh)),this.expandByPoint(da.copy(e.center).sub(Zh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},hg=0,zi=new Ne,Kh=new Ct,mr=new C,Di=new ni,fa=new ni,ii=new C,Ge=class s extends rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=sn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(I0(e)?Aa:Ta)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ve().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return zi.makeRotationFromQuaternion(e),this.applyMatrix4(zi),this}rotateX(e){return zi.makeRotationX(e),this.applyMatrix4(zi),this}rotateY(e){return zi.makeRotationY(e),this.applyMatrix4(zi),this}rotateZ(e){return zi.makeRotationZ(e),this.applyMatrix4(zi),this}translate(e,t,i){return zi.makeTranslation(e,t,i),this.applyMatrix4(zi),this}scale(e,t,i){return zi.makeScale(e,t,i),this.applyMatrix4(zi),this}lookAt(e){return Kh.lookAt(e),Kh.updateMatrix(),this.applyMatrix4(Kh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mr).negate(),this.translate(mr.x,mr.y,mr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,r=e.length;n<r;n++){let a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pe(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&Pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let r=t[i];Di.setFromBufferAttribute(r),this.morphTargetsRelative?(ii.addVectors(this.boundingBox.min,Di.min),this.boundingBox.expandByPoint(ii),ii.addVectors(this.boundingBox.max,Di.max),this.boundingBox.expandByPoint(ii)):(this.boundingBox.expandByPoint(Di.min),this.boundingBox.expandByPoint(Di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let i=this.boundingSphere.center;if(Di.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];fa.setFromBufferAttribute(o),this.morphTargetsRelative?(ii.addVectors(Di.min,fa.min),Di.expandByPoint(ii),ii.addVectors(Di.max,fa.max),Di.expandByPoint(ii)):(Di.expandByPoint(fa.min),Di.expandByPoint(fa.max))}Di.getCenter(i);let n=0;for(let r=0,a=e.count;r<a;r++)ii.fromBufferAttribute(e,r),n=Math.max(n,i.distanceToSquared(ii));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ii.fromBufferAttribute(o,c),l&&(mr.fromBufferAttribute(e,c),ii.add(mr)),n=Math.max(n,i.distanceToSquared(ii))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,n=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Dt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let _=0;_<i.count;_++)o[_]=new C,l[_]=new C;let c=new C,h=new C,u=new C,d=new se,f=new se,p=new se,x=new C,m=new C;function g(_,M,A){c.fromBufferAttribute(i,_),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,A),d.fromBufferAttribute(r,_),f.fromBufferAttribute(r,M),p.fromBufferAttribute(r,A),h.sub(c),u.sub(c),f.sub(d),p.sub(d);let P=1/(f.x*p.y-p.x*f.y);isFinite(P)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(P),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(P),o[_].add(x),o[M].add(x),o[A].add(x),l[_].add(m),l[M].add(m),l[A].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let _=0,M=b.length;_<M;++_){let A=b[_],P=A.start,I=A.count;for(let N=P,L=P+I;N<L;N+=3)g(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let y=new C,v=new C,S=new C,w=new C;function T(_){S.fromBufferAttribute(n,_),w.copy(S);let M=o[_];y.copy(M),y.sub(S.multiplyScalar(S.dot(M))).normalize(),v.crossVectors(w,M);let P=v.dot(l[_])<0?-1:1;a.setXYZW(_,y.x,y.y,y.z,P)}for(let _=0,M=b.length;_<M;++_){let A=b[_],P=A.start,I=A.count;for(let N=P,L=P+I;N<L;N+=3)T(e.getX(N+0)),T(e.getX(N+1)),T(e.getX(N+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,u=new C;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);n.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)n.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ii.fromBufferAttribute(e,t),ii.normalize(),e.setXYZ(t,ii.x,ii.y,ii.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new Dt(d,h,u)}if(this.index===null)return Pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(n[l]=h,r=!0)}r&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=zu,this.updateRanges=[],this.version=0,this.uuid=sn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,r=this.stride;n<r;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=sn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=sn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},yi=new C,Pr=class s{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)yi.fromBufferAttribute(this,t),yi.applyMatrix4(e),this.setXYZ(t,yi.x,yi.y,yi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)yi.fromBufferAttribute(this,t),yi.applyNormalMatrix(e),this.setXYZ(t,yi.x,yi.y,yi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)yi.fromBufferAttribute(this,t),yi.transformDirection(e),this.setXYZ(t,yi.x,yi.y,yi.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=tn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=gt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=tn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=tn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=tn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=tn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array),n=gt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array),n=gt(n,this.array),r=gt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=r,this}clone(e){if(e===void 0){wa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return new Dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){wa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Jh=new C,ug=new C,dg=new Ve,ai=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=Jh.subVectors(i,t).cross(ug.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let n=e.delta(Jh),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||dg.getNormalMatrix(e),n=this.coplanarPoint(Jh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},fg=0,fi=class extends rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=sn(),this.name="",this.type="Material",this.blending=Hr,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ru,this.blendDst=Cu,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=Mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yl,this.stencilZFail=yl,this.stencilZPass=yl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Pe(`Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Pe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=n(e.textures),a=n(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ai().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new se().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new se().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var On=new C,Qh=new C,Qo=new C,el=new C,vn=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,On)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=On.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(On.copy(this.origin).addScaledVector(this.direction,t),On.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Qh.copy(e).add(t).multiplyScalar(.5),Qo.copy(t).sub(e).normalize(),el.copy(this.origin).sub(Qh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Qo),o=el.dot(this.direction),l=-el.dot(Qo),c=el.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Qh).addScaledVector(Qo,d),f}intersectSphere(e,t){if(e.radius<0)return null;On.subVectors(e.center,this.origin);let i=On.dot(this.direction),n=On.dot(On)-i*i,r=e.radius*e.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,n=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,n=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,On)!==null}intersectTriangle(e,t,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,x=t.y-a.y,m=t.z-a.z,g=i.x-a.x,b=i.y-a.y,y=i.z-a.z,v=Math.abs(l),S=Math.abs(c),w=Math.abs(h),T,_,M,A,P,I,N,L,U,F,V,Y;if(v>=S&&v>=w?(M=l,I=u,U=p,Y=g,l>=0?(T=c,_=h,A=d,P=f,N=x,L=m,F=b,V=y):(T=h,_=c,A=f,P=d,N=m,L=x,F=y,V=b)):S>=w?(M=c,I=d,U=x,Y=b,c>=0?(T=h,_=l,A=f,P=u,N=m,L=p,F=y,V=g):(T=l,_=h,A=u,P=f,N=p,L=m,F=g,V=y)):(M=h,I=f,U=m,Y=y,h>=0?(T=l,_=c,A=u,P=d,N=p,L=x,F=g,V=b):(T=c,_=l,A=d,P=u,N=x,L=p,F=b,V=g)),M===0)return null;let G=T/M,K=_/M,ie=1/M,ne=A-G*I,ae=P-K*I,ze=N-G*U,ke=L-K*U,We=F-G*Y,j=V-K*Y,q=We*ke-j*ze,xe=ne*j-ae*We,Ue=ze*ae-ke*ne;if(n){if(q<0||xe<0||Ue<0)return null}else if((q<0||xe<0||Ue<0)&&(q>0||xe>0||Ue>0))return null;let be=q+xe+Ue;if(be===0)return null;let He=ie*(q*I+xe*U+Ue*Y);return(be>0?He<0:He>0)?null:this.at(He/be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ht=class extends fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},zf=new Ne,Cs=new vn,tl=new Ai,Bf=new C,il=new C,nl=new C,sl=new C,eu=new C,rl=new C,kf=new C,al=new C,ce=class extends Ct{constructor(e=new Ge,t=new Ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(r&&o){rl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(eu.fromBufferAttribute(u,e),a?rl.addScaledVector(eu,h):rl.addScaledVector(eu.sub(t),h))}t.add(rl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),tl.copy(i.boundingSphere),tl.applyMatrix4(r),Cs.copy(e.ray).recast(e.near),!(tl.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(tl,Bf)===null||Cs.origin.distanceToSquared(Bf)>(e.far-e.near)**2))&&(zf.copy(r).invert(),Cs.copy(e.ray).applyMatrix4(zf),!(i.boundingBox!==null&&Cs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Cs)))}_computeIntersections(e,t,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],b=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=b,S=y;v<S;v+=3){let w=o.getX(v),T=o.getX(v+1),_=o.getX(v+2);n=ol(this,g,e,i,c,h,u,w,T,_),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let b=o.getX(m),y=o.getX(m+1),v=o.getX(m+2);n=ol(this,a,e,i,c,h,u,b,y,v),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],b=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=b,S=y;v<S;v+=3){let w=v,T=v+1,_=v+2;n=ol(this,g,e,i,c,h,u,w,T,_),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let b=m,y=m+1,v=m+2;n=ol(this,a,e,i,c,h,u,b,y,v),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}}};function pg(s,e,t,i,n,r,a,o){let l;if(e.side===Kt?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,e.side===$i,o),l===null)return null;al.copy(o),al.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(al);return c<t.near||c>t.far?null:{distance:c,point:al.clone(),object:s}}function ol(s,e,t,i,n,r,a,o,l,c){s.getVertexPosition(o,il),s.getVertexPosition(l,nl),s.getVertexPosition(c,sl);let h=pg(s,e,t,i,il,nl,sl,kf);if(h){let u=new C;us.getBarycoord(kf,il,nl,sl,u),n&&(h.uv=us.getInterpolatedAttribute(n,o,l,c,u,new se)),r&&(h.uv1=us.getInterpolatedAttribute(r,o,l,c,u,new se)),a&&(h.normal=us.getInterpolatedAttribute(a,o,l,c,u,new C),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new C,materialIndex:0};us.getNormal(il,nl,sl,d.normal),h.face=d,h.barycoord=u}return h}var pa=new ot,Hf=new ot,Vf=new ot,mg=new ot,Gf=new Ne,ll=new C,tu=new Ai,Wf=new Ne,iu=new vn,Ra=class extends ce{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=cu,this.bindMatrix=new Ne,this.bindMatrixInverse=new Ne,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ni),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ll),this.boundingBox.expandByPoint(ll)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ai),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ll),this.boundingSphere.expandByPoint(ll)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tu.copy(this.boundingSphere),tu.applyMatrix4(n),e.ray.intersectsSphere(tu)!==!1&&(Wf.copy(n).invert(),iu.copy(e.ray).applyMatrix4(Wf),!(this.boundingBox!==null&&iu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,iu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ot,t=this.geometry.attributes.skinWeight;for(let i=0,n=t.count;i<n;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===cu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Up?this.bindMatrixInverse.copy(this.bindMatrix).invert():Pe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,n=this.geometry;Hf.fromBufferAttribute(n.attributes.skinIndex,e),Vf.fromBufferAttribute(n.attributes.skinWeight,e),t.isVector4?(pa.copy(t),t.set(0,0,0,0)):(pa.set(...t,1),t.set(0,0,0)),pa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Vf.getComponent(r);if(a!==0){let o=Hf.getComponent(r);Gf.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(mg.copy(pa).applyMatrix4(Gf),a)}}return t.isVector4&&(t.w=pa.w),t.applyMatrix4(this.bindMatrixInverse)}},Ir=class extends Ct{constructor(){super(),this.isBone=!0,this.type="Bone"}},ki=class extends Zt{constructor(e=null,t=1,i=1,n,r,a,o,l,c=Nt,h=Nt,u,d){super(null,a,o,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$f=new Ne,gg=new Ne,Ca=class s{constructor(e=[],t=[]){this.uuid=sn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Pe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Ne)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ne;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:gg;$f.multiplyMatrices(o,t[r]),$f.toArray(i,r*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new ki(t,e,e,Mi,mi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,n=e.bones.length;i<n;i++){let r=e.bones[i],a=t[r];a===void 0&&(Pe("Skeleton: No bone found with UUID:",r),a=new Ir),this.bones.push(a),this.boneInverses.push(new Ne().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let n=0,r=t.length;n<r;n++){let a=t[n];e.bones.push(a.uuid);let o=i[n];e.boneInverses.push(o.toArray())}return e}},Hn=class extends Dt{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},gr=new Ne,Xf=new Ne,cl=[],qf=new ni,xg=new Ne,ma=new ce,ga=new Ai,an=class extends ce{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,xg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ni),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,gr),qf.copy(e.boundingBox).applyMatrix4(gr),this.boundingBox.union(qf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ai),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,gr),ga.copy(e.boundingSphere).applyMatrix4(gr),this.boundingSphere.union(ga)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(ma.geometry=this.geometry,ma.material=this.material,ma.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ga.copy(this.boundingSphere),ga.applyMatrix4(i),e.ray.intersectsSphere(ga)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,gr),Xf.multiplyMatrices(i,gr),ma.matrixWorld=Xf,ma.raycast(e,cl);for(let a=0,o=cl.length;a<o;a++){let l=cl[a];l.instanceId=r,l.object=this,t.push(l)}cl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Hn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new ki(new Float32Array(n*this.count),n,this.count,ac,mi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ps=new Ai,vg=new se(.5,.5),hl=new C,Lr=class{constructor(e=new ai,t=new ai,i=new ai,n=new ai,r=new ai,a=new ai){this.planes=[e,t,i,n,r,a]}set(e,t,i,n,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=nn,i=!1){let n=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],b=r[12],y=r[13],v=r[14],S=r[15];if(n[0].setComponents(c-a,f-h,g-p,S-b).normalize(),n[1].setComponents(c+a,f+h,g+p,S+b).normalize(),n[2].setComponents(c+o,f+u,g+x,S+y).normalize(),n[3].setComponents(c-o,f-u,g-x,S-y).normalize(),i)n[4].setComponents(l,d,m,v).normalize(),n[5].setComponents(c-l,f-d,g-m,S-v).normalize();else if(n[4].setComponents(c-l,f-d,g-m,S-v).normalize(),t===nn)n[5].setComponents(c+l,f+d,g+m,S+v).normalize();else if(t===Sr)n[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(e){Ps.center.set(0,0,0);let t=vg.distanceTo(e.center);return Ps.radius=.7071067811865476+t,Ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(hl.x=n.normal.x>0?e.max.x:e.min.x,hl.y=n.normal.y>0?e.max.y:e.min.y,hl.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(hl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Fs=class extends fi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Il=new C,Ll=new C,Yf=new Ne,xa=new vn,ul=new Ai,nu=new C,jf=new C,Os=class extends Ct{constructor(e=new Ge,t=new Fs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let n=1,r=t.count;n<r;n++)Il.fromBufferAttribute(t,n-1),Ll.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=Il.distanceTo(Ll);e.setAttribute("lineDistance",new pe(i,1))}else Pe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ul.copy(i.boundingSphere),ul.applyMatrix4(n),ul.radius+=r,e.ray.intersectsSphere(ul)===!1)return;Yf.copy(n).invert(),xa.copy(e.ray).applyMatrix4(Yf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=c){let g=h.getX(x),b=h.getX(x+1),y=dl(this,e,xa,l,g,b,x);y&&t.push(y)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(f),g=dl(this,e,xa,l,x,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=c){let g=dl(this,e,xa,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=dl(this,e,xa,l,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function dl(s,e,t,i,n,r,a){let o=s.geometry.attributes.position;if(Il.fromBufferAttribute(o,n),Ll.fromBufferAttribute(o,r),t.distanceSqToSegment(Il,Ll,nu,jf)>i)return;nu.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(nu);if(!(c<e.near||c>e.far))return{distance:c,point:jf.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Zf=new C,Kf=new C,Dr=class extends Os{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let n=0,r=t.count;n<r;n+=2)Zf.fromBufferAttribute(t,n),Kf.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Zf.distanceTo(Kf);e.setAttribute("lineDistance",new pe(i,1))}else Pe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Pa=class extends Os{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Nr=class extends fi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Jf=new Ne,pu=new vn,fl=new Ai,pl=new C,Ia=class extends Ct{constructor(e=new Ge,t=new Nr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),fl.copy(i.boundingSphere),fl.applyMatrix4(n),fl.radius+=r,e.ray.intersectsSphere(fl)===!1)return;Jf.copy(n).invert(),pu.copy(e.ray).applyMatrix4(Jf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,x=f;p<x;p++){let m=c.getX(p);pl.fromBufferAttribute(u,m),Qf(pl,m,l,n,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,x=f;p<x;p++)pl.fromBufferAttribute(u,p),Qf(pl,p,l,n,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Qf(s,e,t,i,n,r,a){let o=pu.distanceSqToPoint(s);if(o<t){let l=new C;pu.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var La=class extends Zt{constructor(e=[],t=ys,i,n,r,a,o,l,c,h){super(e,t,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},si=class extends Zt{constructor(e,t,i,n,r,a,o,l,c){super(e,t,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hi=class extends Zt{constructor(e,t,i=cn,n,r,a,o=Nt,l=Nt,c,h=xn,u=1){if(h!==xn&&h!==Mn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Dl=class extends Hi{constructor(e,t=cn,i=ys,n,r,a=Nt,o=Nt,l,c=xn){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,n,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Da=class extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},lt=class s extends Ge{constructor(e=1,t=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,n,a,2),p("x","z","y",1,-1,e,i,-t,n,a,3),p("x","y","z",1,-1,e,t,i,n,r,4),p("x","y","z",-1,-1,e,t,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(u,2));function p(x,m,g,b,y,v,S,w,T,_,M){let A=v/T,P=S/_,I=v/2,N=S/2,L=w/2,U=T+1,F=_+1,V=0,Y=0,G=new C;for(let K=0;K<F;K++){let ie=K*P-N;for(let ne=0;ne<U;ne++){let ae=ne*A-I;G[x]=ae*b,G[m]=ie*y,G[g]=L,c.push(G.x,G.y,G.z),G[x]=0,G[m]=0,G[g]=w>0?1:-1,h.push(G.x,G.y,G.z),u.push(ne/T),u.push(1-K/_),V+=1}}for(let K=0;K<_;K++)for(let ie=0;ie<T;ie++){let ne=d+ie+U*K,ae=d+ie+U*(K+1),ze=d+(ie+1)+U*(K+1),ke=d+(ie+1)+U*K;l.push(ne,ae,ke),l.push(ae,ze,ke),Y+=6}o.addGroup(f,Y,M),f+=Y,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Vi=class s extends Ge{constructor(e=1,t=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new C,h=new se;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*n;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new pe(a,3)),this.setAttribute("normal",new pe(o,3)),this.setAttribute("uv",new pe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ri=class s extends Ge{constructor(e=1,t=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],m=i/2,g=0;b(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new pe(u,3)),this.setAttribute("normal",new pe(d,3)),this.setAttribute("uv",new pe(f,2));function b(){let v=new C,S=new C,w=0,T=(t-e)/i;for(let _=0;_<=r;_++){let M=[],A=_/r,P=A*(t-e)+e;for(let I=0;I<=n;I++){let N=I/n,L=N*l+o,U=Math.sin(L),F=Math.cos(L);S.x=P*U,S.y=-A*i+m,S.z=P*F,u.push(S.x,S.y,S.z),v.set(U,T,F).normalize(),d.push(v.x,v.y,v.z),f.push(N,1-A),M.push(p++)}x.push(M)}for(let _=0;_<n;_++)for(let M=0;M<r;M++){let A=x[M][_],P=x[M+1][_],I=x[M+1][_+1],N=x[M][_+1];(e>0||M!==0)&&(h.push(A,P,N),w+=3),(t>0||M!==r-1)&&(h.push(P,I,N),w+=3)}c.addGroup(g,w,0),g+=w}function y(v){let S=p,w=new se,T=new C,_=0,M=v===!0?e:t,A=v===!0?1:-1;for(let I=1;I<=n;I++)u.push(0,m*A,0),d.push(0,A,0),f.push(.5,.5),p++;let P=p;for(let I=0;I<=n;I++){let L=I/n*l+o,U=Math.cos(L),F=Math.sin(L);T.x=M*F,T.y=m*A,T.z=M*U,u.push(T.x,T.y,T.z),d.push(0,A,0),w.x=U*.5+.5,w.y=F*.5*A+.5,f.push(w.x,w.y),p++}for(let I=0;I<n;I++){let N=S+I,L=P+I;v===!0?h.push(L,L+1,N):h.push(L+1,L,N),_+=3}c.addGroup(g,_,v===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Na=class s extends ri{constructor(e=1,t=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ua=class s extends Ge{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let r=[],a=[];o(n),c(i),h(),this.setAttribute("position",new pe(r,3)),this.setAttribute("normal",new pe(r.slice(),3)),this.setAttribute("uv",new pe(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let y=new C,v=new C,S=new C;for(let w=0;w<t.length;w+=3)f(t[w+0],y),f(t[w+1],v),f(t[w+2],S),l(y,v,S,b)}function l(b,y,v,S){let w=S+1,T=[];for(let _=0;_<=w;_++){T[_]=[];let M=b.clone().lerp(v,_/w),A=y.clone().lerp(v,_/w),P=w-_;for(let I=0;I<=P;I++)I===0&&_===w?T[_][I]=M:T[_][I]=M.clone().lerp(A,I/P)}for(let _=0;_<w;_++)for(let M=0;M<2*(w-_)-1;M++){let A=Math.floor(M/2);M%2===0?(d(T[_][A+1]),d(T[_+1][A]),d(T[_][A])):(d(T[_][A+1]),d(T[_+1][A+1]),d(T[_+1][A]))}}function c(b){let y=new C;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(b),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let b=new C;for(let y=0;y<r.length;y+=3){b.x=r[y+0],b.y=r[y+1],b.z=r[y+2];let v=m(b)/2/Math.PI+.5,S=g(b)/Math.PI+.5;a.push(v,1-S)}p(),u()}function u(){for(let b=0;b<a.length;b+=6){let y=a[b+0],v=a[b+2],S=a[b+4],w=Math.max(y,v,S),T=Math.min(y,v,S);w>.9&&T<.1&&(y<.2&&(a[b+0]+=1),v<.2&&(a[b+2]+=1),S<.2&&(a[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function f(b,y){let v=b*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function p(){let b=new C,y=new C,v=new C,S=new C,w=new se,T=new se,_=new se;for(let M=0,A=0;M<r.length;M+=9,A+=6){b.set(r[M+0],r[M+1],r[M+2]),y.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),w.set(a[A+0],a[A+1]),T.set(a[A+2],a[A+3]),_.set(a[A+4],a[A+5]),S.copy(b).add(y).add(v).divideScalar(3);let P=m(S);x(w,A+0,b,P),x(T,A+2,y,P),x(_,A+4,v,P)}}function x(b,y,v,S){S<0&&b.x===1&&(a[y]=b.x-1),v.x===0&&v.z===0&&(a[y]=S/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function g(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}},Fa=class s extends Ua{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var Gi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Pe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(n),t.push(r),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),n=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);let h=i[n],d=i[n+1]-h,f=(a-h)/d;return(n+f)/(r-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),l=t||(a.isVector2?new se:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new C,n=[],r=[],a=[],o=new C,l=new Ne;for(let f=0;f<=e;f++){let p=f/e;n[f]=this.getTangentAt(p,new C)}r[0]=new C,a[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(n[f-1],n[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos($e(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(n[f],r[f])}if(t===!0){let f=Math.acos($e(r[0].dot(r[e]),-1,1));f/=e,n[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(n[p],f*p)),a[p].crossVectors(n[p],r[p])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Oa=class extends Gi{constructor(e=0,t=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new se){let i=t,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Nl=class extends Oa{constructor(e,t,i,n,r,a){super(e,t,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Hu(){let s=0,e=0,t=0,i=0;function n(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,n(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+i*o}}}var ep=new C,tp=new C,su=new Hu,ru=new Hu,au=new Hu,_n=class extends Gi{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new C){let i=t,n=this.points,r=n.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%r]:(tp.subVectors(n[0],n[1]).add(n[0]),c=tp);let u=n[o%r],d=n[(o+1)%r];if(this.closed||o+2<r?h=n[(o+2)%r]:(ep.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=ep),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),su.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,m),ru.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,m),au.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(su.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ru.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),au.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(su.calc(l),ru.calc(l),au.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new C().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ip(s,e,t,i,n){let r=(i-e)*.5,a=(n-t)*.5,o=s*s,l=s*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*s+t}function _g(s,e){let t=1-s;return t*t*e}function yg(s,e){return 2*(1-s)*s*e}function bg(s,e){return s*s*e}function ba(s,e,t,i){return _g(s,e)+yg(s,t)+bg(s,i)}function Mg(s,e){let t=1-s;return t*t*t*e}function Sg(s,e){let t=1-s;return 3*t*t*s*e}function wg(s,e){return 3*(1-s)*s*s*e}function Eg(s,e){return s*s*s*e}function Ma(s,e,t,i,n){return Mg(s,e)+Sg(s,t)+wg(s,i)+Eg(s,n)}var Ul=class extends Gi{constructor(e=new se,t=new se,i=new se,n=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new se){let i=t,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ma(e,n.x,r.x,a.x,o.x),Ma(e,n.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fl=class extends Gi{constructor(e=new C,t=new C,i=new C,n=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new C){let i=t,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ma(e,n.x,r.x,a.x,o.x),Ma(e,n.y,r.y,a.y,o.y),Ma(e,n.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ol=class extends Gi{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zl=class extends Gi{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bl=class extends Gi{constructor(e=new se,t=new se,i=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new se){let i=t,n=this.v0,r=this.v1,a=this.v2;return i.set(ba(e,n.x,r.x,a.x),ba(e,n.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ps=class extends Gi{constructor(e=new C,t=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new C){let i=t,n=this.v0,r=this.v1,a=this.v2;return i.set(ba(e,n.x,r.x,a.x),ba(e,n.y,r.y,a.y),ba(e,n.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kl=class extends Gi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let i=t,n=this.points,r=(n.length-1)*e,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(ip(o,l.x,c.x,h.x,u.x),ip(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new se().fromArray(n))}return this}},Tg=Object.freeze({__proto__:null,ArcCurve:Nl,CatmullRomCurve3:_n,CubicBezierCurve:Ul,CubicBezierCurve3:Fl,EllipseCurve:Oa,LineCurve:Ol,LineCurve3:zl,QuadraticBezierCurve:Bl,QuadraticBezierCurve3:ps,SplineCurve:kl});function Ag(s,e,t=2){let i=e&&e.length,n=i?e[0]*t:s.length,r=Kp(s,0,n,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Lg(s,e,r,t)),s.length>80*t){o=s[0],l=s[1];let h=o,u=l;for(let d=t;d<n;d+=t){let f=s[d],p=s[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return za(r,a,t,o,l,c,0),a}function Kp(s,e,t,i,n){let r;if(n===Gg(s,e,t,i)>0)for(let a=e;a<t;a+=i)r=np(a/i|0,s[a],s[a+1],r);else for(let a=t-i;a>=e;a-=i)r=np(a/i|0,s[a],s[a+1],r);return r&&Ur(r,r.next)&&(ka(r),r=r.next),r}function zs(s,e){if(!s)return s;e||(e=s);let t=s,i;do if(i=!1,!t.steiner&&(Ur(t,t.next)||Ot(t.prev,t,t.next)===0)){if(ka(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function za(s,e,t,i,n,r,a){if(!s)return;!a&&r&&Og(s,i,n,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Cg(s,i,n,r):Rg(s)){e.push(l.i,s.i,c.i),ka(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Pg(zs(s),e),za(s,e,t,i,n,r,2)):a===2&&Ig(s,e,t,i,n,r):za(zs(s),e,t,i,n,r,1);break}}}function Rg(s){let e=s.prev,t=s,i=s.next;if(Ot(e,t,i)>=0)return!1;let n=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(n,r,a),u=Math.min(o,l,c),d=Math.max(n,r,a),f=Math.max(o,l,c),p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&va(n,o,r,l,a,c,p.x,p.y)&&Ot(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Cg(s,e,t,i){let n=s.prev,r=s,a=s.next;if(Ot(n,r,a)>=0)return!1;let o=n.x,l=r.x,c=a.x,h=n.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),x=Math.max(o,l,c),m=Math.max(h,u,d),g=mu(f,p,e,t,i),b=mu(x,m,e,t,i),y=s.prevZ,v=s.nextZ;for(;y&&y.z>=g&&v&&v.z<=b;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=m&&y!==n&&y!==a&&va(o,h,l,u,c,d,y.x,y.y)&&Ot(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=f&&v.x<=x&&v.y>=p&&v.y<=m&&v!==n&&v!==a&&va(o,h,l,u,c,d,v.x,v.y)&&Ot(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=g;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=m&&y!==n&&y!==a&&va(o,h,l,u,c,d,y.x,y.y)&&Ot(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=b;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=m&&v!==n&&v!==a&&va(o,h,l,u,c,d,v.x,v.y)&&Ot(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Pg(s,e){let t=s;do{let i=t.prev,n=t.next.next;!Ur(i,n)&&Qp(i,t,t.next,n)&&Ba(i,n)&&Ba(n,i)&&(e.push(i.i,t.i,n.i),ka(t),ka(t.next),t=s=n),t=t.next}while(t!==s);return zs(t)}function Ig(s,e,t,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&kg(a,o)){let l=em(a,o);a=zs(a,a.next),l=zs(l,l.next),za(a,e,t,i,n,r,0),za(l,e,t,i,n,r,0);return}o=o.next}a=a.next}while(a!==s)}function Lg(s,e,t,i){let n=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:s.length,c=Kp(s,o,l,i,!1);c===c.next&&(c.steiner=!0),n.push(Bg(c))}n.sort(Dg);for(let r=0;r<n.length;r++)t=Ng(n[r],t);return t}function Dg(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(e.next.y-e.y)/(e.next.x-e.x);t=i-n}return t}function Ng(s,e){let t=Ug(s,e);if(!t)return e;let i=em(t,s);return zs(i,i.next),zs(t,t.next)}function Ug(s,e){let t=e,i=s.x,n=s.y,r=-1/0,a;if(Ur(s,t))return t;do{if(Ur(s,t.next))return t.next;if(n<=t.y&&n>=t.next.y&&t.next.y!==t.y){let u=t.x+(n-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Jp(n<c?i:r,n,l,c,n<c?r:i,n,t.x,t.y)){let u=Math.abs(n-t.y)/(i-t.x);Ba(t,s)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Fg(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Fg(s,e){return Ot(s.prev,s,e.prev)<0&&Ot(e.next,s,s.next)<0}function Og(s,e,t,i){let n=s;do n.z===0&&(n.z=mu(n.x,n.y,e,t,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,zg(n)}function zg(s){let e,t=1;do{let i=s,n;s=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=a}r.nextZ=null,t*=2}while(e>1);return s}function mu(s,e,t,i,n){return s=(s-t)*n|0,e=(e-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Bg(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Jp(s,e,t,i,n,r,a,o){return(n-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(n-a)*(i-o)}function va(s,e,t,i,n,r,a,o){return!(s===a&&e===o)&&Jp(s,e,t,i,n,r,a,o)}function kg(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Hg(s,e)&&(Ba(s,e)&&Ba(e,s)&&Vg(s,e)&&(Ot(s.prev,s,e.prev)||Ot(s,e.prev,e))||Ur(s,e)&&Ot(s.prev,s,s.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Ur(s,e){return s.x===e.x&&s.y===e.y}function Qp(s,e,t,i){let n=gl(Ot(s,e,t)),r=gl(Ot(s,e,i)),a=gl(Ot(t,i,s)),o=gl(Ot(t,i,e));return!!(n!==r&&a!==o||n===0&&ml(s,t,e)||r===0&&ml(s,i,e)||a===0&&ml(t,s,i)||o===0&&ml(t,e,i))}function ml(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function gl(s){return s>0?1:s<0?-1:0}function Hg(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Qp(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Ba(s,e){return Ot(s.prev,s,s.next)<0?Ot(s,e,s.next)>=0&&Ot(s,s.prev,e)>=0:Ot(s,e,s.prev)<0||Ot(s,s.next,e)<0}function Vg(s,e){let t=s,i=!1,n=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&n<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==s);return i}function em(s,e){let t=gu(s.i,s.x,s.y),i=gu(e.i,e.x,e.y),n=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=n,n.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function np(s,e,t,i){let n=gu(s,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function ka(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function gu(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gg(s,e,t,i){let n=0;for(let r=e,a=t-i;r<t;r+=i)n+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return n}var xu=class{static triangulate(e,t,i=2){return Ag(e,t,i)}},Fr=class s{static area(e){let t=e.length,i=0;for(let n=t-1,r=0;r<t;n=r++)i+=e[n].x*e[r].y-e[r].x*e[n].y;return i*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let i=[],n=[],r=[];sp(e),rp(i,e);let a=e.length;t.forEach(sp);for(let l=0;l<t.length;l++)n.push(a),a+=t[l].length,rp(i,t[l]);let o=xu.triangulate(i,n);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function sp(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function rp(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Vn=class s extends Ua{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Ha=class s extends Ge{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=$e(n,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new C,d=new se,f=new C,p=new C,x=new C,m=0,g=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,g=e[b+1].y-e[b].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[b+1].x-e[b].x,g=e[b+1].y-e[b].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let b=0;b<=t;b++){let y=i+b*h*n,v=Math.sin(y),S=Math.cos(y);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*v,u.y=e[w].y,u.z=e[w].x*S,a.push(u.x,u.y,u.z),d.x=b/t,d.y=w/(e.length-1),o.push(d.x,d.y);let T=l[3*w+0]*v,_=l[3*w+1],M=l[3*w+0]*S;c.push(T,_,M)}}for(let b=0;b<t;b++)for(let y=0;y<e.length-1;y++){let v=y+b*e.length,S=v,w=v+e.length,T=v+e.length+1,_=v+1;r.push(S,w,_),r.push(T,_,w)}this.setIndex(r),this.setAttribute("position",new pe(a,3)),this.setAttribute("uv",new pe(o,2)),this.setAttribute("normal",new pe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var Ut=class s extends Ge{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let b=g*d-a;for(let y=0;y<c;y++){let v=y*u-r;p.push(v,-b,0),x.push(0,0,1),m.push(y/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<o;b++){let y=b+c*g,v=b+c*(g+1),S=b+1+c*(g+1),w=b+1+c*g;f.push(y,v,w),f.push(v,S,w)}this.setIndex(f),this.setAttribute("position",new pe(p,3)),this.setAttribute("normal",new pe(x,3)),this.setAttribute("uv",new pe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Va=class s extends Ge{constructor(e=.5,t=1,i=32,n=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/n,f=new C,p=new se;for(let x=0;x<=n;x++){for(let m=0;m<=i;m++){let g=r+m/i*a;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<n;x++){let m=x*(i+1);for(let g=0;g<i;g++){let b=g+m,y=b,v=b+i+1,S=b+i+2,w=b+1;o.push(y,v,w),o.push(v,S,w)}}this.setIndex(o),this.setAttribute("position",new pe(l,3)),this.setAttribute("normal",new pe(c,3)),this.setAttribute("uv",new pe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ms=class s extends Ge{constructor(e=1,t=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new C,d=new C,f=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let b=[],y=g/i,v=a+y*o,S=e*Math.cos(v),w=Math.sqrt(e*e-S*S),T=0;g===0&&a===0?T=.5/t:g===i&&l===Math.PI&&(T=-.5/t);for(let _=0;_<=t;_++){let M=_/t,A=n+M*r;u.x=-w*Math.cos(A),u.y=S,u.z=w*Math.sin(A),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(M+T,1-y),b.push(c++)}h.push(b)}for(let g=0;g<i;g++)for(let b=0;b<t;b++){let y=h[g][b+1],v=h[g][b],S=h[g+1][b],w=h[g+1][b+1];(g!==0||a>0)&&f.push(y,v,w),(g!==i-1||l<Math.PI)&&f.push(v,S,w)}this.setIndex(f),this.setAttribute("position",new pe(p,3)),this.setAttribute("normal",new pe(x,3)),this.setAttribute("uv",new pe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Bs=class s extends Ge{constructor(e=1,t=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],u=[],d=new C,f=new C,p=new C;for(let x=0;x<=i;x++){let m=a+x/i*o;for(let g=0;g<=n;g++){let b=g/n*r;f.x=(e+t*Math.cos(m))*Math.cos(b),f.y=(e+t*Math.cos(m))*Math.sin(b),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(b),d.y=e*Math.sin(b),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/n),u.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=n;m++){let g=(n+1)*x+m-1,b=(n+1)*(x-1)+m-1,y=(n+1)*(x-1)+m,v=(n+1)*x+m;l.push(g,b,v),l.push(b,y,v)}this.setIndex(l),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var gs=class s extends Ge{constructor(e=new ps(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new C,l=new C,c=new se,h=new C,u=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new pe(u,3)),this.setAttribute("normal",new pe(d,3)),this.setAttribute("uv",new pe(f,2));function x(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),b(),g()}function m(y){h=e.getPointAt(y/t,h);let v=a.normals[y],S=a.binormals[y];for(let w=0;w<=n;w++){let T=w/n*Math.PI*2,_=Math.sin(T),M=-Math.cos(T);l.x=M*v.x+_*S.x,l.y=M*v.y+_*S.y,l.z=M*v.z+_*S.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let y=1;y<=t;y++)for(let v=1;v<=n;v++){let S=(n+1)*(y-1)+(v-1),w=(n+1)*y+(v-1),T=(n+1)*y+v,_=(n+1)*(y-1)+v;p.push(S,w,_),p.push(w,T,_)}}function b(){for(let y=0;y<=t;y++)for(let v=0;v<=n;v++)c.x=y/t,c.y=v/n,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Tg[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function qs(s){let e={};for(let t in s){e[t]={};for(let i in s[t]){let n=s[t][i];if(ap(n))n.isRenderTargetTexture?(Pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(ap(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();e[t][i]=r}else e[t][i]=n.slice();else e[t][i]=n}}return e}function gi(s){let e={};for(let t=0;t<s.length;t++){let i=qs(s[t]);for(let n in i)e[n]=i[n]}return e}function ap(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Wg(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Vu(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ye.workingColorSpace}var li={clone:qs,merge:gi},$g=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Je=class extends fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$g,this.fragmentShader=Xg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qs(e.uniforms),this.uniformsGroups=Wg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new oe().setHex(n.value);break;case"v2":this.uniforms[i].value=new se().fromArray(n.value);break;case"v3":this.uniforms[i].value=new C().fromArray(n.value);break;case"v4":this.uniforms[i].value=new ot().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ve().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Ne().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Or=class extends Je{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ht=class extends fi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xr,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ri=class extends ht{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ga=class extends fi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xr,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},Wa=class extends fi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xr,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=ec,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Hl=class extends fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Op,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Vl=class extends fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hs(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function bl(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function qg(s){function e(n,r){return s[n]-s[r]}let t=s.length,i=new Array(t);for(let n=0;n!==t;++n)i[n]=n;return i.sort(e),i}function op(s,e,t){let i=s.length,n=new s.constructor(i);for(let r=0,a=0;a!==i;++r){let o=t[r]*e;for(let l=0;l!==e;++l)n[a++]=s[o+l]}return n}function Yg(s,e,t,i){let n=1,r=s[0];for(;r!==void 0&&r[i]===void 0;)r=s[n++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[n++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[n++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=s[n++];while(r!==void 0)}var yn=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],r=t[i-1];i:{e:{let a;t:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=t[++i],e<n)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n;for(let a=0;a!==n;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Gl=class extends yn{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uu,endingEnd:uu}}intervalChanged_(e,t,i){let n=this.parameterPositions,r=e-2,a=e+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case du:r=e,o=2*t-i;break;case fu:r=n.length-2,o=t+n[r]-n[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case du:a=e,l=2*i-t;break;case fu:a=1,l=i+n[1]-n[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-t)/(n-t),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,b=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,y=(-1-f)*m+(1.5+f)*x+.5*p,v=f*m-f*x;for(let S=0;S!==o;++S)r[S]=g*a[h+S]+b*a[c+S]+y*a[l+S]+v*a[u+S];return r}},Wl=class extends yn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(n-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},$l=class extends yn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},Xl=class extends yn{interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-t)/(n-t),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=f*d+p*2,b=u[g],y=u[g+1],v=e*d+p*2,S=h[v],w=h[v+1],T=Zg(i,t,b,S,n);r[p]=tm(T,x,y,w,m)}return r}};function tm(s,e,t,i,n){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*i+s*s*s*n}function jg(s,e,t,i,n){let r=1-s;return 3*r*r*(t-e)+6*r*s*(i-t)+3*s*s*(n-i)}function Zg(s,e,t,i,n){let r=(s-e)/(n-e);for(let a=0;a<8;a++){let o=tm(r,e,t,i,n)-s;if(Math.abs(o)<1e-10)break;let l=jg(r,e,t,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ci=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=hs(t,this.TimeBufferType),this.values=hs(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:hs(e.times,Array),values:hs(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n),bl(e.settings)&&(i.settings={inTangents:hs(e.settings.inTangents,Array),outTangents:hs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new $l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Xl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ls:t=this.InterpolantFactoryMethodDiscrete;break;case Ds:t=this.InterpolantFactoryMethodLinear;break;case _l:t=this.InterpolantFactoryMethodSmooth;break;case hu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Pe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ls;case this.InterpolantFactoryMethodLinear:return Ds;case this.InterpolantFactoryMethodSmooth:return _l;case this.InterpolantFactoryMethodBezier:return hu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e;bl(this.settings)&&(lp(this.settings.inTangents,e),lp(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Oe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Oe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Oe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Oe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(n!==void 0&&L0(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Oe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===_l,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(n)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let x=t[u+p];if(x!==t[d+p]||x!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,bl(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function lp(s,e){for(let t=0,i=s.length;t!==i;t+=2)s[t]*=e}Ci.prototype.ValueTypeName="";Ci.prototype.TimeBufferType=Float32Array;Ci.prototype.ValueBufferType=Float32Array;Ci.prototype.DefaultInterpolation=Ds;var Gn=class extends Ci{constructor(e,t,i){super(e,t,i)}};Gn.prototype.ValueTypeName="bool";Gn.prototype.ValueBufferType=Array;Gn.prototype.DefaultInterpolation=Ls;Gn.prototype.InterpolantFactoryMethodLinear=void 0;Gn.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends Ci{constructor(e,t,i,n){super(e,t,i,n)}};$a.prototype.ValueTypeName="color";var Wn=class extends Ci{constructor(e,t,i,n){super(e,t,i,n)}};Wn.prototype.ValueTypeName="number";var ql=class extends yn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t),c=e*o;for(let h=c+o;c!==h;c+=4)Gt.slerpFlat(r,0,a,c-o,a,c,l);return r}},$n=class extends Ci{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new ql(this.times,this.values,this.getValueSize(),e)}};$n.prototype.ValueTypeName="quaternion";$n.prototype.InterpolantFactoryMethodSmooth=void 0;var Xn=class extends Ci{constructor(e,t,i){super(e,t,i)}};Xn.prototype.ValueTypeName="string";Xn.prototype.ValueBufferType=Array;Xn.prototype.DefaultInterpolation=Ls;Xn.prototype.InterpolantFactoryMethodLinear=void 0;Xn.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends Ci{constructor(e,t,i,n){super(e,t,i,n)}};xs.prototype.ValueTypeName="vector";var Xa=class{constructor(e="",t=-1,i=[],n=Fp){this.name=e,this.tracks=i,this.duration=t,this.blendMode=n,this.uuid=sn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,n=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(Jg(i[a]).scale(n));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,n={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=i.length;r!==a;++r)t.push(Ci.toJSON(i[r]));return n}static CreateFromMorphTargetSequence(e,t,i,n){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=qg(l);l=op(l,1,h),c=op(c,1,h),!n&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Wn(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let n=e;i=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<i.length;n++)if(i[n].name===t)return i[n];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let n={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=n[u];d||(n[u]=d=[]),d.push(c)}}let a=[];for(let o in n)a.push(this.CreateFromMorphTargetSequence(o,n[o],t,i));return a}resetDuration(){let e=this.tracks,t=0;for(let i=0,n=e.length;i!==n;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Kg(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Wn;case"vector":case"vector2":case"vector3":case"vector4":return xs;case"color":return $a;case"quaternion":return $n;case"bool":case"boolean":return Gn;case"string":return Xn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Jg(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Kg(s.type);if(s.times===void 0){let i=[],n=[];Yg(s.keys,i,n,"value"),s.times=i,s.values=n}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),bl(s.settings)&&(t.settings={inTangents:hs(s.settings.inTangents,Float32Array),outTangents:hs(s.settings.outTangents,Float32Array)}),t}var gn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(cp(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!cp(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function cp(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Yl=class{constructor(e,t,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},im=new Yl,on=class{constructor(e){this.manager=e!==void 0?e:im,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,r){i.load(e,n,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};on.DEFAULT_MATERIAL_NAME="__DEFAULT";var zn={},vu=class extends Error{constructor(e,t){super(e),this.response=t}},ks=class extends on{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=gn.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(zn[e]!==void 0){zn[e].push({onLoad:t,onProgress:i,onError:n});return}zn[e]=[],zn[e].push({onLoad:t,onProgress:i,onError:n});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Pe("FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||c.body===void 0||c.body.getReader===void 0)return c;let h=zn[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,m=new ReadableStream({start(g){b();function b(){u.read().then(({done:y,value:v})=>{if(y)g.close();else{x+=v.byteLength;let S=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let w=0,T=h.length;w<T;w++){let _=h[w];_.onProgress&&_.onProgress(S)}g.enqueue(v),b()}},y=>{g.error(y)})}}});return new Response(m)}else throw new vu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{gn.add(`file:${e}`,c);let h=zn[e];delete zn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=zn[e];if(h===void 0)throw this.manager.itemError(e),c;delete zn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var xr=new WeakMap,jl=class extends on{constructor(e){super(e)}load(e,t,i,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=gn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=xr.get(a);u===void 0&&(u=[],xr.set(a,u)),u.push({onLoad:t,onError:n})}return a}let o=wr("img");function l(){h(),t&&t(this);let u=xr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}xr.delete(this),r.manager.itemEnd(e)}function c(u){h(),n&&n(u),gn.remove(`image:${e}`);let d=xr.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}xr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),gn.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var qa=class extends on{constructor(e){super(e)}load(e,t,i,n){let r=this,a=new ki,o=new ks(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(l){let c;try{c=r.parse(l)}catch(h){n!==void 0?n(h):Oe(h);return}r._applyTexData(a,c),t&&t(a,c)},i,n),a}createDataTexture(e){let t=new ki;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:Ti,e.wrapT=t.wrapT!==void 0?t.wrapT:Ti,e.magFilter=t.magFilter!==void 0?t.magFilter:xt,e.minFilter=t.minFilter!==void 0?t.minFilter:xt,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=qi),t.mipmapCount===1&&(e.minFilter=xt),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},qn=class extends on{constructor(e){super(e)}load(e,t,i,n){let r=new Zt,a=new jl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,n),r}},Hs=class extends Ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Vs=class extends Hs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ou=new Ne,hp=new C,up=new C,zr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lr,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;hp.setFromMatrixPosition(e.matrixWorld),t.position.copy(hp),up.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(up),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,n){ou.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(ou,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;e.coordinateSystem===Sr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ou)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},xl=new C,vl=new Gt,mn=new C,Ya=class extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(xl,vl,mn),mn.x===1&&mn.y===1&&mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xl,vl,mn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(xl,vl,mn),mn.x===1&&mn.y===1&&mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xl,vl,mn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},cs=new C,dp=new se,fp=new se,kt=class extends Ya{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ns*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_a*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ns*2*Math.atan(Math.tan(_a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cs.x,cs.y).multiplyScalar(-e/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cs.x,cs.y).multiplyScalar(-e/cs.z)}getViewSize(e,t){return this.getViewBounds(e,dp,fp),t.subVectors(fp,dp)}setViewOffset(e,t,i,n,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_a*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_u=class extends zr{constructor(){super(new kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Ns*2*e.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||n!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=n,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ja=class extends Hs{constructor(e,t,i=0,n=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.distance=i,this.angle=n,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new _u}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},yu=class extends zr{constructor(){super(new kt(90,1,.5,500)),this.isPointLightShadow=!0}},bi=class extends Hs{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new yu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Wi=class extends Ya{constructor(e=-1,t=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bu=class extends zr{constructor(){super(new Wi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bn=class extends Hs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new bu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Yn=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var lu=new WeakMap,Za=class extends on{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&Pe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&Pe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=gn.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{lu.has(a)===!0?(n&&n(lu.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return gn.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){n&&n(c),lu.set(l,c),gn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});gn.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var vr=-90,_r=1,Zl=class extends Ct{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new kt(vr,_r,e,t);n.layers=this.layers,this.add(n);let r=new kt(vr,_r,e,t);r.layers=this.layers,this.add(r);let a=new kt(vr,_r,e,t);a.layers=this.layers,this.add(a);let o=new kt(vr,_r,e,t);o.layers=this.layers,this.add(o);let l=new kt(vr,_r,e,t);l.layers=this.layers,this.add(l);let c=new kt(vr,_r,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===nn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Sr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Kl=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Ka=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Qg.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Qg(){this._document.hidden===!1&&this.reset()}var Gu="\\[\\]\\.:\\/",ex=new RegExp("["+Gu+"]","g"),Wu="[^"+Gu+"]",tx="[^"+Gu.replace("\\.","")+"]",ix=/((?:WC+[\/:])*)/.source.replace("WC",Wu),nx=/(WCOD+)?/.source.replace("WCOD",tx),sx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wu),rx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wu),ax=new RegExp("^"+ix+nx+sx+rx+"$"),ox=["material","materials","bones","map"],Mu=class{constructor(e,t,i){let n=i||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Et=class s{constructor(e,t,i){this.path=t,this.parsedPath=i||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,i):new s(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ex,"")}static parseTrackName(e){let t=ax.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);ox.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Pe("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[n];if(a===void 0){let c=t.nodeName;Oe("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=Mu;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lM=new Float32Array(1);var pp=new Ne,Gs=class{constructor(e,t,i=0,n=1/0){this.ray=new vn(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new Ar,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Oe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return pp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pp),this}intersectObject(e,t=!0,i=[]){return Su(e,this,i,t),i.sort(mp),i}intersectObjects(e,t=!0,i=[]){for(let n=0,r=e.length;n<r;n++)Su(e[n],this,i,t);return i.sort(mp),i}};function mp(s,e){return s.distance-e.distance}function Su(s,e,t,i){let n=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(n=!1),n===!0&&i===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)Su(r[a],e,t,!0)}}var Br=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=$e(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos($e(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Zu=class Zu{constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=n,this}};Zu.prototype.isMatrix2=!0;var wu=Zu;var Ja=class extends Dr{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),n=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new Ge;r.setIndex(new Dt(i,1)),r.setAttribute("position",new pe(n,3)),super(r,new Fs({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var Qa=class extends rn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function $u(s,e,t,i){let n=lx(i);switch(t){case Uu:return s*e;case ac:return s*e/n.components*n.byteLength;case oc:return s*e/n.components*n.byteLength;case Ms:return s*e*2/n.components*n.byteLength;case lc:return s*e*2/n.components*n.byteLength;case Fu:return s*e*3/n.components*n.byteLength;case Mi:return s*e*4/n.components*n.byteLength;case cc:return s*e*4/n.components*n.byteLength;case co:case ho:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case uo:case fo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case uc:case fc:return Math.max(s,16)*Math.max(e,8)/4;case hc:case dc:return Math.max(s,8)*Math.max(e,8)/2;case pc:case mc:case xc:case vc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case gc:case po:case _c:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case yc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case bc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Mc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case wc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ec:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ac:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Rc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ic:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Lc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Dc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Nc:case Uc:case Fc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Oc:case zc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case mo:case Bc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function lx(s){switch(s){case pi:case Iu:return{byteLength:1,components:1};case Wr:case Lu:case mt:return{byteLength:2,components:1};case sc:case rc:return{byteLength:2,components:4};case cn:case nc:case mi:return{byteLength:4,components:1};case Du:case Nu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window!="undefined"&&(window.__THREE__?Pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function wm(){let s=null,e=!1,t=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(i=s.requestAnimationFrame(n),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function hx(s){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}var ux=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dx=`#ifdef USE_ALPHAHASH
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
#endif`,fx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,px=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xx=`#ifdef USE_AOMAP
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
#endif`,vx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_x=`#ifdef USE_BATCHING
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
#endif`,yx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wx=`#ifdef USE_IRIDESCENCE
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
#endif`,Ex=`#ifdef USE_BUMPMAP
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
#endif`,Tx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ax=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ix=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Nx=`#define PI 3.141592653589793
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
} // validated`,Ux=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fx=`vec3 transformedNormal = objectNormal;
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
#endif`,Ox=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gx=`#ifdef USE_ENVMAP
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
#endif`,Wx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,$x=`#ifdef USE_ENVMAP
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
#endif`,Xx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qx=`#ifdef USE_ENVMAP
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
#endif`,Yx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jx=`#ifdef USE_GRADIENTMAP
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
}`,Qx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ev=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,iv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,nv=`#ifdef USE_ENVMAP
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
#endif`,sv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,av=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ov=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lv=`PhysicalMaterial material;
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
#endif`,cv=`uniform sampler2D dfgLUT;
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
}`,hv=`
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
#endif`,uv=`#if defined( RE_IndirectDiffuse )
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
#endif`,dv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fv=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,pv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_v=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bv=`#if defined( USE_POINTS_UV )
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
#endif`,Mv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ev=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Av=`#ifdef USE_MORPHTARGETS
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
#endif`,Rv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Iv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Nv=`#ifdef USE_NORMALMAP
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
#endif`,Uv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ov=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$v=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zv=`float getShadowMask() {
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
}`,Kv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jv=`#ifdef USE_SKINNING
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
#endif`,Qv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,e_=`#ifdef USE_SKINNING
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
#endif`,t_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,i_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,n_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,s_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,r_=`#ifdef USE_TRANSMISSION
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
#endif`,a_=`#ifdef USE_TRANSMISSION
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
#endif`,o_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,u_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,d_=`uniform sampler2D t2D;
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
}`,f_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,m_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x_=`#include <common>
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
}`,v_=`#if DEPTH_PACKING == 3200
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
}`,__=`#define DISTANCE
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
}`,y_=`#define DISTANCE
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
}`,b_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,M_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S_=`uniform float scale;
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
}`,w_=`uniform vec3 diffuse;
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
}`,E_=`#include <common>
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
}`,T_=`uniform vec3 diffuse;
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
}`,A_=`#define LAMBERT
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
}`,R_=`#define LAMBERT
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
}`,C_=`#define MATCAP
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
}`,P_=`#define MATCAP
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
}`,I_=`#define NORMAL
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
}`,L_=`#define NORMAL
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
}`,D_=`#define PHONG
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
}`,N_=`#define PHONG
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
}`,U_=`#define STANDARD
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
}`,F_=`#define STANDARD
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
}`,O_=`#define TOON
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
}`,z_=`#define TOON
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
}`,B_=`uniform float size;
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
}`,k_=`uniform vec3 diffuse;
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
}`,H_=`#include <common>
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
}`,V_=`uniform vec3 color;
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
}`,G_=`uniform float rotation;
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
}`,W_=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:ux,alphahash_pars_fragment:dx,alphamap_fragment:fx,alphamap_pars_fragment:px,alphatest_fragment:mx,alphatest_pars_fragment:gx,aomap_fragment:xx,aomap_pars_fragment:vx,batching_pars_vertex:_x,batching_vertex:yx,begin_vertex:bx,beginnormal_vertex:Mx,bsdfs:Sx,iridescence_fragment:wx,bumpmap_pars_fragment:Ex,clipping_planes_fragment:Tx,clipping_planes_pars_fragment:Ax,clipping_planes_pars_vertex:Rx,clipping_planes_vertex:Cx,color_fragment:Px,color_pars_fragment:Ix,color_pars_vertex:Lx,color_vertex:Dx,common:Nx,cube_uv_reflection_fragment:Ux,defaultnormal_vertex:Fx,displacementmap_pars_vertex:Ox,displacementmap_vertex:zx,emissivemap_fragment:Bx,emissivemap_pars_fragment:kx,colorspace_fragment:Hx,colorspace_pars_fragment:Vx,envmap_fragment:Gx,envmap_common_pars_fragment:Wx,envmap_pars_fragment:$x,envmap_pars_vertex:Xx,envmap_physical_pars_fragment:nv,envmap_vertex:qx,fog_vertex:Yx,fog_pars_vertex:jx,fog_fragment:Zx,fog_pars_fragment:Kx,gradientmap_pars_fragment:Jx,lightmap_pars_fragment:Qx,lights_lambert_fragment:ev,lights_lambert_pars_fragment:tv,lights_pars_begin:iv,lights_toon_fragment:sv,lights_toon_pars_fragment:rv,lights_phong_fragment:av,lights_phong_pars_fragment:ov,lights_physical_fragment:lv,lights_physical_pars_fragment:cv,lights_fragment_begin:hv,lights_fragment_maps:uv,lights_fragment_end:dv,lightprobes_pars_fragment:fv,logdepthbuf_fragment:pv,logdepthbuf_pars_fragment:mv,logdepthbuf_pars_vertex:gv,logdepthbuf_vertex:xv,map_fragment:vv,map_pars_fragment:_v,map_particle_fragment:yv,map_particle_pars_fragment:bv,metalnessmap_fragment:Mv,metalnessmap_pars_fragment:Sv,morphinstance_vertex:wv,morphcolor_vertex:Ev,morphnormal_vertex:Tv,morphtarget_pars_vertex:Av,morphtarget_vertex:Rv,normal_fragment_begin:Cv,normal_fragment_maps:Pv,normal_pars_fragment:Iv,normal_pars_vertex:Lv,normal_vertex:Dv,normalmap_pars_fragment:Nv,clearcoat_normal_fragment_begin:Uv,clearcoat_normal_fragment_maps:Fv,clearcoat_pars_fragment:Ov,iridescence_pars_fragment:zv,opaque_fragment:Bv,packing:kv,premultiplied_alpha_fragment:Hv,project_vertex:Vv,dithering_fragment:Gv,dithering_pars_fragment:Wv,roughnessmap_fragment:$v,roughnessmap_pars_fragment:Xv,shadowmap_pars_fragment:qv,shadowmap_pars_vertex:Yv,shadowmap_vertex:jv,shadowmask_pars_fragment:Zv,skinbase_vertex:Kv,skinning_pars_vertex:Jv,skinning_vertex:Qv,skinnormal_vertex:e_,specularmap_fragment:t_,specularmap_pars_fragment:i_,tonemapping_fragment:n_,tonemapping_pars_fragment:s_,transmission_fragment:r_,transmission_pars_fragment:a_,uv_pars_fragment:o_,uv_pars_vertex:l_,uv_vertex:c_,worldpos_vertex:h_,background_vert:u_,background_frag:d_,backgroundCube_vert:f_,backgroundCube_frag:p_,cube_vert:m_,cube_frag:g_,depth_vert:x_,depth_frag:v_,distance_vert:__,distance_frag:y_,equirect_vert:b_,equirect_frag:M_,linedashed_vert:S_,linedashed_frag:w_,meshbasic_vert:E_,meshbasic_frag:T_,meshlambert_vert:A_,meshlambert_frag:R_,meshmatcap_vert:C_,meshmatcap_frag:P_,meshnormal_vert:I_,meshnormal_frag:L_,meshphong_vert:D_,meshphong_frag:N_,meshphysical_vert:U_,meshphysical_frag:F_,meshtoon_vert:O_,meshtoon_frag:z_,points_vert:B_,points_frag:k_,shadow_vert:H_,shadow_frag:V_,sprite_vert:G_,sprite_frag:W_},ve={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new C},probesMax:{value:new C},probesResolution:{value:new C}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},wn={basic:{uniforms:gi([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:gi([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new oe(0)},envMapIntensity:{value:1}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:gi([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:gi([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:gi([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new oe(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:gi([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:gi([ve.points,ve.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:gi([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:gi([ve.common,ve.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:gi([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:gi([ve.sprite,ve.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distance:{uniforms:gi([ve.common,ve.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distance_vert,fragmentShader:Qe.distance_frag},shadow:{uniforms:gi([ve.lights,ve.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};wn.physical={uniforms:gi([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var Vc={r:0,b:0,g:0},$_=new Ne,Em=new Ve;Em.set(-1,0,0,0,1,0,0,0,1);function X_(s,e,t,i,n,r){let a=new oe(0),o=n===!0?0:1,l,c,h=null,u=0,d=null;function f(b){let y=b.isScene===!0?b.background:null;if(y&&y.isTexture){let v=b.backgroundBlurriness>0;y=e.get(y,v)}return y}function p(b){let y=!1,v=f(b);v===null?m(a,o):v&&v.isColor&&(m(v,1),y=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(b,y){let v=f(y);v&&(v.isCubeTexture||v.mapping===lo)?(c===void 0&&(c=new ce(new lt(1,1,1),new Je({name:"BackgroundCubeMaterial",uniforms:qs(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4($_.makeRotationFromEuler(y.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Em),c.material.toneMapped=Ye.getTransfer(v.colorSpace)!==at,(h!==v||u!==v.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ce(new Ut(2,2),new Je({name:"BackgroundMaterial",uniforms:qs(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Ye.getTransfer(v.colorSpace)!==at,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function m(b,y){b.getRGB(Vc,Vu(s)),t.buffers.color.setClear(Vc.r,Vc.g,Vc.b,y,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),o=y,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,m(a,o)},render:p,addToRenderList:x,dispose:g}}function q_(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,a=!1;function o(P,I,N,L,U){let F=!1,V=u(P,L,N,I);r!==V&&(r=V,c(r.object)),F=f(P,L,N,U),F&&p(P,L,N,U),U!==null&&e.update(U,s.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,v(P,I,N,L),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return s.createVertexArray()}function c(P){return s.bindVertexArray(P)}function h(P){return s.deleteVertexArray(P)}function u(P,I,N,L){let U=L.wireframe===!0,F=i[I.id];F===void 0&&(F={},i[I.id]=F);let V=P.isInstancedMesh===!0?P.id:0,Y=F[V];Y===void 0&&(Y={},F[V]=Y);let G=Y[N.id];G===void 0&&(G={},Y[N.id]=G);let K=G[U];return K===void 0&&(K=d(l()),G[U]=K),K}function d(P){let I=[],N=[],L=[];for(let U=0;U<t;U++)I[U]=0,N[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:L,object:P,attributes:{},index:null}}function f(P,I,N,L){let U=r.attributes,F=I.attributes,V=0,Y=N.getAttributes();for(let G in Y)if(Y[G].location>=0){let ie=U[G],ne=F[G];if(ne===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(ne=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(ne=P.instanceColor)),ie===void 0||ie.attribute!==ne||ne&&ie.data!==ne.data)return!0;V++}return r.attributesNum!==V||r.index!==L}function p(P,I,N,L){let U={},F=I.attributes,V=0,Y=N.getAttributes();for(let G in Y)if(Y[G].location>=0){let ie=F[G];ie===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(ie=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(ie=P.instanceColor));let ne={};ne.attribute=ie,ie&&ie.data&&(ne.data=ie.data),U[G]=ne,V++}r.attributes=U,r.attributesNum=V,r.index=L}function x(){let P=r.newAttributes;for(let I=0,N=P.length;I<N;I++)P[I]=0}function m(P){g(P,0)}function g(P,I){let N=r.newAttributes,L=r.enabledAttributes,U=r.attributeDivisors;N[P]=1,L[P]===0&&(s.enableVertexAttribArray(P),L[P]=1),U[P]!==I&&(s.vertexAttribDivisor(P,I),U[P]=I)}function b(){let P=r.newAttributes,I=r.enabledAttributes;for(let N=0,L=I.length;N<L;N++)I[N]!==P[N]&&(s.disableVertexAttribArray(N),I[N]=0)}function y(P,I,N,L,U,F,V){V===!0?s.vertexAttribIPointer(P,I,N,U,F):s.vertexAttribPointer(P,I,N,L,U,F)}function v(P,I,N,L){x();let U=L.attributes,F=N.getAttributes(),V=I.defaultAttributeValues;for(let Y in F){let G=F[Y];if(G.location>=0){let K=U[Y];if(K===void 0&&(Y==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),Y==="instanceColor"&&P.instanceColor&&(K=P.instanceColor)),K!==void 0){let ie=K.normalized,ne=K.itemSize,ae=e.get(K);if(ae===void 0)continue;let ze=ae.buffer,ke=ae.type,We=ae.bytesPerElement,j=ke===s.INT||ke===s.UNSIGNED_INT||K.gpuType===nc;if(K.isInterleavedBufferAttribute){let q=K.data,xe=q.stride,Ue=K.offset;if(q.isInstancedInterleavedBuffer){for(let be=0;be<G.locationSize;be++)g(G.location+be,q.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let be=0;be<G.locationSize;be++)m(G.location+be);s.bindBuffer(s.ARRAY_BUFFER,ze);for(let be=0;be<G.locationSize;be++)y(G.location+be,ne/G.locationSize,ke,ie,xe*We,(Ue+ne/G.locationSize*be)*We,j)}else{if(K.isInstancedBufferAttribute){for(let q=0;q<G.locationSize;q++)g(G.location+q,K.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let q=0;q<G.locationSize;q++)m(G.location+q);s.bindBuffer(s.ARRAY_BUFFER,ze);for(let q=0;q<G.locationSize;q++)y(G.location+q,ne/G.locationSize,ke,ie,ne*We,ne/G.locationSize*q*We,j)}}else if(V!==void 0){let ie=V[Y];if(ie!==void 0)switch(ie.length){case 2:s.vertexAttrib2fv(G.location,ie);break;case 3:s.vertexAttrib3fv(G.location,ie);break;case 4:s.vertexAttrib4fv(G.location,ie);break;default:s.vertexAttrib1fv(G.location,ie)}}}}b()}function S(){M();for(let P in i){let I=i[P];for(let N in I){let L=I[N];for(let U in L){let F=L[U];for(let V in F)h(F[V].object),delete F[V];delete L[U]}}delete i[P]}}function w(P){if(i[P.id]===void 0)return;let I=i[P.id];for(let N in I){let L=I[N];for(let U in L){let F=L[U];for(let V in F)h(F[V].object),delete F[V];delete L[U]}}delete i[P.id]}function T(P){for(let I in i){let N=i[I];for(let L in N){let U=N[L];if(U[P.id]===void 0)continue;let F=U[P.id];for(let V in F)h(F[V].object),delete F[V];delete U[P.id]}}}function _(P){for(let I in i){let N=i[I],L=P.isInstancedMesh===!0?P.id:0,U=N[L];if(U!==void 0){for(let F in U){let V=U[F];for(let Y in V)h(V[Y].object),delete V[Y];delete U[F]}delete N[L],Object.keys(N).length===0&&delete i[I]}}}function M(){A(),a=!0,r!==n&&(r=n,c(r.object))}function A(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:M,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:_,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function Y_(s,e,t){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function j_(s,e,t,i){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(T){return!(T!==Mi&&i.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let _=T===mt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==pi&&T!==mi&&!_&&i.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Pe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&Pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:v,maxSamples:S,samples:w}}function Z_(s){let e=this,t=null,i=0,n=!1,r=!1,a=new ai,o=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!n||p===null||p.length===0||r&&!m)r?h(null):c();else{let b=r?0:i,y=b*4,v=g.clippingState||null;l.value=v,v=h(p,d,y,f);for(let S=0;S!==y;++S)v[S]=t[S];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,v=f;y!==x;++y,v+=4)a.copy(u[y]).applyMatrix4(b,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var Yr=4,K_=6,J_=20,Q_=256,vo=new Wi,nm=new oe,Ku=null,Ju=0,Qu=0,ed=!1,e1=new C,Ys=new C,En=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,n=100,r={}){let{size:a=256,position:o=e1}=r;Ku=this._renderer.getRenderTarget(),Ju=this._renderer.getActiveCubeFace(),Qu=this._renderer.getActiveMipmapLevel(),ed=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,n,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=am(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Ku,Ju,Qu),this._renderer.xr.enabled=ed,e.scissorTest=!1,qr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ys||e.mapping===$s?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ku=this._renderer.getRenderTarget(),Ju=this._renderer.getActiveCubeFace(),Qu=this._renderer.getActiveMipmapLevel(),ed=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:xt,minFilter:xt,generateMipmaps:!1,type:mt,format:Mi,colorSpace:oi,depthBuffer:!1},n=sm(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sm(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=t1(r)),this._blurMaterial=n1(r,e,t),this._ggxMaterial=i1(r,e,t)}return n}_compileMaterial(e){let t=new ce(new Ge,e);this._renderer.compile(t,vo)}_sceneToCubeUV(e,t,i,n,r){let l=new kt(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(nm),u.toneMapping=ln,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(n),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ce(new lt,new Ht({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,m=x.material,g=!1,b=e.background;b?b.isColor&&(m.color.copy(b),e.background=null,g=!0):(m.color.copy(nm),g=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let S=this._cubeSize;qr(n,v*S,y>2?S:0,S,S),u.setRenderTarget(n),g&&u.render(x,l),u.render(e,l)}u.toneMapping=f,u.autoClear=d,e.background=b}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===ys||e.mapping===$s;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=am()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rm());let r=n?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;qr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,vo)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let n=this._lodMeshes.length;for(let r=1;r<n;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let n=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let l=a.uniforms,c=i/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),d=c*1.25,f=u*d,{_lodMax:p}=this,x=this._sizeLods[i],m=3*x*(i>p-Yr?i-p+Yr:0),g=4*(this._cubeSize-x);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=p-t,qr(r,m,g,3*x,2*x),n.setRenderTarget(r),n.render(o,vo),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=p-i,qr(e,m,g,3*x,2*x),n.setRenderTarget(e),n.render(o,vo)}_blur(e,t,i,n){let r=this._pingPongRenderTarget,a=Math.min(n,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,i,a),this._blurPass(r,e,i,i,a)}_blurPass(e,t,i,n,r){let a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[n];l.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-i;let h=this._sizeLods[n],u=3*h*(n>this._lodMax-Yr?n-this._lodMax+Yr:0),d=4*(this._cubeSize-h);qr(t,u,d,3*h,2*h),a.setRenderTarget(t),a.render(l,vo)}};function t1(s){let e=[],t=[],i=s,n=s-Yr+1+K_;for(let r=0;r<n;r++){let a=Math.pow(2,i);e.push(a);let o=1/(a-2),l=-o,c=1+o,h=[l,l,c,l,c,c,l,l,c,c,l,c],u=6,d=6,f=3,p=new Float32Array(f*d*u),x=new Float32Array(f*d*u);for(let g=0;g<u;g++){let b=g%3*2/3-1,y=g>2?0:-1,v=[b,y,0,b+2/3,y,0,b+2/3,y+1,0,b,y,0,b+2/3,y+1,0,b,y+1,0];p.set(v,f*d*g);for(let S=0;S<d;S++){let w=h[S*2]*2-1,T=h[S*2+1]*2-1;g===0?Ys.set(1,T,w):g===1?Ys.set(-w,1,-T):g===2?Ys.set(-w,T,1):g===3?Ys.set(-1,T,-w):g===4?Ys.set(-w,-1,T):Ys.set(w,T,-1),Ys.toArray(x,(g*d+S)*f)}}let m=new Ge;m.setAttribute("position",new Dt(p,f)),m.setAttribute("outputDirection",new Dt(x,f)),t.push(new ce(m,null)),i>Yr&&i--}return{lodMeshes:t,sizeLods:e}}function sm(s,e,t){let i=new vt(s,e,t);return i.texture.mapping=lo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function qr(s,e,t,i,n){s.viewport.set(e,t,i,n),s.scissor.set(e,t,i,n)}function i1(s,e,t){return new Je({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Q_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:$c(),fragmentShader:`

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
		`,blending:Wt,depthTest:!1,depthWrite:!1})}function n1(s,e,t){return new Je({name:"SphericalGaussianBlur",defines:{SAMPLES:J_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:$c(),fragmentShader:`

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
		`,blending:Wt,depthTest:!1,depthWrite:!1})}function rm(){return new Je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$c(),fragmentShader:`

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
		`,blending:Wt,depthTest:!1,depthWrite:!1})}function am(){return new Je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$c(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wt,depthTest:!1,depthWrite:!1})}function $c(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Wc=class extends vt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new La(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new lt(5,5,5),r=new Je({name:"CubemapFromEquirect",uniforms:qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Kt,blending:Wt});r.uniforms.tEquirect.value=t;let a=new ce(n,r),o=t.minFilter;return t.minFilter===qi&&(t.minFilter=xt),new Zl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(r)}};function s1(s){let e=new WeakMap,t=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Vr||f===tc)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Wc(p.height);return x.fromEquirectangularTexture(s,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture){let f=d.mapping,p=f===Vr||f===tc,x=f===ys||f===$s;if(p||x){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new En(s)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let b=d.image;return p&&b&&b.height>0||x&&b&&l(b)?(i===null&&(i=new En(s)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===Vr?d.mapping=ys:f===tc&&(d.mapping=$s),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function r1(s){let e={};function t(i){if(e[i]!==void 0)return e[i];let n=s.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&Is("WebGLRenderer: "+i+" extension not supported."),n}}}function a1(s,e,t,i){let n={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let p in d.attributes)e.remove(d.attributes[p]);d.removeEventListener("dispose",a),delete n[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return n[d.id]===!0||(d.addEventListener("dispose",a),n[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)e.update(d[f],s.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,p=u.attributes.position,x=0;if(p===void 0)return;if(f!==null){let b=f.array;x=f.version;for(let y=0,v=b.length;y<v;y+=3){let S=b[y+0],w=b[y+1],T=b[y+2];d.push(S,w,w,T,T,S)}}else{let b=p.array;x=p.version;for(let y=0,v=b.length/3-1;y<v;y+=3){let S=y+0,w=y+1,T=y+2;d.push(S,w,w,T,T,S)}}let m=new(p.count>=65535?Aa:Ta)(d,1);m.version=x;let g=r.get(u);g&&e.remove(g),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function o1(s,e,t){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(i,d,r,u*a),t.update(d,i,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(i,d,r,u*a,f),t.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];t.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function l1(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:Oe("WebGLInfo: Unknown draw mode:",a);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function c1(s,e,t){let i=new WeakMap,n=new ot;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let M=function(){T.dispose(),i.delete(o),o.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],y=0;f===!0&&(y=1),p===!0&&(y=2),x===!0&&(y=3);let v=o.attributes.position.count*y,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*S*4*u),T=new Ea(w,v,S,u);T.type=mi,T.needsUpdate=!0;let _=y*4;for(let A=0;A<u;A++){let P=m[A],I=g[A],N=b[A],L=v*S*4*A;for(let U=0;U<P.count;U++){let F=U*_;f===!0&&(n.fromBufferAttribute(P,U),w[L+F+0]=n.x,w[L+F+1]=n.y,w[L+F+2]=n.z,w[L+F+3]=0),p===!0&&(n.fromBufferAttribute(I,U),w[L+F+4]=n.x,w[L+F+5]=n.y,w[L+F+6]=n.z,w[L+F+7]=0),x===!0&&(n.fromBufferAttribute(N,U),w[L+F+8]=n.x,w[L+F+9]=n.y,w[L+F+10]=n.z,w[L+F+11]=N.itemSize===4?n.w:1)}}d={count:u,texture:T,size:new se(v,S)},i.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function h1(s,e,t,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var u1={[io]:"LINEAR_TONE_MAPPING",[no]:"REINHARD_TONE_MAPPING",[so]:"CINEON_TONE_MAPPING",[Kn]:"ACES_FILMIC_TONE_MAPPING",[ao]:"AGX_TONE_MAPPING",[oo]:"NEUTRAL_TONE_MAPPING",[ro]:"CUSTOM_TONE_MAPPING"};function d1(s,e,t,i,n,r){let a=new vt(e,t,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new Ge;c.setAttribute("position",new pe([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new pe([0,2,0,0,2,0],2));let h=new Or({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ce(c,h),d=new Wi(-1,1,1,-1,0,1),f=null,p=null,x=!1,m,g=null,b=[],y=!1;this.setSize=function(v,S){a.setSize(v,S),o!==null&&o.setSize(v,S),l!==null&&l.setSize(v,S);for(let w=0;w<b.length;w++){let T=b[w];T.setSize&&T.setSize(v,S)}},this.setEffects=function(v){b=v,y=b.length>0&&b[0].isRenderPass===!0;let S=a.width,w=a.height;b.length>0&&o===null&&(o=new vt(S,w,{type:mt,depthBuffer:!1,stencilBuffer:!1}),l=new vt(S,w,{type:mt,depthBuffer:!1,stencilBuffer:!1}));for(let T=0;T<b.length;T++){let _=b[T];_.setSize&&_.setSize(S,w)}},this.begin=function(v,S){if(x||v.toneMapping===ln&&b.length===0)return!1;if(g=S,S!==null){let w=S.width,T=S.height;(a.width!==w||a.height!==T)&&this.setSize(w,T)}return y===!1&&v.setRenderTarget(a),m=v.toneMapping,v.toneMapping=ln,!0},this.hasRenderPass=function(){return y},this.end=function(v,S){v.toneMapping=m,x=!0;let w=a,T=o;for(let _=0;_<b.length;_++){let M=b[_];M.enabled!==!1&&(M.render(v,T,w,S),M.needsSwap!==!1&&(w=T,T=T===o?l:o))}if(f!==v.outputColorSpace||p!==v.toneMapping){f=v.outputColorSpace,p=v.toneMapping,h.defines={},Ye.getTransfer(f)===at&&(h.defines.SRGB_TRANSFER="");let _=u1[p];_&&(h.defines[_]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=w.texture,v.setRenderTarget(g),v.render(u,d),g=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var Tm=new Zt,nd=new Hi(1,1),Am=new Ea,Rm=new Pl,Cm=new La,om=[],lm=[],cm=new Float32Array(16),hm=new Float32Array(9),um=new Float32Array(4);function Kr(s,e,t){let i=s[0];if(i<=0||i>0)return s;let n=e*t,r=om[n];if(r===void 0&&(r=new Float32Array(n),om[n]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Jt(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function Qt(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function Xc(s,e){let t=lm[e];t===void 0&&(t=new Int32Array(e),lm[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function f1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function p1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;s.uniform2fv(this.addr,e),Qt(t,e)}}function m1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;s.uniform3fv(this.addr,e),Qt(t,e)}}function g1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;s.uniform4fv(this.addr,e),Qt(t,e)}}function x1(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,i))return;um.set(i),s.uniformMatrix2fv(this.addr,!1,um),Qt(t,i)}}function v1(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,i))return;hm.set(i),s.uniformMatrix3fv(this.addr,!1,hm),Qt(t,i)}}function _1(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,i))return;cm.set(i),s.uniformMatrix4fv(this.addr,!1,cm),Qt(t,i)}}function y1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function b1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;s.uniform2iv(this.addr,e),Qt(t,e)}}function M1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;s.uniform3iv(this.addr,e),Qt(t,e)}}function S1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;s.uniform4iv(this.addr,e),Qt(t,e)}}function w1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function E1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;s.uniform2uiv(this.addr,e),Qt(t,e)}}function T1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;s.uniform3uiv(this.addr,e),Qt(t,e)}}function A1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;s.uniform4uiv(this.addr,e),Qt(t,e)}}function R1(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(nd.compareFunction=t.isReversedDepthBuffer()?Hc:kc,r=nd):r=Tm,t.setTexture2D(e||r,n)}function C1(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||Rm,n)}function P1(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||Cm,n)}function I1(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Am,n)}function L1(s){switch(s){case 5126:return f1;case 35664:return p1;case 35665:return m1;case 35666:return g1;case 35674:return x1;case 35675:return v1;case 35676:return _1;case 5124:case 35670:return y1;case 35667:case 35671:return b1;case 35668:case 35672:return M1;case 35669:case 35673:return S1;case 5125:return w1;case 36294:return E1;case 36295:return T1;case 36296:return A1;case 35678:case 36198:case 36298:case 36306:case 35682:return R1;case 35679:case 36299:case 36307:return C1;case 35680:case 36300:case 36308:case 36293:return P1;case 36289:case 36303:case 36311:case 36292:return I1}}function D1(s,e){s.uniform1fv(this.addr,e)}function N1(s,e){let t=Kr(e,this.size,2);s.uniform2fv(this.addr,t)}function U1(s,e){let t=Kr(e,this.size,3);s.uniform3fv(this.addr,t)}function F1(s,e){let t=Kr(e,this.size,4);s.uniform4fv(this.addr,t)}function O1(s,e){let t=Kr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function z1(s,e){let t=Kr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function B1(s,e){let t=Kr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function k1(s,e){s.uniform1iv(this.addr,e)}function H1(s,e){s.uniform2iv(this.addr,e)}function V1(s,e){s.uniform3iv(this.addr,e)}function G1(s,e){s.uniform4iv(this.addr,e)}function W1(s,e){s.uniform1uiv(this.addr,e)}function $1(s,e){s.uniform2uiv(this.addr,e)}function X1(s,e){s.uniform3uiv(this.addr,e)}function q1(s,e){s.uniform4uiv(this.addr,e)}function Y1(s,e,t){let i=this.cache,n=e.length,r=Xc(t,n);Jt(i,r)||(s.uniform1iv(this.addr,r),Qt(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=nd:a=Tm;for(let o=0;o!==n;++o)t.setTexture2D(e[o]||a,r[o])}function j1(s,e,t){let i=this.cache,n=e.length,r=Xc(t,n);Jt(i,r)||(s.uniform1iv(this.addr,r),Qt(i,r));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||Rm,r[a])}function Z1(s,e,t){let i=this.cache,n=e.length,r=Xc(t,n);Jt(i,r)||(s.uniform1iv(this.addr,r),Qt(i,r));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||Cm,r[a])}function K1(s,e,t){let i=this.cache,n=e.length,r=Xc(t,n);Jt(i,r)||(s.uniform1iv(this.addr,r),Qt(i,r));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||Am,r[a])}function J1(s){switch(s){case 5126:return D1;case 35664:return N1;case 35665:return U1;case 35666:return F1;case 35674:return O1;case 35675:return z1;case 35676:return B1;case 5124:case 35670:return k1;case 35667:case 35671:return H1;case 35668:case 35672:return V1;case 35669:case 35673:return G1;case 5125:return W1;case 36294:return $1;case 36295:return X1;case 36296:return q1;case 35678:case 36198:case 36298:case 36306:case 35682:return Y1;case 35679:case 36299:case 36307:return j1;case 35680:case 36300:case 36308:case 36293:return Z1;case 36289:case 36303:case 36311:case 36292:return K1}}var sd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=L1(t.type)}},rd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=J1(t.type)}},ad=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(e,t[o.id],i)}}},td=/(\w+)(\])?(\[|\.)?/g;function dm(s,e){s.seq.push(e),s.map[e.id]=e}function Q1(s,e,t){let i=s.name,n=i.length;for(td.lastIndex=0;;){let r=td.exec(i),a=td.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){dm(t,c===void 0?new sd(o,s,e):new rd(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new ad(o),dm(t,u)),t=u}}}var jr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Q1(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(e,t,i,n){let r=this.map[t];r!==void 0&&r.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,r=e.length;n!==r;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function fm(s,e,t){let i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}var ey=37297,ty=0;function iy(s,e){let t=s.split(`
`),i=[],n=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var pm=new Ve;function ny(s){Ye._getMatrix(pm,Ye.workingColorSpace,s);let e=`mat3( ${pm.elements.map(t=>t.toFixed(4))} )`;switch(Ye.getTransfer(s)){case Sa:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return Pe("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function mm(s,e,t){let i=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+iy(s.getShaderSource(e),o)}else return r}function sy(s,e){let t=ny(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var ry={[io]:"Linear",[no]:"Reinhard",[so]:"Cineon",[Kn]:"ACESFilmic",[ao]:"AgX",[oo]:"Neutral",[ro]:"Custom"};function ay(s,e){let t=ry[e];return t===void 0?(Pe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Gc=new C;function oy(){Ye.getLuminanceCoefficients(Gc);let s=Gc.x.toFixed(4),e=Gc.y.toFixed(4),t=Gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ly(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yo).join(`
`)}function cy(s){let e=[];for(let t in s){let i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function hy(s,e){let t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(e,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function yo(s){return s!==""}function gm(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var uy=/^[ \t]*#include +<([\w\d./]+)>/gm;function od(s){return s.replace(uy,fy)}var dy=new Map;function fy(s,e){let t=Qe[e];if(t===void 0){let i=dy.get(e);if(i!==void 0)t=Qe[i],Pe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return od(t)}var py=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vm(s){return s.replace(py,my)}function my(s,e,t,i){let n="";for(let r=parseInt(e);r<parseInt(t);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function _m(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var gy={[jn]:"SHADOWMAP_TYPE_PCF",[kr]:"SHADOWMAP_TYPE_VSM"};function xy(s){return gy[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var vy={[ys]:"ENVMAP_TYPE_CUBE",[$s]:"ENVMAP_TYPE_CUBE",[lo]:"ENVMAP_TYPE_CUBE_UV"};function _y(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":vy[s.envMapMode]||"ENVMAP_TYPE_CUBE"}var yy={[$s]:"ENVMAP_MODE_REFRACTION"};function by(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":yy[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var My={[ec]:"ENVMAP_BLENDING_MULTIPLY",[Dp]:"ENVMAP_BLENDING_MIX",[Np]:"ENVMAP_BLENDING_ADD"};function Sy(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":My[s.combine]||"ENVMAP_BLENDING_NONE"}function wy(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Ey(s,e,t,i){let n=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=xy(t),c=_y(t),h=by(t),u=Sy(t),d=wy(t),f=ly(t),p=cy(r),x=n.createProgram(),m,g,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(yo).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(yo).join(`
`),g.length>0&&(g+=`
`)):(m=[_m(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yo).join(`
`),g=[_m(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ln?"#define TONE_MAPPING":"",t.toneMapping!==ln?Qe.tonemapping_pars_fragment:"",t.toneMapping!==ln?ay("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,sy("linearToOutputTexel",t.outputColorSpace),oy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(yo).join(`
`)),a=od(a),a=gm(a,t),a=xm(a,t),o=od(o),o=gm(o,t),o=xm(o,t),a=vm(a),o=vm(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===Bu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=b+m+a,v=b+g+o,S=fm(n,n.VERTEX_SHADER,y),w=fm(n,n.FRAGMENT_SHADER,v);n.attachShader(x,S),n.attachShader(x,w),t.index0AttributeName!==void 0?n.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function T(P){if(s.debug.checkShaderErrors){let I=n.getProgramInfoLog(x)||"",N=n.getShaderInfoLog(S)||"",L=n.getShaderInfoLog(w)||"",U=I.trim(),F=N.trim(),V=L.trim(),Y=!0,G=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(Y=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,x,S,w);else{let K=mm(n,S,"vertex"),ie=mm(n,w,"fragment");Oe("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+K+`
`+ie)}else U!==""?Pe("WebGLProgram: Program Info Log:",U):(F===""||V==="")&&(G=!1);G&&(P.diagnostics={runnable:Y,programLog:U,vertexShader:{log:F,prefix:m},fragmentShader:{log:V,prefix:g}})}n.deleteShader(S),n.deleteShader(w),_=new jr(n,x),M=hy(n,x)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=n.getProgramParameter(x,ey)),A},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ty++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=w,this}var Ty=0,ld=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new cd(e),t.set(e,i)),i}},cd=class{constructor(e){this.id=Ty++,this.code=e,this.usedTimes=0}};function Ay(s){return s===Ms||s===po||s===mo}function Ry(s,e,t,i,n,r){let a=new Ar,o=new ld,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function x(_,M,A,P,I,N){let L=P.fog,U=I.geometry,F=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,Y=e.get(_.envMap||F,V),G=Y&&Y.mapping===lo?Y.image.height:null,K=f[_.type];_.precision!==null&&(d=i.getMaxPrecision(_.precision),d!==_.precision&&Pe("WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let ie=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ne=ie!==void 0?ie.length:0,ae=0;U.morphAttributes.position!==void 0&&(ae=1),U.morphAttributes.normal!==void 0&&(ae=2),U.morphAttributes.color!==void 0&&(ae=3);let ze,ke,We,j;if(K){let At=wn[K];ze=At.vertexShader,ke=At.fragmentShader}else{ze=_.vertexShader,ke=_.fragmentShader;let At=o.getVertexShaderStage(_),ft=o.getFragmentShaderStage(_);o.update(_,At,ft),We=At.id,j=ft.id}let q=s.getRenderTarget(),xe=s.state.buffers.depth.getReversed(),Ue=I.isInstancedMesh===!0,be=I.isBatchedMesh===!0,He=!!_.map,Ft=!!_.matcap,qe=!!Y,nt=!!_.aoMap,dt=!!_.lightMap,je=!!_.bumpMap&&_.wireframe===!1,bt=!!_.normalMap,Bt=!!_.displacementMap,ti=!!_.emissiveMap,St=!!_.metalnessMap,Lt=!!_.roughnessMap,z=_.anisotropy>0,Xt=_.clearcoat>0,st=_.dispersion>0,D=_.retroreflectivity>0,E=_.iridescence>0,k=_.sheen>0,X=_.transmission>0,J=z&&!!_.anisotropyMap,le=Xt&&!!_.clearcoatMap,de=Xt&&!!_.clearcoatNormalMap,Q=Xt&&!!_.clearcoatRoughnessMap,te=E&&!!_.iridescenceMap,fe=E&&!!_.iridescenceThicknessMap,Ie=k&&!!_.sheenColorMap,ue=k&&!!_.sheenRoughnessMap,he=!!_.specularMap,Te=!!_.specularColorMap,De=!!_.specularIntensityMap,Be=X&&!!_.transmissionMap,B=X&&!!_.thicknessMap,me=!!_.gradientMap,ee=!!_.alphaMap,ge=_.alphaTest>0,Me=!!_.alphaHash,re=!!_.extensions,Fe=ln;_.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Fe=s.toneMapping);let Ce={shaderID:K,shaderType:_.type,shaderName:_.name,vertexShader:ze,fragmentShader:ke,defines:_.defines,customVertexShaderID:We,customFragmentShaderID:j,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:be,batchingColor:be&&I._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&I.instanceColor!==null,instancingMorph:Ue&&I.morphTexture!==null,outputColorSpace:q===null?s.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Ye.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:He,matcap:Ft,envMap:qe,envMapMode:qe&&Y.mapping,envMapCubeUVHeight:G,aoMap:nt,lightMap:dt,bumpMap:je,normalMap:bt,displacementMap:Bt,emissiveMap:ti,normalMapObjectSpace:bt&&_.normalMapType===zp,normalMapTangentSpace:bt&&_.normalMapType===Xr,packedNormalMap:bt&&_.normalMapType===Xr&&Ay(_.normalMap.format),metalnessMap:St,roughnessMap:Lt,anisotropy:z,anisotropyMap:J,clearcoat:Xt,clearcoatMap:le,clearcoatNormalMap:de,clearcoatRoughnessMap:Q,dispersion:st,retroreflection:D,iridescence:E,iridescenceMap:te,iridescenceThicknessMap:fe,sheen:k,sheenColorMap:Ie,sheenRoughnessMap:ue,specularMap:he,specularColorMap:Te,specularIntensityMap:De,transmission:X,transmissionMap:Be,thicknessMap:B,gradientMap:me,opaque:_.transparent===!1&&_.blending===Hr&&_.alphaToCoverage===!1,alphaMap:ee,alphaTest:ge,alphaHash:Me,combine:_.combine,mapUv:He&&p(_.map.channel),aoMapUv:nt&&p(_.aoMap.channel),lightMapUv:dt&&p(_.lightMap.channel),bumpMapUv:je&&p(_.bumpMap.channel),normalMapUv:bt&&p(_.normalMap.channel),displacementMapUv:Bt&&p(_.displacementMap.channel),emissiveMapUv:ti&&p(_.emissiveMap.channel),metalnessMapUv:St&&p(_.metalnessMap.channel),roughnessMapUv:Lt&&p(_.roughnessMap.channel),anisotropyMapUv:J&&p(_.anisotropyMap.channel),clearcoatMapUv:le&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:de&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&p(_.clearcoatRoughnessMap.channel),iridescenceMapUv:te&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:ue&&p(_.sheenRoughnessMap.channel),specularMapUv:he&&p(_.specularMap.channel),specularColorMapUv:Te&&p(_.specularColorMap.channel),specularIntensityMapUv:De&&p(_.specularIntensityMap.channel),transmissionMapUv:Be&&p(_.transmissionMap.channel),thicknessMapUv:B&&p(_.thicknessMap.channel),alphaMapUv:ee&&p(_.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(bt||z),vertexNormals:!!U.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!U.attributes.uv&&(He||ee),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||U.attributes.normal===void 0&&bt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xe,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:ae,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:N.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:Fe,decodeVideoTexture:He&&_.map.isVideoTexture===!0&&Ye.getTransfer(_.map.colorSpace)===at,decodeVideoTextureEmissive:ti&&_.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(_.emissiveMap.colorSpace)===at,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Xe,flipSided:_.side===Kt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:re&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&_.extensions.multiDraw===!0||be)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function m(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let A in _.defines)M.push(A),M.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(g(M,_),b(M,_),M.push(s.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function g(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapCubeUVHeight),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.morphAttributeCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function b(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let M=f[_.type],A;if(M){let P=wn[M];A=li.clone(P.uniforms)}else A=_.uniforms;return A}function v(_,M){let A=h.get(M);return A!==void 0?++A.usedTimes:(A=new Ey(s,M,_,n),c.push(A),h.set(M,A)),A}function S(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function T(){o.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:y,acquireProgram:v,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:T}}function Cy(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:r}}function Py(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function ym(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function bm(){let s=[],e=0,t=[],i=[],n=[];function r(){e=0,t.length=0,i.length=0,n.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,m,g){let b=s[e];return b===void 0?(b={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},s[e]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=p,b.materialVariant=a(d),b.groupOrder=x,b.renderOrder=d.renderOrder,b.z=m,b.group=g),e++,b}function l(d,f,p,x,m,g,b){b.reversedDepth===!0&&(m=-m);let y=o(d,f,p,x,m,g);p.transmission>0?i.push(y):p.transparent===!0?n.push(y):t.push(y)}function c(d,f,p,x,m,g){let b=o(d,f,p,x,m,g);p.transmission>0?i.unshift(b):p.transparent===!0?n.unshift(b):t.unshift(b)}function h(d,f){t.length>1&&t.sort(d||Py),i.length>1&&i.sort(f||ym),n.length>1&&n.sort(f||ym)}function u(){for(let d=e,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function Iy(){let s=new WeakMap;function e(i,n){let r=s.get(i),a;return r===void 0?(a=new bm,s.set(i,[a])):n>=r.length?(a=new bm,r.push(a)):a=r[n],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Ly(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new oe};break;case"SpotLight":t={position:new C,direction:new C,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":t={color:new oe,position:new C,halfWidth:new C,halfHeight:new C};break}return s[e.id]=t,t}}}function Dy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Ny=0;function Uy(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Fy(s){let e=new Ly,t=Dy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new C);let n=new C,r=new Ne,a=new Ne;function o(c){let h=0,u=0,d=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,b=0,y=0,v=0,S=0,w=0,T=0,_=0,M=0,A=0;c.sort(Uy);for(let I=0,N=c.length;I<N;I++){let L=c[I],U=L.color,F=L.intensity,V=L.distance,Y=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ms?Y=L.shadow.map.texture:Y=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=U.r*F,u+=U.g*F,d+=U.b*F;else if(L.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(L.sh.coefficients[G],F);A++}else if(L.isSunLight){let G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let K=L.shadow,ie=t.get(L);ie.shadowIntensity=K.intensity,ie.shadowBias=K.bias,ie.shadowNormalBias=K.normalBias,ie.shadowRadius=K.radius,ie.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[p]=ie,i.sunShadowMap[p]=Y;let ne=K.getViewportCount();for(let ae=0;ae<ne;ae++)i.sunShadowMatrix[x+ae]=K.getMatrix(ae),i.sunShadowCascade[x+ae]=K._cascadeData[ae];x+=ne,p++}i.sun[f]=G,f++}else if(L.isDirectionalLight){let G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let K=L.shadow,ie=t.get(L);ie.shadowIntensity=K.intensity,ie.shadowBias=K.bias,ie.shadowNormalBias=K.normalBias,ie.shadowRadius=K.radius,ie.shadowMapSize=K.mapSize,i.directionalShadow[m]=ie,i.directionalShadowMap[m]=Y,i.directionalShadowMatrix[m]=L.shadow.matrix,S++}i.directional[m]=G,m++}else if(L.isSpotLight){let G=e.get(L);G.position.setFromMatrixPosition(L.matrixWorld),G.color.copy(U).multiplyScalar(F),G.distance=V,G.coneCos=Math.cos(L.angle),G.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),G.decay=L.decay,i.spot[b]=G;let K=L.shadow;if(L.map&&(i.spotLightMap[_]=L.map,_++,K.updateMatrices(L),L.castShadow&&M++),i.spotLightMatrix[b]=K.matrix,L.castShadow){let ie=t.get(L);ie.shadowIntensity=K.intensity,ie.shadowBias=K.bias,ie.shadowNormalBias=K.normalBias,ie.shadowRadius=K.radius,ie.shadowMapSize=K.mapSize,i.spotShadow[b]=ie,i.spotShadowMap[b]=Y,T++}b++}else if(L.isRectAreaLight){let G=e.get(L);G.color.copy(U).multiplyScalar(F),G.halfWidth.set(L.width*.5,0,0),G.halfHeight.set(0,L.height*.5,0),i.rectArea[y]=G,y++}else if(L.isPointLight){let G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),G.distance=L.distance,G.decay=L.decay,L.castShadow){let K=L.shadow,ie=t.get(L);ie.shadowIntensity=K.intensity,ie.shadowBias=K.bias,ie.shadowNormalBias=K.normalBias,ie.shadowRadius=K.radius,ie.shadowMapSize=K.mapSize,ie.shadowCameraNear=K.camera.near,ie.shadowCameraFar=K.camera.far,i.pointShadow[g]=ie,i.pointShadowMap[g]=Y,i.pointShadowMatrix[g]=L.shadow.matrix,w++}i.point[g]=G,g++}else if(L.isHemisphereLight){let G=e.get(L);G.skyColor.copy(L.color).multiplyScalar(F),G.groundColor.copy(L.groundColor).multiplyScalar(F),i.hemi[v]=G,v++}}y>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let P=i.hash;(P.sunLength!==f||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==b||P.rectAreaLength!==y||P.hemiLength!==v||P.numSunShadows!==p||P.numDirectionalShadows!==S||P.numPointShadows!==w||P.numSpotShadows!==T||P.numSpotMaps!==_||P.numLightProbes!==A)&&(i.sun.length=f,i.directional.length=m,i.spot.length=b,i.rectArea.length=y,i.point.length=g,i.hemi.length=v,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=T,i.spotShadowMap.length=T,i.spotLightMatrix.length=T+_-M,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=A,P.sunLength=f,P.directionalLength=m,P.pointLength=g,P.spotLength=b,P.rectAreaLength=y,P.hemiLength=v,P.numSunShadows=p,P.numDirectionalShadows=S,P.numPointShadows=w,P.numSpotShadows=T,P.numSpotMaps=_,P.numLightProbes=A,i.version=Ny++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let b=0,y=c.length;b<y;b++){let v=c[b];if(v.isSunLight){let S=i.sun[u];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(g),u++}else if(v.isDirectionalLight){let S=i.directional[d];S.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(g),d++}else if(v.isSpotLight){let S=i.spot[p];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let S=i.rectArea[x];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let S=i.point[f];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let S=i.hemi[m];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Mm(s){let e=new Fy(s),t=[],i=[],n=[];function r(d){u.camera=d,t.length=0,i.length=0,n.length=0}function a(d){t.push(d)}function o(d){i.push(d)}function l(d){n.push(d)}function c(){e.setup(t)}function h(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function Oy(s){let e=new WeakMap;function t(n,r=0){let a=e.get(n),o;return a===void 0?(o=new Mm(s),e.set(n,[o])):r>=a.length?(o=new Mm(s),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var zy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,By=`uniform sampler2D shadow_pass;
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
}`,ky=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],Hy=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Sm=new Ne,_o=new C,id=new C;function Vy(s,e,t){let i=new Lr,n=new se,r=new se,a=new ot,o=new Hl,l=new Vl,c={},h=t.maxTextureSize,u={[$i]:Kt,[Kt]:$i,[Xe]:Xe},d=new Je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:zy,fragmentShader:By}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ge;p.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ce(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jn;let g=this.type;this.render=function(w,T,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===vp&&(Pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=jn);let M=s.getRenderTarget(),A=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),I=s.state;I.setBlending(Wt),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let N=g!==this.type;N&&T.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(U=>U.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,U=w.length;L<U;L++){let F=w[L],V=F.shadow;if(V===void 0){Pe("WebGLShadowMap:",F,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;n.copy(V.mapSize);let Y=V.getFrameExtents();n.multiply(Y),r.copy(V.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/Y.x),n.x=r.x*Y.x,V.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/Y.y),n.y=r.y*Y.y,V.mapSize.y=r.y));let G=s.state.buffers.depth.getReversed();if(V.camera._reversedDepth=G,V.map===null||N===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===kr){if(F.isPointLight){Pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new vt(n.x,n.y,{format:Ms,type:mt,minFilter:xt,magFilter:xt,generateMipmaps:!1}),V.map.texture.name=F.name+".shadowMap",V.map.depthTexture=new Hi(n.x,n.y,mi),V.map.depthTexture.name=F.name+".shadowMapDepth",V.map.depthTexture.format=xn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Nt,V.map.depthTexture.magFilter=Nt}else F.isPointLight?(V.map=new Wc(n.x),V.map.depthTexture=new Dl(n.x,cn)):(V.map=new vt(n.x,n.y),V.map.depthTexture=new Hi(n.x,n.y,cn)),V.map.depthTexture.name=F.name+".shadowMap",V.map.depthTexture.format=xn,this.type===jn?(V.map.depthTexture.compareFunction=G?Hc:kc,V.map.depthTexture.minFilter=xt,V.map.depthTexture.magFilter=xt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Nt,V.map.depthTexture.magFilter=Nt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==n.x||V.map.height!==n.y)&&V.map.setSize(n.x,n.y);let K=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();F.isPointLight!==!0&&V.updateMatrices(F,_);for(let ie=0;ie<K;ie++){let ne=V.getCamera(ie);if(F.isPointLight){let ae=V.camera,ze=V.matrix,ke=F.distance||ae.far;ke!==ae.far&&(ae.far=ke,ae.updateProjectionMatrix()),_o.setFromMatrixPosition(F.matrixWorld),ae.position.copy(_o),id.copy(ae.position),id.add(ky[ie]),ae.up.copy(Hy[ie]),ae.lookAt(id),ae.updateMatrixWorld(),ze.makeTranslation(-_o.x,-_o.y,-_o.z),Sm.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Sm,ae.coordinateSystem,ae.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)s.setRenderTarget(V.map,ie),s.clear();else{ie===0&&(s.setRenderTarget(V.map),s.clear());let ae=V.getViewport(ie);a.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),I.viewport(a)}i=V.getFrustum(ie),v(T,_,ne,F,this.type)}V.isPointLightShadow!==!0&&this.type===kr&&b(V,_),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(M,A,P)};function b(w,T){let _=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new vt(n.x,n.y,{format:Ms,type:mt}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(T,null,_,d,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(T,null,_,f,x,null)}function y(w,T,_,M){let A=null,P=_.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)A=P;else if(A=_.isPointLight===!0?l:o,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let I=A.uuid,N=T.uuid,L=c[I];L===void 0&&(L={},c[I]=L);let U=L[N];U===void 0&&(U=A.clone(),L[N]=U,T.addEventListener("dispose",S)),A=U}if(A.visible=T.visible,A.wireframe=T.wireframe,M===kr?A.side=T.shadowSide!==null?T.shadowSide:T.side:A.side=T.shadowSide!==null?T.shadowSide:u[T.side],A.alphaMap=T.alphaMap,A.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,A.map=T.map,A.clipShadows=T.clipShadows,A.clippingPlanes=T.clippingPlanes,A.clipIntersection=T.clipIntersection,A.displacementMap=T.displacementMap,A.displacementScale=T.displacementScale,A.displacementBias=T.displacementBias,A.wireframeLinewidth=T.wireframeLinewidth,A.linewidth=T.linewidth,_.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let I=s.properties.get(A);I.light=_}return A}function v(w,T,_,M,A){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&A===kr)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,w.matrixWorld);let N=e.update(w),L=w.material;if(Array.isArray(L)){let U=N.groups;for(let F=0,V=U.length;F<V;F++){let Y=U[F],G=L[Y.materialIndex];if(G&&G.visible){let K=y(w,G,M,A);w.onBeforeShadow(s,w,T,_,N,K,Y),s.renderBufferDirect(_,null,N,K,w,Y),w.onAfterShadow(s,w,T,_,N,K,Y)}}}else if(L.visible){let U=y(w,L,M,A);w.onBeforeShadow(s,w,T,_,N,U,null),s.renderBufferDirect(_,null,N,U,w,null),w.onAfterShadow(s,w,T,_,N,U,null)}}let I=w.children;for(let N=0,L=I.length;N<L;N++)v(I[N],T,_,M,A)}function S(w){w.target.removeEventListener("dispose",S);for(let _ in c){let M=c[_],A=w.target.uuid;A in M&&(M[A].dispose(),delete M[A])}}}function Gy(s,e){function t(){let B=!1,me=new ot,ee=null,ge=new ot(0,0,0,0);return{setMask:function(Me){ee!==Me&&!B&&(s.colorMask(Me,Me,Me,Me),ee=Me)},setLocked:function(Me){B=Me},setClear:function(Me,re,Fe,Ce,At){At===!0&&(Me*=Ce,re*=Ce,Fe*=Ce),me.set(Me,re,Fe,Ce),ge.equals(me)===!1&&(s.clearColor(Me,re,Fe,Ce),ge.copy(me))},reset:function(){B=!1,ee=null,ge.set(-1,0,0,0)}}}function i(){let B=!1,me=!1,ee=null,ge=null,Me=null;return{setReversed:function(re){if(me!==re){let Fe=e.get("EXT_clip_control");re?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),me=re;let Ce=Me;Me=null,this.setClear(Ce)}},getReversed:function(){return me},setTest:function(re){re?q(s.DEPTH_TEST):xe(s.DEPTH_TEST)},setMask:function(re){ee!==re&&!B&&(s.depthMask(re),ee=re)},setFunc:function(re){if(me&&(re=jp[re]),ge!==re){switch(re){case Ml:s.depthFunc(s.NEVER);break;case br:s.depthFunc(s.ALWAYS);break;case Sl:s.depthFunc(s.LESS);break;case Mr:s.depthFunc(s.LEQUAL);break;case wl:s.depthFunc(s.EQUAL);break;case El:s.depthFunc(s.GEQUAL);break;case Tl:s.depthFunc(s.GREATER);break;case Al:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ge=re}},setLocked:function(re){B=re},setClear:function(re){Me!==re&&(Me=re,me&&(re=1-re),s.clearDepth(re))},reset:function(){B=!1,ee=null,ge=null,Me=null,me=!1}}}function n(){let B=!1,me=null,ee=null,ge=null,Me=null,re=null,Fe=null,Ce=null,At=null;return{setTest:function(ft){B||(ft?q(s.STENCIL_TEST):xe(s.STENCIL_TEST))},setMask:function(ft){me!==ft&&!B&&(s.stencilMask(ft),me=ft)},setFunc:function(ft,Ki,fn){(ee!==ft||ge!==Ki||Me!==fn)&&(s.stencilFunc(ft,Ki,fn),ee=ft,ge=Ki,Me=fn)},setOp:function(ft,Ki,fn){(re!==ft||Fe!==Ki||Ce!==fn)&&(s.stencilOp(ft,Ki,fn),re=ft,Fe=Ki,Ce=fn)},setLocked:function(ft){B=ft},setClear:function(ft){At!==ft&&(s.clearStencil(ft),At=ft)},reset:function(){B=!1,me=null,ee=null,ge=null,Me=null,re=null,Fe=null,Ce=null,At=null}}}let r=new t,a=new i,o=new n,l=new WeakMap,c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,b=null,y=null,v=null,S=null,w=null,T=null,_=new oe(0,0,0),M=0,A=!1,P=null,I=null,N=null,L=null,U=null,F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Y=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(G)[1]),V=Y>=1):G.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),V=Y>=2);let K=null,ie={},ne=s.getParameter(s.SCISSOR_BOX),ae=s.getParameter(s.VIEWPORT),ze=new ot().fromArray(ne),ke=new ot().fromArray(ae);function We(B,me,ee,ge){let Me=new Uint8Array(4),re=s.createTexture();s.bindTexture(B,re),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Fe=0;Fe<ee;Fe++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(me,0,s.RGBA,1,1,ge,0,s.RGBA,s.UNSIGNED_BYTE,Me):s.texImage2D(me+Fe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Me);return re}let j={};j[s.TEXTURE_2D]=We(s.TEXTURE_2D,s.TEXTURE_2D,1),j[s.TEXTURE_CUBE_MAP]=We(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[s.TEXTURE_2D_ARRAY]=We(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),j[s.TEXTURE_3D]=We(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),q(s.DEPTH_TEST),a.setFunc(Mr),je(!1),bt(Eu),q(s.CULL_FACE),nt(Wt);function q(B){h[B]!==!0&&(s.enable(B),h[B]=!0)}function xe(B){h[B]!==!1&&(s.disable(B),h[B]=!1)}function Ue(B,me){return d[B]!==me?(s.bindFramebuffer(B,me),d[B]=me,B===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=me),B===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=me),!0):!1}function be(B,me){let ee=p,ge=!1;if(B){ee=f.get(me),ee===void 0&&(ee=[],f.set(me,ee));let Me=B.textures;if(ee.length!==Me.length||ee[0]!==s.COLOR_ATTACHMENT0){for(let re=0,Fe=Me.length;re<Fe;re++)ee[re]=s.COLOR_ATTACHMENT0+re;ee.length=Me.length,ge=!0}}else ee[0]!==s.BACK&&(ee[0]=s.BACK,ge=!0);ge&&s.drawBuffers(ee)}function He(B){return x!==B?(s.useProgram(B),x=B,!0):!1}let Ft={[Xi]:s.FUNC_ADD,[_p]:s.FUNC_SUBTRACT,[yp]:s.FUNC_REVERSE_SUBTRACT};Ft[bp]=s.MIN,Ft[Mp]=s.MAX;let qe={[Ws]:s.ZERO,[Sp]:s.ONE,[wp]:s.SRC_COLOR,[Ru]:s.SRC_ALPHA,[Rp]:s.SRC_ALPHA_SATURATE,[to]:s.DST_COLOR,[eo]:s.DST_ALPHA,[Ep]:s.ONE_MINUS_SRC_COLOR,[Cu]:s.ONE_MINUS_SRC_ALPHA,[Ap]:s.ONE_MINUS_DST_COLOR,[Tp]:s.ONE_MINUS_DST_ALPHA,[Cp]:s.CONSTANT_COLOR,[Pp]:s.ONE_MINUS_CONSTANT_COLOR,[Ip]:s.CONSTANT_ALPHA,[Lp]:s.ONE_MINUS_CONSTANT_ALPHA};function nt(B,me,ee,ge,Me,re,Fe,Ce,At,ft){if(B===Wt){m===!0&&(xe(s.BLEND),m=!1);return}if(m===!1&&(q(s.BLEND),m=!0),B!==Ql){if(B!==g||ft!==A){if((b!==Xi||S!==Xi)&&(s.blendEquation(s.FUNC_ADD),b=Xi,S=Xi),ft)switch(B){case Hr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Zn:s.blendFunc(s.ONE,s.ONE);break;case Tu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Au:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Oe("WebGLState: Invalid blending: ",B);break}else switch(B){case Hr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Zn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Tu:Oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Au:Oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Oe("WebGLState: Invalid blending: ",B);break}y=null,v=null,w=null,T=null,_.set(0,0,0),M=0,g=B,A=ft}return}Me=Me||me,re=re||ee,Fe=Fe||ge,(me!==b||Me!==S)&&(s.blendEquationSeparate(Ft[me],Ft[Me]),b=me,S=Me),(ee!==y||ge!==v||re!==w||Fe!==T)&&(s.blendFuncSeparate(qe[ee],qe[ge],qe[re],qe[Fe]),y=ee,v=ge,w=re,T=Fe),(Ce.equals(_)===!1||At!==M)&&(s.blendColor(Ce.r,Ce.g,Ce.b,At),_.copy(Ce),M=At),g=B,A=!1}function dt(B,me){B.side===Xe?xe(s.CULL_FACE):q(s.CULL_FACE);let ee=B.side===Kt;me&&(ee=!ee),je(ee),B.blending===Hr&&B.transparent===!1?nt(Wt):nt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let ge=B.stencilWrite;o.setTest(ge),ge&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ti(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?q(s.SAMPLE_ALPHA_TO_COVERAGE):xe(s.SAMPLE_ALPHA_TO_COVERAGE)}function je(B){P!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),P=B)}function bt(B){B!==gp?(q(s.CULL_FACE),B!==I&&(B===Eu?s.cullFace(s.BACK):B===xp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):xe(s.CULL_FACE),I=B}function Bt(B){B!==N&&(V&&s.lineWidth(B),N=B)}function ti(B,me,ee){B?(q(s.POLYGON_OFFSET_FILL),(L!==me||U!==ee)&&(L=me,U=ee,a.getReversed()&&(me=-me),s.polygonOffset(me,ee))):xe(s.POLYGON_OFFSET_FILL)}function St(B){B?q(s.SCISSOR_TEST):xe(s.SCISSOR_TEST)}function Lt(B){B===void 0&&(B=s.TEXTURE0+F-1),K!==B&&(s.activeTexture(B),K=B)}function z(B,me,ee){ee===void 0&&(K===null?ee=s.TEXTURE0+F-1:ee=K);let ge=ie[ee];ge===void 0&&(ge={type:void 0,texture:void 0},ie[ee]=ge),(ge.type!==B||ge.texture!==me)&&(K!==ee&&(s.activeTexture(ee),K=ee),s.bindTexture(B,me||j[B]),ge.type=B,ge.texture=me)}function Xt(){let B=ie[K];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function st(){try{s.compressedTexImage2D(...arguments)}catch(B){Oe("WebGLState:",B)}}function D(){try{s.compressedTexImage3D(...arguments)}catch(B){Oe("WebGLState:",B)}}function E(){try{s.texSubImage2D(...arguments)}catch(B){Oe("WebGLState:",B)}}function k(){try{s.texSubImage3D(...arguments)}catch(B){Oe("WebGLState:",B)}}function X(){try{s.compressedTexSubImage2D(...arguments)}catch(B){Oe("WebGLState:",B)}}function J(){try{s.compressedTexSubImage3D(...arguments)}catch(B){Oe("WebGLState:",B)}}function le(){try{s.texStorage2D(...arguments)}catch(B){Oe("WebGLState:",B)}}function de(){try{s.texStorage3D(...arguments)}catch(B){Oe("WebGLState:",B)}}function Q(){try{s.texImage2D(...arguments)}catch(B){Oe("WebGLState:",B)}}function te(){try{s.texImage3D(...arguments)}catch(B){Oe("WebGLState:",B)}}function fe(B){return u[B]!==void 0?u[B]:s.getParameter(B)}function Ie(B,me){u[B]!==me&&(s.pixelStorei(B,me),u[B]=me)}function ue(B){ze.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),ze.copy(B))}function he(B){ke.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),ke.copy(B))}function Te(B,me){let ee=c.get(me);ee===void 0&&(ee=new WeakMap,c.set(me,ee));let ge=ee.get(B);ge===void 0&&(ge=s.getUniformBlockIndex(me,B.name),ee.set(B,ge))}function De(B,me){let ge=c.get(me).get(B);l.get(me)!==ge&&(s.uniformBlockBinding(me,ge,B.__bindingPointIndex),l.set(me,ge))}function Be(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,ie={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,b=null,y=null,v=null,S=null,w=null,T=null,_=new oe(0,0,0),M=0,A=!1,P=null,I=null,N=null,L=null,U=null,ze.set(0,0,s.canvas.width,s.canvas.height),ke.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:q,disable:xe,bindFramebuffer:Ue,drawBuffers:be,useProgram:He,setBlending:nt,setMaterial:dt,setFlipSided:je,setCullFace:bt,setLineWidth:Bt,setPolygonOffset:ti,setScissorTest:St,activeTexture:Lt,bindTexture:z,unbindTexture:Xt,compressedTexImage2D:st,compressedTexImage3D:D,texImage2D:Q,texImage3D:te,pixelStorei:Ie,getParameter:fe,updateUBOMapping:Te,uniformBlockBinding:De,texStorage2D:le,texStorage3D:de,texSubImage2D:E,texSubImage3D:k,compressedTexSubImage2D:X,compressedTexSubImage3D:J,scissor:ue,viewport:he,reset:Be}}function Wy(s,e,t,i,n,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,h=new WeakMap,u=new Set,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(D,E){return p?new OffscreenCanvas(D,E):wr("canvas")}function m(D,E,k){let X=1,J=st(D);if((J.width>k||J.height>k)&&(X=k/Math.max(J.width,J.height)),X<1)if(typeof HTMLImageElement!="undefined"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&D instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&D instanceof ImageBitmap||typeof VideoFrame!="undefined"&&D instanceof VideoFrame){let le=Math.floor(X*J.width),de=Math.floor(X*J.height);d===void 0&&(d=x(le,de));let Q=E?x(le,de):d;return Q.width=le,Q.height=de,Q.getContext("2d").drawImage(D,0,0,le,de),Pe("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+le+"x"+de+")."),Q}else return"data"in D&&Pe("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),D;return D}function g(D){return D.generateMipmaps}function b(D){s.generateMipmap(D)}function y(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(D,E,k,X,J,le=!1){if(D!==null){if(s[D]!==void 0)return s[D];Pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let de;X&&(de=e.get("EXT_texture_norm16"),de||Pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=E;if(E===s.RED&&(k===s.FLOAT&&(Q=s.R32F),k===s.HALF_FLOAT&&(Q=s.R16F),k===s.UNSIGNED_BYTE&&(Q=s.R8),k===s.UNSIGNED_SHORT&&de&&(Q=de.R16_EXT),k===s.SHORT&&de&&(Q=de.R16_SNORM_EXT)),E===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(Q=s.R8UI),k===s.UNSIGNED_SHORT&&(Q=s.R16UI),k===s.UNSIGNED_INT&&(Q=s.R32UI),k===s.BYTE&&(Q=s.R8I),k===s.SHORT&&(Q=s.R16I),k===s.INT&&(Q=s.R32I)),E===s.RG&&(k===s.FLOAT&&(Q=s.RG32F),k===s.HALF_FLOAT&&(Q=s.RG16F),k===s.UNSIGNED_BYTE&&(Q=s.RG8),k===s.UNSIGNED_SHORT&&de&&(Q=de.RG16_EXT),k===s.SHORT&&de&&(Q=de.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(Q=s.RG8UI),k===s.UNSIGNED_SHORT&&(Q=s.RG16UI),k===s.UNSIGNED_INT&&(Q=s.RG32UI),k===s.BYTE&&(Q=s.RG8I),k===s.SHORT&&(Q=s.RG16I),k===s.INT&&(Q=s.RG32I)),E===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),k===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),k===s.UNSIGNED_INT&&(Q=s.RGB32UI),k===s.BYTE&&(Q=s.RGB8I),k===s.SHORT&&(Q=s.RGB16I),k===s.INT&&(Q=s.RGB32I)),E===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),k===s.UNSIGNED_INT&&(Q=s.RGBA32UI),k===s.BYTE&&(Q=s.RGBA8I),k===s.SHORT&&(Q=s.RGBA16I),k===s.INT&&(Q=s.RGBA32I)),E===s.RGB&&(k===s.UNSIGNED_SHORT&&de&&(Q=de.RGB16_EXT),k===s.SHORT&&de&&(Q=de.RGB16_SNORM_EXT),k===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),k===s.UNSIGNED_INT_10F_11F_11F_REV&&(Q=s.R11F_G11F_B10F)),E===s.RGBA){let te=le?Sa:Ye.getTransfer(J);k===s.FLOAT&&(Q=s.RGBA32F),k===s.HALF_FLOAT&&(Q=s.RGBA16F),k===s.UNSIGNED_BYTE&&(Q=te===at?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT&&de&&(Q=de.RGBA16_EXT),k===s.SHORT&&de&&(Q=de.RGBA16_SNORM_EXT),k===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function S(D,E){let k;return D?E===null||E===cn||E===bs?k=s.DEPTH24_STENCIL8:E===mi?k=s.DEPTH32F_STENCIL8:E===Wr&&(k=s.DEPTH24_STENCIL8,Pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===cn||E===bs?k=s.DEPTH_COMPONENT24:E===mi?k=s.DEPTH_COMPONENT32F:E===Wr&&(k=s.DEPTH_COMPONENT16),k}function w(D,E){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==Nt&&D.minFilter!==xt?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function T(D){let E=D.target;E.removeEventListener("dispose",T),M(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&u.delete(E)}function _(D){let E=D.target;E.removeEventListener("dispose",_),P(E)}function M(D){let E=i.get(D);if(E.__webglInit===void 0)return;let k=D.source,X=f.get(k);if(X){let J=X[E.__cacheKey];J.usedTimes--,J.usedTimes===0&&A(D),Object.keys(X).length===0&&f.delete(k)}i.remove(D)}function A(D){let E=i.get(D);s.deleteTexture(E.__webglTexture);let k=D.source,X=f.get(k);delete X[E.__cacheKey],a.memory.textures--}function P(D){let E=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(E.__webglFramebuffer[X]))for(let J=0;J<E.__webglFramebuffer[X].length;J++)s.deleteFramebuffer(E.__webglFramebuffer[X][J]);else s.deleteFramebuffer(E.__webglFramebuffer[X]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[X])}else{if(Array.isArray(E.__webglFramebuffer))for(let X=0;X<E.__webglFramebuffer.length;X++)s.deleteFramebuffer(E.__webglFramebuffer[X]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let X=0;X<E.__webglColorRenderbuffer.length;X++)E.__webglColorRenderbuffer[X]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[X]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let k=D.textures;for(let X=0,J=k.length;X<J;X++){let le=i.get(k[X]);le.__webglTexture&&(s.deleteTexture(le.__webglTexture),a.memory.textures--),i.remove(k[X])}i.remove(D)}let I=0;function N(){I=0}function L(){return I}function U(D){I=D}function F(){let D=I;return D>=n.maxTextures&&Pe("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+n.maxTextures),I+=1,D}function V(D){let E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function Y(D,E){let k=i.get(D);if(D.isVideoTexture&&z(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&k.__version!==D.version){let X=D.image;if(X===null)Pe("WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)Pe("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(k,D,E);return}}else D.isExternalTexture&&(k.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+E)}function G(D,E){let k=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&k.__version!==D.version){xe(k,D,E);return}else D.isExternalTexture&&(k.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+E)}function K(D,E){let k=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&k.__version!==D.version){xe(k,D,E);return}t.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+E)}function ie(D,E){let k=i.get(D);if(D.isCubeDepthTexture!==!0&&D.version>0&&k.__version!==D.version){Ue(k,D,E);return}t.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+E)}let ne={[zt]:s.REPEAT,[Ti]:s.CLAMP_TO_EDGE,[ds]:s.MIRRORED_REPEAT},ae={[Nt]:s.NEAREST,[ic]:s.NEAREST_MIPMAP_NEAREST,[Xs]:s.NEAREST_MIPMAP_LINEAR,[xt]:s.LINEAR,[Gr]:s.LINEAR_MIPMAP_NEAREST,[qi]:s.LINEAR_MIPMAP_LINEAR},ze={[kp]:s.NEVER,[$p]:s.ALWAYS,[Hp]:s.LESS,[kc]:s.LEQUAL,[Vp]:s.EQUAL,[Hc]:s.GEQUAL,[Gp]:s.GREATER,[Wp]:s.NOTEQUAL};function ke(D,E){if(E.type===mi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===xt||E.magFilter===Gr||E.magFilter===Xs||E.magFilter===qi||E.minFilter===xt||E.minFilter===Gr||E.minFilter===Xs||E.minFilter===qi)&&Pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,ne[E.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,ne[E.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,ne[E.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,ae[E.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,ae[E.minFilter]),E.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,ze[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Nt||E.minFilter!==Xs&&E.minFilter!==qi||E.type===mi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,n.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function We(D,E){let k=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",T));let X=E.source,J=f.get(X);J===void 0&&(J={},f.set(X,J));let le=V(E);if(le!==D.__cacheKey){J[le]===void 0&&(J[le]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,k=!0),J[le].usedTimes++;let de=J[D.__cacheKey];de!==void 0&&(J[D.__cacheKey].usedTimes--,de.usedTimes===0&&A(E)),D.__cacheKey=le,D.__webglTexture=J[le].texture}return k}function j(D,E,k){return Math.floor(Math.floor(D/k)/E)}function q(D,E,k,X){let le=D.updateRanges;if(le.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,k,X,E.data);else{le.sort((Ie,ue)=>Ie.start-ue.start);let de=0;for(let Ie=1;Ie<le.length;Ie++){let ue=le[de],he=le[Ie],Te=ue.start+ue.count,De=j(he.start,E.width,4),Be=j(ue.start,E.width,4);he.start<=Te+1&&De===Be&&j(he.start+he.count-1,E.width,4)===De?ue.count=Math.max(ue.count,he.start+he.count-ue.start):(++de,le[de]=he)}le.length=de+1;let Q=t.getParameter(s.UNPACK_ROW_LENGTH),te=t.getParameter(s.UNPACK_SKIP_PIXELS),fe=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let Ie=0,ue=le.length;Ie<ue;Ie++){let he=le[Ie],Te=Math.floor(he.start/4),De=Math.ceil(he.count/4),Be=Te%E.width,B=Math.floor(Te/E.width),me=De,ee=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Be),t.pixelStorei(s.UNPACK_SKIP_ROWS,B),t.texSubImage2D(s.TEXTURE_2D,0,Be,B,me,ee,k,X,E.data)}D.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,Q),t.pixelStorei(s.UNPACK_SKIP_PIXELS,te),t.pixelStorei(s.UNPACK_SKIP_ROWS,fe)}}function xe(D,E,k){let X=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(X=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(X=s.TEXTURE_3D);let J=We(D,E),le=E.source;t.bindTexture(X,D.__webglTexture,s.TEXTURE0+k);let de=i.get(le);if(le.version!==de.__version||J===!0){if(t.activeTexture(s.TEXTURE0+k),(typeof ImageBitmap!="undefined"&&E.image instanceof ImageBitmap)===!1){let ee=Ye.getPrimaries(Ye.workingColorSpace),ge=E.colorSpace===Jn?null:Ye.getPrimaries(E.colorSpace),Me=E.colorSpace===Jn||ee===ge?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me)}t.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let te=m(E.image,!1,n.maxTextureSize);te=Xt(E,te);let fe=r.convert(E.format,E.colorSpace),Ie=r.convert(E.type),ue=v(E.internalFormat,fe,Ie,E.normalized,E.colorSpace,E.isVideoTexture);ke(X,E);let he,Te=E.mipmaps,De=E.isVideoTexture!==!0,Be=de.__version===void 0||J===!0,B=le.dataReady,me=w(E,te);if(E.isDepthTexture)ue=S(E.format===Mn,E.type),Be&&(De?t.texStorage2D(s.TEXTURE_2D,1,ue,te.width,te.height):t.texImage2D(s.TEXTURE_2D,0,ue,te.width,te.height,0,fe,Ie,null));else if(E.isDataTexture)if(Te.length>0){De&&Be&&t.texStorage2D(s.TEXTURE_2D,me,ue,Te[0].width,Te[0].height);for(let ee=0,ge=Te.length;ee<ge;ee++)he=Te[ee],De?B&&t.texSubImage2D(s.TEXTURE_2D,ee,0,0,he.width,he.height,fe,Ie,he.data):t.texImage2D(s.TEXTURE_2D,ee,ue,he.width,he.height,0,fe,Ie,he.data);E.generateMipmaps=!1}else De?(Be&&t.texStorage2D(s.TEXTURE_2D,me,ue,te.width,te.height),B&&q(E,te,fe,Ie)):t.texImage2D(s.TEXTURE_2D,0,ue,te.width,te.height,0,fe,Ie,te.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){De&&Be&&t.texStorage3D(s.TEXTURE_2D_ARRAY,me,ue,Te[0].width,Te[0].height,te.depth);for(let ee=0,ge=Te.length;ee<ge;ee++)if(he=Te[ee],E.format!==Mi)if(fe!==null)if(De){if(B)if(E.layerUpdates.size>0){let Me=$u(he.width,he.height,E.format,E.type);for(let re of E.layerUpdates){let Fe=he.data.subarray(re*Me/he.data.BYTES_PER_ELEMENT,(re+1)*Me/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ee,0,0,re,he.width,he.height,1,fe,Fe)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ee,0,0,0,he.width,he.height,te.depth,fe,he.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ee,ue,he.width,he.height,te.depth,0,he.data,0,0);else Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else De?B&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ee,0,0,0,he.width,he.height,te.depth,fe,Ie,he.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ee,ue,he.width,he.height,te.depth,0,fe,Ie,he.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{De&&Be&&t.texStorage2D(s.TEXTURE_2D,me,ue,Te[0].width,Te[0].height);for(let ee=0,ge=Te.length;ee<ge;ee++)he=Te[ee],E.format!==Mi?fe!==null?De?B&&t.compressedTexSubImage2D(s.TEXTURE_2D,ee,0,0,he.width,he.height,fe,he.data):t.compressedTexImage2D(s.TEXTURE_2D,ee,ue,he.width,he.height,0,he.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):De?B&&t.texSubImage2D(s.TEXTURE_2D,ee,0,0,he.width,he.height,fe,Ie,he.data):t.texImage2D(s.TEXTURE_2D,ee,ue,he.width,he.height,0,fe,Ie,he.data)}else if(E.isDataArrayTexture)if(De){if(Be&&t.texStorage3D(s.TEXTURE_2D_ARRAY,me,ue,te.width,te.height,te.depth),B)if(E.layerUpdates.size>0){let ee=$u(te.width,te.height,E.format,E.type);for(let ge of E.layerUpdates){let Me=te.data.subarray(ge*ee/te.data.BYTES_PER_ELEMENT,(ge+1)*ee/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ge,te.width,te.height,1,fe,Ie,Me)}E.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,fe,Ie,te.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ue,te.width,te.height,te.depth,0,fe,Ie,te.data);else if(E.isData3DTexture)De?(Be&&t.texStorage3D(s.TEXTURE_3D,me,ue,te.width,te.height,te.depth),B&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,fe,Ie,te.data)):t.texImage3D(s.TEXTURE_3D,0,ue,te.width,te.height,te.depth,0,fe,Ie,te.data);else if(E.isFramebufferTexture){if(Be)if(De)t.texStorage2D(s.TEXTURE_2D,me,ue,te.width,te.height);else{let ee=te.width,ge=te.height;for(let Me=0;Me<me;Me++)t.texImage2D(s.TEXTURE_2D,Me,ue,ee,ge,0,fe,Ie,null),ee>>=1,ge>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in s){let ee=s.canvas;if(ee.hasAttribute("layoutsubtree")||ee.setAttribute("layoutsubtree","true"),te.parentNode!==ee){ee.appendChild(te),u.add(E),ee.onpaint=ge=>{let Me=ge.changedElements;for(let re of u)Me.includes(re.image)&&(re.needsUpdate=!0)},ee.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,te);else{let Me=s.RGBA,re=s.RGBA,Fe=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Me,re,Fe,te)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Te.length>0){if(De&&Be){let ee=st(Te[0]);t.texStorage2D(s.TEXTURE_2D,me,ue,ee.width,ee.height)}for(let ee=0,ge=Te.length;ee<ge;ee++)he=Te[ee],De?B&&t.texSubImage2D(s.TEXTURE_2D,ee,0,0,fe,Ie,he):t.texImage2D(s.TEXTURE_2D,ee,ue,fe,Ie,he);E.generateMipmaps=!1}else if(De){if(Be){let ee=st(te);t.texStorage2D(s.TEXTURE_2D,me,ue,ee.width,ee.height)}B&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,fe,Ie,te)}else t.texImage2D(s.TEXTURE_2D,0,ue,fe,Ie,te);g(E)&&b(X),de.__version=le.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function Ue(D,E,k){if(E.image.length!==6)return;let X=We(D,E),J=E.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+k);let le=i.get(J);if(J.version!==le.__version||X===!0){t.activeTexture(s.TEXTURE0+k);let de=Ye.getPrimaries(Ye.workingColorSpace),Q=E.colorSpace===Jn?null:Ye.getPrimaries(E.colorSpace),te=E.colorSpace===Jn||de===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let fe=E.isCompressedTexture||E.image[0].isCompressedTexture,Ie=E.image[0]&&E.image[0].isDataTexture,ue=[];for(let re=0;re<6;re++)!fe&&!Ie?ue[re]=m(E.image[re],!0,n.maxCubemapSize):ue[re]=Ie?E.image[re].image:E.image[re],ue[re]=Xt(E,ue[re]);let he=ue[0],Te=r.convert(E.format,E.colorSpace),De=r.convert(E.type),Be=v(E.internalFormat,Te,De,E.normalized,E.colorSpace),B=E.isVideoTexture!==!0,me=le.__version===void 0||X===!0,ee=J.dataReady,ge=w(E,he);ke(s.TEXTURE_CUBE_MAP,E);let Me;if(fe){B&&me&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ge,Be,he.width,he.height);for(let re=0;re<6;re++){Me=ue[re].mipmaps;for(let Fe=0;Fe<Me.length;Fe++){let Ce=Me[Fe];E.format!==Mi?Te!==null?B?ee&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe,0,0,Ce.width,Ce.height,Te,Ce.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe,Be,Ce.width,Ce.height,0,Ce.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe,0,0,Ce.width,Ce.height,Te,De,Ce.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe,Be,Ce.width,Ce.height,0,Te,De,Ce.data)}}}else{if(Me=E.mipmaps,B&&me){Me.length>0&&ge++;let re=st(ue[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ge,Be,re.width,re.height)}for(let re=0;re<6;re++)if(Ie){B?ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,ue[re].width,ue[re].height,Te,De,ue[re].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Be,ue[re].width,ue[re].height,0,Te,De,ue[re].data);for(let Fe=0;Fe<Me.length;Fe++){let At=Me[Fe].image[re].image;B?ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe+1,0,0,At.width,At.height,Te,De,At.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe+1,Be,At.width,At.height,0,Te,De,At.data)}}else{B?ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Te,De,ue[re]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Be,Te,De,ue[re]);for(let Fe=0;Fe<Me.length;Fe++){let Ce=Me[Fe];B?ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe+1,0,0,Te,De,Ce.image[re]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe+1,Be,Te,De,Ce.image[re])}}}g(E)&&b(s.TEXTURE_CUBE_MAP),le.__version=J.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function be(D,E,k,X,J,le){let de=r.convert(k.format,k.colorSpace),Q=r.convert(k.type),te=v(k.internalFormat,de,Q,k.normalized,k.colorSpace),fe=i.get(E),Ie=i.get(k);if(Ie.__renderTarget=E,!fe.__hasExternalTextures){let ue=Math.max(1,E.width>>le),he=Math.max(1,E.height>>le);J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?t.texImage3D(J,le,te,ue,he,E.depth,0,de,Q,null):t.texImage2D(J,le,te,ue,he,0,de,Q,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),Lt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,X,J,Ie.__webglTexture,0,St(E)):(J===s.TEXTURE_2D||J>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,X,J,Ie.__webglTexture,le),t.bindFramebuffer(s.FRAMEBUFFER,null)}function He(D,E,k){if(s.bindRenderbuffer(s.RENDERBUFFER,D),E.depthBuffer){let X=E.depthTexture,J=X&&X.isDepthTexture?X.type:null,le=S(E.stencilBuffer,J),de=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Lt(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,St(E),le,E.width,E.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,St(E),le,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,le,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,de,s.RENDERBUFFER,D)}else{let X=E.textures;for(let J=0;J<X.length;J++){let le=X[J],de=r.convert(le.format,le.colorSpace),Q=r.convert(le.type),te=v(le.internalFormat,de,Q,le.normalized,le.colorSpace);Lt(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,St(E),te,E.width,E.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,St(E),te,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,te,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ft(D,E,k){let X=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=i.get(E.depthTexture);if(J.__renderTarget=E,(!J.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),X){if(J.__webglInit===void 0&&(J.__webglInit=!0,E.depthTexture.addEventListener("dispose",T)),J.__webglTexture===void 0){J.__webglTexture=s.createTexture(),t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),ke(s.TEXTURE_CUBE_MAP,E.depthTexture);let fe=r.convert(E.depthTexture.format),Ie=r.convert(E.depthTexture.type),ue;E.depthTexture.format===xn?ue=s.DEPTH_COMPONENT24:E.depthTexture.format===Mn&&(ue=s.DEPTH24_STENCIL8);for(let he=0;he<6;he++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,ue,E.width,E.height,0,fe,Ie,null)}}else Y(E.depthTexture,0);let le=J.__webglTexture,de=St(E),Q=X?s.TEXTURE_CUBE_MAP_POSITIVE_X+k:s.TEXTURE_2D,te=E.depthTexture.format===Mn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===xn)Lt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,te,Q,le,0,de):s.framebufferTexture2D(s.FRAMEBUFFER,te,Q,le,0);else if(E.depthTexture.format===Mn)Lt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,te,Q,le,0,de):s.framebufferTexture2D(s.FRAMEBUFFER,te,Q,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qe(D){let E=i.get(D),k=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){let X=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),X){let J=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,X.removeEventListener("dispose",J)};X.addEventListener("dispose",J),E.__depthDisposeCallback=J}E.__boundDepthTexture=X}if(D.depthTexture&&!E.__autoAllocateDepthBuffer)if(k)for(let X=0;X<6;X++)Ft(E.__webglFramebuffer[X],D,X);else{let X=D.texture.mipmaps;X&&X.length>0?Ft(E.__webglFramebuffer[0],D,0):Ft(E.__webglFramebuffer,D,0)}else if(k){E.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[X]),E.__webglDepthbuffer[X]===void 0)E.__webglDepthbuffer[X]=s.createRenderbuffer(),He(E.__webglDepthbuffer[X],D,!1);else{let J=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=E.__webglDepthbuffer[X];s.bindRenderbuffer(s.RENDERBUFFER,le),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,le)}}else{let X=D.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),He(E.__webglDepthbuffer,D,!1);else{let J=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,le),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,le)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function nt(D,E,k){let X=i.get(D);E!==void 0&&be(X.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&qe(D)}function dt(D){let E=D.texture,k=i.get(D),X=i.get(E);D.addEventListener("dispose",_);let J=D.textures,le=D.isWebGLCubeRenderTarget===!0,de=J.length>1;if(de||(X.__webglTexture===void 0&&(X.__webglTexture=s.createTexture()),X.__version=E.version,a.memory.textures++),le){k.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(E.mipmaps&&E.mipmaps.length>0){k.__webglFramebuffer[Q]=[];for(let te=0;te<E.mipmaps.length;te++)k.__webglFramebuffer[Q][te]=s.createFramebuffer()}else k.__webglFramebuffer[Q]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){k.__webglFramebuffer=[];for(let Q=0;Q<E.mipmaps.length;Q++)k.__webglFramebuffer[Q]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(de)for(let Q=0,te=J.length;Q<te;Q++){let fe=i.get(J[Q]);fe.__webglTexture===void 0&&(fe.__webglTexture=s.createTexture(),a.memory.textures++)}if(D.samples>0&&Lt(D)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Q=0;Q<J.length;Q++){let te=J[Q];k.__webglColorRenderbuffer[Q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[Q]);let fe=r.convert(te.format,te.colorSpace),Ie=r.convert(te.type),ue=v(te.internalFormat,fe,Ie,te.normalized,te.colorSpace,D.isXRRenderTarget===!0),he=St(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,he,ue,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,k.__webglColorRenderbuffer[Q])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),He(k.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(le){t.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture),ke(s.TEXTURE_CUBE_MAP,E);for(let Q=0;Q<6;Q++)if(E.mipmaps&&E.mipmaps.length>0)for(let te=0;te<E.mipmaps.length;te++)be(k.__webglFramebuffer[Q][te],D,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,te);else be(k.__webglFramebuffer[Q],D,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);g(E)&&b(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(de){for(let Q=0,te=J.length;Q<te;Q++){let fe=J[Q],Ie=i.get(fe),ue=s.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ue=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ue,Ie.__webglTexture),ke(ue,fe),be(k.__webglFramebuffer,D,fe,s.COLOR_ATTACHMENT0+Q,ue,0),g(fe)&&b(ue)}t.unbindTexture()}else{let Q=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Q=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Q,X.__webglTexture),ke(Q,E),E.mipmaps&&E.mipmaps.length>0)for(let te=0;te<E.mipmaps.length;te++)be(k.__webglFramebuffer[te],D,E,s.COLOR_ATTACHMENT0,Q,te);else be(k.__webglFramebuffer,D,E,s.COLOR_ATTACHMENT0,Q,0);g(E)&&b(Q),t.unbindTexture()}D.depthBuffer&&qe(D)}function je(D){let E=D.textures;for(let k=0,X=E.length;k<X;k++){let J=E[k];if(g(J)){let le=y(D),de=i.get(J).__webglTexture;t.bindTexture(le,de),b(le),t.unbindTexture()}}}let bt=[],Bt=[];function ti(D){if(D.samples>0){if(Lt(D)===!1){let E=D.textures,k=D.width,X=D.height,J=s.COLOR_BUFFER_BIT,le=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,de=i.get(D),Q=E.length>1;if(Q)for(let fe=0;fe<E.length;fe++)t.bindFramebuffer(s.FRAMEBUFFER,de.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,de.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer);let te=D.texture.mipmaps;te&&te.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let fe=0;fe<E.length;fe++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(J|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(J|=s.STENCIL_BUFFER_BIT)),Q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,de.__webglColorRenderbuffer[fe]);let Ie=i.get(E[fe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ie,0)}s.blitFramebuffer(0,0,k,X,0,0,k,X,J,s.NEAREST),l===!0&&(bt.length=0,Bt.length=0,bt.push(s.COLOR_ATTACHMENT0+fe),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&(bt.push(le),Bt.push(le),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Bt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,bt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Q)for(let fe=0;fe<E.length;fe++){t.bindFramebuffer(s.FRAMEBUFFER,de.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,de.__webglColorRenderbuffer[fe]);let Ie=i.get(E[fe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,de.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,Ie,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let E=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function St(D){return Math.min(n.maxSamples,D.samples)}function Lt(D){let E=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function z(D){let E=a.render.frame;h.get(D)!==E&&(h.set(D,E),D.update())}function Xt(D,E){let k=D.colorSpace,X=D.format,J=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||k!==oi&&k!==Jn&&(Ye.getTransfer(k)===at?(X!==Mi||J!==pi)&&Pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Oe("WebGLTextures: Unsupported texture color space:",k)),E}function st(D){return typeof HTMLImageElement!="undefined"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame!="undefined"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=N,this.getTextureUnits=L,this.setTextureUnits=U,this.setTexture2D=Y,this.setTexture2DArray=G,this.setTexture3D=K,this.setTextureCube=ie,this.rebindTextures=nt,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=ti,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Lt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function $y(s,e){function t(i,n=Jn){let r,a=Ye.getTransfer(n);if(i===pi)return s.UNSIGNED_BYTE;if(i===sc)return s.UNSIGNED_SHORT_4_4_4_4;if(i===rc)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Du)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Nu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Iu)return s.BYTE;if(i===Lu)return s.SHORT;if(i===Wr)return s.UNSIGNED_SHORT;if(i===nc)return s.INT;if(i===cn)return s.UNSIGNED_INT;if(i===mi)return s.FLOAT;if(i===mt)return s.HALF_FLOAT;if(i===Uu)return s.ALPHA;if(i===Fu)return s.RGB;if(i===Mi)return s.RGBA;if(i===xn)return s.DEPTH_COMPONENT;if(i===Mn)return s.DEPTH_STENCIL;if(i===ac)return s.RED;if(i===oc)return s.RED_INTEGER;if(i===Ms)return s.RG;if(i===lc)return s.RG_INTEGER;if(i===cc)return s.RGBA_INTEGER;if(i===co||i===ho||i===uo||i===fo)if(a===at)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===hc||i===uc||i===dc||i===fc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===hc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===uc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===pc||i===mc||i===gc||i===xc||i===vc||i===po||i===_c)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===pc||i===mc)return a===at?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===gc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===xc)return r.COMPRESSED_R11_EAC;if(i===vc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===po)return r.COMPRESSED_RG11_EAC;if(i===_c)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===yc||i===bc||i===Mc||i===Sc||i===wc||i===Ec||i===Tc||i===Ac||i===Rc||i===Cc||i===Pc||i===Ic||i===Lc||i===Dc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===yc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===bc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Mc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Sc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ec)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Tc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ac)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Rc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Cc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Pc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ic)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Lc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Dc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Nc||i===Uc||i===Fc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Nc)return a===at?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Oc||i===zc||i===mo||i===Bc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Oc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===bs?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}var Xy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qy=`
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

}`,hd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Da(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Je({vertexShader:Xy,fragmentShader:qy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ce(new Ut(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ud=class extends rn{constructor(e,t){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding!="undefined",m=new hd,g={},b=t.getContextAttributes(),y=null,v=null,S=[],w=[],T=new se,_=null,M=null,A=new kt;A.viewport=new ot;let P=new kt;P.viewport=new ot;let I=[A,P],N=new Kl,L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let q=S[j];return q===void 0&&(q=new Rr,S[j]=q),q.getTargetRaySpace()},this.getControllerGrip=function(j){let q=S[j];return q===void 0&&(q=new Rr,S[j]=q),q.getGripSpace()},this.getHand=function(j){let q=S[j];return q===void 0&&(q=new Rr,S[j]=q),q.getHandSpace()};function F(j){let q=w.indexOf(j.inputSource);if(q===-1)return;let xe=S[q];xe!==void 0&&(xe.update(j.inputSource,j.frame,c||a),xe.dispatchEvent({type:j.type,data:j.inputSource}))}function V(){n.removeEventListener("select",F),n.removeEventListener("selectstart",F),n.removeEventListener("selectend",F),n.removeEventListener("squeeze",F),n.removeEventListener("squeezestart",F),n.removeEventListener("squeezeend",F),n.removeEventListener("end",V),n.removeEventListener("inputsourceschange",Y);for(let j=0;j<S.length;j++){let q=w[j];q!==null&&(w[j]=null,S[j].disconnect(q))}L=null,U=null,m.reset();for(let j in g)delete g[j];if(e.setRenderTarget(y),f=null,d=null,u=null,n=null,v=null,We.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(T.width,T.height,!1),M!==null){let j=M.camera;j.fov=M.fov,j.zoom=M.zoom,j.updateProjectionMatrix(),M=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&Pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&Pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,t)),u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(j){if(n=j,n!==null){if(y=e.getRenderTarget(),n.addEventListener("select",F),n.addEventListener("selectstart",F),n.addEventListener("selectend",F),n.addEventListener("squeeze",F),n.addEventListener("squeezestart",F),n.addEventListener("squeezeend",F),n.addEventListener("end",V),n.addEventListener("inputsourceschange",Y),b.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Ue=null,be=null;b.depth&&(be=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=b.stencil?Mn:xn,Ue=b.stencil?bs:cn);let He={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(He),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new vt(d.textureWidth,d.textureHeight,{format:Mi,type:pi,depthTexture:new Hi(d.textureWidth,d.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let xe={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,t,xe),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new vt(f.framebufferWidth,f.framebufferHeight,{format:Mi,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),We.setContext(n),We.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(j){for(let q=0;q<j.removed.length;q++){let xe=j.removed[q],Ue=w.indexOf(xe);Ue>=0&&(w[Ue]=null,S[Ue].disconnect(xe))}for(let q=0;q<j.added.length;q++){let xe=j.added[q],Ue=w.indexOf(xe);if(Ue===-1){for(let He=0;He<S.length;He++)if(He>=w.length){w.push(xe),Ue=He;break}else if(w[He]===null){w[He]=xe,Ue=He;break}if(Ue===-1)break}let be=S[Ue];be&&be.connect(xe)}}let G=new C,K=new C;function ie(j,q,xe){G.setFromMatrixPosition(q.matrixWorld),K.setFromMatrixPosition(xe.matrixWorld);let Ue=G.distanceTo(K),be=q.projectionMatrix.elements,He=xe.projectionMatrix.elements,Ft=be[14]/(be[10]-1),qe=be[14]/(be[10]+1),nt=(be[9]+1)/be[5],dt=(be[9]-1)/be[5],je=(be[8]-1)/be[0],bt=(He[8]+1)/He[0],Bt=Ft*je,ti=Ft*bt,St=Ue/(-je+bt),Lt=St*-je;if(q.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Lt),j.translateZ(St),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),be[10]===-1)j.projectionMatrix.copy(q.projectionMatrix),j.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let z=Ft+St,Xt=qe+St,st=Bt-Lt,D=ti+(Ue-Lt),E=nt*qe/Xt*z,k=dt*qe/Xt*z;j.projectionMatrix.makePerspective(st,D,E,k,z,Xt),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function ne(j,q){q===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(q.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(n===null)return;let q=j.near,xe=j.far;m.texture!==null&&(m.depthNear>0&&(q=m.depthNear),m.depthFar>0&&(xe=m.depthFar)),N.near=P.near=A.near=q,N.far=P.far=A.far=xe,(L!==N.near||U!==N.far)&&(n.updateRenderState({depthNear:N.near,depthFar:N.far}),L=N.near,U=N.far),N.layers.mask=j.layers.mask|6,A.layers.mask=N.layers.mask&-5,P.layers.mask=N.layers.mask&-3;let Ue=j.parent,be=N.cameras;ne(N,Ue);for(let He=0;He<be.length;He++)ne(be[He],Ue);be.length===2?ie(N,A,P):N.projectionMatrix.copy(A.projectionMatrix),M===null&&j.isPerspectiveCamera&&(M={camera:j,fov:j.fov,zoom:j.zoom}),ae(j,N,Ue)};function ae(j,q,xe){xe===null?j.matrix.copy(q.matrixWorld):(j.matrix.copy(xe.matrixWorld),j.matrix.invert(),j.matrix.multiply(q.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(q.projectionMatrix),j.projectionMatrixInverse.copy(q.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ns*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(j){return g[j]};let ze=null;function ke(j,q){if(h=q.getViewerPose(c||a),p=q,h!==null){let xe=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let Ue=!1;xe.length!==N.cameras.length&&(N.cameras.length=0,Ue=!0);for(let qe=0;qe<xe.length;qe++){let nt=xe[qe],dt=null;if(f!==null)dt=f.getViewport(nt);else{let bt=u.getViewSubImage(d,nt);dt=bt.viewport,qe===0&&(e.setRenderTargetTextures(v,bt.colorTexture,bt.depthStencilTexture),e.setRenderTarget(v))}let je=I[qe];je===void 0&&(je=new kt,je.layers.enable(qe),je.viewport=new ot,I[qe]=je),je.matrix.fromArray(nt.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(nt.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(dt.x,dt.y,dt.width,dt.height),qe===0&&(N.matrix.copy(je.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ue===!0&&N.cameras.push(je)}let be=n.enabledFeatures;if(be&&be.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let qe=u.getDepthInformation(xe[0]);qe&&qe.isValid&&qe.texture&&m.init(qe,n.renderState)}if(be&&be.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let qe=0;qe<xe.length;qe++){let nt=xe[qe].camera;if(nt){let dt=g[nt];dt||(dt=new Da,g[nt]=dt);let je=u.getCameraImage(nt);dt.sourceTexture=je}}}}for(let xe=0;xe<S.length;xe++){let Ue=w[xe],be=S[xe];Ue!==null&&be!==void 0&&be.update(Ue,q,c||a)}ze&&ze(j,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),p=null}let We=new wm;We.setAnimationLoop(ke),this.setAnimationLoop=function(j){ze=j},this.dispose=function(){}}},Yy=new Ne,Pm=new Ve;Pm.set(-1,0,0,0,1,0,0,0,1);function jy(s,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Vu(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,b,y,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,b,y):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Kt&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Kt&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let b=e.get(g),y=b.envMap,v=b.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(Yy.makeRotationFromEuler(v)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Pm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,b,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*b,m.scale.value=y*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,b){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Kt&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let b=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Zy(s,e,t,i){let n={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,S){let w=S.program;i.uniformBlockBinding(v,w)}function c(v,S){let w=n[v.id];w===void 0&&(m(v),w=h(v),n[v.id]=w,v.addEventListener("dispose",b));let T=S.program;i.updateUBOMapping(v,T);let _=e.render.frame;r[v.id]!==_&&(d(v),r[v.id]=_)}function h(v){let S=u();v.__bindingPointIndex=S;let w=s.createBuffer(),T=v.__size,_=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,T,_),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,w),w}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return Oe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let S=n[v.id],w=v.uniforms,T=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let _=0,M=w.length;_<M;_++){let A=w[_];if(Array.isArray(A))for(let P=0,I=A.length;P<I;P++)f(A[P],_,P,T);else f(A,_,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(v,S,w,T){if(x(v,S,w,T)===!0){let _=v.__offset,M=v.value;if(Array.isArray(M)){let A=0;for(let P=0;P<M.length;P++){let I=M[P],N=g(I);p(I,v.__data,A),typeof I!="number"&&typeof I!="boolean"&&!I.isMatrix3&&!ArrayBuffer.isView(I)&&(A+=N.storage/Float32Array.BYTES_PER_ELEMENT)}}else p(M,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,_,v.__data)}}function p(v,S,w){typeof v=="number"||typeof v=="boolean"?S[0]=v:v.isMatrix3?(S[0]=v.elements[0],S[1]=v.elements[1],S[2]=v.elements[2],S[3]=0,S[4]=v.elements[3],S[5]=v.elements[4],S[6]=v.elements[5],S[7]=0,S[8]=v.elements[6],S[9]=v.elements[7],S[10]=v.elements[8],S[11]=0):ArrayBuffer.isView(v)?S.set(new v.constructor(v.buffer,v.byteOffset,S.length)):v.toArray(S,w)}function x(v,S,w,T){let _=v.value,M=S+"_"+w;if(T[M]===void 0)return typeof _=="number"||typeof _=="boolean"?T[M]=_:ArrayBuffer.isView(_)?T[M]=_.slice():T[M]=_.clone(),!0;{let A=T[M];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return T[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function m(v){let S=v.uniforms,w=0,T=16;for(let M=0,A=S.length;M<A;M++){let P=Array.isArray(S[M])?S[M]:[S[M]];for(let I=0,N=P.length;I<N;I++){let L=P[I],U=Array.isArray(L.value)?L.value:[L.value];for(let F=0,V=U.length;F<V;F++){let Y=U[F],G=g(Y),K=w%T,ie=K%G.boundary,ne=K+ie;w+=ie,ne!==0&&T-ne<G.storage&&(w+=T-ne),L.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=w,w+=G.storage}}}let _=w%T;return _>0&&(w+=T-_),v.__size=w,v.__cache={},this}function g(v){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=48,S.storage=48):v.isMatrix4?(S.boundary=64,S.storage=64):v.isTexture?Pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Pe("WebGLRenderer: Unsupported uniform value type.",v),S}function b(v){let S=v.target;S.removeEventListener("dispose",b);let w=a.indexOf(S.__bindingPointIndex);a.splice(w,1),s.deleteBuffer(n[S.id]),delete n[S.id],delete r[S.id]}function y(){for(let v in n)s.deleteBuffer(n[v]);a=[],n={},r={}}return{bind:l,update:c,dispose:y}}var Ky=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Sn=null;function Jy(){return Sn===null&&(Sn=new ki(Ky,16,16,Ms,mt),Sn.name="DFG_LUT",Sn.minFilter=xt,Sn.magFilter=xt,Sn.wrapS=Ti,Sn.wrapT=Ti,Sn.generateMipmaps=!1,Sn.needsUpdate=!0),Sn}var Zr=class{constructor(e={}){let{canvas:t=Xp(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=pi}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=f,m=new Set([cc,lc,oc]),g=new Set([pi,cn,Wr,bs,sc,rc]),b=new Uint32Array(4),y=new Int32Array(4),v=new C,S=null,w=null,T=[],_=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,I=null,N=null,L=null,U=null;this._outputColorSpace=et;let F=0,V=0,Y=null,G=-1,K=null,ie=new ot,ne=new ot,ae=null,ze=new oe(0),ke=0,We=t.width,j=t.height,q=1,xe=null,Ue=null,be=new ot(0,0,We,j),He=new ot(0,0,We,j),Ft=!1,qe=new Lr,nt=!1,dt=!1,je=new Ne,bt=new C,Bt=new ot,ti={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},St=!1;function Lt(){return Y===null?q:1}let z=i;function Xt(R,O){return t.getContext(R,O)}let st,D,E,k,X,J,le,de,Q,te,fe,Ie,ue,he,Te,De,Be,B,me,ee,ge,Me,re;try{let R={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",At,!1),t.addEventListener("webglcontextrestored",ft,!1),t.addEventListener("webglcontextcreationerror",Ki,!1),z===null){let O="webgl2";if(z=Xt(O,R),z===null)throw Xt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Fe()}catch(R){throw t.removeEventListener("webglcontextlost",At,!1),t.removeEventListener("webglcontextrestored",ft,!1),t.removeEventListener("webglcontextcreationerror",Ki,!1),Oe("WebGLRenderer: "+R.message),R}function Fe(){st=new r1(z),st.init(),ge=new $y(z,st),D=new j_(z,st,e,ge),E=new Gy(z,st),D.reversedDepthBuffer&&d&&E.buffers.depth.setReversed(!0),N=z.createFramebuffer(),L=z.createFramebuffer(),U=z.createFramebuffer(),k=new l1(z),X=new Cy,J=new Wy(z,st,E,X,D,ge,k),le=new s1(A),de=new hx(z),Me=new q_(z,de),Q=new a1(z,de,k,Me),te=new h1(z,Q,de,Me,k),B=new c1(z,D,J),Te=new Z_(X),fe=new Ry(A,le,st,D,Me,Te),Ie=new jy(A,X),ue=new Iy,he=new Oy(st),Be=new X_(A,le,E,te,p,l),De=new Vy(A,te,D),re=new Zy(z,k,D,E),me=new Y_(z,st,k),ee=new o1(z,st,k),k.programs=fe.programs,A.capabilities=D,A.extensions=st,A.properties=X,A.renderLists=ue,A.shadowMap=De,A.state=E,A.info=k}x!==pi&&(M=new d1(x,t.width,t.height,o,n,r));let Ce=new ud(A,z);this.xr=Ce,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let R=st.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=st.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(R){R!==void 0&&(q=R,this.setSize(We,j,!1))},this.getSize=function(R){return R.set(We,j)},this.setSize=function(R,O,Z=!0){if(Ce.isPresenting){Pe("WebGLRenderer: Can't change size while VR device is presenting.");return}We=R,j=O,t.width=Math.floor(R*q),t.height=Math.floor(O*q),Z===!0&&(t.style.width=R+"px",t.style.height=O+"px"),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,R,O)},this.getDrawingBufferSize=function(R){return R.set(We*q,j*q).floor()},this.setDrawingBufferSize=function(R,O,Z){We=R,j=O,q=Z,t.width=Math.floor(R*Z),t.height=Math.floor(O*Z),this.setViewport(0,0,R,O)},this.setEffects=function(R){if(x===pi){Oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let O=0;O<R.length;O++)if(R[O].isOutputPass===!0){Pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(ie)},this.getViewport=function(R){return R.copy(be)},this.setViewport=function(R,O,Z,W){R.isVector4?be.set(R.x,R.y,R.z,R.w):be.set(R,O,Z,W),E.viewport(ie.copy(be).multiplyScalar(q).round())},this.getScissor=function(R){return R.copy(He)},this.setScissor=function(R,O,Z,W){R.isVector4?He.set(R.x,R.y,R.z,R.w):He.set(R,O,Z,W),E.scissor(ne.copy(He).multiplyScalar(q).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(R){E.setScissorTest(Ft=R)},this.setOpaqueSort=function(R){xe=R},this.setTransparentSort=function(R){Ue=R},this.getClearColor=function(R){return R.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(R=!0,O=!0,Z=!0){let W=0;if(R){let $=!1;if(Y!==null){let ye=Y.texture.format;$=m.has(ye)}if($){let ye=Y.texture.type,we=g.has(ye),_e=Be.getClearColor(),Ae=Be.getClearAlpha(),Le=_e.r,Ze=_e.g,it=_e.b;we?(b[0]=Le,b[1]=Ze,b[2]=it,b[3]=Ae,z.clearBufferuiv(z.COLOR,0,b)):(y[0]=Le,y[1]=Ze,y[2]=it,y[3]=Ae,z.clearBufferiv(z.COLOR,0,y))}else W|=z.COLOR_BUFFER_BIT}O&&(W|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&z.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),I=R},this.dispose=function(){t.removeEventListener("webglcontextlost",At,!1),t.removeEventListener("webglcontextrestored",ft,!1),t.removeEventListener("webglcontextcreationerror",Ki,!1),Be.dispose(),ue.dispose(),he.dispose(),X.dispose(),le.dispose(),te.dispose(),Me.dispose(),re.dispose(),fe.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",gf),Ce.removeEventListener("sessionend",xf),Ts.stop()};function At(R){R.preventDefault(),wa("WebGLRenderer: Context Lost."),P=!0}function ft(){wa("WebGLRenderer: Context Restored."),P=!1;let R=k.autoReset,O=De.enabled,Z=De.autoUpdate,W=De.needsUpdate,$=De.type;Fe(),k.autoReset=R,De.enabled=O,De.autoUpdate=Z,De.needsUpdate=W,De.type=$}function Ki(R){Oe("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function fn(R){let O=R.target;O.removeEventListener("dispose",fn),w0(O)}function w0(R){E0(R),X.remove(R)}function E0(R){let O=X.get(R).programs;O!==void 0&&(O.forEach(function(Z){fe.releaseProgram(Z)}),R.isShaderMaterial&&fe.releaseShaderCache(R))}this.renderBufferDirect=function(R,O,Z,W,$,ye){O===null&&(O=ti);let we=$.isMesh&&$.matrixWorld.determinantAffine()<0,_e=R0(R,O,Z,W,$);E.setMaterial(W,we);let Ae=Z.index,Le=1;if(W.wireframe===!0){if(Ae=Q.getWireframeAttribute(Z),Ae===void 0)return;Le=2}let Ze=Z.drawRange,it=Z.attributes.position,Re=Ze.start*Le,pt=(Ze.start+Ze.count)*Le;ye!==null&&(Re=Math.max(Re,ye.start*Le),pt=Math.min(pt,(ye.start+ye.count)*Le)),Ae!==null?(Re=Math.max(Re,0),pt=Math.min(pt,Ae.count)):it!=null&&(Re=Math.max(Re,0),pt=Math.min(pt,it.count));let qt=pt-Re;if(qt<0||qt===1/0)return;Me.setup($,W,_e,Z,Ae);let Pt,wt=me;if(Ae!==null&&(Pt=de.get(Ae),wt=ee,wt.setIndex(Pt)),$.isMesh)W.wireframe===!0?(E.setLineWidth(W.wireframeLinewidth*Lt()),wt.setMode(z.LINES)):wt.setMode(z.TRIANGLES);else if($.isLine){let hi=W.linewidth;hi===void 0&&(hi=1),E.setLineWidth(hi*Lt()),$.isLineSegments?wt.setMode(z.LINES):$.isLineLoop?wt.setMode(z.LINE_LOOP):wt.setMode(z.LINE_STRIP)}else $.isPoints?wt.setMode(z.POINTS):$.isSprite&&wt.setMode(z.TRIANGLES);if($.isBatchedMesh)if(st.get("WEBGL_multi_draw"))wt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let hi=$._multiDrawStarts,Se=$._multiDrawCounts,_i=$._multiDrawCount,rt=Ae?de.get(Ae).bytesPerElement:1,Oi=X.get(W).currentProgram.getUniforms();for(let pn=0;pn<_i;pn++)Oi.setValue(z,"_gl_DrawID",pn),wt.render(hi[pn]/rt,Se[pn])}else if($.isInstancedMesh)wt.renderInstances(Re,qt,$.count);else if(Z.isInstancedBufferGeometry){let hi=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Se=Math.min(Z.instanceCount,hi);wt.renderInstances(Re,qt,Se)}else wt.render(Re,qt)};function mf(R,O,Z,W){I!==null&&R.isNodeMaterial&&I.setObject(W,R),nt===!0&&Te.setState(R,Z,!1),R.transparent===!0&&R.side===Xe&&R.forceSinglePass===!1?(R.side=Kt,R.needsUpdate=!0,$o(R,O,W),R.side=$i,R.needsUpdate=!0,$o(R,O,W),R.side=Xe):$o(R,O,W)}this.compile=function(R,O,Z=null){Z===null&&(Z=R),I!==null&&I.renderStart(R,O,Z),w=he.get(Z),w.init(O),_.push(w),Z.traverseVisible(function($){$.isLight&&$.layers.test(O.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),R!==Z&&R.traverseVisible(function($){$.isLight&&$.layers.test(O.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),w.setupLights(),I!==null&&I.updateLights(w.state.lightsArray),dt=this.localClippingEnabled,nt=Te.init(this.clippingPlanes,dt),nt===!0&&Te.setGlobalState(this.clippingPlanes,O),I!==null&&De.render(w.state.shadowsArray,Z,O);let W=new Set;return R.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let ye=$.material;if(ye)if(Array.isArray(ye))for(let we=0;we<ye.length;we++){let _e=ye[we];mf(_e,Z,O,$),W.add(_e)}else mf(ye,Z,O,$),W.add(ye)}),w=_.pop(),I!==null&&I.renderEnd(),W},this.compileAsync=function(R,O,Z=null){let W=this.compile(R,O,Z);return new Promise($=>{function ye(){if(W.forEach(function(we){let Ae=X.get(we).currentProgram;(Ae===void 0||Ae.isReady())&&W.delete(we)}),W.size===0){$(R);return}setTimeout(ye,10)}st.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Nh=null;function T0(R){Nh&&Nh(R)}function gf(){Ts.stop()}function xf(){Ts.start()}let Ts=new wm;Ts.setAnimationLoop(T0),typeof self!="undefined"&&Ts.setContext(self),this.setAnimationLoop=function(R){Nh=R,Ce.setAnimationLoop(R),R===null?Ts.stop():Ts.start()},Ce.addEventListener("sessionstart",gf),Ce.addEventListener("sessionend",xf),this.render=function(R,O){if(O!==void 0&&O.isCamera!==!0){Oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;I!==null&&I.renderStart(R,O);let Z=Ce.enabled===!0&&Ce.isPresenting===!0,W=M!==null&&(Y===null||Z)&&M.begin(A,Y);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera(O),O=Ce.getCamera()),R.isScene===!0&&R.onBeforeRender(A,R,O,Y),w=he.get(R,_.length),w.init(O),w.state.textureUnits=J.getTextureUnits(),_.push(w),je.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),qe.setFromProjectionMatrix(je,nn,O.reversedDepth),dt=this.localClippingEnabled,nt=Te.init(this.clippingPlanes,dt),S=ue.get(R,T.length),S.init(),T.push(S),Ce.enabled===!0&&Ce.isPresenting===!0){let we=A.xr.getDepthSensingMesh();we!==null&&Uh(we,O,-1/0,A.sortObjects)}Uh(R,O,0,A.sortObjects),S.finish(),I!==null&&I.updateLights(w.state.lightsArray),A.sortObjects===!0&&S.sort(xe,Ue),St=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,St&&Be.addToRenderList(S,R),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),nt===!0&&Te.beginShadows();let $=w.state.shadowsArray;if(De.render($,R,O),nt===!0&&Te.endShadows(),(W&&M.hasRenderPass())===!1){let we=S.opaque,_e=S.transmissive;if(w.setupLights(),O.isArrayCamera){let Ae=O.cameras;if(_e.length>0)for(let Le=0,Ze=Ae.length;Le<Ze;Le++){let it=Ae[Le];_f(we,_e,R,it)}St&&Be.render(R);for(let Le=0,Ze=Ae.length;Le<Ze;Le++){let it=Ae[Le];vf(S,R,it,it.viewport)}}else _e.length>0&&_f(we,_e,R,O),St&&Be.render(R),vf(S,R,O)}Y!==null&&V===0&&(J.updateMultisampleRenderTarget(Y),J.updateRenderTargetMipmap(Y)),W&&M.end(A),R.isScene===!0&&R.onAfterRender(A,R,O),Me.resetDefaultState(),G=-1,K=null,_.pop(),_.length>0?(w=_[_.length-1],J.setTextureUnits(w.state.textureUnits),nt===!0&&Te.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,T.pop(),T.length>0?S=T[T.length-1]:S=null,I!==null&&I.renderEnd()};function Uh(R,O,Z,W){if(R.visible===!1)return;if(R.layers.test(O.layers)){if(R.isGroup)Z=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(O);else if(R.isLightProbeGrid)w.pushLightProbeGrid(R);else if(R.isLight)w.pushLight(R),R.castShadow&&w.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||R.intersectsFrustum(qe)){W&&Bt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(je);let we=te.update(R),_e=R.material;_e.visible&&S.push(R,we,_e,Z,Bt.z,null,O)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||R.intersectsFrustum(qe))){let we=te.update(R),_e=R.material;if(W&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Bt.copy(R.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Bt.copy(we.boundingSphere.center)),Bt.applyMatrix4(R.matrixWorld).applyMatrix4(je)),Array.isArray(_e)){let Ae=we.groups;for(let Le=0,Ze=Ae.length;Le<Ze;Le++){let it=Ae[Le],Re=_e[it.materialIndex];Re&&Re.visible&&S.push(R,we,Re,Z,Bt.z,it,O)}}else _e.visible&&S.push(R,we,_e,Z,Bt.z,null,O)}}let ye=R.children;for(let we=0,_e=ye.length;we<_e;we++)Uh(ye[we],O,Z,W)}function vf(R,O,Z,W){let{opaque:$,transmissive:ye,transparent:we}=R;w.setupLightsView(Z),nt===!0&&Te.setGlobalState(A.clippingPlanes,Z),W&&E.viewport(ie.copy(W)),$.length>0&&Wo($,O,Z),ye.length>0&&Wo(ye,O,Z),we.length>0&&Wo(we,O,Z),E.buffers.depth.setTest(!0),E.buffers.depth.setMask(!0),E.buffers.color.setMask(!0),E.setPolygonOffset(!1)}function _f(R,O,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[W.id]===void 0){let Re=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[W.id]=new vt(1,1,{generateMipmaps:!0,type:Re?mt:pi,minFilter:qi,samples:Math.max(4,D.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ye.workingColorSpace})}let ye=w.state.transmissionRenderTarget[W.id],we=W.viewport||ie;ye.setSize(we.z*A.transmissionResolutionScale,we.w*A.transmissionResolutionScale);let _e=A.getRenderTarget(),Ae=A.getActiveCubeFace(),Le=A.getActiveMipmapLevel();A.setRenderTarget(ye),A.getClearColor(ze),ke=A.getClearAlpha(),ke<1&&A.setClearColor(16777215,.5),A.clear(),St&&Be.render(Z);let Ze=A.toneMapping;A.toneMapping=ln;let it=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),w.setupLightsView(W),nt===!0&&Te.setGlobalState(A.clippingPlanes,W),Wo(R,Z,W),J.updateMultisampleRenderTarget(ye),J.updateRenderTargetMipmap(ye),st.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let pt=0,qt=O.length;pt<qt;pt++){let Pt=O[pt],{object:wt,geometry:hi,material:Se,group:_i}=Pt;if(Se.side===Xe&&wt.layers.test(W.layers)){let rt=Se.side;Se.side=Kt,Se.needsUpdate=!0,yf(wt,Z,W,hi,Se,_i),Se.side=rt,Se.needsUpdate=!0,Re=!0}}Re===!0&&(J.updateMultisampleRenderTarget(ye),J.updateRenderTargetMipmap(ye))}A.setRenderTarget(_e,Ae,Le),A.setClearColor(ze,ke),it!==void 0&&(W.viewport=it),A.toneMapping=Ze}function Wo(R,O,Z){let W=O.isScene===!0?O.overrideMaterial:null;for(let $=0,ye=R.length;$<ye;$++){let we=R[$],{object:_e,geometry:Ae,group:Le}=we,Ze=we.material;Ze.allowOverride===!0&&W!==null&&(Ze=W),_e.layers.test(Z.layers)&&yf(_e,O,Z,Ae,Ze,Le)}}function yf(R,O,Z,W,$,ye){I!==null&&$.isNodeMaterial&&I.setObject(R,$),R.onBeforeRender(A,O,Z,W,$,ye),R.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),$.onBeforeRender(A,O,Z,W,R,ye),$.transparent===!0&&$.side===Xe&&$.forceSinglePass===!1?($.side=Kt,$.needsUpdate=!0,A.renderBufferDirect(Z,O,W,$,R,ye),$.side=$i,$.needsUpdate=!0,A.renderBufferDirect(Z,O,W,$,R,ye),$.side=Xe):A.renderBufferDirect(Z,O,W,$,R,ye),R.onAfterRender(A,O,Z,W,$,ye)}function $o(R,O,Z){O.isScene!==!0&&(O=ti);let W=X.get(R),$=w.state.lights,ye=w.state.shadowsArray,we=$.state.version,_e=fe.getParameters(R,$.state,ye,O,Z,w.state.lightProbeGridArray),Ae=fe.getProgramCacheKey(_e),Le=W.programs;W.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let Ze=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;W.envMap=le.get(R.envMap||W.environment,Ze),W.envMapRotation=W.environment!==null&&R.envMap===null?O.environmentRotation:R.envMapRotation,Le===void 0&&(R.addEventListener("dispose",fn),Le=new Map,W.programs=Le);let it=Le.get(Ae);if(it!==void 0){if(W.currentProgram===it&&W.lightsStateVersion===we)return Mf(R,_e),it}else _e.uniforms=fe.getUniforms(R),I!==null&&R.isNodeMaterial&&I.build(R,Z,_e),R.onBeforeCompile(_e,A),it=fe.acquireProgram(_e,Ae),Le.set(Ae,it),W.uniforms=_e.uniforms;let Re=W.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Re.clippingPlanes=Te.uniform),Mf(R,_e),W.needsLights=P0(R),W.lightsStateVersion=we,W.needsLights&&(Re.ambientLightColor.value=$.state.ambient,Re.lightProbe.value=$.state.probe,Re.sunLights.value=$.state.sun,Re.sunLightShadows.value=$.state.sunShadow,Re.directionalLights.value=$.state.directional,Re.directionalLightShadows.value=$.state.directionalShadow,Re.spotLights.value=$.state.spot,Re.spotLightShadows.value=$.state.spotShadow,Re.rectAreaLights.value=$.state.rectArea,Re.ltc_1.value=$.state.rectAreaLTC1,Re.ltc_2.value=$.state.rectAreaLTC2,Re.pointLights.value=$.state.point,Re.pointLightShadows.value=$.state.pointShadow,Re.hemisphereLights.value=$.state.hemi,Re.sunShadowMatrix.value=$.state.sunShadowMatrix,Re.sunShadowCascade.value=$.state.sunShadowCascade,Re.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Re.spotLightMatrix.value=$.state.spotLightMatrix,Re.spotLightMap.value=$.state.spotLightMap,Re.pointShadowMatrix.value=$.state.pointShadowMatrix),W.lightProbeGrid=w.state.lightProbeGridArray.length>0,W.currentProgram=it,W.uniformsList=null,it}function bf(R){if(R.uniformsList===null){let O=R.currentProgram.getUniforms();R.uniformsList=jr.seqWithValue(O.seq,R.uniforms)}return R.uniformsList}function Mf(R,O){let Z=X.get(R);Z.outputColorSpace=O.outputColorSpace,Z.batching=O.batching,Z.batchingColor=O.batchingColor,Z.instancing=O.instancing,Z.instancingColor=O.instancingColor,Z.instancingMorph=O.instancingMorph,Z.skinning=O.skinning,Z.morphTargets=O.morphTargets,Z.morphNormals=O.morphNormals,Z.morphColors=O.morphColors,Z.morphTargetsCount=O.morphTargetsCount,Z.numClippingPlanes=O.numClippingPlanes,Z.numIntersection=O.numClipIntersection,Z.vertexAlphas=O.vertexAlphas,Z.vertexTangents=O.vertexTangents,Z.toneMapping=O.toneMapping}function A0(R,O){if(R.length===0)return null;if(R.length===1)return R[0].texture!==null?R[0]:null;v.setFromMatrixPosition(O.matrixWorld);for(let Z=0,W=R.length;Z<W;Z++){let $=R[Z];if($.texture!==null&&$.boundingBox.containsPoint(v))return $}return null}function R0(R,O,Z,W,$){O.isScene!==!0&&(O=ti),J.resetTextureUnits();let ye=O.fog,we=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,_e=Y===null?A.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Ye.workingColorSpace,Ae=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Le=le.get(W.envMap||we,Ae),Ze=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,it=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Re=!!Z.morphAttributes.position,pt=!!Z.morphAttributes.normal,qt=!!Z.morphAttributes.color,Pt=ln;W.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Pt=A.toneMapping);let wt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,hi=wt!==void 0?wt.length:0,Se=X.get(W),_i=w.state.lights;if(nt===!0&&(dt===!0||R!==K)){let Rt=R===K&&W.id===G;Te.setState(W,R,Rt)}let rt=!1;W.version===Se.__version?(Se.needsLights&&Se.lightsStateVersion!==_i.state.version||Se.outputColorSpace!==_e||$.isBatchedMesh&&Se.batching===!1||!$.isBatchedMesh&&Se.batching===!0||$.isBatchedMesh&&Se.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Se.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Se.instancing===!1||!$.isInstancedMesh&&Se.instancing===!0||$.isSkinnedMesh&&Se.skinning===!1||!$.isSkinnedMesh&&Se.skinning===!0||$.isInstancedMesh&&Se.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Se.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Se.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Se.instancingMorph===!1&&$.morphTexture!==null||Se.envMap!==Le||W.fog===!0&&Se.fog!==ye||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==Te.numPlanes||Se.numIntersection!==Te.numIntersection)||Se.vertexAlphas!==Ze||Se.vertexTangents!==it||Se.morphTargets!==Re||Se.morphNormals!==pt||Se.morphColors!==qt||Se.toneMapping!==Pt||Se.morphTargetsCount!==hi||!!Se.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(rt=!0):(rt=!0,Se.__version=W.version);let Oi=Se.currentProgram;rt===!0&&(Oi=$o(W,O,$),I&&W.isNodeMaterial&&I.onUpdateProgram(W,Oi,Se));let pn=!1,is=!1,sr=!1,Mt=Oi.getUniforms(),Vt=Se.uniforms;if(E.useProgram(Oi.program)&&(pn=!0,is=!0,sr=!0),W.id!==G&&(G=W.id,is=!0),Se.needsLights){let Rt=A0(w.state.lightProbeGridArray,$);Se.lightProbeGrid!==Rt&&(Se.lightProbeGrid=Rt,is=!0)}if(pn||K!==R){E.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Mt.setValue(z,"projectionMatrix",R.projectionMatrix),Mt.setValue(z,"viewMatrix",R.matrixWorldInverse);let ss=Mt.map.cameraPosition;ss!==void 0&&ss.setValue(z,bt.setFromMatrixPosition(R.matrixWorld)),D.logarithmicDepthBuffer&&Mt.setValue(z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Mt.setValue(z,"isOrthographic",R.isOrthographicCamera===!0),K!==R&&(K=R,is=!0,sr=!0)}if(Se.needsLights&&(_i.state.sunShadowMap.length>0&&Mt.setValue(z,"sunShadowMap",_i.state.sunShadowMap,J),_i.state.directionalShadowMap.length>0&&Mt.setValue(z,"directionalShadowMap",_i.state.directionalShadowMap,J),_i.state.spotShadowMap.length>0&&Mt.setValue(z,"spotShadowMap",_i.state.spotShadowMap,J),_i.state.pointShadowMap.length>0&&Mt.setValue(z,"pointShadowMap",_i.state.pointShadowMap,J)),$.isSkinnedMesh){Mt.setOptional(z,$,"bindMatrix"),Mt.setOptional(z,$,"bindMatrixInverse");let Rt=$.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),Mt.setValue(z,"boneTexture",Rt.boneTexture,J))}$.isBatchedMesh&&(Mt.setOptional(z,$,"batchingTexture"),Mt.setValue(z,"batchingTexture",$._matricesTexture,J),Mt.setOptional(z,$,"batchingIdTexture"),Mt.setValue(z,"batchingIdTexture",$._indirectTexture,J),Mt.setOptional(z,$,"batchingColorTexture"),$._colorsTexture!==null&&Mt.setValue(z,"batchingColorTexture",$._colorsTexture,J));let ns=Z.morphAttributes;if((ns.position!==void 0||ns.normal!==void 0||ns.color!==void 0)&&B.update($,Z,Oi),(is||Se.receiveShadow!==$.receiveShadow)&&(Se.receiveShadow=$.receiveShadow,Mt.setValue(z,"receiveShadow",$.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(Vt.envMapIntensity.value=O.environmentIntensity),Vt.dfgLUT!==void 0&&(Vt.dfgLUT.value=Jy()),is){if(Mt.setValue(z,"toneMappingExposure",A.toneMappingExposure),Se.needsLights&&C0(Vt,sr),ye&&W.fog===!0&&Ie.refreshFogUniforms(Vt,ye),Ie.refreshMaterialUniforms(Vt,W,q,j,w.state.transmissionRenderTarget[R.id]),Se.needsLights&&Se.lightProbeGrid){let Rt=Se.lightProbeGrid;Vt.probesSH.value=Rt.texture,Vt.probesMin.value.copy(Rt.boundingBox.min),Vt.probesMax.value.copy(Rt.boundingBox.max),Vt.probesResolution.value.copy(Rt.resolution)}jr.upload(z,bf(Se),Vt,J)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(jr.upload(z,bf(Se),Vt,J),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Mt.setValue(z,"center",$.center),Mt.setValue(z,"modelViewMatrix",$.modelViewMatrix),Mt.setValue(z,"normalMatrix",$.normalMatrix),Mt.setValue(z,"modelMatrix",$.matrixWorld),W.uniformsGroups!==void 0){let Rt=W.uniformsGroups;for(let ss=0,rr=Rt.length;ss<rr;ss++){let wf=Rt[ss];re.update(wf,Oi),re.bind(wf,Oi)}}return Oi}function C0(R,O){R.ambientLightColor.needsUpdate=O,R.lightProbe.needsUpdate=O,R.sunLights.needsUpdate=O,R.sunLightShadows.needsUpdate=O,R.directionalLights.needsUpdate=O,R.directionalLightShadows.needsUpdate=O,R.pointLights.needsUpdate=O,R.pointLightShadows.needsUpdate=O,R.spotLights.needsUpdate=O,R.spotLightShadows.needsUpdate=O,R.rectAreaLights.needsUpdate=O,R.hemisphereLights.needsUpdate=O}function P0(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(R,O,Z){let W=X.get(R);W.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),X.get(R.texture).__webglTexture=O,X.get(R.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,O){let Z=X.get(R);Z.__webglFramebuffer=O,Z.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(R,O=0,Z=0){Y=R,F=O,V=Z;let W=null,$=!1,ye=!1;if(R){let _e=X.get(R);if(_e.__useDefaultFramebuffer!==void 0){E.bindFramebuffer(z.FRAMEBUFFER,_e.__webglFramebuffer),ie.copy(R.viewport),ne.copy(R.scissor),ae=R.scissorTest,E.viewport(ie),E.scissor(ne),E.setScissorTest(ae),G=-1;return}else if(_e.__webglFramebuffer===void 0)J.setupRenderTarget(R);else if(_e.__hasExternalTextures)J.rebindTextures(R,X.get(R.texture).__webglTexture,X.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ze=R.depthTexture;if(_e.__boundDepthTexture!==Ze){if(Ze!==null&&X.has(Ze)&&(R.width!==Ze.image.width||R.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(R)}}let Ae=R.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(ye=!0);let Le=X.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Le[O])?W=Le[O][Z]:W=Le[O],$=!0):R.samples>0&&J.useMultisampledRTT(R)===!1?W=X.get(R).__webglMultisampledFramebuffer:Array.isArray(Le)?W=Le[Z]:W=Le,ie.copy(R.viewport),ne.copy(R.scissor),ae=R.scissorTest}else ie.copy(be).multiplyScalar(q).floor(),ne.copy(He).multiplyScalar(q).floor(),ae=Ft;if(Z!==0&&(W=N),E.bindFramebuffer(z.FRAMEBUFFER,W)&&E.drawBuffers(R,W),E.viewport(ie),E.scissor(ne),E.setScissorTest(ae),$){let _e=X.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,_e.__webglTexture,Z)}else if(ye){let _e=O;for(let Ae=0;Ae<R.textures.length;Ae++){let Le=X.get(R.textures[Ae]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ae,Le.__webglTexture,Z,_e)}}else if(R!==null&&Z!==0){let _e=X.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,_e.__webglTexture,Z)}G=-1};function Sf(R){let O=X.get(R);return(O.__readFormat!==R.format||O.__readType!==R.type)&&(O.__readFormat=R.format,O.__readType=R.type,O.__formatReadable=D.textureFormatReadable(R.format),O.__typeReadable=D.textureTypeReadable(R.type)),O}this.readRenderTargetPixels=function(R,O,Z,W,$,ye,we,_e=0){if(!(R&&R.isWebGLRenderTarget)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=X.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&we!==void 0&&(Ae=Ae[we]),Ae){E.bindFramebuffer(z.FRAMEBUFFER,Ae);try{let Le=R.textures[_e],Ze=Le.format,it=Le.type;R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+_e);let Re=Sf(Le);if(Re.__formatReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Re.__typeReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=R.width-W&&Z>=0&&Z<=R.height-$&&z.readPixels(O,Z,W,$,ge.convert(Ze),ge.convert(it),ye)}finally{let Le=Y!==null?X.get(Y).__webglFramebuffer:null;E.bindFramebuffer(z.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(R,O,Z,W,$,ye,we,_e=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=X.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&we!==void 0&&(Ae=Ae[we]),Ae)if(O>=0&&O<=R.width-W&&Z>=0&&Z<=R.height-$){E.bindFramebuffer(z.FRAMEBUFFER,Ae);let Le=R.textures[_e],Ze=Le.format,it=Le.type;R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+_e);let Re=Sf(Le);if(Re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,pt),z.bufferData(z.PIXEL_PACK_BUFFER,ye.byteLength,z.STREAM_READ),z.readPixels(O,Z,W,$,ge.convert(Ze),ge.convert(it),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let qt=Y!==null?X.get(Y).__webglFramebuffer:null;E.bindFramebuffer(z.FRAMEBUFFER,qt);let Pt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Yp(z,Pt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,pt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ye),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(pt),z.deleteSync(Pt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,O=null,Z=0){let W=Math.pow(2,-Z),$=Math.floor(R.image.width*W),ye=Math.floor(R.image.height*W),we=O!==null?O.x:0,_e=O!==null?O.y:0;J.setTexture2D(R,0),z.copyTexSubImage2D(z.TEXTURE_2D,Z,0,0,we,_e,$,ye),E.unbindTexture()},this.copyTextureToTexture=function(R,O,Z=null,W=null,$=0,ye=0){let we,_e,Ae,Le,Ze,it,Re,pt,qt,Pt=R.isCompressedTexture?R.mipmaps[ye]:R.image;if(Z!==null)we=Z.max.x-Z.min.x,_e=Z.max.y-Z.min.y,Ae=Z.isBox3?Z.max.z-Z.min.z:1,Le=Z.min.x,Ze=Z.min.y,it=Z.isBox3?Z.min.z:0;else{let Vt=Math.pow(2,-$);we=Math.floor(Pt.width*Vt),_e=Math.floor(Pt.height*Vt),R.isDataArrayTexture?Ae=Pt.depth:R.isData3DTexture?Ae=Math.floor(Pt.depth*Vt):Ae=1,Le=0,Ze=0,it=0}W!==null?(Re=W.x,pt=W.y,qt=W.z):(Re=0,pt=0,qt=0);let wt=ge.convert(O.format),hi=ge.convert(O.type),Se;O.isData3DTexture?(J.setTexture3D(O,0),Se=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(J.setTexture2DArray(O,0),Se=z.TEXTURE_2D_ARRAY):(J.setTexture2D(O,0),Se=z.TEXTURE_2D),E.activeTexture(z.TEXTURE0),E.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),E.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),E.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);let _i=E.getParameter(z.UNPACK_ROW_LENGTH),rt=E.getParameter(z.UNPACK_IMAGE_HEIGHT),Oi=E.getParameter(z.UNPACK_SKIP_PIXELS),pn=E.getParameter(z.UNPACK_SKIP_ROWS),is=E.getParameter(z.UNPACK_SKIP_IMAGES);E.pixelStorei(z.UNPACK_ROW_LENGTH,Pt.width),E.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Pt.height),E.pixelStorei(z.UNPACK_SKIP_PIXELS,Le),E.pixelStorei(z.UNPACK_SKIP_ROWS,Ze),E.pixelStorei(z.UNPACK_SKIP_IMAGES,it);let sr=R.isDataArrayTexture||R.isData3DTexture,Mt=O.isDataArrayTexture||O.isData3DTexture;if(R.isDepthTexture){let Vt=X.get(R),ns=X.get(O),Rt=X.get(Vt.__renderTarget),ss=X.get(ns.__renderTarget);E.bindFramebuffer(z.READ_FRAMEBUFFER,Rt.__webglFramebuffer),E.bindFramebuffer(z.DRAW_FRAMEBUFFER,ss.__webglFramebuffer);for(let rr=0;rr<Ae;rr++)sr&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,X.get(R).__webglTexture,$,it+rr),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,X.get(O).__webglTexture,ye,qt+rr)),z.blitFramebuffer(Le,Ze,we,_e,Re,pt,we,_e,z.DEPTH_BUFFER_BIT,z.NEAREST);E.bindFramebuffer(z.READ_FRAMEBUFFER,null),E.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if($!==0||R.isRenderTargetTexture||X.has(R)){let Vt=X.get(R),ns=X.get(O);E.bindFramebuffer(z.READ_FRAMEBUFFER,L),E.bindFramebuffer(z.DRAW_FRAMEBUFFER,U);for(let Rt=0;Rt<Ae;Rt++)sr?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Vt.__webglTexture,$,it+Rt):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Vt.__webglTexture,$),Mt?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ns.__webglTexture,ye,qt+Rt):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ns.__webglTexture,ye),$!==0?z.blitFramebuffer(Le,Ze,we,_e,Re,pt,we,_e,z.COLOR_BUFFER_BIT,z.NEAREST):Mt?z.copyTexSubImage3D(Se,ye,Re,pt,qt+Rt,Le,Ze,we,_e):z.copyTexSubImage2D(Se,ye,Re,pt,Le,Ze,we,_e);E.bindFramebuffer(z.READ_FRAMEBUFFER,null),E.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Mt?R.isDataTexture||R.isData3DTexture?z.texSubImage3D(Se,ye,Re,pt,qt,we,_e,Ae,wt,hi,Pt.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(Se,ye,Re,pt,qt,we,_e,Ae,wt,Pt.data):z.texSubImage3D(Se,ye,Re,pt,qt,we,_e,Ae,wt,hi,Pt):R.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ye,Re,pt,we,_e,wt,hi,Pt.data):R.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ye,Re,pt,Pt.width,Pt.height,wt,Pt.data):z.texSubImage2D(z.TEXTURE_2D,ye,Re,pt,we,_e,wt,hi,Pt);E.pixelStorei(z.UNPACK_ROW_LENGTH,_i),E.pixelStorei(z.UNPACK_IMAGE_HEIGHT,rt),E.pixelStorei(z.UNPACK_SKIP_PIXELS,Oi),E.pixelStorei(z.UNPACK_SKIP_ROWS,pn),E.pixelStorei(z.UNPACK_SKIP_IMAGES,is),ye===0&&O.generateMipmaps&&z.generateMipmap(Se),E.unbindTexture()},this.initRenderTarget=function(R){X.get(R).__webglFramebuffer===void 0&&J.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?J.setTextureCube(R,0):R.isData3DTexture?J.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?J.setTexture2DArray(R,0):J.setTexture2D(R,0),E.unbindTexture()},this.resetState=function(){F=0,V=0,Y=null,E.reset(),Me.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}};var Im={type:"change"},fd={type:"start"},Dm={type:"end"},qc=new vn,Lm=new ai,Qy=Math.cos(70*xo.DEG2RAD),ei=new C,Pi=2*Math.PI,_t={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},dd=1e-6,Jr=class extends Qa{constructor(e,t=null){super(e,t),this.state=_t.NONE,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:vs.ROTATE,MIDDLE:vs.DOLLY,RIGHT:vs.PAN},this.touches={ONE:_s.ROTATE,TWO:_s.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new Gt,this._lastTargetPosition=new C,this._quat=new Gt().setFromUnitVectors(e.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Br,this._sphericalDelta=new Br,this._scale=1,this._panOffset=new C,this._rotateStart=new se,this._rotateEnd=new se,this._rotateDelta=new se,this._panStart=new se,this._panEnd=new se,this._panDelta=new se,this._dollyStart=new se,this._dollyEnd=new se,this._dollyDelta=new se,this._dollyDirection=new C,this._mouse=new se,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=tb.bind(this),this._onPointerDown=eb.bind(this),this._onPointerUp=ib.bind(this),this._onContextMenu=cb.bind(this),this._onMouseWheel=rb.bind(this),this._onKeyDown=ab.bind(this),this._onTouchStart=ob.bind(this),this._onTouchMove=lb.bind(this),this._onMouseDown=nb.bind(this),this._onMouseMove=sb.bind(this),this._interceptControlDown=hb.bind(this),this._interceptControlUp=ub.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=_t.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let e=this.domElement.getRootNode();e.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),e.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Im),this.update(),this.state=_t.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;ei.copy(t).sub(this.target),ei.applyQuaternion(this._quat),this._spherical.setFromVector3(ei),this.autoRotate&&this.state===_t.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,n=this.maxAzimuthAngle;isFinite(i)&&isFinite(n)&&(i<-Math.PI?i+=Pi:i>Math.PI&&(i-=Pi),n<-Math.PI?n+=Pi:n>Math.PI&&(n-=Pi),i<=n?this._spherical.theta=Math.max(i,Math.min(n,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+n)/2?Math.max(i,this._spherical.theta):Math.min(n,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(ei.setFromSpherical(this._spherical),ei.applyQuaternion(this._quatInverse),t.copy(this.target).add(ei),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=ei.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new C(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new C(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=ei.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(qc.origin.copy(this.object.position),qc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(qc.direction))<Qy?this.object.lookAt(this.target):(Lm.setFromNormalAndCoplanarPoint(this.object.up,this.target),qc.intersectPlane(Lm,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>dd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>dd||this._lastTargetPosition.distanceToSquared(this.target)>dd?(this.dispatchEvent(Im),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Pi/60*this.autoRotateSpeed*e:Pi/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){ei.setFromMatrixColumn(t,0),ei.multiplyScalar(-e),this._panOffset.add(ei)}_panUp(e,t){this.screenSpacePanning===!0?ei.setFromMatrixColumn(t,1):(ei.setFromMatrixColumn(t,0),ei.crossVectors(this.object.up,ei)),ei.multiplyScalar(e),this._panOffset.add(ei)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let n=this.object.position;ei.copy(n).sub(this.target);let r=ei.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),n=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=n/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Pi*this._rotateDelta.x/t.clientHeight),this._rotateUp(Pi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Pi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Pi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Pi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Pi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._rotateStart.set(i,n)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._panStart.set(i,n)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,n=e.pageY-t.y,r=Math.sqrt(i*i+n*n);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),n=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Pi*this._rotateDelta.x/t.clientHeight),this._rotateUp(Pi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._panEnd.set(i,n)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,n=e.pageY-t.y,r=Math.sqrt(i*i+n*n);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new se,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function eb(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function tb(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function ib(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Dm),this.state=_t.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function nb(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case vs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=_t.DOLLY;break;case vs.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=_t.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=_t.ROTATE}break;case vs.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=_t.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=_t.PAN}break;default:this.state=_t.NONE}this.state!==_t.NONE&&this.dispatchEvent(fd)}function sb(s){switch(this.state){case _t.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case _t.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case _t.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function rb(s){this.enabled===!1||this.enableZoom===!1||this.state!==_t.NONE||(s.preventDefault(),this.dispatchEvent(fd),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Dm))}function ab(s){this.enabled!==!1&&this._handleKeyDown(s)}function ob(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case _s.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=_t.TOUCH_ROTATE;break;case _s.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=_t.TOUCH_PAN;break;default:this.state=_t.NONE}break;case 2:switch(this.touches.TWO){case _s.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=_t.TOUCH_DOLLY_PAN;break;case _s.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=_t.TOUCH_DOLLY_ROTATE;break;default:this.state=_t.NONE}break;default:this.state=_t.NONE}this.state!==_t.NONE&&this.dispatchEvent(fd)}function lb(s){switch(this._trackPointer(s),this.state){case _t.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case _t.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case _t.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case _t.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=_t.NONE}}function cb(s){this.enabled!==!1&&s.preventDefault()}function hb(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ub(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var bo=class s extends ce{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let i=this,n=t.color!==void 0?new oe(t.color):new oe(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||s.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new ai,u=new C,d=new C,f=new C,p=new Ne,x=new C(0,0,-1),m=new ot,g=new C,b=new C,y=new ot,v=new Ne,S=new vt(r,a,{samples:c,type:mt}),w=new Je({name:l.name!==void 0?l.name:"unspecified",uniforms:li.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});w.uniforms.tDiffuse.value=S.texture,w.uniforms.color.value=n,w.uniforms.textureMatrix.value=v,this.material=w,this.onBeforeRender=function(T,_,M){let A=this.getReflectionCamera(M);if(d.setFromMatrixPosition(i.matrixWorld),f.setFromMatrixPosition(M.matrixWorld),p.extractRotation(i.matrixWorld),u.set(0,0,1),u.applyMatrix4(p),g.subVectors(d,f),g.dot(u)>0===!0&&this.forceUpdate===!1)return;g.reflect(u).negate(),g.add(d),p.extractRotation(M.matrixWorld),x.set(0,0,-1),x.applyMatrix4(p),x.add(f),b.subVectors(d,x),b.reflect(u).negate(),b.add(d),A.position.copy(g),A.up.set(0,1,0),A.up.applyMatrix4(p),A.up.reflect(u),A.lookAt(b),A.far=M.far,A.updateMatrixWorld(),A.projectionMatrix.copy(M.projectionMatrix),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(A.projectionMatrix),v.multiply(A.matrixWorldInverse),v.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(A.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let I=A.projectionMatrix;A.isOrthographicCamera?(y.x=(Math.sign(m.x)+I.elements[8])/I.elements[0],y.y=(Math.sign(m.y)+I.elements[9])/I.elements[5],y.z=-M.far,y.w=1):(y.x=(Math.sign(m.x)+I.elements[8])/I.elements[0],y.y=(Math.sign(m.y)+I.elements[9])/I.elements[5],y.z=-1,y.w=(1+I.elements[10])/I.elements[14]),m.multiplyScalar(2/m.dot(y)),I.elements[2]=m.x,I.elements[6]=m.y,A.isOrthographicCamera?(I.elements[10]=m.z-o,I.elements[14]=m.w-1):(I.elements[10]=m.z+1-o,I.elements[14]=m.w),i.visible=!1;let N=T.getRenderTarget(),L=T.xr.enabled,U=T.shadowMap.autoUpdate;T.xr.enabled=!1,T.shadowMap.autoUpdate=!1,T.setRenderTarget(S),T.state.buffers.depth.setMask(!0),T.autoClear===!1&&T.clear(),T.render(_,A),T.xr.enabled=L,T.shadowMap.autoUpdate=U,T.setRenderTarget(N);let F=M.viewport;F!==void 0&&T.state.viewport(F),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),i.material.dispose()},this.getReflectionCamera=function(T){let _=this._reflectionCameras.get(T);return _===void 0&&(_=T.clone(),this._reflectionCameras.set(T,_)),_}}};bo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var Tn={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Si=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},db=new Wi(-1,1,1,-1,0,1),pd=class extends Ge{constructor(){super(),this.setAttribute("position",new pe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new pe([0,2,0,0,2,0],2))}},fb=new pd,An=class{constructor(e){this._mesh=new ce(fb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,db)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Yc=class extends Si{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Je?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=li.clone(e.uniforms),this.material=new Je({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new An(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Mo=class extends Si{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let n=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}},jc=class extends Si{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Zc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new se);this._width=i.width,this._height=i.height,t=new vt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:mt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Yc(Tn),this.copyPass.material.blending=Wt,this.timer=new Ka}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let n=0,r=this.passes.length;n<r;n++){let a=this.passes[n];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Mo!==void 0&&(a instanceof Mo?i=!0:a instanceof jc&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new se);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Kc=class extends Si{constructor(e,t,i=null,n=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new oe}render(e,t,i){let n=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=n}};var So={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new se},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Ne},cameraProjectionMatrixInverse:{value:new Ne},cameraWorldMatrix:{value:new Ne},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new C(-1,-1,-1)},sceneBoxMax:{value:new C(1,1,1)}},vertexShader:`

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
		}`},wo={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Jc={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function Nm(s=5){let e=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),t=pb(e),i=t.length,n=new Uint8Array(i*4);for(let a=0;a<i;++a){let o=t[a],l=2*Math.PI*o/i,c=new C(Math.cos(l),Math.sin(l),0).normalize();n[a*4]=(c.x*.5+.5)*255,n[a*4+1]=(c.y*.5+.5)*255,n[a*4+2]=127,n[a*4+3]=255}let r=new ki(n,e,e);return r.wrapS=zt,r.wrapT=zt,r.needsUpdate=!0,r}function pb(s){let e=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),t=e*e,i=Array(t).fill(0),n=Math.floor(e/2),r=e-1;for(let a=1;a<=t;){if(n===-1&&r===e?(r=e-2,n=0):(r===e&&(r=0),n<0&&(n=e-1)),i[n*e+r]!==0){r-=2,n++;continue}else i[n*e+r]=a++;r++,n--}return i}var Eo={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:md(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new se},cameraProjectionMatrixInverse:{value:new Ne},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function md(s,e,t){let i=mb(s,e,t),n="vec3[SAMPLES](";for(let r=0;r<s;r++){let a=i[r];n+=`vec3(${a.x}, ${a.y}, ${a.z})${r<s-1?",":")"}`}return n}function mb(s,e,t){let i=[];for(let n=0;n<s;n++){let r=2*Math.PI*e*n/s,a=Math.pow(n/(s-1),t);i.push(new C(Math.cos(r),Math.sin(r),a))}return i}var Qc=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let i,n,r,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,l=Math.floor(e+o),c=Math.floor(t+o),h=(3-Math.sqrt(3))/6,u=(l+c)*h,d=l-u,f=c-u,p=e-d,x=t-f,m,g;p>x?(m=1,g=0):(m=0,g=1);let b=p-m+h,y=x-g+h,v=p-1+2*h,S=x-1+2*h,w=l&255,T=c&255,_=this.perm[w+this.perm[T]]%12,M=this.perm[w+m+this.perm[T+g]]%12,A=this.perm[w+1+this.perm[T+1]]%12,P=.5-p*p-x*x;P<0?i=0:(P*=P,i=P*P*this._dot(this.grad3[_],p,x));let I=.5-b*b-y*y;I<0?n=0:(I*=I,n=I*I*this._dot(this.grad3[M],b,y));let N=.5-v*v-S*S;return N<0?r=0:(N*=N,r=N*N*this._dot(this.grad3[A],v,S)),70*(i+n+r)}noise3d(e,t,i){let n,r,a,o,c=(e+t+i)*.3333333333333333,h=Math.floor(e+c),u=Math.floor(t+c),d=Math.floor(i+c),f=1/6,p=(h+u+d)*f,x=h-p,m=u-p,g=d-p,b=e-x,y=t-m,v=i-g,S,w,T,_,M,A;b>=y?y>=v?(S=1,w=0,T=0,_=1,M=1,A=0):b>=v?(S=1,w=0,T=0,_=1,M=0,A=1):(S=0,w=0,T=1,_=1,M=0,A=1):y<v?(S=0,w=0,T=1,_=0,M=1,A=1):b<v?(S=0,w=1,T=0,_=0,M=1,A=1):(S=0,w=1,T=0,_=1,M=1,A=0);let P=b-S+f,I=y-w+f,N=v-T+f,L=b-_+2*f,U=y-M+2*f,F=v-A+2*f,V=b-1+3*f,Y=y-1+3*f,G=v-1+3*f,K=h&255,ie=u&255,ne=d&255,ae=this.perm[K+this.perm[ie+this.perm[ne]]]%12,ze=this.perm[K+S+this.perm[ie+w+this.perm[ne+T]]]%12,ke=this.perm[K+_+this.perm[ie+M+this.perm[ne+A]]]%12,We=this.perm[K+1+this.perm[ie+1+this.perm[ne+1]]]%12,j=.6-b*b-y*y-v*v;j<0?n=0:(j*=j,n=j*j*this._dot3(this.grad3[ae],b,y,v));let q=.6-P*P-I*I-N*N;q<0?r=0:(q*=q,r=q*q*this._dot3(this.grad3[ze],P,I,N));let xe=.6-L*L-U*U-F*F;xe<0?a=0:(xe*=xe,a=xe*xe*this._dot3(this.grad3[ke],L,U,F));let Ue=.6-V*V-Y*Y-G*G;return Ue<0?o=0:(Ue*=Ue,o=Ue*Ue*this._dot3(this.grad3[We],V,Y,G)),32*(n+r+a+o)}noise4d(e,t,i,n){let r=this.grad4,a=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,u,d,f,p,x=(e+t+i+n)*l,m=Math.floor(e+x),g=Math.floor(t+x),b=Math.floor(i+x),y=Math.floor(n+x),v=(m+g+b+y)*c,S=m-v,w=g-v,T=b-v,_=y-v,M=e-S,A=t-w,P=i-T,I=n-_,N=M>A?32:0,L=M>P?16:0,U=A>P?8:0,F=M>I?4:0,V=A>I?2:0,Y=P>I?1:0,G=N+L+U+F+V+Y,K=a[G][0]>=3?1:0,ie=a[G][1]>=3?1:0,ne=a[G][2]>=3?1:0,ae=a[G][3]>=3?1:0,ze=a[G][0]>=2?1:0,ke=a[G][1]>=2?1:0,We=a[G][2]>=2?1:0,j=a[G][3]>=2?1:0,q=a[G][0]>=1?1:0,xe=a[G][1]>=1?1:0,Ue=a[G][2]>=1?1:0,be=a[G][3]>=1?1:0,He=M-K+c,Ft=A-ie+c,qe=P-ne+c,nt=I-ae+c,dt=M-ze+2*c,je=A-ke+2*c,bt=P-We+2*c,Bt=I-j+2*c,ti=M-q+3*c,St=A-xe+3*c,Lt=P-Ue+3*c,z=I-be+3*c,Xt=M-1+4*c,st=A-1+4*c,D=P-1+4*c,E=I-1+4*c,k=m&255,X=g&255,J=b&255,le=y&255,de=o[k+o[X+o[J+o[le]]]]%32,Q=o[k+K+o[X+ie+o[J+ne+o[le+ae]]]]%32,te=o[k+ze+o[X+ke+o[J+We+o[le+j]]]]%32,fe=o[k+q+o[X+xe+o[J+Ue+o[le+be]]]]%32,Ie=o[k+1+o[X+1+o[J+1+o[le+1]]]]%32,ue=.6-M*M-A*A-P*P-I*I;ue<0?h=0:(ue*=ue,h=ue*ue*this._dot4(r[de],M,A,P,I));let he=.6-He*He-Ft*Ft-qe*qe-nt*nt;he<0?u=0:(he*=he,u=he*he*this._dot4(r[Q],He,Ft,qe,nt));let Te=.6-dt*dt-je*je-bt*bt-Bt*Bt;Te<0?d=0:(Te*=Te,d=Te*Te*this._dot4(r[te],dt,je,bt,Bt));let De=.6-ti*ti-St*St-Lt*Lt-z*z;De<0?f=0:(De*=De,f=De*De*this._dot4(r[fe],ti,St,Lt,z));let Be=.6-Xt*Xt-st*st-D*D-E*E;return Be<0?p=0:(Be*=Be,p=Be*Be*this._dot4(r[Ie],Xt,st,D,E)),27*(h+u+d+f+p)}_dot(e,t,i){return e[0]*t+e[1]*i}_dot3(e,t,i,n){return e[0]*t+e[1]*i+e[2]*n}_dot4(e,t,i,n,r){return e[0]*t+e[1]*i+e[2]*n+e[3]*r}};var To=class s extends Si{constructor(e,t,i=512,n=512,r,a,o){super(),this.width=i,this.height=n,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Nm(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new vt(this.width,this.height,{type:mt,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Je({defines:Object.assign({},So.defines),uniforms:li.clone(So.uniforms),vertexShader:So.vertexShader,fragmentShader:So.fragmentShader,blending:Wt,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Ga,this.normalMaterial.blending=Wt,this.pdMaterial=new Je({defines:Object.assign({},Eo.defines),uniforms:li.clone(Eo.uniforms),vertexShader:Eo.vertexShader,fragmentShader:Eo.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Je({defines:Object.assign({},wo.defines),uniforms:li.clone(wo.uniforms),vertexShader:wo.vertexShader,fragmentShader:wo.fragmentShader,blending:Wt}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Je({uniforms:li.clone(Tn.uniforms),vertexShader:Tn.vertexShader,fragmentShader:Tn.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:to,blendDst:Ws,blendEquation:Xi,blendSrcAlpha:eo,blendDstAlpha:Ws,blendEquationAlpha:Xi}),this.blendMaterial=new Je({uniforms:li.clone(Jc.uniforms),vertexShader:Jc.vertexShader,fragmentShader:Jc.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ql,blendSrc:to,blendDst:Ws,blendEquation:Xi,blendSrcAlpha:eo,blendDstAlpha:Ws,blendEquationAlpha:Xi}),this._fsQuad=new An(null),this._originalClearColor=new oe,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new Hi,this.depthTexture.format=Mn,this.depthTexture.type=bs,this.normalRenderTarget=new vt(this.width,this.height,{minFilter:Nt,magFilter:Nt,type:mt,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let i=this.normalTexture?1:0,n=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.defines.DEPTH_SWIZZLING=n,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.defines.DEPTH_SWIZZLING=n,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=md(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,i){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case s.OUTPUT.Off:break;case s.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=Wt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case s.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Wt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case s.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Wt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case s.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case s.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Wt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case s.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=Wt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,i,n,r){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,n!=null&&(e.setClearColor(n),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,i,n,r){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,n=t.clearColor||n,r=t.clearAlpha||r,n!=null&&(e.setClearColor(n),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(i){(i.isPoints||i.isLine||i.isLine2)&&i.visible&&(i.visible=!1,t.push(i))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new Qc,i=e*e*4,n=new Uint8Array(i);for(let a=0;a<e;a++)for(let o=0;o<e;o++){let l=a,c=o;n[(a*e+o)*4]=(t.noise(l,c)*.5+.5)*255,n[(a*e+o)*4+1]=(t.noise(l+e,c)*.5+.5)*255,n[(a*e+o)*4+2]=(t.noise(l,c+e)*.5+.5)*255,n[(a*e+o)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}let r=new ki(n,e,e,Mi,pi);return r.wrapS=zt,r.wrapT=zt,r.needsUpdate=!0,r}};To.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Um={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new oe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Qr=class s extends Si{constructor(e,t=1,i,n){super(),this.strength=t,this.radius=i,this.threshold=n,this.resolution=e!==void 0?new se(e.x,e.y):new se(256,256),this.clearColor=new oe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new vt(r,a,{type:mt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new vt(r,a,{type:mt,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new vt(r,a,{type:mt,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=Um;this.highPassUniforms=li.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Je({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new se(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=li.clone(Tn.uniforms),this.blendMaterial=new Je({uniforms:this.copyUniforms,vertexShader:Tn.vertexShader,fragmentShader:Tn.fragmentShader,premultipliedAlpha:!0,blending:Zn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new oe,this._oldClearAlpha=1,this._basic=new Ht,this._fsQuad=new An(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),n=Math.round(t/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new se(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(e,t,i,n,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let n=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;n.push((a*o+(a+1)*l)/c),r.push(c)}return new Je({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new se(.5,.5)},direction:{value:new se(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:n},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Je({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Qr.BlurDirectionX=new se(1,0);Qr.BlurDirectionY=new se(0,1);var Ao={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var eh=class extends Si{constructor(){super(),this.isOutputPass=!0,this.uniforms=li.clone(Ao.uniforms),this.material=new Or({name:Ao.name,uniforms:this.uniforms,vertexShader:Ao.vertexShader,fragmentShader:Ao.fragmentShader}),this._fsQuad=new An(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ye.getTransfer(this._outputColorSpace)===at&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===io?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===no?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===so?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Kn?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ao?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===oo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ro&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function Fm(s){let e=0;for(let t=0;t<s.length;t++){let i=s[(t+1)%s.length];e+=s[t][0]*i[1]-i[0]*s[t][1]}return e/2}var Om=s=>Math.abs(Fm(s));function gd(s){let e=0;for(let t=0;t<s.length;t++){let i=s[(t+1)%s.length];e+=Math.hypot(i[0]-s[t][0],i[1]-s[t][1])}return e}function js(s){return Fm(s)>=0?s:s.slice().reverse()}function th(s,e,t,i,n,r){let a=[];for(let o=0;o<=r;o++){let l=i+(n-i)*o/r;a.push([s+Math.cos(l)*t,e+Math.sin(l)*t])}return a}function ea(s,e,t){let i=e/2,n=t/2;if(s==="rounded"){let r=Math.min(.9,t*.3);return js([...th(i-r,n-r,r,0,Math.PI/2,8),...th(-i+r,n-r,r,Math.PI/2,Math.PI,8),...th(-i+r,-n+r,r,Math.PI,Math.PI*1.5,8),...th(i-r,-n+r,r,Math.PI*1.5,Math.PI*2,8)])}if(s==="L"){let r=Math.max(1.6,e*.3),a=t*.46;return js([[-i,-n],[i,-n],[i,n-a],[i-r,n-a],[i-r,n],[-i,n]])}if(s==="organic"){let r=[[-.5,-.12],[-.38,-.46],[-.08,-.36],[.2,-.5],[.5,-.3],[.47,.08],[.28,.44],[-.02,.28],[-.28,.5],[-.5,.22]],o=new _n(r.map(m=>new C(m[0],0,m[1])),!0,"centripetal").getPoints(110).slice(0,-1).map(m=>[m.x,m.z]),l=1e9,c=-1e9,h=1e9,u=-1e9;o.forEach(([m,g])=>{l=Math.min(l,m),c=Math.max(c,m),h=Math.min(h,g),u=Math.max(u,g)});let d=e/(c-l),f=t/(u-h),p=(l+c)/2,x=(h+u)/2;return js(o.map(([m,g])=>[(m-p)*d,(g-x)*f]))}return js([[-i,-n],[i,-n],[i,n],[-i,n]])}function xd(s){let e=1e9,t=-1e9,i=1e9,n=-1e9;return s.forEach(([r,a])=>{e=Math.min(e,r),t=Math.max(t,r),i=Math.min(i,a),n=Math.max(n,a)}),{minX:e,maxX:t,minZ:i,maxZ:n}}function zm(s){let e=s.length,t=[];for(let i=0;i<e;i++){let n=s[(i-1+e)%e],r=s[i],a=s[(i+1)%e],o=[r[0]-n[0],r[1]-n[1]],l=[a[0]-r[0],a[1]-r[1]],c=Math.hypot(...o)||1,h=Math.hypot(...l)||1,u=[o[1]/c,-o[0]/c],d=[l[1]/h,-l[0]/h],f=u[0]+d[0],p=u[1]+d[1],x=Math.hypot(f,p)||1;f/=x,p/=x;let m=1/Math.max(.45,f*u[0]+p*u[1]);t.push([f*m,p*m])}return t}function ih(s,e,t){let i=new Ge;return i.setAttribute("position",new pe(s,3)),i.setAttribute("uv",new pe(e,2)),i.setIndex(t),i.computeVertexNormals(),i}function Rn(s,e,t,i=!0){let n=js(s).map(([d,f])=>new se(d,f)),r=(e||[]).map(d=>js(d).slice().reverse().map(([p,x])=>new se(p,x))),a=Fr.triangulateShape(n,r),o=n.concat(...r),l=[],c=[];o.forEach(d=>{l.push(d.x,t,d.y),c.push(d.x,d.y)});let h=[];return a.forEach(d=>{i?h.push(d[0],d[2],d[1]):h.push(d[0],d[1],d[2])}),ih(l,c,h)}function Bm(s){let e=js(s).map(([a,o])=>new se(a,o)),t=Fr.triangulateShape(e,[]),i=[],n=[],r=[];return e.forEach(a=>{i.push(a.x,-a.y,0),n.push(a.x,a.y)}),t.forEach(a=>r.push(a[0],a[1],a[2])),ih(i,n,r)}function vd(s,e,t){let i=[],n=[],r=[],a=0;for(let o=0;o<=s.length;o++){let l=s[o%s.length];if(o>0){let c=s[o-1];a+=Math.hypot(l[0]-c[0],l[1]-c[1])}if(i.push(l[0],e,l[1],l[0],t,l[1]),n.push(a,e,a,t),o>0){let c=(o-1)*2;r.push(c,c+1,c+2,c+1,c+3,c+2)}}return ih(i,n,r)}function nh(s,e,t,i,n){let r=zm(s),a=[],o=[],l=[],c=0;for(let h=0;h<=s.length;h++){let u=h%s.length,d=s[u],f=r[u];if(h>0){let p=s[h-1];c+=Math.hypot(d[0]-p[0],d[1]-p[1])}if(a.push(d[0]+f[0]*e,i,d[1]+f[1]*e,d[0]+f[0]*t,n,d[1]+f[1]*t),o.push(c,e,c,t),h>0){let p=(h-1)*2;l.push(p,p+1,p+2,p+1,p+3,p+2)}}return ih(a,o,l)}function wi(s,e){let t=s.attributes.position,i=s.attributes.normal,n=s.attributes.uv,r=new C,a=new C;for(let o=0;o<t.count;o++){r.fromBufferAttribute(t,o).applyMatrix4(e),a.fromBufferAttribute(i,o);let l=Math.abs(a.x),c=Math.abs(a.y),h=Math.abs(a.z);c>=l&&c>=h?n.setXY(o,r.x,r.z):l>=h?n.setXY(o,r.z,r.y):n.setXY(o,r.x,r.y)}n.needsUpdate=!0}function km(s,e){let t=gd(s),i=t/e,n=[],r=0,a=i/2,o=zm(s);for(let l=0;l<s.length&&n.length<e;l++){let c=s[l],h=s[(l+1)%s.length],u=Math.hypot(h[0]-c[0],h[1]-c[1]);for(;a<=r+u&&n.length<e;){let d=(a-r)/u,f=[o[l][0]*(1-d)+o[(l+1)%s.length][0]*d,o[l][1]*(1-d)+o[(l+1)%s.length][1]*d],p=Math.hypot(f[0],f[1])||1;n.push({x:c[0]+(h[0]-c[0])*d,z:c[1]+(h[1]-c[1])*d,nx:f[0]/p,nz:f[1]/p}),a+=i}r+=u}return n}function ta(s){let e=s>>>0||1;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}var Co=s=>{let e=parseInt(s.slice(1),16);return[e>>16&255,e>>8&255,e&255]},Ro=(s,e,t)=>[s[0]+(e[0]-s[0])*t,s[1]+(e[1]-s[1])*t,s[2]+(e[2]-s[2])*t],Zs=(s,e=1)=>`rgb(${Math.max(0,Math.min(255,s[0]*e))|0},${Math.max(0,Math.min(255,s[1]*e))|0},${Math.max(0,Math.min(255,s[2]*e))|0})`;function Cn(s){let e=document.createElement("canvas");return e.width=e.height=s,e}function ia(s,e,t){let i=new si(s);i.colorSpace=et,i.wrapS=i.wrapT=zt,i.anisotropy=t;let n=null;return e&&(n=new si(e),n.wrapS=n.wrapT=zt,n.anisotropy=t),{map:i,bumpMap:n}}function gb({base:s,n:e,gap:t,vari:i,seed:n,shine:r=0,big:a=!1,vein:o=0,S:l=1024},c){t=t*(l/512);let h=Cn(l),u=h.getContext("2d"),d=Cn(l),f=d.getContext("2d"),p=ta(n),x=Co(s),m=Ro(x,[235,235,232],.55);u.fillStyle=Zs(Ro(x,[200,205,205],.35),.82),u.fillRect(0,0,l,l),f.fillStyle="#000",f.fillRect(0,0,l,l);let g=l/e;for(let b=0;b<e;b++)for(let y=0;y<e;y++){let v=(p()-.5)*2*i,S=Ro(x,v>0?[255,255,255]:[20,40,60],Math.abs(v)),w=y*g+t/2,T=b*g+t/2,_=g-t,M=g-t;if(u.fillStyle=Zs(S),u.fillRect(w,T,_,M),r){let A=u.createLinearGradient(w,T,w+_,T+M);A.addColorStop(0,`rgba(255,255,255,${r})`),A.addColorStop(.5,"rgba(255,255,255,0)"),A.addColorStop(1,`rgba(0,0,0,${r*.6})`),u.fillStyle=A,u.fillRect(w,T,_,M)}if(o){u.strokeStyle=`rgba(255,255,255,${o})`,u.lineWidth=1+p()*1.5,u.beginPath();let A=w+p()*_,P=T+p()*M;u.moveTo(A,P),u.bezierCurveTo(w+p()*_,T+p()*M,w+p()*_,T+p()*M,w+p()*_,T+p()*M),u.stroke()}f.fillStyle="#fff",f.fillRect(w,T,_,M)}u.strokeStyle=Zs(m),u.lineWidth=t,u.globalAlpha=.9;for(let b=0;b<=e;b++)u.beginPath(),u.moveTo(b*g,0),u.lineTo(b*g,l),u.stroke(),u.beginPath(),u.moveTo(0,b*g),u.lineTo(l,b*g),u.stroke();return u.globalAlpha=1,ia(h,d,c)}function xb({base:s,seed:e},t){let n=Cn(512),r=n.getContext("2d"),a=ta(e),o=Co(s);for(let l=0;l<4;l++){let c=l%2===1;r.fillStyle=Zs(Ro(o,c?[10,30,70]:[150,205,235],c?.15:.42),c?.85:1),r.fillRect(l*512/4,0,512/4,512)}for(let l=0;l<4e3;l++){let c=(a()-.5)*.07;r.fillStyle=c>0?`rgba(255,255,255,${c})`:`rgba(0,0,0,${-c})`,r.fillRect(a()*512,a()*512,2+a()*3,2+a()*3)}return ia(n,null,t)}function _d({base:s,seed:e,noise:t=.06},i){let r=Cn(512),a=r.getContext("2d"),o=ta(e),l=Co(s);a.fillStyle=Zs(l),a.fillRect(0,0,512,512);for(let c=0;c<9e3;c++){let h=(o()-.5)*t*2;a.fillStyle=h>0?`rgba(255,255,255,${h})`:`rgba(0,0,0,${-h})`,a.fillRect(o()*512,o()*512,2+o()*3,2+o()*3)}return ia(r,null,i)}function vb({base:s,seed:e},t){let n=Cn(768),r=n.getContext("2d"),a=Cn(768),o=a.getContext("2d"),l=ta(e),c=Co(s);r.fillStyle=Zs(c,.55),r.fillRect(0,0,768,768),o.fillStyle="#000",o.fillRect(0,0,768,768);let h=[];for(let f=0;f<56;f++)h.push([l()*768,l()*768,l()]);let u=r.getImageData(0,0,768,768),d=o.getImageData(0,0,768,768);for(let f=0;f<768;f++)for(let p=0;p<768;p++){let x=1e9,m=1e9,g=0;for(let A=0;A<h.length;A++){let P=Math.abs(p-h[A][0]);P>768/2&&(P=768-P);let I=Math.abs(f-h[A][1]);I>768/2&&(I=768-I);let N=P*P+I*I;N<x?(m=x,x=N,g=A):N<m&&(m=N)}let b=Math.sqrt(m)-Math.sqrt(x),y=Math.min(1,b/7),v=.82+h[g][2]*.36,S=.94+l()*.12,w=(f*768+p)*4,T=Ro(c,[255,255,255],(h[g][2]-.5)*.18),_=(.45+.55*y)*v*S;u.data[w]=T[0]*_,u.data[w+1]=T[1]*_,u.data[w+2]=T[2]*_,u.data[w+3]=255;let M=y*255;d.data[w]=d.data[w+1]=d.data[w+2]=M,d.data[w+3]=255}return r.putImageData(u,0,0),o.putImageData(d,0,0),ia(n,a,t)}function _b({base:s,seed:e},t){let n=Cn(1024),r=n.getContext("2d"),a=Cn(1024),o=a.getContext("2d"),l=ta(e),c=Co(s),h=8,u=1024/h;o.fillStyle="#000",o.fillRect(0,0,1024,1024);for(let d=0;d<h;d++){let f=.86+l()*.28;r.fillStyle=Zs(c,f),r.fillRect(0,d*u,1024,u);for(let x=0;x<26;x++){let m=d*u+l()*u;r.strokeStyle=`rgba(${l()>.5?"0,0,0":"255,255,255"},${.04+l()*.06})`,r.lineWidth=.6+l()*1.2,r.beginPath(),r.moveTo(0,m),r.bezierCurveTo(1024*.3,m+(l()-.5)*4,1024*.6,m+(l()-.5)*4,1024,m+(l()-.5)*3),r.stroke()}let p=l()*1024;r.fillStyle="rgba(0,0,0,0.35)",r.fillRect(p,d*u,2,u),o.fillStyle="#fff",o.fillRect(0,d*u+2,1024,u-4)}r.fillStyle="rgba(0,0,0,0.5)";for(let d=0;d<=h;d++)r.fillRect(0,d*u-1,1024,2.4);return ia(n,a,t)}function yb({base:s,seed:e},t){return _d({base:s,seed:e,noise:.09},t)}function bb(s){let t=Cn(256),i=t.getContext("2d"),n=ta(77);i.fillStyle="#5d8a48",i.fillRect(0,0,256,256);for(let r=0;r<6e3;r++){let a=n();i.fillStyle=`rgba(${70+a*50|0},${120+a*50|0},${55+a*30|0},${.12+n()*.2})`,i.fillRect(n()*256,n()*256,1+n()*2,3+n()*5)}return ia(t,null,s)}var Mb=new qn,sh={onLoad:null};function rh(s,e,t,i){let n=Cn(4),r=n.getContext("2d");r.fillStyle=e||"#888",r.fillRect(0,0,4,4);let a=new si(n);return a.colorSpace=et,a.wrapS=a.wrapT=i?ds:zt,a.anisotropy=t,Mb.load(s,o=>{a.dispose(),a.image=o.image,a.generateMipmaps=!0,a.needsUpdate=!0,sh.onLoad&&sh.onLoad()},void 0,()=>{}),{map:a,bumpMap:null}}function xi(s,e=4){let t=s.kind;return t==="tiles"?gb(s,e):t==="plain"?_d(s,e):t==="stripes"?xb(s,e):t==="stone"?vb(s,e):t==="wood"?_b(s,e):t==="concrete"?yb(s,e):t==="grass"?bb(e):_d(s,e)}function yd(s,e,t){let i=e.c;switch(s){case"membrana":return{...xi({kind:"plain",base:i,seed:11,noise:.03},t),scale:1,rough:.5,metal:0};case"impresa":return e.img?{...rh(e.img,i,t,e.mirror),scale:e.size||1,rough:.5,metal:0}:e.pattern==="stripes"?{...xi({kind:"stripes",base:i,seed:37},t),scale:4,rough:.35,metal:0}:e.pattern==="stone"?{...xi({kind:"stone",base:i,seed:23},t),scale:1.2,rough:.7,metal:0}:{...xi({kind:"tiles",base:i,n:20,gap:1.6,vari:.07,seed:31},t),scale:1,rough:.6,metal:0};case"mosaico":return e.img?{...rh(e.img,i,t),scale:e.size||1,rough:.22,metal:.04}:{...xi({kind:"tiles",base:i,n:40,gap:1.1,vari:.14,seed:41,shine:.28,S:2048},t),scale:1,rough:.16,metal:.05};case"porcelanato":return{...xi({kind:"tiles",base:i,n:4,gap:2.4,vari:.05,seed:53,vein:.07},t),scale:2,rough:.35,metal:0};case"piedra":return{...xi({kind:"stone",base:i,seed:61},t),scale:1.4,rough:.78,metal:0};default:return{...xi({kind:"plain",base:i,seed:11},t),scale:1,rough:.5,metal:0}}}function ah(s,e){let t=s.c;switch(s.pattern){case"wood":return{...xi({kind:"wood",base:t,seed:71},e),scale:1.2,rough:.7};case"tiles":return{...xi({kind:"tiles",base:t,n:3,gap:3,vari:.06,seed:83,vein:.05},e),scale:1.8,rough:.6};case"stone":return{...xi({kind:"stone",base:t,seed:91},e),scale:1.2,rough:.8};case"concrete":return{...xi({kind:"concrete",base:t,seed:97},e),scale:2,rough:.8};default:return{...xi({kind:"plain",base:t,seed:101,noise:.05},e),scale:1.5,rough:.7}}}var Hm=[{id:"cocos-niebla",name:"Cocos Niebla",fam:"Verde",c:"#3d4645",size:1.005},{id:"dk-72-niebla",name:"DK-72 Niebla",fam:"Gris",c:"#c2c2c5",size:1.005},{id:"dk-74-niebla",name:"DK-74 Niebla",fam:"Marron",c:"#d4ccb5",size:1.005},{id:"dk-75-niebla",name:"DK-75 Niebla",fam:"Negro",c:"#4a4e58",size:1.005},{id:"dk-84-niebla",name:"DK-84 Niebla",fam:"Verde",c:"#a3b596",size:1.005},{id:"dk-87-niebla",name:"DK-87 Niebla",fam:"Verde",c:"#54685d",size:1.005},{id:"giava-niebla",name:"Giava Niebla",fam:"Verde",c:"#84a49f",size:1.005},{id:"ka-01-calacatta",name:"KA-01 Calacatta",fam:"Blanco",c:"#c2c2c0",size:1.005},{id:"ka-01-calacatta-5x5",name:"KA-01 Calacatta \xB7 5\xD75",fam:"Blanco",c:"#bdbdbd",size:2.01},{id:"ka-02-travertine",name:"KA-02 Travertine",fam:"Marron",c:"#a0937e",size:1.005},{id:"ka-02-travertine-5x5",name:"KA-02 Travertine \xB7 5\xD75",fam:"Marron",c:"#9d8f74",size:2.01},{id:"ka-04-black-marble",name:"KA-04 Black Marble",fam:"Negro",c:"#272727",size:1.005},{id:"ka-04-black-marble-5x5",name:"KA-04 Black Marble \xB7 5\xD75",fam:"Negro",c:"#111111",size:2.01},{id:"ka-05-ura",name:"KA-05 Ura",fam:"Azul",c:"#8fa8ba",size:1.005},{id:"ka-06-moana",name:"KA-06 Moana",fam:"Azul",c:"#324f77",size:1.005},{id:"ka-07-bali-stone",name:"KA-07 Bali Stone",fam:"Verde",c:"#6f726a",size:1.005},{id:"ka-12-aquarela",name:"KA-12 Aquarela",fam:"Marron",c:"#5e5d59",size:1.005},{id:"ka-14-meghan",name:"KA-14 Meghan",fam:"Azul",c:"#7c8382",size:1.005},{id:"lm-01-swan",name:"LM-01 Swan",fam:"Blanco",c:"#a5a299",size:1.005},{id:"lm-02-dove",name:"LM-02 Dove",fam:"Blanco",c:"#989897",size:1.005},{id:"lm-03-albatros",name:"LM-03 Albatros",fam:"Azul",c:"#909492",size:1.005},{id:"lm-04-kiwi",name:"LM-04 Kiwi",fam:"Verde",c:"#909485",size:1.005},{id:"lm-05-flamingo",name:"LM-05 Flamingo",fam:"Rosa",c:"#6e6c69",size:1.005},{id:"lm-06-falcon",name:"LM-06 Falcon",fam:"Gris",c:"#7f817a",size:1.005},{id:"mix-aqua",name:"Mix Aqua",fam:"Azul",c:"#5f7691",size:1.005},{id:"mix-iris-danubio",name:"Mix Iris Danubio",fam:"Verde",c:"#66776e",size:1.005},{id:"mix-iris-indo",name:"Mix Iris Indo",fam:"Verde",c:"#83a4a6",size:1.005},{id:"mix-iris-lena",name:"Mix Iris Lena",fam:"Negro",c:"#737c83",size:1.005},{id:"mix-iris-murray",name:"Mix Iris Murray",fam:"Gris",c:"#75787f",size:1.005},{id:"mix-iris-nilo",name:"Mix Iris Nilo",fam:"Verde",c:"#5f7884",size:1.005},{id:"mix-iris-orinoco",name:"Mix Iris Orinoco",fam:"Marron",c:"#b8a48c",size:1.005},{id:"mix-iris-tamesis",name:"Mix Iris Tamesis",fam:"Marron",c:"#b3ab85",size:1.005},{id:"mix-iris-tiber",name:"Mix Iris Tiber",fam:"Verde",c:"#cbbfa5",size:1.005},{id:"mix-iris-volga",name:"Mix Iris Volga",fam:"Gris",c:"#c2c1c4",size:1.005},{id:"pa-01-aguamarina",name:"PA-01 Aguamarina",fam:"Azul",c:"#5d706d",size:1.005},{id:"pa-02-jade",name:"PA-02 Jade",fam:"Verde",c:"#586965",size:1.005},{id:"pa-03-zafiro",name:"PA-03 Zafiro",fam:"Azul",c:"#2f4459",size:1.005},{id:"pa-04-sandy-bali",name:"PA-04 Sandy Bali",fam:"Verde",c:"#767e71",size:1.005},{id:"pa-05-blue-bali",name:"PA-05 Blue Bali",fam:"Verde",c:"#505c58",size:1.005},{id:"pa-07-deep-river",name:"PA-07 Deep River",fam:"Marron",c:"#444545",size:1.005},{id:"pa-10-turquese-lagoon",name:"PA-10 Turquese Lagoon",fam:"Azul",c:"#3f4b52",size:1.005},{id:"pa-11-ok-stone",name:"PA-11 OK Stone",fam:"Gris",c:"#7f817e",size:1.005},{id:"pa-12-apatite",name:"PA-12 Apatite",fam:"Gris",c:"#7b7d78",size:1.005},{id:"pluton-fn-109-niebla",name:"Pluton Fn-109 Niebla",fam:"Gris",c:"#71747b",size:1.005},{id:"ps-25-liso",name:"PS-25 Liso",fam:"Blanco",c:"#d6d5d1",size:1.005},{id:"ps-26-liso",name:"PS-26 Liso",fam:"Negro",c:"#202021",size:1.005},{id:"ps-27-liso",name:"PS-27 Liso",fam:"Azul",c:"#1f306b",size:1.005},{id:"ps-40-liso",name:"PS-40 Liso",fam:"Verde",c:"#b6c2be",size:1.005},{id:"ps-41-niebla",name:"PS-41 Niebla",fam:"Azul",c:"#becbce",size:1.005},{id:"ps-50-niebla",name:"PS-50 Niebla",fam:"Azul",c:"#75a6c1",size:1.005},{id:"ps-53-niebla",name:"PS-53 Niebla",fam:"Azul",c:"#6a90cd",size:1.005},{id:"ps-55-niebla",name:"PS-55 Niebla",fam:"Azul",c:"#3e508c",size:1.005},{id:"ps-56-niebla",name:"PS-56 Niebla",fam:"Verde",c:"#63818f",size:1.005},{id:"ps-60-niebla",name:"PS-60 Niebla",fam:"Azul",c:"#3d64a6",size:1.005},{id:"ps-mix-iris-adur",name:"PS-Mix Iris Adur",fam:"Azul",c:"#8ea1a5",size:1.005},{id:"ps-mix-iris-chavon",name:"PS-Mix Iris Chavon",fam:"Verde",c:"#bfcccc",size:1.005},{id:"ps-mix-iris-ernio",name:"PS-Mix Iris Ernio",fam:"Blanco",c:"#cdcdc7",size:1.005},{id:"ps-mix-iris-oria",name:"PS-Mix Iris Oria",fam:"Azul",c:"#8cb3c8",size:1.005},{id:"ps-mix-iris-urola",name:"PS-Mix Iris Urola",fam:"Azul",c:"#3f4e82",size:1.005},{id:"ps-mix-iris-urumea",name:"PS-Mix Iris Urumea",fam:"Azul",c:"#809ed2",size:1.005},{id:"samoa-niebla",name:"Samoa Niebla",fam:"Marron",c:"#bea98e",size:1.005}];var Vm=[{id:"2000-white",name:"2000 White",group:"2000",kind:"plain",c:"#efefef",thick:"1,5 mm"},{id:"2000-sand",name:"2000 Sand",group:"2000",kind:"plain",c:"#e4d4bb",thick:"1,5 mm"},{id:"2000-light-blue",name:"2000 Light Blue",group:"2000",kind:"plain",c:"#a9cddb",thick:"1,5 mm"},{id:"2000-adriatic-blue",name:"2000 Adriatic Blue",group:"2000",kind:"plain",c:"#018db9",thick:"1,5 mm"},{id:"2000-caribbean-green",name:"2000 Caribbean Green",group:"2000",kind:"plain",c:"#41b6b1",thick:"1,5 mm"},{id:"2000-light-grey",name:"2000 Light Grey",group:"2000",kind:"plain",c:"#aeaeae",thick:"1,5 mm"},{id:"2000-dark-grey",name:"2000 Dark Grey",group:"2000",kind:"plain",c:"#434343",thick:"1,5 mm"},{id:"extreme-ice",name:"Extreme Ice",group:"Extreme",kind:"plain",c:"#efefea",thick:"1,8 \u2013 2,0 mm"},{id:"extreme-sahara",name:"Extreme Sahara",group:"Extreme",kind:"plain",c:"#e1ca9f",thick:"1,8 \u2013 2,0 mm"},{id:"extreme-silver",name:"Extreme Silver",group:"Extreme",kind:"plain",c:"#929a9c",thick:"1,8 \u2013 2,0 mm"},{id:"extreme-volcano",name:"Extreme Volcano",group:"Extreme",kind:"plain",c:"#45434b",thick:"1,8 \u2013 2,0 mm"},{id:"extreme-onyx",name:"Extreme Onyx",group:"Extreme",kind:"plain",c:"#0e0e0e",thick:"1,8 \u2013 2,0 mm"},{id:"extreme-blue-fresh",name:"Extreme Blue Fresh",group:"Extreme",kind:"plain",c:"#91bcd8",thick:"1,8 \u2013 2,0 mm"},{id:"extreme-azur",name:"Extreme Azur",group:"Extreme",kind:"plain",c:"#5798c3",thick:"1,8 \u2013 2,0 mm"},{id:"ceramics-selene",name:"Ceramics Selene",group:"Ceramics",kind:"img",c:"#e0e0e0",thick:"1,8 \u2013 2,0 mm",size:.35,mirror:!0},{id:"ceramics-etna",name:"Ceramics Etna",group:"Ceramics",kind:"img",c:"#adaeb6",thick:"1,8 \u2013 2,0 mm",size:.325,mirror:!0},{id:"ceramics-sofia",name:"Ceramics Sofia",group:"Ceramics",kind:"img",c:"#f7e2bd",thick:"1,8 \u2013 2,0 mm",size:.35,mirror:!0},{id:"ceramics-atenea",name:"Ceramics Atenea",group:"Ceramics",kind:"img",c:"#4686eb",thick:"1,8 \u2013 2,0 mm",size:.35,mirror:!0},{id:"touch-authentic",name:"Touch Authentic",group:"Touch",kind:"img",c:"#8e5c35",thick:"1,8 \u2013 2,0 mm",size:.9,mirror:!0},{id:"touch-relax",name:"Touch Relax",group:"Touch",kind:"img",c:"#c9b482",thick:"1,8 \u2013 2,0 mm",size:.9,mirror:!0},{id:"touch-elegance",name:"Touch Elegance",group:"Touch",kind:"img",c:"#282c30",thick:"1,8 \u2013 2,0 mm",size:.9,mirror:!0},{id:"touch-vanity",name:"Touch Vanity",group:"Touch",kind:"img",c:"#d2d2cf",thick:"1,8 \u2013 2,0 mm",size:.9,mirror:!0},{id:"touch-sublime",name:"Touch Sublime",group:"Touch",kind:"img",c:"#c1ac8c",thick:"1,8 \u2013 2,0 mm",size:.5,mirror:!0},{id:"touch-prestige",name:"Touch Prestige",group:"Touch",kind:"img",c:"#5c5c5c",thick:"1,8 \u2013 2,0 mm",size:.9,mirror:!0},{id:"touch-origin",name:"Touch Origin",group:"Touch",kind:"img",c:"#cdcdcf",thick:"1,8 \u2013 2,0 mm",size:.9,mirror:!0}];var Ee=s=>typeof s=="string"?s:window.AQ_LANG==="en"?s.en:s.es,Po=[{id:"rect",es:"Rectangular",en:"Rectangular"},{id:"rounded",es:"Esquinas suaves",en:"Soft corners"},{id:"L",es:"En L",en:"L-shaped"},{id:"organic",es:"Org\xE1nica",en:"Organic"}],Gm={es:"Membrana Renolit Alkorplan en rollos de 1,60 a 2,10 m de ancho y de 20 a 25 m de largo. Espesor de 1,5 mm para uso general y de 1,8 a 2,0 mm en l\xEDneas premium, texturizadas o comerciales.",en:"Renolit Alkorplan membrane in rolls 1.60 to 2.10 m wide and 20 to 25 m long. 1.5 mm thick for general use and 1.8 to 2.0 mm for premium, textured or commercial lines."},Wm=s=>Vm.filter(e=>s.includes(e.group)).map(e=>({id:e.id,es:e.name,en:e.name,c:e.c,fam:e.group,thick:e.thick,thumb:`/img/texturas/renolit/${e.id}-t.jpg`,...e.kind==="img"?{img:`/img/texturas/renolit/${e.id}.jpg`,size:e.size}:{}})),Sb=[{id:"Azul",es:"Azul",en:"Blue"},{id:"Verde",es:"Verde",en:"Green"},{id:"Blanco",es:"Blanco",en:"White"},{id:"Gris",es:"Gris",en:"Grey"},{id:"Negro",es:"Negro",en:"Black"},{id:"Marron",es:"Marr\xF3n",en:"Brown"},{id:"Rosa",es:"Rosa",en:"Pink"}],Ks=[{id:"membrana",es:"Membrana lisa",en:"Smooth membrane",note:Gm,groups:[{id:"2000",es:"Serie 2000",en:"2000 series"},{id:"Extreme",es:"Extreme",en:"Extreme"}],colors:Wm(["2000","Extreme"])},{id:"impresa",es:"Membrana con dise\xF1o",en:"Patterned membrane",note:Gm,groups:[{id:"Ceramics",es:"Ceramics",en:"Ceramics"},{id:"Touch",es:"Touch",en:"Touch"},{id:"Ejemplo",es:"Dise\xF1os de ejemplo",en:"Sample designs"}],colors:[...Wm(["Ceramics","Touch"]),{id:"franjas-azul",es:"Franjas azules",en:"Blue stripes",c:"#1f6ea8",pattern:"stripes",fam:"Ejemplo"},{id:"franjas-gris",es:"Franjas grises",en:"Grey stripes",c:"#59707d",pattern:"stripes",fam:"Ejemplo"}]},{id:"mosaico",es:"Mosaico v\xEDtreo",en:"Glass mosaic",groups:Sb,note:{es:"Mosaico v\xEDtreo Reviglass, en pa\xF1os de 33,5 \xD7 33,5 cm. Vidrio en piezas peque\xF1as, con brillo y profundidad.",en:"Reviglass glass mosaic in 33.5 \xD7 33.5 cm sheets. Small glass pieces with shine and depth."},colors:Hm.map(s=>({id:s.id,es:s.name,en:s.name,c:s.c,fam:s.fam,size:s.size,img:`/img/texturas/reviglass/${s.id}.jpg`,thumb:`/img/texturas/reviglass/${s.id}-t.jpg`}))},{id:"porcelanato",es:"Porcelanato",en:"Porcelain tile",note:{es:"Formato grande y juntas finas; f\xE1cil de limpiar.",en:"Large format and fine joints; easy to clean."},colors:[{id:"cemento",es:"Gris cemento",en:"Cement grey",c:"#8c8e8e"},{id:"marmol",es:"Blanco m\xE1rmol",en:"Marble white",c:"#e3e3df"},{id:"beige",es:"Beige piedra",en:"Stone beige",c:"#c9bba3"},{id:"antracita",es:"Antracita",en:"Anthracite",c:"#4a4e52"}]},{id:"piedra",es:"Piedra natural",en:"Natural stone",note:{es:"Car\xE1cter natural, textura \xFAnica en cada pieza.",en:"Natural character, a unique texture in every piece."},colors:[{id:"bali",es:"Piedra Bali",en:"Bali stone",c:"#8e8f86"},{id:"lava",es:"Lava stone",en:"Lava stone",c:"#4a4a4b"},{id:"arenisca",es:"Arenisca",en:"Sandstone",c:"#c7a883"}]}],hn=[{id:"blanco",es:"Blanco",en:"White",c:"#ecebe6"},{id:"arena",es:"Arena",en:"Sand",c:"#d8c9a8"},{id:"gris",es:"Gris",en:"Grey",c:"#8f9396"},{id:"piedra",es:"Piedra",en:"Stone",c:"#a49d90",pattern:"stone"},{id:"ninguno",es:"Sin borde",en:"No coping",c:null}],Ss=[{id:"urban-blanco",es:"Urban Blanco",en:"Urban Blanco",c:"#efece8",thumb:"/img/texturas/rejilla/urban-blanco.jpg",img:"/img/texturas/rejilla/urban-blanco.jpg"},{id:"urban-gris",es:"Urban Gris",en:"Urban Gris",c:"#c5c4ba",thumb:"/img/texturas/rejilla/urban-gris.jpg",img:"/img/texturas/rejilla/urban-gris.jpg"},{id:"urban-beige",es:"Urban Beige",en:"Urban Beige",c:"#d2b69a",thumb:"/img/texturas/rejilla/urban-beige.jpg",img:"/img/texturas/rejilla/urban-beige.jpg"},{id:"urban-grafito",es:"Urban Grafito",en:"Urban Grafito",c:"#7f8886",thumb:"/img/texturas/rejilla/urban-grafito.jpg",img:"/img/texturas/rejilla/urban-grafito.jpg"},{id:"petra-crema",es:"Petra Crema",en:"Petra Crema",c:"#dccec4",thumb:"/img/texturas/rejilla/petra-crema.jpg",img:"/img/texturas/rejilla/petra-crema.jpg"},{id:"petra-ocre",es:"Petra Ocre",en:"Petra Ocre",c:"#baaa8c",thumb:"/img/texturas/rejilla/petra-ocre.jpg",img:"/img/texturas/rejilla/petra-ocre.jpg"},{id:"petra-beige",es:"Petra Beige",en:"Petra Beige",c:"#d7c9b7",thumb:"/img/texturas/rejilla/petra-beige.jpg",img:"/img/texturas/rejilla/petra-beige.jpg"},{id:"petra-gris",es:"Petra Gris",en:"Petra Gris",c:"#cdc9c7",thumb:"/img/texturas/rejilla/petra-gris.jpg",img:"/img/texturas/rejilla/petra-gris.jpg"},{id:"petra-antracita",es:"Petra Antracita",en:"Petra Antracita",c:"#6e6c6b",thumb:"/img/texturas/rejilla/petra-antracita.jpg",img:"/img/texturas/rejilla/petra-antracita.jpg"},{id:"zarci",es:"Zarci",en:"Zarci",c:"#e5d3b9",thumb:"/img/texturas/rejilla/zarci.jpg",img:"/img/texturas/rejilla/zarci.jpg"},{id:"selene-blanco",es:"Selene Blanco",en:"Selene Blanco",c:"#f8f1e6",thumb:"/img/texturas/rejilla/selene-blanco.jpg",img:"/img/texturas/rejilla/selene-blanco.jpg"},{id:"selene-crema",es:"Selene Crema",en:"Selene Crema",c:"#eedfcb",thumb:"/img/texturas/rejilla/selene-crema.jpg",img:"/img/texturas/rejilla/selene-crema.jpg"}],un=[{id:"madera-clara",es:"Madera clara",en:"Light wood",c:"#b48b5c",pattern:"wood"},{id:"madera-oscura",es:"Madera oscura",en:"Dark wood",c:"#5d4533",pattern:"wood"},{id:"travertino",es:"Travertino",en:"Travertine",c:"#dccdb3",pattern:"tiles"},{id:"travertino-claro",es:"Travertino blanco",en:"White travertine",c:"#d8d0bc",pattern:"tiles"},{id:"porcelanato",es:"Porcelanato gris",en:"Grey porcelain",c:"#8e9091",pattern:"tiles"},{id:"concreto",es:"Concreto pulido",en:"Polished concrete",c:"#a6a6a2",pattern:"concrete"},{id:"porcelanato-beige",es:"Porcelanato beige",en:"Beige porcelain",c:"#d3bd9b",pattern:"tiles"}],Js=[{id:"cristalina",es:"Cristalina",en:"Crystal",shallow:"#86dcec",deep:"#1273a6",c:"#4fc3dc"},{id:"turquesa",es:"Turquesa",en:"Turquoise",shallow:"#62d8cc",deep:"#078a86",c:"#27c0b2"},{id:"profunda",es:"Azul profundo",en:"Deep blue",shallow:"#64aae6",deep:"#0a3d86",c:"#2a72ba"},{id:"esmeralda",es:"Esmeralda",en:"Emerald",shallow:"#78d2a2",deep:"#0c6c58",c:"#2fa57f"}],Pn=[{id:"off",es:"Apagadas",en:"Off",c:"#7b8794"},{id:"calida",es:"Blanco c\xE1lido",en:"Warm white",c:"#ffd9a3",rgb:[1,.82,.58]},{id:"azul",es:"Azul",en:"Blue",c:"#4aa8ff",rgb:[.25,.62,1]},{id:"color",es:"Color cambiante",en:"Color shift",c:"conic-gradient(#ff5d73,#ffd24a,#4ade80,#4aa8ff,#a78bfa,#ff5d73)",rgb:null}],$m=[{id:"casa",es:"Casa",en:"House"},{id:"mar",es:"Mar",en:"Sea"},{id:"jardin",es:"Jard\xEDn",en:"Garden"},{id:"montana",es:"Monta\xF1a",en:"Mountain"}],bd=[{id:"round",es:"Redondo",en:"Round"},{id:"square",es:"Cuadrado",en:"Square"}],Md=[{id:"raised",es:"Elevado",en:"Raised"},{id:"builtin",es:"Empotrado",en:"Built-in"},{id:"inside",es:"En la piscina",en:"In the pool"}],Xm=[{id:"left",es:"Extremo izquierdo",en:"Left end"},{id:"right",es:"Extremo derecho",en:"Right end"}],qm=[{id:"start",es:"Esquina",en:"Corner"},{id:"center",es:"Centro",en:"Center"},{id:"end",es:"Esquina opuesta",en:"Far corner"}],na=[{id:"moderna",es:"Moderna",en:"Modern",d:{es:"L\xEDneas rectas, tonos grises y luz c\xE1lida.",en:"Straight lines, grey tones and warm light."},sw:["#8c8e8e","#33c4b8","#5d4533"],s:{shape:"rect",length:9,width:4,depth:1.5,finish:["porcelanato","cemento"],coping:"gris",deck:"madera-oscura",water:"turquesa",lights:"calida",stairs:!0,stairsSteps:3,stairsWidth:4,stairsEnd:"left",stairsPos:"start",spa:!1,loungers:!0}},{id:"desbordante",es:"Sin Fin",en:"Infinity",d:{es:"El agua se funde con el paisaje, con playa h\xFAmeda y cascadas.",en:"Water blends into the view, with a sun shelf and water features."},sw:["#d3bd9b","#27c0b2","#3d6b45"],s:{shape:"rect",length:10,width:5,depth:1.4,finish:["porcelanato","beige"],coping:"ninguno",deck:"porcelanato-beige",water:"turquesa",lights:"calida",stairs:!0,stairsSteps:3,stairsWidth:1.8,stairsEnd:"left",stairsPos:"start",spa:!1,loungers:!0,infinity:!0,playa:!0,cisne:!0,cascada:!0}},{id:"mediterranea",es:"Mediterr\xE1nea",en:"Mediterranean",d:{es:"Azul profundo, piedra clara y madera natural.",en:"Deep blue, light stone and natural wood."},sw:["#1d5f94","#ecebe6","#b48b5c"],s:{shape:"rounded",length:8,width:4,depth:1.5,finish:["mosaico","ps-27-liso"],coping:"blanco",deck:"travertino",water:"profunda",lights:"calida",stairs:!1,stairsSteps:3,stairsWidth:1.6,stairsEnd:"left",stairsPos:"start",spa:!1,loungers:!0}},{id:"resort",es:"Resort",en:"Resort",d:{es:"Piscina en L con spa adosado y luz azul.",en:"L-shaped pool with attached spa and blue light."},sw:["#25a8b8","#d8c9a8","#b48b5c"],s:{shape:"L",length:10,width:5,depth:1.4,finish:["mosaico","ps-53-niebla"],coping:"arena",deck:"madera-clara",water:"cristalina",lights:"azul",stairs:!0,stairsSteps:3,stairsWidth:1.6,stairsEnd:"left",stairsPos:"start",spa:!0,loungers:!0}},{id:"natural",es:"Natural",en:"Natural",d:{es:"Forma libre, piedra y verdes suaves.",en:"Free form, stone and soft greens."},sw:["#8e8f86","#3aa886","#a49d90"],s:{shape:"organic",length:8,width:5,depth:1.4,finish:["piedra","bali"],coping:"piedra",deck:"concreto",water:"esmeralda",lights:"calida",stairs:!1,stairsSteps:3,stairsWidth:1.6,stairsEnd:"left",stairsPos:"start",spa:!1,loungers:!0}}];na.forEach(s=>{s.s={grate:!1,infinity:!1,playa:!1,cisne:!1,cascada:!1,spaShape:"round",spaMount:"raised",...s.s}});var dn=s=>!!s.infinity&&(s.shape==="rect"||s.shape==="L")&&(!s.spa||(s.spas||[{mount:s.spaMount}]).every(e=>e.mount==="inside")),Qn=s=>s.shape!=="organic",oh=()=>{let s=na[0].s;return{preset:na[0].id,night:!1,dusk:!1,env:"casa",pos:{},playaLen:16,playaAlto:0,spaL:2.3,spaW:2.3,playas:null,annex:[],grateColor:"petra-beige",spas:null,saunas:[],lamps:null,...s,finish:[...s.finish],finishWalls:[...s.finish],finishStairs:[...s.finish],finishSpa:[...s.finish]}};function Ym(s){let e=oh(),t={...e,...s||{}};if(t.finish=[...t.finish||e.finish],delete t.mirror,t.finishWalls=[...t.finishWalls||t.finish],t.finishStairs=[...t.finishStairs||t.finish],t.finishSpa=[...t.finishSpa||t.finishWalls||t.finish],t.pos={...t.pos||{}},t.playas=Array.isArray(t.playas)&&t.playas.length?t.playas.slice(0,4).map(i=>({...i})):null,t.annex=Array.isArray(t.annex)?t.annex.slice(0,3).map(i=>({...i})):[],t.spas=Array.isArray(t.spas)&&t.spas.length?t.spas.slice(0,3).map(i=>({...i})):null,t.saunas=Array.isArray(t.saunas)?t.saunas.filter(i=>i&&i.design).slice(0,2).map(i=>({...i})):[],t.lamps=Array.isArray(t.lamps)&&t.lamps.length?t.lamps.slice(0,8).map(i=>({...i})):null,typeof t.stairs=="string"){let i=t.stairs==="full";t.stairs=t.stairs!=="none",i&&(t.stairsWidth=t.width)}return t}function Ui(s,e="floor"){let i=(e==="walls"?s.finishWalls:e==="stairs"?s.finishStairs:e==="spa"?s.finishSpa:s.finish)||s.finish,n=Ks.find(a=>a.id===i[0])||Ks[0],r=n.colors.find(a=>a.id===i[1])||n.colors[0];return{type:n,color:r}}var ut=(s,e)=>s.find(t=>t.id===e)||s[0];function Qs(s,e=!1){let t=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Ge,c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=jm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let p=jm(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function jm(s){let e,t,i,n=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Dt(a,t,i),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let x=h.getComponent(d,p);o.setComponent(d+u,p,x)}}else a.set(h.array,l);l+=h.count*t}return n!==void 0&&(o.gpuType=n),o}function Sd(s,e){if(e===Ou)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===$r||e===go){let t=s.getIndex();if(t===null){let r=[],a=s.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let i=t.count-2,n=[];if(e===$r)for(let r=1;r<=i;r++)n.push(t.getX(0)),n.push(t.getX(r)),n.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(n.push(t.getX(r)),n.push(t.getX(r+1)),n.push(t.getX(r+2))):(n.push(t.getX(r+2)),n.push(t.getX(r+1)),n.push(t.getX(r)));return n.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(n),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function vi(s,e,t,i,n){let r=s.length,a=[];for(let f=0;f<r;f++){let p=[];f>0&&p.push([s[f][0]-s[f-1][0],s[f][1]-s[f-1][1]]),f<r-1&&p.push([s[f+1][0]-s[f][0],s[f+1][1]-s[f][1]]);let x=p.map(([v,S])=>{let w=Math.hypot(v,S)||1;return[S/w,-v/w]}),m=x.reduce((v,S)=>v+S[0],0),g=x.reduce((v,S)=>v+S[1],0),b=Math.hypot(m,g)||1;m/=b,g/=b;let y=1/Math.max(.45,m*x[0][0]+g*x[0][1]);a.push([m*y,g*y])}let o=[],l=[],c=[],h=Math.abs(e-t)<1e-4,u=0;for(let f=0;f<r;f++){f>0&&(u+=Math.hypot(s[f][0]-s[f-1][0],s[f][1]-s[f-1][1]));let[p,x]=a[f];if(o.push(s[f][0]+p*e,i,s[f][1]+x*e,s[f][0]+p*t,n,s[f][1]+x*t),l.push(u,h?i:e,u,h?n:t),f>0){let m=(f-1)*2;c.push(m,m+1,m+2,m+1,m+3,m+2)}}let d=new Ge;return d.setAttribute("position",new pe(o,3)),d.setAttribute("uv",new pe(l,2)),d.setIndex(c),d.computeVertexNormals(),d}function sa(s,e,t){let i=e/2,n=t/2,r=Math.max(1.6,e*.3),a=t*.46,o=s==="L"?n-a:n,l=[[-i,-n],[i,-n],[i,o]],c=s==="L"?[[i,o],[i-r,o],[i-r,n],[-i,n],[-i,-n]]:[[i,n],[-i,n],[-i,-n]];return{over:l,land:c,zEnd:o,nearX:s==="L"?i-r:i}}function Zm(s,e,t=0){let i=s.slice().reverse(),n=i[0],r=i[i.length-1],a=t?[[n[0]-t,e.z0],[n[0]-t,n[1]]]:[[n[0],e.z0]];return[[e.x0,e.z0],...a,...i,[r[0],e.z1],[e.x0,e.z1]]}function Km(s,e,t,i){let n=sa(e,t,i),r=n.over[0],a=n.over[n.over.length-1],o=d=>s.findIndex(f=>Math.abs(f[0]-d[0])<.002&&Math.abs(f[1]-d[1])<.002),l=o(r),c=o(a),h=s.length;if(l<0||c<0)return n;let u=(d,f)=>{let p=[s[d]];for(let x=d;x!==f;)x=(x+1)%h,p.push(s[x]);return p};return{...n,over:u(l,c),land:u(c,l)}}function Jm(s,e){let t=s.length;return s.map((i,n)=>{let r=[];n>0&&r.push([i[0]-s[n-1][0],i[1]-s[n-1][1]]),n<t-1&&r.push([s[n+1][0]-i[0],s[n+1][1]-i[1]]);let a=r.map(([u,d])=>{let f=Math.hypot(u,d)||1;return[d/f,-u/f]}),o=a.reduce((u,d)=>u+d[0],0),l=a.reduce((u,d)=>u+d[1],0),c=Math.hypot(o,l)||1;o/=c,l/=c;let h=1/Math.max(.45,o*a[0][0]+l*a[0][1]);return[i[0]+o*h*e,i[1]+l*h*e]})}var wb=`
float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }`,Eb="varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }";function wd(s,e,t,i,n,r=10){let a=[];for(let o=0;o<r;o++){let l=o/r,c=(o+1)/r,h=e+(t-e)*Math.sqrt(l),u=e+(t-e)*Math.sqrt(c),d=i+(n-i)*l,f=i+(n-i)*c,p=vi(s,h,u,d,f),x=p.attributes.position,m=p.attributes.uv;for(let g=0;g<x.count;g++)m.setY(g,x.getY(g));a.push(p)}return Qs(a,!1)}function ws(s,e,t,i){let n={fall:`float d = max(-vUv.y - 0.03, 0.0), x = vUv.x;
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
  float a = 0.78; vec3 c = mix(uTint*0.62, vec3(0.9,0.97,1.0), smoothstep(0.6, 0.86, f)*0.55 + s*0.14);`}[s];return new Je({transparent:!0,depthWrite:!1,side:Xe,uniforms:{uTime:e.uTime,uNight:{value:t},uTint:{value:new oe(i)}},vertexShader:Eb,fragmentShader:`uniform float uTime, uNight; uniform vec3 uTint; varying vec2 vUv; varying vec3 vW; ${wb}
void main(){ ${n}
  c *= mix(1.0, 0.3, uNight);
  gl_FragColor = vec4(c, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`})}function Qm({x:s,z:e,wy:t,chrome:i,uni:n,night:r,tint:a,reach:o=1.32}){let l=new Ke,c=[],h=(v,S,w)=>new C(v,S,w),u=new _n([h(s,0,e),h(s,.8,e),h(s,1.18,e-.04),h(s,1.34,e-.22),h(s,1.28,e-.46),h(s,1.1,e-.64)],!1,"centripetal"),d=new ce(new gs(u,48,.038,14),i);d.castShadow=!0,l.add(d);let f=new ce(new ri(.085,.085,.02,24),i);f.position.set(s,.01,e),l.add(f);let p=new ce(new lt(.13,.035,.11),i);p.position.set(s,1.09,e-.66),p.rotation.x=-.75,l.add(p);let x=h(s,1.07,e-.67),m=h(s,t,e-o),g=new ps(x,h(s,.96+Math.max(0,o-1.32)*.3,e-.67-(o-.67)*.69),m),b=new ce(new gs(g,32,.034,10),ws("jet",n,r,a)),y=new ce(new Vi(.42,32),ws("foam",n,r,a));return y.rotation.x=-Math.PI/2,y.position.set(s,t+.012,m.z),[b,y].forEach(v=>{v.renderOrder=7,v.userData.noAO=!0,l.add(v),c.push(v)}),{group:l,flows:c}}function e0({x:s,z:e,wy:t,chrome:i,uni:n,night:r,tint:a,reach:o=.56}){let l=new Ke,c=[],h=.62,u=new ce(new lt(.1,.58,h+.06),i);u.position.set(s-.3,.29,e),l.add(u);let d=new ce(new ri(.2,.2,h+.06,24,1,!0,Math.PI*.5,Math.PI*.5),i);d.rotation.x=Math.PI/2,d.position.set(s-.14,.52,e),l.add(d);let f=new ce(new lt(.2,.045,h+.06),i);f.position.set(s-.07,.72,e),l.add(f),l.children.forEach(v=>{v.castShadow=!0});let p=new ps(new C(s+.02,.71,0),new C(s+.02+(o-.02)*.67,.68+Math.max(0,o-.56)*.12,0),new C(s+o,t,0)),x=new Ut(1,1,24,20),m=x.attributes.position,g=x.attributes.uv;for(let v=0;v<m.count;v++){let S=g.getX(v),w=1-g.getY(v),T=p.getPoint(w);m.setXYZ(v,T.x,T.y,e+(S-.5)*h*(1+w*.08)),g.setXY(v,S,w)}x.computeVertexNormals();let b=new ce(x,ws("sheet",n,r,a)),y=new ce(new Ut(.55,h+.35),ws("foam",n,r,a));return y.rotation.x=-Math.PI/2,y.position.set(s+o+.02,t+.012,e),[b,y].forEach(v=>{v.renderOrder=7,v.userData.noAO=!0,l.add(v),c.push(v)}),{group:l,flows:c}}function t0(s){let e=new Map,t=new Map,i=s.clone();return i0(s,i,function(n,r){e.set(r,n),t.set(n,r)}),i.traverse(function(n){if(!n.isSkinnedMesh)return;let r=n,a=e.get(n),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function i0(s,e,t){t(s,e);for(let i=0;i<s.children.length;i++)i0(s.children[i],e.children[i],t)}var lh=class extends on{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Id(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new Hd(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Od(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new zd(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new ch(t,tt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new ch(t,tt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Wd(t)})}load(e,t,i,n){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Yn.extractUrlBase(e);a=Yn.resolveURL(c,this.path)}else a=Yn.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){n?n(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ks(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,n){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===o0){try{a[tt.KHR_BINARY_GLTF]=new $d(e)}catch(u){n&&n(u);return}r=JSON.parse(a[tt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){n&&n(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Jd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case tt.KHR_MATERIALS_UNLIT:a[u]=new Cd;break;case tt.KHR_DRACO_MESH_COMPRESSION:a[u]=new Xd(r,this.dracoLoader);break;case tt.KHR_TEXTURE_TRANSFORM:a[u]=new qd;break;case tt.KHR_MESH_QUANTIZATION:a[u]=new Yd;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(i,n)}parseAsync(e,t){let i=this;return new Promise(function(n,r){i.parse(e,t,n,r)})}};function Tb(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function $t(s,e,t){let i=s.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Rd=class{constructor(e){this.parser=e,this.name=tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,n=t.length;i<n;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,n=t.cache.get(i);if(n)return n;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new oe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],oi);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new bn(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new bi(h),c.distance=u;break;case"spot":c=new ja(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),In(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),n=Promise.resolve(c),t.cache.add(i,n),n}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}},Cd=class{constructor(){this.name=tt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ht}extendParams(e,t,i){let n=[];e.color=new oe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],oi),e.opacity=a[3]}r.baseColorTexture!==void 0&&n.push(i.assignTexture(e,"map",r.baseColorTexture,et))}return Promise.all(n)}},Pd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},Id=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&n.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&n.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(n.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new se(r,r)}return Promise.all(n)}},Ld=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},Dd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&n.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&n.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(n)}},Nd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SHEEN}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];if(t.sheenColor=new oe(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],oi)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&n.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,et)),i.sheenRoughnessTexture!==void 0&&n.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(n)}},Ud=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&n.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(n)}},Fd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_VOLUME}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&n.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let r=i.attenuationColor||[1,1,1];return t.attenuationColor=new oe().setRGB(r[0],r[1],r[2],oi),Promise.all(n)}},Od=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IOR}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},zd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&n.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let r=i.specularColorFactor||[1,1,1];return t.specularColor=new oe().setRGB(r[0],r[1],r[2],oi),i.specularColorTexture!==void 0&&n.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,et)),Promise.all(n)}},Bd=class{constructor(e){this.parser=e,this.name=tt.EXT_MATERIALS_BUMP}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&n.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(n)}},kd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&n.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(n)}},Hd=class{constructor(e){this.parser=e,this.name=tt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,n=i.textures[e];if(!n.extensions||!n.extensions[this.name])return null;let r=n.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Vd=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,n=i.json,r=n.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=n.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}},Gd=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,n=i.json,r=n.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=n.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}},ch=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let n=i.extensions[this.name],r=this.parser.getDependency("buffer",n.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=n.byteOffset||0,c=n.byteLength||0,h=n.count,u=n.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,n.mode,n.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,n.mode,n.filter),f})})}else return null}},Wd=class{constructor(e){this.name=tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let n=t.meshes[i.mesh];for(let c of n.primitives)if(c.mode!==ji.TRIANGLES&&c.mode!==ji.TRIANGLE_STRIP&&c.mode!==ji.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let p of u){let x=new Ne,m=new C,g=new Gt,b=new C(1,1,1),y=new an(p.geometry,p.material,d);for(let S=0;S<d;S++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,S),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,S),l.SCALE&&b.fromBufferAttribute(l.SCALE,S),y.setMatrixAt(S,x.compose(m,g,b));let v=null;for(let S in l)if(S==="_COLOR_0"){let w=l[S];y.instanceColor=new Hn(w.array,w.itemSize,w.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(v===null){let T=y.geometry;v=new Ge,v.name=T.name;for(let _ in T.attributes)v.setAttribute(_,T.attributes[_]);for(let _ in T.morphAttributes)v.morphAttributes[_]=T.morphAttributes[_];T.index!==null&&v.setIndex(T.index),v.morphTargetsRelative=T.morphTargetsRelative;for(let _ of T.groups)v.addGroup(_.start,_.count,_.materialIndex);T.boundingBox!==null&&(v.boundingBox=T.boundingBox.clone()),T.boundingSphere!==null&&(v.boundingSphere=T.boundingSphere.clone()),v.drawRange.start=T.drawRange.start,v.drawRange.count=T.drawRange.count,v.userData=Object.assign({},T.userData),y.geometry=v}let w=l[S];v.setAttribute(S,new Hn(w.array,w.itemSize,w.normalized))}Ct.prototype.copy.call(y,p),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},o0="glTF",Io=12,n0={JSON:1313821514,BIN:5130562},$d=class{constructor(e){this.name=tt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Io),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==o0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let n=this.header.length-Io,r=new DataView(e,Io),a=0;for(;a<n;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===n0.JSON){let c=new Uint8Array(e,Io+a,o);this.content=i.decode(c)}else if(l===n0.BIN){let c=Io+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Xd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,n=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=Zd[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Zd[h]||h.toLowerCase();if(a[h]!==void 0){let d=i.accessors[e.attributes[h]],f=ra[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){n.decodeDracoFile(h,function(f){for(let p in f.attributes){let x=f.attributes[p],m=l[p];m!==void 0&&(x.normalized=m)}u(f)},o,c,oi,d)})})}},qd=class{constructor(){this.name=tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Yd=class{constructor(){this.name=tt.KHR_MESH_QUANTIZATION}},hh=class extends yn{constructor(e,t,i,n){super(e,t,i,n)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n*3+n;for(let a=0;a!==n;a++)t[a]=i[r+a];return t}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=n-t,u=(i-t)/h,d=u*u,f=d*u,p=e*c,x=p-c,m=-2*f+3*d,g=f-d,b=1-m,y=g-d+u;for(let v=0;v!==o;v++){let S=a[x+v+o],w=a[x+v+l]*h,T=a[p+v+o],_=a[p+v]*h;r[v]=b*S+y*w+m*T+g*_}return r}},Ab=new Gt,jd=class extends hh{interpolate_(e,t,i,n){let r=super.interpolate_(e,t,i,n);return Ab.fromArray(r).normalize().toArray(r),r}},ji={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ra={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},s0={9728:Nt,9729:xt,9984:ic,9985:Gr,9986:Xs,9987:qi},r0={33071:Ti,33648:ds,10497:zt},Ed={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Zd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Es={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Rb={CUBICSPLINE:void 0,LINEAR:Ds,STEP:Ls},Td={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Cb(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new ht({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:$i})),s.DefaultMaterial}function er(s,e,t){for(let i in t.extensions)s[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function In(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Pb(s,e,t){let i=!1,n=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(n=!0),u.COLOR_0!==void 0&&(r=!0),i&&n&&r)break}if(!i&&!n&&!r)return Promise.resolve(s);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(i){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(d)}if(n){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return i&&(s.morphAttributes.position=h),n&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Ib(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let i=0,n=t.length;i<n;i++)s.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Lb(s){let e,t=s.extensions&&s.extensions[tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ad(t.attributes):e=s.indices+":"+Ad(s.attributes)+":"+s.mode,s.targets!==void 0)for(let i=0,n=s.targets.length;i<n;i++)e+=":"+Ad(s.targets[i]);return e}function Ad(s){let e="",t=Object.keys(s).sort();for(let i=0,n=t.length;i<n;i++)e+=t[i]+":"+s[t[i]]+";";return e}function Kd(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Db(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Nb=new Ne,Jd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Tb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,n=-1,r=!1,a=-1;if(typeof navigator!="undefined"&&typeof navigator.userAgent!="undefined"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);n=i&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap=="undefined"||i&&n<17||r&&a<98?this.textureLoader=new qn(this.options.manager):this.textureLoader=new Za(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ks(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,n=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][n.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:n.asset,parser:i,userData:{}};return er(r,o,n),In(o,n),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let a=t[n].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let n=0,r=e.length;n<r;n++){let a=e[n];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let n=i.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(i,n),n.name+="_instance_"+e.uses[t]++,n}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let n=e(t[i]);if(n)return n}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let n=0;n<t.length;n++){let r=e(t[n]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,n=this.cache.get(i);if(!n){switch(e){case"scene":n=this.loadScene(t);break;case"node":n=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":n=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":n=this.loadAccessor(t);break;case"bufferView":n=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":n=this.loadBuffer(t);break;case"material":n=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":n=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":n=this.loadSkin(t);break;case"animation":n=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":n=this.loadCamera(t);break;default:if(n=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!n)throw new Error("Unknown type: "+e);break}this.cache.add(i,n)}return n}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,n=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(n.map(function(r,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[tt.KHR_BINARY_GLTF].body);let n=this.options;return new Promise(function(r,a){i.load(Yn.resolveURL(t.uri,n.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let n=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+n)})}loadAccessor(e){let t=this,i=this.json,n=this.json.accessors[e];if(n.bufferView===void 0&&n.sparse===void 0){let a=Ed[n.type],o=ra[n.componentType],l=n.normalized===!0,c=new o(n.count*a);return Promise.resolve(new Dt(c,a,l))}let r=[];return n.bufferView!==void 0?r.push(this.getDependency("bufferView",n.bufferView)):r.push(null),n.sparse!==void 0&&(r.push(this.getDependency("bufferView",n.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",n.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Ed[n.type],c=ra[n.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=n.byteOffset||0,f=n.bufferView!==void 0?i.bufferViews[n.bufferView].byteStride:void 0,p=n.normalized===!0,x,m;if(f&&f!==u){let g=Math.floor(d/f),b="InterleavedBuffer:"+n.bufferView+":"+n.componentType+":"+g+":"+n.count,y=t.cache.get(b);y||(x=new c(o,g*f,n.count*f/h),y=new Cr(x,f/h),t.cache.add(b,y)),m=new Pr(y,l,d%f/h,p)}else o===null?x=new c(n.count*l):x=new c(o,d,n.count*l),m=new Dt(x,l,p);if(n.sparse!==void 0){let g=Ed.SCALAR,b=ra[n.sparse.indices.componentType],y=n.sparse.indices.byteOffset||0,v=n.sparse.values.byteOffset||0,S=new b(a[1],y,n.sparse.count*g),w=new c(a[2],v,n.sparse.count*l);o!==null&&(m=new Dt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,_=S.length;T<_;T++){let M=S[T];if(m.setX(M,w[T*l]),l>=2&&m.setY(M,w[T*l+1]),l>=3&&m.setZ(M,w[T*l+2]),l>=4&&m.setW(M,w[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=i.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,i){let n=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=s0[d.magFilter]||xt,h.minFilter=s0[d.minFilter]||qi,h.wrapS=r0[d.wrapS]||zt,h.wrapT=r0[d.wrapT]||zt,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Nt&&h.minFilter!==xt,n.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,n=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=n.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let p=d;t.isImageBitmapLoader===!0&&(p=function(x){let m=new Zt(x);m.needsUpdate=!0,d(m)}),t.load(Yn.resolveURL(u,r.path),p,void 0,f)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),In(u,a),u.userData.mimeType=a.mimeType||Db(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,i,n){let r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[tt.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[tt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[tt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return n!==void 0&&(a.colorSpace=n),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,n=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new Nr,fi.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new Fs,fi.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(n||r||a){let o="ClonedMaterial:"+i.uuid+":";n&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),n&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return ht}loadMaterial(e){let t=this,i=this.json,n=this.extensions,r=i.materials[e],a,o={},l=r.extensions||{},c=[];if(l[tt.KHR_MATERIALS_UNLIT]){let u=n[tt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new oe(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],oi),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,et)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Xe);let h=r.alphaMode||Td.OPAQUE;if(h===Td.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Td.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ht&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new se(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Ht&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ht){let u=r.emissiveFactor;o.emissive=new oe().setRGB(u[0],u[1],u[2],oi)}return r.emissiveTexture!==void 0&&a!==Ht&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,et)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),In(u,r),t.associations.set(u,{materials:e}),r.extensions&&er(n,u,r),u})}createUniqueName(e){let t=Et.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,n=this.primitiveCache;function r(o){return i[tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return a0(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=Lb(c),u=n[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[tt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=a0(new Ge,c,t),c.mode===ji.TRIANGLE_STRIP?d=d.then(f=>Sd(f,go)):c.mode===ji.TRIANGLE_FAN&&(d=d.then(f=>Sd(f,$r))),n[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,n=this.extensions,r=i.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?Cb(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let x=h[f],m=a[f],g,b=c[f];if(m.mode===ji.TRIANGLES||m.mode===ji.TRIANGLE_STRIP||m.mode===ji.TRIANGLE_FAN||m.mode===void 0){let y=r.isSkinnedMesh===!0,v=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");y&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=y&&v?new Ra(x,b):new ce(x,b),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===ji.LINES)g=new Dr(x,b);else if(m.mode===ji.LINE_STRIP)g=new Os(x,b);else if(m.mode===ji.LINE_LOOP)g=new Pa(x,b);else if(m.mode===ji.POINTS)g=new Ia(x,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&Ib(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),In(g,r),m.extensions&&er(n,g,m),t.assignFinalMaterial(g),u.push(g)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&er(n,u[0],r),u[0];let d=new Ke;r.extensions&&er(n,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,i=this.json.cameras[e],n=i[i.type];if(!n){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new kt(xo.radToDeg(n.yfov),n.aspectRatio||1,n.znear||1,n.zfar||2e6):i.type==="orthographic"&&(t=new Wi(-n.xmag,n.xmag,n.ymag,-n.ymag,n.znear,n.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),In(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let n=0,r=t.joints.length;n<r;n++)i.push(this._loadNodeShallow(t.joints[n]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(n){let r=n.pop(),a=n,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new Ne;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ca(o,l)})}loadAnimation(e){let t=this.json,i=this,n=t.animations[e],r=n.name?n.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=n.channels.length;u<d;u++){let f=n.channels[u],p=n.samplers[f.sampler],x=f.target,m=x.node,g=n.parameters!==void 0?n.parameters[p.input]:p.input,b=n.parameters!==void 0?n.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",b)),c.push(p),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],x=u[3],m=u[4],g=[];for(let y=0,v=d.length;y<v;y++){let S=d[y],w=f[y],T=p[y],_=x[y],M=m[y];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let A=i._createAnimationTracks(S,w,T,_,M);if(A)for(let P=0;P<A.length;P++)g.push(A[P])}let b=new Xa(r,void 0,g);return In(b,n),b})}createNodeMesh(e){let t=this.json,i=this,n=t.nodes[e];return n.mesh===void 0?null:i.getDependency("mesh",n.mesh).then(function(r){let a=i._getNodeRef(i.meshCache,n.mesh,r);return n.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=n.weights.length;l<c;l++)o.morphTargetInfluences[l]=n.weights[l]}),a})}loadNode(e){let t=this.json,i=this,n=t.nodes[e],r=i._loadNodeShallow(e),a=[],o=n.children||[];for(let c=0,h=o.length;c<h;c++)a.push(i.getDependency("node",o[c]));let l=n.skin===void 0?Promise.resolve(null):i.getDependency("skin",n.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Nb)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,p=u[0];h.pivot=new C().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,n=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?n.createUniqueName(r.name):"",o=[],l=n._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(n.getDependency("camera",r.camera).then(function(c){return n._getNodeRef(n.cameraCache,r.camera,c)})),n._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Ir:c.length>1?h=new Ke:c.length===1?h=c[0]:h=new Ct,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),In(h,r),r.extensions&&er(i,h,r),r.matrix!==void 0){let u=new Ne;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!n.associations.has(h))n.associations.set(h,{});else if(r.mesh!==void 0&&n.meshCache.refs[r.mesh]>1){let u=n.associations.get(h);n.associations.set(h,{...u})}return n.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],n=this,r=new Ke;i.name&&(r.name=n.createUniqueName(i.name)),In(r,i),i.extensions&&er(t,r,i);let a=i.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(n.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(t0(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of n.associations)(d instanceof fi||d instanceof Zt)&&u.set(d,f);return h.traverse(d=>{let f=n.associations.get(d);f!=null&&u.set(d,f)}),u};return n.associations=c(r),r})}_createAnimationTracks(e,t,i,n,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Es[r.path]===Es.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(Es[r.path]){case Es.weights:h=Wn;break;case Es.rotation:h=$n;break;case Es.translation:case Es.scale:h=xs;break;default:i.itemSize===1?h=Wn:h=xs;break}let u=n.interpolation!==void 0?Rb[n.interpolation]:Ds,d=this._getArrayFromAccessor(i);for(let f=0,p=l.length;f<p;f++){let x=new h(l[f]+"."+Es[r.path],t.array,d,u);n.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Kd(t.constructor),n=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)n[r]=t[r]*i;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let n=this instanceof $n?jd:hh;return new n(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Ub(s,e,t){let i=e.attributes,n=new ni;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(n.set(new C(l[0],l[1],l[2]),new C(c[0],c[1],c[2])),o.normalized){let h=Kd(ra[o.componentType]);n.min.multiplyScalar(h),n.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new C,l=new C;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let x=Kd(ra[d.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}n.expandByVector(o)}s.boundingBox=n;let a=new Ai;n.getCenter(a.center),a.radius=n.min.distanceTo(n.max)/2,s.boundingSphere=a}function a0(s,e,t){let i=e.attributes,n=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(let a in i){let o=Zd[a]||a.toLowerCase();o in s.attributes||n.push(r(i[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});n.push(a)}return Ye.workingColorSpace!==oi&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ye.workingColorSpace}" not supported.`),In(s,e),Ub(s,e,t),Promise.all(n).then(function(){return e.targets!==void 0?Pb(s,e.targets,t):s})}var uh=class extends qa{constructor(e){super(e),this.type=mt}parse(e){let a=function(_,M){switch(_){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(M||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(M||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(M||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(M||""))}},u=function(_,M,A){M=M||1024;let I=_.pos,N=-1,L=0,U="",F=String.fromCharCode.apply(null,new Uint16Array(_.subarray(I,I+128)));for(;0>(N=F.indexOf(`
`))&&L<M&&I<_.byteLength;)U+=F,L+=F.length,I+=128,F=String.fromCharCode.apply(null,new Uint16Array(_.subarray(I,I+128)));return-1<N?(A!==!1&&(_.pos+=L+N+1),U+F.slice(0,N)):!1},d=function(_){let M=/^#\?(\S+)/,A=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,P=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,I=/^\s*FORMAT=(\S+)\s*$/,N=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,L={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},U,F;for((_.pos>=_.byteLength||!(U=u(_)))&&a(1,"no header found"),(F=U.match(M))||a(3,"bad initial token"),L.valid|=1,L.programtype=F[1],L.string+=U+`
`;U=u(_),U!==!1;){if(L.string+=U+`
`,U.charAt(0)==="#"){L.comments+=U+`
`;continue}if((F=U.match(A))&&(L.gamma=parseFloat(F[1])),(F=U.match(P))&&(L.exposure=parseFloat(F[1])),(F=U.match(I))&&(L.valid|=2,L.format=F[1]),(F=U.match(N))&&(L.valid|=4,L.height=parseInt(F[1],10),L.width=parseInt(F[2],10)),L.valid&2&&L.valid&4)break}return L.valid&2||a(3,"missing format specifier"),L.valid&4||a(3,"missing image size specifier"),L},f=function(_,M,A){let P=M;if(P<8||P>32767||_[0]!==2||_[1]!==2||_[2]&128)return new Uint8Array(_);P!==(_[2]<<8|_[3])&&a(3,"wrong scanline width");let I=new Uint8Array(4*M*A);I.length||a(4,"unable to allocate buffer space");let N=0,L=0,U=4*P,F=new Uint8Array(4),V=new Uint8Array(U),Y=A;for(;Y>0&&L<_.byteLength;){L+4>_.byteLength&&a(1),F[0]=_[L++],F[1]=_[L++],F[2]=_[L++],F[3]=_[L++],(F[0]!=2||F[1]!=2||(F[2]<<8|F[3])!=P)&&a(3,"bad rgbe scanline format");let G=0,K;for(;G<U&&L<_.byteLength;){K=_[L++];let ne=K>128;if(ne&&(K-=128),(K===0||G+K>U)&&a(3,"bad scanline data"),ne){let ae=_[L++];for(let ze=0;ze<K;ze++)V[G++]=ae}else V.set(_.subarray(L,L+K),G),G+=K,L+=K}let ie=P;for(let ne=0;ne<ie;ne++){let ae=0;I[N]=V[ne+ae],ae+=P,I[N+1]=V[ne+ae],ae+=P,I[N+2]=V[ne+ae],ae+=P,I[N+3]=V[ne+ae],N+=4}Y--}return I},p=function(_,M,A,P){let I=_[M+3],N=Math.pow(2,I-128)/255;A[P+0]=_[M+0]*N,A[P+1]=_[M+1]*N,A[P+2]=_[M+2]*N,A[P+3]=1},x=function(_,M,A,P){let I=_[M+3],N=Math.pow(2,I-128)/255;A[P+0]=fs.toHalfFloat(Math.min(_[M+0]*N,65504)),A[P+1]=fs.toHalfFloat(Math.min(_[M+1]*N,65504)),A[P+2]=fs.toHalfFloat(Math.min(_[M+2]*N,65504)),A[P+3]=fs.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let g=d(m),b=g.width,y=g.height,v=f(m.subarray(m.pos),b,y),S,w,T;switch(this.type){case mi:T=v.length/4;let _=new Float32Array(T*4);for(let A=0;A<T;A++)p(v,A*4,_,A*4);S=_,w=mi;break;case mt:T=v.length/4;let M=new Uint16Array(T*4);for(let A=0;A<T;A++)x(v,A*4,M,A*4);S=M,w=mt;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:b,height:y,data:S,header:g.string,gamma:g.gamma,exposure:g.exposure,type:w,colorSpace:oi,minFilter:xt,magFilter:xt,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}};var Lo=new C;function Zi(s,e,t,i,n,r){let a=2*Math.PI*n/4,o=Math.max(r-2*n,0),l=Math.PI/4;Lo.copy(e),Lo[i]=0,Lo.normalize();let c=.5*a/(a+o),h=1-Lo.angleTo(s)/l;return Math.sign(Lo[t])===1?h*c:o/(a+o)+c+c*(1-h)}var dh=class s extends lt{constructor(e=1,t=1,i=1,n=2,r=.1){let a=n*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:n,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new C,c=new C,h=new C(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,x=new C,m=.5/a;for(let g=0,b=0;g<u.length;g+=3,b+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/p)){case 0:x.set(1,0,0),f[b+0]=Zi(x,c,"z","y",r,i),f[b+1]=1-Zi(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),f[b+0]=1-Zi(x,c,"z","y",r,i),f[b+1]=1-Zi(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),f[b+0]=1-Zi(x,c,"x","z",r,e),f[b+1]=Zi(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),f[b+0]=1-Zi(x,c,"x","z",r,e),f[b+1]=1-Zi(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),f[b+0]=1-Zi(x,c,"x","y",r,e),f[b+1]=1-Zi(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),f[b+0]=Zi(x,c,"x","y",r,e),f[b+1]=1-Zi(x,c,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};function ci(s){let e=s>>>0||1;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}var h0=(s,e=s)=>{let t=document.createElement("canvas");return t.width=s,t.height=e,t},u0=s=>{let e=new si(s);return e.colorSpace=et,e.anisotropy=4,e};function aa(s,e,{n:t=85,len:i=46,wid:n=20}={}){let a=h0(256),o=a.getContext("2d"),l=ci(e);for(let c=0;c<t;c++){let h=l()*Math.PI*2,u=Math.sqrt(l())*(256*.5-i*.7),d=256/2+Math.cos(h)*u,f=256/2+Math.sin(h)*u,p=h+(l()-.5)*1.8,x=i*(.7+l()*.5),m=n*(.7+l()*.5);o.save(),o.translate(d,f),o.rotate(p),o.fillStyle=s[l()*s.length|0],o.beginPath(),o.moveTo(-x/2,0),o.quadraticCurveTo(0,-m,x/2,0),o.quadraticCurveTo(0,m,-x/2,0),o.fill(),o.strokeStyle="rgba(255,255,255,0.18)",o.lineWidth=1.2,o.beginPath(),o.moveTo(-x/2,0),o.lineTo(x/2,0),o.stroke(),o.restore()}return u0(a)}function Fb(s){let i=h0(512,192),n=i.getContext("2d"),r=ci(s),a=["#2f6f2c","#3c8434","#4a9440","#5aa348"];for(let o=14;o<504;o+=7){let l=o/512,c=192*.48*Math.pow(Math.sin(Math.PI*Math.min(1,l*.92+.06)),.6);[-1,1].forEach(h=>{let u=o+34+r()*22,d=192/2+h*c*(.8+r()*.25);n.fillStyle=a[r()*a.length|0],n.beginPath(),n.moveTo(o-4,192/2),n.quadraticCurveTo(o+20,192/2+h*c*.65,u,d),n.quadraticCurveTo(o+18,192/2+h*c*.35,o+7,192/2),n.fill()})}return n.strokeStyle="#7c8c3a",n.lineWidth=6,n.beginPath(),n.moveTo(0,192/2),n.lineTo(502,192/2),n.stroke(),u0(i)}function fh(s,e,t,i){let n=ci(i),r=[],a=[],o=[],l=[],c=[],h=new Gt,u=new Ni,d=new C,f=new C;for(let x=0;x<s;x++){let{p:m,n:g,shade:b}=e(n);u.set(n()*Math.PI,n()*Math.PI,n()*Math.PI),h.setFromEuler(u);let y=t*(.75+n()*.5);d.set(y/2,0,0).applyQuaternion(h),f.set(0,y/2,0).applyQuaternion(h);let v=r.length/3;[[-1,-1,0,0],[1,-1,1,0],[1,1,1,1],[-1,1,0,1]].forEach(([S,w,T,_])=>{r.push(m.x+d.x*S+f.x*w,m.y+d.y*S+f.y*w,m.z+d.z*S+f.z*w),a.push(g.x,g.y,g.z),o.push(T,_),l.push(b,b,b)}),c.push(v,v+1,v+2,v,v+2,v+3,v,v+2,v+1,v,v+3,v+2)}let p=new Ge;return p.setAttribute("position",new pe(r,3)),p.setAttribute("normal",new pe(a,3)),p.setAttribute("uv",new pe(o,2)),p.setAttribute("color",new pe(l,3)),p.setIndex(c),p}var l0=(s,e,t,i,n,r)=>a=>{let o=a()*2-1,l=a()*Math.PI*2,c=Math.sqrt(1-o*o),h=.55+.45*Math.pow(a(),.4),u=new C(c*Math.cos(l),o,c*Math.sin(l));return{p:new C(s+u.x*i*h,e+u.y*n*h,t+u.z*r*h),n:u.clone().setY(u.y+.35).normalize(),shade:.55+.45*((u.y+1)/2)*h+.12*a()}};function c0(s){let e=[],t=[],i=[],n=[],r=[];s.forEach(o=>{let l=e.length/3;e.push(...o.attributes.position.array),t.push(...o.attributes.normal.array),i.push(...o.attributes.uv.array),n.push(...o.attributes.color.array);for(let c of o.index.array)r.push(l+c);o.dispose()});let a=new Ge;return a.setAttribute("position",new pe(e,3)),a.setAttribute("normal",new pe(t,3)),a.setAttribute("uv",new pe(i,2)),a.setAttribute("color",new pe(n,3)),a.setIndex(r),a}var ph=class{constructor(e,t){this.uni=e,this.mobile=t,this.geo=new Map,this.mat=new Map}material(e){if(this.mat.has(e))return this.mat.get(e);let t={oak:()=>aa(["#3f7a2e","#548f36","#6aa341","#356a28","#7fb04c"],11),olive:()=>aa(["#7d8f66","#97a67f","#65784f","#a9b694"],23,{n:130,len:38,wid:11}),pine:()=>aa(["#2f5a2b","#3f6e32","#547f38","#27491f"],37,{n:190,len:44,wid:6}),hedge:()=>aa(["#2c5a24","#3d6e2c","#4f8236","#254d1f"],41,{n:150,len:34,wid:18}),flower:()=>aa(["#d6409f","#e96bb5","#b8308a","#f28fc9"],53,{n:90,len:30,wid:22}),white:()=>aa(["#f4f1ea","#e6e0f0","#cfc6e8","#ffffff"],59,{n:80,len:28,wid:20}),frond:()=>Fb(61)},i=new ht({map:t[e](),alphaTest:.4,vertexColors:e!=="frond",roughness:.78,metalness:0,side:e==="frond"?Xe:$i});return i.userData.shared=!0,this.mat.set(e,i),i}plain(e,t=.95){let i="c"+e;if(!this.mat.has(i)){let n=new ht({color:e,roughness:t});n.userData.shared=!0,this.mat.set(i,n)}return this.mat.get(i)}cached(e,t){if(!this.geo.has(e)){let i=t();i.userData.shared=!0,this.geo.set(e,i)}return this.geo.get(e)}mesh(e,t,i=!0){let n=new ce(e,t);return n.castShadow=i,n.receiveShadow=!0,n.userData.noAO=!0,n}tube(e,t,i,n=14){let r=new _n(e.map(h=>new C(...h))),a=new gs(r,n,t,9,!1),o=a.attributes.position,l=new C,c=new C;for(let h=0;h<=n;h++){r.getPointAt(h/n,l);let u=1+(i/t-1)*(h/n);for(let d=0;d<=9;d++){let f=h*10+d;c.fromBufferAttribute(o,f).sub(l).multiplyScalar(u).add(l),o.setXYZ(f,c.x,c.y,c.z)}}return a}tree(e,t=0){let i=this.mobile?.55:1,n=this.plain(e==="olive"?"#7a6a55":"#5d4632"),r=this.cached(`trunk:${e}:${t}`,()=>{let c=ci(100+t*7);return e==="pine"?this.tube([[0,0,0],[.15+c()*.2,1.4,0],[.55,2.6,c()*.3],[.7,3.5,.1]],.2,.07):e==="cypress"?this.tube([[0,0,0],[0,.8,0]],.09,.07,3):this.tube([[0,0,0],[c()*.2-.1,.9,c()*.2-.1],[c()*.3-.15,1.9,c()*.3-.15],[c()*.2-.1,2.7,0]],e==="olive"?.22:.18,.06)}),a=e==="cypress"?[]:[0,1,2].map(c=>this.cached(`branch:${e}:${t}:${c}`,()=>{let h=ci(200+t*11+c),u=c/3*Math.PI*2+h(),d=e==="pine"?.55:0,f=e==="pine"?2.6:1.7;return this.tube([[d,f,0],[d+Math.cos(u)*.5,f+.5,Math.sin(u)*.5],[d+Math.cos(u)*1.05,f+.85,Math.sin(u)*1.05]],.07,.025,8)})),o=this.cached(`crown:${e}:${t}`,()=>{let c=ci(300+t*13);return e==="cypress"?fh(Math.round(420*i),u=>{let d=u(),f=.55*Math.sin(Math.PI*Math.min(.97,d*.85+.12)),p=u()*Math.PI*2,x=new C(Math.cos(p),.3,Math.sin(p)).normalize();return{p:new C(Math.cos(p)*f*(.7+u()*.3),.35+d*4.2,Math.sin(p)*f*(.7+u()*.3)),n:x,shade:.55+.35*d+.1*u()}},.34,310+t):c0((e==="pine"?[[.7,3.75,0,1.55,.55,1.35],[-.25,3.4,.4,.95,.4,.9],[1.6,3.45,-.3,1,.4,.9],[.6,4.1,.1,.9,.45,.85]]:[[0,3.1,0,1.25,1,1.25],[.85,2.65,.3,.85,.7,.85],[-.8,2.75,-.35,.9,.75,.9],[.1,2.6,-.85,.8,.65,.8],[-.2,3.75,.3,.8,.65,.8]]).map(([u,d,f,p,x,m],g)=>fh(Math.round((e==="olive"?120:140)*i*p),l0(u+(c()-.5)*.2,d,f,p,x,m),e==="pine"?.55:.5,320+t*17+g)))}),l=new Ke;return l.add(this.mesh(r,n)),a.forEach(c=>l.add(this.mesh(c,n))),l.add(this.mesh(o,this.material(e==="pine"||e==="cypress"?"pine":e))),l}bush(e,t=.45,i=0){let n=this.cached(`bush:${i}`,()=>fh(this.mobile?55:95,l0(0,.7,0,1,.75,1),.7,400+i)),r=this.mesh(n,this.material(e));return r.scale.setScalar(t),r}hedge(e,t=1.5,i=.7,n=1){let r=new Ke,a=new ce(new lt(e-.1,t-.15,i-.2),this.plain("#1f3a19",1));a.position.y=(t-.15)/2,a.castShadow=!0,r.add(a);let o=e*t*2+e*i,l=fh(Math.min(2600,Math.round(o*(this.mobile?14:26))),c=>{let h=c()*o,u,d;return h<e*t?(u=new C((c()-.5)*e,c()*t,i/2),d=new C(0,.25,1)):h<e*t*2?(u=new C((c()-.5)*e,c()*t,-i/2),d=new C(0,.25,-1)):(u=new C((c()-.5)*e,t,(c()-.5)*i),d=new C(0,1,0)),u.z+=(c()-.5)*.12,u.y+=(c()-.5)*.08,{p:u,n:d.normalize(),shade:.5+.45*(u.y/t)+.15*c()}},.26,500+n);return r.add(this.mesh(l,this.material("hedge"),!1)),r}palm(e=1,t=0){let i=ci(600+t),n=new Ke,r=[(i()-.5)*1.1,(i()-.5)*1.1],a=new C(r[0]*.9,4.8,r[1]*.9),o=this.cached(`palmtrunk:${t}`,()=>this.tube([[0,0,0],[r[0]*.15,1.6,r[1]*.15],[r[0]*.5,3.3,r[1]*.5],[a.x,a.y,a.z]],.17,.1,20));n.add(this.mesh(o,this.plain("#80684f")));for(let h=0;h<24;h++){let u=this.cached(`ring:${t}:${h}`,()=>new Bs(.15-h*.002,.018,5,12)),d=this.mesh(u,this.plain("#6a543e"),!1),f=(h+.5)/24;d.position.set(r[0]*.9*f*f,4.8*f,r[1]*.9*f*f),d.rotation.x=Math.PI/2,n.add(d)}let l=this.cached(`frond:${t}`,()=>{let h=[],u=ci(700+t);for(let d=0;d<13;d++){let f=d/13*Math.PI*2+u()*.35,p=2.5+u()*.8,x=.45+u()*.45,m=14,g=[],b=[],y=[];for(let S=0;S<=m;S++){let w=S/m,T=.62,_=Math.cos(f)*p*w,M=Math.sin(f)*p*w,A=p*(x*w-.9*w*w)+.1,P=-Math.sin(f)*T,I=Math.cos(f)*T;if(g.push(_+P,A-.18,M+I,_,A,M,_-P,A-.18,M-I),b.push(w,1,w,.5,w,0),S>0){let N=(S-1)*3;y.push(N,N+1,N+3,N+1,N+4,N+3,N+1,N+2,N+4,N+2,N+5,N+4)}}let v=new Ge;v.setAttribute("position",new pe(g,3)),v.setAttribute("uv",new pe(b,2)),v.setAttribute("color",new pe(new Array(g.length).fill(1),3)),v.setIndex(y),v.computeVertexNormals(),h.push(v)}return c0(h)}),c=this.mesh(l,this.material("frond"));return c.position.copy(a),n.add(c),n.scale.setScalar(e),n}grass(e,t,i,n=9){let r=this.cached("blade",()=>{let y=new Ge;return y.setAttribute("position",new pe([-.011,0,0,.011,0,0,-.007,.055,.008,.007,.055,.008,0,.11,.03],3)),y.setAttribute("normal",new pe([0,1,.25,0,1,.25,0,1,.25,0,1,.25,0,1,.25],3)),y.setAttribute("color",new pe([.35,.35,.35,.35,.35,.35,.75,.75,.75,.75,.75,.75,1.15,1.15,1.15],3)),y.setIndex([0,1,2,1,3,2,2,3,4]),y});if(!this.mat.has("blade")){let y=new ht({vertexColors:!0,roughness:.85,side:Xe,color:"#ffffff",envMapIntensity:.6});y.userData.shared=!0;let v=this.uni;y.onBeforeCompile=S=>{S.uniforms.uTime=v.uTime,S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float sway = sin(uTime*1.6 + instanceMatrix[3][0]*1.7 + instanceMatrix[3][2]*1.3) * 0.22;
transformed.x += sway * position.y * position.y * 4.0;`),S.fragmentShader=S.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);`)},y.customProgramCacheKey=()=>"grass-blades",this.mat.set("blade",y)}let a=ci(n),o=e.x1-e.x0,l=e.z1-e.z0,c=this.mobile?14e3:7e4,h=Math.min(c,Math.round(o*l*i)),u=new an(r,this.mat.get("blade"),h),d=new Ne,f=new Gt,p=new Ni,x=new C,m=new C,g=new oe,b=0;for(let y=0;y<h*2&&b<h;y++){if(x.set(e.x0+a()*o,-.02,e.z0+a()*l),t.some(S=>x.x>S.x0-.03&&x.x<S.x1+.03&&x.z>S.z0-.03&&x.z<S.z1+.03))continue;p.set((a()-.5)*.5,a()*Math.PI*2,(a()-.5)*.5),f.setFromEuler(p);let v=.65+a()*.75;m.set(1,v,1),d.compose(x,f,m),u.setMatrixAt(b,d),g.setHSL(.25+a()*.055,.48+a()*.18,.22+a()*.1),u.setColorAt(b,g),b++}return u.count=b,u.receiveShadow=!0,u.castShadow=!1,u.userData.noAO=!0,u.userData.instanced=!0,u.frustumCulled=!1,u}dispose(){this.geo.forEach(e=>e.dispose()),this.mat.forEach(e=>{e.map&&e.map.dispose(),e.dispose()}),this.geo.clear(),this.mat.clear()}};var d0=`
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
}`;function Qd(s){let e=new ce(new ms(230,48,32),new Je({uniforms:s,side:Kt,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position.z = gl_Position.w * 0.999999; }",fragmentShader:`varying vec3 vDir; ${d0}
void main(){ gl_FragColor = vec4(skyColor(normalize(vDir)), 1.0);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));return e.renderOrder=100,e.frustumCulled=!1,e.userData.noAO=!0,e}function f0(s,e){let t=new Je({uniforms:s,vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`varying vec3 vW; ${d0}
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
}`}),i=new ce(new Vi(440,96),t);return i.rotation.x=-Math.PI/2,i.position.y=e,i.userData.noAO=!0,i}var Ei=190,vh=-1.45,Do=(s,e,t)=>{let i=Math.min(1,Math.max(0,(t-s)/(e-s)));return i*i*(3-2*i)},Ii=(s,e)=>{let t=Math.imul(s|0,374761393)+Math.imul(e|0,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296};function Fi(s,e){let t=Math.floor(s),i=Math.floor(e),n=s-t,r=e-i,a=n*n*(3-2*n),o=r*r*(3-2*r),l=Ii(t,i),c=Ii(t+1,i),h=Ii(t,i+1),u=Ii(t+1,i+1);return l+(c-l)*a+(h-l)*o+(l-c-h+u)*a*o}var xh=(s,e)=>Fi(s,e)*.6+Fi(s*2.1+17,e*2.1+5)*.28+Fi(s*4.6+3,e*4.6+29)*.12,mh=17;function nf(s,e){let t=s+(Fi(s/11,e/11)-.5)*13,i=e+(Fi(s/11+40,e/11+40)-.5)*13,n=Math.floor(t/mh),r=Math.floor(i/mh),a=1e9,o=0,l=0;for(let h=-1;h<=1;h++)for(let u=-1;u<=1;u++){let d=(n+h+Ii(n+h,r+u))*mh,f=(r+u+Ii(r+u+91,n+h+7))*mh,p=(t-d)**2+(i-f)**2;p<a&&(a=p,o=n+h,l=r+u)}let c=Ii(o*3+11,l*5+23);return{kind:c<.3?"pasture":c<.62?"coffee":c<.84?"forest":"grass",angle:Ii(o+5,l+9)*Math.PI,tone:Ii(o+31,l+13),wx:t,wz:i}}var m0=s=>s.wx*Math.cos(s.angle)+s.wz*Math.sin(s.angle),Ob=s=>-s.wx*Math.sin(s.angle)+s.wz*Math.cos(s.angle);function zb(s,e){let t=document.createElement("canvas");t.width=t.height=s;let i=t.getContext("2d"),n=i.createImageData(s,s),r=n.data,a={pasture:[[112,138,52],[138,152,66]],coffee:[[104,112,54],[128,126,66]],forest:[[34,62,28],[50,80,34]],grass:[[78,112,42],[96,128,48]]},o=[86,118,44],l=[36,70,30];for(let u=0;u<s;u++)for(let d=0;d<s;d++){let f=d/s*Ei*2-Ei,p=u/s*Ei*2-Ei,x=nf(f,p),m=a[x.kind],g=[0,1,2].map(w=>m[0][w]+(m[1][w]-m[0][w])*x.tone);if(x.kind==="coffee"){let w=Math.abs((m0(x)/1.7%1+1)%1-.5),T=Math.abs((Ob(x)/1.1%1+1)%1-.5);w<.27&&T<.4&&(g=l)}let b=.86+Fi(f*.9,p*.9)*.2+Fi(f/6,p/6)*.12-(x.kind==="forest"?Fi(f*1.7,p*1.7)*.3:0);g=g.map(w=>w*b);let y=1-Do(13,24,Math.hypot(f,p)),v=.92+Fi(f*1.4,p*1.4)*.16,S=(u*s+d)*4;for(let w=0;w<3;w++)r[S+w]=Math.min(255,g[w]+(o[w]*v-g[w])*y);r[S+3]=255}i.putImageData(n,0,0);let c=(u,d)=>[(u+Ei)/(Ei*2)*s,(d+Ei)/(Ei*2)*s];i.strokeStyle="rgba(168,138,96,0.9)",i.lineCap="round",i.lineWidth=1.5/(Ei*2)*s,[[[-120,-40],[-60,-62],[-20,-48],[14,-74],[46,-62],[90,-96],[150,-90]],[[40,-38],[52,-70],[38,-104],[60,-140],[52,-185]]].forEach(u=>{i.beginPath(),i.moveTo(...c(...u[0]));for(let d=1;d<u.length-1;d++){let f=[(u[d][0]+u[d+1][0])/2,(u[d][1]+u[d+1][1])/2];i.quadraticCurveTo(...c(...u[d]),...c(...f))}i.lineTo(...c(...u[u.length-1])),i.stroke()});let h=new si(t);return h.colorSpace=et,h.anisotropy=e,h.flipY=!1,h}function Bb(s){let e=s.assets.tex.grassDiff||null,t=e?"land:detail":"land";if(!s.mats[t]){s.landMap||(s.landMap=zb(s.mobile?640:1024,s.aniso));let i=new ht({map:s.landMap,roughness:1,envMapIntensity:.45});e&&(i.onBeforeCompile=n=>{n.uniforms.uDetail={value:e},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLand;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLand = (modelMatrix * vec4(transformed, 1.0)).xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uDetail; varying vec3 vLand;`).replace("#include <map_fragment>",`#include <map_fragment>
float lum = dot(texture2D(uDetail, vLand.xz / 2.6).rgb, vec3(0.3, 0.6, 0.1));
float avg = dot(textureLod(uDetail, vec2(0.5), 12.0).rgb, vec3(0.3, 0.6, 0.1));
float k = 1.0 - smoothstep(14.0, 55.0, length(vLand.xz));
diffuseColor.rgb *= mix(1.0, clamp(lum / max(avg, 0.02), 0.35, 1.9), k * 0.8);`)},i.customProgramCacheKey=()=>"land-detail"),i.userData.shared=!0,s.mats[t]=i}return s.mats[t]}function kb({deck:s,pool:e,infinity:t,depth:i,pit:n,wrap:r=0}){let a=e.maxX,o=e.maxZ,l=t?a+.045:s.x1+.05,c=t?-o-.045:s.z0-.05,h=s.z0-.05,u=-a-.06-r;return{h:(f,p)=>{if(n&&n.some(T=>f>T.x0&&f<T.x1&&p>T.z0&&p<T.z1))return-1.6;if(t&&f>-a-.04&&f<a+.04&&p>-o-.04&&p<o+.04||!t&&f>e.minX-.04&&f<e.maxX+.04&&p>e.minZ-.04&&p<e.maxZ+.04)return-i-.5;let x=f<u?h:c,m=Math.max(0,f-l),g=Math.max(0,x-p),b=Math.hypot(m,g);if(b<=0){let T=Math.max(0,Math.max(s.x0-13-f,p-(s.z1+9)));return-.035+Do(0,40,T)*(2+xh(f/26,p/26)*9)}let y=g>0?0:Do(e.maxZ+.3,e.maxZ+4.5,p),v=vh+(-.035-vh)*y,S=xh(f/34+3.1,p/34+8.4),w=xh(f/15+11,p/15+2);return v-Do(2.5,26,b)*9.5+Do(20,85,b)*(S*17+w*4-3.2)},bx:l,bz:c,bzLeft:h,split:u}}function p0(s){let e=[0];for(let i=0;i<Ei;)i=Math.min(Ei,i+Math.max(.65,i*.072)),e.push(i,-i);let t=[];return s.forEach(i=>t.push(i-.002,i+.002)),e.filter(i=>!t.some(n=>Math.abs(n-i)<.03)).concat(t).sort((i,n)=>i-n).filter((i,n,r)=>!n||i-r[n-1]>.001)}function Hb(s,e,t,i){let n=p0([e.bx,e.split,t.minX-.04,t.maxX+.04,...(i||[]).flatMap(f=>[f.x0,f.x1])]),r=p0([e.bz,e.bzLeft,t.minZ-.04,t.maxZ+.04,...(i||[]).flatMap(f=>[f.z0,f.z1])]),a=n.length,o=r.length,l=new Float32Array(a*o*3),c=new Float32Array(a*o*2),h=[];for(let f=0;f<o;f++)for(let p=0;p<a;p++){let x=f*a+p;l.set([n[p],e.h(n[p],r[f]),r[f]],x*3),c.set([(n[p]+Ei)/(Ei*2),(r[f]+Ei)/(Ei*2)],x*2)}for(let f=0;f<o-1;f++)for(let p=0;p<a-1;p++){let x=f*a+p,m=x+1,g=x+a,b=g+1;h.push(x,g,m,m,g,b)}let u=new Ge;u.setAttribute("position",new Dt(l,3)),u.setAttribute("uv",new Dt(c,2)),u.setIndex(h),u.computeVertexNormals();let d=new ce(u,Bb(s));d.receiveShadow=!0,d.userData.noAO=!0,s.group.add(d)}function es(s,e,t,i,n,r){let a=new Vn(t,s),o=a.attributes.position,l=[],c=[],h=new C;for(let u=0;u<o.count;u++){h.fromBufferAttribute(o,u);let d=.78+Fi(h.x*3.1/t+e,h.y*3.1/t+h.z*2.3/t)*.5;h.multiplyScalar(d);let f=.5+.65*Math.max(0,Math.min(1,(h.y/t+.8)/1.7));o.setXYZ(u,h.x+i,h.y+n,h.z+r),l.push(f,f,f);let p=h.clone().normalize(),x=Ii(u*13+e,e*7);c.push(p.x+(x-.5)*.7,p.y+.25,p.z+(Ii(e*3,u*11)-.5)*.7),l.splice(-3,3,f*(.8+x*.4),f*(.8+x*.4),f*(.8+x*.4))}return a.setAttribute("color",new pe(l,3)),a.setAttribute("normal",new pe(c,3)),a.deleteAttribute("uv"),a}function ef(s,e,t,i,n){let r=new an(e,t,i.length),a=new Ne,o=new Gt,l=new C(0,1,0),c=new C,h=new C,u=new oe;i.forEach((d,f)=>{o.setFromAxisAngle(l,d.rot),c.set(d.x,d.y,d.z),h.set(d.s,d.s*d.tall,d.s),a.compose(c,o,h),r.setMatrixAt(f,a),u.setHSL(d.hue,d.sat,d.light),r.setColorAt(f,u)}),r.castShadow=!1,r.receiveShadow=!1,r.userData.noAO=!0,r.frustumCulled=!1,n&&(r.userData.instanced=!0),s.group.add(r)}function Vb(s,e){let t=ci(4242),i=s.mobile,n=s.geo("crown",()=>Qs([es(2,3,.8,0,.95,0),es(1,9,.56,.62,.66,.2),es(1,15,.54,-.55,.72,-.3),es(1,27,.46,.1,.55,-.6),es(1,33,.4,-.1,1.55,.1)],!1)),r=s.geo("crownfar",()=>Qs([es(1,3,.85,0,.95,0),es(0,9,.62,.6,.66,.2),es(0,15,.6,-.55,.72,-.3)],!1)),a=s.geo("coffeebush",()=>es(0,21,.5,0,.32,0)),o=s.mat("treeinst",{vertexColors:!0,roughness:1,envMapIntensity:.4}),l=(m,g)=>m>e.bx+1.5||g<(m<e.split?e.bzLeft:e.bz)-1.5,c=[],h=i?700:1900;for(let m=0;m<h*4&&c.length<h;m++){let g=t()*Math.PI*2,b=17+Math.pow(t(),.85)*145,y=Math.cos(g)*b,v=Math.sin(g)*b,S=y<e.split-12||v>16;if(!l(y,v)&&!S||nf(y,v).kind!=="forest"&&t()>.07)continue;let T=b<28;c.push({x:y,z:v,y:e.h(y,v)-(T?.5:.25),s:(T?.45:.7)+t()*(T?.35:.75),tall:.8+t()*.55,rot:t()*6.28,hue:.22+t()*.09,sat:.42+t()*.2,light:.13+t()*.12})}let u=m=>!i&&Math.hypot(m.x,m.z)<42,d=c.filter(u),f=c.filter(m=>!u(m));d.length&&ef(s,n,o,d),ef(s,r,o,f);let p=[],x=i?1300:4200;for(let m=-70;m<=80&&p.length<x;m+=1.15)for(let g=-75;g<=24&&p.length<x;g+=1.15){if(!l(m,g)||Math.hypot(m,g)<13)continue;let b=nf(m,g);b.kind==="coffee"&&(Math.abs((m0(b)/1.7%1+1)%1-.5)>.24||p.push({x:m,z:g,y:e.h(m,g)-.12,s:.62+Ii(m*9,g*9)*.35,tall:.95,rot:m+g,hue:.27+Ii(m*3,g*7)*.05,sat:.5,light:.12+Ii(g*5,m*5)*.07}))}p.length&&ef(s,a,o,p,!0)}function Gb(s,e,t,i){if(!s.mats[e]){let n=new Je({uniforms:{uSunset:s.skyU.uSunset,uNight:s.skyU.uNight,uDay:{value:new oe(t)},uDusk:{value:new oe(i)}},side:Xe,fog:!1,vertexShader:"attribute float aTop; varying float vTop; varying vec3 vW; void main(){ vTop = aTop; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform float uSunset, uNight; uniform vec3 uDay, uDusk; varying float vTop; varying vec3 vW;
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
}`});n.userData.shared=!0,s.mats[e]=n}return s.mats[e]}function tf(s,e,t,i,n,r,a,o,l,c=[]){let h=s.geo(e,()=>{let f=[],p=[],x=[];for(let g=0;g<=420;g++){let b=g/420*Math.PI*2,y=Math.cos(b),v=Math.sin(b),S=i+(xh(y*r+a,v*r+a*2)-.25)*n+(Fi(b*17,a)-.5)*n*.2+(Fi(b*48,a+5)-.5)*n*.07;if(c.forEach(([w,T,_])=>{let M=Math.abs(Math.atan2(Math.sin(b-w),Math.cos(b-w)));M<_&&(S=Math.max(S,T*Math.pow(1-M/_,1.15)+S*(M/_)+(Fi(b*90,3)-.5)*.8))}),f.push(y*t,-16,v*t,y*t,S,v*t),p.push(0,1),g>0){let w=(g-1)*2;x.push(w,w+2,w+1,w+1,w+2,w+3)}}let m=new Ge;return m.setAttribute("position",new pe(f,3)),m.setAttribute("aTop",new pe(p,1)),m.setIndex(x),m}),u=new ce(h,Gb(s,e+":mat",o,l));u.userData.noAO=!0,u.frustumCulled=!1,s.group.add(u)}var gh=s=>s*Math.PI/180;function Wb(s){tf(s,"ridge-far",219,20,22,2.3,1.7,"#7f9cc0","#8a6a8c",[[gh(-62),48,.2],[gh(150),40,.5]]),tf(s,"ridge-mid",204,11,20,3.4,8.3,"#4d7090","#5e4666",[[gh(-122),33,.17]]),tf(s,"ridge-near",188,4,16,4.6,21.9,"#33584a","#33303a",[[gh(-35),19,.4]])}function $b(s,e){let t=s.common(),i=s.mat("concrete",{color:"#b7b2a5",roughness:.97}),n=s.mat("fascia",{color:"#53402f",roughness:.85}),r=s.tinted("timber","deck","#8a5c35",1.2),a=[s.mat("cane-a",{color:"#b79a68",roughness:.9}),s.mat("cane-b",{color:"#9d7f52",roughness:.9})],o=s.tinted("coral-stone","stone","#e0d2b4",1.5),l=s.mat("finca-wall",{color:"#ece6d8",roughness:.95}),c=s.mat("window",{color:"#9fc4d4",roughness:.02,metalness:.5,transparent:!0,opacity:.26,envMapIntensity:2.4,depthWrite:!1}),h=s.mat("finca-inner",{color:"#6d655a",roughness:.95,emissive:"#ffbf78",emissiveIntensity:0});s.glows.some(M=>M.m===h)||s.glows.push({m:h,day:.02,night:.6});let u=s.glow("down","#ffdcae",.05,7),d=e.z1-4.2,f=e.x0-.25,p=s.sub(f,0,d,Math.PI/2),x={parent:p},m=(M,A,P,I,N,L,U,F={})=>s.box(M,A,P,I,N,L,U,{...x,...F}),g=(M,A,P,I,N,L,U)=>{let F=m(M,A,P,I,N,L,U);return F.updateMatrixWorld(!0),wi(F.geometry,F.matrixWorld),F},b=(M,A,P,I,N,L,U)=>{let F=A-M,V=F/L;m(F,I-P,.05,h,(M+A)/2,(P+I)/2,N-.35,{cast:!1});for(let Y=0;Y<L;Y++)s.add(new Ut(V-.03,I-P-.04),c,M+V*(Y+.5),(P+I)/2,N,{parent:p,cast:!1});for(let Y=0;Y<=L;Y++)m(.05,I-P,.07,U,M+V*Y,(P+I)/2,N);m(F,.06,.08,U,(M+A)/2,I,N),m(F,.05,.08,U,(M+A)/2,P+.02,N)};g(13.6,.06,5.2,s.tinted("finca-floor","stone","#d8c7a8",1.8),.6,-.01,-2.6),m(3.4,3,.22,l,-4.3,1.5,-1.5),b(-5.7,-3,.95,2.35,-1.36,2,t.dark),m(.22,3,3.6,l,-6,1.5,-3.2),[-2.55,1.15].forEach(M=>m(.28,3,.28,i,M,1.5,-4.9)),m(.28,3,.28,i,-2.55,1.5,-1.5),m(1.55,3,.22,l,1.9,1.5,-1.5),m(1.05,.95,.07,r,1.9,1.78,-1.34),[-.35,0,.35].forEach(M=>m(.03,.9,.02,n,1.9+M,1.78,-1.29)),m(1.75,.05,.05,t.dark,1.9,2.33,-1.33),[-.35,.35].forEach(M=>m(.05,.12,.04,t.dark,1.9+M,2.28,-1.31)),m(.9,.45,.4,r,1.9,.23,-1.15);let y=9.3,v=-1.75;m(y,.3,.42,i,v,3.15,.95),m(y,.14,5.9,i,v,3.28,-1.85),m(.3,.3,5.9,i,v-y/2+.15,3.1,-1.85),m(.3,.3,5.9,i,v+y/2-.15,3.1,-1.85);for(let M=v-y/2+.6;M<v+y/2-.4;M+=.62)m(.09,.17,5.5,r,M,3.125,-1.8,{cast:!1});m(y+.1,.07,.12,r,v,3.39,1.18),[.35,1.7,3.1,-1.1,-2.5].forEach(M=>s.cyl(.06,.06,.03,u,M-2.2,3.02,.1,{parent:p,cast:!1}));let S=8.7,w=-2;m(S,1.2,.1,h,w,3.95,-2.2,{cast:!1}),s.add(new Ut(S,1.15),c,w,3.95,-.55,{parent:p,cast:!1});for(let M=0;M<=15;M++){let A=w-S/2+M*S/15;m(.09,1.24,.14,r,A,3.95,-.5),m(.07,.09,1,r,A,4.55,-.1,{cast:!1})}m(S,.1,.12,r,w,3.37,-.5),m(.12,1.25,3.6,l,w-S/2,3.95,-2.4),m(.12,1.25,3.6,l,w+S/2,3.95,-2.4),m(S+1,.34,5.6,n,w,4.78,-2),m(S+.9,.04,5.5,r,w,4.59,-2,{cast:!1}),m(4.9,.28,4.4,l,5.1,2.62,-2.55),m(.24,2.5,4.4,l,2.78,1.25,-2.55),m(.24,2.5,4.4,l,7.42,1.25,-2.55),m(4.9,2.5,.2,l,5.1,1.25,-4.65),b(2.9,4.65,.04,2.4,-.42,2,t.dark),g(1.95,2.55,.75,o,5.65,1.28,-.35),m(1.98,.3,.04,t.dark,5.65,1.68,.03),s.add(new Ut(1.9,.24),c,5.65,1.68,.06,{parent:p,cast:!1}),b(6.68,7.32,.04,2.4,-.42,1,t.dark);for(let M=0;M<17;M++)m(4.86,.062,.08,a[M%2],5.1,2.8+M*.072,-.37,{cast:!1});m(4.86,1.24,4.2,a[1],5.1,3.38,-2.55),m(5.5,.24,5.3,n,5.2,4.18,-2.3);for(let M=2.8;M<=7.6;M+=.34)m(.07,.11,.5,r,M,4.02,.15,{cast:!1});let T=s.mat("rattan",{color:"#b88a52",roughness:.8}),_=(M,A,P)=>{let I=s.sub(0,0,0);p.add(I),I.position.set(M,0,A),I.rotation.y=P;let N={parent:I};s.add(new Bs(.33,.035,8,28),T,0,.72,-.2,{...N,rx:-.35});for(let L=-2;L<=2;L++)s.box(.03,.56,.02,T,L*.11,.7,-.19,{...N,rx:-.35});s.soft(.56,.09,.5,t.cream,0,.42,.05,N),[[-.25,.25],[.25,.25],[-.25,-.18],[.25,-.18]].forEach(([L,U])=>s.box(.035,.4,.035,t.dark,L,.2,U,N))};return _(0,-.4,.35),_(1,-.35,-.35),s.soft(1.7,.08,.8,r,-1.1,.74,-2.6,x),[-.7,.7].forEach(M=>m(.08,.72,.6,t.dark,-1.1+M,.36,-2.6)),_(4,.35,.5),_(6.9,.45,-.4),[[2.9,.25],[5,.3],[5.9,.35],[6.5,.2]].forEach(([M,A],P)=>{let I=s.foliage.bush(P%2?"olive":"hedge",.24+P%3*.07,P%3);I.position.set(M,-.03,A),p.add(I)}),{zc:d,front:f}}function Xb(s,e,t,i,n){let r=s.common(),a=Math.hypot(i-e,n-t),o=Math.atan2(-(n-t),i-e),l=Math.max(1,Math.round(a/.9));for(let c=0;c<=l;c++)s.box(.045,1.05,.045,r.dark,e+(i-e)*c/l,.52,t+(n-t)*c/l,{ry:o});[.3,.55,.8,1.04].forEach(c=>s.box(a,.03,.03,r.dark,(e+i)/2,c,(t+n)/2,{ry:o}))}function g0(s,e,{pool:t,infinity:i,depth:n,shape:r,pit:a,wrap:o=0}){let l=s.common(),c=kb({deck:e,pool:t,infinity:i,depth:n,pit:a,wrap:o});Hb(s,c,t,a),Vb(s,c),Wb(s);let h=s.mat("retaining",{color:"#bdb8ac",roughness:.97,side:Xe}),u=y=>{s.add(vi(y,.06,.06,-.004,vh-.3),h,0,0,0,{cast:!1}),s.add(vi(y,0,.06,-.003,-.004),h,0,0,0,{cast:!1})},d=t.maxX-t.minX,f=t.maxZ-t.minZ;if(i){let y=sa(r,d,f);u([[e.x0,e.z0],[t.minX-o,e.z0],[t.minX-o,t.minZ-.01]]),u([[t.maxX,y.zEnd+.01+o],[t.maxX,e.z1]])}else u([[e.x0,e.z0],[e.x1,e.z0],[e.x1,e.z1]]);let p=$b(s,e);Xb(s,e.x0+.5,e.z0+.12,t.minX-.12-o,e.z0+.12),s.grass({x0:e.x0-5,x1:i?t.maxX:e.x1,z0:e.z1,z1:e.z1+8},[],150);let x=(y,v)=>{let S=s.foliage.grass(y,[],110,v);S.position.y=vh+.03,s.group.add(S)},m=i?t.maxX+1.02:c.bx,g=i?t.minZ-1.02:c.bz;x({x0:m,x1:m+4.5,z0:g-2.4,z1:t.maxZ+.2},11),x({x0:t.minX,x1:m,z0:g-2.8,z1:g},12);let b=ci(31);for(let y=0;y<16;y++){let v=e.x0-1+y*((t.minX-e.x0+1)/8)+b(),S=c.bzLeft-1.4-b()*3.6;s.bush(y%3?"hedge":"olive",v,S,.65+b()*.6,y,c.h(v,S))}[[e.x0-2,c.bzLeft-3.5,.85],[e.x0+1.6,c.bzLeft-5.5,.7],[e.x0-6,c.bzLeft-2.5,1]].forEach(([y,v,S],w)=>s.tree(w%2?"oak":"olive",y,v,S,w,c.h(y,v)-.2));for(let y=0;y<14;y++){let v=t.minX+b()*(c.bx-t.minX+9),S=c.bz-4-b()*5;s.bush(y%4?"hedge":"olive",v,S,.5+b()*.55,y,c.h(v,S))}for(let y=0;y<8;y++){let v=c.bx+5+b()*7,S=c.bz+b()*(f+3);s.tree("olive",v,S,.3+b()*.22,y,c.h(v,S)-.1)}[[1.5,3.1,.2],[2,3.4,.16]].forEach(([y,v,S],w)=>s.bush(w?"white":"flower",m+y,t.maxZ+v,S,w,c.h(m+y,t.maxZ+v)));for(let y=0;y<5;y++)s.bush(y%2?"hedge":"flower",e.x0+.4+y%2*.4,e.z0+.7+y*.35,.22+y%3*.06,y);s.palm(e.x0-7.5,p.zc+1.5,1.05,0),s.palm(e.x0-8.5,p.zc-1.8,.85,1),s.palm(e.x0-.6,e.z1+3.4,1,2),s.tree("oak",e.x0-12,e.z1+3,1.4,1),s.tree("oak",e.x0-11,e.z0-.5,1.15,2,c.h(e.x0-11,e.z0-.5));for(let y=0;y<9;y++)s.bush(y%2?"hedge":"olive",e.x0-7.2-b(),p.zc-6+y*1.3,.55+b()*.35,y);return s.pot(e.x0+.45,e.z1-.5,3.6),s.farol(e.x0+.5,p.zc-1.2,2.1),s.lights[0].position.set(e.x0+.6,.9,p.zc),s.lights[1].position.set(p.front-.6,2.7,p.zc+.8),s.lights[2].position.set(p.front-.4,2.3,p.zc-4.8),l}var No="/img/env/",qb=["sofa","comedor","farol","maceta","fogata","rocas"],_h=-11,Uo=s=>new oe(s),yh=class{constructor(e,t,i,n,r){this.renderer=e,this.skyU=t,this.uni=i,this.mobile=n,this.aniso=r,this.group=new Ke,this.setRoot=new Ke,this.foliage=new ph(i,n),this.assets={tex:{},models:{},ibl:{},sun:null,horizon:null},this.mats={},this.geos={},this.glows=[],this.flames=[],this.night=0,this.sunset=0,this.lights=[new bi("#ffa95a",0,9,1.6),new bi("#ffc27a",0,11,1.5),new bi("#ffc27a",0,11,1.5)],this.lightRoot=new Ke,this.lights.forEach(a=>this.lightRoot.add(a)),this.version=0,this.disposed=!1}load(e,t){let i=0,n=null,r=()=>{clearTimeout(n),n=null,this.version++,this.disposed||e()},a=h=>{i++,h.then(()=>{n||(n=setTimeout(r,3500))}).catch(u=>console.warn("entorno:",u&&u.message)).finally(()=>{i--,i||(r(),t&&t())})},o=new qn,l=(h,u,d)=>o.loadAsync(No+u).then(f=>{f.wrapS=f.wrapT=zt,f.anisotropy=this.aniso,d&&(f.colorSpace=et),this.assets.tex[h]=f});["deck","grass","stone"].forEach(h=>{a(l(h+"Diff",h+"-diff.jpg",!0)),a(l(h+"Nor",h+"-nor.jpg")),a(l(h+"Rough",h+"-rough.jpg"))}),["day","dusk"].forEach(h=>{a(o.loadAsync(`${No}sky-${h}.jpg`).then(u=>{u.colorSpace=et,u.generateMipmaps=!1,u.minFilter=xt,u.wrapS=zt;let d=h==="day"?"uDay":"uDusk";this.skyU[d+"Map"].value=u,this.skyU[h==="day"?"uHasDay":"uHasDusk"].value=1})),a(new uh().loadAsync(`${No}ibl-${h}.hdr`).then(u=>{u.mapping=Vr;let d=new En(this.renderer);this.assets.ibl[h]=d.fromEquirectangular(u).texture,d.dispose(),u.dispose()}))}),a(fetch(No+"env.json").then(h=>h.json()).then(h=>{this.assets.sun=h}));let c=new lh;qb.forEach(h=>a(c.loadAsync(`${No}${h}.glb`).then(u=>{u.scene.traverse(d=>{d.isMesh&&(d.geometry.userData.shared=!0,d.material.userData.shared=!0,d.castShadow=!0,d.receiveShadow=!0,d.material.map&&(d.material.map.anisotropy=this.aniso),d.material.transparent&&(d.material.depthWrite=!1,d.material.opacity=.35,d.castShadow=!1,d.userData.noAO=!0))}),this.assets.models[h]=u.scene})))}model(e,t,i,n,r=0,a=1){if(this.blocked(t,n,.6))return!0;let o=this.assets.models[e];if(!o)return null;let l=o.clone(!0);o.userData.box||(o.userData.box=new ni().setFromObject(o));let c=o.userData.box,h=c.getCenter(new C);l.position.set(-h.x,-c.min.y,-h.z);let u=new Ke;return u.add(l),u.position.set(t,i,n),u.rotation.y=r,u.scale.setScalar(a),this.group.add(u),u}rock(e,t,i,n,r,a=0){if(i>-.6&&this.blocked(t,n,r*.7))return null;let o=this.assets.models.rocas,l;if(o){this.rocks||(this.rocks=[],o.traverse(h=>{h.isMesh&&this.rocks.push(h)}));let c=this.rocks[e%this.rocks.length];l=new ce(c.geometry,c.material)}else l=new ce(this.geo("rockph",()=>new Fa(.6,1)),this.mat("rockph",{color:"#8b8478",roughness:1}));return l.position.set(t,i,n),l.rotation.y=a,l.scale.setScalar(r),l.castShadow=!0,l.receiveShadow=!0,this.group.add(l),l}mat(e,t){if(!this.mats[e]){let i=new ht(t);i.userData.shared=!0,this.mats[e]=i}return this.mats[e]}geo(e,t){if(!this.geos[e]){let i=t();i.userData.shared=!0,this.geos[e]=i}return this.geos[e]}tinted(e,t,i,n,r={}){let a=this.assets.tex;if(!a[t+"Diff"])return this.mat(`${e}:ph`,{color:i,roughness:.8,...r});let o=`${e}:tex`;if(!this.mats[o]){let l=a[t+"Diff"];if(!l.userData.avg){let p=document.createElement("canvas");p.width=p.height=16;let x=p.getContext("2d");x.drawImage(l.image,0,0,16,16);let m=x.getImageData(0,0,16,16).data,g=[0,0,0];for(let b=0;b<m.length;b+=4)for(let y=0;y<3;y++)g[y]+=m[b+y]/255;l.userData.avg=new oe().setRGB(g[0]/256,g[1]/256,g[2]/256,et)}let c=l.userData.avg,h=Uo(i),u=new oe(Math.min(4,h.r/Math.max(.02,c.r)),Math.min(4,h.g/Math.max(.02,c.g)),Math.min(4,h.b/Math.max(.02,c.b))),d=p=>{if(!p)return null;let x=p.clone();return x.repeat.set(1/n,1/n),x.needsUpdate=!0,x},f=new ht({map:d(l),normalMap:d(a[t+"Nor"]),roughnessMap:d(a[t+"Rough"]),color:u,roughness:1,metalness:0,side:Xe,...r});f.userData.shared=!0,this.mats[o]=f}return this.mats[o]}deckMaterial(e){return e.pattern!=="wood"||!this.assets.tex.deckDiff?null:this.tinted("deck-"+e.id,"deck",e.c,1.7,{envMapIntensity:.6})}deckRect(e,t,i){return e==="mar"?{x0:t.x0-(i?3.2:1.6),x1:t.x1+26,z0:t.z0-2.4,z1:t.z1+26}:e==="montana"?{x0:t.x0-.5,x1:t.x1,z0:t.z0+.7,z1:t.z1+1.3}:i?{x0:t.x0-.5,x1:t.x1,z0:t.z0,z1:t.z1+1}:t}blocked(e,t,i=.35){let n=this.cut;return!!n&&e>n.x0-i&&e<n.x1+i&&t>n.z0-i&&t<n.z1+i&&!(n.deck&&e<n.deck.x+.05&&t>n.deck.z-.05)}excavate(e,{pool:t,shape:i}){let n=this.cut,r=this.common(),a=-1.45,o=t.maxX-t.minX,l=t.maxZ-t.minZ,c=sa(i,o,l),h=t.maxX,u=t.maxZ,d=this.assets.tex.grassDiff?this.tinted("lawn","grass","#4f6e2c",2.6,{envMapIntensity:.5}):this.mat("lawn:ph",{color:"#4f6e2c",roughness:1,side:Xe}),f=n.x0;this.add(Rn([[f,n.z0],[n.x1,n.z0],[n.x1,e.z1],[h,e.z1],[h,-u],[f,-u]],null,a),d,0,0,0,{cast:!1});let p=this.mat("retaining",{color:"#bdb8ac",roughness:.97,side:Xe}),x=[[f,-u-.01],[f,n.z0],[n.x1,n.z0],[n.x1,e.z1],[h,e.z1],[h,c.zEnd+.01+(this.wrap||0)]];this.add(vi(x,0,0,-.025,a-.05),p,0,0,0,{cast:!1});let m=this.tinted("slab","stone","#cfc8ba",1.8);[[n.z0,-h,n.x1],[e.z1,h,n.x1]].forEach(([v,S,w])=>this.box(w-S+.2,.07,.2,m,(S+w)/2,0,v,{cast:!1})),this.box(.2,.07,e.z1-n.z0,m,n.x1,0,(n.z0+e.z1)/2,{cast:!1});let g=(v,S)=>{let w=this.foliage.grass(v,[],120,S);w.position.y=a+.03,this.group.add(w)};g({x0:h+1.05,x1:n.x1-.1,z0:n.z0+.1,z1:e.z1-.1},21),g({x0:-h+.1,x1:h+1.05,z0:n.z0+.1,z1:-u-1.05},22);let b=ci(51),y=this.cut;this.cut=null;for(let v=0;v<Math.round(o/.8);v++)this.bush(v%4===0?"flower":v%2?"hedge":"olive",-h+.5+v*.8,n.z0+.55,.28+b()*.22,v,a);for(let v=0;v<Math.round((e.z1-n.z0)/.85);v++)this.bush(v%3===0?"white":v%2?"olive":"hedge",n.x1-.55,n.z0+.8+v*.85,.26+b()*.2,v,a);for(let v=0;v<4;v++)this.rock(v,h+1.6+b()*.9,a,u-.5-v*1.1,.2+b()*.14,v);this.cut=y}add(e,t,i,n,r,{cast:a=!0,recv:o=!0,rx:l=0,ry:c=0,rz:h=0,parent:u=null}={}){let d=new ce(e,t);return d.position.set(i,n,r),d.rotation.set(l,c,h),d.castShadow=a,d.receiveShadow=o,t.transparent?(d.userData.noAO=!0,d.castShadow=!1):d.userData.merge=!0,(u||this.group).add(d),d}box(e,t,i,n,r,a,o,l){return this.add(new lt(e,t,i),n,r,a,o,l)}soft(e,t,i,n,r,a,o,l={}){return this.add(new dh(e,t,i,3,Math.min(.07,t*.45,e*.45,i*.45)),n,r,a,o,l)}cyl(e,t,i,n,r,a,o,l){return this.add(new ri(e,t,i,20),n,r,a,o,l)}sub(e,t,i,n=0){let r=new Ke;return r.position.set(e,t,i),r.rotation.y=n,this.group.add(r),r}glow(e,t,i,n){let r=this.mat("glow-"+e,{color:"#fff6e6",emissive:t,emissiveIntensity:i,roughness:.6});return this.glows.some(a=>a.m===r)||this.glows.push({m:r,day:i,night:n}),r}common(){return{white:this.mat("white",{color:"#f1eee8",roughness:.82}),cream:this.mat("cream",{color:"#e8e0cf",roughness:.95}),teal:this.mat("teal",{color:"#1aa7a4",roughness:.95}),coral:this.mat("coral",{color:"#b5246a",roughness:.95}),grey:this.mat("grey",{color:"#8d8c88",roughness:.95}),dark:this.mat("dark",{color:"#2c3136",roughness:.5,metalness:.55}),chrome:this.mat("chrome",{color:"#cfd4d8",roughness:.22,metalness:1}),glass:this.mat("glass",{color:"#bfe0ea",roughness:.03,metalness:.3,transparent:!0,opacity:.16,envMapIntensity:2,depthWrite:!1,side:Xe}),curtain:this.mat("curtain",{color:"#fbf8f1",roughness:1,transparent:!0,opacity:.78,side:Xe}),wood:this.tinted("furnwood","deck","#9a6a41",1.4),lightwood:this.tinted("furnwood2","deck","#c29a6c",1.4),stone:this.tinted("walls","stone","#b9ab95",2.2),stucco:this.mat("stucco",{color:"#e9e2d4",roughness:.96})}}lounger(e,t,i,n){if(this.blocked(e,t,1))return;let r=this.common(),a=this.sub(e,0,t,i),o={parent:a};this.soft(.74,.09,1.95,r.lightwood,0,.26,0,o),[[-.3,.82],[.3,.82],[-.3,-.82],[.3,-.82]].forEach(([l,c])=>this.box(.06,.24,.07,r.lightwood,l,.12,c,o)),this.soft(.68,.13,1.3,r.cream,0,.37,.3,o),this.soft(.68,.13,.78,r.cream,0,.55,-.66,{parent:a,rx:.55}),this.soft(.46,.14,.26,r.white,0,.72,-.86,{parent:a,rx:.55}),n&&this.soft(.72,.035,.55,r[n],0,.45,.5,o)}parasol(e,t){if(this.blocked(e,t,.8))return;let i=this.common();this.cyl(.035,.035,2.4,i.chrome,e,1.2,t),this.cyl(.02,.05,.1,i.chrome,e,2.61,t),this.cyl(.28,.32,.07,i.dark,e,.035,t);let n=this.mat("canopy",{color:"#f4efe4",roughness:.92,side:Xe});this.add(new Na(1.35,.38,8,1,!0),n,e,2.38,t),this.add(new ri(1.35,1.35,.13,8,1,!0),n,e,2.13,t)}sideTable(e,t){if(this.blocked(e,t))return;let i=this.common();this.cyl(.24,.24,.03,i.lightwood,e,.46,t),this.cyl(.03,.03,.45,i.dark,e,.23,t),this.cyl(.15,.17,.02,i.dark,e,.01,t);let n=this.mat("juice",{color:"#ff9a2e",roughness:.25,transparent:!0,opacity:.88});this.cyl(.032,.026,.12,n,e-.07,.535,t+.03),this.cyl(.032,.026,.12,n,e+.08,.535,t-.05)}pouf(e,t,i,n=.3){if(this.blocked(e,t,n))return null;let r=this.common(),a=this.geo("pouf",()=>{let l=[[0,0],[.86,0],[1,.14],[1.05,.55],[.96,1],[.72,1.18],[0,1.22]].map(([c,h])=>new se(c,h));return new Ha(l,28)}),o=this.add(a,r[i],e,0,t);return o.scale.set(n,n*.95,n),o}lanternCube(e,t,i=.42,n=0){if(this.blocked(e,t,i))return;if(!this.mats.lattice){let a=document.createElement("canvas");a.width=a.height=128;let o=a.getContext("2d");o.fillStyle="#f2efe8",o.fillRect(0,0,128,128),o.globalCompositeOperation="destination-out";for(let c=0;c<4;c++)for(let h=0;h<4;h++)o.save(),o.translate(16+c*32,16+h*32),o.rotate(Math.PI/4),o.fillRect(-9,-9,18,18),o.restore();for(let c=1;c<4;c++)for(let h=1;h<4;h++)o.beginPath(),o.arc(c*32,h*32,6,0,7),o.fill();let l=new si(a);l.colorSpace=et,this.mats.lattice=new ht({map:l,alphaTest:.5,roughness:.7,side:Xe}),this.mats.lattice.userData.shared=!0}let r=this.box(i,i*1.15,i,this.mats.lattice,e,n+i*.575,t,{ry:.4});r.userData.noAO=!0,this.cyl(i*.17,i*.17,i*.5,this.glow("candle","#ffb15e",.15,3.2),e,n+i*.3,t,{cast:!1})}farol(e,t,i=2.1,n=0){if(this.blocked(e,t))return;this.model("farol",e,n,t,e*3,i)&&this.add(this.geo("flamebulb",()=>new ms(.018,8,6)),this.glow("farol","#ff9c3a",0,9),e,n+.11*i,t,{cast:!1})}pot(e,t,i=3.4,n=0){this.blocked(e,t)||this.model("maceta",e,n,t,e*2,i)}planter(e,t,i,n){if(this.blocked(e,t,.4))return;let r=this.common();this.cyl(.33,.25,.6,r.stucco,e,.3,t);let a=this.foliage.bush(i,.42,n%3);a.position.set(e,.28,t),this.group.add(a)}tree(e,t,i,n,r=0,a=0){let o=this.foliage.tree(e,r%3);return o.position.set(t,a,i),o.scale.setScalar(n),o.rotation.y=t*1.7+i,this.group.add(o),o}palm(e,t,i,n){let r=this.foliage.palm(i,n%3);r.position.set(e,0,t),r.rotation.y=e+t*2,this.group.add(r)}bush(e,t,i,n,r=0,a=0){if(a>-.6&&this.blocked(t,i,n))return;let o=this.foliage.bush(e,n,r%3);o.position.set(t,a-n*.18,i),this.group.add(o)}hedge(e,t,i,n,r=0,a=1){let o=this.foliage.hedge(i,n,.75,a);o.position.set(e,0,t),o.rotation.y=r,this.group.add(o)}flowerBed(e,t,i,n=0,r=1){let a=ci(r),o=Math.cos(n),l=Math.sin(n),c=Math.round(i/.38);for(let h=0;h<c;h++){let u=(h/c-.5)*i,d=(a()-.5)*.3,f=a()<.4?"flower":a()<.5?"white":"hedge";this.bush(f,e+o*u+l*d,t-l*u+o*d,.2+a()*.14,h)}}bollard(e,t){if(this.blocked(e,t,.1))return;let i=this.common();this.cyl(.035,.035,.34,i.dark,e,.17,t),this.cyl(.05,.05,.05,this.glow("bollard","#ffd9a0",0,5),e,.36,t,{cast:!1}),this.cyl(.075,.075,.02,i.dark,e,.4,t)}flame(e,t,i,n){if(this.blocked(e,i,.3))return;if(!this.mats.flame){let a=document.createElement("canvas");a.width=128,a.height=192;let o=a.getContext("2d"),l=o.createRadialGradient(64,150,4,64,130,90);l.addColorStop(0,"rgba(255,248,200,1)"),l.addColorStop(.3,"rgba(255,180,50,0.95)"),l.addColorStop(.7,"rgba(240,80,10,0.55)"),l.addColorStop(1,"rgba(200,40,0,0)"),o.fillStyle=l,o.beginPath(),o.moveTo(64,6),o.bezierCurveTo(88,60,118,100,106,146),o.bezierCurveTo(96,188,32,188,22,146),o.bezierCurveTo(10,100,48,74,64,6),o.fill();let c=new si(a);c.colorSpace=et,this.mats.flame=new Ht({map:c,transparent:!0,depthWrite:!1,blending:Zn,side:Xe,color:new oe(2.4,2.1,1.8)}),this.mats.flame.userData.shared=!0}let r=this.sub(e,t,i);for(let a=0;a<3;a++){let o=new ce(this.geo("flameplane",()=>new Ut(1,1.5).translate(0,.75,0)),this.mats.flame);o.rotation.y=a*Math.PI/3,o.userData.noAO=!0,r.add(o)}r.scale.setScalar(n),r.userData.base=n,this.flames.push(r)}fireTable(e,t,i){if(this.blocked(e,t,.8))return;let n=this.common(),r=this.sub(e,0,t,i),a={parent:r};this.box(.46,.08,1.35,n.white,0,.04,0,a),this.box(.46,.06,1.35,n.white,0,.74,0,a),this.box(.46,.7,.08,n.white,0,.39,.635,a),this.box(.46,.7,.08,n.white,0,.39,-.635,a),this.box(.3,.2,.9,n.dark,0,.18,0,a),this.box(.012,.32,1.19,n.glass,.2,.43,0,a);let o=new C;[-.3,0,.3].forEach(l=>{o.set(0,0,l).applyAxisAngle(new C(0,1,0),i),this.flame(e+o.x,.28,t+o.z,.2)})}sofaSet(e,t,i,n=!0){if(this.blocked(e,t,1.4))return;let r=this.common();if(n){let g=this.box(2.9,.015,2.3,this.mat("rug",{color:"#9a8d7a",roughness:1}),e,.008,t,{ry:i,cast:!1});g.receiveShadow=!0}let a=(g,b)=>{let y=new C(g,0,b).applyAxisAngle(new C(0,1,0),i);return[e+y.x,t+y.z]},[o,l]=a(0,-.62);this.model("sofa",o,.015,l,i,1.15)||this.soft(2.1,.45,.85,r.cream,o,.26,l,{ry:i});let[c,h]=a(-.62,-.62);this.soft(.38,.34,.14,r.teal,c,.6,h,{ry:i});let[u,d]=a(.62,-.62);this.soft(.38,.34,.14,r.coral,u,.6,d,{ry:i});let[f,p]=a(0,.35);this.soft(1.05,.06,.62,r.lightwood,f,.34,p,{ry:i}),this.box(.9,.3,.48,r.dark,f,.16,p,{ry:i}),this.lanternCube(f,p,.17,.37);let[x,m]=a(1.15,.45);this.pouf(x,m,"coral",.28)}daybed(e,t,i){let n=this.common(),r=this.sub(e,0,t,i),a={parent:r};[[-1.05,-.85],[1.05,-.85],[-1.05,.85],[1.05,.85]].forEach(([o,l])=>this.box(.09,2.15,.09,n.white,o,1.075,l,a)),[-.85,.85].forEach(o=>this.box(2.2,.09,.09,n.white,0,2.17,o,a));for(let o=0;o<11;o++)this.box(.09,.04,1.8,n.white,-1+o*.2,2.24,0,a);this.soft(2.1,.28,1.7,n.white,0,.2,0,a),this.soft(1.98,.17,1.58,n.cream,0,.42,0,a),[-.45,.45].forEach((o,l)=>this.soft(.62,.36,.2,n[l?"teal":"white"],o,.66,-.62,{parent:r,rx:-.2})),this.soft(.6,.04,1.62,n.teal,.68,.53,0,a),[-1.05,1.05].forEach(o=>{let l=new Ut(.5,2,24,12),c=l.attributes.position;for(let h=0;h<c.count;h++){let u=c.getX(h),d=c.getY(h),f=.45+.55*Math.min(1,Math.abs(d+.2)*1.1);c.setXYZ(h,u*f,d,Math.sin(u*38)*.035)}l.computeVertexNormals(),this.add(l,n.curtain,o,1.12,-.86,{parent:r})})}pergola(e,t,i,n,r,a,{flowers:o=!1,curtains:l=!1,lights:c=!0}={}){let h=this.common(),u=this.sub(e,0,t,a),d={parent:u};[[-i/2,-n/2],[i/2,-n/2],[-i/2,n/2],[i/2,n/2]].forEach(([m,g])=>this.box(.13,r,.13,h.wood,m,r/2,g,d)),[-n/2,n/2].forEach(m=>this.box(i+.35,.16,.09,h.wood,0,r+.02,m,d));let f=Math.round(i/.28);for(let m=0;m<=f;m++)this.box(.07,.1,n+.4,h.wood,-i/2+m*i/f,r+.15,0,d);l&&[[-i/2,n/2],[i/2,n/2],[-i/2,-n/2]].forEach(([m,g])=>{let b=new Ut(.46,r-.15,20,10),y=b.attributes.position;for(let v=0;v<y.count;v++){let S=y.getX(v),w=y.getY(v),T=.4+.6*Math.min(1,Math.abs(w+.15));y.setXYZ(v,S*T,w,Math.sin(S*42)*.04)}b.computeVertexNormals(),this.add(b,h.curtain,m,(r-.15)/2+.05,g+.1,d)});let p=new C,x=new C(0,1,0);if(o)for(let m=0;m<22;m++){let g=ci(900+m);p.set((g()-.5)*i,0,g()<.6?-n/2+g()*.4:(g()-.5)*n).applyAxisAngle(x,a),this.bush(g()<.75?"flower":"hedge",e+p.x,t+p.z,.22+g()*.16,m,r+.05)}if(c){let m=this.glow("string","#ffcf86",.05,6),g=this.geo("bulb",()=>new ms(.028,8,6));for(let b=0;b<=14;b++){let y=b/14;p.set(-i/2+y*i,r-.12-Math.sin(y*Math.PI)*.18,n/2).applyAxisAngle(x,a),this.add(g,m,e+p.x,p.y,t+p.z,{cast:!1})}}}dining(e,t,i){this.model("comedor",e,0,t,i,1.15)||this.cyl(.45,.45,.05,this.common().lightwood,e,.72,t)}rail(e,t,i,n){let r=this.common(),a=Math.hypot(i-e,n-t),o=Math.atan2(-(n-t),i-e),l=Math.max(1,Math.round(a/1.6));for(let c=0;c<l;c++){let h=(c+.5)/l;this.box(a/l-.05,.95,.018,r.glass,e+(i-e)*h,.55,t+(n-t)*h,{ry:o})}for(let c=0;c<=l;c++){let h=c/l;this.box(.045,1.06,.045,r.chrome,e+(i-e)*h,.53,t+(n-t)*h,{ry:o})}this.box(a,.035,.06,r.chrome,(e+i)/2,1.07,(t+n)/2,{ry:o})}lawn(e){let i=this.assets.tex.grassDiff?this.tinted("lawn","grass","#4f6e2c",2.6,{envMapIntensity:.5}):this.mat("lawn:ph",{color:"#4f6e2c",roughness:1,side:Xe}),n=this.cut,r=n?[[e.x0,e.z0],[n.x0,e.z0],[n.x0,n.z0],[n.x1,n.z0],[n.x1,e.z1],[e.x0,e.z1]]:[[e.x0,e.z0],[e.x1,e.z0],[e.x1,e.z1],[e.x0,e.z1]];if(this.add(Rn([[-170,-170],[170,-170],[170,170],[-170,170]],[r],-.03),i,0,0,0,{cast:!1}),n)return;let a=this.common(),o=e.x1-e.x0,l=e.z1-e.z0,c=(e.x0+e.x1)/2,h=(e.z0+e.z1)/2;[[o+.1,.05,c,e.z0-.025],[o+.1,.05,c,e.z1+.025],[.05,l,e.x0-.025,h],[.05,l,e.x1+.025,h]].forEach(([u,d,f,p])=>this.box(u,.06,d,a.dark,f,-.03,p,{cast:!1}))}grass(e,t,i){this.group.add(this.foliage.grass(e,this.cut?[...t,this.cut]:t,i))}casa(e){let t=this.common(),i=(e.x0+e.x1)/2,n=(e.z0+e.z1)/2,r=e.z0-2.6;this.lawn(e),this.grass({x0:e.x0-7.5,x1:e.x1+7.5,z0:r+.2,z1:e.z1+8},[e],190);let a=this.tinted("slab","stone","#cfc8ba",1.8);for(let o=0;o<3;o++)this.blocked(i+1.2,e.z0-.45-o*.8)||this.soft(1.7,.05,.55,a,i+1.2,.02,e.z0-.45-o*.8,{cast:!1});this.villa(e,r),this.daybed(e.x0-2,n-.6,Math.PI/2-.25),this.sofaSet(e.x1+2.1,e.z0+.9,-Math.PI/4),this.fireTable(e.x0+.55,e.z1-1.15,.25),this.lanternCube(e.x1-1.05,e.z1-.55,.46),this.lanternCube(e.x1-.45,e.z1-1.15,.34),this.pouf(e.x1-.75,e.z0+2.3,"coral",.34),this.pot(e.x0+.55,e.z0+.55,4.2),this.pot(e.x1-.55,e.z0+.55,3.6),this.lounger(e.x0+2.6,e.z1-.85,1.75,"teal"),this.sideTable(e.x0+4.1,e.z1-.75),this.planter(e.x1+.7,e.z1-.4,"flower",4),this.farol(e.x0+1.1,e.z0+.5,2.3),this.farol(e.x1-.5,e.z1-2,2),this.hedge(e.x0-7.8,n-1,e.z1-r+12,1.7,Math.PI/2,2),this.hedge(e.x1+8.2,n-1,e.z1-r+12,1.7,Math.PI/2,3),this.hedge(e.x0-12,r-6.5,12,1.9,0,4),this.hedge(e.x1+12,r-6.5,12,1.9,0,5),this.flowerBed(e.x0-7.1,n-1,e.z1-r+8,Math.PI/2,3),this.flowerBed(e.x1+7.5,n-1,e.z1-r+8,Math.PI/2,7),this.tree("olive",e.x0-4.6,e.z0-.4,.9,0),this.tree("oak",e.x0-10.5,e.z0-1,1.35,1),this.tree("oak",e.x0-11,n+4,1.15,2),this.tree("oak",e.x1+11,e.z0,1.3,0),this.tree("oak",e.x1+12,n+5,1.5,1),this.tree("oak",e.x0-13,r-11,1.8,2),this.tree("oak",e.x1+13,r-10,1.7,0),this.tree("cypress",e.x0-8.6,r-4,1.25,0),this.tree("cypress",e.x0-9.6,r-4.6,1.05,1),this.palm(e.x0-3.6,r+.6,1.1,0),this.palm(e.x1+4.8,r+.9,1.25,1),[0,1,2,3].forEach(o=>this.bollard(e.x0-.45,e.z0+.4+o*((e.z1-e.z0-.8)/3))),[0,1,2].forEach(o=>this.bollard(e.x1+.45,n+o*((e.z1-n-.4)/2))),this.lights[0].position.set(e.x0+.9,.7,e.z1-1.15),this.lights[1].position.set(i-2.5,2.7,r+.9),this.lights[2].position.set(i+3.5,2.7,r+.9)}villa(e,t){let i=this.common(),n=e.x1-e.x0+4.5,r=(e.x0+e.x1)/2,a=3.1,o=5.2,l=this.mat("innerwall",{color:"#d9cdb8",roughness:.95,emissive:"#ffbf78",emissiveIntensity:0});this.glows.some(M=>M.m===l)||this.glows.push({m:l,day:.03,night:.55});let c=this.mat("window",{color:"#9fc4d4",roughness:.02,metalness:.5,transparent:!0,opacity:.26,envMapIntensity:2.4,depthWrite:!1}),h=r-n/2,u=r+n/2,d=n*.68,f=u-d-.35;this.box(n,a,.2,i.white,r,a/2,t-o),this.box(.25,a,o,i.white,h+.12,a/2,t-o/2),this.box(.25,a,o,i.white,u-.12,a/2,t-o/2),this.box(f-h,a,.2,i.white,(h+f)/2,a/2,t-.1),this.box(u-(f+d),a,.2,i.white,(u+f+d)/2,a/2,t-.1),this.box(n,.34,o+.1,i.white,r,a+.17,t-o/2),this.box(d,a,.05,l,f+d/2,a/2,t-3.3,{cast:!1}),this.box(d,.05,3.3,this.tinted("floorin","deck","#b08a62",1.6),f+d/2,.03,t-1.65,{cast:!1}),this.soft(2.4,.5,.9,i.cream,f+d*.28,.3,t-2.2),this.soft(2.4,.4,.22,i.cream,f+d*.28,.68,t-2.62),this.soft(.9,.07,.55,i.dark,f+d*.28,.32,t-1.2),this.soft(1.9,.07,.9,i.lightwood,f+d*.74,.75,t-1.9),this.box(.08,.72,.6,i.dark,f+d*.74-.75,.37,t-1.9),this.box(.08,.72,.6,i.dark,f+d*.74+.75,.37,t-1.9),[-.6,0,.6].forEach(M=>{[-.75,.75].forEach(A=>{this.soft(.4,.07,.42,i.cream,f+d*.74+M,.47,t-1.9+A),this.soft(.4,.45,.06,i.cream,f+d*.74+M,.72,t-1.9+A+Math.sign(A)*.2)})});let p=this.glow("lamp","#ffd49a",.5,5);[-.5,.5].forEach(M=>{this.cyl(.008,.008,.9,i.dark,f+d*.74+M,a-.45,t-1.9,{cast:!1}),this.cyl(.09,.17,.14,p,f+d*.74+M,a-.96,t-1.9,{cast:!1})}),this.box(1.3,.8,.03,this.mat("art",{color:"#2e5d70",roughness:.6}),f+d*.28,1.8,t-3.26,{cast:!1});let x=5,m=d/x;for(let M=0;M<x;M++)this.add(new Ut(m-.04,a-.12),c,f+m*(M+.5),(a-.12)/2+.06,t-.08-M%2*.05,{cast:!1});for(let M=0;M<=x;M++)this.box(.05,a,.07,i.dark,f+m*M,a/2,t-.08);this.box(d,.08,.12,i.dark,f+d/2,a-.04,t-.08),this.box(d,.06,.12,i.dark,f+d/2,.03,t-.08);let g=Math.max(3,Math.floor((f-h-.5)/.13));for(let M=0;M<g;M++)this.box(.07,a-.1,.07,i.wood,h+.3+M*.13,a/2,t+.03,{cast:!1});this.box(n+.5,.22,1.5,i.white,r,a+.23,t+.65),this.box(n+.4,.03,1.4,i.lightwood,r,a+.105,t+.65,{cast:!1});let b=this.glow("down","#ffdcae",.1,7);for(let M=0;M<8;M++)this.cyl(.055,.055,.015,b,h+.6+M*((n-1.2)/7),a+.085,t+.9,{cast:!1});let y=n*.66,v=u-y/2-.2,S=2.75,w=a+.34;this.box(y,S,o-1.1,i.white,v,w+S/2,t-(o-1.1)/2-.75),this.box(y+.4,.2,o-.4,i.white,v,w+S+.1,t-o/2-.2),this.box(y+.42,.05,o-.38,i.dark,v,w+S+.22,t-o/2-.2);let T=3,_=(y-.8)/T;for(let M=0;M<T;M++){let A=v-y/2+.4+_*(M+.5),P=t-.74;this.box(_-.22,2.2,.05,l,A,w+1.2,P-.02,{cast:!1}),this.add(new Ut(_-.28,2.14),c,A,w+1.2,P+.05,{cast:!1}),[-1,0,1].forEach(I=>this.box(.045,2.22,.06,i.dark,A+I*(_-.24)/2,w+1.2,P+.04)),this.box(_-.18,.06,.08,i.dark,A,w+2.31,P+.04),this.soft(.3,1.9,.07,i.cream,A-(_-.6)/2,w+1.1,P+.015,{cast:!1})}this.box(y,1,.015,i.glass,v,w+.52,t+.1),this.box(y,.04,.05,i.chrome,v,w+1.04,t+.1);for(let M=0;M<4;M++)this.planter(h+.7+M*1.05,t+.75,M%2?"olive":"hedge",M);this.dining(u-1.3,t+.9,Math.PI/2)}mar(e,t,i){let n=this.common(),r=(e.z0+e.z1)/2;this.sea=f0(this.skyU,_h),this.group.add(this.sea);let a=(g,b,y,v,S,w)=>{let T=new lt(g,b,y),_=this.add(T,n.stone,v,S,w);_.updateMatrixWorld(),wi(T,_.matrixWorld)},o=t.x1-t.x0,l=t.z1-t.z0;a(.5,3.4,l,t.x0-.1,-1.72,(t.z0+t.z1)/2),this.box(.3,.1,l,n.dark,t.x0-.02,-.04,(t.z0+t.z1)/2),this.rail(t.x0+.1,t.z1-12,t.x0+.1,t.z0+.1);let c=ci(77),h=(g,b,y,v)=>{for(let S=0;S<4;S++){let w=1.5+c()*1.4+S*.35,T=.6+S*1.5+c()*1.2;this.rock(c()*6|0,g+y*T+(c()-.5)*2,-4.4-S*2.3-c(),b+v*T+(c()-.5)*2,w,c()*6)}};for(let g=t.z0;g<t.z0+26;g+=3.1)h(t.x0,g,-1,0);if(i){let g=i.pool,b=sa(i.shape,g.maxX-g.minX,g.maxZ-g.minZ),y=g.minX-(this.wrap||0),v=y-t.x0;a(v,3.4,.5,t.x0+v/2-.02,-1.72,t.z0-.1),this.rail(t.x0+.1,t.z0+.1,y-.15,t.z0+.1),a(.4,3.4,-g.minZ-1-t.z0,y-.2,-1.72,(t.z0+g.minZ-1)/2),a(.4,3.4,t.z1-g.maxZ,g.maxX-.2,-1.72,(t.z1+g.maxZ)/2),this.rail(g.maxX-.08,g.maxZ+.9,g.maxX-.08,g.maxZ+14),a(g.maxX-g.minX+1,1.9,.5,(g.minX+g.maxX+1)/2,-2.7,g.minZ-.75),a(.5,1.9,b.zEnd-g.minZ+.9,g.maxX+.74,-2.7,(b.zEnd+g.minZ-.9)/2),a(1.4,4.6,.5,g.maxX+.3,-4,b.zEnd-.2),this.rock(2,g.maxX+.4,-5.4,g.maxZ+.6,2.1,1.3);for(let S=g.minX;S<g.maxX+1;S+=2.6)h(S,g.minZ-1.4,0,-1);for(let S=g.minZ;S<t.z0+30;S+=2.8)h(g.maxX+(S>g.maxZ?.2:1.4),S,1,0)}else{a(o+.3,3.4,.5,(t.x0+t.x1)/2,-1.72,t.z0-.1),this.box(o+.45,.1,.3,n.dark,(t.x0+t.x1)/2,-.04,t.z0-.02),this.rail(t.x0+.1,t.z0+.1,t.x0+30,t.z0+.1);for(let g=t.x0;g<t.x0+34;g+=3.1)h(g,t.z0,0,-1)}this.tree("pine",t.x0-3.2,r-1.5,1.35,0,-4.4),this.tree("pine",t.x0-4.4,r+4.5,1.15,1,-4.2),this.tree("pine",t.x0-2.6,t.z0-3.4,1.3,2,-4.7),i||this.tree("pine",e.x1+6,t.z0-4.2,1.4,1,-4.6);for(let g=0;g<16;g++)this.bush(g%3?"hedge":"olive",t.x0-1-c()*2.4,t.z0+c()*14,.7+c()*.5,g,-3.6);for(let g=0;g<16;g++){let b=t.x0+c()*24,y=t.z0-1-c()*2.4,v=.7+c()*.5;(!i||b<i.pool.minX-1)&&this.bush(g%3?"hedge":"olive",b,y,v,g,-3.6)}let u=-34,d=-50;for(let g=0;g<26;g++){let b=c()*6.28,y=Math.sqrt(c())*11;this.rock(g,u+Math.cos(b)*y*1.5,_h-.6+(1-y/11)*3.4,d+Math.sin(b)*y*.8,1.7+c()*2.2*(1-y/14),c()*6)}for(let g=0;g<9;g++)this.tree("pine",u-7+c()*14,d-3+c()*6,.6+c()*.4,g,_h+2.6+c()*1.2);let f=this.mat("headland",{vertexColors:!0,roughness:1}),p=this.geo("headland",()=>{let g=new Vn(1,28),b=g.attributes.position,y=new C,v=[],S=(P,I,N)=>Math.sin(P*7+I*3)*Math.cos(N*6-P*2)*.5+Math.sin(I*13+P*11+N*5)*.3+Math.sin(N*29-I*17)*Math.cos(P*31)*.2,w=Uo("#8a7862"),T=Uo("#5a4d3e"),_=Uo("#1c3019"),M=Uo("#3c5228"),A=new oe;for(let P=0;P<b.count;P++){y.fromBufferAttribute(b,P);let I=S(y.x,y.y,y.z),N=S(y.z*3.1,y.x*3.1,y.y*3.1),L=y.y+I*.22>.2;L?A.copy(_).lerp(M,Math.min(1,Math.max(0,N+.5))):A.copy(T).lerp(w,Math.min(1,Math.max(0,N+.55))),v.push(A.r,A.g,A.b),y.multiplyScalar(1+.16*I+.045*N+(L?.02:0)),b.setXYZ(P,y.x,y.y,y.z)}return g.setAttribute("color",new pe(v,3)),g.computeVertexNormals(),g});if([[130,-230,70,20,36,0],[185,-190,66,30,40,2],[80,-280,46,13,24,4],[-260,-150,70,18,34,1],[-215,-185,42,11,22,3]].forEach(([g,b,y,v,S,w])=>{let T=this.add(p,f,g,_h-2,b,{cast:!1,recv:!1,ry:w});T.scale.set(y,v,S),T.userData.noAO=!0}),i){let g=i.pool,b=g.minX-3.7;this.pergola(b,0,3,2.8,2.5,0,{flowers:!0,curtains:!0}),this.sofaSet(b,.15,Math.PI/2,!1),this.planter(g.minX-.6,g.minZ-1.9,"flower",5),this.planter(g.minX-1.5,g.minZ-2,"olive",3),this.pot(t.x0+.7,g.minZ-2,4.2),this.farol(g.minX-.5,g.maxZ+.5,2.4),this.farol(b+1.7,-1.7,2.2),this.lanternCube(g.minX-.9,g.maxZ+1.1,.42),this.pouf(g.minX-1.6,g.maxZ+2,"teal",.34),this.lights[0].position.set(g.minX-.5,.8,g.maxZ+.5),this.lights[1].position.set(b,2.1,0),this.lights[2].position.set(g.maxX-1,1.2,g.maxZ+2.5);return}let x=e.x1+2,m=e.z0-.4;this.pergola(x,m,3.2,2.8,2.5,0,{flowers:!0,curtains:!0}),this.dining(x-.5,m,0),this.dining(x+.65,m,Math.PI),this.sofaSet(e.x1+2.3,r+1.4,-Math.PI/2),this.lounger(e.x0+.9,e.z1-.9,2.5,"teal"),this.lounger(e.x0+2.4,e.z1+.1,2.35,null),this.sideTable(e.x0+3.5,e.z1+.55),this.sofaSet(e.x0-.2,e.z1+2.6,2.3),this.pouf(e.x1-1.9,e.z1+.5,"teal",.36),this.pouf(e.x1+1.5,e.z1-3,"cream",.34),this.planter(e.x1+1,e.z1+.4,"flower",5),this.planter(e.x1+1.9,e.z1-.3,"olive",3),this.lanternCube(e.x1-.55,e.z1-.5,.46),this.lanternCube(e.x1+.1,e.z1-.1,.34),this.farol(e.x0+.35,e.z0-1.2,2.6),this.farol(e.x1-.6,e.z0-1,2.2),this.farol(e.x0-.7,r,2.2),this.pot(e.x0-.8,e.z0-1.4,4.4),this.pot(e.x1-.1,e.z0-1.5,3.8),this.planter(e.x1+4.3,e.z0-1.4,"olive",1),this.planter(e.x1+4.4,r-.6,"flower",2),this.tree("olive",e.x1+6.2,r+.5,.85,1),this.lights[0].position.set(e.x0+.3,.8,e.z0-1.1),this.lights[1].position.set(x,2.1,m),this.lights[2].position.set(e.x1+2.2,1.4,r+1.4)}jardin(e){let t=this.common(),i=(e.x0+e.x1)/2,n=(e.z0+e.z1)/2,r=e.z0-6.4;this.lawn(e),this.grass({x0:e.x0-7.5,x1:e.x1+8,z0:r+.7,z1:e.z1+8},[e],190);let a=e.x1-e.x0+22;this.box(a,2.3,.35,t.stucco,i,1.15,r-.5),this.box(a+.1,.1,.46,t.stone,i,2.35,r-.5),this.hedge(i,r,a-2,1.15,0,2),this.hedge(e.x0-8,n-1,e.z1-r+12,1.9,Math.PI/2,3),this.hedge(e.x1+9,n-1,e.z1-r+12,1.9,Math.PI/2,4);for(let p=0;p<11;p++)this.tree("cypress",i-a/2+1.5+p*((a-3)/10),r-1.7-p%2*.5,.95+p%3*.12,p);this.flowerBed(i,r+.65,a-5,0,5),this.flowerBed(e.x0-7.2,n-1,e.z1-r+6,Math.PI/2,9);let o=i-1.2,l=e.z0-3.3,c=new lt(4.2,.1,3.2),h=this.add(c,this.tinted("pfloor","deck","#a5754a",1.7),o,.02,l,{cast:!1});h.updateMatrixWorld(),wi(c,h.matrixWorld),this.pergola(o,l,3.9,2.9,2.55,0,{}),this.sofaSet(o,l+.15,0,!1);let u=this.tinted("slab","stone","#cfc8ba",1.8);for(let p=0;p<2;p++)this.blocked(o+.5,e.z0-.4-p*.75)||this.soft(1.5,.05,.55,u,o+.5,.02,e.z0-.4-p*.75,{cast:!1});for(let p=0;p<6;p++)this.blocked(e.x1+.7+p*.62,n)||this.soft(.75,.05,.62,u,e.x1+.7+p*.62,.02,n+Math.sin(p)*.18,{cast:!1,ry:p*.2});let d=e.x1+4.8,f=n+.2;this.add(new Vi(2.3,40),this.tinted("gravel","stone","#b7ab98",1.1),d,.012,f,{rx:-Math.PI/2,cast:!1}),this.model("fogata",d,0,f,0,1.05)||this.cyl(.75,.75,.32,t.stone,d,.16,f),this.flame(d,.24,f,.5),this.pouf(d-1.45,f+.55,"cream",.36),this.pouf(d+1.3,f-.8,"teal",.36),this.pouf(d+.5,f+1.5,"coral",.34);for(let p=0;p<9;p++)this.rock(p,e.x0-2.6-p%3*.5,0,e.z0+.4+p*.62,.22+p%4*.08,p);for(let p=0;p<10;p++)this.bush(p%4===0?"white":p%2?"olive":"hedge",e.x0-3.4-p%2*.5,e.z0+.1+p*.58,.26+p%3*.08,p);this.tree("olive",e.x0-4.4,e.z0-1.6,1.05,0),this.tree("olive",e.x1+4.2,e.z0-3.2,.95,2),this.tree("oak",e.x0-10.8,n-3,1.5,1),this.tree("oak",e.x1+12,e.z0-1,1.55,0),this.tree("oak",e.x0-11,n+5,1.25,2),this.tree("oak",i+9,r-4,1.9,2),this.tree("oak",i-10,r-4.5,2,0),this.palm(e.x1+2.6,r+1.6,1.15,2),this.palm(e.x0-5.6,r+1.4,.95,0),this.fireTable(e.x0+.55,e.z1-1.15,.25),this.lounger(e.x0+2.8,e.z1-.85,1.7,"teal"),this.sideTable(e.x0+4.3,e.z1-.75),this.pouf(e.x1-.8,e.z0+2.2,"coral",.32),this.lanternCube(e.x1-1,e.z1-.55,.46),this.pot(e.x0+.5,e.z0+.5,4.2),this.pot(e.x1-.5,e.z0+.5,3.8),this.farol(e.x0+1.1,e.z0+.45,2.2),this.farol(e.x1-.5,n+1.4,2.2),this.farol(o-1.7,l+1.4,2.4,.07),[0,1,2,3].forEach(p=>this.bollard(e.x0-.45,e.z0+.4+p*((e.z1-e.z0-.8)/3))),[0,1,2,3].forEach(p=>this.bollard(o-1.2+p*1.1,e.z0-.45)),this.lights[0].position.set(d,.8,f),this.lights[1].position.set(o,2.2,l+.4),this.lights[2].position.set(e.x0+.9,.8,e.z1-1.1)}build({env:e,deck:t,pool:i,loungers:n,infinity:r=!1,depth:a=1.5,shape:o="rect",pit:l=null,wrap:c=0,reach:h=null}){let u=JSON.stringify([e,n,this.version,[r,r||e==="montana"?a:0,o],e==="montana"?l:0,c,h,...[t.x0,t.x1,t.z0,t.z1,i.minX,i.maxX,i.minZ,i.maxZ].map(x=>+x.toFixed(2))]);if(u===this.key)return;this.key=u,this.clear(),this.wrap=c;let d=this.deckRect(e,t,r);this.cut=null;let f=r&&(e==="casa"||e==="jardin"),p=h||i;if(f&&(this.cut={x0:i.minX-c,x1:p.maxX+3.8,z0:p.minZ-3.4,z1:d.z1,deck:{x:i.maxX,z:i.maxZ}}),e==="montana")g0(this,d,{pool:i,infinity:r,depth:a,shape:o,pit:l,wrap:c});else if(e==="mar")this.mar(t,d,r?{pool:i,shape:o}:null);else{let x=r?d:t;e==="jardin"?this.jardin(x):this.casa(x),f&&this.excavate(d,{pool:i,shape:o})}this.cut=null,this.cut=null,n&&this.loungerSet(e==="montana"||r),this.mergeStatic(),this.setTime(this.night,this.sunset)}loungerSet(e){let t=this.group;this.group=this.setRoot,e?([-1.45,0,1.45].forEach((i,n)=>this.lounger(i,0,Math.PI,n===1?"teal":null)),this.sideTable(-.73,.45),this.sideTable(.73,.45)):(this.lounger(-.7,0,Math.PI,"teal"),this.lounger(.7,0,Math.PI,null),this.sideTable(0,.35),this.parasol(1.7,.55)),this.group=t}placeSet(e){this.setRoot.position.set(e.x,0,e.z),this.setRoot.rotation.y=e.ry,this.setRoot.updateMatrixWorld(!0)}mergeStatic(){this.group.updateMatrixWorld(!0);let e=new Map;this.group.traverse(t=>{if(!t.isMesh||!t.userData.merge||t.children.length)return;let i=`${t.material.uuid}:${t.castShadow}:${t.receiveShadow}`;e.has(i)||e.set(i,[]),e.get(i).push(t)}),e.forEach(t=>{if(t.length<2)return;let i=t.map(a=>{let o=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();return Object.keys(o.attributes).forEach(l=>{l!=="position"&&l!=="normal"&&l!=="uv"&&l!=="color"&&o.deleteAttribute(l)}),o.clearGroups(),o.applyMatrix4(a.matrixWorld),o}),n=Qs(i,!1);if(i.forEach(a=>a.dispose()),!n)return;let r=new ce(n,t[0].material);r.castShadow=t[0].castShadow,r.receiveShadow=t[0].receiveShadow,t.forEach(a=>{a.removeFromParent(),a.geometry.userData.shared||a.geometry.dispose()}),this.group.add(r)})}setTime(e,t){this.night=e,this.sunset=t;let i=Math.max(e,t*.55);this.glows.forEach(({m:n,day:r,night:a})=>{n.emissiveIntensity=r+(a-r)*i}),this.lights[0].intensity=11*i,this.lights[1].intensity=9*i,this.lights[2].intensity=9*i,this.flames.forEach(n=>{n.visible=i>.08}),this.mats.window&&(this.mats.window.opacity=.26-.14*i)}tick(e){this.flames.forEach((t,i)=>{let n=t.userData.base*(.88+.12*Math.sin(e*9+i*2.1)+.08*Math.sin(e*23+i));t.scale.set(t.userData.base,n,t.userData.base),t.rotation.y=e*.8+i})}clear(){this.flames=[],this.sea=null;let e=t=>{t.isInstancedMesh&&t.dispose(),t.geometry&&!t.geometry.userData.shared&&t.geometry.dispose(),t.material&&!t.material.userData.shared&&t.material.dispose(),t.children.forEach(e)};this.group.children.forEach(e),this.group.clear(),this.setRoot.children.forEach(e),this.setRoot.clear()}dispose(){this.disposed=!0,this.clear(),Object.values(this.geos).forEach(e=>e.dispose()),Object.values(this.mats).forEach(e=>{e.map&&e.map.dispose(),e.dispose()}),Object.values(this.assets.tex).forEach(e=>e.dispose()),Object.values(this.assets.ibl).forEach(e=>e.dispose()),Object.values(this.assets.models).forEach(e=>e.traverse(t=>{t.isMesh&&(t.geometry.dispose(),t.material.map&&t.material.map.dispose(),t.material.dispose())})),this.foliage.dispose()}};var yt=(s,e,t)=>Math.max(e,Math.min(t,s));function bh(s,e,t){let i=e/2,n=t/2,r=s==="L"?i-Math.max(1.6,e*.3):i,a=s==="L"?n-t*.46:n;return{left:{id:"left",axis:"z",at:-i,lo:-n,hi:n,n:[1,0],cross:e},right:{id:"right",axis:"z",at:i,lo:-n,hi:a,n:[-1,0],cross:e},far:{id:"far",axis:"x",at:-n,lo:-i,hi:i,n:[0,1],cross:t},near:{id:"near",axis:"x",at:n,lo:-i,hi:r,n:[0,-1],cross:t}}}function jt(s,e,t=0){return s.axis==="z"?[s.at+s.n[0]*t,e]:[e,s.at+s.n[1]*t]}function x0(s,e,t,i=s.lo,n=s.hi){let r=Math.max(0,n-i-e);return i+e/2+(yt(t,-1,1)+1)/2*r}function rf(s,e,t,i){let n=null;Object.values(s).forEach(l=>{let c=l.axis==="z"?t:e,h=l.axis==="z"?e:t,u=Math.hypot(h-l.at,c-yt(c,l.lo,l.hi));(!n||u<n.d)&&(n={d:u,s:l,a:c})});let r=i(n.s),a=n.s.hi-n.s.lo-r,o=a>.02?yt((n.a-r/2-n.s.lo)/a,0,1)*2-1:0;return Math.abs(o)>.9?o=Math.sign(o):Math.abs(o)<.08&&(o=0),{s:n.s.id,c:+o.toFixed(3)}}function Mh(s,e,t,{L:i,W:n,infinity:r}={}){let a=null;for(let o=0;o<s.length;o++){let l=s[o],c=s[(o+1)%s.length],h=c[0]-l[0],u=c[1]-l[1],d=Math.hypot(h,u);if(d<1e-4||r&&(Math.abs(l[1]+n/2)<.01&&Math.abs(c[1]+n/2)<.01||Math.abs(l[0]-i/2)<.01&&Math.abs(c[0]-i/2)<.01))continue;let f=d>.9?.45/d:0,p=yt(((e-l[0])*h+(t-l[1])*u)/(d*d),f,1-f),x=l[0]+h*p,m=l[1]+u*p,g=Math.hypot(e-x,t-m);(!a||g<a.d)&&(a={d:g,x,z:m,n:[-u/d,h/d]})}return a}function sf(s,e,t,i,n=i){let r=s.minX-i,a=s.maxX+i,o=s.minZ-n,l=s.maxZ+n;if(e<=r||e>=a||t<=o||t>=l)return[e,t];let c=[e-r,a-e,t-o,l-t],h=c.indexOf(Math.min(...c));return h===0?[r,t]:h===1?[a,t]:h===2?[e,o]:[e,l]}function af(s,e,{builtin:t=!1,gap:i=.06,a:n=1.15,b:r=1.15}={}){let a=n+(t?i:.12),o=r+(t?i:.12),l={x:s.maxX+(t?a:.95+n),z:(s.minZ+s.maxZ)/2},c=e||l,h=yt(c.x,s.minX-n-3.2,s.maxX+n+3.2),u=yt(c.z,s.minZ-r-3.2,s.maxZ+r+3.2);if([h,u]=sf(s,h,u,a,o),t){let d=u>s.minZ-.4&&u<s.maxZ+.4,f=h>s.minX-.4&&h<s.maxX+.4;d&&h>s.maxX&&h-(s.maxX+a)<.8&&(h=s.maxX+a),d&&h<s.minX&&s.minX-a-h<.8&&(h=s.minX-a),f&&u>s.maxZ&&u-(s.maxZ+o)<.8&&(u=s.maxZ+o),f&&u<s.minZ&&s.minZ-o-u<.8&&(u=s.minZ-o)}return{x:+h.toFixed(2),z:+u.toFixed(2)}}function v0(s,e,t,{infinity:i,env:n,blocks:r=[]}){let a=i||n==="montana",o=a?{x:s.minX+2.15,z:s.maxZ+1.9}:{x:(s.minX+s.maxX)/2-(n==="mar"?1.15:1.35),z:s.minZ-1.5},l=t||o,c=yt(l.x,e.x0+1,e.x1-1),h=yt(l.z,e.z0+1,e.z1-1);[c,h]=sf(s,c,h,1.15);let u=a?2:1.6;for(let m of r){let g=m.a+u,b=m.b+1.15;if(Math.abs(c-m.x)>=g||Math.abs(h-m.z)>=b)continue;let y=m.x-g,v=m.x+g;c=yt(Math.abs(c-y)<Math.abs(c-v)&&y>=e.x0+1?y:v,e.x0+1,e.x1-1),[c,h]=sf(s,c,h,1.15)}if(i){let m=s.minX-1.15,g=s.maxZ+1.15;c>m&&h<g&&(c-m<g-h?c=m:h=g),c=Math.min(c,s.maxX-1.3)}let d=yt(c,s.minX,s.maxX)-c,f=yt(h,s.minZ,s.maxZ)-h,p=0,x=0;return Math.abs(f)>=Math.abs(d)?x=Math.sign(f)||-1:p=Math.sign(d),{x:+c.toFixed(2),z:+h.toFixed(2),ry:Math.atan2(-p,-x),triple:a}}function _0(s,e,t){let i=[];Object.values(s).forEach(o=>{let l=[];e.forEach(h=>{h.side.id===o.id?l.push(h.along):h.side.axis!==o.axis&&(o.at>0?h.along[1]>o.at-.4:h.along[0]<o.at+.4)&&l.push(h.side.at<0?[h.side.at,h.side.at+h.depth]:[h.side.at-h.depth,h.side.at])}),l.sort((h,u)=>h[0]-u[0]);let c=o.lo;l.concat([[o.hi,o.hi]]).forEach(([h,u])=>{let d=Math.min(h,o.hi);d-c>.9&&i.push({side:o,lo:c,hi:d,len:d-c}),c=Math.max(c,u)})});let n={far:3,left:2,right:1,near:0};i.sort((o,l)=>Math.abs(l.len-o.len)>.3?l.len-o.len:n[l.side.id]-n[o.side.id]);let r=[],a=t;for(i.forEach((o,l)=>{if(!a)return;let c=l===i.length-1?a:Math.min(a,Math.max(1,Math.floor(o.len/1.7)));for(let h=0;h<c;h++){let[u,d]=jt(o.side,o.lo+o.len*(h+.5)/c);r.push({x:u,z:d,nx:o.side.n[0],nz:o.side.n[1]})}a-=c});r.length<t&&r.length;)r.push(r[r.length-1]);return r}var oa=1,Fo=class{constructor(e){this.r=e,this.size=new se,this.targets={},this.current=null,this.camera=new Wi(-1,1,1,-1,0,1),this.material=new Je({uniforms:{tColor:{value:null},tDepth:{value:null}},depthFunc:br,depthWrite:!0,depthTest:!0,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform sampler2D tColor, tDepth; varying vec2 vUv;
void main(){
  gl_FragColor = texture2D(tColor, vUv);
  gl_FragDepth = texture2D(tDepth, vUv).x;
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`}),this.scene=new Bi;let t=new ce(new Ut(2,2),this.material);t.frustumCulled=!1,this.scene.add(t)}target(e,t){this.r.getDrawingBufferSize(this.size);let i=Math.max(2,Math.round(this.size.x*t)),n=Math.max(2,Math.round(this.size.y*t)),r=this.targets[e];return(!r||r.width!==i||r.height!==n)&&(r&&(r.depthTexture.dispose(),r.dispose()),r=this.targets[e]=new vt(i,n,{type:mt,depthTexture:new Hi(i,n)}),r.isFresh=!1),r}render(e,t,i,n){let r=this.r,a=this.target(i?"low":"high",i?.55:1.35);(n||this.current!==a||!a.isFresh)&&(t.layers.set(0),r.setRenderTarget(a),r.clear(),r.render(e,t),r.setRenderTarget(null),a.isFresh=!0,this.current=a),this.material.uniforms.tColor.value=a.texture,this.material.uniforms.tDepth.value=a.depthTexture,r.autoClear=!1,r.clear(),r.render(this.scene,this.camera),t.layers.set(oa),r.render(e,t),r.autoClear=!0,t.layers.set(0),t.layers.enable(oa)}dispose(){Object.values(this.targets).forEach(e=>{e.depthTexture.dispose(),e.dispose()}),this.targets={},this.current=null,this.material.dispose()}};var Sh=class{constructor(e){this.view=e,this.ray=new Gs,this.ptr=new se,this.box=new ni,this.active=null,this.hover=null,this.helper=new Ja(new ni,new oe("#ffffff")),this.helper.material.depthTest=!1,this.helper.material.transparent=!0,this.helper.material.opacity=.85,this.helper.renderOrder=20,this.helper.visible=!1,this.helper.userData.noAO=!0,e.scene.add(this.helper);let t=e.renderer.domElement;this.onDown=i=>this.down(i),this.onHover=i=>this.moveOver(i),this.onMove=i=>this.move(i),this.onUp=i=>this.up(i),e.host.addEventListener("pointerdown",this.onDown,!0),e.host.addEventListener("pointermove",this.onHover),window.addEventListener("pointermove",this.onMove),window.addEventListener("pointerup",this.onUp),window.addEventListener("pointercancel",this.onUp),this.el=t}aim(e){let t=this.el.getBoundingClientRect();this.ptr.set((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1),this.ray.setFromCamera(this.ptr,this.view.camera)}boxOf(e,t){return this.box.makeEmpty(),e.object.updateMatrixWorld(!0),e.object.traverse(i=>{i.isMesh&&!(e.water||[]).includes(i)&&this.box.expandByObject(i)}),this.box.expandByScalar(t)}pick(e){this.aim(e);let t=new C,i=null;return this.view.draggables().forEach(n=>{if(this.boxOf(n,.1),!this.ray.ray.intersectBox(this.box,t))return;let r=t.distanceTo(this.ray.ray.origin);(!i||n.rank<i.item.rank||n.rank===i.item.rank&&r<i.d)&&(i={item:n,d:r})}),i&&i.item}point(e){let t=new C;return this.ray.ray.intersectPlane(new ai(new C(0,1,0),-e),t)?t:null}show(e){if(!e){this.helper.visible&&(this.helper.visible=!1,this.view.redraw());return}this.helper.box.copy(this.boxOf(e,.06)),this.helper.visible=!0,this.view.cached?this.helper.layers.set(oa):this.helper.layers.set(0)}moveOver(e){if(this.active||e.pointerType==="touch"||e.buttons)return;let t=this.pick(e);this.hover=t?t.id:null,this.el.style.cursor=t?"grab":"",this.show(t)}down(e){if(this.active||e.button!==void 0&&e.button!==0)return;let t=this.pick(e);if(!t)return;let i=this.point(t.y);if(!i)return;let n=this.view;this.active={id:t.id,pointer:e.pointerId,y:t.y,dx:t.anchor[0]-i.x,dz:t.anchor[1]-i.z,x0:e.clientX,y0:e.clientY,moved:!1,value:null,auto:n.controls.autoRotate},n.controls.enabled=!1,n.controls.autoRotate=!1,n.userMoved=!0,n.tween=null,n.dragging=!0,this.el.style.cursor="grabbing",this.show(t),n.onInteract&&n.onInteract(),e.preventDefault()}move(e){let t=this.active;if(!t||e.pointerId!==t.pointer||!t.moved&&Math.hypot(e.clientX-t.x0,e.clientY-t.y0)<4)return;t.moved=!0,this.aim(e);let i=this.point(t.y);if(!i)return;let n=this.view.dragTo(t.id,i.x+t.dx,i.z+t.dz);n&&(t.value=n),this.show(this.view.draggables().find(r=>r.id===t.id))}up(e){let t=this.active;if(!t||e.pointerId!==t.pointer)return;this.active=null;let i=this.view;i.dragging=!1,i.controls.enabled=!0,i.controls.autoRotate=t.auto,this.el.style.cursor="",this.show(null),t.moved&&t.value&&i.onMove&&i.onMove(t.id,t.value)}dispose(){this.view.host.removeEventListener("pointerdown",this.onDown,!0),this.view.host.removeEventListener("pointermove",this.onHover),window.removeEventListener("pointermove",this.onMove),window.removeEventListener("pointerup",this.onUp),window.removeEventListener("pointercancel",this.onUp),this.helper.geometry.dispose(),this.helper.material.dispose()}};function wh(s,e,t,i){let[n,r]=jt(s,e-t/2,0),[a,o]=jt(s,e+t/2,i);return{x0:Math.min(n,a),x1:Math.max(n,a),z0:Math.min(r,o),z1:Math.max(r,o)}}function Yb(s,e,t){let i=wh(s,(s.lo+s.hi)/2,s.hi-s.lo,e),n=t.filter(o=>o.x0<i.x1-.01&&o.x1>i.x0+.01&&o.z0<i.z1-.01&&o.z1>i.z0+.01).map(o=>s.axis==="x"?[o.x0,o.x1]:[o.z0,o.z1]).sort((o,l)=>o[0]-l[0]),r=[],a=s.lo;return n.concat([[s.hi,s.hi]]).forEach(([o,l])=>{let c=Math.min(o,s.hi);c-a>.05&&r.push([a,c]),a=Math.max(a,l)}),r}function Eh(s,e,t,i,n,r,a=0){let o=s[e]?s[e].pool:0,l=[e,...Object.keys(s).filter(c=>c!==e).sort((c,h)=>(s[c].pool!==o)-(s[h].pool!==o))];for(let c of l){let h=s[c];if(!h)continue;let u=i(h),d=Math.min(u.len,h.hi-h.lo-a*2),f=Yb(h,u.depth,r).map(([v,S])=>[Math.max(v,h.lo+a),Math.min(S,h.hi-a)]).filter(([v,S])=>S-v>=n-.001);if(!f.length)continue;let p=x0(h,d,t,h.lo+a,h.hi-a),x=f.filter(([v,S])=>S-v>=d-.001),m=([v,S])=>Math.abs(yt(p,v+d/2,S-d/2)-p),g=x.length?x.sort((v,S)=>m(v)-m(S))[0]:f.sort((v,S)=>S[1]-S[0]-(v[1]-v[0]))[0],b=Math.min(d,g[1]-g[0]),y=yt(p,g[0]+b/2,g[1]-b/2);return{side:h,len:b,center:y,depth:u.depth,info:u,rect:wh(h,y,b,u.depth)}}return null}var tr=.3,of=.24,Ln=tr+of;function Th(s,e,t,i,n){let r=s.length,a=e?r:r-1,o=x=>{let m=s[x],g=s[(x+1)%r],b=g[0]-m[0],y=g[1]-m[1],v=Math.hypot(b,y)||1;return[y/v,-b/v]},l=x=>{let m=[];(e||x>0)&&m.push(o((x-1+r)%r)),(e||x<r-1)&&m.push(o(x%r));let g=m.reduce((S,w)=>S+w[0],0),b=m.reduce((S,w)=>S+w[1],0),y=Math.hypot(g,b)||1;g/=y,b/=y;let v=1/Math.max(.45,g*m[0][0]+b*m[0][1]);return[g*v,b*v]},c=[],h=[],u=[],d=[],f=0;for(let x=0;x<a;x++){let m=(x+1)%r,g=s[x],b=s[m],y=b[0]-g[0],v=b[1]-g[1],S=Math.hypot(y,v);if(S<1e-4)continue;let w=[y/S,v/S],T=l(x),_=l(m),M=c.length/3;[[g,T,t,0],[g,T,i,1],[b,_,t,0],[b,_,i,1]].forEach(([A,P,I,N])=>{let L=A[0]+P[0]*I,U=A[1]+P[1]*I;c.push(L,n,U),u.push(0,1,0),h.push(f+(L-g[0])*w[0]+(U-g[1])*w[1],N)}),d.push(M,M+2,M+1,M+1,M+2,M+3),f+=S}let p=new Ge;return p.setAttribute("position",new pe(c,3)),p.setAttribute("normal",new pe(u,3)),p.setAttribute("uv",new pe(h,2)),p.setIndex(d),p}function y0(s,e,t,i){let n=document.createElement("canvas");n.width=128,n.height=256;let r=n.getContext("2d"),a=l=>{r.fillStyle="#20282c",r.fillRect(0,0,128,256),[0,64].forEach(c=>{r.fillStyle=s,r.fillRect(c+5,6,52,244),l&&r.drawImage(l,c?120:20,4,52,244,c+5,6,52,244),r.fillStyle="rgba(255,255,255,0.28)",r.fillRect(c+5,6,6,244),r.fillStyle="rgba(0,0,0,0.22)",r.fillRect(c+51,6,6,244),r.fillStyle="#1c2327",r.fillRect(c+22,76,18,104)})};a(null);let o=new si(n);if(o.colorSpace=et,o.wrapS=zt,o.anisotropy=e,o.repeat.set(1/.072,1),t){let l=new Image;l.onload=()=>{a(l),o.needsUpdate=!0,i&&i()},l.src=t}return o}function lf(s,e,t,i){let n=s.length,r=[0];for(let _=0;_<n;_++){let M=s[(_+1)%n];r.push(r[_]+Math.hypot(M[0]-s[_][0],M[1]-s[_][1]))}let a=r[n],o=null;for(let _=0;_<n;_++){let M=s[_],A=s[(_+1)%n],P=A[0]-M[0],I=A[1]-M[1],N=P*P+I*I||1,L=Math.max(0,Math.min(1,((e.x-M[0])*P+(e.z-M[1])*I)/N)),U=Math.hypot(e.x-M[0]-P*L,e.z-M[1]-I*L);(!o||U<o.d)&&(o={d:U,s:r[_]+Math.sqrt(N)*L,x:M[0]+P*L,z:M[1]+I*L})}let l=Math.min(t,a/4)/2,c=_=>{_=(_%a+a)%a;let M=0;for(;M<n-1&&r[M+1]<_;)M++;let A=s[M],P=s[(M+1)%n],I=(_-r[M])/(r[M+1]-r[M]||1);return[A[0]+(P[0]-A[0])*I,A[1]+(P[1]-A[1])*I]},h=c(o.s-l),u=c(o.s+l),d=u[0]-h[0],f=u[1]-h[1],p=Math.hypot(d,f)||1,x=[d/p,f/p],m=[x[1],-x[0]],g=[(h[0]+u[0])/2,(h[1]+u[1])/2],b=_=>((_-(o.s+l))%a+a)%a,y=0,v=[];for(let _=0;_<n;_++){let M=b(r[_]);M>.34&&M<a-l*2-.34?v.push({r:M,p:s[_]}):y=Math.max(y,(s[_][0]-g[0])*m[0]+(s[_][1]-g[1])*m[1])}v.sort((_,M)=>_.r-M.r);let S=y+i,w=[h[0]+m[0]*S,h[1]+m[1]*S],T=[u[0]+m[0]*S,u[1]+m[1]*S];return{pts:[u,...v.map(_=>_.p),h,w,T],frame:{mid:g,out:m,width:p,outer:S,anchor:{x:o.x,z:o.z}}}}function b0(s){let e=h=>[...new Set(h.map(u=>Math.round(u*1e3)/1e3))].sort((u,d)=>u-d),t=e(s.flatMap(h=>[h.x0,h.x1])),i=e(s.flatMap(h=>[h.z0,h.z1])),n=(h,u)=>{if(h<0||u<0||h>=t.length-1||u>=i.length-1)return!1;let d=(t[h]+t[h+1])/2,f=(i[u]+i[u+1])/2;return s.some(p=>d>p.x0&&d<p.x1&&f>p.z0&&f<p.z1)},r=new Map,a=(h,u)=>{let d=h.join();r.has(d)||r.set(d,[]),r.get(d).push(u)};for(let h=0;h<t.length-1;h++)for(let u=0;u<i.length-1;u++)n(h,u)&&(n(h,u-1)||a([t[h],i[u]],[t[h+1],i[u]]),n(h+1,u)||a([t[h+1],i[u]],[t[h+1],i[u+1]]),n(h,u+1)||a([t[h+1],i[u+1]],[t[h],i[u+1]]),n(h-1,u)||a([t[h],i[u+1]],[t[h],i[u]]));let o=r.keys().next().value,l=[],c=o;for(let h=0;h<500;h++){let u=r.get(c);if(!u||!u.length)break;let d=u.shift();if(l.push(d),c=d.join(),c===o)break}return l.filter((h,u)=>{let d=l[(u-1+l.length)%l.length],f=l[(u+1)%l.length];return Math.abs((h[0]-d[0])*(f[1]-h[1])-(h[1]-d[1])*(f[0]-h[0]))>1e-6})}var Ah=class extends Bi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new lt;e.deleteAttribute("uv");let t=new ht({side:Kt}),i=new ht,n=new bi(16777215,900,28,2);n.position.set(.418,16.199,.3),this.add(n);let r=new ce(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new an(e,i,6),o=new Ct;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new ce(e,la(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ce(e,la(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ce(e,la(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new ce(e,la(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new ce(e,la(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new ce(e,la(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function la(s){return new Wa({color:0,emissive:16777215,emissiveIntensity:s})}var cf=[{id:"abeto",es:"Abeto n\xF3rdico",en:"Nordic spruce",c:"#dbbb84",seed:11,note:{es:"Clara y de veta fina; la cl\xE1sica.",en:"Light with a fine grain; the classic."}},{id:"aliso",es:"Aliso natural",en:"Natural alder",c:"#c48e5e",seed:12,note:{es:"Tono c\xE1lido y rojizo, muy uniforme.",en:"Warm reddish tone, very even."}},{id:"alamo",es:"\xC1lamo natural",en:"Natural aspen",c:"#e6cf9f",seed:13,note:{es:"Casi sin nudos, no se calienta de m\xE1s al tacto.",en:"Almost knot-free, stays comfortable to touch."}},{id:"alamo-t",es:"\xC1lamo termotratado",en:"Thermo-treated aspen",c:"#8d6139",seed:14,note:{es:"Oscurecida con calor: m\xE1s estable y resistente.",en:"Darkened with heat: more stable and durable."}},{id:"aliso-t",es:"Aliso termotratado",en:"Thermo-treated alder",c:"#7a4d32",seed:15,note:{es:"Tono chocolate profundo.",en:"Deep chocolate tone."}},{id:"magnolia-t",es:"Magnolia termotratada",en:"Thermo-treated magnolia",c:"#6b4a3a",seed:16,note:{es:"Tono gris\xE1ceo-oscuro, aspecto moderno.",en:"Dark greyish tone, modern look."}},{id:"fresno-t",es:"Fresno termotratado",en:"Thermo-treated ash",c:"#5a4132",seed:17,ext:!0,note:{es:"Solo para el exterior: veta marcada y muy durable.",en:"Exterior only: bold grain and very durable."}}];var hf=[{id:"ambar",es:"\xC1mbar",en:"Amber",c:"#ffa94d"},{id:"blanco",es:"Blanco c\xE1lido",en:"Warm white",c:"#ffe2b8"},{id:"azul",es:"Azul",en:"Blue",c:"#4aa3ff"},{id:"violeta",es:"Violeta",en:"Violet",c:"#b078ff"}];var Rh=[{id:"compacta",es:"Compacta",en:"Compact",d:{es:"Para 2 personas, ideal para un ba\xF1o o un rinc\xF3n.",en:"For 2 people, ideal for a bathroom or a corner."},sw:["#dbbb84","#c48e5e","#ffa94d"],s:{width:1.6,depth:1.4,height:2.1,floor:"tiles-boards",layout:"back",tiers:2,door:"door",doorPos:"right",wallWood:"abeto",ceilWood:"abeto",extWood:"abeto",benchWood:"alamo",heater:"wall",infrared:!1,lights:"led",ledColor:"ambar",extras:["bucket","thermo"],assembly:!1,electrical:!1,treatment:!1}},{id:"familiar",es:"Familiar",en:"Family",d:{es:"Bancas en L, puerta con vidrio y estufa de pie.",en:"L-shaped benches, glass-panel door and floor heater."},sw:["#c48e5e","#e6cf9f","#ffe2b8"],s:{width:2.3,depth:2,height:2.2,floor:"tiles-boards",layout:"l-left",tiers:2,door:"door-glass",doorPos:"right",wallWood:"aliso",ceilWood:"aliso",extWood:"alamo-t",benchWood:"alamo",heater:"floor",infrared:!1,lights:"both",ledColor:"ambar",extras:["bucket","thermo","backrest"],assembly:!0,electrical:!1,treatment:!1}},{id:"premium",es:"Premium",en:"Premium",d:{es:"Madera termotratada, frente de vidrio y luz de colores.",en:"Thermo-treated wood, glass front and colored light."},sw:["#6b4a3a","#8d6139","#b078ff"],s:{width:2.8,depth:2.2,height:2.3,floor:"rubber-boards",layout:"u",tiers:2,door:"full-glass",doorPos:"center",wallWood:"magnolia-t",ceilWood:"magnolia-t",extWood:"fresno-t",benchWood:"alamo-t",heater:"floor",infrared:!0,lights:"both",ledColor:"violeta",extras:["bucket","thermo","backrest"],assembly:!0,electrical:!0,treatment:!0}},{id:"infrarrojo",es:"Infrarrojos",en:"Infrared",d:{es:"Calor suave con paneles, sin estufa de piedras.",en:"Gentle heat from panels, no stone heater."},sw:["#e6cf9f","#e6cf9f","#ff7a4d"],s:{width:1.5,depth:1.3,height:2.1,floor:"tiles",layout:"back",tiers:1,door:"door-glass",doorPos:"center",wallWood:"alamo",ceilWood:"alamo",extWood:"alamo",benchWood:"alamo",heater:"none",infrared:!0,lights:"spots",ledColor:"blanco",extras:["thermo"],assembly:!1,electrical:!1,treatment:!1}}],M0=()=>({preset:Rh[1].id,night:!1,...Rh[1].s,extras:[...Rh[1].s.extras]});function uf(s){let e={...M0(),...s||{}};return e.extras=Array.isArray(e.extras)?[...e.extras]:[],e}var Ch=(s,e)=>s.find(t=>t.id===e)||s[0];var jb=(s,e,t)=>Math.max(e,Math.min(t,s));function df(s){let e=s.width,t=s.depth,i=s.height,n=e-2*.09,r=t-2*.09,a=i-.09,o=jb(.6,.4,n*.3),l=.42,c=s.tiers===2,h=c?.9:.5,u=s.layout,d=u==="back"||u==="l-left"||u==="l-right"||u==="u",f=u==="l-left"||u==="u"||u==="sides",p=u==="l-right"||u==="u"||u==="sides",x=[],m=-n/2,g=n/2,b=-r/2,y=Math.max(b+o+.3,r/2-.9),v=d?b+o:b;if(u!=="none"&&(d&&x.push({x0:m,x1:g,z0:b,z1:b+o,top:h,axis:"x",tier:"upper"}),f&&x.push({x0:m,x1:m+o,z0:v,z1:y,top:h,axis:"z",tier:"upper"}),p&&x.push({x0:g-o,x1:g,z0:v,z1:y,top:h,axis:"z",tier:"upper"}),c)){let V=m+(f?o+l:0),Y=g-(p?o+l:0);d&&Y-V>.2&&x.push({x0:V,x1:Y,z0:b+o,z1:b+o+l,top:.45,axis:"x",tier:"lower"}),f&&x.push({x0:m+o,x1:m+o+l,z0:v+(d?l:0),z1:y,top:.45,axis:"z",tier:"lower"}),p&&x.push({x0:g-o-l,x1:g-o,z0:v+(d?l:0),z1:y,top:.45,axis:"z",tier:"lower"})}let S=0;x.filter(V=>V.tier==="upper").forEach(V=>{S+=V.axis==="x"?V.x1-V.x0:V.z1-V.z0}),d&&(f||p)&&(S-=(f?o:0)+(p?o:0));let w=u==="none"?0:Math.max(0,Math.floor(S/.6+.001)),T=.75,_=Math.min(1.9,i-.15),M=.22+T/2,A=s.doorPos==="left"?-(e/2-M):s.doorPos==="right"?e/2-M:0,P=[{kind:"door",x0:A-T/2,x1:A+T/2,h:_}];if(s.door==="door-glass"){let Y=s.doorPos!=="right",G=Y?A+T/2:A-T/2-.6,K=Y?A+T/2+.6:A-T/2;G>-e/2+.08&&K<e/2-.08&&P.push({kind:"glass",x0:G,x1:K,h:_})}else if(s.door==="full-glass"){let V=i-.14;P.length=0,P.push({kind:"glass",x0:-e/2+.05,x1:A-T/2,h:V},{kind:"door",x0:A-T/2,x1:A+T/2,h:_,glass:!0},{kind:"glass",x0:A+T/2,x1:e/2-.05,h:V});for(let Y=P.length-1;Y>=0;Y--)P[Y].kind==="glass"&&P[Y].x1-P[Y].x0<.12&&P.splice(Y,1)}let I=(s.doorPos==="left"?1:-1)*(n/2-.34),N=r/2-.34,L=P.filter(V=>V.kind==="glass"||V.glass).reduce((V,Y)=>V+(Y.x1-Y.x0)*Y.h,0),U=n*r*a,F=Math.max(2,Math.round((U+L*.9)*2)/2);return{W:e,D:t,H:i,iw:n,id:r,ih:a,benches:x,people:w,front:P,hx:I,hz:N,vol:U,glassArea:L,kw:F,bd:o,ld:l,hasBack:d,left:f,right:p}}var Zb=s=>s<.5?2*s*s:1-Math.pow(-2*s+2,2)/2,ca=s=>new oe(s);function Kb(s){let e=s>>>0||1;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}var Ph=class{constructor(e){this.host=e,this.running=!1,this.disposed=!1,this.night=0,this.nightTarget=0,this.cache=new Map,this.view="cutaway",this.userMoved=!1,this.time=0,this.mobile=Math.min(window.innerWidth,window.innerHeight)<700;let t=this.renderer=new Zr({antialias:!0,alpha:!1,powerPreference:"high-performance"});t.setPixelRatio(Math.min(Math.max(window.devicePixelRatio||1,this.mobile?1.25:1.5),2)),t.outputColorSpace=et,t.toneMapping=Kn,t.toneMappingExposure=1,t.shadowMap.enabled=!0,t.shadowMap.type=jn,e.appendChild(t.domElement),t.domElement.setAttribute("aria-label","Vista 3D de la sauna. Arrastra para girar, usa la rueda para acercar."),t.domElement.style.touchAction="none",this.aniso=Math.min(16,t.capabilities.getMaxAnisotropy()),this.scene=new Bi,this.scene.background=ca("#d8d4cc"),this.scene.fog=new Us("#d8d4cc",14,46),this.camera=new kt(36,1,.05,120),this.camera.position.set(5,3.4,5.6),this.controls=new Jr(this.camera,t.domElement),Object.assign(this.controls,{enableDamping:!0,dampingFactor:.07,maxPolarAngle:Math.PI/2-.01,minDistance:.4,maxDistance:16,rotateSpeed:.7,zoomSpeed:.8,panSpeed:.6,autoRotateSpeed:.8}),this.controls.target.set(0,1,0),t.domElement.tabIndex=0,this.controls.listenToKeyEvents(t.domElement),this.controls.addEventListener("start",()=>{this.userMoved=!0,this.tween=null,this.onInteract&&this.onInteract()});let i=new En(t);this.envDay=i.fromScene(new Ah,.04).texture,i.dispose(),this.scene.environment=this.envDay,this.scene.environmentIntensity=.55,this.hemi=new Vs("#fff6e8","#9a948a",.5),this.scene.add(this.hemi),this.key=new bn("#fff3df",2.1),this.key.position.set(4,7,5),this.key.castShadow=!0,this.key.shadow.mapSize.set(2048,2048),this.key.shadow.bias=-4e-4,this.key.shadow.normalBias=.02,this.key.shadow.radius=3;let n=this.key.shadow.camera;n.left=-5,n.right=5,n.top=5,n.bottom=-5,n.near=1,n.far=24,this.scene.add(this.key,this.key.target),this.fill=new bi("#fff1dc",4,9,1.6),this.scene.add(this.fill);let r=xi({kind:"tiles",base:"#cdc7bc",n:2,gap:1.4,vari:.1,seed:3,S:1024},this.aniso);r.map.repeat.set(66,66),r.bumpMap&&r.bumpMap.repeat.set(66,66),this.floorMat=new ht({map:r.map,bumpMap:r.bumpMap,bumpScale:.6,roughness:.55,metalness:0}),this.roomFloor=new ce(new Ut(80,80),this.floorMat),this.roomFloor.rotation.x=-Math.PI/2,this.roomFloor.position.y=-.002,this.roomFloor.receiveShadow=!0,this.scene.add(this.roomFloor),this.cabin=new Ke,this.scene.add(this.cabin),this.parts={},this.applyNight(0),this.resize(),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(e),this.loop=this.loop.bind(this)}woodMat(e,t){let i=`w:${e}:${t||""}`;if(!this.cache.has(i)){let n=Ch(cf,e),r=xi({kind:"wood",base:n.c,seed:n.seed},this.aniso);r.map.repeat.set(1.35,1.35),r.bumpMap&&r.bumpMap.repeat.set(1.35,1.35),this.cache.set(i,new ht({map:r.map,bumpMap:r.bumpMap,bumpScale:.8,roughness:.72,metalness:0,color:t||"#ffffff",envMapIntensity:.6}))}return this.cache.get(i)}std(e,t){return this.cache.has(e)||this.cache.set(e,new ht(t)),this.cache.get(e)}disposeGroup(e){let t=new Set;for(this.cache.forEach(i=>{i&&i.isMaterial&&t.add(i)}),e.traverse(i=>{i.geometry&&i.geometry.dispose(),i.material&&(Array.isArray(i.material)?i.material:[i.material]).forEach(n=>{t.has(n)||n.dispose()}),i.isLight&&i.dispose&&i.dispose()});e.children.length;)e.remove(e.children[0])}box(e,t,i,n,r,a,o,l,c={}){let h=new lt(Math.max(.001,i-t),Math.max(.001,r-n),Math.max(.001,o-a)),u=new ce(h,l);if(u.position.set((t+i)/2,(n+r)/2,(a+o)/2),u.castShadow=c.cast!==!1,u.receiveShadow=c.recv!==!1,u.updateMatrix(),c.uv!==!1&&(wi(h,u.matrix),c.swap)){let d=h.attributes.uv;for(let f=0;f<d.count;f++)d.setXY(f,d.getY(f),d.getX(f));d.needsUpdate=!0}return e.add(u),u}update(e){let{W:t,D:i,H:n}=this.build(e);this.setView(this.view,!this.userMoved&&!this.tween),this.applyNight(this.night);let r=Math.max(t,i,n);this.key.position.set(r*1+2,r*2.2+3,r*1.3+2.5),this.key.target.position.set(0,.8,0);let a=this.key.shadow.camera;a.left=-r*1.6,a.right=r*1.6,a.top=r*1.6,a.bottom=-r*1.6,a.updateProjectionMatrix(),this.fill.position.set(0,n-.35,0),this.fill.distance=r*4}build(e){this.state=e;let t=this.L=df(e),{W:i,D:n,H:r}=t;this.disposeGroup(this.cabin);let a=_=>{let M=new Ke;return M.name=_,this.cabin.add(M),M},o=this.parts={front:a("front"),back:a("back"),left:a("left"),right:a("right"),ceil:a("ceil"),inner:a("inner")},l=this.woodMat((e.ceilWood===e.wallWood,e.wallWood)),c=this.woodMat(e.ceilWood),h=this.woodMat(e.extWood),u=this.woodMat(e.benchWood),d=this.std("dark",{color:"#26282c",roughness:.5,metalness:.5}),f=r-.09,p=.055,x=.035,m=(_,M,A,P,I,N,L,U)=>{U==="z-"?(this.box(_,M,A,P,I,N,N+p,h),this.box(_,M,A,P,I,N+p,L,l)):U==="z+"?(this.box(_,M,A,P,I,L-p,L,h),this.box(_,M,A,P,I,N,L-p,l)):U==="x-"?(this.box(_,M,M+p,P,I,N,L,h),this.box(_,M+p,A,P,I,N,L,l)):(this.box(_,A-p,A,P,I,N,L,h),this.box(_,M,A-p,P,I,N,L,l))};m(o.back,-i/2,i/2,0,f,-n/2,-n/2+.09,"z-"),m(o.left,-i/2,-i/2+.09,0,f,-n/2+.09,n/2-.09,"x-"),m(o.right,i/2-.09,i/2,0,f,-n/2+.09,n/2-.09,"x+"),this.box(o.ceil,-i/2,i/2,f,r-p,-n/2,n/2,c),this.box(o.ceil,-i/2,i/2,r-p,r,-n/2,n/2,h);let g=n/2-.09,b=n/2,y=t.front.slice().sort((_,M)=>_.x0-M.x0),v=-i/2;y.forEach(_=>{_.x0-v>.004&&m(o.front,v,_.x0,0,f,g,b,"z+"),v=_.x1}),i/2-v>.004&&m(o.front,v,i/2,0,f,g,b,"z+");let S=this.std("glass",{color:"#cfe6ea",roughness:.05,metalness:0,transparent:!0,opacity:.2,envMapIntensity:1.6,side:Xe,depthWrite:!1}),w=this.std("frame",{color:"#1f2124",roughness:.45,metalness:.6}),T=this.std("bar",{color:"#b9bcc2",roughness:.25,metalness:.9});return y.forEach(_=>{let M=Math.min(_.h,f);f-M>.004&&m(o.front,_.x0,_.x1,M,f,g,b,"z+");let A=n/2-.045,P=_.x1-_.x0;if(_.kind==="glass"||_.glass){let I=this.box(o.front,_.x0+.02,_.x1-.02,.03,M-.02,A-.006,A+.006,S,{uv:!1,cast:!1});I.renderOrder=3,[[_.x0,_.x0+.03,0,M],[_.x1-.03,_.x1,0,M]].forEach(([N,L,U,F])=>this.box(o.front,N,L,U,F,A-.02,A+.02,w,{uv:!1})),this.box(o.front,_.x0,_.x1,0,.035,A-.02,A+.02,w,{uv:!1}),this.box(o.front,_.x0,_.x1,M-.03,M,A-.02,A+.02,w,{uv:!1})}if(_.kind==="door"){_.glass?([[_.x0,_.x0+.035,0,M],[_.x1-.035,_.x1,0,M]].forEach(([N,L,U,F])=>this.box(o.front,N,L,U,F,A-.025,A+.025,w,{uv:!1})),this.box(o.front,_.x0,_.x1,M-.035,M,A-.025,A+.025,w,{uv:!1}),this.box(o.front,_.x0,_.x1,0,.035,A-.025,A+.025,w,{uv:!1})):(this.box(o.front,_.x0+.01,_.x1-.01,.015,M,n/2-.035,n/2-.005,h),this.box(o.front,_.x0+.01,_.x1-.01,.015,M,n/2-.07,n/2-.035,l));let I=y.indexOf(_)>=0&&this.state.doorPos==="left"?_.x1-.1:this.state.doorPos==="right"?_.x0+.1:_.x1-.1;this.box(o.front,I-.012,I+.012,M*.35,M*.35+.5,n/2+.01,n/2+.035,T,{uv:!1}),this.box(o.front,I-.012,I+.012,M*.35,M*.35+.5,n/2-.1,n/2-.075,T,{uv:!1})}}),this.buildFloor(o.inner,t,e),this.buildBenches(o.inner,t,e,u),this.buildHeater(o.inner,t,e,u,d),this.buildLights(o.inner,t,e),this.buildExtras(o.inner,t,e,u),t}buildFloor(e,t,i){let{iw:n,id:r}=t;if(i.floor==="tiles")return;let a=this.woodMat(i.benchWood,"#e8ddc8");i.floor==="rubber-boards"&&this.box(e,-n/2,n/2,0,.012,-r/2,r/2,this.std("rubber",{color:"#2c2d30",roughness:.95,metalness:0}),{uv:!1,cast:!1}),this.box(e,-n/2+.01,n/2-.01,.012,.04,-r/2+.01,r/2-.01,a,{cast:!1})}buildBenches(e,t,i,n){let r=this.woodMat(i.benchWood,"#9d8d78"),a=["led","both"].includes(i.lights),o=ca(Ch(hf,i.ledColor).c),l="led:"+i.ledColor;this.cache.has(l)||this.cache.set(l,new Ht({color:o,toneMapped:!1})),this.ledMat=this.cache.get(l),this.ledPoints=[],t.benches.forEach(c=>{let u=c.axis==="z";if(this.box(e,c.x0,c.x1,c.top-.04,c.top,c.z0,c.z1,n,{swap:u}),this.box(e,c.x0+.03,c.x1-.03,.04,c.top-.04,c.z0+.03,c.z1-.03,r,{swap:u}),a){if(c.axis==="x")this.box(e,c.x0+.05,c.x1-.05,c.top-.04-.025,c.top-.04-.012,c.z1-.028,c.z1-.005,this.ledMat,{uv:!1,cast:!1,recv:!1});else{let p=c.x1<0||(c.x0+c.x1)/2<0,x=p?c.x1:c.x0;this.box(e,p?x-.028:x+.005,p?x-.005:x+.028,c.top-.04-.025,c.top-.04-.012,c.z0+.05,c.z1-.05,this.ledMat,{uv:!1,cast:!1,recv:!1})}let d=c.axis==="x"?(c.x0+c.x1)/2:(c.x0+c.x1)/2<0?c.x1+.1:c.x0-.1,f=c.axis==="x"?c.z1+.1:(c.z0+c.z1)/2;if(c.tier==="upper"&&this.ledPoints.length<3){let p=new bi(o,0,3.2,1.8);p.position.set(d,c.top-.25,f),e.add(p),this.ledPoints.push(p)}}}),this.hasLed=a}buildHeater(e,t,i,n,r){let{hx:a,hz:o,iw:l,id:c}=t,h=i.heater,u=this.std("heater",{color:"#2a2c30",roughness:.42,metalness:.7,envMapIntensity:1.1}),d=this.std("stone",{color:"#6b6963",roughness:.92,metalness:0});this.fireMat=this.std("fire",{color:"#ff7a2b",emissive:"#ff5a14",emissiveIntensity:.9,roughness:.6});let f=(p,x,m,g,b,y,v)=>{let S=Kb(v),w=new Vn(1,1);for(let T=0;T<y;T++){let _=new ce(w,d),M=.045+S()*.03;_.scale.set(M*(1+S()*.3),M*(.8+S()*.3),M*(1+S()*.3)),_.position.set(p+(S()-.5)*g,x+S()*.07,m+(S()-.5)*b),_.rotation.set(S()*3,S()*3,S()*3),_.castShadow=!0,e.add(_)}};if(h!=="none"){let p=0;if(h==="floor")this.box(e,a-.25,a+.25,.04,.78,o-.2,o+.2,u,{uv:!1}),this.box(e,a-.2,a+.2,.62,.7,o+.19,o+.205,this.fireMat,{uv:!1,cast:!1}),this.box(e,a-.25,a+.25,.78,.82,o-.2,o+.2,r,{uv:!1}),f(a,.86,o,.34,.26,16,5),p=.95;else if(h==="wall")this.box(e,a-.3,a+.3,.3,.8,o-.12,o+.12,u,{uv:!1}),this.box(e,a-.25,a+.25,.4,.46,o+.115,o+.13,this.fireMat,{uv:!1,cast:!1}),this.box(e,a-.3,a+.3,.8,.83,o-.12,o+.12,r,{uv:!1}),f(a,.87,o,.46,.14,12,6),p=.95;else{this.box(e,a-.26,a+.26,.05,.8,o-.26,o+.26,u,{uv:!1}),this.box(e,a-.17,a+.17,.2,.52,o+.255,o+.27,this.fireMat,{uv:!1,cast:!1}),this.box(e,a-.26,a+.26,.8,.84,o-.26,o+.26,r,{uv:!1}),f(a,.88,o,.34,.34,14,7);let x=new ce(new ri(.055,.055,t.H+.45-.84,16),u);x.position.set(a,.84+(t.H+.45-.84)/2,o),x.castShadow=!0,e.add(x),p=.9}if(h!=="wall"){let x=a>0?1:-1,m=a-x*.42,g=o-.42,b=a+x*(l/2-Math.abs(a)+0),y=x*(l/2),v=c/2,S=(w,T,_,M)=>{this.box(e,Math.min(w,T)-.02,Math.max(w,T)+.02,.62,.66,Math.min(_,M)-.02,Math.max(_,M)+.02,n,{cast:!1}),this.box(e,Math.min(w,T)-.02,Math.max(w,T)+.02,.28,.32,Math.min(_,M)-.02,Math.max(_,M)+.02,n,{cast:!1})};S(m,m,g,v-.02),S(m,y-x*.02,g,g),[[m,g],[m,v-.05],[y-x*.05,g]].forEach(([w,T])=>this.box(e,w-.025,w+.025,.04,.7,T-.025,T+.025,n,{cast:!1}))}}if(i.infrared){let p=this.std("ir",{color:"#4a2418",emissive:"#ff3a10",emissiveIntensity:.2,roughness:.6});(l>2.1?[-l*.25,l*.25]:[0]).forEach(m=>{this.box(e,m-.3,m+.3,1,1.7,-c/2+.005,-c/2+.035,p,{uv:!1,cast:!1}),this.box(e,m-.33,m+.33,.97,1,-c/2+.005,-c/2+.045,n,{cast:!1}),this.box(e,m-.33,m+.33,1.7,1.73,-c/2+.005,-c/2+.045,n,{cast:!1})}),this.irOn=!0}else this.irOn=!1}buildLights(e,t,i){let n=["spots","both"].includes(i.lights);if(this.spotLight=null,n){let r=new Ht({color:"#fff0d0",toneMapped:!1});[[-t.iw*.22,-t.id*.2],[t.iw*.22,-t.id*.2],[-t.iw*.22,t.id*.12],[t.iw*.22,t.id*.12]].forEach(([o,l])=>{let c=new ce(new ri(.045,.045,.012,20),r);c.position.set(o,t.H-.098,l),e.add(c)}),this.spotLight=new bi("#ffd9a8",0,7,1.5),this.spotLight.position.set(0,t.H-.3,0),e.add(this.spotLight)}}buildExtras(e,t,i,n){let r=i.extras||[],a=t.benches.filter(o=>o.tier==="upper");if(r.includes("backrest")&&a.forEach(o=>{let l=o.axis==="x"?o.x1-o.x0:o.z1-o.z0,c=new lt(o.axis==="x"?l-.1:.035,.42,o.axis==="x"?.035:l-.1),h=new ce(c,n);h.castShadow=!0;let u=(o.x0+o.x1)/2,d=(o.z0+o.z1)/2;if(o.axis==="x")h.position.set(u,o.top+.3,o.z0+.07),h.rotation.x=-.2;else{let f=u<0;h.position.set(f?o.x0+.07:o.x1-.07,o.top+.3,d),h.rotation.z=f?.2:-.2}e.add(h)}),r.includes("bucket")){let o=this.woodMat("alamo-t"),l=this.std("band",{color:"#8c8f95",roughness:.35,metalness:.9}),c=new Ke,h=new ce(new ri(.13,.11,.24,24),o);h.position.y=.12,h.castShadow=!0,c.add(h),[.05,.19].forEach(f=>{let p=new ce(new ri(.133-(.19-f)*.08,.133-(.19-f)*.08,.018,24),l);p.position.y=f,c.add(p)});let u=new ce(new ri(.012,.012,.42,8),o);u.position.set(.1,.3,0),u.rotation.z=-.5,u.castShadow=!0,c.add(u);let d=a[0];if(d){let f=d.axis==="x"?d.x0+.3:(d.x0+d.x1)/2,p=d.axis==="x"?(d.z0+d.z1)/2:d.z0+.3;c.position.set(f,d.top,p)}else c.position.set(-t.hx*.7,.04,0);e.add(c)}if(r.includes("thermo")){let o=this.woodMat("alamo-t"),l=this.std("face",{color:"#f1ede4",roughness:.6}),c=new Ke,h=new ce(new ri(.085,.085,.03,32),o);h.rotation.x=Math.PI/2,c.add(h);let u=new ce(new ri(.068,.068,.034,32),l);u.rotation.x=Math.PI/2,u.position.z=.002,c.add(u);let d=new ce(new lt(.005,.055,.004),this.std("needle",{color:"#b02a1a",roughness:.5}));d.position.z=.02,d.rotation.z=-.9,d.position.y=.012,c.add(d);let f=(t.hx>0?-1:1)*Math.min(.8,t.iw*.3);c.position.set(f,1.6,-t.id/2+.02),e.add(c)}}setNight(e,t){this.nightTarget=e?1:0,t&&(this.night=this.nightTarget,this.applyNight(this.night))}applyNight(e){let t=ca("#d8d4cc").lerp(ca("#0b0d11"),e);this.scene.background=t,this.scene.fog.color.copy(t),this.key.intensity=2.1*(1-e*.93),this.hemi.intensity=.5*(1-e*.9),this.scene.environmentIntensity=.55*(1-e*.85),this.renderer.toneMappingExposure=1+e*.25,this.floorMat.color.copy(ca("#ffffff").lerp(ca("#2a2a2e"),e*.7));let i=this.state||{},n=i.lights&&i.lights!=="none";this.fill.intensity=3.2*(1-e*.55)*(n?.7:1),this.spotLight&&(this.spotLight.intensity=4.5*(.35+.65*e)),this.ledPoints&&this.ledPoints.forEach(r=>{r.intensity=5*(.4+.6*e)}),this.fireMat&&(this.fireMat.emissiveIntensity=.7+e*.9)}setView(e,t){let i=this.L||{W:2.2,D:2,H:2.2},n=Math.max(i.W,i.D,i.H);this.view=e;let r=this.parts||{},a={cutaway:["front","right","ceil"],top:["ceil"],inside:[],outside:[]}[e]||[];["front","right","ceil","back","left"].forEach(c=>{r[c]&&(r[c].visible=!a.includes(c))});let o,l;if(e==="outside"?(o=[n*.95+1.2,n*.62+1.1,n*1.55+2.2],l=[0,i.H*.45,0]):e==="top"?(o=[.01,n*2.2+3,.01],l=[0,0,0]):e==="inside"?(o=[i.W/2-.22,1.4,i.D/2-.2],l=[-i.W*.2,.95,-i.D/2+.2]):(o=[n*1+1.8,n*1.05+1.2,n*1.35+2.1],l=[0,i.H*.4,0],this.view="cutaway"),this.controls.minDistance=e==="inside"?.15:.6,this.fovBoost=e==="inside"?1.85:1,this.resize(),t){this.camera.position.set(...o),this.controls.target.set(...l),this.controls.update();return}this.userMoved=!0,this.tween={t0:performance.now(),dur:1e3,p0:this.camera.position.clone(),t0v:this.controls.target.clone(),p1:new C(...o),t1:new C(...l)}}resize(){let e=this.host.clientWidth||800,t=this.host.clientHeight||500;this.renderer.setSize(e,t,!1),this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.camera.aspect=e/t,this.camera.fov=(e/t<.9?52:36)*(this.fovBoost||1),this.camera.updateProjectionMatrix()}start(){this.running||this.disposed||(this.running=!0,this.last=performance.now(),requestAnimationFrame(this.loop))}stop(){this.running=!1}loop(e){if(!this.running)return;let t=Math.min(.05,(e-this.last)/1e3);if(this.last=e,this.time+=t,Math.abs(this.night-this.nightTarget)>.001&&(this.night+=Math.sign(this.nightTarget-this.night)*Math.min(Math.abs(this.nightTarget-this.night),t/1),this.applyNight(this.night)),this.tween){let i=Math.min(1,(e-this.tween.t0)/this.tween.dur),n=Zb(i);this.camera.position.lerpVectors(this.tween.p0,this.tween.p1,n),this.controls.target.lerpVectors(this.tween.t0v,this.tween.t1,n),i>=1&&(this.tween=null)}this.controls.update(),this.renderer.render(this.scene,this.camera),this.firstDone||(this.firstDone=!0,this.onFirst&&this.onFirst()),requestAnimationFrame(this.loop)}snapshot(){return this.renderer.render(this.scene,this.camera),this.renderer.domElement}dispose(){this.disposed=!0,this.running=!1,this.ro.disconnect(),this.controls.dispose(),this.disposeGroup(this.cabin),this.renderer.dispose(),this.renderer.domElement.parentNode&&this.renderer.domElement.parentNode.removeChild(this.renderer.domElement)}};function S0(s,e){let t=Object.create(Ph.prototype);t.cache=new Map,t.aniso=e,t.cabin=new Ke,t.build(uf(s));let i=[];return t.cabin.traverse(n=>{n.isLight&&i.push(n)}),i.forEach(n=>n.removeFromParent()),{group:t.cabin}}var Oo=(s,e,t)=>s+(e-s)*t,ts=8,zo=4,Bo=3,ko=3,Ho=2,Jb=s=>s<.5?2*s*s:1-Math.pow(-2*s+2,2)/2,ir=s=>new oe(s),Qb=`
uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vW;
void main(){ vUv = textureMatrix * vec4(position, 1.0); vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,eM=`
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
}`,tM=`
varying vec3 vW; varying vec4 vUv;
uniform float uTime, uNight, uLightAmt, uOpacity, uGlow;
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
  body = mix(body, uLight * 0.95, uGlow);
  vec3 c = mix(body, skyCol(R), fres) + uSunCol * pow(max(dot(R, normalize(uSunDir)), 0.0), 260.0) * 2.0 * (1.0 - uNight*0.75);
  gl_FragColor = vec4(c, clamp(mix(uOpacity*0.8, 0.96, fres), 0.0, 0.98));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,iM="varying vec3 vW; varying vec4 vUv; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; vUv = vec4(0.0); gl_Position = projectionMatrix * viewMatrix * w; }",Ih=class{constructor(e){this.host=e,this.time=0,this.night=0,this.nightTarget=0,this.sunset=0,this.sunsetTarget=0,this.running=!1,this.disposed=!1,this.cache=new Map,this.waterOn=!0,this.lightsOn=!1,this.shift=!1,this.waterY=-.12,this.uni={uTime:{value:0},uCaus:{value:.7},uWY:{value:-.12}},this.lampU={uLampPos:{value:Array.from({length:ts},()=>new C)},uLampDir:{value:Array.from({length:ts},()=>new C(0,0,1))},uLampN:{value:0},uLampAmt:{value:0},uLampColor:{value:new oe(1,.82,.58)}},this.mobile=Math.min(window.innerWidth,window.innerHeight)<700;let t=this.renderer=new Zr({antialias:!0,alpha:!1,powerPreference:"high-performance"}),i=t.getContext().getExtension("WEBGL_debug_renderer_info"),n=i?String(t.getContext().getParameter(i.UNMASKED_RENDERER_WEBGL)):"";this.lite=this.mobile||/Intel(?!.*Arc)|SwiftShader|llvmpipe|Radeon\(TM\) Graphics|Vega \d+ Graphics|Mali|Adreno/i.test(n),t.setPixelRatio(this.pixelRatio()),t.outputColorSpace=et,t.toneMapping=Kn,t.toneMappingExposure=.92,t.shadowMap.enabled=!0,t.shadowMap.type=jn,t.shadowMap.autoUpdate=!1,e.appendChild(t.domElement),t.domElement.setAttribute("aria-label","Vista 3D de la piscina. Arrastra para girar, usa la rueda para acercar."),t.domElement.style.touchAction="none",this.aniso=Math.min(16,t.capabilities.getMaxAnisotropy()),this.maxShadow=Math.min(this.lite?2048:4096,t.capabilities.maxTextureSize),this.scene=new Bi,this.camera=new kt(40,1,.1,500),this.camera.position.set(11,8,12),this.controls=new Jr(this.camera,t.domElement),Object.assign(this.controls,{enableDamping:!0,dampingFactor:.07,maxPolarAngle:Math.PI/2-.02,minDistance:2.5,maxDistance:60,rotateSpeed:.7,zoomSpeed:.8,panSpeed:.6,autoRotateSpeed:.7}),this.controls.target.set(0,-.2,0),this.userMoved=!1,t.domElement.tabIndex=0,this.controls.listenToKeyEvents(t.domElement),this.controls.keyPanSpeed=14,this.controls.addEventListener("start",()=>{this.userMoved=!0,this.tween=null,this.onInteract&&this.onInteract()}),sh.onLoad=()=>{this.disposed||this.dirty()},this.buildSky(),this.buildLights(),this.env=new yh(t,this.skyU,this.uni,this.lite,this.aniso),this.scene.add(this.env.group,this.env.lightRoot,this.env.setRoot),this.poolGroup=new Ke,this.scene.add(this.poolGroup),this.buildEnvMaps(),this.buildComposer(),this.applyTime(),this.env.load(()=>{this.state&&this.update(this.state)},()=>{this.assetsDone=!0,this.onAssets&&this.onAssets()}),this.drag=new Sh(this),this.resize(),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(e),this.loop=this.loop.bind(this)}buildSky(){this.skyU={uDayMap:{value:null},uDuskMap:{value:null},uHasDay:{value:0},uHasDusk:{value:0},uSunset:{value:0},uNight:{value:0},uTime:this.uni.uTime,uSunDir:{value:new C(.55,.55,.45).normalize()},uSunCol:{value:ir("#fff2d0")}},this.spaSky={top:{value:ir("#4d9be6")},hor:{value:ir("#d3e8f6")}},this.scene.add(Qd(this.skyU)),this.scene.fog=new Us("#c3d6e8",55,240)}buildLights(){this.hemi=new Vs("#d6e8ff","#8a8a6a",.35),this.scene.add(this.hemi),this.sun=new bn("#fff0da",3),this.sun.castShadow=!0;let e=this.sun.shadow.camera;e.left=-18,e.right=18,e.top=18,e.bottom=-18,e.near=1,e.far=110,this.sun.shadow.mapSize.set(this.maxShadow,this.maxShadow),this.sun.shadow.bias=-2e-4,this.sun.shadow.normalBias=.025,this.sun.shadow.radius=2.5,this.scene.add(this.sun,this.sun.target),this.moon=new bn("#7da2ff",0),this.moon.position.set(-20,22,10),this.scene.add(this.moon)}buildEnvMaps(){let e=new En(this.renderer),t=i=>{let n=new Bi,r={...this.skyU,uHasDay:{value:0},uHasDusk:{value:0},uNight:{value:i},uSunset:{value:0}};return n.add(Qd(r)),e.fromScene(n,.02,.1,400).texture};this.envDay=t(0),this.envNight=t(.9),e.dispose(),this.scene.environment=this.envDay}pixelRatio(){let e=window.devicePixelRatio||1;return this.lite?Math.min(e,1.25):Math.min(Math.max(e,1.5),2)}buildComposer(){if(this.lite){this.cached=new Fo(this.renderer);return}let e=this.renderer,t=new vt(4,4,{type:mt,samples:4}),i=this.composer=new Zc(e,t);i.addPass(new Kc(this.scene,this.camera));let n=this.ao=new To(this.scene,this.camera,4,4);n.updateGtaoMaterial({radius:.45,distanceExponent:1.4,thickness:.8,scale:1,samples:12,distanceFallOff:1}),n.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:5,rings:2,samples:12}),n.blendIntensity=.8;let r=n._overrideVisibility.bind(n);n._overrideVisibility=()=>{r(),this.scene.traverse(a=>{a.visible&&(a.userData.noAO||a.isReflector||a.isMesh&&a.material&&a.material.transparent)&&(a.visible=!1,n._visibilityCache.push(a))})},i.addPass(n),this.bloom=new Qr(new se(256,256),.15,.5,1.6),i.addPass(this.bloom),i.addPass(new eh)}dirty(){this.changed=!0,this.reflDirty=!0,this.renderer.shadowMap.needsUpdate=!0,this.movedAt=performance.now()}render(e=!1){if(this.cached){let t=this.changed||e;this.changed=!1,this.cached.render(this.scene,this.camera,e,t)}else this.composer?this.composer.render():this.renderer.render(this.scene,this.camera)}markLive(){this.cached&&[this.water,...this.flows||[],...this.env.flames].forEach(e=>{e&&e.traverse(t=>t.layers.set(oa))})}goLite(){this.lite=!0,this.env.mobile=!0,this.env.foliage.mobile=!0,this.env.key=null,this.composer&&(this.composer.dispose(),this.composer=null),this.renderer.setPixelRatio(this.pixelRatio()),this.cached=new Fo(this.renderer),this.resize(),this.state&&this.update(this.state)}setTime(e,t){this.nightTarget=e==="night"?1:0,this.sunsetTarget=e==="dusk"?1:0,t&&(this.night=this.nightTarget,this.sunset=this.sunsetTarget,this.applyTime())}applyTime(){let e=this.night,t=this.sunset,i=(h,u,d)=>new oe(h).lerp(new oe(u),t).lerp(new oe(d),e),n=(h,u,d)=>Oo(Oo(h,u,t),d,e),r=this.env.assets.sun,a=new C(...r?r.day.sun:[.55,.55,.45]).normalize(),o=new C(.77,.24,.63).normalize();this.skyU.uSunDir.value.copy(a).lerp(o,t).normalize(),this.skyU.uSunset.value=t,this.skyU.uNight.value=e,this.skyU.uSunCol.value.copy(i("#fff2d0","#ff9a48","#9fb6ff")),this.spaSky.top.value.copy(i("#4d9be6","#3b4a86","#050a1a")),this.spaSky.hor.value.copy(i("#d3e8f6","#f0a070","#18284a")),this.scene.fog.color.copy(i("#aecbea","#c98d76","#0a1020")),this.sun.color.copy(i("#fff0da","#ffa055","#000000")),this.sun.intensity=n(3,2.3,0),this.sun.position.copy(this.skyU.uSunDir.value).multiplyScalar(45),this.moon.intensity=Oo(0,.45,e),this.hemi.intensity=n(.3,.25,.2),this.hemi.color.copy(i("#d6e8ff","#ffc9a8","#33468a")),this.hemi.groundColor.copy(i("#8a8a6a","#6a4a3a","#0d1426")),this.renderer.toneMappingExposure=n(.9,.95,1.15);let l=this.env.assets.ibl;this.scene.environment=e>.5?this.envNight:(t>.5?l.dusk:l.day)||this.envDay,this.scene.environmentIntensity=n(.85,.55,.35);let c=Math.max(e,t*.55);this.bloom&&(this.bloom.strength=Oo(.12,.5,c),this.bloom.threshold=Oo(2.2,.95,c)),this.env.setTime(e,t),this.waterMat&&(this.waterMat.uniforms.uNight.value=Math.max(e,t*.25)),this.flows&&this.flows.forEach(h=>{var u;h.material.uniforms.uNight.value=Math.max(e,t*.25)*((u=h.userData.nightScale)!=null?u:1)}),this.updateLightsAmount(),this.dirty()}updateLightsAmount(){let e=this.lightsOn?Math.max(this.night,this.sunset*.5):0;this.lightAmt=e,this.waterMat&&(this.waterMat.uniforms.uLightAmt.value=e*.2),(this.spaMats||[]).forEach(t=>{let i=t.userData.light||"pool";t.uniforms.uLightAmt.value=this.spaLightAmt(i,e),t.uniforms.uGlow.value=this.spaGlow(i)}),this.paintLamps()}tex(e,t){return this.cache.has(e)||this.cache.set(e,t()),this.cache.get(e)}matFrom(e,t={}){return e.map.repeat.set(1/e.scale,1/e.scale),e.bumpMap&&e.bumpMap.repeat.set(1/e.scale,1/e.scale),new ht({map:e.map,bumpMap:e.bumpMap||null,bumpScale:.9,roughness:e.rough,metalness:e.metal||0,side:Xe,...t})}interiorMaterial(e){let t=this.matFrom(e,{envMapIntensity:.9}),i=this.uni,n=this.lampU;return t.onBeforeCompile=r=>{r.uniforms.uTime=i.uTime,r.uniforms.uCaus=i.uCaus,r.uniforms.uWY=i.uWY,Object.assign(r.uniforms,n),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWP = (modelMatrix * vec4(transformed, 1.0)).xyz;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; uniform float uTime; uniform float uCaus; uniform float uWY;
uniform vec3 uLampPos[${ts}]; uniform vec3 uLampDir[${ts}]; uniform float uLampN; uniform float uLampAmt; uniform vec3 uLampColor;
// cada l\xE1mpara alumbra en cono hacia adentro, perdiendo fuerza con la distancia
float lampLight(vec3 p, vec3 n){
  float sum = 0.0;
  for (int i = 0; i < ${ts}; i++) {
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
}`)},t.customProgramCacheKey=()=>"interior-lamps",t}partMaterial(e,t){let{type:i,color:n}=Ui(e,t),r=`im:${i.id}:${n.id}`;if(!this.cache.has(r)){let a=this.tex(`f:${i.id}:${n.id}`,()=>yd(i.id,n,this.aniso));this.cache.set(r,this.interiorMaterial(a))}return this.cache.get(r)}disposeGroup(e){let t=new Set;for(this.cache.forEach(i=>{i&&i.isMaterial&&t.add(i)}),e.traverse(i=>{i.geometry&&!i.geometry.userData.shared&&i.geometry.dispose(),i.material&&(Array.isArray(i.material)?i.material:[i.material]).forEach(n=>{!t.has(n)&&!n.userData.shared&&n.dispose()}),i.isReflector&&i.dispose&&i.dispose(),i.isLight&&i.dispose&&i.dispose()});e.children.length;)e.remove(e.children[0])}update(e){this.state=e;let{shape:t,length:i,width:n,depth:r}=e;this.disposeGroup(this.poolGroup);let a=ea(t,i,n);if(this.basePts=a,this.niche=null,a=this.addAnnexes(a,e),e.stairs&&(t==="rounded"||t==="organic")){let ne=Math.max(1,e.stairsSteps||3),ae=(e.pos||{}).stairs,ze=this.basePts.reduce((j,q)=>q[0]<j[0]?q:j),ke=ae&&ae.x!==void 0?ae:{x:ze[0],z:0},We=lf(a,ke,Math.max(.9,e.stairsWidth||1.6),ne*.34);a=We.pts,this.niche=We.frame}this.pts=a;let o=this.bb=xd(a),l=this.partMaterial(e,"floor"),c=this.partMaterial(e,"walls"),h=this.partMaterial(e,"stairs"),u=this.partMaterial(e,"spa"),d=this.poolGroup,f=dn(e),p=!!e.grate,x=this.waterY=p?.008:f?-.03:-.12;this.uni.uWY.value=x;let m=f?Km(a,t,i,n):null,g=this.wrap=f&&e.grate?Ln:0,b=f?m.over:null;if(g){let ne=m.over[0],ae=m.over[m.over.length-1];m.over=[[ne[0]-g,ne[1]],...m.over.slice(1,-1),[ae[0],ae[1]+g]]}this.flows=[],[new ce(Rn(a,null,-r),l),new ce(vd(a,f&&!p?-.034:0,-r),c)].forEach(ne=>{ne.userData.lampSurface=!0,d.add(ne)}),this.items={},this.stairsInfo=null,this.dragging||(this.live=null);let y=ut(Js,e.water),v={name:"AquaWater",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uTime:this.uni.uTime,uNight:{value:this.night},uLightAmt:{value:0},uOpacity:{value:.8},uReflect:{value:.1},uTint:{value:ir(y.shallow)},uDeep:{value:ir(y.deep)},uSunDir:this.skyU.uSunDir,uSunCol:this.skyU.uSunCol,uLight:{value:new oe(1,.82,.58)},uFlow:{value:new se(f?.7:.18,f?-.7:.12)},uHitA:{value:new C},uHitB:{value:new C}},vertexShader:Qb,fragmentShader:eM},S=this.lite?.4:.85,w=a;f&&(w=[...Jm(b,.2),...m.land.slice(1,-1)]);let T=new bo(Bm(w),{color:8947848,textureWidth:Math.round((this.host.clientWidth||900)*S),textureHeight:Math.round((this.host.clientHeight||600)*S),clipBias:.003,shader:v,multisample:this.lite?0:4});T.rotation.x=-Math.PI/2,T.position.y=x,T.renderOrder=5;let _=T.onBeforeRender;T.onBeforeRender=(...ne)=>{if(this.cached&&!this.reflDirty)return;this.reflDirty=!1,this.cached&&T.getReflectionCamera(ne[2]).layers.set(0);let ae=this.env.group.children.filter(ze=>(ze.userData.instanced||this.lite&&ze.isInstancedMesh)&&ze.visible);ae.forEach(ze=>{ze.visible=!1}),_.apply(T,ne),ae.forEach(ze=>{ze.visible=!0})},T.material.transparent=!0,T.material.depthWrite=!1,T.material.side=Xe,Object.assign(T.material.uniforms,{uTime:this.uni.uTime,uSunDir:this.skyU.uSunDir,uSunCol:this.skyU.uSunCol}),this.waterMat=T.material,this.water=T,d.add(T);let M=ut(hn,e.coping);if(M.c&&!f&&!p){let ne=this.tex(`c:${M.id}`,()=>ah({...M,pattern:M.pattern||"plain"},this.aniso)),ae=this.matFrom(ne,{envMapIntensity:.5}),ze=new ce(nh(a,-.03,.3,.05,.05),ae),ke=new ce(nh(a,-.03,-.03,.05,-.05),ae),We=new ce(nh(a,.3,.3,.05,0),ae);[ze,ke,We].forEach(j=>{j.castShadow=!0,j.receiveShadow=!0,d.add(j)})}let A=2.9,P=this.externals(),I=ut(un,e.deck),N=this.env.deckMaterial(I)||this.matFrom(this.tex(`d:${I.id}`,()=>ah(I,this.aniso)),{envMapIntensity:.6}),L=o.minX-A,U=o.maxX+A,F=o.minZ-A,V=o.maxZ+A;P.forEach(ne=>{let ae=Math.max(ne.a,ne.b)+1.6;L=Math.min(L,ne.x-ae),U=Math.max(U,ne.x+ae),F=Math.min(F,ne.z-ae),V=Math.max(V,ne.z+ae)}),this.deckBox={x0:L,x1:U,z0:F,z1:V};let Y=e.env||"casa",G=this.env.deckRect(Y,this.deckBox,f);if(this.deckArgs={o:G,dm:N,pts:a,shape:t,L:i,W:n,infinity:f,land:f?m.land:null},this.deckMesh=null,this.buildDeck(P.filter(ne=>ne.kind==="spa"&&ne.builtin)),f&&this.buildInfinity(m,y,N,this.claddingMaterial(e)),p){let ne=a;f&&(ne=m.land.map(ae=>[...ae]),ne[0][0]+=.2,ne[ne.length-1][1]-=.2),this.buildGrate(y,ne,!f),f&&this.capGrate(ne)}this.spaMats=[],this.parts={floorM:l,wallM:c,stairM:h,spaM:u,wt:y,cp:M,wy:x,infinity:f},this.buildAnnexes(l,c,x),this.buildWallItems(),["cisne","cascada"].forEach(ne=>this.buildItem(ne));for(let ne=0;ne<Ho;ne++)this.buildItem(`sauna:${ne}`);this.poolLights=[],this.placeLamps();let K=Pn.find(ne=>ne.id===e.lights)||Pn[0];this.lightsOn=K.id!=="off",this.shift=K.id==="color",this.setLightColor(K.rgb||[1,.4,.4]);let ie=()=>{let ne=P.filter(q=>q.kind==="spa"&&q.builtin).map(q=>({x0:q.x-q.a+.07,x1:q.x+q.a-.07,z0:q.z-q.b+.07,z1:q.z+q.b-.07})),ae=o,ze=null;f&&this.annexes.length&&(ae=xd(ea(t,i,n)),ze=o,this.annexes.filter(q=>q.side&&(q.side.id==="near"||q.side.id==="left")).forEach(q=>{let[xe,Ue]=jt(q.side,q.along-q.width/2),[be,He]=jt(q.side,q.along+q.width/2,-q.run);ne.push({x0:Math.min(xe,be)-.04,x1:Math.max(xe,be)+.04,z0:Math.min(Ue,He)-.04,z1:Math.max(Ue,He)+.04})}));let ke=ne.length?ne:null;this.env.build({env:Y,deck:this.deckBox,pool:ae,loungers:!!e.loungers,infinity:f,depth:r,shape:t,pit:ke,wrap:g,reach:ze});let[We,j]=Y==="mar"?[170,620]:Y==="montana"?[60,520]:[55,240];this.scene.fog.near=We,this.scene.fog.far=j,this.placeLoungers(),this.applyTime(),this.markLive(),this.dirty()};clearTimeout(this.envTimer),this.env.key?(this.envTimer=setTimeout(()=>{this.disposed||ie()},220),this.applyTime()):ie(),this.setWater(this.waterOn),this.placeLoungers(),this.markLive(),this.dirty(),this.fitInfo={size:Math.max(i,n),L:i,W:n,D:r},this.lastEnv&&this.lastEnv!==Y&&(Y==="montana"||this.lastEnv==="montana")&&(this.tween=null,this.userMoved=!1),f&&this.lastInfinity===!1&&(this.tween=null,this.userMoved=!1),this.lastInfinity=f,this.lastEnv=Y,!this.userMoved&&!this.tween&&this.setView("aerial",!0)}grateStone(){let e=ut(Ss,this.state.grateColor||"petra-beige"),t=`grate:${e.id}`;if(!this.cache.has(t)){let i=rh(e.img,e.c,this.aniso,!0);i.map.repeat.set(1/.45,tr/.45),this.cache.set(t,new ht({map:i.map,roughness:.55,metalness:0,side:Xe,envMapIntensity:.6})),this.cache.set(`${t}:bars`,new ht({map:y0(e.c,this.aniso,e.img,()=>{this.disposed||this.dirty()}),roughness:.6,side:Xe}))}return{stone:this.cache.get(t),bars:this.cache.get(`${t}:bars`)}}buildGrate(e,t,i){let n=this.poolGroup,r=this.grateStone(),a=(l,c)=>{let h=new ce(l,c);return h.receiveShadow=!0,n.add(h),h};a(Th(t,i,-.004,tr,.004),r.stone),a(Th(t,i,tr,tr+of,.006),r.bars);let o=a(Th(t,i,-.01,tr-.012,.01),ws("film",this.uni,this.night,e.shallow));o.userData.noAO=!0,o.renderOrder=7,o.visible=this.waterOn,this.flows.push(o)}capGrate(e){let{stone:t}=this.grateStone(),i=e[0],n=e[e.length-1],r=(a,o)=>{let l=new Ge;l.setAttribute("position",new pe([a[0],.006,a[1],o[0],.006,o[1],a[0],-.04,a[1],o[0],-.04,o[1]],3)),l.setAttribute("uv",new pe([0,0,Ln,0,0,.05,Ln,.05],2)),l.setIndex([0,2,1,1,2,3]),l.computeVertexNormals(),this.poolGroup.add(new ce(l,t))};r(i,[i[0],i[1]+Ln]),r(n,[n[0]-Ln,n[1]])}haloTexture(){if(!this.cache.has("halo")){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),i=t.createRadialGradient(64,64,4,64,64,64);i.addColorStop(0,"rgba(255,255,255,0.95)"),i.addColorStop(.25,"rgba(255,255,255,0.45)"),i.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=i,t.fillRect(0,0,128,128),this.cache.set("halo",new si(e))}return this.cache.get("halo")}lampFixture(){let e=new Ke,t=new ce(new Va(.095,.135,28),new ht({color:"#c9cfd3",roughness:.3,metalness:.9,side:Xe})),i=new ce(new Vi(.095,28),new Ht({color:"#dfe9ec",side:Xe})),n=new ce(new Ut(.95,.95),new Ht({map:this.haloTexture(),transparent:!0,opacity:0,blending:Zn,depthWrite:!1,side:Xe}));return t.position.z=.012,i.position.z=.011,n.position.z=.016,n.userData.noAO=!0,e.add(t,i,n),this.poolGroup.add(e),{disc:i,halo:n,group:e}}lampBlocks(){let e=this.state;if(!(e.shape==="rect"||e.shape==="L"))return[];let t=this.layouts(),i=[...t.mouths];return t.stairs&&!t.stairs.side.pool&&i.push({side:t.stairs.side,along:[t.stairs.center-t.stairs.sw/2,t.stairs.center+t.stairs.sw/2],depth:t.stairs.tread*t.stairs.n}),t.spas.filter(n=>!n.side.pool).forEach(n=>i.push({side:n.side,along:[n.center-n.size/2,n.center+n.size/2],depth:n.depth})),i}surfaces(){let e=[];return this.poolGroup.traverse(t=>{t.isMesh&&t.userData.lampSurface&&e.push(t)}),e}onSurface(e){let t=new C(e.nx,e.ny||0,e.nz).normalize(),i=new C(e.x,-e.d,e.z).addScaledVector(t,.06);return this.poolGroup.updateMatrixWorld(!0),new Gs(i,t.clone().negate(),0,.12).intersectObjects(this.surfaces(),!1).length>0}surfaceAt(e){this.poolGroup.updateMatrixWorld(!0);let t=e.intersectObjects(this.surfaces(),!1),i=this.bb;for(let n of t){let r=n.point;if(r.y>-.1||r.x<i.minX-.05||r.x>i.maxX+.05||r.z<i.minZ-.05||r.z>i.maxZ+.05)continue;let a=n.face.normal.clone().transformDirection(n.object.matrixWorld);return a.dot(e.ray.direction)>0&&a.negate(),{x:+r.x.toFixed(2),z:+r.z.toFixed(2),d:+(-r.y).toFixed(2),nx:+a.x.toFixed(2),ny:+a.y.toFixed(2),nz:+a.z.toFixed(2)}}return null}riserSpot(e,t){for(let i of this.playaLayouts()){let n=i.side.axis==="z",r=n?e.x:e.z,a=n?e.z:e.x,o=i.side.at+(n?i.side.n[0]:i.side.n[1])*i.depth;if(Math.abs(r-o)>.08||a<i.center-i.len/2||a>i.center+i.len/2)continue;let[l,c]=jt(i.side,a,i.depth+.006);return{x:l,z:c,nx:i.side.n[0],nz:i.side.n[1],d:Math.max(t,.55)}}return null}overShelf(e){for(let t of this.playaLayouts()){let i=t.side.axis==="z",n=i?e.x:e.z,r=i?e.z:e.x;if(Math.abs(n-t.side.at)>.06||r<t.center-t.len/2-.1||r>t.center+t.len/2+.1)continue;let[a,o]=jt(t.side,yt(r,t.center-t.len/2+.18,t.center+t.len/2-.18),t.depth+.006),[,l]=this.lampDepthRange();return{...e,x:a,z:o,nx:t.side.n[0],nz:t.side.n[1],d:Math.min(l,Math.max(e.d,.55))}}return e}lampDepthRange(){return[.15,Math.max(.2,this.state.depth-.14)]}lampList(){let e=this.state,[t,i]=this.lampDepthRange(),n=yt(Math.min(.75,e.depth*.52),t,i),r=this.live&&this.live.lamps||e.lamps;if(r&&r.length)return r.slice(0,ts).map(c=>{var d,f;if(c.nx!==void 0&&this.onSurface(c))return{x:c.x,z:c.z,d:c.d,nx:c.nx,ny:c.ny||0,nz:c.nz};let h=this.riserSpot(c,yt((d=c.d)!=null?d:n,t,i));if(h)return h;let u=Mh(this.pts,c.x,c.z,{});return this.overShelf({x:u.x,z:u.z,nx:u.n[0],nz:u.n[1],d:yt((f=c.d)!=null?f:n,t,i)})});let a=3,o=this.playaLayouts().find(c=>c.len>=1.6&&!c.side.pool&&(c.side.id==="far"||c.side.id==="left"));if(o)return Array.from({length:a},(c,h)=>{let[u,d]=jt(o.side,o.center-o.len/2+o.len*(h+.5)/a,o.depth+.006);return{x:u,z:d,nx:o.side.n[0],nz:o.side.n[1],d:yt(Math.max(n,.6),t,i)}});let l=null;return(e.shape==="rect"||e.shape==="L")&&(l=_0(bh(e.shape,e.length,e.width),this.lampBlocks(),a)),(!l||l.length<a)&&(l=km(this.basePts,a).map(c=>({x:c.x,z:c.z,nx:-c.nx,nz:-c.nz}))),l.slice(0,a).map(c=>this.overShelf({x:c.x,z:c.z,nx:c.nx,nz:c.nz,d:n}))}placeLamps(){if(!this.poolLights||!this.pts)return;let e=this.lampList();for(;this.poolLights.length<e.length;)this.poolLights.push(this.lampFixture());for(;this.poolLights.length>e.length;){let i=this.poolLights.pop();this.poolGroup.remove(i.group),this.disposeGroup(i.group)}let t=this.lampU;e.forEach((i,n)=>{let r=this.poolLights[n],a=new C(i.nx,i.ny||0,i.nz).normalize();r.group.position.set(i.x,-i.d,i.z),r.group.quaternion.setFromUnitVectors(new C(0,0,1),a),r.at=i,t.uLampPos.value[n].set(i.x,-i.d,i.z).addScaledVector(a,.12),t.uLampDir.value[n].set(a.x,a.y-(Math.abs(a.y)<.5?.22:0),a.z).normalize()}),t.uLampN.value=e.length,this.paintLamps()}lampSpot(e,t,i){for(let o of this.playaLayouts()){let l=o.side.axis==="z",c=l?e:t,h=l?t:e,u=(c-o.side.at)*(l?o.side.n[0]:o.side.n[1]);if(u>-.4&&u<o.depth+.5&&h>o.center-o.len/2&&h<o.center+o.len/2){let[d,f]=jt(o.side,yt(h,o.center-o.len/2+.18,o.center+o.len/2-.18),o.depth+.006);return{x:+d.toFixed(2),z:+f.toFixed(2),d:+Math.max(i,.55).toFixed(2)}}}let n=Mh(this.pts,e,t,{}),r=n.x,a=n.z;return i>.34&&this.lampBlocks().forEach(o=>{let l=o.side.axis==="z",c=l?r:a,h=l?a:r;if(Math.abs(c-o.side.at)>.05||h<=o.along[0]-.14||h>=o.along[1]+.14)return;let u=[o.along[0]-.16,o.along[1]+.16].filter(f=>f>o.side.lo+.2&&f<o.side.hi-.2);if(!u.length)return;let d=u.sort((f,p)=>Math.abs(f-h)-Math.abs(p-h))[0];l?a=d:r=d}),{x:+r.toFixed(2),z:+a.toFixed(2),d:+i.toFixed(2)}}paintLamps(){let e=this.lightAmt||0;(this.poolLights||[]).forEach(t=>{t.disc.material.color.set("#c6d3d8").lerp(this.lampTint||new oe("#fff0d0"),Math.min(1,e*1.4)),t.disc.material.toneMapped=e<.05,t.halo.material.color.copy(this.lampU.uLampColor.value),t.halo.material.opacity=e*.8*Math.pow(3/Math.max(3,this.poolLights.length),.35),t.halo.visible=e>.02}),this.lampU.uLampAmt.value=e}showLamp(e){let t=this.draggables().find(i=>i.id===`lamp:${e}`);this.drag.show(t||null),clearTimeout(this.lampTimer),this.lampTimer=setTimeout(()=>{!this.disposed&&!this.drag.active&&this.drag.show(null)},1600)}addAnnexes(e,t){this.annexes=[];let i=this.live&&this.live.annex||t.annex||[];if(!i.length)return e;let{shape:n,length:r,width:a}=t;if(n==="rect"||n==="L")return this.joinStraight(t,i);let o=e;return i.slice(0,Bo).forEach((l,c)=>{let h=l.w||2.4,u=l.l||2.2;if(this.annexes.some(f=>Math.hypot(f.mid[0]-l.x,f.mid[1]-l.z)<(f.width+h)/2+.3))return;let d=lf(o,{x:l.x,z:l.z},h,u);o=d.pts,this.annexes.push({...d.frame,i:c,side:null,run:u,depth:l.depth||.6,divider:l.divider!==!1})}),o}joinStraight(e,t){let{shape:i,length:n,width:r}=e,a=bh(i,n,r),o=n/2,l=r/2,c=r*.46,h=Math.max(1.6,n*.3),u=i==="L"?[{x0:-o,x1:o,z0:-l,z1:l-c},{x0:-o,x1:o-h,z0:l-c,z1:l}]:[{x0:-o,x1:o,z0:-l,z1:l}],d=.7;return e.infinity&&dn(e)&&(a.far.lo+=1.1,a.left.lo+=1.1,a.near.hi-=1.1,a.right.hi-=1.1),t.slice(0,Bo).forEach((p,x)=>{let m=null;Object.values(a).forEach(F=>{let V=F.axis==="x"?p.x:p.z,Y=F.axis==="x"?p.z:p.x,G=Math.hypot(Y-F.at,V-yt(V,F.lo,F.hi));(!m||G<m.d)&&(m={...F,d:G})});let g=m.hi-m.lo,b=p.l||2.2;if(g<1)return;let y=Math.min(p.w||2.4,g);g-y<d&&(y=g);let v=yt(m.axis==="x"?p.x:p.z,m.lo+y/2,m.hi-y/2),S=v-y/2,w=v+y/2;for(let F of this.annexes){if(F.side.id!==m.id)continue;let V=F.along-F.width/2,Y=F.along+F.width/2,G=v<F.along;G&&w>V-d&&(w=V),!G&&S<Y+d&&(S=Y)}S-m.lo<d&&(S=m.lo),m.hi-w<d&&(w=m.hi),y=w-S;let T=(S+w)/2,_=this.annexes.find(F=>F.side.id===m.id&&Math.abs(Math.abs(F.along-T)-(F.width+y)/2)<.02&&Math.abs(F.run-b)<.6);if(_&&(b=_.run),y<1||this.annexes.some(F=>F.side.id===m.id&&Math.abs(F.along-T)<(F.width+y)/2-.02))return;let[M,A]=jt(m,T),[P,I]=jt(m,T-y/2),[N,L]=jt(m,T+y/2,-b),U={x0:Math.min(P,N),x1:Math.max(P,N),z0:Math.min(I,L),z1:Math.max(I,L)};u.push({...U,annex:!0,side:m.id}),this.annexes.push({i:x,side:m,along:T,width:y,run:b,mid:[M,A],out:[-m.n[0],-m.n[1]],outer:b,anchor:{x:M,z:A},depth:p.depth||.6,divider:p.divider!==!1})}),b0(u)}buildAnnexes(e,t,i){let n=this.state.depth;this.annexes.forEach(r=>{let a=new Ke,o=Math.atan2(r.out[0],r.out[1]),l=(d,f,p,x,m,g)=>{let b=new lt(d,f,p),y=new ce(b,x);return y.position.set(r.mid[0]+r.out[0]*m,g,r.mid[1]+r.out[1]*m),y.rotation.y=o,y.receiveShadow=!0,y.userData.lampSurface=!0,y.updateMatrixWorld(),wi(b,y.matrixWorld),a.add(y),y},c=Math.min(r.depth,n),h=r.outer;c<n-.03&&l(r.width-.012,n-c,h-.012,e,h/2,-n+(n-c)/2),r.divider&&l(r.width-.012,i-.01+n,.15,t,.08,(i-.01-n)/2);let u=new ce(new lt(r.width*.8,.1,h*.8),new Ht);u.position.set(r.mid[0]+r.out[0]*h/2,-.15,r.mid[1]+r.out[1]*h/2),u.rotation.y=o,u.visible=!1,a.add(u),this.poolGroup.add(a),this.items[`annex:${r.i}`]={id:`annex:${r.i}`,group:a,flows:[],rank:3,y:-.15,anchor:[r.anchor.x,r.anchor.z]}})}buildItem(e,t){let i=this.state,n=this.items[e];n&&(this.flows=this.flows.filter(c=>!n.flows.includes(c)),this.poolGroup.remove(n.group),this.disposeGroup(n.group),delete this.items[e]);let[r,a]=e.split(":"),o=t||this.posOf(e),l=this["make_"+r](o,+a||0);return l?(l.id=e,l.flows=l.flows||[],this.poolGroup.add(l.group),this.flows.push(...l.flows),this.items[e]=l,l):null}buildWallItems(){for(let e=0;e<ko;e++)this.buildItem(`spa:${e}`);this.buildItem("stairs");for(let e=0;e<zo;e++)this.buildItem(`playa:${e}`)}posOf(e){return this.live&&this.live[e]||(this.state.pos||{})[e]}shelfTop(e,t=this.state.depth){let i=this.waterY,n=t+i-.03;return yt(e||t-.34,Math.min(.2,t-.2),Math.max(.25,n))-t}shelfList(){let e=this.state;if(!e.playa||!(e.shape==="rect"||e.shape==="L"))return[];let t=this.live&&this.live.playas,i=(e.pos||{}).playa||{};return(t||e.playas||[{s:i.s||"near",c:i.c||0,len:e.playaLen>=16?0:e.playaLen,alto:e.playaAlto}]).slice(0,zo)}allSides(){let e=this.state,t=e.depth,i={};return Object.entries(bh(e.shape,e.length,e.width)).forEach(([n,r])=>{i[n]={...r,pool:0,D:t}}),(this.annexes||[]).forEach(n=>{if(!n.side)return;let[r,a]=jt(n.side,n.along-n.width/2),[o,l]=jt(n.side,n.along+n.width/2,-n.run),c=Math.min(r,o),h=Math.max(r,o),u=Math.min(a,l),d=Math.max(a,l),f={far:"near",near:"far",left:"right",right:"left"}[n.side.id],p=n.divider?.17:0,x={far:{axis:"x",at:u,lo:c,hi:h,n:[0,1],cross:d-u},near:{axis:"x",at:d,lo:c,hi:h,n:[0,-1],cross:d-u},left:{axis:"z",at:c,lo:u,hi:d,n:[1,0],cross:h-c},right:{axis:"z",at:h,lo:u,hi:d,n:[-1,0],cross:h-c}};p&&(f==="near"&&(x.left.hi-=p,x.right.hi-=p),f==="far"&&(x.left.lo+=p,x.right.lo+=p),f==="right"&&(x.far.hi-=p,x.near.hi-=p),f==="left"&&(x.far.lo+=p,x.near.lo+=p)),Object.entries(x).forEach(([m,g])=>{if(m===f)return;let b=`a${n.i}:${m}`;i[b]={...g,id:b,pool:n.i+1,D:Math.min(n.depth,t)}})}),i}layouts(){let e=this.state,t={spas:[],stairs:null,playas:[],mouths:[]};if(e.shape==="organic")return t;let i=this.allSides(),n=e.shape!=="rounded",r=[];if((this.annexes||[]).forEach(o=>{if(!o.side)return;let l=i[o.side.id];l&&(t.mouths.push({side:l,along:[o.along-o.width/2,o.along+o.width/2],depth:.5}),r.push(wh(l,o.along,o.width,.5)))}),this.spaList().forEach((o,l)=>{if(this.mountOf(o)!=="inside")return;let c=o.s&&i[o.s]?{s:o.s,c:o.c||0}:{s:["far","left","right"][l]||"far",c:l?-1:1},h=this.spaHalf(o),u=e.shape==="rounded"?Math.min(.9,e.width*.3)*.35:0,d=Eh(i,c.s,c.c,f=>{let p=f.axis==="x";return{len:(p?h.a:h.b)*2,depth:Math.min((p?h.b:h.a)*2,f.cross-.5)}},1.2,r,u);d&&(t.spas.push({i:l,p:o,side:d.side,v:c,size:d.len,depth:d.depth,margin:u,center:d.center,top:this.waterY-.01}),r.push(d.rect))}),!n)return t;let a=this.shelfList().map(o=>{let l=i[o.s]||i.near;return{...o,s:l.id,pool:l.pool,depth:Math.min(1.5,l.cross*.32),top:this.shelfTop(o.alto,l.D)}});if(e.stairs){let o=t.spas[0]||null,l=this.posOf("stairs"),c=a.length?{s:a[0].s,c:e.stairsEnd==="right"?1:-1}:o?{s:o.side.id,c:e.stairsEnd==="right"||o.v.c>0?1:-1}:{s:e.shape==="L"?"left":e.stairsEnd||"left",c:e.stairsPos==="center"?0:e.stairsPos==="end"?1:-1},h=l&&i[l.s]?l:c,u=Math.max(1,e.stairsSteps||3),d=p=>t.spas.find(x=>x.side.id===p.id)||a.find(x=>x.s===p.id)||a.find(x=>x.pool===p.pool)||t.spas.find(x=>x.side.pool===p.pool)||null,f=Eh(i,h.s,h.c,p=>{let x=d(p),m=p.hi-p.lo,g=a.some(y=>y.s===p.id)?m-1.1:m-.05,b=x?Math.min(.5,x.depth/u,(p.cross-.4)/u):Math.min(.34,(p.cross-.4)/u);return{len:Math.max(.8,Math.min(e.stairsWidth||1.6,g)),depth:b*u,tread:b,ref:x}},.8,r);f&&(t.stairs={side:f.side,v:h,sw:f.len,n:u,tread:f.info.tread,shelf:f.info.ref?{top:f.info.ref.top,depth:f.info.ref.depth}:null,center:f.center},r.push(f.rect))}return a.forEach((o,l)=>{let c=Eh(i,o.s,o.c||0,h=>({len:o.len||99,depth:Math.min(1.5,h.cross*.32)}),.6,r);c&&(t.playas.push({i:l,side:c.side,v:o,depth:c.depth,len:c.len,center:c.center,top:o.top}),r.push(c.rect))}),t}stairsLayout(){return this.layouts().stairs}playaLayouts(){return this.layouts().playas}spaInside(e=0){return this.layouts().spas.find(t=>t.i===e)||null}makeNicheStairs(){let e=this.niche,t=this.state,i=t.depth,{stairM:n}=this.parts,r=Math.max(1,t.stairsSteps||3),a=.34,o=Math.min(.28,(i-.2)/r),l=new Ke,c=Math.atan2(e.out[0],e.out[1]);for(let h=1;h<=r;h++){let u=-o*h,d=u+i,f=e.outer-a*(h-1)-a/2-.004,p=new lt(e.width-.012,d,a),x=new ce(p,n);x.position.set(e.mid[0]+e.out[0]*f,-i+d/2,e.mid[1]+e.out[1]*f),x.rotation.y=c,x.castShadow=!0,x.receiveShadow=!0,x.userData.lampSurface=!0,x.updateMatrixWorld(),wi(p,x.matrixWorld),l.add(x)}return this.stairsInfo={width:e.width,steps:r,volume:0},{group:l,rank:1,y:-.2,anchor:[e.anchor.x,e.anchor.z],value:{x:+e.anchor.x.toFixed(2),z:+e.anchor.z.toFixed(2)}}}make_stairs(e){if(this.niche)return this.makeNicheStairs();let t=this.stairsLayout();if(!t)return this.stairsInfo=null,null;let{side:i,v:n,sw:r,n:a,tread:o,center:l,shelf:c}=t,h=i.D,{stairM:u}=this.parts,d=new Ke,f=c?Math.max(.05,(h+c.top)/a):Math.min(.28,(h-.2)/a),p=i.axis==="z",x=c?c.top:-f;for(let m=1;m<=a;m++){let g=x-f*(m-1),b=g+h,[y,v]=jt(i,l,o*(m-1)+o/2+.004),S=new lt(p?o:r-.008,b,p?r-.008:o),w=new ce(S,u);w.position.set(y,-h+b/2,v),w.castShadow=!0,w.receiveShadow=!0,w.userData.lampSurface=!0,w.updateMatrixWorld(),wi(S,w.matrixWorld),d.add(w)}return this.stairsInfo={width:r,steps:a,volume:r*o*(a*(h+x)-f*a*(a-1)/2)},{group:d,rank:1,y:-.2,anchor:jt(i,l,o*a/2),value:n}}make_playa(e,t){let i=this.playaLayouts().find(g=>g.i===t);if(!i)return null;let{side:n,depth:r,len:a,center:o,top:l}=i,c=n.D,h=n.axis==="z",u=l+c;if(u<=.1)return null;let d=new Ke,[f,p]=jt(n,o,r/2+.004),x=new lt(h?r-.006:a-.006,u,h?a-.006:r-.006),m=new ce(x,this.parts.floorM);return m.position.set(f,-c+u/2,p),m.receiveShadow=!0,m.updateMatrixWorld(),wi(x,m.matrixWorld),m.userData.lampSurface=!0,d.add(m),{group:d,rank:2,y:l,anchor:[f,p],value:i.v}}spaList(){let e=this.state;if(!e.spa)return[];let t=this.live&&this.live.spas,i=(e.pos||{}).spa||{};return(t||e.spas||[{shape:e.spaShape,mount:e.spaMount,l:e.spaL,w:e.spaW,...i}]).slice(0,ko)}mountOf(e){return e.mount==="inside"&&this.state.shape==="organic"?"builtin":e.mount||"raised"}spaHalf(e){let t=yt(e.l||2.3,1.6,3.6)/2;return{a:t,b:e.shape==="square"?yt(e.w||2.3,1.6,3.6)/2:t}}saunaList(){return(this.live&&this.live.saunas||this.state.saunas||[]).slice(0,Ho)}externals(){let e=this.state,t=this.bb,i=ut(hn,e.coping),n=[],r=e.grate?Ln+.04:i.c?.3:.06,a=(o,l,c,h,u,d)=>{let f=af(t,h,{builtin:u,gap:r,a:c.a,b:c.b});for(let p=0;p<8;p++){let x=n.find(y=>Math.abs(f.x-y.x)<y.a+c.a+.1&&Math.abs(f.z-y.z)<y.b+c.b+.1);if(!x)break;let m=x.a+c.a+.15-Math.abs(f.x-x.x),g=x.b+c.b+.15-Math.abs(f.z-x.z),b=m<g?{x:f.x+(f.x>=x.x?m:-m),z:f.z}:{x:f.x,z:f.z+(f.z>=x.z?g:-g)};f=af(t,b,{builtin:!1,gap:r,a:c.a,b:c.b}),Math.abs(f.x-x.x)<x.a+c.a+.1&&Math.abs(f.z-x.z)<x.b+c.b+.1&&(f={x:f.x,z:x.z+x.b+c.b+.2})}n.push({kind:o,i:l,a:c.a,b:c.b,x:f.x,z:f.z,builtin:u,...d})};return this.spaList().forEach((o,l)=>{let c=this.mountOf(o);if(c==="inside")return;let h=l===0?void 0:{x:l===1?t.minX-2.6:(t.minX+t.maxX)/2,z:l===1?0:t.minZ-2.6};a("spa",l,this.spaHalf(o),o.x!==void 0?{x:o.x,z:o.z}:h,c==="builtin",{shape:o.shape})}),this.saunaList().forEach((o,l)=>{let c=o.design||{},h=c.width||2.3,u=c.depth||2,d=o.x!==void 0?o.x:t.minX-h/2-1.4-l*.4,f=o.z!==void 0?o.z:t.minZ-u/2+l*(u+.6),p=yt(d,t.minX,t.maxX)-d,x=yt(f,t.minZ,t.maxZ)-f,m=Math.abs(p)>Math.abs(x),g=m?p>=0?Math.PI/2:-Math.PI/2:x>=0?0:Math.PI;a("sauna",l,{a:(m?u:h)/2,b:(m?h:u)/2},{x:d,z:f},!1,{ry:g,design:c})}),n}make_sauna(e,t){let i=this.externals().find(a=>a.kind==="sauna"&&a.i===t);if(!i)return null;let n=S0(i.design,this.aniso),r=new Ke;return r.position.set(i.x,0,i.z),r.rotation.y=i.ry,r.add(n.group),{group:r,rank:0,y:0,anchor:[i.x,i.z],value:{x:+i.x.toFixed(2),z:+i.z.toFixed(2)}}}spaStone(e){let t=this.state,{cp:i}=this.parts,n=ut(un,t.deck),r=e&&e.skin||(e&&this.mountOf(e)==="inside"?"borde":"terraza"),a=r==="terraza"?n:r==="borde"?i.c?i:n:[...hn,...un].find(l=>l.id===r&&l.c)||n,o=`spa:${a.id}`;return this.cache.has(o)||this.cache.set(o,this.matFrom(this.tex(`c:${a.id}`,()=>ah({...a,pattern:a.pattern||"plain"},this.aniso)))),this.cache.get(o)}buildDeck(e){let{o:t,dm:i,pts:n,infinity:r,land:a}=this.deckArgs;this.deckMesh&&(this.poolGroup.remove(this.deckMesh),this.deckMesh.geometry.dispose());let o;if(r)o=Rn(Zm(a,t,this.wrap),null,0);else{let c=[n];(e||[]).forEach(h=>{let u=h.a-.18,d=h.b-.18;c.push(h.shape==="square"?[[h.x-u,h.z-d],[h.x+u,h.z-d],[h.x+u,h.z+d],[h.x-u,h.z+d]]:Array.from({length:56},(f,p)=>{let x=p/56*Math.PI*2;return[h.x+Math.cos(x)*u,h.z+Math.sin(x)*u]}))}),o=Rn([[t.x0,t.z0],[t.x1,t.z0],[t.x1,t.z1],[t.x0,t.z1]],c,0)}let l=new ce(o,i);l.receiveShadow=!0,this.poolGroup.add(l),this.deckMesh=l}spaKit(e,t){let i=(r,a,o=0)=>{let l=new ce(r,a);return l.position.y=o,e.add(l),l.receiveShadow=!0,l},n=(r,a)=>t?[[-r,-a],[r,-a],[r,a],[-r,a]]:Array.from({length:64},(o,l)=>{let c=l/64*Math.PI*2;return[Math.cos(c)*r,Math.sin(c)*r]});return{add:i,wall:(r,a,o,l,c)=>{let h=vd(n(r,a),l,o),u=h.toNonIndexed();h.dispose(),t&&u.computeVertexNormals();let d=i(u,c);return e.updateMatrixWorld(!0),wi(u,d.matrixWorld),d.userData.lampSurface=!0,d},rim:(r,a,o,l,c,h)=>i(Rn(n(r,a),[n(o,l)],c),h),base:(r,a,o,l)=>{let c=i(Rn(n(r,a),null,o),l);return c.userData.lampSurface=!0,c}}}spaLightAmt(e,t){return e==="off"?0:e==="pool"?t*.3:Math.max(this.night,this.sunset*.5)*.3}spaGlow(e){return e==="off"||e==="pool"?0:Math.max(this.night,this.sunset*.5)*.7}spaWaterMaterial(e,t){let{wt:i}=this.parts,n=t&&t.light||"pool",r=Pn.find(l=>l.id===n),a=n==="pool"?this.lampU.uLampColor.value:new oe(...r&&r.rgb?r.rgb:[1,.4,.4]),o=new Je({vertexShader:iM,fragmentShader:tM,transparent:!0,depthWrite:!1,side:Xe,uniforms:{uTime:this.uni.uTime,uNight:{value:Math.max(this.night,this.sunset*.25)},uLightAmt:{value:this.spaLightAmt(n,this.lightAmt||0)},uGlow:{value:this.spaGlow(n)},uOpacity:{value:e},uTint:{value:ir(i.shallow)},uDeep:{value:ir(i.deep)},uSkyTop:this.spaSky.top,uSkyHor:this.spaSky.hor,uSunDir:this.skyU.uSunDir,uSunCol:this.skyU.uSunCol,uLight:{value:a}}});return o.userData.light=n,this.spaMats.push(o),o}spaBubbles(e,t,i,n){let{wt:r}=this.parts;return[[-.36,-.3],[.38,.22],[-.05,.42]].map(([a,o])=>{let l=new ce(new Vi(Math.min(t,i)*.22,24),ws("foam",this.uni,Math.max(this.night,this.sunset*.25)*.15,r.shallow));return l.rotation.x=-Math.PI/2,l.position.set(a*t,n,o*i),l.renderOrder=7,l.userData.noAO=!0,l.visible=this.waterOn,l.userData.nightScale=.15,e.add(l),l})}makeInsideSpa(e){let t=this.state,i=this.spaInside(e),n=i.side.D,{wallM:r,spaM:a,wy:o}=this.parts,l=i.p.shape==="square",c=i.size/2,h=i.depth/2,u=i.side.axis==="x",d=u?c:h,f=u?h:c,[p,x]=jt(i.side,i.center,h+i.margin),m=new Ke;m.position.set(p,0,x);let g=this.spaKit(m,l),b=o-.01,y=Math.max(-n+.06,o-.86),v=Math.min(b-.12,Math.max(y+.2,o-.45)),S=d-.16,w=f-.16,T=S-.32,_=w-.32;g.wall(d,f,-n,b,r),g.rim(d,f,S,w,b,this.spaStone(i.p)),g.wall(S,w,y,b,a),g.rim(S,w,T,_,v,a),g.wall(T,_,y,v,a),g.base(T,_,y,a);let M=this.spaBubbles(m,S,w,o+.012);return{group:m,flows:M,rank:0,y:b,anchor:[p,x],value:i.v}}make_spa(e,t){let i=this.spaList()[t];if(!i)return null;if(this.mountOf(i)==="inside")return this.spaInside(t)?this.makeInsideSpa(t):null;let n=this.externals().find(b=>b.kind==="spa"&&b.i===t);if(!n)return null;let{spaM:r}=this.parts,a=n.builtin,o=i.shape==="square",{a:l,b:c}=n,h=new Ke;h.position.set(n.x,0,n.z);let u=this.spaKit(h,o),d=this.spaStone(i),f=l-.2,p=c-.2,x;if(a){let b=l-.18,y=c-.18,v=b-.36,S=y-.36;u.rim(l,c,b,y,.016,d),u.wall(l,c,0,.016,d),u.wall(b,y,-.86,0,r),u.rim(b,y,v,S,-.46,r),u.wall(v,S,-.86,-.46,r),u.base(v,S,-.86,r),x=-.07}else u.wall(l,c,0,.5,d).castShadow=!0,u.rim(l+.02,c+.02,l-.22,c-.22,.5+.001,d),u.base(f,p,.5-.62,r),u.wall(f,p,.5-.62,.5,r),x=.5-.1;let m=u.add(Rn(o?[[-f,-p],[f,-p],[f,p],[-f,p]]:Array.from({length:64},(b,y)=>{let v=y/64*Math.PI*2;return[Math.cos(v)*f,Math.sin(v)*f]}),null,x),this.spaWaterMaterial(.9,i));m.renderOrder=6,m.visible=this.waterOn;let g=this.spaBubbles(h,f,p,x+.008);return{group:h,flows:[m,...g],rank:0,y:a?0:.5,anchor:[n.x,n.z],value:{x:n.x,z:n.z}}}edgeItem(e,t,i,n,r){let a=this.state;if(!a[e]||!Qn(a))return null;let o=t||i,l=Mh(this.pts,o.x,o.z,{L:a.length,W:a.width,infinity:this.parts.infinity}),c=a.grate?Ln+.14:0,h=t?-((o.x-l.x)*l.n[0]+(o.z-l.z)*l.n[1]):0,u=yt(t&&t.b!==void 0?t.b:h>.05?h:n,Math.max(c,e==="cisne"?.2:0),r);return{...l,back:u}}chrome(){return this.cache.has("chrome")||this.cache.set("chrome",new ht({color:"#dfe3e6",roughness:.16,metalness:1,side:Xe,envMapIntensity:1.4})),this.cache.get("chrome")}make_cisne(e){let t=this.state,i=t.shape==="L"?t.length/2-Math.max(1.6,t.length*.3):t.length/2,n=this.edgeItem("cisne",e,{x:i-.75,z:this.bb.maxZ},t.grate?Ln+.16:.28,1.8);if(this.waterMat&&this.waterMat.uniforms.uHitA.value.set(0,0,0),!n)return null;let{wt:r,wy:a}=this.parts,o=Qm({x:0,z:n.back,reach:n.back+1.04,wy:a,chrome:this.chrome(),uni:this.uni,night:Math.max(this.night,this.sunset*.25),tint:r.shallow});return o.group.position.set(n.x,0,n.z),o.group.rotation.y=Math.atan2(-n.n[0],-n.n[1]),o.flows.forEach(l=>{l.visible=this.waterOn}),this.waterMat.uniforms.uHitA.value.set(n.x+n.n[0]*1.04,n.z+n.n[1]*1.04,1),{group:o.group,flows:o.flows,rank:0,y:0,anchor:[n.x-n.n[0]*n.back,n.z-n.n[1]*n.back],value:{x:+n.x.toFixed(2),z:+n.z.toFixed(2),b:+n.back.toFixed(2)}}}make_cascada(e){let t=this.state,i=t.shape==="organic"?0:this.bb.minZ+Math.min(1.1,t.width*.28),n=this.edgeItem("cascada",e,{x:this.bb.minX,z:i},t.grate?Ln+.14:0,1.4);if(this.waterMat&&this.waterMat.uniforms.uHitB.value.set(0,0,0),!n)return null;let{wt:r,wy:a}=this.parts,o=e0({x:-n.back,z:0,reach:n.back+.56,wy:a,chrome:this.chrome(),uni:this.uni,night:Math.max(this.night,this.sunset*.25),tint:r.shallow});return o.group.position.set(n.x,0,n.z),o.group.rotation.y=Math.atan2(-n.n[1],n.n[0]),o.flows.forEach(l=>{l.visible=this.waterOn}),this.waterMat.uniforms.uHitB.value.set(n.x+n.n[0]*.58,n.z+n.n[1]*.58,.8),{group:o.group,flows:o.flows,rank:0,y:0,anchor:[n.x-n.n[0]*n.back,n.z-n.n[1]*n.back],value:{x:+n.x.toFixed(2),z:+n.z.toFixed(2),b:+n.back.toFixed(2)}}}loungerSpot(e){let t=this.state,i=this.env.deckRect(t.env||"casa",this.deckBox,this.parts.infinity);return v0(this.bb,i,e,{infinity:this.parts.infinity,env:t.env||"casa",blocks:this.externals()})}placeLoungers(e){!this.deckBox||!this.parts||this.env.placeSet(this.loungerSpot(e||(this.state.pos||{}).loungers))}draggables(){let e=Object.values(this.items||{}).map(t=>({id:t.id,object:t.group,water:t.flows,rank:t.rank,y:t.y,anchor:t.anchor}));if((this.poolLights||[]).forEach((t,i)=>{t.at&&e.push({id:`lamp:${i}`,object:t.group,water:[t.halo],rank:0,y:-t.at.d,anchor:[t.at.x,t.at.z]})}),this.state&&this.state.loungers&&this.env.setRoot.children.length){let t=this.env.setRoot;e.push({id:"loungers",object:t,rank:0,y:0,anchor:[t.position.x,t.position.z]})}return e}dragTo(e,t,i){if(e.startsWith("lamp:")){let h=+e.slice(5),u=this.lampList().map(f=>({x:+f.x.toFixed(2),z:+f.z.toFixed(2),d:+f.d.toFixed(2),nx:+f.nx.toFixed(2),ny:+(f.ny||0).toFixed(2),nz:+f.nz.toFixed(2)})),d=this.surfaceAt(this.drag.ray);return!u[h]||!d?null:(u[h]=d,this.live={...this.live||{},lamps:u},this.placeLamps(),this.markLive(),this.dirty(),u)}if(e==="loungers"){let h=this.loungerSpot({x:t,z:i});return this.env.placeSet(h),this.dirty(),{x:h.x,z:h.z}}let n={x:t,z:i},[r,a]=e.split(":"),o=+a||0;if(r==="annex"||e==="stairs"&&this.niche){let h,u;if(r==="annex"){let f=(this.state.annex||[]).map(p=>({...p}));if(!f[o])return null;f[o].x=+t.toFixed(2),f[o].z=+i.toFixed(2),h={annex:f},u=f}else u={x:+t.toFixed(2),z:+i.toFixed(2)},h={pos:{...this.state.pos||{},stairs:u}};let d=performance.now();return d-(this.lastRebuild||0)>110&&(this.lastRebuild=d,this.update({...this.state,...h})),u}let l=this.state;if(r==="spa"||r==="sauna"){let h=(r==="spa"?this.spaList():this.saunaList()).map(d=>({...d}));if(!h[o])return null;let u=r==="spa"&&this.mountOf(h[o])==="inside";if(u){let d=this.allSides(),f=this.spaInside(o);if(!f)return null;Object.assign(h[o],rf(d,t,i,p=>Math.min(f.size,p.hi-p.lo)))}else Object.assign(h[o],{x:+t.toFixed(2),z:+i.toFixed(2)});if(this.live={...this.live||{},[`${r}s`]:h},u)this.buildWallItems(),this.placeLamps();else{let d=this.buildItem(e);d&&r==="spa"&&this.mountOf(h[o])==="builtin"&&(d.group.position.y=.9,this.buildDeck(null)),d&&Object.assign(h[o],d.value),this.env.placeSet(this.loungerSpot((l.pos||{}).loungers))}return this.markLive(),this.dirty(),h}if(r==="playa"||e==="stairs"){let h=this.allSides(),u=this.layouts(),d=r==="playa"?u.playas.find(x=>x.i===o):u.stairs;if(!d)return null;let f=r==="playa"?d.len:d.sw;n=rf(h,t,i,x=>Math.min(f,x.hi-x.lo));let p=n;if(r==="playa"){let x=this.shelfList().map(m=>({...m}));x[o]={...x[o],...n},this.live={...this.live||{},playas:x},p=x}else this.live={...this.live||{},[e]:n};return this.buildWallItems(),this.placeLamps(),this.markLive(),this.dirty(),p}this.live={...this.live||{},[e]:n};let c=this.buildItem(e,n);return this.markLive(),this.dirty(),c&&c.value}redraw(){this.changed=!0}claddingMaterial(e){let{type:t,color:i}=Ui(e,"walls"),n=`om:${t.id}:${i.id}`;if(!this.cache.has(n)){let r=this.tex(`f:${t.id}:${i.id}`,()=>yd(t.id,i,this.aniso));this.cache.set(n,this.matFrom(r,{envMapIntensity:.55}))}return this.cache.get(n)}buildInfinity(e,t,i,n){let r=this.poolGroup,a=e.over,o=new ht({color:"#b6b2a8",roughness:.96,side:Xe}),l=(f,p,x=!0)=>{let m=new ce(f,p);return m.castShadow=x,m.receiveShadow=!0,r.add(m),m};l(vi(a,0,.2,-.034,-.036),n,!1),l(vi(a,.2,.2,-.036,-1.24),n),l(vi(a,.2,.84,-1.24,-1.24),n,!1),l(vi(a,.84,.84,-1.24,-.93),n),l(vi(a,.84,.99,-.93,-.93),n),l(vi(a,.99,.99,-.93,-1.8),o),l(vi(e.land,0,0,0,-.036),i,!1);let[c,h]=a,u=a[a.length-1];[[c,[c[0]-h[0],0]],[u,[0,1]]].forEach(([f],p)=>{let x=new lt(p?.99:.14,.9,p?.14:.99),m=l(x,n);p?m.position.set(f[0]+.5,-1.38,f[1]+.07):m.position.set(f[0]-.07,-1.38,f[1]-.5),m.updateMatrixWorld(),wi(x,m.matrixWorld)}),[[[u[0]+.11,u[1]+.07],[.22,.14]],[[c[0]-.07,c[1]-.11],[.14,.22]]].forEach(([[f,p],[x,m]])=>{let g=new lt(x,1.8,m),b=l(g,n);b.position.set(f,-.904,p),b.updateMatrixWorld(),wi(g,b.matrixWorld)});let d=f=>ws(f,this.uni,this.night,t.shallow);[[vi(a,.2,.83,-1.13,-1.13),"channel",6],[wd(a,.204,.29,-.028,-1.13),"fall",7],[vi(a,.21,.54,-1.118,-1.118),"splash",8],[wd(a,.31,.35,-.9,-1.125,3),"mist",9]].forEach(([f,p,x])=>{let m=l(f,d(p),!1);m.userData.noAO=!0,m.renderOrder=x,this.flows.push(m)})}setWater(e){this.waterOn=e,this.water&&(this.water.visible=e),this.flows&&this.flows.forEach(t=>{t.visible=e}),this.uni.uWY.value=e?this.waterY:-100,this.dirty()}setLightColor(e){let t=new oe(e[0],e[1],e[2]);this.lampU.uLampColor.value.copy(t),this.lampTint=t.clone().lerp(new oe(1,1,1),.5),this.waterMat&&this.waterMat.uniforms.uLight.value.copy(t),this.updateLightsAmount()}setView(e,t){let i=this.fitInfo||{size:9,L:9,W:4},n=i.size,r=i.L,a=i.W,o,l;if(e==="front")o=[0,2.3,a/2+n*1.05+3],l=[0,.3,0];else if(e==="top")o=[.01,n*1.55+6,.01],l=[0,0,0];else if(e==="water")o=[-r/2-.5,.85,a/2+.95],l=[r*.15,-.45,-a*.18];else if(e==="house")o=[r*.2,2,this.deckBox?this.deckBox.z1+4+n*.25:14],l=[r*.05,1.5,this.deckBox?this.deckBox.z0:-6];else{let c=this.state&&this.state.spa?1.3:0;o=[n*.58+3.1+c,n*.27+2.7+c*.4,n*.56+a*.5+3.5+c],l=[-.3+c,-.45,-.7],e="aerial"}if(this.state&&this.state.env==="montana"?e==="aerial"?(o=[n*.42+3.6,2.5+n*.12,a/2+n*.5+4.6],l=[-1.1,.35,-1]):e==="front"?(o=[.8,2.1,a/2+n*.65+4.2],l=[-.3,.55,-1.2]):e==="house"&&(o=[r/2+5.2+n*.28,.75,a/2+2.6],l=[-r/2,.75,-.9]):this.state&&dn(this.state)&&(e==="aerial"?(o=[o[0]+2.4,o[1]+.5,o[2]-.8],l=[.4,-.8,-.8]):e==="house"&&(o=[r/2+7.2,2.1,a/2+3.4],l=[-r*.2,-.45,-.8])),this.currentView=e,this.controls.maxDistance=Math.max(30,n*4),t){this.camera.position.set(...o),this.controls.target.set(...l),this.controls.update();return}this.userMoved=!0,this.tween={t0:performance.now(),dur:1100,p0:this.camera.position.clone(),t0v:this.controls.target.clone(),p1:new C(...o),t1:new C(...l)}}resize(){let e=this.host.clientWidth||800,t=this.host.clientHeight||500;if(this.renderer.setSize(e,t,!1),this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.camera.aspect=e/t,this.camera.fov=e/t<.9?56:e/t<1.25?48:40,this.camera.updateProjectionMatrix(),this.water){let i=this.lite?.4:.85;this.water.getRenderTarget().setSize(Math.round(e*i),Math.round(t*i))}this.dirty(),this.composer&&(this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.composer.setSize(e,t))}start(){this.running||this.disposed||(this.running=!0,this.last=performance.now(),requestAnimationFrame(this.loop))}stop(){this.running=!1}loop(e){if(!this.running)return;if(this.cached&&!this.wasMoving&&e-this.last<30){requestAnimationFrame(this.loop);return}let t=(e-this.last)/1e3,i=Math.min(.05,t);this.last=e,this.composer&&this.assetsDone&&t<1&&(this.slow=(this.slow||0)*.9+t*.1,this.frames=(this.frames||0)+1,this.frames>40&&this.slow>.04&&(this.frames=0,this.ao.enabled?this.ao.enabled=!1:this.goLite()));let n=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;this.time+=i*(n?.3:1),this.uni.uTime.value=this.time;let r=(u,d)=>u+Math.sign(d-u)*Math.min(Math.abs(d-u),Math.min(.3,t)/1.3);if((Math.abs(this.night-this.nightTarget)>.001||Math.abs(this.sunset-this.sunsetTarget)>.001)&&(this.night=r(this.night,this.nightTarget),this.sunset=r(this.sunset,this.sunsetTarget),this.applyTime()),this.env.tick(this.time),this.shift&&this.lightsOn){let u=this.time*.08%1,d=new oe().setHSL(u,.9,.55);this.setLightColor([d.r,d.g,d.b]),this.cached&&Math.max(this.night,this.sunset)>.01&&e-(this.lastShift||0)>700&&(this.lastShift=e,this.changed=!0,this.reflDirty=!0)}let a=(this.spaMats||[]).filter(u=>u.userData.light==="color");if(a.length&&Math.max(this.night,this.sunset)>.01&&(a.forEach((u,d)=>u.uniforms.uLight.value.setHSL((this.time*.08+d*.33)%1,.9,.55)),e-(this.lastSpaShift||0)>700&&(this.lastSpaShift=e,this.changed=!0,this.reflDirty=!0)),this.tween){let u=Math.min(1,(e-this.tween.t0)/this.tween.dur),d=Jb(u);this.camera.position.lerpVectors(this.tween.p0,this.tween.p1,d),this.controls.target.lerpVectors(this.tween.t0v,this.tween.t1,d),u>=1&&(this.tween=null)}this.controls.update();let o=this.camera.matrixWorld.elements,l=this.prevCam||(this.prevCam=new Float32Array(16)),c=0;for(let u=0;u<16;u++)c+=Math.abs(o[u]-l[u]),l[u]=o[u];this.camera.updateMatrixWorld(),c>.0015&&(this.movedAt=e,this.reflDirty=!0);let h=e-(this.movedAt||0)<220;this.wasMoving&&!h&&(this.changed=!0,this.reflDirty=!0),this.wasMoving=h,this.render(h),this.firstDone||(this.firstDone=!0,this.onFirst&&this.onFirst()),requestAnimationFrame(this.loop)}snapshot(){return this.dirty(),this.render(!1),this.renderer.domElement}dispose(){this.disposed=!0,this.running=!1,this.ro.disconnect(),this.drag.dispose(),this.controls.dispose(),clearTimeout(this.envTimer),this.disposeGroup(this.poolGroup),this.env.dispose(),this.composer&&this.composer.dispose(),this.cached&&this.cached.dispose(),this.renderer.dispose(),this.renderer.domElement.parentNode&&this.renderer.domElement.parentNode.removeChild(this.renderer.domElement)}};var nM="aq-sauna-designs";function ff(){try{let s=JSON.parse(localStorage.getItem(nM)||"[]");return Array.isArray(s)?s.filter(e=>e&&e.design):[]}catch{return[]}}var Lh=s=>`<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${s}</svg>`,l2=[{id:"cutaway",es:"Vista interior (corte)",en:"Interior cutaway",ic:Lh('<path d="M4 20V8l8-4 8 4v12z"/><path d="M4 8l8 4 8-4M12 12v8"/>')},{id:"inside",es:"Dentro de la sauna",en:"Inside the sauna",ic:Lh('<circle cx="12" cy="8" r="3"/><path d="M5 20c0-4 3-6 7-6s7 2 7 6"/>')},{id:"outside",es:"Exterior",en:"Exterior",ic:Lh('<path d="M3 11l9-6 9 6v9H3z"/><path d="M10 20v-6h4v6"/>')},{id:"top",es:"Vista superior",en:"Top view",ic:Lh('<rect x="3.5" y="5.5" width="17" height="13" rx="1.5"/><path d="M3.5 12h8M11.5 12v6.5"/>')}];var Vo=()=>window.AQ_LANG==="en"?"en":"es",H=(s,e)=>Vo()==="en"?e:s,ct=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;"),Tt=(s,e=0)=>new Intl.NumberFormat(Vo()==="en"?"en-US":"es-CO",{maximumFractionDigits:e,minimumFractionDigits:e}).format(s),It={close:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',bulb:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4a5.5 5.5 0 0 0-3.2 10c.5.4.8 1 .8 1.6v.9h4.8v-.9c0-.6.3-1.2.8-1.6A5.5 5.5 0 0 0 12 4z"/><path d="M9.6 19h4.8M10.6 21.5h2.8"/></svg>',sun:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',dusk:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M7 16a5 5 0 0 1 10 0"/><path d="M3 16h18M6 20h12M12 5v3M5 9l1.8 1.8M19 9l-1.8 1.8"/></svg>',moon:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/></svg>',rotate:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v4h-4"/></svg>',cam:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l1.5-2h7L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',link:'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',wa:'<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.29-1.39a9.9 9.9 0 0 0 4.75 1.21h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2zm0 18.15a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.13.82.84-3.05-.2-.31a8.2 8.2 0 0 1-1.26-4.37c0-4.54 3.7-8.24 8.25-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.55-3.7 8.24-8.25 8.24zm4.52-6.17c-.25-.12-1.47-.72-1.7-.8-.23-.08-.4-.12-.56.13-.17.25-.64.8-.79.96-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.48-1.39-1.73-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.42.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43-.14-.01-.31-.01-.48-.01-.17 0-.43.06-.66.31-.23.25-.86.84-.86 2.04 0 1.2.88 2.36 1 2.53.12.17 1.73 2.64 4.2 3.7.59.25 1.04.4 1.4.51.59.19 1.12.16 1.55.1.47-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.16-.48-.28z"/></svg>',arrow:'<svg width="16" height="10" viewBox="0 0 16 10" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M1 5h14M10 1l4 4-4 4"/></svg>',back:'<svg width="16" height="10" viewBox="0 0 16 10" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M15 5H1M6 1L2 5l4 4"/></svg>',expand:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg>',shrink:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10h-6V4M4 14h6v6M14 10l7-7M10 14l-7 7"/></svg>',full:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',panel:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M14.5 4.5v15"/></svg>',drop:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c3 4 6 6.8 6 10.5a6 6 0 0 1-12 0C6 9.8 9 7 12 3z"/></svg>',dropoff:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c3 4 6 6.8 6 10.5a6 6 0 0 1-12 0C6 9.8 9 7 12 3z"/><path d="M3.5 3.5l17 17"/></svg>',reset:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>'},sM={rect:'<svg viewBox="0 0 44 28"><rect x="4" y="5" width="36" height="18" rx="1.5"/></svg>',rounded:'<svg viewBox="0 0 44 28"><rect x="4" y="5" width="36" height="18" rx="7"/></svg>',L:'<svg viewBox="0 0 44 28"><path d="M4 5h36v10H27v8H4z"/></svg>',organic:'<svg viewBox="0 0 44 28"><path d="M5 12C6 5 14 4 20 7s11-4 17 0 4 10-1 14-9 0-14 1-16 3-17-4z"/></svg>'},rM=[{id:"aerial",es:"Vista a\xE9rea",en:"Aerial view",ic:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M12 3l9 5-9 5-9-5z"/><path d="M3 12l9 5 9-5M3 16l9 5 9-5"/></svg>'},{id:"front",es:"Vista frontal",en:"Front view",ic:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 17h18M5 17V9l7-4 7 4v8"/></svg>'},{id:"top",es:"Planta",en:"Top view",ic:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3.5" y="5.5" width="17" height="13" rx="1.5"/><rect x="7" y="9" width="10" height="6" rx="1"/></svg>'},{id:"water",es:"A ras del agua",en:"Water level",ic:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 13c2 0 2-2 4.5-2S10 13 12 13s2.5-2 4.5-2S19 13 21 13"/><path d="M3 18c2 0 2-2 4.5-2S10 18 12 18s2.5-2 4.5-2S19 18 21 18"/><circle cx="12" cy="6" r="2"/></svg>'},{id:"house",es:"Desde la terraza",en:"From the terrace",ic:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M4 11l8-6 8 6v8H4z"/><path d="M10 19v-5h4v5"/></svg>'}],nr=[{id:"estilo",es:"Estilo",en:"Style"},{id:"forma",es:"Forma",en:"Shape"},{id:"acabado",es:"Revestimiento",en:"Finish"},{id:"entorno",es:"Borde y terraza",en:"Coping & deck"},{id:"agua",es:"Agua y luz",en:"Water & light"},{id:"extras",es:"Extras",en:"Extras"},{id:"resumen",es:"Resumen",en:"Summary"}],Dh=class{constructor(){this.state=oh(),this.target="all",this.fam="all",this.waterOn=!0,this.step=0,this.lamp=0,this.shelf=0,this.ax=0,this.spaSel=0,this.scene=null,this.rootEl=null,this.pending=!1,this.openState=!1,this.autoRotate=!1,this.wide=!1,this.noPanel=!1,this.build()}build(){let e=this.rootEl=document.createElement("div");e.id="cfg",e.className="cfg",e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),e.setAttribute("aria-label","Configurador de piscinas"),e.setAttribute("aria-hidden","true"),e.innerHTML=`
      <div class="cfg-stage">
        <div class="cfg-canvas" data-canvas></div>
        <div class="cfg-loading" data-loading><div class="cfg-drop"></div><p data-i>Preparando tu piscina\u2026</p></div>
        <div class="cfg-top">
          <button type="button" class="cfg-btn cfg-back" data-act="close">${It.back}<span data-lbl="close">Volver</span></button>
          <p class="cfg-title"><span data-lbl="title">Dise\xF1a tu piscina</span></p>
          <div class="cfg-top-r"><button type="button" class="cfg-ico" data-act="full" data-lbl-t="full">${It.full}</button><button type="button" class="cfg-ico" data-act="theme" aria-label="Fondo claro / oscuro" title="Fondo claro / oscuro">${It.bulb}</button><button type="button" class="cfg-ico" data-act="close" aria-label="Cerrar">${It.close}</button></div>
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
      </aside>`,document.body.appendChild(e),this.q=n=>e.querySelector(n),e.addEventListener("click",n=>this.onClick(n)),e.addEventListener("input",n=>this.onInput(n)),document.addEventListener("keydown",n=>{this.openState&&n.key==="Escape"&&!document.querySelector('#advisor-modal[aria-hidden="false"]')&&!document.querySelector('#cookie-modal[aria-hidden="false"]')&&(n.stopImmediatePropagation(),this.close())},!0),document.fullscreenEnabled||document.webkitFullscreenEnabled||(e.querySelector('[data-act="full"]').hidden=!0);let i=()=>{this.syncWide()};document.addEventListener("fullscreenchange",i),document.addEventListener("webkitfullscreenchange",i),document.addEventListener("aq:lang",()=>{this.openState&&this.renderAll()}),document.addEventListener("visibilitychange",()=>{this.scene&&(document.hidden?this.scene.stop():this.openState&&this.scene.start())})}open(e={}){e.state&&(this.state=Ym(e.state)),this.lastFocus=document.activeElement,this.rootEl.classList.add("open"),this.rootEl.setAttribute("aria-hidden","false"),this.openState=!0,document.documentElement.classList.add("modal-open","cfg-open"),this.wide=!1,this.noPanel=!1,this.syncWide(),this.renderAll();let t=()=>{this.q("[data-loading]").classList.add("off"),this.showHint()};this.scene?(this.scene.setTime(this.timeMode(),!0),this.scene.update(this.state),this.scene.start(),this.updateStats(),t()):setTimeout(()=>{try{this.scene=new Ih(this.q("[data-canvas]")),this.scene.onInteract=()=>this.hideHint(),this.scene.onMove=(a,o)=>{a.startsWith("lamp:")?(this.lamp=+a.slice(5),this.set({lamps:o,_keepPreset:!0})):a.startsWith("playa:")?(this.shelf=+a.slice(6),this.set({playas:o,_keepPreset:!0})):a.startsWith("annex:")?(this.ax=+a.slice(6),this.set({annex:o,_keepPreset:!0})):a.startsWith("spa:")?(this.spaSel=+a.slice(4),this.set({spas:o,_keepPreset:!0})):a.startsWith("sauna:")?this.set({saunas:o,_keepPreset:!0}):this.set({pos:{...this.state.pos,[a]:o},_keepPreset:!0})},this.scene.setTime(this.timeMode(),!0);let i=!1,n=!1,r=()=>{i&&n&&setTimeout(t,450)};this.scene.onFirst=()=>{i=!0,r()},this.scene.onAssets=()=>{n=!0,r()},this.scene.update(this.state),this.scene.start(),this.updateStats(),this.renderLabels(),setTimeout(t,9e3)}catch(i){console.error(i),this.showFallback()}},80),setTimeout(()=>{let i=this.q('.cfg-ico[data-act="close"]');i&&i.focus()},80)}close(){this.exitFull(),this.openState=!1,this.rootEl.classList.remove("open"),this.rootEl.setAttribute("aria-hidden","true"),document.documentElement.classList.remove("cfg-open"),document.querySelector('#catalog.open, #modal.open, #cookie-modal[aria-hidden="false"]')||document.documentElement.classList.remove("modal-open"),this.scene&&this.scene.stop(),this.lastFocus&&this.lastFocus.focus&&this.lastFocus.focus({preventScroll:!0})}isFull(){return!!(document.fullscreenElement||document.webkitFullscreenElement)}exitFull(){if(this.isFull())try{(document.exitFullscreen||document.webkitExitFullscreen).call(document)}catch{}}syncWide(){let e=this.isFull(),t=!1;this.rootEl.classList.toggle("wide",t),this.rootEl.classList.toggle("no-panel",t&&this.noPanel);let i=(n,r,a)=>{let o=this.rootEl.querySelector(`[data-lbl-t="${n}"]`);o&&(o.setAttribute("aria-label",r),o.title=r,a!==void 0&&(o.innerHTML=a),o.classList.toggle("on",n==="wide"?t:n==="full"?e:t&&!this.noPanel))};i("wide",t?H("Vista normal","Normal view"):H("Ampliar la vista 3D","Enlarge the 3D view"),t?It.shrink:It.expand),i("full",e?H("Salir de pantalla completa","Exit full screen"):H("Pantalla completa","Full screen")),i("panel",this.noPanel?H("Mostrar opciones","Show options"):H("Ocultar opciones","Hide options")),this.scene&&setTimeout(()=>this.scene.resize(),380)}toggleFull(){if(this.isFull()){this.exitFull();return}let e=this.rootEl,t=e.requestFullscreen||e.webkitRequestFullscreen;if(t)try{let i=t.call(e);i&&i.catch&&i.catch(()=>{})}catch{}this.syncWide()}showFallback(){let e=this.q("[data-fallback]");this.q("[data-loading]").classList.add("off"),e.hidden=!1,e.innerHTML=`<div><h3>${H("Tu navegador no pudo mostrar el 3D","Your browser could not show the 3D view")}</h3><p>${H("Prueba abrir la p\xE1gina en Chrome, Edge o Safari actualizados, o habla con un asesor y te ayudamos a dise\xF1arla.","Try opening the page in an up-to-date Chrome, Edge or Safari, or talk to an advisor and we will help you design it.")}</p><button type="button" class="cfg-btn cfg-primary" data-act="advisor">${It.wa}<span>${H("Hablar con un asesor","Talk to an advisor")}</span></button></div>`}set(e,{rebuild:t=!0,panel:i=!0}={}){this.state={...this.state,...e},e.preset===void 0&&!e._keepPreset&&(this.state.preset=null),delete this.state._keepPreset;let n=this.state;n.stairsWidth=Math.min(n.stairsWidth,Math.max(.8,n.width-.1)),t&&this.scene&&(this.pending||(this.pending=!0,requestAnimationFrame(()=>{this.pending=!1,this.scene.update(this.state)}))),this.updateStats(),i&&this.renderBody(),this.saveLocal()}metrics(){let e=this.state,t=ea(e.shape,e.length,e.width),i=Om(t),n=gd(t),r=e.annex||[],a=r.reduce((l,c)=>l+(c.w||2.4)*(c.l||2.2),0),o=r.reduce((l,c)=>l+(c.w||2.4)*(c.l||2.2)*Math.min(c.depth||.6,e.depth),0);return{area:i+a,per:n,vol:(i*e.depth+o)*.93,surface:i+a+n*e.depth}}saveLocal(){try{sessionStorage.setItem("aq-cfg",JSON.stringify(this.state))}catch{}}encode(){try{return btoa(unescape(encodeURIComponent(JSON.stringify(this.state)))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}catch{return""}}link(){return`${location.origin}${location.pathname}?diseno=${this.encode()}`}posWithout(e){let t={...this.state.pos||{}};return delete t[e],t}onClick(e){let t=e.target.closest("[data-act]");if(!t)return;let i=t.dataset.act,n=t.dataset.val,r=this.state;switch(i){case"close":this.close();break;case"full":this.toggleFull();break;case"theme":{let a=document.getElementById("theme-toggle");a&&a.click();break}case"step":this.step=+n,this.renderAll(),this.q("[data-body]").scrollTop=0;break;case"next":this.step=Math.min(nr.length-1,this.step+1),this.renderAll(),this.q("[data-body]").scrollTop=0;break;case"prev":this.step=Math.max(0,this.step-1),this.renderAll(),this.q("[data-body]").scrollTop=0;break;case"preset":{let a=na.find(o=>o.id===n);a&&(this.target="all",this.set({...a.s,finish:[...a.s.finish],finishWalls:[...a.s.finish],finishStairs:[...a.s.finish],finishSpa:[...a.s.finish],pos:{},playaLen:16,playaAlto:0,spaL:2.3,spaW:2.3,playas:null,annex:r.annex||[],spas:null,saunas:r.saunas||[],lamps:null,preset:a.id},{panel:!0}),this.renderEnvs());break}case"shape":this.set({shape:n});break;case"ftype":{this.fam="all";let a=Ks.find(o=>o.id===n);this.set(this.finishPatch([a.id,a.colors[0].id]));break}case"fcolor":this.set(this.finishPatch([this.finishOf(this.target)[0],n]));break;case"target":this.target=n,this.renderBody();break;case"fam":this.fam=n,this.renderBody();break;case"stairsmat":this.target="stairs",this.step=nr.findIndex(a=>a.id==="acabado"),this.renderAll(),this.q("[data-body]").scrollTop=0;break;case"sEnd":this.set({stairsEnd:n,pos:this.posWithout("stairs")});break;case"sPos":this.set({stairsPos:n,pos:this.posWithout("stairs")});break;case"spaShape":{let a=this.spasNow();a[this.spaSel].shape=n,this.setSpas(a);break}case"spaMount":{let a=this.spasNow(),o=a[this.spaSel];o.mount=n,delete o.x,delete o.z,delete o.s,delete o.c,this.setSpas(a);break}case"spasel":this.spaSel=+n,this.renderBody();break;case"spaSkin":{let a=this.spasNow();a[this.spaSel].skin=n,this.setSpas(a),this.renderBody();break}case"spaLight":{let a=this.spasNow();a[this.spaSel].light=n,this.setSpas(a),this.renderBody();break}case"spamat":this.target="spa",this.step=nr.findIndex(a=>a.id==="acabado"),this.renderAll(),this.q("[data-body]").scrollTop=0;break;case"spaadd":{let a=this.spasNow();if(a.length<ko){let o=a[this.spaSel];a.push({shape:o.shape,mount:o.mount,l:2,w:2}),this.spaSel=a.length-1,this.setSpas(a)}break}case"spadel":{let a=this.spasNow();a.length>1&&(a.splice(this.spaSel,1),this.spaSel=0,this.setSpas(a));break}case"saunaadd":{let a=ff().find(l=>l.id===n),o=(r.saunas||[]).slice();a&&o.length<Ho&&(o.push({name:a.name,design:a.design}),this.set({saunas:o,_keepPreset:!0}));break}case"saunadel":{let a=(r.saunas||[]).slice();a.splice(+n,1),this.set({saunas:a,_keepPreset:!0});break}case"resetpos":this.set({pos:{},playaLen:16,playas:null,_keepPreset:!0});break;case"shelfsel":this.shelf=+n,this.renderBody();break;case"shelfadd":this.addShelf();break;case"shelfdel":{let a=this.shelvesNow();a.length>1&&(a.splice(this.shelf,1),this.shelf=0,this.set({playas:a,_keepPreset:!0}));break}case"axsel":this.ax=+n,this.renderBody();break;case"axadd":this.addAnnex();break;case"axdel":{let a=(r.annex||[]).slice();a.splice(this.ax,1),this.ax=0,this.set({annex:a,_keepPreset:!0});break}case"axdiv":{let a=this.annexNow();a[this.ax]&&(a[this.ax].divider=a[this.ax].divider===!1,this.set({annex:a,_keepPreset:!0}));break}case"lampsel":this.lamp=+n,this.renderBody(),this.scene&&this.scene.showLamp(this.lamp);break;case"lampadd":this.addLamp();break;case"lampdel":{let a=this.lampsNow();a.length>1&&(a.splice(this.lamp,1),this.lamp=Math.max(0,this.lamp-1),this.set({lamps:a,_keepPreset:!0}));break}case"lampsame":{let a=this.lampsNow(),o=a[this.lamp].d;this.set({lamps:a.map(l=>({...l,d:o})),_keepPreset:!0});break}case"lampauto":this.lamp=0,this.set({lamps:null,_keepPreset:!0});break;case"coping":this.set({coping:n});break;case"grateColor":this.set({grateColor:n});break;case"deck":this.set({deck:n});break;case"water":this.set({water:n});break;case"lights":this.set({lights:n});break;case"dec":case"inc":{let a=t.dataset.k,o=this.rangeDef(a),l=Math.min(o.max,Math.max(o.min,+(this.val(a)+(i==="inc"?o.step:-o.step)).toFixed(2)));this.setVal(a,l),this.syncRange(a);break}case"view":this.scene&&this.scene.setView(n),this.markView(n);break;case"toggle":n==="night"?(this.set({night:!r.night,dusk:!1,_keepPreset:!0},{rebuild:!1}),this.scene&&this.scene.setTime(this.timeMode()),this.renderTools()):n==="infinity"?this.set(dn(r)?{infinity:!1}:{infinity:!0,spa:r.spa&&r.spaMount==="inside"}):n==="grate"?this.set({grate:!r.grate}):n==="spa"?this.set({spa:!r.spa,infinity:!r.spa&&r.spaMount!=="inside"?!1:r.infinity}):this.set({[n]:!r[n]});break;case"time":{let a=this.timeMode()==="day"?"dusk":this.timeMode()==="dusk"?"night":"day";this.set({night:a==="night",dusk:a==="dusk",_keepPreset:!0},{rebuild:!1}),this.scene&&this.scene.setTime(a),this.renderTools();break}case"env":this.set({env:n,_keepPreset:!0}),this.renderEnvs();break;case"water-toggle":this.waterOn=!this.waterOn,this.scene&&this.scene.setWater(this.waterOn),this.renderTools(),nr[this.step].id==="agua"&&this.renderBody();break;case"rotate":this.autoRotate=!this.autoRotate,this.scene&&(this.scene.controls.autoRotate=this.autoRotate),this.renderTools();break;case"shot":this.capture();break;case"copy":this.copyLink(t);break;case"reset":this.state=oh(),this.target="all",this.fam="all",this.waterOn=!0,this.scene&&this.scene.setWater(!0),this.scene&&this.scene.setTime("day",!0),this.scene&&(this.scene.userMoved=!1),this.step=0,this.renderAll(),this.scene&&this.scene.update(this.state),this.updateStats();break;case"quote":this.quote();break;case"advisor":window.AQAdvisors&&window.AQAdvisors.open({text:H("Hola, quisiera dise\xF1ar una piscina con AquaBruma.","Hi, I would like to design a pool with AquaBruma.")});break}}onInput(e){let t=e.target.closest("input[type=range][data-k]");if(!t)return;let i=t.dataset.k;this.setVal(i,+t.value),this.syncRange(i,!0)}lampsNow(){let e=this.state.lamps||(this.scene?this.scene.lampList():[]),t=Math.max(.2,this.state.depth-.14);return e.map(i=>({x:+i.x.toFixed(2),z:+i.z.toFixed(2),d:+Math.max(.12,Math.min(t,i.d)).toFixed(2),...i.nx!==void 0?{nx:i.nx,ny:i.ny||0,nz:i.nz}:{}}))}addLamp(){let e=this.lampsNow();if(!this.scene||e.length>=ts)return;let t=ea(this.state.shape,this.state.length,this.state.width),i=e[this.lamp]?e[this.lamp].d:.7,n=null;for(let r=0;r<t.length;r++){let a=t[r],o=t[(r+1)%t.length],l=Math.max(1,Math.round(Math.hypot(o[0]-a[0],o[1]-a[1])/.5));for(let c=0;c<l;c++){let h=this.scene.lampSpot(a[0]+(o[0]-a[0])*(c+.5)/l,a[1]+(o[1]-a[1])*(c+.5)/l,i),u=Math.min(...e.map(d=>Math.hypot(d.x-h.x,d.z-h.z)));(!n||u>n.near)&&(n={near:u,spot:h})}}e.push(n.spot),this.lamp=e.length-1,this.set({lamps:e,_keepPreset:!0}),setTimeout(()=>{this.scene&&this.scene.showLamp(this.lamp)},120)}spasNow(){let e=this.state,t=(e.pos||{}).spa||{};return(e.spas||[{shape:e.spaShape,mount:e.spaMount,l:e.spaL,w:e.spaW,...t}]).map(i=>({...i}))}setSpas(e){this.set({spas:e,spaShape:e[0].shape,spaMount:e[0].mount,infinity:e.every(t=>t.mount==="inside")?this.state.infinity:!1,_keepPreset:!0})}spaSkins(){let e=this.state,t=ut(un,e.deck),i=ut(hn,e.coping);return[{id:"terraza",es:"Igual que la terraza",en:"Same as the deck",c:t.c,pattern:t.pattern},{id:"borde",es:"Igual que el borde de la piscina",en:"Same as the pool coping",c:i.c||t.c,pattern:i.c?i.pattern:t.pattern},...hn.filter(n=>n.c),...un]}spaSkinOf(e){return e.skin||(e.mount==="inside"?"borde":"terraza")}spaLightItems(){return[{id:"pool",es:"Como la piscina",en:"Like the pool",c:"#9fb8c4"},...Pn]}spaLookPanel(e){let t=this.spaSkins(),i=this.spaSkinOf(e),n=t.find(l=>l.id===i)||t[0],r=this.spaLightItems(),a=e.light||"pool",o=r.find(l=>l.id===a)||r[0];return`<h3 class="cfg-s">${H("Enchape exterior del spa","Spa outer cladding")}</h3>`+this.sw("spaSkin",t,i)+`<p class="cfg-note">${ct(Ee(n))}</p><button type="button" class="cfg-btn cfg-ghost cfg-matbtn" data-act="spamat"><span>${H("Elegir el acabado interior del spa","Choose the spa interior finish")} \xB7 ${ct(Ee(Ui(this.state,"spa").type))}</span>${It.arrow}</button>`+(e.mount==="inside"?`<p class="cfg-note">${H("Las luces de un spa dentro de la piscina son los puntos de luz de \xABAgua y luz\xBB: puedes ponerlos en sus paredes y en su banca.","The lights of a spa inside the pool are the light points in \u201CWater & light\u201D: you can place them on its walls and bench.")}</p>`:`<h3 class="cfg-s">${H("Luces del spa","Spa lights")}</h3>`+this.sw("spaLight",r,a)+`<p class="cfg-note">${ct(Ee(o))} \xB7 ${H("se ven al atardecer y de noche","visible at dusk and at night")}</p>`)}spasPanel(){let e=this.spasNow();this.spaSel>=e.length&&(this.spaSel=0);let t=e[this.spaSel];return`<div class="cfg-sub"><h3 class="cfg-s">Spas \xB7 ${e.length}</h3>`+this.chips(e.length,this.spaSel,"spasel","spaadd",ko,H("Agregar spa","Add spa"))+`<h3 class="cfg-s">${H("Forma del spa","Spa shape")}</h3>${this.seg("spaShape",bd,t.shape)}<h3 class="cfg-s">${H("Instalaci\xF3n","Installation")}</h3>${this.seg("spaMount",Md,t.mount)}`+this.range("spaL",t.shape==="square"?H("Largo del spa","Spa length"):H("Di\xE1metro del spa","Spa diameter"))+(t.shape==="square"?this.range("spaW",H("Ancho del spa","Spa width")):"")+this.spaLookPanel(t)+(e.length>1?`<button type="button" class="cfg-btn cfg-ghost" data-act="spadel"><span>${H(`Quitar el spa ${this.spaSel+1}`,`Remove spa ${this.spaSel+1}`)}</span></button>`:"")+"</div>"}saunaPanel(){let e=this.state.saunas||[],t=ff(),i=e.map((r,a)=>`<div class="cfg-sum-r"><span>${ct(r.name||"Sauna")}</span><button type="button" class="cfg-btn cfg-ghost" data-act="saunadel" data-val="${a}">${H("Quitar","Remove")}</button></div>`).join(""),n=t.map(r=>`<div class="cfg-sum-r"><span>${ct(r.name)}</span><button type="button" class="cfg-btn" data-act="saunaadd" data-val="${r.id}" ${e.length>=Ho?"disabled":""}>+ ${H("Agregar","Add")}</button></div>`).join("");return`<h3 class="cfg-s">${H("Saunas","Saunas")} \xB7 ${e.length}</h3>${i}`+(t.length?`<p class="cfg-note">${H("Tus saunas guardadas. Despu\xE9s de agregarla, arr\xE1strala en la vista 3D.","Your saved saunas. After adding one, drag it in the 3D view.")}</p>${n}`:`<p class="cfg-note">${H("Para traer una sauna: \xE1brela en \xABDise\xF1a tu sauna\xBB, ve al Resumen y pulsa \xABGuardar dise\xF1o\xBB.","To bring a sauna: open \u201CDesign your sauna\u201D, go to the Summary and press \u201CSave design\u201D.")}</p>`)}shelvesNow(){let e=this.state,t=(e.pos||{}).playa||{};return(e.playas||[{s:t.s||"near",c:t.c||0,len:e.playaLen>=16?0:e.playaLen,alto:e.playaAlto}]).map(i=>({...i}))}addShelf(){let e=this.shelvesNow();if(e.length>=zo)return;let t=e.map(n=>n.s),i=["far","left","right","near"].find(n=>!t.includes(n))||"far";e.push({s:i,c:0,len:2.4,alto:e[this.shelf]?e[this.shelf].alto:0}),this.shelf=e.length-1,this.set({playas:e,_keepPreset:!0})}annexNow(){return(this.state.annex||[]).map(e=>({...e}))}addAnnex(){let e=this.annexNow(),t=this.state;if(e.length>=Bo)return;let i=[[t.length/2,0],[0,-t.width/2],[-t.length/2,0],[0,t.width/2]],n=i.find(([r,a])=>!e.some(o=>Math.hypot(o.x-r,o.z-a)<1.5))||i[0];e.push({x:n[0],z:n[1],w:Math.min(2.6,t.width-.4),l:2.2,depth:.6,divider:!0}),this.ax=e.length-1,this.set({annex:e,_keepPreset:!0})}chips(e,t,i,n,r,a){return`<div class="cfg-lamps">${Array.from({length:e},(o,l)=>`<button type="button" class="${l===t?"on":""}" data-act="${i}" data-val="${l}" aria-pressed="${l===t}">${l+1}</button>`).join("")}<button type="button" class="add" data-act="${n}" ${e>=r?"disabled":""}>+ ${a}</button></div>`}shelvesPanel(){let e=this.shelvesNow();return this.shelf>=e.length&&(this.shelf=0),`<div class="cfg-sub"><h3 class="cfg-s">${H("Playas","Sun shelves")} \xB7 ${e.length}</h3>`+this.chips(e.length,this.shelf,"shelfsel","shelfadd",zo,H("Agregar playa","Add shelf"))+this.range("playaLen",H(`Largo de la playa ${this.shelf+1}`,`Length of shelf ${this.shelf+1}`))+this.range("playaAlto",H("Altura de la playa (desde el fondo)","Shelf height (from the floor)"))+(e.length>1?`<button type="button" class="cfg-btn cfg-ghost" data-act="shelfdel"><span>${H(`Quitar la playa ${this.shelf+1}`,`Remove shelf ${this.shelf+1}`)}</span></button>`:"")+"</div>"}annexPanel(){let e=this.state,t=`<h3 class="cfg-s">${H("Piscinas combinadas","Combined pools")} \xB7 ${(e.annex||[]).length}</h3>`,i=this.annexNow();this.ax>=i.length&&(this.ax=0);let n=i[this.ax];return t+`<p class="cfg-note">${H("Une otra piscina (por ejemplo una de ni\xF1os). Arr\xE1strala en la vista 3D para cambiarla de lado.","Join another pool (a kids pool, for instance). Drag it in the 3D view to move it.")}</p>`+this.chips(i.length,this.ax,"axsel","axadd",Bo,H("Agregar piscina","Add pool"))+(n?this.range("axW",H("Ancho de la uni\xF3n","Joined width"))+this.range("axL",H("Largo hacia afuera","Length outwards"))+this.range("axD",H("Profundidad","Depth"))+`<button type="button" class="cfg-switch${n.divider!==!1?" on":""}" data-act="axdiv" role="switch" aria-checked="${n.divider!==!1}"><span><b>${H("Muro divisorio","Dividing wall")}</b><em>${H("Queda 1 cm bajo el agua.","Sits 1 cm under water.")}</em></span><i></i></button><button type="button" class="cfg-btn cfg-ghost" data-act="axdel"><span>${H(`Quitar la piscina ${this.ax+1}`,`Remove pool ${this.ax+1}`)}</span></button>`:"")}val(e){if(e==="spaL"||e==="spaW"){let n=this.spasNow()[this.spaSel]||{};return(e==="spaL"?n.l:n.w)||2.3}if(e==="playaLen"||e==="playaAlto"){let n=this.shelvesNow()[this.shelf]||{};return e==="playaLen"?+(n.len||this.state.length).toFixed(1):+(n.alto||this.state.depth-.34).toFixed(2)}if(e==="axW"||e==="axL"||e==="axD"){let n=(this.state.annex||[])[this.ax]||{};return e==="axW"?n.w||2.4:e==="axL"?n.l||2.2:n.depth||.6}if(e!=="lampDepth")return this.state[e];let t=this.lampsNow(),i=t[this.lamp]||t[0];return i?+(this.state.depth-i.d).toFixed(2):.7}setVal(e,t){if(e==="spaL"||e==="spaW"){let n=this.spasNow();n[this.spaSel][e==="spaL"?"l":"w"]=t,this.set({spas:n,_keepPreset:!0},{panel:!1});return}if(e==="playaLen"||e==="playaAlto"){let n=this.shelvesNow();if(!n[this.shelf])return;n[this.shelf][e==="playaLen"?"len":"alto"]=t,this.set({playas:n,_keepPreset:!0},{panel:!1});return}if(e==="axW"||e==="axL"||e==="axD"){let n=this.annexNow();if(!n[this.ax])return;n[this.ax][e==="axW"?"w":e==="axL"?"l":"depth"]=t,this.set({annex:n,_keepPreset:!0},{panel:!1});return}if(e!=="lampDepth"){this.set({[e]:t},{panel:!1});return}let i=this.lampsNow();i[this.lamp]&&(i[this.lamp].d=+(this.state.depth-t).toFixed(2),this.set({lamps:i,_keepPreset:!0},{panel:!1}))}lampsPanel(){let e=this.lampsNow();return this.lamp>=e.length&&(this.lamp=0),`<h3 class="cfg-s">${H("Puntos de luz","Light points")} \xB7 ${e.length}</h3><p class="cfg-note">${H("Arrastra cada luz en la vista 3D y su\xE9ltala donde quieras: paredes, escalones, playa o fondo. \xABVer sin agua\xBB ayuda a ubicarlas y \xABVer de noche\xBB a verlas encendidas.","Drag each light in the 3D view and drop it anywhere: walls, steps, shelf or floor. Hide the water to place them and use the night view to see them lit.")}</p><div class="cfg-lamps">${e.map((t,i)=>`<button type="button" class="${i===this.lamp?"on":""}" data-act="lampsel" data-val="${i}" aria-pressed="${i===this.lamp}" aria-label="${H("Luz","Light")} ${i+1}">${i+1}</button>`).join("")}<button type="button" class="add" data-act="lampadd" ${e.length>=ts?"disabled":""}>+ ${H("Agregar","Add")}</button></div>`+this.range("lampDepth",H(`Altura de la luz ${this.lamp+1} (desde el fondo)`,`Height of light ${this.lamp+1} (from the floor)`))+`<div class="cfg-two"><button type="button" class="cfg-btn" data-act="lampsame"><span>${H("Igualar altura en todas","Same height for all")}</span></button><button type="button" class="cfg-btn" data-act="lampdel" ${e.length<=1?"disabled":""}><span>${H(`Quitar la luz ${this.lamp+1}`,`Remove light ${this.lamp+1}`)}</span></button></div>`+(this.state.lamps?`<button type="button" class="cfg-btn cfg-ghost" data-act="lampauto">${It.reset}<span>${H("Volver a la distribuci\xF3n autom\xE1tica","Restore automatic layout")}</span></button>`:"")}rangeDef(e){let t=aM[e];if(e==="lampDepth"){let i=this.state.depth;return{min:.14,max:+Math.max(.2,i-.15).toFixed(2),step:.05}}return e==="playaLen"?{...t,max:this.state.length}:e==="playaAlto"?{...t,max:+Math.max(.3,this.state.depth-.15).toFixed(2)}:e==="axD"?{...t,max:this.state.depth}:e==="stairsWidth"?{...t,max:Math.max(t.min+.1,Math.min(t.max,this.state.width-.1))}:t}fmt(e,t){return e==="lampDepth"||e==="playaAlto"||e==="axD"?`${Tt(t,2)} m`:e==="stairsSteps"?`${t} ${t===1?H("pelda\xF1o","step"):H("pelda\xF1os","steps")}`:`${Tt(t,1)} m`}syncRange(e,t){let i=this.rangeDef(e),n=this.val(e),r=this.rootEl.querySelector(`[data-out="${e}"]`);r&&(r.textContent=this.fmt(e,n));let a=this.rootEl.querySelector(`input[data-k="${e}"]`);a&&(t||(a.value=n),a.max=i.max,a.style.setProperty("--p",`${(n-i.min)/(i.max-i.min)*100}%`)),e==="width"&&this.syncRange("stairsWidth",!1)}finishOf(e){return e==="walls"?this.state.finishWalls:e==="stairs"?this.state.finishStairs:e==="spa"?this.state.finishSpa:this.state.finish}finishPatch(e){let t=this.target,i={};return(t==="all"||t==="floor")&&(i.finish=[...e]),(t==="all"||t==="walls")&&(i.finishWalls=[...e]),(t==="all"||t==="stairs")&&(i.finishStairs=[...e]),(t==="all"||t==="spa")&&(i.finishSpa=[...e]),i}renderAll(){this.renderLabels(),this.renderSteps(),this.renderBody(),this.renderTools(),this.renderEnvs(),this.updateStats()}timeMode(){return this.state.night?"night":this.state.dusk?"dusk":"day"}renderEnvs(){let e=this.q("[data-envs]"),t=this.state.env||"casa";e.setAttribute("aria-label",H("Escenario","Setting")),e.innerHTML=`<span>${H("Escenario","Setting")}</span>`+$m.map(i=>`<button type="button" class="${t===i.id?"on":""}" data-act="env" data-val="${i.id}" aria-pressed="${t===i.id}">${ct(Ee(i))}</button>`).join("")}renderLabels(){this.rootEl.setAttribute("aria-label",H("Configurador de piscinas","Pool configurator"));let e=this.rootEl.querySelector("canvas");e&&e.setAttribute("aria-label",H("Vista 3D de la piscina. Arrastra para girar, usa la rueda para acercar.","3D view of the pool. Drag to rotate, use the wheel to zoom."));let t=this.q("[data-steps]");t&&t.setAttribute("aria-label",H("Pasos","Steps")),this.rootEl.querySelectorAll('.cfg-ico[data-act="close"]').forEach(a=>a.setAttribute("aria-label",H("Cerrar","Close")));let i=this.rootEl.querySelector('.cfg-ico[data-act="theme"]');i&&(i.setAttribute("aria-label",H("Fondo claro / oscuro","Light / dark background")),i.title=i.getAttribute("aria-label"));let n=this.q("[data-hint]");n&&n.classList.contains("on")&&(n.textContent=H("Arrastra para girar o para mover elementos \xB7 rueda o pellizco para acercar","Drag to rotate or move items \xB7 wheel or pinch to zoom")),this.syncWide(),this.q('[data-lbl="close"]').textContent=H("Volver","Back"),this.q('[data-lbl="title"]').textContent=H("Dise\xF1a tu piscina","Design your pool");let r=this.q("[data-loading] [data-i]");r&&(r.textContent=H("Preparando tu piscina\u2026","Preparing your pool\u2026"))}renderSteps(){this.q("[data-steps]").innerHTML=nr.map((i,n)=>`<button type="button" class="cfg-step${n===this.step?" on":""}${n<this.step?" done":""}" data-act="step" data-val="${n}" title="${ct(Ee(i))}" aria-label="${n+1}. ${ct(Ee(i))}" ${n===this.step?'aria-current="step"':""}><b>${n+1}</b><span>${ct(Ee(i))}</span></button>`).join("");let e=this.q(".cfg-step.on"),t=this.q("[data-steps]");if(e&&t){let i=e.getBoundingClientRect(),n=t.getBoundingClientRect();t.scrollLeft=Math.max(0,t.scrollLeft+(i.left-n.left)-t.clientWidth/2+i.width/2)}}renderTools(){let e=this.state,t=this.scene?this.scene.currentView:"aerial";this.q("[data-tools]").innerHTML=`
      <div class="cfg-group">${rM.map(i=>`<button type="button" class="cfg-tool${t===i.id?" on":""}" data-act="view" data-val="${i.id}" data-v="${i.id}" aria-label="${ct(Ee(i))}" title="${ct(Ee(i))}">${i.ic}</button>`).join("")}</div>
      <div class="cfg-group">
        <button type="button" class="cfg-tool${this.waterOn===!1?" on":""}" data-act="water-toggle" aria-pressed="${this.waterOn===!1}" aria-label="${this.waterOn===!1?H("Poner el agua","Show water"):H("Quitar el agua","Hide water")}" title="${this.waterOn===!1?H("Poner el agua","Show water"):H("Quitar el agua para ver el fondo y los contornos","Hide the water to see the floor and edges")}">${this.waterOn===!1?It.dropoff:It.drop}</button>
        <button type="button" class="cfg-tool${e.night||e.dusk?" on":""}" data-act="time" aria-label="${H("D\xEDa / atardecer / noche","Day / sunset / night")}" title="${H("D\xEDa / atardecer / noche","Day / sunset / night")}">${e.night?It.moon:e.dusk?It.dusk:It.sun}</button>
        <button type="button" class="cfg-tool${this.autoRotate?" on":""}" data-act="rotate" aria-pressed="${this.autoRotate}" aria-label="${H("Girar solo","Auto-rotate")}" title="${H("Girar solo","Auto-rotate")}">${It.rotate}</button>
        <button type="button" class="cfg-tool" data-act="shot" aria-label="${H("Descargar imagen","Download image")}" title="${H("Descargar imagen","Download image")}">${It.cam}</button>
      </div>`}markView(e){this.rootEl.querySelectorAll("[data-v]").forEach(t=>t.classList.toggle("on",t.dataset.v===e))}updateStats(){if(!this.q("[data-stats]"))return;let e=this.metrics(),t=this.state;this.q("[data-stats]").innerHTML=`<div><b>${Tt(e.area,1)}</b><span>m\xB2</span></div><div><b>${Tt(e.vol*1e3,0)}</b><span>${H("litros","liters")}</span></div><div><b>${Tt(t.depth,1)}</b><span>${H("m prof.","m deep")}</span></div>`}showHint(){let e=this.q("[data-hint]");e.textContent=H("Arrastra para girar o para mover elementos \xB7 rueda o pellizco para acercar","Drag to rotate or move items \xB7 wheel or pinch to zoom"),e.classList.add("on"),clearTimeout(this.hintT),this.hintT=setTimeout(()=>this.hideHint(),6500)}hideHint(){this.q("[data-hint]").classList.remove("on")}sw(e,t,i,n=""){return`<div class="cfg-sws ${n}">${t.map(r=>{let a=r.c?(String(r.c).startsWith("conic"),r.c):"transparent";return`<button type="button" class="cfg-sw${i===r.id?" on":""}${r.c?"":" none"}" data-act="${e}" data-val="${r.id}" aria-pressed="${i===r.id}" aria-label="${ct(Ee(r))}" title="${ct(Ee(r))}"><i class="p-${r.pattern||""}" style="background-color:${r.c&&!String(r.c).startsWith("conic")?r.c:"transparent"};${String(r.c||"").startsWith("conic")?`background:${r.c}`:""}${r.thumb?`;background-image:url(${r.thumb});background-size:cover;background-position:center`:""}"></i><span>${ct(Ee(r))}</span></button>`}).join("")}</div>`}range(e,t){let i=this.rangeDef(e),n=this.val(e),r=(n-i.min)/(i.max-i.min)*100;return`<div class="cfg-row"><div class="cfg-rl"><label for="r-${e}">${ct(t)}</label><output data-out="${e}">${this.fmt(e,n)}</output></div>
      <div class="cfg-rr"><button type="button" class="cfg-pm" data-act="dec" data-k="${e}" aria-label="${H("Menos","Less")}">\u2212</button><input id="r-${e}" type="range" min="${i.min}" max="${i.max}" step="${i.step}" value="${n}" data-k="${e}" style="--p:${r}%"><button type="button" class="cfg-pm" data-act="inc" data-k="${e}" aria-label="${H("M\xE1s","More")}">+</button></div></div>`}seg(e,t,i,n){return`<div class="cfg-seg">${t.map(r=>`<button type="button" class="${i===r.id?"on":""}" data-act="${e}" data-val="${r.id}" aria-pressed="${i===r.id}" ${n?"disabled":""}>${ct(Ee(r))}</button>`).join("")}</div>`}switchRow(e,t,i,n,r){return`<button type="button" class="cfg-switch${n?" on":""}" data-act="toggle" data-val="${e}" role="switch" aria-checked="${n}" ${r?"disabled":""}><span><b>${ct(t)}</b><em>${ct(i)}</em></span><i></i></button>`}renderBody(){let e=this.state,t=nr[this.step].id,i="",n=(a,o)=>`<h2 class="cfg-h">${ct(a)}</h2><p class="cfg-d">${ct(o)}</p>`;if(t==="estilo")i=n(H("Elige un estilo para empezar","Pick a style to start"),H("Cada uno arma una piscina completa. Despu\xE9s ajustas todo a tu gusto.","Each one builds a complete pool. Then fine-tune everything."))+`<div class="cfg-presets">${na.map(a=>`<button type="button" class="cfg-preset${e.preset===a.id?" on":""}" data-act="preset" data-val="${a.id}" aria-pressed="${e.preset===a.id}"><span class="dots">${a.sw.map(o=>`<i style="background:${o}"></i>`).join("")}</span><b>${ct(Ee(a))}</b><em>${ct(Ee(a.d))}</em></button>`).join("")}</div>`;else if(t==="forma")i=n(H("Forma y medidas","Shape and size"),H("Mueve los controles y mira c\xF3mo cambia el agua en tiempo real.","Move the controls and watch the water change in real time."))+`<div class="cfg-shapes">${Po.map(a=>`<button type="button" class="cfg-shape${e.shape===a.id?" on":""}" data-act="shape" data-val="${a.id}" aria-pressed="${e.shape===a.id}">${sM[a.id]}<span>${ct(Ee(a))}</span></button>`).join("")}</div>`+this.range("length",H("Largo","Length"))+this.range("width",H("Ancho","Width"))+this.range("depth",H("Profundidad","Depth"))+this.annexPanel()+`<p class="cfg-note">${H("Superficie","Surface")} \u2248 ${Tt(this.metrics().area,1)} m\xB2 \xB7 ${H("Volumen","Volume")} \u2248 ${Tt(this.metrics().vol*1e3,0)} ${H("litros","liters")}. ${H("Medidas de ejemplo; un asesor ajusta el dise\xF1o a tu terreno.","Sample sizes; an advisor adapts the design to your site.")}</p>`;else if(t==="acabado"){let a=this.finishOf(this.target),o=Ks.find(u=>u.id===a[0])||Ks[0],l=o.colors.find(u=>u.id===a[1])||o.colors[0],c=[{id:"all",es:"Todo",en:"All"},{id:"floor",es:"Piso",en:"Floor"},{id:"walls",es:"Paredes",en:"Walls"},{id:"stairs",es:"Escalera",en:"Steps"},...e.spa?[{id:"spa",es:"Spa",en:"Spa"}]:[]];c.some(u=>u.id===this.target)||(this.target="all");let h=u=>{let d=Ui(e,u);return`${Ee(d.type)} \xB7 ${Ee(d.color)}`};i=n(H("Revestimiento interior","Interior finish"),H("Combina materiales: elige a qu\xE9 parte se aplica y cambia el porcelanato, mosaico o membrana.","Mix materials: pick which part it applies to and change the porcelain, mosaic or membrane."))+`<h3 class="cfg-s">${H("Aplicar a","Apply to")}</h3>`+this.seg("target",c,this.target)+(this.target==="all"?"":`<p class="cfg-note">${ct(Ee(c.find(u=>u.id===this.target)))}: ${ct(h(this.target==="floor"?"floor":this.target))}${this.target==="stairs"&&!e.stairs?" \xB7 "+H("activa la escalera en Extras para verla","turn on the steps in Extras to see it"):""}</p>`)+`<div class="cfg-tabs" role="tablist">${Ks.map(u=>`<button type="button" role="tab" class="cfg-tab${o.id===u.id?" on":""}" aria-selected="${o.id===u.id}" data-act="ftype" data-val="${u.id}">${ct(Ee(u))}</button>`).join("")}</div><p class="cfg-note">${ct(Ee(o.note))}</p>`+(o.groups?`<div class="cfg-tabs cfg-fams" role="tablist" aria-label="${H("Colecci\xF3n","Collection")}">${[{id:"all",es:"Todos",en:"All"},...o.groups].map(u=>`<button type="button" class="cfg-tab${this.fam===u.id?" on":""}" data-act="fam" data-val="${u.id}" aria-pressed="${this.fam===u.id}">${ct(Ee(u))}</button>`).join("")}</div>`:"")+this.sw("fcolor",o.colors.filter(u=>!o.groups||this.fam==="all"||u.fam===this.fam).map(u=>({...u,pattern:u.img?"":o.id==="mosaico"||u.pattern==="mosaic"?"mosaic":o.id==="porcelanato"?"tiles":o.id==="piedra"||u.pattern==="stone"?"stone":u.pattern==="stripes"?"stripes":""})),l.id)}else if(t==="entorno")i=n(H("Borde y terraza","Coping and deck"),H("Lo que rodea el agua: el borde de la piscina y el piso de la terraza.","What surrounds the water: the pool edge and the terrace floor."))+this.switchRow("infinity",H("Borde Sin Fin","Infinity edge"),e.shape==="rect"||e.shape==="L"?H("El agua cae por dos lados hacia un canal de recolecci\xF3n.","Water spills over two sides into a catch channel."):H("Disponible en formas rectangular y en L.","Available on rectangular and L shapes."),dn(e),!(e.shape==="rect"||e.shape==="L"))+this.switchRow("grate",H("Desbordante con rejilla","Deck-level overflow"),H("El agua pasa sobre el borde y cae a una rejilla perimetral. Se puede combinar con Sin Fin.","Water spills over the edge into a perimeter grating. Can be combined with Infinity."),e.grate)+`<h3 class="cfg-s">${e.grate?H("Color de la rejilla y su borde","Grating and edge colour"):H("Borde","Coping")}</h3>`+(e.grate?this.sw("grateColor",Ss,e.grateColor||"petra-beige")+`<p class="cfg-note">${ct(Ee(ut(Ss,e.grateColor||"petra-beige")))}</p>`:dn(e)?`<p class="cfg-note">${H("Con el borde Sin Fin no se usa borde de piscina.","With an infinity edge no pool coping is used.")}</p>`:this.sw("coping",hn,e.coping))+`<h3 class="cfg-s">${H("Terraza","Deck")}</h3>`+this.sw("deck",un,e.deck);else if(t==="agua")i=n(H("Agua y luz","Water and light"),H("El color del agua y las luces de la piscina. Prueba la vista de noche.","The water color and the pool lights. Try the night view."))+`<h3 class="cfg-s">${H("Color del agua","Water color")}</h3>`+this.sw("water",Js,e.water)+`<h3 class="cfg-s">${H("Luces subacu\xE1ticas","Underwater lights")}</h3>`+this.sw("lights",Pn,e.lights)+(e.lights==="off"?"":this.lampsPanel())+`<button type="button" class="cfg-switch${this.waterOn===!1?" on":""}" data-act="water-toggle" role="switch" aria-checked="${this.waterOn===!1}"><span><b>${H("Ver sin agua","View without water")}</b><em>${H("Quita el agua para ver el fondo, los muros y la escalera.","Hides the water so you can see the floor, walls and steps.")}</em></span><i></i></button>`+this.switchRow("night",H("Ver de noche","Night view"),H("Las luces se aprecian mejor sin sol.","Lights look best without sun."),e.night);else if(t==="extras"){let a=e.shape==="rect"||e.shape==="L";i=n(H("Extras","Extras"),H("Detalles que cambian la forma de usar tu piscina.","Details that change how you use your pool."))+`<p class="cfg-tip">${H("<b>Puedes moverlos:</b> arrastra en la vista 3D la escalera, las playas, los spas, el cuello de cisne, la cascada o las tumbonas, tambi\xE9n de una piscina a otra. La vista \xABPlanta\xBB ayuda a ubicarlos.","<b>You can move them:</b> drag the steps, sun shelves, spas, spout, waterfall or loungers in the 3D view, also from one pool to another. The top view helps to place them.")}</p>`+(Object.keys(e.pos||{}).length?`<button type="button" class="cfg-btn cfg-ghost" data-act="resetpos">${It.reset}<span>${H("Volver a las posiciones originales","Restore original positions")}</span></button>`:"")+this.switchRow("stairs",H("Escalera de acceso","Entry steps"),a?H("Con medidas y material propios.","With its own size and material."):H("Va incrustada en el contorno, hacia afuera. Arr\xE1strala para cambiarla de sitio.","Built into the outline, outwards. Drag it to move it."),e.stairs)+(e.stairs?`<div class="cfg-sub">${this.range("stairsWidth",H("Ancho de la escalera","Steps width"))}${this.range("stairsSteps",H("Pelda\xF1os","Number of steps"))}`+(e.playa&&a?`<p class="cfg-note">${H("Con playa h\xFAmeda, la escalera empieza a su misma altura y no pasa de su ancho.","With a sun shelf, the steps start at its height and stay within its width.")}</p>`:"")+(e.shape==="rect"||e.playa&&a?`<h3 class="cfg-s">${H("Extremo","End")}</h3>${this.seg("sEnd",Xm,(e.pos||{}).stairs?null:e.stairsEnd)}`:"")+(e.playa||!a?"":`<h3 class="cfg-s">${H("Posici\xF3n a lo ancho","Position along the width")}</h3>${this.seg("sPos",qm,(e.pos||{}).stairs?null:e.stairsPos)}`)+`<button type="button" class="cfg-btn cfg-ghost cfg-matbtn" data-act="stairsmat"><span>${H("Elegir el material de la escalera","Choose the steps material")} \xB7 ${ct(Ee(Ui(e,"stairs").type))}</span>${It.arrow}</button></div>`:"")+this.switchRow("playa",H("Playa h\xFAmeda","Sun shelf"),H("Una zona de poca profundidad para sentarse en el agua.","A shallow ledge to sit in the water."),e.playa&&a,!a)+(e.playa&&a?this.shelvesPanel():"")+this.switchRow("cisne",H("Cuello de cisne","Swan-neck spout"),H("Chorro en acero. Arr\xE1stralo por el borde o hacia atr\xE1s, sobre la terraza.","A stainless jet. Drag it along the edge or back onto the deck."),e.cisne&&Qn(e),!Qn(e))+this.switchRow("cascada",H("Cascada de l\xE1mina","Sheet waterfall"),H("Cortina de agua. Arr\xE1strala por el borde o hacia atr\xE1s, sobre la terraza.","A water curtain. Drag it along the edge or back onto the deck."),e.cascada&&Qn(e),!Qn(e))+this.switchRow("spa",H("Spa adosado","Attached spa"),H("Junto a la piscina, elevado o empotrado.","Next to the pool, raised or built-in."),e.spa)+(e.spa?this.spasPanel():"")+this.switchRow("loungers",H("Tumbonas y sombrilla","Loungers and parasol"),H("Para ver c\xF3mo se vive el espacio.","To see how the space feels."),e.loungers)+this.saunaPanel()}else{let a=this.metrics(),{type:o,color:l}=Ui(e),c=Ui(e,"walls"),h=Ui(e,"stairs"),u=(d,f)=>`<div class="cfg-sum-r"><span>${ct(d)}</span><b>${ct(f)}</b></div>`;i=n(H("Tu dise\xF1o","Your design"),H("Esto es lo que armaste. Un asesor lo revisa contigo y te cotiza.","This is what you built. An advisor reviews it with you and quotes it."))+`<div class="cfg-sum">${u(H("Forma","Shape"),Ee(ut(Po,e.shape)))}${u(H("Medidas","Size"),`${Tt(e.length,1)} \xD7 ${Tt(e.width,1)} m \xB7 ${Tt(e.depth,1)} m ${H("prof.","deep")}`)}${u(H("Superficie","Surface"),`\u2248 ${Tt(a.area,1)} m\xB2`)}${u(H("Volumen","Volume"),`\u2248 ${Tt(a.vol*1e3,0)} ${H("litros","liters")}`)}${u(H("Piso","Floor"),`${Ee(o)} \xB7 ${Ee(l)}`)}${l.thick?u(H("Espesor de la membrana","Membrane thickness"),l.thick):""}${u(H("Paredes","Walls"),`${Ee(c.type)} \xB7 ${Ee(c.color)}`)}${u(H("Borde","Coping"),dn(e)?H("Sin Fin","Infinity edge")+(e.grate?`${H(" con rejilla"," with grating")} ${Ee(ut(Ss,e.grateColor||"petra-beige"))}`:""):e.grate?`${H("Desbordante con rejilla","Deck-level overflow")} \xB7 ${Ee(ut(Ss,e.grateColor||"petra-beige"))}`:Ee(ut(hn,e.coping)))}${u(H("Terraza","Deck"),Ee(ut(un,e.deck)))}${u(H("Agua","Water"),Ee(ut(Js,e.water)))}${u(H("Luces","Lights"),Ee(ut(Pn,e.lights))+(e.lights==="off"?"":` \xB7 ${this.lampsNow().length} ${H("puntos","points")}`))}${u(H("Escalera","Steps"),this.stairsText(!0))}${e.stairs?u(H("Material escalera","Steps material"),`${Ee(h.type)} \xB7 ${Ee(h.color)}`):""}${u(H("Spa adosado","Attached spa"),e.spa?this.spaText():H("No","No"))}${this.waterExtras()?u(H("Detalles de agua","Water features"),this.waterExtras()):""}</div><p class="cfg-note">${H("Los valores son aproximados y de referencia; no incluyen precios. Es una simulaci\xF3n con materiales de ejemplo.","Values are approximate references and do not include prices. This is a simulation using sample materials.")}</p><div class="cfg-actions"><button type="button" class="cfg-btn cfg-primary" data-act="quote">${It.wa}<span>${H("Pedir cotizaci\xF3n de este dise\xF1o","Request a quote for this design")}</span></button>
          <div class="cfg-two"><button type="button" class="cfg-btn" data-act="shot">${It.cam}<span>${H("Descargar imagen","Download image")}</span></button><button type="button" class="cfg-btn" data-act="copy">${It.link}<span>${H("Copiar enlace","Copy link")}</span></button></div>
          <button type="button" class="cfg-btn cfg-ghost" data-act="reset">${It.reset}<span>${H("Empezar de nuevo","Start over")}</span></button></div>`}this.q("[data-body]").innerHTML=i,["length","width","depth","stairsWidth","stairsSteps","playaLen","playaAlto","spaL","spaW","lampDepth","axW","axL","axD"].forEach(a=>{this.rootEl.querySelector(`input[data-k="${a}"]`)&&this.syncRange(a,!0)});let r=this.step===nr.length-1;this.q("[data-foot]").innerHTML=`<button type="button" class="cfg-btn cfg-ghost" data-act="prev" ${this.step===0?"disabled":""}>${It.back}<span>${H("Atr\xE1s","Back")}</span></button>
      ${r?`<button type="button" class="cfg-btn cfg-primary" data-act="quote">${It.wa}<span>${H("Cotizar","Get a quote")}</span></button>`:`<button type="button" class="cfg-btn cfg-primary" data-act="next"><span>${H("Siguiente","Next")}</span>${It.arrow}</button>`}`}spaText(){return this.spasNow().map(e=>`${e.shape==="square"?`${Tt(e.l||2.3,1)} \xD7 ${Tt(e.w||2.3,1)} m`:`\u2300 ${Tt(e.l||2.3,1)} m`}, ${Ee(ut(bd,e.shape)).toLowerCase()} ${Ee(ut(Md,e.mount)).toLowerCase()}, ${H("enchape","cladding")}: ${Ee(this.spaSkins().find(t=>t.id===this.spaSkinOf(e))||this.spaSkins()[0]).toLowerCase()}${e.mount!=="inside"&&e.light&&e.light!=="pool"?`, ${H("luz","light")}: ${Ee(this.spaLightItems().find(t=>t.id===e.light)||this.spaLightItems()[0]).toLowerCase()}`:""}`).join(" + ")}waterExtras(){let e=this.state,t=[];return e.playa&&(e.shape==="rect"||e.shape==="L")&&t.push(H("playa h\xFAmeda","sun shelf")),e.cisne&&Qn(e)&&t.push(H("cuello de cisne","swan-neck spout")),e.cascada&&Qn(e)&&t.push(H("cascada de l\xE1mina","sheet waterfall")),t.join(", ")}describe(){let e=this.state,t=this.metrics(),{type:i,color:n}=Ui(e),r=Vo()==="en",a=this.stairsText(!1),o=a?`, ${a}`:"",l=Ui(e,"walls"),c=Ui(e,"stairs"),h=l.color.id!==n.id||l.type.id!==i.id?r?`, walls in ${Ee(l.type).toLowerCase()} ${Ee(l.color).toLowerCase()}`:`, paredes en ${Ee(l.type).toLowerCase()} ${Ee(l.color).toLowerCase()}`:"",u=a&&(c.color.id!==n.id||c.type.id!==i.id)?r?` in ${Ee(c.type).toLowerCase()} ${Ee(c.color).toLowerCase()}`:` en ${Ee(c.type).toLowerCase()} ${Ee(c.color).toLowerCase()}`:"",d=Tt(e.length,1),f=Tt(e.width,1),p=Tt(e.depth,1),x=dn(e)||e.grate||e.coping==="ninguno",m=(dn(e)?r?", infinity edge":", borde Sin Fin":"")+(e.grate?(r?", perimeter overflow grating in ":", desbordante con rejilla en ")+Ee(ut(Ss,e.grateColor||"petra-beige")):"")+((e.saunas||[]).length?r?`, ${e.saunas.length} sauna(s): ${e.saunas.map(g=>g.name).join(" + ")}`:`, ${e.saunas.length} sauna(s): ${e.saunas.map(g=>g.name).join(" + ")}`:"")+((e.annex||[]).length?r?`, ${e.annex.length} combined pool(s)`:`, ${e.annex.length} piscina(s) combinada(s)`:"")+(this.waterExtras()?`, ${this.waterExtras()}`:"");return r?`${Ee(ut(Po,e.shape)).toLowerCase()} shape, ${d} \xD7 ${f} m, ${p} m deep (\u2248 ${Tt(t.area,1)} m\xB2, \u2248 ${Tt(t.vol*1e3,0)} liters), ${Ee(i).toLowerCase()} finish in ${Ee(n).toLowerCase()}${n.thick?` (${n.thick} thick)`:""}, ${x?"no coping":`${Ee(ut(hn,e.coping)).toLowerCase()} coping`}, ${Ee(ut(un,e.deck)).toLowerCase()} deck, ${Ee(ut(Js,e.water)).toLowerCase()} water, lights: ${Ee(ut(Pn,e.lights)).toLowerCase()}${o}${u}${h}${e.spa?`, attached spa (${this.spaText().toLowerCase()})`:""}${m}`:`forma ${Ee(ut(Po,e.shape)).toLowerCase()}, ${d} \xD7 ${f} m y ${p} m de profundidad (\u2248 ${Tt(t.area,1)} m\xB2, \u2248 ${Tt(t.vol*1e3,0)} litros), revestimiento ${Ee(i).toLowerCase()} ${Ee(n).toLowerCase()}${n.thick?` (espesor ${n.thick})`:""}, ${x?"sin borde":`borde ${Ee(ut(hn,e.coping)).toLowerCase()}`}, terraza ${Ee(ut(un,e.deck)).toLowerCase()}, agua ${Ee(ut(Js,e.water)).toLowerCase()}, luces: ${Ee(ut(Pn,e.lights)).toLowerCase()}${o}${u}${h}${e.spa?`, con spa adosado (${this.spaText().toLowerCase()})`:""}${m}`}stairsText(e){let t=this.state;if(!t.stairs)return e?H("Sin escalera","None"):"";let i=Tt(Math.min(t.stairsWidth,t.width-.1),1);return Vo()==="en"?`${t.stairsSteps} steps, ${i} m wide`:`${t.stairsSteps} pelda\xF1os, ${i} m de ancho`}quote(){let e=Vo()==="en"?`Hi, I designed a pool in the AquaBruma configurator: ${this.describe()}. My design: ${this.link()} . Could you advise me and give me a quote?`:`Hola, dise\xF1\xE9 una piscina en el configurador de AquaBruma: ${this.describe()}. Mi dise\xF1o: ${this.link()} . \xBFMe pueden asesorar y cotizar?`;window.AQAdvisors&&window.AQAdvisors.open({text:e})}copyLink(e){let t=this.link(),i=()=>{let n=e.querySelector("span");if(n){let r=n.textContent;n.textContent=H("\xA1Enlace copiado!","Link copied!"),setTimeout(()=>{n.textContent=r},1800)}};navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(t).then(i,()=>{prompt(H("Copia este enlace:","Copy this link:"),t)}):prompt(H("Copia este enlace:","Copy this link:"),t)}capture(){if(!this.scene)return;let e=this.scene.snapshot(),t=e.width,i=e.height,n=document.createElement("canvas");n.width=t,n.height=i;let r=n.getContext("2d");r.drawImage(e,0,0);let a=Math.round(i*.11),o=r.createLinearGradient(0,i-a*1.6,0,i);o.addColorStop(0,"rgba(6,20,33,0)"),o.addColorStop(1,"rgba(6,20,33,0.82)"),r.fillStyle=o,r.fillRect(0,i-a*1.6,t,a*1.6);let l=Math.max(14,Math.round(i*.03));r.fillStyle="#fff",r.font=`300 ${l*1.3}px Figtree, sans-serif`,r.textBaseline="alphabetic",r.fillText("aquabruma",l,i-a*.62),r.font=`400 ${l*.72}px Figtree, sans-serif`,r.fillStyle="rgba(255,255,255,0.85)";let c=this.metrics();r.fillText(`${Tt(this.state.length,1)} \xD7 ${Tt(this.state.width,1)} m \xB7 ${Tt(this.state.depth,1)} m \xB7 \u2248 ${Tt(c.area,1)} m\xB2  \u2014  ${H("Dise\xF1ado en el configurador de AquaBruma","Designed with the AquaBruma configurator")}`,l,i-a*.22),n.toBlob(h=>{if(!h)return;let u=document.createElement("a");u.href=URL.createObjectURL(h),u.download="mi-piscina-aquabruma.png",document.body.appendChild(u),u.click(),setTimeout(()=>{URL.revokeObjectURL(u.href),u.remove()},500)},"image/png")}},aM={length:{min:3,max:16,step:.5},width:{min:2,max:8,step:.5},depth:{min:.9,max:2.4,step:.1},stairsWidth:{min:.8,max:8,step:.1},stairsSteps:{min:1,max:5,step:1},playaLen:{min:1.2,max:16,step:.1},playaAlto:{min:.2,max:2.2,step:.05},axW:{min:1.2,max:6,step:.1},axL:{min:1,max:6,step:.1},axD:{min:.3,max:2.4,step:.05},spaL:{min:1.6,max:3.6,step:.1},spaW:{min:1.6,max:3.6,step:.1}};var Go=null,pf=()=>Go||(Go=new Dh);function oM(s){try{return JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g,"+").replace(/_/g,"/")))))}catch{return null}}window.AQCfg={open(s){pf().open(s||{})},close(){Go&&Go.close()},instance(){return Go},fromParam(s){let e=oM(s);e&&e.shape?pf().open({state:e}):pf().open({})}};})();
