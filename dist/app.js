(()=>{var vs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},_s={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Hp=0,wd=1,Vp=2;var Hs=1,Gp=2,zr=3,ys=0,Xe=1,Oe=2,Ye=0,bs=1,Vs=2,Sd=3,Ed=4,xc=5;var rn=100,Wp=101,qp=102,Xp=103,Yp=104,Gs=200,$p=201,Zp=202,jp=203,Td=204,Ad=205,la=206,Kp=207,ca=208,Jp=209,Qp=210,tm=211,em=212,im=213,nm=214,Dl=0,Nl=1,Ul=2,wr=3,Fl=4,kl=5,zl=6,Ol=7,vc=0,sm=1,rm=2,yn=0,ha=1,ua=2,da=3,fa=4,pa=5,ma=6,Ws=7;var Rd=300,Ms=301,qs=302,_c=303,yc=304,ga=306,ii=1e3,Rn=1001,Bl=1002,Ue=1003,om=1004;var xa=1005;var ni=1006,bc=1007;var Ln=1008;var wi=1009,Cd=1010,Pd=1011,Or=1012,Mc=1013,bn=1014,Ui=1015,Fe=1016,wc=1017,Sc=1018,ws=1020,Id=35902,Ld=35899,Dd=1021,Nd=1022,Si=1023,Cn=1026,Dn=1027,Ec=1028,Tc=1029,Ss=1030,Ac=1031;var Rc=1033,va=33776,_a=33777,ya=33778,ba=33779,Cc=35840,Pc=35841,Ic=35842,Lc=35843,Dc=36196,Nc=37492,Uc=37496,Fc=37488,kc=37489,Ma=37490,zc=37491,Oc=37808,Bc=37809,Hc=37810,Vc=37811,Gc=37812,Wc=37813,qc=37814,Xc=37815,Yc=37816,$c=37817,Zc=37818,jc=37819,Kc=37820,Jc=37821,Qc=36492,th=36494,eh=36495,ih=36283,nh=36284,wa=36285,sh=36286;var Po=2300,Hl=2301,Il=2302,fd=2303,pd=2400,md=2401,gd=2402;var am=3200;var Br=0,lm=1,Mn="",qe="srgb",Io="srgb-linear",Lo="linear",pe="srgb";var Ll=7680;var cm=519,hm=512,um=513,dm=514,rh=515,fm=516,pm=517,oh=518,mm=519,Ud=35044,ah=35048;var Sa="300 es",mn=2e3,Sr=2001;function Hg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Vg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Do(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function gm(){let n=Do("canvas");return n.style.display="block",n}var sp={},Er=null;function No(...n){let t="THREE."+n.shift();Er?Er("log",t,...n):console.log(t,...n)}function xm(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Gt(...n){n=xm(n);let t="THREE."+n.shift();if(Er)Er("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function qt(...n){n=xm(n);let t="THREE."+n.shift();if(Er)Er("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Os(...n){let t=n.join(" ");t in sp||(sp[t]=!0,Gt(...n))}function vm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var _m={[Dl]:Nl,[Ul]:zl,[Fl]:Ol,[wr]:kl,[Nl]:Dl,[zl]:Ul,[Ol]:Fl,[kl]:wr},gn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},bi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rp=1234567,To=Math.PI/180,Tr=180/Math.PI;function Xn(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(bi[n&255]+bi[n>>8&255]+bi[n>>16&255]+bi[n>>24&255]+"-"+bi[t&255]+bi[t>>8&255]+"-"+bi[t>>16&15|64]+bi[t>>24&255]+"-"+bi[e&63|128]+bi[e>>8&255]+"-"+bi[e>>16&255]+bi[e>>24&255]+bi[i&255]+bi[i>>8&255]+bi[i>>16&255]+bi[i>>24&255]).toLowerCase()}function ee(n,t,e){return Math.max(t,Math.min(e,n))}function Fd(n,t){return(n%t+t)%t}function Gg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Wg(n,t,e){return n!==t?(e-n)/(t-n):0}function Ao(n,t,e){return(1-e)*n+e*t}function qg(n,t,e,i){return Ao(n,t,1-Math.exp(-e*i))}function Xg(n,t=1){return t-Math.abs(Fd(n,t*2)-t)}function Yg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function $g(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Zg(n,t){return n+Math.floor(Math.random()*(t-n+1))}function jg(n,t){return n+Math.random()*(t-n)}function Kg(n){return n*(.5-Math.random())}function Jg(n){n!==void 0&&(rp=n);let t=rp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Qg(n){return n*To}function tx(n){return n*Tr}function ex(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function ix(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function nx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function sx(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),d=o((t+i)/2),f=r((t-i)/2),m=o((t-i)/2),p=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*d,l*f,l*m,a*c);break;case"YZY":n.set(l*m,a*d,l*f,a*c);break;case"ZXZ":n.set(l*f,l*m,a*d,a*c);break;case"XZX":n.set(a*d,l*g,l*p,a*c);break;case"YXY":n.set(l*p,a*d,l*g,a*c);break;case"ZYZ":n.set(l*g,l*p,a*d,a*c);break;default:Gt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function pn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function ve(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var ue={DEG2RAD:To,RAD2DEG:Tr,generateUUID:Xn,clamp:ee,euclideanModulo:Fd,mapLinear:Gg,inverseLerp:Wg,lerp:Ao,damp:qg,pingpong:Xg,smoothstep:Yg,smootherstep:$g,randInt:Zg,randFloat:jg,randFloatSpread:Kg,seededRandom:Jg,degToRad:Qg,radToDeg:tx,isPowerOfTwo:ex,ceilPowerOfTwo:ix,floorPowerOfTwo:nx,setQuaternionFromProperEuler:sx,normalize:ve,denormalize:pn},ot=class n{static{n.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ve=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],d=i[s+2],f=i[s+3],m=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(f!==x||l!==m||c!==p||d!==g){let h=l*m+c*p+d*g+f*x;h<0&&(m=-m,p=-p,g=-g,x=-x,h=-h);let u=1-a;if(h<.9995){let v=Math.acos(h),y=Math.sin(v);u=Math.sin(u*v)/y,a=Math.sin(a*v)/y,l=l*u+m*a,c=c*u+p*a,d=d*u+g*a,f=f*u+x*a}else{l=l*u+m*a,c=c*u+p*a,d=d*u+g*a,f=f*u+x*a;let v=1/Math.sqrt(l*l+c*c+d*d+f*f);l*=v,c*=v,d*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],d=i[s+3],f=r[o],m=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+d*f+l*p-c*m,t[e+1]=l*g+d*m+c*f-a*p,t[e+2]=c*g+d*p+a*m-l*f,t[e+3]=d*g-a*f-l*m-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),d=a(s/2),f=a(r/2),m=l(i/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=m*d*f+c*p*g,this._y=c*p*f-m*d*g,this._z=c*d*g+m*p*f,this._w=c*d*f-m*p*g;break;case"YXZ":this._x=m*d*f+c*p*g,this._y=c*p*f-m*d*g,this._z=c*d*g-m*p*f,this._w=c*d*f+m*p*g;break;case"ZXY":this._x=m*d*f-c*p*g,this._y=c*p*f+m*d*g,this._z=c*d*g+m*p*f,this._w=c*d*f-m*p*g;break;case"ZYX":this._x=m*d*f-c*p*g,this._y=c*p*f+m*d*g,this._z=c*d*g-m*p*f,this._w=c*d*f+m*p*g;break;case"YZX":this._x=m*d*f+c*p*g,this._y=c*p*f+m*d*g,this._z=c*d*g-m*p*f,this._w=c*d*f-m*p*g;break;case"XZY":this._x=m*d*f-c*p*g,this._y=c*p*f-m*d*g,this._z=c*d*g+m*p*f,this._w=c*d*f+m*p*g;break;default:Gt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],d=e[6],f=e[10],m=i+a+f;if(m>0){let p=.5/Math.sqrt(m+1);this._w=.25/p,this._x=(d-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>f){let p=2*Math.sqrt(1+i-a-f);this._w=(d-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-i-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+d)/p}else{let p=2*Math.sqrt(1+f-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,d=e._w;return this._x=i*d+o*a+s*c-r*l,this._y=s*d+o*l+r*a-i*c,this._z=r*d+o*c+i*l-s*a,this._w=o*d-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),d=Math.sin(c);l=Math.sin(l*c)/d,e=Math.sin(e*c)/d,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class n{static{n.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(op.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(op.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),d=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*d,this.y=i+l*d+a*c-r*f,this.z=s+l*f+r*d-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Hu.copy(this).projectOnVector(t),this.sub(Hu)}reflect(t){return this.sub(Hu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hu=new A,op=new Ve,Kt=class n{static{n.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=r,d[5]=l,d[6]=i,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],d=i[4],f=i[7],m=i[2],p=i[5],g=i[8],x=s[0],h=s[3],u=s[6],v=s[1],y=s[4],_=s[7],M=s[2],w=s[5],S=s[8];return r[0]=o*x+a*v+l*M,r[3]=o*h+a*y+l*w,r[6]=o*u+a*_+l*S,r[1]=c*x+d*v+f*M,r[4]=c*h+d*y+f*w,r[7]=c*u+d*_+f*S,r[2]=m*x+p*v+g*M,r[5]=m*h+p*y+g*w,r[8]=m*u+p*_+g*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8];return e*o*d-e*a*c-i*r*d+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8],f=d*o-a*c,m=a*l-d*r,p=c*r-o*l,g=e*f+i*m+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*c-d*i)*x,t[2]=(a*i-s*o)*x,t[3]=m*x,t[4]=(d*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Os("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vu.makeScale(t,e)),this}rotate(t){return Os("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vu.makeRotation(-t)),this}translate(t,e){return Os("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Vu=new Kt,ap=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lp=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rx(){let n={enabled:!0,workingColorSpace:Io,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pe&&(s.r=Yn(s.r),s.g=Yn(s.g),s.b=Yn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pe&&(s.r=Mr(s.r),s.g=Mr(s.g),s.b=Mr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mn?Lo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Os("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Os("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Io]:{primaries:t,whitePoint:i,transfer:Lo,toXYZ:ap,fromXYZ:lp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:i,transfer:pe,toXYZ:ap,fromXYZ:lp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),n}var se=rx();function Yn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Mr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var sr,Vl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{sr===void 0&&(sr=Do("canvas")),sr.width=t.width,sr.height=t.height;let s=sr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=sr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Do("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Yn(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Yn(e[i]/255)*255):e[i]=Yn(e[i]);return{data:e,width:t.width,height:t.height}}else return Gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ox=0,Ar=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=Xn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Gu(s[o].image)):r.push(Gu(s[o]))}else r=Gu(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Gu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Vl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Gt("Texture: Unable to serialize Texture."),{})}var ax=0,Wu=new A,Pi=class n extends gn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Rn,s=Rn,r=ni,o=Ln,a=Si,l=wi,c=n.DEFAULT_ANISOTROPY,d=Mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ax++}),this.uuid=Xn(),this.name="",this.source=new Ar(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Wu).x}get height(){return this.source.getSize(Wu).y}get depth(){return this.source.getSize(Wu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Gt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ii:t.x=t.x-Math.floor(t.x);break;case Rn:t.x=t.x<0?0:1;break;case Bl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ii:t.y=t.y-Math.floor(t.y);break;case Rn:t.y=t.y<0?0:1;break;case Bl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Pi.DEFAULT_IMAGE=null;Pi.DEFAULT_MAPPING=Rd;Pi.DEFAULT_ANISOTROPY=1;var _e=class n{static{n.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],d=l[4],f=l[8],m=l[1],p=l[5],g=l[9],x=l[2],h=l[6],u=l[10];if(Math.abs(d-m)<.01&&Math.abs(f-x)<.01&&Math.abs(g-h)<.01){if(Math.abs(d+m)<.1&&Math.abs(f+x)<.1&&Math.abs(g+h)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(p+1)/2,M=(u+1)/2,w=(d+m)/4,S=(f+x)/4,b=(g+h)/4;return y>_&&y>M?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=w/i,r=S/i):_>M?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=w/s,r=b/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=S/r,s=b/r),this.set(i,s,r,e),this}let v=Math.sqrt((h-g)*(h-g)+(f-x)*(f-x)+(m-d)*(m-d));return Math.abs(v)<.001&&(v=1),this.x=(h-g)/v,this.y=(f-x)/v,this.z=(m-d)/v,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gl=class extends gn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:i.depth},r=new Pi(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ni,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ar(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Me=class extends Gl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Rr=class extends Pi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Uo=class extends Me{constructor(t=1,e=1,i=1,s={}){super(t,e,s),this.isWebGLArrayRenderTarget=!0,this.depth=i,this.texture=new Rr(null,t,e,i),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},Wl=class extends Pi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ut=class n{static{n.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,d,f,m,p,g,x,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,d,f,m,p,g,x,h)}set(t,e,i,s,r,o,a,l,c,d,f,m,p,g,x,h){let u=this.elements;return u[0]=t,u[4]=e,u[8]=i,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=d,u[10]=f,u[14]=m,u[3]=p,u[7]=g,u[11]=x,u[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/rr.setFromMatrixColumn(t,0).length(),r=1/rr.setFromMatrixColumn(t,1).length(),o=1/rr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let m=o*d,p=o*f,g=a*d,x=a*f;e[0]=l*d,e[4]=-l*f,e[8]=c,e[1]=p+g*c,e[5]=m-x*c,e[9]=-a*l,e[2]=x-m*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let m=l*d,p=l*f,g=c*d,x=c*f;e[0]=m+x*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*d,e[9]=-a,e[2]=p*a-g,e[6]=x+m*a,e[10]=o*l}else if(t.order==="ZXY"){let m=l*d,p=l*f,g=c*d,x=c*f;e[0]=m-x*a,e[4]=-o*f,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*d,e[9]=x-m*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let m=o*d,p=o*f,g=a*d,x=a*f;e[0]=l*d,e[4]=g*c-p,e[8]=m*c+x,e[1]=l*f,e[5]=x*c+m,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let m=o*l,p=o*c,g=a*l,x=a*c;e[0]=l*d,e[4]=x-m*f,e[8]=g*f+p,e[1]=f,e[5]=o*d,e[9]=-a*d,e[2]=-c*d,e[6]=p*f+g,e[10]=m-x*f}else if(t.order==="XZY"){let m=o*l,p=o*c,g=a*l,x=a*c;e[0]=l*d,e[4]=-f,e[8]=c*d,e[1]=m*f+x,e[5]=o*d,e[9]=p*f-g,e[2]=g*f-p,e[6]=a*d,e[10]=x*f+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lx,t,cx)}lookAt(t,e,i){let s=this.elements;return Vi.subVectors(t,e),Vi.lengthSq()===0&&(Vi.z=1),Vi.normalize(),ls.crossVectors(i,Vi),ls.lengthSq()===0&&(Math.abs(i.z)===1?Vi.x+=1e-4:Vi.z+=1e-4,Vi.normalize(),ls.crossVectors(i,Vi)),ls.normalize(),sl.crossVectors(Vi,ls),s[0]=ls.x,s[4]=sl.x,s[8]=Vi.x,s[1]=ls.y,s[5]=sl.y,s[9]=Vi.y,s[2]=ls.z,s[6]=sl.z,s[10]=Vi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],d=i[1],f=i[5],m=i[9],p=i[13],g=i[2],x=i[6],h=i[10],u=i[14],v=i[3],y=i[7],_=i[11],M=i[15],w=s[0],S=s[4],b=s[8],E=s[12],R=s[1],I=s[5],L=s[9],N=s[13],P=s[2],F=s[6],U=s[10],V=s[14],J=s[3],H=s[7],Z=s[11],j=s[15];return r[0]=o*w+a*R+l*P+c*J,r[4]=o*S+a*I+l*F+c*H,r[8]=o*b+a*L+l*U+c*Z,r[12]=o*E+a*N+l*V+c*j,r[1]=d*w+f*R+m*P+p*J,r[5]=d*S+f*I+m*F+p*H,r[9]=d*b+f*L+m*U+p*Z,r[13]=d*E+f*N+m*V+p*j,r[2]=g*w+x*R+h*P+u*J,r[6]=g*S+x*I+h*F+u*H,r[10]=g*b+x*L+h*U+u*Z,r[14]=g*E+x*N+h*V+u*j,r[3]=v*w+y*R+_*P+M*J,r[7]=v*S+y*I+_*F+M*H,r[11]=v*b+y*L+_*U+M*Z,r[15]=v*E+y*N+_*V+M*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],d=t[2],f=t[6],m=t[10],p=t[14],g=t[3],x=t[7],h=t[11],u=t[15],v=l*p-c*m,y=a*p-c*f,_=a*m-l*f,M=o*p-c*d,w=o*m-l*d,S=o*f-a*d;return e*(x*v-h*y+u*_)-i*(g*v-h*M+u*w)+s*(g*y-x*M+u*S)-r*(g*_-x*w+h*S)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],d=t[10];return e*(o*d-a*c)-i*(r*d-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8],f=t[9],m=t[10],p=t[11],g=t[12],x=t[13],h=t[14],u=t[15],v=e*a-i*o,y=e*l-s*o,_=e*c-r*o,M=i*l-s*a,w=i*c-r*a,S=s*c-r*l,b=d*x-f*g,E=d*h-m*g,R=d*u-p*g,I=f*h-m*x,L=f*u-p*x,N=m*u-p*h,P=v*N-y*L+_*I+M*R-w*E+S*b;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/P;return t[0]=(a*N-l*L+c*I)*F,t[1]=(s*L-i*N-r*I)*F,t[2]=(x*S-h*w+u*M)*F,t[3]=(m*w-f*S-p*M)*F,t[4]=(l*R-o*N-c*E)*F,t[5]=(e*N-s*R+r*E)*F,t[6]=(h*_-g*S-u*y)*F,t[7]=(d*S-m*_+p*y)*F,t[8]=(o*L-a*R+c*b)*F,t[9]=(i*R-e*L-r*b)*F,t[10]=(g*w-x*_+u*v)*F,t[11]=(f*_-d*w-p*v)*F,t[12]=(a*E-o*I-l*b)*F,t[13]=(e*I-i*E+s*b)*F,t[14]=(x*y-g*M-h*v)*F,t[15]=(d*M-f*y+m*v)*F,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,d=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,d*a+i,d*l-s*o,0,c*l-s*a,d*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,d=o+o,f=a+a,m=r*c,p=r*d,g=r*f,x=o*d,h=o*f,u=a*f,v=l*c,y=l*d,_=l*f,M=i.x,w=i.y,S=i.z;return s[0]=(1-(x+u))*M,s[1]=(p+_)*M,s[2]=(g-y)*M,s[3]=0,s[4]=(p-_)*w,s[5]=(1-(m+u))*w,s[6]=(h+v)*w,s[7]=0,s[8]=(g+y)*S,s[9]=(h-v)*S,s[10]=(1-(m+x))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=rr.set(s[0],s[1],s[2]).length(),a=rr.set(s[4],s[5],s[6]).length(),l=rr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),un.copy(this);let c=1/o,d=1/a,f=1/l;return un.elements[0]*=c,un.elements[1]*=c,un.elements[2]*=c,un.elements[4]*=d,un.elements[5]*=d,un.elements[6]*=d,un.elements[8]*=f,un.elements[9]*=f,un.elements[10]*=f,e.setFromRotationMatrix(un),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=mn,l=!1){let c=this.elements,d=2*r/(e-t),f=2*r/(i-s),m=(e+t)/(e-t),p=(i+s)/(i-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===mn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Sr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=mn,l=!1){let c=this.elements,d=2/(e-t),f=2/(i-s),m=-(e+t)/(e-t),p=-(i+s)/(i-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===mn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Sr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},rr=new A,un=new ut,lx=new A(0,0,0),cx=new A(1,1,1),ls=new A,sl=new A,Vi=new A,cp=new ut,hp=new Ve,Pn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],d=s[9],f=s[2],m=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ee(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(m,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:Gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return cp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hp.setFromEuler(this),this.setFromQuaternion(hp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pn.DEFAULT_ORDER="XYZ";var Cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hx=0,up=new A,or=new Ve,Bn=new ut,rl=new A,go=new A,ux=new A,dx=new Ve,dp=new A(1,0,0),fp=new A(0,1,0),pp=new A(0,0,1),mp={type:"added"},fx={type:"removed"},ar={type:"childadded",child:null},qu={type:"childremoved",child:null},me=class n extends gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hx++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new A,e=new Pn,i=new Ve,s=new A(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new Kt}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.multiply(or),this}rotateOnWorldAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.premultiply(or),this}rotateX(t){return this.rotateOnAxis(dp,t)}rotateY(t){return this.rotateOnAxis(fp,t)}rotateZ(t){return this.rotateOnAxis(pp,t)}translateOnAxis(t,e){return up.copy(t).applyQuaternion(this.quaternion),this.position.add(up.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(dp,t)}translateY(t){return this.translateOnAxis(fp,t)}translateZ(t){return this.translateOnAxis(pp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?rl.copy(t):rl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(go,rl,this.up):Bn.lookAt(rl,go,this.up),this.quaternion.setFromRotationMatrix(Bn),s&&(Bn.extractRotation(s.matrixWorld),or.setFromRotationMatrix(Bn),this.quaternion.premultiply(or.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mp),ar.child=t,this.dispatchEvent(ar),ar.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fx),qu.child=t,this.dispatchEvent(qu),qu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mp),ar.child=t,this.dispatchEvent(ar),ar.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,t,ux),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,dx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),d=o(t.images),f=o(t.shapes),m=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),f.length>0&&(i.shapes=f),m.length>0&&(i.skeletons=m),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let d=a[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};me.DEFAULT_UP=new A(0,1,0);me.DEFAULT_MATRIX_AUTO_UPDATE=!0;me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wt=class extends me{constructor(){super(),this.isGroup=!0,this.type="Group"}},px={type:"move"},Pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let h=e.getJointPose(x,i),u=this._getHandJoint(c,x);h!==null&&(u.matrix.fromArray(h.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=h.radius),u.visible=h!==null}let d=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],m=d.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&m>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&m<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(px)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Wt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ym={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},ol={h:0,s:0,l:0};function Xu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var wt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=i,se.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=se.workingColorSpace){if(t=Fd(t,1),e=ee(e,0,1),i=ee(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Xu(o,r,t+1/3),this.g=Xu(o,r,t),this.b=Xu(o,r,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,e=qe){function i(r){r!==void 0&&parseFloat(r)<1&&Gt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Gt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Gt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){let i=ym[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Gt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yn(t.r),this.g=Yn(t.g),this.b=Yn(t.b),this}copyLinearToSRGB(t){return this.r=Mr(t.r),this.g=Mr(t.g),this.b=Mr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return se.workingToColorSpace(Mi.copy(this),t),Math.round(ee(Mi.r*255,0,255))*65536+Math.round(ee(Mi.g*255,0,255))*256+Math.round(ee(Mi.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(Mi.copy(this),e);let i=Mi.r,s=Mi.g,r=Mi.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,d=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=d<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(Mi.copy(this),e),t.r=Mi.r,t.g=Mi.g,t.b=Mi.b,t}getStyle(t=qe){se.workingToColorSpace(Mi.copy(this),t);let e=Mi.r,i=Mi.g,s=Mi.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(cs),this.setHSL(cs.h+t,cs.s+e,cs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(cs),t.getHSL(ol);let i=Ao(cs.h,ol.h,e),s=Ao(cs.s,ol.s,e),r=Ao(cs.l,ol.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mi=new wt;wt.NAMES=ym;var Fo=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new wt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},xn=class extends me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},dn=new A,Hn=new A,Yu=new A,Vn=new A,lr=new A,cr=new A,gp=new A,$u=new A,Zu=new A,ju=new A,Ku=new _e,Ju=new _e,Qu=new _e,qn=class n{constructor(t=new A,e=new A,i=new A){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),dn.subVectors(t,e),s.cross(dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){dn.subVectors(s,e),Hn.subVectors(i,e),Yu.subVectors(t,e);let o=dn.dot(dn),a=dn.dot(Hn),l=dn.dot(Yu),c=Hn.dot(Hn),d=Hn.dot(Yu),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let m=1/f,p=(c*l-a*d)*m,g=(o*d-a*l)*m;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vn.x),l.addScaledVector(o,Vn.y),l.addScaledVector(a,Vn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Ku.setScalar(0),Ju.setScalar(0),Qu.setScalar(0),Ku.fromBufferAttribute(t,e),Ju.fromBufferAttribute(t,i),Qu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ku,r.x),o.addScaledVector(Ju,r.y),o.addScaledVector(Qu,r.z),o}static isFrontFacing(t,e,i,s){return dn.subVectors(i,e),Hn.subVectors(t,e),dn.cross(Hn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return dn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),dn.cross(Hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;lr.subVectors(s,i),cr.subVectors(r,i),$u.subVectors(t,i);let l=lr.dot($u),c=cr.dot($u);if(l<=0&&c<=0)return e.copy(i);Zu.subVectors(t,s);let d=lr.dot(Zu),f=cr.dot(Zu);if(d>=0&&f<=d)return e.copy(s);let m=l*f-d*c;if(m<=0&&l>=0&&d<=0)return o=l/(l-d),e.copy(i).addScaledVector(lr,o);ju.subVectors(t,r);let p=lr.dot(ju),g=cr.dot(ju);if(g>=0&&p<=g)return e.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(cr,a);let h=d*g-p*f;if(h<=0&&f-d>=0&&p-g>=0)return gp.subVectors(r,s),a=(f-d)/(f-d+(p-g)),e.copy(s).addScaledVector(gp,a);let u=1/(h+x+m);return o=x*u,a=m*u,e.copy(i).addScaledVector(lr,o).addScaledVector(cr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ii=class{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,fn):fn.fromBufferAttribute(r,o),fn.applyMatrix4(t.matrixWorld),this.expandByPoint(fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),al.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),al.copy(i.boundingBox)),al.applyMatrix4(t.matrixWorld),this.union(al)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fn),fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xo),ll.subVectors(this.max,xo),hr.subVectors(t.a,xo),ur.subVectors(t.b,xo),dr.subVectors(t.c,xo),hs.subVectors(ur,hr),us.subVectors(dr,ur),Us.subVectors(hr,dr);let e=[0,-hs.z,hs.y,0,-us.z,us.y,0,-Us.z,Us.y,hs.z,0,-hs.x,us.z,0,-us.x,Us.z,0,-Us.x,-hs.y,hs.x,0,-us.y,us.x,0,-Us.y,Us.x,0];return!td(e,hr,ur,dr,ll)||(e=[1,0,0,0,1,0,0,0,1],!td(e,hr,ur,dr,ll))?!1:(cl.crossVectors(hs,us),e=[cl.x,cl.y,cl.z],td(e,hr,ur,dr,ll))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Gn=[new A,new A,new A,new A,new A,new A,new A,new A],fn=new A,al=new Ii,hr=new A,ur=new A,dr=new A,hs=new A,us=new A,Us=new A,xo=new A,ll=new A,cl=new A,Fs=new A;function td(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Fs.fromArray(n,r);let a=s.x*Math.abs(Fs.x)+s.y*Math.abs(Fs.y)+s.z*Math.abs(Fs.z),l=t.dot(Fs),c=e.dot(Fs),d=i.dot(Fs);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}var Je=new A,hl=new ot,mx=0,Qt=class extends gn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ud,this.updateRanges=[],this.gpuType=Ui,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)hl.fromBufferAttribute(this,e),hl.applyMatrix3(t),this.setXY(e,hl.x,hl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=pn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ve(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=pn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=pn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=pn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=pn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array),s=ve(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array),s=ve(s,this.array),r=ve(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var ko=class extends Qt{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var zo=class extends Qt{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ne=class extends Qt{constructor(t,e,i){super(new Float32Array(t),e,i)}},gx=new Ii,vo=new A,ed=new A,en=class{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):gx.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vo.subVectors(t,this.center);let e=vo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(vo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ed.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vo.copy(t.center).add(ed)),this.expandByPoint(vo.copy(t.center).sub(ed))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},xx=0,tn=new ut,id=new me,fr=new A,Gi=new Ii,_o=new Ii,hi=new A,$t=class n extends gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xx++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hg(t)?zo:ko)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return tn.makeRotationFromQuaternion(t),this.applyMatrix4(tn),this}rotateX(t){return tn.makeRotationX(t),this.applyMatrix4(tn),this}rotateY(t){return tn.makeRotationY(t),this.applyMatrix4(tn),this}rotateZ(t){return tn.makeRotationZ(t),this.applyMatrix4(tn),this}translate(t,e,i){return tn.makeTranslation(t,e,i),this.applyMatrix4(tn),this}scale(t,e,i){return tn.makeScale(t,e,i),this.applyMatrix4(tn),this}lookAt(t){return id.lookAt(t),id.updateMatrix(),this.applyMatrix4(id.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Gi.setFromBufferAttribute(r),this.morphTargetsRelative?(hi.addVectors(this.boundingBox.min,Gi.min),this.boundingBox.expandByPoint(hi),hi.addVectors(this.boundingBox.max,Gi.max),this.boundingBox.expandByPoint(hi)):(this.boundingBox.expandByPoint(Gi.min),this.boundingBox.expandByPoint(Gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new en);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){let i=this.boundingSphere.center;if(Gi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];_o.setFromBufferAttribute(a),this.morphTargetsRelative?(hi.addVectors(Gi.min,_o.min),Gi.expandByPoint(hi),hi.addVectors(Gi.max,_o.max),Gi.expandByPoint(hi)):(Gi.expandByPoint(_o.min),Gi.expandByPoint(_o.max))}Gi.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)hi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(hi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)hi.fromBufferAttribute(a,c),l&&(fr.fromBufferAttribute(t,c),hi.add(fr)),s=Math.max(s,i.distanceToSquared(hi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Qt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[];for(let b=0;b<i.count;b++)a[b]=new A,l[b]=new A;let c=new A,d=new A,f=new A,m=new ot,p=new ot,g=new ot,x=new A,h=new A;function u(b,E,R){c.fromBufferAttribute(i,b),d.fromBufferAttribute(i,E),f.fromBufferAttribute(i,R),m.fromBufferAttribute(r,b),p.fromBufferAttribute(r,E),g.fromBufferAttribute(r,R),d.sub(c),f.sub(c),p.sub(m),g.sub(m);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(x.copy(d).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(I),h.copy(f).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(I),a[b].add(x),a[E].add(x),a[R].add(x),l[b].add(h),l[E].add(h),l[R].add(h))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let b=0,E=v.length;b<E;++b){let R=v[b],I=R.start,L=R.count;for(let N=I,P=I+L;N<P;N+=3)u(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let y=new A,_=new A,M=new A,w=new A;function S(b){M.fromBufferAttribute(s,b),w.copy(M);let E=a[b];y.copy(E),y.sub(M.multiplyScalar(M.dot(E))).normalize(),_.crossVectors(w,E);let I=_.dot(l[b])<0?-1:1;o.setXYZW(b,y.x,y.y,y.z,I)}for(let b=0,E=v.length;b<E;++b){let R=v[b],I=R.start,L=R.count;for(let N=I,P=I+L;N<P;N+=3)S(t.getX(N+0)),S(t.getX(N+1)),S(t.getX(N+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Qt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let m=0,p=i.count;m<p;m++)i.setXYZ(m,0,0,0);let s=new A,r=new A,o=new A,a=new A,l=new A,c=new A,d=new A,f=new A;if(t)for(let m=0,p=t.count;m<p;m+=3){let g=t.getX(m+0),x=t.getX(m+1),h=t.getX(m+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,h),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,h),a.add(d),l.add(d),c.add(d),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(h,c.x,c.y,c.z)}else for(let m=0,p=e.count;m<p;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),o.fromBufferAttribute(e,m+2),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),i.setXYZ(m+0,d.x,d.y,d.z),i.setXYZ(m+1,d.x,d.y,d.z),i.setXYZ(m+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)hi.fromBufferAttribute(t,e),hi.normalize(),t.setXYZ(e,hi.x,hi.y,hi.z)}toNonIndexed(){function t(a,l){let c=a.array,d=a.itemSize,f=a.normalized,m=new c.constructor(l.length*d),p=0,g=0;for(let x=0,h=l.length;x<h;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*d;for(let u=0;u<d;u++)m[g++]=c[p++]}return new Qt(m,d,f)}if(this.index===null)return Gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let d=0,f=c.length;d<f;d++){let m=c[d],p=t(m,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let f=0,m=c.length;f<m;f++){let p=c[f];d.push(p.toJSON(t.data))}d.length>0&&(s[l]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(e))}let r=t.morphAttributes;for(let c in r){let d=[],f=r[c];for(let m=0,p=f.length;m<p;m++)d.push(f[m].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,d=o.length;c<d;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ud,this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}},Ci=new A,Ir=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ci.fromBufferAttribute(this,e),Ci.applyMatrix4(t),this.setXYZ(e,Ci.x,Ci.y,Ci.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ci.fromBufferAttribute(this,e),Ci.applyNormalMatrix(t),this.setXYZ(e,Ci.x,Ci.y,Ci.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ci.fromBufferAttribute(this,e),Ci.transformDirection(t),this.setXYZ(e,Ci.x,Ci.y,Ci.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=pn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ve(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=pn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=pn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=pn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=pn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array),s=ve(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array),s=ve(s,this.array),r=ve(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){No("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Qt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){No("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},nd=new A,vx=new A,_x=new Kt,Wi=class{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=nd.subVectors(i,e).cross(vx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(nd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||_x.getNormalMatrix(t),s=this.coplanarPoint(nd).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},yx=0,qi=class extends gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yx++}),this.uuid=Xn(),this.name="",this.type="Material",this.blending=bs,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Td,this.blendDst=Ad,this.blendEquation=rn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ll,this.stencilZFail=Ll,this.stencilZPass=Ll,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Gt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Wi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ot().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ot().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Lr=class extends qi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},pr,yo=new A,mr=new A,gr=new A,xr=new ot,bo=new ot,bm=new ut,ul=new A,Mo=new A,dl=new A,xp=new ot,sd=new ot,vp=new ot,Bo=class extends me{constructor(t=new Lr){if(super(),this.isSprite=!0,this.type="Sprite",pr===void 0){pr=new $t;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Oo(e,5);pr.setIndex([0,1,2,0,2,3]),pr.setAttribute("position",new Ir(i,3,0,!1)),pr.setAttribute("uv",new Ir(i,2,3,!1))}this.geometry=pr,this.material=t,this.center=new ot(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&qt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),mr.setFromMatrixScale(this.matrixWorld),bm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),gr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&mr.multiplyScalar(-gr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;fl(ul.set(-.5,-.5,0),gr,o,mr,s,r),fl(Mo.set(.5,-.5,0),gr,o,mr,s,r),fl(dl.set(.5,.5,0),gr,o,mr,s,r),xp.set(0,0),sd.set(1,0),vp.set(1,1);let a=t.ray.intersectTriangle(ul,Mo,dl,!1,yo);if(a===null&&(fl(Mo.set(-.5,.5,0),gr,o,mr,s,r),sd.set(0,1),a=t.ray.intersectTriangle(ul,dl,Mo,!1,yo),a===null))return;let l=t.ray.origin.distanceTo(yo);l<t.near||l>t.far||e.push({distance:l,point:yo.clone(),uv:qn.getInterpolation(yo,ul,Mo,dl,xp,sd,vp,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function fl(n,t,e,i,s,r){xr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(bo.x=r*xr.x-s*xr.y,bo.y=s*xr.x+r*xr.y):bo.copy(xr),n.copy(t),n.x+=bo.x,n.y+=bo.y,n.applyMatrix4(bm)}var Wn=new A,rd=new A,pl=new A,ml=new A,$n=class{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wn.copy(this.origin).addScaledVector(this.direction,e),Wn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){rd.copy(t).add(e).multiplyScalar(.5),pl.copy(e).sub(t).normalize(),ml.copy(this.origin).sub(rd);let r=t.distanceTo(e)*.5,o=-this.direction.dot(pl),a=ml.dot(this.direction),l=-ml.dot(pl),c=ml.lengthSq(),d=Math.abs(1-o*o),f,m,p,g;if(d>0)if(f=o*l-a,m=o*a-l,g=r*d,f>=0)if(m>=-g)if(m<=g){let x=1/d;f*=x,m*=x,p=f*(f+o*m+2*a)+m*(o*f+m+2*l)+c}else m=r,f=Math.max(0,-(o*m+a)),p=-f*f+m*(m+2*l)+c;else m=-r,f=Math.max(0,-(o*m+a)),p=-f*f+m*(m+2*l)+c;else m<=-g?(f=Math.max(0,-(-o*r+a)),m=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+m*(m+2*l)+c):m<=g?(f=0,m=Math.min(Math.max(-r,-l),r),p=m*(m+2*l)+c):(f=Math.max(0,-(o*r+a)),m=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+m*(m+2*l)+c);else m=o>0?-r:r,f=Math.max(0,-(o*m+a)),p=-f*f+m*(m+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(rd).addScaledVector(pl,m),p}intersectSphere(t,e){if(t.radius<0)return null;Wn.subVectors(t.center,this.origin);let i=Wn.dot(this.direction),s=Wn.dot(Wn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,m=this.origin;return c>=0?(i=(t.min.x-m.x)*c,s=(t.max.x-m.x)*c):(i=(t.max.x-m.x)*c,s=(t.min.x-m.x)*c),d>=0?(r=(t.min.y-m.y)*d,o=(t.max.y-m.y)*d):(r=(t.max.y-m.y)*d,o=(t.min.y-m.y)*d),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-m.z)*f,l=(t.max.z-m.z)*f):(a=(t.max.z-m.z)*f,l=(t.min.z-m.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Wn)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,d=a.z,f=t.x-o.x,m=t.y-o.y,p=t.z-o.z,g=e.x-o.x,x=e.y-o.y,h=e.z-o.z,u=i.x-o.x,v=i.y-o.y,y=i.z-o.z,_=Math.abs(l),M=Math.abs(c),w=Math.abs(d),S,b,E,R,I,L,N,P,F,U,V,J;if(_>=M&&_>=w?(E=l,L=f,F=g,J=u,l>=0?(S=c,b=d,R=m,I=p,N=x,P=h,U=v,V=y):(S=d,b=c,R=p,I=m,N=h,P=x,U=y,V=v)):M>=w?(E=c,L=m,F=x,J=v,c>=0?(S=d,b=l,R=p,I=f,N=h,P=g,U=y,V=u):(S=l,b=d,R=f,I=p,N=g,P=h,U=u,V=y)):(E=d,L=p,F=h,J=y,d>=0?(S=l,b=c,R=f,I=m,N=g,P=x,U=u,V=v):(S=c,b=l,R=m,I=f,N=x,P=g,U=v,V=u)),E===0)return null;let H=S/E,Z=b/E,j=1/E,Q=R-H*L,at=I-Z*L,ht=N-H*F,xt=P-Z*F,Rt=U-H*J,Y=V-Z*J,K=Rt*xt-Y*ht,ft=Q*Y-at*Rt,B=ht*at-xt*Q;if(s){if(K<0||ft<0||B<0)return null}else if((K<0||ft<0||B<0)&&(K>0||ft>0||B>0))return null;let it=K+ft+B;if(it===0)return null;let mt=j*(K*L+ft*F+B*J);return(it>0?mt<0:mt>0)?null:this.at(mt/it,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vn=class extends qi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},_p=new ut,ks=new $n,gl=new en,yp=new A,xl=new A,vl=new A,_l=new A,od=new A,yl=new A,bp=new A,bl=new A,Bt=class extends me{constructor(t=new $t,e=new vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){yl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let d=a[l],f=r[l];d!==0&&(od.fromBufferAttribute(f,t),o?yl.addScaledVector(od,d):yl.addScaledVector(od.sub(e),d))}e.add(yl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),gl.copy(i.boundingSphere),gl.applyMatrix4(r),ks.copy(t.ray).recast(t.near),!(gl.containsPoint(ks.origin)===!1&&(ks.intersectSphere(gl,yp)===null||ks.origin.distanceToSquared(yp)>(t.far-t.near)**2))&&(_p.copy(r).invert(),ks.copy(t.ray).applyMatrix4(_p),!(i.boundingBox!==null&&ks.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ks)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,f=r.attributes.normal,m=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=m.length;g<x;g++){let h=m[g],u=o[h.materialIndex],v=Math.max(h.start,p.start),y=Math.min(a.count,Math.min(h.start+h.count,p.start+p.count));for(let _=v,M=y;_<M;_+=3){let w=a.getX(_),S=a.getX(_+1),b=a.getX(_+2);s=Ml(this,u,t,i,c,d,f,w,S,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=h.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let h=g,u=x;h<u;h+=3){let v=a.getX(h),y=a.getX(h+1),_=a.getX(h+2);s=Ml(this,o,t,i,c,d,f,v,y,_),s&&(s.faceIndex=Math.floor(h/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=m.length;g<x;g++){let h=m[g],u=o[h.materialIndex],v=Math.max(h.start,p.start),y=Math.min(l.count,Math.min(h.start+h.count,p.start+p.count));for(let _=v,M=y;_<M;_+=3){let w=_,S=_+1,b=_+2;s=Ml(this,u,t,i,c,d,f,w,S,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=h.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let h=g,u=x;h<u;h+=3){let v=h,y=h+1,_=h+2;s=Ml(this,o,t,i,c,d,f,v,y,_),s&&(s.faceIndex=Math.floor(h/3),e.push(s))}}}};function bx(n,t,e,i,s,r,o,a){let l;if(t.side===Xe?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===ys,a),l===null)return null;bl.copy(a),bl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(bl);return c<e.near||c>e.far?null:{distance:c,point:bl.clone(),object:n}}function Ml(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,xl),n.getVertexPosition(l,vl),n.getVertexPosition(c,_l);let d=bx(n,t,e,i,xl,vl,_l,bp);if(d){let f=new A;qn.getBarycoord(bp,xl,vl,_l,f),s&&(d.uv=qn.getInterpolatedAttribute(s,a,l,c,f,new ot)),r&&(d.uv1=qn.getInterpolatedAttribute(r,a,l,c,f,new ot)),o&&(d.normal=qn.getInterpolatedAttribute(o,a,l,c,f,new A),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let m={a,b:l,c,normal:new A,materialIndex:0};qn.getNormal(xl,vl,_l,m.normal),d.face=m,d.barycoord=f}return d}var _n=class extends Pi{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Ue,d=Ue,f,m){super(null,o,a,l,c,d,s,r,f,m),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zn=class extends Qt{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},vr=new ut,Mp=new ut,wl=[],wp=new Ii,Mx=new ut,wo=new Bt,So=new en,ui=class extends Bt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Zn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Mx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,vr),wp.copy(t.boundingBox).applyMatrix4(vr),this.boundingBox.union(wp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new en),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,vr),So.copy(t.boundingSphere).applyMatrix4(vr),this.boundingSphere.union(So)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(wo.geometry=this.geometry,wo.material=this.material,wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),So.copy(this.boundingSphere),So.applyMatrix4(i),t.ray.intersectsSphere(So)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vr),Mp.multiplyMatrices(i,vr),wo.matrixWorld=Mp,wo.raycast(t,wl);for(let o=0,a=wl.length;o<a;o++){let l=wl[o];l.instanceId=r,l.object=this,e.push(l)}wl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Zn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new _n(new Float32Array(s*this.count),s,this.count,Ec,Ui));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},zs=new en,wx=new ot(.5,.5),Sl=new A,Dr=class{constructor(t=new Wi,e=new Wi,i=new Wi,s=new Wi,r=new Wi,o=new Wi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=mn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],d=r[4],f=r[5],m=r[6],p=r[7],g=r[8],x=r[9],h=r[10],u=r[11],v=r[12],y=r[13],_=r[14],M=r[15];if(s[0].setComponents(c-o,p-d,u-g,M-v).normalize(),s[1].setComponents(c+o,p+d,u+g,M+v).normalize(),s[2].setComponents(c+a,p+f,u+x,M+y).normalize(),s[3].setComponents(c-a,p-f,u-x,M-y).normalize(),i)s[4].setComponents(l,m,h,_).normalize(),s[5].setComponents(c-l,p-m,u-h,M-_).normalize();else if(s[4].setComponents(c-l,p-m,u-h,M-_).normalize(),e===mn)s[5].setComponents(c+l,p+m,u+h,M+_).normalize();else if(e===Sr)s[5].setComponents(l,m,h,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(t){zs.center.set(0,0,0);let e=wx.distanceTo(t.center);return zs.radius=.7071067811865476+e,zs.applyMatrix4(t.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Sl.x=s.normal.x>0?t.max.x:t.min.x,Sl.y=s.normal.y>0?t.max.y:t.min.y,Sl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Sl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ql=class extends qi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Xl=new A,Yl=new A,Sp=new ut,Eo=new $n,El=new en,ad=new A,Ep=new A,$l=class extends me{constructor(t=new $t,e=new ql){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Xl.fromBufferAttribute(e,s-1),Yl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Xl.distanceTo(Yl);t.setAttribute("lineDistance",new ne(i,1))}else Gt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),El.copy(i.boundingSphere),El.applyMatrix4(s),El.radius+=r,t.ray.intersectsSphere(El)===!1)return;Sp.copy(s).invert(),Eo.copy(t.ray).applyMatrix4(Sp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,d=i.index,m=i.attributes.position;if(d!==null){let p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=p,h=g-1;x<h;x+=c){let u=d.getX(x),v=d.getX(x+1),y=Tl(this,t,Eo,l,u,v,x);y&&e.push(y)}if(this.isLineLoop){let x=d.getX(g-1),h=d.getX(p),u=Tl(this,t,Eo,l,x,h,g-1);u&&e.push(u)}}else{let p=Math.max(0,o.start),g=Math.min(m.count,o.start+o.count);for(let x=p,h=g-1;x<h;x+=c){let u=Tl(this,t,Eo,l,x,x+1,x);u&&e.push(u)}if(this.isLineLoop){let x=Tl(this,t,Eo,l,g-1,p,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Tl(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(Xl.fromBufferAttribute(a,s),Yl.fromBufferAttribute(a,r),e.distanceSqToSegment(Xl,Yl,ad,Ep)>i)return;ad.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ad);if(!(c<t.near||c>t.far))return{distance:c,point:Ep.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Tp=new A,Ap=new A,Ho=class extends $l{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Tp.fromBufferAttribute(e,s),Ap.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Tp.distanceTo(Ap);t.setAttribute("lineDistance",new ne(i,1))}else Gt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Nr=class extends qi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Rp=new ut,xd=new $n,Al=new en,Rl=new A,Vo=class extends me{constructor(t=new $t,e=new Nr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Al.copy(i.boundingSphere),Al.applyMatrix4(s),Al.radius+=r,t.ray.intersectsSphere(Al)===!1)return;Rp.copy(s).invert(),xd.copy(t.ray).applyMatrix4(Rp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let m=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=m,x=p;g<x;g++){let h=c.getX(g);Rl.fromBufferAttribute(f,h),Cp(Rl,h,l,s,t,e,this)}}else{let m=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let g=m,x=p;g<x;g++)Rl.fromBufferAttribute(f,g),Cp(Rl,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Cp(n,t,e,i,s,r,o){let a=xd.distanceSqToPoint(n);if(a<e){let l=new A;xd.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Go=class extends Pi{constructor(t=[],e=Ms,i,s,r,o,a,l,c,d){super(t,e,i,s,r,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xi=class extends Pi{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var In=class extends Pi{constructor(t,e,i=bn,s,r,o,a=Ue,l=Ue,c,d=Cn,f=1){if(d!==Cn&&d!==Dn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:f};super(m,s,r,o,a,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ar(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Zl=class extends In{constructor(t,e=bn,i=Ms,s,r,o=Ue,a=Ue,l,c=Cn){let d={width:t,height:t,depth:1},f=[d,d,d,d,d,d];super(t,t,e,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Wo=class extends Pi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ni=class n extends $t{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],d=[],f=[],m=0,p=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(f,2));function g(x,h,u,v,y,_,M,w,S,b,E){let R=_/S,I=M/b,L=_/2,N=M/2,P=w/2,F=S+1,U=b+1,V=0,J=0,H=new A;for(let Z=0;Z<U;Z++){let j=Z*I-N;for(let Q=0;Q<F;Q++){let at=Q*R-L;H[x]=at*v,H[h]=j*y,H[u]=P,c.push(H.x,H.y,H.z),H[x]=0,H[h]=0,H[u]=w>0?1:-1,d.push(H.x,H.y,H.z),f.push(Q/S),f.push(1-Z/b),V+=1}}for(let Z=0;Z<b;Z++)for(let j=0;j<S;j++){let Q=m+j+F*Z,at=m+j+F*(Z+1),ht=m+(j+1)+F*(Z+1),xt=m+(j+1)+F*Z;l.push(Q,at,xt),l.push(at,ht,xt),J+=6}a.addGroup(p,J,E),p+=J,m+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},qo=class n extends $t{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],d=e/2,f=Math.PI/2*t,m=e,p=2*f+m,g=i*2+r,x=s+1,h=new A,u=new A;for(let v=0;v<=g;v++){let y=0,_=0,M=0,w=0;if(v<=i){let E=v/i,R=E*Math.PI/2;_=-d-t*Math.cos(R),M=t*Math.sin(R),w=-t*Math.cos(R),y=E*f}else if(v<=i+r){let E=(v-i)/r;_=-d+E*e,M=t,w=0,y=f+E*m}else{let E=(v-i-r)/i,R=E*Math.PI/2;_=d+t*Math.sin(R),M=t*Math.cos(R),w=t*Math.sin(R),y=f+m+E*f}let S=Math.max(0,Math.min(1,y/p)),b=0;v===0?b=.5/s:v===g&&(b=-.5/s);for(let E=0;E<=s;E++){let R=E/s,I=R*Math.PI*2,L=Math.sin(I),N=Math.cos(I);u.x=-M*N,u.y=_,u.z=M*L,a.push(u.x,u.y,u.z),h.set(-M*N,w,M*L),h.normalize(),l.push(h.x,h.y,h.z),c.push(R+b,S)}if(v>0){let E=(v-1)*x;for(let R=0;R<s;R++){let I=E+R,L=E+R+1,N=v*x+R,P=v*x+R+1;o.push(I,L,N),o.push(L,P,N)}}}this.setIndex(o),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var jn=class n extends $t{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let d=[],f=[],m=[],p=[],g=0,x=[],h=i/2,u=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(d),this.setAttribute("position",new ne(f,3)),this.setAttribute("normal",new ne(m,3)),this.setAttribute("uv",new ne(p,2));function v(){let _=new A,M=new A,w=0,S=(e-t)/i;for(let b=0;b<=r;b++){let E=[],R=b/r,I=R*(e-t)+t;for(let L=0;L<=s;L++){let N=L/s,P=N*l+a,F=Math.sin(P),U=Math.cos(P);M.x=I*F,M.y=-R*i+h,M.z=I*U,f.push(M.x,M.y,M.z),_.set(F,S,U).normalize(),m.push(_.x,_.y,_.z),p.push(N,1-R),E.push(g++)}x.push(E)}for(let b=0;b<s;b++)for(let E=0;E<r;E++){let R=x[E][b],I=x[E+1][b],L=x[E+1][b+1],N=x[E][b+1];(t>0||E!==0)&&(d.push(R,I,N),w+=3),(e>0||E!==r-1)&&(d.push(I,L,N),w+=3)}c.addGroup(u,w,0),u+=w}function y(_){let M=g,w=new ot,S=new A,b=0,E=_===!0?t:e,R=_===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,h*R,0),m.push(0,R,0),p.push(.5,.5),g++;let I=g;for(let L=0;L<=s;L++){let P=L/s*l+a,F=Math.cos(P),U=Math.sin(P);S.x=E*U,S.y=h*R,S.z=E*F,f.push(S.x,S.y,S.z),m.push(0,R,0),w.x=F*.5+.5,w.y=U*.5*R+.5,p.push(w.x,w.y),g++}for(let L=0;L<s;L++){let N=M+L,P=I+L;_===!0?d.push(P,P+1,N):d.push(P+1,P,N),b+=3}c.addGroup(u,b,_===!0?1:2),u+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Gt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let d=i[s],m=i[s+1]-d,p=(o-d)/m;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ot:new A);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new A,s=[],r=[],o=[],a=new A,l=new ut;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new A)}r[0]=new A,o[0]=new A;let c=Number.MAX_VALUE,d=Math.abs(s[0].x),f=Math.abs(s[0].y),m=Math.abs(s[0].z);d<=c&&(c=d,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),m<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ee(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ee(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Xo=class extends nn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ot){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let d=Math.cos(this.aRotation),f=Math.sin(this.aRotation),m=l-this.aX,p=c-this.aY;l=m*d-p*f+this.aX,c=m*f+p*d+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},jl=class extends Xo{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function kd(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,d,f){let m=(o-r)/c-(a-r)/(c+d)+(a-o)/d,p=(a-o)/d-(l-o)/(d+f)+(l-a)/f;m*=d,p*=d,s(o,a,m,p)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Pp=new A,Ip=new A,ld=new kd,cd=new kd,hd=new kd,Kl=class extends nn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new A){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,d;this.closed||a>0?c=s[(a-1)%r]:(Ip.subVectors(s[0],s[1]).add(s[0]),c=Ip);let f=s[a%r],m=s[(a+1)%r];if(this.closed||a+2<r?d=s[(a+2)%r]:(Pp.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Pp),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),p),x=Math.pow(f.distanceToSquared(m),p),h=Math.pow(m.distanceToSquared(d),p);x<1e-4&&(x=1),g<1e-4&&(g=x),h<1e-4&&(h=x),ld.initNonuniformCatmullRom(c.x,f.x,m.x,d.x,g,x,h),cd.initNonuniformCatmullRom(c.y,f.y,m.y,d.y,g,x,h),hd.initNonuniformCatmullRom(c.z,f.z,m.z,d.z,g,x,h)}else this.curveType==="catmullrom"&&(ld.initCatmullRom(c.x,f.x,m.x,d.x,this.tension),cd.initCatmullRom(c.y,f.y,m.y,d.y,this.tension),hd.initCatmullRom(c.z,f.z,m.z,d.z,this.tension));return i.set(ld.calc(l),cd.calc(l),hd.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new A().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Lp(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Sx(n,t){let e=1-n;return e*e*t}function Ex(n,t){return 2*(1-n)*n*t}function Tx(n,t){return n*n*t}function Ro(n,t,e,i){return Sx(n,t)+Ex(n,e)+Tx(n,i)}function Ax(n,t){let e=1-n;return e*e*e*t}function Rx(n,t){let e=1-n;return 3*e*e*n*t}function Cx(n,t){return 3*(1-n)*n*n*t}function Px(n,t){return n*n*n*t}function Co(n,t,e,i,s){return Ax(n,t)+Rx(n,e)+Cx(n,i)+Px(n,s)}var Jl=class extends nn{constructor(t=new ot,e=new ot,i=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ot){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Co(t,s.x,r.x,o.x,a.x),Co(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ql=class extends nn{constructor(t=new A,e=new A,i=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new A){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Co(t,s.x,r.x,o.x,a.x),Co(t,s.y,r.y,o.y,a.y),Co(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},tc=class extends nn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ec=class extends nn{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ic=class extends nn{constructor(t=new ot,e=new ot,i=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ot){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ro(t,s.x,r.x,o.x),Ro(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bs=class extends nn{constructor(t=new A,e=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new A){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ro(t,s.x,r.x,o.x),Ro(t,s.y,r.y,o.y),Ro(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nc=class extends nn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],d=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(Lp(a,l.x,c.x,d.x,f.x),Lp(a,l.y,c.y,d.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new ot().fromArray(s))}return this}},Ix=Object.freeze({__proto__:null,ArcCurve:jl,CatmullRomCurve3:Kl,CubicBezierCurve:Jl,CubicBezierCurve3:Ql,EllipseCurve:Xo,LineCurve:tc,LineCurve3:ec,QuadraticBezierCurve:ic,QuadraticBezierCurve3:Bs,SplineCurve:nc});var Yo=class n extends $t{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ee(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],d=1/e,f=new A,m=new ot,p=new A,g=new A,x=new A,h=0,u=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:h=t[v+1].x-t[v].x,u=t[v+1].y-t[v].y,p.x=u*1,p.y=-h,p.z=u*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:h=t[v+1].x-t[v].x,u=t[v+1].y-t[v].y,p.x=u*1,p.y=-h,p.z=u*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(g)}for(let v=0;v<=e;v++){let y=i+v*d*s,_=Math.sin(y),M=Math.cos(y);for(let w=0;w<=t.length-1;w++){f.x=t[w].x*_,f.y=t[w].y,f.z=t[w].x*M,o.push(f.x,f.y,f.z),m.x=v/e,m.y=w/(t.length-1),a.push(m.x,m.y);let S=l[3*w+0]*_,b=l[3*w+1],E=l[3*w+0]*M;c.push(S,b,E)}}for(let v=0;v<e;v++)for(let y=0;y<t.length-1;y++){let _=y+v*t.length,M=_,w=_+t.length,S=_+t.length+1,b=_+1;r.push(M,w,b),r.push(S,b,w)}this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("uv",new ne(a,2)),this.setAttribute("normal",new ne(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Xi=class n extends $t{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,d=l+1,f=t/a,m=e/l,p=[],g=[],x=[],h=[];for(let u=0;u<d;u++){let v=u*m-o;for(let y=0;y<c;y++){let _=y*f-r;g.push(_,-v,0),x.push(0,0,1),h.push(y/a),h.push(1-u/l)}}for(let u=0;u<l;u++)for(let v=0;v<a;v++){let y=v+c*u,_=v+c*(u+1),M=v+1+c*(u+1),w=v+1+c*u;p.push(y,_,w),p.push(_,M,w)}this.setIndex(p),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var $o=class n extends $t{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,d=[],f=new A,m=new A,p=[],g=[],x=[],h=[];for(let u=0;u<=i;u++){let v=[],y=u/i,_=o+y*a,M=t*Math.cos(_),w=Math.sqrt(t*t-M*M),S=0;u===0&&o===0?S=.5/e:u===i&&l===Math.PI&&(S=-.5/e);for(let b=0;b<=e;b++){let E=b/e,R=s+E*r;f.x=-w*Math.cos(R),f.y=M,f.z=w*Math.sin(R),g.push(f.x,f.y,f.z),m.copy(f).normalize(),x.push(m.x,m.y,m.z),h.push(E+S,1-y),v.push(c++)}d.push(v)}for(let u=0;u<i;u++)for(let v=0;v<e;v++){let y=d[u][v+1],_=d[u][v],M=d[u+1][v],w=d[u+1][v+1];(u!==0||o>0)&&p.push(y,_,w),(u!==i-1||l<Math.PI)&&p.push(_,M,w)}this.setIndex(p),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Zo=class n extends $t{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],d=[],f=[],m=new A,p=new A,g=new A;for(let x=0;x<=i;x++){let h=o+x/i*a;for(let u=0;u<=s;u++){let v=u/s*r;p.x=(t+e*Math.cos(h))*Math.cos(v),p.y=(t+e*Math.cos(h))*Math.sin(v),p.z=e*Math.sin(h),c.push(p.x,p.y,p.z),m.x=t*Math.cos(v),m.y=t*Math.sin(v),g.subVectors(p,m).normalize(),d.push(g.x,g.y,g.z),f.push(u/s),f.push(x/i)}}for(let x=1;x<=i;x++)for(let h=1;h<=s;h++){let u=(s+1)*x+h-1,v=(s+1)*(x-1)+h-1,y=(s+1)*(x-1)+h,_=(s+1)*x+h;l.push(u,v,_),l.push(v,y,_)}this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var jo=class n extends $t{constructor(t=new Bs(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new A,l=new A,c=new ot,d=new A,f=[],m=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ne(f,3)),this.setAttribute("normal",new ne(m,3)),this.setAttribute("uv",new ne(p,2));function x(){for(let y=0;y<e;y++)h(y);h(r===!1?e:0),v(),u()}function h(y){d=t.getPointAt(y/e,d);let _=o.normals[y],M=o.binormals[y];for(let w=0;w<=s;w++){let S=w/s*Math.PI*2,b=Math.sin(S),E=-Math.cos(S);l.x=E*_.x+b*M.x,l.y=E*_.y+b*M.y,l.z=E*_.z+b*M.z,l.normalize(),m.push(l.x,l.y,l.z),a.x=d.x+i*l.x,a.y=d.y+i*l.y,a.z=d.z+i*l.z,f.push(a.x,a.y,a.z)}}function u(){for(let y=1;y<=e;y++)for(let _=1;_<=s;_++){let M=(s+1)*(y-1)+(_-1),w=(s+1)*y+(_-1),S=(s+1)*y+_,b=(s+1)*(y-1)+_;g.push(M,w,b),g.push(w,S,b)}}function v(){for(let y=0;y<=e;y++)for(let _=0;_<=s;_++)c.x=y/e,c.y=_/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Ix[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Xs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Dp(s))s.isRenderTargetTexture?(Gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Dp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Ei(n){let t={};for(let e=0;e<n.length;e++){let i=Xs(n[e]);for(let s in i)t[s]=i[s]}return t}function Dp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Lx(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function zd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var Qe={clone:Xs,merge:Ei},Dx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,he=class extends qi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dx,this.fragmentShader=Nx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xs(t.uniforms),this.uniformsGroups=Lx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new wt().setHex(s.value);break;case"v2":this.uniforms[i].value=new ot().fromArray(s.value);break;case"v3":this.uniforms[i].value=new A().fromArray(s.value);break;case"v4":this.uniforms[i].value=new _e().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Kt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ut().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ur=class extends he{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Re=class extends qi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Br,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ko=class extends qi{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Br,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},Jo=class extends qi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Br,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=vc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Fr=class extends qi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=am,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},sc=class extends qi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function _r(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ud(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var fs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},rc=class extends fs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pd,endingEnd:pd}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case md:r=t,a=2*e-i;break;case gd:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case md:o=t,l=2*i-e;break;case gd:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,d=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,d=this._offsetPrev,f=this._offsetNext,m=this._weightPrev,p=this._weightNext,g=(i-e)/(s-e),x=g*g,h=x*g,u=-m*h+2*m*x-m*g,v=(1+m)*h+(-1.5-2*m)*x+(-.5+m)*g+1,y=(-1-p)*h+(1.5+p)*x+.5*g,_=p*h-p*x;for(let M=0;M!==a;++M)r[M]=u*o[d+M]+v*o[c+M]+y*o[l+M]+_*o[f+M];return r}},oc=class extends fs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,d=(i-e)/(s-e),f=1-d;for(let m=0;m!==a;++m)r[m]=o[c+m]*f+o[l+m]*d;return r}},ac=class extends fs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},lc=class extends fs{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,d=this.inTangents,f=this.outTangents;if(!d||!f){let g=(i-e)/(s-e),x=1-g;for(let h=0;h!==a;++h)r[h]=o[c+h]*x+o[l+h]*g;return r}let m=a*2,p=t-1;for(let g=0;g!==a;++g){let x=o[c+g],h=o[l+g],u=p*m+g*2,v=f[u],y=f[u+1],_=t*m+g*2,M=d[_],w=d[_+1],S=Fx(i,e,v,M,s);r[g]=Mm(S,x,y,w,h)}return r}};function Mm(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Ux(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Fx(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Mm(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Ux(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Yi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_r(e,this.TimeBufferType),this.values=_r(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:_r(t.times,Array),values:_r(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),ud(t.settings)&&(i.settings={inTangents:_r(t.settings.inTangents,Array),outTangents:_r(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new rc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new lc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Po:e=this.InterpolantFactoryMethodDiscrete;break;case Hl:e=this.InterpolantFactoryMethodLinear;break;case Il:e=this.InterpolantFactoryMethodSmooth;break;case fd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Gt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Po;case this.InterpolantFactoryMethodLinear:return Hl;case this.InterpolantFactoryMethodSmooth:return Il;case this.InterpolantFactoryMethodBezier:return fd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;ud(this.settings)&&(Np(this.settings.inTangents,t),Np(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){qt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){qt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Vg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Il,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],d=t[a+1];if(c!==d&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,m=f-i,p=f+i;for(let g=0;g!==i;++g){let x=e[f+g];if(x!==e[m+g]||x!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,m=o*i;for(let p=0;p!==i;++p)e[m+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,ud(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Np(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Yi.prototype.ValueTypeName="";Yi.prototype.TimeBufferType=Float32Array;Yi.prototype.ValueBufferType=Float32Array;Yi.prototype.DefaultInterpolation=Hl;var ps=class extends Yi{constructor(t,e,i){super(t,e,i)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Po;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var cc=class extends Yi{constructor(t,e,i,s){super(t,e,i,s)}};cc.prototype.ValueTypeName="color";var hc=class extends Yi{constructor(t,e,i,s){super(t,e,i,s)}};hc.prototype.ValueTypeName="number";var uc=class extends fs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let d=c+a;c!==d;c+=4)Ve.slerpFlat(r,0,o,c-a,o,c,l);return r}},Qo=class extends Yi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new uc(this.times,this.values,this.getValueSize(),t)}};Qo.prototype.ValueTypeName="quaternion";Qo.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends Yi{constructor(t,e,i){super(t,e,i)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Po;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var dc=class extends Yi{constructor(t,e,i,s){super(t,e,i,s)}};dc.prototype.ValueTypeName="vector";var fc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,f){return c.push(d,f),this},this.removeHandler=function(d){let f=c.indexOf(d);return f!==-1&&c.splice(f,2),this},this.getHandler=function(d){for(let f=0,m=c.length;f<m;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(d))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wm=new fc,pc=class{constructor(t){this.manager=t!==void 0?t:wm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};pc.DEFAULT_MATERIAL_NAME="__DEFAULT";var kr=class extends me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new wt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ta=class extends kr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},dd=new ut,Up=new A,Fp=new A,ea=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=wi,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Dr,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Up.setFromMatrixPosition(t.matrixWorld),e.position.copy(Up),Fp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){dd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(dd,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Sr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(dd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Cl=new A,Pl=new Ve,An=new A,ia=class extends me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Cl,Pl,An),An.x===1&&An.y===1&&An.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cl,Pl,An.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Cl,Pl,An),An.x===1&&An.y===1&&An.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cl,Pl,An.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ds=new A,kp=new ot,zp=new ot,ei=class extends ia{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Tr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(To*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(To*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ds.x,ds.y).multiplyScalar(-t/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ds.x,ds.y).multiplyScalar(-t/ds.z)}getViewSize(t,e){return this.getViewBounds(t,kp,zp),e.subVectors(zp,kp)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(To*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var vd=class extends ea{constructor(){super(new ei(90,1,.5,500)),this.isPointLightShadow=!0}},Kn=class extends kr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new vd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},sn=class extends ia{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},_d=class extends ea{constructor(){super(new sn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gs=class extends kr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.shadow=new _d}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var na=class extends $t{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var yr=-90,br=1,mc=class extends me{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ei(yr,br,t,e);s.layers=this.layers,this.add(s);let r=new ei(yr,br,t,e);r.layers=this.layers,this.add(r);let o=new ei(yr,br,t,e);o.layers=this.layers,this.add(o);let a=new ei(yr,br,t,e);a.layers=this.layers,this.add(a);let l=new ei(yr,br,t,e);l.layers=this.layers,this.add(l);let c=new ei(yr,br,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===mn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Sr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,d]=this.children,f=t.getRenderTarget(),m=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let h=!1;t.isWebGLRenderer===!0?h=t.state.buffers.depth.getReversed():h=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(f,m,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},gc=class extends ei{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},sa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=kx.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function kx(){this._document.hidden===!1&&this.reset()}var Od="\\[\\]\\.:\\/",zx=new RegExp("["+Od+"]","g"),Bd="[^"+Od+"]",Ox="[^"+Od.replace("\\.","")+"]",Bx=/((?:WC+[\/:])*)/.source.replace("WC",Bd),Hx=/(WCOD+)?/.source.replace("WCOD",Ox),Vx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bd),Gx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bd),Wx=new RegExp("^"+Bx+Hx+Vx+Gx+"$"),qx=["material","materials","bones","map"],yd=class{constructor(t,e,i){let s=i||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ie=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zx,"")}static parseTrackName(t){let e=Wx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);qx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===c){c=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=yd;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vw=new Float32Array(1);var Op=new ut,ra=class{constructor(t,e,i=0,s=1/0){this.ray=new $n(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Op.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Op),this}intersectObject(t,e=!0,i=[]){return bd(t,this,i,e),i.sort(Bp),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)bd(t[s],this,i,e);return i.sort(Bp),i}};function Bp(n,t){return n.distance-t.distance}function bd(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)bd(r[o],t,e,!0)}}var oa=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Gt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}},xs=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ee(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ee(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Md=class n{static{n.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var aa=class extends gn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Hd(n,t,e,i){let s=Xx(i);switch(e){case Dd:return n*t;case Ec:return n*t/s.components*s.byteLength;case Tc:return n*t/s.components*s.byteLength;case Ss:return n*t*2/s.components*s.byteLength;case Ac:return n*t*2/s.components*s.byteLength;case Nd:return n*t*3/s.components*s.byteLength;case Si:return n*t*4/s.components*s.byteLength;case Rc:return n*t*4/s.components*s.byteLength;case va:case _a:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ya:case ba:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Pc:case Lc:return Math.max(n,16)*Math.max(t,8)/4;case Cc:case Ic:return Math.max(n,8)*Math.max(t,8)/2;case Dc:case Nc:case Fc:case kc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Uc:case Ma:case zc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Oc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Bc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Hc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Wc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case qc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Xc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Yc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case $c:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Zc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case jc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Kc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Jc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Qc:case th:case eh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ih:case nh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case wa:case sh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xx(n){switch(n){case wi:case Cd:return{byteLength:1,components:1};case Or:case Pd:case Fe:return{byteLength:2,components:1};case wc:case Sc:return{byteLength:2,components:4};case bn:case Mc:case Ui:return{byteLength:4,components:1};case Id:case Ld:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function qm(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Kx(n){let t=new WeakMap;function e(a,l){let c=a.array,d=a.usage,f=c.byteLength,m=n.createBuffer();n.bindBuffer(l,m),n.bufferData(l,c,d),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let d=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,d);else{f.sort((p,g)=>p.start-g.start);let m=0;for(let p=1;p<f.length;p++){let g=f[m],x=f[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++m,f[m]=x)}f.length=m+1;for(let p=0,g=f.length;p<g;p++){let x=f[p];n.bufferSubData(c,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Jx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qx=`#ifdef USE_ALPHAHASH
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
#endif`,tv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ev=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,iv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sv=`#ifdef USE_AOMAP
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
#endif`,rv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ov=`#ifdef USE_BATCHING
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
#endif`,av=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,uv=`#ifdef USE_IRIDESCENCE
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
#endif`,dv=`#ifdef USE_BUMPMAP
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
#endif`,fv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_v=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,bv=`#define PI 3.141592653589793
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
} // validated`,Mv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wv=`vec3 transformedNormal = objectNormal;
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
#endif`,Sv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ev=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Av=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pv=`#ifdef USE_ENVMAP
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
#endif`,Iv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Lv=`#ifdef USE_ENVMAP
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
#endif`,Dv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nv=`#ifdef USE_ENVMAP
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
#endif`,Uv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ov=`#ifdef USE_GRADIENTMAP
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
}`,Bv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Wv=`#ifdef USE_ENVMAP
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
#endif`,qv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$v=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zv=`PhysicalMaterial material;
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
#endif`,jv=`uniform sampler2D dfgLUT;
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
}`,Kv=`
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
#endif`,Jv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t_=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,e_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,i_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,r_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,o_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,l_=`#if defined( USE_POINTS_UV )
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
#endif`,c_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,h_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,u_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,d_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,f_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p_=`#ifdef USE_MORPHTARGETS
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
#endif`,m_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,x_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,v_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,__=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,b_=`#ifdef USE_NORMALMAP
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
#endif`,M_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,S_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,T_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,A_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,R_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,C_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,P_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,I_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,L_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,D_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,N_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,k_=`float getShadowMask() {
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
}`,z_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,O_=`#ifdef USE_SKINNING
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
#endif`,B_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,H_=`#ifdef USE_SKINNING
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
#endif`,V_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,G_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,W_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,q_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,X_=`#ifdef USE_TRANSMISSION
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
#endif`,Y_=`#ifdef USE_TRANSMISSION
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
#endif`,$_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,J_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q_=`uniform sampler2D t2D;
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
}`,ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ey=`#ifdef ENVMAP_TYPE_CUBE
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
}`,iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ny=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sy=`#include <common>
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
}`,ry=`#if DEPTH_PACKING == 3200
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
}`,oy=`#define DISTANCE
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
}`,ay=`#define DISTANCE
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
}`,ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hy=`uniform float scale;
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
}`,uy=`uniform vec3 diffuse;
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
}`,dy=`#include <common>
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
}`,fy=`uniform vec3 diffuse;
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
}`,py=`#define LAMBERT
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
}`,my=`#define LAMBERT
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
}`,gy=`#define MATCAP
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
}`,xy=`#define MATCAP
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
}`,vy=`#define NORMAL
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
}`,_y=`#define NORMAL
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
}`,yy=`#define PHONG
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
}`,by=`#define PHONG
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
}`,My=`#define STANDARD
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
}`,wy=`#define STANDARD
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
}`,Sy=`#define TOON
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
}`,Ey=`#define TOON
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
}`,Ty=`uniform float size;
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
}`,Ay=`uniform vec3 diffuse;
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
}`,Ry=`#include <common>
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
}`,Cy=`uniform vec3 color;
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
}`,Py=`uniform float rotation;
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
}`,Iy=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:Jx,alphahash_pars_fragment:Qx,alphamap_fragment:tv,alphamap_pars_fragment:ev,alphatest_fragment:iv,alphatest_pars_fragment:nv,aomap_fragment:sv,aomap_pars_fragment:rv,batching_pars_vertex:ov,batching_vertex:av,begin_vertex:lv,beginnormal_vertex:cv,bsdfs:hv,iridescence_fragment:uv,bumpmap_pars_fragment:dv,clipping_planes_fragment:fv,clipping_planes_pars_fragment:pv,clipping_planes_pars_vertex:mv,clipping_planes_vertex:gv,color_fragment:xv,color_pars_fragment:vv,color_pars_vertex:_v,color_vertex:yv,common:bv,cube_uv_reflection_fragment:Mv,defaultnormal_vertex:wv,displacementmap_pars_vertex:Sv,displacementmap_vertex:Ev,emissivemap_fragment:Tv,emissivemap_pars_fragment:Av,colorspace_fragment:Rv,colorspace_pars_fragment:Cv,envmap_fragment:Pv,envmap_common_pars_fragment:Iv,envmap_pars_fragment:Lv,envmap_pars_vertex:Dv,envmap_physical_pars_fragment:Wv,envmap_vertex:Nv,fog_vertex:Uv,fog_pars_vertex:Fv,fog_fragment:kv,fog_pars_fragment:zv,gradientmap_pars_fragment:Ov,lightmap_pars_fragment:Bv,lights_lambert_fragment:Hv,lights_lambert_pars_fragment:Vv,lights_pars_begin:Gv,lights_toon_fragment:qv,lights_toon_pars_fragment:Xv,lights_phong_fragment:Yv,lights_phong_pars_fragment:$v,lights_physical_fragment:Zv,lights_physical_pars_fragment:jv,lights_fragment_begin:Kv,lights_fragment_maps:Jv,lights_fragment_end:Qv,lightprobes_pars_fragment:t_,logdepthbuf_fragment:e_,logdepthbuf_pars_fragment:i_,logdepthbuf_pars_vertex:n_,logdepthbuf_vertex:s_,map_fragment:r_,map_pars_fragment:o_,map_particle_fragment:a_,map_particle_pars_fragment:l_,metalnessmap_fragment:c_,metalnessmap_pars_fragment:h_,morphinstance_vertex:u_,morphcolor_vertex:d_,morphnormal_vertex:f_,morphtarget_pars_vertex:p_,morphtarget_vertex:m_,normal_fragment_begin:g_,normal_fragment_maps:x_,normal_pars_fragment:v_,normal_pars_vertex:__,normal_vertex:y_,normalmap_pars_fragment:b_,clearcoat_normal_fragment_begin:M_,clearcoat_normal_fragment_maps:w_,clearcoat_pars_fragment:S_,iridescence_pars_fragment:E_,opaque_fragment:T_,packing:A_,premultiplied_alpha_fragment:R_,project_vertex:C_,dithering_fragment:P_,dithering_pars_fragment:I_,roughnessmap_fragment:L_,roughnessmap_pars_fragment:D_,shadowmap_pars_fragment:N_,shadowmap_pars_vertex:U_,shadowmap_vertex:F_,shadowmask_pars_fragment:k_,skinbase_vertex:z_,skinning_pars_vertex:O_,skinning_vertex:B_,skinnormal_vertex:H_,specularmap_fragment:V_,specularmap_pars_fragment:G_,tonemapping_fragment:W_,tonemapping_pars_fragment:q_,transmission_fragment:X_,transmission_pars_fragment:Y_,uv_pars_fragment:$_,uv_pars_vertex:Z_,uv_vertex:j_,worldpos_vertex:K_,background_vert:J_,background_frag:Q_,backgroundCube_vert:ty,backgroundCube_frag:ey,cube_vert:iy,cube_frag:ny,depth_vert:sy,depth_frag:ry,distance_vert:oy,distance_frag:ay,equirect_vert:ly,equirect_frag:cy,linedashed_vert:hy,linedashed_frag:uy,meshbasic_vert:dy,meshbasic_frag:fy,meshlambert_vert:py,meshlambert_frag:my,meshmatcap_vert:gy,meshmatcap_frag:xy,meshnormal_vert:vy,meshnormal_frag:_y,meshphong_vert:yy,meshphong_frag:by,meshphysical_vert:My,meshphysical_frag:wy,meshtoon_vert:Sy,meshtoon_frag:Ey,points_vert:Ty,points_frag:Ay,shadow_vert:Ry,shadow_frag:Cy,sprite_vert:Py,sprite_frag:Iy},yt={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new A},probesMax:{value:new A},probesResolution:{value:new A}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Un={basic:{uniforms:Ei([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Ei([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new wt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Ei([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Ei([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Ei([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new wt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Ei([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Ei([yt.points,yt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Ei([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Ei([yt.common,yt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Ei([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Ei([yt.sprite,yt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:Ei([yt.common,yt.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:Ei([yt.lights,yt.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Un.physical={uniforms:Ei([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var lh={r:0,b:0,g:0},Ly=new ut,Xm=new Kt;Xm.set(-1,0,0,0,1,0,0,0,1);function Dy(n,t,e,i,s,r){let o=new wt(0),a=s===!0?0:1,l,c,d=null,f=0,m=null;function p(v){let y=v.isScene===!0?v.background:null;if(y&&y.isTexture){let _=v.backgroundBlurriness>0;y=t.get(y,_)}return y}function g(v){let y=!1,_=p(v);_===null?h(o,a):_&&_.isColor&&(h(_,1),y=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(v,y){let _=p(y);_&&(_.isCubeTexture||_.mapping===ga)?(c===void 0&&(c=new Bt(new Ni(1,1,1),new he({name:"BackgroundCubeMaterial",uniforms:Xs(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,w,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ly.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Xm),c.material.toneMapped=se.getTransfer(_.colorSpace)!==pe,(d!==_||f!==_.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,d=_,f=_.version,m=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Bt(new Xi(2,2),new he({name:"BackgroundMaterial",uniforms:Xs(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=se.getTransfer(_.colorSpace)!==pe,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||f!==_.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,d=_,f=_.version,m=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function h(v,y){v.getRGB(lh,zd(n)),e.buffers.color.setClear(lh.r,lh.g,lh.b,y,r)}function u(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),a=y,h(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,h(o,a)},render:g,addToRenderList:x,dispose:u}}function Ny(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=m(null),r=s,o=!1;function a(I,L,N,P,F){let U=!1,V=f(I,P,N,L);r!==V&&(r=V,c(r.object)),U=p(I,P,N,F),U&&g(I,P,N,F),F!==null&&t.update(F,n.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,_(I,L,N,P),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function d(I){return n.deleteVertexArray(I)}function f(I,L,N,P){let F=P.wireframe===!0,U=i[L.id];U===void 0&&(U={},i[L.id]=U);let V=I.isInstancedMesh===!0?I.id:0,J=U[V];J===void 0&&(J={},U[V]=J);let H=J[N.id];H===void 0&&(H={},J[N.id]=H);let Z=H[F];return Z===void 0&&(Z=m(l()),H[F]=Z),Z}function m(I){let L=[],N=[],P=[];for(let F=0;F<e;F++)L[F]=0,N[F]=0,P[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:P,object:I,attributes:{},index:null}}function p(I,L,N,P){let F=r.attributes,U=L.attributes,V=0,J=N.getAttributes();for(let H in J)if(J[H].location>=0){let j=F[H],Q=U[H];if(Q===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(Q=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(Q=I.instanceColor)),j===void 0||j.attribute!==Q||Q&&j.data!==Q.data)return!0;V++}return r.attributesNum!==V||r.index!==P}function g(I,L,N,P){let F={},U=L.attributes,V=0,J=N.getAttributes();for(let H in J)if(J[H].location>=0){let j=U[H];j===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(j=I.instanceColor));let Q={};Q.attribute=j,j&&j.data&&(Q.data=j.data),F[H]=Q,V++}r.attributes=F,r.attributesNum=V,r.index=P}function x(){let I=r.newAttributes;for(let L=0,N=I.length;L<N;L++)I[L]=0}function h(I){u(I,0)}function u(I,L){let N=r.newAttributes,P=r.enabledAttributes,F=r.attributeDivisors;N[I]=1,P[I]===0&&(n.enableVertexAttribArray(I),P[I]=1),F[I]!==L&&(n.vertexAttribDivisor(I,L),F[I]=L)}function v(){let I=r.newAttributes,L=r.enabledAttributes;for(let N=0,P=L.length;N<P;N++)L[N]!==I[N]&&(n.disableVertexAttribArray(N),L[N]=0)}function y(I,L,N,P,F,U,V){V===!0?n.vertexAttribIPointer(I,L,N,F,U):n.vertexAttribPointer(I,L,N,P,F,U)}function _(I,L,N,P){x();let F=P.attributes,U=N.getAttributes(),V=L.defaultAttributeValues;for(let J in U){let H=U[J];if(H.location>=0){let Z=F[J];if(Z===void 0&&(J==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),J==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor)),Z!==void 0){let j=Z.normalized,Q=Z.itemSize,at=t.get(Z);if(at===void 0)continue;let ht=at.buffer,xt=at.type,Rt=at.bytesPerElement,Y=xt===n.INT||xt===n.UNSIGNED_INT||Z.gpuType===Mc;if(Z.isInterleavedBufferAttribute){let K=Z.data,ft=K.stride,B=Z.offset;if(K.isInstancedInterleavedBuffer){for(let it=0;it<H.locationSize;it++)u(H.location+it,K.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let it=0;it<H.locationSize;it++)h(H.location+it);n.bindBuffer(n.ARRAY_BUFFER,ht);for(let it=0;it<H.locationSize;it++)y(H.location+it,Q/H.locationSize,xt,j,ft*Rt,(B+Q/H.locationSize*it)*Rt,Y)}else{if(Z.isInstancedBufferAttribute){for(let K=0;K<H.locationSize;K++)u(H.location+K,Z.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let K=0;K<H.locationSize;K++)h(H.location+K);n.bindBuffer(n.ARRAY_BUFFER,ht);for(let K=0;K<H.locationSize;K++)y(H.location+K,Q/H.locationSize,xt,j,Q*Rt,Q/H.locationSize*K*Rt,Y)}}else if(V!==void 0){let j=V[J];if(j!==void 0)switch(j.length){case 2:n.vertexAttrib2fv(H.location,j);break;case 3:n.vertexAttrib3fv(H.location,j);break;case 4:n.vertexAttrib4fv(H.location,j);break;default:n.vertexAttrib1fv(H.location,j)}}}}v()}function M(){E();for(let I in i){let L=i[I];for(let N in L){let P=L[N];for(let F in P){let U=P[F];for(let V in U)d(U[V].object),delete U[V];delete P[F]}}delete i[I]}}function w(I){if(i[I.id]===void 0)return;let L=i[I.id];for(let N in L){let P=L[N];for(let F in P){let U=P[F];for(let V in U)d(U[V].object),delete U[V];delete P[F]}}delete i[I.id]}function S(I){for(let L in i){let N=i[L];for(let P in N){let F=N[P];if(F[I.id]===void 0)continue;let U=F[I.id];for(let V in U)d(U[V].object),delete U[V];delete F[I.id]}}}function b(I){for(let L in i){let N=i[L],P=I.isInstancedMesh===!0?I.id:0,F=N[P];if(F!==void 0){for(let U in F){let V=F[U];for(let J in V)d(V[J].object),delete V[J];delete F[U]}delete N[P],Object.keys(N).length===0&&delete i[L]}}}function E(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:R,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:h,disableUnusedAttributes:v}}function Uy(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,d){d!==0&&(n.drawArraysInstanced(i,l,c,d),e.update(c,i,d))}function a(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let m=0;for(let p=0;p<d;p++)m+=c[p];e.update(m,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Fy(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==Si&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let b=S===Fe&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==wi&&S!==Ui&&!b&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",d=l(c);d!==c&&(Gt("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let f=e.logarithmicDepthBuffer===!0,m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&m===!1&&Gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),h=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:m,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:h,maxAttributes:u,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,maxSamples:M,samples:w}}function ky(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Wi,a=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,m){let p=f.length!==0||m||i!==0||s;return s=m,i=f.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,m){e=d(f,m,0)},this.setState=function(f,m,p){let g=f.clippingPlanes,x=f.clipIntersection,h=f.clipShadows,u=n.get(f);if(!s||g===null||g.length===0||r&&!h)r?d(null):c();else{let v=r?0:i,y=v*4,_=u.clippingState||null;l.value=_,_=d(g,m,y,p);for(let M=0;M!==y;++M)_[M]=e[M];u.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(f,m,p,g){let x=f!==null?f.length:0,h=null;if(x!==0){if(h=l.value,g!==!0||h===null){let u=p+x*4,v=m.matrixWorldInverse;a.getNormalMatrix(v),(h===null||h.length<u)&&(h=new Float32Array(u));for(let y=0,_=p;y!==x;++y,_+=4)o.copy(f[y]).applyMatrix4(v,a),o.normal.toArray(h,_),h[_+3]=o.constant}l.value=h,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,h}}var Vr=4,zy=6,Oy=20,By=256,Ea=new sn,Sm=new wt,Vd=null,Gd=0,Wd=0,qd=!1,Hy=new A,Ys=new A,Es=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Hy}=r;Vd=this._renderer.getRenderTarget(),Gd=this._renderer.getActiveCubeFace(),Wd=this._renderer.getActiveMipmapLevel(),qd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Am(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Vd,Gd,Wd),this._renderer.xr.enabled=qd,t.scissorTest=!1,Hr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ms||t.mapping===qs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Vd=this._renderer.getRenderTarget(),Gd=this._renderer.getActiveCubeFace(),Wd=this._renderer.getActiveMipmapLevel(),qd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ni,minFilter:ni,generateMipmaps:!1,type:Fe,format:Si,colorSpace:Io,depthBuffer:!1},s=Em(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Em(t,e,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Vy(r)),this._blurMaterial=Wy(r,t,e),this._ggxMaterial=Gy(r,t,e)}return s}_compileMaterial(t){let e=new Bt(new $t,t);this._renderer.compile(e,Ea)}_sceneToCubeUV(t,e,i,s,r){let l=new ei(90,1,e,i),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],f=this._renderer,m=f.autoClear,p=f.toneMapping;f.getClearColor(Sm),f.toneMapping=yn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Bt(new Ni,new vn({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,h=x.material,u=!1,v=t.background;v?v.isColor&&(h.color.copy(v),t.background=null,u=!0):(h.color.copy(Sm),u=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+d[y],r.y,r.z)):_===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+d[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+d[y]));let M=this._cubeSize;Hr(s,_*M,y>2?M:0,M,M),f.setRenderTarget(s),u&&f.render(x,l),f.render(t,l)}f.toneMapping=p,f.autoClear=m,t.background=v}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ms||t.mapping===qs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Am()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Hr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Ea)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=i}_applyGGXFilter(t,e,i){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let l=o.uniforms,c=i/(this._lodMeshes.length-1),d=e/(this._lodMeshes.length-1),f=Math.sqrt(c*c-d*d),m=c*1.25,p=f*m,{_lodMax:g}=this,x=this._sizeLods[i],h=3*x*(i>g-Vr?i-g+Vr:0),u=4*(this._cubeSize-x);l.envMap.value=t.texture,l.roughness.value=p,l.mipInt.value=g-e,Hr(r,h,u,3*x,2*x),s.setRenderTarget(r),s.render(a,Ea),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-i,Hr(t,h,u,3*x,2*x),s.setRenderTarget(t),s.render(a,Ea)}_blur(t,e,i,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,i,o),this._blurPass(r,t,i,i,o)}_blurPass(t,e,i,s,r){let o=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;let c=a.uniforms;c.envMap.value=t.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-i;let d=this._sizeLods[s],f=3*d*(s>this._lodMax-Vr?s-this._lodMax+Vr:0),m=4*(this._cubeSize-d);Hr(e,f,m,3*d,2*d),o.setRenderTarget(e),o.render(l,Ea)}};function Vy(n){let t=[],e=[],i=n,s=n-Vr+1+zy;for(let r=0;r<s;r++){let o=Math.pow(2,i);t.push(o);let a=1/(o-2),l=-a,c=1+a,d=[l,l,c,l,c,c,l,l,c,c,l,c],f=6,m=6,p=3,g=new Float32Array(p*m*f),x=new Float32Array(p*m*f);for(let u=0;u<f;u++){let v=u%3*2/3-1,y=u>2?0:-1,_=[v,y,0,v+2/3,y,0,v+2/3,y+1,0,v,y,0,v+2/3,y+1,0,v,y+1,0];g.set(_,p*m*u);for(let M=0;M<m;M++){let w=d[M*2]*2-1,S=d[M*2+1]*2-1;u===0?Ys.set(1,S,w):u===1?Ys.set(-w,1,-S):u===2?Ys.set(-w,S,1):u===3?Ys.set(-1,S,-w):u===4?Ys.set(-w,-1,S):Ys.set(w,S,-1),Ys.toArray(x,(u*m+M)*p)}}let h=new $t;h.setAttribute("position",new Qt(g,p)),h.setAttribute("outputDirection",new Qt(x,p)),e.push(new Bt(h,null)),i>Vr&&i--}return{lodMeshes:e,sizeLods:t}}function Em(n,t,e){let i=new Me(n,t,e);return i.texture.mapping=ga,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Hr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Gy(n,t,e){return new he({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:By,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:dh(),fragmentShader:`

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
		`,blending:Ye,depthTest:!1,depthWrite:!1})}function Wy(n,t,e){return new he({name:"SphericalGaussianBlur",defines:{SAMPLES:Oy,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:dh(),fragmentShader:`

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
		`,blending:Ye,depthTest:!1,depthWrite:!1})}function Tm(){return new he({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dh(),fragmentShader:`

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
		`,blending:Ye,depthTest:!1,depthWrite:!1})}function Am(){return new he({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ye,depthTest:!1,depthWrite:!1})}function dh(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var hh=class extends Me{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Go(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ni(5,5,5),r=new he({name:"CubemapFromEquirect",uniforms:Xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xe,blending:Ye});r.uniforms.tEquirect.value=e;let o=new Bt(s,r),a=e.minFilter;return e.minFilter===Ln&&(e.minFilter=ni),new mc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}};function qy(n){let t=new WeakMap,e=new WeakMap,i=null;function s(m,p=!1){return m==null?null:p?o(m):r(m)}function r(m){if(m&&m.isTexture){let p=m.mapping;if(p===_c||p===yc)if(t.has(m)){let g=t.get(m).texture;return a(g,m.mapping)}else{let g=m.image;if(g&&g.height>0){let x=new hh(g.height);return x.fromEquirectangularTexture(n,m),t.set(m,x),m.addEventListener("dispose",c),a(x.texture,m.mapping)}else return null}}return m}function o(m){if(m&&m.isTexture){let p=m.mapping,g=p===_c||p===yc,x=p===Ms||p===qs;if(g||x){let h=e.get(m),u=h!==void 0?h.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==u)return i===null&&(i=new Es(n)),h=g?i.fromEquirectangular(m,h):i.fromCubemap(m,h),h.texture.pmremVersion=m.pmremVersion,e.set(m,h),h.texture;if(h!==void 0)return h.texture;{let v=m.image;return g&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new Es(n)),h=g?i.fromEquirectangular(m):i.fromCubemap(m),h.texture.pmremVersion=m.pmremVersion,e.set(m,h),m.addEventListener("dispose",d),h.texture):null}}}return m}function a(m,p){return p===_c?m.mapping=Ms:p===yc&&(m.mapping=qs),m}function l(m){let p=0,g=6;for(let x=0;x<g;x++)m[x]!==void 0&&p++;return p===g}function c(m){let p=m.target;p.removeEventListener("dispose",c);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function d(m){let p=m.target;p.removeEventListener("dispose",d);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function Xy(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Os("WebGLRenderer: "+i+" extension not supported."),s}}}function Yy(n,t,e,i){let s={},r=new WeakMap;function o(f){let m=f.target;m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id];let p=r.get(m);p&&(t.remove(p),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function a(f,m){return s[m.id]===!0||(m.addEventListener("dispose",o),s[m.id]=!0,e.memory.geometries++),m}function l(f){let m=f.attributes;for(let p in m)t.update(m[p],n.ARRAY_BUFFER)}function c(f){let m=[],p=f.index,g=f.attributes.position,x=0;if(g===void 0)return;if(p!==null){let v=p.array;x=p.version;for(let y=0,_=v.length;y<_;y+=3){let M=v[y+0],w=v[y+1],S=v[y+2];m.push(M,w,w,S,S,M)}}else{let v=g.array;x=g.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let M=y+0,w=y+1,S=y+2;m.push(M,w,w,S,S,M)}}let h=new(g.count>=65535?zo:ko)(m,1);h.version=x;let u=r.get(f);u&&t.remove(u),r.set(f,h)}function d(f){let m=r.get(f);if(m){let p=f.index;p!==null&&m.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:d}}function $y(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,m){n.drawElements(i,m,r,f*o),e.update(m,i,1)}function c(f,m,p){p!==0&&(n.drawElementsInstanced(i,m,r,f*o,p),e.update(m,i,p))}function d(f,m,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,f,0,p);let x=0;for(let h=0;h<p;h++)x+=m[h];e.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function Zy(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:qt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function jy(n,t,e){let i=new WeakMap,s=new _e;function r(o,a,l){let c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=d!==void 0?d.length:0,m=i.get(a);if(m===void 0||m.count!==f){let E=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",E)};m!==void 0&&m.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;p===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,M=1;_>t.maxTextureSize&&(M=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let w=new Float32Array(_*M*4*f),S=new Rr(w,_,M,f);S.type=Ui,S.needsUpdate=!0;let b=y*4;for(let R=0;R<f;R++){let I=h[R],L=u[R],N=v[R],P=_*M*4*R;for(let F=0;F<I.count;F++){let U=F*b;p===!0&&(s.fromBufferAttribute(I,F),w[P+U+0]=s.x,w[P+U+1]=s.y,w[P+U+2]=s.z,w[P+U+3]=0),g===!0&&(s.fromBufferAttribute(L,F),w[P+U+4]=s.x,w[P+U+5]=s.y,w[P+U+6]=s.z,w[P+U+7]=0),x===!0&&(s.fromBufferAttribute(N,F),w[P+U+8]=s.x,w[P+U+9]=s.y,w[P+U+10]=s.z,w[P+U+11]=N.itemSize===4?s.w:1)}}m={count:f,texture:S,size:new ot(_,M)},i.set(a,m),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",m.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}return{update:r}}function Ky(n,t,e,i,s){let r=new WeakMap;function o(c){let d=s.render.frame,f=c.geometry,m=t.get(c,f);if(r.get(m)!==d&&(t.update(m),r.set(m,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==d&&(p.update(),r.set(p,d))}return m}function a(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:o,dispose:a}}var Jy={[ha]:"LINEAR_TONE_MAPPING",[ua]:"REINHARD_TONE_MAPPING",[da]:"CINEON_TONE_MAPPING",[fa]:"ACES_FILMIC_TONE_MAPPING",[ma]:"AGX_TONE_MAPPING",[Ws]:"NEUTRAL_TONE_MAPPING",[pa]:"CUSTOM_TONE_MAPPING"};function Qy(n,t,e,i,s,r){let o=new Me(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=new $t;c.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new ne([0,2,0,0,2,0],2));let d=new Ur({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Bt(c,d),m=new sn(-1,1,1,-1,0,1),p=null,g=null,x=!1,h,u=null,v=[],y=!1;this.setSize=function(_,M){o.setSize(_,M),a!==null&&a.setSize(_,M),l!==null&&l.setSize(_,M);for(let w=0;w<v.length;w++){let S=v[w];S.setSize&&S.setSize(_,M)}},this.setEffects=function(_){v=_,y=v.length>0&&v[0].isRenderPass===!0;let M=o.width,w=o.height;v.length>0&&a===null&&(a=new Me(M,w,{type:Fe,depthBuffer:!1,stencilBuffer:!1}),l=new Me(M,w,{type:Fe,depthBuffer:!1,stencilBuffer:!1}));for(let S=0;S<v.length;S++){let b=v[S];b.setSize&&b.setSize(M,w)}},this.begin=function(_,M){if(x||_.toneMapping===yn&&v.length===0)return!1;if(u=M,M!==null){let w=M.width,S=M.height;(o.width!==w||o.height!==S)&&this.setSize(w,S)}return y===!1&&_.setRenderTarget(o),h=_.toneMapping,_.toneMapping=yn,!0},this.hasRenderPass=function(){return y},this.end=function(_,M){_.toneMapping=h,x=!0;let w=o,S=a;for(let b=0;b<v.length;b++){let E=v[b];E.enabled!==!1&&(E.render(_,S,w,M),E.needsSwap!==!1&&(w=S,S=S===a?l:a))}if(p!==_.outputColorSpace||g!==_.toneMapping){p=_.outputColorSpace,g=_.toneMapping,d.defines={},se.getTransfer(p)===pe&&(d.defines.SRGB_TRANSFER="");let b=Jy[g];b&&(d.defines[b]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=w.texture,_.setRenderTarget(u),_.render(f,m),u=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),d.dispose()}}var Ym=new Pi,$d=new In(1,1),$m=new Rr,Zm=new Wl,jm=new Go,Rm=[],Cm=[],Pm=new Float32Array(16),Im=new Float32Array(9),Lm=new Float32Array(4);function Wr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Rm[s];if(r===void 0&&(r=new Float32Array(s),Rm[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function si(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ri(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function fh(n,t){let e=Cm[t];e===void 0&&(e=new Int32Array(t),Cm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function t1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function e1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(si(e,t))return;n.uniform2fv(this.addr,t),ri(e,t)}}function i1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(si(e,t))return;n.uniform3fv(this.addr,t),ri(e,t)}}function n1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(si(e,t))return;n.uniform4fv(this.addr,t),ri(e,t)}}function s1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(si(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ri(e,t)}else{if(si(e,i))return;Lm.set(i),n.uniformMatrix2fv(this.addr,!1,Lm),ri(e,i)}}function r1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(si(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ri(e,t)}else{if(si(e,i))return;Im.set(i),n.uniformMatrix3fv(this.addr,!1,Im),ri(e,i)}}function o1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(si(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ri(e,t)}else{if(si(e,i))return;Pm.set(i),n.uniformMatrix4fv(this.addr,!1,Pm),ri(e,i)}}function a1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function l1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(si(e,t))return;n.uniform2iv(this.addr,t),ri(e,t)}}function c1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(si(e,t))return;n.uniform3iv(this.addr,t),ri(e,t)}}function h1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(si(e,t))return;n.uniform4iv(this.addr,t),ri(e,t)}}function u1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function d1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(si(e,t))return;n.uniform2uiv(this.addr,t),ri(e,t)}}function f1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(si(e,t))return;n.uniform3uiv(this.addr,t),ri(e,t)}}function p1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(si(e,t))return;n.uniform4uiv(this.addr,t),ri(e,t)}}function m1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?($d.compareFunction=e.isReversedDepthBuffer()?oh:rh,r=$d):r=Ym,e.setTexture2D(t||r,s)}function g1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Zm,s)}function x1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||jm,s)}function v1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||$m,s)}function _1(n){switch(n){case 5126:return t1;case 35664:return e1;case 35665:return i1;case 35666:return n1;case 35674:return s1;case 35675:return r1;case 35676:return o1;case 5124:case 35670:return a1;case 35667:case 35671:return l1;case 35668:case 35672:return c1;case 35669:case 35673:return h1;case 5125:return u1;case 36294:return d1;case 36295:return f1;case 36296:return p1;case 35678:case 36198:case 36298:case 36306:case 35682:return m1;case 35679:case 36299:case 36307:return g1;case 35680:case 36300:case 36308:case 36293:return x1;case 36289:case 36303:case 36311:case 36292:return v1}}function y1(n,t){n.uniform1fv(this.addr,t)}function b1(n,t){let e=Wr(t,this.size,2);n.uniform2fv(this.addr,e)}function M1(n,t){let e=Wr(t,this.size,3);n.uniform3fv(this.addr,e)}function w1(n,t){let e=Wr(t,this.size,4);n.uniform4fv(this.addr,e)}function S1(n,t){let e=Wr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function E1(n,t){let e=Wr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function T1(n,t){let e=Wr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function A1(n,t){n.uniform1iv(this.addr,t)}function R1(n,t){n.uniform2iv(this.addr,t)}function C1(n,t){n.uniform3iv(this.addr,t)}function P1(n,t){n.uniform4iv(this.addr,t)}function I1(n,t){n.uniform1uiv(this.addr,t)}function L1(n,t){n.uniform2uiv(this.addr,t)}function D1(n,t){n.uniform3uiv(this.addr,t)}function N1(n,t){n.uniform4uiv(this.addr,t)}function U1(n,t,e){let i=this.cache,s=t.length,r=fh(e,s);si(i,r)||(n.uniform1iv(this.addr,r),ri(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=$d:o=Ym;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function F1(n,t,e){let i=this.cache,s=t.length,r=fh(e,s);si(i,r)||(n.uniform1iv(this.addr,r),ri(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Zm,r[o])}function k1(n,t,e){let i=this.cache,s=t.length,r=fh(e,s);si(i,r)||(n.uniform1iv(this.addr,r),ri(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||jm,r[o])}function z1(n,t,e){let i=this.cache,s=t.length,r=fh(e,s);si(i,r)||(n.uniform1iv(this.addr,r),ri(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||$m,r[o])}function O1(n){switch(n){case 5126:return y1;case 35664:return b1;case 35665:return M1;case 35666:return w1;case 35674:return S1;case 35675:return E1;case 35676:return T1;case 5124:case 35670:return A1;case 35667:case 35671:return R1;case 35668:case 35672:return C1;case 35669:case 35673:return P1;case 5125:return I1;case 36294:return L1;case 36295:return D1;case 36296:return N1;case 35678:case 36198:case 36298:case 36306:case 35682:return U1;case 35679:case 36299:case 36307:return F1;case 35680:case 36300:case 36308:case 36293:return k1;case 36289:case 36303:case 36311:case 36292:return z1}}var Zd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=_1(e.type)}},jd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=O1(e.type)}},Kd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Xd=/(\w+)(\])?(\[|\.)?/g;function Dm(n,t){n.seq.push(t),n.map[t.id]=t}function B1(n,t,e){let i=n.name,s=i.length;for(Xd.lastIndex=0;;){let r=Xd.exec(i),o=Xd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Dm(e,c===void 0?new Zd(a,n,t):new jd(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Kd(a),Dm(e,f)),e=f}}}var Gr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);B1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Nm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var H1=37297,V1=0;function G1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Um=new Kt;function W1(n){se._getMatrix(Um,se.workingColorSpace,n);let t=`mat3( ${Um.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(n)){case Lo:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return Gt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Fm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+G1(n.getShaderSource(t),a)}else return r}function q1(n,t){let e=W1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var X1={[ha]:"Linear",[ua]:"Reinhard",[da]:"Cineon",[fa]:"ACESFilmic",[ma]:"AgX",[Ws]:"Neutral",[pa]:"Custom"};function Y1(n,t){let e=X1[t];return e===void 0?(Gt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ch=new A;function $1(){se.getLuminanceCoefficients(ch);let n=ch.x.toFixed(4),t=ch.y.toFixed(4),e=ch.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Aa).join(`
`)}function j1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function K1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Aa(n){return n!==""}function km(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function zm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var J1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jd(n){return n.replace(J1,tb)}var Q1=new Map;function tb(n,t){let e=te[t];if(e===void 0){let i=Q1.get(t);if(i!==void 0)e=te[i],Gt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Jd(e)}var eb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Om(n){return n.replace(eb,ib)}function ib(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bm(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var nb={[Hs]:"SHADOWMAP_TYPE_PCF",[zr]:"SHADOWMAP_TYPE_VSM"};function sb(n){return nb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var rb={[Ms]:"ENVMAP_TYPE_CUBE",[qs]:"ENVMAP_TYPE_CUBE",[ga]:"ENVMAP_TYPE_CUBE_UV"};function ob(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":rb[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var ab={[qs]:"ENVMAP_MODE_REFRACTION"};function lb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ab[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var cb={[vc]:"ENVMAP_BLENDING_MULTIPLY",[sm]:"ENVMAP_BLENDING_MIX",[rm]:"ENVMAP_BLENDING_ADD"};function hb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":cb[n.combine]||"ENVMAP_BLENDING_NONE"}function ub(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function db(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=sb(e),c=ob(e),d=lb(e),f=hb(e),m=ub(e),p=Z1(e),g=j1(r),x=s.createProgram(),h,u,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Aa).join(`
`),h.length>0&&(h+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Aa).join(`
`),u.length>0&&(u+=`
`)):(h=[Bm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Aa).join(`
`),u=[Bm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+f:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yn?"#define TONE_MAPPING":"",e.toneMapping!==yn?te.tonemapping_pars_fragment:"",e.toneMapping!==yn?Y1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,q1("linearToOutputTexel",e.outputColorSpace),$1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Aa).join(`
`)),o=Jd(o),o=km(o,e),o=zm(o,e),a=Jd(a),a=km(a,e),a=zm(a,e),o=Om(o),a=Om(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,h=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,u=["#define varying in",e.glslVersion===Sa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let y=v+h+o,_=v+u+a,M=Nm(s,s.VERTEX_SHADER,y),w=Nm(s,s.FRAGMENT_SHADER,_);s.attachShader(x,M),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(I){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",N=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(w)||"",F=L.trim(),U=N.trim(),V=P.trim(),J=!0,H=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(J=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,M,w);else{let Z=Fm(s,M,"vertex"),j=Fm(s,w,"fragment");qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+F+`
`+Z+`
`+j)}else F!==""?Gt("WebGLProgram: Program Info Log:",F):(U===""||V==="")&&(H=!1);H&&(I.diagnostics={runnable:J,programLog:F,vertexShader:{log:U,prefix:h},fragmentShader:{log:V,prefix:u}})}s.deleteShader(M),s.deleteShader(w),b=new Gr(s,x),E=K1(s,x)}let b;this.getUniforms=function(){return b===void 0&&S(this),b};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(x,H1)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=V1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=w,this}var fb=0,Qd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new tf(t),e.set(t,i)),i}},tf=class{constructor(t){this.id=fb++,this.code=t,this.usedTimes=0}};function pb(n){return n===Ss||n===Ma||n===wa}function mb(n,t,e,i,s,r){let o=new Cr,a=new Qd,l=new Set,c=[],d=new Map,f=i.logarithmicDepthBuffer,m=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return l.add(b),b===0?"uv":`uv${b}`}function x(b,E,R,I,L,N){let P=I.fog,F=L.geometry,U=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?I.environment:null,V=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,J=t.get(b.envMap||U,V),H=J&&J.mapping===ga?J.image.height:null,Z=p[b.type];b.precision!==null&&(m=i.getMaxPrecision(b.precision),m!==b.precision&&Gt("WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));let j=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Q=j!==void 0?j.length:0,at=0;F.morphAttributes.position!==void 0&&(at=1),F.morphAttributes.normal!==void 0&&(at=2),F.morphAttributes.color!==void 0&&(at=3);let ht,xt,Rt,Y;if(Z){let Te=Un[Z];ht=Te.vertexShader,xt=Te.fragmentShader}else{ht=b.vertexShader,xt=b.fragmentShader;let Te=a.getVertexShaderStage(b),ge=a.getFragmentShaderStage(b);a.update(b,Te,ge),Rt=Te.id,Y=ge.id}let K=n.getRenderTarget(),ft=n.state.buffers.depth.getReversed(),B=L.isInstancedMesh===!0,it=L.isBatchedMesh===!0,mt=!!b.map,Jt=!!b.matcap,zt=!!J,jt=!!b.aoMap,Yt=!!b.lightMap,kt=!!b.bumpMap&&b.wireframe===!1,ae=!!b.normalMap,He=!!b.displacementMap,ci=!!b.emissiveMap,Se=!!b.metalnessMap,Ne=!!b.roughnessMap,z=b.anisotropy>0,je=b.clearcoat>0,de=b.dispersion>0,D=b.retroreflectivity>0,T=b.iridescence>0,G=b.sheen>0,X=b.transmission>0,tt=z&&!!b.anisotropyMap,dt=je&&!!b.clearcoatMap,vt=je&&!!b.clearcoatNormalMap,et=je&&!!b.clearcoatRoughnessMap,st=T&&!!b.iridescenceMap,_t=T&&!!b.iridescenceThicknessMap,Ut=G&&!!b.sheenColorMap,gt=G&&!!b.sheenRoughnessMap,pt=!!b.specularMap,It=!!b.specularColorMap,Ot=!!b.specularIntensityMap,Xt=X&&!!b.transmissionMap,O=X&&!!b.thicknessMap,bt=!!b.gradientMap,nt=!!b.alphaMap,Mt=b.alphaTest>0,At=!!b.alphaHash,lt=!!b.extensions,Ht=yn;b.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ht=n.toneMapping);let Nt={shaderID:Z,shaderType:b.type,shaderName:b.name,vertexShader:ht,fragmentShader:xt,defines:b.defines,customVertexShaderID:Rt,customFragmentShaderID:Y,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:it,batchingColor:it&&L._colorsTexture!==null,instancing:B,instancingColor:B&&L.instanceColor!==null,instancingMorph:B&&L.morphTexture!==null,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:se.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:mt,matcap:Jt,envMap:zt,envMapMode:zt&&J.mapping,envMapCubeUVHeight:H,aoMap:jt,lightMap:Yt,bumpMap:kt,normalMap:ae,displacementMap:He,emissiveMap:ci,normalMapObjectSpace:ae&&b.normalMapType===lm,normalMapTangentSpace:ae&&b.normalMapType===Br,packedNormalMap:ae&&b.normalMapType===Br&&pb(b.normalMap.format),metalnessMap:Se,roughnessMap:Ne,anisotropy:z,anisotropyMap:tt,clearcoat:je,clearcoatMap:dt,clearcoatNormalMap:vt,clearcoatRoughnessMap:et,dispersion:de,retroreflection:D,iridescence:T,iridescenceMap:st,iridescenceThicknessMap:_t,sheen:G,sheenColorMap:Ut,sheenRoughnessMap:gt,specularMap:pt,specularColorMap:It,specularIntensityMap:Ot,transmission:X,transmissionMap:Xt,thicknessMap:O,gradientMap:bt,opaque:b.transparent===!1&&b.blending===bs&&b.alphaToCoverage===!1,alphaMap:nt,alphaTest:Mt,alphaHash:At,combine:b.combine,mapUv:mt&&g(b.map.channel),aoMapUv:jt&&g(b.aoMap.channel),lightMapUv:Yt&&g(b.lightMap.channel),bumpMapUv:kt&&g(b.bumpMap.channel),normalMapUv:ae&&g(b.normalMap.channel),displacementMapUv:He&&g(b.displacementMap.channel),emissiveMapUv:ci&&g(b.emissiveMap.channel),metalnessMapUv:Se&&g(b.metalnessMap.channel),roughnessMapUv:Ne&&g(b.roughnessMap.channel),anisotropyMapUv:tt&&g(b.anisotropyMap.channel),clearcoatMapUv:dt&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:vt&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:st&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:gt&&g(b.sheenRoughnessMap.channel),specularMapUv:pt&&g(b.specularMap.channel),specularColorMapUv:It&&g(b.specularColorMap.channel),specularIntensityMapUv:Ot&&g(b.specularIntensityMap.channel),transmissionMapUv:Xt&&g(b.transmissionMap.channel),thicknessMapUv:O&&g(b.thicknessMap.channel),alphaMapUv:nt&&g(b.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ae||z),vertexNormals:!!F.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!F.attributes.uv&&(mt||nt),fog:!!P,useFog:b.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||F.attributes.normal===void 0&&ae===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ft,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:at,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:N.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ht,decodeVideoTexture:mt&&b.map.isVideoTexture===!0&&se.getTransfer(b.map.colorSpace)===pe,decodeVideoTextureEmissive:ci&&b.emissiveMap.isVideoTexture===!0&&se.getTransfer(b.emissiveMap.colorSpace)===pe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Oe,flipSided:b.side===Xe,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:lt&&b.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&b.extensions.multiDraw===!0||it)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function h(b){let E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)E.push(R),E.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(u(E,b),v(E,b),E.push(n.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function u(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapCubeUVHeight),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.morphAttributeCount),b.push(E.numSunLights),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numSunLightShadows),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function v(b,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),b.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),b.push(o.mask)}function y(b){let E=p[b.type],R;if(E){let I=Un[E];R=Qe.clone(I.uniforms)}else R=b.uniforms;return R}function _(b,E){let R=d.get(E);return R!==void 0?++R.usedTimes:(R=new db(n,E,b,s),c.push(R),d.set(E,R)),R}function M(b){if(--b.usedTimes===0){let E=c.indexOf(b);c[E]=c[c.length-1],c.pop(),d.delete(b.cacheKey),b.destroy()}}function w(b){a.remove(b)}function S(){a.dispose()}return{getParameters:x,getProgramCacheKey:h,getUniforms:y,acquireProgram:_,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:S}}function gb(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function xb(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Hm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Vm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(m){let p=0;return m.isInstancedMesh&&(p+=2),m.isSkinnedMesh&&(p+=1),p}function a(m,p,g,x,h,u){let v=n[t];return v===void 0?(v={id:m.id,object:m,geometry:p,material:g,materialVariant:o(m),groupOrder:x,renderOrder:m.renderOrder,z:h,group:u},n[t]=v):(v.id=m.id,v.object=m,v.geometry=p,v.material=g,v.materialVariant=o(m),v.groupOrder=x,v.renderOrder=m.renderOrder,v.z=h,v.group=u),t++,v}function l(m,p,g,x,h,u,v){v.reversedDepth===!0&&(h=-h);let y=a(m,p,g,x,h,u);g.transmission>0?i.push(y):g.transparent===!0?s.push(y):e.push(y)}function c(m,p,g,x,h,u){let v=a(m,p,g,x,h,u);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function d(m,p){e.length>1&&e.sort(m||xb),i.length>1&&i.sort(p||Hm),s.length>1&&s.sort(p||Hm)}function f(){for(let m=t,p=n.length;m<p;m++){let g=n[m];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:d}}function vb(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Vm,n.set(i,[o])):s>=r.length?(o=new Vm,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function _b(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new A,color:new wt};break;case"SpotLight":e={position:new A,direction:new A,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":e={color:new wt,position:new A,halfWidth:new A,halfHeight:new A};break}return n[t.id]=e,e}}}function yb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var bb=0;function Mb(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function wb(n){let t=new _b,e=yb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new A);let s=new A,r=new ut,o=new ut;function a(c){let d=0,f=0,m=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let p=0,g=0,x=0,h=0,u=0,v=0,y=0,_=0,M=0,w=0,S=0,b=0,E=0,R=0;c.sort(Mb);for(let L=0,N=c.length;L<N;L++){let P=c[L],F=P.color,U=P.intensity,V=P.distance,J=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ss?J=P.shadow.map.texture:J=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)d+=F.r*U,f+=F.g*U,m+=F.b*U;else if(P.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(P.sh.coefficients[H],U);R++}else if(P.isSunLight){let H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Z=P.shadow,j=e.get(P);j.shadowIntensity=Z.intensity,j.shadowBias=Z.bias,j.shadowNormalBias=Z.normalBias,j.shadowRadius=Z.radius,j.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[g]=j,i.sunShadowMap[g]=J;let Q=Z.getViewportCount();for(let at=0;at<Q;at++)i.sunShadowMatrix[x+at]=Z.getMatrix(at),i.sunShadowCascade[x+at]=Z._cascadeData[at];x+=Q,g++}i.sun[p]=H,p++}else if(P.isDirectionalLight){let H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Z=P.shadow,j=e.get(P);j.shadowIntensity=Z.intensity,j.shadowBias=Z.bias,j.shadowNormalBias=Z.normalBias,j.shadowRadius=Z.radius,j.shadowMapSize=Z.mapSize,i.directionalShadow[h]=j,i.directionalShadowMap[h]=J,i.directionalShadowMatrix[h]=P.shadow.matrix,M++}i.directional[h]=H,h++}else if(P.isSpotLight){let H=t.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(F).multiplyScalar(U),H.distance=V,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,i.spot[v]=H;let Z=P.shadow;if(P.map&&(i.spotLightMap[b]=P.map,b++,Z.updateMatrices(P),P.castShadow&&E++),i.spotLightMatrix[v]=Z.matrix,P.castShadow){let j=e.get(P);j.shadowIntensity=Z.intensity,j.shadowBias=Z.bias,j.shadowNormalBias=Z.normalBias,j.shadowRadius=Z.radius,j.shadowMapSize=Z.mapSize,i.spotShadow[v]=j,i.spotShadowMap[v]=J,S++}v++}else if(P.isRectAreaLight){let H=t.get(P);H.color.copy(F).multiplyScalar(U),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),i.rectArea[y]=H,y++}else if(P.isPointLight){let H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){let Z=P.shadow,j=e.get(P);j.shadowIntensity=Z.intensity,j.shadowBias=Z.bias,j.shadowNormalBias=Z.normalBias,j.shadowRadius=Z.radius,j.shadowMapSize=Z.mapSize,j.shadowCameraNear=Z.camera.near,j.shadowCameraFar=Z.camera.far,i.pointShadow[u]=j,i.pointShadowMap[u]=J,i.pointShadowMatrix[u]=P.shadow.matrix,w++}i.point[u]=H,u++}else if(P.isHemisphereLight){let H=t.get(P);H.skyColor.copy(P.color).multiplyScalar(U),H.groundColor.copy(P.groundColor).multiplyScalar(U),i.hemi[_]=H,_++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=m;let I=i.hash;(I.sunLength!==p||I.directionalLength!==h||I.pointLength!==u||I.spotLength!==v||I.rectAreaLength!==y||I.hemiLength!==_||I.numSunShadows!==g||I.numDirectionalShadows!==M||I.numPointShadows!==w||I.numSpotShadows!==S||I.numSpotMaps!==b||I.numLightProbes!==R)&&(i.sun.length=p,i.directional.length=h,i.spot.length=v,i.rectArea.length=y,i.point.length=u,i.hemi.length=_,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=S,i.spotShadowMap.length=S,i.spotLightMatrix.length=S+b-E,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=R,I.sunLength=p,I.directionalLength=h,I.pointLength=u,I.spotLength=v,I.rectAreaLength=y,I.hemiLength=_,I.numSunShadows=g,I.numDirectionalShadows=M,I.numPointShadows=w,I.numSpotShadows=S,I.numSpotMaps=b,I.numLightProbes=R,i.version=bb++)}function l(c,d){let f=0,m=0,p=0,g=0,x=0,h=0,u=d.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){let _=c[v];if(_.isSunLight){let M=i.sun[f];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(u),f++}else if(_.isDirectionalLight){let M=i.directional[m];M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(u),m++}else if(_.isSpotLight){let M=i.spot[g];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(u),M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(u),g++}else if(_.isRectAreaLight){let M=i.rectArea[x];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(u),o.identity(),r.copy(_.matrixWorld),r.premultiply(u),o.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let M=i.point[p];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(u),p++}else if(_.isHemisphereLight){let M=i.hemi[h];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(u),h++}}}return{setup:a,setupView:l,state:i}}function Gm(n){let t=new wb(n),e=[],i=[],s=[];function r(m){f.camera=m,e.length=0,i.length=0,s.length=0}function o(m){e.push(m)}function a(m){i.push(m)}function l(m){s.push(m)}function c(){t.setup(e)}function d(m){t.setupView(e,m)}let f={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:d,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function Sb(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Gm(n),t.set(s,[a])):r>=o.length?(a=new Gm(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Eb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tb=`uniform sampler2D shadow_pass;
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
}`,Ab=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],Rb=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],Wm=new ut,Ta=new A,Yd=new A;function Cb(n,t,e){let i=new Dr,s=new ot,r=new ot,o=new _e,a=new Fr,l=new sc,c={},d=e.maxTextureSize,f={[ys]:Xe,[Xe]:ys,[Oe]:Oe},m=new he({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:Eb,fragmentShader:Tb}),p=m.clone();p.defines.HORIZONTAL_PASS=1;let g=new $t;g.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Bt(g,m),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hs;let u=this.type;this.render=function(w,S,b){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||w.length===0)return;this.type===Gp&&(Gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hs);let E=n.getRenderTarget(),R=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Ye),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let N=u!==this.type;N&&S.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(F=>F.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,F=w.length;P<F;P++){let U=w[P],V=U.shadow;if(V===void 0){Gt("WebGLShadowMap:",U,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let J=V.getFrameExtents();s.multiply(J),r.copy(V.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/J.x),s.x=r.x*J.x,V.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/J.y),s.y=r.y*J.y,V.mapSize.y=r.y));let H=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=H,V.map===null||N===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===zr){if(U.isPointLight){Gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Me(s.x,s.y,{format:Ss,type:Fe,minFilter:ni,magFilter:ni,generateMipmaps:!1}),V.map.texture.name=U.name+".shadowMap",V.map.depthTexture=new In(s.x,s.y,Ui),V.map.depthTexture.name=U.name+".shadowMapDepth",V.map.depthTexture.format=Cn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ue,V.map.depthTexture.magFilter=Ue}else U.isPointLight?(V.map=new hh(s.x),V.map.depthTexture=new Zl(s.x,bn)):(V.map=new Me(s.x,s.y),V.map.depthTexture=new In(s.x,s.y,bn)),V.map.depthTexture.name=U.name+".shadowMap",V.map.depthTexture.format=Cn,this.type===Hs?(V.map.depthTexture.compareFunction=H?oh:rh,V.map.depthTexture.minFilter=ni,V.map.depthTexture.magFilter=ni):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ue,V.map.depthTexture.magFilter=Ue);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let Z=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();U.isPointLight!==!0&&V.updateMatrices(U,b);for(let j=0;j<Z;j++){let Q=V.getCamera(j);if(U.isPointLight){let at=V.camera,ht=V.matrix,xt=U.distance||at.far;xt!==at.far&&(at.far=xt,at.updateProjectionMatrix()),Ta.setFromMatrixPosition(U.matrixWorld),at.position.copy(Ta),Yd.copy(at.position),Yd.add(Ab[j]),at.up.copy(Rb[j]),at.lookAt(Yd),at.updateMatrixWorld(),ht.makeTranslation(-Ta.x,-Ta.y,-Ta.z),Wm.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Wm,at.coordinateSystem,at.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,j),n.clear();else{j===0&&(n.setRenderTarget(V.map),n.clear());let at=V.getViewport(j);o.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),L.viewport(o)}i=V.getFrustum(j),_(S,b,Q,U,this.type)}V.isPointLightShadow!==!0&&this.type===zr&&v(V,b),V.needsUpdate=!1}u=this.type,h.needsUpdate=!1,n.setRenderTarget(E,R,I)};function v(w,S){let b=t.update(x);m.defines.VSM_SAMPLES!==w.blurSamples&&(m.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,m.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new Me(s.x,s.y,{format:Ss,type:Fe}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),m.uniforms.shadow_pass.value=w.map.depthTexture,m.uniforms.resolution.value.set(w.map.width,w.map.height),m.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(S,null,b,m,x,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(S,null,b,p,x,null)}function y(w,S,b,E){let R=null,I=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)R=I;else if(R=b.isPointLight===!0?l:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let L=R.uuid,N=S.uuid,P=c[L];P===void 0&&(P={},c[L]=P);let F=P[N];F===void 0&&(F=R.clone(),P[N]=F,S.addEventListener("dispose",M)),R=F}if(R.visible=S.visible,R.wireframe=S.wireframe,E===zr?R.side=S.shadowSide!==null?S.shadowSide:S.side:R.side=S.shadowSide!==null?S.shadowSide:f[S.side],R.alphaMap=S.alphaMap,R.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,R.map=S.map,R.clipShadows=S.clipShadows,R.clippingPlanes=S.clippingPlanes,R.clipIntersection=S.clipIntersection,R.displacementMap=S.displacementMap,R.displacementScale=S.displacementScale,R.displacementBias=S.displacementBias,R.wireframeLinewidth=S.wireframeLinewidth,R.linewidth=S.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let L=n.properties.get(R);L.light=b}return R}function _(w,S,b,E,R){if(w.visible===!1)return;if(w.layers.test(S.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&R===zr)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let N=t.update(w),P=w.material;if(Array.isArray(P)){let F=N.groups;for(let U=0,V=F.length;U<V;U++){let J=F[U],H=P[J.materialIndex];if(H&&H.visible){let Z=y(w,H,E,R);w.onBeforeShadow(n,w,S,b,N,Z,J),n.renderBufferDirect(b,null,N,Z,w,J),w.onAfterShadow(n,w,S,b,N,Z,J)}}}else if(P.visible){let F=y(w,P,E,R);w.onBeforeShadow(n,w,S,b,N,F,null),n.renderBufferDirect(b,null,N,F,w,null),w.onAfterShadow(n,w,S,b,N,F,null)}}let L=w.children;for(let N=0,P=L.length;N<P;N++)_(L[N],S,b,E,R)}function M(w){w.target.removeEventListener("dispose",M);for(let b in c){let E=c[b],R=w.target.uuid;R in E&&(E[R].dispose(),delete E[R])}}}function Pb(n,t){function e(){let O=!1,bt=new _e,nt=null,Mt=new _e(0,0,0,0);return{setMask:function(At){nt!==At&&!O&&(n.colorMask(At,At,At,At),nt=At)},setLocked:function(At){O=At},setClear:function(At,lt,Ht,Nt,Te){Te===!0&&(At*=Nt,lt*=Nt,Ht*=Nt),bt.set(At,lt,Ht,Nt),Mt.equals(bt)===!1&&(n.clearColor(At,lt,Ht,Nt),Mt.copy(bt))},reset:function(){O=!1,nt=null,Mt.set(-1,0,0,0)}}}function i(){let O=!1,bt=!1,nt=null,Mt=null,At=null;return{setReversed:function(lt){if(bt!==lt){let Ht=t.get("EXT_clip_control");lt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),bt=lt;let Nt=At;At=null,this.setClear(Nt)}},getReversed:function(){return bt},setTest:function(lt){lt?K(n.DEPTH_TEST):ft(n.DEPTH_TEST)},setMask:function(lt){nt!==lt&&!O&&(n.depthMask(lt),nt=lt)},setFunc:function(lt){if(bt&&(lt=_m[lt]),Mt!==lt){switch(lt){case Dl:n.depthFunc(n.NEVER);break;case Nl:n.depthFunc(n.ALWAYS);break;case Ul:n.depthFunc(n.LESS);break;case wr:n.depthFunc(n.LEQUAL);break;case Fl:n.depthFunc(n.EQUAL);break;case kl:n.depthFunc(n.GEQUAL);break;case zl:n.depthFunc(n.GREATER);break;case Ol:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Mt=lt}},setLocked:function(lt){O=lt},setClear:function(lt){At!==lt&&(At=lt,bt&&(lt=1-lt),n.clearDepth(lt))},reset:function(){O=!1,nt=null,Mt=null,At=null,bt=!1}}}function s(){let O=!1,bt=null,nt=null,Mt=null,At=null,lt=null,Ht=null,Nt=null,Te=null;return{setTest:function(ge){O||(ge?K(n.STENCIL_TEST):ft(n.STENCIL_TEST))},setMask:function(ge){bt!==ge&&!O&&(n.stencilMask(ge),bt=ge)},setFunc:function(ge,hn,En){(nt!==ge||Mt!==hn||At!==En)&&(n.stencilFunc(ge,hn,En),nt=ge,Mt=hn,At=En)},setOp:function(ge,hn,En){(lt!==ge||Ht!==hn||Nt!==En)&&(n.stencilOp(ge,hn,En),lt=ge,Ht=hn,Nt=En)},setLocked:function(ge){O=ge},setClear:function(ge){Te!==ge&&(n.clearStencil(ge),Te=ge)},reset:function(){O=!1,bt=null,nt=null,Mt=null,At=null,lt=null,Ht=null,Nt=null,Te=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,d={},f={},m={},p=new WeakMap,g=[],x=null,h=!1,u=null,v=null,y=null,_=null,M=null,w=null,S=null,b=new wt(0,0,0),E=0,R=!1,I=null,L=null,N=null,P=null,F=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,J=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(H)[1]),V=J>=1):H.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),V=J>=2);let Z=null,j={},Q=n.getParameter(n.SCISSOR_BOX),at=n.getParameter(n.VIEWPORT),ht=new _e().fromArray(Q),xt=new _e().fromArray(at);function Rt(O,bt,nt,Mt){let At=new Uint8Array(4),lt=n.createTexture();n.bindTexture(O,lt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ht=0;Ht<nt;Ht++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(bt,0,n.RGBA,1,1,Mt,0,n.RGBA,n.UNSIGNED_BYTE,At):n.texImage2D(bt+Ht,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,At);return lt}let Y={};Y[n.TEXTURE_2D]=Rt(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=Rt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=Rt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=Rt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(n.DEPTH_TEST),o.setFunc(wr),kt(!1),ae(wd),K(n.CULL_FACE),jt(Ye);function K(O){d[O]!==!0&&(n.enable(O),d[O]=!0)}function ft(O){d[O]!==!1&&(n.disable(O),d[O]=!1)}function B(O,bt){return m[O]!==bt?(n.bindFramebuffer(O,bt),m[O]=bt,O===n.DRAW_FRAMEBUFFER&&(m[n.FRAMEBUFFER]=bt),O===n.FRAMEBUFFER&&(m[n.DRAW_FRAMEBUFFER]=bt),!0):!1}function it(O,bt){let nt=g,Mt=!1;if(O){nt=p.get(bt),nt===void 0&&(nt=[],p.set(bt,nt));let At=O.textures;if(nt.length!==At.length||nt[0]!==n.COLOR_ATTACHMENT0){for(let lt=0,Ht=At.length;lt<Ht;lt++)nt[lt]=n.COLOR_ATTACHMENT0+lt;nt.length=At.length,Mt=!0}}else nt[0]!==n.BACK&&(nt[0]=n.BACK,Mt=!0);Mt&&n.drawBuffers(nt)}function mt(O){return x!==O?(n.useProgram(O),x=O,!0):!1}let Jt={[rn]:n.FUNC_ADD,[Wp]:n.FUNC_SUBTRACT,[qp]:n.FUNC_REVERSE_SUBTRACT};Jt[Xp]=n.MIN,Jt[Yp]=n.MAX;let zt={[Gs]:n.ZERO,[$p]:n.ONE,[Zp]:n.SRC_COLOR,[Td]:n.SRC_ALPHA,[Qp]:n.SRC_ALPHA_SATURATE,[ca]:n.DST_COLOR,[la]:n.DST_ALPHA,[jp]:n.ONE_MINUS_SRC_COLOR,[Ad]:n.ONE_MINUS_SRC_ALPHA,[Jp]:n.ONE_MINUS_DST_COLOR,[Kp]:n.ONE_MINUS_DST_ALPHA,[tm]:n.CONSTANT_COLOR,[em]:n.ONE_MINUS_CONSTANT_COLOR,[im]:n.CONSTANT_ALPHA,[nm]:n.ONE_MINUS_CONSTANT_ALPHA};function jt(O,bt,nt,Mt,At,lt,Ht,Nt,Te,ge){if(O===Ye){h===!0&&(ft(n.BLEND),h=!1);return}if(h===!1&&(K(n.BLEND),h=!0),O!==xc){if(O!==u||ge!==R){if((v!==rn||M!==rn)&&(n.blendEquation(n.FUNC_ADD),v=rn,M=rn),ge)switch(O){case bs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vs:n.blendFunc(n.ONE,n.ONE);break;case Sd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ed:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:qt("WebGLState: Invalid blending: ",O);break}else switch(O){case bs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Sd:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ed:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",O);break}y=null,_=null,w=null,S=null,b.set(0,0,0),E=0,u=O,R=ge}return}At=At||bt,lt=lt||nt,Ht=Ht||Mt,(bt!==v||At!==M)&&(n.blendEquationSeparate(Jt[bt],Jt[At]),v=bt,M=At),(nt!==y||Mt!==_||lt!==w||Ht!==S)&&(n.blendFuncSeparate(zt[nt],zt[Mt],zt[lt],zt[Ht]),y=nt,_=Mt,w=lt,S=Ht),(Nt.equals(b)===!1||Te!==E)&&(n.blendColor(Nt.r,Nt.g,Nt.b,Te),b.copy(Nt),E=Te),u=O,R=!1}function Yt(O,bt){O.side===Oe?ft(n.CULL_FACE):K(n.CULL_FACE);let nt=O.side===Xe;bt&&(nt=!nt),kt(nt),O.blending===bs&&O.transparent===!1?jt(Ye):jt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let Mt=O.stencilWrite;a.setTest(Mt),Mt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ci(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):ft(n.SAMPLE_ALPHA_TO_COVERAGE)}function kt(O){I!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),I=O)}function ae(O){O!==Hp?(K(n.CULL_FACE),O!==L&&(O===wd?n.cullFace(n.BACK):O===Vp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ft(n.CULL_FACE),L=O}function He(O){O!==N&&(V&&n.lineWidth(O),N=O)}function ci(O,bt,nt){O?(K(n.POLYGON_OFFSET_FILL),(P!==bt||F!==nt)&&(P=bt,F=nt,o.getReversed()&&(bt=-bt),n.polygonOffset(bt,nt))):ft(n.POLYGON_OFFSET_FILL)}function Se(O){O?K(n.SCISSOR_TEST):ft(n.SCISSOR_TEST)}function Ne(O){O===void 0&&(O=n.TEXTURE0+U-1),Z!==O&&(n.activeTexture(O),Z=O)}function z(O,bt,nt){nt===void 0&&(Z===null?nt=n.TEXTURE0+U-1:nt=Z);let Mt=j[nt];Mt===void 0&&(Mt={type:void 0,texture:void 0},j[nt]=Mt),(Mt.type!==O||Mt.texture!==bt)&&(Z!==nt&&(n.activeTexture(nt),Z=nt),n.bindTexture(O,bt||Y[O]),Mt.type=O,Mt.texture=bt)}function je(){let O=j[Z];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function de(){try{n.compressedTexImage2D(...arguments)}catch(O){qt("WebGLState:",O)}}function D(){try{n.compressedTexImage3D(...arguments)}catch(O){qt("WebGLState:",O)}}function T(){try{n.texSubImage2D(...arguments)}catch(O){qt("WebGLState:",O)}}function G(){try{n.texSubImage3D(...arguments)}catch(O){qt("WebGLState:",O)}}function X(){try{n.compressedTexSubImage2D(...arguments)}catch(O){qt("WebGLState:",O)}}function tt(){try{n.compressedTexSubImage3D(...arguments)}catch(O){qt("WebGLState:",O)}}function dt(){try{n.texStorage2D(...arguments)}catch(O){qt("WebGLState:",O)}}function vt(){try{n.texStorage3D(...arguments)}catch(O){qt("WebGLState:",O)}}function et(){try{n.texImage2D(...arguments)}catch(O){qt("WebGLState:",O)}}function st(){try{n.texImage3D(...arguments)}catch(O){qt("WebGLState:",O)}}function _t(O){return f[O]!==void 0?f[O]:n.getParameter(O)}function Ut(O,bt){f[O]!==bt&&(n.pixelStorei(O,bt),f[O]=bt)}function gt(O){ht.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),ht.copy(O))}function pt(O){xt.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),xt.copy(O))}function It(O,bt){let nt=c.get(bt);nt===void 0&&(nt=new WeakMap,c.set(bt,nt));let Mt=nt.get(O);Mt===void 0&&(Mt=n.getUniformBlockIndex(bt,O.name),nt.set(O,Mt))}function Ot(O,bt){let Mt=c.get(bt).get(O);l.get(bt)!==Mt&&(n.uniformBlockBinding(bt,Mt,O.__bindingPointIndex),l.set(bt,Mt))}function Xt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},f={},Z=null,j={},m={},p=new WeakMap,g=[],x=null,h=!1,u=null,v=null,y=null,_=null,M=null,w=null,S=null,b=new wt(0,0,0),E=0,R=!1,I=null,L=null,N=null,P=null,F=null,ht.set(0,0,n.canvas.width,n.canvas.height),xt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:ft,bindFramebuffer:B,drawBuffers:it,useProgram:mt,setBlending:jt,setMaterial:Yt,setFlipSided:kt,setCullFace:ae,setLineWidth:He,setPolygonOffset:ci,setScissorTest:Se,activeTexture:Ne,bindTexture:z,unbindTexture:je,compressedTexImage2D:de,compressedTexImage3D:D,texImage2D:et,texImage3D:st,pixelStorei:Ut,getParameter:_t,updateUBOMapping:It,uniformBlockBinding:Ot,texStorage2D:dt,texStorage3D:vt,texSubImage2D:T,texSubImage3D:G,compressedTexSubImage2D:X,compressedTexSubImage3D:tt,scissor:gt,viewport:pt,reset:Xt}}function Ib(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,d=new WeakMap,f=new Set,m,p=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(D,T){return g?new OffscreenCanvas(D,T):Do("canvas")}function h(D,T,G){let X=1,tt=de(D);if((tt.width>G||tt.height>G)&&(X=G/Math.max(tt.width,tt.height)),X<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let dt=Math.floor(X*tt.width),vt=Math.floor(X*tt.height);m===void 0&&(m=x(dt,vt));let et=T?x(dt,vt):m;return et.width=dt,et.height=vt,et.getContext("2d").drawImage(D,0,0,dt,vt),Gt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+dt+"x"+vt+")."),et}else return"data"in D&&Gt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),D;return D}function u(D){return D.generateMipmaps}function v(D){n.generateMipmap(D)}function y(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(D,T,G,X,tt,dt=!1){if(D!==null){if(n[D]!==void 0)return n[D];Gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let vt;X&&(vt=t.get("EXT_texture_norm16"),vt||Gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=T;if(T===n.RED&&(G===n.FLOAT&&(et=n.R32F),G===n.HALF_FLOAT&&(et=n.R16F),G===n.UNSIGNED_BYTE&&(et=n.R8),G===n.UNSIGNED_SHORT&&vt&&(et=vt.R16_EXT),G===n.SHORT&&vt&&(et=vt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(et=n.R8UI),G===n.UNSIGNED_SHORT&&(et=n.R16UI),G===n.UNSIGNED_INT&&(et=n.R32UI),G===n.BYTE&&(et=n.R8I),G===n.SHORT&&(et=n.R16I),G===n.INT&&(et=n.R32I)),T===n.RG&&(G===n.FLOAT&&(et=n.RG32F),G===n.HALF_FLOAT&&(et=n.RG16F),G===n.UNSIGNED_BYTE&&(et=n.RG8),G===n.UNSIGNED_SHORT&&vt&&(et=vt.RG16_EXT),G===n.SHORT&&vt&&(et=vt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(et=n.RG8UI),G===n.UNSIGNED_SHORT&&(et=n.RG16UI),G===n.UNSIGNED_INT&&(et=n.RG32UI),G===n.BYTE&&(et=n.RG8I),G===n.SHORT&&(et=n.RG16I),G===n.INT&&(et=n.RG32I)),T===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(et=n.RGB8UI),G===n.UNSIGNED_SHORT&&(et=n.RGB16UI),G===n.UNSIGNED_INT&&(et=n.RGB32UI),G===n.BYTE&&(et=n.RGB8I),G===n.SHORT&&(et=n.RGB16I),G===n.INT&&(et=n.RGB32I)),T===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(et=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(et=n.RGBA16UI),G===n.UNSIGNED_INT&&(et=n.RGBA32UI),G===n.BYTE&&(et=n.RGBA8I),G===n.SHORT&&(et=n.RGBA16I),G===n.INT&&(et=n.RGBA32I)),T===n.RGB&&(G===n.UNSIGNED_SHORT&&vt&&(et=vt.RGB16_EXT),G===n.SHORT&&vt&&(et=vt.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(et=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(et=n.R11F_G11F_B10F)),T===n.RGBA){let st=dt?Lo:se.getTransfer(tt);G===n.FLOAT&&(et=n.RGBA32F),G===n.HALF_FLOAT&&(et=n.RGBA16F),G===n.UNSIGNED_BYTE&&(et=st===pe?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&vt&&(et=vt.RGBA16_EXT),G===n.SHORT&&vt&&(et=vt.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(et=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(et=n.RGB5_A1)}return(et===n.R16F||et===n.R32F||et===n.RG16F||et===n.RG32F||et===n.RGBA16F||et===n.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function M(D,T){let G;return D?T===null||T===bn||T===ws?G=n.DEPTH24_STENCIL8:T===Ui?G=n.DEPTH32F_STENCIL8:T===Or&&(G=n.DEPTH24_STENCIL8,Gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===bn||T===ws?G=n.DEPTH_COMPONENT24:T===Ui?G=n.DEPTH_COMPONENT32F:T===Or&&(G=n.DEPTH_COMPONENT16),G}function w(D,T){return u(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ue&&D.minFilter!==ni?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function S(D){let T=D.target;T.removeEventListener("dispose",S),E(T),T.isVideoTexture&&d.delete(T),T.isHTMLTexture&&f.delete(T)}function b(D){let T=D.target;T.removeEventListener("dispose",b),I(T)}function E(D){let T=i.get(D);if(T.__webglInit===void 0)return;let G=D.source,X=p.get(G);if(X){let tt=X[T.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&R(D),Object.keys(X).length===0&&p.delete(G)}i.remove(D)}function R(D){let T=i.get(D);n.deleteTexture(T.__webglTexture);let G=D.source,X=p.get(G);delete X[T.__cacheKey],o.memory.textures--}function I(D){let T=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(T.__webglFramebuffer[X]))for(let tt=0;tt<T.__webglFramebuffer[X].length;tt++)n.deleteFramebuffer(T.__webglFramebuffer[X][tt]);else n.deleteFramebuffer(T.__webglFramebuffer[X]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[X])}else{if(Array.isArray(T.__webglFramebuffer))for(let X=0;X<T.__webglFramebuffer.length;X++)n.deleteFramebuffer(T.__webglFramebuffer[X]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let X=0;X<T.__webglColorRenderbuffer.length;X++)T.__webglColorRenderbuffer[X]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[X]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let G=D.textures;for(let X=0,tt=G.length;X<tt;X++){let dt=i.get(G[X]);dt.__webglTexture&&(n.deleteTexture(dt.__webglTexture),o.memory.textures--),i.remove(G[X])}i.remove(D)}let L=0;function N(){L=0}function P(){return L}function F(D){L=D}function U(){let D=L;return D>=s.maxTextures&&Gt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,D}function V(D){let T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function J(D,T){let G=i.get(D);if(D.isVideoTexture&&z(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&G.__version!==D.version){let X=D.image;if(X===null)Gt("WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)Gt("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(G,D,T);return}}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+T)}function H(D,T){let G=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){ft(G,D,T);return}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+T)}function Z(D,T){let G=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){ft(G,D,T);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+T)}function j(D,T){let G=i.get(D);if(D.isCubeDepthTexture!==!0&&D.version>0&&G.__version!==D.version){B(G,D,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+T)}let Q={[ii]:n.REPEAT,[Rn]:n.CLAMP_TO_EDGE,[Bl]:n.MIRRORED_REPEAT},at={[Ue]:n.NEAREST,[om]:n.NEAREST_MIPMAP_NEAREST,[xa]:n.NEAREST_MIPMAP_LINEAR,[ni]:n.LINEAR,[bc]:n.LINEAR_MIPMAP_NEAREST,[Ln]:n.LINEAR_MIPMAP_LINEAR},ht={[hm]:n.NEVER,[mm]:n.ALWAYS,[um]:n.LESS,[rh]:n.LEQUAL,[dm]:n.EQUAL,[oh]:n.GEQUAL,[fm]:n.GREATER,[pm]:n.NOTEQUAL};function xt(D,T){if(T.type===Ui&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===ni||T.magFilter===bc||T.magFilter===xa||T.magFilter===Ln||T.minFilter===ni||T.minFilter===bc||T.minFilter===xa||T.minFilter===Ln)&&Gt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,Q[T.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,Q[T.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,Q[T.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,at[T.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,at[T.minFilter]),T.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,ht[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ue||T.minFilter!==xa&&T.minFilter!==Ln||T.type===Ui&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Rt(D,T){let G=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",S));let X=T.source,tt=p.get(X);tt===void 0&&(tt={},p.set(X,tt));let dt=V(T);if(dt!==D.__cacheKey){tt[dt]===void 0&&(tt[dt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),tt[dt].usedTimes++;let vt=tt[D.__cacheKey];vt!==void 0&&(tt[D.__cacheKey].usedTimes--,vt.usedTimes===0&&R(T)),D.__cacheKey=dt,D.__webglTexture=tt[dt].texture}return G}function Y(D,T,G){return Math.floor(Math.floor(D/G)/T)}function K(D,T,G,X){let dt=D.updateRanges;if(dt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,G,X,T.data);else{dt.sort((Ut,gt)=>Ut.start-gt.start);let vt=0;for(let Ut=1;Ut<dt.length;Ut++){let gt=dt[vt],pt=dt[Ut],It=gt.start+gt.count,Ot=Y(pt.start,T.width,4),Xt=Y(gt.start,T.width,4);pt.start<=It+1&&Ot===Xt&&Y(pt.start+pt.count-1,T.width,4)===Ot?gt.count=Math.max(gt.count,pt.start+pt.count-gt.start):(++vt,dt[vt]=pt)}dt.length=vt+1;let et=e.getParameter(n.UNPACK_ROW_LENGTH),st=e.getParameter(n.UNPACK_SKIP_PIXELS),_t=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let Ut=0,gt=dt.length;Ut<gt;Ut++){let pt=dt[Ut],It=Math.floor(pt.start/4),Ot=Math.ceil(pt.count/4),Xt=It%T.width,O=Math.floor(It/T.width),bt=Ot,nt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Xt),e.pixelStorei(n.UNPACK_SKIP_ROWS,O),e.texSubImage2D(n.TEXTURE_2D,0,Xt,O,bt,nt,G,X,T.data)}D.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,et),e.pixelStorei(n.UNPACK_SKIP_PIXELS,st),e.pixelStorei(n.UNPACK_SKIP_ROWS,_t)}}function ft(D,T,G){let X=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(X=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(X=n.TEXTURE_3D);let tt=Rt(D,T),dt=T.source;e.bindTexture(X,D.__webglTexture,n.TEXTURE0+G);let vt=i.get(dt);if(dt.version!==vt.__version||tt===!0){if(e.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let nt=se.getPrimaries(se.workingColorSpace),Mt=T.colorSpace===Mn?null:se.getPrimaries(T.colorSpace),At=T.colorSpace===Mn||nt===Mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,At)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let st=h(T.image,!1,s.maxTextureSize);st=je(T,st);let _t=r.convert(T.format,T.colorSpace),Ut=r.convert(T.type),gt=_(T.internalFormat,_t,Ut,T.normalized,T.colorSpace,T.isVideoTexture);xt(X,T);let pt,It=T.mipmaps,Ot=T.isVideoTexture!==!0,Xt=vt.__version===void 0||tt===!0,O=dt.dataReady,bt=w(T,st);if(T.isDepthTexture)gt=M(T.format===Dn,T.type),Xt&&(Ot?e.texStorage2D(n.TEXTURE_2D,1,gt,st.width,st.height):e.texImage2D(n.TEXTURE_2D,0,gt,st.width,st.height,0,_t,Ut,null));else if(T.isDataTexture)if(It.length>0){Ot&&Xt&&e.texStorage2D(n.TEXTURE_2D,bt,gt,It[0].width,It[0].height);for(let nt=0,Mt=It.length;nt<Mt;nt++)pt=It[nt],Ot?O&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,pt.width,pt.height,_t,Ut,pt.data):e.texImage2D(n.TEXTURE_2D,nt,gt,pt.width,pt.height,0,_t,Ut,pt.data);T.generateMipmaps=!1}else Ot?(Xt&&e.texStorage2D(n.TEXTURE_2D,bt,gt,st.width,st.height),O&&K(T,st,_t,Ut)):e.texImage2D(n.TEXTURE_2D,0,gt,st.width,st.height,0,_t,Ut,st.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ot&&Xt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,gt,It[0].width,It[0].height,st.depth);for(let nt=0,Mt=It.length;nt<Mt;nt++)if(pt=It[nt],T.format!==Si)if(_t!==null)if(Ot){if(O)if(T.layerUpdates.size>0){let At=Hd(pt.width,pt.height,T.format,T.type);for(let lt of T.layerUpdates){let Ht=pt.data.subarray(lt*At/pt.data.BYTES_PER_ELEMENT,(lt+1)*At/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,lt,pt.width,pt.height,1,_t,Ht)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,pt.width,pt.height,st.depth,_t,pt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,nt,gt,pt.width,pt.height,st.depth,0,pt.data,0,0);else Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?O&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,pt.width,pt.height,st.depth,_t,Ut,pt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,nt,gt,pt.width,pt.height,st.depth,0,_t,Ut,pt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Ot&&Xt&&e.texStorage2D(n.TEXTURE_2D,bt,gt,It[0].width,It[0].height);for(let nt=0,Mt=It.length;nt<Mt;nt++)pt=It[nt],T.format!==Si?_t!==null?Ot?O&&e.compressedTexSubImage2D(n.TEXTURE_2D,nt,0,0,pt.width,pt.height,_t,pt.data):e.compressedTexImage2D(n.TEXTURE_2D,nt,gt,pt.width,pt.height,0,pt.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?O&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,pt.width,pt.height,_t,Ut,pt.data):e.texImage2D(n.TEXTURE_2D,nt,gt,pt.width,pt.height,0,_t,Ut,pt.data)}else if(T.isDataArrayTexture)if(Ot){if(Xt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,gt,st.width,st.height,st.depth),O)if(T.layerUpdates.size>0){let nt=Hd(st.width,st.height,T.format,T.type);for(let Mt of T.layerUpdates){let At=st.data.subarray(Mt*nt/st.data.BYTES_PER_ELEMENT,(Mt+1)*nt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Mt,st.width,st.height,1,_t,Ut,At)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,_t,Ut,st.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,gt,st.width,st.height,st.depth,0,_t,Ut,st.data);else if(T.isData3DTexture)Ot?(Xt&&e.texStorage3D(n.TEXTURE_3D,bt,gt,st.width,st.height,st.depth),O&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,_t,Ut,st.data)):e.texImage3D(n.TEXTURE_3D,0,gt,st.width,st.height,st.depth,0,_t,Ut,st.data);else if(T.isFramebufferTexture){if(Xt)if(Ot)e.texStorage2D(n.TEXTURE_2D,bt,gt,st.width,st.height);else{let nt=st.width,Mt=st.height;for(let At=0;At<bt;At++)e.texImage2D(n.TEXTURE_2D,At,gt,nt,Mt,0,_t,Ut,null),nt>>=1,Mt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){let nt=n.canvas;if(nt.hasAttribute("layoutsubtree")||nt.setAttribute("layoutsubtree","true"),st.parentNode!==nt){nt.appendChild(st),f.add(T),nt.onpaint=Mt=>{let At=Mt.changedElements;for(let lt of f)At.includes(lt.image)&&(lt.needsUpdate=!0)},nt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,st);else{let At=n.RGBA,lt=n.RGBA,Ht=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,At,lt,Ht,st)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(It.length>0){if(Ot&&Xt){let nt=de(It[0]);e.texStorage2D(n.TEXTURE_2D,bt,gt,nt.width,nt.height)}for(let nt=0,Mt=It.length;nt<Mt;nt++)pt=It[nt],Ot?O&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,_t,Ut,pt):e.texImage2D(n.TEXTURE_2D,nt,gt,_t,Ut,pt);T.generateMipmaps=!1}else if(Ot){if(Xt){let nt=de(st);e.texStorage2D(n.TEXTURE_2D,bt,gt,nt.width,nt.height)}O&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,_t,Ut,st)}else e.texImage2D(n.TEXTURE_2D,0,gt,_t,Ut,st);u(T)&&v(X),vt.__version=dt.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function B(D,T,G){if(T.image.length!==6)return;let X=Rt(D,T),tt=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+G);let dt=i.get(tt);if(tt.version!==dt.__version||X===!0){e.activeTexture(n.TEXTURE0+G);let vt=se.getPrimaries(se.workingColorSpace),et=T.colorSpace===Mn?null:se.getPrimaries(T.colorSpace),st=T.colorSpace===Mn||vt===et?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let _t=T.isCompressedTexture||T.image[0].isCompressedTexture,Ut=T.image[0]&&T.image[0].isDataTexture,gt=[];for(let lt=0;lt<6;lt++)!_t&&!Ut?gt[lt]=h(T.image[lt],!0,s.maxCubemapSize):gt[lt]=Ut?T.image[lt].image:T.image[lt],gt[lt]=je(T,gt[lt]);let pt=gt[0],It=r.convert(T.format,T.colorSpace),Ot=r.convert(T.type),Xt=_(T.internalFormat,It,Ot,T.normalized,T.colorSpace),O=T.isVideoTexture!==!0,bt=dt.__version===void 0||X===!0,nt=tt.dataReady,Mt=w(T,pt);xt(n.TEXTURE_CUBE_MAP,T);let At;if(_t){O&&bt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Mt,Xt,pt.width,pt.height);for(let lt=0;lt<6;lt++){At=gt[lt].mipmaps;for(let Ht=0;Ht<At.length;Ht++){let Nt=At[Ht];T.format!==Si?It!==null?O?nt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ht,0,0,Nt.width,Nt.height,It,Nt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ht,Xt,Nt.width,Nt.height,0,Nt.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ht,0,0,Nt.width,Nt.height,It,Ot,Nt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ht,Xt,Nt.width,Nt.height,0,It,Ot,Nt.data)}}}else{if(At=T.mipmaps,O&&bt){At.length>0&&Mt++;let lt=de(gt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Mt,Xt,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(Ut){O?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,gt[lt].width,gt[lt].height,It,Ot,gt[lt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Xt,gt[lt].width,gt[lt].height,0,It,Ot,gt[lt].data);for(let Ht=0;Ht<At.length;Ht++){let Te=At[Ht].image[lt].image;O?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ht+1,0,0,Te.width,Te.height,It,Ot,Te.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ht+1,Xt,Te.width,Te.height,0,It,Ot,Te.data)}}else{O?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,It,Ot,gt[lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Xt,It,Ot,gt[lt]);for(let Ht=0;Ht<At.length;Ht++){let Nt=At[Ht];O?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ht+1,0,0,It,Ot,Nt.image[lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ht+1,Xt,It,Ot,Nt.image[lt])}}}u(T)&&v(n.TEXTURE_CUBE_MAP),dt.__version=tt.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function it(D,T,G,X,tt,dt){let vt=r.convert(G.format,G.colorSpace),et=r.convert(G.type),st=_(G.internalFormat,vt,et,G.normalized,G.colorSpace),_t=i.get(T),Ut=i.get(G);if(Ut.__renderTarget=T,!_t.__hasExternalTextures){let gt=Math.max(1,T.width>>dt),pt=Math.max(1,T.height>>dt);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,dt,st,gt,pt,T.depth,0,vt,et,null):e.texImage2D(tt,dt,st,gt,pt,0,vt,et,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),Ne(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,X,tt,Ut.__webglTexture,0,Se(T)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,X,tt,Ut.__webglTexture,dt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function mt(D,T,G){if(n.bindRenderbuffer(n.RENDERBUFFER,D),T.depthBuffer){let X=T.depthTexture,tt=X&&X.isDepthTexture?X.type:null,dt=M(T.stencilBuffer,tt),vt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ne(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(T),dt,T.width,T.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(T),dt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,dt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,vt,n.RENDERBUFFER,D)}else{let X=T.textures;for(let tt=0;tt<X.length;tt++){let dt=X[tt],vt=r.convert(dt.format,dt.colorSpace),et=r.convert(dt.type),st=_(dt.internalFormat,vt,et,dt.normalized,dt.colorSpace);Ne(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(T),st,T.width,T.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(T),st,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,st,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Jt(D,T,G){let X=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(T.depthTexture);if(tt.__renderTarget=T,(!tt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),X){if(tt.__webglInit===void 0&&(tt.__webglInit=!0,T.depthTexture.addEventListener("dispose",S)),tt.__webglTexture===void 0){tt.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture),xt(n.TEXTURE_CUBE_MAP,T.depthTexture);let _t=r.convert(T.depthTexture.format),Ut=r.convert(T.depthTexture.type),gt;T.depthTexture.format===Cn?gt=n.DEPTH_COMPONENT24:T.depthTexture.format===Dn&&(gt=n.DEPTH24_STENCIL8);for(let pt=0;pt<6;pt++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,gt,T.width,T.height,0,_t,Ut,null)}}else J(T.depthTexture,0);let dt=tt.__webglTexture,vt=Se(T),et=X?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,st=T.depthTexture.format===Dn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Cn)Ne(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,et,dt,0,vt):n.framebufferTexture2D(n.FRAMEBUFFER,st,et,dt,0);else if(T.depthTexture.format===Dn)Ne(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,et,dt,0,vt):n.framebufferTexture2D(n.FRAMEBUFFER,st,et,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function zt(D){let T=i.get(D),G=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){let X=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),X){let tt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,X.removeEventListener("dispose",tt)};X.addEventListener("dispose",tt),T.__depthDisposeCallback=tt}T.__boundDepthTexture=X}if(D.depthTexture&&!T.__autoAllocateDepthBuffer)if(G)for(let X=0;X<6;X++)Jt(T.__webglFramebuffer[X],D,X);else{let X=D.texture.mipmaps;X&&X.length>0?Jt(T.__webglFramebuffer[0],D,0):Jt(T.__webglFramebuffer,D,0)}else if(G){T.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[X]),T.__webglDepthbuffer[X]===void 0)T.__webglDepthbuffer[X]=n.createRenderbuffer(),mt(T.__webglDepthbuffer[X],D,!1);else{let tt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=T.__webglDepthbuffer[X];n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,dt)}}else{let X=D.texture.mipmaps;if(X&&X.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),mt(T.__webglDepthbuffer,D,!1);else{let tt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,dt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function jt(D,T,G){let X=i.get(D);T!==void 0&&it(X.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&zt(D)}function Yt(D){let T=D.texture,G=i.get(D),X=i.get(T);D.addEventListener("dispose",b);let tt=D.textures,dt=D.isWebGLCubeRenderTarget===!0,vt=tt.length>1;if(vt||(X.__webglTexture===void 0&&(X.__webglTexture=n.createTexture()),X.__version=T.version,o.memory.textures++),dt){G.__webglFramebuffer=[];for(let et=0;et<6;et++)if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer[et]=[];for(let st=0;st<T.mipmaps.length;st++)G.__webglFramebuffer[et][st]=n.createFramebuffer()}else G.__webglFramebuffer[et]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer=[];for(let et=0;et<T.mipmaps.length;et++)G.__webglFramebuffer[et]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(vt)for(let et=0,st=tt.length;et<st;et++){let _t=i.get(tt[et]);_t.__webglTexture===void 0&&(_t.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&Ne(D)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let et=0;et<tt.length;et++){let st=tt[et];G.__webglColorRenderbuffer[et]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[et]);let _t=r.convert(st.format,st.colorSpace),Ut=r.convert(st.type),gt=_(st.internalFormat,_t,Ut,st.normalized,st.colorSpace,D.isXRRenderTarget===!0),pt=Se(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,gt,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+et,n.RENDERBUFFER,G.__webglColorRenderbuffer[et])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),mt(G.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(dt){e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture),xt(n.TEXTURE_CUBE_MAP,T);for(let et=0;et<6;et++)if(T.mipmaps&&T.mipmaps.length>0)for(let st=0;st<T.mipmaps.length;st++)it(G.__webglFramebuffer[et][st],D,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+et,st);else it(G.__webglFramebuffer[et],D,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);u(T)&&v(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(vt){for(let et=0,st=tt.length;et<st;et++){let _t=tt[et],Ut=i.get(_t),gt=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(gt=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(gt,Ut.__webglTexture),xt(gt,_t),it(G.__webglFramebuffer,D,_t,n.COLOR_ATTACHMENT0+et,gt,0),u(_t)&&v(gt)}e.unbindTexture()}else{let et=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(et=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(et,X.__webglTexture),xt(et,T),T.mipmaps&&T.mipmaps.length>0)for(let st=0;st<T.mipmaps.length;st++)it(G.__webglFramebuffer[st],D,T,n.COLOR_ATTACHMENT0,et,st);else it(G.__webglFramebuffer,D,T,n.COLOR_ATTACHMENT0,et,0);u(T)&&v(et),e.unbindTexture()}D.depthBuffer&&zt(D)}function kt(D){let T=D.textures;for(let G=0,X=T.length;G<X;G++){let tt=T[G];if(u(tt)){let dt=y(D),vt=i.get(tt).__webglTexture;e.bindTexture(dt,vt),v(dt),e.unbindTexture()}}}let ae=[],He=[];function ci(D){if(D.samples>0){if(Ne(D)===!1){let T=D.textures,G=D.width,X=D.height,tt=n.COLOR_BUFFER_BIT,dt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=i.get(D),et=T.length>1;if(et)for(let _t=0;_t<T.length;_t++)e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer);let st=D.texture.mipmaps;st&&st.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let _t=0;_t<T.length;_t++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),et){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,vt.__webglColorRenderbuffer[_t]);let Ut=i.get(T[_t]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ut,0)}n.blitFramebuffer(0,0,G,X,0,0,G,X,tt,n.NEAREST),l===!0&&(ae.length=0,He.length=0,ae.push(n.COLOR_ATTACHMENT0+_t),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&(ae.push(dt),He.push(dt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,He)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ae))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),et)for(let _t=0;_t<T.length;_t++){e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,vt.__webglColorRenderbuffer[_t]);let Ut=i.get(T[_t]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,Ut,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let T=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Se(D){return Math.min(s.maxSamples,D.samples)}function Ne(D){let T=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function z(D){let T=o.render.frame;d.get(D)!==T&&(d.set(D,T),D.update())}function je(D,T){let G=D.colorSpace,X=D.format,tt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||G!==Io&&G!==Mn&&(se.getTransfer(G)===pe?(X!==Si||tt!==wi)&&Gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",G)),T}function de(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=N,this.getTextureUnits=P,this.setTextureUnits=F,this.setTexture2D=J,this.setTexture2DArray=H,this.setTexture3D=Z,this.setTextureCube=j,this.rebindTextures=jt,this.setupRenderTarget=Yt,this.updateRenderTargetMipmap=kt,this.updateMultisampleRenderTarget=ci,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=it,this.useMultisampledRTT=Ne,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Lb(n,t){function e(i,s=Mn){let r,o=se.getTransfer(s);if(i===wi)return n.UNSIGNED_BYTE;if(i===wc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Sc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Id)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ld)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Cd)return n.BYTE;if(i===Pd)return n.SHORT;if(i===Or)return n.UNSIGNED_SHORT;if(i===Mc)return n.INT;if(i===bn)return n.UNSIGNED_INT;if(i===Ui)return n.FLOAT;if(i===Fe)return n.HALF_FLOAT;if(i===Dd)return n.ALPHA;if(i===Nd)return n.RGB;if(i===Si)return n.RGBA;if(i===Cn)return n.DEPTH_COMPONENT;if(i===Dn)return n.DEPTH_STENCIL;if(i===Ec)return n.RED;if(i===Tc)return n.RED_INTEGER;if(i===Ss)return n.RG;if(i===Ac)return n.RG_INTEGER;if(i===Rc)return n.RGBA_INTEGER;if(i===va||i===_a||i===ya||i===ba)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Cc||i===Pc||i===Ic||i===Lc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Dc||i===Nc||i===Uc||i===Fc||i===kc||i===Ma||i===zc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Dc||i===Nc)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Uc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Fc)return r.COMPRESSED_R11_EAC;if(i===kc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ma)return r.COMPRESSED_RG11_EAC;if(i===zc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Oc||i===Bc||i===Hc||i===Vc||i===Gc||i===Wc||i===qc||i===Xc||i===Yc||i===$c||i===Zc||i===jc||i===Kc||i===Jc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Oc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Bc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Hc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Gc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===qc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Xc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Yc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===$c)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Zc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Kc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Jc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Qc||i===th||i===eh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Qc)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===th)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===eh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ih||i===nh||i===wa||i===sh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ih)return r.COMPRESSED_RED_RGTC1_EXT;if(i===nh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===sh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ws?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Db=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nb=`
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

}`,ef=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Wo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new he({vertexShader:Db,fragmentShader:Nb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Bt(new Xi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nf=class extends gn{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,d=null,f=null,m=null,p=null,g=null,x=typeof XRWebGLBinding<"u",h=new ef,u={},v=e.getContextAttributes(),y=null,_=null,M=[],w=[],S=new ot,b=null,E=null,R=new ei;R.viewport=new _e;let I=new ei;I.viewport=new _e;let L=[R,I],N=new gc,P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let K=M[Y];return K===void 0&&(K=new Pr,M[Y]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Y){let K=M[Y];return K===void 0&&(K=new Pr,M[Y]=K),K.getGripSpace()},this.getHand=function(Y){let K=M[Y];return K===void 0&&(K=new Pr,M[Y]=K),K.getHandSpace()};function U(Y){let K=w.indexOf(Y.inputSource);if(K===-1)return;let ft=M[K];ft!==void 0&&(ft.update(Y.inputSource,Y.frame,c||o),ft.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",J);for(let Y=0;Y<M.length;Y++){let K=w[Y];K!==null&&(w[Y]=null,M[Y].disconnect(K))}P=null,F=null,h.reset();for(let Y in u)delete u[Y];if(t.setRenderTarget(y),p=null,m=null,f=null,s=null,_=null,Rt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(S.width,S.height,!1),E!==null){let Y=E.camera;Y.fov=E.fov,Y.zoom=E.zoom,Y.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&Gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&Gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return m!==null?m:p},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",V),s.addEventListener("inputsourceschange",J),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(S),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,B=null,it=null;v.depth&&(it=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=v.stencil?Dn:Cn,B=v.stencil?ws:bn);let mt={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};f=this.getBinding(),m=f.createProjectionLayer(mt),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),_=new Me(m.textureWidth,m.textureHeight,{format:Si,type:wi,depthTexture:new In(m.textureWidth,m.textureHeight,B,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let ft={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Me(p.framebufferWidth,p.framebufferHeight,{format:Si,type:wi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Rt.setContext(s),Rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function J(Y){for(let K=0;K<Y.removed.length;K++){let ft=Y.removed[K],B=w.indexOf(ft);B>=0&&(w[B]=null,M[B].disconnect(ft))}for(let K=0;K<Y.added.length;K++){let ft=Y.added[K],B=w.indexOf(ft);if(B===-1){for(let mt=0;mt<M.length;mt++)if(mt>=w.length){w.push(ft),B=mt;break}else if(w[mt]===null){w[mt]=ft,B=mt;break}if(B===-1)break}let it=M[B];it&&it.connect(ft)}}let H=new A,Z=new A;function j(Y,K,ft){H.setFromMatrixPosition(K.matrixWorld),Z.setFromMatrixPosition(ft.matrixWorld);let B=H.distanceTo(Z),it=K.projectionMatrix.elements,mt=ft.projectionMatrix.elements,Jt=it[14]/(it[10]-1),zt=it[14]/(it[10]+1),jt=(it[9]+1)/it[5],Yt=(it[9]-1)/it[5],kt=(it[8]-1)/it[0],ae=(mt[8]+1)/mt[0],He=Jt*kt,ci=Jt*ae,Se=B/(-kt+ae),Ne=Se*-kt;if(K.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ne),Y.translateZ(Se),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),it[10]===-1)Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let z=Jt+Se,je=zt+Se,de=He-Ne,D=ci+(B-Ne),T=jt*zt/je*z,G=Yt*zt/je*z;Y.projectionMatrix.makePerspective(de,D,T,G,z,je),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function Q(Y,K){K===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(K.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let K=Y.near,ft=Y.far;h.texture!==null&&(h.depthNear>0&&(K=h.depthNear),h.depthFar>0&&(ft=h.depthFar)),N.near=I.near=R.near=K,N.far=I.far=R.far=ft,(P!==N.near||F!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,F=N.far),N.layers.mask=Y.layers.mask|6,R.layers.mask=N.layers.mask&-5,I.layers.mask=N.layers.mask&-3;let B=Y.parent,it=N.cameras;Q(N,B);for(let mt=0;mt<it.length;mt++)Q(it[mt],B);it.length===2?j(N,R,I):N.projectionMatrix.copy(R.projectionMatrix),E===null&&Y.isPerspectiveCamera&&(E={camera:Y,fov:Y.fov,zoom:Y.zoom}),at(Y,N,B)};function at(Y,K,ft){ft===null?Y.matrix.copy(K.matrixWorld):(Y.matrix.copy(ft.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(K.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Tr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(m===null&&p===null))return l},this.setFoveation=function(Y){l=Y,m!==null&&(m.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(N)},this.getCameraTexture=function(Y){return u[Y]};let ht=null;function xt(Y,K){if(d=K.getViewerPose(c||o),g=K,d!==null){let ft=d.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let B=!1;ft.length!==N.cameras.length&&(N.cameras.length=0,B=!0);for(let zt=0;zt<ft.length;zt++){let jt=ft[zt],Yt=null;if(p!==null)Yt=p.getViewport(jt);else{let ae=f.getViewSubImage(m,jt);Yt=ae.viewport,zt===0&&(t.setRenderTargetTextures(_,ae.colorTexture,ae.depthStencilTexture),t.setRenderTarget(_))}let kt=L[zt];kt===void 0&&(kt=new ei,kt.layers.enable(zt),kt.viewport=new _e,L[zt]=kt),kt.matrix.fromArray(jt.transform.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.projectionMatrix.fromArray(jt.projectionMatrix),kt.projectionMatrixInverse.copy(kt.projectionMatrix).invert(),kt.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),zt===0&&(N.matrix.copy(kt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),B===!0&&N.cameras.push(kt)}let it=s.enabledFeatures;if(it&&it.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let zt=f.getDepthInformation(ft[0]);zt&&zt.isValid&&zt.texture&&h.init(zt,s.renderState)}if(it&&it.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let zt=0;zt<ft.length;zt++){let jt=ft[zt].camera;if(jt){let Yt=u[jt];Yt||(Yt=new Wo,u[jt]=Yt);let kt=f.getCameraImage(jt);Yt.sourceTexture=kt}}}}for(let ft=0;ft<M.length;ft++){let B=w[ft],it=M[ft];B!==null&&it!==void 0&&it.update(B,K,c||o)}ht&&ht(Y,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}let Rt=new qm;Rt.setAnimationLoop(xt),this.setAnimationLoop=function(Y){ht=Y},this.dispose=function(){}}},Ub=new ut,Km=new Kt;Km.set(-1,0,0,0,1,0,0,0,1);function Fb(n,t){function e(h,u){h.matrixAutoUpdate===!0&&h.updateMatrix(),u.value.copy(h.matrix)}function i(h,u){u.color.getRGB(h.fogColor.value,zd(n)),u.isFog?(h.fogNear.value=u.near,h.fogFar.value=u.far):u.isFogExp2&&(h.fogDensity.value=u.density)}function s(h,u,v,y,_){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(h,u):u.isMeshLambertMaterial?(r(h,u),u.envMap&&(h.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(h,u),f(h,u)):u.isMeshPhongMaterial?(r(h,u),d(h,u),u.envMap&&(h.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(h,u),m(h,u),u.isMeshPhysicalMaterial&&p(h,u,_)):u.isMeshMatcapMaterial?(r(h,u),g(h,u)):u.isMeshDepthMaterial?r(h,u):u.isMeshDistanceMaterial?(r(h,u),x(h,u)):u.isMeshNormalMaterial?r(h,u):u.isLineBasicMaterial?(o(h,u),u.isLineDashedMaterial&&a(h,u)):u.isPointsMaterial?l(h,u,v,y):u.isSpriteMaterial?c(h,u):u.isShadowMaterial?(h.color.value.copy(u.color),h.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(h,u){h.opacity.value=u.opacity,u.color&&h.diffuse.value.copy(u.color),u.emissive&&h.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(h.map.value=u.map,e(u.map,h.mapTransform)),u.alphaMap&&(h.alphaMap.value=u.alphaMap,e(u.alphaMap,h.alphaMapTransform)),u.bumpMap&&(h.bumpMap.value=u.bumpMap,e(u.bumpMap,h.bumpMapTransform),h.bumpScale.value=u.bumpScale,u.side===Xe&&(h.bumpScale.value*=-1)),u.normalMap&&(h.normalMap.value=u.normalMap,e(u.normalMap,h.normalMapTransform),h.normalScale.value.copy(u.normalScale),u.side===Xe&&h.normalScale.value.negate()),u.displacementMap&&(h.displacementMap.value=u.displacementMap,e(u.displacementMap,h.displacementMapTransform),h.displacementScale.value=u.displacementScale,h.displacementBias.value=u.displacementBias),u.emissiveMap&&(h.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,h.emissiveMapTransform)),u.specularMap&&(h.specularMap.value=u.specularMap,e(u.specularMap,h.specularMapTransform)),u.alphaTest>0&&(h.alphaTest.value=u.alphaTest);let v=t.get(u),y=v.envMap,_=v.envMapRotation;y&&(h.envMap.value=y,h.envMapRotation.value.setFromMatrix4(Ub.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&h.envMapRotation.value.premultiply(Km),h.reflectivity.value=u.reflectivity,h.ior.value=u.ior,h.refractionRatio.value=u.refractionRatio),u.lightMap&&(h.lightMap.value=u.lightMap,h.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,h.lightMapTransform)),u.aoMap&&(h.aoMap.value=u.aoMap,h.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,h.aoMapTransform))}function o(h,u){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,u.map&&(h.map.value=u.map,e(u.map,h.mapTransform))}function a(h,u){h.dashSize.value=u.dashSize,h.totalSize.value=u.dashSize+u.gapSize,h.scale.value=u.scale}function l(h,u,v,y){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,h.size.value=u.size*v,h.scale.value=y*.5,u.map&&(h.map.value=u.map,e(u.map,h.uvTransform)),u.alphaMap&&(h.alphaMap.value=u.alphaMap,e(u.alphaMap,h.alphaMapTransform)),u.alphaTest>0&&(h.alphaTest.value=u.alphaTest)}function c(h,u){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,h.rotation.value=u.rotation,u.map&&(h.map.value=u.map,e(u.map,h.mapTransform)),u.alphaMap&&(h.alphaMap.value=u.alphaMap,e(u.alphaMap,h.alphaMapTransform)),u.alphaTest>0&&(h.alphaTest.value=u.alphaTest)}function d(h,u){h.specular.value.copy(u.specular),h.shininess.value=Math.max(u.shininess,1e-4)}function f(h,u){u.gradientMap&&(h.gradientMap.value=u.gradientMap)}function m(h,u){h.metalness.value=u.metalness,u.metalnessMap&&(h.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,h.metalnessMapTransform)),h.roughness.value=u.roughness,u.roughnessMap&&(h.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,h.roughnessMapTransform)),u.envMap&&(h.envMapIntensity.value=u.envMapIntensity)}function p(h,u,v){h.ior.value=u.ior,u.sheen>0&&(h.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),h.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(h.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,h.sheenColorMapTransform)),u.sheenRoughnessMap&&(h.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,h.sheenRoughnessMapTransform))),u.clearcoat>0&&(h.clearcoat.value=u.clearcoat,h.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(h.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,h.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(h.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Xe&&h.clearcoatNormalScale.value.negate())),u.dispersion>0&&(h.dispersion.value=u.dispersion),u.retroreflectivity>0&&(h.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(h.iridescence.value=u.iridescence,h.iridescenceIOR.value=u.iridescenceIOR,h.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(h.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,h.iridescenceMapTransform)),u.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),u.transmission>0&&(h.transmission.value=u.transmission,h.transmissionSamplerMap.value=v.texture,h.transmissionSamplerSize.value.set(v.width,v.height),u.transmissionMap&&(h.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,h.transmissionMapTransform)),h.thickness.value=u.thickness,u.thicknessMap&&(h.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=u.attenuationDistance,h.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(h.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(h.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=u.specularIntensity,h.specularColor.value.copy(u.specularColor),u.specularColorMap&&(h.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,h.specularColorMapTransform)),u.specularIntensityMap&&(h.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,h.specularIntensityMapTransform))}function g(h,u){u.matcap&&(h.matcap.value=u.matcap)}function x(h,u){let v=t.get(u).light;h.referencePosition.value.setFromMatrixPosition(v.matrixWorld),h.nearDistance.value=v.shadow.camera.near,h.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function kb(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,M){let w=M.program;i.uniformBlockBinding(_,w)}function c(_,M){let w=s[_.id];w===void 0&&(h(_),w=d(_),s[_.id]=w,_.addEventListener("dispose",v));let S=M.program;i.updateUBOMapping(_,S);let b=t.render.frame;r[_.id]!==b&&(m(_),r[_.id]=b)}function d(_){let M=f();_.__bindingPointIndex=M;let w=n.createBuffer(),S=_.__size,b=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,S,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,w),w}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return qt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(_){let M=s[_.id],w=_.uniforms,S=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let b=0,E=w.length;b<E;b++){let R=w[b];if(Array.isArray(R))for(let I=0,L=R.length;I<L;I++)p(R[I],b,I,S);else p(R,b,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(_,M,w,S){if(x(_,M,w,S)===!0){let b=_.__offset,E=_.value;if(Array.isArray(E)){let R=0;for(let I=0;I<E.length;I++){let L=E[I],N=u(L);g(L,_.__data,R),typeof L!="number"&&typeof L!="boolean"&&!L.isMatrix3&&!ArrayBuffer.isView(L)&&(R+=N.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(E,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,_.__data)}}function g(_,M,w){typeof _=="number"||typeof _=="boolean"?M[0]=_:_.isMatrix3?(M[0]=_.elements[0],M[1]=_.elements[1],M[2]=_.elements[2],M[3]=0,M[4]=_.elements[3],M[5]=_.elements[4],M[6]=_.elements[5],M[7]=0,M[8]=_.elements[6],M[9]=_.elements[7],M[10]=_.elements[8],M[11]=0):ArrayBuffer.isView(_)?M.set(new _.constructor(_.buffer,_.byteOffset,M.length)):_.toArray(M,w)}function x(_,M,w,S){let b=_.value,E=M+"_"+w;if(S[E]===void 0)return typeof b=="number"||typeof b=="boolean"?S[E]=b:ArrayBuffer.isView(b)?S[E]=b.slice():S[E]=b.clone(),!0;{let R=S[E];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return S[E]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(R.equals(b)===!1)return R.copy(b),!0}}return!1}function h(_){let M=_.uniforms,w=0,S=16;for(let E=0,R=M.length;E<R;E++){let I=Array.isArray(M[E])?M[E]:[M[E]];for(let L=0,N=I.length;L<N;L++){let P=I[L],F=Array.isArray(P.value)?P.value:[P.value];for(let U=0,V=F.length;U<V;U++){let J=F[U],H=u(J),Z=w%S,j=Z%H.boundary,Q=Z+j;w+=j,Q!==0&&S-Q<H.storage&&(w+=S-Q),P.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=w,w+=H.storage}}}let b=w%S;return b>0&&(w+=S-b),_.__size=w,_.__cache={},this}function u(_){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?Gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Gt("WebGLRenderer: Unsupported uniform value type.",_),M}function v(_){let M=_.target;M.removeEventListener("dispose",v);let w=o.indexOf(M.__bindingPointIndex);o.splice(w,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function y(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:y}}var zb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Nn=null;function Ob(){return Nn===null&&(Nn=new _n(zb,16,16,Ss,Fe),Nn.name="DFG_LUT",Nn.minFilter=ni,Nn.magFilter=ni,Nn.wrapS=Rn,Nn.wrapT=Rn,Nn.generateMipmaps=!1,Nn.needsUpdate=!0),Nn}var uh=class{constructor(t={}){let{canvas:e=gm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1,outputBufferType:p=wi}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let x=p,h=new Set([Rc,Ac,Tc]),u=new Set([wi,bn,Or,ws,wc,Sc]),v=new Uint32Array(4),y=new Int32Array(4),_=new A,M=null,w=null,S=[],b=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,L=null,N=null,P=null,F=null;this._outputColorSpace=qe;let U=0,V=0,J=null,H=-1,Z=null,j=new _e,Q=new _e,at=null,ht=new wt(0),xt=0,Rt=e.width,Y=e.height,K=1,ft=null,B=null,it=new _e(0,0,Rt,Y),mt=new _e(0,0,Rt,Y),Jt=!1,zt=new Dr,jt=!1,Yt=!1,kt=new ut,ae=new A,He=new _e,ci={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Ne(){return J===null?K:1}let z=i;function je(C,k){return e.getContext(C,k)}let de,D,T,G,X,tt,dt,vt,et,st,_t,Ut,gt,pt,It,Ot,Xt,O,bt,nt,Mt,At,lt;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",Te,!1),e.addEventListener("webglcontextrestored",ge,!1),e.addEventListener("webglcontextcreationerror",hn,!1),z===null){let k="webgl2";if(z=je(k,C),z===null)throw je(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ht()}catch(C){throw e.removeEventListener("webglcontextlost",Te,!1),e.removeEventListener("webglcontextrestored",ge,!1),e.removeEventListener("webglcontextcreationerror",hn,!1),qt("WebGLRenderer: "+C.message),C}function Ht(){de=new Xy(z),de.init(),Mt=new Lb(z,de),D=new Fy(z,de,t,Mt),T=new Pb(z,de),D.reversedDepthBuffer&&m&&T.buffers.depth.setReversed(!0),N=z.createFramebuffer(),P=z.createFramebuffer(),F=z.createFramebuffer(),G=new Zy(z),X=new gb,tt=new Ib(z,de,T,X,D,Mt,G),dt=new qy(R),vt=new Kx(z),At=new Ny(z,vt),et=new Yy(z,vt,G,At),st=new Ky(z,et,vt,At,G),O=new jy(z,D,tt),It=new ky(X),_t=new mb(R,dt,de,D,At,It),Ut=new Fb(R,X),gt=new vb,pt=new Sb(de),Xt=new Dy(R,dt,T,st,g,l),Ot=new Cb(R,st,D),lt=new kb(z,G,D,T),bt=new Uy(z,de,G),nt=new $y(z,de,G),G.programs=_t.programs,R.capabilities=D,R.extensions=de,R.properties=X,R.renderLists=gt,R.shadowMap=Ot,R.state=T,R.info=G}x!==wi&&(E=new Qy(x,e.width,e.height,a,s,r));let Nt=new nf(R,z);this.xr=Nt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let C=de.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=de.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(C){C!==void 0&&(K=C,this.setSize(Rt,Y,!1))},this.getSize=function(C){return C.set(Rt,Y)},this.setSize=function(C,k,$=!0){if(Nt.isPresenting){Gt("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=C,Y=k,e.width=Math.floor(C*K),e.height=Math.floor(k*K),$===!0&&(e.style.width=C+"px",e.style.height=k+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,C,k)},this.getDrawingBufferSize=function(C){return C.set(Rt*K,Y*K).floor()},this.setDrawingBufferSize=function(C,k,$){Rt=C,Y=k,K=$,e.width=Math.floor(C*$),e.height=Math.floor(k*$),this.setViewport(0,0,C,k)},this.setEffects=function(C){if(x===wi){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let k=0;k<C.length;k++)if(C[k].isOutputPass===!0){Gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(j)},this.getViewport=function(C){return C.copy(it)},this.setViewport=function(C,k,$,W){C.isVector4?it.set(C.x,C.y,C.z,C.w):it.set(C,k,$,W),T.viewport(j.copy(it).multiplyScalar(K).round())},this.getScissor=function(C){return C.copy(mt)},this.setScissor=function(C,k,$,W){C.isVector4?mt.set(C.x,C.y,C.z,C.w):mt.set(C,k,$,W),T.scissor(Q.copy(mt).multiplyScalar(K).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(C){T.setScissorTest(Jt=C)},this.setOpaqueSort=function(C){ft=C},this.setTransparentSort=function(C){B=C},this.getClearColor=function(C){return C.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor(...arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha(...arguments)},this.clear=function(C=!0,k=!0,$=!0){let W=0;if(C){let q=!1;if(J!==null){let Et=J.texture.format;q=h.has(Et)}if(q){let Et=J.texture.type,Pt=u.has(Et),St=Xt.getClearColor(),Lt=Xt.getClearAlpha(),Ft=St.r,ie=St.g,le=St.b;Pt?(v[0]=Ft,v[1]=ie,v[2]=le,v[3]=Lt,z.clearBufferuiv(z.COLOR,0,v)):(y[0]=Ft,y[1]=ie,y[2]=le,y[3]=Lt,z.clearBufferiv(z.COLOR,0,y))}else W|=z.COLOR_BUFFER_BIT}k&&(W|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(W|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&z.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),L=C},this.dispose=function(){e.removeEventListener("webglcontextlost",Te,!1),e.removeEventListener("webglcontextrestored",ge,!1),e.removeEventListener("webglcontextcreationerror",hn,!1),Xt.dispose(),gt.dispose(),pt.dispose(),X.dispose(),dt.dispose(),st.dispose(),At.dispose(),lt.dispose(),_t.dispose(),Nt.dispose(),Nt.removeEventListener("sessionstart",Zf),Nt.removeEventListener("sessionend",jf),Ns.stop()};function Te(C){C.preventDefault(),No("WebGLRenderer: Context Lost."),I=!0}function ge(){No("WebGLRenderer: Context Restored."),I=!1;let C=G.autoReset,k=Ot.enabled,$=Ot.autoUpdate,W=Ot.needsUpdate,q=Ot.type;Ht(),G.autoReset=C,Ot.enabled=k,Ot.autoUpdate=$,Ot.needsUpdate=W,Ot.type=q}function hn(C){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function En(C){let k=C.target;k.removeEventListener("dispose",En),Ng(k)}function Ng(C){Ug(C),X.remove(C)}function Ug(C){let k=X.get(C).programs;k!==void 0&&(k.forEach(function($){_t.releaseProgram($)}),C.isShaderMaterial&&_t.releaseShaderCache(C))}this.renderBufferDirect=function(C,k,$,W,q,Et){k===null&&(k=ci);let Pt=q.isMesh&&q.matrixWorld.determinantAffine()<0,St=zg(C,k,$,W,q);T.setMaterial(W,Pt);let Lt=$.index,Ft=1;if(W.wireframe===!0){if(Lt=et.getWireframeAttribute($),Lt===void 0)return;Ft=2}let ie=$.drawRange,le=$.attributes.position,Dt=ie.start*Ft,xe=(ie.start+ie.count)*Ft;Et!==null&&(Dt=Math.max(Dt,Et.start*Ft),xe=Math.min(xe,(Et.start+Et.count)*Ft)),Lt!==null?(Dt=Math.max(Dt,0),xe=Math.min(xe,Lt.count)):le!=null&&(Dt=Math.max(Dt,0),xe=Math.min(xe,le.count));let Ke=xe-Dt;if(Ke<0||Ke===1/0)return;At.setup(q,W,St,$,Lt);let Pe,Ee=bt;if(Lt!==null&&(Pe=vt.get(Lt),Ee=nt,Ee.setIndex(Pe)),q.isMesh)W.wireframe===!0?(T.setLineWidth(W.wireframeLinewidth*Ne()),Ee.setMode(z.LINES)):Ee.setMode(z.TRIANGLES);else if(q.isLine){let yi=W.linewidth;yi===void 0&&(yi=1),T.setLineWidth(yi*Ne()),q.isLineSegments?Ee.setMode(z.LINES):q.isLineLoop?Ee.setMode(z.LINE_LOOP):Ee.setMode(z.LINE_STRIP)}else q.isPoints?Ee.setMode(z.POINTS):q.isSprite&&Ee.setMode(z.TRIANGLES);if(q.isBatchedMesh)if(de.get("WEBGL_multi_draw"))Ee.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let yi=q._multiDrawStarts,Ct=q._multiDrawCounts,Ri=q._multiDrawCount,fe=Lt?vt.get(Lt).bytesPerElement:1,Qi=X.get(W).currentProgram.getUniforms();for(let Tn=0;Tn<Ri;Tn++)Qi.setValue(z,"_gl_DrawID",Tn),Ee.render(yi[Tn]/fe,Ct[Tn])}else if(q.isInstancedMesh)Ee.renderInstances(Dt,Ke,q.count);else if($.isInstancedBufferGeometry){let yi=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ct=Math.min($.instanceCount,yi);Ee.renderInstances(Dt,Ke,Ct)}else Ee.render(Dt,Ke)};function $f(C,k,$,W){L!==null&&C.isNodeMaterial&&L.setObject(W,C),jt===!0&&It.setState(C,$,!1),C.transparent===!0&&C.side===Oe&&C.forceSinglePass===!1?(C.side=Xe,C.needsUpdate=!0,nl(C,k,W),C.side=ys,C.needsUpdate=!0,nl(C,k,W),C.side=Oe):nl(C,k,W)}this.compile=function(C,k,$=null){$===null&&($=C),L!==null&&L.renderStart(C,k,$),w=pt.get($),w.init(k),b.push(w),$.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),C!==$&&C.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),w.setupLights(),L!==null&&L.updateLights(w.state.lightsArray),Yt=this.localClippingEnabled,jt=It.init(this.clippingPlanes,Yt),jt===!0&&It.setGlobalState(this.clippingPlanes,k),L!==null&&Ot.render(w.state.shadowsArray,$,k);let W=new Set;return C.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Et=q.material;if(Et)if(Array.isArray(Et))for(let Pt=0;Pt<Et.length;Pt++){let St=Et[Pt];$f(St,$,k,q),W.add(St)}else $f(Et,$,k,q),W.add(Et)}),w=b.pop(),L!==null&&L.renderEnd(),W},this.compileAsync=function(C,k,$=null){let W=this.compile(C,k,$);return new Promise(q=>{function Et(){if(W.forEach(function(Pt){let Lt=X.get(Pt).currentProgram;(Lt===void 0||Lt.isReady())&&W.delete(Pt)}),W.size===0){q(C);return}setTimeout(Et,10)}de.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let Ou=null;function Fg(C){Ou&&Ou(C)}function Zf(){Ns.stop()}function jf(){Ns.start()}let Ns=new qm;Ns.setAnimationLoop(Fg),typeof self<"u"&&Ns.setContext(self),this.setAnimationLoop=function(C){Ou=C,Nt.setAnimationLoop(C),C===null?Ns.stop():Ns.start()},Nt.addEventListener("sessionstart",Zf),Nt.addEventListener("sessionend",jf),this.render=function(C,k){if(k!==void 0&&k.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;L!==null&&L.renderStart(C,k);let $=Nt.enabled===!0&&Nt.isPresenting===!0,W=E!==null&&(J===null||$)&&E.begin(R,J);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Nt.enabled===!0&&Nt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(Nt.cameraAutoUpdate===!0&&Nt.updateCamera(k),k=Nt.getCamera()),C.isScene===!0&&C.onBeforeRender(R,C,k,J),w=pt.get(C,b.length),w.init(k),w.state.textureUnits=tt.getTextureUnits(),b.push(w),kt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),zt.setFromProjectionMatrix(kt,mn,k.reversedDepth),Yt=this.localClippingEnabled,jt=It.init(this.clippingPlanes,Yt),M=gt.get(C,S.length),M.init(),S.push(M),Nt.enabled===!0&&Nt.isPresenting===!0){let Pt=R.xr.getDepthSensingMesh();Pt!==null&&Bu(Pt,k,-1/0,R.sortObjects)}Bu(C,k,0,R.sortObjects),M.finish(),L!==null&&L.updateLights(w.state.lightsArray),R.sortObjects===!0&&M.sort(ft,B),Se=Nt.enabled===!1||Nt.isPresenting===!1||Nt.hasDepthSensing()===!1,Se&&Xt.addToRenderList(M,C),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),jt===!0&&It.beginShadows();let q=w.state.shadowsArray;if(Ot.render(q,C,k),jt===!0&&It.endShadows(),(W&&E.hasRenderPass())===!1){let Pt=M.opaque,St=M.transmissive;if(w.setupLights(),k.isArrayCamera){let Lt=k.cameras;if(St.length>0)for(let Ft=0,ie=Lt.length;Ft<ie;Ft++){let le=Lt[Ft];Jf(Pt,St,C,le)}Se&&Xt.render(C);for(let Ft=0,ie=Lt.length;Ft<ie;Ft++){let le=Lt[Ft];Kf(M,C,le,le.viewport)}}else St.length>0&&Jf(Pt,St,C,k),Se&&Xt.render(C),Kf(M,C,k)}J!==null&&V===0&&(tt.updateMultisampleRenderTarget(J),tt.updateRenderTargetMipmap(J)),W&&E.end(R),C.isScene===!0&&C.onAfterRender(R,C,k),At.resetDefaultState(),H=-1,Z=null,b.pop(),b.length>0?(w=b[b.length-1],tt.setTextureUnits(w.state.textureUnits),jt===!0&&It.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,S.pop(),S.length>0?M=S[S.length-1]:M=null,L!==null&&L.renderEnd()};function Bu(C,k,$,W){if(C.visible===!1)return;if(C.layers.test(k.layers)){if(C.isGroup)$=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(k);else if(C.isLightProbeGrid)w.pushLightProbeGrid(C);else if(C.isLight)w.pushLight(C),C.castShadow&&w.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||C.intersectsFrustum(zt)){W&&He.setFromMatrixPosition(C.matrixWorld).applyMatrix4(kt);let Pt=st.update(C),St=C.material;St.visible&&M.push(C,Pt,St,$,He.z,null,k)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||C.intersectsFrustum(zt))){let Pt=st.update(C),St=C.material;if(W&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),He.copy(C.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),He.copy(Pt.boundingSphere.center)),He.applyMatrix4(C.matrixWorld).applyMatrix4(kt)),Array.isArray(St)){let Lt=Pt.groups;for(let Ft=0,ie=Lt.length;Ft<ie;Ft++){let le=Lt[Ft],Dt=St[le.materialIndex];Dt&&Dt.visible&&M.push(C,Pt,Dt,$,He.z,le,k)}}else St.visible&&M.push(C,Pt,St,$,He.z,null,k)}}let Et=C.children;for(let Pt=0,St=Et.length;Pt<St;Pt++)Bu(Et[Pt],k,$,W)}function Kf(C,k,$,W){let{opaque:q,transmissive:Et,transparent:Pt}=C;w.setupLightsView($),jt===!0&&It.setGlobalState(R.clippingPlanes,$),W&&T.viewport(j.copy(W)),q.length>0&&il(q,k,$),Et.length>0&&il(Et,k,$),Pt.length>0&&il(Pt,k,$),T.buffers.depth.setTest(!0),T.buffers.depth.setMask(!0),T.buffers.color.setMask(!0),T.setPolygonOffset(!1)}function Jf(C,k,$,W){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[W.id]===void 0){let Dt=de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[W.id]=new Me(1,1,{generateMipmaps:!0,type:Dt?Fe:wi,minFilter:Ln,samples:Math.max(4,D.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:se.workingColorSpace})}let Et=w.state.transmissionRenderTarget[W.id],Pt=W.viewport||j;Et.setSize(Pt.z*R.transmissionResolutionScale,Pt.w*R.transmissionResolutionScale);let St=R.getRenderTarget(),Lt=R.getActiveCubeFace(),Ft=R.getActiveMipmapLevel();R.setRenderTarget(Et),R.getClearColor(ht),xt=R.getClearAlpha(),xt<1&&R.setClearColor(16777215,.5),R.clear(),Se&&Xt.render($);let ie=R.toneMapping;R.toneMapping=yn;let le=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),w.setupLightsView(W),jt===!0&&It.setGlobalState(R.clippingPlanes,W),il(C,$,W),tt.updateMultisampleRenderTarget(Et),tt.updateRenderTargetMipmap(Et),de.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let xe=0,Ke=k.length;xe<Ke;xe++){let Pe=k[xe],{object:Ee,geometry:yi,material:Ct,group:Ri}=Pe;if(Ct.side===Oe&&Ee.layers.test(W.layers)){let fe=Ct.side;Ct.side=Xe,Ct.needsUpdate=!0,Qf(Ee,$,W,yi,Ct,Ri),Ct.side=fe,Ct.needsUpdate=!0,Dt=!0}}Dt===!0&&(tt.updateMultisampleRenderTarget(Et),tt.updateRenderTargetMipmap(Et))}R.setRenderTarget(St,Lt,Ft),R.setClearColor(ht,xt),le!==void 0&&(W.viewport=le),R.toneMapping=ie}function il(C,k,$){let W=k.isScene===!0?k.overrideMaterial:null;for(let q=0,Et=C.length;q<Et;q++){let Pt=C[q],{object:St,geometry:Lt,group:Ft}=Pt,ie=Pt.material;ie.allowOverride===!0&&W!==null&&(ie=W),St.layers.test($.layers)&&Qf(St,k,$,Lt,ie,Ft)}}function Qf(C,k,$,W,q,Et){L!==null&&q.isNodeMaterial&&L.setObject(C,q),C.onBeforeRender(R,k,$,W,q,Et),C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),q.onBeforeRender(R,k,$,W,C,Et),q.transparent===!0&&q.side===Oe&&q.forceSinglePass===!1?(q.side=Xe,q.needsUpdate=!0,R.renderBufferDirect($,k,W,q,C,Et),q.side=ys,q.needsUpdate=!0,R.renderBufferDirect($,k,W,q,C,Et),q.side=Oe):R.renderBufferDirect($,k,W,q,C,Et),C.onAfterRender(R,k,$,W,q,Et)}function nl(C,k,$){k.isScene!==!0&&(k=ci);let W=X.get(C),q=w.state.lights,Et=w.state.shadowsArray,Pt=q.state.version,St=_t.getParameters(C,q.state,Et,k,$,w.state.lightProbeGridArray),Lt=_t.getProgramCacheKey(St),Ft=W.programs;W.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?k.environment:null,W.fog=k.fog;let ie=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;W.envMap=dt.get(C.envMap||W.environment,ie),W.envMapRotation=W.environment!==null&&C.envMap===null?k.environmentRotation:C.envMapRotation,Ft===void 0&&(C.addEventListener("dispose",En),Ft=new Map,W.programs=Ft);let le=Ft.get(Lt);if(le!==void 0){if(W.currentProgram===le&&W.lightsStateVersion===Pt)return ep(C,St),le}else St.uniforms=_t.getUniforms(C),L!==null&&C.isNodeMaterial&&L.build(C,$,St),C.onBeforeCompile(St,R),le=_t.acquireProgram(St,Lt),Ft.set(Lt,le),W.uniforms=St.uniforms;let Dt=W.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Dt.clippingPlanes=It.uniform),ep(C,St),W.needsLights=Bg(C),W.lightsStateVersion=Pt,W.needsLights&&(Dt.ambientLightColor.value=q.state.ambient,Dt.lightProbe.value=q.state.probe,Dt.sunLights.value=q.state.sun,Dt.sunLightShadows.value=q.state.sunShadow,Dt.directionalLights.value=q.state.directional,Dt.directionalLightShadows.value=q.state.directionalShadow,Dt.spotLights.value=q.state.spot,Dt.spotLightShadows.value=q.state.spotShadow,Dt.rectAreaLights.value=q.state.rectArea,Dt.ltc_1.value=q.state.rectAreaLTC1,Dt.ltc_2.value=q.state.rectAreaLTC2,Dt.pointLights.value=q.state.point,Dt.pointLightShadows.value=q.state.pointShadow,Dt.hemisphereLights.value=q.state.hemi,Dt.sunShadowMatrix.value=q.state.sunShadowMatrix,Dt.sunShadowCascade.value=q.state.sunShadowCascade,Dt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Dt.spotLightMatrix.value=q.state.spotLightMatrix,Dt.spotLightMap.value=q.state.spotLightMap,Dt.pointShadowMatrix.value=q.state.pointShadowMatrix),W.lightProbeGrid=w.state.lightProbeGridArray.length>0,W.currentProgram=le,W.uniformsList=null,le}function tp(C){if(C.uniformsList===null){let k=C.currentProgram.getUniforms();C.uniformsList=Gr.seqWithValue(k.seq,C.uniforms)}return C.uniformsList}function ep(C,k){let $=X.get(C);$.outputColorSpace=k.outputColorSpace,$.batching=k.batching,$.batchingColor=k.batchingColor,$.instancing=k.instancing,$.instancingColor=k.instancingColor,$.instancingMorph=k.instancingMorph,$.skinning=k.skinning,$.morphTargets=k.morphTargets,$.morphNormals=k.morphNormals,$.morphColors=k.morphColors,$.morphTargetsCount=k.morphTargetsCount,$.numClippingPlanes=k.numClippingPlanes,$.numIntersection=k.numClipIntersection,$.vertexAlphas=k.vertexAlphas,$.vertexTangents=k.vertexTangents,$.toneMapping=k.toneMapping}function kg(C,k){if(C.length===0)return null;if(C.length===1)return C[0].texture!==null?C[0]:null;_.setFromMatrixPosition(k.matrixWorld);for(let $=0,W=C.length;$<W;$++){let q=C[$];if(q.texture!==null&&q.boundingBox.containsPoint(_))return q}return null}function zg(C,k,$,W,q){k.isScene!==!0&&(k=ci),tt.resetTextureUnits();let Et=k.fog,Pt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?k.environment:null,St=J===null?R.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:se.workingColorSpace,Lt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ft=dt.get(W.envMap||Pt,Lt),ie=W.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,le=!!$.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Dt=!!$.morphAttributes.position,xe=!!$.morphAttributes.normal,Ke=!!$.morphAttributes.color,Pe=yn;W.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Pe=R.toneMapping);let Ee=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,yi=Ee!==void 0?Ee.length:0,Ct=X.get(W),Ri=w.state.lights;if(jt===!0&&(Yt===!0||C!==Z)){let Ae=C===Z&&W.id===H;It.setState(W,C,Ae)}let fe=!1;W.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==Ri.state.version||Ct.outputColorSpace!==St||q.isBatchedMesh&&Ct.batching===!1||!q.isBatchedMesh&&Ct.batching===!0||q.isBatchedMesh&&Ct.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ct.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ct.instancing===!1||!q.isInstancedMesh&&Ct.instancing===!0||q.isSkinnedMesh&&Ct.skinning===!1||!q.isSkinnedMesh&&Ct.skinning===!0||q.isInstancedMesh&&Ct.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ct.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ct.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ct.instancingMorph===!1&&q.morphTexture!==null||Ct.envMap!==Ft||W.fog===!0&&Ct.fog!==Et||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==It.numPlanes||Ct.numIntersection!==It.numIntersection)||Ct.vertexAlphas!==ie||Ct.vertexTangents!==le||Ct.morphTargets!==Dt||Ct.morphNormals!==xe||Ct.morphColors!==Ke||Ct.toneMapping!==Pe||Ct.morphTargetsCount!==yi||!!Ct.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(fe=!0):(fe=!0,Ct.__version=W.version);let Qi=Ct.currentProgram;fe===!0&&(Qi=nl(W,k,q),L&&W.isNodeMaterial&&L.onUpdateProgram(W,Qi,Ct));let Tn=!1,rs=!1,ir=!1,be=Qi.getUniforms(),We=Ct.uniforms;if(T.useProgram(Qi.program)&&(Tn=!0,rs=!0,ir=!0),W.id!==H&&(H=W.id,rs=!0),Ct.needsLights){let Ae=kg(w.state.lightProbeGridArray,q);Ct.lightProbeGrid!==Ae&&(Ct.lightProbeGrid=Ae,rs=!0)}if(Tn||Z!==C){T.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),be.setValue(z,"projectionMatrix",C.projectionMatrix),be.setValue(z,"viewMatrix",C.matrixWorldInverse);let as=be.map.cameraPosition;as!==void 0&&as.setValue(z,ae.setFromMatrixPosition(C.matrixWorld)),D.logarithmicDepthBuffer&&be.setValue(z,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&be.setValue(z,"isOrthographic",C.isOrthographicCamera===!0),Z!==C&&(Z=C,rs=!0,ir=!0)}if(Ct.needsLights&&(Ri.state.sunShadowMap.length>0&&be.setValue(z,"sunShadowMap",Ri.state.sunShadowMap,tt),Ri.state.directionalShadowMap.length>0&&be.setValue(z,"directionalShadowMap",Ri.state.directionalShadowMap,tt),Ri.state.spotShadowMap.length>0&&be.setValue(z,"spotShadowMap",Ri.state.spotShadowMap,tt),Ri.state.pointShadowMap.length>0&&be.setValue(z,"pointShadowMap",Ri.state.pointShadowMap,tt)),q.isSkinnedMesh){be.setOptional(z,q,"bindMatrix"),be.setOptional(z,q,"bindMatrixInverse");let Ae=q.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),be.setValue(z,"boneTexture",Ae.boneTexture,tt))}q.isBatchedMesh&&(be.setOptional(z,q,"batchingTexture"),be.setValue(z,"batchingTexture",q._matricesTexture,tt),be.setOptional(z,q,"batchingIdTexture"),be.setValue(z,"batchingIdTexture",q._indirectTexture,tt),be.setOptional(z,q,"batchingColorTexture"),q._colorsTexture!==null&&be.setValue(z,"batchingColorTexture",q._colorsTexture,tt));let os=$.morphAttributes;if((os.position!==void 0||os.normal!==void 0||os.color!==void 0)&&O.update(q,$,Qi),(rs||Ct.receiveShadow!==q.receiveShadow)&&(Ct.receiveShadow=q.receiveShadow,be.setValue(z,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&k.environment!==null&&(We.envMapIntensity.value=k.environmentIntensity),We.dfgLUT!==void 0&&(We.dfgLUT.value=Ob()),rs){if(be.setValue(z,"toneMappingExposure",R.toneMappingExposure),Ct.needsLights&&Og(We,ir),Et&&W.fog===!0&&Ut.refreshFogUniforms(We,Et),Ut.refreshMaterialUniforms(We,W,K,Y,w.state.transmissionRenderTarget[C.id]),Ct.needsLights&&Ct.lightProbeGrid){let Ae=Ct.lightProbeGrid;We.probesSH.value=Ae.texture,We.probesMin.value.copy(Ae.boundingBox.min),We.probesMax.value.copy(Ae.boundingBox.max),We.probesResolution.value.copy(Ae.resolution)}Gr.upload(z,tp(Ct),We,tt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Gr.upload(z,tp(Ct),We,tt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&be.setValue(z,"center",q.center),be.setValue(z,"modelViewMatrix",q.modelViewMatrix),be.setValue(z,"normalMatrix",q.normalMatrix),be.setValue(z,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let Ae=W.uniformsGroups;for(let as=0,nr=Ae.length;as<nr;as++){let np=Ae[as];lt.update(np,Qi),lt.bind(np,Qi)}}return Qi}function Og(C,k){C.ambientLightColor.needsUpdate=k,C.lightProbe.needsUpdate=k,C.sunLights.needsUpdate=k,C.sunLightShadows.needsUpdate=k,C.directionalLights.needsUpdate=k,C.directionalLightShadows.needsUpdate=k,C.pointLights.needsUpdate=k,C.pointLightShadows.needsUpdate=k,C.spotLights.needsUpdate=k,C.spotLightShadows.needsUpdate=k,C.rectAreaLights.needsUpdate=k,C.hemisphereLights.needsUpdate=k}function Bg(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(C,k,$){let W=X.get(C);W.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),X.get(C.texture).__webglTexture=k,X.get(C.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:$,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,k){let $=X.get(C);$.__webglFramebuffer=k,$.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(C,k=0,$=0){J=C,U=k,V=$;let W=null,q=!1,Et=!1;if(C){let St=X.get(C);if(St.__useDefaultFramebuffer!==void 0){T.bindFramebuffer(z.FRAMEBUFFER,St.__webglFramebuffer),j.copy(C.viewport),Q.copy(C.scissor),at=C.scissorTest,T.viewport(j),T.scissor(Q),T.setScissorTest(at),H=-1;return}else if(St.__webglFramebuffer===void 0)tt.setupRenderTarget(C);else if(St.__hasExternalTextures)tt.rebindTextures(C,X.get(C.texture).__webglTexture,X.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ie=C.depthTexture;if(St.__boundDepthTexture!==ie){if(ie!==null&&X.has(ie)&&(C.width!==ie.image.width||C.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(C)}}let Lt=C.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(Et=!0);let Ft=X.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ft[k])?W=Ft[k][$]:W=Ft[k],q=!0):C.samples>0&&tt.useMultisampledRTT(C)===!1?W=X.get(C).__webglMultisampledFramebuffer:Array.isArray(Ft)?W=Ft[$]:W=Ft,j.copy(C.viewport),Q.copy(C.scissor),at=C.scissorTest}else j.copy(it).multiplyScalar(K).floor(),Q.copy(mt).multiplyScalar(K).floor(),at=Jt;if($!==0&&(W=N),T.bindFramebuffer(z.FRAMEBUFFER,W)&&T.drawBuffers(C,W),T.viewport(j),T.scissor(Q),T.setScissorTest(at),q){let St=X.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+k,St.__webglTexture,$)}else if(Et){let St=k;for(let Lt=0;Lt<C.textures.length;Lt++){let Ft=X.get(C.textures[Lt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Lt,Ft.__webglTexture,$,St)}}else if(C!==null&&$!==0){let St=X.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,St.__webglTexture,$)}H=-1};function ip(C){let k=X.get(C);return(k.__readFormat!==C.format||k.__readType!==C.type)&&(k.__readFormat=C.format,k.__readType=C.type,k.__formatReadable=D.textureFormatReadable(C.format),k.__typeReadable=D.textureTypeReadable(C.type)),k}this.readRenderTargetPixels=function(C,k,$,W,q,Et,Pt,St=0){if(!(C&&C.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=X.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Pt!==void 0&&(Lt=Lt[Pt]),Lt){T.bindFramebuffer(z.FRAMEBUFFER,Lt);try{let Ft=C.textures[St],ie=Ft.format,le=Ft.type;C.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+St);let Dt=ip(Ft);if(Dt.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Dt.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=C.width-W&&$>=0&&$<=C.height-q&&z.readPixels(k,$,W,q,Mt.convert(ie),Mt.convert(le),Et)}finally{let Ft=J!==null?X.get(J).__webglFramebuffer:null;T.bindFramebuffer(z.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(C,k,$,W,q,Et,Pt,St=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=X.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Pt!==void 0&&(Lt=Lt[Pt]),Lt)if(k>=0&&k<=C.width-W&&$>=0&&$<=C.height-q){T.bindFramebuffer(z.FRAMEBUFFER,Lt);let Ft=C.textures[St],ie=Ft.format,le=Ft.type;C.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+St);let Dt=ip(Ft);if(Dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xe=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,xe),z.bufferData(z.PIXEL_PACK_BUFFER,Et.byteLength,z.STREAM_READ),z.readPixels(k,$,W,q,Mt.convert(ie),Mt.convert(le),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let Ke=J!==null?X.get(J).__webglFramebuffer:null;T.bindFramebuffer(z.FRAMEBUFFER,Ke);let Pe=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await vm(z,Pe,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,xe),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Et),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(xe),z.deleteSync(Pe),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,k=null,$=0){let W=Math.pow(2,-$),q=Math.floor(C.image.width*W),Et=Math.floor(C.image.height*W),Pt=k!==null?k.x:0,St=k!==null?k.y:0;tt.setTexture2D(C,0),z.copyTexSubImage2D(z.TEXTURE_2D,$,0,0,Pt,St,q,Et),T.unbindTexture()},this.copyTextureToTexture=function(C,k,$=null,W=null,q=0,Et=0){let Pt,St,Lt,Ft,ie,le,Dt,xe,Ke,Pe=C.isCompressedTexture?C.mipmaps[Et]:C.image;if($!==null)Pt=$.max.x-$.min.x,St=$.max.y-$.min.y,Lt=$.isBox3?$.max.z-$.min.z:1,Ft=$.min.x,ie=$.min.y,le=$.isBox3?$.min.z:0;else{let We=Math.pow(2,-q);Pt=Math.floor(Pe.width*We),St=Math.floor(Pe.height*We),C.isDataArrayTexture?Lt=Pe.depth:C.isData3DTexture?Lt=Math.floor(Pe.depth*We):Lt=1,Ft=0,ie=0,le=0}W!==null?(Dt=W.x,xe=W.y,Ke=W.z):(Dt=0,xe=0,Ke=0);let Ee=Mt.convert(k.format),yi=Mt.convert(k.type),Ct;k.isData3DTexture?(tt.setTexture3D(k,0),Ct=z.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(tt.setTexture2DArray(k,0),Ct=z.TEXTURE_2D_ARRAY):(tt.setTexture2D(k,0),Ct=z.TEXTURE_2D),T.activeTexture(z.TEXTURE0),T.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,k.flipY),T.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),T.pixelStorei(z.UNPACK_ALIGNMENT,k.unpackAlignment);let Ri=T.getParameter(z.UNPACK_ROW_LENGTH),fe=T.getParameter(z.UNPACK_IMAGE_HEIGHT),Qi=T.getParameter(z.UNPACK_SKIP_PIXELS),Tn=T.getParameter(z.UNPACK_SKIP_ROWS),rs=T.getParameter(z.UNPACK_SKIP_IMAGES);T.pixelStorei(z.UNPACK_ROW_LENGTH,Pe.width),T.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Pe.height),T.pixelStorei(z.UNPACK_SKIP_PIXELS,Ft),T.pixelStorei(z.UNPACK_SKIP_ROWS,ie),T.pixelStorei(z.UNPACK_SKIP_IMAGES,le);let ir=C.isDataArrayTexture||C.isData3DTexture,be=k.isDataArrayTexture||k.isData3DTexture;if(C.isDepthTexture){let We=X.get(C),os=X.get(k),Ae=X.get(We.__renderTarget),as=X.get(os.__renderTarget);T.bindFramebuffer(z.READ_FRAMEBUFFER,Ae.__webglFramebuffer),T.bindFramebuffer(z.DRAW_FRAMEBUFFER,as.__webglFramebuffer);for(let nr=0;nr<Lt;nr++)ir&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,X.get(C).__webglTexture,q,le+nr),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,X.get(k).__webglTexture,Et,Ke+nr)),z.blitFramebuffer(Ft,ie,Pt,St,Dt,xe,Pt,St,z.DEPTH_BUFFER_BIT,z.NEAREST);T.bindFramebuffer(z.READ_FRAMEBUFFER,null),T.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(q!==0||C.isRenderTargetTexture||X.has(C)){let We=X.get(C),os=X.get(k);T.bindFramebuffer(z.READ_FRAMEBUFFER,P),T.bindFramebuffer(z.DRAW_FRAMEBUFFER,F);for(let Ae=0;Ae<Lt;Ae++)ir?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,We.__webglTexture,q,le+Ae):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,We.__webglTexture,q),be?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,os.__webglTexture,Et,Ke+Ae):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,os.__webglTexture,Et),q!==0?z.blitFramebuffer(Ft,ie,Pt,St,Dt,xe,Pt,St,z.COLOR_BUFFER_BIT,z.NEAREST):be?z.copyTexSubImage3D(Ct,Et,Dt,xe,Ke+Ae,Ft,ie,Pt,St):z.copyTexSubImage2D(Ct,Et,Dt,xe,Ft,ie,Pt,St);T.bindFramebuffer(z.READ_FRAMEBUFFER,null),T.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else be?C.isDataTexture||C.isData3DTexture?z.texSubImage3D(Ct,Et,Dt,xe,Ke,Pt,St,Lt,Ee,yi,Pe.data):k.isCompressedArrayTexture?z.compressedTexSubImage3D(Ct,Et,Dt,xe,Ke,Pt,St,Lt,Ee,Pe.data):z.texSubImage3D(Ct,Et,Dt,xe,Ke,Pt,St,Lt,Ee,yi,Pe):C.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Et,Dt,xe,Pt,St,Ee,yi,Pe.data):C.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Et,Dt,xe,Pe.width,Pe.height,Ee,Pe.data):z.texSubImage2D(z.TEXTURE_2D,Et,Dt,xe,Pt,St,Ee,yi,Pe);T.pixelStorei(z.UNPACK_ROW_LENGTH,Ri),T.pixelStorei(z.UNPACK_IMAGE_HEIGHT,fe),T.pixelStorei(z.UNPACK_SKIP_PIXELS,Qi),T.pixelStorei(z.UNPACK_SKIP_ROWS,Tn),T.pixelStorei(z.UNPACK_SKIP_IMAGES,rs),Et===0&&k.generateMipmaps&&z.generateMipmap(Ct),T.unbindTexture()},this.initRenderTarget=function(C){X.get(C).__webglFramebuffer===void 0&&tt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?tt.setTextureCube(C,0):C.isData3DTexture?tt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?tt.setTexture2DArray(C,0):tt.setTexture2D(C,0),T.unbindTexture()},this.resetState=function(){U=0,V=0,J=null,T.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var qr=n=>Math.min(1,Math.max(0,n)),Jn=(n,t,e)=>n+(t-n)*e,Xr=(n,t,e)=>{let i=qr((e-n)/(t-n));return i*i*(3-2*i)};var Zt={hold:-5.75,orlop:-1.15,lower:1,middle:3.1,upper:5.2,qd:7.25,poop:9.15},Yr=1.2,Zi=15.6,we=-13.4;function Ce(n){let t=(n-2)/28;return .85*t*t}function ct(n,t){return Zt[n]+Ce(t)}function Le(n){let t=8.65+Ce(n);return t+=1.9*Xr(we+1,we-1,n),t+=.9*Xr(-25,-29.5,n),t}function Ti(n){if(n<2){let t=qr((n- -7.4)/9.4);return 24.75+4.3*(1-(1-t)*(1-t))}return 29.05+.06*(n-2)}var sf=1.6;function oi(n){if(n<sf){let t=qr((n- -7.4)/(sf- -7.4));return Jn(-25.75,-27.65,t)}return-27.65-1.1*Xr(sf,4.5,n)-.11*Math.max(0,n-4.5)}function Ts(n){if(n<=-7.4)return 0;if(n<1.6){let e=(1.6-n)/9;return 7.9*Math.pow(1-Math.pow(e,2.4),1/2.4)}let t=(n-1.6)/(13-1.6);return 7.9*(1-.17*Math.pow(t,1.6))}function Ra(n){return .8*Xr(-2.4,2.4,n)}var Qm=.25;function t0(n,t){let e=Ts(t)*Ra(t);return oi(t)-.45*Xr(1,3,t)*(1-(e>0?Math.min(1,(n/e)**2):1))}var Jm=.27,ph=[["middle",.45,1.75],["upper",.45,1.75],["qd",.4,1.6]].map(([n,t,e])=>{let i=ct(n,-28.5),s=i+t,r=i+e,o=Ts((s+r)/2)*Ra((s+r)/2)-.55,a=(2*o+Jm)/9;return{deck:n,lo:s,hi:r,step:a,panes:Array.from({length:9},(l,c)=>[-o+c*a,-o+(c+1)*a-Jm])}}),$i={x0:-27.3,x1:-22.4,out:1,wall:.08,decks:["middle","upper"],door:{x:-24.55,w:.84,lo:.2,hi:1.75},floor:[-26.1,-23.35]},e0=n=>$i.out*Math.max(0,Math.sin(qr((n-$i.x0)/($i.x1-$i.x0))*Math.PI))**.45;function mh(n,t){let e=Xr(-6.5,1.5,t),i=Jn(.58,.73,e);if(n>i){let r=qr((n-i)/(1-i)),o=Jn(1.7,2.2,e),a=Jn(1.05,.46,e);return Math.pow(Math.max(0,1-Math.pow(r,o)),a)}let s=Jn(.44,.24,e);if(n<s){let r=qr((s-n)/s),o=Jn(1.6,2,e),a=Jn(1.15,.65,e),l=Ra(t);return l+(1-l)*Math.pow(Math.max(0,1-Math.pow(r,o)),a)}return 1}function Tt(n,t){let e=oi(t),i=Ti(t);return n<e||n>i?0:Ts(t)*mh((n-e)/(i-e),t)}var Qn=-31,$r=31,As=-10,ts=14;var Zr=[{name:"lower",deck:"lower",count:15,x0:-20.4,dx:3,cy:.82,w:1.05,h:.95,lid:!0,bore:.165,len:3},{name:"middle",deck:"middle",count:14,x0:-21,dx:3.05,cy:.78,w:.95,h:.86,lid:!0,bore:.15,len:2.9},{name:"upper",deck:"upper",count:15,x0:-21,dx:3.05,cy:.74,w:.85,h:.8,lid:!0,bore:.12,len:2.6},{name:"qd",deck:"qd",count:6,x0:-20.4,dx:3,cy:.68,w:.75,h:.7,lid:!1,bore:.12,len:2.2},{name:"fc",deck:"qd",count:1,x0:18.6,dx:3,cy:.68,w:.75,h:.7,lid:!1,bore:.12,len:2.2},{name:"carronade",deck:"qd",count:1,x0:21.4,dx:3,cy:.66,w:.85,h:.75,lid:!1,bore:.2,len:1.6,carronade:!0}];function di(){let n=[];for(let t of Zr)for(let e=0;e<t.count;e++){let i=t.x0+e*t.dx;n.push({tier:t,x:i,y:Zt[t.deck]+t.cy+Ce(i)})}return n}var fi=[{name:"after hatch",x:-8.4,w:2.2,d:2},{name:"main hatch",x:1.8,w:2.6,d:2.4},{name:"main ladderway",x:6,w:2.4,d:2.4,ladder:!0},{name:"fore ladderway",x:10.2,w:3,d:2.6,ladder:!0},{name:"fore hatch",x:13.6,w:1.8,d:1.8},{name:"forward hatch",x:18.2,w:2.2,d:2},{name:"after ladderway",x:-12.2,w:2,d:1.6,ladder:!0}],Ca={name:"skylight",x:-8.8,w:2.2,d:1.6},jr={rise:.235,width:.76,rope:.8,sag:.13,coaming:.31};function i0(n,t=1){let e=t*(n.d/2-.14);return{x:n.x+t*(n.w/4+.03),zFoot:e-t*1.05,zTop:e,side:t}}var Fi=-5.3;function n0(){let n=fi.find(e=>e.name==="main hatch"),t=n.d/2-.14;return{x:n.x,zFoot:t-1.9,zTop:t,side:1,hatch:n}}var gh=[{from:"upper",to:"qd",x:Yr+2.2,run:-2,z:2.6},{from:"upper",to:"qd",x:Zi-2.2,run:2,z:2.6},{from:"qd",to:"poop",x:we+2.3,run:-2,z:3.4}],s0=2.5,r0=Zr.slice(0,3).map(n=>{let t=Zt[n.deck]+n.cy;return[t-n.h/2-.2,t+n.h/2+.2]}),es=.45,ti={fore:{x:22.75,scale:.9,rake:0},main:{x:-2.45,scale:1,rake:.035},mizzen:{x:-19.15,scale:.72,rake:.052}},o0={main:{course:31.19,topsail:22.25,topgallant:14.86,royal:10.97},fore:{course:27.15,topsail:19.66,topgallant:13.11,royal:9.75},mizzen:{course:19.66,topsail:14.94,topgallant:9.98,royal:7.32}},rf=-.0068;var a0={type:"change"},af={type:"start"},c0={type:"end"},xh=new $n,l0=new Wi,Bb=Math.cos(70*ue.DEG2RAD),ai=new A,ki=2*Math.PI,ye={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},of=1e-6,vh=class extends aa{constructor(t,e=null){super(t,e),this.state=ye.NONE,this.target=new A,this.cursor=new A,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:vs.ROTATE,MIDDLE:vs.DOLLY,RIGHT:vs.PAN},this.touches={ONE:_s.ROTATE,TWO:_s.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new A,this._lastQuaternion=new Ve,this._lastTargetPosition=new A,this._quat=new Ve().setFromUnitVectors(t.up,new A(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new xs,this._sphericalDelta=new xs,this._scale=1,this._panOffset=new A,this._rotateStart=new ot,this._rotateEnd=new ot,this._rotateDelta=new ot,this._panStart=new ot,this._panEnd=new ot,this._panDelta=new ot,this._dollyStart=new ot,this._dollyEnd=new ot,this._dollyDelta=new ot,this._dollyDirection=new A,this._mouse=new ot,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Vb.bind(this),this._onPointerDown=Hb.bind(this),this._onPointerUp=Gb.bind(this),this._onContextMenu=jb.bind(this),this._onMouseWheel=Xb.bind(this),this._onKeyDown=Yb.bind(this),this._onTouchStart=$b.bind(this),this._onTouchMove=Zb.bind(this),this._onMouseDown=Wb.bind(this),this._onMouseMove=qb.bind(this),this._interceptControlDown=Kb.bind(this),this._interceptControlUp=Jb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ye.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let t=this.domElement.getRootNode();t.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),t.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(a0),this.update(),this.state=ye.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;ai.copy(e).sub(this.target),ai.applyQuaternion(this._quat),this._spherical.setFromVector3(ai),this.autoRotate&&this.state===ye.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=ki:i>Math.PI&&(i-=ki),s<-Math.PI?s+=ki:s>Math.PI&&(s-=ki),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(ai.setFromSpherical(this._spherical),ai.applyQuaternion(this._quatInverse),e.copy(this.target).add(ai),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=ai.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new A(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new A(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=ai.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(xh.origin.copy(this.object.position),xh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(xh.direction))<Bb?this.object.lookAt(this.target):(l0.setFromNormalAndCoplanarPoint(this.object.up,this.target),xh.intersectPlane(l0,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>of||8*(1-this._lastQuaternion.dot(this.object.quaternion))>of||this._lastTargetPosition.distanceToSquared(this.target)>of?(this.dispatchEvent(a0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ki/60*this.autoRotateSpeed*t:ki/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){ai.setFromMatrixColumn(e,0),ai.multiplyScalar(-t),this._panOffset.add(ai)}_panUp(t,e){this.screenSpacePanning===!0?ai.setFromMatrixColumn(e,1):(ai.setFromMatrixColumn(e,0),ai.crossVectors(this.object.up,ai)),ai.multiplyScalar(t),this._panOffset.add(ai)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;ai.copy(s).sub(this.target);let r=ai.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ki*this._rotateDelta.x/e.clientHeight),this._rotateUp(ki*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(ki*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-ki*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(ki*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-ki*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ki*this._rotateDelta.x/e.clientHeight),this._rotateUp(ki*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ot,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Hb(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Vb(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Gb(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(c0),this.state=ye.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Wb(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case vs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ye.DOLLY;break;case vs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ye.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ye.ROTATE}break;case vs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ye.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ye.PAN}break;default:this.state=ye.NONE}this.state!==ye.NONE&&this.dispatchEvent(af)}function qb(n){switch(this.state){case ye.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ye.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ye.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Xb(n){this.enabled===!1||this.enableZoom===!1||this.state!==ye.NONE||(n.preventDefault(),this.dispatchEvent(af),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(c0))}function Yb(n){this.enabled!==!1&&this._handleKeyDown(n)}function $b(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case _s.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ye.TOUCH_ROTATE;break;case _s.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ye.TOUCH_PAN;break;default:this.state=ye.NONE}break;case 2:switch(this.touches.TWO){case _s.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ye.TOUCH_DOLLY_PAN;break;case _s.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ye.TOUCH_DOLLY_ROTATE;break;default:this.state=ye.NONE}break;default:this.state=ye.NONE}this.state!==ye.NONE&&this.dispatchEvent(af)}function Zb(n){switch(this._trackPointer(n),this.state){case ye.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ye.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ye.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ye.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ye.NONE}}function jb(n){this.enabled!==!1&&n.preventDefault()}function Kb(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Jb(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Kr=class n extends Bt{constructor(){let t=n.SkyShader,e=new he({name:t.name,uniforms:Qe.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:Xe,depthWrite:!1});super(new Ni(1,1,1),e),this.isSky=!0}};Kr.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new A},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( vSunDirection.y );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;

		// gradient at a lattice corner; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( i.xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		// fbm; per-octave drift makes clouds billow instead of scrolling as a rigid stamp
		float fbm( vec2 p, float drift ) {
			float result = 0.0;
			float amplitude = 1.0;
			for ( int i = 0; i < 4; i ++ ) {
				result += amplitude * noise( p );
				amplitude *= 0.5;
				p = p * 2.0 + drift;
			}
			return result;
		}

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, direction.y ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - vSunDirection.y, 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisc = clamp( ( cosTheta - sunAngularDiameterCos ) * 50000.0, 0.0, 1.0 ) * showSunDisc;
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 texColor = ( Lin + L0 ) * 0.04 + sundiscColor + vec3( 0.0, 0.0003, 0.00075 );

			// Clouds
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Project to cloud plane (higher elevation = clouds appear lower/closer)
				float elevation = mix( 1.0, 0.1, cloudElevation );
				vec2 cloudUV = direction.xz / ( direction.y * elevation );
				cloudUV *= cloudScale;
				cloudUV += time * cloudSpeed;

				// Cloud density field
				float evolve = time * cloudSpeed * 300.0;
				float cloudNoise = clamp( fbm( cloudUV * 1000.0, evolve ) * 0.7 + 0.5, 0.0, 1.0 );

				// Large-scale coverage variation: clear gaps next to dense banks
				float region = noise( cloudUV * 300.0 ) * 0.37 + 0.5;
				float cov = clamp( cloudCoverage + ( region - 0.5 ) * 0.6, 0.0, 1.0 );

				// Carve clouds where noise rises above the coverage level
				float threshold = 1.0 - cov;
				float cloudMask = smoothstep( threshold, threshold + 0.3, cloudNoise );

				// Fade clouds near horizon (adjusted by elevation)
				float horizonFade = smoothstep( 0.0, 0.03 + 0.06 * cloudElevation, direction.y );
				cloudMask *= horizonFade;

				// Cloud lighting from the sky's own radiance
				float dayFactor = smoothstep( -0.08, 0.3, vSunDirection.y );
				vec3 sunColor = vSunE * Fex * 0.22 * 0.04; // 0.22 ~ albedo/pi, 0.04 = exposure; the aerial composite adds the eye-leg extinction
				vec3 skyAmbient = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

				// Beer-powder self-shadow from the sampled density
				float depth = max( 0.0, cloudNoise - threshold );
				float beer = exp( depth * -4.0 );
				float powder = 1.0 - beer * beer; // beer*beer == exp(-8*depth)
				float shade = mix( 0.45, 1.0, clamp( beer * powder * 2.6, 0.0, 1.0 ) ); // 2.6 = 1/0.385, normalizes beer*powder peak to 1

				// Henyey-Greenstein forward lobe ( g = 0.7 ): silver lining on rims toward the sun
				float silver = clamp( 0.51 / pow( 1.49 - cosTheta * 1.4, 1.5 ), 0.0, 3.0 ); // 0.51=1-g^2, 1.49=1+g^2, 1.4=2g
				float edge = cloudMask * ( 1.0 - cloudMask ) * 4.0;

				vec3 cloudColor = skyAmbient + sunColor * shade;
				cloudColor += sunColor * silver * edge * 0.6;
				cloudColor *= max( dayFactor, 0.03 );

				// Cloud opacity via Beer's law: density sets how solid the clouds get
				float alpha = ( 1.0 - exp( depth * cloudDensity * -12.0 ) ) * horizonFade;

				// Occlude the sun disc/glow behind opaque cloud
				texColor -= L0 * 0.04 * alpha;

				// Composite through the atmosphere so distant clouds dissolve into haze
				vec3 cloudAerial = mix( texColor, cloudColor, Fex );
				texColor = mix( texColor, cloudAerial, alpha );

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var h0={day:{elev:28,az:215,color:"#ffe9c8",intensity:3.6,hemi:["#e6e2d6","#4a4238",.55],exposure:.6,fog:"#b9c8d2",env:.4,sky:[2.2,2.2,.003,.82],night:0,light:1},dusk:{elev:2.5,az:255,color:"#ffb27a",intensity:1.9,hemi:["#e0b8a0","#302830",.32],exposure:.62,fog:"#b98f7a",env:.55,sky:[6,2.8,.006,.9],night:.5,light:.6},night:{elev:-14,az:255,moon:{elev:34,az:140},color:"#b4c6ff",intensity:1,hemi:["#3a4c78","#06080e",.7],exposure:1.25,fog:"#0d1526",env:.45,sky:[1.2,.4,.002,.8],night:1,light:.16}};function Qb(){let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,20,64,64,64);e.addColorStop(0,"rgba(255,250,235,1)"),e.addColorStop(.5,"rgba(255,250,235,1)"),e.addColorStop(.56,"rgba(200,210,255,0.35)"),e.addColorStop(1,"rgba(200,210,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),t.fillStyle="rgba(160,160,150,0.35)";for(let[s,r,o]of[[52,50,8],[74,60,6],[60,78,9],[80,44,4]])t.beginPath(),t.arc(s,r,o,0,Math.PI*2),t.fill();let i=new xi(n);return i.colorSpace=qe,i}function u0(n,t){let e=n.material;return Object.assign(e.uniforms,t),e.fragmentShader=e.fragmentShader.replace("uniform float time;","uniform float time; uniform float uGrey, uFlash; uniform vec3 uAir;").replace("gl_FragColor = vec4( texColor, 1.0 );",`float up = max(direction.y, 0.0);
			float mottled = 1.0 + (0.22 * fbm(direction.xz / (up + 0.18) * 1.3 + time * 0.004, 0.0) - 0.1) * smoothstep(0.02, 0.35, up);
			texColor = mix(texColor, uAir * mottled, uGrey);
			gl_FragColor = vec4(texColor + vec3(0.75, 0.8, 1.0) * uFlash * (0.4 + 0.6 * up), 1.0);`),n}var _h=class{constructor(t,e){this.renderer=t,this.scene=e,this.air={uGrey:{value:0},uFlash:{value:0},uAir:{value:new wt}},this.wx={cover:.4,thick:.4,grey:0,sun:1,sky:1,far:3800,rain:0},this.sky=u0(new Kr,this.air),this.sky.scale.setScalar(8e3),this.sky.userData.noAO=!0,e.add(this.sky),this.pmrem=new Es(t),this.envScene=new xn,this.envSky=u0(new Kr,this.air),this.envSky.scale.setScalar(1e3),this.envScene.add(this.envSky),this.sun=new gs("#fff1dc",3.2),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(4096,4096);let i=this.sun.shadow.camera;i.left=-60,i.right=60,i.top=60,i.bottom=-60,i.near=10,i.far=400,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.04,e.add(this.sun,this.sun.target),this.hemi=new ta("#cfe0f0","#30404a",.5),e.add(this.hemi),e.fog=new Fo("#b9c8d2",400,3800);let s=1800,r=new Float32Array(s*3);for(let a=0;a<s;a++){let l=Math.random(),c=Math.random()*.95+.05,d=l*Math.PI*2,f=Math.acos(1-c);r[a*3]=Math.sin(f)*Math.cos(d)*3e3,r[a*3+1]=Math.cos(f)*3e3,r[a*3+2]=Math.sin(f)*Math.sin(d)*3e3}let o=new $t;o.setAttribute("position",new Qt(r,3)),this.stars=new Vo(o,new Nr({color:"#dfe6ff",size:1.6,sizeAttenuation:!1,fog:!1,transparent:!0,depthWrite:!1})),this.stars.renderOrder=-1,e.add(this.stars),this.moon=new Bo(new Lr({map:Qb(),fog:!1,depthWrite:!1})),this.moon.scale.setScalar(150),this.moon.userData.noAO=!0,e.add(this.moon),this.nightMaterials=[],this.name=null}dir(t,e){return new A().setFromSphericalCoords(1,ue.degToRad(90-t),ue.degToRad(e))}setAir(t){this.wx=t;let e=this.T;if(!e)return;this.sun.intensity=e.intensity*t.sun,this.hemi.intensity=e.hemi[2]*t.sky;let i=this.air.uAir.value.set(e.moon?"#10151f":e.night?"#6d6468":"#a9b2b8").multiplyScalar((e.night?1:1.75)*(1-.3*t.rain));this.scene.fog.color.set(e.fog).lerp(i,Math.min(1,t.grey*1.1)),this.scene.environmentIntensity=e.env*(1+.8*t.grey),this.scene.fog.near=Math.min(400,t.far*.08),this.scene.fog.far=t.far,this.air.uGrey.value=t.grey;for(let s of[this.sky,this.envSky])s.material.uniforms.cloudCoverage.value=t.cover,s.material.uniforms.cloudDensity.value=t.thick;this.stars.material.opacity=Math.max(0,1-t.grey*1.3)*(1-.5*Math.max(0,t.cover-.4)),this.moon.material.opacity=Math.max(.08,1-t.grey)*(t.far<1e3?.4:1),this.sea&&this.sea.setLight(this.sun,e.moon?.12:1)}setFlash(t){this.air.uFlash.value=t*.8,this.T&&(this.hemi.intensity=this.T.hemi[2]*this.wx.sky+t*3)}relight(){let t=this.air.uFlash.value;this.air.uFlash.value=0,this.envRT?.dispose(),this.envRT=this.pmrem.fromScene(this.envScene,0,.1,2e3),this.air.uFlash.value=t,this.scene.environment=this.envRT.texture,this.sea&&(this.sea.mesh.material.envMap=this.envRT.texture)}setTime(t,e,i){let s={...h0[t]||h0.day,...i&&t==="day"?i:{}};this.name=t,this.night=s.night;let r=this.dir(s.elev,s.az);for(let a of[this.sky,this.envSky]){let l=a.material.uniforms;[l.turbidity.value,l.rayleigh.value,l.mieCoefficient.value,l.mieDirectionalG.value]=s.sky,l.sunPosition.value.copy(r)}let o=s.moon?this.dir(s.moon.elev,s.moon.az):r;this.sun.position.copy(o).multiplyScalar(150),this.sun.color.set(s.color),this.T=s,this.hemi.color.set(s.hemi[0]),this.hemi.groundColor.set(s.hemi[1]),this.renderer.toneMappingExposure=s.exposure,this.sea=e??this.sea,this.setAir(this.wx),this.stars.visible=this.moon.visible=!!s.moon,s.moon&&this.moon.position.copy(o).multiplyScalar(2900),this.relight(),e&&(e.mesh.material.envMapIntensity=s.moon?.07:.4,e.mesh.material.roughness=s.moon?.32:.14);for(let[a,l,c]of this.nightMaterials)a.emissiveIntensity=l+(c-l)*s.night;return this.light=s.light,s}},yh=class{constructor(t,e,i=8){this.ship=t,this.lanterns=e,this.lights=[];for(let s=0;s<i;s++){let r=new Kn("#ffb35c",0,14,1.4);t.body.add(r),this.lights.push(r)}this.timer=0}update(t,e,i,s=1/0,r=0,o=!1,a=0){if(this.timer-=t,this.timer<=0){this.timer=.3;let c=this.lanterns.filter(d=>(!o||d.p.y>ct("qd",d.p.x)+1)&&d.p.y<s+Ce(d.p.x)+.3&&(r<.5||Math.abs(d.p.y-e.y)<1.5)).map(d=>({l:d,d:d.p.distanceToSquared(e)})).sort((d,f)=>d.d-f.d);this.lights.forEach((d,f)=>{let m=c[f];m&&d.position.copy(m.l.p).add(new A(0,-.3,0)),d.userData.on=!!m})}let l=16*i*(1-r)*(1-.6*a)+(5-2.9*i)*r*(1-.7*(this.day??0));for(let c of this.lights)c.intensity=c.userData.on?l:0}};var bh={qd:"quarterdeck",upper:"upper",middle:"middle",lower:"lower",orlop:"orlop",hold:"hold"},Pa={qd:"Quarterdeck and forecastle",upper:"Upper gun deck",middle:"Middle gun deck",lower:"Lower gun deck",orlop:"Orlop",hold:"Hold"},Vt={wp:'Wikipedia, "HMS Victory" (citing McGowan)',hv:"HMS Victory official site (archived deck pages)",nmrn:"National Museum of the Royal Navy",beatty:"Beatty, Authentic Narrative of the Death of Lord Nelson (1807)",mckay:"modellers' readings of McKay's plans"},ji=[{deck:"upper",name:"Admiral's quarter gallery (starboard)",out:1,x0:-26.4,x1:-22.9,z0:7,z1:8.4,note:"A glazed closet hung out over the water, reached by a door from the great cabin. Quarter galleries gave officers light, a view along the ship's side, and a private privy: the seat of ease at the after end emptied straight into the sea.",source:"general practice in ships of the period; the fittings shown are assumed"},{deck:"upper",name:"Admiral's quarter gallery (larboard)",out:-1,x0:-26.4,x1:-22.9,z0:-8.4,z1:-7,note:"The larboard twin of the admiral's gallery, with its seat of ease aft and a washstand forward. The men had only the open seats at the ship's head.",source:"general practice in ships of the period; the fittings shown are assumed"},{deck:"middle",name:"Wardroom quarter gallery (starboard)",out:1,x0:-26.4,x1:-22.9,z0:7,z1:8.4,note:"The lower storey of the starboard gallery, opening from the First Lieutenant's cabin, who had the use of it.",source:"general practice in ships of the period; the fittings shown are assumed"},{deck:"middle",name:"Wardroom quarter gallery (larboard)",out:-1,x0:-26.4,x1:-22.9,z0:-8.4,z1:-7,note:"The lower storey of the larboard gallery, opening from the lieutenants' cabins.",source:"general practice in ships of the period; the fittings shown are assumed"},{deck:"qd",name:"Captain Hardy's day cabin",x0:-28.6,x1:-23.2,z0:-7,z1:7,walls:[["fore",7]],note:"The aftermost part of the quarterdeck, under the poop, lit by the stern windows. Hardy's day cabin held two guns, cleared away like the rest of the ship for battle.",source:`${Vt.wp}; photo captions`},{deck:"qd",name:"Captain's dining cabin",x0:-23.2,x1:-18,z0:-7,z1:-1.6,walls:[["stbd",2]],note:"Where the captain dined, often with his officers. Its exact side is not certain.",source:`photo captions; ${Vt.mckay}`},{deck:"qd",name:"Captain's bed place",x0:-23.2,x1:-19.5,z0:1.6,z1:7,walls:["fore",["port",1.5]],note:"Hardy's sleeping cabin, part of his quarters under the poop.",source:"photo captions (medium confidence)"},{deck:"qd",name:"Master's cabin",x0:-18,x1:-13.6,z0:-7,z1:-1.7,walls:[["stbd",2],"fore"],note:"The master was responsible for navigation. His cabin was on the larboard (port) side, beside the wheel.",source:`R. Fraser / P. Milford deck notes; ${Vt.mckay}`},{deck:"qd",name:"Secretary's cabin",x0:-18,x1:-13.6,z0:1.7,z1:7,walls:[["port",2],"fore"],note:"Nelson's secretary, John Scott, was killed early in the battle. His cabin was to starboard of the wheel.",source:"R. Fraser / P. Milford deck notes (medium confidence)"},{deck:"qd",name:"Wheel",obj:!0,x0:-15,x1:-14,z0:-1,z1:1,lx:-14.4,ly:2.4,note:"The double wheel stands under the overhang of the poop, with the binnacle (compass) forward of it. At Trafalgar the wheel was shot away and she was steered from the gunroom below.",source:`${Vt.hv}; ${Vt.beatty}`},{deck:"qd",name:"Where Nelson fell",x0:-9,x1:-7,z0:1,z1:3,ly:.6,note:"Nelson was shot by a French marksman in the mizzen top of the Redoutable at about 1:15 pm while walking the quarterdeck with Hardy. A brass plaque marks the spot today; its exact position here is approximate.",source:`${Vt.hv}; ${Vt.beatty}`},{deck:"qd",name:"Forecastle",x0:18,x1:22,z0:-1,z1:1,ly:1.8,note:"Two 12-pounders and two 68-pounder carronades, the belfry and the galley chimney. The bell struck the half-hours of each watch.",source:Vt.wp},{deck:"upper",name:"Great cabin",x0:-28.9,x1:-23.6,z0:-7.4,z1:7.4,walls:[["fore",7.4]],note:"Nelson's day cabin and office at the stern windows, where he wrote his last prayer on the morning of the battle. With the dining cabin and sleeping quarters it took up about a quarter of the deck. His coffin later stood in the after part of this cabin.",source:`${Vt.hv}; ${Vt.beatty}`},{deck:"upper",name:"Dining cabin",x0:-23.6,x1:-18.6,z0:-7.4,z1:7.4,walls:[["fore",5.5]],note:"Where Nelson entertained his captains: the 'Band of Brothers' dined here before Trafalgar.",source:Vt.hv},{deck:"upper",name:"Nelson's sleeping cabin",x0:-18.6,x1:-15.65,z0:1.2,z1:7.4,walls:[["port",1.7],"fore"],note:"Nelson's cot hung between two 12-pounders. Which side it was on is not recorded in the sources found; it is shown to starboard.",source:"R. Fraser / P. Milford deck notes (side not found)"},{deck:"upper",name:"Steerage (ante-room)",x0:-18.6,x1:-13.75,z0:-7.4,z1:1.2,walls:[["fore",6]],note:"An ante-room for the admiral's clerks and secretary, leading to the dining and day cabins.",source:Vt.hv},{deck:"upper",name:"Sick berth",x0:22.45,x1:27.4,z0:.6,z1:6,walls:[["aft",3],"port"],note:"Forward, in the bow under the forecastle, where the air was best. Cots hung over the guns; the surgeon worked just forward of the foremast. In battle the wounded were taken below to the cockpit instead. The side is uncertain.",source:`${Vt.nmrn}; ${Vt.mckay}`},{deck:"middle",name:"Wardroom",x0:-29.2,x1:-15.8,z0:-2.9,z1:2.9,walls:[["fore",2.9]],note:"The commissioned officers' mess, aft, with a long table over the rudder head and the officers' cabins along both sides.",source:`${Vt.wp}; ${Vt.mckay}`},{deck:"middle",name:"First Lieutenant's cabin",x0:-26.4,x1:-22.4,z0:2.9,z1:7.6,walls:[["port",3.5],"fore"],note:"On the starboard side, with the use of the starboard quarter gallery.",source:`${Vt.mckay} (low-medium confidence)`},{deck:"middle",name:"Officer's cabin",x0:-22.4,x1:-19.3,z0:2.9,z1:7.6,walls:[["port",2.6],"fore"],lx:-21.2,note:"One of seven small cabins of lieutenants and senior officers round the wardroom, separated by light partitions that could be taken down when the ship cleared for action.",source:Vt.mckay},{deck:"middle",name:"Officers' pantry",x0:-19.3,x1:-15.8,z0:2.9,z1:7.6,walls:[["port",2.75],"fore"],note:"The wardroom's pantry, around the mizzen mast.",source:`${Vt.mckay} (low-medium confidence)`},{deck:"middle",name:"Officers' cabins",x0:-26.4,x1:-15.8,z0:-7.6,z1:-2.9,walls:[["stbd",2]],note:"Lieutenants' cabins on the larboard side of the wardroom.",source:Vt.mckay},{deck:"middle",name:"Main capstan",obj:!0,x0:-7,x1:-5.8,z0:-.6,z1:.6,ly:1.7,note:"Abaft the mainmast. Its drumhead is on this deck, with a second drumhead below on the lower deck, so men on two decks could heave on the bars at once to weigh the anchors.",source:`${Vt.nmrn} conservation log`},{deck:"middle",name:"Jeer capstan",obj:!0,x0:3.1,x1:4.3,z0:-.6,z1:.6,ly:1.7,note:"Forward of the mainmast, used to sway up the heavy lower yards and for other heavy lifts.",source:`${Vt.nmrn} conservation log`},{deck:"middle",name:"Galley (Brodie stove)",x0:18.6,x1:22,z0:-2.2,z1:2.2,ly:1.6,note:"Just abaft the foremast, on a stone hearth. The iron Brodie stove cooked for some 820 men and distilled a little fresh water. The museum places it on this deck; the stove now aboard dates from the 1920s.",source:`${Vt.nmrn}; ${Vt.mckay}`},{deck:"middle",name:"Galley pantry",x0:16.2,x1:18.6,z0:-1.8,z1:1.8,walls:["aft",["port",1.2],["stbd",1.2]],note:"Behind (abaft) the galley.",source:Vt.mckay},{deck:"lower",name:"Gunroom",x0:-28.6,x1:-23.6,z0:-6.6,z1:6.6,walls:[["fore",6.6]],note:"Aft on this deck: the gunner's domain and the junior officers' mess, with the tiller sweeping overhead. Some sources put a gun room on the orlop instead. After the wheel was shot away Victory was steered from here.",source:`${Vt.wp} (Gunroom); ${Vt.beatty}`},{deck:"lower",name:"Crew messes",x0:-12,x1:12,z0:3.5,z1:5.5,lx:-4,lz:4.6,note:"About 600 men ate here and 460 slept, in hammocks slung from the beams in rows 14 inches wide. Messes of up to a dozen men ate at tables hung between the guns.",source:`${Vt.hv}; ${Vt.nmrn}`},{deck:"lower",name:"Chain pumps",obj:!0,x0:-1,x1:1,z0:1.4,z1:2.6,note:"Two chain pumps each side of the mainmast drew water from the well in the hold; there was also an elm-tree pump.",source:`on-board placard; ${Vt.mckay}`},{deck:"lower",name:"Riding bitts",obj:!0,x0:20,x1:21,z0:-1,z1:1,ly:1.4,note:"The great timbers that held the anchor cables. Their posts ran down to the hold. Forward of them, the hawse holes and the manger that caught water coming in with the cables.",source:Vt.mckay},{deck:"orlop",name:"Bread room",x0:-27,x1:-23.5,z0:-6,z1:6,walls:[["fore",9.5]],note:"Right aft, lined to keep out damp and rats: ship's biscuit for months at sea.",source:Vt.mckay},{deck:"orlop",name:"After hanging magazine",x0:-23.5,x1:-21.2,z0:-1.6,z1:1.6,walls:["aft","fore","port",["stbd",1.1]],note:"A small magazine for filled cartridges for the after guns.",source:Vt.mckay},{deck:"orlop",name:"Purser's store",x0:-23.5,x1:-20.2,z0:-6.5,z1:-1.6,walls:[["fore",2.5]],note:"The purser's stores and cabin: clothing, tobacco, soap and candles, sold to the men.",source:Vt.mckay},{deck:"orlop",name:"Marines' clothes store",x0:-20.2,x1:-18.2,z0:-6.5,z1:-1.6,walls:[["fore",2.5]],note:"Store for the uniforms and kit of the 146 Royal Marines aboard.",source:Vt.mckay},{deck:"orlop",name:"Steward's room",x0:-23.5,x1:-21.2,z0:1.6,z1:6.5,walls:[["fore",2.4]],note:"The steward issued provisions from the bread room and stores.",source:Vt.mckay},{deck:"orlop",name:"Surgeon's cabin",x0:-21.2,x1:-18.2,z0:1.6,z1:6.5,walls:[["fore",2.4]],note:"William Beatty, the surgeon, kept his cabin next to the cockpit.",source:`${Vt.mckay} (low-medium confidence)`},{deck:"orlop",name:"Cockpit",x0:-18.2,x1:-11,z0:-1.6,z1:1.6,ly:.9,note:"In battle the surgeon's station. Beatty's journal lists 102 wounded that day; he operated by lantern light below the waterline, safe from shot.",source:`${Vt.hv}; ${Vt.beatty}; National Archives, Beatty's journal`},{deck:"orlop",name:"Midshipmen's berth (where Nelson died)",x0:-17,x1:-11,z0:-6.4,z1:-1.6,walls:["aft","fore",["stbd",3]],lx:-13,lz:-3.6,note:"Nelson was carried to one of the midshipmen's berths on the larboard side, and died here at about 4:30 pm, three hours after he was shot. His last words were recorded by Beatty and the chaplain. A lantern marks the spot; it was moved about 6 m forward after Goodwin's study.",source:`${Vt.beatty}; ${Vt.nmrn}`},{deck:"orlop",name:"Pump room",x0:-4,x1:-1,z0:-1.5,z1:1.5,ly:.9,note:"Around the mainmast, over the well, where the pump chains ran down.",source:Vt.mckay},{deck:"orlop",name:"Cable tiers",x0:.5,x1:12,z0:2.6,z1:6,lx:6.5,lz:4.2,note:"The great hemp anchor cables were coiled down here on both sides when the anchors were up.",source:Vt.mckay},{deck:"orlop",name:"Boatswain's store",x0:14,x1:17.5,z0:1.6,z1:6,walls:["aft",["port",1.8],"fore"],note:"The boatswain's cabin and store: spare rope, blocks and rigging stores.",source:Vt.mckay},{deck:"orlop",name:"Carpenter's workshop",x0:14,x1:17.5,z0:-6,z1:-1.6,walls:["aft",["stbd",1.8],"fore"],note:"The carpenter and his crew plugged shot holes from the carpenter's walk along the hull during the battle.",source:Vt.mckay},{deck:"orlop",name:"Sail room",x0:17.5,x1:20.6,z0:.4,z1:5.4,walls:[["port",1.5],"fore"],note:"Spare sails, kept forward and dry.",source:Vt.mckay},{deck:"orlop",name:"Rope and block room",x0:17.5,x1:20.6,z0:-5.4,z1:-.4,walls:[["stbd",1.5],"fore"],note:"Spare cordage and blocks.",source:Vt.mckay},{deck:"orlop",name:"Fore hanging magazine",x0:20.6,x1:23.6,z0:-1.8,z1:1.8,walls:[["aft",1.8],"fore","port","stbd"],note:"Filled cartridges ready for the forward guns, with ladders down to the grand magazine. The light-room entry was above the foremast step.",source:Vt.mckay},{deck:"hold",name:"After hold",x0:-20,x1:-4.5,z0:-4,z1:4,lx:-10,ly:1.4,note:"Seven compartments, among them the after powder room and the flour store.",source:`${Vt.mckay} (low-medium confidence)`},{deck:"hold",name:"Well and shot lockers",obj:!0,x0:-4.5,x1:-.5,z0:-1.8,z1:1.8,walls:["aft","fore","port","stbd"],note:"Around the foot of the mainmast: the well, where the pumps drew from, with the shot lockers forward and aft of it.",source:`${Vt.mckay}; Longridge`},{deck:"hold",name:"Main hold",x0:-.5,x1:15,z0:-4,z1:4,lx:7,ly:1.4,note:"Water casks bedded on iron and shingle ballast: enough fresh water for several months, with beer, salt beef and pork.",source:Vt.mckay},{deck:"hold",name:"Filling room",x0:15,x1:18,z0:-3,z1:3,walls:[["aft",3],["fore",3]],note:"Where powder was made up into cartridges, lit only from the light room through glass.",source:`${Vt.mckay}; ${Vt.wp}`},{deck:"hold",name:"Grand magazine",x0:18,x1:22.1,z0:-3,z1:3,walls:["fore"],note:"Forward, copper-lined, below the waterline. It held the ship's main stock of gunpowder; men wore felt slippers and nothing iron was allowed inside. The layout changed after 1805.",source:`${Vt.mckay}; ${Vt.wp}`}];var pi=.36,wh=.5,Mh=(n,t,e)=>{let i=Tt(t,ct(n,t)+1)-pi;return Math.max(-i,Math.min(i,e))};function d0(){let n=[];for(let t of ji)for(let e of t.walls||[]){let[i,s]=Array.isArray(e)?e:[e,null],r,o,a=0;if(i==="fore"||i==="aft"){let l=i==="fore"?t.x1:t.x0;r={x:l,z:Mh(t.deck,l,t.z0)},o={x:l,z:Mh(t.deck,l,t.z1)},a=r.z-t.z0}else{let l=i==="stbd"?t.z1:t.z0;r={x:t.x0,z:Mh(t.deck,t.x0,l)},o={x:t.x1,z:Mh(t.deck,t.x1,l)}}n.push({deck:t.deck,a:r,b:o,door:s==null?null:s-a})}return n}var tM={hold:Zt.orlop,orlop:Zt.lower,lower:Zt.middle,middle:Zt.upper,upper:Zt.qd,qd:Zt.poop},Sh=.15,wn={uRoomK:{value:0},uRoomLo:{value:new A},uRoomHi:{value:new A},uRoomDeck:{value:new ot},uRoomSide:{value:new ot},uRoomLit:{value:0},uRoomDither:{value:0}},Jr={value:new _e(0,1,0,0)},cf={value:new _e(0,1,0,0)},Th=`
uniform float uRoomK, uRoomLit, uRoomDither; uniform vec3 uRoomLo, uRoomHi; uniform vec2 uRoomDeck, uRoomSide; uniform vec4 uRoomEye;
vec3 roomSpace(vec3 p) { return vec3(p.x, p.y - uRoomDeck.x - uRoomDeck.y * p.x, p.z); }
// Does the line of sight, carried on past q, enter the room? A low sill of the near walls is left.
bool roomBehind(vec3 q, float grow) {
  vec3 lo = uRoomLo + vec3(0.0, 0.35, 0.0), mid = (lo + uRoomHi) * 0.5, h = (uRoomHi - lo) * 0.5 * uRoomK + grow;
  vec3 d = (uRoomEye.w > 0.5 ? q - uRoomEye.xyz : -uRoomEye.xyz) + 1e-5;
  vec3 a = (mid - h - q) / d, b = (mid + h - q) / d, n = min(a, b), f = max(a, b);
  return min(f.x, min(f.y, f.z)) > max(0.0, max(n.x, max(n.y, n.z)));
}
bool roomHolds(vec3 q, float head) {
  if (any(lessThan(q, uRoomLo)) || any(greaterThan(q, uRoomHi + vec3(0.0, head, 0.0)))) return false;
  float toEye = uRoomEye.w > 0.5 ? uRoomEye.z - q.z : uRoomEye.z;
  return !(q.z * toEye > 0.0 && abs(q.z) > uRoomSide.x + uRoomSide.y * q.x); // the ship's side curves into the box
}
// 0 leave it, 1 in the way, 2 the edge of the opening.
int roomCut(vec3 p, float head) {
  if (uRoomK < 0.01) return 0;
  vec3 q = roomSpace(p);
  if (roomHolds(q, head)) return 0;
  return roomBehind(q, 0.0) ? 1 : roomBehind(q, 0.07) ? 2 : 0;
}`,lf=(n,t)=>{let e=n==="hold"?Fi:ct(n,t);return Math.min(Tt(t,e+.5),Tt(t,e+1.7))-pi};function Eh(n,t,e,i,s){let r=n==="hold"?Fi+1:ct(n,0)+1;t=Math.max(t,oi(r)+.3)+Sh,e=Math.min(e,Ti(r)-.5)-Sh;let o=(t+e)/2,a=n==="hold",l=a?0:(Ce(e)-Ce(t))/(e-t),c=a?Fi:ct(n,o)-l*o,d=lf(n,t),f=lf(n,e),m=(f-d)/(e-t),p=Math.max(d,f,lf(n,o)),g=n==="poop"?2.1:tM[n]-.52+Ce(o)-(c+l*o);return{level:n,lit:1,deck:new ot(c,l),side:new ot(d-m*t-.05,m),lo:new A(t,-.02,Math.max(i+Sh,-p)),hi:new A(e,g,Math.min(s-Sh,p))}}function Ah(n){let{x0:t,x1:e,z0:i,z1:s}=n;if(n.out){let r=Eh(n.deck,t-.6,e+.4,-9,9),o=d=>Tt(d,ct(n.deck,d)+1),a=(t+e)/2,l=(o(e)-o(t))/(e-t),c=[o(t-.6)-.05,o(a)+$i.out+.1];return r.lo.z=n.out>0?c[0]:-c[1],r.hi.z=n.out>0?c[1]:-c[0],r.side.set(o(a)-l*a+$i.out*.72,l),r}if(!n.walls){let r=(t+e)/2,o=(i+s)/2,a=Math.max(3.5,(e-t)/2),l=Math.max(3.5,(s-i)/2);t=r-a,e=r+a,i=o-l,s=o+l}return Eh(n.deck,t,e,i,s)}function Qr(n,t){let e=document.createElement("canvas");return e.width=n,e.height=t,e}function mi(n=1){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function to(n,{srgb:t=!0,repeat:e=!1,aniso:i=8}={}){let s=new xi(n);return t&&(s.colorSpace=qe),e&&(s.wrapS=s.wrapT=ii),s.anisotropy=i,s.needsUpdate=!0,s}var vi={black:"#2a2d30",ochre:"#cfa65a",red:"#a88a52",deck:"#b49c76",canvas:"#e8dfc8",copper:"#a8603a",gold:"#d4a640"};function m0(){let e=Qr(4096,1024),i=e.getContext("2d"),s=mi(7),r=4096/($r-Qn),o=1024/(ts-As),a=p=>(p-Qn)*r,l=p=>(ts-p)*o;i.fillStyle="rgb(128,128,128)",i.fillRect(0,0,4096,1024);let c=(p,g,x,h,u,v)=>{let _=(s()-.5)*.25,M=p;for(let w=0;w<14;w++){let S=w/14,b=g+h*S,E=h/14+.6,R=x*(.55+.7*S);M+=(s()-.5)*x*.22+_*x*.2;let I=i.createLinearGradient(M-R,0,M+R,0),L=v*(1-S)**1.3;I.addColorStop(0,`rgba(${u},0)`),I.addColorStop(.35+s()*.3,`rgba(${u},${L})`),I.addColorStop(1,`rgba(${u},0)`),i.fillStyle=I,i.fillRect(M-R,b,R*2,E)}},d="46,34,22",f="92,44,18",m="176,176,168";for(let p of di()){let g=p.tier,x=a(p.x-g.w/2),h=g.w*r,u=l(p.y-Ce(p.x)-g.h/2);for(let v=0;v<9;v++)c(x+s()*h,u,2+s()*7,(.25+s()*s()*1.9)*o,d,.25+s()*.4);for(let v of[.22,.78])s()<.75&&c(x+h*v,u-g.h*o,2+s()*3,(.9+s()*1.1)*o,f,.3+s()*.35)}for(let p of["lower","middle","upper"])for(let g=-24;g<24;g+=4.6){let x=a(g+(p==="middle"?1.5:0)),h=l(Zt[p]-.05);for(let u=0;u<4;u++)c(x+(s()-.5)*8,h,4+s()*7,(.8+s()*1.4)*o,u?d:f,.4+s()*.25);i.fillStyle="rgb(150,152,154)",i.beginPath(),i.ellipse(x,h,6.5,4.4,0,0,7),i.fill(),i.fillStyle="rgb(6,5,4)",i.beginPath(),i.ellipse(x,h,4,2.8,0,0,7),i.fill()}for(let p=0;p<700;p++)c(s()*4096,l(8.4-s()*8),1.5+s()*6,(.3+s()*1.4)*o,s()<.65?d:m,.05+s()*.16);return to(e,{srgb:!1,aniso:16})}function g0(){let e=Qr(4096,1024),i=e.getContext("2d"),s=4096/($r-Qn),r=1024/(ts-As),o=c=>(c-Qn)*s,a=c=>(ts-c)*r,l=(c,d,f)=>{i.fillStyle=f,i.fillRect(0,a(d),4096,a(c)-a(d))};l(As,Zt.orlop,"#7a6549"),l(Zt.orlop,Zt.lower,"#d8d0bd"),l(Zt.lower,ts,"#c9a965");for(let c of["orlop","lower","middle","upper","qd"])i.fillStyle="rgba(60,40,20,0.55)",i.fillRect(0,a(Zt[c]+.3),4096,.3*r),i.fillRect(0,a(Zt[c]-.25),4096,.25*r);for(let c of di()){let d=c.tier,f=c.y-Ce(c.x),m=o(c.x-d.w/2),p=a(f+d.h/2);i.fillStyle="#9c7f48",i.fillRect(m,p,d.w*s,d.h*r),i.fillStyle="#120b06",i.fillRect(m+.08*s,p+.08*r,(d.w-.16)*s,(d.h-.16)*r)}return to(e,{aniso:16})}var eM=-2.4,f0=13.6;function x0(n){let i=Qr(2048,2048),s=i.getContext("2d"),r=c=>(f0-c)/(f0-eM)*2048,o=Ce(-28.5);s.fillStyle=vi.black,s.fillRect(0,0,2048,2048),s.fillStyle=vi.copper,s.fillRect(0,r(es),2048,2048);let a=c=>Zt[c]+o;s.fillStyle=vi.ochre,s.fillRect(0,r(a("middle")-.1),2048,.25/16*2048),s.font=`bold ${.55/16*2048}px Georgia, serif`,s.textAlign="center",s.textBaseline="middle",s.fillStyle=vi.gold,s.fillText("V I C T O R Y",2048/2,r(a("middle")-.75));for(let{lo:c,hi:d}of ph){let f=n((c+d)/2),m=p=>(p/(2*f)+.5)*2048;s.fillStyle=vi.ochre,s.fillRect(0,r(d+.4),2048,r(c-.45)-r(d+.4)),s.fillStyle="rgba(0,0,0,0.5)";for(let p=-f;p<f;p+=.22)s.fillRect(m(p),r(c-.08),3,r(c-.38)-r(c-.08))}let l=a("poop")+.3;return s.fillStyle=vi.ochre,s.fillRect(0,0,2048,r(l)),to(i,{aniso:16})}function p0(n,t,e,i,s){n.fillStyle="#1f2f6b",n.fillRect(t,e,i,s);let r=(o,a)=>{n.strokeStyle=a,n.lineWidth=o,n.beginPath(),n.moveTo(t,e),n.lineTo(t+i,e+s),n.moveTo(t+i,e),n.lineTo(t,e+s),n.stroke()};n.save(),n.beginPath(),n.rect(t,e,i,s),n.clip(),r(s*.2,"#fff"),r(s*.07,"#c8202f"),n.restore(),n.fillStyle="#fff",n.fillRect(t+i/2-s*.17,e,s*.34,s),n.fillRect(t,e+s/2-s*.17,i,s*.34),n.fillStyle="#c8202f",n.fillRect(t+i/2-s*.1,e,s*.2,s),n.fillRect(t,e+s/2-s*.1,i,s*.2)}function v0(n){let i=Qr(512,256),s=i.getContext("2d");return n==="union"?p0(s,0,0,512,256):n==="pennant"?(s.fillStyle="#fff",s.fillRect(0,0,512,256),s.fillStyle="#c8202f",s.fillRect(0,0,40,256),s.fillRect(0,256/2-18,40,36)):(s.fillStyle="#f4f2ec",s.fillRect(0,0,512,256),s.fillStyle="#c8202f",s.fillRect(512/2-20,0,40,256),s.fillRect(0,256/2-20,512,40),n==="ensign"&&p0(s,0,0,512/2-20,256/2-20)),to(i)}function hf(){let t=Qr(128,128),e=t.getContext("2d"),i=mi(17);for(let s=0;s<18;s++){let r=64+(i()-.5)*128*.35,o=128/2+(i()-.5)*128*.35,a=128*(.18+i()*.2),l=e.createRadialGradient(r,o,0,r,o,a);l.addColorStop(0,"rgba(255,255,255,0.35)"),l.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=l,e.fillRect(0,0,128,128)}return to(t)}function _0(){let t=new Float32Array(65536),e=mi(23),i=[];for(let l=0;l<40;l++){let c=Math.round((e()-.5)*24),d=Math.round((e()-.5)*24);!c&&!d||i.push([c,d,e()*Math.PI*2,1/Math.hypot(c,d)])}for(let l=0;l<256;l++)for(let c=0;c<256;c++){let d=0;for(let[f,m,p,g]of i)d+=g*Math.sin((f*c+m*l)/256*Math.PI*2+p);t[l*256+c]=d}let s=Qr(256,256),r=s.getContext("2d"),o=r.createImageData(256,256),a=2.2;for(let l=0;l<256;l++)for(let c=0;c<256;c++){let d=t[l*256+(c+1)%256]-t[l*256+(c-1+256)%256],f=t[(l+1)%256*256+c]-t[(l-1+256)%256*256+c],m=-d*a,p=-f*a,g=1,x=Math.hypot(m,p,g);m/=x,p/=x,g/=x;let h=(l*256+c)*4;o.data[h]=(m*.5+.5)*255,o.data[h+1]=(p*.5+.5)*255,o.data[h+2]=(g*.5+.5)*255,o.data[h+3]=255}return r.putImageData(o,0,0),to(s,{srgb:!1,repeat:!0})}function y0(){let n=document.createElement("canvas");n.width=512,n.height=600;let t=n.getContext("2d"),e="#e2b33c",i="#b8202a",s="#1f3c8c",r=(c,d,f,m,p)=>{t.save(),t.translate(c,d),t.scale(f,f),m&&t.rotate(-.9),t.fillStyle=p,t.beginPath(),t.ellipse(0,0,.42,.17,0,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(-.45,-.12,.15,0,Math.PI*2),t.fill(),t.beginPath(),t.moveTo(-.6,-.12),t.lineTo(-.72,-.05),t.lineTo(-.58,-.02),t.fill(),t.lineWidth=.07,t.strokeStyle=p,t.lineCap="round";for(let[g,x]of[[-.28,-.4],[-.15,-.05],[.2,.12],[.32,.45]])t.beginPath(),t.moveTo(g,.08),t.lineTo(x,m?.42:.38),t.stroke();t.beginPath(),t.moveTo(.4,-.05),t.quadraticCurveTo(.75,-.2,.62,-.5),t.stroke(),t.beginPath(),t.arc(.6,-.52,.06,0,Math.PI*2),t.fill(),t.restore()},o=256,a=300;for(let[c,d]of[[0,0],[o,a]]){t.fillStyle=i,t.fillRect(c,d,o,a);for(let f=0;f<3;f++)r(c+o/2,d+60+f*85,120,!1,e)}t.fillStyle=e,t.fillRect(o,0,o,a),t.strokeStyle=i,t.lineWidth=5,t.strokeRect(o+18,18,o-36,a-36),t.strokeRect(o+30,30,o-60,a-60),r(o+o/2,a/2+10,170,!0,i),t.fillStyle=s,t.fillRect(0,a,o,a),t.strokeStyle=e,t.lineWidth=12,t.lineCap="round",t.beginPath(),t.moveTo(80,a+240),t.lineTo(80,a+70),t.quadraticCurveTo(150,a+40,190,a+90),t.lineTo(80,a+240),t.stroke(),t.lineWidth=3;for(let c=1;c<6;c++)t.beginPath(),t.moveTo(80+c*17,a+70+c*5),t.lineTo(80+c*17,a+240-c*25),t.stroke();t.fillStyle=i,t.beginPath(),t.moveTo(206,250),t.lineTo(306,250),t.lineTo(306,320),t.quadraticCurveTo(256,370,206,320),t.closePath(),t.fill(),t.fillStyle="#f0ece0",t.beginPath(),t.ellipse(256,300,26,12,-.3,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(234,282,8,14,.5,0,Math.PI*2),t.fill(),t.fillStyle=e,t.fillRect(226,232,60,14),t.strokeStyle="#d4a640",t.lineWidth=24,t.strokeRect(0,0,512,600);let l=new xi(n);return l.colorSpace=qe,l.anisotropy=8,l}function b0(){let n=Ce(-25),t=Zt.middle+n+.15,e=Zt.qd+n-.1,i=t-2.6,s=e+.9,r=document.createElement("canvas");r.width=512,r.height=512;let o=r.getContext("2d"),a=d=>(s-d)/(s-i)*512;o.fillStyle=vi.ochre,o.fillRect(0,0,512,512),o.fillStyle=vi.black,o.fillRect(0,a(t-.3),512,a(i)-a(t-.3)),o.strokeStyle="rgba(70, 48, 18, 0.55)",o.lineWidth=1.6;let l=9;for(let d=a(e+.08),f=0;d>0;d-=l,f++)for(let m=f%2*8-8;m<520;m+=16)o.beginPath(),o.arc(m,d-l,8,0,Math.PI),o.stroke();let c=new xi(r);return c.colorSpace=qe,c}var S0=9.81,df=[[1,.35,64,.55,.5],[.75,-.65,37,.32,.55],[.25,1,19,.16,.6],[-.55,.8,11,.08,.6],[.9,-.2,7,.045,.5]],Ph=df.length;df.push([1,0,130,1,0]);var on=df.map(([n,t,e,i,s],r)=>{let o=Math.hypot(n,t),a=2*Math.PI/e;return{dx:n/o,dz:t/o,k:a,A:i,Q:r<Ph?s/(a*i*Ph):.5,c:Math.sqrt(S0/a)}}),iM=50,nM=13,sM=9.5,M0=.16,Rh=n=>Math.abs(n)<.001?1:Math.sin(n)/n,w0=n=>Math.abs(n)<.01?1:3*(Math.sin(n)-n*Math.cos(n))/(n*n*n),$s=64,Ih=-30,E0=30,Ch=[-1.2,0,1.2],uf=Ch.map(n=>Array.from({length:$s},(t,e)=>Tt(Ih+e/($s-1)*(E0-Ih),n))),ff=`
uniform mat4 uShipInv; uniform float uHB0[${$s}], uHB1[${$s}], uHB2[${$s}];
${Th}
bool insideHull(vec3 world) {
  vec3 lp = (uShipInv * vec4(world, 1.0)).xyz;
  if (roomCut(lp, 0.0) == 1) return true; // water before a room opened below the waterline
  float fx = (lp.x - (${Ih.toFixed(1)})) / ${(E0-Ih).toFixed(1)} * ${($s-1).toFixed(1)};
  if (fx <= 0.0 || fx >= ${($s-1).toFixed(1)}) return false;
  int i = int(floor(fx)); float f = fract(fx);
  float a = mix(uHB0[i], uHB0[i + 1], f), b = mix(uHB1[i], uHB1[i + 1], f), c = mix(uHB2[i], uHB2[i + 1], f);
  float t = clamp((lp.y - (${Ch[0].toFixed(1)})) / ${(Ch[2]-Ch[0]).toFixed(1)}, 0.0, 1.0);
  float hb = t < 0.5 ? mix(a, b, t * 2.0) : mix(b, c, t * 2.0 - 1.0);
  return abs(lp.z) < hb - 0.04;
}`;function rM(){return{uShipInv:{value:new ut},...wn,uRoomEye:Jr,uHB0:{value:uf[0]},uHB1:{value:uf[1]},uHB2:{value:uf[2]}}}var eo=on.length,T0=`
uniform vec2 uWaveDir[${eo}]; uniform float uWaveAmp[${eo}], uWavePhase[${eo}];
float seaHeight(vec2 q) {
  float y = 0.0;
${on.map((n,t)=>`  y += uWaveAmp[${t}] * sin(${n.k.toFixed(5)} * dot(uWaveDir[${t}], q) - uWavePhase[${t}]);`).join(`
`)}
  return y;
}`;function oM(){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,256,256);let i=5,s=()=>(i=i*16807%2147483647,i/2147483647);for(let o=0;o<700;o++){let a=s()*256,l=s()*256,c=2+s()*14,d=.15+s()*.35;for(let[f,m]of[[0,0],[256,0],[-256,0],[0,256],[0,-256]]){let p=e.createRadialGradient(a+f,l+m,0,a+f,l+m,c);p.addColorStop(0,`rgba(255,255,255,${d})`),p.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=p,e.fillRect(a+f-c,l+m-c,c*2,c*2)}}let r=new xi(t);return r.wrapS=r.wrapT=ii,r}function aM(n){let t=11,e=()=>(t=t*16807%2147483647,t/2147483647);return Array.from({length:n},(i,s)=>{let r=13*Math.pow(.04230769230769231,(s+e()*.6)/n),o=2*Math.PI/r;return{off:(e()-.5)*2*(.55+.6*s/n),k:o,w:Math.sqrt(S0*o),ph:e()*6.28}})}var Lh=class{constructor(t,e=!1){this.chop=aM(e?9:18);let i=this.chop.length;this.time=0,this.offset=new ot;let s=420,r=4e3,o=new Float32Array(s*s*3),a=new Float32Array(s*s*2),l=u=>Math.sign(u)*Math.pow(Math.abs(u),2.6)*r;for(let u=0;u<s;u++)for(let v=0;v<s;v++){let y=u*s+v,_=l(v/(s-1)*2-1),M=l(u/(s-1)*2-1);o[y*3]=_,o[y*3+1]=0,o[y*3+2]=M,a[y*2]=_/70,a[y*2+1]=M/70}let c=new Uint32Array((s-1)*(s-1)*6),d=0;for(let u=0;u<s-1;u++)for(let v=0;v<s-1;v++){let y=u*s+v,_=y+1,M=y+s,w=M+1;c[d++]=y,c[d++]=M,c[d++]=_,c[d++]=_,c[d++]=M,c[d++]=w}let f=new $t;f.setAttribute("position",new Qt(o,3)),f.setAttribute("uv",new Qt(a,2)),f.setAttribute("normal",new Qt(new Float32Array(s*s*3).fill(0).map((u,v)=>v%3===1?1:0),3)),f.setIndex(new Qt(c,1)),f.boundingSphere=new en(new A,r*1.5);let m=_0(),p=new Re({color:"#062a3a",roughness:.14,metalness:0,envMap:t,envMapIntensity:.4,normalMap:m,normalScale:new ot(.09,.09)});this.uniforms={uTime:{value:0},uOffset:{value:this.offset},uWaveDir:{value:on.map(u=>new ot(u.dx,u.dz))},uWaveAmp:{value:on.map(u=>u.A)},uWavePhase:{value:on.map(()=>0)},uPinch:{value:1},uCaps:{value:0},uFoamTex:{value:oM()},uLight:{value:1},uChop:{value:this.chop.map(()=>new _e)},uSlope:{value:.03},uRain:{value:0},uWindTo:{value:new ot(1,0)},uSunDir:{value:new A(0,1,0)},uSunCol:{value:new wt},...rM()};let g=this.uniforms,x=on.map((u,v)=>`wave(p, uWaveDir[${v}], ${u.k.toFixed(5)}, uWaveAmp[${v}], ${u.Q.toFixed(5)} * uPinch, uWavePhase[${v}], disp, tx, tz);`).join(`
`);p.defines={...p.defines,SKY_BLUE:1},p.onBeforeCompile=u=>{Object.assign(u.uniforms,g),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
uniform vec2 uWaveDir[${eo}]; uniform float uWaveAmp[${eo}], uWavePhase[${eo}], uPinch;
varying float vCrest; varying vec3 vSeaWorld; varying float vSteep;
void wave(vec2 p, vec2 d, float k, float A, float Q, float phase, inout vec3 disp, inout vec3 tx, inout vec3 tz) {
  float f = k * dot(d, p) - phase;
  float s = sin(f), co = cos(f);
  disp += vec3(Q * A * d.x * co, A * s, Q * A * d.y * co);
  tx += vec3(-Q * d.x * d.x * k * A * s, d.x * k * A * co, -Q * d.x * d.y * k * A * s);
  tz += vec3(-Q * d.x * d.y * k * A * s, d.y * k * A * co, -Q * d.y * d.y * k * A * s);
}`).replace("#include <beginnormal_vertex>",`
vec2 p = position.xz;
vec3 disp = vec3(0.0); vec3 tx = vec3(1.0, 0.0, 0.0); vec3 tz = vec3(0.0, 0.0, 1.0);
float fade = 1.0 - smoothstep(600.0, 2500.0, length(position.xz));
${x}
disp *= fade;
vec3 objectNormal = normalize(mix(vec3(0.0, 1.0, 0.0), cross(tz, tx), fade));
vCrest = disp.y;
// How sharply the Gerstner waves pinch at this point (the Jacobian of the horizontal motion).
vSteep = 1.0 - (tx.x * tz.z - tx.z * tz.x);
#ifdef USE_TANGENT
vec3 objectTangent = vec3(tangent.xyz);
#endif`).replace("#include <begin_vertex>",`vec3 transformed = position + disp;
vSeaWorld = transformed;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying float vCrest; varying vec3 vSeaWorld; varying float vSteep;
uniform vec4 uChop[${i}]; uniform float uSlope, uRain; uniform vec2 uWindTo; uniform vec3 uSunDir, uSunCol;
uniform float uCaps, uTime, uLight; uniform vec2 uOffset; uniform sampler2D uFoamTex;
${ff}`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if (insideHull(vSeaWorld)) discard;`).replace("#include <color_fragment>",`#include <color_fragment>
float crest = smoothstep(0.95, 1.6, vCrest);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.05, 0.2, 0.24), smoothstep(-0.8, 1.4, vCrest) * 0.22);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.75, 0.8, 0.8), crest * 0.18);
// Whitecaps: broken foam on the steepest crests, breaking up as it drifts.
vec2 along = vec2(dot(vSeaWorld.xz + uOffset, uWindTo), dot(vSeaWorld.xz + uOffset, vec2(-uWindTo.y, uWindTo.x)));
vec2 fp = along / vec2(5.5, 4.0);
float lace = texture2D(uFoamTex, fp * 4.3 + uTime * 0.02).r, n = texture2D(uFoamTex, fp).r * 0.5 + texture2D(uFoamTex, fp * 2.3 - uTime * 0.013).r * 0.3 + lace * 0.2;
// The pinch of the waves only reaches about 0.45, so caps start well below that in a strong wind.
float capMask = smoothstep(0.5 - 0.45 * uCaps, 0.78 - 0.42 * uCaps, vSteep + vCrest * 0.2);
float cap = smoothstep(0.7 - 0.42 * capMask, 0.88 - 0.4 * capMask, n * 0.75 + lace * 0.3) * smoothstep(0.02, 0.3, capMask) * (0.35 + 0.75 * lace) * (0.4 + 0.6 * uCaps) * step(0.01, uCaps);
// In a gale the foam is blown out in long streaks down the wind.
cap += smoothstep(0.55, 1.0, uCaps) * smoothstep(0.55, 0.9, texture2D(uFoamTex, along / vec2(60.0, 4.5)).r * 0.7 + lace * 0.35) * 0.28;
cap *= 1.0 - smoothstep(500.0, 1500.0, length(vSeaWorld.xz));
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.92) * uLight, clamp(cap * 1.4, 0.0, 0.9));`)};let h=p.onBeforeCompile;p.onBeforeCompile=(u,v)=>{h(u,v),u.fragmentShader=u.fragmentShader.replace("#include <emissivemap_fragment>",`
{ vec3 ray = normalize(vSeaWorld - cameraPosition); float into = max(0.0, dot(normalize(ray.xz + 1e-4), normalize(uSunDir.xz + 1e-4)));
  float thin = smoothstep(-0.2, 1.8, vCrest) * (0.35 + 0.65 * smoothstep(0.05, 0.4, vSteep));
  totalEmissiveRadiance += uSunCol * vec3(0.012, 0.075, 0.062) * thin * (0.3 + 0.9 * into * into) * (1.0 - smoothstep(200.0, 900.0, length(vSeaWorld.xz))) * (1.0 - clamp(cap, 0.0, 1.0)); }`),u.fragmentShader=u.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{ vec2 w = vSeaWorld.xz + uOffset, q = vSeaWorld.xz;
  float far = length(vViewPosition), px = max(length(dFdx(q)), length(dFdy(q)));
  // Catspaws and gusts: rough here, smooth there; and a little wander, so that no crest runs ruler-straight.
  float gust = texture2D(uFoamTex, w / 97.0 + uTime * 0.003).r, calm = 0.45 + 0.75 * gust + 0.35 * texture2D(uFoamTex, w / 23.0).r;
  q += 0.8 * vec2(sin(w.y * 0.19 + 0.7 * sin(w.x * 0.07)), sin(w.x * 0.17 + 0.8 * sin(w.y * 0.09)));
  vec2 s = vec2(0.0); float lost = 0.0;
  for (int i = 0; i < ${i}; i++) {
    vec4 c = uChop[i]; float k = length(c.xy), seen = 1.0 - smoothstep(0.7, 2.4, px * k);
    float f = dot(c.xy, q) - c.z, sf = sin(f);
    // Crests narrower than the troughs.
    s += c.xy / k * c.w * cos(f) * (0.75 + 0.5 * sf) * seen; lost += c.w * c.w * 0.5 * (1.0 - seen * seen);
  }
  s *= calm;
  // Ripples between those, down to a hand's breadth.
  const mat2 B = mat2(0.45, -0.89, 0.89, 0.45);
  s += ((texture2D(normalMap, B * w / 3.1 + uTime * vec2(0.031, -0.022)).xy - 0.5) * B + (texture2D(normalMap, w.yx / 1.7 + uTime * vec2(-0.05, 0.037)).yx - 0.5) * 0.7) * (0.1 + uSlope * 0.5 + uRain * 0.12) * calm * smoothstep(70.0, 8.0, far);
  vec3 V = normalize(cameraPosition - vSeaWorld);
  if (isOrthographic) V = normalize(vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]));
  // Far off, only the faces turned toward you are seen; what is too small to draw makes it rougher.
  s -= normalize(V.xz + 1e-5) * sqrt(lost) * 0.9 * (1.0 - V.y);
  normal = normalize(normal + mat3(viewMatrix) * vec3(-s.x, 0.0, -s.y));
  roughnessFactor = clamp(sqrt(sqrt(pow(roughnessFactor, 4.0) + 2.0 * lost * calm + 0.012 * uRain)) + 0.4 * clamp(cap, 0.0, 1.0), 0.08, 1.0); }`)},this.normalMap=m,this.mesh=new Bt(f,p),this.mesh.receiveShadow=!1,this.mesh.frustumCulled=!1,this.mesh.name="sea",this.mesh.userData.noAO=!0,this.deep=new Bt(new Xi(1600,1600).rotateX(-Math.PI/2),new vn({color:"#0b2f40"})),this.deep.position.y=-14,this.deep.userData.noAO=!0,this.mesh.add(this.deep)}update(t,e){this.time=t,this.uniforms.uTime.value=t,this.offset.set(e,0),this.normalMap.offset.set((e/70+t*.004)%1,t*.003%1)}setState({windTo:t,scale:e,swellTo:i,swell:s,wind:r=5}){this.uniforms.uWindTo.value.set(Math.cos(t),Math.sin(t)),this.uniforms.uSlope.value=Math.sqrt(.003+.00512*r),this.chopTo=t;let o=this.uniforms,a=Math.atan2(on[0].dz,on[0].dx);on.forEach((l,c)=>{let d=c<Ph?Math.atan2(l.dz,l.dx)+t-a:i;o.uWaveDir.value[c].set(Math.cos(d),Math.sin(d)),o.uWaveAmp.value[c]=c<Ph?l.A*e:s}),o.uPinch.value=Math.min(1,1.25/e)}advance(t,e){let i=t-(this.lastT??0),s=e-(this.lastRun??0),r=this.uniforms;this.lastT=t,this.lastRun=e;let o=r.uSlope.value*Math.sqrt(1.3/this.chop.length);this.chop.forEach((a,l)=>{let c=(this.chopTo??0)+a.off,d=Math.cos(c),f=Math.sin(c);a.ph=(a.ph+a.w*i-a.k*d*s)%(2*Math.PI),r.uChop.value[l].set(d*a.k,f*a.k,a.ph,o)}),on.forEach((a,l)=>{r.uWavePhase.value[l]=(r.uWavePhase.value[l]+a.k*(a.c*i-r.uWaveDir.value[l].x*s))%(2*Math.PI)})}motion(t){let e=this.uniforms,i=2*Math.PI/sM,s={heave:0,pitch:0,roll:0};return on.forEach((r,o)=>{let a=e.uWaveDir.value[o],l=e.uWaveAmp.value[o],c=e.uWavePhase.value[o],d=r.k*a.x*iM/2,f=r.k*a.y*nM/2,m=Rh(d)*Rh(f);s.heave+=-l*m*Math.sin(c),s.pitch+=l*r.k*a.x*w0(d)*Rh(f)*Math.cos(c);let p=r.k*(r.c-a.x*t),g=Math.abs(p)/i,x=1/Math.hypot(1-g*g,2*M0*g),h=Math.atan2(2*M0*g,1-g*g)*Math.sign(p);s.roll+=l*r.k*a.y*Rh(d)*w0(f)*x*Math.cos(c-h)}),s}setLight(t,e){this.uniforms.uSunDir.value.copy(t.position).normalize(),this.uniforms.uSunCol.value.copy(t.color).multiplyScalar(t.intensity*e)}setCaps(t){this.uniforms.uCaps.value=Math.max(0,Math.min(1,(t-.35)/.6))}heightAt(t,e){let i=this.uniforms,s=0;return on.forEach((r,o)=>{let a=i.uWaveDir.value[o];s+=i.uWaveAmp.value[o]*Math.sin(r.k*(a.x*t+a.y*e)-i.uWavePhase.value[o])}),s}};var Li=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},lM=new sn(-1,1,1,-1,0,1),pf=class extends $t{constructor(){super(),this.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ne([0,2,0,0,2,0],2))}},cM=new pf,an=class{constructor(t){this._mesh=new Bt(cM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,lM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Fn={value:null},Ia=[[1.6,.4],[1.2,.6],[.1,.1],[1/3,1/6],[.5,.5],[.6,.6],[.9,.9]],hM=`
precision highp float; precision highp int;
in vec2 vUv; out vec4 outColor;
uint pcg(uint v) { uint s = v * 747796405u + 2891336453u, w = ((s >> ((s >> 28u) + 4u)) ^ s) * 277803737u; return (w >> 22u) ^ w; }
float h1(ivec2 p, int k) { return float(pcg(uint(p.x) + pcg(uint(p.y) + pcg(uint(k)))) >> 8u) / 16777216.0; }
ivec2 wrap(ivec2 p, ivec2 n) { return ((p % n) + n) % n; }
vec2 turned(float a) { return vec2(cos(a * 6.2831853), sin(a * 6.2831853)); }
// Tiling gradient noise, n cells to the tile; about -0.7..0.7.
float pn(vec2 uv, vec2 n, int k) {
  vec2 q = uv * n, f = fract(q), u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0); ivec2 i = ivec2(floor(q)), N = ivec2(n);
  #define G(o) dot(turned(h1(wrap(i + o, N), k)), f - vec2(o))
  return mix(mix(G(ivec2(0, 0)), G(ivec2(1, 0)), u.x), mix(G(ivec2(0, 1)), G(ivec2(1, 1)), u.x), u.y);
}
float fbm(vec2 uv, vec2 n, int k, int oct) { float s = 0.0, a = 0.5; for (int i = 0; i < oct; i++) { s += a * pn(uv, n, k + i); n *= 2.0; a *= 0.55; } return s; }
// Tiling cells: distance to the nearest and second nearest centre, and that cell's own number.
vec3 cells(vec2 uv, vec2 n, int k) {
  vec2 q = uv * n; ivec2 i = ivec2(floor(q)), N = ivec2(n); vec3 b = vec3(9.0, 9.0, 0.0);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    ivec2 c = i + ivec2(x, y), w = wrap(c, N); float d = length(vec2(c) + 0.15 + 0.7 * vec2(h1(w, k), h1(w, k + 1)) - q);
    if (d < b.x) b = vec3(d, b.x, h1(w, k + 2)); else if (d < b.y) b.y = d;
  }
  return b;
}
// Height in metres, tone, mask.
vec3 surfaceAt(vec2 uv) {
#if LAYER == 0
  { // sawn oak: growth rings cut slantwise, open pores in the early wood, flecks
    float bend = 2.6 * pn(uv, vec2(1.0, 2.0), 1) + 1.1 * pn(uv, vec2(3.0, 5.0), 2) + 0.16 * pn(uv, vec2(9.0, 24.0), 3);
    float r = fract(uv.y * 17.0 + bend * 2.2), late = smoothstep(0.1, 0.85, r) * (1.0 - smoothstep(0.93, 1.0, r));
    float fibre = pn(uv, vec2(18.0, 220.0), 4) + 0.7 * pn(uv, vec2(40.0, 460.0), 5);
    float pore = smoothstep(0.2, 0.42, pn(uv + vec2(0.0, bend * 0.004), vec2(44.0, 250.0), 6)) * (1.0 - 0.75 * late);
    float fleck = smoothstep(0.34, 0.5, pn(uv, vec2(26.0, 90.0), 7)), wide = fbm(uv, vec2(2.0, 6.0), 8, 3);
    return vec3(0.00010 * late + 0.00007 * fibre - 0.00026 * pore, 0.56 - 0.24 * late + 0.22 * fibre - 0.30 * pore + 0.07 * fleck + 0.35 * wide, 0.5 + 0.4 * pore - 0.3 * late);
  }
#elif LAYER == 1
  { // brushed paint over wood: brush marks, the grain showing through, fine checks
    float brush = pn(uv, vec2(5.0, 120.0), 11) + 0.6 * pn(uv, vec2(12.0, 300.0), 12), grain = pn(uv, vec2(10.0, 60.0), 13);
    float open = smoothstep(0.0, 0.3, fbm(uv, vec2(3.0, 4.0), 14, 2)), check = smoothstep(0.03, 0.0, abs(pn(uv, vec2(7.0, 56.0), 15))) * open * smoothstep(0.0, 0.25, pn(uv, vec2(12.0, 40.0), 16));
    float worn = fbm(uv, vec2(5.0, 16.0), 17, 5);
    return vec3(0.00007 * brush + 0.00012 * grain - 0.00022 * check, 0.5 + 0.10 * brush + 0.10 * grain - 0.35 * check + 0.40 * fbm(uv, vec2(3.0, 3.0), 18, 4), clamp(0.5 + worn * 1.3, 0.0, 1.0));
  }
#elif LAYER == 2
  { // plain weave, no two yarns alike
    vec2 q = uv * 84.0 + 0.35 * vec2(pn(uv, vec2(9.0, 5.0), 21), pn(uv, vec2(5.0, 9.0), 22)); ivec2 c = wrap(ivec2(floor(q)), ivec2(84)); vec2 f = fract(q) - 0.5;
    bool over = ((c.x + c.y) & 1) == 0;
    float a = sqrt(max(0.0, 1.0 - pow(abs(f.x) * 2.1, 2.0))) * (0.72 + (over ? 0.28 : -0.28) * cos(f.y * 3.1416)), b = sqrt(max(0.0, 1.0 - pow(abs(f.y) * 2.1, 2.0))) * (0.72 + (over ? -0.28 : 0.28) * cos(f.x * 3.1416));
    float h = max(a, b), yarn = a > b ? h1(ivec2(c.x, 7), 23) : h1(ivec2(c.y, 9), 24), fuzz = pn(uv, vec2(260.0), 25);
    return vec3(0.00022 * h, 0.12 + 0.46 * h + 0.22 * (yarn - 0.5) + 0.16 * fuzz, 1.0 - h);
  }
#elif LAYER == 3
  { // three strands, each of many yarns, with loose fibres
    float s = fract(uv.x * 8.0 + uv.y * 4.0), strand = sqrt(max(0.0, sin(s * 3.14159))), y = abs(sin(3.14159 * (uv.x * 24.0 - uv.y * 28.0) + s * 2.0)), fuzz = pn(uv, vec2(120.0, 60.0), 31) + 0.6 * pn(uv, vec2(250.0, 125.0), 32);
    return vec3(0.0030 * strand + 0.00035 * y * strand + 0.0002 * fuzz, 0.12 + 0.44 * strand + 0.16 * y + 0.22 * fuzz + 0.2 * pn(uv, vec2(5.0), 33), 1.0 - strand);
  }
#elif LAYER == 4
  { // worked metal: hammered, pitted and scratched
    float beat = pn(uv, vec2(9.0), 41), pit = smoothstep(0.24, 0.5, pn(uv, vec2(70.0), 42)) + 0.6 * smoothstep(0.25, 0.5, pn(uv, vec2(170.0), 43));
    float scratch = smoothstep(0.02, 0.0, abs(pn(uv, vec2(3.0, 70.0), 44))) * smoothstep(0.1, 0.35, pn(uv, vec2(5.0, 30.0), 45)) + smoothstep(0.02, 0.0, abs(pn(uv, vec2(60.0, 4.0), 46))) * smoothstep(0.15, 0.4, pn(uv, vec2(24.0, 6.0), 47));
    float bloom = fbm(uv, vec2(5.0), 48, 6);
    return vec3(0.0005 * beat - 0.00014 * pit - 0.00005 * scratch, 0.5 + 0.75 * bloom - 0.16 * pit + 0.12 * scratch, clamp(0.5 + 0.9 * bloom + 0.3 * pit - 0.25 * scratch, 0.0, 1.0));
  }
#elif LAYER == 5
  { // mottling with a fine crease between pores
    vec3 c = cells(uv, vec2(110.0), 51); float crease = 1.0 - smoothstep(0.0, 0.28, c.y - c.x), m = fbm(uv, vec2(4.0), 54, 7);
    return vec3(0.00028 * fbm(uv, vec2(24.0), 61, 4) - 0.00009 * crease, 0.5 + 0.95 * m - 0.05 * crease, clamp(0.5 + m, 0.0, 1.0));
  }
#else
  vec3 c = cells(uv, vec2(13.0), 71), d = cells(uv, vec2(31.0), 75); // shingle: stones among smaller stones
  float big = clamp(1.0 - pow(c.x * 1.75, 2.0), 0.0, 1.0) * smoothstep(0.0, 0.16, c.y - c.x), small = clamp(1.0 - pow(d.x * 1.7, 2.0), 0.0, 1.0) * smoothstep(0.0, 0.2, d.y - d.x);
  bool top = c.z > 0.25 && big > 0.02; float h = top ? sqrt(big) : 0.0, g = sqrt(small);
  return vec3(top ? 0.012 + 0.016 * h : 0.007 * g, (top ? 0.24 + 0.34 * c.z + 0.2 * h : 0.06 + 0.3 * d.z * g + 0.14 * g) + 0.25 * fbm(uv, vec2(24.0), 78, 4), top ? c.z : d.z);
#endif
}
void main() { vec3 s = surfaceAt(vUv); outColor = vec4(s.x * 1000.0, s.yz, 1.0); }`,uM=`
precision highp float; precision highp int;
in vec2 vUv; out vec4 outColor;
uniform sampler2D uFrom; uniform vec2 uTile;
void main() {
  ivec2 N = textureSize(uFrom, 0), p = ivec2(gl_FragCoord.xy), dx = ivec2(1, 0), dy = ivec2(0, 1);
  #define H(q) texelFetch(uFrom, ((q) + N) % N, 0).x
  vec2 slope = vec2(H(p + dx) - H(p - dx), H(p + dy) - H(p - dy)) * 0.001 * vec2(N) / (2.0 * uTile);
  outColor = vec4(clamp(slope * 0.5 + 0.5, 0.0, 1.0), clamp(texelFetch(uFrom, p, 0).yz, 0.0, 1.0));
}`;function R0(n,t){n.extensions.get("EXT_color_buffer_float"),n.extensions.get("EXT_color_buffer_half_float");let e=new Uo(t,t,Ia.length,{depthBuffer:!1,generateMipmaps:!0,wrapS:ii,wrapT:ii,minFilter:Ln,magFilter:ni,anisotropy:t>512?8:4}),i=new Me(t,t,{type:Fe,depthBuffer:!1,minFilter:Ue,magFilter:Ue}),s=(l,c)=>new he({glslVersion:Sa,depthTest:!1,depthWrite:!1,toneMapped:!1,fragmentShader:l,vertexShader:"out vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",...c}),r=new an,o=n.getRenderTarget(),a=s(uM,{uniforms:{uFrom:{value:i.texture},uTile:{value:new ot}}});Ia.forEach((l,c)=>{let d=r.material=s(hM,{defines:{LAYER:c}});n.setRenderTarget(i),r.render(n),d.dispose(),r.material=a,a.uniforms.uTile.value.set(...l),e.texture.generateMipmaps=c===Ia.length-1,n.setRenderTarget(e,c),r.render(n)}),n.setRenderTarget(o),r.dispose(),a.dispose(),i.dispose(),Fn.value=e.texture}var A0=n=>n.toFixed(5),is=`
uniform sampler2DArray uDetail;
const vec2 TILE[${Ia.length}] = vec2[](${Ia.map(([n,t])=>`vec2(${A0(1/n)}, ${A0(1/t)})`).join(", ")});
// One layer at a place in metres: slope (xy), tone (z) and mask (w).
vec4 fine(int layer, vec2 m) { vec4 t = texture(uDetail, vec3(m * TILE[layer], float(layer))); return vec4(t.xy * 2.0 - 1.0, t.zw); }
vec4 fineGrad(int layer, vec2 m, vec2 dx, vec2 dy) { vec4 t = textureGrad(uDetail, vec3(m * TILE[layer], float(layer)), dx * TILE[layer], dy * TILE[layer]); return vec4(t.xy * 2.0 - 1.0, t.zw); }
float mottle(vec2 m) { return texture(uDetail, vec3(m, 5.0)).z; }
float hash1(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
// A drawn line as sharp as the eye can take: d from its middle, half its width w, px the size of a pixel.
float ruled(float d, float w, float px) { return clamp((w - d) / px + 0.5, 0.0, 1.0) * min(1.0, 2.0 * w / px); }
// Tilt a normal by a slope given along the surface coordinates m (metres).
vec3 tilted(vec3 n, vec3 at, vec2 slope, vec2 m, float face) {
  vec3 dx = dFdx(at), dy = dFdy(at), r1 = cross(dy, n), r2 = cross(n, dx); float det = dot(dx, r1) * face;
  return normalize(abs(det) * n - sign(det) * (dot(slope, dFdx(m)) * r1 + dot(slope, dFdy(m)) * r2) + n * 1e-12);
}
// Planking laid in strakes of width w, in lengths of about len, the butts shifted from strake to strake.
struct Plank { vec2 id; float seam, butt, side, end, pin; };
Plank planking(vec2 m, float w, float len, float pins) {
  Plank P; float px = length(vec2(dFdx(m.y), dFdy(m.y))) + 1e-6, pxx = length(vec2(dFdx(m.x), dFdy(m.x))) + 1e-6;
  float v = m.y / w, row = floor(v), fy = fract(v), u = m.x / len + hash1(vec2(row, 3.7)) * 7.0, c = floor(u), fx = u - c;
  float j = 0.32 * hash1(vec2(row, c)), j1 = 1.0 + 0.32 * hash1(vec2(row, c + 1.0));
  if (fx < j) { c -= 1.0; j1 = j; j = -9.0; }
  P.id = vec2(row, c); float a = (fx - j) * len, b = (j1 - fx) * len;
  P.side = min(fy, 1.0 - fy) * w; P.end = min(a, b); P.seam = px; P.butt = pxx;
  // Fastenings: a pair in each plank at every frame or beam, and at the butts.
  vec2 q = vec2(mod(m.x + pins * 0.5, pins) - pins * 0.5, (abs(fy - 0.5) - 0.24) * w); if (P.end < 0.16) q.x = P.end - 0.05;
  P.pin = length(q);
  return P;
}`;var Dh=new Map;async function dM(n){let t=atob(n),e=new Uint8Array(t.length);for(let i=0;i<t.length;i++)e[i]=t.charCodeAt(i);return new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}var fM=new Uint16Array(256).map((n,t)=>{let e=t/255;return Math.round((e<=.04045?e/12.92:((e+.055)/1.055)**2.4)*65535)});function pM(n){let t=new DataView(n).getUint32(4,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(n,8,t)));for(let i of e){let s=i.v,r=i.b?3:2,o=new Uint8Array(n,8+t+i.o,s*20+i.i*r),a=new Float32Array(s*3),l=new Float32Array(s*2),c=new Int8Array(s*4),d=new Uint16Array(s*4),f=new Uint8Array(s*4),m=(h,u,v,y,_,M)=>{for(let w=0,S=0,b=2*h*s,E=b+s;w<s;w++)S=S+(o[b+w]|o[E+w]<<8)&65535,u[w*v+y]=_+S/65535*M},p=(h,u)=>{for(let v=0,y=0,_=(10+h)*s;v<s;v++)y=y+o[_+v]&255,u(v,y)};for(let h=0;h<3;h++)m(h,a,3,h,i.lo[h],i.sc[h]);for(let h=0;h<2;h++)m(3+h,l,2,h,i.ul[h],i.us[h]);for(let h=0;h<3;h++)p(h,(u,v)=>{c[u*4+h]=v<<24>>24}),p(3+h,(u,v)=>{d[u*4+h]=fM[v]});for(let h=0;h<4;h++)p(6+h,(u,v)=>{f[u*4+h]=v});let g=i.b?new Uint32Array(i.i):new Uint16Array(i.i);for(let h=0,u=0,v=s*20;h<i.i;h++){let y=u-(o[v+h]|o[v+i.i+h]<<8|(i.b?o[v+2*i.i+h]<<16:0));g[h]=y,y===u&&u++}let x=new $t;x.setAttribute("position",new Qt(a,3)),x.setAttribute("normal",new Qt(c,4,!0)),x.setAttribute("uv",new Qt(l,2)),x.setAttribute("color",new Qt(d,4,!0));for(let h=3;h<d.length;h+=4)d[h]=65535;x.setAttribute("surf",new Qt(f,4,!0)),x.setIndex(new Qt(g,1)),x.computeBoundingBox(),x.computeBoundingSphere(),x.name=i.n,Dh.set(i.n,{geo:x,meta:i})}}async function C0(){let n=window.VICTORY_ASSETS;if(!n)throw new Error('dist/assets.js is missing: run "npm run assets"');for(let t of await Promise.all(Object.values(n).map(dM)))pM(t);window.VICTORY_ASSETS=null;for(let t of window.VICTORY_SOLID||[])Dh.has(t)&&!ln(t).meta.hang&&!ln(t).meta.alive&&(Da(t).userData.closed=!0)}function ln(n){let t=Dh.get(n);if(!t)throw new Error(`No model called ${n}`);return t}var Da=n=>ln(n).geo;var P0=()=>[...Dh.keys()];te.lights_fragment_maps+=`
#ifndef SKY_BLUE
  { vec3 warm = vec3(1.04, 1.0, 0.94);
    #if defined( RE_IndirectDiffuse )
      irradiance = mix(irradiance, dot(irradiance, vec3(0.3, 0.5, 0.2)) * warm, 0.7);
      #if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
        iblIrradiance = mix(iblIrradiance, dot(iblIrradiance, vec3(0.3, 0.5, 0.2)) * warm, 0.7);
      #endif
    #endif
    #if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
      radiance = mix(radiance, dot(radiance, vec3(0.3, 0.5, 0.2)) * warm, 0.85);
    #endif
  }
#endif
`;var La={uSway:{value:new ot},uTime:{value:0}},mf={};function zi(n="still"){if(mf[n])return mf[n];let t=n==="alive"||n==="figure",e=new Re({vertexColors:!0,roughness:1,metalness:1,emissive:"#ffffff",emissiveIntensity:.9});return e.name=`surface-${n}`,e.userData.people=t,e.onBeforeCompile=i=>{i.uniforms.uDetail=Fn,i.uniforms.uSway=La.uSway,i.uniforms.uTime=La.uTime,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 surf; varying vec4 vSurf; varying vec2 vGrain; varying vec3 vOwn; varying float vSeed; uniform vec2 uSway; uniform float uTime;`).replace("#include <color_vertex>",`vColor = color; vSurf = surf; vGrain = uv; vOwn = position; vSeed = 0.5;
#ifdef USE_INSTANCING
${t?"":"vSeed = fract(float(gl_InstanceID) * 0.618034 + 0.5); vGrain += vec2(7.3, 3.1) * vSeed;"} // no two of a kind cut from the same board
#endif
#ifdef USE_INSTANCING_COLOR
if (surf.w > 0.8) vColor.rgb *= instanceColor.rgb;
#endif`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
${n==="hang"?"transformed += transpose(mat3(instanceMatrix)) * vec3(uSway.y, 0.0, uSway.x) * min(0.0, transformed.y);":""}
${n==="alive"?`float ph = instanceMatrix[3].x * 2.7 + instanceMatrix[3].z * 4.1;
transformed.xz += vec2(sin(uTime * 0.8 + ph), cos(uTime * 0.63 + ph * 1.3)) * 0.012 * max(0.0, transformed.y);
transformed.y += sin(uTime * 1.7 + ph) * 0.003 * smoothstep(0.7, 1.3, transformed.y);`:""}
#endif`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vSurf; varying vec2 vGrain; varying vec3 vOwn; varying float vSeed; float gEdge, gMask, gFineness; vec2 gSlope, gAt;
${is}`).replace("#include <color_fragment>",`#include <color_fragment>
{ int id = int(vSurf.z * 5.0 + 0.5); // 1 wood, 2 cloth, 3 rope, 4 metal, stone and skin, 5 painted wood
  bool metal = id == 4 && vSurf.y > 0.2, polished = id == 1 && vSurf.x < 0.46;
  int layer = id == 1 ? 0 : id == 5 ? 1 : id == 2 ? 2 : id == 3 ? 3 : metal ? 4 : 5;
  // Cabinet wood is finer in the grain, and so is hair; blankets and carpets are coarser than linen.
  float k = polished ? 1.8 : id == 2 && vSurf.x > 0.96 ? 0.45 : 1.0;
  ${t?"vec2 scale = id == 1 ? vec2(1.0, 2.6) : vec2(k);":"vec2 scale = vec2(k);"}
  gAt = vGrain * scale;
  vec4 q = id == 0 ? vec4(0.0, 0.0, 0.5, 0.5) : fine(layer, gAt);
  float broad = mottle(vGrain * 0.31 + 0.37), mid = mottle(vGrain * 1.3 + 0.71); // handling, damp, fading
  float a = id == 1 ? (polished ? 0.75 : 1.15) : id == 2 ? 0.55 : id == 3 ? 0.9 : id == 5 ? 0.6 : metal ? 0.7 : ${t?"0.28":"0.6"};
  gSlope = q.xy * (id == 1 ? (polished ? 0.25 : 0.9) : id == 2 ? 0.8 : id == 3 ? 0.8 : id == 4 && !metal ? ${t?"0.45":"1.0"} : 1.0);
  gMask = q.w; gFineness = id == 0 ? 0.0 : metal ? 0.34 : id == 5 ? 0.2 : id == 4 ? 0.2 : 0.22;
  // Edges, found by how fast the surface turns: wood and paint rub pale there, metal rubs bright.
  float turn = length(fwidth(normalize(vNormal))) / max(1e-5, length(fwidth(vOwn)));
  gEdge = smoothstep(38.0, 130.0, turn) * (id == 1 || id == 5 ? 1.0 : id == 4 ? 0.55 : 0.0) * smoothstep(0.012, 0.002, length(fwidth(vOwn)));
  gEdge *= 0.35 + 1.3 * smoothstep(0.35, 0.7, mid);
  vec3 c = diffuseColor.rgb * max(0.0, 1.0 + (q.z - 0.5) * a);
  c *= id == 0 ? 1.0 : id == 5 ? 0.87 + 0.18 * broad + 0.08 * mid : 0.78 + 0.3 * broad + 0.14 * mid;
  ${t?"":`if (id == 1) { c *= 0.9 + 0.2 * vSeed; c = mix(c, dot(c, vec3(0.3, 0.5, 0.2)) * vec3(1.1, 1.0, 0.86), 0.35 * smoothstep(0.45, 0.8, broad)); } // old wood greys
  // Paint wears through to the wood in patches; iron rusts where the blacking has gone; brass dulls.
  if (id == 5) c = mix(c, vec3(0.30, 0.21, 0.13) * (0.5 + q.z), 0.5 * smoothstep(0.98, 1.06, q.w * 0.9 + 0.75 * (mid - 0.5)));
  if (metal) { float lum = dot(c, vec3(0.33)); if (vSurf.x > 0.5) c = mix(c, vec3(0.17, 0.075, 0.035), 0.38 * smoothstep(0.76, 1.0, q.w * 0.6 + mid * 0.6)); else c *= 1.0 - 0.38 * smoothstep(0.5, 0.95, q.w) * step(0.03, lum); }`}
  vec3 bare = id == 5 ? mix(c, vec3(0.36, 0.25, 0.15), 0.45) * 1.25 : c * 1.75 + 0.012;
  diffuseColor.rgb = mix(c, bare, clamp(gEdge, 0.0, 1.0)); }`).replace("#include <roughnessmap_fragment>","float roughnessFactor = clamp(vSurf.x + (gMask - 0.5) * gFineness * 1.6 - gEdge * 0.12, 0.05, 1.0);").replace("#include <metalnessmap_fragment>","float metalnessFactor = vSurf.y;").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal = tilted(normal, -vViewPosition, gSlope, gAt, gl_FrontFacing ? 1.0 : -1.0);`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance *= diffuseColor.rgb * step(0.4, vSurf.w) * step(vSurf.w, 0.6);")},e.customProgramCacheKey=()=>`surface-${n}`,mf[n]=e}var I0=()=>["still","hang","alive","figure"].map(zi);function Ai(n,t,{material:e,colors:i,shadow:s=!0,cull:r=!0}={}){let{geo:o,meta:a}=ln(n),l=new ui(o,e||zi(a.hang?"hang":"still"),t.length);return t.forEach((c,d)=>l.setMatrixAt(d,c)),i&&i.forEach((c,d)=>l.setColorAt(d,c)),l.name=n,l.castShadow=s,l.receiveShadow=!0,l.frustumCulled=r,r&&t.length&&l.computeBoundingSphere(),l}function ke(n,{shadow:t=!0,material:e}={}){let i=new Bt(Da(n),e||zi());return i.name=n,i.castShadow=t,i.receiveShadow=!0,i}var $e=n=>n.toFixed(4),L0=n=>{let t=new wt(n);return`vec3(${$e(t.r)}, ${$e(t.g)}, ${$e(t.b)})`},Nh=`
void painted(inout vec3 c, vec2 m, float w, float s) {
  Plank P = planking(m, w, 6.4, 0.76);
  vec2 dx = dFdx(m), dy = dFdy(m), o = m + vec2(hash1(P.id) * 9.0, hash1(P.id + 5.0) * 3.0);
  vec4 g = fineGrad(1, o, dx, dy), wood = fineGrad(0, o, dx, dy);
  float tone = hash1(P.id + 11.0), broad = mottle(m * 0.13), mid = mottle(m * 0.7 + 0.3);
  float near = smoothstep(0.1, 0.02, P.seam), seam = ruled(P.side, 0.0035, P.seam), butt = ruled(P.end, 0.003, P.butt);
  c *= (0.85 + 0.30 * tone) * (0.62 + 0.76 * g.z) * (0.62 + 0.46 * broad + 0.30 * mid);
  // Paint goes first along the edges and at the butts.
  float edge = exp(-P.side * 70.0) + 0.8 * exp(-P.end * 40.0), chip = smoothstep(1.0, 1.08, g.w * 0.9 + 0.26 * edge * s + 0.7 * (mid - 0.5));
  c = mix(c, vec3(0.30, 0.22, 0.15) * (0.4 + 1.2 * wood.z), 0.6 * chip);
  c *= 1.0 - s * (0.72 * seam + 0.6 * butt) - 0.10 * s * exp(-P.side * 90.0);
  float pin = P.pin; c *= 1.0 - 0.22 * s * near * (smoothstep(0.016, 0.011, pin) - 0.6 * smoothstep(0.010, 0.006, pin));
  gFine = g.z; gAt = m; gRough = 0.62 + 0.3 * (g.w - 0.5) + 0.25 * chip + 0.12 * (broad - 0.5);
  gSlope = mix(g.xy, wood.xy * 1.3, chip) * 0.9;
  float up = fract(m.y / w) - 0.5; // the edges of the plank fall away into the seam
  gSlope.y -= s * sign(up) * 0.55 * exp(-P.side * 130.0) * near;
}`,D0=`
// Sheathing in plates 4 ft by 14 in, lapped, nailed, and turned by the sea.
void coppered(inout vec3 c, vec2 m) {
  float row = floor(m.y / 0.36), fy = fract(m.y / 0.36), u = m.x / 1.22 + 0.5 * mod(row, 2.0), col = floor(u), fx = fract(u);
  vec2 id = vec2(col, row), q = vec2(fx * 1.22, fy * 0.36); float px = length(fwidth(m)) * 0.7 + 1e-6;
  float t = hash1(id + 3.0), t2 = hash1(id + 17.0);
  vec4 g = fine(4, m + id * 0.37); float broad = mottle(m * 0.21 + 0.1), mid = mottle(vec2(m.x * 1.4, m.y * 0.35) + t * 0.3), spot = mottle(m * 2.3);
  vec3 bright = vec3(0.50, 0.215, 0.115), brown = vec3(0.215, 0.105, 0.065), green = vec3(0.17, 0.30, 0.235);
  c = mix(bright, brown, clamp(0.35 + 0.35 * t + 1.6 * (broad - 0.5) + 0.8 * (g.w - 0.5), 0.0, 1.0)) * (0.82 + 0.36 * g.z);
  float air = smoothstep(-1.0, ${$e(es)}, m.y); // verdigris where air and water take turns
  float turned = smoothstep(0.52, 0.86, mid * 0.75 + spot * 0.3 + 0.16 * air + 0.10 * (t2 - 0.5));
  c = mix(c, green * (0.7 + 0.6 * spot), turned * 0.72);
  float lap = min(q.x, q.y), far = min(1.22 - q.x, 0.36 - q.y), near = smoothstep(0.05, 0.012, px);
  vec2 n = vec2(abs(mod(q.x, 0.075) - 0.0375), min(q.y, 0.36 - q.y) - 0.018), n2 = vec2(min(q.x, 1.22 - q.x) - 0.018, abs(mod(q.y, 0.072) - 0.036));
  float nail = min(length(n), length(n2)), head = smoothstep(0.008, 0.005, nail) * near;
  c *= (1.0 - 0.6 * ruled(lap, 0.0022, px)) * (1.0 - 0.25 * near * smoothstep(0.014, 0.007, nail) * (1.0 - head)) * (1.0 + 0.25 * head);
  gSlope = g.xy * 1.6; float r = 0.55 * near; gSlope.x += r * exp(-q.x * 160.0); gSlope.y += r * exp(-q.y * 160.0);
  gSlope += near * 0.05 * vec2(sin(q.x * 84.0), 0.0) * exp(-abs(n.y) * 60.0); // drawn in at the nails
  gAt = m; gMetal = mix(0.85, 0.1, turned); gRough = mix(0.42 + 0.3 * (g.w - 0.5), 0.85, turned); gFine = 0.5;
}`,Uh={hull:{pars:Nh+D0,body:`
vec2 m = vec2(vMapUv.x * ${$e($r-Qn)} + ${$e(Qn)}, vMapUv.y * ${$e(ts-As)} + ${$e(As)}); vec3 c; float sea = vDet.y;
vec3 stain = texture2D(map, vMapUv).rgb * 2.0;
if (sea < ${$e(es)}) { coppered(c, vec2(m.x, sea - ${$e(es)})); }
else {
  float px = length(vec2(dFdx(m.y), dFdy(m.y))) + 1e-6, y = 0.0, h = m.y + 0.006 * (mottle(vec2(m.x * 0.6, 0.2)) - 0.5);
  ${[...r0,[Zt.qd+.93,Zt.qd+1.02]].map(([n,t])=>`y += clamp((h - ${$e(n)}) / px + 0.5, 0.0, 1.0) * clamp((${$e(t)} - h) / px + 0.5, 0.0, 1.0);`).join(`
  `)}
  c = mix(${L0(vi.black)}, ${L0(vi.ochre)}, y);
  painted(c, m, 0.22, 1.0);
  c = c * mix(vec3(1.0), stain, 0.95) + (stain.g > 1.0 ? (stain - 1.0) * 0.05 : vec3(0.0));
  // Wind and water: weed and damp on the lowest strakes, higher in some places than others.
  float reach = sea - ${$e(es)} - 0.55 * mottle(vec2(m.x * 0.35, 0.6)) + 0.35 * (mottle(m * 1.7) - 0.5), wet = smoothstep(0.45, 0.0, reach);
  c = mix(c, vec3(0.035, 0.045, 0.022) * (0.5 + mottle(m * 3.1)), 0.75 * smoothstep(0.25, -0.12, reach)); c *= 1.0 - 0.4 * wet; gRough = mix(gRough, 0.3, wet * 0.8);
}
diffuseColor.rgb = c;`},lining:{pars:Nh,body:`
vec2 m = vec2(vMapUv.x * ${$e($r-Qn)}, vMapUv.y * ${$e(ts-As)}); vec3 c = diffuseColor.rgb;
painted(c, m, 0.24, 0.85); gRough += 0.15; diffuseColor.rgb = c;`},transom:{pars:Nh,body:"vec3 c = diffuseColor.rgb; painted(c, vec2(vDet.z, vDet.y), 0.24, 0.6); diffuseColor.rgb = c;"},stern:{pars:Nh+D0,body:`
vec2 m = vec2(vDet.z, vDet.y); vec3 c = diffuseColor.rgb;
if (vDet.y < ${$e(es)}) coppered(c, m - vec2(0.0, ${$e(es)}));
else {
  painted(c, m, 0.24, vDet.y < 3.6 || vDet.y > 11.2 ? 0.8 : 0.12);
  c *= 0.8 + 0.4 * mottle(vec2(m.x * 1.6, m.y * 0.22)); // rain has washed the dirt down
}
diffuseColor.rgb = c;`},deck:{pars:"uniform float uPlank;",body:`
vec3 nd = abs(normalize(cross(dFdx(vDet), dFdy(vDet)))); vec2 m = nd.y > 0.5 ? vDet.xz : vec2(nd.z > nd.x ? vDet.x : vDet.z, vDet.y * 0.9); Plank P = planking(m, uPlank, 5.6, 1.24);
vec2 dx = dFdx(m), dy = dFdy(m), o = m + vec2(hash1(P.id) * 9.0, hash1(P.id + 5.0) * 3.0);
// Some planks have a knot, and the grain parts round it.
float has = step(0.62, hash1(P.id + 23.0)), v = (fract(m.y / uPlank) - 0.5) * uPlank;
vec2 k = vec2(P.end - 0.5 - 1.6 * hash1(P.id + 29.0), v - 0.12 * (hash1(P.id + 31.0) - 0.5)); float r = length(k * vec2(0.55, 1.0)), size = 0.010 + 0.010 * hash1(P.id + 37.0);
o.y -= has * sign(k.y) * 0.03 * exp(-r * r * 700.0);
vec4 g = fineGrad(0, o, dx, dy); float tone = hash1(P.id + 11.0), tint = hash1(P.id + 13.0), broad = mottle(m * 0.09), mid = mottle(m * 0.6 + 0.4);
float open = smoothstep(4.9, 5.6, vDet.y);
vec3 c = mix(vec3(0.40, 0.275, 0.145), vec3(0.45, 0.365, 0.255), open); c = mix(c, c * vec3(1.05, 0.95, 0.82), tint);
c *= (0.80 + 0.36 * tone) * (0.55 + 0.86 * g.z) * (0.84 + 0.2 * broad + 0.14 * mid);
float knot = has * smoothstep(size, size * 0.55, r); c *= 1.0 - 0.62 * knot - 0.28 * has * smoothstep(size * 2.2, size, r);
float near = smoothstep(0.1, 0.02, P.seam), pay = ruled(P.side, 0.0045, P.seam), end = ruled(P.end, 0.0035, P.butt), pitch = max(pay, end);
c *= 1.0 - 0.22 * exp(-P.side * 75.0) - 0.2 * exp(-P.end * 45.0); // tar trodden from the seams
float plug = smoothstep(0.0135, 0.012, P.pin) * near; c = mix(c, c * (0.72 + 0.5 * hash1(P.id + floor(m.x / 1.24))), plug); c *= 1.0 - 0.45 * near * smoothstep(0.0022, 0.0008, abs(P.pin - 0.0135));
diffuseColor.rgb = mix(c, vec3(0.017, 0.014, 0.011), 0.93 * pitch);
gFine = clamp(g.z, 0.0, 1.0); gAt = m; gRough = mix(0.80 + 0.25 * (g.w - 0.5), 0.42, pitch);
gSlope = g.xy * (1.0 - pitch) * 1.1; gSlope.y -= sign(fract(m.y / uPlank) - 0.5) * 0.30 * exp(-P.side * 120.0) * near * (1.0 - pitch);`},sail:{pars:"uniform float uShot;",body:n=>`
vec2 m = vec2(vUvS.x * 2.0, vUvS.y * ${$e(n.hoist||4)}); const float W = 0.6667;
if (uShot > 0.0) { vec2 id = floor(m / 1.7), q = (fract(m / 1.7) - 0.25 - 0.5 * vec2(hash1(id + 41.0), hash1(id + 43.0))) * 1.7; float a = atan(q.y, q.x);
  if (hash1(id + 47.0) < 0.28 * uShot && length(q * vec2(1.0, 0.75)) < (0.07 + 0.17 * hash1(id + 53.0) * hash1(id + 59.0)) * (1.0 + 0.28 * sin(a * 3.0 + id.x * 5.0) + 0.16 * sin(a * 7.0 + id.y * 9.0))) discard; }
float bolt = floor(m.x / W), fx = (m.x / W - bolt) * W, px = length(vec2(dFdx(m.x), dFdy(m.x))) + 1e-6, py = length(vec2(dFdx(m.y), dFdy(m.y))) + 1e-6, near = smoothstep(0.03, 0.006, px);
vec4 g = fine(2, m); float slub = mottle(vec2(m.x * 6.0, m.y * 0.35)), tone = hash1(vec2(bolt, 5.0));
float broad = mottle(m * vec2(0.071, 0.043) + 0.2), mid = mottle(m * vec2(0.23, 0.13) + 0.6), small = mottle(m * 0.83);
vec3 c = diffuseColor.rgb * (0.94 + 0.12 * tone) * (0.80 + 0.40 * g.z) * (0.93 + 0.14 * slub);
c *= mix(vec3(1.0), vec3(0.88, 0.85, 0.77), smoothstep(0.35, 0.9, broad * 0.7 + mid * 0.4)); // damp, smoke and sun
c *= 1.0 - 0.14 * smoothstep(0.68, 0.86, small) * smoothstep(0.45, 0.7, mid); // mildew
// The seam: two thicknesses, 4 cm wide, with a row of stitches down either edge.
float d = fx - 0.02, lap = clamp((0.02 - abs(d)) / px + 0.5, 0.0, 1.0) * min(1.0, 0.04 / px), row = ruled(abs(abs(d) - 0.016), 0.0016, px), stitch = row * mix(0.5, step(0.35, fract(m.y / 0.011)), smoothstep(0.004, 0.0015, py));
c *= 1.0 - 0.13 * lap - 0.30 * stitch - 0.30 * ruled(abs(abs(d) - 0.0205), 0.0012, px);
gSlope = g.xy * 0.8; gSlope.x -= sign(d) * 0.35 * exp(-abs(abs(d) - 0.021) * 260.0) * near;
gSlope.y += (mottle(vec2(bolt * 0.37 + 0.1, m.y * 1.9)) - 0.5) * 0.55 * exp(-abs(d) * 14.0) * smoothstep(0.06, 0.015, px); // puckered along it
${(n.reefs||[]).map((t,e)=>`{ float y = (1.0 - vUvS.y - ${$e(t)}) * ${$e(n.hoist)}, band = clamp((0.16 - abs(y)) / py + 0.5, 0.0, 1.0);
  c *= 1.0 - 0.15 * band - 0.35 * ruled(abs(abs(y) - 0.155), 0.003, py); gSlope.y -= sign(y) * 0.3 * exp(-abs(abs(y) - 0.16) * 200.0) * near;
  float cell = floor(m.x / 0.3333), hang = 0.44 + 0.16 * hash1(vec2(cell, ${$e(e+2)})), x = (fract(m.x / 0.3333) - 0.5) * 0.3333 - 0.018 * sin(y * 7.0 + cell * 2.4) * smoothstep(0.0, 0.3, y);
  float cord = ruled(abs(x), 0.0085, px) * step(-0.02, y) * step(y, hang), shade = exp(-abs(x + 0.012) * 60.0) * step(0.0, y) * step(y, hang) * near;
  c *= 1.0 - 0.25 * shade; c = mix(c, vec3(0.22, 0.165, 0.10), 0.85 * cord); }`).join(`
`)}
diffuseColor.rgb = c; gFine = g.z; gAt = m; gRough = 0.93;`},shingle:{pars:"",body:`
vec2 m = vDet.xz; vec4 g = fine(6, m); vec3 c = mix(vec3(0.30, 0.27, 0.22), vec3(0.27, 0.28, 0.29), g.w) * (0.25 + 1.5 * g.z);
c = mix(c, vec3(0.26, 0.16, 0.09) * (0.3 + 1.3 * g.z), step(0.86, g.w) * 0.7); c *= 0.6 + 0.6 * mottle(m * 0.2);
diffuseColor.rgb = c; gFine = g.z; gAt = m; gSlope = g.xy * 1.2; gRough = 0.75;`}};Uh.gallery={pars:Uh.stern.pars,body:Uh.stern.body.replace("vec2(vDet.z, vDet.y)","vec2(vDet.x, vDet.y)").replace(/vDet\.y < 3\.6 \|\| vDet\.y > 11\.2 \? 0\.8 : 0\.12/,"0.12")};var gf={uShot:{value:0}};function Ki(n,t,e={}){if(t==="rope")return mM(n);let i=Uh[t],s=n.onBeforeCompile,r=n.customProgramCacheKey();return n.onBeforeCompile=(o,a)=>{s?.call(n,o,a),o.uniforms.uDetail=Fn,t==="sail"&&(o.uniforms.uShot=gf.uShot),e.plank&&(o.uniforms.uPlank={value:e.plank}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vDet; varying vec2 vUvS;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vDet = position; vUvS = uv;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vDet; varying vec2 vUvS; float gFine = 0.5, gRough = 0.8, gMetal = 0.0; vec2 gSlope = vec2(0.0), gAt = vec2(0.0);
${is}${i.pars}`).replace("#include <map_fragment>",`#include <map_fragment>
{ ${typeof i.body=="function"?i.body(e):i.body} }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = clamp(gRough, 0.05, 1.0);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor = gMetal;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal = tilted(normal, -vViewPosition, gSlope, gAt, gl_FrontFacing ? 1.0 : -1.0);`)},n.customProgramCacheKey=()=>`${r}|${t}${e.plank?"":JSON.stringify(e)}`,n}function mM(n){let t=n.onBeforeCompile,e=n.customProgramCacheKey();return n.onBeforeCompile=(i,s)=>{t?.call(n,i,s),i.uniforms.uDetail=Fn,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vDet, vLay;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vDet = position;
#ifdef USE_INSTANCING
{ float R = length(instanceMatrix[0].xyz); vLay = vec3(uv.x, position.y * length(instanceMatrix[1].xyz) / R, R); vDet = (instanceMatrix * vec4(position, 1.0)).xyz; }
#else
vLay = vec3(uv.x, position.y * 20.0, 0.05);
#endif`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vDet, vLay; float gFine;
${is}`).replace("#include <map_fragment>",`#include <map_fragment>
{ float turn = vLay.x * 3.0 + vLay.y * 0.42, w = fwidth(vLay.y * 0.42), sharp = clamp(1.0 - w * 1.6, 0.0, 1.0), close = clamp(1.0 - w * 9.0, 0.0, 1.0);
  float strand = sqrt(abs(sin(turn * 3.14159265))), yarn = abs(sin((vLay.x * 9.0 - vLay.y * 2.1) * 3.14159265));
  gFine = mix(0.6, strand * (1.0 - 0.22 * close * (1.0 - yarn)), sharp);
  float broad = mottle(vDet.xy * 0.23 + vDet.zz * 0.17), fuzz = mottle(vec2(vLay.x * 1.7, vLay.y * vLay.z * 3.0));
  diffuseColor.rgb *= max(0.0, 0.55 + gFine * 0.72) * (0.72 + 0.32 * broad + 0.24 * fuzz); }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor + (0.5 - gFine) * 0.25, 0.05, 1.0);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{ vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition), r1 = cross(dy, normal), r2 = cross(normal, dx);
  float det = dot(dx, r1) * (gl_FrontFacing ? 1.0 : -1.0), h = gFine * vLay.z * 0.22;
  normal = normalize(abs(det) * normal - sign(det) * (dFdx(h) * r1 + dFdy(h) * r2) * smoothstep(0.02, 0.003, length(dx))); }`)},n.customProgramCacheKey=()=>`${e}|rope`,n}function Fh(){let n=new Re({color:"#1d2a33",roughness:.08,metalness:.3,emissive:"#ffb562",emissiveIntensity:0,transparent:!0,depthWrite:!1,side:Oe});return n.forceSinglePass=!0,n.onBeforeCompile=t=>{t.uniforms.uDetail=Fn,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vPane;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPane = uv;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vPane;
${is}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
vec2 light = floor(vPane * vec2(3.1, 3.15)); float own = hash1(light + 3.0); // each light set a little differently
normal = tilted(normal, -vViewPosition, (vec2(own, hash1(light + 9.0)) - 0.5) * 0.05 + (vec2(mottle(vPane * 0.33), mottle(vPane * 0.33 + 0.5)) - 0.5) * 0.12, vPane, gl_FrontFacing ? 1.0 : -1.0);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
if (!gl_FrontFacing) roughnessFactor = 0.4;`).replace("#include <emissivemap_fragment>",`float lamp = gl_FrontFacing ? clamp(emissive.r, 0.0, 1.0) : 0.0;
totalEmissiveRadiance *= gl_FrontFacing ? 0.8 + 0.4 * own : 0.0;`).replace("#include <opaque_fragment>",`float graze = pow(1.0 - abs(dot(normalize(vViewPosition), normal)), 4.0);
diffuseColor.a *= gl_FrontFacing ? mix(mix(0.55, 0.94, graze), 0.62, lamp) : mix(0.07, 0.45, graze);
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>"window-glass",n}function N0(){let n=new Wt;n.name="hull";let t=(c,d={},f=c,m=!1)=>{let p=ke(c,d);return p.name=f,p.userData.shell=m,n.add(p),p},e=c=>new Re(c),i=m0(),s=()=>Ki(e({map:i,roughness:1,metalness:1}),"hull");t("hull_outer_tex",{material:s()},"planking",!0),t("hull_wales_tex",{material:s()},"wales",!0),t("hull_inner_tex",{material:Ki(e({map:g0(),roughness:.85}),"lining"),shadow:!1},"innerPlanking",!0),t("hull_bulwark",{shadow:!1},"bulwark"),t("hull_ports",{shadow:!1});for(let c of["hull_trim","hull_nettings","hull_hammocks","hull_keel","hull_head","figurehead","stern_carving","gallery_carving"])t(c);t("hull_stern_tex",{material:Ki(e({map:x0(c=>Ts(c)*Ra(c)),roughness:.45}),"stern")},"stern",!0),t("hull_stern_in_tex",{material:Ki(e({color:"#cdb98c",roughness:.7}),"transom"),shadow:!1},"innerPlanking",!0);let r=Fh(),o=t("stern_glass",{material:r,shadow:!1},"stern_glass",!0);o.receiveShadow=!1,o.userData.noAO=!0,t("gallery_tex",{material:Ki(e({map:b0(),roughness:.45}),"gallery")},"quarterGalleries",!0),t("gallery_room"),t("gallery_lining",{shadow:!1});let a=t("gallery_glass",{material:r,shadow:!1},"gallery_glass",!0);a.receiveShadow=!1,a.userData.noAO=!0;let l=e({map:y0(),roughness:.45,metalness:.2});return t("fig_shield_tex",{material:l}),t("stern_shield_tex",{material:l}),n.userData.glow=[r],n}var Rs={lowerHead:34,topY:30.6,topLen:5.3,topW:7.1,rLower:[.5,.4],topmastHeel:29.6,topmastHead:50.4,crossY:47,crossW:4.6,rTop:[.33,.22],tgHeel:46.4,tgHead:58.4,poleHead:63.4,rTg:[.19,.08],yards:[{name:"course",ySet:27.5,yLow:27.5,r:.33,head:"lowerHead"},{name:"topsail",ySet:45.4,yLow:35,r:.25,head:"topmastHead"},{name:"topgallant",ySet:57.1,yLow:52.2,r:.16,head:"tgHead"},{name:"royal",ySet:62.2,yLow:58.9,r:.11,head:"poleHead"}]};function Zs(n){let t=ti[n],e=t.scale,i=ct("upper",t.x),s=h=>i+(h-5.76)*e,r={topLen:Rs.topLen*e,topW:Rs.topW*e,crossW:Rs.crossW*e};for(let h of["lowerHead","topY","topmastHeel","topmastHead","crossY","tgHeel","tgHead","poleHead"])r[h]=s(Rs[h]);let o=.75+.25*e,[a,l]=Rs.rLower.map(h=>h*o),[c,d]=Rs.rTop.map(h=>h*o),[f,m]=Rs.rTg.map(h=>h*o),p=l+c+.05,g=p+d+f+.03,x=Rs.yards.map(h=>{let u=h.r*o,v=h.name==="course"?l+u+.1:h.name==="topsail"?p+d+u+.05:g+u+.18;return{name:h.name,L:o0[n][h.name],r:u,ySet:s(h.ySet),yLow:s(h.yLow),off:v,head:h.head}});return{name:n,x:t.x,scale:e,rake:t.rake,d0:i,h:r,rl0:a,rl1:l,rt0:c,rt1:d,rg0:f,rg1:m,dTop:p,dTg:g,yards:x}}var io={x:21.2,steeve:30,spritL:19.66,spritR:.2},U0=13.9,F0=22.25;var Oi=["hold","orlop","lower","middle","upper","qd","poop"],kh=we-4.6,gM=n=>n==="qd"||n==="poop"||n==="hold"?[]:n==="orlop"?fi.filter(t=>t.x>-14&&t.x<15):fi,Ze=(n,t,e,i,s=0,r="")=>({cx:n,cz:t,hx:e,hz:i,c:Math.cos(s),s:Math.sin(s),tag:r});function xM(n,t){let i=(Tt(n+.05,t)-Tt(n-.05,t))/.1,s=Math.hypot(i,1);return{x:-i/s,z:1/s}}function Na(n,t,e=null){let i=n.tier,s=xM(n.x,n.y),r=s.x,o=s.z*t,a=(e??0)*1.6-.9-i.len-.42,l=Math.min((e??1)*1.6-.9,0),c=(a+l)/2;return{...Ze(n.x+r*c,t*Tt(n.x,n.y)+o*c,(l-a)/2,i.carronade?.42:Math.min(.62,i.bore*1.62*1.09+i.bore*1.75+.02),Math.atan2(o,r),"gun"),gun:!0}}var xf=null;function zh(){if(xf)return xf;let n=Object.fromEntries(Oi.map(o=>[o,{fixed:[],walls:[],keep:[]}])),t=o=>o.deck==="qd"?"qd":o.deck;for(let o of Oi)for(let a of gM(o))n[o].fixed.push(Ze(a.x,0,a.w/2+.2,a.d/2+.2,0,a.name));for(let o of di())for(let a of[1,-1])n[t(o.tier)].fixed.push(Na(o,a));for(let[o,a]of Object.entries(ti)){let l=Zs(o).rl0+.04;for(let c of Oi)!(c==="poop"&&a.x>we)&&!(c==="hold"&&o==="mizzen")&&n[c].fixed.push(Ze(a.x,0,l,l,0,`${o} mast`))}for(let o of["orlop","lower","middle"])for(let a=-20;a<20;a+=2.5)fi.some(l=>Math.abs(a-l.x)<l.w/2+.3)||o==="orlop"&&(a<-14||a>15)||Object.values(ti).some(l=>Math.abs(a-l.x)<.75)||n[o].fixed.push(Ze(a,0,.11,.11,0,"pillar"));let e={middle:[.92,.7],lower:[.79,.61]};for(let[o,[a,l]]of Object.entries(e))n[o].fixed.push(Ze(-6.4,0,a*.93,a*.93,0,"capstan"),Ze(3.7,0,l*.93,l*.93,0,"capstan"));let i=n.qd.fixed;i.push(Ze(we-1,0,.98,.68,0,"wheel"),Ze(we+1,0,.32,.68,0,"binnacle"),Ze(-8.8,0,1.35,1.05,0,"skylight"),Ze(Zi+.8,0,.55,.55,0,"belfry"),Ze(20.3,1.6,.36,.36,0,"chimney"),Ze(ti.main.x,0,1.12,1.12,0,"fife rail"),Ze(ti.fore.x,0,1.12,1.12,0,"fife rail"));for(let o of[1,-1])i.push(Ze(21.2,0,1.6,.5,0,"bowsprit heel"));for(let o of $i.decks)for(let a of[1,-1]){let{x:l,w:c}=$i.door,d=Tt(l,ct(o,l)+.9)-pi;n[o].keep.push(Ze(l,a*(d-.55),c/2,.55,0,"gallery door"));for(let f of[1,-1])n[o].fixed.push(Ze(l+f*(c/2+.02),a*(d-.2),.02,.2,0,"gallery door"))}for(let{lo:o,hi:a,a:l,b:c,foot:d,top:f}of no()){let m=l.x===c.x;n[o].fixed.push(Ze((l.x+c.x)/2,(l.z+c.z)/2,Math.abs(c.x-l.x)/2+(m?.47:.05),Math.abs(c.z-l.z)/2+(m?.05:.47),0,"ladder")),n[o].keep.push(Ze(d.x,d.z,.5,.5,0,"ladder foot")),n[a].keep.push(Ze(f.x,f.z,.5,.5,0,"ladder head"))}let s=(o,a,l,c)=>{let d=Math.hypot(l.x-a.x,l.z-a.z);if(d<.05)return;let f=(l.x-a.x)/d,m=(l.z-a.z)/d,p=Math.atan2(m,f),g=(x,h)=>{h-x>.05&&n[o].walls.push({...Ze(a.x+f*(x+h)/2,a.z+m*(x+h)/2,(h-x)/2,.06,p,"bulkhead"),wall:!0})};c==null?g(0,d):(g(0,c-wh),g(c+wh,d),n[o].keep.push({...Ze(a.x+f*c,a.z+m*c,wh,.75,p,"doorway"),wall:!0}))};for(let o of d0())s(o.deck,o.a,o.b,o.door);let r=Tt(kh,ct("qd",kh)+1)-pi;return s("qd",{x:kh,z:-r},{x:kh,z:r},r),xf=n}function js(n,t,e=0){let i=t.cx-n.cx,s=t.cz-n.cz;for(let r of[n,t])for(let[o,a]of[[r.c,r.s],[-r.s,r.c]]){let l=n.hx*Math.abs(n.c*o+n.s*a)+n.hz*Math.abs(-n.s*o+n.c*a),c=t.hx*Math.abs(t.c*o+t.s*a)+t.hz*Math.abs(-t.s*o+t.c*a);if(Math.abs(i*o+s*a)>l+c-e)return!1}return!0}var Oh=new Set(["lower","middle","upper","qd"]),vM={hold:"orlop",orlop:"lower",lower:"middle",middle:"upper",upper:"qd",qd:"poop"},_M=new A(0,1,0);function cn(n,t,e){if(n==="hold")return Fi;let i=ct(n,t),s=Math.max(.5,Tt(t,i+.25)-.1);return i+.1*(1-Math.min(1,(e/s)**2))}var ze=(n,t)=>Tt(n,t)-pi,yM=(n,t)=>ct(vM[n],t)-.44;function Ua(n,{cleared:t,night:e,riding:i}){return n==="all"?!0:n==="riding"?i:n==="passage"?!i:n==="battle"?t:!t&&(n==="day"||n==="dark"===e)}var bM=[{cleared:!0},{night:!1},{night:!0}].map(n=>({riding:!0,cleared:!1,...n})),MM=(n,t)=>bM.some(e=>Ua(n,e)&&Ua(t,e)),k0=(n,t,e)=>e==="day"&&["lower","middle","upper"].includes(t)&&/^m_(?!hammock|patient|marine|officer|nelson|surgeon)/.test(n)?"sun":e,Bh=class{constructor(){this.batches=new Map,this.solids=[],this.refused=[],this.crowded=[],this.lanterns=[],this.count=0,this.r=mi(1805)}footprint(t,e,i){let{lo:s,sc:r}=ln(t).meta,o=e.elements,a=s[0]+r[0]/2,l=s[2]+r[2]/2;return{cx:o[12]+o[0]*a+o[8]*l,cz:o[14]+o[2]*a+o[10]*l,hx:r[0]/2*i,hz:r[2]/2*i,c:o[0]/i,s:o[2]/i,y0:o[13]+s[1]*i,y1:o[13]+(s[1]+r[1])*i}}clash(t,e,i,s=.03){let r=zh()[t],o=i==="battle"&&Oh.has(t);for(let a of r.fixed)if(js(e,a,s))return a.tag;for(let a of r.keep)if(!(o&&a.wall)&&js(e,a,s))return a.tag;if(!o){for(let a of r.walls)if(js(e,a,s))return a.tag}for(let a of this.solids)if(a.level===t&&MM(a.state,i)&&js(e,a,s))return a.name;for(let a of[1,-1])for(let l of[1,-1]){let c=e.cx+e.c*e.hx*a-e.s*e.hz*l,d=e.cz+e.s*e.hx*a+e.c*e.hz*l,f=t==="hold"?Fi:ct(t,c);if(c>Ti(f+.5)-.6||c<oi(f+.5)+.5)return"end of the ship";let m=Math.min(ze(c,f+.25)-.16,ze(c,f+Math.min(1.9,Math.max(.3,e.y1-e.y0))));if(Math.abs(d)>m+.05)return"ship's side"}return null}matrix(t,e,i,s=0,r=1){return new ut().compose(new A(t,e,i),new Ve().setFromAxisAngle(_M,s),new A(r,r,r))}push(t,e,i,s,r={}){s=k0(t,e,s);let o=`${t}|${e}|${s}|${r.minor?1:0}`;return this.batches.has(o)||this.batches.set(o,[]),this.batches.get(o).push({m:i,color:r.color}),this.count++,t.startsWith("lantern")&&t!=="lantern_deck"&&this.lanterns.push(new A(0,0,t==="lantern_side"?.3:0).applyMatrix4(i)),{name:t,level:e,m:i,state:s,x:i.elements[12],y:i.elements[13],z:i.elements[14]}}put(t,e,i,s,r=0,o={}){let a=ln(t).meta,l=o.s??1,c=o.state??(a.clear&&Oh.has(e)?"day":"all"),d=(g,x)=>this.matrix(g,cn(e,g,x)+(o.lift??0),x,r,l),f=o.solid??a.solid;if(!f&&!o.check){if(o.body){let g=(u,v)=>this.clash(e,{cx:u,cz:v,hx:.12,hz:.12,c:1,s:0,y0:0,y1:1.7},c,0),x=g(i,s),h=null;for(let u=.1;x&&!h&&u<=Math.max(.7,o.nudge??0);u+=.1)for(let v=0;v<12&&!h;v++){let y=i+Math.cos(v*Math.PI/6)*u,_=s+Math.sin(v*Math.PI/6)*u;g(y,_)||(h=[y,_])}h?[i,s]=h:x&&this.crowded.push(`${t} on ${e} (${c}) at ${i.toFixed(1)}, ${s.toFixed(1)}: in ${x}`)}return this.push(t,e,d(i,s),c,{minor:!0,...o})}let m=null,p=[[0,0]];for(let g=.08;g<=(o.nudge??.4);g+=.08)for(let x=0;x<8;x++)p.push([Math.cos(x*Math.PI/4)*g,Math.sin(x*Math.PI/4)*g]);for(let[g,x]of p){let h=d(i+g,s+x),u=this.footprint(t,h,l);o.body&&(u.hx=u.hz=o.body,u.cx=i+g,u.cz=s+x,u.c=1,u.s=0);let v=this.clash(e,u,c);if(m??=v,!v)return(f||o.body)&&this.solids.push({...u,level:e,state:k0(t,e,c),name:t}),this.push(t,e,h,c,o)}return o.quiet||this.refused.push(`${t} on ${e} at ${i.toFixed(1)}, ${s.toFixed(1)}: ${m}`),null}hang(t,e,i,s,r=0,o={}){let a=o.state??(ln(t).meta.clear&&Oh.has(e)?"day":"all");return this.push(t,e,this.matrix(i,yM(e,i)-(o.drop??0),s,r,o.s??1),a,o)}fix(t,e,i,s,r,o=0,a={}){let l=a.state??(ln(t).meta.clear&&Oh.has(e)?"day":"all");return this.push(t,e,this.matrix(i,cn(e,i,s)+r,s,o,a.s??1),l,{minor:!0,...a})}side(t,e,i,s,r,o=.1,a={}){let l=e==="hold"?Fi:ct(e,i),c=ze(i,l+r)-o,d=Math.atan2(Tt(i+.3,l+r)-Tt(i-.3,l+r),.6);return this.fix(t,e,i,s*c,r,s>0?Math.PI+d:-d,a)}on(t,e,i,s,r,o=0,a={}){if(!t)return null;let l=t.m.clone().multiply(this.matrix(i,s,r,o,a.s??1));return this.push(e,t.level,l,a.state??t.state,{minor:!0,...a})}build(){let t=new Wt;t.name="furnishing";let e=Object.fromEntries(Oi.map(d=>{let f=new Wt;return f.name=`stock-${d}`,t.add(f),[d,f]})),i=[],s=[],r=new wt("#d8d2c4");for(let[d,f]of this.batches){let[m,p,g,x]=d.split("|"),h=ln(m).meta,u=Math.max(...h.sc)<.35,v=Ai(m,f.map(y=>y.m),{material:zi(h.alive?"alive":h.hang?"hang":"still"),colors:f.some(y=>y.color)?f.map(y=>y.color||r):null,shadow:!u&&!m.startsWith("lantern")&&m!=="carpet"&&m!=="floorcloth"});m==="curtains"&&(v.userData.noAO=!0),g!=="all"&&i.push([v,g]),x==="1"&&s.push([v,p]),e[p].add(v)}let o={cleared:!1,night:!1,riding:!0},a=!1,l=null,c=()=>{for(let[d]of i)d.visible=!0;for(let[d,f]of s)d.visible=!a||f===l;for(let[d,f]of i)Ua(f,o)||(d.visible=!1)};return Object.assign(t.userData,{levels:e,lanterns:this.lanterns,solids:this.solids,refused:this.refused,crowded:this.crowded,count:this.count,setWhen:d=>{o=d,c()},setSparse:d=>{a=d,c()},setWhole:d=>{d!==l&&(l=d,c())}}),c(),t}};var so=["orlop","lower","middle","upper"];function no(){let n=[],t=(r,o,a,l,c,d)=>{let f=Math.max(3,Math.round((l.y-a.y)/jr.rise)),m=c.map(x=>({...x,on:0}));for(let x=1;x<f;x++)m.push({x:a.x+(l.x-a.x)*x/f,y:a.y+(l.y-a.y)*x/f+.0225,z:a.z+(l.z-a.z)*x/f,on:1});m.push(...d.map(x=>({...x,on:0})));let p=(x,h)=>{let u=Math.hypot(h.x-x.x,h.z-x.z);return{x:(h.x-x.x)/u,z:(h.z-x.z)/u}},g=p(a,l);n.push({lo:r,hi:o,a,b:l,up:g,steps:m,foot:m[0],top:m[m.length-1],upDir:g,downDir:{x:-g.x,z:-g.z}})},e=(r,o,a)=>({x:o,y:cn(r,o,a),z:a}),i=jr.coaming,s=(r,o,a,l)=>[{x:o,y:ct(r,a.x)+i,z:l*(a.d/2+.09)},e(r,o,l*(a.d/2+.5)),e(r,o,l*(a.d/2+.68))];for(let r=0;r<3;r++)for(let o of fi.filter(a=>a.ladder)){if(r===0&&!(o.x>-14&&o.x<15))continue;let a=r%2?1:-1,l=i0(o,a),c=ct(so[r],o.x)+i,d=-(o.d/2+.09),f=a*l.zFoot-.1,m=Math.max(1,Math.round((f-d)/.42));t(so[r],so[r+1],{x:l.x,y:c,z:l.zFoot},{x:l.x,y:ct(so[r+1],o.x)+i,z:l.zTop},[e(so[r],l.x,-a*(o.d/2+.56)),...Array.from({length:m+1},(p,g)=>({x:l.x,y:c,z:a*(d+(f-d)*g/m)}))],s(so[r+1],l.x,o,a))}{let r=n0(),o=r.side;t("hold","orlop",{x:r.x,y:Fi,z:r.zFoot},{x:r.x,y:ct("orlop",r.x)+i,z:r.zTop},[e("hold",r.x,r.zFoot-o*.5),e("hold",r.x,r.zFoot-o*.1)],s("orlop",r.x,r.hatch,o))}for(let r of gh)for(let o of[1,-1]){let a=Math.sign(r.run),l=o*r.z,c=r.x+r.run;t(r.from,r.to,{x:r.x,y:ct(r.from,r.x)+.05,z:l},{x:c,y:ct(r.to,c),z:l},[e(r.from,r.x-a*.5,l),e(r.from,r.x-a*.08,l)],[e(r.to,c+a*.14,l),e(r.to,c+a*.6,l)])}return n}var wM=.415,SM=.4,EM=.07,TM=.28,AM=.29,Ks=(n,t,e)=>Math.min(e,Math.max(t,n));function z0(n,t,e,i){let s=Ks(Math.hypot(n,t),.12,e+i-.001);return[Math.atan2(n,t),Math.acos(Ks((e*e+s*s-i*i)/(2*e*s),-1,1)),Math.PI-Math.acos(Ks((e*e+i*i-s*s)/(2*e*i),-1,1))]}var ro=class{constructor(t,e,i){this.f=t,this.up=e,this.t=0,this.steps=t.steps.slice(),this.steps[e?0:this.steps.length-1]={...i,on:0},this.first=this.steps.findIndex(s=>s.on),this.b=e?-1:this.steps.length-1,this.yaw=Math.atan2(-t.up.z,t.up.x)}get done(){return this.up?this.b>=this.steps.length-1:this.b<=-1}get end(){return this.steps[this.up?this.steps.length-1:0]}move(t,e,i,s){let r=this.steps,o=r.length-1,a=this.f;this.b=Ks(this.b+(this.up?1:-1)*t/(e?.13:.2),-1,o),this.t+=t;let l=S=>r[Ks(S,0,o)],c=Ks(this.b,0,o),d=Math.min(o-1,Math.floor(c)),f=c-d,m=S=>r[d][S]+(r[d+1][S]-r[d][S])*f,p=m("on"),g=!this.up&&this.b<this.first-1?this.yaw+Math.PI:this.yaw,x=Math.atan2(Math.sin(g-s),Math.cos(g-s));s+=x*Math.min(1,t*14);let h=Math.cos(s),u=Math.sin(s),v={x:m("x")-a.up.x*.1*p,y:m("y")-.045,z:m("z")-a.up.z*.1*p,yaw:s},y=Math.floor(this.b),_=this.b-y,M=Math.min(1,this.t*8),w=(S,b)=>{S.rotation.z+=(b-S.rotation.z)*M};for(let S of[0,1]){let b=(y%2+2)%2===S,E=l(y+1);if(b){let ht=l(y),xt=l(y+2),Rt=_*_,Y=1-(1-_)*(1-_),K=xt.y>ht.y+.01,ft=xt.y<ht.y-.01,B=ht===xt?0:Math.abs(xt.y-ht.y)>.1&&!(ht.on&&xt.on)?.12:.07,it=K?Rt:ft?Y:_,mt=K?Y:ft?Rt:_;E={x:ht.x+(xt.x-ht.x)*it,y:ht.y+(xt.y-ht.y)*mt+B*Math.sin(Math.PI*_),z:ht.z+(xt.z-ht.z)*it}}let R=(E.x-v.x)*h-(E.z-v.z)*u-.05,I=v.y+.9-E.y-EM,[L,N,P]=z0(R,I,wM,SM);w(i.hips[S],L+N),w(i.knees[S],-P),i.ankles&&w(i.ankles[S],-(L+N-P));let F=.3+.1*Math.sin(Math.PI*this.b+S*Math.PI),U=Math.hypot(a.b.x-a.a.x,a.b.z-a.a.z),V=Ks(((v.x-a.a.x)*a.up.x+(v.z-a.a.z)*a.up.z+F)/U,0,1),J=1.375+v.y-(a.a.y+(a.b.y-a.a.y)*V+jr.rope-jr.sag*4*V*(1-V)),H=jr.width/2+.03-.2,[Z,j,Q]=z0(F,Math.hypot(Math.max(.05,J),H),TM,AM),at=Math.sin(Math.PI*this.b+S*Math.PI)*.35;w(i.shoulders[S],(Z-j)*p-at*(1-p)),w(i.elbows[S],Q*p+.35*(1-p)),i.shoulders[S].rotation.x=-(S?-1:1)*Math.atan2(H,Math.max(.05,J))*p}return v}};var B0=-31,vf=62,H0=-8.6,V0=17.2,Di="255,0,0",Cs="0,255,0",O0="0,0,255",RM=[[/^(stove|coal|ash_heap)/,Di,1,.5],[/^(sty|goat|sheep|cow|coop|pig)/,Di,.6,.38],[/^(tar_barrel|rope_coil_tar|cable_|paint)/,Di,.35,.45],[/^(wash_tub|laundry|scuttlebutt|steep_tub|fish_tub|pump_|barrel_water|deck_buckets|bucket_water|mop_bucket|m_swab)/,O0,.55,.8],[/^m_scrub/,O0,.6,1.8],[/^(slush_tub|galley_table|chopping|grog_tub|barrel_open_beef)/,Di,.45,.45],[/^(barrel_open_flour|sawhorses|workbench|cooper|hewn_spar|bread_bin)/,Cs,.55,.5],[/^(surgeon_table|operating_tub)/,Di,.6,.5]];function G0(n,t){let e={};for(let i of["orlop","lower","middle","upper","qd","poop"]){let s=document.createElement("canvas");s.width=t,s.height=Math.round(t*V0/vf);let r=s.getContext("2d"),o=t/vf,a=mi(i.length*77+i.charCodeAt(0));r.fillStyle="#000",r.fillRect(0,0,s.width,s.height),r.setTransform(o,0,0,o,-B0*o,-H0*o),r.globalCompositeOperation="lighter",r.lineCap="round";let l=(h,u,v,y,_,M=1)=>{r.save(),r.translate(h,u),r.scale(1,M);let w=r.createRadialGradient(0,0,0,0,0,v);w.addColorStop(0,`rgba(${y},${_})`),w.addColorStop(.55,`rgba(${y},${_*.6})`),w.addColorStop(1,`rgba(${y},0)`),r.fillStyle=w,r.beginPath(),r.arc(0,0,v,0,7),r.fill(),r.restore()},c=(h,u,v,y,_)=>{for(let M=0;M<7;M++)l(h+(a()-.5)*v*1.3,u+(a()-.5)*v*1.3,v*(.35+a()*.5),y,_*.4,.6+a()*.5)},d=(h,u,v,y)=>{for(let[_,M]of[[1,.3],[.65,.35],[.35,.35]])r.strokeStyle=`rgba(${v},${y*M})`,r.lineWidth=u*_,r.lineJoin="round",r.beginPath(),h.forEach(([w,S],b)=>b?r.lineTo(w,S):r.moveTo(w,S)),r.stroke()},f=h=>{h(1),h(-1)},m=h=>ze(h,ct(i,h)+.3),p=i==="poop"?-28:-27,g=i==="poop"?-14:26;f(h=>{let u=[],v=[];for(let y=p;y<=g;y+=.5)u.push([y,h*m(y)]),Math.abs(y)<26&&v.push([y,h*Math.min(i==="qd"&&y>1.2&&y<15.6?m(y)-1.1:2.15,m(y)-1)+Math.sin(y*.9+h)*.12]);d(u,2.4,Di,.55),d(u,.9,Di,.5),d(v,1.3,Cs,i==="orlop"?.3:.5)});for(let h of fi)["qd","poop"].includes(i)||(r.strokeStyle=`rgba(${Di},0.28)`,r.lineWidth=.3,r.strokeRect(h.x-h.w/2-.2,-h.d/2-.2,h.w+.4,h.d+.4));for(let h of no())for(let[u,v]of[[h.lo,h.foot],[h.hi,h.top]])u===i&&h.a.x===h.b.x&&(c(v.x,v.z,.75,Cs,.55),c(v.x,v.z,.4,Di,.18));for(let h of gh)f(u=>{h.from===i&&c(h.x-Math.sign(h.run)*.5,u*h.z,.7,Cs,.6),h.to===i&&c(h.x+h.run*1.3,u*h.z,.7,Cs,.6)});for(let h of Object.values(ti))l(h.x,0,1,Di,.45);for(let h of di())h.tier.deck===i&&f(u=>{let y=(Tt(h.x+.05,h.y)-Tt(h.x-.05,h.y))/.1,_=Math.hypot(y,1),M=-y/_,w=u/_,S=u*Tt(h.x,h.y),b=h.tier.bore*3.4;for(let E of[b,-b]){let R=I=>[h.x-M*I+-w*E,S-w*I+M*E];d([R(.7),R(h.tier.len+2)],.2,Di,.8),d([R(1),R(h.tier.len+1.7)],.09,Cs,.7)}c(h.x-M*.8,S-w*.8,.55,Di,.4)});for(let h of n.solids)if(!(h.level!==i||h.state==="battle"||/^m_|^mess_\d/.test(h.name))){r.save(),r.transform(h.c,h.s,-h.s,h.c,h.cx,h.cz);for(let[u,v]of[[.26,.12],[.14,.14],[.05,.18]])r.fillStyle=`rgba(${Di},${v})`,r.fillRect(-h.hx-u,-h.hz-u,2*(h.hx+u),2*(h.hz+u));r.restore()}for(let[h,u]of n.batches){let[v,y,_]=h.split("|");if(!(y!==i||_==="battle")){for(let[M,w,S,b]of RM)if(M.test(v))for(let{m:E}of u){let R=E.elements,I=v==="m_scrub"?.5:0;c(R[12]+R[0]*I,R[14]+R[2]*I,S,w,b)}}}for(let h=0;h<420;h++){let u=p+a()*(g-p),v=(a()*2-1)*m(u),y=a();if(y<.5)l(u,v,.08+a()*.35,Di,.2+a()*.35,.5+a());else if(y<.75)l(u,v,.02+a()*.04,Di,.9);else if(y<.9){let _=a()*7,M=.1+a()*.6;d([[u,v],[u+Math.cos(_)*M,v+Math.sin(_)*M]],.022,Cs,1.2)}else c(u,v,.4,Cs,.35)}let x=new xi(s);x.flipY=!1,x.anisotropy=8,x.colorSpace=Mn,e[i]=x}return e}function W0(n,t){let e=n.onBeforeCompile,i=n.customProgramCacheKey();return n.onBeforeCompile=(s,r)=>{e?.call(n,s,r),s.uniforms.uWear={value:t},s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying float vTop;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vTop = normal.y;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying float vTop; uniform sampler2D uWear; vec3 gWear;`).replace("#include <roughnessmap_fragment>",`{ // broken up by the grain, so that dirt sits in the low places and wear on the high
  gWear = vTop > 0.0 ? texture2D(uWear, vec2((vDet.x + ${(-B0).toFixed(1)}) / ${vf.toFixed(1)}, (vDet.z + ${(-H0).toFixed(1)}) / ${V0.toFixed(1)})).rgb : vec3(0.0);
  float rag = clamp(mottle(vDet.xz * 0.45) * 0.6 + mottle(vDet.xz * 1.9 + 0.3) * 0.4, 0.0, 1.0), dirt = clamp(gWear.r * (0.55 + 1.1 * (1.0 - rag)) + (0.5 - gFine) * gWear.r * 0.5, 0.0, 0.9);
  vec3 pale = dot(diffuseColor.rgb, vec3(0.35, 0.45, 0.2)) * vec3(1.42, 1.26, 1.0);
  diffuseColor.rgb = mix(diffuseColor.rgb, pale, clamp(gWear.g * (0.35 + rag) * 0.6, 0.0, 0.6));
  diffuseColor.rgb *= mix(vec3(1.0), vec3(0.3, 0.26, 0.22), dirt);
  gWear.b = smoothstep(0.25, 0.6, gWear.b * (0.6 + rag * 0.9)); diffuseColor.rgb *= mix(vec3(1.0), vec3(0.40, 0.35, 0.29), gWear.b); }
#include <roughnessmap_fragment>`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.46, gWear.b * 0.9);`)},n.customProgramCacheKey=()=>`${i}|worn`,n}var CM={hold:["ballast","hold_frame","ladders_hold"],orlop:["deck_orlop","frame_orlop","ladders_orlop","pillars_orlop"],lower:["deck_lower","frame_lower","ladders_lower","pillars_lower","tiller"],middle:["deck_middle","frame_middle","ladders_middle","pillars_middle"],upper:["deck_upper","frame_upper","ladders_upper"],qd:["deck_qd","frame_qd","ladders_qd","waist","screen_qd"],poop:["deck_poop","frame_poop","poop_rail"]},PM={orlop:.28,lower:.31,middle:.29,upper:.26,qd:.22,poop:.2};function q0(n,t){let e=new Wt;e.name="interior",e.userData.levels={};let i=G0(n,t?1024:2048);e.userData.wear=i;let s=o=>W0(Ki(new Re({roughness:.85}),"deck",{plank:PM[o]}),i[o]),r=Ki(new Re({roughness:1}),"shingle");for(let[o,a]of Object.entries(CM)){let l=new Wt;l.name=`interior-${o}`;for(let c of a){let d=c.startsWith("deck_")?s(o):c==="ballast"?r:void 0;l.add(ke(c,{material:d,shadow:c!=="ballast"}))}e.add(l),e.userData.levels[o]=l}return e}var re=Math.PI,rt=re/2,IM=n=>di().filter(t=>t.tier.name===n).map(t=>t.x),LM=n=>fi.find(t=>t.name===n),X0=n=>new wt(n),oo=["#24365e","#2c3f66","#1f2c48","#4a5a78","#6b5a48","#7a3a30","#3f5548","#8a8478"].map(X0),_f=["#efe8d6","#d8cfb8","#9fb2c6","#b8a07a","#c98f7a","#8fa08a","#e6dcc4","#7f93ad"].map(X0),DM=/m_(stand|arms|talk|rail|pipe|point|lookout|haul1|coil|helm|yard2|sit_drink|sit_cards|dance)$/;function Y0(n){let t=h=>h[Math.floor(n.r()*h.length)],e=h=>(n.r()-.5)*2*h,i=h=>({color:t(DM.test(h)?oo:_f)}),s=(h,u,v,y,_,M="day",w={})=>n.put(h,u,v,y,_,{state:M,body:.2,quiet:!0,nudge:.7,...i(h),...w}),r=(h,u,v,y,_,M,w={})=>n.on(h,u,v,y,_,M,{minor:!1,...i(u),...w}),o=h=>{h(1),h(-1)},a=(h,u,v,y)=>{let _=IM(h);_.forEach((M,w)=>{let S=M+(_[1]-_[0])/2;o(b=>{if(S>u&&S<v){let R=b*(ze(S,ct(h,S)+.3)-.24),I=(w*2+(b>0?0:1))%4,L=n.put(`mess_${I}`,h,S,R,b>0?re:0,{nudge:.24});if(L){n.side("mess_shelf",h,S,b,1.28,.1);for(let N of[1,-1])for(let P of[.45,.95,1.45])if(n.r()<y){let F=t(I===1?["m_sit_cards","m_sit_drink","m_sit_talk"]:I===3?["m_sit_sew","m_sit_talk","m_sit_drink"]:["m_sit_eat","m_sit_drink","m_sit_talk","m_sit_eat"]);r(L,F,N*.62,0,P+e(.05),N>0?re:0)}}else n.side("ditty_bags",h,S,b,1.55,.06)}let E=b*(ze(M,ct(h,M)+.3)-3.9);(w+(b>0?0:1))%2&&n.hang("gun_tools",h,M+.95,b*(ze(M,ct(h,M)+1.8)-2.2),0),w%3===0?n.put("match_tub",h,M+.55,E,0,{nudge:.5,solid:!0,quiet:!0}):w%3===1&&n.put("bucket_water",h,M-.4,E,n.r()*6)})})},l=h=>{for(let u of fi)o(v=>{let y=v*(u.d/2+.34);u.ladder||n.put(h==="lower"?"shot_garland":"shot_garland_12",h,u.x,y,0,{check:!0,solid:!0,quiet:!0,nudge:.2})})};a("lower",-22,7,.62),a("middle",-15,17,.34),a("upper",-12,.5,.2);for(let h of["lower","middle","upper"])l(h);for(let[h,u,v]of[[-17.5,1.5,"chest"],[-17.5,-1.5,"chest_cards"],[-15.2,1.3,"chest_green"],[-14.8,-1.4,"chest_blue"],[-10,1.7,"chest"],[-10.1,-1.8,"chest_open"],[-4.6,2.7,"chest_blue"],[-4.5,-2.7,"chest"],[4.4,2.1,"chest"],[4.2,-2.2,"chest_green"],[8.2,-2.1,"chest_cards"],[11.9,2.1,"chest"],[15.4,-1.6,"chest_blue"],[15.4,1.6,"chest_open"],[16.4,-2.4,"chest"]])n.put(v,"lower",h,u,n.r()<.5?0:re);s("m_sit_cards","lower",-17.5,-2.15,-rt,"day",{lift:-.06}),s("m_sit_drink","lower",-18.3,-1.4,0,"day",{lift:-.06}),s("m_talk","lower",-16.4,-2.1,2.4),s("m_arms","lower",-16.3,1.8,2.8);{let h=n.put("chess_table","lower",-14,.2,0,{nudge:1});n.on(h,"stool",0,0,.64,0,{minor:!1}),n.on(h,"stool",0,0,-.64,0,{minor:!1}),r(h,"m_chess_move",0,0,.63,rt),r(h,"m_chess_think",0,0,-.63,-rt),r(h,"m_chess_watch",-.85,0,.05,.05),r(h,"m_arms",-.8,0,1,.75)}for(let h=8.5;h<20.2;h+=2.45)for(let v=-3.3;v<=3.3;v+=.55)fi.some(y=>Math.abs(h-y.x)<y.w/2+.9&&Math.abs(v)<y.d/2+1.1)||Math.abs(v)<.3||n.hang(n.r()<.62?"m_hammock":"hammock_empty","lower",h+e(.06),v,n.r()<.5?0:re,{minor:!1,state:"dark"});for(let h of[-13.2,-7.4,2.6,9])n.hang("shirt_line","lower",h,h%2?2.5:-2.5,e(.1),{drop:.02,state:"sun"});n.put("grog_tub","lower",-11,2.6,0),s("m_sit_drink","lower",-10.7,3.3,rt,"day",{lift:-.5});let c=ti.main.x;n.put("scuttlebutt","lower",.35,-2.6,0),o(h=>{n.put("pump_case","lower",c+1.25,h*1.55),n.put("pump_case","lower",c-1.3,h*1.55),n.put("pump_winch","lower",c,h*1.95,rt,{nudge:.3})}),n.put("pump_dale","lower",c+1.6,3.2,0,{quiet:!0}),n.put("bitts","lower",20.9,0),n.put("cable_coil","lower",23.8,2,1,{s:.75}),n.put("hawser_heap","lower",23.6,-1.9,0),n.put("sty","lower",25,0,0,{nudge:.8});for(let[h,u,v,y]of[["pig",24.7,.3,.4],["piglet",25.3,-.35,2],["piglet",25.55,.1,3.4],["piglet",24.5,-.4,5]])n.put(h,"lower",u,v,y,{state:"day"});n.put("hay_bale","lower",22.4,3.3,.4),n.put("bucket_water","lower",23.7,.8),s("m_carry_bucket","lower",22.6,-.9,.2);{let h=n.put("table_bare","lower",-26,0,rt);r(h,"m_mid_sit",0,0,.78,rt),r(h,"m_mid_sit",-.45,0,-.78,-rt);for(let[u,v]of[[0,.72],[-.45,-.72],[.45,-.72],[.5,.72]])n.on(h,"stool",u,0,v,0,{minor:!1})}for(let[h,u,v,y]of[["musket_rack",-26.9,3.4,0],["cutlass_rack",-26.9,-2.4,0],["officer_trunk",-24.4,3.6,rt],["chest_blue",-24.4,-3.6,rt],["arms_chest",-26.7,4.6,0],["pike_rack",-24.1,1.6,0]])n.put(h,"lower",u,v,y);n.hang("cot","lower",-26.2,-4.3,0),n.fix("pistol_board","lower",-23.68,-2.2,1,-rt),n.fix("coat_pegs","lower",-23.7,3.2,1.65,-rt),n.put("cartridge_box","lower",-24.2,-1.5),s("m_officer","lower",-25,2.4,2.2),n.put("stove","middle",20.88,0,0,{nudge:.1,s:.88}),s("m_cook","middle",18.35,1.75,.2,"all",{nudge:.8}),s("m_basket","middle",22.9,1.9,2.8,"day"),n.put("chopping_block","middle",23.3,1.1),n.put("galley_table","middle",23.6,2.6,.1),n.put("steep_tub","middle",23.6,-1.9),n.put("coal_heap","middle",21.8,-2.7,0),n.put("firewood","middle",20.3,-2.5,0),n.hang("hams","middle",22.9,-.9,rt),n.hang("pan_rail","middle",21.9,1.75,0,{drop:.1}),n.hang("herbs","middle",24.3,1.8,.4),n.put("dresser","middle",16.55,-.95,rt,{nudge:.2}),n.put("store_shelves","middle",16.55,.98,rt,{nudge:.3,s:.9}),n.put("barrel_open_flour","middle",25,1),n.put("barrel_open_beef","middle",24.9,-.4),n.put("sacks","middle",25.4,-2,1),n.put("barrel_water","middle",22.2,3.4),n.put("crate_cabbage","middle",25,3.2,-.6),n.put("basket_bread","middle",23,3.6),n.put("coop","middle",26.4,.9,-rt),n.put("coop","middle",26.4,-.9,-rt);for(let[h,u,v,y]of[["hen",25.6,.5,2.6],["hen_white",25.8,-.5,1],["cat_ginger",18.75,-1.55,0]])n.put(h,"middle",u,v,y,{state:"day"});s("m_hips","middle",17.6,2.7,-.6),s("m_carry_sack","middle",15.4,-2.6,.3),n.put("capstan_bars","middle",-6.4,2.3,0),n.put("capstan_bars","middle",3.9,-2.4,0),n.put("scuttlebutt","middle",-4.6,-1.7,0),n.put("grog_tub","middle",.2,2.4,0),s("m_marine","middle",.2,3.1,-rt,"all"),s("m_talk","middle",-.7,2.5,.1),s("m_stand","middle",-1.1,3.2,.5);for(let[h,u,v]of[["chest",-10.3,1.7],["chest_cards",-10.2,-1.8],["chest_green",-13.9,1.9],["chest",12,-2.2],["chest_open",15.6,1.9],["hammock_rolls",-13.8,-2],["hammock_rolls",8.2,2.2]])n.put(h,"middle",u,v);{let h=n.put("chest","middle",8.1,-2.4,0);r(h,"m_sit_fiddle",0,-.06,.12,-rt),s("m_dance","middle",7.7,-3.6,rt),s("m_arms","middle",9,-3.5,1.9),s("m_sit_deck","middle",6.7,-3.4,.7)}{let h=n.put("chess_table_fine","middle",-26,1.5,0,{nudge:1.2});n.on(h,"chair",0,0,.72,re,{minor:!1}),n.on(h,"chair",0,0,-.72,0,{minor:!1}),r(h,"m_officer_chess",0,0,.66,rt),r(h,"m_officer_chess_think",0,0,-.66,-rt)}let d=n.put("table_wardroom","middle",-23.6,0,0,{nudge:.3});for(let h=0;h<6;h++)o(u=>{n.on(d,h%2?"chair":"chair_red",-2.15+h*.86,0,u*.86,u>0?re:0,{minor:!1}),(h*3+(u>0?1:0))%4===0&&r(d,t(["m_officer_sit","m_officer_write"]),-2.15+h*.86,0,u*.8,u>0?rt:-rt)});n.put("sideboard","middle",-17.3,-2.45,0,{nudge:.3}),n.put("bookcase","middle",-17.5,2.55,re,{nudge:.3}),n.put("wine_cooler","middle",-20.7,2.35),n.put("floorcloth","middle",-23,0,0),n.put("floorcloth","middle",-26,0,0),n.put("locker_seat","middle",-27.7,0,rt,{nudge:.4}),n.fix("painting_sea","middle",-24.3,-2.86,1.35,0),n.fix("painting_lady","middle",-21.6,-2.86,1.35,0),n.fix("barometer","middle",-23.3,2.86,1.35,re),n.fix("sword_rack","middle",-25.6,2.86,1.5,re),s("m_officer","middle",-19.9,-1.6,.4),n.put("dog","middle",-20.8,-2.2,.8,{state:"day"});for(let[h,u]of[[-24.5,1],[-24.6,-1],[-19.4,-1],[-16.4,-1]])n.hang("cot","middle",h,u*5,h>-20?rt:0,{minor:!1}),n.put("officer_trunk","middle",h+.4,u*6.1,0,{nudge:.8}),n.put("washstand","middle",h-1.1,u*3.5,0,{nudge:1.4}),n.side("shelf_officer","middle",h,u,1.35,.12),n.fix("coat_officer","middle",h+.9,u*2.98,1.55,u>0?0:re),n.put("commode","middle",h+1.2,u*4.4,rt,{nudge:.7,quiet:!0});{let h=n.put("desk","middle",-25.9,5.9,rt,{nudge:.9});r(h,"m_officer_write",0,0,.95,rt),n.on(h,"chair",0,0,.95,re,{minor:!1})}n.put("store_shelves","middle",-16.3,6,-rt,{nudge:.6}),n.put("crate_bottles","middle",-16.7,4.3),n.put("barrel","middle",-19,6.2,0,{nudge:.8}),n.put("basket_apple","middle",-16.7,3.5),n.put("cheeses","middle",-17,5.2),n.put("carpet","upper",-26.1,0,rt);{let h=n.put("desk_writing","upper",-26.3,0,rt,{nudge:.2});n.on(h,"armchair",0,0,-.75,0,{minor:!1}),r(h,"m_nelson_write",0,0,-.68,-rt)}n.put("locker_seat","upper",-28.1,2,rt,{nudge:.4}),n.put("locker_seat","upper",-28.1,-2,rt,{nudge:.4}),n.put("settee","upper",-26.2,-5.4,0,{nudge:.6}),n.put("globe","upper",-24.3,2.2),n.put("bookcase","upper",-23.85,-2.6,-rt,{nudge:.3});{let h=n.put("table_round","upper",-25.6,4.3,0);for(let u of[.3,2.4,4.5])n.on(h,"armchair",Math.cos(u)*.95,0,Math.sin(u)*.95,-u-rt,{minor:!1})}n.put("sideboard","upper",-23.95,-5,-rt,{nudge:.4}),n.put("sextant_table","upper",-27.9,4.4,rt),n.put("chronometer","upper",-24,3.5,-rt,{nudge:.4}),n.put("officer_trunk","upper",-27.8,-3.9,rt),n.fix("painting_lady","upper",-23.69,1.5,1.35,-rt),n.fix("barometer","upper",-23.69,-1.5,1.35,-rt),n.fix("painting_sea","upper",-23.69,5.3,1.35,-rt),n.fix("coat_admiral","upper",-23.72,2.5,1.7,-rt),s("m_officer","upper",-25,-1.3,2.7),n.put("dog_bed","upper",-27.6,-1.2);{let h=n.put("table_dining_laid","upper",-21.7,0,rt,{nudge:.3});for(let u=0;u<5;u++)o(v=>{n.on(h,"chair_red",-1.35+u*.68,0,v*.88,v>0?re:0,{minor:!1}),(u+(v>0?0:1))%3===0&&r(h,t(["m_officer_sit","m_mid_sit"]),-1.35+u*.68,0,v*.82,v>0?rt:-rt)});n.put("floorcloth","upper",-21.7,0,0)}n.put("sideboard","upper",-23.2,2.7,rt,{nudge:.5}),n.put("wine_cooler","upper",-19.3,2.2),n.fix("painting_sea","upper",-18.68,.3,1.35,-rt),n.fix("clock_bracket","upper",-18.75,3.1,1.2,-rt),n.put("crate_bottles","upper",-19.1,3.6,0,{nudge:.8}),s("m_marine","upper",-13.2,-1.3,0,"all"),n.hang("cot_nelson","upper",-16.55,4.3,rt,{minor:!1}),n.put("washstand","upper",-18.2,2,rt,{nudge:.4}),n.put("commode","upper",-16.1,6,-rt,{nudge:.5}),n.put("officer_trunk","upper",-16.1,2.3,rt,{nudge:.4}),n.fix("mirror","upper",-18.52,2.9,1.4,rt),n.fix("coat_admiral","upper",-15.72,3.1,1.7,-rt),n.put("chair","upper",-17.9,3,.6,{nudge:.5});{let h=n.put("desk","upper",-16.3,-2.9,re,{nudge:.6});r(h,"m_officer_write",0,0,.95,rt),n.on(h,"chair",0,0,.95,re,{minor:!1})}n.put("bookcase","upper",-14.05,-4,-rt,{nudge:.5}),n.put("chest_open","upper",-16.4,-.5,rt,{nudge:.6}),n.fix("coat_pegs","upper",-13.82,.2,1.65,-rt),n.put("musket_rack","upper",-18.2,-.4,rt,{nudge:.5});{let h=n.put("sail_bench","upper",8.2,-3.1,0,{nudge:.5});r(h,"m_sit_sew",-.45,-.05,0,-rt),n.put("sail_bundle","upper",8.2,2.3,0,{nudge:.8,s:.8})}n.put("sawhorses","upper",1.6,-3.2,0,{nudge:.9,s:.85}),s("m_saw","upper",2.6,-3.6,-1.2),n.put("cooper","upper",11.9,3,.4,{nudge:.6}),s("m_hammer","upper",11.1,3.3,.4),n.put("grindstone","upper",12,-3,.3),n.push("spare_spars","qd",n.matrix(8.6,ct("qd",8.6)+.34,4.35),"all"),n.push("spare_spars","qd",n.matrix(8.6,ct("qd",8.6)+.34,-4.35),"all"),n.put("goat","upper",14.6,2,2.6,{state:"day"}),n.put("sheep","upper",14.6,-2,.6,{state:"day"}),n.put("sheep","upper",15.2,-2.7,2.2,{state:"day"}),n.put("hay_bale","upper",16.4,2.1,.3,{nudge:.9}),n.put("wash_tub","upper",.4,2.9),s("m_scrub","upper",-.6,-2.6,.2),s("m_scrub","upper",-1,-3.4,.1),n.put("holystones","upper",-1.8,-2.2),s("m_swab","upper",.4,-3.6,.6);for(let h of[5,9,13])n.hang("shirt_line","upper",h,h===9?-5.2:5.4,0,{drop:.05});for(let[h,u,v]of[["coop",16.8,-3.1],["barrel_stack",20.4,1.2],["crates",20.3,-2.2],["rope_coil",18.9,2.6],["rope_coil_tar",19.6,2.9],["chest_cards",-10.2,1.8],["chest_blue",-10.4,-1.7],["fire_bucket",-3.9,1.7],["mop_bucket",-4.3,-1.6],["hammock_rolls",-6.4,1.9],["scuttlebutt",-5.5,-1.3],["shot_pile",-.2,.9]])n.put(h,"upper",u,v,0);s("m_stand","upper",-9.5,2.5,-2),s("m_talk","upper",-10.3,2.6,.2),s("m_basket","upper",17.6,2.3,2.9);for(let[h,u,v]of[[24,1.35,1],[24,2.25,1],[24,3.15,0],[26.1,1.35,0],[26.1,2.25,1]])n.hang("cot","upper",h,u,0,{minor:!1}),v&&n.hang("m_patient","upper",h+.02,u,re,{state:"day"});n.put("medicine_chest","upper",23,4.6,rt,{nudge:.7}),n.put("table_small","upper",24.4,4.2,0,{nudge:.6}),n.put("bandages","upper",25.6,3.4),n.put("bucket_water","upper",25.2,.95),s("m_surgeon","upper",24.5,3.62,rt,"day",{nudge:.4}),n.put("stool","upper",25.4,4),n.put("hawser_heap","upper",25.5,-2.2,.5),n.put("sail_bundle","upper",24,-2.7,.3),n.put("blocks","upper",24.6,-1.1);{let h=n.put("table_chart","qd",-26,0,rt,{nudge:.3});n.on(h,"armchair",0,0,-.95,0,{minor:!1}),n.on(h,"chair",.5,0,.9,re,{minor:!1}),r(h,"m_officer_write",0,0,-.92,-rt)}n.put("carpet","qd",-26,0,rt,{s:.9}),n.put("locker_seat","qd",-28.4,0,rt,{nudge:.6}),n.put("settee","qd",-25.4,4.9,re,{nudge:.8}),n.put("bookcase","qd",-23.5,2.4,-rt,{nudge:.3}),n.put("desk","qd",-24.6,-4.8,0,{nudge:.8}),n.put("globe","qd",-24.2,-1.7),n.fix("painting_sea","qd",-23.29,-2,1.35,-rt),n.fix("sword_rack","qd",-23.29,3.7,1.4,-rt),n.fix("barometer","qd",-23.29,1.2,1.3,-rt);{let h=n.put("table_round","qd",-21.9,-3,0,{nudge:.5});for(let u of[.8,2.4,3.9,5.5])n.on(h,"chair",Math.cos(u)*.88,0,Math.sin(u)*.88,-u-rt,{minor:!1});r(h,"m_officer_sit",Math.cos(2.4)*.82,0,Math.sin(2.4)*.82,-2.4+re)}n.put("sideboard","qd",-22.9,-4.9,rt,{nudge:.6}),n.put("wine_cooler","qd",-19.6,-2.1,0,{nudge:.5}),n.hang("cot","qd",-21.7,3.2,0,{minor:!1}),n.put("washstand","qd",-22.8,2.1,rt,{nudge:.4}),n.put("officer_trunk","qd",-22,4.7,0,{nudge:.6}),n.fix("coat_officer","qd",-19.58,2.6,1.55,-rt),o(h=>{let u=n.put("desk","qd",-15.6,h*2.5,h>0?0:re,{nudge:.6});u&&(n.on(u,"windsor",0,0,.9,re,{minor:!1}),h>0&&r(u,"m_officer_write",0,0,.92,rt)),n.hang("cot","qd",-16,h*5,0,{minor:!1,drop:-.05}),n.put("chest_green","qd",-16.6,h*5.6,0,{nudge:.9,quiet:!0}),n.side("shelf_officer","qd",-15.9,h,1.3,.12)}),s("m_helm","qd",we-1.55,1,0,"all",{nudge:.2}),s("m_helm","qd",we-1.55,-1,0,"all",{nudge:.2}),s("m_nelson","qd",-7.9,2.1,.5,"battle"),s("m_captain","qd",-7,2.9,2.6,"all",{nudge:.4}),s("m_officer_glass","qd",-5.2,-2.6,-1,"all"),s("m_mid","qd",-10.4,-2.3,.4,"all"),s("m_marine","qd",-12.6,2,0,"all"),s("m_marine","qd",-12.6,-2,0,"all"),n.put("grating_a","qd",-11.55,0,0,{solid:!1}),n.put("grating_b","qd",-5.4,0,0,{solid:!1}),n.put("log_reel","qd",-10.7,1.5),n.put("telescope","qd",-10.9,-.6,.6,{lift:.22}),n.put("flag_locker","poop",-27.4,0,rt,{nudge:.8});for(let[h,u,v]of[["shot_garland_12",-9.9,2.8],["shot_garland_12",-9.9,-2.8],["fire_bucket",-4,1.7],["fire_bucket",-4,-1.7],["flemish_coil",-1,2],["flemish_coil",-1,-2],["bucket_sand",-6.3,1.9]])n.put(h,"qd",u,v,0);s("m_haul1","qd",-.6,2.9,re-.1),s("m_haul2","qd",.35,2.95,re-.1,"day",{nudge:.3}),s("m_haul3","qd",-.6,-2.9,re),s("m_coil","qd",-3,-2.9,1.2),s("m_swab","qd",-6.8,-3.2,2);for(let[h,u,v,y]of[["m_rail",4.5,1,-rt],["m_pipe",5.4,1,.6],["m_marine",2.2,1,-rt],["m_carry_cask",9,1,0],["m_stand",12.4,1,2.4],["m_carry_sack",6,-1,0],["m_rail",10.2,-1,rt],["m_point",11,-1,.9],["m_sit_deck",13.3,-1,1.4],["m_marine",2.2,-1,rt]])s(h,"qd",u,v*(ze(u,ct("qd",u)+1)-(h==="m_rail"?.75:1.1)),y,h.includes("marine")?"all":"day",{nudge:h==="m_rail"?.2:.6});for(let[h,u,v]of[["rope_coil",18.2,2.2],["rope_coil_tar",18.2,-2.3],["shot_garland_12",19.7,2.9],["flemish_coil",24.6,1.6],["flemish_coil",24.6,-1.6],["hawser_heap",25.6,0],["bucket_water",19.6,-2],["tar_barrel",17.6,-3.4],["paint_pots",17.2,2.9],["blocks",25.2,-2.2]])n.put(h,"qd",u,v,n.r()*3);s("m_lookout","qd",26.2,.6,.15,"all"),s("m_coil","qd",24,-2,.6),s("m_sit_sew","qd",18.1,-1.2,2.2,"day",{lift:-.4}),s("m_barber","qd",24.4,2.6,.4),s("m_talk","qd",20,-2.6,-2),s("m_arms","qd",19.1,-2.8,.2),s("m_haul2","qd",17.4,1.7,.1);for(let[h,u,v,y]of[["arms_chest",-21.5,1.2,0],["arms_chest",-21.5,-1.2,0],["flemish_coil",-25.2,2.4,0],["flemish_coil",-25.2,-2.4,0],["coop",-24.6,0,0],["signal_bundle",-26.4,1.5,.4],["rope_coil",-16.2,1.9,0],["rope_coil",-16.2,-1.9,0],["telescope",-21.4,1.2,.3]])n.put(h,"poop",u,v,y,h==="telescope"?{lift:.63}:{});s("m_mid","poop",-26.2,-1.4,2.8,"all"),s("m_officer_glass","poop",-24.5,3.4,2.4,"all"),s("m_marine","poop",-28,1.8,re,"all"),s("m_marine_rest","poop",-18,3.2,-.7),s("m_marine_rest","poop",-17.2,3.9,2.2),s("m_haul1","poop",-20.6,-3.4,.2),s("m_rail","poop",-22.5,-ze(-22.5,ct("poop",-22.5)+1)+.72,rt,"day",{nudge:.15});for(let[h,u,v]of[["hen",-24,.7],["hen_white",-25.3,-.6]])n.put(h,"poop",u,v,n.r()*6,{state:"day"});n.put("surgeon_table","orlop",-15.6,0,0,{nudge:.3,state:"battle"}),n.put("surgeon_tools","orlop",-17.3,.95,0,{nudge:.4,state:"battle"}),n.put("operating_tub","orlop",-14.3,.95,0,{state:"battle"}),n.put("bandages","orlop",-14.2,-.95),n.put("bucket_water","orlop",-16.6,-.95),n.put("lantern_deck","orlop",-17.6,-.9),n.put("m_operated","orlop",-15.6,0,0,{state:"battle",lift:.02}),s("m_surgeon","orlop",-15.6,.85,rt,"battle",{nudge:.3}),s("m_surgeon","orlop",-15.1,-.85,-rt,"battle",{nudge:.3});{let h=n.put("table_small","orlop",-15.6,0,rt,{nudge:.3,state:"day"});n.on(h,"bandages",0,.75,0,.4,{state:"day",s:.7})}s("m_mid","orlop",-17.3,.2,0,"day",{nudge:.5});for(let[h,u,v]of[[-9.7,2.2,0],[-9.6,3.3,.1],[-9.7,-2.3,.05],[-7.2,2.4,0],[-7,3.5,0],[-5.8,-2.6,.2],[-7.3,-3.6,0],[-9.8,-3.5,0],[-4.7,3,.1]])n.put("pallet","orlop",h,u,v,{state:"battle",nudge:.4}),n.put("m_wounded","orlop",h,u,v,{state:"battle",nudge:0,lift:.02});s("m_carry_bucket","orlop",-11,2.5,2.6,"battle"),s("m_talk","orlop",-8.4,-2.9,.4,"battle");{let h=n.put("table_bare","orlop",-14,-4,0,{nudge:.4});for(let[u,v]of[[-.45,.8],[.45,.8],[0,-.8]])n.on(h,"stool",u,0,v,0,{minor:!1});r(h,"m_mid_sit",-.45,0,.84,rt,{state:"day"}),r(h,"m_mid_sit",0,0,-.84,-rt,{state:"day"})}for(let[h,u,v]of[["chest_blue",-16.3,-5],["chest",-11.7,-4.9],["officer_trunk",-11.8,-2.5],["chest_open",-16.3,-2.4]])n.put(h,"orlop",u,v,rt,{nudge:.6});n.hang("hammock_empty","orlop",-14,-5.4,0),n.hang("lantern_brass","orlop",-13,-3.6),n.fix("coat_pegs","orlop",-16.92,-3.6,1.45,rt),n.fix("cutlass_rack","orlop",-11.12,-3.9,.1,-rt,{s:.8});for(let[h,u]of[[-25.9,-2.9],[-26.3,-1],[-26.3,1.3],[-24.3,-3.3],[-24.3,-1.2]])n.put("bread_bin","orlop",h,u,rt,{nudge:.3});n.put("barrel_open_biscuit","orlop",-24.1,.9,0,{nudge:.3}),n.put("sacks_flat","orlop",-26,3.2,rt,{nudge:1,s:.7}),n.put("rat","orlop",-23.9,.4,2,{state:"all"}),n.put("slop_shelves","orlop",-22.3,-5.5,0,{nudge:.8,s:.9}),n.put("purser_desk","orlop",-21,-2.2,re,{nudge:.5}),s("m_purser","orlop",-21,-3.2,-rt,"day",{nudge:.5}),n.put("candle_box","orlop",-22.9,-2.3),n.put("scales","orlop",-22.9,-3.8,rt,{nudge:.6}),n.put("chest","orlop",-20.7,-4.4,rt,{nudge:.6}),n.put("marine_shelves","orlop",-19.3,-5.7,0,{nudge:.8}),n.put("chest_green","orlop",-19.6,-2.2,0,{nudge:.6}),n.put("musket_rack","orlop",-19.8,-3.8,rt,{nudge:.6}),n.put("store_shelves","orlop",-22.4,5.4,re,{nudge:.8}),n.put("cheeses","orlop",-21.55,2),n.put("crate_bottles","orlop",-21.55,2.8,rt),n.hang("cot","orlop",-20.3,4.6,rt,{minor:!1}),n.put("medicine_chest","orlop",-18.7,5,-rt,{nudge:.8}),n.put("table_small","orlop",-19.4,2.3,0,{nudge:.5}),n.put("stool","orlop",-19.4,2.9),n.put("bookcase","orlop",-20.7,2.4,rt,{nudge:.5,s:.95}),n.put("cartridge_rack","orlop",-22.4,-1.1,0,{nudge:.3,s:.8});for(let h of[-.6,-.1])n.put("powder","orlop",-21.6,h,0,{nudge:.3});for(let h of[2.7,11.4])o(u=>n.put("cable_coil","orlop",h,u*4.4,h*u,{nudge:.5}));for(let[h,u,v,y]of[["hawser_heap",4,2.4,0],["rope_reel",8.1,-2.6,0],["rope_coil_tar",4.2,-2.6,0],["spare_spars",-5.4,5,.05],["crates",-9.4,4.7,0],["barrel_stack",-7.2,-4.9,.4],["barrel",-5.9,-5,0],["barrel",-5.2,-4.8,0],["sacks",-9.2,-5,0],["crate_lemons",-3.4,4.6,.1],["crate_oranges",-1.9,3.6,.2],["sack_potato",-3.2,-4.8,0],["sack_onion",-2.4,-4.9,0],["barrel_open_apples",-1.6,-4.8,0],["canvas_bolts",-.8,4.8,0],["pump_case",-3.3,1.1,0],["pump_case",-1.5,-1.1,0],["fire_bucket",-4.6,1.4,0],["firewood",12.4,2.7,rt],["cat",0,2.2,1]])n.put(h,"orlop",u,v,y,{nudge:.6,...h==="cat"?{state:"all"}:{}});s("m_carry_cask","orlop",-3,3,re),s("m_carry_sack","orlop",9.9,2.9,re),s("m_sit_deck","orlop",.2,-3,1),n.put("blocks_rack","orlop",15.9,5,re,{nudge:.8}),n.fix("rope_wall","orlop",14.08,3.6,-.02,rt,{s:.92}),n.put("rope_coil","orlop",16.6,2.4),n.put("rope_coil_tar","orlop",16.7,3.4),n.put("tar_barrel","orlop",14.6,4.4,0,{nudge:.6}),n.put("blocks","orlop",15.4,3.6),n.put("paint_pots","orlop",14.8,2.4),s("m_coil","orlop",15.8,2.4,.4),n.put("workbench","orlop",15.8,-4.3,re,{nudge:.6}),s("m_plane","orlop",15.7,-3.2,rt,"day",{nudge:.5}),n.fix("tool_wall","orlop",17.42,-3.6,1.05,-rt,{s:.85}),n.put("timber","orlop",15.8,-5.3,0,{nudge:.6,s:.8}),n.put("shot_plugs","orlop",14.6,-2.4,rt,{nudge:.5}),n.put("sail_stack","orlop",19.2,3.2,0,{nudge:.6,s:.85}),n.put("sail_bundle","orlop",19.2,1.3,0,{nudge:.5,s:.85}),n.put("canvas_bolts","orlop",18.1,2.2,rt,{nudge:.5}),n.put("rope_reel","orlop",19.6,-3.4,rt,{nudge:.6}),n.put("rope_coil","orlop",18.4,-3.2,0,{nudge:.5}),n.put("rope_coil","orlop",19.6,-2.1,0,{nudge:.5}),n.put("blocks","orlop",19.9,-1),n.fix("rope_wall","orlop",20.5,-2.2,-.02,-rt,{s:.9}),n.put("cartridge_rack","orlop",21.7,1,re,{nudge:.4,s:.9});for(let h of[-1.3,1.3])n.put("powder","orlop",21.2,h,0,{nudge:.3});for(let h of[-.9,.9])n.put("cartridge_box","orlop",22.6,h);let f=(h,u,v)=>Math.abs(u)>1+v&&!(Math.abs(h-c)<3.1&&Math.abs(u)<2.7+v)&&!(h>-.4&&h<4&&u<.4&&u>-5.6),m=(h,u,v,y,_)=>{for(let M=h;M<=u;M+=y+.06)for(let w=0;w<3;w++){let S=-5.3+_+w*_*1.75,b=ze(M+y/2,S)-.16,E=ze(M-y/2,S)-.16,R=Math.min(b,E)-_;for(let I=1.1+_+w%2*_;I<=R-(w===2?.8:0);I+=2*_+.02)o(L=>{if(!f(M,L*I,_)||n.r()<.02*w)return;let N=n.matrix(M+e(.03),-5.3+w*_*1.75,L*I,n.r()<.5?0:re);n.push(v,"hold",N,"all"),w===0&&n.solids.push({...n.footprint(v,N,1),level:"hold",state:"all",name:v})})}};m(5.1,13.8,"leaguer",1.6,.52),m(-18.4,-10.2,"butt",1.3,.42),m(-9,-6.2,"hogshead",1,.36);for(let[h,u,v,y]of[["shot_locker",-5.3,.95,rt],["shot_locker",.35,1.5,rt],["ballast_pigs",-5.7,2.6,0],["sacks_flat",1.6,2.4,0],["sacks_flat",2.8,2.5,.1],["sacks",1.4,3.6,0],["barrel_open_beef",2.6,3.7,0],["crates",3.2,4.4,0],["crate",.8,4.4,0],["barrel",4,1.7,0],["barrel",4.4,2.4,0],["lantern_deck",4.3,1.1,0],["rat",5,.7,1],["rat",-8,-.6,3],["barrel_water",4.4,-1.5,0],["bucket",4.2,-.8,0]])n.put(h,"hold",u,v,y,{nudge:.8});s("m_carry_cask","hold",3.4,.7,re,"all"),s("m_hips","hold",6.2,-.4,2.6,"all"),s("m_carry_bucket","hold",-9.2,.3,.1,"all"),n.put("filling_table","hold",16.4,-1.9,0,{nudge:.5}),n.put("cartridge_rack","hold",17.6,1.9,re,{nudge:.5,s:.9}),n.put("light_room","hold",15.5,1.7,rt,{nudge:.5}),n.put("powder_open","hold",15.6,-1.3,0,{nudge:.4}),n.put("felt_slippers","hold",15.3,.7,.4),n.put("cartridge_box","hold",17.4,-.8),s("m_boy","hold",16.8,.6,re,"all");for(let h=18.5;h<21.6;h+=.44)for(let u=0;u<2;u++){let v=Math.min(2.7,ze(h,-5.1)-.3);for(let y=.75;y<=v;y+=.43)o(_=>{let M=n.matrix(h,-5.3+u*.57,_*y);n.push("powder","hold",M,"all"),u||n.solids.push({...n.footprint("powder",M,1),level:"hold",state:"all",name:"powder"})})}for(let[h,u,v,y]of[["lower",-21,22,"lantern"],["middle",-14,24,"lantern"],["upper",-12.5,1,"lantern"],["upper",17,26,"lantern"],["orlop",-10,13,"lantern"],["hold",-17,14,"lantern"]])for(let _=u,M=0;_<=v;_+=3.4,M++)(!fi.some(w=>Math.abs(_-w.x)<w.w/2+.2)||h==="hold")&&n.hang(y,h,_,M%2?1.05:-1.05,0,{minor:!1});for(let[h,u,v]of[["middle",-23,0],["middle",-26.5,0],["middle",-24.6,4.6],["middle",-18,4.6],["middle",-24,-4.6],["middle",-18.4,-4.6],["upper",-26,1.6],["upper",-26.4,-3],["upper",-21.6,0],["upper",-17.2,3.4],["upper",-16.2,-3],["qd",-26,0],["qd",-21.6,-3.6],["qd",-21.3,3.8],["qd",-15.8,3],["qd",-15.8,-3],["orlop",-15.6,0],["orlop",-21,-3.8],["orlop",-22,3.6],["orlop",-19.6,3.8],["orlop",15.8,3],["orlop",15.8,-3],["orlop",19,2],["orlop",19,-2],["lower",-26,.4]])n.hang("lantern_brass",h,u,v,0,{minor:!1});for(let h of di())o(u=>{let v=h.tier,y=v.deck,_=new A(...(R=>[-R,0,u])((Tt(h.x+.05,h.y)-Tt(h.x-.05,h.y))/.1)).normalize(),M=Math.atan2(-_.z,_.x),w=Tt(h.x,h.y),S=new A(-_.z,0,_.x),b=(R,I,L,N=0,P={})=>{let F=h.x+_.x*-I+S.x*L,U=u*w+_.z*-I+S.z*L;s(R,y,F,U,M+N,"battle",{nudge:.35,...P})},E=Math.round((h.x-v.x0)/v.dx);if((E+(u>0?0:1))%2){b("m_spike",v.len*.8,1.05,.9);return}b("m_lanyard",v.len+1.8,.1),b("m_tackle",v.len*.7,1.15,re),b("m_tackle",v.len*.7,-1.15,re),b("m_shot",1.2,1.1,-.6),b("m_ram",1.6,-1.12,.1),E%4===0&&b("m_boy",v.len+1.8,1,.4)});o(h=>{for(let u=-27;u<-14.5;u+=1.5)s("m_marine_fire","poop",u,h*(ze(u,ct("poop",u)+1)-.55),h>0?-rt:rt,"battle",{nudge:.2});for(let u=2.4;u<15;u+=1.7)s("m_marine_fire","qd",u,h*(ze(u,ct("qd",u)+1)-.55),h>0?-rt:rt,"battle",{nudge:.2})});for(let[h,u,v,y]of[["lower",-1,3.2,.5],["lower",9,-2.6,2],["middle",-9,2.6,1],["middle",12,2.5,3],["upper",-6,2.6,.4],["upper",6,-3,2.6]])s("m_boy",h,u,v,y,"battle");let p=h=>h<we?"poop":"qd",g=(h,u,v)=>{let y=Math.max(2,Math.round((u-h)/.3)),_=[];for(let M=0;M<=y;M++){let w=h+(u-h)*M/y,S=ct(p(w),w)+.95;_.push(new A(w,S,v*(ze(w,S)-.09)))}for(let M=0;M<y;M++){let w=_[M],S=_[M+1],b=n.matrix((w.x+S.x)/2,(w.y+S.y)/2,(w.z+S.z)/2,Math.atan2(-(S.z-w.z),S.x-w.x));n.push("pin_rail",p(w.x),b.scale(new A(w.distanceTo(S),1,1)),"all")}_.forEach((M,w)=>{!w||w===y||(n.push("pin",p(M.x),n.matrix(M.x,M.y,M.z),"all",{minor:!0}),w%2&&n.push(w%5?"hang_coil":"hang_coil_tar",p(M.x),n.matrix(M.x,M.y+.02,M.z-v*.07,rt+e(.15)),"all",{minor:w%4===1}))});for(let M=h+.7;M<u-.4;M+=2.9)n.fix("rope_coil_s",p(M),M,v*(ze(M,ct(p(M),M)+.3)-.5),.01,M)},x=di().filter(h=>h.tier.deck==="qd").map(h=>h.x).sort((h,u)=>h-u);o(h=>{for(let u=0;u<x.length-1;u++){let v=x[u]+.65,y=x[u+1]-.65;y-v>.8&&v>we+.3&&y-v<4&&g(v,y,h)}g(Yr+1.4,Zi-.4,h),g(x[x.length-1]+.7,Ti(8)-3.4,h),g(oi(10)+3,we-.8,h);for(let u=-27;u<we-2.2;u+=1.75)n.side("fire_buckets","poop",u,h,.62,.05,{s:.92})});for(let h of[ti.main.x,ti.fore.x]){n.push("fife_rail","qd",n.matrix(h,ct("qd",h)+.09,0),"all");for(let[u,v]of[[-1.7,1],[1.6,-1.1],[-1.6,-1.3]])n.fix("rope_coil","qd",h+u,v,0)}for(let h of di())o(u=>{for(let[v,y]of[[-.62,.55],[.62,.55],[0,h.tier.len+1.35]]){let _=u*(Tt(h.x,h.y)-y-(y>1?0:.2));n.fix("ring_bolt",h.tier.deck,h.x+v,_,.005,rt*u)}});for(let h of["after hatch","fore hatch","main hatch"]){let u=LM(h);u.x>Yr&&u.x<Zi&&n.push(`hatch_grate_${h.replace(" ","_")}`,"upper",n.matrix(u.x,ct("upper",u.x)+.12,0),"all")}for(let h of["middle","lower"])n.push("hatch_grate_forward_hatch",h,n.matrix(18.2,ct(h,18.2)+.12,0),"all")}var Ps=Math.PI,Ge=Ps/2;function $0(n){let t=mi(2110),e=()=>t()*Ps*2,i=x=>{x(1),x(-1)},s=x=>x[Math.floor(t()*x.length)],r={minor:!0},o=(x,h,u,v,y=0,_={})=>n.put(x,h,u,v,y,{check:!0,nudge:.6,..._}),a=(x,h,u,v,y=e(),_={})=>n.put(x,h,u,v,y,{solid:!1,minor:!0,..._}),l=(x,h,u,v,y,_="day",M={})=>n.put(x,h,u,v,y,{state:_,body:.2,nudge:.8,color:s(/stand|arms|talk|coil|haul1/.test(x)?oo:_f),...M}),c=(x,h,u)=>(n.batches.get(`mess_shelf|${x}|day|1`)||[]).some(({m:v})=>Math.abs(v.elements[12]-h)<1&&v.elements[14]*u>0),d=(x,h,u,v)=>{let y=null,_=4;for(let[M,w]of n.batches){let[S,b,E]=M.split("|");if(!(S!==x||b!==h))for(let{m:R}of w){let I=Math.hypot(R.elements[12]-u,R.elements[14]-v);I<_&&(_=I,y={m:R,level:h,state:E})}}return y||n.refused.push(`nothing called ${x} near ${u}, ${v} on ${h}`),y},f=(x,h,u,v,y)=>{for(let _=x,M=0;_<y;_+=1.25,M++)_>v&&M%u===0&&i(w=>n.hang("hammock_battens",h,_+.15,w*Math.min(3.1,ze(_,ct(h,_)+1.5)-1.6),Ge,r))};f(-26.4,"lower",1,-21,21.5),f(-26.6,"middle",2,-13,15);for(let[x,h,u]of[["lower",-21,21],["middle",-14,21],["upper",-13,21]])di().filter(v=>v.tier.name===x&&v.x>h&&v.x<u).forEach((v,y)=>i(_=>{let M=y*2+(_>0?1:0);M%3===0&&n.side("gun_horns",x,v.x+v.tier.w/2+.27,_,1.3,.05,{s:.55}),M%5===1&&n.side("crows",x,v.x-1.5,_,.45,.06),M%6===2&&x!=="upper"&&!(v.x>(x==="lower"?8:6)&&(x==="lower"||v.x<10))&&n.hang("wad_net",x,v.x-.7,_*(ze(v.x,v.y+1)-3.6),0,r),!c(x,v.x-1.5,_)&&!(x==="upper"&&v.x>5&&v.x<10)&&n.side("hat_pegs",x,v.x-1.5,_,1.62,.06,{state:"day"}),M%6===5&&x!=="upper"&&n.hang("mess_net",x,v.x-1.5,_*(ze(v.x,v.y+1)-2.7),Ge,r)}));for(let[x,h,u,v]of[["lower",-18.9,1.9,"kit_heap"],["lower",-15.8,2.2,"shoes"],["lower",-8.4,2.6,"kit_heap"],["lower",-4,-3,"shoes"],["lower",5.4,2.6,"kit_heap"],["lower",8.6,2.6,"shoes"],["lower",9.4,-2.3,"kit_heap"],["lower",12,-2.4,"shoes"],["lower",14.7,2.4,"kit_heap"],["lower",17,2.6,"shoes"],["lower",19,-2.5,"kit_heap"],["middle",-11.4,2.3,"kit_heap"],["middle",-9.4,-2.6,"shoes"],["middle",4.6,2.7,"kit_heap"],["middle",11.4,2.7,"shoes"],["middle",14,-2.5,"kit_heap"],["upper",-11.6,2.5,"kit_heap"],["upper",-9.6,-2.7,"shoes"],["upper",17.6,-2.7,"kit_heap"]])o(v,x,h,u,e(),r);n.push("cables_in","lower",new ut,"riding"),n.push("hawse_plugs","lower",new ut,"passage"),n.push("hawse_holes","lower",new ut,"all");for(let[x,h]of[[25.1,.1],[24.2,.7],[25.8,-.6],[23.4,-.2]])a("straw_litter","lower",x,h);o("dice_game","lower",-5.3,3,.3,r),l("m_sit_deck","lower",-5.9,3.5,.6),l("m_sit_deck","lower",-4.5,3.4,2.7),o("oakum_pile","lower",.6,2.5,1,r),l("m_sit_deck","lower",1.4,2.7,2.8),o("mess_kids","lower",11.6,3,.2),o("broom","lower",-2.45,.56,0,r),o("laundry","lower",6.3,-2.6,.4,{nudge:1.2}),a("peelings","lower",-9.8,-3.2),a("rope_ends","lower",18,-2.9),o("grape_shot","lower",7.9,1.8,0),o("bar_shot","lower",-10,2.4,.2,r),o("rat_trap","lower",21.7,-3.4,.6,r),o("sea_boots","lower",-24.3,.9,2,r),n.fix("chart_rack","lower",-23.7,4.6,1.2,-Ge),a("coal_spill","middle",21.6,-2),a("coal_spill","middle",22.6,-2.5,1),o("ash_heap","middle",23.9,0,.4,r),o("slush_tub","middle",19.3,2.5),n.hang("ladle_rail","middle",20.2,1.65,0,{drop:.05}),o("mess_kids","middle",17.4,3.4,.1),o("mess_kids","middle",16,3.3,.2),l("m_talk","middle",16.6,2.6,.4),a("peelings","middle",24.2,2),a("peelings","middle",23.7,.5),o("sack_pease","middle",24.4,3.7),a("straw_litter","middle",26,.2),a("straw_litter","middle",25.6,-.8),o("oakum_pile","middle",-8.9,2.9,2,r),l("m_sit_deck","middle",-8.2,3.2,2.6),o("dice_game","middle",12.9,3.1,1.2,r),l("m_sit_deck","middle",13.5,3.6,2.5),o("basket_empty","middle",14.6,3,1,r),o("laundry","middle",-4.4,2.9,.3),o("broom","middle",16.1,-2.1,0,r),o("grape_shot","middle",-10.9,-3,.1);let m=(x,h)=>{let u=ph.find(v=>v.deck===x);for(let[v,y]of u.panes){let _=(v+y)/2,M=t0(_,u.lo)+Qm+.06;n.fix("curtains",x,M,_,u.hi+.05-cn(x,M,_),Ge,{s:.9,state:h})}};m("middle","day"),n.fix("chart_wall","middle",-15.88,-1.9,1.3,-Ge),n.fix("chart_rack","middle",-21.5,2.8,1.35,Ps),o("sea_boots","middle",-23.4,5.4,1,r),o("sea_boots","middle",-20.3,-5.6,2,r),o("shaving_stand","middle",-21.5,6.1,0,{nudge:.9}),o("shaving_stand","middle",-22.6,-5.6,0,{nudge:.9}),o("charts_floor","middle",-27,-1.6,.2,r),n.fix("coat_marine","middle",-17.2,-2.98,1.55,Ps,{state:"day"}),m("upper","day");{let x=d("table_round","upper",-25.6,4.3);x&&n.on(x,"decanter_tray",-.12,.755,-.28,.5)}o("charts_floor","upper",-25.3,-3.2,.5,r),n.fix("chart_wall","upper",-23.69,-3.6,1.3,-Ge),n.fix("chart_rack","upper",-23.5,-4.2,1.35,Ge),o("parrot","upper",-24.3,1.5,.6,{state:"day",nudge:.3}),o("sea_boots","upper",-17.2,6.2,1,r),o("shaving_stand","upper",-17.9,5.4,2,{nudge:.9}),n.fix("sword_rack","upper",-18.5,5,1.35,Ge),a("letters","upper",-15.4,-2.2,.4),o("charts_floor","upper",-15.2,-1,1,{...r,nudge:1.2}),a("sawdust","upper",1.6,-3,.2),a("sawdust","upper",2.5,-3.1,1.4),a("shavings","upper",.9,-3.5),a("oak_chips","upper",11.6,3.3),a("shavings","upper",12.4,2.7),o("hewn_spar","upper",-7.9,-2.5,.05),l("m_hammer","upper",-7.7,-1.8,Ge),a("oak_chips","upper",-8.4,-2.4),a("oak_chips","upper",-7.3,-2.6),o("cow","upper",16,.1,Ge,{solid:!0,state:"day",nudge:.5}),o("milking","upper",15.2,.3,2,{nudge:.6});for(let[x,h]of[[14.6,2.1],[14.8,-2.2],[15.7,-2.5],[16,.9],[15.9,-.6],[16.4,-2.9]])a("straw_litter","upper",x,h);o("spare_oars","upper",-4.6,3.2,.04,{nudge:1}),a("rope_ends","upper",7.4,-2.3),a("rope_ends","upper",8.6,3.2),o("oakum_pile","upper",-8.4,2.7,1,r),l("m_sit_deck","upper",-7.7,3.1,2.6),o("laundry","upper",-1.2,2.5,.4),o("cask_rack","upper",21.2,1.9,0,{nudge:1.4}),n.side("swab_rack","upper",4.93,1,1.75,.06),n.side("swab_rack","upper",7.98,-1,1.75,.06),n.fix("surgeon_shelf","upper",25.4,.7,1.35,0),o("basket_linen","upper",23.2,2.7,0,r),o("shoes","upper",24.9,2.8,1,r),a("rope_ends","upper",24.4,-2),o("hen_ladder","upper",17.4,-2.5,.8,r),m("qd","day"),o("watch_stand","qd",we+.62,1.2,1.3,{nudge:.4});for(let[x,h]of[["mizzen","poop"],["main","upper"]]){let{x:u,rake:v}=ti[x],y=ct(h,u)+1.1;n.fix("pikes_mast",h,u-Math.tan(v)*y,0,0,0)}n.fix("chart_wall","qd",-23.29,-4.6,1.25,-Ge,{s:.9}),n.fix("chart_rack","qd",-17.9,-4.3,1.3,Ge),o("charts_floor","qd",-27.2,2.2,.3,r),a("letters","qd",-16.2,-3.2,1.2),o("sea_boots","qd",-20.4,4.25,2,r),o("shaving_stand","qd",-20.2,3.4,0,{nudge:.7}),a("letters","qd",-15,3.7,.5);{let x=d("table_round","qd",-21.9,-3);x&&n.on(x,"decanter_tray",-.12,.755,-.28,.2)}o("deck_buckets","qd",-4.6,2.9,.1,r),o("deck_buckets","qd",-8.6,-1.6,0,r),o("signal_open","qd",-2.2,3.1,.2,r),a("rope_ends","qd",-1.4,-2.4),i(x=>o("anchor_buoy","qd",23.6,x*3.4,x*.3,{nudge:.9})),o("fish_tub","qd",20.6,3,.4,{nudge:.9}),l("m_sit_deck","qd",21.7,2.8,2.9),o("laundry","qd",24.9,.9,1.1),o("deck_buckets","qd",18.2,-3.3,.4,r),a("rope_ends","qd",24.3,-2.6),a("oak_chips","qd",17.6,2.4),o("oakum_pile","qd",19.4,.4,.6,r),o("dice_game","qd",22.7,-2.6,.7,r),o("hewn_spar","qd",16.9,-2,Ge,{nudge:1}),o("signal_open","poop",-25.5,.9,.3,r),o("signal_open","poop",-22.8,-2,2.2,r),o("deck_buckets","poop",-15.4,3.4,.2,r),o("deck_buckets","poop",-27.9,-2.6,1.2,r),o("mop_bucket","poop",-14.4,-4.2,1,r),o("hen_ladder","poop",-23.7,-.3,1,r),a("straw_litter","poop",-24.3,.4,0,{s:.7}),a("rope_ends","poop",-19.6,-2.8),o("kit_heap","poop",-17.6,2.6,.7,r),o("dice_game","poop",-17.6,3.5,.5,r),i(x=>{for(let h of[-26,-23])n.fix("swivel","poop",h,x*(ze(h,ct("poop",h)+1.4)+.1),1.2,x>0?-Ge:Ge,{s:.8})});for(let x of[5.55,8.25])i(h=>o("cable_tier","orlop",x,h*4.75,0,{nudge:.4,s:.78}));for(let x of[3.4,6.6,8.8])i(h=>n.hang("nippers_hung","orlop",x,h*3.1,Ge,r));o("gun_spares","orlop",-6.9,-2.4,.1),o("gun_spares","orlop",-8.3,3.4,1.5,{nudge:1,state:"day"}),o("iron_stores","orlop",-4,-3.3,.2,{nudge:1}),o("iron_stores","orlop",12.9,-3.2,1.3,{nudge:1}),o("cask_rack","orlop",-8.9,-3.9,0,{nudge:1.2,state:"day"}),o("cask_rack","orlop",-6.4,3.8,0,{nudge:1.2}),o("shooks","orlop",-.4,-5.2,.2,{nudge:1}),o("shooks","orlop",.4,5.1,2.8,{nudge:1}),o("sack_pease","orlop",-2.2,-3.9),o("sack_pease","orlop",-1.5,-3.6,2),o("crates","orlop",-2.4,5,.05,{nudge:1}),o("mess_kid","orlop",-5,1.9),o("basket_empty","orlop",-4.6,3.9,0,r),o("oakum_pile","orlop",.5,-3.7,.6,r),a("rope_ends","orlop",7.4,-2.1),a("rope_ends","orlop",3.6,3.2),l("m_coil","orlop",7.6,2.7,-1.5),l("m_stand","orlop",-8,1.6,2.4),a("straw_litter","orlop",-3.2,4),a("straw_litter","orlop",-8.7,4.2);for(let[x,h]of[[-1,2.7],[11.9,-2.2],[-24.2,2.6],[13,3.9]])o("rat_trap","orlop",x,h,e(),r);for(let[x,h]of[[-8.6,2],[-6,-1.9],[-4.7,2.4],[-.6,-2.8]])n.hang("mess_net","orlop",x,h,0,r),n.hang("ham_net","orlop",x+.7,h+.3,0,r);for(let x of[-8.6,-4.4,-.2,4,8.2,12.2])i(h=>n.side("lantern_side","orlop",x,h,1,.06));n.fix("surgeon_shelf","orlop",-18.12,2.2,1.15,Ge),n.fix("surgeon_shelf","orlop",-21.12,3,1.2,Ge);{let x=o("chest","orlop",-14.6,1.15,0,{solid:!0,nudge:.7});n.on(x,"saw_roll",0,.45,0,.05,{state:"battle"})}o("basket_linen","orlop",-16.1,1.2,0,r);{let x=d("chest","orlop",-11.7,-4.9);x&&n.on(x,"berth_litter",0,.45,.02)}o("sea_boots","orlop",-12.6,-5.3,1,r),o("shoes","orlop",-15.6,-5.2,2,r),n.hang("ham_net","orlop",-15.7,-3,0,r),a("letters","orlop",-14.9,-2.7,1),n.fix("coat_marine","orlop",-20.12,-2.9,1.5,Ge,{state:"all"}),n.fix("coat_marine","orlop",-20.12,-4.9,1.5,Ge,{state:"all"}),n.hang("ham_net","orlop",-22.3,4.6,0,r),n.hang("mess_net","orlop",-22.4,3.6,Ge,r),a("straw_litter","orlop",-21.8,2.4,0,{s:.8}),a("shavings","orlop",15.7,-3),a("shavings","orlop",14.9,-3.4,2),a("sawdust","orlop",16.6,-3.3),a("oak_chips","orlop",15.2,-2.5),a("rope_ends","orlop",16.1,3.1),a("rope_ends","orlop",18.8,-2.3),n.hang("nippers_hung","orlop",18.4,-1.6,Ge,r);for(let x=-18;x<14.5;x+=1.15)i(h=>{Math.abs(x-ti.main.x)>2.6&&a("shingle","hold",x+t()*.5,h*(.75+t()*.35),e(),{s:.7})});for(let x=5.4;x<14;x+=1.7)i(h=>a("cask_wedges","hold",x,h*1.12,t()<.5?0:Ps));for(let x=-17.8;x<-10.4;x+=1.9)i(h=>a("cask_wedges","hold",x,h*1.08,t()<.5?0:Ps));n.hang("cask_tackle","hold",1.8,.75,0,{drop:-.75}),o("dunnage","hold",3.4,1.8,.1,{nudge:.6}),o("shooks","hold",-5.4,3.7,.3,{nudge:1}),o("shooks","hold",1.6,4.3,2.6,{nudge:1.4}),o("cooper_kit","hold",-7.3,.6,.5,r),o("rat_trap","hold",4.6,-2.4,.4,r),l("m_haul2","hold",2.9,1,Ps,"all"),o("lantern_deck","hold",-9,.7,0,{nudge:.8});let p=[...n.batches].filter(([x])=>/^(m_hammock|hammock_empty)\|/.test(x)).flatMap(([x,h])=>h.map(({m:u})=>[x.split("|")[1],u.elements[12],u.elements[14]])),g=[...n.batches].filter(([x])=>/^(lantern\w*|pump_\w+|scuttlebutt|wad_net|mess_net|m_marine\w*)\|/.test(x)).flatMap(([x,h])=>h.map(({m:u})=>[x.split("|")[1],u.elements[12],u.elements[14]]));for(let[x,h,u,v]of[["lower",-18.15,8,2.45],["middle",-11.4,14,3.05]])for(let y=h;y<u;y+=v){let _=ze(y,ct(x,y)+1.4)-2;for(let M=-_;M<=_;M+=.58)Math.abs(M)<.95||fi.some(w=>Math.abs(y-w.x)<w.w/2+1.1&&Math.abs(M)<w.d/2+1.2)||p.some(([w,S,b])=>w===x&&Math.abs(S-y)<2.3&&Math.abs(b-M)<.5)||g.some(([w,S,b])=>w===x&&Math.abs(S-y)<1.35&&Math.abs(b-M)<.55)||n.hang(t()<.6?"m_hammock":"hammock_empty",x,y+(t()-.5)*.1,M+(t()-.5)*.06,t()<.5?0:Ps,{minor:!1,state:"dark"})}}function j0(n){let t=new Wt,e={hips:[],knees:[],shoulders:[],elbows:[]},i=(r,o,a,l,c,d)=>{let f=new Wt;f.position.set(a,l,c);let m=n(d);return m&&f.add(m),r.add(f),o.push(f),f},s=n("body");s&&t.add(s);for(let r of[1,-1])i(i(t,e.shoulders,0,1.375,r*.2,"uarm"),e.elbows,0,-.28,0,"farm"),i(i(t,e.hips,0,.9,r*.092,"thigh"),e.knees,0,-.415,0,"shin");return{root:t,joints:e}}function yf(n,t,e){for(let i of[0,1]){let s=t+i*Math.PI,r=Math.sin(s);n.hips[i].rotation.z=r*e,n.knees[i].rotation.z=-Math.max(0,Math.cos(s))*e*1.5-.04,n.shoulders[i].rotation.z=-r*e*.8,n.elbows[i].rotation.z=.18+e*.7+Math.max(0,-r)*e*.4}}function K0(){let n=zi("figure"),{root:t,joints:e}=j0(i=>{let s=new ui(ke(`w_sailor_${i}`).geometry,n,1);return s.setMatrixAt(0,new ut),s.setColorAt(0,new wt("#2f4c86")),s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,s});return e.ankles=e.knees.map(i=>{let s=i.children[0],r=s.geometry,o=r.attributes.position,a=r.index.array,l=[],c=[];for(let p=0;p<a.length;p+=3){let g=[a[p],a[p+1],a[p+2]],x=g.reduce((u,v)=>u+o.getY(v),0)/3,h=x<-.3&&g.every(u=>Math.hypot(o.getX(u),o.getZ(u))<.04);(x<-.385||h)&&c.push(...g),(x>=-.385||h)&&l.push(...g)}let d=p=>{let g=new $t;for(let[x,h]of Object.entries(r.attributes))g.setAttribute(x,h);return g.setIndex(p),g.boundingSphere=r.boundingSphere,g.boundingBox=r.boundingBox,g},f=new ui(d(c),n,1),m=new Wt;return f.setMatrixAt(0,new ut),f.setColorAt(0,new wt("#2f4c86")),f.castShadow=f.receiveShadow=!0,f.frustumCulled=!1,s.geometry=d(l),m.position.y=-.4,f.position.y=.4,m.add(f),i.add(m),m}),t.userData.joints=e,t}var Z0=["hold","orlop","lower","middle","upper","qd","poop"],Hh=class{constructor(t,e){this.map=e;let i=this.r=mi(74),s=[["qd","officer"],["qd","marine"],["qd","sailor"],["qd","sailor"],["qd","sailor"],["poop","officer"],["poop","sailor"],["upper","sailor"],["upper","sailor"],["upper","marine"],["upper","sailor"],["middle","sailor"],["middle","sailor"],["middle","sailor"],["middle","officer"],["lower","sailor"],["lower","sailor"],["lower","sailor"],["lower","sailor"],["orlop","sailor"],["orlop","sailor"],["hold","sailor"]];this.men=s.map(([r,o])=>({level:r,kind:o,x:0,z:0,ry:i()*6,phase:i()*6,wait:i()*3,amp:0,placed:!1,speed:.75+i()*.35,color:oo[Math.floor(i()*oo.length)]}));for(let r of this.men)r.home=r.level;for(let r of this.men)r.first=this.men.find(o=>o.level===r.level)===r;this.kinds={};for(let r of["sailor","officer","marine"]){let o=this.men.filter(f=>f.kind===r),a=f=>Array.from({length:f},()=>new ut),l=(f,m)=>{let p=Ai(`w_${r}_${f}`,a(o.length*m),{cull:!1,material:zi("figure"),colors:o.flatMap(g=>Array(m).fill(g.color))});return t.add(p),p},{root:c,joints:d}=j0(()=>new me);this.kinds[r]={men:o,root:c,joints:d,mesh:{body:l("body",1),uarm:l("uarm",2),farm:l("farm",2),thigh:l("thigh",2),shin:l("shin",2)}}}this.version=-1}clearLine(t,e,i,s,r){let o=Math.ceil(Math.hypot(s-e,r-i)/.12);for(let a=0;a<=o;a++)if(!this.map.free(t,e+(s-e)*a/o,i+(r-i)*a/o))return!1;return!0}ladder(t){let e=Z0.indexOf(t.home),i=[];return this.map.portals.forEach((s,r)=>{for(let o of[!0,!1]){if((o?s.lo:s.hi)!==t.level||Math.abs(Z0.indexOf(o?s.hi:s.lo)-e)>1||this.busy(r))continue;let a=o?s.foot:s.top;Math.hypot(a.x-t.x,a.z-t.z)<9&&this.clearLine(t.level,t.x,t.z,a.x,a.z)&&i.push({i:r,p:s,up:o,x:a.x,z:a.z})}}),i[Math.floor(this.r()*i.length)]}busy(t){let e=this.map.portals[t],i=this.sailor;return this.men.some(s=>s.on?.i===t||s.to?.i===t)||!!i&&(i.climb?.f===e||[[e.lo,e.foot],[e.hi,e.top]].some(([s,r])=>i.level===s&&Math.hypot(i.x-r.x,i.z-r.z)<1.5))}place(t){for(let e=0;e<400;e++){let i=-26+this.r()*51,s=(this.r()-.5)*12;if(this.map.free(t.level,i,s)&&this.clearLine(t.level,i-.6,s,i+.6,s)){t.x=i,t.z=s,t.placed=!0,t.to=null;return}}t.placed=!1}update(t,e){if(this.map.version!==this.version){this.version=this.map.version;for(let s of this.men)!s.on&&(!s.placed||!this.map.free(s.level,s.x,s.z))&&this.place(s)}let i=new ut().makeScale(0,0,0);for(let s of Object.values(this.kinds)){s.men.forEach((r,o)=>{let a=this.eye&&Math.hypot(this.eye.x-r.x,this.eye.z-r.z)<.9&&Math.abs(this.eye.y-cn(r.level,r.x,r.z)-1)<1.2,l=r.placed&&!a&&(e(r.level)||r.on&&e(r.on.next))&&(this.below!==!1||["qd","poop"].includes(r.level)||r.first);if(r.on&&!l&&(r.level=r.on.next,r.x=r.on.climb.end.x,r.z=r.on.climb.end.z,r.on=null),r.on){let f=r.on.climb,m=f.move(t*.85,!1,s.joints,r.ry);r.ry=m.yaw,r.x=m.x,r.z=m.z,s.root.position.set(m.x,m.y,m.z),s.root.rotation.y=m.yaw,s.root.updateMatrixWorld(!0),f.done&&(r.level=r.on.next,r.x=f.end.x,r.z=f.end.z,r.on=null,r.wait=0,r.amp=0)}else if(l){let f=!1;if(r.to){let m=r.to.x-r.x,p=r.to.z-r.z,g=Math.hypot(m,p);if(g<.1&&r.to.p){let{i:x,p:h,up:u}=r.to,v=new ro(h,u,{x:r.x,y:cn(r.level,r.x,r.z),z:r.z});v.t=1,r.on={i:x,climb:v,next:u?h.hi:h.lo},r.to=null}else if(g<.1)r.to=null,r.wait=1.5+this.r()*5;else{let x=Math.min(g,r.speed*t),h=Math.atan2(-p,m),u=Math.atan2(Math.sin(h-r.ry),Math.cos(h-r.ry));r.ry+=u*Math.min(1,t*5),Math.abs(u)<.9&&(r.x+=m/g*x,r.z+=p/g*x,f=!0)}}else if((r.wait-=t)<0){r.wait=.4;let m=r.kind!=="marine"&&this.below!==!1&&this.r()<.1?this.ladder(r):null,p=this.r()*6.28,g=1.5+this.r()*7,x=r.x+Math.cos(p)*g,h=r.z+Math.sin(p)*g*.6;r.to=m??(this.clearLine(r.level,r.x,r.z,x,h)?{x,z:h}:null)}r.amp+=((f?.42:0)-r.amp)*Math.min(1,t*7),r.phase+=t*6.3*r.speed;for(let m of s.joints.shoulders)m.rotation.x=0;yf(s.joints,r.phase,r.amp),s.root.position.set(r.x,cn(r.level,r.x,r.z),r.z),s.root.rotation.y=r.ry,s.root.updateMatrixWorld(!0)}let c=s.joints,d=(f,m,p)=>f.setMatrixAt(m,l?p.matrixWorld:i);d(s.mesh.body,o,s.root);for(let f of[0,1])d(s.mesh.uarm,o*2+f,c.shoulders[f]),d(s.mesh.farm,o*2+f,c.elbows[f]),d(s.mesh.thigh,o*2+f,c.hips[f]),d(s.mesh.shin,o*2+f,c.knees[f])});for(let r of Object.values(s.mesh))r.instanceMatrix.needsUpdate=!0}}},Vh=class{constructor(t,e=16){let i=mi(9),s=r=>Array.from({length:r},()=>new ut);this.birds=Array.from({length:e},(r,o)=>({R:14+i()*42,h:6+i()*44,x:(i()-.6)*36,w:(.14+i()*.12)*(o%2?1:-1),p:i()*6.28,f:5+i()*3,s:1+i()*.35})),this.body=Ai("gull_body",s(e),{cull:!1}),this.wing=Ai("gull_wing",s(e*2),{cull:!1});for(let r of[this.body,this.wing])t.add(r);this.o=new me,this.o.rotation.order="YXZ",this.k=new me,this.o.add(this.k)}update(t,e){if(this.body.visible=this.wing.visible=e<.9,e>=.9)return;let i=this.o,s=this.k;this.birds.forEach((r,o)=>{let a=r.p+t*r.w,l=r.R*(1+.15*Math.sin(a*2.3+r.p));i.position.set(r.x+Math.cos(a)*l,r.h+Math.sin(t*.35+r.p)*2.2,Math.sin(a)*l),i.rotation.set(-.35*Math.sign(r.w),Math.atan2(-Math.cos(a)*r.w,-Math.sin(a)*r.w),.05*Math.sin(t+r.p)),i.scale.setScalar(r.s);let c=Math.max(0,Math.sin(t*.5+r.p*3)),d=.12+Math.sin(t*r.f+r.p)*.55*c;s.rotation.set(0,0,0),s.scale.set(1,1,1),i.updateMatrixWorld(!0),this.body.setMatrixAt(o,i.matrixWorld),s.rotation.set(-d,0,0),s.updateMatrixWorld(!0),this.wing.setMatrixAt(o*2,s.matrixWorld),s.rotation.set(Math.PI+d,0,0),s.updateMatrixWorld(!0),this.wing.setMatrixAt(o*2+1,s.matrixWorld)}),this.body.instanceMatrix.needsUpdate=this.wing.instanceMatrix.needsUpdate=!0}};function J0(n,t){let e=mi(12),i=()=>new wt(["#efe8d6","#9fb2c6","#c98f7a","#d8cfb8","#2c3f66"][Math.floor(e()*5)]),s=(c,d,f)=>{if(!f.length)return;let m=Ai(d,f,{material:zi("alive"),colors:f.map(i)});c.add(m)},r=[],o=(c,d,f,m)=>new ut().makeRotationY(m).setPosition(c,d,f);for(let c of Object.values(n.masts)){for(let f of Object.values(c.yards)){if(f.name==="royal"||f.name==="course"&&c.name==="mizzen")continue;let m={m_yard1:[],m_yard2:[]};for(let g of f.name==="topsail"?[-.3,-.21,.24,.33]:[-.22,.26]){let x=g*f.L,h=x/(f.L*.47),u=-f.r-.9*(1-h*h)-.15;m[e()<.5?"m_yard1":"m_yard2"].push(o(-.36,Math.min(u,-.85),x,0))}let p=new Wt;p.visible=!1,f.group.add(p),r.push({kind:f.name,group:p,until:-1});for(let[g,x]of Object.entries(m))s(p,g,x)}let d=c.h;s(c.group,"m_lookout",[o(d.topLen*.3,d.topY+.28,d.topW*.2,.3)]),s(c.group,"m_stand",[o(-d.topLen*.36,d.topY+.28,-d.topW*.18,2)])}let a={m_climb:[],m_climb2:[]},l=new A(0,1,0);for(let[c,d,f,m]of[["main",.35,1,3],["main",.6,-1,4],["fore",.45,1,3],["fore",.25,-1,2],["mizzen",.4,1,2]]){let p=t.colliders[c].lower,g=p.length/2,[x,h]=p[(f>0?0:g)+m],u=x.clone().lerp(h,d),v=h.clone().sub(x).normalize(),y=new A(1,0,0).addScaledVector(v,-v.x).normalize(),_=new A().crossVectors(v,y);_.z*f>0&&(_.negate(),y.negate());let M=new ut().makeBasis(_,v,y).setPosition(u.addScaledVector(_,-.2));a[e()<.5?"m_climb":"m_climb2"].push(M)}for(let[c,d]of Object.entries(a))s(n.group,c,d);return r}var Wh=.24,Fa=-31,ka=-8.6,kn=.1,Js=620,Gh=172;function NM(n){switch(n){case"hold":return[-20.6,19.6];case"orlop":return[oi(Zt.orlop)+.5,Ti(Zt.orlop)-.7];case"lower":case"middle":return[oi(Zt[n])+.45,Ti(Zt[n])-.6];case"upper":return[oi(Zt.upper)+.8,Ti(Zt.upper)-.8];case"qd":return[oi(Zt.qd)+.6,Ti(Zt.qd)-.6];default:return[oi(Zt.poop)+.6,we-.15]}}function UM(n,t,e){let{door:i,floor:[s,r],wall:o}=$i,a=Tt(n,e+.5);return n>s&&n<r&&t>a+Wh+.02&&t<a+e0(n)-o-Wh||Math.abs(n-i.x)<i.w/2-Wh-.03&&t>a-pi-.4&&t<a+.4}var qh=class{constructor(){this.grids=Object.fromEntries(Oi.map(t=>[t,new Uint8Array(Js*Gh)])),this.portals=[],this.version=-1}cell(t,e){let i=Math.floor((t-Fa)/kn),s=Math.floor((e-ka)/kn);return i<0||s<0||i>=Js||s>=Gh?-1:s*Js+i}free(t,e,i){let s=this.cell(e,i);return s>=0&&this.grids[t][s]===1}sync(t){this.version!==t.layoutVersion&&(this.version=t.layoutVersion,this.build(t))}build(t){let e=zh(),i={},s=!!t.isCleared;for(let r of Oi){let o=s&&r!=="orlop"&&r!=="hold";i[r]=[...e[r].fixed.filter(a=>!a.gun),...o?[]:e[r].walls]}for(let r of t.guns.ports)i[r.tier.deck].push(Na(r,r.side,(t.guns.out(r)+.9)/1.6));for(let r of t.stock.solids)Ua(r.state,t.when)&&i[r.level].push(r);this.portals=no();for(let r of Oi){let o=this.grids[r],[a,l]=NM(r),c=r;for(let d=0;d<Js;d++){let f=Fa+(d+.5)*kn,m=f>a&&f<l,p=r==="hold"?Fi:ct(c,f),g=Tt(f,p+.5)-pi-.32;for(let x=0;x<Gh;x++){let h=ka+(x+.5)*kn,u=m&&Math.abs(h)<g;u&&r==="qd"&&f>Yr&&f<Zi&&(u=Math.abs(h)>g+.32-s0+.25),!u&&$i.decks.includes(r)&&(u=UM(f,Math.abs(h),p)),o[x*Js+d]=u?1:0}}for(let d of i[r])this.stamp(o,d)}}stamp(t,e){let i=Wh,s=Math.abs(e.c)*e.hx+Math.abs(e.s)*e.hz+i,r=Math.abs(e.s)*e.hx+Math.abs(e.c)*e.hz+i,o=e.cx-s,a=e.cx+s,l=e.cz-r,c=e.cz+r,d=Math.max(0,Math.floor((o-Fa)/kn)),f=Math.min(Js-1,Math.floor((a-Fa)/kn)),m=Math.max(0,Math.floor((l-ka)/kn)),p=Math.min(Gh-1,Math.floor((c-ka)/kn));for(let g=d;g<=f;g++){let x=Fa+(g+.5)*kn;for(let h=m;h<=p;h++){let u=ka+(h+.5)*kn,v=x-e.cx,y=u-e.cz,_=v*e.c+y*e.s,M=-v*e.s+y*e.c;Math.abs(_)<e.hx+i&&Math.abs(M)<e.hz+i&&(t[h*Js+g]=0)}}}},Xh=class{constructor(t,e){this.figure=K0(),this.figure.visible=!1,t.add(this.figure),this.map=e,this.level="qd",this.x=-9.5,this.z=2.4,this.heading=0,this.phase=0,this.climb=null,this.target=null,this.blocked=0,this.lastPortal=null,this.version=-1}setActive(t,e){this.figure.visible=t,t&&this.rebuild(e)}rebuild(t){this.map.sync(t),this.version=t.layoutVersion,this.map.free(this.level,this.x,this.z)||this.respawn()}respawn(){for(let t of[this.level,"qd"])for(let e=0;e<12;e+=.2)for(let i=0;i<Math.PI*2;i+=.4){let s=this.x+Math.cos(i)*e,r=this.z+Math.sin(i)*e;if(this.map.free(t,s,r)){this.level=t,this.x=s,this.z=r;return}}}floorY(t=this.level,e=this.x,i=this.z){return cn(t,e,i)}walkTo(t,e){this.target={x:t,z:e},this.blocked=0}update(t,e,i,s){s.layoutVersion!==this.version&&this.rebuild(s);let r=this.figure.userData.joints;if(this.climb){let p=this.climb,g=p.move(t,i,r,this.figure.rotation.y);if(this.x=g.x,this.z=g.z,this.figure.position.set(g.x,g.y,g.z),this.heading=this.figure.rotation.y=g.yaw,p.done){this.x=p.end.x,this.z=p.end.z,this.level=p.to,this.climb=null,this.lastPortal=p.portalKey,this.amp=0;for(let x of[0,1])r.shoulders[x].rotation.x=0,r.ankles[x].rotation.z=0}return}let o=e.x,a=e.z;if(this.target&&!o&&!a){let p=this.target.x-this.x,g=this.target.z-this.z,x=Math.hypot(p,g);x<.12?this.target=null:(o=p/x,a=g/x)}else(o||a)&&(this.target=null);let l=Math.hypot(o,a),c=0;if(l>.01){o/=l,a/=l,c=i?3.2:1.5;let p=c*t,g=this.x+o*p,x=this.z+a*p,h=!1;this.map.free(this.level,g,x)?(this.x=g,this.z=x,h=!0):this.map.free(this.level,g,this.z)?(this.x=g,h=!0):this.map.free(this.level,this.x,x)&&(this.z=x,h=!0),!h&&this.target&&(this.blocked+=t)>.5&&(this.target=null),this.heading=Math.atan2(-a,o),this.checkPortals(o,a)}let d=Math.min(1,c/1.5)*(c>2?.75:.55);if(c>0&&(this.phase+=t*(c>2?11:7.5)),this.amp=(this.amp||0)+(d-(this.amp||0))*Math.min(1,t*10),yf(r,this.phase,this.amp),this.pose&&this.amp<.2){this.phase+=t*(this.pose==="work"?4:0);let p=this.pose==="work"?Math.sin(this.phase)*.35:0;for(let g of[0,1])r.shoulders[g].rotation.z=1.25+p+(this.pose==="helm"?g?.25:-.25:0),r.elbows[g].rotation.z=.35-p*.8}let f=this.figure.rotation.y,m=this.heading-f;m=Math.atan2(Math.sin(m),Math.cos(m)),this.figure.rotation.y=f+m*Math.min(1,t*12),this.figure.position.set(this.x,this.floorY(),this.z)}checkPortals(t,e){let i=null;this.map.portals.forEach((s,r)=>{for(let o of["foot","top"]){if((o==="foot"?s.lo:s.hi)!==this.level)continue;let a=s[o],l=o==="foot"?s.upDir:s.downDir,c=`${r}${o}`,d=Math.hypot(this.x-a.x,this.z-a.z);if(d>=.55){this.lastPortal===c&&(this.lastPortal=null);continue}this.lastPortal===c||t*l.x+e*l.z<.6||i&&i.d<d||(i={p:s,i:r,d,up:o==="foot"})}}),i&&(this.climb=Object.assign(new ro(i.p,i.up,{x:this.x,y:this.floorY(),z:this.z}),{to:i.up?i.p.hi:i.p.lo,portalKey:`${i.i}${i.up?"top":"foot"}`}),this.target=null)}};var Yh=n=>n*Math.PI/180,bf=n=>Math.min(1,Math.max(0,n)),tg=n=>(n+540)%360-180,FM=(n,t)=>{if(t<=n[0][0])return n[0][1];for(let e=1;e<n.length;e++)if(t<=n[e][0])return n[e-1][1]+(n[e][1]-n[e-1][1])*(t-n[e-1][0])/(n[e][0]-n[e-1][0]);return n[n.length-1][1]},$h=n=>.8+19*Math.pow(bf(n),1.6),Mf=[.3,1.6,3.4,5.5,8,10.8,13.9,17.2,20.8],wf=n=>{let t=0;for(;t<Mf.length&&n>=Mf[t];)t++;return t},eg=["Calm","Light air","Light breeze","Gentle breeze","Moderate breeze","Fresh breeze","Strong breeze","Near gale","Gale","Strong gale"],kM=67.5,Qs={fore:[.11,.22,.33,.45],main:[.11,.22,.33,.45],mizzen:[.14,.27,.41]};function za(n,t){let e=Qs[n]||Qs.main,i=Math.min(t,e.length),s=Math.floor(i),r=o=>o<=0?0:e[Math.min(o,e.length)-1];return r(s)+(r(s+1)-r(s))*(i-s)}var ig={course:.3,topsail:.32,topgallant:.13,royal:.05,sprit:0,foreTopmastStaysail:.04,jib:.04,flyingJib:.03,mainTopmastStaysail:.02,mizzenStaysail:.02,spanker:.05,stunTop:.06,stunTg:.03,stunLower:.05},Zh=Object.keys(ig);function Sf(n,t){let e=Math.abs(tg(n)),s=$h(t)*(1-.2*Math.max(0,-Math.cos(Yh(e)))),r=l=>s<Mf[l]?1:0,o=e>=100?1:0,a=e<=150?1:0;return{course:1,topsail:1,topgallant:r(6),royal:r(5),sprit:1,foreTopmastStaysail:1,jib:r(7),flyingJib:r(5),mainTopmastStaysail:r(6)*a,mizzenStaysail:r(6)*a,spanker:r(7),stunTop:o*r(4),stunTg:o*r(3),stunLower:(e>=125?1:0)*r(3),reefs:3-r(5)-r(6)-r(7),lowerPorts:r(5)}}var ng={course:50,topsail:50,topgallant:49,royal:48},Q0={course:1,topsail:.99,topgallant:.98,royal:.97},jh=(n,t)=>Yh(ng[n]-(n==="course"?0:(n==="topsail"?5:8)*Math.max(0,(t||0)-1))),zM=[[58,0],[63,.3],[kM,.55],[80,.8],[100,.94],[130,1],[155,.95],[180,.84]];function sg(n,t,e){let i=Yh(tg(t*(1-n.anchor))),s=Math.abs(i),r=s*180/Math.PI,o=i<0?-1:1,a=1-n.anchor,l=$h(e),c=za("main",n.reefs||0),d=0;for(let M of Zh)d+=ig[M]*(n[`set.${M}`]??0)*(M==="topsail"?1-c:1);let f=bf((r-55)/11),m=.6*l*Math.sqrt(d)*FM(zM,r),p=5*Math.tanh(m/5)*a,g=[-Math.cos(i)*l,-Math.sin(i)*l],x=[g[0]-p,g[1]],h=Math.hypot(...x),u=Math.abs(Math.atan2(-x[1],-x[0])),v=(Math.PI-u)/2*a,y={};for(let M of Object.keys(Q0))y[M]=o*Math.min(jh(M,n.reefs),v*Q0[M]);let _=.0013*h*h*d*Math.sin(u)*Math.min(1,Math.abs(y.topsail)/Yh(ng.topsail))*f;return{rel:i,U:l,force:wf(l),lee:i<0?1:-1,area:d,drive:f,speed:p,toward:g,apparent:x,apparentSpeed:h,apparentAngle:u,brace:y,heel:-o*.17*Math.tanh(_/.17),boomSwing:-o*(.06+.5*bf((u-.6)/2.3))*a,belly:(.3+.7*Math.min(1,e))*Math.max(f,.06)*(1-.35*c),luff:(1-f)*(.2+e),waveScale:(.15+.215*l)/1.86*(1-.5*n.anchor)}}var OM={course:1.15,topsail:.68,topgallant:.45,royal:.2},Kh=class{constructor(){this.group=new Wt,this.group.name="rig",this.masts={};for(let[t,e]of Object.entries(ti))this.masts[t]=this.buildMast(t,e);this.buildBowsprit(),this.buildSpankerSpars()}buildMast(t,e){let i=Zs(t),s=i.scale,r=i.h,{dTop:o,dTg:a}=i,l={name:t,x:e.x,scale:s,group:new Wt,yards:{},h:r,r:{lower:i.rl1,top:i.rt1,tg:i.rg1},dTop:o,dTg:a},c=l.group;c.position.set(e.x,0,0),c.rotation.z=e.rake,this.group.add(c),c.add(ke(`mast_${t}`));let d=(p,g,x=0)=>new A(p,g,x),f=r.topLen,m=r.topW/2;l.local={lowerHead:d(0,r.lowerHead-.2),shroudHead:d(0,r.topY-.4),stayLower:d(0,r.topY+.4),topEdge:p=>d(-f*.1,r.topY+.15,p*m*.98),topBack:d(-f*.4,r.topY+.2),topFront:d(f*.5,r.topY+.2),topmastShroudHead:d(o,r.crossY-.3),topmastHead:d(o,r.topmastHead-.2),crossEnd:p=>d(o,r.crossY+.1,p*r.crossW/2),tgHead:d(a,r.tgHead-.2),poleHead:d(a,r.poleHead-.1),futtock:d(0,r.topY-3.2*s)};for(let p of i.yards){let g=new Wt;g.position.set(p.off,p.ySet,0),g.add(ke(`yard_${t}_${p.name}`)),c.add(g),l.yards[p.name]={name:p.name,group:g,L:p.L,r:p.r,off:p.off,ySet:p.ySet,yLow:p.yLow,mast:l,headKey:p.head}}return l}buildBowsprit(){let t=new A(io.x,ct("qd",io.x)+.2,0),e=ue.degToRad(io.steeve),i=new A(Math.cos(e),Math.sin(e),0),s=(l,c=0)=>t.clone().addScaledVector(i,l).add(new A(-Math.sin(e)*c,Math.cos(e)*c,0));this.group.add(ke("bowsprit")),this.bowsprit={P:s,heel:t,dir:i,steeve:e,stemPoint:s(9),fore:s(10.5,.4),cap:s(21.9,.4),jib:s(28,.8),jibEnd:s(32.2,.8),flyEnd:s(38.6,1),striker:s(22.3,-2.8)};let r=new Wt;r.position.copy(s(18,-.7));let o=io.spritL,a=io.spritR;r.add(ke("yard_sprit")),this.group.add(r),this.spritYard={name:"sprit",group:r,L:o,r:a,hoist:1,brace:0,ySet:r.position.y,yLow:r.position.y,mast:null}}buildSpankerSpars(){let t=this.masts.mizzen,e=t.h,i=new Wt;i.position.set(-t.r.lower-.1,e.topY-2.4,0);let s=ue.degToRad(38);i.rotation.z=Math.PI-s;let r=U0;i.add(ke("gaff")),t.group.add(i);let o=new Wt,a=ct("poop",-17.4)+2.3;o.position.set(-t.r.lower-.1,a,0),o.rotation.z=Math.PI-.04;let l=F0;o.add(ke("boom")),t.group.add(o),this.gaff={group:i,L:r},this.boom={group:o,L:l}}allYards(){let t=[];for(let e of Object.values(this.masts))t.push(...Object.values(e.yards));return t}applyYards(t){for(let e of Object.values(this.masts)){let i=e.yards,s=za(e.name,t.reefs)*(i.topsail.ySet-i.course.ySet);for(let r of Object.values(i)){let o=r.name==="course"?1:t.hoist[r.name]??1,a=r.ySet-(r.name==="course"?0:s);r.group.position.y=r.yLow+Math.max(0,a-r.yLow)*o;let l=r.name==="course"?0:(r.ySet-r.group.position.y)/(r.ySet-r.yLow),c=jh(r.name,0)-.4*Math.max(0,l-.15),d=t.brace[r.name]*(e.name!=="mizzen"?1:r.name==="course"?.8:.95),f=Math.sign(d)*Math.min(c,Math.abs(d));r.group.rotation.y=f;let m=Math.min(1,Math.abs(f)/jh(r.name,0));r.group.position.x=r.off+OM[r.name]*m,r.name==="royal"&&(r.group.visible=o>.02)}}this.boom.group.rotation.y=t.boomSwing,this.gaff.group.rotation.y=t.boomSwing*1.2}};var Jh=null,Oa={uSunView:{value:new A(0,1,0)},uSunCol:{value:new wt(1,.95,.85)}};function BM(n){return n.onBeforeCompile=t=>{t.uniforms.uSunView=Oa.uSunView,t.uniforms.uSunCol=Oa.uSunCol,t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSunView; uniform vec3 uSunCol;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{ float back = max(0.0, -dot(normal, uSunView));
  reflectedLight.directDiffuse += diffuseColor.rgb * uSunCol * back * back * 0.22; }`)},n.customProgramCacheKey=()=>"sail-translucent",n}function gi(){if(Jh)return Jh;let n=(e,i=.7,s=0,r={})=>new Re({color:e,roughness:i,metalness:s,...r}),t=e=>Ki(BM(n("#ebe2cb",.92,0,{side:Oe})),"sail",e);return Jh={black:n(vi.black,.6),ochre:n(vi.ochre,.6),red:n(vi.red,.75),inside:n("#c9a965",.75),carriage:n("#8a6e44",.8),gold:n(vi.gold,.35,.8),iron:n("#26282a",.55,.6),brass:n("#b58d3e",.3,.9),copper:n(vi.copper,.45,.8),spar:n("#24211d",.78),rope:Ki(n("#4a3b2b",.9),"rope"),ropeLight:Ki(n("#a48c68",.9),"rope"),canvas:t(),canvasReef:t({reefs:Qs.main,hoist:17}),canvasReefMizzen:t({reefs:Qs.mizzen,hoist:12}),furl:n("#c4b99c",.95),glass:n("#2b3a48",.15,.4,{emissive:"#000000"}),lantern:n("#ffd27a",.3,0,{emissive:"#ffb347",emissiveIntensity:0}),white:n("#eeeeee",.6)},Jh}function Qh(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new $t,c=0;for(let d=0;d<n.length;++d){let f=n[d],m=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),m++}if(m!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p])}if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,d),c+=p}}if(e){let d=0,f=[];for(let m=0;m<n.length;++m){let p=n[m].index;for(let g=0;g<p.count;++g)f.push(p.getX(g)+d);d+=n[m].attributes.position.count}l.setIndex(f)}for(let d in r){let f=rg(r[d]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,f)}for(let d in o){let f=o[d][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let m=0;m<f;++m){let p=[];for(let x=0;x<o[d].length;++x)p.push(o[d][x][m]);let g=rg(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(g)}}}return l}function rg(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let d=n[c];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=d.normalized),i!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*e}let o=new t(r),a=new Qt(o,e,i),l=0;for(let c=0;c<n.length;++c){let d=n[c];if(d.isInterleavedBufferAttribute){let f=l/e;for(let m=0,p=d.count;m<p;m++)for(let g=0;g<e;g++){let x=d.getComponent(m,g);a.setComponent(m+f,g,x)}}else o.set(d.array,l);l+=d.count*e}return s!==void 0&&(a.gpuType=s),a}var HM=new ut,VM=new ut,GM=new A;function De(n,t,e,i=new A){return i.copy(n),t.localToWorld(i),e.worldToLocal(i)}function eu(n,t){let e=new $t;e.setAttribute("position",new Qt(new Float32Array(n*t*3),3)),e.setAttribute("uv",new Qt(new Float32Array(n*t*2),2));let i=[];for(let s=0;s<t-1;s++)for(let r=0;r<n-1;r++){let o=s*n+r,a=o+1,l=o+n,c=l+1;i.push(o,a,c,o,c,l)}return e.setIndex(i),e}var Ba=n=>n*n*(3-2*n);function WM(n,t){let e=gi(),i=[],s=60,r=1.35;for(let c=0;c<=s;c++){let d=-n/2+c/s*n,f=2*d/n,m=.5+.5*Math.pow(Math.max(0,1-f*f),.7),p=.9+.1*Math.abs(Math.sin(Math.PI*d/r)),g=Math.sqrt(Math.max(0,1-Math.pow(Math.abs(f),8)));i.push(new ot(Math.max(.001,t*m*p*g),d))}let o=new Wt,a=new Bt(new Yo(i,12),e.furl);a.castShadow=!0,o.add(a);let l=[];for(let c=r*Math.ceil(-n/2/r+.3);c<n/2-.3;c+=r){let d=2*c/n,f=t*(.5+.5*Math.pow(Math.max(0,1-d*d),.7))*.9;l.push(new Zo(f,.022,4,14).rotateX(Math.PI/2).translate(0,c,0))}return l.length&&o.add(new Bt(Qh(l),e.rope)),o}var tu=class{constructor(t,e,i,s){let r=gi();this.name=t,this.yard=e,this.foot=i,this.fullness=s,this.roach=i.yard?.13:.03,this.NU=15,this.NV=13,this.geo=eu(this.NU,this.NV),this.mesh=new Bt(this.geo,r.canvas),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,e.group.add(this.mesh);let o=e.L*.86,a=Math.min(.38,.12+e.L*.009);this.furl=WM(o,a*1.15),this.furl.rotation.x=Math.PI/2,this.furl.position.set(.12,e.r+a*.7,0),e.group.add(this.furl),this.set=-1}update(t,e,i,s=0,r=0){let o=this.NU,a=this.NV,l=this.yard;this.setNow=t;let c=this.rf=this.reef?za(this.mastName,r):0,d=t>.015;this.mesh.visible=d;let f=Math.max(1-Ba(Math.min(1,t/.35)),c?.3+.7*c:0);if(this.furl.visible=f>.02,this.furl.scale.set(Math.max(.05,f),1,Math.max(.05,f)),!d)return;let m=l.L*.465,p=new A(0,-l.r,-m),g=new A(0,-l.r,m),x,h;if(this.foot.yard){let S=this.foot.yard,b=S.L*.465;x=De(new A(0,S.r,-b),S.group,l.group),h=De(new A(0,S.r,b),S.group,l.group)}else{let S=this.foot.drop();x=new A(.6,-S,-m*.74),h=new A(.6,-S,m*.74)}let u=(x.y+h.y)/2*-1;this.height=Math.max(1,u);let v=this.clearY?Math.min(.38,Math.max(this.roach,(this.clearY-l.group.position.y+u)/u)):this.roach,y=this.fullness*e*t**2.5,_=this.geo.attributes.position.array,M=this.geo.attributes.uv.array,w=Math.sin(i*2.1+l.L)*.04*e;for(let S=0;S<a;S++){let b=S/(a-1);for(let E=0;E<o;E++){let R=E/(o-1),I=S*o+E,L=p.x+(g.x-p.x)*R,N=p.y+(g.y-p.y)*R,P=p.z+(g.z-p.z)*R,F=Math.sin(Math.PI*R)*v*u,U=x.x+(h.x-x.x)*R,V=x.y+(h.y-x.y)*R+F,J=x.z+(h.z-x.z)*R,H=b*t,Z=L+(U-L)*H,j=N+(V-N)*H,Q=P+(J-P)*H,at=Math.sin(Math.PI*R)**.9*Math.sin(Math.PI*(.06+.82*b));Z+=y*at*(1+w*Math.sin(R*9+i*3)),Z+=(1-t)*.25*Math.sin(R*Math.PI*14)*b*Math.sin(Math.PI*R);for(let ht of[0,1]){let xt=Math.hypot(R-ht,(b-1)*.7);xt<.35&&(Z+=y*.06*Math.sin(xt*45+Math.atan2(b-1,R-ht)*6)*(1-xt/.35))}s>0&&(Z+=s*.3*(.5+.5*Math.sin(i*9+R*7+b*4))*Math.sin(Math.PI*R)*b),_[I*3]=Z,_[I*3+1]=j,_[I*3+2]=Q,M[I*2]=Q/2,M[I*2+1]=this.reef?1-(c+(1-c)*b):j/4}}(this.colliders?.length||this.stays?.length)&&this.drape(_),this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.uv.needsUpdate=!0,this.geo.computeVertexNormals()}drape(t){let e=HM.copy(this.space.matrixWorld).invert().multiply(this.yard.group.matrixWorld),i=VM.copy(e).invert(),s=GM,r=.2+(this.kind==="topsail"?.45:.25)*this.setNow,o=3,a=this.foot.yard?Ba(Math.min(1,this.setNow/.4)):1;for(let l=0;l<t.length;l+=3){s.set(t[l],t[l+1],t[l+2]).applyMatrix4(e);let c=s.x,d=l/3,f=d%this.NU/(this.NU-1),m=Math.floor(d/this.NU)/(this.NV-1),p=this.foot.yard?Ba(Math.min(1,m*8))*Ba(Math.min(1,Math.hypot(Math.min(f,1-f),1-m)*7)):1,g=-1/0;for(let[h,u]of this.colliders){if(s.y<Math.min(h.y,u.y)||s.y>Math.max(h.y,u.y)||Math.sign(s.z)!==Math.sign(h.z))continue;let v=(s.y-h.y)/(u.y-h.y),y=h.x+(u.x-h.x)*v,_=Math.abs(h.z+(u.z-h.z)*v),M=Math.abs(s.z)-_,w=Math.max(0,1+(M<0?M/o:this.foot.yard?-M/2.2:0));if(w<=0)continue;let S=y+r;s.x<S&&(g=Math.max(g,s.x+(S-s.x)*w*w*(3-2*w)))}let x=!1;g>s.x&&(s.x=g,x=!0);for(let[h,u]of this.stays||[]){if(s.y<Math.min(h.y,u.y)||s.y>Math.max(h.y,u.y))continue;let v=(s.y-h.y)/(u.y-h.y),y=h.x+(u.x-h.x)*v,_=h.z+(u.z-h.z)*v,M=1-Math.min(1,Math.abs(s.z-_)/2.2),w=y-.3;M>0&&s.x>w&&(s.x-=(s.x-w)*M*M*(3-2*M),x=!0)}x&&(s.x=c+(s.x-c)*a*p,s.applyMatrix4(i),t[l]=s.x,t[l+1]=s.y,t[l+2]=s.z)}}},Ef=class{constructor(t,e,i,s,r,o){this.name=t,this.tack=i,this.head=s,this.clew=r,this.fullness=o,this.NU=12,this.NV=9,this.geo=eu(this.NU,this.NV),this.mesh=new Bt(this.geo,gi().canvas),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,e.add(this.mesh)}update(t,e,i,s=1){if(this.mesh.visible=t>.015,!this.mesh.visible)return;let r=this.tack,o=r.clone().lerp(this.head,t),a=this.clew.clone();a.z=Math.abs(a.z)*s;let l=r.clone().lerp(a,.15+.85*t);this.side=s;let c=new A().subVectors(o,r).cross(new A().subVectors(l,r)).normalize();c.z*s<0&&c.negate();let d=o.distanceTo(r),f=this.fullness*e*t*d*.06,m=this.geo.attributes.position.array,p=this.geo.attributes.uv.array,g=this.NU,x=this.NV,h=new A,u=new A;for(let v=0;v<x;v++){let y=v/(x-1);for(let _=0;_<g;_++){let M=_/(g-1);u.copy(r).lerp(l,M),h.copy(u).lerp(o,y);let w=Math.sin(Math.PI*M)*Math.sin(Math.PI*Math.min(1,y*.9+.08))*(1-y*.4);h.addScaledVector(c,f*w*(1+.03*Math.sin(i*3+M*8)));let S=v*g+_;m[S*3]=h.x,m[S*3+1]=h.y,m[S*3+2]=h.z,p[S*2]=M*r.distanceTo(this.clew)/2,p[S*2+1]=y*d/4}}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.uv.needsUpdate=!0,this.geo.computeVertexNormals()}},Tf=class{constructor(t,e,i){this.name="spanker",this.mast=t,this.gaff=e,this.boom=i,this.NU=12,this.NV=12,this.geo=eu(this.NU,this.NV),this.mesh=new Bt(this.geo,gi().canvas),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,t.group.add(this.mesh);let s=gi();this.brail=new Bt(new qo(.35,1,4,8),s.furl),this.brail.castShadow=!0,t.group.add(this.brail)}update(t,e,i,s=1){let r=this.mast.group,o=De(new A(.3,-.15,0),this.gaff.group,r),a=De(new A(this.gaff.L-.3,-.15,0),this.gaff.group,r),l=De(new A(.3,.2,0),this.boom.group,r),c=De(new A(this.boom.L-2,.2,0),this.boom.group,r),d=1-Ba(Math.min(1,t/.4));this.brail.visible=d>.02;let f=o.clone().lerp(l,.5).add(new A(-.5,0,0));if(this.brail.position.copy(f),this.brail.scale.set(d,(o.y-l.y-.7)/1.7,d),this.mesh.visible=t>.015,!this.mesh.visible)return;let m=new A(0,0,s),p=this.geo.attributes.position.array,g=this.geo.attributes.uv.array,x=this.NU,h=this.NV,u=new A,v=new A,y=new A,_=1.3*e*t;for(let M=0;M<h;M++){let w=M/(h-1);for(let S=0;S<x;S++){let b=S/(x-1)*t;u.copy(l).lerp(c,b),v.copy(o).lerp(a,b),y.copy(u).lerp(v,w);let E=Math.sin(Math.PI*Math.min(1,b/Math.max(t,.01)))*Math.sin(Math.PI*(.08+.84*w));y.addScaledVector(m,_*E+(1-t)*.2*Math.sin(b*30));let R=M*x+S;p[R*3]=y.x,p[R*3+1]=y.y,p[R*3+2]=y.z,g[R*2]=y.x/2,g[R*2+1]=y.y/4}}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.uv.needsUpdate=!0,this.geo.computeVertexNormals()}},Ha=class{constructor(t,e,i,s,r=null){this.name=t,this.yard=e,this.footYard=i,this.side=s,this.lower=r,this.NU=8,this.NV=10,this.geo=eu(this.NU,this.NV),this.mesh=new Bt(this.geo,gi().canvas),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,e.group.add(this.mesh),r&&(this.boom=new Bt(new jn(.11,.08,1,8).translate(0,.5,0).rotateZ(-Math.PI/2),gi().spar),this.boom.castShadow=!0,r.parent.add(this.boom))}update(t,e,i){let s=t>.02;if(this.mesh.visible=s,this.boom&&(this.boom.visible=s),!s)return;let r=this.yard,o=this.side,a=r.L,l=a*.465,c=a/2+2.4*r.mast.scale,d=Math.min(c-l+.6,a*.32),f=new A(.25,-r.r,o*l),m=new A(.25,-r.r,o*(l+d*t)),p,g;if(this.footYard){let w=this.footYard,S=w.L/2+2.4*w.mast.scale;p=De(new A(.25,w.r,o*w.L*.465),w.group,r.group),g=De(new A(.25,w.r,o*(w.L*.465+(S-w.L*.465)*t)),w.group,r.group)}else{let{root:w,dropTo:S,reach:b}=this.lower,E=l*.78+.6;p=new A(.6,-S(),o*E),g=new A(.6,-S(),o*(E+b*t));let R=De(w.clone(),this.lower.parent,this.lower.parent),I=De(g.clone(),r.group,this.lower.parent);this.boom.position.copy(R),this.boom.scale.set(R.distanceTo(I),1,1),this.boom.quaternion.setFromUnitVectors(new A(1,0,0),I.clone().sub(R).normalize())}let x=this.geo.attributes.position.array,h=this.geo.attributes.uv.array,u=this.NU,v=this.NV,y=new A,_=new A,M=new A;for(let w=0;w<v;w++){let S=w/(v-1);for(let b=0;b<u;b++){let E=b/(u-1);_.copy(f).lerp(m,E),M.copy(p).lerp(g,E),y.copy(_).lerp(M,S),y.x+=1.1*e*t*Math.sin(Math.PI*E)*Math.sin(Math.PI*(.06+.82*S));let R=w*u+b;x[R*3]=y.x,x[R*3+1]=y.y,x[R*3+2]=y.z,h[R*2]=y.z/2,h[R*2+1]=y.y/4}}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.uv.needsUpdate=!0,this.geo.computeVertexNormals()}};function og(n,t){let e={square:[],stay:[],spanker:null},i={course:1.7,topsail:2,topgallant:1.3,royal:.8};for(let v of Object.values(n.masts)){let y=v.yards,_=(M,w)=>{if(!y[M]||!w&&M!=="course")return;let S=w?{yard:w}:{drop:()=>y.course.group.position.y-(Le(v.x)+2.2)},b=new tu(`${v.name}-${M}`,y[M],S,i[M]*v.scale);b.mastName=v.name,b.kind=M,M==="topsail"&&(b.clearY=v.h.topY+1),M==="topgallant"&&(b.clearY=v.h.crossY+.4),M==="topsail"&&(b.reef=!0,b.mesh.material=v.name==="mizzen"?gi().canvasReefMizzen:gi().canvasReef),e.square.push(b)};v.name!=="mizzen"&&_("course"),_("topsail",y.course),_("topgallant",y.topsail),_("royal",y.topgallant)}{let v=n.spritYard,y=new tu("spritsail",v,{drop:()=>3},.8);y.kind="sprit",e.square.push(y)}let s=n.bowsprit,r=n.masts.fore,o=n.masts.main,a=n.masts.mizzen;n.group.updateMatrixWorld(!0);let l=(v,y)=>De(v.local[y].clone(),v.group,n.group),c=(v,y,_,M,w)=>{let S=new Ef(v,n.group,y,_,M,w);S.kind=v,e.stay.push(S)},d=(v,y,_)=>v.clone().lerp(y,_),f=l(r,"topmastShroudHead"),m=l(r,"tgHead"),p=f.clone().add(new A(.8,0,0));c("foreTopmastStaysail",d(s.cap,p,.04),d(s.cap,p,.82),new A(r.x+4.5,ct("qd",24)+5,1.8),1),c("jib",d(s.jibEnd,f,.05),d(s.jibEnd,f,.78),new A(r.x+7,ct("qd",24)+8,4),1),c("flyingJib",d(s.flyEnd,m,.04),d(s.flyEnd,m,.62),new A(r.x+10.5,ct("qd",24)+13,6),.9);let g=l(o,"topmastShroudHead"),x=l(r,"lowerHead");c("mainTopmastStaysail",d(x,g,.14),d(x,g,.85),new A(o.x+4.5,o.h.topY+1.5,.6),.9);let h=l(a,"topmastShroudHead"),u=l(o,"topBack");c("mizzenStaysail",d(u,h,.14),d(u,h,.8),new A(a.x+3,a.h.topY+.5,.6),.8),e.spanker=new Tf(a,n.gaff,n.boom),e.stun=[];for(let v of[r,o]){let y=v.yards;for(let _ of[1,-1]){let M=(w,S)=>{S.kind=w,S.mastName=v.name,e.stun.push(S)};if(M("stunTop",new Ha(`${v.name}-topmast-stunsail`,y.topsail,y.course,_)),M("stunTg",new Ha(`${v.name}-topgallant-stunsail`,y.topgallant,y.topsail,_)),v===r){let w=ct("upper",v.x)+1.95;M("stunLower",new Ha("fore-lower-stunsail",y.course,null,_,{parent:n.group,root:new A(v.x+.5,w+.4,_*(Tt(v.x+.5,w)+.9)),dropTo:()=>y.course.group.position.y-(Le(v.x)+1.4),reach:7.5}))}}}return e}function ag(n,t,e,i,s=!1){let r=new Float32Array(n*t*3),o=new Float32Array(n*t*2);for(let c=0;c<t;c++)for(let d=0;d<n;d++){let f=c*n+d,m=e(d,c);r[f*3]=m[0],r[f*3+1]=m[1],r[f*3+2]=m[2];let p=i?i(d,c,m):[d/(n-1),c/(t-1)];o[f*2]=p[0],o[f*2+1]=p[1]}let a=[];for(let c=0;c<t-1;c++)for(let d=0;d<n-1;d++){let f=c*n+d,m=f+1,p=f+n,g=p+1;s?a.push(f,g,m,f,p,g):a.push(f,m,g,f,g,p)}let l=new $t;return l.setAttribute("position",new Qt(r,3)),l.setAttribute("uv",new Qt(o,2)),l.setIndex(a),l.computeVertexNormals(),l}var lg=new A(0,1,0);function Af(n,t,e,i,s=lg){let r=new A().subVectors(t,n),o=r.length(),a=new Ni(o,i,e),l=r.clone().normalize(),c=new A().crossVectors(l,s);c.lengthSq()<1e-6&&c.set(0,0,1),c.normalize();let d=new A().crossVectors(c,l),f=new ut().makeBasis(l,d,c);return f.setPosition(n.clone().add(t).multiplyScalar(.5)),a.applyMatrix4(f),a}function li(n,t,e,i=e,s=10){let r=new A().subVectors(t,n),o=r.length(),a=new jn(i,e,o,s,1),l=new Ve().setFromUnitVectors(lg,r.clone().normalize());return a.applyQuaternion(l),a.translate((n.x+t.x)/2,(n.y+t.y)/2,(n.z+t.z)/2),a}function tr(n){let t=n.map(e=>e.index?e.toNonIndexed():e);for(let e of t)e.attributes.uv||e.setAttribute("uv",new Qt(new Float32Array(e.attributes.position.count*2),2)),e.attributes.normal||e.computeVertexNormals();return Qh(t)}var cg=new A(0,1,0),Sn=class{constructor(t,e,i){let s=new jn(1,1,1,6,1,!0);s.translate(0,.5,0),this.mesh=new ui(s,e,i),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,t.add(this.mesh),this.capacity=i,this._m=new ut,this._q=new Ve,this._s=new A,this._d=new A}begin(){this.n=0,this.segs=[],this.tag=""}add(t,e,i){if(this.n>=this.capacity||this.gone?.(t,e,this.tag))return;let s=[t.clone(),e.clone(),this.tag,i];s.at=this.n,this.segs.push(s);let r=this._d.subVectors(e,t),o=r.length();o<1e-4||(this._q.setFromUnitVectors(cg,r.multiplyScalar(1/o)),this._s.set(i,o,i),this._m.compose(t,this._q,this._s),this.mesh.setMatrixAt(this.n++,this._m))}addSag(t,e,i,s=.02,r=4){let o=t.distanceTo(e),a=t.clone();for(let l=1;l<=r;l++){let c=l/r,d=t.clone().lerp(e,c);d.y-=s*o*4*c*(1-c),this.add(a,d,i),a=d}}end(){this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0}without(t){if(this.whole??=this.mesh.instanceMatrix.array.slice(0,this.n*16),this.mesh.instanceMatrix.array.set(this.whole),t)for(let e of this.segs)t(e[0],e[1],e[2])&&this.mesh.instanceMatrix.array.fill(0,e.at*16,e.at*16+16);this.mesh.instanceMatrix.needsUpdate=!0}},Va=class{constructor(t,e){this.mesh=new ui(Da("rig_block"),zi(),e),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,t.add(this.mesh),this.capacity=e,this._m=new ut,this._q=new Ve}begin(){this.n=0}add(t,e,i=.35,s=1){if(this.n>=this.capacity||this.gone?.(t,e,""))return;let r=new A().subVectors(e,t),o=r.length();if(o<.001)return;r.multiplyScalar(1/o);let a=t.clone().addScaledVector(r,Math.min(i,o*.5));this._q.setFromUnitVectors(cg,r),this._m.compose(a,this._q,new A(s,s,s)),this.mesh.setMatrixAt(this.n++,this._m)}end(){this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0}},iu=class{constructor(t){let e=gi();this.rig=t,this.space=t.group,this.standing=new Sn(this.space,e.rope,9e3),this.running=new Sn(this.space,e.ropeLight,600),this.sailLines=new Sn(this.space,e.ropeLight,7e3),this.blocks=new Va(this.space,400),this.sailLines.mesh.castShadow=!1,this.fittings=new Wt,this.space.add(this.fittings),t.group.updateMatrixWorld(!0),this.colliders={},this.buildStanding(e)}P(t,e,...i){let s=t.local[e],r=typeof s=="function"?s(...i):s.clone();return De(r,t.group,this.space)}L(t,e){return De(e,t.group,this.space)}buildStanding(t){let e=this.standing;e.begin();let i=this.rig,s=[],r=[],o=[],a=(y,_,M)=>new A(y,_,M),l=(y,_,M,w,S,b)=>{for(let E=0;E<y.length-1;E++){let[R,I]=y[E],[L,N]=y[E+1];for(let P=M;P<w;P+=S){let F=(P-R.y)/(I.y-R.y),U=(P-L.y)/(N.y-L.y);F<0||F>1||U<0||U>1||e.add(R.clone().lerp(I,F),L.clone().lerp(N,U),b)}}};for(let y of Object.values(i.masts)){let _=y.scale,M=this.colliders[y.name]={lower:[],lowerHead:[],futtock:[],topmast:[],tg:[],backstay:[]},w=y.name==="main"?9:y.name==="fore"?8:6,S=y.x+.4*_,b=Math.max(y.x-7.8*_,y.name==="mizzen"?-21.9:-99),E=ct("upper",y.x)+1.95;for(let R of[1,-1]){let I=Tt(S,E),L=Tt(b,E);s.push(Af(a(S,E,R*(I+.5)),a(b,E,R*(L+.5)),1.2,.2));let N=[],P=[],F=this.P(y,"shroudHead");for(let ht=0;ht<w;ht++){let xt=S-.3-ht*(S-b-.6)/(w-1),Rt=Tt(xt,E)+1.05,Y=a(xt,E+.2,R*Rt),K=a(xt,E+1.25,R*(Rt-.03));r.push(Y,K),e.tag=`${y.name} lanyard`,e.add(Y,K,.025);let ft=Zr[2],B=Math.round((xt-ft.x0)/ft.dx-.5),it=ft.x0+(B+.5)*ft.dx,mt=it+Math.max(-.7,Math.min(.7,xt-it)),Jt=Tt(mt,E-2.6)+.12;o.push([Y.clone().add(a(0,-.15,0)),a(mt,E-2.6,R*Jt)]);let zt=F.clone().add(a(0,0,R*(y.r.lower+.12)));e.tag=`${y.name} lower shroud`;let jt=y.h.topY-2.3*_,Yt=K.clone().lerp(zt,(jt-K.y)/(zt.y-K.y));Yt.z=R*Math.max(y.r.lower+.3,Math.abs(Yt.z)*.48);let kt=.06*(.8+.2*_);e.add(K,Yt,kt),e.add(Yt,zt,kt),M.lower.push([K,Yt]),M.lowerHead.push([Yt,zt]),N.push([K,Yt]),P.push(Yt)}if(e.tag=`${y.name} futtock stave`,e.add(P[0],P[w-1],.045),R===1)for(let ht=2;ht<w;ht++)e.add(P[ht],P[ht].clone().multiply(a(1,1,-1)),.02);e.tag=`${y.name} lower ratline`,l(N,null,E+1.8,P[0].y-.1,.42,.016);let U=[],V=y.h;for(let ht=0;ht<4;ht++){let xt=-V.topLen*(.45-ht*.1),Rt=this.L(y,a(xt,V.topY+.2,R*V.topW*.48));r.push(Rt);let Y=P[0].clone().lerp(P[w-1],(3-ht)/3);e.tag=`${y.name} futtock shroud`,e.add(Rt,Y,.035),M.futtock.push([Y,Rt]),e.tag=`${y.name} topmast shroud`;let K=this.L(y,a(y.dTop,V.crossY-.3,R*.3));e.add(Rt.clone().add(a(0,.9,0)),K,.045),M.topmast.push([Rt.clone().add(a(0,.9,0)),K],[Rt,Rt.clone().add(a(0,.9,0))]),e.add(Rt,Rt.clone().add(a(0,.9,0)),.02),U.push([Rt.clone().add(a(0,.9,0)),K])}e.tag=`${y.name} topmast ratline`,l(U,null,V.topY+1.6,V.crossY-1.2,.4,.013),e.tag=`${y.name} topgallant shroud`;let J=this.P(y,"crossEnd",R),H=this.L(y,a(y.dTg,V.tgHead-.4,R*.14));e.add(J.clone().add(a(-.5,0,0)),H,.03),e.add(J.clone().add(a(-1.1,0,0)),H,.03),M.tg.push([J.clone().add(a(-.5,0,0)),H],[J.clone().add(a(-1.1,0,0)),H]),e.tag=`${y.name} backstay`;let Z=E+.15,j=ht=>{if(y.name==="mizzen"){let Rt=-24.3-ht*.7,Y=Le(Rt)-.3;return a(Rt,Y,R*(Tt(Rt,Y)+.6))}let xt=b-.9-ht*1.1;return a(xt,Z,R*(Tt(xt,Z)+.9))};for(let ht=0;ht<2;ht++){let xt=j(ht);r.push(xt),s.push(Af(xt.clone().add(a(.4,-.1,-R*.6)),xt.clone().add(a(-.4,-.1,-R*.6)),1.2,.2));let Rt=this.L(y,a(y.dTop,V.topmastHead-.6,R*.25));e.add(xt,Rt,.05),M.backstay.push([xt,Rt])}let Q=this.L(y,a(y.dTg,V.tgHead-.3,R*.12)),at=this.L(y,a(y.dTg,V.poleHead-.2,R*.1));e.add(j(2),Q,.035),e.add(j(2),at,.025),M.backstay.push([j(2),Q],[j(2),at])}}let c=i.bowsprit,d=i.masts.fore,f=i.masts.main,m=i.masts.mizzen,p=[["fore stay",this.P(d,"stayLower"),c.P(14.5,.4),.13],["fore preventer stay",this.P(d,"stayLower").add(a(0,-.3,0)),c.P(16.8,.4),.1],["fore topmast stay",this.P(d,"topmastShroudHead").add(a(.8,0,0)),c.cap,.08],["jib stay",this.P(d,"topmastShroudHead"),c.jibEnd,.06],["fore topgallant stay",this.P(d,"tgHead"),c.flyEnd,.045],["fore royal stay",this.P(d,"poleHead"),c.flyEnd,.03],["main stay",this.P(f,"stayLower"),a(d.x+2.2,ct("qd",d.x+2.2)+.6,0),.14],["main preventer stay",this.P(f,"stayLower").add(a(0,-.3,0)),a(d.x+3,ct("qd",d.x+3)+.6,0),.1],["main topmast stay",this.P(f,"topmastShroudHead"),this.P(d,"lowerHead"),.08],["main topgallant stay",this.P(f,"tgHead"),this.P(d,"topmastShroudHead"),.045],["main royal stay",this.P(f,"poleHead"),this.P(d,"tgHead"),.03],["mizzen stay",this.P(m,"stayLower"),this.L(f,a(0,ct("qd",f.x)+3.5,0)),.1],["mizzen topmast stay",this.P(m,"topmastShroudHead"),this.P(f,"topBack"),.06],["mizzen topgallant stay",this.P(m,"tgHead"),this.P(f,"lowerHead"),.035]];this.stayLines={};for(let[y,_,M,w]of p)e.tag=y,e.add(_,M,w),this.stayLines[y]=[_,M];e.tag="bowsprit rigging";let g=y=>a(31+(y-2)*.35,y,0);e.tag="bobstay",e.add(c.P(10.5,-.3),g(1.6),.08),e.add(c.P(13.5,-.3),g(3.4),.08);for(let y of[1,-1])e.tag="bowsprit shroud",e.add(c.P(12,0),a(28.3,4.5,y*Tt(28.3,4.5)),.06),e.add(c.P(16,0),a(28.5,5,y*Tt(28.5,5)),.06),e.tag="martingale back rope",e.add(c.striker,a(27.5,ct("qd",27)-.6,y*Tt(27.5,ct("qd",27)-.6)),.04);e.tag="martingale stay",e.add(c.jibEnd,c.striker,.04),e.add(c.flyEnd,c.striker,.035),e.end();let x=new Sn(this.space,t.iron.clone(),o.length);x.begin();for(let[y,_]of o)x.add(y,_,.04);x.end();let h=new Bt(tr(s),t.black.clone());h.userData.side=x.mesh.userData.side=!0,h.castShadow=!0,this.fittings.add(h);let u=new ui(Da("rig_deadeye"),zi(),r.length),v=new ut;r.forEach((y,_)=>{v.makeTranslation(y.x,y.y,y.z),u.setMatrixAt(_,v)}),this.fittings.add(u)}setGone(t){!t&&!this.gone||(this.gone=this.running.gone=this.sailLines.gone=this.blocks.gone=t,this.standing.without(t))}updateRunning(t,e,i){let s=this.running,r=this.rig,o=(h,u,v)=>new A(h,u,v);s.begin();let a=this.blocks;a.begin();let l=r.masts.main,c=r.masts.mizzen,d=(h,u,v)=>{let y=v;if(h.name==="fore"){if(u.name==="course")return o(l.x+3.5,Le(l.x+3.5)+.3,y*7.2);let[_,M]={topsail:["main topmast stay",.3],topgallant:["main topgallant stay",.28],royal:["main royal stay",.25]}[u.name],[w,S]=this.stayLines[_];return w.clone().lerp(S,M).add(o(0,-.1,y*.12))}return h.name==="main"?u.name==="course"?o(-21.5,Le(-21.5)+.3,y*(Tt(-21.5,9)+.1)):u.name==="topsail"?o(c.x+1,Le(c.x+1)+.6,y*(Tt(c.x+1,9)+.4)):this.P(c,"poleHead").add(o(0,.2,0)):u.name==="course"?this.L(l,o(-1.5,ct("qd",l.x)+6,y*3)):u.name==="topsail"?this.L(l,o(-l.r.lower-.3,l.h.topY+.9,y*.5)):this.L(l,o(l.dTop-.4,l.h.crossY-.6,y*.35))},f={course:"lowerHead",topsail:"topmastHead",topgallant:"tgHead",royal:"poleHead"};for(let h of Object.values(r.masts))for(let u of Object.values(h.yards)){if(!u.group.visible)continue;let v=this.P(h,f[u.name]);for(let y of[1,-1]){let _=De(o(0,0,y*u.L*.48),u.group,this.space);s.tag=`${h.name} ${u.name} lift`;let M=v.clone().add(o(0,0,y*.3));s.add(_,M,.025),a.add(M,_,.25,.8+.2*h.scale),a.add(_,M,.3,.7+.2*h.scale),s.tag=`${h.name} ${u.name} brace`;let w=d(h,u,y);s.addSag(_,w,.022,.012,3),a.add(_,w,.9,.8+.2*h.scale),a.add(w,_,.3,.8)}if(s.tag=`${h.name} ${u.name} tie`,s.add(De(o(0,u.r,0),u.group,this.space),v,.04),u.name!=="course"){s.tag=`${h.name} ${u.name} halyard`;let y=u.name==="topgallant"?-1:1,_=o(h.x-1.3,ct("upper",h.x)+(h.x>1&&h.x<15?.6:2.6),y*.9);s.add(v.clone().add(o(-.35,-.3,y*.2)),_,.03)}}for(let h of t.square){if(h.kind!=="course"||!h.mesh.visible)continue;let u=h.geo.attributes.position,v=[u.count-h.NU,u.count-1];s.tag=`${h.mastName} course sheet/tack`,v.forEach((y,_)=>{let M=De(o(u.getX(y),u.getY(y),u.getZ(y)),h.yard.group,this.space),w=Math.sign(M.z)||(_===0?-1:1),S=h.mastName==="fore"?9:-12;s.addSag(M,o(S,Le(S)+.3,w*(Tt(S,9)+.1)),.03,.01,3),s.add(M,o(M.x+6,Le(M.x+6)+.2,w*(Tt(M.x+6,9)-.1)),.03)})}for(let h of t.stay){if(!h.mesh.visible)continue;let u=h.geo.attributes.position,v=o(u.getX(h.NU-1),u.getY(h.NU-1),u.getZ(h.NU-1)),_=h.kind==="mainTopmastStaysail"||h.kind==="mizzenStaysail"?v.x+3:Math.min(23,v.x-4);s.tag=`${h.name} sheet`,s.addSag(v,o(_,Le(_)+.3,Math.sign(v.z)*(Tt(_,9)-.2)),.025,.02,3)}let m=De(o(r.boom.L-.3,0,0),r.boom.group,this.space),p=De(o(r.gaff.L-.2,0,0),r.gaff.group,this.space);s.tag="boom topping lift";let g=1.3*i.belly*e["set.spanker"];for(let h of[1,-1]){let u=De(o(r.boom.L-.3,0,h*.45),r.boom.group,this.space),v=this.P(c,"lowerHead").add(o(0,0,h*.9)),y=h===i.lee?g+.35:0,_=u;for(let M=1;M<=8;M++){let w=M/8,S=u.clone().lerp(v,w);S.z+=h*y*Math.sin(Math.PI*Math.min(1,w*1.25)),s.add(_,S,.03),_=S}}s.tag="spanker sheet",s.addSag(m,o(-29,Le(-29)+.3,0),.04,.01,2),s.tag="gaff vang",s.addSag(p,De(o(r.boom.L-.4,.15,0),r.boom.group,this.space),.02,.02,3),s.addSag(p,o(-28.5,Le(-28.5)+.2,-i.lee*(Tt(-28.5,Le(-28.5))-.1)),.02,.02,3),s.tag="peak halyard",s.add(p,this.P(c,this.gone?"lowerHead":"topmastShroudHead"),.03);let x=r.spritYard;s.tag="spritsail yard rigging";for(let h of[1,-1]){let u=De(o(0,0,h*x.L*.48),x.group,this.space);s.add(u,r.bowsprit.cap,.022),s.addSag(u,o(26.5,Le(26.5)+.3,h*3.5),.02,.02,3)}s.end(),a.end(),this.updateSailLines(t)}updateSailLines(t){let e=this.sailLines;e.begin();let i=new ut().copy(this.space.matrixWorld).invert(),s=new ut,r=new A,o=new A,a=new A,l=(x,h,u,v,y)=>{let _=x.geo.attributes.position,M=x.geo.attributes.normal,w=u*x.NU+h;return r.fromBufferAttribute(_,w),a.fromBufferAttribute(M,w),x.faceAt!==_.version&&(x.faceAt=_.version,x.face=o.fromBufferAttribute(M,(x.NV>>1)*x.NU+(x.NU>>1)).dot(y)<0?-1:1),a.multiplyScalar(x.face),r.clone().addScaledVector(a,v).applyMatrix4(s)},c=(x,h,u,v,y,_)=>{let M=null;for(let w=x.NV-1;w>=0;w--){let S=l(x,h,w,u,v);M&&e.add(M,S,y),M=S}_&&e.add(M,_.clone().applyMatrix4(s),y)},d=new A(1,0,0),f=(x,h,u,v,y)=>{let _=h*(x.NU-1),M=u*(x.NV-1),w=Math.min(x.NU-2,Math.floor(_)),S=Math.min(x.NV-2,Math.floor(M)),b=_-w,E=M-S,R=l(x,w,S,v,y),I=l(x,w+1,S,v,y),L=l(x,w,S+1,v,y),N=l(x,w+1,S+1,v,y);return b>=E?R.addScaledVector(I.clone().sub(R),b).addScaledVector(N.clone().sub(I),E):R.addScaledVector(L.clone().sub(R),E).addScaledVector(N.clone().sub(L),b)},m=(x,h,u,v=.022)=>{for(let y of h)for(let _=0;_<x.NV-1;_++)e.add(l(x,y,_,0,d),l(x,y,_+1,0,d),v);if(u!=null)for(let y=0;y<x.NU-1;y++)e.add(l(x,y,u,0,d),l(x,y+1,u,0,d),v)},p={course:[.2,.4,.6,.8],topsail:[.28,.5,.72],topgallant:[.35,.65]};for(let x of t.square){if(!x.mesh.visible||!p[x.kind])continue;s.multiplyMatrices(i,x.yard.group.matrixWorld);let h=x.yard.L*.465;e.tag=`${x.name} buntline`;for(let u of p[x.kind]){let v=Math.round(u*(x.NU-1)),y=-h+2*h*v/(x.NU-1);c(x,v,.06,d,.018,new A(x.yard.r+.05,x.yard.r*.6,y))}if(e.tag=`${x.name} bolt rope`,m(x,[0,x.NU-1],x.NV-1),x.reef&&x.mesh.visible){e.tag=`${x.name} reef points`;let u=x.yard.L*.93,v=Math.round(u/.6);for(let y of Qs[x.mastName]){if(y<x.rf-.005)continue;let _=(y-x.rf)/(1-x.rf);for(let M=1;M<v;M++)for(let w of[.05,-.05]){let S=Math.max(0,_),b=.26/Math.max(1,x.height||10),E=w*1.6,R=f(x,M/v,S,E,d),I=f(x,M/v,Math.min(1,S+b),E,d);e.add(R,I,.008)}}}if(x.kind==="course"){e.tag=`${x.name} leechline`;for(let u of[.1,.9])c(x,Math.round(u*(x.NU-1)),-.06,d,.016,null)}e.tag=`${x.name} clewline`;for(let u of[0,x.NU-1]){let v=l(x,u,x.NV-1,-.05,d),y=u===0?-1:1;e.add(v,new A(-.25,-x.yard.r,y*h*.55).applyMatrix4(s),.018)}}for(let x of t.stay)if(x.mesh.visible){s.multiplyMatrices(i,x.mesh.matrixWorld),e.tag=`${x.name} bolt rope`;for(let h=0;h<x.NV-1;h++)e.add(l(x,x.NU-1,h,0,d),l(x,x.NU-1,h+1,0,d),.02);for(let h=0;h<x.NU-1;h++)e.add(l(x,h,0,0,d),l(x,h+1,0,0,d),.02)}let g=t.spanker;if(g.mesh.visible){s.multiplyMatrices(i,g.mast.group.matrixWorld),e.tag="spanker bolt rope";for(let h=0;h<g.NV-1;h++)e.add(l(g,g.NU-1,h,0,d),l(g,g.NU-1,h+1,0,d),.02);e.tag="spanker brail";let x=new A(0,0,1);for(let h of[.3,.55,.8]){let u=Math.round(h*(g.NV-1));for(let v of[.06,-.06]){let y=null;for(let _=g.NU-1;_>=0;_--){let M=l(g,_,u,v,x);y&&e.add(y,M,.016),y=M}}}}e.end()}};function Rf(n,t,e){let s=Tt(n,t),r=(Tt(n+.05,t)-Tt(n-.05,t))/(2*.05),o=(Tt(n,t+.05)-Tt(n,t-.05))/(2*.05),a=new A(-r,-o,e).normalize(),l=new A().crossVectors(new A(0,1,0),a).normalize(),c=new A().crossVectors(a,l).normalize();return{p:new A(n,t,e*s),n:a,a:l,up:c}}var nu=class{constructor(t){let e=gi();this.group=new Wt,this.group.name="guns",t.add(this.group),this.ports=[];for(let i of di())for(let s of[1,-1]){let r=Rf(i.x,i.y,s),o=new A(r.n.x,0,r.n.z).normalize();this.ports.push({...i,side:s,basis:r,out:o,recoil:0,fireAt:-1})}this.byTier=new Map;for(let i of this.ports){let s=i.tier.name;this.byTier.has(s)||this.byTier.set(s,[]),this.byTier.get(s).push(i)}this.barrels=[],this.carriages=[];for(let[i,s]of this.byTier){let r=i==="fc"?"qd":i,o=s.map(()=>new ut),a=Ai(`tampion_${r}`,o,{cull:!1}),l=Ai(`gun_${r}`,o,{cull:!1}),c=Ai(`carriage_${r}`,o,{cull:!1});this.group.add(l,c,a),this.barrels.push({mesh:l,list:s,tampions:a}),this.carriages.push({mesh:c,list:s})}this.lidPorts=this.ports.filter(i=>i.tier.lid),this.lids={};for(let i of this.lidPorts)(this.lids[i.tier.name]||=[]).push(i);for(let[i,s]of Object.entries(this.lids)){let r=Ai(`lid_${i}`,s.map(()=>new ut),{cull:!1});s.forEach((o,a)=>{o.lid={mesh:r,i:a}}),this.group.add(r),this.lids[i]=r}this.lidRopes=new Sn(this.group,e.rope,this.lidPorts.length*7),this.lidBlocks=new Va(this.group,this.lidPorts.length*2),this.lidBlocks.mesh.castShadow=!1,this.lidRopes.mesh.castShadow=!1,this.breeching=new Sn(this.group,e.rope,this.ports.length*6),this.breeching.mesh.castShadow=!1,this._m=new ut,this._b=new ut,this._r=new ut,this.apply(0,0)}out(t){return Math.max(-.9,-.9+t.run*1.6-t.recoil*1.4)}apply(t,e,i=1){for(let m of this.ports){let p=m.tier.name==="lower"?i:1;m.open=t*p,m.run=Math.min(e,p<1?p*p*e:e)}let s=this._m,r=this._b,o=this._r;this.lidPorts.forEach(m=>{let{a:p,up:g,n:x,p:h}=m.basis,u=m.tier,v=h.clone().addScaledVector(g,u.h/2+.04).addScaledVector(x,.02);r.makeBasis(p,g,x).setPosition(v),o.makeRotationX(-m.open*1.45),s.copy(r).multiply(o),m.lid.mesh.setMatrixAt(m.lid.i,s)});for(let m of Object.values(this.lids))m.instanceMatrix.needsUpdate=!0;let a=this.lidRopes;a.begin(),this.lidBlocks.begin();{let m=new A;this.lidPorts.forEach(p=>{p.lid.mesh.getMatrixAt(p.lid.i,s);let{a:g,up:x,n:h,p:u}=p.basis;for(let v of[-.32,.32]){m.set(v*p.tier.w,-p.tier.h*.94,.1).applyMatrix4(s);let y=u.clone().addScaledVector(x,p.tier.h/2+.42).addScaledVector(g,v*p.tier.w).addScaledVector(h,.03);p.open>.05&&a.add(m,y,.018);let _=y.clone().addScaledVector(p.out,-pi-.05),M=u.clone().addScaledVector(p.out,-pi-.4-.55*p.open).setY(y.y-.05);if(a.add(y,_,.018),a.add(_,M,.016),v>0){let w=u.clone().addScaledVector(p.out,-pi-1.75).setY(y.y-.02),S=w.clone().addScaledVector(p.out,.12).addScaledVector(g,.1).setY(y.y-.42);a.add(M,w,.012),a.add(w,S,.012),a.add(S,w.clone().addScaledVector(g,.16),.012),this.lidBlocks.add(M,w,.06,.55),this.lidBlocks.add(w,M,.06,.55)}}})}a.end(),this.lidBlocks.end();let l=new Ve,c=new A,d=new A(1,1,1),f=new A(0,0,1);for(let{mesh:m,list:p,tampions:g}of this.barrels)p.forEach((x,h)=>{let u=x.tier;l.setFromUnitVectors(f,x.out);let v=ct(u.deck,x.x),y=x.basis.p.clone(),_=this.out(x);c.copy(y).addScaledVector(x.out,_-u.len),c.y=x.y-.02,m.setMatrixAt(h,s.compose(c,l,d)),x.run>.3&&s.makeScale(0,0,0),g.setMatrixAt(h,s)}),m.instanceMatrix.needsUpdate=g.instanceMatrix.needsUpdate=!0;for(let{mesh:m,list:p}of this.carriages)p.forEach((g,x)=>{let h=g.tier;l.setFromUnitVectors(f,g.out);let u=g.basis.p.clone(),v=this.out(g);c.copy(u).addScaledVector(g.out,v-h.len*(h.carronade?1.2:.88)),c.y=ct(h.deck,g.x)+.02,m.setMatrixAt(x,s.compose(c,l,d))}),m.instanceMatrix.needsUpdate=!0;this.updateBreeching()}updateBreeching(){let t=this.breeching;t.begin();for(let e of this.ports){let i=e.tier;if(i.carronade)continue;let s=this.out(e),r=e.basis.p.clone().addScaledVector(e.out,s-i.len-.1).setY(e.y-.02);for(let o of[1,-1]){let a=e.basis.p.clone().addScaledVector(e.basis.a,o*(i.w/2+.28)).addScaledVector(e.basis.n,-.04);a.y=e.y-.25,t.addSag(a,r,.028,.06,3)}}t.end()}muzzle(t){let e=this.out(t);return t.basis.p.clone().addScaledVector(t.out,e+.1).setY(t.y)}};function hg(n,t,e){let i=n.geometry,s=i.attributes.position,r=i.index.array,o=[],a=[];for(let f=0;f<r.length;f+=3){let m=[0,1,2].map(p=>(s.array[r[f]*3+p]+s.array[r[f+1]*3+p]+s.array[r[f+2]*3+p])/3);(e(...m)?a:o).push(r[f],r[f+1],r[f+2])}let l=f=>{let m=new $t;for(let[p,g]of Object.entries(i.attributes))m.setAttribute(p,g);return m.setIndex(f),m.boundingSphere=i.boundingSphere,m.boundingBox=i.boundingBox,m},c=new Wt,d=new Bt(l(a),n.material);return n.geometry=l(o),d.name=`${n.name}_moving`,d.castShadow=d.receiveShadow=!0,d.position.copy(t).negate(),c.position.copy(t),c.add(d),n.add(c),c}var su=class{constructor(t,e){let i=gi();this.group=new Wt,this.group.name="fittings",t.add(this.group);let s=this.group,r=(p=0,g=0,x=0)=>new A(p,g,x),o=(p,g,x,h,u=0)=>{let v=ke(p);return v.position.set(g,x,h),v.rotation.y=u,s.add(v),v};this.levels={middle:new Wt,lower:new Wt},s.add(...Object.values(this.levels));let a=p=>ct("qd",p)+.35;o("boat_launch",8.8,a(8.8)+1.1,0),o("boat_barge",8.4,a(8.4)+.95,2.95),o("boat_pinnace",8.8,a(8.8)+.9,-2.9);let l=[];for(let p of[1,-1]){let x=Le(-26.4)-.4,h=Tt(-26.4,x)+1.7;o("boat_cutter",-26.4,x,p*h);for(let u of[-2.6,2.6]){let v=o("davit",-26.4+u,Le(-26.4+u)-.2,p*h,p>0?0:Math.PI);for(let y of[-.06,.06])l.push(li(r(-26.4+u+y,v.position.y+1.15,p*(h+.42)),r(-26.4+u*.85+y,x-.1,p*(h+.05)),.018,.018,4))}}let c=new Bt(tr(l),i.rope);c.castShadow=!0,s.add(c);let d=we-1;this.wheel=hg(o("wheel",d,ct("qd",d)+.09,0),r(0,1.15,0),(p,g,x)=>Math.abs(p)<.68&&g>.15&&Math.hypot(g-1.15,x)<(Math.abs(p)<.44?.27:.98)),o("binnacle",d+2,ct("qd",d+2)+.09,0);for(let[p,g]of[["middle",""],["lower","_l"]])for(let[x,h]of[["capstan_main",-6.4],["capstan_jeer",3.7]]){let u=ke(x+g);u.position.set(h,ct(p,h)+.09,0),this.levels[p].add(u)}o("skylight",Ca.x,ct("qd",Ca.x)+.08,0),this.skylight=Fh();{let p=ke("skylight_glass",{material:this.skylight,shadow:!1});p.position.set(Ca.x,ct("qd",Ca.x)+.08,0),p.receiveShadow=!1,p.userData.noAO=!0,s.add(p)}this.bell=hg(o("belfry",Zi+.8,ct("qd",Zi+.8)+.09,0),r(0,1.4,0),(p,g,x)=>g>.6&&g<1.39&&Math.hypot(p,x)<.3),this.ringing=0,o("chimney",20.3,ct("qd",20.3)+.08,1.6),this.lanterns=[];{let p=oi(Le(-29.4))+.5,g=Le(-29.4)+.1;for(let[x,h]of[[0,1.25],[3.2,.9],[-3.2,.9]]){let u=o("poop_lantern",p-.3,g+.4,x);u.scale.setScalar(h);let v=new me;v.position.y=.55,u.add(v),this.lanterns.push(v)}}let f=(p,g,x)=>{let h=ke("staff"),u=g.clone().sub(p),v=u.length();return h.position.copy(p),h.quaternion.setFromUnitVectors(r(0,1,0),u.divideScalar(v)),h.scale.set(x,v/6.7,x),s.add(h),g};{let p=oi(Le(-29.4))+.6;this.ensignStaff=f(r(p,Le(-29.4)-.5),r(p-2.2,Le(-29.4)+6.5),1);let g=e.bowsprit.cap.clone().add(r(0,.4,0));this.jackStaff=f(g,g.clone().add(r(.6,4.2,0)),.75)}let m=()=>{let p=ke("anchor");return s.add(p),p};this.anchors=[];for(let p of[1,-1]){let x=ct("qd",25.6)+.55,h=Tt(25.6,x)-.4,u=r(25.6+1.35,x+.2,p*(h+1.85)),v=m(),y=r(Math.cos(1.05),Math.sin(1.05),p*.05).normalize(),_=u.clone().add(r(0,-.5,0)),M=_.clone().addScaledVector(y,-5.65);M.z=p*(Tt(M.x,M.y)+2);let w=_.clone().sub(M).normalize(),S=r(0,0,p).sub(w.clone().multiplyScalar(w.z*p)).normalize(),b=r().crossVectors(S,w);v.quaternion.setFromRotationMatrix(new ut().makeBasis(S,w,b)),v.position.copy(M),this.anchors.push({obj:v,side:p,home:v.position.clone()})}for(let[p,g]of[[14.075,1],[14.075,-1],[11.025,1]]){let x=m(),h=ct("upper",p)+3.4,u=Tt(p,h-4)+.35;x.position.set(p,h-5.65,g*u),x.rotation.set(g*.06,Math.PI/2,0)}for(let[p,g,x]of[[.6,12.6,4.7],[.42,12.4,-4.7]]){let h=m();h.scale.setScalar(p),h.rotation.set(Math.PI/2,0,-Math.PI/2),h.position.set(g-2.6*p,ct("qd",g)+.5,x)}this.cable=new Bt(new $t,i.rope),this.cable.castShadow=!0,s.add(this.cable),this.hawse=r(28.58,2.77,Tt(28.58,2.77)+.02)}ring(t){this.strokes=Array.from({length:t},(e,i)=>i*.55+Math.floor(i/2)*.6),this.rung=0,this.ringing=this.strokes.at(-1)+2.5}update(t,e){if(this.turned=(this.turned??0)+(e*5-(this.turned??0))*Math.min(1,t*4),this.wheel.rotation.x=this.turned,this.ringing>0){for(let s of this.strokes)this.rung<=s&&this.rung+t>s&&this.onStroke?.();this.ringing-=t,this.rung+=t;let i=0;for(let s of this.strokes)this.rung>s&&(i+=Math.sin((this.rung-s)*9)*Math.exp(-(this.rung-s)*2.2)*.32);this.bell.rotation.x=this.ringing>0?i:0}}setAnchor(t){let e=this.anchors[0];if(e.obj.visible=t<.95,e.obj.position.copy(e.home).add(new A(0,-t*16,0)),t>.02){let i=this.hawse,s=new A(i.x+4+t*18,Jn(i.y-1,-9,t),i.z+t*3),r=i.clone().lerp(s,.5).add(new A(0,-t*2.5,0)),o=new Bs(i,r,s);this.cable.geometry.dispose(),this.cable.geometry=new jo(o,16,.14,6),this.cable.visible=!0}else this.cable.visible=!1}};var ru={uTime:{value:0},uWind:{value:1}},ns=class{constructor(t,e,i,s,r=0){let o=new Xi(e,i,24,6);o.translate(e/2,-i/2,0);let a=new Re({map:v0(t),side:Oe,roughness:.85});a.onBeforeCompile=l=>{l.uniforms.uTime=ru.uTime,l.uniforms.uWind=ru.uWind,l.uniforms.uW={value:e},l.uniforms.uTaper={value:r},l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime, uWind, uW, uTaper;`).replace("#include <begin_vertex>",`vec3 transformed = position;
float f = position.x / uW;
transformed.y = (transformed.y + ${(i/2).toFixed(3)}) * (1.0 - uTaper * f) - ${(i/2).toFixed(3)};
float droop = (1.0 - uWind) * 0.75;
float wv = sin(position.x * 0.9 - uTime * (3.0 + 4.0 * uWind) + position.y * 0.4) * f * (0.18 + 0.35 * uWind) * uW * 0.12;
transformed.z += wv;
transformed.x *= mix(1.0, 0.55, droop);
transformed.y -= f * droop * uW * 0.6;
transformed.x -= abs(wv) * 0.25;`)},this.mesh=new Bt(o,a),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,this.mesh.userData.noAO=!0,s.add(this.mesh)}place(t,e){this.mesh.position.copy(t),this.mesh.rotation.set(0,Math.atan2(-e.z,e.x),0)}static update(t,e){ru.uTime.value=t,ru.uWind.value=e}};var ug=90,qM=["topsail","topgallant","royal"];function ou(n,t){let e=n.attributes.position,i=n.index.array,s=[];for(let o=0;o<i.length;o+=3)t(...[0,1,2].map(a=>(e.getComponent(i[o],a)+e.getComponent(i[o+1],a)+e.getComponent(i[o+2],a))/3))&&s.push(i[o],i[o+1],i[o+2]);let r=new $t;for(let[o,a]of Object.entries(n.attributes))r.setAttribute(o,a);return r.setIndex(s),r.boundingSphere=n.boundingSphere,r.boundingBox=n.boundingBox,r}var au=(n,t)=>{let e=new Bt(t,n.material);return e.name=`${n.name}_part`,e.castShadow=e.receiveShadow=!0,e},lu=class{constructor(t){this.ship=t;let{rig:e,body:i,fittings:s}=t,r=mi(1805),o=(...b)=>new A(...b),a=di(),l=[];for(;l.length<ug;){let b=-21+48*Math.sqrt(r()),E=.9+r()*7.4+Ce(b),R=r()<.62?1:-1;if(b>Ti(E)-.8||a.some(N=>Math.abs(N.x-b)<N.tier.w/2+.4&&Math.abs(N.y-E)<N.tier.h/2+.4))continue;let I=Rf(b,E,R),L=.8+r()*.9;l.push(new ut().makeBasis(I.a,I.up,I.n).setPosition(I.p.addScaledVector(I.n,.004)).multiply(new ut().makeRotationZ(r()*6.28)).scale(o(L,L*(.8+r()*.4),L)))}this.holes=Ai("shot_hole",l,{cull:!1}),i.add(this.holes);let c=this.mz=e.masts.mizzen,d=c.group.children[0],f=this.cap=c.h.lowerHead+.5,m=d.geometry;d.geometry=ou(m,(b,E)=>E<f),this.upper=au(d,ou(m,(b,E)=>E>=f)),this.stump=ke("mast_stump"),this.stump.position.set(c.dTop,f-.3,0),c.group.add(this.upper,this.stump);let p=this.wreck=new Wt,g=o(c.x-.3,c.h.topY+.6,-2.7),x=o(.06,-.9,-.43).normalize(),h=au(d,this.upper.geometry),u=ke("yard_mizzen_topsail"),v=new Wt;h.position.set(-c.dTop,-f,0),u.position.set(.3,6.2,0),u.rotation.set(1.15,.3,0),v.add(h,u),v.position.copy(g),v.quaternion.setFromUnitVectors(o(0,1,0),x),p.add(v),e.group.add(p);let y=new Sn(p,gi().rope,60),_=(b,E=0)=>g.clone().addScaledVector(x,b).add(o(E,0,0));y.begin();for(let b=0;b<7;b++)y.addSag(o(c.x+(r()-.7)*2.4,c.h.topY+.3,(r()-.6)*4),_(3+r()*10,(r()-.5)*.4),.03,.05+r()*.1,5);for(let b=0;b<4;b++){let E=_(5+b*3.6,r()-.5);y.addSag(E,E.clone().add(o((r()-.5)*2,-3-r()*4,-.6)),.022,.03,3)}y.end();let M=this.wheel=s.wheel,w=M.children[0],S=(b,E,R)=>{let I=Math.atan2(R,E-1.15)+(b>0?.5:-.4);return I>1.5||I<-2.6||Math.hypot(E-1.15,R)<.24};this.wheelLeft=au(w,ou(w.geometry,S)),this.wheelLeft.position.copy(w.position),this.wheelGone=new Wt,[[-.75,1.35,.4,(b,E,R)=>!S(b,E,R)&&b<0&&R>0],[.95,-1.3,1.9,(b,E,R)=>!S(b,E,R)&&b>0&&R>0],[.6,1.7,-.8,(b,E,R)=>!S(b,E,R)&&b>0&&R<=0]].forEach(([b,E,R,I],L)=>{let N=au(w,ou(w.geometry,I)),P=new Wt;N.position.set(0,-1.15,0),P.add(N),P.rotation.set(0,R,Math.PI/2+.05,"YXZ"),P.position.set(we-1+b,ct("qd",we-1)+.55+L*.01,E),this.wheelGone.add(P)}),M.parent.add(this.wheelLeft),this.wheelLeft.position.add(M.position),i.add(this.wheelGone);for(let b of this.wheelGone.children){b.updateMatrixWorld(!0);let E=new Ii().setFromObject(b),R=this.lowest(b);b.position.y+=ct("qd",b.position.x)+.11-R}this.set()}lowest(t){let e=1/0,i=new A;return t.traverse(s=>{if(s.isMesh)for(let r of s.geometry.index.array)e=Math.min(e,i.fromBufferAttribute(s.geometry.attributes.position,r).applyMatrix4(s.matrixWorld).y)}),e}set({holes:t=0,wheel:e=!1,mizzen:i=!1,wreck:s=!1}={}){this.mizzen=i,this.holes.count=Math.round(ug*t),this.holes.visible=t>0,gf.uShot.value=t,this.upper.visible=!i,this.stump.visible=i,this.wreck.visible=i&&s,this.wheel.visible=!e,this.wheelLeft.visible=this.wheelGone.visible=e;let r=this.mz.x,o=this.cap+.2,a=i?(l,c,d)=>/^mizzen (topmast|topgallant|royal|backstay)/.test(d)||[l,c].some(f=>f.y>o&&Math.abs(f.x-r)<5.5):null;this.ship.rigging.setGone(a),this.yards(),this.ship.dirty=!0}yards(){for(let t of qM)this.mizzen?this.mz.yards[t].group.visible=!1:t!=="royal"&&(this.mz.yards[t].group.visible=!0)}};var XM=`
attribute vec4 iData; // xyz position, w size
attribute vec4 iColor; // rgb, alpha
varying vec2 vUv; varying vec4 vColor;
#include <fog_pars_vertex>
void main() {
  vUv = uv;
  vColor = iColor;
  vec4 mvPosition = viewMatrix * vec4(iData.xyz, 1.0);
  mvPosition.xy += position.xy * iData.w;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,YM=`
uniform sampler2D map;
varying vec2 vUv; varying vec4 vColor;
#include <fog_pars_fragment>
void main() {
  vec4 t = texture2D(map, vUv);
  gl_FragColor = vec4(vColor.rgb, t.a * vColor.a);
  if (gl_FragColor.a < 0.003) discard;
  #include <fog_fragment>
}`,cu=class{constructor(t,e,i){this.max=e;let s=new na,r=new Xi(1,1);s.index=r.index,s.attributes.position=r.attributes.position,s.attributes.uv=r.attributes.uv,this.data=new Float32Array(e*4),this.color=new Float32Array(e*4),s.setAttribute("iData",new Zn(this.data,4).setUsage(ah)),s.setAttribute("iColor",new Zn(this.color,4).setUsage(ah)),s.instanceCount=0,this.geo=s;let o=new he({uniforms:Qe.merge([yt.fog,{map:{value:hf()}}]),vertexShader:XM,fragmentShader:YM,transparent:!0,depthWrite:!1,fog:!0,blending:i?Vs:bs});o.uniforms.map.value=hf(),this.mesh=new Bt(s,o),this.mesh.frustumCulled=!1,this.mesh.userData.noAO=!0,this.mesh.renderOrder=i?11:10,t.add(this.mesh),this.list=[]}spawn(t){this.list.length<this.max&&this.list.push(t)}update(t,e){let i=this.list;for(let s=i.length-1;s>=0;s--){let r=i[s];if(r.age+=t,r.age>=r.life){i.splice(s,1);continue}r.pos.addScaledVector(r.vel,t),r.vel.multiplyScalar(Math.exp(-r.drag*t)),r.vel.addScaledVector(r.acc,t)}e&&i.sort((s,r)=>r.pos.distanceToSquared(e)-s.pos.distanceToSquared(e)),i.forEach((s,r)=>{let o=s.age/s.life;this.data[r*4]=s.pos.x,this.data[r*4+1]=s.pos.y,this.data[r*4+2]=s.pos.z,this.data[r*4+3]=s.size0+(s.size1-s.size0)*Math.sqrt(o);let a=s.alpha*Math.min(1,s.age/(s.fadeIn||1e-4))*(1-o)**s.fadePow;this.color[r*4]=s.color[0],this.color[r*4+1]=s.color[1],this.color[r*4+2]=s.color[2],this.color[r*4+3]=a}),this.geo.instanceCount=i.length,this.geo.attributes.iData.needsUpdate=!0,this.geo.attributes.iColor.needsUpdate=!0}},hu=class{constructor(t){this.scene=t,this.smoke=new cu(t,1800,!1),this.flash=new cu(t,200,!0),this.rand=mi(99),this.lights=[];for(let e=0;e<2;e++){let i=new Kn("#ffb060",0,20,1.6);t.add(i),this.lights.push({l:i,t:1})}this.li=0}gunshot(t,e,i){this.onShot?.(t);let s=this.rand;for(let o=0;o<3;o++)this.flash.spawn({pos:t.clone().addScaledVector(e,.6+o*.9),vel:e.clone().multiplyScalar(14),acc:new A,drag:6,age:0,life:.14+s()*.06,size0:2.6-o*.5,size1:3.6-o*.6,color:[1,.62,.25],alpha:1,fadePow:1});for(let o=0;o<14;o++){let a=e.clone().multiplyScalar(10+s()*22).add(new A((s()-.5)*4,(s()-.3)*3,(s()-.5)*4)),l=(.82+s()*.12)*(this.light??1);this.smoke.spawn({pos:t.clone().addScaledVector(e,.5),vel:a,acc:new A(i.x,.35,i.z),drag:1.4+s()*.6,age:0,life:9+s()*7,fadeIn:.15,size0:1.2+s(),size1:9+s()*7,color:[l,l,l*.98],alpha:.55,fadePow:1.6})}let r=this.lights[this.li++%this.lights.length];r.l.position.copy(t).addScaledVector(e,2),r.t=0}splash(t){let e=this.rand,i=.95*(this.light??1);for(let s=0;s<16;s++)this.smoke.spawn({pos:t.clone().add(new A((e()-.5)*.8,0,(e()-.5)*.8)),vel:new A((e()-.5)*2,5+e()*9,(e()-.5)*2),acc:new A(0,-9.8,0),drag:.25,age:0,life:1.3+e()*.8,fadeIn:.04,size0:.7+e()*.5,size1:2.2+e()*1.6,color:[i,i,i],alpha:.8,fadePow:1.1})}musket(t,e,i){let s=this.rand,r=.85*(this.light??1);this.flash.spawn({pos:t.clone(),vel:e.clone().multiplyScalar(5),acc:new A,drag:6,age:0,life:.1,size0:.35,size1:.6,color:[1,.7,.35],alpha:1,fadePow:1}),this.smoke.spawn({pos:t.clone(),vel:e.clone().multiplyScalar(4+s()*2),acc:new A(i.x,.3,i.z),drag:2.2,age:0,life:2.5+s()*1.5,fadeIn:.05,size0:.3,size1:2+s(),color:[r,r,r],alpha:.5,fadePow:1.5}),this.onMusket?.(t)}chimney(t,e){let i=this.rand,s=(.4+i()*.14)*(this.light??1);this.smoke.spawn({pos:t.clone().add(new A((i()-.5)*.1,0,(i()-.5)*.1)),vel:new A(-.35,1.3+i()*.4,0),acc:new A(e.x*.09,.62,e.z*.09),drag:.55,age:0,life:5+i()*3,fadeIn:.4,size0:.28+i()*.12,size1:2.6+i()*1.6,color:[s,s,s*1.02],alpha:.42,fadePow:1.4})}spray(t,e,i,s){let r=this.rand,o=Math.floor(s+r());for(let a=0;a<o;a++){let l=e.clone().multiplyScalar(1.5+r()*3).add(new A(0,2.5+r()*3.5,0)).add(i.clone().multiplyScalar(.6)),c=.9*(this.light??1);this.smoke.spawn({pos:t.clone().add(new A((r()-.5)*1.5,r()*.3,(r()-.5)*.6)),vel:l,acc:new A(0,-9.8,0),drag:.8,age:0,life:.9+r()*.5,fadeIn:.05,size0:.9+r()*.6,size1:3.5+r()*2.5,color:[c,c,c],alpha:.85,fadePow:1.1})}}update(t,e){this.smoke.update(t,e),this.flash.update(t,null);for(let i of this.lights)i.t+=t,i.l.intensity=i.t<.18?900*(1-i.t/.18):0}},uu=class{constructor(t,e){let i=document.createElement("canvas");i.width=i.height=256;let s=i.getContext("2d"),r=mi(41);s.fillStyle="rgba(0,0,0,0)",s.fillRect(0,0,256,256);for(let u=0;u<1400;u++){let v=r()*256,y=r()*256,_=1+r()*7;s.fillStyle=`rgba(255,255,255,${.1+r()*.35})`,s.beginPath(),s.ellipse(v,y,_*1.6,_,0,0,Math.PI*2),s.fill();for(let[M,w]of[[256,0],[-256,0],[0,256],[0,-256]])s.beginPath(),s.ellipse(v+M,y+w,_*1.6,_,0,0,Math.PI*2),s.fill()}let o=new xi(i);o.wrapS=o.wrapT=ii,this.tex=o,this.uniforms={uFoam:{value:o},uScroll:{value:0},uStrength:{value:0},uLight:{value:1}};let a=[],l=[],c=[],d=[],f=(u,v,y,_=12)=>{let M=a.length/3;for(let w=0;w<u;w++){let S=y(w/(u-1));for(let b=0;b<v;b++){let E=b/(v-1)*2-1,R=S.x+S.px*E*S.half,I=S.z+S.pz*E*S.half;a.push(R,0,I),l.push(R/_,I/_),c.push(Math.min(1,S.a(E)))}}for(let w=0;w<u-1;w++)for(let S=0;S<v-1;S++){let b=M+w*v+S,E=b+v,R=b+1,I=E+1;d.push(b,E,R,E,I,R)}},m=oi(0)+.3,p=Ti(0);for(let u of[1,-1])f(110,6,v=>{let y=m+(p-m)*v,_=1.6+6.5*v**3,M=Tt(y,.05);return{x:y+.6*v**2,z:u*(M-.3+_/2),px:0,pz:u,half:_/2,a:w=>(1-(w+1)/2)**1.3*(.6+1.3*v**2.2)}},9);f(60,9,u=>({x:m-u*260,z:0,px:0,pz:1,half:2.6+18*u**.8,a:v=>(1-u)**1.8*(1-v*v)*.95*Math.min(1,u*40+.3)}),14);let g=ue.degToRad(19.5);for(let u of[1,-1]){let v=p-3.5,y=u*(Tt(v,.05)+1.5),_=-Math.cos(g),M=u*Math.sin(g);f(50,5,w=>{let S=w*240;return{x:v+_*S,z:y+M*S,px:M*u,pz:-_*u,half:1.4+S*.035,a:b=>.6*(1-w)**1.5*(1-b*b)*Math.min(1,w*30+.2)}},12)}let x=new $t;x.setAttribute("position",new ne(a,3)),x.setAttribute("uv",new ne(l,2)),x.setAttribute("alpha",new ne(c,1)),x.setIndex(d);let h=new he({uniforms:Qe.merge([yt.fog,this.uniforms]),vertexShader:`attribute float alpha; varying float vA; varying vec2 vUv; varying vec3 vWorldP;
        ${T0}
        #include <fog_pars_vertex>
        varying float vWash;
        void main(){ vA = alpha; vUv = uv; vec3 p = position; p.y = seaHeight(p.xz) + 0.07;
        // Foam thickens where a crest is pushed up against the hull.
        vWash = smoothstep(-0.2, 0.7, p.y);
        vWorldP = (modelMatrix * vec4(p, 1.0)).xyz;
        vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
        }`,fragmentShader:`uniform sampler2D uFoam; uniform float uScroll, uStrength, uLight; varying float vA; varying vec2 vUv; varying vec3 vWorldP; varying float vWash;
        ${ff}
        #include <fog_pars_fragment>
        void main(){ if (insideHull(vWorldP)) discard; float f = texture2D(uFoam, vUv + vec2(uScroll, 0.0)).a;
        float f2 = texture2D(uFoam, vUv * 0.6 + vec2(uScroll * 0.7, 0.31)).a;
        gl_FragColor = vec4(vec3(0.95) * uLight, (f * 0.7 + f2 * 0.6) * vA * clamp(uStrength * (1.0 + vWash * 0.7), 0.0, 1.2));
        #include <fog_fragment>
        }`,transparent:!0,depthWrite:!1,fog:!0,side:Oe,polygonOffset:!0,polygonOffsetFactor:-2});h.uniforms.uFoam.value=o;for(let u of["uWaveDir","uWaveAmp","uWavePhase","uShipInv","uHB0","uHB1","uHB2",...Object.keys(wn),"uRoomEye"])h.uniforms[u]=e[u];this.uniforms=h.uniforms,this.mesh=new Bt(x,h),this.mesh.renderOrder=2,this.mesh.userData.noAO=!0,this.mesh.frustumCulled=!1,t.add(this.mesh)}update(t,e){this.uniforms.uScroll.value=t/9%1,this.uniforms.uStrength.value=Math.min(1,e/4)}};var $M={stunTop:0,stunTg:0,stunLower:0},du=n=>Object.fromEntries(Zh.map(t=>[t,n])),Bi={sail:{set:{...du(1),sprit:0,...$M},hoist:{topsail:1,topgallant:1,royal:1},ports:0,runOut:0,anchor:0,gaffEnsign:1,jack:0,unionStays:0,cleared:0,cables:0,swell:.3,swellTurn:.45},trafalgar:{set:{...du(1),sprit:0},hoist:{topsail:1,topgallant:1,royal:1},ports:1,runOut:1,anchor:0,gaffEnsign:1,jack:0,unionStays:1,cleared:1,cables:1,swell:1.5,swellTurn:-.35,wind:{dir:-160,str:.22},sun:{elev:42,az:-8}},action:{set:{...du(0),topsail:1,foreTopmastStaysail:1,jib:1,spanker:1},hoist:{topsail:1,topgallant:1,royal:0},ports:1,runOut:1,anchor:0,gaffEnsign:1,jack:0,unionStays:0,cleared:1,cables:1,swell:.3,swellTurn:.45},anchor:{set:du(0),hoist:{topsail:0,topgallant:0,royal:0},ports:0,airing:1,runOut:0,anchor:1,gaffEnsign:0,jack:1,unionStays:0,cleared:0,cables:1,swell:.06,swellTurn:.45}};Bi.close={...Bi.action,unionStays:1,swell:1.3,swellTurn:-.35,wind:Bi.trafalgar.wind,sun:Bi.trafalgar.sun,hidden:!0};var dg=n=>(n+540)%360-180;function fg(n){let t={};for(let[e,i]of Object.entries(n))if(!(e==="wind"||e==="sun"||e==="hidden"))if(typeof i=="object")for(let[s,r]of Object.entries(i))t[`${e}.${s}`]=r;else t[e]=i;return t}var pg=90,mg=5,fu=n=>n<.5?4*n*n*n:1-(-2*n+2)**3/2;function ZM(n,t,e){let i=e>t;return n.startsWith("set.stun")?i?[.75,1]:[0,.3]:n.startsWith("set.")?i?[.35,.9]:[0,.55]:n.startsWith("hoist.")?i?[.05,.45]:[.45,.9]:n==="ports"?i?[.1,.45]:[.5,.85]:n==="runOut"?i?[.45,.95]:[.05,.45]:n==="anchor"?i?[.55,.95]:[0,.4]:n==="cables"?i?[.3,.32]:[.6,.62]:n==="gaffEnsign"||n==="jack"||n==="unionStays"?[.5,.52]:n==="cleared"?i?[.05,.25]:[.7,.9]:[0,1]}var pu=class{constructor(t,e,i=!1){this.scene=t,this.sea=e,this.root=new Wt,this.body=new Wt,this.root.add(this.body);let s=N0();this.body.add(s),this.rig=new Kh,this.body.add(this.rig.group),this.root.updateMatrixWorld(!0),this.sails=og(this.rig,this.body),this.rigging=new iu(this.rig),this.guns=new nu(this.body),this.fittings=new su(this.body,this.rig);let r=new Bh;Y0(r),$0(r),this.interior=q0(r,i),this.body.add(this.interior),this.furnishing=r.build(),this.stock=this.furnishing.userData,this.body.add(this.furnishing),this.topmen=J0(this.rig,this.rigging),this.walkMap=new qh,this.strollers=new Hh(this.body,this.walkMap),this.gulls=new Vh(this.root),this.night=0,this.nightMaterials=[...I0().map(o=>[o,1.1,3.2]),...s.userData.glow.map(o=>[o,0,.75]),[this.fittings.skylight,0,.5]],this.lanterns=this.stock.lanterns.map(o=>({p:o})),this.root.updateMatrixWorld(!0);for(let o of this.fittings.lanterns){let a=o.getWorldPosition(new A);this.lanterns.push({p:this.body.worldToLocal(a)})}this.clearables=[],this.isCleared=null,this.when={cleared:!1,night:!1,riding:!1},this.hammocks=s.getObjectByName("hull_hammocks"),this.layoutVersion=0;for(let o of this.sails.square){let a=this.rigging.colliders[o.mastName];if(!a)continue;o.space=this.rig.group,o.colliders={course:[...a.lower,...a.lowerHead,...a.futtock,...a.backstay],topsail:[...a.topmast,...a.backstay],topgallant:[...a.tg,...a.backstay],royal:[...a.backstay]}[o.kind]||[];let l={fore:{course:["fore stay","fore preventer stay"],topsail:["fore topmast stay","jib stay"],topgallant:["fore topgallant stay","fore topmast stay","jib stay"],royal:["fore royal stay","fore topgallant stay"]},main:{course:["main stay","main preventer stay"],topsail:["main topmast stay"],topgallant:["main topgallant stay","main topmast stay"],royal:["main royal stay","main topgallant stay"]},mizzen:{topsail:["mizzen topmast stay"],topgallant:["mizzen topgallant stay","mizzen topmast stay"],royal:["mizzen topgallant stay"]}}[o.mastName]?.[o.kind]||[];o.stays=l.map(c=>this.rigging.stayLines[c]).filter(Boolean)}this.flags={ensign:new ns("ensign",8.5,4.25,this.body),admiral:new ns("admiral",5,2.5,this.body),jack:new ns("union",4.2,2.1,this.body),unionFore:new ns("union",3.6,1.8,this.body),unionMain:new ns("union",3.6,1.8,this.body)},this.damage=new lu(this),this.effects=new hu(t),this.wake=new uu(t,e.uniforms),this.helm=0,this.distance=0,this.pose="sail",this.cur=fg(Bi.sail),this.tween=null,this.dirty=!0,this.time=0,this.windTarget={dir:-135,str:.6},this.windNow={...this.windTarget},this.carry={...Sf(this.windTarget.dir,this.windTarget.str)},this.snap=!0}setWind(t,e,i=!1){t!=null&&(this.windTarget.dir=t),e!=null&&(this.windTarget.str=e),i&&(this.windNow={...this.windTarget},this.snap=!0),this.dirty=!0}poseNames(){return Object.keys(Bi).filter(t=>!Bi[t].hidden)}setPose(t,e=!1){if(!Bi[t])return;this.pose=t;let i=fg(Bi[t]);if(e){this.cur=i,this.tween=null,this.dirty=!0;return}this.tween={from:{...this.cur},to:i,k:0,dur:8}}get portsOpen(){return Math.max(this.cur.ports,this.aired??0)}loaded(t){return this.guns.ports.filter(e=>e.side===t&&e.firedAt==null&&e.fireAt<0&&e.run>.98)}fireBroadside(t=1){return!Bi[this.pose].ports||this.reloading(t)>0?!1:(this.loaded(t).sort((e,i)=>i.x-e.x).forEach((e,i)=>{e.fireAt=this.time+i*.075+Math.random()*.08}),!0)}readyGuns(){for(let t of this.guns.ports)t.fireAt=-1,t.firedAt=null,t.recoil=0,t.served=!1;this.gunsMoved=0,this.dirty=!0,this.layoutVersion++}reloading(t){let e=0;for(let i of this.guns.ports)i.side===t&&!i.served&&(i.firedAt!=null||i.fireAt>=0)&&(e=Math.max(e,i.firedAt==null?pg:i.firedAt+i.readyIn+mg-this.time));return e}report(){let t=this.state,e=this.W,i=this.carry,s=["no","one reef","two reefs","three reefs"];if(!e)return null;let r=Math.abs(this.windTarget.dir),o=this.cur.anchor>.5,a=[];if(o)return{sail:"Riding to her anchor, swung head to wind.",hint:"",anchored:o};let l=Math.round(i.reefs),c=f=>t[`set.${f}`]>.5;l&&a.push(`${s[l]} in the topsails`),c("topgallant")?c("royal")?a.push(c("stunTop")?"every stitch set, studding sails too":"all plain sail"):a.push("royals in, their yards sent down"):a.push("topgallants furled");let d=[];return r<62&&d.push("Too close to the wind: her sails shiver and she loses way. She lies no nearer than six points (67\xB0)."),this.cur.ports>.5&&i.lowerPorts<.5&&d.push("Too much sea to open the lower-deck ports: the 32-pounders stay housed."),{sail:`Making ${(e.speed/.5144).toFixed(1)} knots: ${a.join(", ")}.`,hint:d.join(" ")}}update(t,e){if(this.time=t,this.tween){let P=this.tween;P.k=Math.min(1,P.k+e/P.dur);for(let F of Object.keys(P.to)){let U=P.from[F],V=P.to[F],[J,H]=ZM(F,U,V),Z=Math.min(1,Math.max(0,(P.k-J)/(H-J)));this.cur[F]=U+(V-U)*fu(Z)}P.k>=1&&(this.tween=null,this.layoutVersion++),this.dirty=!0}let i=Sf(this.windTarget.dir*(1-this.cur.anchor),this.windTarget.str),s=this.carry;this.snap||(s.reefs>1.01&&(i.topgallant=0),(s.reefs>.01||s.topgallant<1)&&(i.royal=0),s.royal>0&&(i.reefs=Math.min(i.reefs,s.reefs),i.topgallant=Math.max(i.topgallant,s.topgallant)),s.topgallant>0&&(i.reefs=Math.min(i.reefs,Math.max(1,s.reefs))));for(let[P,F]of Object.entries(i)){let U=this.carry[P],V=this.snap?1/0:e/5;U!==F&&(this.carry[P]=U+Math.max(-V,Math.min(V,F-U)),P==="lowerPorts"&&this.carry[P]===F&&this.layoutVersion++,this.dirty=!0)}this.snap=!1;let r=this.state={...this.cur,reefs:this.carry.reefs};for(let P of Zh){let F=this.carry[P],U=`hoist.${P}`;U in r&&P!=="topsail"?(r[U]*=fu(Math.min(1,F/.55)),r[`set.${P}`]*=fu(Math.max(0,(F-.55)/.45))):r[`set.${P}`]*=fu(F)}for(let P of this.topmen){let F=r[`set.${P.kind}`];(F>.01&&F<.99||P.kind==="topsail"&&r.reefs%1>.01&&r.reefs%1<.99)&&(P.until=t+4),P.group.visible=t<P.until&&P.until-t<5}let o=this.windNow,a=this.windTarget,l=1-Math.exp(-e*1.2),c=dg(a.dir-o.dir),d=a.str-o.str;(Math.abs(c)>.05||Math.abs(d)>.001)&&(o.dir=dg(o.dir+c*l),o.str+=d*l,this.dirty=!0);let f=sg(r,o.dir,o.str);f.toward=new A(f.toward[0],0,f.toward[1]),f.apparent=new A(f.apparent[0],0,f.apparent[1]),this.W=f,this.sea.setCaps(o.str);let m=this.sea;this.distance+=f.speed*e;let p=Math.atan2(f.toward.z,f.toward.x);m.setState({windTo:p,scale:f.waveScale,swellTo:p+r.swellTurn,swell:r.swell,wind:f.U}),m.advance(t,this.distance);let g=m.motion(f.speed);this.root.position.y=g.heave,this.root.rotation.z=g.pitch,this.root.rotation.x=-g.roll,this.body.rotation.x=f.heel,this.body.rotation.z=rf,this.dirty&&(this.rig.applyYards({hoist:{topsail:r["hoist.topsail"],topgallant:r["hoist.topgallant"],royal:r["hoist.royal"]},reefs:r.reefs,brace:f.brace,boomSwing:f.boomSwing}),this.damage.yards()),this.root.updateMatrixWorld(!0),this.sea.uniforms.uShipInv.value.copy(this.body.matrixWorld).invert();for(let P of this.sails.square)P.update(r[`set.${P.kind}`],f.belly,t,f.luff,r.reefs);for(let P of this.sails.stay)P.update(r[`set.${P.kind}`],f.belly,t,f.lee);this.sails.spanker.update(r["set.spanker"],f.belly,t,f.lee);for(let P of this.sails.stun)P.update(r[`set.${P.kind}`],f.belly,t);let x=this.dirty,h=f.apparent.clone().multiplyScalar(.5);for(let P of this.guns.ports){if(P.fireAt>=0&&t>=P.fireAt&&(P.fireAt=-1,r.runOut>.9&&(P.firedAt=t,P.readyIn=pg*(.85+Math.random()*.15),this.effects.gunshot(this.body.localToWorld(this.guns.muzzle(P)),P.out.clone().transformDirection(this.body.matrixWorld),h))),P.firedAt==null)continue;let F=t-P.firedAt,U=(F-P.readyIn)/mg,V=P.recoil;P.recoil=F<0||U>=1?0:F<.14?F/.14:U>0?1-U*U*(3-2*U):1,(F<0||U>=1)&&(P.firedAt=null),(V<1&&P.recoil===1||V>0&&P.recoil===0)&&(this.gunsMoved=t+1),P.recoil!==V&&(x=!0)}this.gunsMoved&&t>this.gunsMoved&&(this.gunsMoved=0,this.layoutVersion++);let u=r.airing&&this.night<.6&&!(this.rain>.15)?r.airing:0,v=this.aired??u;this.aired=this.snap||Math.abs(u-v)<.004?u:v+(u-v)*Math.min(1,e*.8),this.aired!==this.wasAired&&(this.wasAired=this.aired,x=!0),x&&this.guns.apply(this.portsOpen,r.runOut,this.carry.lowerPorts),this.rigging.updateRunning(this.sails,r,f),this.dirty&&this.fittings.setAnchor(r.anchor),this.fittings.update(e,this.helm);let y=r.cleared>.5;if(y!==this.isCleared){this.isCleared=y;for(let P of this.clearables)P.setCleared(y);this.when.changed=!0}let _=this.night>.9,M=r.cables>.5,w=this.when;(w.changed||w.night!==_||w.riding!==M)&&(this.when={cleared:y,night:_,riding:M},this.stock.setWhen(this.when),this.hammocks.visible=y||!_,this.strollers.below=!_||y,this.layoutVersion++),La.uTime.value=t,La.uSway.value.set(-Math.tan(this.root.rotation.x+f.heel),Math.tan(this.root.rotation.z+rf)),this.walkMap.sync(this),this.strollers.update(e,P=>this.furnishing.userData.levels[P].visible),this.gulls.update(t,this.night);let S=this.rig,b=f.apparent.clone().setY(0).normalize();ns.update(t,.2+.8*Math.min(1,f.apparent.length()/12));let E=(P,F)=>De(P.local[F].clone(),P.group,this.body),R=De(new A(S.gaff.L-.1,0,0),S.gaff.group,this.body),I=this.flags.ensign,L=!(this.night>.9)||y;I.mesh.visible=L,r.gaffEnsign>.5?I.place(R,b):I.place(this.fittings.ensignStaff,b),this.flags.admiral.place(E(S.masts.fore,"poleHead").add(new A(0,.1,0)),b);let N=(P,F)=>{let[U,V]=this.rigging.stayLines[P];return U.clone().lerp(V,F).add(new A(0,-.3,0))};for(let[P,F,U]of[[this.flags.unionFore,"fore topgallant stay",.42],[this.flags.unionMain,"main topmast stay",.5]])P.mesh.visible=r.unionStays>.5,P.place(N(F,U),b);if(this.flags.jack.mesh.visible=r.jack>.5&&L,this.flags.jack.place(this.fittings.jackStaff,b),e>0&&f.speed>.5&&!this.cutOpen){let P=this.sea.heightAt(27.5,0),F=Math.max(0,P-this.root.position.y+.2),U=f.speed/6*(.6+3*F)*e*60*.9;if(U>.05)for(let V of[1,-1]){let J=this.body.localToWorld(new A(27.2,.2,V*1.6)),H=new A(.5,0,V).normalize().transformDirection(this.body.matrixWorld);this.effects.spray(J,H,new A(0,0,0),U)}}this.puff=(this.puff??0)-e,e>0&&this.puff<=0&&!(r.cleared>.5)&&this.chimneyShown!==!1&&(this.puff=.16,this.effects.chimney(this.body.localToWorld(new A(19.78,ct("qd",20.3)+2.12,1.6)),f.apparent)),this.effects.update(e,this.scene.userData.camera?.position),this.wake.update(this.distance,f.speed),this.dirty=!1}};var Is={fair:{cover:.36,thick:.4,grey:0,sun:1,sky:1,far:3800,rain:0,storm:0},cloudy:{cover:.62,thick:.8,grey:.12,sun:.85,sky:1.05,far:3600,rain:0,storm:0},overcast:{cover:.9,thick:1,grey:.99,sun:.2,sky:2.8,far:2800,rain:0,storm:0},rain:{cover:.95,thick:1,grey:.995,sun:.08,sky:3,far:1300,rain:.65,storm:0},squall:{cover:1,thick:1,grey:1,sun:.04,sky:2.5,far:700,rain:1,storm:1},fog:{cover:.8,thick:1,grey:1,sun:.06,sky:2.5,far:170,rain:0,storm:0}},Pf={auto:"With the wind",fair:"Fair",overcast:"Overcast",rain:"Rain",squall:"Squall",fog:"Fog"},xg=Object.keys(Is.fair),Cf=[[.4,"fair"],[.68,"cloudy"],[.84,"overcast"],[.95,"rain"]];function gg(n,t){if(Is[n])return{...Is[n]};let e=Cf.findIndex(([l])=>t<=l);if(e===0)return{...Is.fair};if(e<0)return{...Is.rain};let[i,s]=Cf[e-1],[r,o]=Cf[e],a=(t-i)/(r-i);return Object.fromEntries(xg.map(l=>[l,Is[s][l]+(Is[o][l]-Is[s][l])*a]))}var Wa=new A(36,22,36),mu=class{constructor(t,e,i){this.env=e,this.name="auto",this.now=gg("fair",0),this.calm=matchMedia("(prefers-reduced-motion: reduce)").matches,this.flash=0,this.next=5,this.stale=0;let s=i?1500:5e3,r=new Float32Array(s*6),o=new Float32Array(s*2);for(let l=0;l<s;l++){let c=[Math.random()*Wa.x,Math.random()*Wa.y,Math.random()*Wa.z];r.set([...c,...c],l*6),o[l*2+1]=.6+Math.random()*.8}let a=new $t;a.setAttribute("position",new Qt(r,3)),a.setAttribute("end",new Qt(o,1)),this.count=s,this.rainU={uFall:{value:new A},uVel:{value:new A(0,-8,0)},uMid:{value:new A},uBox:{value:Wa},uA:{value:0},uLight:{value:1}},this.rain=new Ho(a,new he({uniforms:this.rainU,transparent:!0,depthWrite:!1,vertexShader:`attribute float end; uniform vec3 uFall, uVel, uMid, uBox; varying float vA;
        void main() { vec3 p = mod(position + uFall - uMid, uBox) - uBox * 0.5;
          vA = (1.0 - smoothstep(0.35, 0.5, max(abs(p.x) / uBox.x, abs(p.z) / uBox.z))) * (end > 0.0 ? 0.15 : 1.0);
          gl_Position = projectionMatrix * viewMatrix * vec4(p + uMid - uVel * end * 0.045, 1.0); }`,fragmentShader:"uniform float uA, uLight; varying float vA; void main() { gl_FragColor = vec4(vec3(0.62, 0.67, 0.7) * uLight, uA * vA); }"})),this.rain.frustumCulled=!1,this.rain.visible=!1,this.rain.renderOrder=12,this.rain.userData.noAO=!0,t.add(this.rain),this.apply()}set(t,e=!1){this.name=Pf[t]?t:"auto",this.instant=e}update(t,{wind:e,windVec:i,eye:s,under:r,seconds:o=5}){let a=gg(this.name,e),l=this.now,c=this.instant?1:t/o,d=!1;for(let m of xg){let p=a[m]-l[m],g=(m==="far"?3800:1)*c;if(Math.abs(p)<1e-4){l[m]=a[m];continue}l[m]+=Math.sign(p)*Math.min(Math.abs(p),Math.max(g,m==="far"?Math.abs(p)*c*3:0)),d=!0}if(this.stale+=d?t:0,d&&this.apply(),(d&&(this.instant||this.stale>.8)||!d&&this.stale>0)&&(this.env.relight(),this.stale=0),this.instant=!1,l.storm>.6&&t>0&&(this.next-=t,this.next<=0)){this.next=7+Math.random()*14;let m=.4+Math.random()*2.6;this.calm||(this.flash=1.2-m*.2),this.onThunder?.(m*2.9,1/(.6+m))}(this.flash>0||this.lit)&&(this.flash=Math.max(0,this.flash-t*2.8),this.env.setFlash(this.flash*this.flash),this.lit=this.flash>0);let f=this.rainU;this.rain.visible=l.rain>.02&&!r,f.uVel.value.set(i.x*.8,-8.5,i.z*.8),f.uFall.value.addScaledVector(f.uVel.value,t);for(let m of["x","y","z"])f.uFall.value[m]%=Wa[m];f.uMid.value.copy(s),f.uA.value=.42*Math.min(1,l.rain*1.3),f.uLight.value=this.env.light,this.rain.geometry.setDrawRange(0,2*Math.floor(this.count*Math.min(1,l.rain)))}apply(){this.env.setAir(this.now)}};var If={sail:"Full sail",trafalgar:"Trafalgar, 1805",action:"Cleared for action",anchor:"At anchor",quarter:"Quarter",broadside:"Broadside",bow:"Bow",stern:"Stern",deck:"Deck",aloft:"Aloft",galleries:"Galleries",head:"Figurehead",inside:"Inside",all:"All",quarterdeck:"Quarterdeck",upper:"Upper deck",middle:"Middle deck",lower:"Lower deck",orlop:"Orlop",hold:"Hold"};function gu(n,t,e=!1){let i=Math.abs(n),s=n<0?"port":"starboard",r=i<22.5?"dead ahead":i<67.5?`on the ${s} bow`:i<112.5?`on the ${s} beam`:i<157.5?`on the ${s} quarter`:"dead astern",o=$h(t),a=wf(o);return`${eg[a]} (force ${a}, ${Math.round(o/.5144)} knots)${e?"":`, ${r}`}`}var xu=class{constructor({onBattle:t,onWeather:e,onSound:i,onTour:s,onPose:r,onView:o,onFire:a,onWind:l,wind:c,poses:d,views:f,levels:m,onLevel:p,onCut:g,rooms:x,onRoom:h,onWhole:u,onXray:v,onLabels:y,onMode:_,onTime:M,onQuality:w,touch:S}){let b=document.getElementById("ui");b.innerHTML=`
      <h1>HMS Victory <span>1805</span><button id="collapse" title="Hide or show the controls">&#9776;</button></h1>
      <button id="startTour" class="accent" title="A guided visit, about four minutes">Take the tour</button>
      <button id="startBattle" class="accent" title="Trafalgar as Victory saw it, in ten scenes">The battle, hour by hour</button>
      <div id="panelBody">
      <div class="group"><div class="label">Mode</div><div class="row" id="modes"></div>
        <div class="hint" id="sailorHint" style="display:none">${S?"Use the stick to walk, or tap where to go. Walk into a ladder to climb. Pinch to zoom; the arrows turn the view. Try the wheel, the bell on the forecastle and, cleared for action, any gun.":"WASD or arrows to walk, Shift to run, click to walk there. Walk into a ladder to climb. Q / E turn the view, scroll to zoom. V looks through his eyes (drag to look, scroll for the spyglass on deck). F lends a hand: at the wheel, the bell on the forecastle and, cleared for action, any gun."}</div></div>
      <div class="group"><div class="label">Pose</div><div class="row" id="poses"></div></div>
      <div class="group" id="fireGroup"><div class="label">Fire a broadside</div><div class="row" id="fire"></div></div>
      <div class="group"><div class="label">Wind</div>
        <div class="slider"><span>From</span><input id="windDir" type="range" min="-180" max="180" step="5"></div>
        <div class="slider"><span>Strength</span><input id="windStr" type="range" min="0" max="100" step="1"></div>
        <div class="windText" id="windText"></div>
        <div class="sailText" id="sailText"></div>
        <div class="windHint" id="windHint"></div></div>
      <div class="group"><div class="label">Weather</div><div class="row" id="weathers"></div></div>
      <div class="group"><div class="label">Time</div><div class="row" id="times"></div></div>
      <div class="group"><div class="label">Sound</div><div class="row"><button id="sound" aria-pressed="false">Off</button></div></div>
      <div class="group"><div class="label">Open one room</div>
        <select id="room"><option value="">None: ship closed</option></select>
        <label class="check"><input id="whole" type="checkbox" checked> Keep the ship whole round the sailor</label></div>
      <div class="group"><div class="label">Inside: show decks down to</div><div class="row" id="levels"></div>
        <div class="slider"><span>Cut open</span><input id="cut" type="range" min="0" max="100" step="1" value="0"></div>
        <label class="check"><input id="xray" type="checkbox"> X-ray hull</label>
        <label class="check"><input id="labels" type="checkbox" checked> Room labels</label></div>
      <div class="group"><div class="label">View</div><div class="row" id="views"></div></div>
      <div class="group"><div class="label">Quality</div><div class="row" id="qualities"></div></div>
      <div class="hint">${S?"Drag to orbit \xB7 pinch to zoom \xB7 two-finger drag to pan":"Drag to orbit \xB7 scroll to zoom \xB7 right-drag to pan"}</div>
      </div>`;let E=b.querySelector("#panelBody"),R=Q=>{E.style.display=Q?"none":"",b.classList.toggle("collapsed",Q)};b.querySelector("#collapse").onclick=()=>R(E.style.display!=="none"),window.innerWidth<700&&R(!0),b.querySelector("#startBattle").onclick=Q=>{Q.currentTarget.blur(),t()},b.querySelector("#startTour").onclick=Q=>{Q.currentTarget.blur(),s()},this.qualityButtons={};for(let[Q,at]of[["high","High"],["medium","Medium"],["low","Low"]]){let ht=document.createElement("button");ht.textContent=at,ht.onclick=()=>w(Q),b.querySelector("#qualities").appendChild(ht),this.qualityButtons[Q]=ht}this.modeButtons={};let I=b.querySelector("#modes");for(let[Q,at]of[["free","Free camera"],["sailor","Sailor (isometric)"]]){let ht=document.createElement("button");ht.textContent=at,ht.onclick=()=>{_(Q),this.setMode(Q)},I.appendChild(ht),this.modeButtons[Q]=ht}this.el=b,this.timeButtons={};let L=b.querySelector("#times");for(let[Q,at]of[["day","Day"],["dusk","Dusk"],["night","Night"]]){let ht=document.createElement("button");ht.textContent=at,ht.onclick=()=>M(Q),L.appendChild(ht),this.timeButtons[Q]=ht}this.weatherButtons={};for(let[Q,at]of Object.entries(Pf)){let ht=document.createElement("button");ht.textContent=at,ht.onclick=()=>e(Q),b.querySelector("#weathers").appendChild(ht),this.weatherButtons[Q]=ht}let N=b.querySelector("#sound");N.onclick=()=>{let Q=N.getAttribute("aria-pressed")!=="true";N.setAttribute("aria-pressed",Q),N.textContent=Q?"On":"Off",N.classList.toggle("active",Q),i(Q)},this.poseButtons={};let P=b.querySelector("#poses");for(let Q of d){let at=document.createElement("button");at.textContent=If[Q]||Q,at.onclick=()=>{r(Q),this.setPose(Q)},P.appendChild(at),this.poseButtons[Q]=at}let F=b.querySelector("#views");for(let Q of f){let at=document.createElement("button");at.textContent=If[Q]||Q,at.onclick=()=>o(Q),F.appendChild(at)}this.levelButtons={};let U=b.querySelector("#levels");for(let Q of m){let at=document.createElement("button");at.textContent=If[Q]||Q,at.onclick=()=>{p(Q),this.setLevel(Q)},U.appendChild(at),this.levelButtons[Q]=at}this.setLevel("all");let V=b.querySelector("#room");for(let[Q,at]of x){let ht=document.createElement("optgroup");ht.label=Q;for(let xt of at)ht.appendChild(new Option(xt,xt));V.appendChild(ht)}V.onchange=()=>{V.blur(),h(V.value)},this.setRoom=Q=>{V.value=Q||""},b.querySelector("#whole").onchange=Q=>{Q.target.blur(),u(Q.target.checked)},b.querySelector("#cut").oninput=Q=>g(+Q.target.value/100),b.querySelector("#xray").onchange=Q=>v(Q.target.checked),b.querySelector("#labels").onchange=Q=>y(Q.target.checked),this.fireGroup=b.querySelector("#fireGroup"),this.fireButtons=[-1,1].map(Q=>{let at=document.createElement("button");return at.className="accent",at.onclick=()=>a(Q),b.querySelector("#fire").appendChild(at),{b:at,side:Q,name:Q<0?"Port":"Starboard"}}),this.windText=b.querySelector("#windText"),this.sailText=b.querySelector("#sailText"),this.windHint=b.querySelector("#windHint");let J=b.querySelector("#windDir"),H=b.querySelector("#windStr"),Z=b.querySelector("#windText");J.value=c.dir,H.value=Math.round(c.str*100);let j=()=>{let Q=+J.value,at=+H.value/100;Z.textContent=gu(Q,at),l(Q,at)};J.oninput=H.oninput=j,Z.textContent=gu(c.dir,c.str),this.windSet=(Q,at)=>{J.value=Q,H.value=Math.round(at*100),Z.textContent=gu(Q,at)}}report(t){let e=(s,r)=>{s.textContent!==r&&(s.textContent=r)},i=t.report();e(this.windText,gu(t.windTarget.dir,t.windTarget.str,i?.anchored)),i&&(e(this.sailText,i.sail),e(this.windHint,i.hint));for(let{b:s,side:r,name:o}of this.fireButtons){let a=t.reloading(r),l=a<=0&&t.loaded(r).length>0;e(s,a>0?`${o}: loading, ${Math.ceil(a)} s`:l?o:`${o}: running out`),s.disabled=!l}}setQuality(t){for(let[e,i]of Object.entries(this.qualityButtons))i.classList.toggle("active",e===t)}setWeather(t){for(let[e,i]of Object.entries(this.weatherButtons))i.classList.toggle("active",e===t)}setTime(t){for(let[e,i]of Object.entries(this.timeButtons))i.classList.toggle("active",e===t)}setMode(t){for(let[e,i]of Object.entries(this.modeButtons))i.classList.toggle("active",e===t);this.el.querySelector("#sailorHint").style.display=t==="sailor"?"":"none",this.el.querySelector("#levels").style.opacity=t==="sailor"?.45:1,this.el.querySelector("#levels").style.pointerEvents=t==="sailor"?"none":"",this.el.querySelector("#views").style.opacity=t==="sailor"?.45:1,this.el.querySelector("#views").style.pointerEvents=t==="sailor"?"none":""}setLevel(t){for(let[e,i]of Object.entries(this.levelButtons))i.classList.toggle("active",e===t)}setPose(t){for(let[e,i]of Object.entries(this.poseButtons))i.classList.toggle("active",e===t);this.fireGroup.style.display=t==="action"||t==="trafalgar"?"":"none"}};var jM=1e-7,Lf=new A,Df=new A,Nf=new A,Uf=new A,Ff=new A,kf=new A;function vg(n,t,e,i,s){kf.subVectors(t,n),Lf.subVectors(i,e),Df.subVectors(s,e),Nf.crossVectors(kf,Df);let r=Lf.dot(Nf);if(Math.abs(r)<jM)return!1;let o=1/r;Uf.subVectors(n,e);let a=Uf.dot(Nf)*o;if(a<0||a>1)return!1;Ff.crossVectors(Uf,Lf);let l=kf.dot(Ff)*o;if(l<0||a+l>1)return!1;let c=Df.dot(Ff)*o;return c>0&&c<1}function KM(n,t){let e=n.mesh;if(!e.visible)return null;let i=new ut().multiplyMatrices(t,e.matrixWorld),s=e.geometry.attributes.position,r=n.NU,o=n.NV,a=(f,m)=>new A().fromBufferAttribute(s,m*r+f).applyMatrix4(i),l=[],c=new Ii,d=[];for(let f=1;f<o-2;f++)for(let m=1;m<r-2;m++){let p=a(m,f),g=a(m+1,f),x=a(m,f+1),h=a(m+1,f+1);l.push([p,g,h],[p,h,x]),c.expandByPoint(p).expandByPoint(g).expandByPoint(x).expandByPoint(h),d.push([p,g],[p,x])}return{name:n.name,tris:l,box:c,lines:d}}function JM(n){n.root.updateMatrixWorld(!0);let t=[];for(let e of n.sails.square){if(!e.foot.yard||e.setNow<.999)continue;let i=e.mesh.geometry.attributes.position,s=e.foot.yard;for(let[r,o]of[[i.count-e.NU,-1],[i.count-1,1]])e.mesh.localToWorld(new A().fromBufferAttribute(i,r)).distanceTo(s.group.localToWorld(new A(0,s.r,o*s.L*.465)))>.3&&t.push(`1	${e.name} clew ${o>0?"starboard":"port"} off the yardarm`)}return t}function zf(n){n.root.updateMatrixWorld(!0);let t=new ut().copy(n.body.matrixWorld).invert(),e=[],i=new A,s=new A,r=new A,o=a=>Math.min(1,Math.max(0,a));for(let a of Object.values(n.rig.masts))for(let l of Object.values(a.yards)){if(!l.group.visible)continue;let c=new ut().multiplyMatrices(t,l.group.matrixWorld),d=new A(0,0,-l.L/2).applyMatrix4(c),f=new A(0,0,l.L/2).applyMatrix4(c);i.subVectors(f,d);let m=null;for(let[p,g,x,h]of n.rigging.standing.segs){if(Math.max(p.y,g.y)<Math.min(d.y,f.y)-1||Math.min(p.y,g.y)>Math.max(d.y,f.y)+1)continue;s.subVectors(g,p),r.subVectors(d,p);let u=i.dot(i),v=s.dot(s),y=s.dot(r),_=i.dot(r),M=i.dot(s),w=u*v-M*M,S=w>1e-9?o((M*y-_*v)/w):0,b=(M*S+y)/v;b<0?(b=0,S=o(-_/u)):b>1&&(b=1,S=o((M-_)/u));let E=d.clone().addScaledVector(i,S).distanceTo(p.clone().addScaledVector(s,b))-l.r*(1-.5*Math.abs(2*S-1))-h;(!m||E<m.gap)&&(m={gap:E,yard:`${a.name} ${l.name}`,rope:x})}m&&e.push(m)}return e.sort((a,l)=>a.gap-l.gap)}function _g(n){n.root.updateMatrixWorld(!0);let t=new ut().copy(n.body.matrixWorld).invert(),i=[...n.sails.square,...n.sails.stay,n.sails.spanker,...n.sails.stun].map(d=>KM(d,t)).filter(Boolean),s=[];for(let d of[n.rigging.standing,n.rigging.running,n.rigging.sailLines])for(let f of d.segs)s.push(f);let r=(d,f,m)=>new A(d,f,m),o=(d,f)=>f.applyMatrix4(new ut().multiplyMatrices(t,d.matrixWorld));for(let d of Object.values(n.rig.masts)){for(let x of Object.values(d.yards))s.push([o(x.group,r(0,0,-x.L/2)),o(x.group,r(0,0,x.L/2)),`${d.name} ${x.name} yard`]);let f=d.h;s.push([o(d.group,r(0,0,0)),o(d.group,r(0,f.lowerHead,0)),`${d.name} lower mast`]),s.push([o(d.group,r(d.dTop,f.topmastHeel,0)),o(d.group,r(d.dTop,f.topmastHead,0)),`${d.name} topmast`]),s.push([o(d.group,r(d.dTg,f.tgHeel,0)),o(d.group,r(d.dTg,f.poleHead,0)),`${d.name} topgallant mast`]);let m=f.topLen,p=f.topW/2,g=f.topY+.2;s.push([o(d.group,r(-m*.45,g,-p)),o(d.group,r(m*.55,g,-p)),`${d.name} top`]),s.push([o(d.group,r(-m*.45,g,p)),o(d.group,r(m*.55,g,p)),`${d.name} top`]),s.push([o(d.group,r(m*.55,g,-p)),o(d.group,r(m*.55,g,p)),`${d.name} top`])}let a=new Map;for(let d of zf(n))d.gap<-.12&&a.set(`${d.yard} yard  x  ${d.rope}`,1);let l=new Ii,c=(d,f)=>{let m=`${d}  x  ${f}`;a.set(m,(a.get(m)||0)+1)};for(let[d,f,m]of s){l.makeEmpty().expandByPoint(d).expandByPoint(f);for(let p of i)if(l.intersectsBox(p.box)){for(let[g,x,h]of p.tris)if(vg(d,f,g,x,h)){c(m,p.name);break}}}for(let d of i)for(let f of i){if(d===f||!d.box.intersectsBox(f.box))continue;let m=0;for(let[p,g]of d.lines)if(l.makeEmpty().expandByPoint(p).expandByPoint(g),!!l.intersectsBox(f.box)){for(let[x,h,u]of f.tris)if(vg(p,g,x,h,u)){m++;break}}m&&d.name<f.name&&c(`sail ${d.name}`,f.name)}return[...a.entries()].sort((d,f)=>f[1]-d[1]).map(([d,f])=>`${f}	${d}`).concat(JM(n))}var Of={all:1/0,quarterdeck:Zt.poop-.52,upper:Zt.qd-.52,middle:Zt.upper-.52,lower:Zt.middle-.52,orlop:Zt.lower-.52,hold:Zt.orlop-.52},QM={poop:Zt.poop+2.1},zn=Zr.slice(0,3),ao=n=>n.toFixed(3),yg=zn.flatMap(n=>Array.from({length:n.count},(t,e)=>{let i=n.x0+e*n.dx;return Tt(i,Zt[n.deck]+n.cy+Ce(i))-pi})),tw=`
uniform vec3 uPortSky, uPortOpen; uniform float uBelow; varying vec3 vPortLight;
uniform float uPortZ[${yg.length}]; // the inner face of the side at each port
vec3 portLight(vec3 p, vec3 n) {
  float up = p.y - 0.85 * pow((p.x - 2.0) / 28.0, 2.0);
  if (up < 0.95 || up > 7.2) return vec3(0.0);
  int d = up < 3.05 ? 0 : up < 5.15 ? 1 : 2, first = d == 0 ? 0 : d == 1 ? ${zn[0].count} : ${zn[0].count+zn[1].count};
  ${["x0","dx","count","w","h"].map(n=>`float ${n} = d == 0 ? ${ao(zn[0][n])} : d == 1 ? ${ao(zn[1][n])} : ${ao(zn[2][n])};`).join(" ")}
  float cy = d == 0 ? ${ao(Zt.lower+zn[0].cy)} : d == 1 ? ${ao(Zt.middle+zn[1].cy)} : ${ao(Zt.upper+zn[2].cy)}, near = floor((p.x - x0) / dx + 0.5), sum = 0.0;
  for (int k = -1; k <= 1; k++) {
    float i = near + float(k);
    float is = step(-0.5, i) * step(i, count - 0.5), z = uPortZ[first + int(clamp(i, 0.0, count - 1.0))];
    vec3 l = vec3(x0 + i * dx, p.y - up + cy, z) - p, m = vec3(l.xy, -z - p.z); // starboard, larboard
    float a = dot(l, l), b = dot(m, m); l *= inversesqrt(a); m *= inversesqrt(b);
    sum += is * w * h * (max(0.0, dot(n, l) * 0.85 + 0.15) * max(0.0, l.z) / (3.1416 * a + w * h) + max(0.0, dot(n, m) * 0.85 + 0.15) * max(0.0, -m.z) / (3.1416 * b + w * h));
  }
  return uPortSky * uPortOpen[d] * sum;
}`,ew=`
{ // back along the line of sight to where it came in through the cut
  vec3 eye = (uShipInv * vec4(cameraPosition, 1.0)).xyz, d = isOrthographic ? -mat3(uShipInv) * vec3(viewMatrix[0].z, viewMatrix[1].z, viewMatrix[2].z) * 200.0 : vCutPos - eye;
  float tz = (vCutPos.z * uCutSide - uCutZ) / (d.z * uCutSide), ty = 0.0; vec3 q = vCutPos;
  for (int i = 0; i < 3; i++) { float e = (q.x - 2.0) / 28.0; ty += (q.y - uCutY - 0.85 * e * e) / (d.y - 0.0607 * e * d.x); q = vCutPos - ty * d; }
  if (d.z * uCutSide >= 0.0 || tz < 0.0 || tz > 1.0) tz = 9.0;
  if (d.y >= 0.0 || ty < 0.0 || ty > 1.0) ty = 9.0;
  if (min(ty, tz) > 1.0) discard;
  level = ty < tz; sawnBack = min(ty, tz); sawnAt = vCutPos - min(ty, tz) * d; sawnTo = level ? vec3(0.0, 1.0, 0.0) : vec3(0.0, 0.0, uCutSide);
}`,vu=class{constructor(t,e,i){this.ship=t,this.sun=e,this.rooms=i,this.uniforms={uShipInv:{value:new ut},uCutY:{value:1e5},uCutZ:{value:1e5},uCutSide:{value:1}},this.uniforms.uBelow={value:1},this.uniforms.uPortSky={value:new wt},this.uniforms.uPortOpen={value:new A},this.uniforms.uWet={value:0},this.rigCutZ={value:1e5},this.shellCutY={value:1e5},this.headCutY={value:1e5},this.level="all",this.cutZ=1e5,this.xray=!1,this.box=null,this.applied=new WeakSet,this.sections=[],this.section(),this.applyAll()}applyAll(){let t=[this.ship.rig.group,...Object.values(this.ship.flags).map(s=>s.mesh)],e=s=>{if(s.userData.side)return!1;for(let r=s;r;r=r.parent)if(t.includes(r))return!0;return!1},i=s=>this.ship.body.traverse(r=>{if(!(!r.material||e(r)!==s)){for(let o of Array.isArray(r.material)?r.material:[r.material])this.inject(o,s,!!r.userData.shell);r.castShadow&&(r.customDepthMaterial=this.depth(s,!!r.userData.shell,!!r.material.userData?.people))}});i(!1),i(!0)}section(){let t={},e=this.ship,i=Object.values(e.rig.masts).map(l=>l.group.children[0]),s=e.body.getObjectByName("hull");this.side=new _n(new Float32Array(lo*4),lo,1,Si,Ui);let r=(l,c)=>{for(let d=l;d;d=d.parent)if(d===c)return!0;return!1},o=(l,c)=>{let d=!!l.userData.shell,f=`${d}|${c}`,m=t[f]??=iw(c,this.side),p=l.isInstancedMesh?new ui(l.geometry,m,0):new Bt(l.geometry,m);l.isInstancedMesh&&(p.instanceMatrix=l.instanceMatrix,p.count=l.count,p.frustumCulled=l.frustumCulled,p.boundingSphere=l.boundingSphere),p.name=`${l.name}-section`,p.userData={shell:d,section:!0,prop:c==="prop"&&!r(l,s)},p.visible=!1,p.receiveShadow=!1,this.sections.push(p),l.add(p)},a=[];e.body.traverse(l=>{l.isMesh&&a.push(l)});for(let l of a)if(i.includes(l))o(l,"timber");else{if(r(l,e.rig.group))continue;r(l,s)||r(l,e.interior)?/hammocks|nettings|shield|glass|lining|carving|figurehead/.test(l.name)||o(l,l.name==="ballast"?"stone":/^(planking|innerPlanking|bulwark|hull_ports|stern)$/.test(l.name)?"wall":/^hull_(keel|head)$/.test(l.name)?"prop":"timber"):l.geometry.userData.closed&&o(l,"prop")}}depth(t,e,i){let s=(t?"R":"")+(e?"S":"")+(i?"P":"");return this.depths||={},this.depths[s]||(this.depths[s]=new Fr,Object.assign(this.depths[s].userData,{people:i,depth:!0}),this.inject(this.depths[s],t,e)),this.depths[s]}inject(t,e=!1,i=!1){if(this.applied.has(t))return;this.applied.add(t);let s=!!t.userData.people,r=!!t.userData.depth,o=!r&&!e&&!!t.isMeshStandardMaterial,a=e&&t.side===Oe;e&&!r&&(t.alphaToCoverage=!0);let l=this.uniforms,c=t.onBeforeCompile,d=t.customProgramCacheKey?t.customProgramCacheKey():"";t.onBeforeCompile=(f,m)=>{c&&c.call(t,f,m),f.uniforms.uShipInv=l.uShipInv,Object.assign(f.uniforms,wn,{uRoomEye:r?cf:Jr}),f.uniforms.uCutY=i?this.shellCutY:s?this.headCutY:l.uCutY,f.uniforms.uCutZ=e?this.rigCutZ:l.uCutZ,f.uniforms.uCutSide=l.uCutSide,f.uniforms.uBelow=l.uBelow,f.uniforms.uWet=l.uWet,r||Object.assign(f.uniforms,{uPortSky:l.uPortSky,uPortOpen:l.uPortOpen,uPortZ:{value:yg}}),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uShipInv;
varying vec3 vCutPos;`+(o?tw:"")).replace("#include <project_vertex>",`#include <project_vertex>
vec4 cutP = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
cutP = instanceMatrix * cutP;
#endif
vCutPos = (uShipInv * modelMatrix * cutP).xyz;
${o?"vPortLight = uBelow < 0.98 ? (1.0 - uBelow) * portLight(vCutPos, mat3(uShipInv) * inverseTransformDirection(transformedNormal, viewMatrix)) : vec3(0.0);":""}`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
uniform float uCutY, uCutZ, uCutSide, uBelow, uWet;
varying vec3 vCutPos;`+Th+(o?`
varying vec3 vPortLight;`:"")).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
{ float cutSheer = 0.85 * pow((vCutPos.x - 2.0) / 28.0, 2.0);
  if (vCutPos.y > uCutY + cutSheer || vCutPos.z * uCutSide > uCutZ) discard; }
int inWay = roomCut(vCutPos, ${s?"0.62":"0.0"});
${e&&!r?"if (inWay == 1 && uRoomDither > 0.5 && mod(floor(gl_FragCoord.x) + 2.0 * floor(gl_FragCoord.y), 5.0) > 0.5) discard;"+(a?`
if (inWay == 1 && uRoomDither < 0.5 && uRoomK > 0.5 && mod(floor(gl_FragCoord.x) + floor(gl_FragCoord.y), 2.0) > 0.5) discard;`:""):"if (inWay == 1) discard;"}`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
if (uRoomK > 0.01) {
  vec3 q = roomSpace(vCutPos);
  bool within = all(greaterThan(q, uRoomLo - 0.4)) && all(lessThan(q, uRoomHi + vec3(0.4, 0.7, 0.4)));
  gl_FragColor.rgb *= mix(vec3(1.0), within ? vec3(1.08, 1.02, 0.93) : vec3(0.7, 0.72, 0.76), uRoomK * uRoomLit);
  ${e?"if (inWay == 1) gl_FragColor.a = mix(1.0, 0.25, uRoomK);":"if (inWay == 2) gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.62, 0.4, 0.17), 0.85 * uRoomLit);"}
}`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
{ float up = vCutPos.y - 0.85 * pow((vCutPos.x - 2.0) / 28.0, 2.0), waist = step(1.4, vCutPos.x) * step(vCutPos.x, 15.4) * step(abs(vCutPos.z), 4.6);
  float open = max(smoothstep(vCutPos.x < -13.4 ? 9.0 : 7.1, vCutPos.x < -13.4 ? 9.15 : 7.25, up), waist * smoothstep(5.1, 5.25, up));
  float wet = uWet * max(open, step(7.6, abs(vCutPos.z)) * 0.7), top = clamp(dot(normal, (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz), 0.0, 1.0);
  material.diffuseColor *= 1.0 - 0.38 * wet;
  material.roughness = mix(material.roughness, 0.16 + material.roughness * 0.25, wet * (0.35 + 0.65 * top)); }`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
{ float up = vCutPos.y - 0.85 * pow((vCutPos.x - 2.0) / 28.0, 2.0), waist = smoothstep(0.0, 2.5, vCutPos.x) * smoothstep(17.5, 15.0, vCutPos.x);
  float deep = mix(0.3, 0.42, smoothstep(0.6, 1.2, up)), k = mix(deep, mix(0.55, 0.95, waist), smoothstep(4.7, 5.3, up));
  k = mix(1.0, mix(k, 1.0, smoothstep(6.7, 7.2, up)), 1.0 - uBelow);
  reflectedLight.indirectDiffuse *= k; reflectedLight.indirectSpecular *= k;
  ${o?"reflectedLight.indirectDiffuse += vPortLight * BRDF_Lambert(material.diffuseColor);":""} }`)},t.customProgramCacheKey=()=>`${d}|cut${e?"R":""}${a?"C":""}${i?"S":""}${s?"P":""}`,t.needsUpdate=!0}get active(){return this.level!=="all"||this.cutZ<50||!!this.box}get opened(){return wn.uRoomK.value}openBox(t){t?.level!==this.box?.level&&(this.culled=null),this.box=t}look(t,e,i){let s=wn,r=this.box,o=1-Math.exp(-i*7),a=s.uRoomK.value;if(r){let f=a<.02?1:o;s.uRoomLo.value.lerp(r.lo,f),s.uRoomHi.value.lerp(r.hi,f),s.uRoomDeck.value.lerp(r.deck,f),s.uRoomSide.value.lerp(r.side,f),s.uRoomLit.value+=(r.lit-s.uRoomLit.value)*f}if(s.uRoomK.value=r?Math.min(1,a+(1.001-a)*o):a<.02?0:a*(1-o),!s.uRoomK.value)return;let l=this.uniforms.uShipInv.value,c=s.uRoomDeck.value,d=new A;t.updateMatrixWorld(),t.isPerspectiveCamera?(d.setFromMatrixPosition(t.matrixWorld).applyMatrix4(l),Jr.value.set(d.x,d.y-c.x-c.y*d.x,d.z,1)):(d.setFromMatrixColumn(t.matrixWorld,2).transformDirection(l),Jr.value.set(d.x,d.y-c.y*d.x,d.z,0)),d.copy(e).transformDirection(l),cf.value.set(d.x,d.y-c.y*d.x,d.z,0)}setLevel(t){this.level=t;let e=Of[t]??QM[t];this.uniforms.uCutY.value=Number.isFinite(e)?e:1e5,this.shellCutY.value=Math.max(this.uniforms.uCutY.value,.6),this.headCutY.value=this.uniforms.uCutY.value+.62,this.refresh()}setCut(t){this.cutZ=t<=.001?1e5:9-t*8.97,this.uniforms.uCutZ.value=this.cutZ,this.uniforms.uCutSide.value=1,this.refresh()}setCutPlane(t,e){this.cutZ=t,this.uniforms.uCutZ.value=t,this.uniforms.uCutSide.value=e,this.refresh()}setXray(t){this.xray=t,this.ship.body.traverse(e=>{if(!e.isMesh||!e.userData.shell||e.userData.section)return;let i=e.material;e.userData.solid||(e.userData.solid={transparent:i.transparent,opacity:i.opacity,depthWrite:i.depthWrite});let s=e.userData.solid;i.transparent=t?!0:s.transparent,i.opacity=t?.14:s.opacity,i.depthWrite=t?!1:s.depthWrite,i.needsUpdate=!0}),this.refresh()}refresh(){this.ship.cutOpen=this.level!=="all"||this.cutZ<50,this.ship.chimneyShown=["all","poop"].includes(this.level)&&this.cutZ>50;for(let t of this.sections)t.visible=this.ship.cutOpen&&!this.xray&&(!t.userData.prop||this.cutZ<50);if(this.shellCutY.value<100){let t=this.side.image.data,e=i=>this.shellCutY.value+Ce(i);for(let i=0;i<lo;i++){let s=-31+62*i/(lo-1),r=Tt(s,e(s)),o=(Tt(s+.05,e(s))-Tt(s-.05,e(s)))*10;t[i*4]=r,t[i*4+1]=r-pi*Math.hypot(1,o)}this.side.needsUpdate=!0}this.culled=null}shown(t,e){let i=Oi.indexOf(t);if(this.box){let r=Oi.indexOf(this.box.level);if(i===r||i===r-1)return!0}if(this.level==="all")return this.cutZ<50||this.xray||e?!0:i>=3||i===2&&this.ship.portsOpen>.02;let s=Oi.indexOf({quarterdeck:"qd"}[this.level]??this.level);return i<=s&&(i>=s-1||this.cutZ<50)}update(t){this.uniforms.uShipInv.value.copy(this.ship.body.matrixWorld).invert();let e=this.ship.body.worldToLocal(t.position.clone()),i=this.level==="all"&&e.x>-29&&e.x<29&&e.y<Math.min(Le(e.x),ct("qd",e.x)+1.4)&&Math.abs(e.z)<Tt(e.x,e.y);this.inboard=i,this.eye=e;let s=`${this.box?.level}|${this.level}|${this.cutZ<50}|${this.xray}|${i}|${this.ship.portsOpen>.02}`;if(s===this.culled)return;this.culled=s;let r=this.ship;for(let o of Oi){let a=this.shown(o,i);for(let l of[r.interior.userData.levels[o],r.stock.levels[o],this.rooms.levels[o],r.fittings.levels[o]])l&&(l.visible=a)}for(let{mesh:o,list:a,tampions:l}of[...r.guns.barrels,...r.guns.carriages])for(let c of[o,l])c&&(c.visible=this.shown(a[0].tier.deck,i)||this.level==="all"&&this.ship.cur.runOut>.02)}},lo=512;function iw(n,t){let e=new Re({side:Xe,roughness:.85,vertexColors:n==="prop"}),i=n==="wall",s=i||n==="stone",r=n==="stone",o=n==="prop";return e.onBeforeCompile=a=>{a.uniforms.uDetail=Fn,a.uniforms.uSide={value:t},s&&(a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
flat varying vec2 vLens;`).replace("#include <project_vertex>",`#include <project_vertex>
vLens = vec2(projectionMatrix[2][2], projectionMatrix[3][2]);`)),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform mat4 uShipInv; uniform sampler2D uSide; vec3 sawnAt, sawnTo; bool level; float sawnBack;${s?` flat varying vec2 vLens;
void atCut() { float z = isOrthographic ? -vViewPosition.z + 200.0 * sawnBack : -vViewPosition.z * (1.0 - sawnBack); gl_FragDepth = clamp((isOrthographic ? vLens.x * z + vLens.y : -(vLens.x * z + vLens.y) / z) * 0.5 + 0.5, 0.0, 1.0); }`:""}
${is}`).replace("#include <map_fragment>",`${ew}
${i?`gl_FragDepth = gl_FragCoord.z;
if (level) { // mouldings and racks let into the side must not show through its sawn top: give that its true depth
  float i = (sawnAt.x + 31.0) / 62.0 * ${(lo-1).toFixed(1)}; vec2 w = mix(texelFetch(uSide, ivec2(int(i), 0), 0).xy, texelFetch(uSide, ivec2(int(i) + 1, 0), 0).xy, fract(i));
  if (i > 0.0 && i < ${(lo-1).toFixed(1)} && abs(sawnAt.z) < w.x && abs(sawnAt.z) > w.y) atCut();
}`:r?`gl_FragDepth = gl_FragCoord.z; if (sawnAt.y < ${(Fi+.03).toFixed(2)}) atCut(); // it lies in the hold's lining, which must not show before it`:""}
{ vec2 m = level ? sawnAt.xz : sawnAt.xy; float tone = hash1(vec2(floor(sawnAt.x / 0.55), 3.0));
  vec4 g = fine(${r?6:0}, ${r?"m":"m * vec2(1.0, 1.6) + tone * 5.0"}); float saw = 0.5 + 0.5 * sin((m.x + m.y * 0.35) * 190.0), near = smoothstep(0.02, 0.004, length(fwidth(m)));
  diffuseColor.rgb = ${r?"vec3(0.20, 0.19, 0.17) * (0.35 + 1.3 * g.z)":o?"vec3(0.75 + 0.5 * g.z) * (1.0 - 0.10 * saw * near)":"vec3(0.47, 0.30, 0.145) * (0.80 + 0.34 * tone) * (0.62 + 0.76 * g.z) * (1.0 - 0.10 * saw * near)"}; }`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize((viewMatrix * vec4(transpose(mat3(uShipInv)) * sawnTo, 0.0)).xyz);`)},e.customProgramCacheKey=()=>`sawn-${n}`,e}var _u=class extends me{constructor(t=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=t,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new ot(.5,.5),this.rotation2D=0,this.addEventListener("removed",function(){this.traverse(function(e){e.element&&e.element instanceof e.element.ownerDocument.defaultView.Element&&e.element.parentNode!==null&&e.element.remove()})})}copy(t,e){return super.copy(t,e),this.element=t.element.cloneNode(!0),this.center=t.center,this.rotation2D=t.rotation2D,this}},co=new A,bg=new ut,Mg=new ut,wg=new A,Sg=new A,yu=class{constructor(t={}){let e=this,i,s,r,o,a={objects:new WeakMap},l=t.element!==void 0?t.element:document.createElement("div");l.style.overflow="hidden",this.domElement=l,this.sortObjects=!0,this.getSize=function(){return{width:i,height:s}},this.render=function(g,x){g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),x.parent===null&&x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),bg.copy(x.matrixWorldInverse),Mg.multiplyMatrices(x.projectionMatrix,bg),d(g,g,x),this.sortObjects&&p(g)},this.setSize=function(g,x){i=g,s=x,r=i/2,o=s/2,l.style.width=g+"px",l.style.height=x+"px"};function c(g){g.isCSS2DObject&&(g.element.style.display="none");for(let x=0,h=g.children.length;x<h;x++)c(g.children[x])}function d(g,x,h){if(g.visible===!1){c(g);return}if(g.isCSS2DObject){co.setFromMatrixPosition(g.matrixWorld),co.applyMatrix4(Mg);let u=co.z>=-1&&co.z<=1&&g.layers.test(h.layers)===!0,v=g.element;if(v.style.display=u===!0?"":"none",u===!0){g.onBeforeRender(e,x,h);let _=100*g.center.x,M=100*g.center.y;v.style.transformOrigin=`${_}% ${M}%`;let w=-g.rotation2D,S=co.x*r+r,b=-co.y*o+o;v.style.transform=`translate(${-_}%, ${-M}%) translate(${S}px, ${b}px) rotate(${w}rad)`,v.parentNode!==l&&l.appendChild(v),g.onAfterRender(e,x,h)}let y={distanceToCameraSquared:f(h,g)};a.objects.set(g,y)}for(let u=0,v=g.children.length;u<v;u++)d(g.children[u],x,h)}function f(g,x){return wg.setFromMatrixPosition(g.matrixWorld),Sg.setFromMatrixPosition(x.matrixWorld),wg.distanceToSquared(Sg)}function m(g){let x=[];return g.traverseVisible(function(h){h.isCSS2DObject&&x.push(h)}),x}function p(g){let x=m(g).sort(function(u,v){if(u.renderOrder!==v.renderOrder)return v.renderOrder-u.renderOrder;let y=a.objects.get(u).distanceToCameraSquared,_=a.objects.get(v).distanceToCameraSquared;return y-_}),h=x.length;for(let u=0,v=x.length;u<v;u++)x[u].element.style.zIndex=h-u}}};var bu=class{constructor(t,e,i){this.group=new Wt,this.group.name="rooms",t.add(this.group),this.levels={},this.clearable=[];for(let s of["hold","orlop","lower","middle","upper","qd"]){let r=ke(`walls_${s}`);r.name="bulkheads";let o=new Wt;o.add(r),this.levels[s]=o,this.group.add(o),s!=="orlop"&&s!=="hold"&&this.clearable.push(r)}this.renderer=new yu,this.renderer.domElement.className="labels",e.appendChild(this.renderer.domElement),this.labels=[];for(let s of ji){let r=document.createElement("div");r.className="room-label",r.textContent=s.name,r.onclick=c=>{c.stopPropagation(),i(s)};let o=new _u(r),a=s.lx??(s.x0+s.x1)/2,l=s.lz??(s.z0+s.z1)/2;o.position.set(a,ct(s.deck,a)+(s.ly??1.1),l),o.userData.room=s,this.group.add(o),this.labels.push(o)}this.level="all",this.enabled=!0,this.refresh()}setLevel(t){this.level=t,this.refresh()}setHere(t){if(t!==this.here){this.here=t;for(let e of this.labels)e.element.classList.toggle("far",!!t&&e.userData.room.name!==t)}}setCleared(t){for(let e of this.clearable)e.visible=!t}setEnabled(t){this.enabled=t,this.refresh()}refresh(){for(let t of this.labels){let e=t.userData.room;t.visible=this.enabled&&this.level!=="all"&&bh[e.deck]===this.level}}render(t,e,i,s){this.renderer.setSize(i,s),this.renderer.render(t,e);let r=new A().setFromMatrixPosition(e.matrixWorld),o=new A,a=[],l=this.labels.filter(c=>c.visible).map(c=>{c.getWorldPosition(o);let d=c.userData.room.name===this.here?-1:o.distanceTo(r);return o.project(e),c.userData.w||=c.element.offsetWidth,{l:c,d,x:(o.x+1)*i/2,y:(1-o.y)*s/2,w:c.userData.w}}).sort((c,d)=>c.d-d.d);for(let c of l){let d=a.some(f=>Math.abs(c.x-f.x)<(c.w+f.w)/2+4&&Math.abs(c.y-f.y)<24);d||a.push(c),c.l.element.style.visibility=d?"hidden":""}}};var Mu={x:we-.45,z:1.02},Eg={x:Zi+.8,z:0},nw=["One bell","Two bells","Three bells","Four bells","Five bells","Six bells","Seven bells","Eight bells"],sw=["half an hour","an hour","an hour and a half","two hours","two and a half hours","three hours","three and a half hours"],qa=[{ask:"Sponge her out",doing:"Sponging: no spark may be left to meet the next charge",secs:5},{ask:"Ram home the cartridge",doing:"Ramming home the cartridge",secs:5},{ask:"Load shot and wad",doing:"Shot, then a wad to hold it as she rolls",secs:6},{ask:"Prime, and run her out",doing:"Priming",secs:3}],rw=2.6,wu=class{constructor(t,e,i){this.ship=t,this.sailor=e,this.onWind=i,this.bells=0,this.mode=null,this.gun=null,this.note="",this.noteFor=0,this.offer=null;let s=this.el=document.createElement("div");s.id="task",s.innerHTML='<div class="note" role="status"></div><button class="do"></button>',document.body.append(s),this.noteEl=s.firstChild,this.button=s.lastChild,this.button.onclick=()=>{this.button.blur(),this.act()}}say(t,e=6){this.note=t,this.noteFor=e}act(){this.offer&&!this.offer.off&&this.offer.act()}gunHere(){let t=this.sailor,e=null,i=1.9;for(let s of this.ship.guns.ports){if(s.tier.deck!==t.level)continue;let r=s.tier.len+.6-this.ship.guns.out(s),o=Math.hypot(s.basis.p.x-s.out.x*r-t.x,s.basis.p.z-s.out.z*r-t.z);o<i&&(i=o,e=s)}return e}inRecoil(t){let e=this.sailor;return js({cx:e.x,cz:e.z,hx:.3,hz:.3,c:1,s:0,y0:0,y1:1.7},Na({...t,x:t.basis.p.x},t.side,0),0)}leave(){if(this.gun){let t=this.gun.p;t.served&&t.firedAt!=null&&(t.readyIn=Math.max(t.crewIn,this.ship.time-t.firedAt+20)),t.served=!1}this.gun=null,this.mode=null,this.offer=null,this.ship.helm=0,this.sailor.pose=null,this.noteFor=0,this.el.style.display="none"}update(t,e,i){let{ship:s,sailor:r}=this;this.offer=null;let o=!1;r.climb?(this.gun||this.mode)&&this.leave():this.mode==="helm"?o=this.helm(t,e):this.gun?o=this.drill(t,i):this.look(),this.noteFor-=t;let a=this.noteFor>0?this.note:"";this.noteEl.textContent!==a&&(this.noteEl.textContent=a);let l=this.offer?.text??"";return this.button.dataset.t!==l&&(this.button.dataset.t=l,this.button.textContent=l),this.button.disabled=!!this.offer?.off,this.button.style.display=l?"":"none",this.el.style.display=a||l?"flex":"none",o}look(){let{ship:t,sailor:e}=this;if(e.level==="qd"&&Math.hypot(e.x-Mu.x,e.z-Mu.z)<1.1){this.offer=t.cur.anchor>.5?{text:"At anchor: nothing to steer",off:!0}:{text:"Take the wheel",act:()=>{this.mode="helm",e.target=null}};return}if(e.level==="qd"&&Math.hypot(e.x-Eg.x,e.z-Eg.z)<1.5){this.offer={text:"Strike the bell",off:t.fittings.ringing>0,act:()=>this.strike()};return}if(t.cur.runOut<.98)return;let i=this.gunHere();if(!(!i||i.run<.98||i.fireAt>=0)){if(i.firedAt!=null){i.recoil===1&&!i.served&&(this.offer={text:"Lend a hand at this gun",act:()=>this.serve(i)});return}this.offer=this.inRecoil(i)?{text:"Stand clear of the recoil to fire",off:!0}:{text:"Fire this gun",act:()=>{i.fireAt=t.time,this.serve(i)}}}}strike(){let t=this.bells=this.bells%8+1;this.ship.fittings.ring(t),this.say(t===8?"Eight bells: the watch is over, and the next one comes on deck.":`${nw[t-1]}: ${sw[t-1]} into the watch.`,7)}helm(t,e){let{ship:i,sailor:s}=this;if(i.cur.anchor>.5)return this.leave(),!1;s.x=Mu.x,s.z=Mu.z,s.heading=0,s.pose="helm",i.helm+=(e-i.helm)*Math.min(1,t*2.5);let r=ue.clamp((i.W?.speed??0)/3.5,.3,1);if(Math.abs(i.helm)>.01){let l=(i.windTarget.dir-i.helm*rw*r*t+540)%360-180;this.onWind(l,i.windTarget.str)}let o=i.report(),a=i.windTarget.dir<0?"port":"starboard";return this.say(`${((i.W?.speed??0)/.5144).toFixed(1)} knots, wind ${Math.round(Math.abs(i.windTarget.dir))}\xB0 off the ${a} bow. ${o?.hint||"Left and right turn her."}`,.5),this.offer={text:"Let go the wheel",act:()=>this.leave()},!0}serve(t){this.gun={p:t,step:0,left:0},this.sailor.target=null}drill(t,e){let{ship:i,sailor:s}=this,r=this.gun,o=r.p,a=Math.hypot(o.basis.p.x-s.x,o.basis.p.z-s.z);if(i.cur.runOut<.9||o.tier.deck!==s.level||a>o.tier.len+4)return this.leave(),!1;if(o.fireAt>=0)return!1;if(o.firedAt==null)return this.leave(),!1;if(o.served||(o.served=!0,o.crewIn=o.readyIn,o.readyIn=1/0),r.left>0){if(e)return r.left=0,s.pose=null,!1;if(r.left-=t,s.pose="work",s.heading=Math.atan2(-(o.basis.p.z-s.z),o.basis.p.x-s.x),this.say(`${qa[r.step].doing}\u2026`,.5),r.left>0)return!0;if(s.pose=null,++r.step===qa.length)return o.readyIn=i.time-o.firedAt,o.served=!1,this.leave(),this.say(`Loaded in ${Math.round(o.readyIn)} seconds, and running out. (The real work took a good crew about ninety.)`,7),!1}return o.recoil===1&&(this.offer={text:`${qa[r.step].ask} (${r.step+1} of ${qa.length})`,act:()=>{r.left=qa[r.step].secs,s.target=null}}),!1}};var Tg={hold:"hold",orlop:"orlop",lower:"lower",middle:"middle",upper:"upper",qd:"quarterdeck",poop:"poop"},Bf=ue.degToRad(40),Su=class{constructor({ship:t,cut:e,rooms:i,renderer:s,ui:r,onWind:o}){this.ship=t,this.cut=e,this.rooms=i,this.renderer=s,this.ui=r,this.sailor=new Xh(t.body,t.walkMap),this.tasks=new wu(t,this.sailor,o),this.above=this.camera=new sn(-1,1,1,-1,1,2e3),this.own=new ei(62,1,.1,9e3),this.eyes=!1,this.gaze={h:0,p:0},this.lens=this.lensNow=62;let a=this.see=document.createElement("button");a.id="eyes",a.onclick=()=>{a.blur(),this.setEyes(!this.eyes)};let l=document.createElement("div");l.id="glass",document.body.append(a,l),this.zoom=9,this.theta=ue.degToRad(135),this.thetaTarget=this.theta,this.focus=new A,this.keys=new Set,this.active=!1,this.whole=!0,this.level=null,this.ray=new ra,window.addEventListener("keydown",_=>{this.active&&(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(_.code)&&_.preventDefault(),_.code==="KeyF"&&!_.repeat&&this.tasks.act(),_.code==="KeyV"&&!_.repeat&&this.setEyes(!this.eyes),_.code==="KeyQ"&&!this.eyes&&(this.thetaTarget-=Math.PI/2),_.code==="KeyE"&&!this.eyes&&(this.thetaTarget+=Math.PI/2),this.keys.add(_.code))}),window.addEventListener("keyup",_=>this.keys.delete(_.code)),window.addEventListener("blur",()=>this.keys.clear());let c=s.domElement;c.addEventListener("wheel",_=>{this.active&&(_.preventDefault(),this.eyes?this.lens*=_.deltaY>0?1.15:1/1.15:this.zoom=ue.clamp(this.zoom*(_.deltaY>0?1.12:1/1.12),1.4,40))},{passive:!1}),this.stick={x:0,y:0};let d=document.createElement("div");d.id="stick",d.innerHTML='<div class="nub"></div>';let f=document.createElement("div");f.id="turn",f.innerHTML='<button data-d="-1">&#10226;</button><button data-d="1">&#10227;</button>',document.body.append(d,f),this.touchUI=[d,f];let m=d.firstChild,p=null,g=_=>{let M=d.getBoundingClientRect(),w=(_.clientX-(M.left+M.width/2))/(M.width/2),S=(_.clientY-(M.top+M.height/2))/(M.height/2),b=Math.hypot(w,S);b>1&&(w/=b,S/=b),this.stick={x:w,y:S},m.style.transform=`translate(${w*38}px, ${S*38}px)`};d.addEventListener("pointerdown",_=>{p=_.pointerId,d.setPointerCapture(p),g(_)}),d.addEventListener("pointermove",_=>{_.pointerId===p&&g(_)});let x=()=>{p=null,this.stick={x:0,y:0},m.style.transform=""};d.addEventListener("pointerup",x),d.addEventListener("pointercancel",x),f.querySelectorAll("button").forEach(_=>{_.onclick=()=>{this.eyes?this.gaze.h-=+_.dataset.d*Math.PI/4:this.thetaTarget+=+_.dataset.d*Math.PI/2}});let h=new Map,u=null;c.addEventListener("pointerdown",_=>{if(!(!this.active||_.pointerType!=="touch")&&(h.set(_.pointerId,{x:_.clientX,y:_.clientY}),h.size===2)){let[M,w]=[...h.values()];u={d:Math.hypot(M.x-w.x,M.y-w.y),zoom:this.zoom,lens:this.lens}}}),c.addEventListener("pointermove",_=>{if(h.has(_.pointerId)&&(h.set(_.pointerId,{x:_.clientX,y:_.clientY}),u&&h.size===2)){let[M,w]=[...h.values()],S=u.d/Math.max(10,Math.hypot(M.x-w.x,M.y-w.y));this.eyes?this.lens=u.lens*S:this.zoom=ue.clamp(u.zoom*S,1.4,40)}});let v=_=>{h.delete(_.pointerId),h.size<2&&(u=null)};c.addEventListener("pointerup",v),c.addEventListener("pointercancel",v);let y=null;c.addEventListener("pointerdown",_=>{this.active&&(y={x:_.clientX,y:_.clientY,lx:_.clientX,ly:_.clientY,id:_.pointerId})}),window.addEventListener("pointermove",_=>{if(!this.active||!this.eyes||!y||_.pointerId!==y.id||u)return;let M=.0045*this.lensNow/62;this.gaze.h+=(_.clientX-y.lx)*M,this.gaze.p=ue.clamp(this.gaze.p+(_.clientY-y.ly)*M,-1.2,1.35),y.lx=_.clientX,y.ly=_.clientY}),c.addEventListener("pointerup",_=>{!this.active||!y||(Math.hypot(_.clientX-y.x,_.clientY-y.y)<6&&!u&&!this.eyes&&this.clickTo(_.clientX,_.clientY),y=null)})}setEyes(t){t===this.eyes||!this.active||(this.eyes=t,this.level=null,this.sailor.figure.visible=!t,this.sailor.target=null,this.lens=this.lensNow=62,t?(this.gaze.h=this.sailor.figure.rotation.y,this.gaze.p=0):(this.ship.stock.setWhole(null),this.snap=!0),this.camera=t?this.own:this.above,document.body.classList.toggle("own-eyes",t),document.body.classList.remove("spyglass"),this.label())}label(){this.see.textContent=(this.eyes?"Look from above":"Through his eyes")+(matchMedia("(pointer: coarse)").matches?"":" (V)")}enter(){this.active=!0,this.label(),document.body.classList.add("sailor-mode"),this.saved={level:this.cut.level,cutZ:this.cut.cutZ,box:this.cut.box},this.cut.setCut(0),this.sailor.setActive(!0,this.ship),this.level=null,this.snap=!0}exit(){this.setEyes(!1),this.tasks.leave(),this.keys.clear(),this.active=!1,document.body.classList.remove("sailor-mode"),this.sailor.setActive(!1,this.ship),this.cut.setCutPlane(this.saved?.cutZ??1e5,1),this.cut.setLevel(this.saved?.level??"all"),this.rooms.setLevel(this.saved?.box?.level?Tg[this.saved.box.level]:this.saved?.level??"all"),this.rooms.setHere(null),this.cut.openBox(this.saved?.box??null),this.ship.stock.setWhole(this.saved?.box?.level??null),this.ui?.setLevel(this.saved?.level??"all")}setWhole(t){this.whole=t,this.level=null}goTo(t){let e=this.sailor;this.tasks.leave(),Object.assign(e,{level:t.deck,x:(t.x0+t.x1)/2,z:(t.z0+t.z1)/2,climb:null,target:null,lastPortal:null}),e.map.free(e.level,e.x,e.z)||e.respawn()}opening(){let t=this.sailor,i=this.ship.isCleared&&t.level!=="orlop"&&t.level!=="hold"?null:ji.find(r=>(r.walls||r.out)&&r.deck===t.level&&t.x>r.x0&&t.x<r.x1&&t.z>r.z0&&t.z<r.z1);if(this.rooms.setHere(i?.name??null),i)return Ah(i);let s=Eh(t.level,t.x-6,t.x+6,-9,9);return(t.level==="poop"||t.level==="qd"&&t.x>we)&&(s.lit=0),s}look(t){this.cut.openBox(null),this.level!=="own"&&(this.level="own",this.cut.cutZ<50&&this.cut.setCutPlane(1e5,1),this.cut.setLevel("all"),this.rooms.setLevel("all"),this.ui?.setLevel("all")),this.ship.stock.setWhole(this.sailor.level);let e=this.gaze,i=this.keys,s=this.sailor.level==="qd"||this.sailor.level==="poop";e.h+=((i.has("KeyQ")?1:0)-(i.has("KeyE")?1:0))*t*1.6,this.lens=ue.clamp(this.lens,s?5:35,75),this.lensNow+=(this.lens-this.lensNow)*Math.min(1,t*10),document.body.classList.toggle("spyglass",this.lensNow<22);let r=this.own,o=this.sailor.figure.position.clone();o.y+=1.58;let a=new A(Math.cos(e.h)*Math.cos(e.p),Math.sin(e.p),-Math.sin(e.h)*Math.cos(e.p)).add(o);this.ship.body.localToWorld(o),this.ship.body.localToWorld(a),r.position.copy(o),r.lookAt(a),r.fov=this.lensNow,r.aspect=window.innerWidth/window.innerHeight,r.updateProjectionMatrix(),r.updateMatrixWorld()}clickTo(t,e){let i=new ot(t/window.innerWidth*2-1,-(e/window.innerHeight)*2+1);this.ray.setFromCamera(i,this.camera);let s=new ut().copy(this.ship.body.matrixWorld).invert(),r=this.ray.ray.origin.clone().applyMatrix4(s),o=this.ray.ray.direction.clone().transformDirection(s),a=this.sailor.floorY();if(Math.abs(o.y)<1e-4)return;let l=(a-r.y)/o.y;l<0||this.sailor.walkTo(r.x+o.x*l,r.z+o.z*l)}update(t){let e=this.keys,i=(e.has("KeyW")||e.has("ArrowUp")?1:0)-(e.has("KeyS")||e.has("ArrowDown")?1:0),s=(e.has("KeyD")||e.has("ArrowRight")?1:0)-(e.has("KeyA")||e.has("ArrowLeft")?1:0),r=Math.cos(this.theta),o=Math.sin(this.theta),a=i||-this.stick.y,l=s||this.stick.x,c=this.gaze,d=Math.cos(c.h),f=Math.sin(c.h),m=this.eyes?{x:d*a+f*l,z:-f*a+d*l}:{x:-r*a+o*l,z:-o*a-r*l};if(this.tasks.update(t,ue.clamp(l,-1,1),Math.hypot(a,l)>.1)&&(m={x:0,z:0}),this.sailor.update(t,m,e.has("ShiftLeft")||e.has("ShiftRight"),this.ship),this.eyes){this.look(t);return}let p=Tg[this.sailor.level];if(p!==this.level&&(this.level=p,this.cut.setLevel(this.whole?"all":p),this.ship.stock.setWhole(this.whole?this.sailor.level:null),this.whole||(this.cut.openBox(null),this.rooms.setHere(null)),this.rooms.setLevel(p),this.ui?.setLevel(p)),this.whole)this.cut.cutZ<50&&this.cut.setCutPlane(1e5,1),this.cut.openBox(this.opening());else if(this.sailor.level==="hold"||this.sailor.level==="orlop"){let v=Math.sin(this.theta)>=0?1:-1;this.cut.setCutPlane(v*this.sailor.z+2.4,v)}else this.cut.cutZ<50&&this.cut.setCutPlane(1e5,1);this.theta+=(this.thetaTarget-this.theta)*Math.min(1,t*6);let g=this.sailor.figure.position.clone().add(new A(0,1,0));this.ship.body.localToWorld(g),this.snap?(this.focus.copy(g),this.snap=!1):this.focus.lerp(g,Math.min(1,t*6));let h=new A(Math.cos(this.theta)*Math.cos(Bf),Math.sin(Bf),Math.sin(this.theta)*Math.cos(Bf)).multiplyScalar(160);this.camera.position.copy(this.focus).add(h),this.camera.lookAt(this.focus);let u=window.innerWidth/window.innerHeight;Object.assign(this.camera,{left:-this.zoom*u,right:this.zoom*u,top:this.zoom,bottom:-this.zoom}),this.camera.updateProjectionMatrix()}};var On={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Eu=class extends Li{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof he?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Qe.clone(t.uniforms),this.material=new he({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new an(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Xa=class extends Li{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Tu=class extends Li{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Au=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new ot);this._width=i.width,this._height=i.height,e=new Me(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Fe}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Eu(On),this.copyPass.material.blending=Ye,this.timer=new sa}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Xa!==void 0&&(o instanceof Xa?i=!0:o instanceof Tu&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ot);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ru=class extends Li{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new wt}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Ya={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ot},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new ut},cameraProjectionMatrixInverse:{value:new ut},cameraWorldMatrix:{value:new ut},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new A(-1,-1,-1)},sceneBoxMax:{value:new A(1,1,1)}},vertexShader:`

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
		}`},$a={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Cu={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function Ag(n=5){let t=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),e=ow(t),i=e.length,s=new Uint8Array(i*4);for(let o=0;o<i;++o){let a=e[o],l=2*Math.PI*a/i,c=new A(Math.cos(l),Math.sin(l),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new _n(s,t,t);return r.wrapS=ii,r.wrapT=ii,r.needsUpdate=!0,r}function ow(n){let t=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),e=t*t,i=Array(e).fill(0),s=Math.floor(t/2),r=t-1;for(let o=1;o<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),i[s*t+r]!==0){r-=2,s++;continue}else i[s*t+r]=o++;r++,s--}return i}var Za={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Hf(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ot},cameraProjectionMatrixInverse:{value:new ut},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Hf(n,t,e){let i=aw(n,t,e),s="vec3[SAMPLES](";for(let r=0;r<n;r++){let o=i[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<n-1?",":")"}`}return s}function aw(n,t,e){let i=[];for(let s=0;s<n;s++){let r=2*Math.PI*t*s/n,o=Math.pow(s/(n-1),e);i.push(new A(Math.cos(r),Math.sin(r),o))}return i}var Pu=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let i,s,r,o=.5*(Math.sqrt(3)-1),a=(t+e)*o,l=Math.floor(t+a),c=Math.floor(e+a),d=(3-Math.sqrt(3))/6,f=(l+c)*d,m=l-f,p=c-f,g=t-m,x=e-p,h,u;g>x?(h=1,u=0):(h=0,u=1);let v=g-h+d,y=x-u+d,_=g-1+2*d,M=x-1+2*d,w=l&255,S=c&255,b=this.perm[w+this.perm[S]]%12,E=this.perm[w+h+this.perm[S+u]]%12,R=this.perm[w+1+this.perm[S+1]]%12,I=.5-g*g-x*x;I<0?i=0:(I*=I,i=I*I*this._dot(this.grad3[b],g,x));let L=.5-v*v-y*y;L<0?s=0:(L*=L,s=L*L*this._dot(this.grad3[E],v,y));let N=.5-_*_-M*M;return N<0?r=0:(N*=N,r=N*N*this._dot(this.grad3[R],_,M)),70*(i+s+r)}noise3d(t,e,i){let s,r,o,a,c=(t+e+i)*.3333333333333333,d=Math.floor(t+c),f=Math.floor(e+c),m=Math.floor(i+c),p=1/6,g=(d+f+m)*p,x=d-g,h=f-g,u=m-g,v=t-x,y=e-h,_=i-u,M,w,S,b,E,R;v>=y?y>=_?(M=1,w=0,S=0,b=1,E=1,R=0):v>=_?(M=1,w=0,S=0,b=1,E=0,R=1):(M=0,w=0,S=1,b=1,E=0,R=1):y<_?(M=0,w=0,S=1,b=0,E=1,R=1):v<_?(M=0,w=1,S=0,b=0,E=1,R=1):(M=0,w=1,S=0,b=1,E=1,R=0);let I=v-M+p,L=y-w+p,N=_-S+p,P=v-b+2*p,F=y-E+2*p,U=_-R+2*p,V=v-1+3*p,J=y-1+3*p,H=_-1+3*p,Z=d&255,j=f&255,Q=m&255,at=this.perm[Z+this.perm[j+this.perm[Q]]]%12,ht=this.perm[Z+M+this.perm[j+w+this.perm[Q+S]]]%12,xt=this.perm[Z+b+this.perm[j+E+this.perm[Q+R]]]%12,Rt=this.perm[Z+1+this.perm[j+1+this.perm[Q+1]]]%12,Y=.6-v*v-y*y-_*_;Y<0?s=0:(Y*=Y,s=Y*Y*this._dot3(this.grad3[at],v,y,_));let K=.6-I*I-L*L-N*N;K<0?r=0:(K*=K,r=K*K*this._dot3(this.grad3[ht],I,L,N));let ft=.6-P*P-F*F-U*U;ft<0?o=0:(ft*=ft,o=ft*ft*this._dot3(this.grad3[xt],P,F,U));let B=.6-V*V-J*J-H*H;return B<0?a=0:(B*=B,a=B*B*this._dot3(this.grad3[Rt],V,J,H)),32*(s+r+o+a)}noise4d(t,e,i,s){let r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,d,f,m,p,g,x=(t+e+i+s)*l,h=Math.floor(t+x),u=Math.floor(e+x),v=Math.floor(i+x),y=Math.floor(s+x),_=(h+u+v+y)*c,M=h-_,w=u-_,S=v-_,b=y-_,E=t-M,R=e-w,I=i-S,L=s-b,N=E>R?32:0,P=E>I?16:0,F=R>I?8:0,U=E>L?4:0,V=R>L?2:0,J=I>L?1:0,H=N+P+F+U+V+J,Z=o[H][0]>=3?1:0,j=o[H][1]>=3?1:0,Q=o[H][2]>=3?1:0,at=o[H][3]>=3?1:0,ht=o[H][0]>=2?1:0,xt=o[H][1]>=2?1:0,Rt=o[H][2]>=2?1:0,Y=o[H][3]>=2?1:0,K=o[H][0]>=1?1:0,ft=o[H][1]>=1?1:0,B=o[H][2]>=1?1:0,it=o[H][3]>=1?1:0,mt=E-Z+c,Jt=R-j+c,zt=I-Q+c,jt=L-at+c,Yt=E-ht+2*c,kt=R-xt+2*c,ae=I-Rt+2*c,He=L-Y+2*c,ci=E-K+3*c,Se=R-ft+3*c,Ne=I-B+3*c,z=L-it+3*c,je=E-1+4*c,de=R-1+4*c,D=I-1+4*c,T=L-1+4*c,G=h&255,X=u&255,tt=v&255,dt=y&255,vt=a[G+a[X+a[tt+a[dt]]]]%32,et=a[G+Z+a[X+j+a[tt+Q+a[dt+at]]]]%32,st=a[G+ht+a[X+xt+a[tt+Rt+a[dt+Y]]]]%32,_t=a[G+K+a[X+ft+a[tt+B+a[dt+it]]]]%32,Ut=a[G+1+a[X+1+a[tt+1+a[dt+1]]]]%32,gt=.6-E*E-R*R-I*I-L*L;gt<0?d=0:(gt*=gt,d=gt*gt*this._dot4(r[vt],E,R,I,L));let pt=.6-mt*mt-Jt*Jt-zt*zt-jt*jt;pt<0?f=0:(pt*=pt,f=pt*pt*this._dot4(r[et],mt,Jt,zt,jt));let It=.6-Yt*Yt-kt*kt-ae*ae-He*He;It<0?m=0:(It*=It,m=It*It*this._dot4(r[st],Yt,kt,ae,He));let Ot=.6-ci*ci-Se*Se-Ne*Ne-z*z;Ot<0?p=0:(Ot*=Ot,p=Ot*Ot*this._dot4(r[_t],ci,Se,Ne,z));let Xt=.6-je*je-de*de-D*D-T*T;return Xt<0?g=0:(Xt*=Xt,g=Xt*Xt*this._dot4(r[Ut],je,de,D,T)),27*(d+f+m+p+g)}_dot(t,e,i){return t[0]*e+t[1]*i}_dot3(t,e,i,s){return t[0]*e+t[1]*i+t[2]*s}_dot4(t,e,i,s,r){return t[0]*e+t[1]*i+t[2]*s+t[3]*r}};var ho=class n extends Li{constructor(t,e,i=512,s=512,r,o,a){super(),this.width=i,this.height=s,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Ag(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Me(this.width,this.height,{type:Fe,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new he({defines:Object.assign({},Ya.defines),uniforms:Qe.clone(Ya.uniforms),vertexShader:Ya.vertexShader,fragmentShader:Ya.fragmentShader,blending:Ye,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Ko,this.normalMaterial.blending=Ye,this.pdMaterial=new he({defines:Object.assign({},Za.defines),uniforms:Qe.clone(Za.uniforms),vertexShader:Za.vertexShader,fragmentShader:Za.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new he({defines:Object.assign({},$a.defines),uniforms:Qe.clone($a.uniforms),vertexShader:$a.vertexShader,fragmentShader:$a.fragmentShader,blending:Ye}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new he({uniforms:Qe.clone(On.uniforms),vertexShader:On.vertexShader,fragmentShader:On.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:ca,blendDst:Gs,blendEquation:rn,blendSrcAlpha:la,blendDstAlpha:Gs,blendEquationAlpha:rn}),this.blendMaterial=new he({uniforms:Qe.clone(Cu.uniforms),vertexShader:Cu.vertexShader,fragmentShader:Cu.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:xc,blendSrc:ca,blendDst:Gs,blendEquation:rn,blendSrcAlpha:la,blendDstAlpha:Gs,blendEquationAlpha:rn}),this._fsQuad=new an(null),this._originalClearColor=new wt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new In,this.depthTexture.format=Dn,this.depthTexture.type=ws,this.normalRenderTarget=new Me(this.width,this.height,{minFilter:Ue,magFilter:Ue,type:Fe,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let i=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Hf(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,i){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case n.OUTPUT.Off:break;case n.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=Ye,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Ye,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Ye,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Ye,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=Ye,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,i,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_renderOverride(t,e,i,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(i){(i.isPoints||i.isLine||i.isLine2)&&i.visible&&(i.visible=!1,e.push(i))})}_restoreVisibility(){let t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){let e=new Pu,i=t*t*4,s=new Uint8Array(i);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let l=o,c=a;s[(o*t+a)*4]=(e.noise(l,c)*.5+.5)*255,s[(o*t+a)*4+1]=(e.noise(l+t,c)*.5+.5)*255,s[(o*t+a)*4+2]=(e.noise(l,c+t)*.5+.5)*255,s[(o*t+a)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}let r=new _n(s,t,t,Si,wi);return r.wrapS=ii,r.wrapT=ii,r.needsUpdate=!0,r}};ho.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Rg={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new wt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var uo=class n extends Li{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new ot(t.x,t.y):new ot(256,256),this.clearColor=new wt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Me(r,o,{type:Fe,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let f=new Me(r,o,{type:Fe,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+d,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let m=new Me(r,o,{type:Fe,depthBuffer:!1});m.texture.name="UnrealBloomPass.v"+d,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),r=Math.round(r/2),o=Math.round(o/2)}let a=Rg;this.highPassUniforms=Qe.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new he({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new ot(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Qe.clone(On.uniforms),this.blendMaterial=new he({uniforms:this.copyUniforms,vertexShader:On.vertexShader,fragmentShader:On.fragmentShader,premultipliedAlpha:!0,blending:Vs,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new wt,this._oldClearAlpha=1,this._basic=new vn,this._fsQuad=new an(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ot(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new he({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ot(.5,.5)},direction:{value:new ot(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new he({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};uo.BlurDirectionX=new ot(1,0);uo.BlurDirectionY=new ot(0,1);var ja={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Iu=class extends Li{constructor(){super(),this.isOutputPass=!0,this.uniforms=Qe.clone(ja.uniforms),this.material=new Ur({name:ja.name,uniforms:this.uniforms,vertexShader:ja.vertexShader,fragmentShader:ja.fragmentShader}),this._fsQuad=new an(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},se.getTransfer(this._outputColorSpace)===pe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ha?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ua?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===da?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===fa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ma?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ws?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===pa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Lu=class{constructor(t,e,i){this.renderer=t,this.scene=e;let s=t.getDrawingBufferSize(new ot),r=new Me(s.x,s.y,{type:Fe,samples:4});this.composer=new Au(t,r),this.renderPass=new Ru(e,i),this.composer.addPass(this.renderPass),this.ao=new ho(e,i,s.x,s.y),this.ao.output=ho.OUTPUT.Default,this.ao.blendIntensity=.85,this.ao.updateGtaoMaterial({radius:.6,distanceExponent:1.4,thickness:1.2,scale:1,samples:12}),this.ao.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:16});let o=this.ao._overrideVisibility.bind(this.ao),a=this.sheet=new Bt(new Xi(3e3,3e3).rotateX(-Math.PI/2),new vn);a.visible=!1,a.position.y=-.9,e.add(a),this.smoky=0,this.ao._overrideVisibility=()=>{o(),a.visible=!this.indoors,e.traverse(c=>{c.userData.noAO&&c.visible&&(c.visible=!1,this.ao._visibilityCache.push(c))})};let l=this.ao._restoreVisibility.bind(this.ao);this.ao._restoreVisibility=()=>{l(),a.visible=!1},this.composer.addPass(this.ao),this.bloom=new uo(new ot(s.x/2,s.y/2),.35,.5,2.2),this.composer.addPass(this.bloom),this.composer.addPass(new Iu),this.aoWanted=!0}setCamera(t){this.renderPass.camera!==t&&(this.renderPass.camera=t,this.ao.camera=t,this.ao.gtaoMaterial.defines.PERSPECTIVE_CAMERA=t.isPerspectiveCamera?1:0,this.ao.gtaoMaterial.needsUpdate=!0,"PERSPECTIVE_CAMERA"in this.ao.pdMaterial.defines&&(this.ao.pdMaterial.defines.PERSPECTIVE_CAMERA=t.isPerspectiveCamera?1:0,this.ao.pdMaterial.needsUpdate=!0))}setSize(t,e){this.composer.setSize(t,e)}render(t,e=!1,i=0){this.indoors=e,this.smoky+=(i-this.smoky)*.2,this.ao.blendIntensity=.85*(1-this.smoky),this.ao.enabled=this.aoWanted&&!t,this.composer.render()}};var Du=class extends xn{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Ni;t.deleteAttribute("uv");let e=new Re({side:Xe}),i=new Re,s=new Kn(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Bt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new ui(t,i,6),a=new me;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Bt(t,fo(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Bt(t,fo(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let d=new Bt(t,fo(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);let f=new Bt(t,fo(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let m=new Bt(t,fo(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let p=new Bt(t,fo(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function fo(n){return new Jo({color:0,emissive:16777215,emissiveIntensity:n})}function Cg(n,t){let e=P0().filter(h=>new RegExp(n.get("models")).test(h)&&!h.endsWith("_tex")),i=new xn;i.background=new wt("#a9adb1"),i.environment=new Es(t).fromScene(new Du,.04).texture,i.environmentIntensity=.55,t.toneMappingExposure=1;let s=innerWidth,r=innerHeight,o=e.length,a=1;for(;Math.ceil(o/a)>Math.max(1,Math.floor(a*r/s+.001))&&a<60;)a++;o===1&&(a=s/r*1.05);let l=Math.ceil(o/a);document.head.insertAdjacentHTML("beforeend","<style>body > :not(#app) { display: none !important }</style>");let c=new sn(-a/2,a/2,a/2*r/s,-a/2*r/s,.1,100);c.zoom=+(n.get("zoom")||1),c.updateProjectionMatrix();let d=new A(1,.62,1.25).normalize();c.position.copy(d).multiplyScalar(40),c.lookAt(0,0,0),c.updateMatrixWorld(!0);let f=new A().setFromMatrixColumn(c.matrixWorld,0),m=new A().setFromMatrixColumn(c.matrixWorld,1);c.position.addScaledVector(f,+(n.get("cx")||0)).addScaledVector(m,+(n.get("cy")||0));let p=new gs("#fff0d8",2.6);p.position.set(-2,6,7);let g=new gs("#cfe0ff",1.6);g.position.set(3,3,-6),i.add(p,g);let x=ue.degToRad(+(n.get("turn")||0));e.forEach((h,u)=>{let v=ln(h).geo,y=new ut().makeRotationY(x),_=v.boundingBox.clone(),M=[];for(let L=0;L<8;L++)M.push(new A(L&1?_.max.x:_.min.x,L&2?_.max.y:_.min.y,L&4?_.max.z:_.min.z).applyMatrix4(y));let w=M.map(L=>L.dot(f)),S=M.map(L=>L.dot(m)),b=.92/Math.max(Math.max(...w)-Math.min(...w),Math.max(...S)-Math.min(...S)),E=_.getCenter(new A).applyMatrix4(y),R=f.clone().multiplyScalar(h===1?0:u%a-(a-1)/2).addScaledVector(m,(l-1)/2-Math.floor(u/a)),I=Ai(h,[y.clone().scale(new A(b,b,b)).setPosition(R.sub(E.multiplyScalar(b)))],{material:zi("still"),colors:[new wt("#5a6f96")],cull:!1});i.add(I)}),t.render(i,c),t.render(i,c),document.getElementById("loading")?.remove(),window.__ready=!0}var Ls={pose:"sail",wind:[-135,.38],time:"day"},Ka={pose:"action",wind:[-120,.3],time:"day"},Pg=[{title:"HMS Victory, 1805",at:[74,20,88],to:[0,21,0],drift:[-26,-4,6],fov:40,...Ls,text:"A first-rate ship of the line: 104 guns on three gun decks, and some 820 men. She is shown as she was in the year of Trafalgar, when she was already forty years afloat. The tour goes down through her decks to the hold, and then into action."},{title:"Figurehead",at:[44,8.5,15],to:[30,7.5,0],drift:[-3,.6,4],fov:40,...Ls,text:"Two cupids hold up the royal arms under a crown. This is a plainer figurehead, fitted in her great repair of 1800 to 1803. The oversized original had figures for the four continents.",source:'Wikipedia, "HMS Victory"'},{room:"Wheel",at:[-9.6,1.6,1.9],to:[-14.4,1,0],drift:[-.8,0,-.5],...Ls},{room:"Great cabin",at:[-24.1,1.55,2.9],to:[-27,.95,-.5],drift:[-.3,0,-1],...Ls},{room:"Galley (Brodie stove)",at:[18.9,1.5,3.7],to:[20.9,.9,0],drift:[.9,0,.1],...Ls},{room:"Crew messes",at:[1,1.5,1.4],to:[-5,.8,4.9],drift:[-.9,0,0],...Ls},{room:"Main hold",at:[1.2,2.6,.2],to:[9,.9,.6],drift:[.4,0,0],...Ls},{title:"Cleared for action",at:[34,9,62],to:[0,9,0],drift:[-22,1,2],fov:42,...Ka,animate:!0,fire:1,text:"The drum beats to quarters. Cabins are struck down, the galley fire is put out, the ports go up and the guns are run out. Then a rolling broadside from forward aft, each gun as it bears. A good crew needed about a minute and a half to load again."},{title:"The great guns",deck:"lower",at:[6.5,1.5,1.7],to:[-3,.8,5],drift:[-.6,0,0],...Ka,text:"The same deck where the men were eating. The mess tables are gone, and the 32-pounders, the heaviest guns of her main battery, stand run out through ports barely 1.4 m above the water."},{room:"Where Nelson fell",at:[-3.9,1.65,-.4],to:[-7.7,1.15,2.2],drift:[-.6,0,-.5],...Ka},{room:"Cockpit",at:[-12.1,1.5,.3],to:[-15.6,.85,0],drift:[-.7,0,-.2],...Ka},{room:"Midshipmen's berth (where Nelson died)",title:"Where Nelson died",at:[-12,1.45,-2.4],to:[-15,.6,-4.8],drift:[-.5,0,-.2],...Ka},{title:"Evening",at:[84,12,44],to:[0,21,0],drift:[-6,2,-16],fov:40,...Ls,time:"dusk",text:"That is the round of the ship. End the tour to look about for yourself: peel back her decks, set her sails to any wind, or walk her as one of the crew in sailor mode."}].map(n=>{if(!n.room)return n;let t=ji.find(e=>e.name===n.room);if(!t)throw new Error(`Tour: no room called ${n.room}`);return{title:t.name,deck:t.deck,text:t.note,source:t.source,...n}}),lw=.45,cw=3.2,Ig=n=>n*n*(3-2*n),hw=n=>5+n.text.split(/\s+/).length*.34,Nu=class{constructor(t,e=Pg){this.host=t,this.stops=e,this.active=!1,this.calm=matchMedia("(prefers-reduced-motion: reduce)").matches,this.eye=new A,this.look=new A,this.turn={x:0,y:0};let i=this.dark=document.createElement("div");i.id="tourDark";let s=this.bar=document.createElement("div");s.id="tour",s.setAttribute("role","region"),s.setAttribute("aria-label","Guided tour"),s.innerHTML=`<div class="time"><i></i></div>
      <div class="words" aria-live="polite"><h2></h2><div class="deck"></div><p></p><div class="src"></div></div>
      <div class="keys"><span class="count"></span><button data-k="back">Back</button><button data-k="pause">Pause</button><button data-k="next">Next</button><button data-k="end">End tour</button></div>`,document.body.append(i,s),this.$=l=>s.querySelector(l);let r={back:()=>this.go(this.i-1),next:()=>this.next(),pause:()=>this.setPaused(!this.paused),end:()=>this.end()};for(let l of s.querySelectorAll("button"))l.onclick=r[l.dataset.k];window.addEventListener("keydown",l=>{if(!this.active||l.ctrlKey||l.altKey||l.metaKey)return;let c={ArrowRight:"next",ArrowLeft:"back",Escape:"end",Space:"pause"}[l.code];!c||l.code==="Space"&&l.target.tagName==="BUTTON"||(l.preventDefault(),r[c]())});let o=null;t.canvas.addEventListener("pointerdown",l=>{this.active&&(o={id:l.pointerId,x:l.clientX,y:l.clientY})}),window.addEventListener("pointermove",l=>{if(!this.active||!o||l.pointerId!==o.id)return;let c=l.clientX-o.x,d=l.clientY-o.y;!o.moved&&Math.hypot(c,d)<5||(o.moved||(o.moved=!0,this.setPaused(!0)),this.turn.x+=c*.004,this.turn.y=ue.clamp(this.turn.y+d*.004,-.9,.9),o.x=l.clientX,o.y=l.clientY)});let a=l=>{o?.id===l.pointerId&&(o=null)};window.addEventListener("pointerup",a),window.addEventListener("pointercancel",a)}start(t=0,{cut:e=!1,paused:i=!1,stops:s=Pg}={}){this.active||(this.stops=s,this.restore=this.host.save(),this.active=!0,document.body.classList.add("touring"),this.i=-1,this.go(t,e),this.setPaused(i))}end(){this.active&&(this.active=!1,this.dark.style.opacity=0,document.body.classList.remove("touring"),this.restore())}next(){this.i>=this.stops.length-1?this.end():this.go(this.i+1)}setPaused(t){this.paused=t,this.$("[data-k=pause]").textContent=t?"Play":"Pause"}go(t,e=!1){if(t<0||t>=this.stops.length||t===this.i)return;let i=this.stops[this.i],s=this.stops[t];this.i=t,this.words(s),!(this.phase==="out"&&this.active&&i)&&(e||!i?this.arrive():!i.deck&&!s.deck&&this.shown===i&&i.pose===s.pose&&i.time===s.time&&i.fleet===s.fleet&&!this.calm?(this.fly={eye:this.eye.clone(),look:this.look.clone(),fov:this.host.camera.fov,k:0},this.set(s,!1)):(this.phase="out",this.k=0))}arrive(){this.fly=null,this.phase="in",this.k=0,this.set(this.stops[this.i],!0)}set(t,e){this.shown=t,this.t=0,this.fired=!1,this.turn.x=this.turn.y=0,this.host.state(t,e&&!t.animate)}words(t){this.$("h2").textContent=t.title,this.$(".deck").textContent=[t.clock,t.deck&&Pa[t.deck]].filter(Boolean).join(" \xB7 "),this.$("p").textContent=t.text,this.$(".src").textContent=t.source?`Source: ${t.source}`:"",this.$(".words").scrollTop=0,this.$(".count").textContent=`${this.i+1} of ${this.stops.length}`,this.$("[data-k=back]").disabled=this.i===0,this.$("[data-k=next]").textContent=this.i===this.stops.length-1?"Finish":"Next",this.$(".time i").style.width=0}point(t,e,i){return t.deck?this.host.ship.body.localToWorld(i.set(e[0],ct(t.deck,e[0])+e[1],e[2])):i.set(...e)}update(t){if(!this.active)return;this.phase&&(this.k=Math.min(1,this.k+t/lw),this.dark.style.opacity=this.phase==="out"?this.k:1-this.k,this.k>=1&&(this.phase==="out"?this.arrive():this.phase=null));let e=this.shown,{camera:i,target:s,ship:r}=this.host,o=hw(e);!this.paused&&this.phase!=="out"&&(this.t+=t,this.$(".time i").style.width=`${Math.min(100,this.t/o*100)}%`,this.t>=o&&(this.i<this.stops.length-1?this.go(this.i+1):this.setPaused(!0))),e.fire&&!this.fired&&!r.tween&&this.shown===e&&r.loaded(e.fire).length&&(this.fired=r.fireBroadside(e.fire));let a=this.calm?0:Ig(Math.min(1,this.t/o));this.point(e,e.at.map((m,p)=>m+(e.drift?.[p]??0)*a),this.eye),this.point(e,e.to,this.look);let l=e.fov??58,c=Math.tan(ue.degToRad(e.deck?21:20))/i.aspect;if(l=Math.max(l,Math.min(80,ue.radToDeg(Math.atan(c))*2)),this.fly){let m=this.fly;m.k=Math.min(1,m.k+t/cw);let p=Ig(m.k);this.eye.lerpVectors(m.eye,this.eye,p),this.look.lerpVectors(m.look,this.look,p),l=m.fov+(l-m.fov)*p,m.k>=1&&(this.fly=null)}if(this.turn.x||this.turn.y){let m=new A().subVectors(this.look,this.eye),p=new xs().setFromVector3(e.deck?m:m.negate());p.theta+=e.deck?this.turn.x:-this.turn.x,p.phi=ue.clamp(p.phi-this.turn.y,.25,e.deck?2.9:1.53),m.setFromSpherical(p),e.deck?this.look.copy(this.eye).add(m):this.eye.copy(this.look).add(m)}i.position.copy(this.eye),i.lookAt(this.look),i.fov=l;let d=window.innerWidth,f=window.innerHeight;i.setViewOffset(d,f,0,f*(i.aspect<1?.13:.09),d,f),i.updateMatrixWorld(),s.copy(this.look)}};var ss="Beatty, Authentic Narrative of the Death of Lord Nelson (1807)",Ja='Wikipedia, "Battle of Trafalgar"',Vf={pose:"trafalgar",wind:[-160,.22],time:"day"},er={wheel:!0,mizzen:!0},po={pose:"close",wind:[-160,.2],time:"day"},Qa=[{clock:"Morning",title:"The enemy in sight",at:[-62,26,38],to:[60,14,-8],drift:[14,3,-10],fov:42,...Vf,fleet:"sighted",text:"The Combined Fleet of France and Spain, thirty-three ships of the line, stretches across the eastern horizon. Nelson has twenty-seven, in two columns. He means to break the line in the middle and destroy that half before the rest can turn back. With so little wind it will take all morning to reach them.",source:`${Ja}; ${ss}`},{clock:"About 11:45",title:"England expects",deck:"poop",at:[-16.6,2.6,-3.6],to:[2,2.4,1.5],drift:[.8,.1,.8],...Vf,fleet:"signal",whole:"qd",text:'"England expects that every man will do his duty." Nelson wanted "confides"; Lieutenant Pasco, at the signal flags, asked for "expects", which was in the code book and needed no spelling out. Union flags fly from the stays, so that friends may be known in the smoke.',source:`${Ja}; ${ss}`},{clock:"11:50",title:"Under fire",at:[-52,24,-30],to:[80,9,-14],drift:[18,-2,4],fov:46,...Vf,fleet:"fire",hurt:{holes:.25},shoot:{rate:4,reach:620,splash:!0},text:'Eight or nine ships open on Victory as she comes on, bows first, unable to reply. Nelson\u2019s secretary is killed beside Hardy. One shot kills eight marines on the poop. A splinter tears the buckle from Hardy\u2019s shoe. "This is too warm work, Hardy, to last long."',source:ss},{clock:"12:04",title:"Through the line",at:[-58,17,-50],to:[6,9,-15],drift:[16,2,-6],fov:46,...po,hurt:{...er,holes:.45,wreck:!0},fleet:"rake",fire:-1,text:"She has lost about twenty men killed without firing a gun. Her mizzen topmast is over the side and her wheel is shot to pieces, so she is steered by the tiller, down in the gunroom. Now she passes close under the stern of Bucentaure, Villeneuve\u2019s flagship, and her port guns fire in turn through the cabin windows, down the whole length of the ship.",source:`${ss}; ${Ja} (which puts this at 12:45)`},{clock:"12:20",title:"Aboard the Redoutable",at:[66,33,-52],to:[4,9,12],drift:[-16,5,-4],fov:46,...po,hurt:{...er,holes:.6,wreck:!0},fleet:"aboard",fire:1,shoot:{rate:1.6,reach:700},text:'With her tiller ropes shot away, Victory runs aboard the Redoutable. Then Temeraire comes up on the Frenchman\u2019s other side, with Fougueux beyond: four ships of the line locked together, "as compact a tier as if they had been moored". Victory\u2019s guns touch the enemy\u2019s side.',source:ss},{clock:"1:15",title:"Nelson falls",deck:"qd",at:[-10.9,1.65,-.9],to:[-6,3,5],drift:[.35,0,-.2],...po,hurt:{...er,holes:.75},fleet:"aboard",snipe:!0,shoot:{rate:.8,reach:700},text:'Marksmen in Redoutable\u2019s mizzen top fire down on the quarterdeck, hardly fifteen yards away. Nelson is walking with Hardy, and turning, when a ball goes through his left shoulder and into his spine. "They have done for me at last, Hardy." Hardy hopes not. "Yes. My backbone is shot through."',source:ss},{clock:"Soon after",title:"The cockpit",deck:"orlop",at:[-12.1,1.5,.3],to:[-15.6,.85,0],drift:[-.7,0,-.2],...po,hurt:{...er,holes:.75},fleet:"aboard",text:'He is carried below with a handkerchief over his face, so that the crew shall not know. Below the waterline the surgeon, William Beatty, is working by lantern light, with about forty wounded brought to him at that moment. "Ah, Mr Beatty! You can do nothing for me."',source:ss},{clock:"1:30",title:"The Redoutable strikes",at:[70,33,-10],to:[4,6,13],drift:[-12,5,-4],fov:46,...po,hurt:{...er,holes:.85},fleet:"struck",shoot:{rate:1,reach:800},text:"Between Victory and Temeraire the Redoutable is beaten to a wreck, and hauls down her colours. She has lost more than three hundred men, and will sink in tow the following evening, when the gale comes on.",source:`${ss}; ${Ja} (which puts the surrender at 1:55)`},{clock:"4:30",title:"The death of Nelson",deck:"orlop",at:[-12,1.45,-2.4],to:[-15,.6,-4.8],drift:[-.5,0,-.2],...po,hurt:{...er,holes:1},fleet:"after",text:'Hardy has been down to tell him that the day is won. "Thank God, I have done my duty," he says again and again, for as long as he can speak. He dies two and three quarter hours by the surgeon\u2019s reckoning after he was hit, as the last distant guns are heard.',source:`${ss}. (From 1:15 to 4:30 is longer; Beatty gives both.)`},{clock:"Evening",title:"After the battle",at:[84,13,46],to:[10,15,10],drift:[-6,2,-18],fov:44,pose:"close",wind:[-160,.24],time:"dusk",hurt:{...er,holes:1},fleet:"after",text:"Twenty of the enemy\u2019s ships are taken, and not one of Nelson\u2019s. But a gale follows, and most of the prizes break their tow ropes, and many are lost. Victory, badly cut up, carries Nelson\u2019s body to Gibraltar and then home.",source:Ja}];var tl=(n,t,e,i,s)=>ag(n,t,(r,o)=>e(r/(n-1),o/(t-1)),(r,o)=>i(r/(n-1),o/(t-1)),s),Ds=n=>{let t=Math.sin(n*127.1+3.7)*43758.5;return t-Math.floor(t)},oe=(n,t,e)=>new A(n,t,e),Be=(n,t)=>{let e=new wt(t),i=n.attributes.position.count,s=new Float32Array(i*3);for(let a=0;a<i;a++)s.set([e.r,e.g,e.b],a*3);let r=n.index?n.toNonIndexed():n.clone(),o=new Float32Array(r.attributes.position.count*3);for(let a=0;a<o.length;a+=3)o.set([e.r,e.g,e.b],a);for(let a of Object.keys(r.attributes))["position","normal"].includes(a)||r.deleteAttribute(a);return r.setAttribute("color",new Qt(o,3)),r},Ji=(n,t,e,i,s,r,o)=>Be(new Ni(n,t,e).translate(i,s,r),o),Gf={french:["#17181a","#a8432c",2],french80:["#17181a","#c9a24a",2],spanish:["#1b1a18","#b98f3c",2],santisima:["#5e1d1a","#d8cfbd",4],santaana:["#131415","#26272a",3],british:["#1d2024","#d6b25e",2],british98:["#1d2024","#d6b25e",3]},Xf={2:7.6,3:9.2,4:9.9},mo=(n,t)=>1.75+t*2.08;function uw([n,t,e]){let i=document.createElement("canvas");i.width=2048,i.height=512;let s=i.getContext("2d"),r=Xf[e]+1.4,o=l=>512*(1-(l+1.6)/(r+1.6));s.fillStyle=n,s.fillRect(0,0,2048,512),s.fillStyle="#6b3d26",s.fillRect(0,o(-.1),2048,512);for(let l=0;l<e;l++)s.fillStyle=t,s.fillRect(0,o(mo(e,l)+.62),2048,o(0)-o(1.24));for(let l=-1;l<r;l+=.32)s.fillStyle="rgba(0,0,0,0.13)",s.fillRect(0,o(l),2048,1.5);for(let l=0;l<e;l++)for(let c=0;c<14;c++){let d=230+c*118+l%2*40;s.fillStyle="#0b0b0c",s.fillRect(d,o(mo(e,l)+.45),34,o(0)-o(.9))}let a=new xi(i);return a.colorSpace=qe,a.anisotropy=4,a}var _i=-27.6,el=28.6;function dw(n){let t=Xf[n],e=(o,a)=>-1.6+o*(t+1.6+(a<-13?1.4:0))+Ce(a),i=(o,a)=>Ts(a)*mh((o-_i)/(el-_i),a),s=[1,-1].map(o=>tl(48,9,(a,l)=>{let c=_i+a*(el-_i),d=e(l,c);return[c,d,o*i(c,d)]},(a,l)=>[a,l*(t+1.6)/(t+3)],o<0)),r=tr(s);return r.computeVertexNormals(),r}function fw(n,t,e,i){let s=[],r=Xf[n],o="#a98a58",a="#2a2320",l="#b5aa8e",c=(u,v)=>Ts(v)*mh((u-_i)/(el-_i),v),d=tl(24,2,(u,v)=>{let y=_i+u*(el-_i),_=r-1.2+Ce(y);return[y,_,(v*2-1)*c(y,_)]},(u,v)=>[u,v],!0);d.computeVertexNormals(),s.push(Be(d,o));let f=u=>r-1.2+Ce(u);if(!i){for(let[u,v]of[[-10,2.4],[3,3],[9,3.4],[16,2.2]])s.push(Ji(v+.4,.3,3,u,f(u)+.12,0,"#6e5534")),s.push(Ji(v,.34,2.6,u,f(u)+.13,0,"#1d1812"));for(let u=-6;u<=6;u+=.5)s.push(Ji(44,.02,.035,0,f(0)+.1,u,"#5c4a2f"));if(t!=="wreck")for(let u of[1.3,-1.3])s.push(Be(new $o(1,10,6,0,Math.PI*2,Math.PI/2,Math.PI/2).scale(4.2,1.1,1.05).translate(7,f(7)+1.7,u),"#5f4a30"));for(let u of[1,-1])for(let v=0;v<11;v++){let y=-20+v*4,_=c(y,f(y))-1.5;s.push(Be(li(oe(y,f(y)+.75,u*(_-1.1)),oe(y,f(y)+.75,u*(_+1.3)),.2,.14,6),"#141414"),Ji(.75,.5,1.5,y,f(y)+.35,u*(_-.3),"#7d3a26")),s.push(Ji(3.4,.45,.4,y,r+.25+Ce(y),u*c(y,r),"#8f8871"))}for(let u=0;u<(t==="wreck"?30:70);u++){let v=-24+Ds(u)*46,y=(Ds(u+200)-.5)*1.75*c(v,f(v)),_=t==="wreck"&&u%3===0,M=e==="britain"||!e?["#26365c","#a32a2a","#c9c0a8"][u%3]:["#26365c","#3a4a78","#c9c0a8","#7a3b2c"][u%4];if(_){s.push(Ji(1.1,.25,.42,v,f(v)+.2,y,M));continue}s.push(Ji(.24,.8,.32,v,f(v)+.42,y,"#cfc8b4"),Ji(.28,.62,.46,v,f(v)+1.1,y,M),Ji(.2,.26,.2,v,f(v)+1.55,y,"#b98a68"))}}let m=c(_i,5);s.push(Ji(.5,r+1.5,m*1.9,_i,(r+1.5)/2+1.6,0,a));for(let u=1;u<Math.min(3,n)+1;u++)for(let v=-4;v<=4;v++)s.push(Ji(.16,1.05,m*.15,_i-.27,mo(n,u)+.55,v*m*.2,"#8fa3ad"));for(let u=1;u<Math.min(3,n)+2;u++)s.push(Ji(.3,.16,m*1.94,_i-.27,mo(n,u)-.3,0,"#c39a45"));if(!i)for(let u of[1,-1])for(let v=0;v<n;v++)for(let y=0;y<14;y++){let _=_i+(el-_i)*(247+y*118+v%2*40)/2048,M=mo(n,v)+Ce(_),w=c(_,M);s.push(Be(li(oe(_,M,u*(w-.4)),oe(_,M,u*(w+.75)),.2,.15,6),"#141414"))}let p=t==="wreck",g=Object.keys(ti).map(u=>Zs(u)),x=oe(21.5,r+.3,0),h=oe(p?34:47,r+(p?7:14.5),0);if(s.push(Be(li(x,h,.45,.2,7),o)),g.forEach((u,v)=>{let y=u.h,_=r-1.5,M=p?[15,11.5,19][v]:y.lowerHead;if(s.push(Be(li(oe(u.x,_,0),oe(u.x-.4,M,0),u.rl0,u.rl1,8),o)),p){let b=v===1?1:-1,E=oe(u.x+5-v*4,-.5,b*21);s.push(Be(li(oe(u.x,M-.4,0),E,.33,.18,7),o)),s.push(Be(li(oe(u.x-6,r,b*6),oe(u.x+7,1.2,b*15),.2,.14,6),o));let R=tl(6,6,(I,L)=>[u.x-6+I*11,r+.7-L*(r+.2)+Math.sin(I*9+L*5)*.35,b*(6.9+L*6+Math.sin(I*7)*.5)],(I,L)=>[I,L]);R.computeVertexNormals(),s.push(Be(R,l));return}s.push(Be(li(oe(u.x+.4,y.topmastHeel,0),oe(u.x+.1,y.topmastHead,0),u.rt0,u.rt1,7),o),Be(li(oe(u.x+.5,y.tgHeel,0),oe(u.x+.3,y.poleHead,0),u.rg0,u.rg1,6),o)),s.push(Ji(y.topLen,.22,y.topW,u.x,y.topY,0,a));for(let b of[1,-1]){let R=L=>{let N=u.x-L*1.15-.2;return oe(N,r+.3,b*(Tt(N,r)+.5))},I=oe(u.x-.2,y.topY+1.6,b*.4);for(let L=0;L<7;L+=i?3:1)s.push(Be(li(R(L),I,.05,.05,3),a));if(!i)for(let L=1;L<16;L++)s.push(Be(li(R(0).lerp(I,L/17),R(6).lerp(I,L/17),.022,.022,3),a));if(!i)for(let L=0;L<3;L++)s.push(Be(li(oe(u.x-.6*L+.4,y.topY,b*y.topW*.48),oe(u.x,y.crossY+1.5,b*.25),.035,.035,3),a))}s.push(Be(li(oe(u.x+.4,y.topY+2,0),v===0?x.clone().lerp(h,.5):oe(g.find(b=>b.x>u.x+3&&b.x<u.x+25)?.x??u.x+15,r+1,0),.07,.07,4),a));let w=t==="sail"?["topsail","topgallant","course"]:["topsail"],S=u.yards.filter(b=>b.name!=="royal");S.forEach((b,E)=>{let R=w.includes(b.name)||b.name==="course"?b.ySet:b.yLow,I=u.x+.9,L=b.L*.94;if(s.push(Be(li(oe(I,R,0),oe(I,R,L/2),b.r,b.r*.5,6),o),Be(li(oe(I,R,0),oe(I,R,-L/2),b.r,b.r*.5,6),o)),!w.includes(b.name)||b.name==="course"&&u.name==="mizzen"){s.push(Be(li(oe(I,R+.3,-L*.44),oe(I,R+.3,L*.44),.26,.26,6),l));return}let N=S[E-1],P=N?N.ySet+.5:r+3.5,F=N?N.L*.88:L*.96,U=tl(8,8,(V,J)=>{let H=V*2-1;return[I+.3+2.1*Math.sin(Math.PI*Math.min(1,J*.8+.1))*(1-H*H*.55),R+(P-R)*J+J*H*H*-.6,H*(L*.46+(F*.5-L*.46)*J)]},(V,J)=>[V,J]);U.computeVertexNormals(),s.push(Be(U,l))})}),!p)for(let[u,v]of[[.55,.62],[.95,.9]]){let y=g.find(b=>b.name==="fore"),_=x.clone().lerp(h,u),M=oe(y.x+1.5,y.h.topmastHead*v,0),w=oe(y.x+5,r+5,1.6),S=new $t().setFromPoints([_,M,w]);S.setIndex([0,1,2]),S.computeVertexNormals(),s.push(Be(S,l))}if(e&&!p){let u=oe(_i-1.5,r+9.5,0),v=7,y=3.9;s.push(Be(li(oe(_i+.5,r+1,0),oe(_i-1.6,r+9.8,0),.12,.07,5),o));let _=(M,w,S,b,E,R=0)=>{let I=tl(6,2,(L,N)=>{let P=M+(w-M)*L;return[u.x+P*v*.9,u.y-(S+(b-S)*N)*y-P*.9,Math.sin(P*7)*.4*P+1.4*P+R]},(L,N)=>[L,N]);I.computeVertexNormals(),s.push(Be(I,E))};if(e==="france"&&(_(0,1/3,0,1,"#1f3277"),_(1/3,2/3,0,1,"#e9e6dc"),_(2/3,1,0,1,"#b3202a")),e==="spain"&&(_(0,1,0,.25,"#b3202a"),_(0,1,.25,.75,"#e0b13a"),_(0,1,.75,1,"#b3202a")),e==="britain"){_(0,1,0,1,"#ece9df");for(let M of[.03,-.03])_(0,1,.44,.56,"#b3202a",M),_(.46,.54,0,1,"#b3202a",M),_(0,.44,0,.42,"#1f3277",M)}}return tr(s)}var qf=Math.PI/2,Yf=0,pw=new Set([1,3,6,7,9,14,15,18,22,24,26,28,30,31,32]),Uu=(n,t={})=>Array.from({length:33},(e,i)=>{let s=pw.has(i)?"spain":"france",r=i===9?"santisima":i===18?"santaana":i===10?"french80":s==="spain"?"spanish":"french";return{id:{9:"Santisima Trinidad",10:"Bucentaure",11:"Redoutable",18:"Santa Ana"}[i],kind:r,flag:s,rig:"sail",x:n+(Ds(i)-.5)*130+((i-14)/14)**2*-90,z:(i-10.4)*165+(Ds(i+40)-.5)*50,h:qf+(Ds(i+80)-.5)*.2,vx:-1.3,...t}}),Fu=(n=11,t=-170,e="sail")=>Array.from({length:n},(i,s)=>({id:s?void 0:"Temeraire",kind:s<2?"british98":"british",flag:"britain",rig:e,x:t-s*185,z:45+(Ds(s+7)-.5)*90,h:Yf+(Ds(s)-.5)*.12})),Wf=n=>Array.from({length:15},(t,e)=>({id:e?void 0:"Royal Sovereign",kind:e?"british":"british98",flag:"britain",rig:"sail",x:n-e*170,z:1300+e*25+(Ds(e+60)-.5)*80,h:Yf})),Lg=(n,t="action")=>[{id:"Redoutable",kind:"french",flag:"france",rig:n,x:14,z:15.7,h:Yf,s:.93},{id:"Temeraire",kind:"british98",flag:"britain",rig:t,x:6,z:31.2,h:.03,s:.98},{id:"Fougueux",kind:"french",flag:"france",rig:"wreck",x:12,z:46.6,h:.02,s:.93}],Dg=[{id:"Bucentaure",kind:"french80",flag:"france",rig:"wreck",x:30,z:-230,h:1.2},{id:"Santisima Trinidad",kind:"santisima",flag:"spain",rig:"action",x:190,z:-330,h:1.4,s:1.05},{kind:"british",flag:"britain",rig:"action",x:-70,z:-300,h:1},{kind:"british98",flag:"britain",rig:"action",x:90,z:-420,h:1.5},{kind:"french",flag:"france",rig:"action",x:420,z:-120,h:1.9},{kind:"british",flag:"britain",rig:"action",x:350,z:330,h:.5},{kind:"spanish",flag:"spain",rig:"action",x:430,z:420,h:1.1},{kind:"french",flag:"france",rig:"wreck",x:260,z:620,h:2.2},{kind:"british",flag:"britain",rig:"action",x:160,z:700,h:.3},{id:"Santa Ana",kind:"santaana",flag:"spain",rig:"wreck",x:300,z:1050,h:1.4},{id:"Royal Sovereign",kind:"british98",flag:"britain",rig:"wreck",x:240,z:1080,h:1.3},...Array.from({length:9},(n,t)=>({kind:"french",flag:"france",rig:"sail",x:700+t*60,z:-900-t*170,h:2.4}))],mw={sighted:()=>[...Uu(2500),...Fu(),...Wf(-150)],signal:()=>[...Uu(1250),...Fu(),...Wf(850)],fire:()=>[...Uu(360),...Fu(),...Wf(1250)],rake:()=>[...Uu(0).filter((n,t)=>t!==10&&t!==11&&t!==12),{id:"Bucentaure",kind:"french80",flag:"france",rig:"action",x:13,z:-44,h:qf,vx:-1.1},{id:"Redoutable",kind:"french",flag:"france",rig:"action",x:62,z:74,h:qf+.15,vx:-1.1,s:.93},...Fu(11,-150,"action")].map(n=>n.id==="Santisima Trinidad"?{...n,x:60,z:-250}:n),aboard:()=>[...Lg("action"),...Dg],struck:()=>[...Lg("wreck"),...Dg],after:()=>[{id:"Redoutable",kind:"french",flag:"",rig:"wreck",x:120,z:95,h:.7,s:.93},{id:"Temeraire",kind:"british98",flag:"britain",rig:"wreck",x:30,z:210,h:.4},{id:"Bucentaure",kind:"french80",flag:"",rig:"wreck",x:260,z:-160,h:1.6},{kind:"santisima",flag:"",rig:"wreck",x:420,z:-330,h:1.1,s:1.05},{kind:"british",flag:"britain",rig:"action",x:-160,z:-200,h:.6},{kind:"british",flag:"britain",rig:"action",x:330,z:330,h:.2},{kind:"spanish",flag:"",rig:"wreck",x:520,z:420,h:2},{kind:"british",flag:"britain",rig:"action",x:640,z:180,h:.9},{kind:"french",flag:"",rig:"wreck",x:-260,z:420,h:2.4}]},ku=class{constructor(t,e,i){this.group=new Wt,this.group.name="fleet",this.group.visible=!1,t.add(this.group),this.sea=e,this.effects=i,this.ships=[],this.guns=0,this.scene=null,this.hulls={},this.uppers={},this.mats={},this.works=new Re({vertexColors:!0,roughness:.85,side:Oe}),this.o=new me,this.o.rotation.order="YXZ"}set(t){if(t===this.scene)return;this.scene=t;for(let s of[...this.group.children])this.group.remove(s),s.dispose();this.ships=t?mw[t]():[],this.group.visible=this.ships.length>0;let e=new Map,i=(s,r,o)=>{e.has(s)||e.set(s,{make:r,list:[]}),e.get(s).list.push(o)};for(let s of this.ships){s.obj=new ut;let r=Gf[s.kind][2],o=Math.hypot(s.x,s.z)>260;i(`h|${s.kind}|${o}`,()=>[this.hulls[r]??=dw(r),this.mats[s.kind]??=new Re({map:uw(Gf[s.kind]),roughness:.75,side:Oe})],s);let a=`${r}|${s.rig}|${s.flag}|${o}`;i(`u|${a}`,()=>[this.uppers[a]??=fw(r,s.rig,s.flag,o),this.works],s)}this.meshes=[...e].map(([s,{make:r,list:o}])=>{let a=new ui(...r(),o.length);return a.frustumCulled=!1,a.castShadow=a.receiveShadow=!s.endsWith("true"),a.userData.noAO=s.endsWith("true"),this.group.add(a),{m:a,list:o}})}update(t,e){if(this.ships.length){this.ships.forEach((i,s)=>{let r=this.o,o=i.x+(i.vx??0)*t,a=i.z+(i.vz??0)*t,c=Math.hypot(o,a)<400?(this.sea.heightAt(o,a)+this.sea.heightAt(o+14,a)+this.sea.heightAt(o-14,a))/3:0;r.position.set(o,c*.7,a),r.rotation.set(.03*Math.sin(e*.62+s*1.9),i.h,.012*Math.sin(e*.5+s)),r.scale.setScalar(i.s??1),r.updateMatrix(),i.obj.copy(r.matrix)});for(let{m:i,list:s}of this.meshes)s.forEach((r,o)=>i.setMatrixAt(o,r.obj)),i.instanceMatrix.needsUpdate=!0}}shoot(t,{rate:e,reach:i=900,splash:s=!1},r){for(this.guns+=t*e;this.guns>=1;){this.guns--;let o=this.ships.filter(h=>h.rig!=="wreck"&&(h.kind.startsWith("british")?!h.id:!0)&&Math.hypot(h.obj.elements[12],h.obj.elements[14])<i);if(!o.length)return;let a=o[Math.floor(Math.random()*o.length)],l=Gf[a.kind][2],c=-20+Math.random()*40,d=mo(l,Math.floor(Math.random()*l))+Ce(c),f=a.obj.elements,m=!a.kind.startsWith("british"),p=Math.sign(-f[12]*f[8]+-f[14]*f[10])*(m?1:-1)||1,g=oe(c,d,p*(Tt(c,d)+.8)).applyMatrix4(a.obj),x=oe(0,0,p).transformDirection(a.obj);if(this.effects.gunshot(g,x,r),s&&m){let h=-38+Math.random()*85,u=(Math.random()<.5?-1:1)*(12+Math.random()*30);this.effects.splash(oe(h,this.sea.heightAt(h,u),u))}}}snipe(t,e){this.shots=(this.shots??0)+t*2.2;let i=this.ships.find(s=>s.id==="Redoutable");for(;this.shots>=1&&i;){this.shots--;let s=Zs("mizzen"),r=oe(s.x+(Math.random()-.5)*3,s.h.topY+1.4,-s.h.topW*.45).applyMatrix4(i.obj);this.effects.musket(r,oe(-6,9,2).sub(r).normalize(),e)}}};var Hi=(n,t)=>n+Math.random()*(t-n),zu=class{constructor(){this.on=!1,this.ctx=null,this.creakIn=2,this.gullIn=6}setOn(t){this.on=t,t&&!this.ctx&&this.build(),this.ctx&&(t&&this.ctx.resume(),this.master.gain.setTargetAtTime(t?.8:0,this.ctx.currentTime,.15),clearTimeout(this.rest),t||(this.rest=setTimeout(()=>this.ctx.suspend(),900)))}build(){let t=this.ctx=new(window.AudioContext||window.webkitAudioContext);this.master=t.createGain(),this.master.gain.value=0;let e=t.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=8,this.master.connect(e).connect(t.destination),this.meter=t.createAnalyser(),e.connect(this.meter),this.muffle=t.createBiquadFilter(),this.muffle.type="lowpass",this.muffle.frequency.value=18e3,this.air=t.createGain(),this.air.connect(this.muffle).connect(this.master),this.below=t.createGain(),this.below.gain.value=.25,this.below.connect(this.master);let i=t.sampleRate*5;this.white=t.createBuffer(1,i,t.sampleRate),this.brown=t.createBuffer(1,i,t.sampleRate);let s=this.white.getChannelData(0),r=this.brown.getChannelData(0),o=0;for(let c=0;c<i;c++)s[c]=Math.random()*2-1,o=(o+.02*s[c])/1.02,r[c]=o*3.5;let a=t.sampleRate>>2;for(let c of[s,r])for(let d=0;d<a;d++){let f=d/a;c[i-a+d]=c[i-a+d]*Math.sqrt(1-f)+c[d]*Math.sqrt(f)}let l=(c,d,f,m,p)=>{let g=t.createBufferSource(),x=t.createBiquadFilter(),h=t.createGain();return g.buffer=c,g.loop=!0,g.loopStart=.25,g.loopEnd=5,x.type=d,x.frequency.value=f,x.Q.value=m,h.gain.value=0,g.connect(x).connect(h).connect(p),g.start(0,Hi(.3,4)),{f:x.frequency,g:h.gain}};this.beds={sea:l(this.brown,"lowpass",520,.3,this.air),hiss:l(this.white,"bandpass",1500,.4,this.air),wash:l(this.white,"bandpass",700,.5,this.air),wind:l(this.white,"bandpass",320,.9,this.air),rigging:l(this.white,"bandpass",760,14,this.air),rain:l(this.white,"highpass",2600,.3,this.air),hull:l(this.brown,"lowpass",190,.6,this.below)},document.addEventListener("visibilitychange",()=>{this.on&&(document.hidden?t.suspend():t.resume())})}update(t,e){if(!this.on)return;let i=this.ctx.currentTime,s=this.beds,r=(d,f,m=.4)=>d.setTargetAtTime(f,i,m),o=.8+.2*Math.sin(i*.37)+.16*Math.sin(i*.91+1),a=.75+.25*e.crest;r(this.muffle.frequency,e.under?420:18e3,.2),r(this.air.gain,e.under?.75:1),r(this.below.gain,e.under?1:.22);let l=Math.min(1,e.wind/20),c=Math.min(1,e.waves/3.5);r(s.sea.g,(.1+.5*c)*a),r(s.hiss.g,(.012+.07*c)*a*a),r(s.wash.g,.09*Math.min(1,e.speed/4.5)*a),r(s.wash.f,550+90*e.speed),r(s.wind.g,.02+.55*l*l*o),r(s.wind.f,240+420*l*o),r(s.rigging.g,.9*Math.max(0,l-.35)**1.5*o),r(s.rigging.f,560+520*l*o),r(s.rain.g,.13*e.rain),r(s.hull.g,.25+.6*c*a),this.creakIn-=t*(.5+Math.min(3,Math.abs(e.roll)*22+c)),this.creakIn<=0&&(this.creakIn=Hi(1.2,4.5),this.creak()),this.gullIn-=t,this.gullIn<=0&&(this.gullIn=Hi(7,24),!e.night&&e.rain<.3&&this.gull())}shape(t,e,i=this.ctx.currentTime){let s=this.ctx.createGain();s.gain.setValueAtTime(1e-4,i);for(let[r,o]of t)s.gain.exponentialRampToValueAtTime(Math.max(o,1e-4),i+r);return s.connect(e),s}burst(t,e,i,s,r,o,a,l=this.ctx.currentTime){let c=this.ctx.createBufferSource(),d=this.ctx.createBiquadFilter();c.buffer=t,c.loop=!0,d.type=e,d.frequency.setValueAtTime(i,l),d.frequency.exponentialRampToValueAtTime(s,l+r),c.connect(d).connect(this.shape(o,a,l)),c.start(l,Hi(0,4)),c.stop(l+r+.1)}tone(t,e,i,s,r,o,a=this.ctx.currentTime){let l=this.ctx.createOscillator();l.type=t,l.frequency.setValueAtTime(e,a),l.frequency.exponentialRampToValueAtTime(i,a+s),l.connect(this.shape(r,o,a)),l.start(a),l.stop(a+s+.05)}creak(){let t=this.ctx,e=t.currentTime,i=Hi(.35,1.1),s=t.createOscillator(),r=t.createBiquadFilter(),o=Hi(.05,.16);s.type="sawtooth",s.frequency.setValueAtTime(Hi(28,60),e);for(let a=1;a<=6;a++)s.frequency.linearRampToValueAtTime(Hi(30,95),e+i*a/6);r.type="bandpass",r.Q.value=7,r.frequency.setValueAtTime(Hi(330,720),e),r.frequency.linearRampToValueAtTime(Hi(330,720),e+i),s.connect(r).connect(this.shape([[i*.25,o],[i*.8,o*.6],[i,1e-4]],this.below,e)),s.start(e),s.stop(e+i+.05)}gull(){let t=this.ctx.currentTime,e=2+Math.floor(Hi(0,4)),i=Hi(.9,1.2),s=Hi(.008,.028);for(let r=0;r<e;r++){let o=t+r*Hi(.33,.42);this.tone("triangle",1500*i,850*i,.28,[[.05,s],[.16,s*.7],[.28,1e-4]],this.air,o),this.tone("sawtooth",1480*i,860*i,.26,[[.05,s*.25],[.26,1e-4]],this.air,o)}}gun(t=1){if(!this.on)return;let e=.55*t;this.burst(this.white,"lowpass",3800,140,.5,[[.004,e],[.12,e*.3],[.5,1e-4]],this.air),this.burst(this.brown,"lowpass",500,60,2.4,[[.01,e*1.6],[.5,e*.5],[2.4,1e-4]],this.air),this.tone("sine",92,30,.7,[[.006,e*1.5],[.7,1e-4]],this.air)}musket(){this.on&&this.burst(this.white,"bandpass",2600,700,.16,[[.002,.2],[.03,.06],[.16,1e-4]],this.air)}bell(){if(this.on)for(let[t,e,i]of[[.5,.05,3.4],[1,.17,3],[1.19,.08,2.4],[1.5,.06,1.9],[2,.1,1.6],[2.74,.05,.9],[4.07,.03,.5]])this.tone("sine",620*t,619*t,i,[[.003,e],[i,1e-4]],this.air)}thunder(t,e){if(!this.on)return;let i=this.ctx.currentTime+t,s=.9*Math.min(1,e);e>.8&&this.burst(this.white,"lowpass",2600,200,.7,[[.01,s*.4],[.7,1e-4]],this.air,i),this.burst(this.brown,"lowpass",260,60,5.5,[[.08,s],[.7,s*.35],[1.3,s*.8],[2.4,s*.3],[3.1,s*.45],[5.5,1e-4]],this.air,i)}level(){if(!this.ctx)return 0;let t=new Float32Array(this.meter.fftSize);return this.meter.getFloatTimeDomainData(t),Math.sqrt(t.reduce((e,i)=>e+i*i,0)/t.length)}};var gw=32;function xw(){let n=new URLSearchParams(location.search),t=matchMedia("(pointer: coarse)").matches,e=t&&Math.min(screen.width,screen.height)<900?"low":"high",i=n.get("quality")||localStorage.getItem("victory-quality")||e,s=new uh({antialias:i!=="low",preserveDrawingBuffer:n.has("shot")});if(s.setPixelRatio(Math.min(window.devicePixelRatio,i==="high"?2:i==="medium"?1.5:1)),s.setSize(window.innerWidth,window.innerHeight),s.toneMapping=Ws,s.toneMappingExposure=.55,s.shadowMap.enabled=!0,s.shadowMap.type=Hs,document.getElementById("app").appendChild(s.domElement),R0(s,e==="low"?512:1024),n.has("models")){Cg(n,s);return}let r=new xn,o=new ei(40,window.innerWidth/window.innerHeight,.15,9e3);r.userData.camera=o;let a=null,l=new _h(s,r),c=l.sun;l.setTime("day");let d=r.environment,f=new Lh(d,e==="low");r.add(f.mesh);let m=new mu(r,l,e==="low"),p=new zu;m.onThunder=(B,it)=>p.thunder(B,it);let g=new pu(r,f,e==="low");r.add(g.root);let x=new ku(r,f,g.effects);g.effects.onMusket=()=>p.musket(),g.fittings.onStroke=()=>p.bell(),g.effects.onShot=B=>p.gun(U.active?.8:ue.clamp(60/o.position.distanceTo(B),.06,1));let h=document.getElementById("info");function u(B){h.innerHTML=`<span class="close">\xD7</span><h2>${B.name}</h2><div class="deck">${Pa[B.deck]}</div>
      <div>${B.note}</div>${B.source?`<div class="src">Source: ${B.source}</div>`:""}`,h.style.display="block",h.querySelector(".close").onclick=()=>{h.style.display="none"}}let v=new bu(g.body,document.body,B=>U.active?u(B):N(B));g.clearables.push(v),v.setCleared(g.isCleared);let y=new vu(g,c,v),_=new vh(o,s.domElement);_.enableDamping=!0,_.dampingFactor=.08,_.maxPolarAngle=Math.PI*.495,_.minDistance=.8,_.maxDistance=600;let M={quarter:[[78,24,96],[0,22,0]],broadside:[[4,18,132],[2,24,0]],bow:[[92,14,34],[12,20,0]],stern:[[-84,20,-46],[-14,16,0]],deck:[[-21,15.5,7],[10,9,0]],aloft:[[30,76,52],[0,30,0]],galleries:[[-44,9,24],[-26,7,0]],head:[[44,9,16],[30,8,0]],inside:[[-26,34,46],[0,2,0]]},w=!0;function S(B,it=!1){let mt=M[B];if(!mt)return;let Jt=new A(...mt[0]),zt=new A(...mt[1]);it?(o.position.copy(Jt),_.target.copy(zt)):b={p0:o.position.clone(),t0:_.target.clone(),p1:Jt,t1:zt,k:0}}let b=null,E=n.get("ui")==="0"?null:new xu({onPose:B=>{g.setPose(B),J==="day"&&H("day");let it=Bi[B].wind;it&&R(it.dir,it.str)},onTour:()=>j.start(),onBattle:()=>j.start(0,{stops:Qa}),onWeather:B=>F(B),onSound:B=>p.setOn(B),onView:B=>S(B),onFire:B=>g.fireBroadside(B),onWind:(B,it)=>g.setWind(B,it),wind:{dir:+(n.get("wind")??-135),str:+(n.get("windStr")??.6)},levels:Object.keys(Of),onLevel:B=>{P(!1),I(B)},rooms:Object.entries(Pa).map(([B,it])=>[it,ji.filter(mt=>mt.deck===B).map(mt=>mt.name)]),onRoom:B=>{let it=ji.find(mt=>mt.name===B);it?N(it):P()},onWhole:B=>U.setWhole(B),onLabels:B=>v.setEnabled(B),onCut:B=>{P(!1),y.setCut(B)},onXray:B=>y.setXray(B),onMode:B=>Z(B),onTime:B=>H(B),onQuality:B=>Q(B),touch:t,poses:g.poseNames(),views:Object.keys(M)});function R(B,it,mt=!1){g.setWind(B,it,mt),E?.windSet(B,it)}function I(B){y.setLevel(B),v.setLevel(B),E?.setLevel(B)}let L=null;function N(B,it=!1){if(u(B),U.active){U.goTo(B),E?.setRoom("");return}L??={level:y.level,cutZ:y.cutZ},y.xray&&y.setXray(!1),y.setCutPlane(1e5,1);let mt=Ah(B),Jt=mt.lo.clone().add(mt.hi).multiplyScalar(.5);Jt.y+=mt.deck.x+mt.deck.y*Jt.x,y.setLevel("all"),y.openBox(mt),E?.setLevel("all"),v.setLevel(bh[B.deck]),v.setHere(B.name),g.stock.setWhole(B.deck),E?.setRoom(B.name);let zt=o.position.clone().sub(_.target).setY(0),jt=(zt.z<0?-1:1)*ue.degToRad(zt.x<0?125:55),Yt=ue.clamp(Math.max(mt.hi.x-mt.lo.x,mt.hi.z-mt.lo.z)*2.6,24,44),kt=.7,ae=new A(Math.cos(jt)*Math.cos(kt),Math.sin(kt),Math.sin(jt)*Math.cos(kt)).multiplyScalar(Yt).add(Jt);it?(o.position.copy(ae),_.target.copy(Jt)):b={p0:o.position.clone(),t0:_.target.clone(),p1:ae,t1:Jt,k:0}}function P(B=!0){L&&(y.openBox(null),v.setHere(null),g.stock.setWhole(null),E?.setRoom(""),h.style.display="none",B&&(I(L.level),y.setCutPlane(L.cutZ,1)),L=null)}window.addEventListener("keydown",B=>{B.code==="Escape"&&!U.active&&!j.active&&P()});function F(B,it=!1){m.set(B,it),E?.setWeather(m.name)}let U=new Su({ship:g,cut:y,rooms:v,renderer:s,ui:E,onWind:(B,it)=>R(B,it)});l.nightMaterials.push(...g.nightMaterials);let V=new yh(g,g.lanterns),J="day";function H(B){J=B,l.setTime(B,f,Bi[g.pose].sun),g.wake.uniforms.uLight.value=l.light*(l.night>.9?.45:1),g.effects.light=l.light,g.night=l.night,f.uniforms.uLight.value=l.light,f.deep.material.color.set("#0b2f40").multiplyScalar(l.light),E?.setTime(B),a&&at()}function Z(B){B==="sailor"&&!U.active&&(P(),U.enter(),_.enabled=!1),B==="free"&&U.active&&(U.exit(),_.enabled=!0)}E?.setMode("free");let j=new Nu({ship:g,camera:o,canvas:s.domElement,target:_.target,save(){let B=U.active;Z("free"),P(),b=null;let it={weather:m.name,pose:g.pose,wind:{...g.windTarget},time:J,level:y.level,cutZ:y.cutZ,xray:y.xray,p:o.position.clone(),t:_.target.clone(),fov:o.fov};return h.style.display="none",_.enabled=!1,it.xray&&y.setXray(!1),y.setCutPlane(1e5,1),I("all"),F("auto",!0),()=>{F(it.weather,!0),g.stock.setWhole(null),x.set(null),g.damage.set(),g.readyGuns(),g.setPose(it.pose,!0),E?.setPose(it.pose),R(it.wind.dir,it.wind.str,!0),H(it.time),I(it.level),y.setCutPlane(it.cutZ,1),it.xray&&y.setXray(!0),o.position.copy(it.p),_.target.copy(it.t),o.fov=it.fov,o.clearViewOffset(),_.enabled=!0,B&&Z("sailor")}},state(B,it){x.set(B.fleet??null),g.damage.set(B.hurt);let mt=g.pose!==B.pose;(mt||it&&g.tween)&&g.setPose(B.pose,it),g.readyGuns(),R(...B.wind,it),(mt||J!==B.time)&&H(B.time),g.stock.setWhole(B.whole??B.deck??null)}});g.setPose(n.get("pose")||"sail",!0);{let B=Bi[g.pose].wind,it=+(n.get("wind")??B?.dir??-135),mt=+(n.get("windStr")??B?.str??.6);g.setWind(it,mt,!0),E?.windSet(it,mt)}if(H(n.get("time")||"day"),S(n.get("view")||"quarter",!0),n.has("cam")){let B=n.get("cam").split(",").map(Number);o.position.set(B[0],B[1],B[2]),_.target.set(B[3],B[4],B[5])}if(E?.setPose(g.pose),F(n.get("weather")||"auto",!0),n.has("level")&&(y.setLevel(n.get("level")),v.setLevel(n.get("level")),E?.setLevel(n.get("level"))),n.has("cut")&&y.setCut(+n.get("cut")),n.has("room")){let B=ji.find(it=>it.name.toLowerCase().startsWith(n.get("room").toLowerCase()));B&&N(B,!0)}n.has("xray")&&y.setXray(!0),n.has("fire")&&setTimeout(()=>g.fireBroadside(n.get("fire")==="port"?-1:1),300),n.get("mode")==="sailor"&&(n.has("peel")&&U.setWhole(!1),n.has("sx")&&(U.sailor.x=+n.get("sx"),U.sailor.z=+n.get("sz"),U.sailor.level=n.get("sl")||"qd"),n.has("zoom")&&(U.zoom=+n.get("zoom")),Z("sailor"),E?.setMode("sailor")),a=new Lu(s,r,o);function Q(B){i=B,localStorage.setItem("victory-quality",B),s.setPixelRatio(Math.min(window.devicePixelRatio,B==="high"?2:B==="medium"?1.5:1)),s.setSize(window.innerWidth,window.innerHeight),a.setSize(window.innerWidth,window.innerHeight),a.aoWanted=B==="high";let it=B==="low"?0:4;for(let Jt of[a.composer.renderTarget1,a.composer.renderTarget2])Jt.samples!==it&&(Jt.samples=it,Jt.dispose());s.shadowMap.enabled=B!=="low",g.stock.setSparse(B==="low"),wn.uRoomDither.value=B==="low"?1:0;let mt=B==="high"?4096:2048;l.sun.shadow.mapSize.x!==mt&&(l.sun.shadow.mapSize.set(mt,mt),l.sun.shadow.map?.dispose(),l.sun.shadow.map=null),r.traverse(Jt=>{if(Jt.material)for(let zt of[].concat(Jt.material))zt.needsUpdate=!0}),E?.setQuality(B)}function at(){a.bloom.enabled=l.night>.9&&i!=="low",a.bloom.threshold=.75,a.bloom.strength=.55}at(),Q(i),n.has("battle")?j.start(ue.clamp(Math.round(+n.get("battle")||1),1,Qa.length)-1,{cut:!0,paused:n.has("shot"),stops:Qa}):n.has("tour")&&j.start(ue.clamp(Math.round(+n.get("tour")||1),1,j.stops.length)-1,{cut:!0,paused:n.has("shot")}),window.addEventListener("resize",()=>{o.aspect=window.innerWidth/window.innerHeight,o.updateProjectionMatrix(),s.setSize(window.innerWidth,window.innerHeight),a.setSize(window.innerWidth,window.innerHeight)});let ht=new oa,xt=n.has("t")?parseFloat(n.get("t")):null,Rt=xt??0,Y=0;function K(){let B=Math.min(ht.getDelta(),.05);if(Rt=xt??Rt+B,g.update(Rt,xt!=null?1/30:B),j.update(B),j.active&&x.ships.length){let kt=j.shown,ae=g.W.apparent.clone().multiplyScalar(.5);x.update(j.t,Rt),kt.shoot&&!j.paused&&x.shoot(B,kt.shoot,ae),kt.snipe&&!j.paused&&x.snipe(B,ae)}if(g.strollers.sailor=U.active?U.sailor:null,g.strollers.eye=j.active||U.eyes?g.body.worldToLocal((U.eyes?U.camera:o).position.clone()):null,y.update(U.active?U.camera:o),f.update(Rt,g.distance),b){b.k=Math.min(1,b.k+B/1.6);let kt=b.k<.5?2*b.k**2:1-(-2*b.k+2)**2/2;o.position.lerpVectors(b.p0,b.p1,kt),_.target.lerpVectors(b.t0,b.t1,kt),b.k>=1&&(b=null)}let it=U.active?U.camera:o,mt=y.inboard||U.active&&!["qd","poop"].includes(U.sailor.level);m.update(xt!=null?1/30:B,{wind:g.windNow.str,windVec:g.W.apparent,eye:U.active&&!U.eyes?U.focus:it.position,under:mt}),l.sky.material.uniforms.time.value=Rt*6;{let kt=g.portsOpen,ae=y.uniforms;ae.uPortOpen.value.set(kt*g.carry.lowerPorts,kt,kt),ae.uPortSky.value.set("#dfe8f2").lerp(l.sun.color,.25).multiplyScalar(l.light*gw*(1-.35*m.now.grey)),g.rain=m.now.rain}y.uniforms.uWet.value=f.uniforms.uRain.value=Math.min(1,m.now.rain*1.5),p.update(B,{wind:g.W.U,speed:g.W.speed,waves:g.W.waveScale,rain:m.now.rain,roll:g.root.rotation.x,under:mt,night:l.night>.9,crest:Math.sin(Rt*.8)*.5+Math.sin(Rt*.53)*.5});let Jt=U.active?U.sailor.figure.position.clone():g.body.worldToLocal(_.target.clone()),zt=y.inboard&&!y.active&&!y.xray&&(!U.active||U.eyes)?1:0,jt=y.uniforms.uBelow;jt.value+=(1-zt-jt.value)*(xt!=null?1:1-Math.exp(-B*3)),V.day=g.portsOpen*l.light,V.update(B,zt?y.eye:Jt,l.night,y.uniforms.uCutY.value,1-jt.value,!y.active&&!y.xray&&!y.inboard&&(!U.active||U.eyes),y.opened*wn.uRoomLit.value);let Yt=o;U.active?(U.update(xt!=null?1/30:B),Yt=U.camera):j.active||_.update(),Oa.uSunView.value.copy(l.sun.position).normalize().transformDirection(Yt.matrixWorldInverse),Oa.uSunCol.value.copy(l.sun.color).multiplyScalar(l.sun.intensity/3.2),y.look(Yt,l.sun.position.clone().sub(l.sun.target.position),xt!=null?1/30:B),a.setCamera(Yt),a.render(y.active||y.xray,y.inboard,Math.min(1,Math.max(0,g.effects.smoke.list.length-150)/300+Math.max(0,1-m.now.far/1300)*(y.inboard?0:1))),v.render(r,Yt,window.innerWidth,window.innerHeight),Y++%15===0&&E?.report(g),Y===3&&(window.__ready=!0),requestAnimationFrame(K)}K();let ft=document.getElementById("loading");ft&&(ft.classList.add("done"),setTimeout(()=>ft.remove(),700)),window.__victory={HATCHES:fi,ship:g,camera:o,controls:_,scene:r,setView:S,cut:y,iso:U,tour:j,BATTLE:Qa,fleet:x,weather:m,sound:p,env:l,sea:f,setMode:Z,ROOMS:ji,post:a,clashes:()=>_g(g),clearance:()=>zf(g)}}requestAnimationFrame(()=>setTimeout(()=>C0().then(xw).catch(n=>{console.error(n);let t=document.getElementById("loading");t&&(t.innerHTML=`The ship could not be loaded<small>${n.message}</small>`)}),30));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
