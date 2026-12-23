(()=>{var vs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},_s={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},qp=0,Ed=1,Xp=2;var Hs=1,Yp=2,zr=3,ys=0,Ye=1,Be=2,$e=0,bs=1,Vs=2,Td=3,Ad=4,vc=5;var on=100,$p=101,Zp=102,jp=103,Kp=104,Gs=200,Jp=201,Qp=202,tm=203,Rd=204,Cd=205,la=206,em=207,ca=208,im=209,nm=210,sm=211,rm=212,om=213,am=214,Nl=0,Ul=1,kl=2,wr=3,Fl=4,zl=5,Ol=6,Bl=7,_c=0,lm=1,cm=2,yn=0,ha=1,ua=2,da=3,fa=4,pa=5,ma=6,Ws=7;var Pd=300,Ms=301,qs=302,yc=303,bc=304,ga=306,si=1e3,Rn=1001,Hl=1002,ke=1003,hm=1004;var xa=1005;var ri=1006,Mc=1007;var Ln=1008;var Ei=1009,Id=1010,Ld=1011,Or=1012,wc=1013,bn=1014,zi=1015,Fe=1016,Sc=1017,Ec=1018,ws=1020,Dd=35902,Nd=35899,Ud=1021,kd=1022,Ti=1023,Cn=1026,Dn=1027,Tc=1028,Ac=1029,Ss=1030,Rc=1031;var Cc=1033,va=33776,_a=33777,ya=33778,ba=33779,Pc=35840,Ic=35841,Lc=35842,Dc=35843,Nc=36196,Uc=37492,kc=37496,Fc=37488,zc=37489,Ma=37490,Oc=37491,Bc=37808,Hc=37809,Vc=37810,Gc=37811,Wc=37812,qc=37813,Xc=37814,Yc=37815,$c=37816,Zc=37817,jc=37818,Kc=37819,Jc=37820,Qc=37821,th=36492,eh=36494,ih=36495,nh=36283,sh=36284,wa=36285,rh=36286;var Po=2300,Vl=2301,Ll=2302,md=2303,gd=2400,xd=2401,vd=2402;var um=3200;var Br=0,dm=1,Mn="",Xe="srgb",Io="srgb-linear",Lo="linear",me="srgb";var Dl=7680;var fm=519,pm=512,mm=513,gm=514,oh=515,xm=516,vm=517,ah=518,_m=519,Fd=35044,lh=35048;var Sa="300 es",mn=2e3,Sr=2001;function Wg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function qg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Do(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ym(){let n=Do("canvas");return n.style.display="block",n}var lp={},Er=null;function No(...n){let t="THREE."+n.shift();Er?Er("log",t,...n):console.log(t,...n)}function bm(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Gt(...n){n=bm(n);let t="THREE."+n.shift();if(Er)Er("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Xt(...n){n=bm(n);let t="THREE."+n.shift();if(Er)Er("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Os(...n){let t=n.join(" ");t in lp||(lp[t]=!0,Gt(...n))}function Mm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var wm={[Nl]:Ul,[kl]:Ol,[Fl]:Bl,[wr]:zl,[Ul]:Nl,[Ol]:kl,[Bl]:Fl,[zl]:wr},gn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},wi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cp=1234567,To=Math.PI/180,Tr=180/Math.PI;function Xn(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(wi[n&255]+wi[n>>8&255]+wi[n>>16&255]+wi[n>>24&255]+"-"+wi[t&255]+wi[t>>8&255]+"-"+wi[t>>16&15|64]+wi[t>>24&255]+"-"+wi[e&63|128]+wi[e>>8&255]+"-"+wi[e>>16&255]+wi[e>>24&255]+wi[i&255]+wi[i>>8&255]+wi[i>>16&255]+wi[i>>24&255]).toLowerCase()}function ie(n,t,e){return Math.max(t,Math.min(e,n))}function zd(n,t){return(n%t+t)%t}function Xg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Yg(n,t,e){return n!==t?(e-n)/(t-n):0}function Ao(n,t,e){return(1-e)*n+e*t}function $g(n,t,e,i){return Ao(n,t,1-Math.exp(-e*i))}function Zg(n,t=1){return t-Math.abs(zd(n,t*2)-t)}function jg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Kg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Jg(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Qg(n,t){return n+Math.random()*(t-n)}function tx(n){return n*(.5-Math.random())}function ex(n){n!==void 0&&(cp=n);let t=cp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ix(n){return n*To}function nx(n){return n*Tr}function sx(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function rx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ox(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ax(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),u=o((t+i)/2),f=r((t-i)/2),m=o((t-i)/2),p=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*u,l*f,l*m,a*c);break;case"YZY":n.set(l*m,a*u,l*f,a*c);break;case"ZXZ":n.set(l*f,l*m,a*u,a*c);break;case"XZX":n.set(a*u,l*g,l*p,a*c);break;case"YXY":n.set(l*p,a*u,l*g,a*c);break;case"ZYZ":n.set(l*g,l*p,a*u,a*c);break;default:Gt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function pn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function ye(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var de={DEG2RAD:To,RAD2DEG:Tr,generateUUID:Xn,clamp:ie,euclideanModulo:zd,mapLinear:Xg,inverseLerp:Yg,lerp:Ao,damp:$g,pingpong:Zg,smoothstep:jg,smootherstep:Kg,randInt:Jg,randFloat:Qg,randFloatSpread:tx,seededRandom:ex,degToRad:ix,radToDeg:nx,isPowerOfTwo:sx,ceilPowerOfTwo:rx,floorPowerOfTwo:ox,setQuaternionFromProperEuler:ax,normalize:ye,denormalize:pn},rt=class n{static{n.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ve=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3],m=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(f!==x||l!==m||c!==p||u!==g){let h=l*m+c*p+u*g+f*x;h<0&&(m=-m,p=-p,g=-g,x=-x,h=-h);let d=1-a;if(h<.9995){let v=Math.acos(h),y=Math.sin(v);d=Math.sin(d*v)/y,a=Math.sin(a*v)/y,l=l*d+m*a,c=c*d+p*a,u=u*d+g*a,f=f*d+x*a}else{l=l*d+m*a,c=c*d+p*a,u=u*d+g*a,f=f*d+x*a;let v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=r[o],m=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+u*f+l*p-c*m,t[e+1]=l*g+u*m+c*f-a*p,t[e+2]=c*g+u*p+a*m-l*f,t[e+3]=u*g-a*f-l*m-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),f=a(r/2),m=l(i/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=m*u*f+c*p*g,this._y=c*p*f-m*u*g,this._z=c*u*g+m*p*f,this._w=c*u*f-m*p*g;break;case"YXZ":this._x=m*u*f+c*p*g,this._y=c*p*f-m*u*g,this._z=c*u*g-m*p*f,this._w=c*u*f+m*p*g;break;case"ZXY":this._x=m*u*f-c*p*g,this._y=c*p*f+m*u*g,this._z=c*u*g+m*p*f,this._w=c*u*f-m*p*g;break;case"ZYX":this._x=m*u*f-c*p*g,this._y=c*p*f+m*u*g,this._z=c*u*g-m*p*f,this._w=c*u*f+m*p*g;break;case"YZX":this._x=m*u*f+c*p*g,this._y=c*p*f+m*u*g,this._z=c*u*g-m*p*f,this._w=c*u*f-m*p*g;break;case"XZY":this._x=m*u*f-c*p*g,this._y=c*p*f-m*u*g,this._z=c*u*g+m*p*f,this._w=c*u*f+m*p*g;break;default:Gt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],m=i+a+f;if(m>0){let p=.5/Math.sqrt(m+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>f){let p=2*Math.sqrt(1+i-a-f);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-i-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class n{static{n.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),u=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*u,this.y=i+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Gu.copy(this).projectOnVector(t),this.sub(Gu)}reflect(t){return this.sub(Gu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gu=new A,hp=new Ve,Qt=class n{static{n.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],m=i[2],p=i[5],g=i[8],x=s[0],h=s[3],d=s[6],v=s[1],y=s[4],_=s[7],M=s[2],w=s[5],S=s[8];return r[0]=o*x+a*v+l*M,r[3]=o*h+a*y+l*w,r[6]=o*d+a*_+l*S,r[1]=c*x+u*v+f*M,r[4]=c*h+u*y+f*w,r[7]=c*d+u*_+f*S,r[2]=m*x+p*v+g*M,r[5]=m*h+p*y+g*w,r[8]=m*d+p*_+g*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*o-a*c,m=a*l-u*r,p=c*r-o*l,g=e*f+i*m+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*c-u*i)*x,t[2]=(a*i-s*o)*x,t[3]=m*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Os("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wu.makeScale(t,e)),this}rotate(t){return Os("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wu.makeRotation(-t)),this}translate(t,e){return Os("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Wu=new Qt,up=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dp=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lx(){let n={enabled:!0,workingColorSpace:Io,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===me&&(s.r=Yn(s.r),s.g=Yn(s.g),s.b=Yn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===me&&(s.r=Mr(s.r),s.g=Mr(s.g),s.b=Mr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mn?Lo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Os("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Os("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Io]:{primaries:t,whitePoint:i,transfer:Lo,toXYZ:up,fromXYZ:dp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:i,transfer:me,toXYZ:up,fromXYZ:dp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),n}var re=lx();function Yn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Mr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var sr,Gl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{sr===void 0&&(sr=Do("canvas")),sr.width=t.width,sr.height=t.height;let s=sr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=sr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Do("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Yn(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Yn(e[i]/255)*255):e[i]=Yn(e[i]);return{data:e,width:t.width,height:t.height}}else return Gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},cx=0,Ar=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cx++}),this.uuid=Xn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(qu(s[o].image)):r.push(qu(s[o]))}else r=qu(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function qu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Gl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Gt("Texture: Unable to serialize Texture."),{})}var hx=0,Xu=new A,Di=class n extends gn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Rn,s=Rn,r=ri,o=Ln,a=Ti,l=Ei,c=n.DEFAULT_ANISOTROPY,u=Mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hx++}),this.uuid=Xn(),this.name="",this.source=new Ar(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Xu).x}get height(){return this.source.getSize(Xu).y}get depth(){return this.source.getSize(Xu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Gt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case si:t.x=t.x-Math.floor(t.x);break;case Rn:t.x=t.x<0?0:1;break;case Hl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case si:t.y=t.y-Math.floor(t.y);break;case Rn:t.y=t.y<0?0:1;break;case Hl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Di.DEFAULT_IMAGE=null;Di.DEFAULT_MAPPING=Pd;Di.DEFAULT_ANISOTROPY=1;var be=class n{static{n.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],m=l[1],p=l[5],g=l[9],x=l[2],h=l[6],d=l[10];if(Math.abs(u-m)<.01&&Math.abs(f-x)<.01&&Math.abs(g-h)<.01){if(Math.abs(u+m)<.1&&Math.abs(f+x)<.1&&Math.abs(g+h)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(p+1)/2,M=(d+1)/2,w=(u+m)/4,S=(f+x)/4,b=(g+h)/4;return y>_&&y>M?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=w/i,r=S/i):_>M?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=w/s,r=b/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=S/r,s=b/r),this.set(i,s,r,e),this}let v=Math.sqrt((h-g)*(h-g)+(f-x)*(f-x)+(m-u)*(m-u));return Math.abs(v)<.001&&(v=1),this.x=(h-g)/v,this.y=(f-x)/v,this.z=(m-u)/v,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wl=class extends gn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ri,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:i.depth},r=new Di(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ri,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ar(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Se=class extends Wl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Rr=class extends Di{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Uo=class extends Se{constructor(t=1,e=1,i=1,s={}){super(t,e,s),this.isWebGLArrayRenderTarget=!0,this.depth=i,this.texture=new Rr(null,t,e,i),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},ql=class extends Di{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ht=class n{static{n.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,u,f,m,p,g,x,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,u,f,m,p,g,x,h)}set(t,e,i,s,r,o,a,l,c,u,f,m,p,g,x,h){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=m,d[3]=p,d[7]=g,d[11]=x,d[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/rr.setFromMatrixColumn(t,0).length(),r=1/rr.setFromMatrixColumn(t,1).length(),o=1/rr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let m=o*u,p=o*f,g=a*u,x=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=p+g*c,e[5]=m-x*c,e[9]=-a*l,e[2]=x-m*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let m=l*u,p=l*f,g=c*u,x=c*f;e[0]=m+x*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=p*a-g,e[6]=x+m*a,e[10]=o*l}else if(t.order==="ZXY"){let m=l*u,p=l*f,g=c*u,x=c*f;e[0]=m-x*a,e[4]=-o*f,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*u,e[9]=x-m*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let m=o*u,p=o*f,g=a*u,x=a*f;e[0]=l*u,e[4]=g*c-p,e[8]=m*c+x,e[1]=l*f,e[5]=x*c+m,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let m=o*l,p=o*c,g=a*l,x=a*c;e[0]=l*u,e[4]=x-m*f,e[8]=g*f+p,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=p*f+g,e[10]=m-x*f}else if(t.order==="XZY"){let m=o*l,p=o*c,g=a*l,x=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=m*f+x,e[5]=o*u,e[9]=p*f-g,e[2]=g*f-p,e[6]=a*u,e[10]=x*f+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ux,t,dx)}lookAt(t,e,i){let s=this.elements;return Wi.subVectors(t,e),Wi.lengthSq()===0&&(Wi.z=1),Wi.normalize(),ls.crossVectors(i,Wi),ls.lengthSq()===0&&(Math.abs(i.z)===1?Wi.x+=1e-4:Wi.z+=1e-4,Wi.normalize(),ls.crossVectors(i,Wi)),ls.normalize(),rl.crossVectors(Wi,ls),s[0]=ls.x,s[4]=rl.x,s[8]=Wi.x,s[1]=ls.y,s[5]=rl.y,s[9]=Wi.y,s[2]=ls.z,s[6]=rl.z,s[10]=Wi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],m=i[9],p=i[13],g=i[2],x=i[6],h=i[10],d=i[14],v=i[3],y=i[7],_=i[11],M=i[15],w=s[0],S=s[4],b=s[8],E=s[12],R=s[1],I=s[5],L=s[9],N=s[13],P=s[2],k=s[6],H=s[10],U=s[14],Q=s[3],V=s[7],j=s[11],tt=s[15];return r[0]=o*w+a*R+l*P+c*Q,r[4]=o*S+a*I+l*k+c*V,r[8]=o*b+a*L+l*H+c*j,r[12]=o*E+a*N+l*U+c*tt,r[1]=u*w+f*R+m*P+p*Q,r[5]=u*S+f*I+m*k+p*V,r[9]=u*b+f*L+m*H+p*j,r[13]=u*E+f*N+m*U+p*tt,r[2]=g*w+x*R+h*P+d*Q,r[6]=g*S+x*I+h*k+d*V,r[10]=g*b+x*L+h*H+d*j,r[14]=g*E+x*N+h*U+d*tt,r[3]=v*w+y*R+_*P+M*Q,r[7]=v*S+y*I+_*k+M*V,r[11]=v*b+y*L+_*H+M*j,r[15]=v*E+y*N+_*U+M*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],m=t[10],p=t[14],g=t[3],x=t[7],h=t[11],d=t[15],v=l*p-c*m,y=a*p-c*f,_=a*m-l*f,M=o*p-c*u,w=o*m-l*u,S=o*f-a*u;return e*(x*v-h*y+d*_)-i*(g*v-h*M+d*w)+s*(g*y-x*M+d*S)-r*(g*_-x*w+h*S)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-i*(r*u-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],m=t[10],p=t[11],g=t[12],x=t[13],h=t[14],d=t[15],v=e*a-i*o,y=e*l-s*o,_=e*c-r*o,M=i*l-s*a,w=i*c-r*a,S=s*c-r*l,b=u*x-f*g,E=u*h-m*g,R=u*d-p*g,I=f*h-m*x,L=f*d-p*x,N=m*d-p*h,P=v*N-y*L+_*I+M*R-w*E+S*b;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/P;return t[0]=(a*N-l*L+c*I)*k,t[1]=(s*L-i*N-r*I)*k,t[2]=(x*S-h*w+d*M)*k,t[3]=(m*w-f*S-p*M)*k,t[4]=(l*R-o*N-c*E)*k,t[5]=(e*N-s*R+r*E)*k,t[6]=(h*_-g*S-d*y)*k,t[7]=(u*S-m*_+p*y)*k,t[8]=(o*L-a*R+c*b)*k,t[9]=(i*R-e*L-r*b)*k,t[10]=(g*w-x*_+d*v)*k,t[11]=(f*_-u*w-p*v)*k,t[12]=(a*E-o*I-l*b)*k,t[13]=(e*I-i*E+s*b)*k,t[14]=(x*y-g*M-h*v)*k,t[15]=(u*M-f*y+m*v)*k,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,f=a+a,m=r*c,p=r*u,g=r*f,x=o*u,h=o*f,d=a*f,v=l*c,y=l*u,_=l*f,M=i.x,w=i.y,S=i.z;return s[0]=(1-(x+d))*M,s[1]=(p+_)*M,s[2]=(g-y)*M,s[3]=0,s[4]=(p-_)*w,s[5]=(1-(m+d))*w,s[6]=(h+v)*w,s[7]=0,s[8]=(g+y)*S,s[9]=(h-v)*S,s[10]=(1-(m+x))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=rr.set(s[0],s[1],s[2]).length(),a=rr.set(s[4],s[5],s[6]).length(),l=rr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),un.copy(this);let c=1/o,u=1/a,f=1/l;return un.elements[0]*=c,un.elements[1]*=c,un.elements[2]*=c,un.elements[4]*=u,un.elements[5]*=u,un.elements[6]*=u,un.elements[8]*=f,un.elements[9]*=f,un.elements[10]*=f,e.setFromRotationMatrix(un),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=mn,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(i-s),m=(e+t)/(e-t),p=(i+s)/(i-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===mn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Sr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=mn,l=!1){let c=this.elements,u=2/(e-t),f=2/(i-s),m=-(e+t)/(e-t),p=-(i+s)/(i-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===mn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Sr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},rr=new A,un=new ht,ux=new A(0,0,0),dx=new A(1,1,1),ls=new A,rl=new A,Wi=new A,fp=new ht,pp=new Ve,Pn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],m=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(m,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return fp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pp.setFromEuler(this),this.setFromQuaternion(pp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pn.DEFAULT_ORDER="XYZ";var Cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},fx=0,mp=new A,or=new Ve,Bn=new ht,ol=new A,go=new A,px=new A,mx=new Ve,gp=new A(1,0,0),xp=new A(0,1,0),vp=new A(0,0,1),_p={type:"added"},gx={type:"removed"},ar={type:"childadded",child:null},Yu={type:"childremoved",child:null},ge=class n extends gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fx++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new A,e=new Pn,i=new Ve,s=new A(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new Qt}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.multiply(or),this}rotateOnWorldAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.premultiply(or),this}rotateX(t){return this.rotateOnAxis(gp,t)}rotateY(t){return this.rotateOnAxis(xp,t)}rotateZ(t){return this.rotateOnAxis(vp,t)}translateOnAxis(t,e){return mp.copy(t).applyQuaternion(this.quaternion),this.position.add(mp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gp,t)}translateY(t){return this.translateOnAxis(xp,t)}translateZ(t){return this.translateOnAxis(vp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ol.copy(t):ol.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(go,ol,this.up):Bn.lookAt(ol,go,this.up),this.quaternion.setFromRotationMatrix(Bn),s&&(Bn.extractRotation(s.matrixWorld),or.setFromRotationMatrix(Bn),this.quaternion.premultiply(or.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_p),ar.child=t,this.dispatchEvent(ar),ar.child=null):Xt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gx),Yu.child=t,this.dispatchEvent(Yu),Yu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_p),ar.child=t,this.dispatchEvent(ar),ar.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,t,px),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,mx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),m=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),m.length>0&&(i.skeletons=m),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ge.DEFAULT_UP=new A(0,1,0);ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qt=class extends ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},xx={type:"move"},Pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let h=e.getJointPose(x,i),d=this._getHandJoint(c,x);h!==null&&(d.matrix.fromArray(h.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=h.radius),d.visible=h!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],m=u.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&m>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&m<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new qt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Sm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},al={h:0,s:0,l:0};function $u(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var bt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=i,re.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=re.workingColorSpace){if(t=zd(t,1),e=ie(e,0,1),i=ie(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=$u(o,r,t+1/3),this.g=$u(o,r,t),this.b=$u(o,r,t-1/3)}return re.colorSpaceToWorking(this,s),this}setStyle(t,e=Xe){function i(r){r!==void 0&&parseFloat(r)<1&&Gt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Gt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Gt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let i=Sm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Gt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yn(t.r),this.g=Yn(t.g),this.b=Yn(t.b),this}copyLinearToSRGB(t){return this.r=Mr(t.r),this.g=Mr(t.g),this.b=Mr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return re.workingToColorSpace(Si.copy(this),t),Math.round(ie(Si.r*255,0,255))*65536+Math.round(ie(Si.g*255,0,255))*256+Math.round(ie(Si.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(Si.copy(this),e);let i=Si.r,s=Si.g,r=Si.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(Si.copy(this),e),t.r=Si.r,t.g=Si.g,t.b=Si.b,t}getStyle(t=Xe){re.workingToColorSpace(Si.copy(this),t);let e=Si.r,i=Si.g,s=Si.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(cs),this.setHSL(cs.h+t,cs.s+e,cs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(cs),t.getHSL(al);let i=Ao(cs.h,al.h,e),s=Ao(cs.s,al.s,e),r=Ao(cs.l,al.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Si=new bt;bt.NAMES=Sm;var ko=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new bt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},xn=class extends ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},dn=new A,Hn=new A,Zu=new A,Vn=new A,lr=new A,cr=new A,yp=new A,ju=new A,Ku=new A,Ju=new A,Qu=new be,td=new be,ed=new be,qn=class n{constructor(t=new A,e=new A,i=new A){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),dn.subVectors(t,e),s.cross(dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){dn.subVectors(s,e),Hn.subVectors(i,e),Zu.subVectors(t,e);let o=dn.dot(dn),a=dn.dot(Hn),l=dn.dot(Zu),c=Hn.dot(Hn),u=Hn.dot(Zu),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let m=1/f,p=(c*l-a*u)*m,g=(o*u-a*l)*m;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vn.x),l.addScaledVector(o,Vn.y),l.addScaledVector(a,Vn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Qu.setScalar(0),td.setScalar(0),ed.setScalar(0),Qu.fromBufferAttribute(t,e),td.fromBufferAttribute(t,i),ed.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Qu,r.x),o.addScaledVector(td,r.y),o.addScaledVector(ed,r.z),o}static isFrontFacing(t,e,i,s){return dn.subVectors(i,e),Hn.subVectors(t,e),dn.cross(Hn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return dn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),dn.cross(Hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;lr.subVectors(s,i),cr.subVectors(r,i),ju.subVectors(t,i);let l=lr.dot(ju),c=cr.dot(ju);if(l<=0&&c<=0)return e.copy(i);Ku.subVectors(t,s);let u=lr.dot(Ku),f=cr.dot(Ku);if(u>=0&&f<=u)return e.copy(s);let m=l*f-u*c;if(m<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(i).addScaledVector(lr,o);Ju.subVectors(t,r);let p=lr.dot(Ju),g=cr.dot(Ju);if(g>=0&&p<=g)return e.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(cr,a);let h=u*g-p*f;if(h<=0&&f-u>=0&&p-g>=0)return yp.subVectors(r,s),a=(f-u)/(f-u+(p-g)),e.copy(s).addScaledVector(yp,a);let d=1/(h+x+m);return o=x*d,a=m*d,e.copy(i).addScaledVector(lr,o).addScaledVector(cr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ni=class{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,fn):fn.fromBufferAttribute(r,o),fn.applyMatrix4(t.matrixWorld),this.expandByPoint(fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ll.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ll.copy(i.boundingBox)),ll.applyMatrix4(t.matrixWorld),this.union(ll)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fn),fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xo),cl.subVectors(this.max,xo),hr.subVectors(t.a,xo),ur.subVectors(t.b,xo),dr.subVectors(t.c,xo),hs.subVectors(ur,hr),us.subVectors(dr,ur),Us.subVectors(hr,dr);let e=[0,-hs.z,hs.y,0,-us.z,us.y,0,-Us.z,Us.y,hs.z,0,-hs.x,us.z,0,-us.x,Us.z,0,-Us.x,-hs.y,hs.x,0,-us.y,us.x,0,-Us.y,Us.x,0];return!id(e,hr,ur,dr,cl)||(e=[1,0,0,0,1,0,0,0,1],!id(e,hr,ur,dr,cl))?!1:(hl.crossVectors(hs,us),e=[hl.x,hl.y,hl.z],id(e,hr,ur,dr,cl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Gn=[new A,new A,new A,new A,new A,new A,new A,new A],fn=new A,ll=new Ni,hr=new A,ur=new A,dr=new A,hs=new A,us=new A,Us=new A,xo=new A,cl=new A,hl=new A,ks=new A;function id(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ks.fromArray(n,r);let a=s.x*Math.abs(ks.x)+s.y*Math.abs(ks.y)+s.z*Math.abs(ks.z),l=t.dot(ks),c=e.dot(ks),u=i.dot(ks);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Qe=new A,ul=new rt,vx=0,te=class extends gn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Fd,this.updateRanges=[],this.gpuType=zi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ul.fromBufferAttribute(this,e),ul.applyMatrix3(t),this.setXY(e,ul.x,ul.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=pn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ye(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=pn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=pn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=pn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=pn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array),s=ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array),s=ye(s,this.array),r=ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var Fo=class extends te{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var zo=class extends te{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var se=class extends te{constructor(t,e,i){super(new Float32Array(t),e,i)}},_x=new Ni,vo=new A,nd=new A,nn=class{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):_x.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vo.subVectors(t,this.center);let e=vo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(vo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vo.copy(t.center).add(nd)),this.expandByPoint(vo.copy(t.center).sub(nd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},yx=0,en=new ht,sd=new ge,fr=new A,qi=new Ni,_o=new Ni,ui=new A,Zt=class n extends gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yx++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wg(t)?zo:Fo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return en.makeRotationFromQuaternion(t),this.applyMatrix4(en),this}rotateX(t){return en.makeRotationX(t),this.applyMatrix4(en),this}rotateY(t){return en.makeRotationY(t),this.applyMatrix4(en),this}rotateZ(t){return en.makeRotationZ(t),this.applyMatrix4(en),this}translate(t,e,i){return en.makeTranslation(t,e,i),this.applyMatrix4(en),this}scale(t,e,i){return en.makeScale(t,e,i),this.applyMatrix4(en),this}lookAt(t){return sd.lookAt(t),sd.updateMatrix(),this.applyMatrix4(sd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new se(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];qi.setFromBufferAttribute(r),this.morphTargetsRelative?(ui.addVectors(this.boundingBox.min,qi.min),this.boundingBox.expandByPoint(ui),ui.addVectors(this.boundingBox.max,qi.max),this.boundingBox.expandByPoint(ui)):(this.boundingBox.expandByPoint(qi.min),this.boundingBox.expandByPoint(qi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){let i=this.boundingSphere.center;if(qi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];_o.setFromBufferAttribute(a),this.morphTargetsRelative?(ui.addVectors(qi.min,_o.min),qi.expandByPoint(ui),ui.addVectors(qi.max,_o.max),qi.expandByPoint(ui)):(qi.expandByPoint(_o.min),qi.expandByPoint(_o.max))}qi.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)ui.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ui));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)ui.fromBufferAttribute(a,c),l&&(fr.fromBufferAttribute(t,c),ui.add(fr)),s=Math.max(s,i.distanceToSquared(ui))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new te(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[];for(let b=0;b<i.count;b++)a[b]=new A,l[b]=new A;let c=new A,u=new A,f=new A,m=new rt,p=new rt,g=new rt,x=new A,h=new A;function d(b,E,R){c.fromBufferAttribute(i,b),u.fromBufferAttribute(i,E),f.fromBufferAttribute(i,R),m.fromBufferAttribute(r,b),p.fromBufferAttribute(r,E),g.fromBufferAttribute(r,R),u.sub(c),f.sub(c),p.sub(m),g.sub(m);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(I),h.copy(f).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(I),a[b].add(x),a[E].add(x),a[R].add(x),l[b].add(h),l[E].add(h),l[R].add(h))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let b=0,E=v.length;b<E;++b){let R=v[b],I=R.start,L=R.count;for(let N=I,P=I+L;N<P;N+=3)d(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let y=new A,_=new A,M=new A,w=new A;function S(b){M.fromBufferAttribute(s,b),w.copy(M);let E=a[b];y.copy(E),y.sub(M.multiplyScalar(M.dot(E))).normalize(),_.crossVectors(w,E);let I=_.dot(l[b])<0?-1:1;o.setXYZW(b,y.x,y.y,y.z,I)}for(let b=0,E=v.length;b<E;++b){let R=v[b],I=R.start,L=R.count;for(let N=I,P=I+L;N<P;N+=3)S(t.getX(N+0)),S(t.getX(N+1)),S(t.getX(N+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new te(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let m=0,p=i.count;m<p;m++)i.setXYZ(m,0,0,0);let s=new A,r=new A,o=new A,a=new A,l=new A,c=new A,u=new A,f=new A;if(t)for(let m=0,p=t.count;m<p;m+=3){let g=t.getX(m+0),x=t.getX(m+1),h=t.getX(m+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,h),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,h),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(h,c.x,c.y,c.z)}else for(let m=0,p=e.count;m<p;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),o.fromBufferAttribute(e,m+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),i.setXYZ(m+0,u.x,u.y,u.z),i.setXYZ(m+1,u.x,u.y,u.z),i.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ui.fromBufferAttribute(t,e),ui.normalize(),t.setXYZ(e,ui.x,ui.y,ui.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,f=a.normalized,m=new c.constructor(l.length*u),p=0,g=0;for(let x=0,h=l.length;x<h;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*u;for(let d=0;d<u;d++)m[g++]=c[p++]}return new te(m,u,f)}if(this.index===null)return Gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let m=c[u],p=t(m,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,m=c.length;f<m;f++){let p=c[f];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let m=0,p=f.length;m<p;m++)u.push(f[m].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Fd,this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}},Li=new A,Ir=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Li.fromBufferAttribute(this,e),Li.applyMatrix4(t),this.setXYZ(e,Li.x,Li.y,Li.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Li.fromBufferAttribute(this,e),Li.applyNormalMatrix(t),this.setXYZ(e,Li.x,Li.y,Li.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Li.fromBufferAttribute(this,e),Li.transformDirection(t),this.setXYZ(e,Li.x,Li.y,Li.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=pn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ye(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=pn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=pn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=pn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=pn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array),s=ye(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array),s=ye(s,this.array),r=ye(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){No("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new te(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){No("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},rd=new A,bx=new A,Mx=new Qt,Xi=class{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=rd.subVectors(i,e).cross(bx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(rd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Mx.getNormalMatrix(t),s=this.coplanarPoint(rd).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},wx=0,Yi=class extends gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wx++}),this.uuid=Xn(),this.name="",this.type="Material",this.blending=bs,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rd,this.blendDst=Cd,this.blendEquation=on,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Dl,this.stencilZFail=Dl,this.stencilZPass=Dl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Gt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Xi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new rt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Lr=class extends Yi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},pr,yo=new A,mr=new A,gr=new A,xr=new rt,bo=new rt,Em=new ht,dl=new A,Mo=new A,fl=new A,bp=new rt,od=new rt,Mp=new rt,Bo=class extends ge{constructor(t=new Lr){if(super(),this.isSprite=!0,this.type="Sprite",pr===void 0){pr=new Zt;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Oo(e,5);pr.setIndex([0,1,2,0,2,3]),pr.setAttribute("position",new Ir(i,3,0,!1)),pr.setAttribute("uv",new Ir(i,2,3,!1))}this.geometry=pr,this.material=t,this.center=new rt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Xt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),mr.setFromMatrixScale(this.matrixWorld),Em.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),gr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&mr.multiplyScalar(-gr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;pl(dl.set(-.5,-.5,0),gr,o,mr,s,r),pl(Mo.set(.5,-.5,0),gr,o,mr,s,r),pl(fl.set(.5,.5,0),gr,o,mr,s,r),bp.set(0,0),od.set(1,0),Mp.set(1,1);let a=t.ray.intersectTriangle(dl,Mo,fl,!1,yo);if(a===null&&(pl(Mo.set(-.5,.5,0),gr,o,mr,s,r),od.set(0,1),a=t.ray.intersectTriangle(dl,fl,Mo,!1,yo),a===null))return;let l=t.ray.origin.distanceTo(yo);l<t.near||l>t.far||e.push({distance:l,point:yo.clone(),uv:qn.getInterpolation(yo,dl,Mo,fl,bp,od,Mp,new rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function pl(n,t,e,i,s,r){xr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(bo.x=r*xr.x-s*xr.y,bo.y=s*xr.x+r*xr.y):bo.copy(xr),n.copy(t),n.x+=bo.x,n.y+=bo.y,n.applyMatrix4(Em)}var Wn=new A,ad=new A,ml=new A,gl=new A,$n=class{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wn.copy(this.origin).addScaledVector(this.direction,e),Wn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ad.copy(t).add(e).multiplyScalar(.5),ml.copy(e).sub(t).normalize(),gl.copy(this.origin).sub(ad);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ml),a=gl.dot(this.direction),l=-gl.dot(ml),c=gl.lengthSq(),u=Math.abs(1-o*o),f,m,p,g;if(u>0)if(f=o*l-a,m=o*a-l,g=r*u,f>=0)if(m>=-g)if(m<=g){let x=1/u;f*=x,m*=x,p=f*(f+o*m+2*a)+m*(o*f+m+2*l)+c}else m=r,f=Math.max(0,-(o*m+a)),p=-f*f+m*(m+2*l)+c;else m=-r,f=Math.max(0,-(o*m+a)),p=-f*f+m*(m+2*l)+c;else m<=-g?(f=Math.max(0,-(-o*r+a)),m=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+m*(m+2*l)+c):m<=g?(f=0,m=Math.min(Math.max(-r,-l),r),p=m*(m+2*l)+c):(f=Math.max(0,-(o*r+a)),m=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+m*(m+2*l)+c);else m=o>0?-r:r,f=Math.max(0,-(o*m+a)),p=-f*f+m*(m+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ad).addScaledVector(ml,m),p}intersectSphere(t,e){if(t.radius<0)return null;Wn.subVectors(t.center,this.origin);let i=Wn.dot(this.direction),s=Wn.dot(Wn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,m=this.origin;return c>=0?(i=(t.min.x-m.x)*c,s=(t.max.x-m.x)*c):(i=(t.max.x-m.x)*c,s=(t.min.x-m.x)*c),u>=0?(r=(t.min.y-m.y)*u,o=(t.max.y-m.y)*u):(r=(t.max.y-m.y)*u,o=(t.min.y-m.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-m.z)*f,l=(t.max.z-m.z)*f):(a=(t.max.z-m.z)*f,l=(t.min.z-m.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Wn)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=t.x-o.x,m=t.y-o.y,p=t.z-o.z,g=e.x-o.x,x=e.y-o.y,h=e.z-o.z,d=i.x-o.x,v=i.y-o.y,y=i.z-o.z,_=Math.abs(l),M=Math.abs(c),w=Math.abs(u),S,b,E,R,I,L,N,P,k,H,U,Q;if(_>=M&&_>=w?(E=l,L=f,k=g,Q=d,l>=0?(S=c,b=u,R=m,I=p,N=x,P=h,H=v,U=y):(S=u,b=c,R=p,I=m,N=h,P=x,H=y,U=v)):M>=w?(E=c,L=m,k=x,Q=v,c>=0?(S=u,b=l,R=p,I=f,N=h,P=g,H=y,U=d):(S=l,b=u,R=f,I=p,N=g,P=h,H=d,U=y)):(E=u,L=p,k=h,Q=y,u>=0?(S=l,b=c,R=f,I=m,N=g,P=x,H=d,U=v):(S=c,b=l,R=m,I=f,N=x,P=g,H=v,U=d)),E===0)return null;let V=S/E,j=b/E,tt=1/E,$=R-V*L,ot=I-j*L,ut=N-V*k,wt=P-j*k,At=H-V*Q,X=U-j*Q,K=At*wt-X*ut,ft=$*X-ot*At,Nt=ut*ot-wt*$;if(s){if(K<0||ft<0||Nt<0)return null}else if((K<0||ft<0||Nt<0)&&(K>0||ft>0||Nt>0))return null;let F=K+ft+Nt;if(F===0)return null;let lt=tt*(K*L+ft*k+Nt*Q);return(F>0?lt<0:lt>0)?null:this.at(lt/F,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vn=class extends Yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=_c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wp=new ht,Fs=new $n,xl=new nn,Sp=new A,vl=new A,_l=new A,yl=new A,ld=new A,bl=new A,Ep=new A,Ml=new A,Bt=class extends ge{constructor(t=new Zt,e=new vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){bl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],f=r[l];u!==0&&(ld.fromBufferAttribute(f,t),o?bl.addScaledVector(ld,u):bl.addScaledVector(ld.sub(e),u))}e.add(bl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xl.copy(i.boundingSphere),xl.applyMatrix4(r),Fs.copy(t.ray).recast(t.near),!(xl.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(xl,Sp)===null||Fs.origin.distanceToSquared(Sp)>(t.far-t.near)**2))&&(wp.copy(r).invert(),Fs.copy(t.ray).applyMatrix4(wp),!(i.boundingBox!==null&&Fs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Fs)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,m=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=m.length;g<x;g++){let h=m[g],d=o[h.materialIndex],v=Math.max(h.start,p.start),y=Math.min(a.count,Math.min(h.start+h.count,p.start+p.count));for(let _=v,M=y;_<M;_+=3){let w=a.getX(_),S=a.getX(_+1),b=a.getX(_+2);s=wl(this,d,t,i,c,u,f,w,S,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=h.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let h=g,d=x;h<d;h+=3){let v=a.getX(h),y=a.getX(h+1),_=a.getX(h+2);s=wl(this,o,t,i,c,u,f,v,y,_),s&&(s.faceIndex=Math.floor(h/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=m.length;g<x;g++){let h=m[g],d=o[h.materialIndex],v=Math.max(h.start,p.start),y=Math.min(l.count,Math.min(h.start+h.count,p.start+p.count));for(let _=v,M=y;_<M;_+=3){let w=_,S=_+1,b=_+2;s=wl(this,d,t,i,c,u,f,w,S,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=h.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let h=g,d=x;h<d;h+=3){let v=h,y=h+1,_=h+2;s=wl(this,o,t,i,c,u,f,v,y,_),s&&(s.faceIndex=Math.floor(h/3),e.push(s))}}}};function Sx(n,t,e,i,s,r,o,a){let l;if(t.side===Ye?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===ys,a),l===null)return null;Ml.copy(a),Ml.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ml);return c<e.near||c>e.far?null:{distance:c,point:Ml.clone(),object:n}}function wl(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,vl),n.getVertexPosition(l,_l),n.getVertexPosition(c,yl);let u=Sx(n,t,e,i,vl,_l,yl,Ep);if(u){let f=new A;qn.getBarycoord(Ep,vl,_l,yl,f),s&&(u.uv=qn.getInterpolatedAttribute(s,a,l,c,f,new rt)),r&&(u.uv1=qn.getInterpolatedAttribute(r,a,l,c,f,new rt)),o&&(u.normal=qn.getInterpolatedAttribute(o,a,l,c,f,new A),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let m={a,b:l,c,normal:new A,materialIndex:0};qn.getNormal(vl,_l,yl,m.normal),u.face=m,u.barycoord=f}return u}var _n=class extends Di{constructor(t=null,e=1,i=1,s,r,o,a,l,c=ke,u=ke,f,m){super(null,o,a,l,c,u,s,r,f,m),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zn=class extends te{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},vr=new ht,Tp=new ht,Sl=[],Ap=new Ni,Ex=new ht,wo=new Bt,So=new nn,di=class extends Bt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Zn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ex)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,vr),Ap.copy(t.boundingBox).applyMatrix4(vr),this.boundingBox.union(Ap)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new nn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,vr),So.copy(t.boundingSphere).applyMatrix4(vr),this.boundingSphere.union(So)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(wo.geometry=this.geometry,wo.material=this.material,wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),So.copy(this.boundingSphere),So.applyMatrix4(i),t.ray.intersectsSphere(So)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vr),Tp.multiplyMatrices(i,vr),wo.matrixWorld=Tp,wo.raycast(t,Sl);for(let o=0,a=Sl.length;o<a;o++){let l=Sl[o];l.instanceId=r,l.object=this,e.push(l)}Sl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Zn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new _n(new Float32Array(s*this.count),s,this.count,Tc,zi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},zs=new nn,Tx=new rt(.5,.5),El=new A,Dr=class{constructor(t=new Xi,e=new Xi,i=new Xi,s=new Xi,r=new Xi,o=new Xi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=mn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],m=r[6],p=r[7],g=r[8],x=r[9],h=r[10],d=r[11],v=r[12],y=r[13],_=r[14],M=r[15];if(s[0].setComponents(c-o,p-u,d-g,M-v).normalize(),s[1].setComponents(c+o,p+u,d+g,M+v).normalize(),s[2].setComponents(c+a,p+f,d+x,M+y).normalize(),s[3].setComponents(c-a,p-f,d-x,M-y).normalize(),i)s[4].setComponents(l,m,h,_).normalize(),s[5].setComponents(c-l,p-m,d-h,M-_).normalize();else if(s[4].setComponents(c-l,p-m,d-h,M-_).normalize(),e===mn)s[5].setComponents(c+l,p+m,d+h,M+_).normalize();else if(e===Sr)s[5].setComponents(l,m,h,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(t){zs.center.set(0,0,0);let e=Tx.distanceTo(t.center);return zs.radius=.7071067811865476+e,zs.applyMatrix4(t.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(El.x=s.normal.x>0?t.max.x:t.min.x,El.y=s.normal.y>0?t.max.y:t.min.y,El.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(El)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Xl=class extends Yi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Yl=new A,$l=new A,Rp=new ht,Eo=new $n,Tl=new nn,cd=new A,Cp=new A,Zl=class extends ge{constructor(t=new Zt,e=new Xl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Yl.fromBufferAttribute(e,s-1),$l.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Yl.distanceTo($l);t.setAttribute("lineDistance",new se(i,1))}else Gt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Tl.copy(i.boundingSphere),Tl.applyMatrix4(s),Tl.radius+=r,t.ray.intersectsSphere(Tl)===!1)return;Rp.copy(s).invert(),Eo.copy(t.ray).applyMatrix4(Rp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,m=i.attributes.position;if(u!==null){let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=p,h=g-1;x<h;x+=c){let d=u.getX(x),v=u.getX(x+1),y=Al(this,t,Eo,l,d,v,x);y&&e.push(y)}if(this.isLineLoop){let x=u.getX(g-1),h=u.getX(p),d=Al(this,t,Eo,l,x,h,g-1);d&&e.push(d)}}else{let p=Math.max(0,o.start),g=Math.min(m.count,o.start+o.count);for(let x=p,h=g-1;x<h;x+=c){let d=Al(this,t,Eo,l,x,x+1,x);d&&e.push(d)}if(this.isLineLoop){let x=Al(this,t,Eo,l,g-1,p,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Al(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(Yl.fromBufferAttribute(a,s),$l.fromBufferAttribute(a,r),e.distanceSqToSegment(Yl,$l,cd,Cp)>i)return;cd.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(cd);if(!(c<t.near||c>t.far))return{distance:c,point:Cp.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Pp=new A,Ip=new A,Ho=class extends Zl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Pp.fromBufferAttribute(e,s),Ip.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Pp.distanceTo(Ip);t.setAttribute("lineDistance",new se(i,1))}else Gt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Nr=class extends Yi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Lp=new ht,_d=new $n,Rl=new nn,Cl=new A,Vo=class extends ge{constructor(t=new Zt,e=new Nr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Rl.copy(i.boundingSphere),Rl.applyMatrix4(s),Rl.radius+=r,t.ray.intersectsSphere(Rl)===!1)return;Lp.copy(s).invert(),_d.copy(t.ray).applyMatrix4(Lp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let m=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=m,x=p;g<x;g++){let h=c.getX(g);Cl.fromBufferAttribute(f,h),Dp(Cl,h,l,s,t,e,this)}}else{let m=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let g=m,x=p;g<x;g++)Cl.fromBufferAttribute(f,g),Dp(Cl,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Dp(n,t,e,i,s,r,o){let a=_d.distanceSqToPoint(n);if(a<e){let l=new A;_d.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Go=class extends Di{constructor(t=[],e=Ms,i,s,r,o,a,l,c,u){super(t,e,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},vi=class extends Di{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var In=class extends Di{constructor(t,e,i=bn,s,r,o,a=ke,l=ke,c,u=Cn,f=1){if(u!==Cn&&u!==Dn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:f};super(m,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ar(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},jl=class extends In{constructor(t,e=bn,i=Ms,s,r,o=ke,a=ke,l,c=Cn){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Wo=class extends Di{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Fi=class n extends Zt{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],m=0,p=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(u,3)),this.setAttribute("uv",new se(f,2));function g(x,h,d,v,y,_,M,w,S,b,E){let R=_/S,I=M/b,L=_/2,N=M/2,P=w/2,k=S+1,H=b+1,U=0,Q=0,V=new A;for(let j=0;j<H;j++){let tt=j*I-N;for(let $=0;$<k;$++){let ot=$*R-L;V[x]=ot*v,V[h]=tt*y,V[d]=P,c.push(V.x,V.y,V.z),V[x]=0,V[h]=0,V[d]=w>0?1:-1,u.push(V.x,V.y,V.z),f.push($/S),f.push(1-j/b),U+=1}}for(let j=0;j<b;j++)for(let tt=0;tt<S;tt++){let $=m+tt+k*j,ot=m+tt+k*(j+1),ut=m+(tt+1)+k*(j+1),wt=m+(tt+1)+k*j;l.push($,ot,wt),l.push(ot,ut,wt),Q+=6}a.addGroup(p,Q,E),p+=Q,m+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},qo=class n extends Zt{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=e/2,f=Math.PI/2*t,m=e,p=2*f+m,g=i*2+r,x=s+1,h=new A,d=new A;for(let v=0;v<=g;v++){let y=0,_=0,M=0,w=0;if(v<=i){let E=v/i,R=E*Math.PI/2;_=-u-t*Math.cos(R),M=t*Math.sin(R),w=-t*Math.cos(R),y=E*f}else if(v<=i+r){let E=(v-i)/r;_=-u+E*e,M=t,w=0,y=f+E*m}else{let E=(v-i-r)/i,R=E*Math.PI/2;_=u+t*Math.sin(R),M=t*Math.cos(R),w=t*Math.sin(R),y=f+m+E*f}let S=Math.max(0,Math.min(1,y/p)),b=0;v===0?b=.5/s:v===g&&(b=-.5/s);for(let E=0;E<=s;E++){let R=E/s,I=R*Math.PI*2,L=Math.sin(I),N=Math.cos(I);d.x=-M*N,d.y=_,d.z=M*L,a.push(d.x,d.y,d.z),h.set(-M*N,w,M*L),h.normalize(),l.push(h.x,h.y,h.z),c.push(R+b,S)}if(v>0){let E=(v-1)*x;for(let R=0;R<s;R++){let I=E+R,L=E+R+1,N=v*x+R,P=v*x+R+1;o.push(I,L,N),o.push(L,P,N)}}}this.setIndex(o),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var jn=class n extends Zt{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],m=[],p=[],g=0,x=[],h=i/2,d=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new se(f,3)),this.setAttribute("normal",new se(m,3)),this.setAttribute("uv",new se(p,2));function v(){let _=new A,M=new A,w=0,S=(e-t)/i;for(let b=0;b<=r;b++){let E=[],R=b/r,I=R*(e-t)+t;for(let L=0;L<=s;L++){let N=L/s,P=N*l+a,k=Math.sin(P),H=Math.cos(P);M.x=I*k,M.y=-R*i+h,M.z=I*H,f.push(M.x,M.y,M.z),_.set(k,S,H).normalize(),m.push(_.x,_.y,_.z),p.push(N,1-R),E.push(g++)}x.push(E)}for(let b=0;b<s;b++)for(let E=0;E<r;E++){let R=x[E][b],I=x[E+1][b],L=x[E+1][b+1],N=x[E][b+1];(t>0||E!==0)&&(u.push(R,I,N),w+=3),(e>0||E!==r-1)&&(u.push(I,L,N),w+=3)}c.addGroup(d,w,0),d+=w}function y(_){let M=g,w=new rt,S=new A,b=0,E=_===!0?t:e,R=_===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,h*R,0),m.push(0,R,0),p.push(.5,.5),g++;let I=g;for(let L=0;L<=s;L++){let P=L/s*l+a,k=Math.cos(P),H=Math.sin(P);S.x=E*H,S.y=h*R,S.z=E*k,f.push(S.x,S.y,S.z),m.push(0,R,0),w.x=k*.5+.5,w.y=H*.5*R+.5,p.push(w.x,w.y),g++}for(let L=0;L<s;L++){let N=M+L,P=I+L;_===!0?u.push(P,P+1,N):u.push(P+1,P,N),b+=3}c.addGroup(d,b,_===!0?1:2),d+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Gt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],m=i[s+1]-u,p=(o-u)/m;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new rt:new A);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new A,s=[],r=[],o=[],a=new A,l=new ht;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new A)}r[0]=new A,o[0]=new A;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),m=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),m<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ie(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ie(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Xo=class extends sn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new rt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),m=l-this.aX,p=c-this.aY;l=m*u-p*f+this.aX,c=m*f+p*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Kl=class extends Xo{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Od(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,f){let m=(o-r)/c-(a-r)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+f)+(l-a)/f;m*=u,p*=u,s(o,a,m,p)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Np=new A,Up=new A,hd=new Od,ud=new Od,dd=new Od,Jl=class extends sn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new A){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Up.subVectors(s[0],s[1]).add(s[0]),c=Up);let f=s[a%r],m=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Np.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Np),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),p),x=Math.pow(f.distanceToSquared(m),p),h=Math.pow(m.distanceToSquared(u),p);x<1e-4&&(x=1),g<1e-4&&(g=x),h<1e-4&&(h=x),hd.initNonuniformCatmullRom(c.x,f.x,m.x,u.x,g,x,h),ud.initNonuniformCatmullRom(c.y,f.y,m.y,u.y,g,x,h),dd.initNonuniformCatmullRom(c.z,f.z,m.z,u.z,g,x,h)}else this.curveType==="catmullrom"&&(hd.initCatmullRom(c.x,f.x,m.x,u.x,this.tension),ud.initCatmullRom(c.y,f.y,m.y,u.y,this.tension),dd.initCatmullRom(c.z,f.z,m.z,u.z,this.tension));return i.set(hd.calc(l),ud.calc(l),dd.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new A().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function kp(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Ax(n,t){let e=1-n;return e*e*t}function Rx(n,t){return 2*(1-n)*n*t}function Cx(n,t){return n*n*t}function Ro(n,t,e,i){return Ax(n,t)+Rx(n,e)+Cx(n,i)}function Px(n,t){let e=1-n;return e*e*e*t}function Ix(n,t){let e=1-n;return 3*e*e*n*t}function Lx(n,t){return 3*(1-n)*n*n*t}function Dx(n,t){return n*n*n*t}function Co(n,t,e,i,s){return Px(n,t)+Ix(n,e)+Lx(n,i)+Dx(n,s)}var Ql=class extends sn{constructor(t=new rt,e=new rt,i=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new rt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Co(t,s.x,r.x,o.x,a.x),Co(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},tc=class extends sn{constructor(t=new A,e=new A,i=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new A){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Co(t,s.x,r.x,o.x,a.x),Co(t,s.y,r.y,o.y,a.y),Co(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ec=class extends sn{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ic=class extends sn{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nc=class extends sn{constructor(t=new rt,e=new rt,i=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new rt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ro(t,s.x,r.x,o.x),Ro(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bs=class extends sn{constructor(t=new A,e=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new A){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ro(t,s.x,r.x,o.x),Ro(t,s.y,r.y,o.y),Ro(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sc=class extends sn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(kp(a,l.x,c.x,u.x,f.x),kp(a,l.y,c.y,u.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this}},Nx=Object.freeze({__proto__:null,ArcCurve:Kl,CatmullRomCurve3:Jl,CubicBezierCurve:Ql,CubicBezierCurve3:tc,EllipseCurve:Xo,LineCurve:ec,LineCurve3:ic,QuadraticBezierCurve:nc,QuadraticBezierCurve3:Bs,SplineCurve:sc});var Yo=class n extends Zt{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ie(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,f=new A,m=new rt,p=new A,g=new A,x=new A,h=0,d=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:h=t[v+1].x-t[v].x,d=t[v+1].y-t[v].y,p.x=d*1,p.y=-h,p.z=d*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:h=t[v+1].x-t[v].x,d=t[v+1].y-t[v].y,p.x=d*1,p.y=-h,p.z=d*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(g)}for(let v=0;v<=e;v++){let y=i+v*u*s,_=Math.sin(y),M=Math.cos(y);for(let w=0;w<=t.length-1;w++){f.x=t[w].x*_,f.y=t[w].y,f.z=t[w].x*M,o.push(f.x,f.y,f.z),m.x=v/e,m.y=w/(t.length-1),a.push(m.x,m.y);let S=l[3*w+0]*_,b=l[3*w+1],E=l[3*w+0]*M;c.push(S,b,E)}}for(let v=0;v<e;v++)for(let y=0;y<t.length-1;y++){let _=y+v*t.length,M=_,w=_+t.length,S=_+t.length+1,b=_+1;r.push(M,w,b),r.push(S,b,w)}this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("uv",new se(a,2)),this.setAttribute("normal",new se(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var $i=class n extends Zt{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,f=t/a,m=e/l,p=[],g=[],x=[],h=[];for(let d=0;d<u;d++){let v=d*m-o;for(let y=0;y<c;y++){let _=y*f-r;g.push(_,-v,0),x.push(0,0,1),h.push(y/a),h.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<a;v++){let y=v+c*d,_=v+c*(d+1),M=v+1+c*(d+1),w=v+1+c*d;p.push(y,_,w),p.push(_,M,w)}this.setIndex(p),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(x,3)),this.setAttribute("uv",new se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var $o=class n extends Zt{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new A,m=new A,p=[],g=[],x=[],h=[];for(let d=0;d<=i;d++){let v=[],y=d/i,_=o+y*a,M=t*Math.cos(_),w=Math.sqrt(t*t-M*M),S=0;d===0&&o===0?S=.5/e:d===i&&l===Math.PI&&(S=-.5/e);for(let b=0;b<=e;b++){let E=b/e,R=s+E*r;f.x=-w*Math.cos(R),f.y=M,f.z=w*Math.sin(R),g.push(f.x,f.y,f.z),m.copy(f).normalize(),x.push(m.x,m.y,m.z),h.push(E+S,1-y),v.push(c++)}u.push(v)}for(let d=0;d<i;d++)for(let v=0;v<e;v++){let y=u[d][v+1],_=u[d][v],M=u[d+1][v],w=u[d+1][v+1];(d!==0||o>0)&&p.push(y,_,w),(d!==i-1||l<Math.PI)&&p.push(_,M,w)}this.setIndex(p),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(x,3)),this.setAttribute("uv",new se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Zo=class n extends Zt{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],f=[],m=new A,p=new A,g=new A;for(let x=0;x<=i;x++){let h=o+x/i*a;for(let d=0;d<=s;d++){let v=d/s*r;p.x=(t+e*Math.cos(h))*Math.cos(v),p.y=(t+e*Math.cos(h))*Math.sin(v),p.z=e*Math.sin(h),c.push(p.x,p.y,p.z),m.x=t*Math.cos(v),m.y=t*Math.sin(v),g.subVectors(p,m).normalize(),u.push(g.x,g.y,g.z),f.push(d/s),f.push(x/i)}}for(let x=1;x<=i;x++)for(let h=1;h<=s;h++){let d=(s+1)*x+h-1,v=(s+1)*(x-1)+h-1,y=(s+1)*(x-1)+h,_=(s+1)*x+h;l.push(d,v,_),l.push(v,y,_)}this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(u,3)),this.setAttribute("uv",new se(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var jo=class n extends Zt{constructor(t=new Bs(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new A,l=new A,c=new rt,u=new A,f=[],m=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new se(f,3)),this.setAttribute("normal",new se(m,3)),this.setAttribute("uv",new se(p,2));function x(){for(let y=0;y<e;y++)h(y);h(r===!1?e:0),v(),d()}function h(y){u=t.getPointAt(y/e,u);let _=o.normals[y],M=o.binormals[y];for(let w=0;w<=s;w++){let S=w/s*Math.PI*2,b=Math.sin(S),E=-Math.cos(S);l.x=E*_.x+b*M.x,l.y=E*_.y+b*M.y,l.z=E*_.z+b*M.z,l.normalize(),m.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,f.push(a.x,a.y,a.z)}}function d(){for(let y=1;y<=e;y++)for(let _=1;_<=s;_++){let M=(s+1)*(y-1)+(_-1),w=(s+1)*y+(_-1),S=(s+1)*y+_,b=(s+1)*(y-1)+_;g.push(M,w,b),g.push(w,S,b)}}function v(){for(let y=0;y<=e;y++)for(let _=0;_<=s;_++)c.x=y/e,c.y=_/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Nx[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Xs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Fp(s))s.isRenderTargetTexture?(Gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Fp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Ai(n){let t={};for(let e=0;e<n.length;e++){let i=Xs(n[e]);for(let s in i)t[s]=i[s]}return t}function Fp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Ux(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Bd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var ti={clone:Xs,merge:Ai},kx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,he=class extends Yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kx,this.fragmentShader=Fx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xs(t.uniforms),this.uniformsGroups=Ux(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new bt().setHex(s.value);break;case"v2":this.uniforms[i].value=new rt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new A().fromArray(s.value);break;case"v4":this.uniforms[i].value=new be().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ht().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ur=class extends he{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ce=class extends Yi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Br,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ko=class extends Yi{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Br,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},Jo=class extends Yi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Br,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=_c,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},kr=class extends Yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=um,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},rc=class extends Yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function _r(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function fd(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var fs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},oc=class extends fs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gd,endingEnd:gd}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case xd:r=t,a=2*e-i;break;case vd:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case xd:o=t,l=2*i-e;break;case vd:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,m=this._weightPrev,p=this._weightNext,g=(i-e)/(s-e),x=g*g,h=x*g,d=-m*h+2*m*x-m*g,v=(1+m)*h+(-1.5-2*m)*x+(-.5+m)*g+1,y=(-1-p)*h+(1.5+p)*x+.5*g,_=p*h-p*x;for(let M=0;M!==a;++M)r[M]=d*o[u+M]+v*o[c+M]+y*o[l+M]+_*o[f+M];return r}},ac=class extends fs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(i-e)/(s-e),f=1-u;for(let m=0;m!==a;++m)r[m]=o[c+m]*f+o[l+m]*u;return r}},lc=class extends fs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},cc=class extends fs{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let g=(i-e)/(s-e),x=1-g;for(let h=0;h!==a;++h)r[h]=o[c+h]*x+o[l+h]*g;return r}let m=a*2,p=t-1;for(let g=0;g!==a;++g){let x=o[c+g],h=o[l+g],d=p*m+g*2,v=f[d],y=f[d+1],_=t*m+g*2,M=u[_],w=u[_+1],S=Ox(i,e,v,M,s);r[g]=Tm(S,x,y,w,h)}return r}};function Tm(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function zx(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Ox(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Tm(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=zx(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Zi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_r(e,this.TimeBufferType),this.values=_r(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:_r(t.times,Array),values:_r(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),fd(t.settings)&&(i.settings={inTangents:_r(t.settings.inTangents,Array),outTangents:_r(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new cc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Po:e=this.InterpolantFactoryMethodDiscrete;break;case Vl:e=this.InterpolantFactoryMethodLinear;break;case Ll:e=this.InterpolantFactoryMethodSmooth;break;case md:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Gt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Po;case this.InterpolantFactoryMethodLinear:return Vl;case this.InterpolantFactoryMethodSmooth:return Ll;case this.InterpolantFactoryMethodBezier:return md}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;fd(this.settings)&&(zp(this.settings.inTangents,t),zp(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Xt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Xt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Xt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Xt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&qg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Xt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ll,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,m=f-i,p=f+i;for(let g=0;g!==i;++g){let x=e[f+g];if(x!==e[m+g]||x!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,m=o*i;for(let p=0;p!==i;++p)e[m+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,fd(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function zp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Zi.prototype.ValueTypeName="";Zi.prototype.TimeBufferType=Float32Array;Zi.prototype.ValueBufferType=Float32Array;Zi.prototype.DefaultInterpolation=Vl;var ps=class extends Zi{constructor(t,e,i){super(t,e,i)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Po;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var hc=class extends Zi{constructor(t,e,i,s){super(t,e,i,s)}};hc.prototype.ValueTypeName="color";var uc=class extends Zi{constructor(t,e,i,s){super(t,e,i,s)}};uc.prototype.ValueTypeName="number";var dc=class extends fs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)Ve.slerpFlat(r,0,o,c-a,o,c,l);return r}},Qo=class extends Zi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new dc(this.times,this.values,this.getValueSize(),t)}};Qo.prototype.ValueTypeName="quaternion";Qo.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends Zi{constructor(t,e,i){super(t,e,i)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Po;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var fc=class extends Zi{constructor(t,e,i,s){super(t,e,i,s)}};fc.prototype.ValueTypeName="vector";var pc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,m=c.length;f<m;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Am=new pc,mc=class{constructor(t){this.manager=t!==void 0?t:Am,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};mc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fr=class extends ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ta=class extends Fr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},pd=new ht,Op=new A,Bp=new A,ea=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=Ei,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Dr,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Op.setFromMatrixPosition(t.matrixWorld),e.position.copy(Op),Bp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){pd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(pd,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Sr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(pd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Pl=new A,Il=new Ve,An=new A,ia=class extends ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Pl,Il,An),An.x===1&&An.y===1&&An.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pl,Il,An.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Pl,Il,An),An.x===1&&An.y===1&&An.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pl,Il,An.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ds=new A,Hp=new rt,Vp=new rt,ni=class extends ia{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Tr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(To*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(To*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ds.x,ds.y).multiplyScalar(-t/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ds.x,ds.y).multiplyScalar(-t/ds.z)}getViewSize(t,e){return this.getViewBounds(t,Hp,Vp),e.subVectors(Vp,Hp)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(To*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var yd=class extends ea{constructor(){super(new ni(90,1,.5,500)),this.isPointLightShadow=!0}},Kn=class extends Fr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new yd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},rn=class extends ia{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},bd=class extends ea{constructor(){super(new rn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gs=class extends Fr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.target=new ge,this.shadow=new bd}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var na=class extends Zt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var yr=-90,br=1,gc=class extends ge{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ni(yr,br,t,e);s.layers=this.layers,this.add(s);let r=new ni(yr,br,t,e);r.layers=this.layers,this.add(r);let o=new ni(yr,br,t,e);o.layers=this.layers,this.add(o);let a=new ni(yr,br,t,e);a.layers=this.layers,this.add(a);let l=new ni(yr,br,t,e);l.layers=this.layers,this.add(l);let c=new ni(yr,br,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===mn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Sr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=t.getRenderTarget(),m=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let h=!1;t.isWebGLRenderer===!0?h=t.state.buffers.depth.getReversed():h=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,m,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},xc=class extends ni{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},sa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Bx.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Bx(){this._document.hidden===!1&&this.reset()}var Hd="\\[\\]\\.:\\/",Hx=new RegExp("["+Hd+"]","g"),Vd="[^"+Hd+"]",Vx="[^"+Hd.replace("\\.","")+"]",Gx=/((?:WC+[\/:])*)/.source.replace("WC",Vd),Wx=/(WCOD+)?/.source.replace("WCOD",Vx),qx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vd),Xx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vd),Yx=new RegExp("^"+Gx+Wx+qx+Xx+"$"),$x=["material","materials","bones","map"],Md=class{constructor(t,e,i){let s=i||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Le=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Hx,"")}static parseTrackName(t){let e=Yx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);$x.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Xt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=Md;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ww=new Float32Array(1);var Gp=new ht,ra=class{constructor(t,e,i=0,s=1/0){this.ray=new $n(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Xt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Gp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Gp),this}intersectObject(t,e=!0,i=[]){return wd(t,this,i,e),i.sort(Wp),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)wd(t[s],this,i,e);return i.sort(Wp),i}};function Wp(n,t){return n.distance-t.distance}function wd(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)wd(r[o],t,e,!0)}}var oa=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Gt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}},xs=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ie(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ie(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Sd=class n{static{n.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var aa=class extends gn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Gd(n,t,e,i){let s=Zx(i);switch(e){case Ud:return n*t;case Tc:return n*t/s.components*s.byteLength;case Ac:return n*t/s.components*s.byteLength;case Ss:return n*t*2/s.components*s.byteLength;case Rc:return n*t*2/s.components*s.byteLength;case kd:return n*t*3/s.components*s.byteLength;case Ti:return n*t*4/s.components*s.byteLength;case Cc:return n*t*4/s.components*s.byteLength;case va:case _a:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ya:case ba:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ic:case Dc:return Math.max(n,16)*Math.max(t,8)/4;case Pc:case Lc:return Math.max(n,8)*Math.max(t,8)/2;case Nc:case Uc:case Fc:case zc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case kc:case Ma:case Oc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Bc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Hc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Vc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case qc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Yc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case $c:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case jc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Kc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Jc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Qc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case th:case eh:case ih:return Math.ceil(n/4)*Math.ceil(t/4)*16;case nh:case sh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case wa:case rh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zx(n){switch(n){case Ei:case Id:return{byteLength:1,components:1};case Or:case Ld:case Fe:return{byteLength:2,components:1};case Sc:case Ec:return{byteLength:2,components:4};case bn:case wc:case zi:return{byteLength:4,components:1};case Dd:case Nd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Zm(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function tv(n){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,f=c.byteLength,m=n.createBuffer();n.bindBuffer(l,m),n.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let u=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,u);else{f.sort((p,g)=>p.start-g.start);let m=0;for(let p=1;p<f.length;p++){let g=f[m],x=f[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++m,f[m]=x)}f.length=m+1;for(let p=0,g=f.length;p<g;p++){let x=f[p];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var ev=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,iv=`#ifdef USE_ALPHAHASH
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
#endif`,nv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ov=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,av=`#ifdef USE_AOMAP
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
#endif`,lv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cv=`#ifdef USE_BATCHING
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
#endif`,hv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,uv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pv=`#ifdef USE_IRIDESCENCE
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
#endif`,mv=`#ifdef USE_BUMPMAP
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
#endif`,gv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_v=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Mv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Sv=`#define PI 3.141592653589793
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
} // validated`,Ev=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Tv=`vec3 transformedNormal = objectNormal;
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
#endif`,Av=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Iv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dv=`#ifdef USE_ENVMAP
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
#endif`,Nv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Uv=`#ifdef USE_ENVMAP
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
#endif`,kv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fv=`#ifdef USE_ENVMAP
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
#endif`,zv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ov=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vv=`#ifdef USE_GRADIENTMAP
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
}`,Gv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Yv=`#ifdef USE_ENVMAP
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
#endif`,$v=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jv=`PhysicalMaterial material;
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
#endif`,Qv=`uniform sampler2D dfgLUT;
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
}`,t_=`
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
#endif`,e_=`#if defined( RE_IndirectDiffuse )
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
#endif`,i_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,n_=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,s_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,r_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,l_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,c_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,h_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,u_=`#if defined( USE_POINTS_UV )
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
#endif`,d_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,f_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,p_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,m_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,g_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x_=`#ifdef USE_MORPHTARGETS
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
#endif`,v_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,__=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,y_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,b_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,S_=`#ifdef USE_NORMALMAP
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
#endif`,E_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,T_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,A_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,R_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,C_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,P_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,I_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,L_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,D_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,N_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,U_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,k_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,F_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,B_=`float getShadowMask() {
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
}`,H_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,V_=`#ifdef USE_SKINNING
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
#endif`,G_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,W_=`#ifdef USE_SKINNING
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
#endif`,q_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,X_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Y_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Z_=`#ifdef USE_TRANSMISSION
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
#endif`,j_=`#ifdef USE_TRANSMISSION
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
#endif`,K_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ty=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ey=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iy=`uniform sampler2D t2D;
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
}`,ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ay=`#include <common>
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
}`,ly=`#if DEPTH_PACKING == 3200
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
}`,cy=`#define DISTANCE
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
}`,hy=`#define DISTANCE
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
}`,uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fy=`uniform float scale;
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
}`,py=`uniform vec3 diffuse;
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
}`,my=`#include <common>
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
}`,gy=`uniform vec3 diffuse;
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
}`,xy=`#define LAMBERT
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
}`,vy=`#define LAMBERT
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
}`,_y=`#define MATCAP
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
}`,yy=`#define MATCAP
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
}`,by=`#define NORMAL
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
}`,My=`#define NORMAL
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
}`,wy=`#define PHONG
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
}`,Sy=`#define PHONG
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
}`,Ey=`#define STANDARD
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
}`,Ty=`#define STANDARD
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
}`,Ay=`#define TOON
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
}`,Ry=`#define TOON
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
}`,Cy=`uniform float size;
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
}`,Py=`uniform vec3 diffuse;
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
}`,Iy=`#include <common>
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
}`,Ly=`uniform vec3 color;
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
}`,Dy=`uniform float rotation;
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
}`,Ny=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:ev,alphahash_pars_fragment:iv,alphamap_fragment:nv,alphamap_pars_fragment:sv,alphatest_fragment:rv,alphatest_pars_fragment:ov,aomap_fragment:av,aomap_pars_fragment:lv,batching_pars_vertex:cv,batching_vertex:hv,begin_vertex:uv,beginnormal_vertex:dv,bsdfs:fv,iridescence_fragment:pv,bumpmap_pars_fragment:mv,clipping_planes_fragment:gv,clipping_planes_pars_fragment:xv,clipping_planes_pars_vertex:vv,clipping_planes_vertex:_v,color_fragment:yv,color_pars_fragment:bv,color_pars_vertex:Mv,color_vertex:wv,common:Sv,cube_uv_reflection_fragment:Ev,defaultnormal_vertex:Tv,displacementmap_pars_vertex:Av,displacementmap_vertex:Rv,emissivemap_fragment:Cv,emissivemap_pars_fragment:Pv,colorspace_fragment:Iv,colorspace_pars_fragment:Lv,envmap_fragment:Dv,envmap_common_pars_fragment:Nv,envmap_pars_fragment:Uv,envmap_pars_vertex:kv,envmap_physical_pars_fragment:Yv,envmap_vertex:Fv,fog_vertex:zv,fog_pars_vertex:Ov,fog_fragment:Bv,fog_pars_fragment:Hv,gradientmap_pars_fragment:Vv,lightmap_pars_fragment:Gv,lights_lambert_fragment:Wv,lights_lambert_pars_fragment:qv,lights_pars_begin:Xv,lights_toon_fragment:$v,lights_toon_pars_fragment:Zv,lights_phong_fragment:jv,lights_phong_pars_fragment:Kv,lights_physical_fragment:Jv,lights_physical_pars_fragment:Qv,lights_fragment_begin:t_,lights_fragment_maps:e_,lights_fragment_end:i_,lightprobes_pars_fragment:n_,logdepthbuf_fragment:s_,logdepthbuf_pars_fragment:r_,logdepthbuf_pars_vertex:o_,logdepthbuf_vertex:a_,map_fragment:l_,map_pars_fragment:c_,map_particle_fragment:h_,map_particle_pars_fragment:u_,metalnessmap_fragment:d_,metalnessmap_pars_fragment:f_,morphinstance_vertex:p_,morphcolor_vertex:m_,morphnormal_vertex:g_,morphtarget_pars_vertex:x_,morphtarget_vertex:v_,normal_fragment_begin:__,normal_fragment_maps:y_,normal_pars_fragment:b_,normal_pars_vertex:M_,normal_vertex:w_,normalmap_pars_fragment:S_,clearcoat_normal_fragment_begin:E_,clearcoat_normal_fragment_maps:T_,clearcoat_pars_fragment:A_,iridescence_pars_fragment:R_,opaque_fragment:C_,packing:P_,premultiplied_alpha_fragment:I_,project_vertex:L_,dithering_fragment:D_,dithering_pars_fragment:N_,roughnessmap_fragment:U_,roughnessmap_pars_fragment:k_,shadowmap_pars_fragment:F_,shadowmap_pars_vertex:z_,shadowmap_vertex:O_,shadowmask_pars_fragment:B_,skinbase_vertex:H_,skinning_pars_vertex:V_,skinning_vertex:G_,skinnormal_vertex:W_,specularmap_fragment:q_,specularmap_pars_fragment:X_,tonemapping_fragment:Y_,tonemapping_pars_fragment:$_,transmission_fragment:Z_,transmission_pars_fragment:j_,uv_pars_fragment:K_,uv_pars_vertex:J_,uv_vertex:Q_,worldpos_vertex:ty,background_vert:ey,background_frag:iy,backgroundCube_vert:ny,backgroundCube_frag:sy,cube_vert:ry,cube_frag:oy,depth_vert:ay,depth_frag:ly,distance_vert:cy,distance_frag:hy,equirect_vert:uy,equirect_frag:dy,linedashed_vert:fy,linedashed_frag:py,meshbasic_vert:my,meshbasic_frag:gy,meshlambert_vert:xy,meshlambert_frag:vy,meshmatcap_vert:_y,meshmatcap_frag:yy,meshnormal_vert:by,meshnormal_frag:My,meshphong_vert:wy,meshphong_frag:Sy,meshphysical_vert:Ey,meshphysical_frag:Ty,meshtoon_vert:Ay,meshtoon_frag:Ry,points_vert:Cy,points_frag:Py,shadow_vert:Iy,shadow_frag:Ly,sprite_vert:Dy,sprite_frag:Ny},vt={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new A},probesMax:{value:new A},probesResolution:{value:new A}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},Un={basic:{uniforms:Ai([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:Ai([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new bt(0)},envMapIntensity:{value:1}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:Ai([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:Ai([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:Ai([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new bt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:Ai([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:Ai([vt.points,vt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:Ai([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:Ai([vt.common,vt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:Ai([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:Ai([vt.sprite,vt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distance:{uniforms:Ai([vt.common,vt.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distance_vert,fragmentShader:ee.distance_frag},shadow:{uniforms:Ai([vt.lights,vt.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Un.physical={uniforms:Ai([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var ch={r:0,b:0,g:0},Uy=new ht,jm=new Qt;jm.set(-1,0,0,0,1,0,0,0,1);function ky(n,t,e,i,s,r){let o=new bt(0),a=s===!0?0:1,l,c,u=null,f=0,m=null;function p(v){let y=v.isScene===!0?v.background:null;if(y&&y.isTexture){let _=v.backgroundBlurriness>0;y=t.get(y,_)}return y}function g(v){let y=!1,_=p(v);_===null?h(o,a):_&&_.isColor&&(h(_,1),y=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(v,y){let _=p(y);_&&(_.isCubeTexture||_.mapping===ga)?(c===void 0&&(c=new Bt(new Fi(1,1,1),new he({name:"BackgroundCubeMaterial",uniforms:Xs(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,w,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Uy.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(jm),c.material.toneMapped=re.getTransfer(_.colorSpace)!==me,(u!==_||f!==_.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,m=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Bt(new $i(2,2),new he({name:"BackgroundMaterial",uniforms:Xs(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=re.getTransfer(_.colorSpace)!==me,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,m=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function h(v,y){v.getRGB(ch,Bd(n)),e.buffers.color.setClear(ch.r,ch.g,ch.b,y,r)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),a=y,h(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,h(o,a)},render:g,addToRenderList:x,dispose:d}}function Fy(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=m(null),r=s,o=!1;function a(I,L,N,P,k){let H=!1,U=f(I,P,N,L);r!==U&&(r=U,c(r.object)),H=p(I,P,N,k),H&&g(I,P,N,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,_(I,L,N,P),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function u(I){return n.deleteVertexArray(I)}function f(I,L,N,P){let k=P.wireframe===!0,H=i[L.id];H===void 0&&(H={},i[L.id]=H);let U=I.isInstancedMesh===!0?I.id:0,Q=H[U];Q===void 0&&(Q={},H[U]=Q);let V=Q[N.id];V===void 0&&(V={},Q[N.id]=V);let j=V[k];return j===void 0&&(j=m(l()),V[k]=j),j}function m(I){let L=[],N=[],P=[];for(let k=0;k<e;k++)L[k]=0,N[k]=0,P[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:P,object:I,attributes:{},index:null}}function p(I,L,N,P){let k=r.attributes,H=L.attributes,U=0,Q=N.getAttributes();for(let V in Q)if(Q[V].location>=0){let tt=k[V],$=H[V];if($===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&($=I.instanceColor)),tt===void 0||tt.attribute!==$||$&&tt.data!==$.data)return!0;U++}return r.attributesNum!==U||r.index!==P}function g(I,L,N,P){let k={},H=L.attributes,U=0,Q=N.getAttributes();for(let V in Q)if(Q[V].location>=0){let tt=H[V];tt===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(tt=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(tt=I.instanceColor));let $={};$.attribute=tt,tt&&tt.data&&($.data=tt.data),k[V]=$,U++}r.attributes=k,r.attributesNum=U,r.index=P}function x(){let I=r.newAttributes;for(let L=0,N=I.length;L<N;L++)I[L]=0}function h(I){d(I,0)}function d(I,L){let N=r.newAttributes,P=r.enabledAttributes,k=r.attributeDivisors;N[I]=1,P[I]===0&&(n.enableVertexAttribArray(I),P[I]=1),k[I]!==L&&(n.vertexAttribDivisor(I,L),k[I]=L)}function v(){let I=r.newAttributes,L=r.enabledAttributes;for(let N=0,P=L.length;N<P;N++)L[N]!==I[N]&&(n.disableVertexAttribArray(N),L[N]=0)}function y(I,L,N,P,k,H,U){U===!0?n.vertexAttribIPointer(I,L,N,k,H):n.vertexAttribPointer(I,L,N,P,k,H)}function _(I,L,N,P){x();let k=P.attributes,H=N.getAttributes(),U=L.defaultAttributeValues;for(let Q in H){let V=H[Q];if(V.location>=0){let j=k[Q];if(j===void 0&&(Q==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),Q==="instanceColor"&&I.instanceColor&&(j=I.instanceColor)),j!==void 0){let tt=j.normalized,$=j.itemSize,ot=t.get(j);if(ot===void 0)continue;let ut=ot.buffer,wt=ot.type,At=ot.bytesPerElement,X=wt===n.INT||wt===n.UNSIGNED_INT||j.gpuType===wc;if(j.isInterleavedBufferAttribute){let K=j.data,ft=K.stride,Nt=j.offset;if(K.isInstancedInterleavedBuffer){for(let F=0;F<V.locationSize;F++)d(V.location+F,K.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let F=0;F<V.locationSize;F++)h(V.location+F);n.bindBuffer(n.ARRAY_BUFFER,ut);for(let F=0;F<V.locationSize;F++)y(V.location+F,$/V.locationSize,wt,tt,ft*At,(Nt+$/V.locationSize*F)*At,X)}else{if(j.isInstancedBufferAttribute){for(let K=0;K<V.locationSize;K++)d(V.location+K,j.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let K=0;K<V.locationSize;K++)h(V.location+K);n.bindBuffer(n.ARRAY_BUFFER,ut);for(let K=0;K<V.locationSize;K++)y(V.location+K,$/V.locationSize,wt,tt,$*At,$/V.locationSize*K*At,X)}}else if(U!==void 0){let tt=U[Q];if(tt!==void 0)switch(tt.length){case 2:n.vertexAttrib2fv(V.location,tt);break;case 3:n.vertexAttrib3fv(V.location,tt);break;case 4:n.vertexAttrib4fv(V.location,tt);break;default:n.vertexAttrib1fv(V.location,tt)}}}}v()}function M(){E();for(let I in i){let L=i[I];for(let N in L){let P=L[N];for(let k in P){let H=P[k];for(let U in H)u(H[U].object),delete H[U];delete P[k]}}delete i[I]}}function w(I){if(i[I.id]===void 0)return;let L=i[I.id];for(let N in L){let P=L[N];for(let k in P){let H=P[k];for(let U in H)u(H[U].object),delete H[U];delete P[k]}}delete i[I.id]}function S(I){for(let L in i){let N=i[L];for(let P in N){let k=N[P];if(k[I.id]===void 0)continue;let H=k[I.id];for(let U in H)u(H[U].object),delete H[U];delete k[I.id]}}}function b(I){for(let L in i){let N=i[L],P=I.isInstancedMesh===!0?I.id:0,k=N[P];if(k!==void 0){for(let H in k){let U=k[H];for(let Q in U)u(U[Q].object),delete U[Q];delete k[H]}delete N[P],Object.keys(N).length===0&&delete i[L]}}}function E(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:R,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:h,disableUnusedAttributes:v}}function zy(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let m=0;for(let p=0;p<u;p++)m+=c[p];e.update(m,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Oy(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==Ti&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let b=S===Fe&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==Ei&&S!==zi&&!b&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Gt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.logarithmicDepthBuffer===!0,m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&m===!1&&Gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),h=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:m,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:h,maxAttributes:d,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,maxSamples:M,samples:w}}function By(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Xi,a=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,m){let p=f.length!==0||m||i!==0||s;return s=m,i=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,m){e=u(f,m,0)},this.setState=function(f,m,p){let g=f.clippingPlanes,x=f.clipIntersection,h=f.clipShadows,d=n.get(f);if(!s||g===null||g.length===0||r&&!h)r?u(null):c();else{let v=r?0:i,y=v*4,_=d.clippingState||null;l.value=_,_=u(g,m,y,p);for(let M=0;M!==y;++M)_[M]=e[M];d.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,m,p,g){let x=f!==null?f.length:0,h=null;if(x!==0){if(h=l.value,g!==!0||h===null){let d=p+x*4,v=m.matrixWorldInverse;a.getNormalMatrix(v),(h===null||h.length<d)&&(h=new Float32Array(d));for(let y=0,_=p;y!==x;++y,_+=4)o.copy(f[y]).applyMatrix4(v,a),o.normal.toArray(h,_),h[_+3]=o.constant}l.value=h,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,h}}var Vr=4,Hy=6,Vy=20,Gy=256,Ea=new rn,Rm=new bt,Wd=null,qd=0,Xd=0,Yd=!1,Wy=new A,Ys=new A,Es=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Wy}=r;Wd=this._renderer.getRenderTarget(),qd=this._renderer.getActiveCubeFace(),Xd=this._renderer.getActiveMipmapLevel(),Yd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Im(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Wd,qd,Xd),this._renderer.xr.enabled=Yd,t.scissorTest=!1,Hr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ms||t.mapping===qs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Wd=this._renderer.getRenderTarget(),qd=this._renderer.getActiveCubeFace(),Xd=this._renderer.getActiveMipmapLevel(),Yd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ri,minFilter:ri,generateMipmaps:!1,type:Fe,format:Ti,colorSpace:Io,depthBuffer:!1},s=Cm(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cm(t,e,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=qy(r)),this._blurMaterial=Yy(r,t,e),this._ggxMaterial=Xy(r,t,e)}return s}_compileMaterial(t){let e=new Bt(new Zt,t);this._renderer.compile(e,Ea)}_sceneToCubeUV(t,e,i,s,r){let l=new ni(90,1,e,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,m=f.autoClear,p=f.toneMapping;f.getClearColor(Rm),f.toneMapping=yn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Bt(new Fi,new vn({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,h=x.material,d=!1,v=t.background;v?v.isColor&&(h.color.copy(v),t.background=null,d=!0):(h.color.copy(Rm),d=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[y],r.y,r.z)):_===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[y]));let M=this._cubeSize;Hr(s,_*M,y>2?M:0,M,M),f.setRenderTarget(s),d&&f.render(x,l),f.render(t,l)}f.toneMapping=p,f.autoClear=m,t.background=v}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ms||t.mapping===qs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Im()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Hr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Ea)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=i}_applyGGXFilter(t,e,i){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let l=o.uniforms,c=i/(this._lodMeshes.length-1),u=e/(this._lodMeshes.length-1),f=Math.sqrt(c*c-u*u),m=c*1.25,p=f*m,{_lodMax:g}=this,x=this._sizeLods[i],h=3*x*(i>g-Vr?i-g+Vr:0),d=4*(this._cubeSize-x);l.envMap.value=t.texture,l.roughness.value=p,l.mipInt.value=g-e,Hr(r,h,d,3*x,2*x),s.setRenderTarget(r),s.render(a,Ea),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-i,Hr(t,h,d,3*x,2*x),s.setRenderTarget(t),s.render(a,Ea)}_blur(t,e,i,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,i,o),this._blurPass(r,t,i,i,o)}_blurPass(t,e,i,s,r){let o=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;let c=a.uniforms;c.envMap.value=t.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-i;let u=this._sizeLods[s],f=3*u*(s>this._lodMax-Vr?s-this._lodMax+Vr:0),m=4*(this._cubeSize-u);Hr(e,f,m,3*u,2*u),o.setRenderTarget(e),o.render(l,Ea)}};function qy(n){let t=[],e=[],i=n,s=n-Vr+1+Hy;for(let r=0;r<s;r++){let o=Math.pow(2,i);t.push(o);let a=1/(o-2),l=-a,c=1+a,u=[l,l,c,l,c,c,l,l,c,c,l,c],f=6,m=6,p=3,g=new Float32Array(p*m*f),x=new Float32Array(p*m*f);for(let d=0;d<f;d++){let v=d%3*2/3-1,y=d>2?0:-1,_=[v,y,0,v+2/3,y,0,v+2/3,y+1,0,v,y,0,v+2/3,y+1,0,v,y+1,0];g.set(_,p*m*d);for(let M=0;M<m;M++){let w=u[M*2]*2-1,S=u[M*2+1]*2-1;d===0?Ys.set(1,S,w):d===1?Ys.set(-w,1,-S):d===2?Ys.set(-w,S,1):d===3?Ys.set(-1,S,-w):d===4?Ys.set(-w,-1,S):Ys.set(w,S,-1),Ys.toArray(x,(d*m+M)*p)}}let h=new Zt;h.setAttribute("position",new te(g,p)),h.setAttribute("outputDirection",new te(x,p)),e.push(new Bt(h,null)),i>Vr&&i--}return{lodMeshes:e,sizeLods:t}}function Cm(n,t,e){let i=new Se(n,t,e);return i.texture.mapping=ga,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Hr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Xy(n,t,e){return new he({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Gy,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:fh(),fragmentShader:`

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
		`,blending:$e,depthTest:!1,depthWrite:!1})}function Yy(n,t,e){return new he({name:"SphericalGaussianBlur",defines:{SAMPLES:Vy,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:fh(),fragmentShader:`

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
		`,blending:$e,depthTest:!1,depthWrite:!1})}function Pm(){return new he({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fh(),fragmentShader:`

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
		`,blending:$e,depthTest:!1,depthWrite:!1})}function Im(){return new he({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$e,depthTest:!1,depthWrite:!1})}function fh(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var uh=class extends Se{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Go(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fi(5,5,5),r=new he({name:"CubemapFromEquirect",uniforms:Xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ye,blending:$e});r.uniforms.tEquirect.value=e;let o=new Bt(s,r),a=e.minFilter;return e.minFilter===Ln&&(e.minFilter=ri),new gc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}};function $y(n){let t=new WeakMap,e=new WeakMap,i=null;function s(m,p=!1){return m==null?null:p?o(m):r(m)}function r(m){if(m&&m.isTexture){let p=m.mapping;if(p===yc||p===bc)if(t.has(m)){let g=t.get(m).texture;return a(g,m.mapping)}else{let g=m.image;if(g&&g.height>0){let x=new uh(g.height);return x.fromEquirectangularTexture(n,m),t.set(m,x),m.addEventListener("dispose",c),a(x.texture,m.mapping)}else return null}}return m}function o(m){if(m&&m.isTexture){let p=m.mapping,g=p===yc||p===bc,x=p===Ms||p===qs;if(g||x){let h=e.get(m),d=h!==void 0?h.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==d)return i===null&&(i=new Es(n)),h=g?i.fromEquirectangular(m,h):i.fromCubemap(m,h),h.texture.pmremVersion=m.pmremVersion,e.set(m,h),h.texture;if(h!==void 0)return h.texture;{let v=m.image;return g&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new Es(n)),h=g?i.fromEquirectangular(m):i.fromCubemap(m),h.texture.pmremVersion=m.pmremVersion,e.set(m,h),m.addEventListener("dispose",u),h.texture):null}}}return m}function a(m,p){return p===yc?m.mapping=Ms:p===bc&&(m.mapping=qs),m}function l(m){let p=0,g=6;for(let x=0;x<g;x++)m[x]!==void 0&&p++;return p===g}function c(m){let p=m.target;p.removeEventListener("dispose",c);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function u(m){let p=m.target;p.removeEventListener("dispose",u);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function Zy(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Os("WebGLRenderer: "+i+" extension not supported."),s}}}function jy(n,t,e,i){let s={},r=new WeakMap;function o(f){let m=f.target;m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id];let p=r.get(m);p&&(t.remove(p),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function a(f,m){return s[m.id]===!0||(m.addEventListener("dispose",o),s[m.id]=!0,e.memory.geometries++),m}function l(f){let m=f.attributes;for(let p in m)t.update(m[p],n.ARRAY_BUFFER)}function c(f){let m=[],p=f.index,g=f.attributes.position,x=0;if(g===void 0)return;if(p!==null){let v=p.array;x=p.version;for(let y=0,_=v.length;y<_;y+=3){let M=v[y+0],w=v[y+1],S=v[y+2];m.push(M,w,w,S,S,M)}}else{let v=g.array;x=g.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let M=y+0,w=y+1,S=y+2;m.push(M,w,w,S,S,M)}}let h=new(g.count>=65535?zo:Fo)(m,1);h.version=x;let d=r.get(f);d&&t.remove(d),r.set(f,h)}function u(f){let m=r.get(f);if(m){let p=f.index;p!==null&&m.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function Ky(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,m){n.drawElements(i,m,r,f*o),e.update(m,i,1)}function c(f,m,p){p!==0&&(n.drawElementsInstanced(i,m,r,f*o,p),e.update(m,i,p))}function u(f,m,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,f,0,p);let x=0;for(let h=0;h<p;h++)x+=m[h];e.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Jy(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Xt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Qy(n,t,e){let i=new WeakMap,s=new be;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,m=i.get(a);if(m===void 0||m.count!==f){let E=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",E)};m!==void 0&&m.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;p===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,M=1;_>t.maxTextureSize&&(M=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let w=new Float32Array(_*M*4*f),S=new Rr(w,_,M,f);S.type=zi,S.needsUpdate=!0;let b=y*4;for(let R=0;R<f;R++){let I=h[R],L=d[R],N=v[R],P=_*M*4*R;for(let k=0;k<I.count;k++){let H=k*b;p===!0&&(s.fromBufferAttribute(I,k),w[P+H+0]=s.x,w[P+H+1]=s.y,w[P+H+2]=s.z,w[P+H+3]=0),g===!0&&(s.fromBufferAttribute(L,k),w[P+H+4]=s.x,w[P+H+5]=s.y,w[P+H+6]=s.z,w[P+H+7]=0),x===!0&&(s.fromBufferAttribute(N,k),w[P+H+8]=s.x,w[P+H+9]=s.y,w[P+H+10]=s.z,w[P+H+11]=N.itemSize===4?s.w:1)}}m={count:f,texture:S,size:new rt(_,M)},i.set(a,m),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",m.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}return{update:r}}function t1(n,t,e,i,s){let r=new WeakMap;function o(c){let u=s.render.frame,f=c.geometry,m=t.get(c,f);if(r.get(m)!==u&&(t.update(m),r.set(m,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return m}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var e1={[ha]:"LINEAR_TONE_MAPPING",[ua]:"REINHARD_TONE_MAPPING",[da]:"CINEON_TONE_MAPPING",[fa]:"ACES_FILMIC_TONE_MAPPING",[ma]:"AGX_TONE_MAPPING",[Ws]:"NEUTRAL_TONE_MAPPING",[pa]:"CUSTOM_TONE_MAPPING"};function i1(n,t,e,i,s,r){let o=new Se(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=new Zt;c.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new se([0,2,0,0,2,0],2));let u=new Ur({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Bt(c,u),m=new rn(-1,1,1,-1,0,1),p=null,g=null,x=!1,h,d=null,v=[],y=!1;this.setSize=function(_,M){o.setSize(_,M),a!==null&&a.setSize(_,M),l!==null&&l.setSize(_,M);for(let w=0;w<v.length;w++){let S=v[w];S.setSize&&S.setSize(_,M)}},this.setEffects=function(_){v=_,y=v.length>0&&v[0].isRenderPass===!0;let M=o.width,w=o.height;v.length>0&&a===null&&(a=new Se(M,w,{type:Fe,depthBuffer:!1,stencilBuffer:!1}),l=new Se(M,w,{type:Fe,depthBuffer:!1,stencilBuffer:!1}));for(let S=0;S<v.length;S++){let b=v[S];b.setSize&&b.setSize(M,w)}},this.begin=function(_,M){if(x||_.toneMapping===yn&&v.length===0)return!1;if(d=M,M!==null){let w=M.width,S=M.height;(o.width!==w||o.height!==S)&&this.setSize(w,S)}return y===!1&&_.setRenderTarget(o),h=_.toneMapping,_.toneMapping=yn,!0},this.hasRenderPass=function(){return y},this.end=function(_,M){_.toneMapping=h,x=!0;let w=o,S=a;for(let b=0;b<v.length;b++){let E=v[b];E.enabled!==!1&&(E.render(_,S,w,M),E.needsSwap!==!1&&(w=S,S=S===a?l:a))}if(p!==_.outputColorSpace||g!==_.toneMapping){p=_.outputColorSpace,g=_.toneMapping,u.defines={},re.getTransfer(p)===me&&(u.defines.SRGB_TRANSFER="");let b=e1[g];b&&(u.defines[b]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=w.texture,_.setRenderTarget(d),_.render(f,m),d=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),u.dispose()}}var Km=new Di,jd=new In(1,1),Jm=new Rr,Qm=new ql,t0=new Go,Lm=[],Dm=[],Nm=new Float32Array(16),Um=new Float32Array(9),km=new Float32Array(4);function Wr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Lm[s];if(r===void 0&&(r=new Float32Array(s),Lm[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function oi(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ai(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ph(n,t){let e=Dm[t];e===void 0&&(e=new Int32Array(t),Dm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function n1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function s1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(oi(e,t))return;n.uniform2fv(this.addr,t),ai(e,t)}}function r1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(oi(e,t))return;n.uniform3fv(this.addr,t),ai(e,t)}}function o1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(oi(e,t))return;n.uniform4fv(this.addr,t),ai(e,t)}}function a1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(oi(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ai(e,t)}else{if(oi(e,i))return;km.set(i),n.uniformMatrix2fv(this.addr,!1,km),ai(e,i)}}function l1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(oi(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ai(e,t)}else{if(oi(e,i))return;Um.set(i),n.uniformMatrix3fv(this.addr,!1,Um),ai(e,i)}}function c1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(oi(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ai(e,t)}else{if(oi(e,i))return;Nm.set(i),n.uniformMatrix4fv(this.addr,!1,Nm),ai(e,i)}}function h1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function u1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(oi(e,t))return;n.uniform2iv(this.addr,t),ai(e,t)}}function d1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(oi(e,t))return;n.uniform3iv(this.addr,t),ai(e,t)}}function f1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(oi(e,t))return;n.uniform4iv(this.addr,t),ai(e,t)}}function p1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function m1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(oi(e,t))return;n.uniform2uiv(this.addr,t),ai(e,t)}}function g1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(oi(e,t))return;n.uniform3uiv(this.addr,t),ai(e,t)}}function x1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(oi(e,t))return;n.uniform4uiv(this.addr,t),ai(e,t)}}function v1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(jd.compareFunction=e.isReversedDepthBuffer()?ah:oh,r=jd):r=Km,e.setTexture2D(t||r,s)}function _1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Qm,s)}function y1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||t0,s)}function b1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Jm,s)}function M1(n){switch(n){case 5126:return n1;case 35664:return s1;case 35665:return r1;case 35666:return o1;case 35674:return a1;case 35675:return l1;case 35676:return c1;case 5124:case 35670:return h1;case 35667:case 35671:return u1;case 35668:case 35672:return d1;case 35669:case 35673:return f1;case 5125:return p1;case 36294:return m1;case 36295:return g1;case 36296:return x1;case 35678:case 36198:case 36298:case 36306:case 35682:return v1;case 35679:case 36299:case 36307:return _1;case 35680:case 36300:case 36308:case 36293:return y1;case 36289:case 36303:case 36311:case 36292:return b1}}function w1(n,t){n.uniform1fv(this.addr,t)}function S1(n,t){let e=Wr(t,this.size,2);n.uniform2fv(this.addr,e)}function E1(n,t){let e=Wr(t,this.size,3);n.uniform3fv(this.addr,e)}function T1(n,t){let e=Wr(t,this.size,4);n.uniform4fv(this.addr,e)}function A1(n,t){let e=Wr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function R1(n,t){let e=Wr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function C1(n,t){let e=Wr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function P1(n,t){n.uniform1iv(this.addr,t)}function I1(n,t){n.uniform2iv(this.addr,t)}function L1(n,t){n.uniform3iv(this.addr,t)}function D1(n,t){n.uniform4iv(this.addr,t)}function N1(n,t){n.uniform1uiv(this.addr,t)}function U1(n,t){n.uniform2uiv(this.addr,t)}function k1(n,t){n.uniform3uiv(this.addr,t)}function F1(n,t){n.uniform4uiv(this.addr,t)}function z1(n,t,e){let i=this.cache,s=t.length,r=ph(e,s);oi(i,r)||(n.uniform1iv(this.addr,r),ai(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=jd:o=Km;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function O1(n,t,e){let i=this.cache,s=t.length,r=ph(e,s);oi(i,r)||(n.uniform1iv(this.addr,r),ai(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Qm,r[o])}function B1(n,t,e){let i=this.cache,s=t.length,r=ph(e,s);oi(i,r)||(n.uniform1iv(this.addr,r),ai(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||t0,r[o])}function H1(n,t,e){let i=this.cache,s=t.length,r=ph(e,s);oi(i,r)||(n.uniform1iv(this.addr,r),ai(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Jm,r[o])}function V1(n){switch(n){case 5126:return w1;case 35664:return S1;case 35665:return E1;case 35666:return T1;case 35674:return A1;case 35675:return R1;case 35676:return C1;case 5124:case 35670:return P1;case 35667:case 35671:return I1;case 35668:case 35672:return L1;case 35669:case 35673:return D1;case 5125:return N1;case 36294:return U1;case 36295:return k1;case 36296:return F1;case 35678:case 36198:case 36298:case 36306:case 35682:return z1;case 35679:case 36299:case 36307:return O1;case 35680:case 36300:case 36308:case 36293:return B1;case 36289:case 36303:case 36311:case 36292:return H1}}var Kd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=M1(e.type)}},Jd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=V1(e.type)}},Qd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},$d=/(\w+)(\])?(\[|\.)?/g;function Fm(n,t){n.seq.push(t),n.map[t.id]=t}function G1(n,t,e){let i=n.name,s=i.length;for($d.lastIndex=0;;){let r=$d.exec(i),o=$d.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Fm(e,c===void 0?new Kd(a,n,t):new Jd(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Qd(a),Fm(e,f)),e=f}}}var Gr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);G1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function zm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var W1=37297,q1=0;function X1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Om=new Qt;function Y1(n){re._getMatrix(Om,re.workingColorSpace,n);let t=`mat3( ${Om.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(n)){case Lo:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return Gt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Bm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+X1(n.getShaderSource(t),a)}else return r}function $1(n,t){let e=Y1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var Z1={[ha]:"Linear",[ua]:"Reinhard",[da]:"Cineon",[fa]:"ACESFilmic",[ma]:"AgX",[Ws]:"Neutral",[pa]:"Custom"};function j1(n,t){let e=Z1[t];return e===void 0?(Gt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var hh=new A;function K1(){re.getLuminanceCoefficients(hh);let n=hh.x.toFixed(4),t=hh.y.toFixed(4),e=hh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function J1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Aa).join(`
`)}function Q1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function tb(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Aa(n){return n!==""}function Hm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var eb=/^[ \t]*#include +<([\w\d./]+)>/gm;function tf(n){return n.replace(eb,nb)}var ib=new Map;function nb(n,t){let e=ee[t];if(e===void 0){let i=ib.get(t);if(i!==void 0)e=ee[i],Gt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return tf(e)}var sb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gm(n){return n.replace(sb,rb)}function rb(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wm(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var ob={[Hs]:"SHADOWMAP_TYPE_PCF",[zr]:"SHADOWMAP_TYPE_VSM"};function ab(n){return ob[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var lb={[Ms]:"ENVMAP_TYPE_CUBE",[qs]:"ENVMAP_TYPE_CUBE",[ga]:"ENVMAP_TYPE_CUBE_UV"};function cb(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":lb[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var hb={[qs]:"ENVMAP_MODE_REFRACTION"};function ub(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":hb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var db={[_c]:"ENVMAP_BLENDING_MULTIPLY",[lm]:"ENVMAP_BLENDING_MIX",[cm]:"ENVMAP_BLENDING_ADD"};function fb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":db[n.combine]||"ENVMAP_BLENDING_NONE"}function pb(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function mb(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=ab(e),c=cb(e),u=ub(e),f=fb(e),m=pb(e),p=J1(e),g=Q1(r),x=s.createProgram(),h,d,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Aa).join(`
`),h.length>0&&(h+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Aa).join(`
`),d.length>0&&(d+=`
`)):(h=[Wm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Aa).join(`
`),d=[Wm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yn?"#define TONE_MAPPING":"",e.toneMapping!==yn?ee.tonemapping_pars_fragment:"",e.toneMapping!==yn?j1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,$1("linearToOutputTexel",e.outputColorSpace),K1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Aa).join(`
`)),o=tf(o),o=Hm(o,e),o=Vm(o,e),a=tf(a),a=Hm(a,e),a=Vm(a,e),o=Gm(o),a=Gm(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,h=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,d=["#define varying in",e.glslVersion===Sa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=v+h+o,_=v+d+a,M=zm(s,s.VERTEX_SHADER,y),w=zm(s,s.FRAGMENT_SHADER,_);s.attachShader(x,M),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(I){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",N=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(w)||"",k=L.trim(),H=N.trim(),U=P.trim(),Q=!0,V=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,M,w);else{let j=Bm(s,M,"vertex"),tt=Bm(s,w,"fragment");Xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+k+`
`+j+`
`+tt)}else k!==""?Gt("WebGLProgram: Program Info Log:",k):(H===""||U==="")&&(V=!1);V&&(I.diagnostics={runnable:Q,programLog:k,vertexShader:{log:H,prefix:h},fragmentShader:{log:U,prefix:d}})}s.deleteShader(M),s.deleteShader(w),b=new Gr(s,x),E=tb(s,x)}let b;this.getUniforms=function(){return b===void 0&&S(this),b};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(x,W1)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=q1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=w,this}var gb=0,ef=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new nf(t),e.set(t,i)),i}},nf=class{constructor(t){this.id=gb++,this.code=t,this.usedTimes=0}};function xb(n){return n===Ss||n===Ma||n===wa}function vb(n,t,e,i,s,r){let o=new Cr,a=new ef,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,m=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return l.add(b),b===0?"uv":`uv${b}`}function x(b,E,R,I,L,N){let P=I.fog,k=L.geometry,H=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?I.environment:null,U=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,Q=t.get(b.envMap||H,U),V=Q&&Q.mapping===ga?Q.image.height:null,j=p[b.type];b.precision!==null&&(m=i.getMaxPrecision(b.precision),m!==b.precision&&Gt("WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));let tt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,$=tt!==void 0?tt.length:0,ot=0;k.morphAttributes.position!==void 0&&(ot=1),k.morphAttributes.normal!==void 0&&(ot=2),k.morphAttributes.color!==void 0&&(ot=3);let ut,wt,At,X;if(j){let Ae=Un[j];ut=Ae.vertexShader,wt=Ae.fragmentShader}else{ut=b.vertexShader,wt=b.fragmentShader;let Ae=a.getVertexShaderStage(b),ve=a.getFragmentShaderStage(b);a.update(b,Ae,ve),At=Ae.id,X=ve.id}let K=n.getRenderTarget(),ft=n.state.buffers.depth.getReversed(),Nt=L.isInstancedMesh===!0,F=L.isBatchedMesh===!0,lt=!!b.map,Ut=!!b.matcap,Pt=!!Q,Yt=!!b.aoMap,jt=!!b.lightMap,Wt=!!b.bumpMap&&b.wireframe===!1,Kt=!!b.normalMap,ue=!!b.displacementMap,We=!!b.emissiveMap,Ee=!!b.metalnessMap,Ue=!!b.roughnessMap,O=b.anisotropy>0,Ke=b.clearcoat>0,fe=b.dispersion>0,D=b.retroreflectivity>0,T=b.iridescence>0,G=b.sheen>0,Y=b.transmission>0,J=O&&!!b.anisotropyMap,dt=Ke&&!!b.clearcoatMap,gt=Ke&&!!b.clearcoatNormalMap,et=Ke&&!!b.clearcoatRoughnessMap,nt=T&&!!b.iridescenceMap,xt=T&&!!b.iridescenceThicknessMap,Ft=G&&!!b.sheenColorMap,mt=G&&!!b.sheenRoughnessMap,pt=!!b.specularMap,It=!!b.specularColorMap,Ot=!!b.specularIntensityMap,$t=Y&&!!b.transmissionMap,B=Y&&!!b.thicknessMap,_t=!!b.gradientMap,it=!!b.alphaMap,yt=b.alphaTest>0,Tt=!!b.alphaHash,at=!!b.extensions,Ht=yn;b.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ht=n.toneMapping);let kt={shaderID:j,shaderType:b.type,shaderName:b.name,vertexShader:ut,fragmentShader:wt,defines:b.defines,customVertexShaderID:At,customFragmentShaderID:X,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:F,batchingColor:F&&L._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&L.instanceColor!==null,instancingMorph:Nt&&L.morphTexture!==null,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:re.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:lt,matcap:Ut,envMap:Pt,envMapMode:Pt&&Q.mapping,envMapCubeUVHeight:V,aoMap:Yt,lightMap:jt,bumpMap:Wt,normalMap:Kt,displacementMap:ue,emissiveMap:We,normalMapObjectSpace:Kt&&b.normalMapType===dm,normalMapTangentSpace:Kt&&b.normalMapType===Br,packedNormalMap:Kt&&b.normalMapType===Br&&xb(b.normalMap.format),metalnessMap:Ee,roughnessMap:Ue,anisotropy:O,anisotropyMap:J,clearcoat:Ke,clearcoatMap:dt,clearcoatNormalMap:gt,clearcoatRoughnessMap:et,dispersion:fe,retroreflection:D,iridescence:T,iridescenceMap:nt,iridescenceThicknessMap:xt,sheen:G,sheenColorMap:Ft,sheenRoughnessMap:mt,specularMap:pt,specularColorMap:It,specularIntensityMap:Ot,transmission:Y,transmissionMap:$t,thicknessMap:B,gradientMap:_t,opaque:b.transparent===!1&&b.blending===bs&&b.alphaToCoverage===!1,alphaMap:it,alphaTest:yt,alphaHash:Tt,combine:b.combine,mapUv:lt&&g(b.map.channel),aoMapUv:Yt&&g(b.aoMap.channel),lightMapUv:jt&&g(b.lightMap.channel),bumpMapUv:Wt&&g(b.bumpMap.channel),normalMapUv:Kt&&g(b.normalMap.channel),displacementMapUv:ue&&g(b.displacementMap.channel),emissiveMapUv:We&&g(b.emissiveMap.channel),metalnessMapUv:Ee&&g(b.metalnessMap.channel),roughnessMapUv:Ue&&g(b.roughnessMap.channel),anisotropyMapUv:J&&g(b.anisotropyMap.channel),clearcoatMapUv:dt&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:gt&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:nt&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:mt&&g(b.sheenRoughnessMap.channel),specularMapUv:pt&&g(b.specularMap.channel),specularColorMapUv:It&&g(b.specularColorMap.channel),specularIntensityMapUv:Ot&&g(b.specularIntensityMap.channel),transmissionMapUv:$t&&g(b.transmissionMap.channel),thicknessMapUv:B&&g(b.thicknessMap.channel),alphaMapUv:it&&g(b.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Kt||O),vertexNormals:!!k.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!k.attributes.uv&&(lt||it),fog:!!P,useFog:b.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||k.attributes.normal===void 0&&Kt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ft,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ot,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:N.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ht,decodeVideoTexture:lt&&b.map.isVideoTexture===!0&&re.getTransfer(b.map.colorSpace)===me,decodeVideoTextureEmissive:We&&b.emissiveMap.isVideoTexture===!0&&re.getTransfer(b.emissiveMap.colorSpace)===me,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Be,flipSided:b.side===Ye,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:at&&b.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&b.extensions.multiDraw===!0||F)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function h(b){let E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)E.push(R),E.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(d(E,b),v(E,b),E.push(n.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function d(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapCubeUVHeight),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.morphAttributeCount),b.push(E.numSunLights),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numSunLightShadows),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function v(b,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),b.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),b.push(o.mask)}function y(b){let E=p[b.type],R;if(E){let I=Un[E];R=ti.clone(I.uniforms)}else R=b.uniforms;return R}function _(b,E){let R=u.get(E);return R!==void 0?++R.usedTimes:(R=new mb(n,E,b,s),c.push(R),u.set(E,R)),R}function M(b){if(--b.usedTimes===0){let E=c.indexOf(b);c[E]=c[c.length-1],c.pop(),u.delete(b.cacheKey),b.destroy()}}function w(b){a.remove(b)}function S(){a.dispose()}return{getParameters:x,getProgramCacheKey:h,getUniforms:y,acquireProgram:_,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:S}}function _b(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function yb(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function qm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Xm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(m){let p=0;return m.isInstancedMesh&&(p+=2),m.isSkinnedMesh&&(p+=1),p}function a(m,p,g,x,h,d){let v=n[t];return v===void 0?(v={id:m.id,object:m,geometry:p,material:g,materialVariant:o(m),groupOrder:x,renderOrder:m.renderOrder,z:h,group:d},n[t]=v):(v.id=m.id,v.object=m,v.geometry=p,v.material=g,v.materialVariant=o(m),v.groupOrder=x,v.renderOrder=m.renderOrder,v.z=h,v.group=d),t++,v}function l(m,p,g,x,h,d,v){v.reversedDepth===!0&&(h=-h);let y=a(m,p,g,x,h,d);g.transmission>0?i.push(y):g.transparent===!0?s.push(y):e.push(y)}function c(m,p,g,x,h,d){let v=a(m,p,g,x,h,d);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function u(m,p){e.length>1&&e.sort(m||yb),i.length>1&&i.sort(p||qm),s.length>1&&s.sort(p||qm)}function f(){for(let m=t,p=n.length;m<p;m++){let g=n[m];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function bb(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Xm,n.set(i,[o])):s>=r.length?(o=new Xm,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Mb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new A,color:new bt};break;case"SpotLight":e={position:new A,direction:new A,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":e={color:new bt,position:new A,halfWidth:new A,halfHeight:new A};break}return n[t.id]=e,e}}}function wb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Sb=0;function Eb(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Tb(n){let t=new Mb,e=wb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new A);let s=new A,r=new ht,o=new ht;function a(c){let u=0,f=0,m=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let p=0,g=0,x=0,h=0,d=0,v=0,y=0,_=0,M=0,w=0,S=0,b=0,E=0,R=0;c.sort(Eb);for(let L=0,N=c.length;L<N;L++){let P=c[L],k=P.color,H=P.intensity,U=P.distance,Q=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ss?Q=P.shadow.map.texture:Q=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=k.r*H,f+=k.g*H,m+=k.b*H;else if(P.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(P.sh.coefficients[V],H);R++}else if(P.isSunLight){let V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let j=P.shadow,tt=e.get(P);tt.shadowIntensity=j.intensity,tt.shadowBias=j.bias,tt.shadowNormalBias=j.normalBias,tt.shadowRadius=j.radius,tt.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),i.sunShadow[g]=tt,i.sunShadowMap[g]=Q;let $=j.getViewportCount();for(let ot=0;ot<$;ot++)i.sunShadowMatrix[x+ot]=j.getMatrix(ot),i.sunShadowCascade[x+ot]=j._cascadeData[ot];x+=$,g++}i.sun[p]=V,p++}else if(P.isDirectionalLight){let V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let j=P.shadow,tt=e.get(P);tt.shadowIntensity=j.intensity,tt.shadowBias=j.bias,tt.shadowNormalBias=j.normalBias,tt.shadowRadius=j.radius,tt.shadowMapSize=j.mapSize,i.directionalShadow[h]=tt,i.directionalShadowMap[h]=Q,i.directionalShadowMatrix[h]=P.shadow.matrix,M++}i.directional[h]=V,h++}else if(P.isSpotLight){let V=t.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(k).multiplyScalar(H),V.distance=U,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,i.spot[v]=V;let j=P.shadow;if(P.map&&(i.spotLightMap[b]=P.map,b++,j.updateMatrices(P),P.castShadow&&E++),i.spotLightMatrix[v]=j.matrix,P.castShadow){let tt=e.get(P);tt.shadowIntensity=j.intensity,tt.shadowBias=j.bias,tt.shadowNormalBias=j.normalBias,tt.shadowRadius=j.radius,tt.shadowMapSize=j.mapSize,i.spotShadow[v]=tt,i.spotShadowMap[v]=Q,S++}v++}else if(P.isRectAreaLight){let V=t.get(P);V.color.copy(k).multiplyScalar(H),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),i.rectArea[y]=V,y++}else if(P.isPointLight){let V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){let j=P.shadow,tt=e.get(P);tt.shadowIntensity=j.intensity,tt.shadowBias=j.bias,tt.shadowNormalBias=j.normalBias,tt.shadowRadius=j.radius,tt.shadowMapSize=j.mapSize,tt.shadowCameraNear=j.camera.near,tt.shadowCameraFar=j.camera.far,i.pointShadow[d]=tt,i.pointShadowMap[d]=Q,i.pointShadowMatrix[d]=P.shadow.matrix,w++}i.point[d]=V,d++}else if(P.isHemisphereLight){let V=t.get(P);V.skyColor.copy(P.color).multiplyScalar(H),V.groundColor.copy(P.groundColor).multiplyScalar(H),i.hemi[_]=V,_++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=vt.LTC_FLOAT_1,i.rectAreaLTC2=vt.LTC_FLOAT_2):(i.rectAreaLTC1=vt.LTC_HALF_1,i.rectAreaLTC2=vt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=m;let I=i.hash;(I.sunLength!==p||I.directionalLength!==h||I.pointLength!==d||I.spotLength!==v||I.rectAreaLength!==y||I.hemiLength!==_||I.numSunShadows!==g||I.numDirectionalShadows!==M||I.numPointShadows!==w||I.numSpotShadows!==S||I.numSpotMaps!==b||I.numLightProbes!==R)&&(i.sun.length=p,i.directional.length=h,i.spot.length=v,i.rectArea.length=y,i.point.length=d,i.hemi.length=_,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=S,i.spotShadowMap.length=S,i.spotLightMatrix.length=S+b-E,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=R,I.sunLength=p,I.directionalLength=h,I.pointLength=d,I.spotLength=v,I.rectAreaLength=y,I.hemiLength=_,I.numSunShadows=g,I.numDirectionalShadows=M,I.numPointShadows=w,I.numSpotShadows=S,I.numSpotMaps=b,I.numLightProbes=R,i.version=Sb++)}function l(c,u){let f=0,m=0,p=0,g=0,x=0,h=0,d=u.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){let _=c[v];if(_.isSunLight){let M=i.sun[f];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(d),f++}else if(_.isDirectionalLight){let M=i.directional[m];M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(d),m++}else if(_.isSpotLight){let M=i.spot[g];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(d),M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(d),g++}else if(_.isRectAreaLight){let M=i.rectArea[x];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(d),o.identity(),r.copy(_.matrixWorld),r.premultiply(d),o.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let M=i.point[p];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(d),p++}else if(_.isHemisphereLight){let M=i.hemi[h];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(d),h++}}}return{setup:a,setupView:l,state:i}}function Ym(n){let t=new Tb(n),e=[],i=[],s=[];function r(m){f.camera=m,e.length=0,i.length=0,s.length=0}function o(m){e.push(m)}function a(m){i.push(m)}function l(m){s.push(m)}function c(){t.setup(e)}function u(m){t.setupView(e,m)}let f={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:u,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function Ab(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Ym(n),t.set(s,[a])):r>=o.length?(a=new Ym(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Rb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cb=`uniform sampler2D shadow_pass;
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
}`,Pb=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],Ib=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],$m=new ht,Ta=new A,Zd=new A;function Lb(n,t,e){let i=new Dr,s=new rt,r=new rt,o=new be,a=new kr,l=new rc,c={},u=e.maxTextureSize,f={[ys]:Ye,[Ye]:ys,[Be]:Be},m=new he({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:Rb,fragmentShader:Cb}),p=m.clone();p.defines.HORIZONTAL_PASS=1;let g=new Zt;g.setAttribute("position",new te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Bt(g,m),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hs;let d=this.type;this.render=function(w,S,b){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||w.length===0)return;this.type===Yp&&(Gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hs);let E=n.getRenderTarget(),R=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),L=n.state;L.setBlending($e),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let N=d!==this.type;N&&S.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(k=>k.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,k=w.length;P<k;P++){let H=w[P],U=H.shadow;if(U===void 0){Gt("WebGLShadowMap:",H,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let Q=U.getFrameExtents();s.multiply(Q),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Q.x),s.x=r.x*Q.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Q.y),s.y=r.y*Q.y,U.mapSize.y=r.y));let V=n.state.buffers.depth.getReversed();if(U.camera._reversedDepth=V,U.map===null||N===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===zr){if(H.isPointLight){Gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Se(s.x,s.y,{format:Ss,type:Fe,minFilter:ri,magFilter:ri,generateMipmaps:!1}),U.map.texture.name=H.name+".shadowMap",U.map.depthTexture=new In(s.x,s.y,zi),U.map.depthTexture.name=H.name+".shadowMapDepth",U.map.depthTexture.format=Cn,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=ke,U.map.depthTexture.magFilter=ke}else H.isPointLight?(U.map=new uh(s.x),U.map.depthTexture=new jl(s.x,bn)):(U.map=new Se(s.x,s.y),U.map.depthTexture=new In(s.x,s.y,bn)),U.map.depthTexture.name=H.name+".shadowMap",U.map.depthTexture.format=Cn,this.type===Hs?(U.map.depthTexture.compareFunction=V?ah:oh,U.map.depthTexture.minFilter=ri,U.map.depthTexture.magFilter=ri):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=ke,U.map.depthTexture.magFilter=ke);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let j=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();H.isPointLight!==!0&&U.updateMatrices(H,b);for(let tt=0;tt<j;tt++){let $=U.getCamera(tt);if(H.isPointLight){let ot=U.camera,ut=U.matrix,wt=H.distance||ot.far;wt!==ot.far&&(ot.far=wt,ot.updateProjectionMatrix()),Ta.setFromMatrixPosition(H.matrixWorld),ot.position.copy(Ta),Zd.copy(ot.position),Zd.add(Pb[tt]),ot.up.copy(Ib[tt]),ot.lookAt(Zd),ot.updateMatrixWorld(),ut.makeTranslation(-Ta.x,-Ta.y,-Ta.z),$m.multiplyMatrices(ot.projectionMatrix,ot.matrixWorldInverse),U._frustum.setFromProjectionMatrix($m,ot.coordinateSystem,ot.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)n.setRenderTarget(U.map,tt),n.clear();else{tt===0&&(n.setRenderTarget(U.map),n.clear());let ot=U.getViewport(tt);o.set(r.x*ot.x,r.y*ot.y,r.x*ot.z,r.y*ot.w),L.viewport(o)}i=U.getFrustum(tt),_(S,b,$,H,this.type)}U.isPointLightShadow!==!0&&this.type===zr&&v(U,b),U.needsUpdate=!1}d=this.type,h.needsUpdate=!1,n.setRenderTarget(E,R,I)};function v(w,S){let b=t.update(x);m.defines.VSM_SAMPLES!==w.blurSamples&&(m.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,m.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new Se(s.x,s.y,{format:Ss,type:Fe}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),m.uniforms.shadow_pass.value=w.map.depthTexture,m.uniforms.resolution.value.set(w.map.width,w.map.height),m.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(S,null,b,m,x,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(S,null,b,p,x,null)}function y(w,S,b,E){let R=null,I=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)R=I;else if(R=b.isPointLight===!0?l:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let L=R.uuid,N=S.uuid,P=c[L];P===void 0&&(P={},c[L]=P);let k=P[N];k===void 0&&(k=R.clone(),P[N]=k,S.addEventListener("dispose",M)),R=k}if(R.visible=S.visible,R.wireframe=S.wireframe,E===zr?R.side=S.shadowSide!==null?S.shadowSide:S.side:R.side=S.shadowSide!==null?S.shadowSide:f[S.side],R.alphaMap=S.alphaMap,R.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,R.map=S.map,R.clipShadows=S.clipShadows,R.clippingPlanes=S.clippingPlanes,R.clipIntersection=S.clipIntersection,R.displacementMap=S.displacementMap,R.displacementScale=S.displacementScale,R.displacementBias=S.displacementBias,R.wireframeLinewidth=S.wireframeLinewidth,R.linewidth=S.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let L=n.properties.get(R);L.light=b}return R}function _(w,S,b,E,R){if(w.visible===!1)return;if(w.layers.test(S.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&R===zr)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let N=t.update(w),P=w.material;if(Array.isArray(P)){let k=N.groups;for(let H=0,U=k.length;H<U;H++){let Q=k[H],V=P[Q.materialIndex];if(V&&V.visible){let j=y(w,V,E,R);w.onBeforeShadow(n,w,S,b,N,j,Q),n.renderBufferDirect(b,null,N,j,w,Q),w.onAfterShadow(n,w,S,b,N,j,Q)}}}else if(P.visible){let k=y(w,P,E,R);w.onBeforeShadow(n,w,S,b,N,k,null),n.renderBufferDirect(b,null,N,k,w,null),w.onAfterShadow(n,w,S,b,N,k,null)}}let L=w.children;for(let N=0,P=L.length;N<P;N++)_(L[N],S,b,E,R)}function M(w){w.target.removeEventListener("dispose",M);for(let b in c){let E=c[b],R=w.target.uuid;R in E&&(E[R].dispose(),delete E[R])}}}function Db(n,t){function e(){let B=!1,_t=new be,it=null,yt=new be(0,0,0,0);return{setMask:function(Tt){it!==Tt&&!B&&(n.colorMask(Tt,Tt,Tt,Tt),it=Tt)},setLocked:function(Tt){B=Tt},setClear:function(Tt,at,Ht,kt,Ae){Ae===!0&&(Tt*=kt,at*=kt,Ht*=kt),_t.set(Tt,at,Ht,kt),yt.equals(_t)===!1&&(n.clearColor(Tt,at,Ht,kt),yt.copy(_t))},reset:function(){B=!1,it=null,yt.set(-1,0,0,0)}}}function i(){let B=!1,_t=!1,it=null,yt=null,Tt=null;return{setReversed:function(at){if(_t!==at){let Ht=t.get("EXT_clip_control");at?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),_t=at;let kt=Tt;Tt=null,this.setClear(kt)}},getReversed:function(){return _t},setTest:function(at){at?K(n.DEPTH_TEST):ft(n.DEPTH_TEST)},setMask:function(at){it!==at&&!B&&(n.depthMask(at),it=at)},setFunc:function(at){if(_t&&(at=wm[at]),yt!==at){switch(at){case Nl:n.depthFunc(n.NEVER);break;case Ul:n.depthFunc(n.ALWAYS);break;case kl:n.depthFunc(n.LESS);break;case wr:n.depthFunc(n.LEQUAL);break;case Fl:n.depthFunc(n.EQUAL);break;case zl:n.depthFunc(n.GEQUAL);break;case Ol:n.depthFunc(n.GREATER);break;case Bl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}yt=at}},setLocked:function(at){B=at},setClear:function(at){Tt!==at&&(Tt=at,_t&&(at=1-at),n.clearDepth(at))},reset:function(){B=!1,it=null,yt=null,Tt=null,_t=!1}}}function s(){let B=!1,_t=null,it=null,yt=null,Tt=null,at=null,Ht=null,kt=null,Ae=null;return{setTest:function(ve){B||(ve?K(n.STENCIL_TEST):ft(n.STENCIL_TEST))},setMask:function(ve){_t!==ve&&!B&&(n.stencilMask(ve),_t=ve)},setFunc:function(ve,hn,En){(it!==ve||yt!==hn||Tt!==En)&&(n.stencilFunc(ve,hn,En),it=ve,yt=hn,Tt=En)},setOp:function(ve,hn,En){(at!==ve||Ht!==hn||kt!==En)&&(n.stencilOp(ve,hn,En),at=ve,Ht=hn,kt=En)},setLocked:function(ve){B=ve},setClear:function(ve){Ae!==ve&&(n.clearStencil(ve),Ae=ve)},reset:function(){B=!1,_t=null,it=null,yt=null,Tt=null,at=null,Ht=null,kt=null,Ae=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,u={},f={},m={},p=new WeakMap,g=[],x=null,h=!1,d=null,v=null,y=null,_=null,M=null,w=null,S=null,b=new bt(0,0,0),E=0,R=!1,I=null,L=null,N=null,P=null,k=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,Q=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(V)[1]),U=Q>=1):V.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),U=Q>=2);let j=null,tt={},$=n.getParameter(n.SCISSOR_BOX),ot=n.getParameter(n.VIEWPORT),ut=new be().fromArray($),wt=new be().fromArray(ot);function At(B,_t,it,yt){let Tt=new Uint8Array(4),at=n.createTexture();n.bindTexture(B,at),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ht=0;Ht<it;Ht++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(_t,0,n.RGBA,1,1,yt,0,n.RGBA,n.UNSIGNED_BYTE,Tt):n.texImage2D(_t+Ht,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Tt);return at}let X={};X[n.TEXTURE_2D]=At(n.TEXTURE_2D,n.TEXTURE_2D,1),X[n.TEXTURE_CUBE_MAP]=At(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[n.TEXTURE_2D_ARRAY]=At(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),X[n.TEXTURE_3D]=At(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(n.DEPTH_TEST),o.setFunc(wr),Wt(!1),Kt(Ed),K(n.CULL_FACE),Yt($e);function K(B){u[B]!==!0&&(n.enable(B),u[B]=!0)}function ft(B){u[B]!==!1&&(n.disable(B),u[B]=!1)}function Nt(B,_t){return m[B]!==_t?(n.bindFramebuffer(B,_t),m[B]=_t,B===n.DRAW_FRAMEBUFFER&&(m[n.FRAMEBUFFER]=_t),B===n.FRAMEBUFFER&&(m[n.DRAW_FRAMEBUFFER]=_t),!0):!1}function F(B,_t){let it=g,yt=!1;if(B){it=p.get(_t),it===void 0&&(it=[],p.set(_t,it));let Tt=B.textures;if(it.length!==Tt.length||it[0]!==n.COLOR_ATTACHMENT0){for(let at=0,Ht=Tt.length;at<Ht;at++)it[at]=n.COLOR_ATTACHMENT0+at;it.length=Tt.length,yt=!0}}else it[0]!==n.BACK&&(it[0]=n.BACK,yt=!0);yt&&n.drawBuffers(it)}function lt(B){return x!==B?(n.useProgram(B),x=B,!0):!1}let Ut={[on]:n.FUNC_ADD,[$p]:n.FUNC_SUBTRACT,[Zp]:n.FUNC_REVERSE_SUBTRACT};Ut[jp]=n.MIN,Ut[Kp]=n.MAX;let Pt={[Gs]:n.ZERO,[Jp]:n.ONE,[Qp]:n.SRC_COLOR,[Rd]:n.SRC_ALPHA,[nm]:n.SRC_ALPHA_SATURATE,[ca]:n.DST_COLOR,[la]:n.DST_ALPHA,[tm]:n.ONE_MINUS_SRC_COLOR,[Cd]:n.ONE_MINUS_SRC_ALPHA,[im]:n.ONE_MINUS_DST_COLOR,[em]:n.ONE_MINUS_DST_ALPHA,[sm]:n.CONSTANT_COLOR,[rm]:n.ONE_MINUS_CONSTANT_COLOR,[om]:n.CONSTANT_ALPHA,[am]:n.ONE_MINUS_CONSTANT_ALPHA};function Yt(B,_t,it,yt,Tt,at,Ht,kt,Ae,ve){if(B===$e){h===!0&&(ft(n.BLEND),h=!1);return}if(h===!1&&(K(n.BLEND),h=!0),B!==vc){if(B!==d||ve!==R){if((v!==on||M!==on)&&(n.blendEquation(n.FUNC_ADD),v=on,M=on),ve)switch(B){case bs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vs:n.blendFunc(n.ONE,n.ONE);break;case Td:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ad:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Xt("WebGLState: Invalid blending: ",B);break}else switch(B){case bs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Td:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ad:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",B);break}y=null,_=null,w=null,S=null,b.set(0,0,0),E=0,d=B,R=ve}return}Tt=Tt||_t,at=at||it,Ht=Ht||yt,(_t!==v||Tt!==M)&&(n.blendEquationSeparate(Ut[_t],Ut[Tt]),v=_t,M=Tt),(it!==y||yt!==_||at!==w||Ht!==S)&&(n.blendFuncSeparate(Pt[it],Pt[yt],Pt[at],Pt[Ht]),y=it,_=yt,w=at,S=Ht),(kt.equals(b)===!1||Ae!==E)&&(n.blendColor(kt.r,kt.g,kt.b,Ae),b.copy(kt),E=Ae),d=B,R=!1}function jt(B,_t){B.side===Be?ft(n.CULL_FACE):K(n.CULL_FACE);let it=B.side===Ye;_t&&(it=!it),Wt(it),B.blending===bs&&B.transparent===!1?Yt($e):Yt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let yt=B.stencilWrite;a.setTest(yt),yt&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),We(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):ft(n.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(B){I!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),I=B)}function Kt(B){B!==qp?(K(n.CULL_FACE),B!==L&&(B===Ed?n.cullFace(n.BACK):B===Xp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ft(n.CULL_FACE),L=B}function ue(B){B!==N&&(U&&n.lineWidth(B),N=B)}function We(B,_t,it){B?(K(n.POLYGON_OFFSET_FILL),(P!==_t||k!==it)&&(P=_t,k=it,o.getReversed()&&(_t=-_t),n.polygonOffset(_t,it))):ft(n.POLYGON_OFFSET_FILL)}function Ee(B){B?K(n.SCISSOR_TEST):ft(n.SCISSOR_TEST)}function Ue(B){B===void 0&&(B=n.TEXTURE0+H-1),j!==B&&(n.activeTexture(B),j=B)}function O(B,_t,it){it===void 0&&(j===null?it=n.TEXTURE0+H-1:it=j);let yt=tt[it];yt===void 0&&(yt={type:void 0,texture:void 0},tt[it]=yt),(yt.type!==B||yt.texture!==_t)&&(j!==it&&(n.activeTexture(it),j=it),n.bindTexture(B,_t||X[B]),yt.type=B,yt.texture=_t)}function Ke(){let B=tt[j];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function fe(){try{n.compressedTexImage2D(...arguments)}catch(B){Xt("WebGLState:",B)}}function D(){try{n.compressedTexImage3D(...arguments)}catch(B){Xt("WebGLState:",B)}}function T(){try{n.texSubImage2D(...arguments)}catch(B){Xt("WebGLState:",B)}}function G(){try{n.texSubImage3D(...arguments)}catch(B){Xt("WebGLState:",B)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(B){Xt("WebGLState:",B)}}function J(){try{n.compressedTexSubImage3D(...arguments)}catch(B){Xt("WebGLState:",B)}}function dt(){try{n.texStorage2D(...arguments)}catch(B){Xt("WebGLState:",B)}}function gt(){try{n.texStorage3D(...arguments)}catch(B){Xt("WebGLState:",B)}}function et(){try{n.texImage2D(...arguments)}catch(B){Xt("WebGLState:",B)}}function nt(){try{n.texImage3D(...arguments)}catch(B){Xt("WebGLState:",B)}}function xt(B){return f[B]!==void 0?f[B]:n.getParameter(B)}function Ft(B,_t){f[B]!==_t&&(n.pixelStorei(B,_t),f[B]=_t)}function mt(B){ut.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),ut.copy(B))}function pt(B){wt.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),wt.copy(B))}function It(B,_t){let it=c.get(_t);it===void 0&&(it=new WeakMap,c.set(_t,it));let yt=it.get(B);yt===void 0&&(yt=n.getUniformBlockIndex(_t,B.name),it.set(B,yt))}function Ot(B,_t){let yt=c.get(_t).get(B);l.get(_t)!==yt&&(n.uniformBlockBinding(_t,yt,B.__bindingPointIndex),l.set(_t,yt))}function $t(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},j=null,tt={},m={},p=new WeakMap,g=[],x=null,h=!1,d=null,v=null,y=null,_=null,M=null,w=null,S=null,b=new bt(0,0,0),E=0,R=!1,I=null,L=null,N=null,P=null,k=null,ut.set(0,0,n.canvas.width,n.canvas.height),wt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:ft,bindFramebuffer:Nt,drawBuffers:F,useProgram:lt,setBlending:Yt,setMaterial:jt,setFlipSided:Wt,setCullFace:Kt,setLineWidth:ue,setPolygonOffset:We,setScissorTest:Ee,activeTexture:Ue,bindTexture:O,unbindTexture:Ke,compressedTexImage2D:fe,compressedTexImage3D:D,texImage2D:et,texImage3D:nt,pixelStorei:Ft,getParameter:xt,updateUBOMapping:It,uniformBlockBinding:Ot,texStorage2D:dt,texStorage3D:gt,texSubImage2D:T,texSubImage3D:G,compressedTexSubImage2D:Y,compressedTexSubImage3D:J,scissor:mt,viewport:pt,reset:$t}}function Nb(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,u=new WeakMap,f=new Set,m,p=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(D,T){return g?new OffscreenCanvas(D,T):Do("canvas")}function h(D,T,G){let Y=1,J=fe(D);if((J.width>G||J.height>G)&&(Y=G/Math.max(J.width,J.height)),Y<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let dt=Math.floor(Y*J.width),gt=Math.floor(Y*J.height);m===void 0&&(m=x(dt,gt));let et=T?x(dt,gt):m;return et.width=dt,et.height=gt,et.getContext("2d").drawImage(D,0,0,dt,gt),Gt("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+dt+"x"+gt+")."),et}else return"data"in D&&Gt("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),D;return D}function d(D){return D.generateMipmaps}function v(D){n.generateMipmap(D)}function y(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(D,T,G,Y,J,dt=!1){if(D!==null){if(n[D]!==void 0)return n[D];Gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let gt;Y&&(gt=t.get("EXT_texture_norm16"),gt||Gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=T;if(T===n.RED&&(G===n.FLOAT&&(et=n.R32F),G===n.HALF_FLOAT&&(et=n.R16F),G===n.UNSIGNED_BYTE&&(et=n.R8),G===n.UNSIGNED_SHORT&&gt&&(et=gt.R16_EXT),G===n.SHORT&&gt&&(et=gt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(et=n.R8UI),G===n.UNSIGNED_SHORT&&(et=n.R16UI),G===n.UNSIGNED_INT&&(et=n.R32UI),G===n.BYTE&&(et=n.R8I),G===n.SHORT&&(et=n.R16I),G===n.INT&&(et=n.R32I)),T===n.RG&&(G===n.FLOAT&&(et=n.RG32F),G===n.HALF_FLOAT&&(et=n.RG16F),G===n.UNSIGNED_BYTE&&(et=n.RG8),G===n.UNSIGNED_SHORT&&gt&&(et=gt.RG16_EXT),G===n.SHORT&&gt&&(et=gt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(et=n.RG8UI),G===n.UNSIGNED_SHORT&&(et=n.RG16UI),G===n.UNSIGNED_INT&&(et=n.RG32UI),G===n.BYTE&&(et=n.RG8I),G===n.SHORT&&(et=n.RG16I),G===n.INT&&(et=n.RG32I)),T===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(et=n.RGB8UI),G===n.UNSIGNED_SHORT&&(et=n.RGB16UI),G===n.UNSIGNED_INT&&(et=n.RGB32UI),G===n.BYTE&&(et=n.RGB8I),G===n.SHORT&&(et=n.RGB16I),G===n.INT&&(et=n.RGB32I)),T===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(et=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(et=n.RGBA16UI),G===n.UNSIGNED_INT&&(et=n.RGBA32UI),G===n.BYTE&&(et=n.RGBA8I),G===n.SHORT&&(et=n.RGBA16I),G===n.INT&&(et=n.RGBA32I)),T===n.RGB&&(G===n.UNSIGNED_SHORT&&gt&&(et=gt.RGB16_EXT),G===n.SHORT&&gt&&(et=gt.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(et=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(et=n.R11F_G11F_B10F)),T===n.RGBA){let nt=dt?Lo:re.getTransfer(J);G===n.FLOAT&&(et=n.RGBA32F),G===n.HALF_FLOAT&&(et=n.RGBA16F),G===n.UNSIGNED_BYTE&&(et=nt===me?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&gt&&(et=gt.RGBA16_EXT),G===n.SHORT&&gt&&(et=gt.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(et=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(et=n.RGB5_A1)}return(et===n.R16F||et===n.R32F||et===n.RG16F||et===n.RG32F||et===n.RGBA16F||et===n.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function M(D,T){let G;return D?T===null||T===bn||T===ws?G=n.DEPTH24_STENCIL8:T===zi?G=n.DEPTH32F_STENCIL8:T===Or&&(G=n.DEPTH24_STENCIL8,Gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===bn||T===ws?G=n.DEPTH_COMPONENT24:T===zi?G=n.DEPTH_COMPONENT32F:T===Or&&(G=n.DEPTH_COMPONENT16),G}function w(D,T){return d(D)===!0||D.isFramebufferTexture&&D.minFilter!==ke&&D.minFilter!==ri?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function S(D){let T=D.target;T.removeEventListener("dispose",S),E(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&f.delete(T)}function b(D){let T=D.target;T.removeEventListener("dispose",b),I(T)}function E(D){let T=i.get(D);if(T.__webglInit===void 0)return;let G=D.source,Y=p.get(G);if(Y){let J=Y[T.__cacheKey];J.usedTimes--,J.usedTimes===0&&R(D),Object.keys(Y).length===0&&p.delete(G)}i.remove(D)}function R(D){let T=i.get(D);n.deleteTexture(T.__webglTexture);let G=D.source,Y=p.get(G);delete Y[T.__cacheKey],o.memory.textures--}function I(D){let T=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(T.__webglFramebuffer[Y]))for(let J=0;J<T.__webglFramebuffer[Y].length;J++)n.deleteFramebuffer(T.__webglFramebuffer[Y][J]);else n.deleteFramebuffer(T.__webglFramebuffer[Y]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[Y])}else{if(Array.isArray(T.__webglFramebuffer))for(let Y=0;Y<T.__webglFramebuffer.length;Y++)n.deleteFramebuffer(T.__webglFramebuffer[Y]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Y=0;Y<T.__webglColorRenderbuffer.length;Y++)T.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[Y]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let G=D.textures;for(let Y=0,J=G.length;Y<J;Y++){let dt=i.get(G[Y]);dt.__webglTexture&&(n.deleteTexture(dt.__webglTexture),o.memory.textures--),i.remove(G[Y])}i.remove(D)}let L=0;function N(){L=0}function P(){return L}function k(D){L=D}function H(){let D=L;return D>=s.maxTextures&&Gt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,D}function U(D){let T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function Q(D,T){let G=i.get(D);if(D.isVideoTexture&&O(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&G.__version!==D.version){let Y=D.image;if(Y===null)Gt("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)Gt("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(G,D,T);return}}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+T)}function V(D,T){let G=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){ft(G,D,T);return}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+T)}function j(D,T){let G=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){ft(G,D,T);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+T)}function tt(D,T){let G=i.get(D);if(D.isCubeDepthTexture!==!0&&D.version>0&&G.__version!==D.version){Nt(G,D,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+T)}let $={[si]:n.REPEAT,[Rn]:n.CLAMP_TO_EDGE,[Hl]:n.MIRRORED_REPEAT},ot={[ke]:n.NEAREST,[hm]:n.NEAREST_MIPMAP_NEAREST,[xa]:n.NEAREST_MIPMAP_LINEAR,[ri]:n.LINEAR,[Mc]:n.LINEAR_MIPMAP_NEAREST,[Ln]:n.LINEAR_MIPMAP_LINEAR},ut={[pm]:n.NEVER,[_m]:n.ALWAYS,[mm]:n.LESS,[oh]:n.LEQUAL,[gm]:n.EQUAL,[ah]:n.GEQUAL,[xm]:n.GREATER,[vm]:n.NOTEQUAL};function wt(D,T){if(T.type===zi&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===ri||T.magFilter===Mc||T.magFilter===xa||T.magFilter===Ln||T.minFilter===ri||T.minFilter===Mc||T.minFilter===xa||T.minFilter===Ln)&&Gt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,$[T.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,$[T.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,$[T.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,ot[T.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,ot[T.minFilter]),T.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,ut[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ke||T.minFilter!==xa&&T.minFilter!==Ln||T.type===zi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function At(D,T){let G=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",S));let Y=T.source,J=p.get(Y);J===void 0&&(J={},p.set(Y,J));let dt=U(T);if(dt!==D.__cacheKey){J[dt]===void 0&&(J[dt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),J[dt].usedTimes++;let gt=J[D.__cacheKey];gt!==void 0&&(J[D.__cacheKey].usedTimes--,gt.usedTimes===0&&R(T)),D.__cacheKey=dt,D.__webglTexture=J[dt].texture}return G}function X(D,T,G){return Math.floor(Math.floor(D/G)/T)}function K(D,T,G,Y){let dt=D.updateRanges;if(dt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,G,Y,T.data);else{dt.sort((Ft,mt)=>Ft.start-mt.start);let gt=0;for(let Ft=1;Ft<dt.length;Ft++){let mt=dt[gt],pt=dt[Ft],It=mt.start+mt.count,Ot=X(pt.start,T.width,4),$t=X(mt.start,T.width,4);pt.start<=It+1&&Ot===$t&&X(pt.start+pt.count-1,T.width,4)===Ot?mt.count=Math.max(mt.count,pt.start+pt.count-mt.start):(++gt,dt[gt]=pt)}dt.length=gt+1;let et=e.getParameter(n.UNPACK_ROW_LENGTH),nt=e.getParameter(n.UNPACK_SKIP_PIXELS),xt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let Ft=0,mt=dt.length;Ft<mt;Ft++){let pt=dt[Ft],It=Math.floor(pt.start/4),Ot=Math.ceil(pt.count/4),$t=It%T.width,B=Math.floor(It/T.width),_t=Ot,it=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,$t),e.pixelStorei(n.UNPACK_SKIP_ROWS,B),e.texSubImage2D(n.TEXTURE_2D,0,$t,B,_t,it,G,Y,T.data)}D.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,et),e.pixelStorei(n.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(n.UNPACK_SKIP_ROWS,xt)}}function ft(D,T,G){let Y=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Y=n.TEXTURE_3D);let J=At(D,T),dt=T.source;e.bindTexture(Y,D.__webglTexture,n.TEXTURE0+G);let gt=i.get(dt);if(dt.version!==gt.__version||J===!0){if(e.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let it=re.getPrimaries(re.workingColorSpace),yt=T.colorSpace===Mn?null:re.getPrimaries(T.colorSpace),Tt=T.colorSpace===Mn||it===yt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let nt=h(T.image,!1,s.maxTextureSize);nt=Ke(T,nt);let xt=r.convert(T.format,T.colorSpace),Ft=r.convert(T.type),mt=_(T.internalFormat,xt,Ft,T.normalized,T.colorSpace,T.isVideoTexture);wt(Y,T);let pt,It=T.mipmaps,Ot=T.isVideoTexture!==!0,$t=gt.__version===void 0||J===!0,B=dt.dataReady,_t=w(T,nt);if(T.isDepthTexture)mt=M(T.format===Dn,T.type),$t&&(Ot?e.texStorage2D(n.TEXTURE_2D,1,mt,nt.width,nt.height):e.texImage2D(n.TEXTURE_2D,0,mt,nt.width,nt.height,0,xt,Ft,null));else if(T.isDataTexture)if(It.length>0){Ot&&$t&&e.texStorage2D(n.TEXTURE_2D,_t,mt,It[0].width,It[0].height);for(let it=0,yt=It.length;it<yt;it++)pt=It[it],Ot?B&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,pt.width,pt.height,xt,Ft,pt.data):e.texImage2D(n.TEXTURE_2D,it,mt,pt.width,pt.height,0,xt,Ft,pt.data);T.generateMipmaps=!1}else Ot?($t&&e.texStorage2D(n.TEXTURE_2D,_t,mt,nt.width,nt.height),B&&K(T,nt,xt,Ft)):e.texImage2D(n.TEXTURE_2D,0,mt,nt.width,nt.height,0,xt,Ft,nt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ot&&$t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,mt,It[0].width,It[0].height,nt.depth);for(let it=0,yt=It.length;it<yt;it++)if(pt=It[it],T.format!==Ti)if(xt!==null)if(Ot){if(B)if(T.layerUpdates.size>0){let Tt=Gd(pt.width,pt.height,T.format,T.type);for(let at of T.layerUpdates){let Ht=pt.data.subarray(at*Tt/pt.data.BYTES_PER_ELEMENT,(at+1)*Tt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,at,pt.width,pt.height,1,xt,Ht)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,pt.width,pt.height,nt.depth,xt,pt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,it,mt,pt.width,pt.height,nt.depth,0,pt.data,0,0);else Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?B&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,pt.width,pt.height,nt.depth,xt,Ft,pt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,it,mt,pt.width,pt.height,nt.depth,0,xt,Ft,pt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Ot&&$t&&e.texStorage2D(n.TEXTURE_2D,_t,mt,It[0].width,It[0].height);for(let it=0,yt=It.length;it<yt;it++)pt=It[it],T.format!==Ti?xt!==null?Ot?B&&e.compressedTexSubImage2D(n.TEXTURE_2D,it,0,0,pt.width,pt.height,xt,pt.data):e.compressedTexImage2D(n.TEXTURE_2D,it,mt,pt.width,pt.height,0,pt.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?B&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,pt.width,pt.height,xt,Ft,pt.data):e.texImage2D(n.TEXTURE_2D,it,mt,pt.width,pt.height,0,xt,Ft,pt.data)}else if(T.isDataArrayTexture)if(Ot){if($t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,mt,nt.width,nt.height,nt.depth),B)if(T.layerUpdates.size>0){let it=Gd(nt.width,nt.height,T.format,T.type);for(let yt of T.layerUpdates){let Tt=nt.data.subarray(yt*it/nt.data.BYTES_PER_ELEMENT,(yt+1)*it/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,yt,nt.width,nt.height,1,xt,Ft,Tt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,xt,Ft,nt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,mt,nt.width,nt.height,nt.depth,0,xt,Ft,nt.data);else if(T.isData3DTexture)Ot?($t&&e.texStorage3D(n.TEXTURE_3D,_t,mt,nt.width,nt.height,nt.depth),B&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,xt,Ft,nt.data)):e.texImage3D(n.TEXTURE_3D,0,mt,nt.width,nt.height,nt.depth,0,xt,Ft,nt.data);else if(T.isFramebufferTexture){if($t)if(Ot)e.texStorage2D(n.TEXTURE_2D,_t,mt,nt.width,nt.height);else{let it=nt.width,yt=nt.height;for(let Tt=0;Tt<_t;Tt++)e.texImage2D(n.TEXTURE_2D,Tt,mt,it,yt,0,xt,Ft,null),it>>=1,yt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){let it=n.canvas;if(it.hasAttribute("layoutsubtree")||it.setAttribute("layoutsubtree","true"),nt.parentNode!==it){it.appendChild(nt),f.add(T),it.onpaint=yt=>{let Tt=yt.changedElements;for(let at of f)Tt.includes(at.image)&&(at.needsUpdate=!0)},it.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,nt);else{let Tt=n.RGBA,at=n.RGBA,Ht=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Tt,at,Ht,nt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(It.length>0){if(Ot&&$t){let it=fe(It[0]);e.texStorage2D(n.TEXTURE_2D,_t,mt,it.width,it.height)}for(let it=0,yt=It.length;it<yt;it++)pt=It[it],Ot?B&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,xt,Ft,pt):e.texImage2D(n.TEXTURE_2D,it,mt,xt,Ft,pt);T.generateMipmaps=!1}else if(Ot){if($t){let it=fe(nt);e.texStorage2D(n.TEXTURE_2D,_t,mt,it.width,it.height)}B&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,xt,Ft,nt)}else e.texImage2D(n.TEXTURE_2D,0,mt,xt,Ft,nt);d(T)&&v(Y),gt.__version=dt.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function Nt(D,T,G){if(T.image.length!==6)return;let Y=At(D,T),J=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+G);let dt=i.get(J);if(J.version!==dt.__version||Y===!0){e.activeTexture(n.TEXTURE0+G);let gt=re.getPrimaries(re.workingColorSpace),et=T.colorSpace===Mn?null:re.getPrimaries(T.colorSpace),nt=T.colorSpace===Mn||gt===et?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let xt=T.isCompressedTexture||T.image[0].isCompressedTexture,Ft=T.image[0]&&T.image[0].isDataTexture,mt=[];for(let at=0;at<6;at++)!xt&&!Ft?mt[at]=h(T.image[at],!0,s.maxCubemapSize):mt[at]=Ft?T.image[at].image:T.image[at],mt[at]=Ke(T,mt[at]);let pt=mt[0],It=r.convert(T.format,T.colorSpace),Ot=r.convert(T.type),$t=_(T.internalFormat,It,Ot,T.normalized,T.colorSpace),B=T.isVideoTexture!==!0,_t=dt.__version===void 0||Y===!0,it=J.dataReady,yt=w(T,pt);wt(n.TEXTURE_CUBE_MAP,T);let Tt;if(xt){B&&_t&&e.texStorage2D(n.TEXTURE_CUBE_MAP,yt,$t,pt.width,pt.height);for(let at=0;at<6;at++){Tt=mt[at].mipmaps;for(let Ht=0;Ht<Tt.length;Ht++){let kt=Tt[Ht];T.format!==Ti?It!==null?B?it&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ht,0,0,kt.width,kt.height,It,kt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ht,$t,kt.width,kt.height,0,kt.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ht,0,0,kt.width,kt.height,It,Ot,kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ht,$t,kt.width,kt.height,0,It,Ot,kt.data)}}}else{if(Tt=T.mipmaps,B&&_t){Tt.length>0&&yt++;let at=fe(mt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,yt,$t,at.width,at.height)}for(let at=0;at<6;at++)if(Ft){B?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,mt[at].width,mt[at].height,It,Ot,mt[at].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,$t,mt[at].width,mt[at].height,0,It,Ot,mt[at].data);for(let Ht=0;Ht<Tt.length;Ht++){let Ae=Tt[Ht].image[at].image;B?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ht+1,0,0,Ae.width,Ae.height,It,Ot,Ae.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ht+1,$t,Ae.width,Ae.height,0,It,Ot,Ae.data)}}else{B?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,It,Ot,mt[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,$t,It,Ot,mt[at]);for(let Ht=0;Ht<Tt.length;Ht++){let kt=Tt[Ht];B?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ht+1,0,0,It,Ot,kt.image[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ht+1,$t,It,Ot,kt.image[at])}}}d(T)&&v(n.TEXTURE_CUBE_MAP),dt.__version=J.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function F(D,T,G,Y,J,dt){let gt=r.convert(G.format,G.colorSpace),et=r.convert(G.type),nt=_(G.internalFormat,gt,et,G.normalized,G.colorSpace),xt=i.get(T),Ft=i.get(G);if(Ft.__renderTarget=T,!xt.__hasExternalTextures){let mt=Math.max(1,T.width>>dt),pt=Math.max(1,T.height>>dt);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?e.texImage3D(J,dt,nt,mt,pt,T.depth,0,gt,et,null):e.texImage2D(J,dt,nt,mt,pt,0,gt,et,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),Ue(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,J,Ft.__webglTexture,0,Ee(T)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,J,Ft.__webglTexture,dt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function lt(D,T,G){if(n.bindRenderbuffer(n.RENDERBUFFER,D),T.depthBuffer){let Y=T.depthTexture,J=Y&&Y.isDepthTexture?Y.type:null,dt=M(T.stencilBuffer,J),gt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ue(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ee(T),dt,T.width,T.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee(T),dt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,dt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,gt,n.RENDERBUFFER,D)}else{let Y=T.textures;for(let J=0;J<Y.length;J++){let dt=Y[J],gt=r.convert(dt.format,dt.colorSpace),et=r.convert(dt.type),nt=_(dt.internalFormat,gt,et,dt.normalized,dt.colorSpace);Ue(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ee(T),nt,T.width,T.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee(T),nt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,nt,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ut(D,T,G){let Y=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=i.get(T.depthTexture);if(J.__renderTarget=T,(!J.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),Y){if(J.__webglInit===void 0&&(J.__webglInit=!0,T.depthTexture.addEventListener("dispose",S)),J.__webglTexture===void 0){J.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),wt(n.TEXTURE_CUBE_MAP,T.depthTexture);let xt=r.convert(T.depthTexture.format),Ft=r.convert(T.depthTexture.type),mt;T.depthTexture.format===Cn?mt=n.DEPTH_COMPONENT24:T.depthTexture.format===Dn&&(mt=n.DEPTH24_STENCIL8);for(let pt=0;pt<6;pt++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,mt,T.width,T.height,0,xt,Ft,null)}}else Q(T.depthTexture,0);let dt=J.__webglTexture,gt=Ee(T),et=Y?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,nt=T.depthTexture.format===Dn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Cn)Ue(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,et,dt,0,gt):n.framebufferTexture2D(n.FRAMEBUFFER,nt,et,dt,0);else if(T.depthTexture.format===Dn)Ue(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,et,dt,0,gt):n.framebufferTexture2D(n.FRAMEBUFFER,nt,et,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Pt(D){let T=i.get(D),G=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){let Y=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Y){let J=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Y.removeEventListener("dispose",J)};Y.addEventListener("dispose",J),T.__depthDisposeCallback=J}T.__boundDepthTexture=Y}if(D.depthTexture&&!T.__autoAllocateDepthBuffer)if(G)for(let Y=0;Y<6;Y++)Ut(T.__webglFramebuffer[Y],D,Y);else{let Y=D.texture.mipmaps;Y&&Y.length>0?Ut(T.__webglFramebuffer[0],D,0):Ut(T.__webglFramebuffer,D,0)}else if(G){T.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[Y]),T.__webglDepthbuffer[Y]===void 0)T.__webglDepthbuffer[Y]=n.createRenderbuffer(),lt(T.__webglDepthbuffer[Y],D,!1);else{let J=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=T.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,dt)}}else{let Y=D.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),lt(T.__webglDepthbuffer,D,!1);else{let J=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,dt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Yt(D,T,G){let Y=i.get(D);T!==void 0&&F(Y.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Pt(D)}function jt(D){let T=D.texture,G=i.get(D),Y=i.get(T);D.addEventListener("dispose",b);let J=D.textures,dt=D.isWebGLCubeRenderTarget===!0,gt=J.length>1;if(gt||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=T.version,o.memory.textures++),dt){G.__webglFramebuffer=[];for(let et=0;et<6;et++)if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer[et]=[];for(let nt=0;nt<T.mipmaps.length;nt++)G.__webglFramebuffer[et][nt]=n.createFramebuffer()}else G.__webglFramebuffer[et]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer=[];for(let et=0;et<T.mipmaps.length;et++)G.__webglFramebuffer[et]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(gt)for(let et=0,nt=J.length;et<nt;et++){let xt=i.get(J[et]);xt.__webglTexture===void 0&&(xt.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&Ue(D)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let et=0;et<J.length;et++){let nt=J[et];G.__webglColorRenderbuffer[et]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[et]);let xt=r.convert(nt.format,nt.colorSpace),Ft=r.convert(nt.type),mt=_(nt.internalFormat,xt,Ft,nt.normalized,nt.colorSpace,D.isXRRenderTarget===!0),pt=Ee(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,mt,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+et,n.RENDERBUFFER,G.__webglColorRenderbuffer[et])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),lt(G.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(dt){e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),wt(n.TEXTURE_CUBE_MAP,T);for(let et=0;et<6;et++)if(T.mipmaps&&T.mipmaps.length>0)for(let nt=0;nt<T.mipmaps.length;nt++)F(G.__webglFramebuffer[et][nt],D,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+et,nt);else F(G.__webglFramebuffer[et],D,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);d(T)&&v(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(gt){for(let et=0,nt=J.length;et<nt;et++){let xt=J[et],Ft=i.get(xt),mt=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(mt=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(mt,Ft.__webglTexture),wt(mt,xt),F(G.__webglFramebuffer,D,xt,n.COLOR_ATTACHMENT0+et,mt,0),d(xt)&&v(mt)}e.unbindTexture()}else{let et=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(et=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(et,Y.__webglTexture),wt(et,T),T.mipmaps&&T.mipmaps.length>0)for(let nt=0;nt<T.mipmaps.length;nt++)F(G.__webglFramebuffer[nt],D,T,n.COLOR_ATTACHMENT0,et,nt);else F(G.__webglFramebuffer,D,T,n.COLOR_ATTACHMENT0,et,0);d(T)&&v(et),e.unbindTexture()}D.depthBuffer&&Pt(D)}function Wt(D){let T=D.textures;for(let G=0,Y=T.length;G<Y;G++){let J=T[G];if(d(J)){let dt=y(D),gt=i.get(J).__webglTexture;e.bindTexture(dt,gt),v(dt),e.unbindTexture()}}}let Kt=[],ue=[];function We(D){if(D.samples>0){if(Ue(D)===!1){let T=D.textures,G=D.width,Y=D.height,J=n.COLOR_BUFFER_BIT,dt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=i.get(D),et=T.length>1;if(et)for(let xt=0;xt<T.length;xt++)e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer);let nt=D.texture.mipmaps;nt&&nt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let xt=0;xt<T.length;xt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),et){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,gt.__webglColorRenderbuffer[xt]);let Ft=i.get(T[xt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ft,0)}n.blitFramebuffer(0,0,G,Y,0,0,G,Y,J,n.NEAREST),l===!0&&(Kt.length=0,ue.length=0,Kt.push(n.COLOR_ATTACHMENT0+xt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&(Kt.push(dt),ue.push(dt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ue)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Kt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),et)for(let xt=0;xt<T.length;xt++){e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,gt.__webglColorRenderbuffer[xt]);let Ft=i.get(T[xt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,Ft,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let T=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Ee(D){return Math.min(s.maxSamples,D.samples)}function Ue(D){let T=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function O(D){let T=o.render.frame;u.get(D)!==T&&(u.set(D,T),D.update())}function Ke(D,T){let G=D.colorSpace,Y=D.format,J=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||G!==Io&&G!==Mn&&(re.getTransfer(G)===me?(Y!==Ti||J!==Ei)&&Gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xt("WebGLTextures: Unsupported texture color space:",G)),T}function fe(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=N,this.getTextureUnits=P,this.setTextureUnits=k,this.setTexture2D=Q,this.setTexture2DArray=V,this.setTexture3D=j,this.setTextureCube=tt,this.rebindTextures=Yt,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=Wt,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=F,this.useMultisampledRTT=Ue,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Ub(n,t){function e(i,s=Mn){let r,o=re.getTransfer(s);if(i===Ei)return n.UNSIGNED_BYTE;if(i===Sc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ec)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Dd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Nd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Id)return n.BYTE;if(i===Ld)return n.SHORT;if(i===Or)return n.UNSIGNED_SHORT;if(i===wc)return n.INT;if(i===bn)return n.UNSIGNED_INT;if(i===zi)return n.FLOAT;if(i===Fe)return n.HALF_FLOAT;if(i===Ud)return n.ALPHA;if(i===kd)return n.RGB;if(i===Ti)return n.RGBA;if(i===Cn)return n.DEPTH_COMPONENT;if(i===Dn)return n.DEPTH_STENCIL;if(i===Tc)return n.RED;if(i===Ac)return n.RED_INTEGER;if(i===Ss)return n.RG;if(i===Rc)return n.RG_INTEGER;if(i===Cc)return n.RGBA_INTEGER;if(i===va||i===_a||i===ya||i===ba)if(o===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Pc||i===Ic||i===Lc||i===Dc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Pc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ic)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Lc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Dc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Nc||i===Uc||i===kc||i===Fc||i===zc||i===Ma||i===Oc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Nc||i===Uc)return o===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===kc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Fc)return r.COMPRESSED_R11_EAC;if(i===zc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ma)return r.COMPRESSED_RG11_EAC;if(i===Oc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Bc||i===Hc||i===Vc||i===Gc||i===Wc||i===qc||i===Xc||i===Yc||i===$c||i===Zc||i===jc||i===Kc||i===Jc||i===Qc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Bc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Hc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Vc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Gc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Xc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$c)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Zc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===jc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Kc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Qc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===th||i===eh||i===ih)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===th)return o===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===eh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ih)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===nh||i===sh||i===wa||i===rh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===nh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===sh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===rh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ws?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var kb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fb=`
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

}`,sf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Wo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new he({vertexShader:kb,fragmentShader:Fb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Bt(new $i(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rf=class extends gn{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,m=null,p=null,g=null,x=typeof XRWebGLBinding<"u",h=new sf,d={},v=e.getContextAttributes(),y=null,_=null,M=[],w=[],S=new rt,b=null,E=null,R=new ni;R.viewport=new be;let I=new ni;I.viewport=new be;let L=[R,I],N=new xc,P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let K=M[X];return K===void 0&&(K=new Pr,M[X]=K),K.getTargetRaySpace()},this.getControllerGrip=function(X){let K=M[X];return K===void 0&&(K=new Pr,M[X]=K),K.getGripSpace()},this.getHand=function(X){let K=M[X];return K===void 0&&(K=new Pr,M[X]=K),K.getHandSpace()};function H(X){let K=w.indexOf(X.inputSource);if(K===-1)return;let ft=M[K];ft!==void 0&&(ft.update(X.inputSource,X.frame,c||o),ft.dispatchEvent({type:X.type,data:X.inputSource}))}function U(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",Q);for(let X=0;X<M.length;X++){let K=w[X];K!==null&&(w[X]=null,M[X].disconnect(K))}P=null,k=null,h.reset();for(let X in d)delete d[X];if(t.setRenderTarget(y),p=null,m=null,f=null,s=null,_=null,At.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(S.width,S.height,!1),E!==null){let X=E.camera;X.fov=E.fov,X.zoom=E.zoom,X.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&Gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&Gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return m!==null?m:p},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",U),s.addEventListener("inputsourceschange",Q),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(S),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,Nt=null,F=null;v.depth&&(F=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=v.stencil?Dn:Cn,Nt=v.stencil?ws:bn);let lt={colorFormat:e.RGBA8,depthFormat:F,scaleFactor:r};f=this.getBinding(),m=f.createProjectionLayer(lt),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),_=new Se(m.textureWidth,m.textureHeight,{format:Ti,type:Ei,depthTexture:new In(m.textureWidth,m.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let ft={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Se(p.framebufferWidth,p.framebufferHeight,{format:Ti,type:Ei,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),At.setContext(s),At.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function Q(X){for(let K=0;K<X.removed.length;K++){let ft=X.removed[K],Nt=w.indexOf(ft);Nt>=0&&(w[Nt]=null,M[Nt].disconnect(ft))}for(let K=0;K<X.added.length;K++){let ft=X.added[K],Nt=w.indexOf(ft);if(Nt===-1){for(let lt=0;lt<M.length;lt++)if(lt>=w.length){w.push(ft),Nt=lt;break}else if(w[lt]===null){w[lt]=ft,Nt=lt;break}if(Nt===-1)break}let F=M[Nt];F&&F.connect(ft)}}let V=new A,j=new A;function tt(X,K,ft){V.setFromMatrixPosition(K.matrixWorld),j.setFromMatrixPosition(ft.matrixWorld);let Nt=V.distanceTo(j),F=K.projectionMatrix.elements,lt=ft.projectionMatrix.elements,Ut=F[14]/(F[10]-1),Pt=F[14]/(F[10]+1),Yt=(F[9]+1)/F[5],jt=(F[9]-1)/F[5],Wt=(F[8]-1)/F[0],Kt=(lt[8]+1)/lt[0],ue=Ut*Wt,We=Ut*Kt,Ee=Nt/(-Wt+Kt),Ue=Ee*-Wt;if(K.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ue),X.translateZ(Ee),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),F[10]===-1)X.projectionMatrix.copy(K.projectionMatrix),X.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let O=Ut+Ee,Ke=Pt+Ee,fe=ue-Ue,D=We+(Nt-Ue),T=Yt*Pt/Ke*O,G=jt*Pt/Ke*O;X.projectionMatrix.makePerspective(fe,D,T,G,O,Ke),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function $(X,K){K===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(K.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let K=X.near,ft=X.far;h.texture!==null&&(h.depthNear>0&&(K=h.depthNear),h.depthFar>0&&(ft=h.depthFar)),N.near=I.near=R.near=K,N.far=I.far=R.far=ft,(P!==N.near||k!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,k=N.far),N.layers.mask=X.layers.mask|6,R.layers.mask=N.layers.mask&-5,I.layers.mask=N.layers.mask&-3;let Nt=X.parent,F=N.cameras;$(N,Nt);for(let lt=0;lt<F.length;lt++)$(F[lt],Nt);F.length===2?tt(N,R,I):N.projectionMatrix.copy(R.projectionMatrix),E===null&&X.isPerspectiveCamera&&(E={camera:X,fov:X.fov,zoom:X.zoom}),ot(X,N,Nt)};function ot(X,K,ft){ft===null?X.matrix.copy(K.matrixWorld):(X.matrix.copy(ft.matrixWorld),X.matrix.invert(),X.matrix.multiply(K.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(K.projectionMatrix),X.projectionMatrixInverse.copy(K.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Tr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(m===null&&p===null))return l},this.setFoveation=function(X){l=X,m!==null&&(m.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(N)},this.getCameraTexture=function(X){return d[X]};let ut=null;function wt(X,K){if(u=K.getViewerPose(c||o),g=K,u!==null){let ft=u.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let Nt=!1;ft.length!==N.cameras.length&&(N.cameras.length=0,Nt=!0);for(let Pt=0;Pt<ft.length;Pt++){let Yt=ft[Pt],jt=null;if(p!==null)jt=p.getViewport(Yt);else{let Kt=f.getViewSubImage(m,Yt);jt=Kt.viewport,Pt===0&&(t.setRenderTargetTextures(_,Kt.colorTexture,Kt.depthStencilTexture),t.setRenderTarget(_))}let Wt=L[Pt];Wt===void 0&&(Wt=new ni,Wt.layers.enable(Pt),Wt.viewport=new be,L[Pt]=Wt),Wt.matrix.fromArray(Yt.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Yt.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(jt.x,jt.y,jt.width,jt.height),Pt===0&&(N.matrix.copy(Wt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Nt===!0&&N.cameras.push(Wt)}let F=s.enabledFeatures;if(F&&F.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let Pt=f.getDepthInformation(ft[0]);Pt&&Pt.isValid&&Pt.texture&&h.init(Pt,s.renderState)}if(F&&F.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let Pt=0;Pt<ft.length;Pt++){let Yt=ft[Pt].camera;if(Yt){let jt=d[Yt];jt||(jt=new Wo,d[Yt]=jt);let Wt=f.getCameraImage(Yt);jt.sourceTexture=Wt}}}}for(let ft=0;ft<M.length;ft++){let Nt=w[ft],F=M[ft];Nt!==null&&F!==void 0&&F.update(Nt,K,c||o)}ut&&ut(X,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}let At=new Zm;At.setAnimationLoop(wt),this.setAnimationLoop=function(X){ut=X},this.dispose=function(){}}},zb=new ht,e0=new Qt;e0.set(-1,0,0,0,1,0,0,0,1);function Ob(n,t){function e(h,d){h.matrixAutoUpdate===!0&&h.updateMatrix(),d.value.copy(h.matrix)}function i(h,d){d.color.getRGB(h.fogColor.value,Bd(n)),d.isFog?(h.fogNear.value=d.near,h.fogFar.value=d.far):d.isFogExp2&&(h.fogDensity.value=d.density)}function s(h,d,v,y,_){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(h,d):d.isMeshLambertMaterial?(r(h,d),d.envMap&&(h.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(h,d),f(h,d)):d.isMeshPhongMaterial?(r(h,d),u(h,d),d.envMap&&(h.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(h,d),m(h,d),d.isMeshPhysicalMaterial&&p(h,d,_)):d.isMeshMatcapMaterial?(r(h,d),g(h,d)):d.isMeshDepthMaterial?r(h,d):d.isMeshDistanceMaterial?(r(h,d),x(h,d)):d.isMeshNormalMaterial?r(h,d):d.isLineBasicMaterial?(o(h,d),d.isLineDashedMaterial&&a(h,d)):d.isPointsMaterial?l(h,d,v,y):d.isSpriteMaterial?c(h,d):d.isShadowMaterial?(h.color.value.copy(d.color),h.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(h,d){h.opacity.value=d.opacity,d.color&&h.diffuse.value.copy(d.color),d.emissive&&h.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(h.map.value=d.map,e(d.map,h.mapTransform)),d.alphaMap&&(h.alphaMap.value=d.alphaMap,e(d.alphaMap,h.alphaMapTransform)),d.bumpMap&&(h.bumpMap.value=d.bumpMap,e(d.bumpMap,h.bumpMapTransform),h.bumpScale.value=d.bumpScale,d.side===Ye&&(h.bumpScale.value*=-1)),d.normalMap&&(h.normalMap.value=d.normalMap,e(d.normalMap,h.normalMapTransform),h.normalScale.value.copy(d.normalScale),d.side===Ye&&h.normalScale.value.negate()),d.displacementMap&&(h.displacementMap.value=d.displacementMap,e(d.displacementMap,h.displacementMapTransform),h.displacementScale.value=d.displacementScale,h.displacementBias.value=d.displacementBias),d.emissiveMap&&(h.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,h.emissiveMapTransform)),d.specularMap&&(h.specularMap.value=d.specularMap,e(d.specularMap,h.specularMapTransform)),d.alphaTest>0&&(h.alphaTest.value=d.alphaTest);let v=t.get(d),y=v.envMap,_=v.envMapRotation;y&&(h.envMap.value=y,h.envMapRotation.value.setFromMatrix4(zb.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&h.envMapRotation.value.premultiply(e0),h.reflectivity.value=d.reflectivity,h.ior.value=d.ior,h.refractionRatio.value=d.refractionRatio),d.lightMap&&(h.lightMap.value=d.lightMap,h.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,h.lightMapTransform)),d.aoMap&&(h.aoMap.value=d.aoMap,h.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,h.aoMapTransform))}function o(h,d){h.diffuse.value.copy(d.color),h.opacity.value=d.opacity,d.map&&(h.map.value=d.map,e(d.map,h.mapTransform))}function a(h,d){h.dashSize.value=d.dashSize,h.totalSize.value=d.dashSize+d.gapSize,h.scale.value=d.scale}function l(h,d,v,y){h.diffuse.value.copy(d.color),h.opacity.value=d.opacity,h.size.value=d.size*v,h.scale.value=y*.5,d.map&&(h.map.value=d.map,e(d.map,h.uvTransform)),d.alphaMap&&(h.alphaMap.value=d.alphaMap,e(d.alphaMap,h.alphaMapTransform)),d.alphaTest>0&&(h.alphaTest.value=d.alphaTest)}function c(h,d){h.diffuse.value.copy(d.color),h.opacity.value=d.opacity,h.rotation.value=d.rotation,d.map&&(h.map.value=d.map,e(d.map,h.mapTransform)),d.alphaMap&&(h.alphaMap.value=d.alphaMap,e(d.alphaMap,h.alphaMapTransform)),d.alphaTest>0&&(h.alphaTest.value=d.alphaTest)}function u(h,d){h.specular.value.copy(d.specular),h.shininess.value=Math.max(d.shininess,1e-4)}function f(h,d){d.gradientMap&&(h.gradientMap.value=d.gradientMap)}function m(h,d){h.metalness.value=d.metalness,d.metalnessMap&&(h.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,h.metalnessMapTransform)),h.roughness.value=d.roughness,d.roughnessMap&&(h.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,h.roughnessMapTransform)),d.envMap&&(h.envMapIntensity.value=d.envMapIntensity)}function p(h,d,v){h.ior.value=d.ior,d.sheen>0&&(h.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),h.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(h.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,h.sheenColorMapTransform)),d.sheenRoughnessMap&&(h.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,h.sheenRoughnessMapTransform))),d.clearcoat>0&&(h.clearcoat.value=d.clearcoat,h.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(h.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,h.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(h.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ye&&h.clearcoatNormalScale.value.negate())),d.dispersion>0&&(h.dispersion.value=d.dispersion),d.retroreflectivity>0&&(h.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(h.iridescence.value=d.iridescence,h.iridescenceIOR.value=d.iridescenceIOR,h.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(h.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,h.iridescenceMapTransform)),d.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),d.transmission>0&&(h.transmission.value=d.transmission,h.transmissionSamplerMap.value=v.texture,h.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(h.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,h.transmissionMapTransform)),h.thickness.value=d.thickness,d.thicknessMap&&(h.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=d.attenuationDistance,h.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(h.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(h.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=d.specularIntensity,h.specularColor.value.copy(d.specularColor),d.specularColorMap&&(h.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,h.specularColorMapTransform)),d.specularIntensityMap&&(h.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,h.specularIntensityMapTransform))}function g(h,d){d.matcap&&(h.matcap.value=d.matcap)}function x(h,d){let v=t.get(d).light;h.referencePosition.value.setFromMatrixPosition(v.matrixWorld),h.nearDistance.value=v.shadow.camera.near,h.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Bb(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,M){let w=M.program;i.uniformBlockBinding(_,w)}function c(_,M){let w=s[_.id];w===void 0&&(h(_),w=u(_),s[_.id]=w,_.addEventListener("dispose",v));let S=M.program;i.updateUBOMapping(_,S);let b=t.render.frame;r[_.id]!==b&&(m(_),r[_.id]=b)}function u(_){let M=f();_.__bindingPointIndex=M;let w=n.createBuffer(),S=_.__size,b=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,S,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,w),w}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return Xt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(_){let M=s[_.id],w=_.uniforms,S=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let b=0,E=w.length;b<E;b++){let R=w[b];if(Array.isArray(R))for(let I=0,L=R.length;I<L;I++)p(R[I],b,I,S);else p(R,b,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(_,M,w,S){if(x(_,M,w,S)===!0){let b=_.__offset,E=_.value;if(Array.isArray(E)){let R=0;for(let I=0;I<E.length;I++){let L=E[I],N=d(L);g(L,_.__data,R),typeof L!="number"&&typeof L!="boolean"&&!L.isMatrix3&&!ArrayBuffer.isView(L)&&(R+=N.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(E,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,_.__data)}}function g(_,M,w){typeof _=="number"||typeof _=="boolean"?M[0]=_:_.isMatrix3?(M[0]=_.elements[0],M[1]=_.elements[1],M[2]=_.elements[2],M[3]=0,M[4]=_.elements[3],M[5]=_.elements[4],M[6]=_.elements[5],M[7]=0,M[8]=_.elements[6],M[9]=_.elements[7],M[10]=_.elements[8],M[11]=0):ArrayBuffer.isView(_)?M.set(new _.constructor(_.buffer,_.byteOffset,M.length)):_.toArray(M,w)}function x(_,M,w,S){let b=_.value,E=M+"_"+w;if(S[E]===void 0)return typeof b=="number"||typeof b=="boolean"?S[E]=b:ArrayBuffer.isView(b)?S[E]=b.slice():S[E]=b.clone(),!0;{let R=S[E];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return S[E]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(R.equals(b)===!1)return R.copy(b),!0}}return!1}function h(_){let M=_.uniforms,w=0,S=16;for(let E=0,R=M.length;E<R;E++){let I=Array.isArray(M[E])?M[E]:[M[E]];for(let L=0,N=I.length;L<N;L++){let P=I[L],k=Array.isArray(P.value)?P.value:[P.value];for(let H=0,U=k.length;H<U;H++){let Q=k[H],V=d(Q),j=w%S,tt=j%V.boundary,$=j+tt;w+=tt,$!==0&&S-$<V.storage&&(w+=S-$),P.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=w,w+=V.storage}}}let b=w%S;return b>0&&(w+=S-b),_.__size=w,_.__cache={},this}function d(_){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?Gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Gt("WebGLRenderer: Unsupported uniform value type.",_),M}function v(_){let M=_.target;M.removeEventListener("dispose",v);let w=o.indexOf(M.__bindingPointIndex);o.splice(w,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function y(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:y}}var Hb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Nn=null;function Vb(){return Nn===null&&(Nn=new _n(Hb,16,16,Ss,Fe),Nn.name="DFG_LUT",Nn.minFilter=ri,Nn.magFilter=ri,Nn.wrapS=Rn,Nn.wrapT=Rn,Nn.generateMipmaps=!1,Nn.needsUpdate=!0),Nn}var dh=class{constructor(t={}){let{canvas:e=ym(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1,outputBufferType:p=Ei}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let x=p,h=new Set([Cc,Rc,Ac]),d=new Set([Ei,bn,Or,ws,Sc,Ec]),v=new Uint32Array(4),y=new Int32Array(4),_=new A,M=null,w=null,S=[],b=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,L=null,N=null,P=null,k=null;this._outputColorSpace=Xe;let H=0,U=0,Q=null,V=-1,j=null,tt=new be,$=new be,ot=null,ut=new bt(0),wt=0,At=e.width,X=e.height,K=1,ft=null,Nt=null,F=new be(0,0,At,X),lt=new be(0,0,At,X),Ut=!1,Pt=new Dr,Yt=!1,jt=!1,Wt=new ht,Kt=new A,ue=new be,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function Ue(){return Q===null?K:1}let O=i;function Ke(C,z){return e.getContext(C,z)}let fe,D,T,G,Y,J,dt,gt,et,nt,xt,Ft,mt,pt,It,Ot,$t,B,_t,it,yt,Tt,at;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",Ae,!1),e.addEventListener("webglcontextrestored",ve,!1),e.addEventListener("webglcontextcreationerror",hn,!1),O===null){let z="webgl2";if(O=Ke(z,C),O===null)throw Ke(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ht()}catch(C){throw e.removeEventListener("webglcontextlost",Ae,!1),e.removeEventListener("webglcontextrestored",ve,!1),e.removeEventListener("webglcontextcreationerror",hn,!1),Xt("WebGLRenderer: "+C.message),C}function Ht(){fe=new Zy(O),fe.init(),yt=new Ub(O,fe),D=new Oy(O,fe,t,yt),T=new Db(O,fe),D.reversedDepthBuffer&&m&&T.buffers.depth.setReversed(!0),N=O.createFramebuffer(),P=O.createFramebuffer(),k=O.createFramebuffer(),G=new Jy(O),Y=new _b,J=new Nb(O,fe,T,Y,D,yt,G),dt=new $y(R),gt=new tv(O),Tt=new Fy(O,gt),et=new jy(O,gt,G,Tt),nt=new t1(O,et,gt,Tt,G),B=new Qy(O,D,J),It=new By(Y),xt=new vb(R,dt,fe,D,Tt,It),Ft=new Ob(R,Y),mt=new bb,pt=new Ab(fe),$t=new ky(R,dt,T,nt,g,l),Ot=new Lb(R,nt,D),at=new Bb(O,G,D,T),_t=new zy(O,fe,G),it=new Ky(O,fe,G),G.programs=xt.programs,R.capabilities=D,R.extensions=fe,R.properties=Y,R.renderLists=mt,R.shadowMap=Ot,R.state=T,R.info=G}x!==Ei&&(E=new i1(x,e.width,e.height,a,s,r));let kt=new rf(R,O);this.xr=kt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let C=fe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=fe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(C){C!==void 0&&(K=C,this.setSize(At,X,!1))},this.getSize=function(C){return C.set(At,X)},this.setSize=function(C,z,Z=!0){if(kt.isPresenting){Gt("WebGLRenderer: Can't change size while VR device is presenting.");return}At=C,X=z,e.width=Math.floor(C*K),e.height=Math.floor(z*K),Z===!0&&(e.style.width=C+"px",e.style.height=z+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,C,z)},this.getDrawingBufferSize=function(C){return C.set(At*K,X*K).floor()},this.setDrawingBufferSize=function(C,z,Z){At=C,X=z,K=Z,e.width=Math.floor(C*Z),e.height=Math.floor(z*Z),this.setViewport(0,0,C,z)},this.setEffects=function(C){if(x===Ei){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let z=0;z<C.length;z++)if(C[z].isOutputPass===!0){Gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(tt)},this.getViewport=function(C){return C.copy(F)},this.setViewport=function(C,z,Z,W){C.isVector4?F.set(C.x,C.y,C.z,C.w):F.set(C,z,Z,W),T.viewport(tt.copy(F).multiplyScalar(K).round())},this.getScissor=function(C){return C.copy(lt)},this.setScissor=function(C,z,Z,W){C.isVector4?lt.set(C.x,C.y,C.z,C.w):lt.set(C,z,Z,W),T.scissor($.copy(lt).multiplyScalar(K).round())},this.getScissorTest=function(){return Ut},this.setScissorTest=function(C){T.setScissorTest(Ut=C)},this.setOpaqueSort=function(C){ft=C},this.setTransparentSort=function(C){Nt=C},this.getClearColor=function(C){return C.copy($t.getClearColor())},this.setClearColor=function(){$t.setClearColor(...arguments)},this.getClearAlpha=function(){return $t.getClearAlpha()},this.setClearAlpha=function(){$t.setClearAlpha(...arguments)},this.clear=function(C=!0,z=!0,Z=!0){let W=0;if(C){let q=!1;if(Q!==null){let Et=Q.texture.format;q=h.has(Et)}if(q){let Et=Q.texture.type,Ct=d.has(Et),St=$t.getClearColor(),Lt=$t.getClearAlpha(),zt=St.r,ne=St.g,ce=St.b;Ct?(v[0]=zt,v[1]=ne,v[2]=ce,v[3]=Lt,O.clearBufferuiv(O.COLOR,0,v)):(y[0]=zt,y[1]=ne,y[2]=ce,y[3]=Lt,O.clearBufferiv(O.COLOR,0,y))}else W|=O.COLOR_BUFFER_BIT}z&&(W|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&O.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),L=C},this.dispose=function(){e.removeEventListener("webglcontextlost",Ae,!1),e.removeEventListener("webglcontextrestored",ve,!1),e.removeEventListener("webglcontextcreationerror",hn,!1),$t.dispose(),mt.dispose(),pt.dispose(),Y.dispose(),dt.dispose(),nt.dispose(),Tt.dispose(),at.dispose(),xt.dispose(),kt.dispose(),kt.removeEventListener("sessionstart",Qf),kt.removeEventListener("sessionend",tp),Ns.stop()};function Ae(C){C.preventDefault(),No("WebGLRenderer: Context Lost."),I=!0}function ve(){No("WebGLRenderer: Context Restored."),I=!1;let C=G.autoReset,z=Ot.enabled,Z=Ot.autoUpdate,W=Ot.needsUpdate,q=Ot.type;Ht(),G.autoReset=C,Ot.enabled=z,Ot.autoUpdate=Z,Ot.needsUpdate=W,Ot.type=q}function hn(C){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function En(C){let z=C.target;z.removeEventListener("dispose",En),Fg(z)}function Fg(C){zg(C),Y.remove(C)}function zg(C){let z=Y.get(C).programs;z!==void 0&&(z.forEach(function(Z){xt.releaseProgram(Z)}),C.isShaderMaterial&&xt.releaseShaderCache(C))}this.renderBufferDirect=function(C,z,Z,W,q,Et){z===null&&(z=We);let Ct=q.isMesh&&q.matrixWorld.determinantAffine()<0,St=Hg(C,z,Z,W,q);T.setMaterial(W,Ct);let Lt=Z.index,zt=1;if(W.wireframe===!0){if(Lt=et.getWireframeAttribute(Z),Lt===void 0)return;zt=2}let ne=Z.drawRange,ce=Z.attributes.position,Dt=ne.start*zt,_e=(ne.start+ne.count)*zt;Et!==null&&(Dt=Math.max(Dt,Et.start*zt),_e=Math.min(_e,(Et.start+Et.count)*zt)),Lt!==null?(Dt=Math.max(Dt,0),_e=Math.min(_e,Lt.count)):ce!=null&&(Dt=Math.max(Dt,0),_e=Math.min(_e,ce.count));let Je=_e-Dt;if(Je<0||Je===1/0)return;Tt.setup(q,W,St,Z,Lt);let Ie,Te=_t;if(Lt!==null&&(Ie=gt.get(Lt),Te=it,Te.setIndex(Ie)),q.isMesh)W.wireframe===!0?(T.setLineWidth(W.wireframeLinewidth*Ue()),Te.setMode(O.LINES)):Te.setMode(O.TRIANGLES);else if(q.isLine){let Mi=W.linewidth;Mi===void 0&&(Mi=1),T.setLineWidth(Mi*Ue()),q.isLineSegments?Te.setMode(O.LINES):q.isLineLoop?Te.setMode(O.LINE_LOOP):Te.setMode(O.LINE_STRIP)}else q.isPoints?Te.setMode(O.POINTS):q.isSprite&&Te.setMode(O.TRIANGLES);if(q.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))Te.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Mi=q._multiDrawStarts,Rt=q._multiDrawCounts,Ii=q._multiDrawCount,pe=Lt?gt.get(Lt).bytesPerElement:1,tn=Y.get(W).currentProgram.getUniforms();for(let Tn=0;Tn<Ii;Tn++)tn.setValue(O,"_gl_DrawID",Tn),Te.render(Mi[Tn]/pe,Rt[Tn])}else if(q.isInstancedMesh)Te.renderInstances(Dt,Je,q.count);else if(Z.isInstancedBufferGeometry){let Mi=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Rt=Math.min(Z.instanceCount,Mi);Te.renderInstances(Dt,Je,Rt)}else Te.render(Dt,Je)};function Jf(C,z,Z,W){L!==null&&C.isNodeMaterial&&L.setObject(W,C),Yt===!0&&It.setState(C,Z,!1),C.transparent===!0&&C.side===Be&&C.forceSinglePass===!1?(C.side=Ye,C.needsUpdate=!0,sl(C,z,W),C.side=ys,C.needsUpdate=!0,sl(C,z,W),C.side=Be):sl(C,z,W)}this.compile=function(C,z,Z=null){Z===null&&(Z=C),L!==null&&L.renderStart(C,z,Z),w=pt.get(Z),w.init(z),b.push(w),Z.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),C!==Z&&C.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),w.setupLights(),L!==null&&L.updateLights(w.state.lightsArray),jt=this.localClippingEnabled,Yt=It.init(this.clippingPlanes,jt),Yt===!0&&It.setGlobalState(this.clippingPlanes,z),L!==null&&Ot.render(w.state.shadowsArray,Z,z);let W=new Set;return C.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Et=q.material;if(Et)if(Array.isArray(Et))for(let Ct=0;Ct<Et.length;Ct++){let St=Et[Ct];Jf(St,Z,z,q),W.add(St)}else Jf(Et,Z,z,q),W.add(Et)}),w=b.pop(),L!==null&&L.renderEnd(),W},this.compileAsync=function(C,z,Z=null){let W=this.compile(C,z,Z);return new Promise(q=>{function Et(){if(W.forEach(function(Ct){let Lt=Y.get(Ct).currentProgram;(Lt===void 0||Lt.isReady())&&W.delete(Ct)}),W.size===0){q(C);return}setTimeout(Et,10)}fe.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let Hu=null;function Og(C){Hu&&Hu(C)}function Qf(){Ns.stop()}function tp(){Ns.start()}let Ns=new Zm;Ns.setAnimationLoop(Og),typeof self<"u"&&Ns.setContext(self),this.setAnimationLoop=function(C){Hu=C,kt.setAnimationLoop(C),C===null?Ns.stop():Ns.start()},kt.addEventListener("sessionstart",Qf),kt.addEventListener("sessionend",tp),this.render=function(C,z){if(z!==void 0&&z.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;L!==null&&L.renderStart(C,z);let Z=kt.enabled===!0&&kt.isPresenting===!0,W=E!==null&&(Q===null||Z)&&E.begin(R,Q);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),kt.enabled===!0&&kt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(kt.cameraAutoUpdate===!0&&kt.updateCamera(z),z=kt.getCamera()),C.isScene===!0&&C.onBeforeRender(R,C,z,Q),w=pt.get(C,b.length),w.init(z),w.state.textureUnits=J.getTextureUnits(),b.push(w),Wt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Pt.setFromProjectionMatrix(Wt,mn,z.reversedDepth),jt=this.localClippingEnabled,Yt=It.init(this.clippingPlanes,jt),M=mt.get(C,S.length),M.init(),S.push(M),kt.enabled===!0&&kt.isPresenting===!0){let Ct=R.xr.getDepthSensingMesh();Ct!==null&&Vu(Ct,z,-1/0,R.sortObjects)}Vu(C,z,0,R.sortObjects),M.finish(),L!==null&&L.updateLights(w.state.lightsArray),R.sortObjects===!0&&M.sort(ft,Nt),Ee=kt.enabled===!1||kt.isPresenting===!1||kt.hasDepthSensing()===!1,Ee&&$t.addToRenderList(M,C),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Yt===!0&&It.beginShadows();let q=w.state.shadowsArray;if(Ot.render(q,C,z),Yt===!0&&It.endShadows(),(W&&E.hasRenderPass())===!1){let Ct=M.opaque,St=M.transmissive;if(w.setupLights(),z.isArrayCamera){let Lt=z.cameras;if(St.length>0)for(let zt=0,ne=Lt.length;zt<ne;zt++){let ce=Lt[zt];ip(Ct,St,C,ce)}Ee&&$t.render(C);for(let zt=0,ne=Lt.length;zt<ne;zt++){let ce=Lt[zt];ep(M,C,ce,ce.viewport)}}else St.length>0&&ip(Ct,St,C,z),Ee&&$t.render(C),ep(M,C,z)}Q!==null&&U===0&&(J.updateMultisampleRenderTarget(Q),J.updateRenderTargetMipmap(Q)),W&&E.end(R),C.isScene===!0&&C.onAfterRender(R,C,z),Tt.resetDefaultState(),V=-1,j=null,b.pop(),b.length>0?(w=b[b.length-1],J.setTextureUnits(w.state.textureUnits),Yt===!0&&It.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,S.pop(),S.length>0?M=S[S.length-1]:M=null,L!==null&&L.renderEnd()};function Vu(C,z,Z,W){if(C.visible===!1)return;if(C.layers.test(z.layers)){if(C.isGroup)Z=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(z);else if(C.isLightProbeGrid)w.pushLightProbeGrid(C);else if(C.isLight)w.pushLight(C),C.castShadow&&w.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||C.intersectsFrustum(Pt)){W&&ue.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Wt);let Ct=nt.update(C),St=C.material;St.visible&&M.push(C,Ct,St,Z,ue.z,null,z)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||C.intersectsFrustum(Pt))){let Ct=nt.update(C),St=C.material;if(W&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ue.copy(C.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),ue.copy(Ct.boundingSphere.center)),ue.applyMatrix4(C.matrixWorld).applyMatrix4(Wt)),Array.isArray(St)){let Lt=Ct.groups;for(let zt=0,ne=Lt.length;zt<ne;zt++){let ce=Lt[zt],Dt=St[ce.materialIndex];Dt&&Dt.visible&&M.push(C,Ct,Dt,Z,ue.z,ce,z)}}else St.visible&&M.push(C,Ct,St,Z,ue.z,null,z)}}let Et=C.children;for(let Ct=0,St=Et.length;Ct<St;Ct++)Vu(Et[Ct],z,Z,W)}function ep(C,z,Z,W){let{opaque:q,transmissive:Et,transparent:Ct}=C;w.setupLightsView(Z),Yt===!0&&It.setGlobalState(R.clippingPlanes,Z),W&&T.viewport(tt.copy(W)),q.length>0&&nl(q,z,Z),Et.length>0&&nl(Et,z,Z),Ct.length>0&&nl(Ct,z,Z),T.buffers.depth.setTest(!0),T.buffers.depth.setMask(!0),T.buffers.color.setMask(!0),T.setPolygonOffset(!1)}function ip(C,z,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[W.id]===void 0){let Dt=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[W.id]=new Se(1,1,{generateMipmaps:!0,type:Dt?Fe:Ei,minFilter:Ln,samples:Math.max(4,D.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:re.workingColorSpace})}let Et=w.state.transmissionRenderTarget[W.id],Ct=W.viewport||tt;Et.setSize(Ct.z*R.transmissionResolutionScale,Ct.w*R.transmissionResolutionScale);let St=R.getRenderTarget(),Lt=R.getActiveCubeFace(),zt=R.getActiveMipmapLevel();R.setRenderTarget(Et),R.getClearColor(ut),wt=R.getClearAlpha(),wt<1&&R.setClearColor(16777215,.5),R.clear(),Ee&&$t.render(Z);let ne=R.toneMapping;R.toneMapping=yn;let ce=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),w.setupLightsView(W),Yt===!0&&It.setGlobalState(R.clippingPlanes,W),nl(C,Z,W),J.updateMultisampleRenderTarget(Et),J.updateRenderTargetMipmap(Et),fe.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let _e=0,Je=z.length;_e<Je;_e++){let Ie=z[_e],{object:Te,geometry:Mi,material:Rt,group:Ii}=Ie;if(Rt.side===Be&&Te.layers.test(W.layers)){let pe=Rt.side;Rt.side=Ye,Rt.needsUpdate=!0,np(Te,Z,W,Mi,Rt,Ii),Rt.side=pe,Rt.needsUpdate=!0,Dt=!0}}Dt===!0&&(J.updateMultisampleRenderTarget(Et),J.updateRenderTargetMipmap(Et))}R.setRenderTarget(St,Lt,zt),R.setClearColor(ut,wt),ce!==void 0&&(W.viewport=ce),R.toneMapping=ne}function nl(C,z,Z){let W=z.isScene===!0?z.overrideMaterial:null;for(let q=0,Et=C.length;q<Et;q++){let Ct=C[q],{object:St,geometry:Lt,group:zt}=Ct,ne=Ct.material;ne.allowOverride===!0&&W!==null&&(ne=W),St.layers.test(Z.layers)&&np(St,z,Z,Lt,ne,zt)}}function np(C,z,Z,W,q,Et){L!==null&&q.isNodeMaterial&&L.setObject(C,q),C.onBeforeRender(R,z,Z,W,q,Et),C.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),q.onBeforeRender(R,z,Z,W,C,Et),q.transparent===!0&&q.side===Be&&q.forceSinglePass===!1?(q.side=Ye,q.needsUpdate=!0,R.renderBufferDirect(Z,z,W,q,C,Et),q.side=ys,q.needsUpdate=!0,R.renderBufferDirect(Z,z,W,q,C,Et),q.side=Be):R.renderBufferDirect(Z,z,W,q,C,Et),C.onAfterRender(R,z,Z,W,q,Et)}function sl(C,z,Z){z.isScene!==!0&&(z=We);let W=Y.get(C),q=w.state.lights,Et=w.state.shadowsArray,Ct=q.state.version,St=xt.getParameters(C,q.state,Et,z,Z,w.state.lightProbeGridArray),Lt=xt.getProgramCacheKey(St),zt=W.programs;W.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?z.environment:null,W.fog=z.fog;let ne=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;W.envMap=dt.get(C.envMap||W.environment,ne),W.envMapRotation=W.environment!==null&&C.envMap===null?z.environmentRotation:C.envMapRotation,zt===void 0&&(C.addEventListener("dispose",En),zt=new Map,W.programs=zt);let ce=zt.get(Lt);if(ce!==void 0){if(W.currentProgram===ce&&W.lightsStateVersion===Ct)return rp(C,St),ce}else St.uniforms=xt.getUniforms(C),L!==null&&C.isNodeMaterial&&L.build(C,Z,St),C.onBeforeCompile(St,R),ce=xt.acquireProgram(St,Lt),zt.set(Lt,ce),W.uniforms=St.uniforms;let Dt=W.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Dt.clippingPlanes=It.uniform),rp(C,St),W.needsLights=Gg(C),W.lightsStateVersion=Ct,W.needsLights&&(Dt.ambientLightColor.value=q.state.ambient,Dt.lightProbe.value=q.state.probe,Dt.sunLights.value=q.state.sun,Dt.sunLightShadows.value=q.state.sunShadow,Dt.directionalLights.value=q.state.directional,Dt.directionalLightShadows.value=q.state.directionalShadow,Dt.spotLights.value=q.state.spot,Dt.spotLightShadows.value=q.state.spotShadow,Dt.rectAreaLights.value=q.state.rectArea,Dt.ltc_1.value=q.state.rectAreaLTC1,Dt.ltc_2.value=q.state.rectAreaLTC2,Dt.pointLights.value=q.state.point,Dt.pointLightShadows.value=q.state.pointShadow,Dt.hemisphereLights.value=q.state.hemi,Dt.sunShadowMatrix.value=q.state.sunShadowMatrix,Dt.sunShadowCascade.value=q.state.sunShadowCascade,Dt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Dt.spotLightMatrix.value=q.state.spotLightMatrix,Dt.spotLightMap.value=q.state.spotLightMap,Dt.pointShadowMatrix.value=q.state.pointShadowMatrix),W.lightProbeGrid=w.state.lightProbeGridArray.length>0,W.currentProgram=ce,W.uniformsList=null,ce}function sp(C){if(C.uniformsList===null){let z=C.currentProgram.getUniforms();C.uniformsList=Gr.seqWithValue(z.seq,C.uniforms)}return C.uniformsList}function rp(C,z){let Z=Y.get(C);Z.outputColorSpace=z.outputColorSpace,Z.batching=z.batching,Z.batchingColor=z.batchingColor,Z.instancing=z.instancing,Z.instancingColor=z.instancingColor,Z.instancingMorph=z.instancingMorph,Z.skinning=z.skinning,Z.morphTargets=z.morphTargets,Z.morphNormals=z.morphNormals,Z.morphColors=z.morphColors,Z.morphTargetsCount=z.morphTargetsCount,Z.numClippingPlanes=z.numClippingPlanes,Z.numIntersection=z.numClipIntersection,Z.vertexAlphas=z.vertexAlphas,Z.vertexTangents=z.vertexTangents,Z.toneMapping=z.toneMapping}function Bg(C,z){if(C.length===0)return null;if(C.length===1)return C[0].texture!==null?C[0]:null;_.setFromMatrixPosition(z.matrixWorld);for(let Z=0,W=C.length;Z<W;Z++){let q=C[Z];if(q.texture!==null&&q.boundingBox.containsPoint(_))return q}return null}function Hg(C,z,Z,W,q){z.isScene!==!0&&(z=We),J.resetTextureUnits();let Et=z.fog,Ct=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?z.environment:null,St=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:re.workingColorSpace,Lt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,zt=dt.get(W.envMap||Ct,Lt),ne=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ce=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Dt=!!Z.morphAttributes.position,_e=!!Z.morphAttributes.normal,Je=!!Z.morphAttributes.color,Ie=yn;W.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ie=R.toneMapping);let Te=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Mi=Te!==void 0?Te.length:0,Rt=Y.get(W),Ii=w.state.lights;if(Yt===!0&&(jt===!0||C!==j)){let Re=C===j&&W.id===V;It.setState(W,C,Re)}let pe=!1;W.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==Ii.state.version||Rt.outputColorSpace!==St||q.isBatchedMesh&&Rt.batching===!1||!q.isBatchedMesh&&Rt.batching===!0||q.isBatchedMesh&&Rt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Rt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Rt.instancing===!1||!q.isInstancedMesh&&Rt.instancing===!0||q.isSkinnedMesh&&Rt.skinning===!1||!q.isSkinnedMesh&&Rt.skinning===!0||q.isInstancedMesh&&Rt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Rt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Rt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Rt.instancingMorph===!1&&q.morphTexture!==null||Rt.envMap!==zt||W.fog===!0&&Rt.fog!==Et||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==It.numPlanes||Rt.numIntersection!==It.numIntersection)||Rt.vertexAlphas!==ne||Rt.vertexTangents!==ce||Rt.morphTargets!==Dt||Rt.morphNormals!==_e||Rt.morphColors!==Je||Rt.toneMapping!==Ie||Rt.morphTargetsCount!==Mi||!!Rt.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(pe=!0):(pe=!0,Rt.__version=W.version);let tn=Rt.currentProgram;pe===!0&&(tn=sl(W,z,q),L&&W.isNodeMaterial&&L.onUpdateProgram(W,tn,Rt));let Tn=!1,rs=!1,ir=!1,we=tn.getUniforms(),qe=Rt.uniforms;if(T.useProgram(tn.program)&&(Tn=!0,rs=!0,ir=!0),W.id!==V&&(V=W.id,rs=!0),Rt.needsLights){let Re=Bg(w.state.lightProbeGridArray,q);Rt.lightProbeGrid!==Re&&(Rt.lightProbeGrid=Re,rs=!0)}if(Tn||j!==C){T.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),we.setValue(O,"projectionMatrix",C.projectionMatrix),we.setValue(O,"viewMatrix",C.matrixWorldInverse);let as=we.map.cameraPosition;as!==void 0&&as.setValue(O,Kt.setFromMatrixPosition(C.matrixWorld)),D.logarithmicDepthBuffer&&we.setValue(O,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&we.setValue(O,"isOrthographic",C.isOrthographicCamera===!0),j!==C&&(j=C,rs=!0,ir=!0)}if(Rt.needsLights&&(Ii.state.sunShadowMap.length>0&&we.setValue(O,"sunShadowMap",Ii.state.sunShadowMap,J),Ii.state.directionalShadowMap.length>0&&we.setValue(O,"directionalShadowMap",Ii.state.directionalShadowMap,J),Ii.state.spotShadowMap.length>0&&we.setValue(O,"spotShadowMap",Ii.state.spotShadowMap,J),Ii.state.pointShadowMap.length>0&&we.setValue(O,"pointShadowMap",Ii.state.pointShadowMap,J)),q.isSkinnedMesh){we.setOptional(O,q,"bindMatrix"),we.setOptional(O,q,"bindMatrixInverse");let Re=q.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),we.setValue(O,"boneTexture",Re.boneTexture,J))}q.isBatchedMesh&&(we.setOptional(O,q,"batchingTexture"),we.setValue(O,"batchingTexture",q._matricesTexture,J),we.setOptional(O,q,"batchingIdTexture"),we.setValue(O,"batchingIdTexture",q._indirectTexture,J),we.setOptional(O,q,"batchingColorTexture"),q._colorsTexture!==null&&we.setValue(O,"batchingColorTexture",q._colorsTexture,J));let os=Z.morphAttributes;if((os.position!==void 0||os.normal!==void 0||os.color!==void 0)&&B.update(q,Z,tn),(rs||Rt.receiveShadow!==q.receiveShadow)&&(Rt.receiveShadow=q.receiveShadow,we.setValue(O,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&z.environment!==null&&(qe.envMapIntensity.value=z.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=Vb()),rs){if(we.setValue(O,"toneMappingExposure",R.toneMappingExposure),Rt.needsLights&&Vg(qe,ir),Et&&W.fog===!0&&Ft.refreshFogUniforms(qe,Et),Ft.refreshMaterialUniforms(qe,W,K,X,w.state.transmissionRenderTarget[C.id]),Rt.needsLights&&Rt.lightProbeGrid){let Re=Rt.lightProbeGrid;qe.probesSH.value=Re.texture,qe.probesMin.value.copy(Re.boundingBox.min),qe.probesMax.value.copy(Re.boundingBox.max),qe.probesResolution.value.copy(Re.resolution)}Gr.upload(O,sp(Rt),qe,J)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Gr.upload(O,sp(Rt),qe,J),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&we.setValue(O,"center",q.center),we.setValue(O,"modelViewMatrix",q.modelViewMatrix),we.setValue(O,"normalMatrix",q.normalMatrix),we.setValue(O,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let Re=W.uniformsGroups;for(let as=0,nr=Re.length;as<nr;as++){let ap=Re[as];at.update(ap,tn),at.bind(ap,tn)}}return tn}function Vg(C,z){C.ambientLightColor.needsUpdate=z,C.lightProbe.needsUpdate=z,C.sunLights.needsUpdate=z,C.sunLightShadows.needsUpdate=z,C.directionalLights.needsUpdate=z,C.directionalLightShadows.needsUpdate=z,C.pointLights.needsUpdate=z,C.pointLightShadows.needsUpdate=z,C.spotLights.needsUpdate=z,C.spotLightShadows.needsUpdate=z,C.rectAreaLights.needsUpdate=z,C.hemisphereLights.needsUpdate=z}function Gg(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(C,z,Z){let W=Y.get(C);W.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Y.get(C.texture).__webglTexture=z,Y.get(C.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,z){let Z=Y.get(C);Z.__webglFramebuffer=z,Z.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(C,z=0,Z=0){Q=C,H=z,U=Z;let W=null,q=!1,Et=!1;if(C){let St=Y.get(C);if(St.__useDefaultFramebuffer!==void 0){T.bindFramebuffer(O.FRAMEBUFFER,St.__webglFramebuffer),tt.copy(C.viewport),$.copy(C.scissor),ot=C.scissorTest,T.viewport(tt),T.scissor($),T.setScissorTest(ot),V=-1;return}else if(St.__webglFramebuffer===void 0)J.setupRenderTarget(C);else if(St.__hasExternalTextures)J.rebindTextures(C,Y.get(C.texture).__webglTexture,Y.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ne=C.depthTexture;if(St.__boundDepthTexture!==ne){if(ne!==null&&Y.has(ne)&&(C.width!==ne.image.width||C.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(C)}}let Lt=C.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(Et=!0);let zt=Y.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(zt[z])?W=zt[z][Z]:W=zt[z],q=!0):C.samples>0&&J.useMultisampledRTT(C)===!1?W=Y.get(C).__webglMultisampledFramebuffer:Array.isArray(zt)?W=zt[Z]:W=zt,tt.copy(C.viewport),$.copy(C.scissor),ot=C.scissorTest}else tt.copy(F).multiplyScalar(K).floor(),$.copy(lt).multiplyScalar(K).floor(),ot=Ut;if(Z!==0&&(W=N),T.bindFramebuffer(O.FRAMEBUFFER,W)&&T.drawBuffers(C,W),T.viewport(tt),T.scissor($),T.setScissorTest(ot),q){let St=Y.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+z,St.__webglTexture,Z)}else if(Et){let St=z;for(let Lt=0;Lt<C.textures.length;Lt++){let zt=Y.get(C.textures[Lt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Lt,zt.__webglTexture,Z,St)}}else if(C!==null&&Z!==0){let St=Y.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,St.__webglTexture,Z)}V=-1};function op(C){let z=Y.get(C);return(z.__readFormat!==C.format||z.__readType!==C.type)&&(z.__readFormat=C.format,z.__readType=C.type,z.__formatReadable=D.textureFormatReadable(C.format),z.__typeReadable=D.textureTypeReadable(C.type)),z}this.readRenderTargetPixels=function(C,z,Z,W,q,Et,Ct,St=0){if(!(C&&C.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Y.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ct!==void 0&&(Lt=Lt[Ct]),Lt){T.bindFramebuffer(O.FRAMEBUFFER,Lt);try{let zt=C.textures[St],ne=zt.format,ce=zt.type;C.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+St);let Dt=op(zt);if(Dt.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Dt.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=C.width-W&&Z>=0&&Z<=C.height-q&&O.readPixels(z,Z,W,q,yt.convert(ne),yt.convert(ce),Et)}finally{let zt=Q!==null?Y.get(Q).__webglFramebuffer:null;T.bindFramebuffer(O.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(C,z,Z,W,q,Et,Ct,St=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Y.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ct!==void 0&&(Lt=Lt[Ct]),Lt)if(z>=0&&z<=C.width-W&&Z>=0&&Z<=C.height-q){T.bindFramebuffer(O.FRAMEBUFFER,Lt);let zt=C.textures[St],ne=zt.format,ce=zt.type;C.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+St);let Dt=op(zt);if(Dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _e=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,_e),O.bufferData(O.PIXEL_PACK_BUFFER,Et.byteLength,O.STREAM_READ),O.readPixels(z,Z,W,q,yt.convert(ne),yt.convert(ce),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Je=Q!==null?Y.get(Q).__webglFramebuffer:null;T.bindFramebuffer(O.FRAMEBUFFER,Je);let Ie=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Mm(O,Ie,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,_e),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Et),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(_e),O.deleteSync(Ie),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,z=null,Z=0){let W=Math.pow(2,-Z),q=Math.floor(C.image.width*W),Et=Math.floor(C.image.height*W),Ct=z!==null?z.x:0,St=z!==null?z.y:0;J.setTexture2D(C,0),O.copyTexSubImage2D(O.TEXTURE_2D,Z,0,0,Ct,St,q,Et),T.unbindTexture()},this.copyTextureToTexture=function(C,z,Z=null,W=null,q=0,Et=0){let Ct,St,Lt,zt,ne,ce,Dt,_e,Je,Ie=C.isCompressedTexture?C.mipmaps[Et]:C.image;if(Z!==null)Ct=Z.max.x-Z.min.x,St=Z.max.y-Z.min.y,Lt=Z.isBox3?Z.max.z-Z.min.z:1,zt=Z.min.x,ne=Z.min.y,ce=Z.isBox3?Z.min.z:0;else{let qe=Math.pow(2,-q);Ct=Math.floor(Ie.width*qe),St=Math.floor(Ie.height*qe),C.isDataArrayTexture?Lt=Ie.depth:C.isData3DTexture?Lt=Math.floor(Ie.depth*qe):Lt=1,zt=0,ne=0,ce=0}W!==null?(Dt=W.x,_e=W.y,Je=W.z):(Dt=0,_e=0,Je=0);let Te=yt.convert(z.format),Mi=yt.convert(z.type),Rt;z.isData3DTexture?(J.setTexture3D(z,0),Rt=O.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(J.setTexture2DArray(z,0),Rt=O.TEXTURE_2D_ARRAY):(J.setTexture2D(z,0),Rt=O.TEXTURE_2D),T.activeTexture(O.TEXTURE0),T.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,z.flipY),T.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),T.pixelStorei(O.UNPACK_ALIGNMENT,z.unpackAlignment);let Ii=T.getParameter(O.UNPACK_ROW_LENGTH),pe=T.getParameter(O.UNPACK_IMAGE_HEIGHT),tn=T.getParameter(O.UNPACK_SKIP_PIXELS),Tn=T.getParameter(O.UNPACK_SKIP_ROWS),rs=T.getParameter(O.UNPACK_SKIP_IMAGES);T.pixelStorei(O.UNPACK_ROW_LENGTH,Ie.width),T.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ie.height),T.pixelStorei(O.UNPACK_SKIP_PIXELS,zt),T.pixelStorei(O.UNPACK_SKIP_ROWS,ne),T.pixelStorei(O.UNPACK_SKIP_IMAGES,ce);let ir=C.isDataArrayTexture||C.isData3DTexture,we=z.isDataArrayTexture||z.isData3DTexture;if(C.isDepthTexture){let qe=Y.get(C),os=Y.get(z),Re=Y.get(qe.__renderTarget),as=Y.get(os.__renderTarget);T.bindFramebuffer(O.READ_FRAMEBUFFER,Re.__webglFramebuffer),T.bindFramebuffer(O.DRAW_FRAMEBUFFER,as.__webglFramebuffer);for(let nr=0;nr<Lt;nr++)ir&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Y.get(C).__webglTexture,q,ce+nr),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Y.get(z).__webglTexture,Et,Je+nr)),O.blitFramebuffer(zt,ne,Ct,St,Dt,_e,Ct,St,O.DEPTH_BUFFER_BIT,O.NEAREST);T.bindFramebuffer(O.READ_FRAMEBUFFER,null),T.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(q!==0||C.isRenderTargetTexture||Y.has(C)){let qe=Y.get(C),os=Y.get(z);T.bindFramebuffer(O.READ_FRAMEBUFFER,P),T.bindFramebuffer(O.DRAW_FRAMEBUFFER,k);for(let Re=0;Re<Lt;Re++)ir?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,qe.__webglTexture,q,ce+Re):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,qe.__webglTexture,q),we?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,os.__webglTexture,Et,Je+Re):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,os.__webglTexture,Et),q!==0?O.blitFramebuffer(zt,ne,Ct,St,Dt,_e,Ct,St,O.COLOR_BUFFER_BIT,O.NEAREST):we?O.copyTexSubImage3D(Rt,Et,Dt,_e,Je+Re,zt,ne,Ct,St):O.copyTexSubImage2D(Rt,Et,Dt,_e,zt,ne,Ct,St);T.bindFramebuffer(O.READ_FRAMEBUFFER,null),T.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else we?C.isDataTexture||C.isData3DTexture?O.texSubImage3D(Rt,Et,Dt,_e,Je,Ct,St,Lt,Te,Mi,Ie.data):z.isCompressedArrayTexture?O.compressedTexSubImage3D(Rt,Et,Dt,_e,Je,Ct,St,Lt,Te,Ie.data):O.texSubImage3D(Rt,Et,Dt,_e,Je,Ct,St,Lt,Te,Mi,Ie):C.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Et,Dt,_e,Ct,St,Te,Mi,Ie.data):C.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Et,Dt,_e,Ie.width,Ie.height,Te,Ie.data):O.texSubImage2D(O.TEXTURE_2D,Et,Dt,_e,Ct,St,Te,Mi,Ie);T.pixelStorei(O.UNPACK_ROW_LENGTH,Ii),T.pixelStorei(O.UNPACK_IMAGE_HEIGHT,pe),T.pixelStorei(O.UNPACK_SKIP_PIXELS,tn),T.pixelStorei(O.UNPACK_SKIP_ROWS,Tn),T.pixelStorei(O.UNPACK_SKIP_IMAGES,rs),Et===0&&z.generateMipmaps&&O.generateMipmap(Rt),T.unbindTexture()},this.initRenderTarget=function(C){Y.get(C).__webglFramebuffer===void 0&&J.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?J.setTextureCube(C,0):C.isData3DTexture?J.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?J.setTexture2DArray(C,0):J.setTexture2D(C,0),T.unbindTexture()},this.resetState=function(){H=0,U=0,Q=null,T.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}};var qr=n=>Math.min(1,Math.max(0,n)),Jn=(n,t,e)=>n+(t-n)*e,Xr=(n,t,e)=>{let i=qr((e-n)/(t-n));return i*i*(3-2*i)};var Jt={hold:-5.75,orlop:-1.15,lower:1,middle:3.1,upper:5.2,qd:7.25,poop:9.15},Yr=1.2,ji=15.6,xe=-13.4;function Pe(n){let t=(n-2)/28;return .85*t*t}function ct(n,t){return Jt[n]+Pe(t)}function De(n){let t=8.65+Pe(n);return t+=1.9*Xr(xe+1,xe-1,n),t+=.9*Xr(-25,-29.5,n),t}function Ci(n){if(n<2){let t=qr((n- -7.4)/9.4);return 24.75+4.3*(1-(1-t)*(1-t))}return 29.05+.06*(n-2)}var of=1.6;function li(n){if(n<of){let t=qr((n- -7.4)/(of- -7.4));return Jn(-25.75,-27.65,t)}return-27.65-1.1*Xr(of,4.5,n)-.11*Math.max(0,n-4.5)}function Ts(n){if(n<=-7.4)return 0;if(n<1.6){let e=(1.6-n)/9;return 7.9*Math.pow(1-Math.pow(e,2.4),1/2.4)}let t=(n-1.6)/(13-1.6);return 7.9*(1-.17*Math.pow(t,1.6))}function Ra(n){return .8*Xr(-2.4,2.4,n)}var n0=.25;function s0(n,t){let e=Ts(t)*Ra(t);return li(t)-.45*Xr(1,3,t)*(1-(e>0?Math.min(1,(n/e)**2):1))}var i0=.27,mh=[["middle",.45,1.75],["upper",.45,1.75],["qd",.4,1.6]].map(([n,t,e])=>{let i=ct(n,-28.5),s=i+t,r=i+e,o=Ts((s+r)/2)*Ra((s+r)/2)-.55,a=(2*o+i0)/9;return{deck:n,lo:s,hi:r,step:a,panes:Array.from({length:9},(l,c)=>[-o+c*a,-o+(c+1)*a-i0])}}),Ri={x0:-27.3,x1:-22.4,out:1,wall:.08,decks:["middle","upper"],door:{x:-24.55,w:.84,lo:.2,hi:1.75},floor:[-26.1,-23.35]},r0=n=>Ri.out*Math.max(0,Math.sin(qr((n-Ri.x0)/(Ri.x1-Ri.x0))*Math.PI))**.45;function gh(n,t){let e=Xr(-6.5,1.5,t),i=Jn(.58,.73,e);if(n>i){let r=qr((n-i)/(1-i)),o=Jn(1.7,2.2,e),a=Jn(1.05,.46,e);return Math.pow(Math.max(0,1-Math.pow(r,o)),a)}let s=Jn(.44,.24,e);if(n<s){let r=qr((s-n)/s),o=Jn(1.6,2,e),a=Jn(1.15,.65,e),l=Ra(t);return l+(1-l)*Math.pow(Math.max(0,1-Math.pow(r,o)),a)}return 1}function Mt(n,t){let e=li(t),i=Ci(t);return n<e||n>i?0:Ts(t)*gh((n-e)/(i-e),t)}var Qn=-31,$r=31,As=-10,ts=14;var Zr=[{name:"lower",deck:"lower",count:15,x0:-20.4,dx:3,cy:.82,w:1.05,h:.95,lid:!0,bore:.165,len:3},{name:"middle",deck:"middle",count:14,x0:-21,dx:3.05,cy:.78,w:.95,h:.86,lid:!0,bore:.15,len:2.9},{name:"upper",deck:"upper",count:15,x0:-21,dx:3.05,cy:.74,w:.85,h:.8,lid:!0,bore:.12,len:2.6},{name:"qd",deck:"qd",count:6,x0:-20.4,dx:3,cy:.68,w:.75,h:.7,lid:!1,bore:.12,len:2.2},{name:"fc",deck:"qd",count:1,x0:18.6,dx:3,cy:.68,w:.75,h:.7,lid:!1,bore:.12,len:2.2},{name:"carronade",deck:"qd",count:1,x0:21.4,dx:3,cy:.66,w:.85,h:.75,lid:!1,bore:.2,len:1.6,carronade:!0}];function fi(){let n=[];for(let t of Zr)for(let e=0;e<t.count;e++){let i=t.x0+e*t.dx;n.push({tier:t,x:i,y:Jt[t.deck]+t.cy+Pe(i)})}return n}var pi=[{name:"after hatch",x:-8.4,w:2.2,d:2},{name:"main hatch",x:1.8,w:2.6,d:2.4},{name:"main ladderway",x:6,w:2.4,d:2.4,ladder:!0},{name:"fore ladderway",x:10.2,w:3,d:2.6,ladder:!0},{name:"fore hatch",x:13.6,w:1.8,d:1.8},{name:"forward hatch",x:18.2,w:2.2,d:2},{name:"after ladderway",x:-12.2,w:2,d:1.6,ladder:!0}],Ca={name:"skylight",x:-8.8,w:2.2,d:1.6},jr={rise:.235,width:.76,rope:.8,sag:.13,coaming:.31};function o0(n,t=1){let e=t*(n.d/2-.14);return{x:n.x+t*(n.w/4+.03),zFoot:e-t*1.05,zTop:e,side:t}}var Pi=-5.3;function a0(){let n=pi.find(e=>e.name==="main hatch"),t=n.d/2-.14;return{x:n.x,zFoot:t-1.9,zTop:t,side:1,hatch:n}}var xh=[{from:"upper",to:"qd",x:Yr+2.2,run:-2,z:2.6},{from:"upper",to:"qd",x:ji-2.2,run:2,z:2.6},{from:"qd",to:"poop",x:xe+2.3,run:-2,z:3.4}],l0=2.5,c0=Zr.slice(0,3).map(n=>{let t=Jt[n.deck]+n.cy;return[t-n.h/2-.2,t+n.h/2+.2]}),es=.45,ei={fore:{x:22.75,scale:.9,rake:0},main:{x:-2.45,scale:1,rake:.035},mizzen:{x:-19.15,scale:.72,rake:.052}},h0={main:{course:31.19,topsail:22.25,topgallant:14.86,royal:10.97},fore:{course:27.15,topsail:19.66,topgallant:13.11,royal:9.75},mizzen:{course:19.66,topsail:14.94,topgallant:9.98,royal:7.32}},af=-.0068;var Ui=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Gb=new rn(-1,1,1,-1,0,1),lf=class extends Zt{constructor(){super(),this.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new se([0,2,0,0,2,0],2))}},Wb=new lf,an=class{constructor(t){this._mesh=new Bt(Wb,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Gb)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var kn={value:null},Pa=[[1.6,.4],[1.2,.6],[.1,.1],[1/3,1/6],[.5,.5],[.6,.6],[.9,.9]],qb=`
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
void main() { vec3 s = surfaceAt(vUv); outColor = vec4(s.x * 1000.0, s.yz, 1.0); }`,Xb=`
precision highp float; precision highp int;
in vec2 vUv; out vec4 outColor;
uniform sampler2D uFrom; uniform vec2 uTile;
void main() {
  ivec2 N = textureSize(uFrom, 0), p = ivec2(gl_FragCoord.xy), dx = ivec2(1, 0), dy = ivec2(0, 1);
  #define H(q) texelFetch(uFrom, ((q) + N) % N, 0).x
  vec2 slope = vec2(H(p + dx) - H(p - dx), H(p + dy) - H(p - dy)) * 0.001 * vec2(N) / (2.0 * uTile);
  outColor = vec4(clamp(slope * 0.5 + 0.5, 0.0, 1.0), clamp(texelFetch(uFrom, p, 0).yz, 0.0, 1.0));
}`;function d0(n,t){n.extensions.get("EXT_color_buffer_float"),n.extensions.get("EXT_color_buffer_half_float");let e=new Uo(t,t,Pa.length,{depthBuffer:!1,generateMipmaps:!0,wrapS:si,wrapT:si,minFilter:Ln,magFilter:ri,anisotropy:t>512?8:4}),i=new Se(t,t,{type:Fe,depthBuffer:!1,minFilter:ke,magFilter:ke}),s=(l,c)=>new he({glslVersion:Sa,depthTest:!1,depthWrite:!1,toneMapped:!1,fragmentShader:l,vertexShader:"out vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",...c}),r=new an,o=n.getRenderTarget(),a=s(Xb,{uniforms:{uFrom:{value:i.texture},uTile:{value:new rt}}});Pa.forEach((l,c)=>{let u=r.material=s(qb,{defines:{LAYER:c}});n.setRenderTarget(i),r.render(n),u.dispose(),r.material=a,a.uniforms.uTile.value.set(...l),e.texture.generateMipmaps=c===Pa.length-1,n.setRenderTarget(e,c),r.render(n)}),n.setRenderTarget(o),r.dispose(),a.dispose(),i.dispose(),kn.value=e.texture}var u0=n=>n.toFixed(5),is=`
uniform sampler2DArray uDetail;
const vec2 TILE[${Pa.length}] = vec2[](${Pa.map(([n,t])=>`vec2(${u0(1/n)}, ${u0(1/t)})`).join(", ")});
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
}`;var vh=new Map;async function Yb(n){let t=atob(n),e=new Uint8Array(t.length);for(let i=0;i<t.length;i++)e[i]=t.charCodeAt(i);return new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}var $b=new Uint16Array(256).map((n,t)=>{let e=t/255;return Math.round((e<=.04045?e/12.92:((e+.055)/1.055)**2.4)*65535)});function Zb(n){let t=new DataView(n).getUint32(4,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(n,8,t)));for(let i of e){let s=i.v,r=i.b?3:2,o=new Uint8Array(n,8+t+i.o,s*20+i.i*r),a=new Float32Array(s*3),l=new Float32Array(s*2),c=new Int8Array(s*4),u=new Uint16Array(s*4),f=new Uint8Array(s*4),m=(h,d,v,y,_,M)=>{for(let w=0,S=0,b=2*h*s,E=b+s;w<s;w++)S=S+(o[b+w]|o[E+w]<<8)&65535,d[w*v+y]=_+S/65535*M},p=(h,d)=>{for(let v=0,y=0,_=(10+h)*s;v<s;v++)y=y+o[_+v]&255,d(v,y)};for(let h=0;h<3;h++)m(h,a,3,h,i.lo[h],i.sc[h]);for(let h=0;h<2;h++)m(3+h,l,2,h,i.ul[h],i.us[h]);for(let h=0;h<3;h++)p(h,(d,v)=>{c[d*4+h]=v<<24>>24}),p(3+h,(d,v)=>{u[d*4+h]=$b[v]});for(let h=0;h<4;h++)p(6+h,(d,v)=>{f[d*4+h]=v});let g=i.b?new Uint32Array(i.i):new Uint16Array(i.i);for(let h=0,d=0,v=s*20;h<i.i;h++){let y=d-(o[v+h]|o[v+i.i+h]<<8|(i.b?o[v+2*i.i+h]<<16:0));g[h]=y,y===d&&d++}let x=new Zt;x.setAttribute("position",new te(a,3)),x.setAttribute("normal",new te(c,4,!0)),x.setAttribute("uv",new te(l,2)),x.setAttribute("color",new te(u,4,!0));for(let h=3;h<u.length;h+=4)u[h]=65535;x.setAttribute("surf",new te(f,4,!0)),x.setIndex(new te(g,1)),x.computeBoundingBox(),x.computeBoundingSphere(),x.name=i.n,vh.set(i.n,{geo:x,meta:i})}}async function f0(){let n=window.VICTORY_ASSETS;if(!n)throw new Error('dist/assets.js is missing: run "npm run assets"');for(let t of await Promise.all(Object.values(n).map(Yb)))Zb(t);window.VICTORY_ASSETS=null;for(let t of window.VICTORY_SOLID||[])vh.has(t)&&!ln(t).meta.hang&&!ln(t).meta.alive&&(La(t).userData.closed=!0)}function ln(n){let t=vh.get(n);if(!t)throw new Error(`No model called ${n}`);return t}var La=n=>ln(n).geo;var p0=()=>[...vh.keys()];ee.lights_fragment_maps+=`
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
`;var Ia={uSway:{value:new rt},uTime:{value:0}},cf={};function Oi(n="still"){if(cf[n])return cf[n];let t=n==="alive"||n==="figure",e=new Ce({vertexColors:!0,roughness:1,metalness:1,emissive:"#ffffff",emissiveIntensity:.9});return e.name=`surface-${n}`,e.userData.people=t,e.onBeforeCompile=i=>{i.uniforms.uDetail=kn,i.uniforms.uSway=Ia.uSway,i.uniforms.uTime=Ia.uTime,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
normal = tilted(normal, -vViewPosition, gSlope, gAt, gl_FrontFacing ? 1.0 : -1.0);`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance *= diffuseColor.rgb * step(0.4, vSurf.w) * step(vSurf.w, 0.6);")},e.customProgramCacheKey=()=>`surface-${n}`,cf[n]=e}var m0=()=>["still","hang","alive","figure"].map(Oi);function mi(n,t,{material:e,colors:i,shadow:s=!0,cull:r=!0}={}){let{geo:o,meta:a}=ln(n),l=new di(o,e||Oi(a.hang?"hang":"still"),t.length);return t.forEach((c,u)=>l.setMatrixAt(u,c)),i&&i.forEach((c,u)=>l.setColorAt(u,c)),l.name=n,l.castShadow=s,l.receiveShadow=!0,l.frustumCulled=r,r&&t.length&&l.computeBoundingSphere(),l}function ze(n,{shadow:t=!0,material:e}={}){let i=new Bt(La(n),e||Oi());return i.name=n,i.castShadow=t,i.receiveShadow=!0,i}var _h={qd:"quarterdeck",upper:"upper",middle:"middle",lower:"lower",orlop:"orlop",hold:"hold"},Da={qd:"Quarterdeck and forecastle",upper:"Upper gun deck",middle:"Middle gun deck",lower:"Lower gun deck",orlop:"Orlop",hold:"Hold"},Vt={wp:'Wikipedia, "HMS Victory" (citing McGowan)',hv:"HMS Victory official site (archived deck pages)",nmrn:"National Museum of the Royal Navy",beatty:"Beatty, Authentic Narrative of the Death of Lord Nelson (1807)",mckay:"modellers' readings of McKay's plans"},Ki=[{deck:"upper",name:"Admiral's quarter gallery (starboard)",out:1,x0:-26.4,x1:-22.9,z0:7,z1:8.4,note:"A glazed closet hung out over the water, reached by a door from the great cabin. Quarter galleries gave officers light, a view along the ship's side, and a private privy: the seat of ease at the after end emptied straight into the sea.",source:"general practice in ships of the period; the fittings shown are assumed"},{deck:"upper",name:"Admiral's quarter gallery (larboard)",out:-1,x0:-26.4,x1:-22.9,z0:-8.4,z1:-7,note:"The larboard twin of the admiral's gallery, with its seat of ease aft and a washstand forward. The men had only the open seats at the ship's head.",source:"general practice in ships of the period; the fittings shown are assumed"},{deck:"middle",name:"Wardroom quarter gallery (starboard)",out:1,x0:-26.4,x1:-22.9,z0:7,z1:8.4,note:"The lower storey of the starboard gallery, opening from the First Lieutenant's cabin, who had the use of it.",source:"general practice in ships of the period; the fittings shown are assumed"},{deck:"middle",name:"Wardroom quarter gallery (larboard)",out:-1,x0:-26.4,x1:-22.9,z0:-8.4,z1:-7,note:"The lower storey of the larboard gallery, opening from the lieutenants' cabins.",source:"general practice in ships of the period; the fittings shown are assumed"},{deck:"qd",name:"Captain Hardy's day cabin",x0:-28.6,x1:-23.2,z0:-7,z1:7,walls:[["fore",7]],note:"The aftermost part of the quarterdeck, under the poop, lit by the stern windows. Hardy's day cabin held two guns, cleared away like the rest of the ship for battle.",source:`${Vt.wp}; photo captions`},{deck:"qd",name:"Captain's dining cabin",x0:-23.2,x1:-18,z0:-7,z1:-1.6,walls:[["stbd",2]],note:"Where the captain dined, often with his officers. Its exact side is not certain.",source:`photo captions; ${Vt.mckay}`},{deck:"qd",name:"Captain's bed place",x0:-23.2,x1:-19.5,z0:1.6,z1:7,walls:["fore",["port",1.5]],note:"Hardy's sleeping cabin, part of his quarters under the poop.",source:"photo captions (medium confidence)"},{deck:"qd",name:"Master's cabin",x0:-18,x1:-13.6,z0:-7,z1:-1.7,walls:[["stbd",2],"fore"],note:"The master was responsible for navigation. His cabin was on the larboard (port) side, beside the wheel.",source:`R. Fraser / P. Milford deck notes; ${Vt.mckay}`},{deck:"qd",name:"Secretary's cabin",x0:-18,x1:-13.6,z0:1.7,z1:7,walls:[["port",2],"fore"],note:"Nelson's secretary, John Scott, was killed early in the battle. His cabin was to starboard of the wheel.",source:"R. Fraser / P. Milford deck notes (medium confidence)"},{deck:"qd",name:"Wheel",obj:!0,x0:-15,x1:-14,z0:-1,z1:1,lx:-14.4,ly:2.4,note:"The double wheel stands under the overhang of the poop, with the binnacle (compass) forward of it. At Trafalgar the wheel was shot away and she was steered from the gunroom below.",source:`${Vt.hv}; ${Vt.beatty}`},{deck:"qd",name:"Where Nelson fell",x0:-9,x1:-7,z0:1,z1:3,ly:.6,note:"Nelson was shot by a French marksman in the mizzen top of the Redoutable at about 1:15 pm while walking the quarterdeck with Hardy. A brass plaque marks the spot today; its exact position here is approximate.",source:`${Vt.hv}; ${Vt.beatty}`},{deck:"qd",name:"Forecastle",x0:18,x1:22,z0:-1,z1:1,ly:1.8,note:"Two 12-pounders and two 68-pounder carronades, the belfry and the galley chimney. The bell struck the half-hours of each watch.",source:Vt.wp},{deck:"upper",name:"Great cabin",x0:-28.9,x1:-23.6,z0:-7.4,z1:7.4,walls:[["fore",7.4]],note:"Nelson's day cabin and office at the stern windows, where he wrote his last prayer on the morning of the battle. With the dining cabin and sleeping quarters it took up about a quarter of the deck. His coffin later stood in the after part of this cabin.",source:`${Vt.hv}; ${Vt.beatty}`},{deck:"upper",name:"Dining cabin",x0:-23.6,x1:-18.6,z0:-7.4,z1:7.4,walls:[["fore",5.5]],note:"Where Nelson entertained his captains: the 'Band of Brothers' dined here before Trafalgar.",source:Vt.hv},{deck:"upper",name:"Nelson's sleeping cabin",x0:-18.6,x1:-15.65,z0:1.2,z1:7.4,walls:[["port",1.7],"fore"],note:"Nelson's cot hung between two 12-pounders. Which side it was on is not recorded in the sources found; it is shown to starboard.",source:"R. Fraser / P. Milford deck notes (side not found)"},{deck:"upper",name:"Steerage (ante-room)",x0:-18.6,x1:-13.75,z0:-7.4,z1:1.2,walls:[["fore",6]],note:"An ante-room for the admiral's clerks and secretary, leading to the dining and day cabins.",source:Vt.hv},{deck:"upper",name:"Sick berth",x0:22.45,x1:27.4,z0:.6,z1:6,walls:[["aft",3],"port"],note:"Forward, in the bow under the forecastle, where the air was best. Cots hung over the guns; the surgeon worked just forward of the foremast. In battle the wounded were taken below to the cockpit instead. The side is uncertain.",source:`${Vt.nmrn}; ${Vt.mckay}`},{deck:"middle",name:"Wardroom",x0:-29.2,x1:-15.8,z0:-2.9,z1:2.9,walls:[["fore",2.9]],note:"The commissioned officers' mess, aft, with a long table over the rudder head and the officers' cabins along both sides.",source:`${Vt.wp}; ${Vt.mckay}`},{deck:"middle",name:"First Lieutenant's cabin",x0:-26.4,x1:-22.4,z0:2.9,z1:7.6,walls:[["port",3.5],"fore"],note:"On the starboard side, with the use of the starboard quarter gallery.",source:`${Vt.mckay} (low-medium confidence)`},{deck:"middle",name:"Officer's cabin",x0:-22.4,x1:-19.3,z0:2.9,z1:7.6,walls:[["port",2.6],"fore"],lx:-21.2,note:"One of seven small cabins of lieutenants and senior officers round the wardroom, separated by light partitions that could be taken down when the ship cleared for action.",source:Vt.mckay},{deck:"middle",name:"Officers' pantry",x0:-19.3,x1:-15.8,z0:2.9,z1:7.6,walls:[["port",2.75],"fore"],note:"The wardroom's pantry, around the mizzen mast.",source:`${Vt.mckay} (low-medium confidence)`},{deck:"middle",name:"Officers' cabins",x0:-26.4,x1:-15.8,z0:-7.6,z1:-2.9,walls:[["stbd",2]],note:"Lieutenants' cabins on the larboard side of the wardroom.",source:Vt.mckay},{deck:"middle",name:"Main capstan",obj:!0,x0:-7,x1:-5.8,z0:-.6,z1:.6,ly:1.7,note:"Abaft the mainmast. Its drumhead is on this deck, with a second drumhead below on the lower deck, so men on two decks could heave on the bars at once to weigh the anchors.",source:`${Vt.nmrn} conservation log`},{deck:"middle",name:"Jeer capstan",obj:!0,x0:3.1,x1:4.3,z0:-.6,z1:.6,ly:1.7,note:"Forward of the mainmast, used to sway up the heavy lower yards and for other heavy lifts.",source:`${Vt.nmrn} conservation log`},{deck:"middle",name:"Galley (Brodie stove)",x0:18.6,x1:22,z0:-2.2,z1:2.2,ly:1.6,note:"Just abaft the foremast, on a stone hearth. The iron Brodie stove cooked for some 820 men and distilled a little fresh water. The museum places it on this deck; the stove now aboard dates from the 1920s.",source:`${Vt.nmrn}; ${Vt.mckay}`},{deck:"middle",name:"Galley pantry",x0:16.2,x1:18.6,z0:-1.8,z1:1.8,walls:["aft",["port",1.2],["stbd",1.2]],note:"Behind (abaft) the galley.",source:Vt.mckay},{deck:"lower",name:"Gunroom",x0:-28.6,x1:-23.6,z0:-6.6,z1:6.6,walls:[["fore",6.6]],note:"Aft on this deck: the gunner's domain and the junior officers' mess, with the tiller sweeping overhead. Some sources put a gun room on the orlop instead. After the wheel was shot away Victory was steered from here.",source:`${Vt.wp} (Gunroom); ${Vt.beatty}`},{deck:"lower",name:"Crew messes",x0:-12,x1:12,z0:3.5,z1:5.5,lx:-4,lz:4.6,note:"About 600 men ate here and 460 slept, in hammocks slung from the beams in rows 14 inches wide. Messes of up to a dozen men ate at tables hung between the guns.",source:`${Vt.hv}; ${Vt.nmrn}`},{deck:"lower",name:"Chain pumps",obj:!0,x0:-1,x1:1,z0:1.4,z1:2.6,note:"Two chain pumps each side of the mainmast drew water from the well in the hold; there was also an elm-tree pump.",source:`on-board placard; ${Vt.mckay}`},{deck:"lower",name:"Riding bitts",obj:!0,x0:20,x1:21,z0:-1,z1:1,ly:1.4,note:"The great timbers that held the anchor cables. Their posts ran down to the hold. Forward of them, the hawse holes and the manger that caught water coming in with the cables.",source:Vt.mckay},{deck:"orlop",name:"Bread room",x0:-27,x1:-23.5,z0:-6,z1:6,walls:[["fore",9.5]],note:"Right aft, lined to keep out damp and rats: ship's biscuit for months at sea.",source:Vt.mckay},{deck:"orlop",name:"After hanging magazine",x0:-23.5,x1:-21.2,z0:-1.6,z1:1.6,walls:["aft","fore","port",["stbd",1.1]],note:"A small magazine for filled cartridges for the after guns.",source:Vt.mckay},{deck:"orlop",name:"Purser's store",x0:-23.5,x1:-20.2,z0:-6.5,z1:-1.6,walls:[["fore",2.5]],note:"The purser's stores and cabin: clothing, tobacco, soap and candles, sold to the men.",source:Vt.mckay},{deck:"orlop",name:"Marines' clothes store",x0:-20.2,x1:-18.2,z0:-6.5,z1:-1.6,walls:[["fore",2.5]],note:"Store for the uniforms and kit of the 146 Royal Marines aboard.",source:Vt.mckay},{deck:"orlop",name:"Steward's room",x0:-23.5,x1:-21.2,z0:1.6,z1:6.5,walls:[["fore",2.4]],note:"The steward issued provisions from the bread room and stores.",source:Vt.mckay},{deck:"orlop",name:"Surgeon's cabin",x0:-21.2,x1:-18.2,z0:1.6,z1:6.5,walls:[["fore",2.4]],note:"William Beatty, the surgeon, kept his cabin next to the cockpit.",source:`${Vt.mckay} (low-medium confidence)`},{deck:"orlop",name:"Cockpit",x0:-18.2,x1:-11,z0:-1.6,z1:1.6,ly:.9,note:"In battle the surgeon's station. Beatty's journal lists 102 wounded that day; he operated by lantern light below the waterline, safe from shot.",source:`${Vt.hv}; ${Vt.beatty}; National Archives, Beatty's journal`},{deck:"orlop",name:"Midshipmen's berth (where Nelson died)",x0:-17,x1:-11,z0:-6.4,z1:-1.6,walls:["aft","fore",["stbd",3]],lx:-13,lz:-3.6,note:"Nelson was carried to one of the midshipmen's berths on the larboard side, and died here at about 4:30 pm, three hours after he was shot. His last words were recorded by Beatty and the chaplain. A lantern marks the spot; it was moved about 6 m forward after Goodwin's study.",source:`${Vt.beatty}; ${Vt.nmrn}`},{deck:"orlop",name:"Pump room",x0:-4,x1:-1,z0:-1.5,z1:1.5,ly:.9,note:"Around the mainmast, over the well, where the pump chains ran down.",source:Vt.mckay},{deck:"orlop",name:"Cable tiers",x0:.5,x1:12,z0:2.6,z1:6,lx:6.5,lz:4.2,note:"The great hemp anchor cables were coiled down here on both sides when the anchors were up.",source:Vt.mckay},{deck:"orlop",name:"Boatswain's store",x0:14,x1:17.5,z0:1.6,z1:6,walls:["aft",["port",1.8],"fore"],note:"The boatswain's cabin and store: spare rope, blocks and rigging stores.",source:Vt.mckay},{deck:"orlop",name:"Carpenter's workshop",x0:14,x1:17.5,z0:-6,z1:-1.6,walls:["aft",["stbd",1.8],"fore"],note:"The carpenter and his crew plugged shot holes from the carpenter's walk along the hull during the battle.",source:Vt.mckay},{deck:"orlop",name:"Sail room",x0:17.5,x1:20.6,z0:.4,z1:5.4,walls:[["port",1.5],"fore"],note:"Spare sails, kept forward and dry.",source:Vt.mckay},{deck:"orlop",name:"Rope and block room",x0:17.5,x1:20.6,z0:-5.4,z1:-.4,walls:[["stbd",1.5],"fore"],note:"Spare cordage and blocks.",source:Vt.mckay},{deck:"orlop",name:"Fore hanging magazine",x0:20.6,x1:23.6,z0:-1.8,z1:1.8,walls:[["aft",1.8],"fore","port","stbd"],note:"Filled cartridges ready for the forward guns, with ladders down to the grand magazine. The light-room entry was above the foremast step.",source:Vt.mckay},{deck:"hold",name:"After hold",x0:-20,x1:-4.5,z0:-4,z1:4,lx:-10,ly:1.4,note:"Seven compartments, among them the after powder room and the flour store.",source:`${Vt.mckay} (low-medium confidence)`},{deck:"hold",name:"Well and shot lockers",obj:!0,x0:-4.5,x1:-.5,z0:-1.8,z1:1.8,walls:["aft","fore","port","stbd"],note:"Around the foot of the mainmast: the well, where the pumps drew from, with the shot lockers forward and aft of it.",source:`${Vt.mckay}; Longridge`},{deck:"hold",name:"Main hold",x0:-.5,x1:15,z0:-4,z1:4,lx:7,ly:1.4,note:"Water casks bedded on iron and shingle ballast: enough fresh water for several months, with beer, salt beef and pork.",source:Vt.mckay},{deck:"hold",name:"Filling room",x0:15,x1:18,z0:-3,z1:3,walls:[["aft",3],["fore",3]],note:"Where powder was made up into cartridges, lit only from the light room through glass.",source:`${Vt.mckay}; ${Vt.wp}`},{deck:"hold",name:"Grand magazine",x0:18,x1:22.1,z0:-3,z1:3,walls:["fore"],note:"Forward, copper-lined, below the waterline. It held the ship's main stock of gunpowder; men wore felt slippers and nothing iron was allowed inside. The layout changed after 1805.",source:`${Vt.mckay}; ${Vt.wp}`}];var ii=.36,bh=.5,yh=(n,t,e)=>{let i=Mt(t,ct(n,t)+1)-ii;return Math.max(-i,Math.min(i,e))};function Mh(){let n=[];for(let t of Ki)for(let e of t.walls||[]){let[i,s]=Array.isArray(e)?e:[e,null],r,o,a=0;if(i==="fore"||i==="aft"){let l=i==="fore"?t.x1:t.x0;r={x:l,z:yh(t.deck,l,t.z0)},o={x:l,z:yh(t.deck,l,t.z1)},a=r.z-t.z0}else{let l=i==="stbd"?t.z1:t.z0;r={x:t.x0,z:yh(t.deck,t.x0,l)},o={x:t.x1,z:yh(t.deck,t.x1,l)}}n.push({deck:t.deck,a:r,b:o,door:s==null?null:s-a})}return n}function Kr(n,t){let e=document.createElement("canvas");return e.width=n,e.height=t,e}function gi(n=1){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Jr(n,{srgb:t=!0,repeat:e=!1,aniso:i=8}={}){let s=new vi(n);return t&&(s.colorSpace=Xe),e&&(s.wrapS=s.wrapT=si),s.anisotropy=i,s.needsUpdate=!0,s}var _i={black:"#2a2d30",ochre:"#cfa65a",red:"#a88a52",deck:"#b49c76",canvas:"#e8dfc8",copper:"#a8603a",gold:"#d4a640"};function v0(){let e=Kr(4096,1024),i=e.getContext("2d"),s=gi(7),r=4096/($r-Qn),o=1024/(ts-As),a=p=>(p-Qn)*r,l=p=>(ts-p)*o;i.fillStyle="rgb(128,128,128)",i.fillRect(0,0,4096,1024);let c=(p,g,x,h,d,v)=>{let _=(s()-.5)*.25,M=p;for(let w=0;w<14;w++){let S=w/14,b=g+h*S,E=h/14+.6,R=x*(.55+.7*S);M+=(s()-.5)*x*.22+_*x*.2;let I=i.createLinearGradient(M-R,0,M+R,0),L=v*(1-S)**1.3;I.addColorStop(0,`rgba(${d},0)`),I.addColorStop(.35+s()*.3,`rgba(${d},${L})`),I.addColorStop(1,`rgba(${d},0)`),i.fillStyle=I,i.fillRect(M-R,b,R*2,E)}},u="46,34,22",f="92,44,18",m="176,176,168";for(let p of fi()){let g=p.tier,x=a(p.x-g.w/2),h=g.w*r,d=l(p.y-Pe(p.x)-g.h/2);for(let v=0;v<9;v++)c(x+s()*h,d,2+s()*7,(.25+s()*s()*1.9)*o,u,.25+s()*.4);for(let v of[.22,.78])s()<.75&&c(x+h*v,d-g.h*o,2+s()*3,(.9+s()*1.1)*o,f,.3+s()*.35)}for(let p of["lower","middle","upper"])for(let g=-24;g<24;g+=4.6){let x=a(g+(p==="middle"?1.5:0)),h=l(Jt[p]-.05);for(let d=0;d<4;d++)c(x+(s()-.5)*8,h,4+s()*7,(.8+s()*1.4)*o,d?u:f,.4+s()*.25);i.fillStyle="rgb(150,152,154)",i.beginPath(),i.ellipse(x,h,6.5,4.4,0,0,7),i.fill(),i.fillStyle="rgb(6,5,4)",i.beginPath(),i.ellipse(x,h,4,2.8,0,0,7),i.fill()}for(let p=0;p<700;p++)c(s()*4096,l(8.4-s()*8),1.5+s()*6,(.3+s()*1.4)*o,s()<.65?u:m,.05+s()*.16);return Jr(e,{srgb:!1,aniso:16})}function _0(){let e=Kr(4096,1024),i=e.getContext("2d"),s=4096/($r-Qn),r=1024/(ts-As),o=c=>(c-Qn)*s,a=c=>(ts-c)*r,l=(c,u,f)=>{i.fillStyle=f,i.fillRect(0,a(u),4096,a(c)-a(u))};l(As,Jt.orlop,"#7a6549"),l(Jt.orlop,Jt.lower,"#d8d0bd"),l(Jt.lower,ts,"#c9a965");for(let c of["orlop","lower","middle","upper","qd"])i.fillStyle="rgba(60,40,20,0.55)",i.fillRect(0,a(Jt[c]+.3),4096,.3*r),i.fillRect(0,a(Jt[c]-.25),4096,.25*r);for(let c of fi()){let u=c.tier,f=c.y-Pe(c.x),m=o(c.x-u.w/2),p=a(f+u.h/2);i.fillStyle="#9c7f48",i.fillRect(m,p,u.w*s,u.h*r),i.fillStyle="#120b06",i.fillRect(m+.08*s,p+.08*r,(u.w-.16)*s,(u.h-.16)*r)}return Jr(e,{aniso:16})}var jb=-2.4,g0=13.6;function y0(n){let i=Kr(2048,2048),s=i.getContext("2d"),r=c=>(g0-c)/(g0-jb)*2048,o=Pe(-28.5);s.fillStyle=_i.black,s.fillRect(0,0,2048,2048),s.fillStyle=_i.copper,s.fillRect(0,r(es),2048,2048);let a=c=>Jt[c]+o;s.fillStyle=_i.ochre,s.fillRect(0,r(a("middle")-.1),2048,.25/16*2048),s.font=`bold ${.55/16*2048}px Georgia, serif`,s.textAlign="center",s.textBaseline="middle",s.fillStyle=_i.gold,s.fillText("V I C T O R Y",2048/2,r(a("middle")-.75));for(let{lo:c,hi:u}of mh){let f=n((c+u)/2),m=p=>(p/(2*f)+.5)*2048;s.fillStyle=_i.ochre,s.fillRect(0,r(u+.4),2048,r(c-.45)-r(u+.4)),s.fillStyle="rgba(0,0,0,0.5)";for(let p=-f;p<f;p+=.22)s.fillRect(m(p),r(c-.08),3,r(c-.38)-r(c-.08))}let l=a("poop")+.3;return s.fillStyle=_i.ochre,s.fillRect(0,0,2048,r(l)),Jr(i,{aniso:16})}function x0(n,t,e,i,s){n.fillStyle="#1f2f6b",n.fillRect(t,e,i,s);let r=(o,a)=>{n.strokeStyle=a,n.lineWidth=o,n.beginPath(),n.moveTo(t,e),n.lineTo(t+i,e+s),n.moveTo(t+i,e),n.lineTo(t,e+s),n.stroke()};n.save(),n.beginPath(),n.rect(t,e,i,s),n.clip(),r(s*.2,"#fff"),r(s*.07,"#c8202f"),n.restore(),n.fillStyle="#fff",n.fillRect(t+i/2-s*.17,e,s*.34,s),n.fillRect(t,e+s/2-s*.17,i,s*.34),n.fillStyle="#c8202f",n.fillRect(t+i/2-s*.1,e,s*.2,s),n.fillRect(t,e+s/2-s*.1,i,s*.2)}function b0(n){let i=Kr(512,256),s=i.getContext("2d");return n==="union"?x0(s,0,0,512,256):n==="pennant"?(s.fillStyle="#fff",s.fillRect(0,0,512,256),s.fillStyle="#c8202f",s.fillRect(0,0,40,256),s.fillRect(0,256/2-18,40,36)):(s.fillStyle="#f4f2ec",s.fillRect(0,0,512,256),s.fillStyle="#c8202f",s.fillRect(512/2-20,0,40,256),s.fillRect(0,256/2-20,512,40),n==="ensign"&&x0(s,0,0,512/2-20,256/2-20)),Jr(i)}function hf(){let t=Kr(128,128),e=t.getContext("2d"),i=gi(17);for(let s=0;s<18;s++){let r=64+(i()-.5)*128*.35,o=128/2+(i()-.5)*128*.35,a=128*(.18+i()*.2),l=e.createRadialGradient(r,o,0,r,o,a);l.addColorStop(0,"rgba(255,255,255,0.35)"),l.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=l,e.fillRect(0,0,128,128)}return Jr(t)}function M0(){let t=new Float32Array(65536),e=gi(23),i=[];for(let l=0;l<40;l++){let c=Math.round((e()-.5)*24),u=Math.round((e()-.5)*24);!c&&!u||i.push([c,u,e()*Math.PI*2,1/Math.hypot(c,u)])}for(let l=0;l<256;l++)for(let c=0;c<256;c++){let u=0;for(let[f,m,p,g]of i)u+=g*Math.sin((f*c+m*l)/256*Math.PI*2+p);t[l*256+c]=u}let s=Kr(256,256),r=s.getContext("2d"),o=r.createImageData(256,256),a=2.2;for(let l=0;l<256;l++)for(let c=0;c<256;c++){let u=t[l*256+(c+1)%256]-t[l*256+(c-1+256)%256],f=t[(l+1)%256*256+c]-t[(l-1+256)%256*256+c],m=-u*a,p=-f*a,g=1,x=Math.hypot(m,p,g);m/=x,p/=x,g/=x;let h=(l*256+c)*4;o.data[h]=(m*.5+.5)*255,o.data[h+1]=(p*.5+.5)*255,o.data[h+2]=(g*.5+.5)*255,o.data[h+3]=255}return r.putImageData(o,0,0),Jr(s,{srgb:!1,repeat:!0})}function w0(){let n=document.createElement("canvas");n.width=512,n.height=600;let t=n.getContext("2d"),e="#e2b33c",i="#b8202a",s="#1f3c8c",r=(c,u,f,m,p)=>{t.save(),t.translate(c,u),t.scale(f,f),m&&t.rotate(-.9),t.fillStyle=p,t.beginPath(),t.ellipse(0,0,.42,.17,0,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(-.45,-.12,.15,0,Math.PI*2),t.fill(),t.beginPath(),t.moveTo(-.6,-.12),t.lineTo(-.72,-.05),t.lineTo(-.58,-.02),t.fill(),t.lineWidth=.07,t.strokeStyle=p,t.lineCap="round";for(let[g,x]of[[-.28,-.4],[-.15,-.05],[.2,.12],[.32,.45]])t.beginPath(),t.moveTo(g,.08),t.lineTo(x,m?.42:.38),t.stroke();t.beginPath(),t.moveTo(.4,-.05),t.quadraticCurveTo(.75,-.2,.62,-.5),t.stroke(),t.beginPath(),t.arc(.6,-.52,.06,0,Math.PI*2),t.fill(),t.restore()},o=256,a=300;for(let[c,u]of[[0,0],[o,a]]){t.fillStyle=i,t.fillRect(c,u,o,a);for(let f=0;f<3;f++)r(c+o/2,u+60+f*85,120,!1,e)}t.fillStyle=e,t.fillRect(o,0,o,a),t.strokeStyle=i,t.lineWidth=5,t.strokeRect(o+18,18,o-36,a-36),t.strokeRect(o+30,30,o-60,a-60),r(o+o/2,a/2+10,170,!0,i),t.fillStyle=s,t.fillRect(0,a,o,a),t.strokeStyle=e,t.lineWidth=12,t.lineCap="round",t.beginPath(),t.moveTo(80,a+240),t.lineTo(80,a+70),t.quadraticCurveTo(150,a+40,190,a+90),t.lineTo(80,a+240),t.stroke(),t.lineWidth=3;for(let c=1;c<6;c++)t.beginPath(),t.moveTo(80+c*17,a+70+c*5),t.lineTo(80+c*17,a+240-c*25),t.stroke();t.fillStyle=i,t.beginPath(),t.moveTo(206,250),t.lineTo(306,250),t.lineTo(306,320),t.quadraticCurveTo(256,370,206,320),t.closePath(),t.fill(),t.fillStyle="#f0ece0",t.beginPath(),t.ellipse(256,300,26,12,-.3,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(234,282,8,14,.5,0,Math.PI*2),t.fill(),t.fillStyle=e,t.fillRect(226,232,60,14),t.strokeStyle="#d4a640",t.lineWidth=24,t.strokeRect(0,0,512,600);let l=new vi(n);return l.colorSpace=Xe,l.anisotropy=8,l}function S0(){let n=Pe(-25),t=Jt.middle+n+.15,e=Jt.qd+n-.1,i=t-2.6,s=e+.9,r=document.createElement("canvas");r.width=512,r.height=512;let o=r.getContext("2d"),a=u=>(s-u)/(s-i)*512;o.fillStyle=_i.ochre,o.fillRect(0,0,512,512),o.fillStyle=_i.black,o.fillRect(0,a(t-.3),512,a(i)-a(t-.3)),o.strokeStyle="rgba(70, 48, 18, 0.55)",o.lineWidth=1.6;let l=9;for(let u=a(e+.08),f=0;u>0;u-=l,f++)for(let m=f%2*8-8;m<520;m+=16)o.beginPath(),o.arc(m,u-l,8,0,Math.PI),o.stroke();let c=new vi(r);return c.colorSpace=Xe,c}var wh=new Set(["lower","middle","upper","qd"]),Kb={hold:"orlop",orlop:"lower",lower:"middle",middle:"upper",upper:"qd",qd:"poop"},Jb=new A(0,1,0);function Bi(n,t,e){if(n==="hold")return Pi;let i=ct(n,t),s=Math.max(.5,Mt(t,i+.25)-.1);return i+.1*(1-Math.min(1,(e/s)**2))}var Oe=(n,t)=>Mt(n,t)-ii,Qb=(n,t)=>ct(Kb[n],t)-.44;function Na(n,{cleared:t,night:e,riding:i}){return n==="all"?!0:n==="riding"?i:n==="passage"?!i:n==="battle"?t:!t&&(n==="day"||n==="dark"===e)}var tM=[{cleared:!0},{night:!1},{night:!0}].map(n=>({riding:!0,cleared:!1,...n})),eM=(n,t)=>tM.some(e=>Na(n,e)&&Na(t,e)),E0=(n,t,e)=>e==="day"&&["lower","middle","upper"].includes(t)&&/^m_(?!hammock|patient|marine|officer|nelson|surgeon)/.test(n)?"sun":e,Sh=class{constructor(){this.batches=new Map,this.solids=[],this.refused=[],this.crowded=[],this.lanterns=[],this.count=0,this.r=gi(1805)}footprint(t,e,i){let{lo:s,sc:r}=ln(t).meta,o=e.elements,a=s[0]+r[0]/2,l=s[2]+r[2]/2;return{cx:o[12]+o[0]*a+o[8]*l,cz:o[14]+o[2]*a+o[10]*l,hx:r[0]/2*i,hz:r[2]/2*i,c:o[0]/i,s:o[2]/i,y0:o[13]+s[1]*i,y1:o[13]+(s[1]+r[1])*i}}clash(t,e,i,s=.03){let r=Eh()[t],o=i==="battle"&&wh.has(t);for(let a of r.fixed)if($s(e,a,s))return a.tag;for(let a of r.keep)if(!(o&&a.wall)&&$s(e,a,s))return a.tag;if(!o){for(let a of r.walls)if($s(e,a,s))return a.tag}for(let a of this.solids)if(a.level===t&&eM(a.state,i)&&$s(e,a,s))return a.name;for(let a of[1,-1])for(let l of[1,-1]){let c=e.cx+e.c*e.hx*a-e.s*e.hz*l,u=e.cz+e.s*e.hx*a+e.c*e.hz*l,f=t==="hold"?Pi:ct(t,c);if(c>Ci(f+.5)-.6||c<li(f+.5)+.5)return"end of the ship";let m=Math.min(Oe(c,f+.25)-.16,Oe(c,f+Math.min(1.9,Math.max(.3,e.y1-e.y0))));if(Math.abs(u)>m+.05)return"ship's side"}return null}matrix(t,e,i,s=0,r=1){return new ht().compose(new A(t,e,i),new Ve().setFromAxisAngle(Jb,s),new A(r,r,r))}push(t,e,i,s,r={}){s=E0(t,e,s);let o=`${t}|${e}|${s}|${r.minor?1:0}`;return this.batches.has(o)||this.batches.set(o,[]),this.batches.get(o).push({m:i,color:r.color}),this.count++,t.startsWith("lantern")&&t!=="lantern_deck"&&this.lanterns.push(new A(0,0,t==="lantern_side"?.3:0).applyMatrix4(i)),{name:t,level:e,m:i,state:s,x:i.elements[12],y:i.elements[13],z:i.elements[14]}}put(t,e,i,s,r=0,o={}){let a=ln(t).meta,l=o.s??1,c=o.state??(a.clear&&wh.has(e)?"day":"all"),u=(g,x)=>this.matrix(g,Bi(e,g,x)+(o.lift??0),x,r,l),f=o.solid??a.solid;if(!f&&!o.check){if(o.body){let g=(d,v)=>this.clash(e,{cx:d,cz:v,hx:.12,hz:.12,c:1,s:0,y0:0,y1:1.7},c,0),x=g(i,s),h=null;for(let d=.1;x&&!h&&d<=Math.max(.7,o.nudge??0);d+=.1)for(let v=0;v<12&&!h;v++){let y=i+Math.cos(v*Math.PI/6)*d,_=s+Math.sin(v*Math.PI/6)*d;g(y,_)||(h=[y,_])}h?[i,s]=h:x&&this.crowded.push(`${t} on ${e} (${c}) at ${i.toFixed(1)}, ${s.toFixed(1)}: in ${x}`)}return this.push(t,e,u(i,s),c,{minor:!0,...o})}let m=null,p=[[0,0]];for(let g=.08;g<=(o.nudge??.4);g+=.08)for(let x=0;x<8;x++)p.push([Math.cos(x*Math.PI/4)*g,Math.sin(x*Math.PI/4)*g]);for(let[g,x]of p){let h=u(i+g,s+x),d=this.footprint(t,h,l);o.body&&(d.hx=d.hz=o.body,d.cx=i+g,d.cz=s+x,d.c=1,d.s=0);let v=this.clash(e,d,c);if(m??=v,!v)return(f||o.body)&&this.solids.push({...d,level:e,state:E0(t,e,c),name:t}),this.push(t,e,h,c,o)}return o.quiet||this.refused.push(`${t} on ${e} at ${i.toFixed(1)}, ${s.toFixed(1)}: ${m}`),null}hang(t,e,i,s,r=0,o={}){let a=o.state??(ln(t).meta.clear&&wh.has(e)?"day":"all");return this.push(t,e,this.matrix(i,Qb(e,i)-(o.drop??0),s,r,o.s??1),a,o)}fix(t,e,i,s,r,o=0,a={}){let l=a.state??(ln(t).meta.clear&&wh.has(e)?"day":"all");return this.push(t,e,this.matrix(i,Bi(e,i,s)+r,s,o,a.s??1),l,{minor:!0,...a})}side(t,e,i,s,r,o=.1,a={}){let l=e==="hold"?Pi:ct(e,i),c=Oe(i,l+r)-o,u=Math.atan2(Mt(i+.3,l+r)-Mt(i-.3,l+r),.6);return this.fix(t,e,i,s*c,r,s>0?Math.PI+u:-u,a)}on(t,e,i,s,r,o=0,a={}){if(!t)return null;let l=t.m.clone().multiply(this.matrix(i,s,r,o,a.s??1));return this.push(e,t.level,l,a.state??t.state,{minor:!0,...a})}build(){let t=new qt;t.name="furnishing";let e=Object.fromEntries(yi.map(u=>{let f=new qt;return f.name=`stock-${u}`,t.add(f),[u,f]})),i=[],s=[],r=new bt("#d8d2c4");for(let[u,f]of this.batches){let[m,p,g,x]=u.split("|"),h=ln(m).meta,d=Math.max(...h.sc)<.35,v=mi(m,f.map(y=>y.m),{material:Oi(h.alive?"alive":h.hang?"hang":"still"),colors:f.some(y=>y.color)?f.map(y=>y.color||r):null,shadow:!d&&!m.startsWith("lantern")&&m!=="carpet"&&m!=="floorcloth"});m==="curtains"&&(v.userData.noAO=!0),g!=="all"&&i.push([v,g]),x==="1"&&s.push([v,p]),e[p].add(v)}let o={cleared:!1,night:!1,riding:!0},a=!1,l=null,c=()=>{for(let[u]of i)u.visible=!0;for(let[u,f]of s)u.visible=!a||f===l;for(let[u,f]of i)Na(f,o)||(u.visible=!1)};return Object.assign(t.userData,{levels:e,lanterns:this.lanterns,solids:this.solids,refused:this.refused,crowded:this.crowded,count:this.count,setWhen:u=>{o=u,c()},setSparse:u=>{a=u,c()},setWhole:u=>{u!==l&&(l=u,c())}}),c(),t}};var Qr=["orlop","lower","middle","upper"];function eo(){let n=[],t=(r,o,a,l,c,u)=>{let f=Math.max(3,Math.round((l.y-a.y)/jr.rise)),m=c.map(x=>({...x,on:0}));for(let x=1;x<f;x++)m.push({x:a.x+(l.x-a.x)*x/f,y:a.y+(l.y-a.y)*x/f+.0225,z:a.z+(l.z-a.z)*x/f,on:1});m.push(...u.map(x=>({...x,on:0})));let p=(x,h)=>{let d=Math.hypot(h.x-x.x,h.z-x.z);return{x:(h.x-x.x)/d,z:(h.z-x.z)/d}},g=p(a,l);n.push({lo:r,hi:o,a,b:l,up:g,steps:m,foot:m[0],top:m[m.length-1],upDir:g,downDir:{x:-g.x,z:-g.z}})},e=(r,o,a)=>({x:o,y:Bi(r,o,a),z:a}),i=jr.coaming,s=(r,o,a,l)=>[{x:o,y:ct(r,a.x)+i,z:l*(a.d/2+.09)},e(r,o,l*(a.d/2+.5)),e(r,o,l*(a.d/2+.68))];for(let r=0;r<3;r++)for(let o of pi.filter(a=>a.ladder)){if(r===0&&!(o.x>-14&&o.x<15))continue;let a=r%2?1:-1,l=o0(o,a),c=ct(Qr[r],o.x)+i,u=-(o.d/2+.09),f=a*l.zFoot-.1,m=Math.max(1,Math.round((f-u)/.42));t(Qr[r],Qr[r+1],{x:l.x,y:c,z:l.zFoot},{x:l.x,y:ct(Qr[r+1],o.x)+i,z:l.zTop},[e(Qr[r],l.x,-a*(o.d/2+.56)),...Array.from({length:m+1},(p,g)=>({x:l.x,y:c,z:a*(u+(f-u)*g/m)}))],s(Qr[r+1],l.x,o,a))}{let r=a0(),o=r.side;t("hold","orlop",{x:r.x,y:Pi,z:r.zFoot},{x:r.x,y:ct("orlop",r.x)+i,z:r.zTop},[e("hold",r.x,r.zFoot-o*.5),e("hold",r.x,r.zFoot-o*.1)],s("orlop",r.x,r.hatch,o))}for(let r of xh)for(let o of[1,-1]){let a=Math.sign(r.run),l=o*r.z,c=r.x+r.run;t(r.from,r.to,{x:r.x,y:ct(r.from,r.x)+.05,z:l},{x:c,y:ct(r.to,c),z:l},[e(r.from,r.x-a*.5,l),e(r.from,r.x-a*.08,l)],[e(r.to,c+a*.14,l),e(r.to,c+a*.6,l)])}return n}var iM=.415,nM=.4,sM=.07,rM=.28,oM=.29,Zs=(n,t,e)=>Math.min(e,Math.max(t,n));function T0(n,t,e,i){let s=Zs(Math.hypot(n,t),.12,e+i-.001);return[Math.atan2(n,t),Math.acos(Zs((e*e+s*s-i*i)/(2*e*s),-1,1)),Math.PI-Math.acos(Zs((e*e+i*i-s*s)/(2*e*i),-1,1))]}var to=class{constructor(t,e,i){this.f=t,this.up=e,this.t=0,this.steps=t.steps.slice(),this.steps[e?0:this.steps.length-1]={...i,on:0},this.first=this.steps.findIndex(s=>s.on),this.b=e?-1:this.steps.length-1,this.yaw=Math.atan2(-t.up.z,t.up.x)}get done(){return this.up?this.b>=this.steps.length-1:this.b<=-1}get end(){return this.steps[this.up?this.steps.length-1:0]}move(t,e,i,s){let r=this.steps,o=r.length-1,a=this.f;this.b=Zs(this.b+(this.up?1:-1)*t/(e?.13:.2),-1,o),this.t+=t;let l=S=>r[Zs(S,0,o)],c=Zs(this.b,0,o),u=Math.min(o-1,Math.floor(c)),f=c-u,m=S=>r[u][S]+(r[u+1][S]-r[u][S])*f,p=m("on"),g=!this.up&&this.b<this.first-1?this.yaw+Math.PI:this.yaw,x=Math.atan2(Math.sin(g-s),Math.cos(g-s));s+=x*Math.min(1,t*14);let h=Math.cos(s),d=Math.sin(s),v={x:m("x")-a.up.x*.1*p,y:m("y")-.045,z:m("z")-a.up.z*.1*p,yaw:s},y=Math.floor(this.b),_=this.b-y,M=Math.min(1,this.t*8),w=(S,b)=>{S.rotation.z+=(b-S.rotation.z)*M};for(let S of[0,1]){let b=(y%2+2)%2===S,E=l(y+1);if(b){let ut=l(y),wt=l(y+2),At=_*_,X=1-(1-_)*(1-_),K=wt.y>ut.y+.01,ft=wt.y<ut.y-.01,Nt=ut===wt?0:Math.abs(wt.y-ut.y)>.1&&!(ut.on&&wt.on)?.12:.07,F=K?At:ft?X:_,lt=K?X:ft?At:_;E={x:ut.x+(wt.x-ut.x)*F,y:ut.y+(wt.y-ut.y)*lt+Nt*Math.sin(Math.PI*_),z:ut.z+(wt.z-ut.z)*F}}let R=(E.x-v.x)*h-(E.z-v.z)*d-.05,I=v.y+.9-E.y-sM,[L,N,P]=T0(R,I,iM,nM);w(i.hips[S],L+N),w(i.knees[S],-P),i.ankles&&w(i.ankles[S],-(L+N-P));let k=.3+.1*Math.sin(Math.PI*this.b+S*Math.PI),H=Math.hypot(a.b.x-a.a.x,a.b.z-a.a.z),U=Zs(((v.x-a.a.x)*a.up.x+(v.z-a.a.z)*a.up.z+k)/H,0,1),Q=1.375+v.y-(a.a.y+(a.b.y-a.a.y)*U+jr.rope-jr.sag*4*U*(1-U)),V=jr.width/2+.03-.2,[j,tt,$]=T0(k,Math.hypot(Math.max(.05,Q),V),rM,oM),ot=Math.sin(Math.PI*this.b+S*Math.PI)*.35;w(i.shoulders[S],(j-tt)*p-ot*(1-p)),w(i.elbows[S],$*p+.35*(1-p)),i.shoulders[S].rotation.x=-(S?-1:1)*Math.atan2(V,Math.max(.05,Q))*p}return v}};var Rs={lowerHead:34,topY:30.6,topLen:5.3,topW:7.1,rLower:[.5,.4],topmastHeel:29.6,topmastHead:50.4,crossY:47,crossW:4.6,rTop:[.33,.22],tgHeel:46.4,tgHead:58.4,poleHead:63.4,rTg:[.19,.08],yards:[{name:"course",ySet:27.5,yLow:27.5,r:.33,head:"lowerHead"},{name:"topsail",ySet:45.4,yLow:35,r:.25,head:"topmastHead"},{name:"topgallant",ySet:57.1,yLow:52.2,r:.16,head:"tgHead"},{name:"royal",ySet:62.2,yLow:58.9,r:.11,head:"poleHead"}]};function js(n){let t=ei[n],e=t.scale,i=ct("upper",t.x),s=h=>i+(h-5.76)*e,r={topLen:Rs.topLen*e,topW:Rs.topW*e,crossW:Rs.crossW*e};for(let h of["lowerHead","topY","topmastHeel","topmastHead","crossY","tgHeel","tgHead","poleHead"])r[h]=s(Rs[h]);let o=.75+.25*e,[a,l]=Rs.rLower.map(h=>h*o),[c,u]=Rs.rTop.map(h=>h*o),[f,m]=Rs.rTg.map(h=>h*o),p=l+c+.05,g=p+u+f+.03,x=Rs.yards.map(h=>{let d=h.r*o,v=h.name==="course"?l+d+.1:h.name==="topsail"?p+u+d+.05:g+d+.18;return{name:h.name,L:h0[n][h.name],r:d,ySet:s(h.ySet),yLow:s(h.yLow),off:v,head:h.head}});return{name:n,x:t.x,scale:e,rake:t.rake,d0:i,h:r,rl0:a,rl1:l,rt0:c,rt1:u,rg0:f,rg1:m,dTop:p,dTg:g,yards:x}}var io={x:21.2,steeve:30,spritL:19.66,spritR:.2},A0=13.9,R0=22.25;var yi=["hold","orlop","lower","middle","upper","qd","poop"],Th=xe-4.6,aM=n=>n==="qd"||n==="poop"||n==="hold"?[]:n==="orlop"?pi.filter(t=>t.x>-14&&t.x<15):pi,Ze=(n,t,e,i,s=0,r="")=>({cx:n,cz:t,hx:e,hz:i,c:Math.cos(s),s:Math.sin(s),tag:r});function lM(n,t){let i=(Mt(n+.05,t)-Mt(n-.05,t))/.1,s=Math.hypot(i,1);return{x:-i/s,z:1/s}}function Ua(n,t,e=null){let i=n.tier,s=lM(n.x,n.y),r=s.x,o=s.z*t,a=(e??0)*1.6-.9-i.len-.42,l=Math.min((e??1)*1.6-.9,0),c=(a+l)/2;return{...Ze(n.x+r*c,t*Mt(n.x,n.y)+o*c,(l-a)/2,i.carronade?.42:Math.min(.62,i.bore*1.62*1.09+i.bore*1.75+.02),Math.atan2(o,r),"gun"),gun:!0}}var uf=null;function Eh(){if(uf)return uf;let n=Object.fromEntries(yi.map(o=>[o,{fixed:[],walls:[],keep:[]}])),t=o=>o.deck==="qd"?"qd":o.deck;for(let o of yi)for(let a of aM(o))n[o].fixed.push(Ze(a.x,0,a.w/2+.2,a.d/2+.2,0,a.name));for(let o of fi())for(let a of[1,-1])n[t(o.tier)].fixed.push(Ua(o,a));for(let[o,a]of Object.entries(ei)){let l=js(o).rl0+.04;for(let c of yi)!(c==="poop"&&a.x>xe)&&!(c==="hold"&&o==="mizzen")&&n[c].fixed.push(Ze(a.x,0,l,l,0,`${o} mast`))}for(let o of["orlop","lower","middle"])for(let a=-20;a<20;a+=2.5)pi.some(l=>Math.abs(a-l.x)<l.w/2+.3)||o==="orlop"&&(a<-14||a>15)||Object.values(ei).some(l=>Math.abs(a-l.x)<.75)||n[o].fixed.push(Ze(a,0,.11,.11,0,"pillar"));let e={middle:[.92,.7],lower:[.79,.61]};for(let[o,[a,l]]of Object.entries(e))n[o].fixed.push(Ze(-6.4,0,a*.93,a*.93,0,"capstan"),Ze(3.7,0,l*.93,l*.93,0,"capstan"));let i=n.qd.fixed;i.push(Ze(xe-1,0,.98,.68,0,"wheel"),Ze(xe+1,0,.32,.68,0,"binnacle"),Ze(-8.8,0,1.35,1.05,0,"skylight"),Ze(ji+.8,0,.55,.55,0,"belfry"),Ze(20.3,1.6,.36,.36,0,"chimney"),Ze(ei.main.x,0,1.12,1.12,0,"fife rail"),Ze(ei.fore.x,0,1.12,1.12,0,"fife rail"));for(let o of[1,-1])i.push(Ze(21.2,0,1.6,.5,0,"bowsprit heel"));for(let o of Ri.decks)for(let a of[1,-1]){let{x:l,w:c}=Ri.door,u=Mt(l,ct(o,l)+.9)-ii;n[o].keep.push(Ze(l,a*(u-.55),c/2,.55,0,"gallery door"));for(let f of[1,-1])n[o].fixed.push(Ze(l+f*(c/2+.02),a*(u-.2),.02,.2,0,"gallery door"))}for(let{lo:o,hi:a,a:l,b:c,foot:u,top:f}of eo()){let m=l.x===c.x;n[o].fixed.push(Ze((l.x+c.x)/2,(l.z+c.z)/2,Math.abs(c.x-l.x)/2+(m?.47:.05),Math.abs(c.z-l.z)/2+(m?.05:.47),0,"ladder")),n[o].keep.push(Ze(u.x,u.z,.5,.5,0,"ladder foot")),n[a].keep.push(Ze(f.x,f.z,.5,.5,0,"ladder head"))}let s=(o,a,l,c)=>{let u=Math.hypot(l.x-a.x,l.z-a.z);if(u<.05)return;let f=(l.x-a.x)/u,m=(l.z-a.z)/u,p=Math.atan2(m,f),g=(x,h)=>{h-x>.05&&n[o].walls.push({...Ze(a.x+f*(x+h)/2,a.z+m*(x+h)/2,(h-x)/2,.06,p,"bulkhead"),wall:!0})};c==null?g(0,u):(g(0,c-bh),g(c+bh,u),n[o].keep.push({...Ze(a.x+f*c,a.z+m*c,bh,.75,p,"doorway"),wall:!0}))};for(let o of Mh())s(o.deck,o.a,o.b,o.door);let r=Mt(Th,ct("qd",Th)+1)-ii;return s("qd",{x:Th,z:-r},{x:Th,z:r},r),uf=n}function $s(n,t,e=0){let i=t.cx-n.cx,s=t.cz-n.cz;for(let r of[n,t])for(let[o,a]of[[r.c,r.s],[-r.s,r.c]]){let l=n.hx*Math.abs(n.c*o+n.s*a)+n.hz*Math.abs(-n.s*o+n.c*a),c=t.hx*Math.abs(t.c*o+t.s*a)+t.hz*Math.abs(-t.s*o+t.c*a);if(Math.abs(i*o+s*a)>l+c-e)return!1}return!0}var df=.9,ff=1.6,cM=1.2,hM=new A(0,1,0),ka=class{constructor(t,e){this.ship=e,this.list=[];let i=(o,a)=>o==="hold"?Pi:ct(o,a),s=o=>["hold","orlop","lower"].includes(o),r=(o,a,l,c,u,f,m,p={})=>{let x=(i(o,l+u*.4)-i(o,l))/.4;this.list.push({level:o,model:a,hinge:new A(l,i(o,l)+(p.lift??0),c),u:new A(u,x,f),n:new A(-f,0,u),mid:m,turn:0,to:0,idle:0,...p})};for(let o of[...Mh(),{deck:"qd",a:{x:xe-4.6,z:-3},b:{x:xe-4.6,z:3},door:3,stays:!0}]){if(o.door==null)continue;let a=Math.hypot(o.b.x-o.a.x,o.b.z-o.a.z),l=(o.b.x-o.a.x)/a,c=(o.b.z-o.a.z)/a,u=m=>({x:o.a.x+l*m,z:o.a.z+c*m}),f=u(o.door-df/2);r(o.deck,s(o.deck)?"door_rough":"door_fine",f.x,f.z,l,c,u(o.door),{stays:o.stays||o.deck==="orlop"||o.deck==="hold"})}for(let o of Ri.decks)for(let a of[1,-1])for(let l of[1,-1]){let{x:c,w:u,lo:f}=Ri.door,m=c-l*(u/2-.005),p=Mt(m,ct(o,m)+.9)-ii-.02;r(o,"door_leaf",m,a*p,l,0,{x:c,z:a*p},{lift:f+.015,stays:!0,only:-a*l})}this.meshes=[];for(let o of yi)for(let a of["door_fine","door_rough","door_leaf"])for(let l of[!1,!0]){let c=this.list.filter(f=>f.level===o&&f.model===a&&!!f.stays===l);if(!c.length||!t.levels[o])continue;let u=mi(a,c.map(()=>new ht),{cull:!1});t.levels[o].add(u),l||t.clearable.push(u),c.forEach((f,m)=>{f.mesh=u,f.i=m,this.hang(f)}),this.meshes.push(u)}this.version=-1}hang(t){let e=new ht().makeBasis(t.u,hM,t.n).setPosition(t.hinge);t.mesh.setMatrixAt(t.i,e.multiply(new ht().makeRotationY(-t.turn))),t.mesh.instanceMatrix.needsUpdate=!0}room(t,e){let i=t.model==="door_leaf"?.4:df,s=this.ship.walkMap.shapes?.[t.level]??[];for(let r=.35;r<=ff;r+=.1)for(let o of[.5,.8,1]){let a=Math.cos(r)*i*o,l=Math.sin(r)*i*o*e,c=t.hinge.x+t.u.x*a+t.n.x*l,u=t.hinge.z+t.u.z*a+t.n.z*l;if(s.some(f=>{if(f.wall||/door/.test(f.tag))return!1;let m=c-f.cx,p=u-f.cz;return Math.abs(m*f.c+p*f.s)<f.hx&&Math.abs(-m*f.s+p*f.c)<f.hz}))return r-.15}return ff}measure(t){if(t.only){t.free={[t.only]:ff};return}let e=()=>({1:this.room(t,1),"-1":this.room(t,-1)}),i=o=>Math.max(o[1],o[-1]),s=()=>{t.hinge.addScaledVector(t.u,df),t.u.negate(),t.n.negate()};if(t.free=e(),i(t.free)>1.1)return;s();let r=e();i(r)>i(t.free)?(t.free=r,t.turn=t.to=0,this.hang(t)):s()}update(t,e,i=!1){let s=this.ship.walkMap;if(s.version!==this.version){this.version=s.version;for(let r of this.list)this.measure(r)}for(let r of this.list){let o=null,a=1;for(let u of e){if(u.level!==r.level)continue;let f=u.x-r.mid.x,m=u.z-r.mid.z,p=f*r.n.x+m*r.n.z;if(Math.abs(p)<cM&&Math.abs(f*r.u.x+m*r.u.z)<.75){o=u,a=p>0?1:-1;break}}if(o||i){if(r.idle=0,!r.to){let u=r.only??(r.free[-a]>1.1||r.free[-a]>=r.free[a]?-a:a);r.to=u*r.free[u]}}else r.to&&(r.idle+=t)>.6&&(r.to=0);if(r.turn===r.to)continue;let l=t*3.4,c=r.to-r.turn;r.turn=Math.abs(c)<=l*.2?r.to:r.turn+Math.sign(c)*Math.min(Math.abs(c),l*Math.min(1,.2+Math.abs(c))),this.hang(r)}}static under(t){for(let e of yi){let i=t.y-Bi(e,t.x,t.z);if(i>.4&&i<2)return{level:e,x:t.x,z:t.z}}return null}};var C0={type:"change"},mf={type:"start"},I0={type:"end"},Ah=new $n,P0=new Xi,uM=Math.cos(70*de.DEG2RAD),ci=new A,Hi=2*Math.PI,Me={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},pf=1e-6,Rh=class extends aa{constructor(t,e=null){super(t,e),this.state=Me.NONE,this.target=new A,this.cursor=new A,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:vs.ROTATE,MIDDLE:vs.DOLLY,RIGHT:vs.PAN},this.touches={ONE:_s.ROTATE,TWO:_s.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new A,this._lastQuaternion=new Ve,this._lastTargetPosition=new A,this._quat=new Ve().setFromUnitVectors(t.up,new A(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new xs,this._sphericalDelta=new xs,this._scale=1,this._panOffset=new A,this._rotateStart=new rt,this._rotateEnd=new rt,this._rotateDelta=new rt,this._panStart=new rt,this._panEnd=new rt,this._panDelta=new rt,this._dollyStart=new rt,this._dollyEnd=new rt,this._dollyDelta=new rt,this._dollyDirection=new A,this._mouse=new rt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=fM.bind(this),this._onPointerDown=dM.bind(this),this._onPointerUp=pM.bind(this),this._onContextMenu=bM.bind(this),this._onMouseWheel=xM.bind(this),this._onKeyDown=vM.bind(this),this._onTouchStart=_M.bind(this),this._onTouchMove=yM.bind(this),this._onMouseDown=mM.bind(this),this._onMouseMove=gM.bind(this),this._interceptControlDown=MM.bind(this),this._interceptControlUp=wM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Me.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let t=this.domElement.getRootNode();t.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),t.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(C0),this.update(),this.state=Me.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;ci.copy(e).sub(this.target),ci.applyQuaternion(this._quat),this._spherical.setFromVector3(ci),this.autoRotate&&this.state===Me.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Hi:i>Math.PI&&(i-=Hi),s<-Math.PI?s+=Hi:s>Math.PI&&(s-=Hi),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(ci.setFromSpherical(this._spherical),ci.applyQuaternion(this._quatInverse),e.copy(this.target).add(ci),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=ci.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new A(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new A(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=ci.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ah.origin.copy(this.object.position),Ah.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ah.direction))<uM?this.object.lookAt(this.target):(P0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ah.intersectPlane(P0,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>pf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>pf||this._lastTargetPosition.distanceToSquared(this.target)>pf?(this.dispatchEvent(C0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Hi/60*this.autoRotateSpeed*t:Hi/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){ci.setFromMatrixColumn(e,0),ci.multiplyScalar(-t),this._panOffset.add(ci)}_panUp(t,e){this.screenSpacePanning===!0?ci.setFromMatrixColumn(e,1):(ci.setFromMatrixColumn(e,0),ci.crossVectors(this.object.up,ci)),ci.multiplyScalar(t),this._panOffset.add(ci)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;ci.copy(s).sub(this.target);let r=ci.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Hi*this._rotateDelta.x/e.clientHeight),this._rotateUp(Hi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Hi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Hi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Hi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Hi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Hi*this._rotateDelta.x/e.clientHeight),this._rotateUp(Hi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new rt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function dM(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function fM(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function pM(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(I0),this.state=Me.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function mM(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case vs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Me.DOLLY;break;case vs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Me.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Me.ROTATE}break;case vs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Me.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Me.PAN}break;default:this.state=Me.NONE}this.state!==Me.NONE&&this.dispatchEvent(mf)}function gM(n){switch(this.state){case Me.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Me.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Me.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function xM(n){this.enabled===!1||this.enableZoom===!1||this.state!==Me.NONE||(n.preventDefault(),this.dispatchEvent(mf),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(I0))}function vM(n){this.enabled!==!1&&this._handleKeyDown(n)}function _M(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case _s.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Me.TOUCH_ROTATE;break;case _s.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Me.TOUCH_PAN;break;default:this.state=Me.NONE}break;case 2:switch(this.touches.TWO){case _s.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Me.TOUCH_DOLLY_PAN;break;case _s.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Me.TOUCH_DOLLY_ROTATE;break;default:this.state=Me.NONE}break;default:this.state=Me.NONE}this.state!==Me.NONE&&this.dispatchEvent(mf)}function yM(n){switch(this._trackPointer(n),this.state){case Me.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Me.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Me.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Me.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Me.NONE}}function bM(n){this.enabled!==!1&&n.preventDefault()}function MM(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function wM(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var no=class n extends Bt{constructor(){let t=n.SkyShader,e=new he({name:t.name,uniforms:ti.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:Ye,depthWrite:!1});super(new Fi(1,1,1),e),this.isSky=!0}};no.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new A},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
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

		}`};var L0={day:{elev:28,az:215,color:"#ffe9c8",intensity:3.6,hemi:["#e6e2d6","#4a4238",.55],exposure:.6,fog:"#b9c8d2",env:.4,sky:[2.2,2.2,.003,.82],night:0,light:1},dusk:{elev:2.5,az:255,color:"#ffb27a",intensity:1.9,hemi:["#e0b8a0","#302830",.32],exposure:.62,fog:"#b98f7a",env:.55,sky:[6,2.8,.006,.9],night:.5,light:.6},night:{elev:-14,az:255,moon:{elev:34,az:140},color:"#b4c6ff",intensity:1,hemi:["#3a4c78","#06080e",.7],exposure:1.25,fog:"#0d1526",env:.45,sky:[1.2,.4,.002,.8],night:1,light:.16}};function SM(){let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,20,64,64,64);e.addColorStop(0,"rgba(255,250,235,1)"),e.addColorStop(.5,"rgba(255,250,235,1)"),e.addColorStop(.56,"rgba(200,210,255,0.35)"),e.addColorStop(1,"rgba(200,210,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),t.fillStyle="rgba(160,160,150,0.35)";for(let[s,r,o]of[[52,50,8],[74,60,6],[60,78,9],[80,44,4]])t.beginPath(),t.arc(s,r,o,0,Math.PI*2),t.fill();let i=new vi(n);return i.colorSpace=Xe,i}function D0(n,t){let e=n.material;return Object.assign(e.uniforms,t),e.fragmentShader=e.fragmentShader.replace("uniform float time;","uniform float time; uniform float uGrey, uFlash; uniform vec3 uAir;").replace("gl_FragColor = vec4( texColor, 1.0 );",`float up = max(direction.y, 0.0);
			float mottled = 1.0 + (0.22 * fbm(direction.xz / (up + 0.18) * 1.3 + time * 0.004, 0.0) - 0.1) * smoothstep(0.02, 0.35, up);
			texColor = mix(texColor, uAir * mottled, uGrey);
			gl_FragColor = vec4(texColor + vec3(0.75, 0.8, 1.0) * uFlash * (0.4 + 0.6 * up), 1.0);`),n}var Ch=class{constructor(t,e){this.renderer=t,this.scene=e,this.air={uGrey:{value:0},uFlash:{value:0},uAir:{value:new bt}},this.wx={cover:.4,thick:.4,grey:0,sun:1,sky:1,far:3800,rain:0},this.sky=D0(new no,this.air),this.sky.scale.setScalar(8e3),this.sky.userData.noAO=!0,e.add(this.sky),this.pmrem=new Es(t),this.envScene=new xn,this.envSky=D0(new no,this.air),this.envSky.scale.setScalar(1e3),this.envScene.add(this.envSky),this.sun=new gs("#fff1dc",3.2),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(4096,4096);let i=this.sun.shadow.camera;i.left=-60,i.right=60,i.top=60,i.bottom=-60,i.near=10,i.far=400,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.04,e.add(this.sun,this.sun.target),this.hemi=new ta("#cfe0f0","#30404a",.5),e.add(this.hemi),e.fog=new ko("#b9c8d2",400,3800);let s=1800,r=new Float32Array(s*3);for(let a=0;a<s;a++){let l=Math.random(),c=Math.random()*.95+.05,u=l*Math.PI*2,f=Math.acos(1-c);r[a*3]=Math.sin(f)*Math.cos(u)*3e3,r[a*3+1]=Math.cos(f)*3e3,r[a*3+2]=Math.sin(f)*Math.sin(u)*3e3}let o=new Zt;o.setAttribute("position",new te(r,3)),this.stars=new Vo(o,new Nr({color:"#dfe6ff",size:1.6,sizeAttenuation:!1,fog:!1,transparent:!0,depthWrite:!1})),this.stars.renderOrder=-1,e.add(this.stars),this.moon=new Bo(new Lr({map:SM(),fog:!1,depthWrite:!1})),this.moon.scale.setScalar(150),this.moon.userData.noAO=!0,e.add(this.moon),this.nightMaterials=[],this.name=null}dir(t,e){return new A().setFromSphericalCoords(1,de.degToRad(90-t),de.degToRad(e))}setAir(t){this.wx=t;let e=this.T;if(!e)return;this.sun.intensity=e.intensity*t.sun,this.hemi.intensity=e.hemi[2]*t.sky;let i=this.air.uAir.value.set(e.moon?"#10151f":e.night?"#6d6468":"#a9b2b8").multiplyScalar((e.night?1:1.75)*(1-.3*t.rain));this.scene.fog.color.set(e.fog).lerp(i,Math.min(1,t.grey*1.1)),this.scene.environmentIntensity=e.env*(1+.8*t.grey),this.scene.fog.near=Math.min(400,t.far*.08),this.scene.fog.far=t.far,this.air.uGrey.value=t.grey;for(let s of[this.sky,this.envSky])s.material.uniforms.cloudCoverage.value=t.cover,s.material.uniforms.cloudDensity.value=t.thick;this.stars.material.opacity=Math.max(0,1-t.grey*1.3)*(1-.5*Math.max(0,t.cover-.4)),this.moon.material.opacity=Math.max(.08,1-t.grey)*(t.far<1e3?.4:1),this.sea&&this.sea.setLight(this.sun,e.moon?.12:1)}setFlash(t){this.air.uFlash.value=t*.8,this.T&&(this.hemi.intensity=this.T.hemi[2]*this.wx.sky+t*3)}relight(){let t=this.air.uFlash.value;this.air.uFlash.value=0,this.envRT?.dispose(),this.envRT=this.pmrem.fromScene(this.envScene,0,.1,2e3),this.air.uFlash.value=t,this.scene.environment=this.envRT.texture,this.sea&&(this.sea.mesh.material.envMap=this.envRT.texture)}setTime(t,e,i){let s={...L0[t]||L0.day,...i&&t==="day"?i:{}};this.name=t,this.night=s.night;let r=this.dir(s.elev,s.az);for(let a of[this.sky,this.envSky]){let l=a.material.uniforms;[l.turbidity.value,l.rayleigh.value,l.mieCoefficient.value,l.mieDirectionalG.value]=s.sky,l.sunPosition.value.copy(r)}let o=s.moon?this.dir(s.moon.elev,s.moon.az):r;this.sun.position.copy(o).multiplyScalar(150),this.sun.color.set(s.color),this.T=s,this.hemi.color.set(s.hemi[0]),this.hemi.groundColor.set(s.hemi[1]),this.renderer.toneMappingExposure=s.exposure,this.sea=e??this.sea,this.setAir(this.wx),this.stars.visible=this.moon.visible=!!s.moon,s.moon&&this.moon.position.copy(o).multiplyScalar(2900),this.relight(),e&&(e.mesh.material.envMapIntensity=s.moon?.07:.4,e.mesh.material.roughness=s.moon?.32:.14);for(let[a,l,c]of this.nightMaterials)a.emissiveIntensity=l+(c-l)*s.night;return this.light=s.light,s}},Ph=class{constructor(t,e,i=8){this.ship=t,this.lanterns=e,this.lights=[];for(let s=0;s<i;s++){let r=new Kn("#ffb35c",0,14,1.4);t.body.add(r),this.lights.push(r)}this.timer=0}update(t,e,i,s=1/0,r=0,o=!1,a=0){if(this.timer-=t,this.timer<=0){this.timer=.3;let c=this.lanterns.filter(u=>(!o||u.p.y>ct("qd",u.p.x)+1)&&u.p.y<s+Pe(u.p.x)+.3&&(r<.5||Math.abs(u.p.y-e.y)<1.5)).map(u=>({l:u,d:u.p.distanceToSquared(e)})).sort((u,f)=>u.d-f.d);this.lights.forEach((u,f)=>{let m=c[f];m&&u.position.copy(m.l.p).add(new A(0,-.3,0)),u.userData.on=!!m})}let l=16*i*(1-r)*(1-.6*a)+(5-2.9*i)*r*(1-.7*(this.day??0));for(let c of this.lights)c.intensity=c.userData.on?l:0}};var EM={hold:Jt.orlop,orlop:Jt.lower,lower:Jt.middle,middle:Jt.upper,upper:Jt.qd,qd:Jt.poop},Ih=.15,wn={uRoomK:{value:0},uRoomLo:{value:new A},uRoomHi:{value:new A},uRoomDeck:{value:new rt},uRoomSide:{value:new rt},uRoomLit:{value:0},uRoomDither:{value:0}},so={value:new be(0,1,0,0)},xf={value:new be(0,1,0,0)},Dh=`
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
}`,gf=(n,t)=>{let e=n==="hold"?Pi:ct(n,t);return Math.min(Mt(t,e+.5),Mt(t,e+1.7))-ii};function Lh(n,t,e,i,s){let r=n==="hold"?Pi+1:ct(n,0)+1;t=Math.max(t,li(r)+.3)+Ih,e=Math.min(e,Ci(r)-.5)-Ih;let o=(t+e)/2,a=n==="hold",l=a?0:(Pe(e)-Pe(t))/(e-t),c=a?Pi:ct(n,o)-l*o,u=gf(n,t),f=gf(n,e),m=(f-u)/(e-t),p=Math.max(u,f,gf(n,o)),g=n==="poop"?2.1:EM[n]-.52+Pe(o)-(c+l*o);return{level:n,lit:1,deck:new rt(c,l),side:new rt(u-m*t-.05,m),lo:new A(t,-.02,Math.max(i+Ih,-p)),hi:new A(e,g,Math.min(s-Ih,p))}}function Nh(n){let{x0:t,x1:e,z0:i,z1:s}=n;if(n.out){let r=Lh(n.deck,t-.6,e+.4,-9,9),o=u=>Mt(u,ct(n.deck,u)+1),a=(t+e)/2,l=(o(e)-o(t))/(e-t),c=[o(t-.6)-.05,o(a)+Ri.out+.1];return r.lo.z=n.out>0?c[0]:-c[1],r.hi.z=n.out>0?c[1]:-c[0],r.side.set(o(a)-l*a+Ri.out*.72,l),r}if(!n.walls){let r=(t+e)/2,o=(i+s)/2,a=Math.max(3.5,(e-t)/2),l=Math.max(3.5,(s-i)/2);t=r-a,e=r+a,i=o-l,s=o+l}return Lh(n.deck,t,e,i,s)}var k0=9.81,_f=[[1,.35,64,.55,.5],[.75,-.65,37,.32,.55],[.25,1,19,.16,.6],[-.55,.8,11,.08,.6],[.9,-.2,7,.045,.5]],Fh=_f.length;_f.push([1,0,130,1,0]);var cn=_f.map(([n,t,e,i,s],r)=>{let o=Math.hypot(n,t),a=2*Math.PI/e;return{dx:n/o,dz:t/o,k:a,A:i,Q:r<Fh?s/(a*i*Fh):.5,c:Math.sqrt(k0/a)}}),TM=50,AM=13,RM=9.5,N0=.16,Uh=n=>Math.abs(n)<.001?1:Math.sin(n)/n,U0=n=>Math.abs(n)<.01?1:3*(Math.sin(n)-n*Math.cos(n))/(n*n*n),Ks=64,zh=-30,F0=30,kh=[-1.2,0,1.2],vf=kh.map(n=>Array.from({length:Ks},(t,e)=>Mt(zh+e/(Ks-1)*(F0-zh),n))),yf=`
uniform mat4 uShipInv; uniform float uHB0[${Ks}], uHB1[${Ks}], uHB2[${Ks}];
${Dh}
bool insideHull(vec3 world) {
  vec3 lp = (uShipInv * vec4(world, 1.0)).xyz;
  if (roomCut(lp, 0.0) == 1) return true; // water before a room opened below the waterline
  float fx = (lp.x - (${zh.toFixed(1)})) / ${(F0-zh).toFixed(1)} * ${(Ks-1).toFixed(1)};
  if (fx <= 0.0 || fx >= ${(Ks-1).toFixed(1)}) return false;
  int i = int(floor(fx)); float f = fract(fx);
  float a = mix(uHB0[i], uHB0[i + 1], f), b = mix(uHB1[i], uHB1[i + 1], f), c = mix(uHB2[i], uHB2[i + 1], f);
  float t = clamp((lp.y - (${kh[0].toFixed(1)})) / ${(kh[2]-kh[0]).toFixed(1)}, 0.0, 1.0);
  float hb = t < 0.5 ? mix(a, b, t * 2.0) : mix(b, c, t * 2.0 - 1.0);
  return abs(lp.z) < hb - 0.04;
}`;function CM(){return{uShipInv:{value:new ht},...wn,uRoomEye:so,uHB0:{value:vf[0]},uHB1:{value:vf[1]},uHB2:{value:vf[2]}}}var ro=cn.length,z0=`
uniform vec2 uWaveDir[${ro}]; uniform float uWaveAmp[${ro}], uWavePhase[${ro}];
float seaHeight(vec2 q) {
  float y = 0.0;
${cn.map((n,t)=>`  y += uWaveAmp[${t}] * sin(${n.k.toFixed(5)} * dot(uWaveDir[${t}], q) - uWavePhase[${t}]);`).join(`
`)}
  return y;
}`;function PM(){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,256,256);let i=5,s=()=>(i=i*16807%2147483647,i/2147483647);for(let o=0;o<700;o++){let a=s()*256,l=s()*256,c=2+s()*14,u=.15+s()*.35;for(let[f,m]of[[0,0],[256,0],[-256,0],[0,256],[0,-256]]){let p=e.createRadialGradient(a+f,l+m,0,a+f,l+m,c);p.addColorStop(0,`rgba(255,255,255,${u})`),p.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=p,e.fillRect(a+f-c,l+m-c,c*2,c*2)}}let r=new vi(t);return r.wrapS=r.wrapT=si,r}function IM(n){let t=11,e=()=>(t=t*16807%2147483647,t/2147483647);return Array.from({length:n},(i,s)=>{let r=13*Math.pow(.04230769230769231,(s+e()*.6)/n),o=2*Math.PI/r;return{off:(e()-.5)*2*(.55+.6*s/n),k:o,w:Math.sqrt(k0*o),ph:e()*6.28}})}var Oh=class{constructor(t,e=!1){this.chop=IM(e?9:18);let i=this.chop.length;this.time=0,this.offset=new rt;let s=420,r=4e3,o=new Float32Array(s*s*3),a=new Float32Array(s*s*2),l=d=>Math.sign(d)*Math.pow(Math.abs(d),2.6)*r;for(let d=0;d<s;d++)for(let v=0;v<s;v++){let y=d*s+v,_=l(v/(s-1)*2-1),M=l(d/(s-1)*2-1);o[y*3]=_,o[y*3+1]=0,o[y*3+2]=M,a[y*2]=_/70,a[y*2+1]=M/70}let c=new Uint32Array((s-1)*(s-1)*6),u=0;for(let d=0;d<s-1;d++)for(let v=0;v<s-1;v++){let y=d*s+v,_=y+1,M=y+s,w=M+1;c[u++]=y,c[u++]=M,c[u++]=_,c[u++]=_,c[u++]=M,c[u++]=w}let f=new Zt;f.setAttribute("position",new te(o,3)),f.setAttribute("uv",new te(a,2)),f.setAttribute("normal",new te(new Float32Array(s*s*3).fill(0).map((d,v)=>v%3===1?1:0),3)),f.setIndex(new te(c,1)),f.boundingSphere=new nn(new A,r*1.5);let m=M0(),p=new Ce({color:"#062a3a",roughness:.14,metalness:0,envMap:t,envMapIntensity:.4,normalMap:m,normalScale:new rt(.09,.09)});this.uniforms={uTime:{value:0},uOffset:{value:this.offset},uWaveDir:{value:cn.map(d=>new rt(d.dx,d.dz))},uWaveAmp:{value:cn.map(d=>d.A)},uWavePhase:{value:cn.map(()=>0)},uPinch:{value:1},uCaps:{value:0},uFoamTex:{value:PM()},uLight:{value:1},uChop:{value:this.chop.map(()=>new be)},uSlope:{value:.03},uRain:{value:0},uWindTo:{value:new rt(1,0)},uSunDir:{value:new A(0,1,0)},uSunCol:{value:new bt},...CM()};let g=this.uniforms,x=cn.map((d,v)=>`wave(p, uWaveDir[${v}], ${d.k.toFixed(5)}, uWaveAmp[${v}], ${d.Q.toFixed(5)} * uPinch, uWavePhase[${v}], disp, tx, tz);`).join(`
`);p.defines={...p.defines,SKY_BLUE:1},p.onBeforeCompile=d=>{Object.assign(d.uniforms,g),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
uniform vec2 uWaveDir[${ro}]; uniform float uWaveAmp[${ro}], uWavePhase[${ro}], uPinch;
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
vSeaWorld = transformed;`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying float vCrest; varying vec3 vSeaWorld; varying float vSteep;
uniform vec4 uChop[${i}]; uniform float uSlope, uRain; uniform vec2 uWindTo; uniform vec3 uSunDir, uSunCol;
uniform float uCaps, uTime, uLight; uniform vec2 uOffset; uniform sampler2D uFoamTex;
${yf}`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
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
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.92) * uLight, clamp(cap * 1.4, 0.0, 0.9));`)};let h=p.onBeforeCompile;p.onBeforeCompile=(d,v)=>{h(d,v),d.fragmentShader=d.fragmentShader.replace("#include <emissivemap_fragment>",`
{ vec3 ray = normalize(vSeaWorld - cameraPosition); float into = max(0.0, dot(normalize(ray.xz + 1e-4), normalize(uSunDir.xz + 1e-4)));
  float thin = smoothstep(-0.2, 1.8, vCrest) * (0.35 + 0.65 * smoothstep(0.05, 0.4, vSteep));
  totalEmissiveRadiance += uSunCol * vec3(0.012, 0.075, 0.062) * thin * (0.3 + 0.9 * into * into) * (1.0 - smoothstep(200.0, 900.0, length(vSeaWorld.xz))) * (1.0 - clamp(cap, 0.0, 1.0)); }`),d.fragmentShader=d.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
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
  roughnessFactor = clamp(sqrt(sqrt(pow(roughnessFactor, 4.0) + 2.0 * lost * calm + 0.012 * uRain)) + 0.4 * clamp(cap, 0.0, 1.0), 0.08, 1.0); }`)},this.normalMap=m,this.mesh=new Bt(f,p),this.mesh.receiveShadow=!1,this.mesh.frustumCulled=!1,this.mesh.name="sea",this.mesh.userData.noAO=!0,this.deep=new Bt(new $i(1600,1600).rotateX(-Math.PI/2),new vn({color:"#0b2f40"})),this.deep.position.y=-14,this.deep.userData.noAO=!0,this.mesh.add(this.deep)}update(t,e){this.time=t,this.uniforms.uTime.value=t,this.offset.set(e,0),this.normalMap.offset.set((e/70+t*.004)%1,t*.003%1)}setState({windTo:t,scale:e,swellTo:i,swell:s,wind:r=5}){this.uniforms.uWindTo.value.set(Math.cos(t),Math.sin(t)),this.uniforms.uSlope.value=Math.sqrt(.003+.00512*r),this.chopTo=t;let o=this.uniforms,a=Math.atan2(cn[0].dz,cn[0].dx);cn.forEach((l,c)=>{let u=c<Fh?Math.atan2(l.dz,l.dx)+t-a:i;o.uWaveDir.value[c].set(Math.cos(u),Math.sin(u)),o.uWaveAmp.value[c]=c<Fh?l.A*e:s}),o.uPinch.value=Math.min(1,1.25/e)}advance(t,e){let i=t-(this.lastT??0),s=e-(this.lastRun??0),r=this.uniforms;this.lastT=t,this.lastRun=e;let o=r.uSlope.value*Math.sqrt(1.3/this.chop.length);this.chop.forEach((a,l)=>{let c=(this.chopTo??0)+a.off,u=Math.cos(c),f=Math.sin(c);a.ph=(a.ph+a.w*i-a.k*u*s)%(2*Math.PI),r.uChop.value[l].set(u*a.k,f*a.k,a.ph,o)}),cn.forEach((a,l)=>{r.uWavePhase.value[l]=(r.uWavePhase.value[l]+a.k*(a.c*i-r.uWaveDir.value[l].x*s))%(2*Math.PI)})}motion(t){let e=this.uniforms,i=2*Math.PI/RM,s={heave:0,pitch:0,roll:0};return cn.forEach((r,o)=>{let a=e.uWaveDir.value[o],l=e.uWaveAmp.value[o],c=e.uWavePhase.value[o],u=r.k*a.x*TM/2,f=r.k*a.y*AM/2,m=Uh(u)*Uh(f);s.heave+=-l*m*Math.sin(c),s.pitch+=l*r.k*a.x*U0(u)*Uh(f)*Math.cos(c);let p=r.k*(r.c-a.x*t),g=Math.abs(p)/i,x=1/Math.hypot(1-g*g,2*N0*g),h=Math.atan2(2*N0*g,1-g*g)*Math.sign(p);s.roll+=l*r.k*a.y*Uh(u)*U0(f)*x*Math.cos(c-h)}),s}setLight(t,e){this.uniforms.uSunDir.value.copy(t.position).normalize(),this.uniforms.uSunCol.value.copy(t.color).multiplyScalar(t.intensity*e)}setCaps(t){this.uniforms.uCaps.value=Math.max(0,Math.min(1,(t-.35)/.6))}heightAt(t,e){let i=this.uniforms,s=0;return cn.forEach((r,o)=>{let a=i.uWaveDir.value[o];s+=i.uWaveAmp.value[o]*Math.sin(r.k*(a.x*t+a.y*e)-i.uWavePhase.value[o])}),s}};var je=n=>n.toFixed(4),O0=n=>{let t=new bt(n);return`vec3(${je(t.r)}, ${je(t.g)}, ${je(t.b)})`},Bh=`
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
}`,B0=`
// Sheathing in plates 4 ft by 14 in, lapped, nailed, and turned by the sea.
void coppered(inout vec3 c, vec2 m) {
  float row = floor(m.y / 0.36), fy = fract(m.y / 0.36), u = m.x / 1.22 + 0.5 * mod(row, 2.0), col = floor(u), fx = fract(u);
  vec2 id = vec2(col, row), q = vec2(fx * 1.22, fy * 0.36); float px = length(fwidth(m)) * 0.7 + 1e-6;
  float t = hash1(id + 3.0), t2 = hash1(id + 17.0);
  vec4 g = fine(4, m + id * 0.37); float broad = mottle(m * 0.21 + 0.1), mid = mottle(vec2(m.x * 1.4, m.y * 0.35) + t * 0.3), spot = mottle(m * 2.3);
  vec3 bright = vec3(0.50, 0.215, 0.115), brown = vec3(0.215, 0.105, 0.065), green = vec3(0.17, 0.30, 0.235);
  c = mix(bright, brown, clamp(0.35 + 0.35 * t + 1.6 * (broad - 0.5) + 0.8 * (g.w - 0.5), 0.0, 1.0)) * (0.82 + 0.36 * g.z);
  float air = smoothstep(-1.0, ${je(es)}, m.y); // verdigris where air and water take turns
  float turned = smoothstep(0.52, 0.86, mid * 0.75 + spot * 0.3 + 0.16 * air + 0.10 * (t2 - 0.5));
  c = mix(c, green * (0.7 + 0.6 * spot), turned * 0.72);
  float lap = min(q.x, q.y), far = min(1.22 - q.x, 0.36 - q.y), near = smoothstep(0.05, 0.012, px);
  vec2 n = vec2(abs(mod(q.x, 0.075) - 0.0375), min(q.y, 0.36 - q.y) - 0.018), n2 = vec2(min(q.x, 1.22 - q.x) - 0.018, abs(mod(q.y, 0.072) - 0.036));
  float nail = min(length(n), length(n2)), head = smoothstep(0.008, 0.005, nail) * near;
  c *= (1.0 - 0.6 * ruled(lap, 0.0022, px)) * (1.0 - 0.25 * near * smoothstep(0.014, 0.007, nail) * (1.0 - head)) * (1.0 + 0.25 * head);
  gSlope = g.xy * 1.6; float r = 0.55 * near; gSlope.x += r * exp(-q.x * 160.0); gSlope.y += r * exp(-q.y * 160.0);
  gSlope += near * 0.05 * vec2(sin(q.x * 84.0), 0.0) * exp(-abs(n.y) * 60.0); // drawn in at the nails
  gAt = m; gMetal = mix(0.85, 0.1, turned); gRough = mix(0.42 + 0.3 * (g.w - 0.5), 0.85, turned); gFine = 0.5;
}`,Hh={hull:{pars:Bh+B0,body:`
vec2 m = vec2(vMapUv.x * ${je($r-Qn)} + ${je(Qn)}, vMapUv.y * ${je(ts-As)} + ${je(As)}); vec3 c; float sea = vDet.y;
vec3 stain = texture2D(map, vMapUv).rgb * 2.0;
if (sea < ${je(es)}) { coppered(c, vec2(m.x, sea - ${je(es)})); }
else {
  float px = length(vec2(dFdx(m.y), dFdy(m.y))) + 1e-6, y = 0.0, h = m.y + 0.006 * (mottle(vec2(m.x * 0.6, 0.2)) - 0.5);
  ${[...c0,[Jt.qd+.93,Jt.qd+1.02]].map(([n,t])=>`y += clamp((h - ${je(n)}) / px + 0.5, 0.0, 1.0) * clamp((${je(t)} - h) / px + 0.5, 0.0, 1.0);`).join(`
  `)}
  c = mix(${O0(_i.black)}, ${O0(_i.ochre)}, y);
  painted(c, m, 0.22, 1.0);
  c = c * mix(vec3(1.0), stain, 0.95) + (stain.g > 1.0 ? (stain - 1.0) * 0.05 : vec3(0.0));
  // Wind and water: weed and damp on the lowest strakes, higher in some places than others.
  float reach = sea - ${je(es)} - 0.55 * mottle(vec2(m.x * 0.35, 0.6)) + 0.35 * (mottle(m * 1.7) - 0.5), wet = smoothstep(0.45, 0.0, reach);
  c = mix(c, vec3(0.035, 0.045, 0.022) * (0.5 + mottle(m * 3.1)), 0.75 * smoothstep(0.25, -0.12, reach)); c *= 1.0 - 0.4 * wet; gRough = mix(gRough, 0.3, wet * 0.8);
}
diffuseColor.rgb = c;`},lining:{pars:Bh,body:`
vec2 m = vec2(vMapUv.x * ${je($r-Qn)}, vMapUv.y * ${je(ts-As)}); vec3 c = diffuseColor.rgb;
painted(c, m, 0.24, 0.85); gRough += 0.15; diffuseColor.rgb = c;`},transom:{pars:Bh,body:"vec3 c = diffuseColor.rgb; painted(c, vec2(vDet.z, vDet.y), 0.24, 0.6); diffuseColor.rgb = c;"},stern:{pars:Bh+B0,body:`
vec2 m = vec2(vDet.z, vDet.y); vec3 c = diffuseColor.rgb;
if (vDet.y < ${je(es)}) coppered(c, m - vec2(0.0, ${je(es)}));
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
vec2 m = vec2(vUvS.x * 2.0, vUvS.y * ${je(n.hoist||4)}); const float W = 0.6667;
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
${(n.reefs||[]).map((t,e)=>`{ float y = (1.0 - vUvS.y - ${je(t)}) * ${je(n.hoist)}, band = clamp((0.16 - abs(y)) / py + 0.5, 0.0, 1.0);
  c *= 1.0 - 0.15 * band - 0.35 * ruled(abs(abs(y) - 0.155), 0.003, py); gSlope.y -= sign(y) * 0.3 * exp(-abs(abs(y) - 0.16) * 200.0) * near;
  float cell = floor(m.x / 0.3333), hang = 0.44 + 0.16 * hash1(vec2(cell, ${je(e+2)})), x = (fract(m.x / 0.3333) - 0.5) * 0.3333 - 0.018 * sin(y * 7.0 + cell * 2.4) * smoothstep(0.0, 0.3, y);
  float cord = ruled(abs(x), 0.0085, px) * step(-0.02, y) * step(y, hang), shade = exp(-abs(x + 0.012) * 60.0) * step(0.0, y) * step(y, hang) * near;
  c *= 1.0 - 0.25 * shade; c = mix(c, vec3(0.22, 0.165, 0.10), 0.85 * cord); }`).join(`
`)}
diffuseColor.rgb = c; gFine = g.z; gAt = m; gRough = 0.93;`},shingle:{pars:"",body:`
vec2 m = vDet.xz; vec4 g = fine(6, m); vec3 c = mix(vec3(0.30, 0.27, 0.22), vec3(0.27, 0.28, 0.29), g.w) * (0.25 + 1.5 * g.z);
c = mix(c, vec3(0.26, 0.16, 0.09) * (0.3 + 1.3 * g.z), step(0.86, g.w) * 0.7); c *= 0.6 + 0.6 * mottle(m * 0.2);
diffuseColor.rgb = c; gFine = g.z; gAt = m; gSlope = g.xy * 1.2; gRough = 0.75;`}};Hh.gallery={pars:Hh.stern.pars,body:Hh.stern.body.replace("vec2(vDet.z, vDet.y)","vec2(vDet.x, vDet.y)").replace(/vDet\.y < 3\.6 \|\| vDet\.y > 11\.2 \? 0\.8 : 0\.12/,"0.12")};var bf={uShot:{value:0}};function Ji(n,t,e={}){if(t==="rope")return LM(n);let i=Hh[t],s=n.onBeforeCompile,r=n.customProgramCacheKey();return n.onBeforeCompile=(o,a)=>{s?.call(n,o,a),o.uniforms.uDetail=kn,t==="sail"&&(o.uniforms.uShot=bf.uShot),e.plank&&(o.uniforms.uPlank={value:e.plank}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vDet; varying vec2 vUvS;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vDet = position; vUvS = uv;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vDet; varying vec2 vUvS; float gFine = 0.5, gRough = 0.8, gMetal = 0.0; vec2 gSlope = vec2(0.0), gAt = vec2(0.0);
${is}${i.pars}`).replace("#include <map_fragment>",`#include <map_fragment>
{ ${typeof i.body=="function"?i.body(e):i.body} }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = clamp(gRough, 0.05, 1.0);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor = gMetal;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal = tilted(normal, -vViewPosition, gSlope, gAt, gl_FrontFacing ? 1.0 : -1.0);`)},n.customProgramCacheKey=()=>`${r}|${t}${e.plank?"":JSON.stringify(e)}`,n}function LM(n){let t=n.onBeforeCompile,e=n.customProgramCacheKey();return n.onBeforeCompile=(i,s)=>{t?.call(n,i,s),i.uniforms.uDetail=kn,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
  normal = normalize(abs(det) * normal - sign(det) * (dFdx(h) * r1 + dFdy(h) * r2) * smoothstep(0.02, 0.003, length(dx))); }`)},n.customProgramCacheKey=()=>`${e}|rope`,n}function Vh(){let n=new Ce({color:"#1d2a33",roughness:.08,metalness:.3,emissive:"#ffb562",emissiveIntensity:0,transparent:!0,depthWrite:!1,side:Be});return n.forceSinglePass=!0,n.onBeforeCompile=t=>{t.uniforms.uDetail=kn,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vPane;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPane = uv;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vPane;
${is}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
vec2 light = floor(vPane * vec2(3.1, 3.15)); float own = hash1(light + 3.0); // each light set a little differently
normal = tilted(normal, -vViewPosition, (vec2(own, hash1(light + 9.0)) - 0.5) * 0.05 + (vec2(mottle(vPane * 0.33), mottle(vPane * 0.33 + 0.5)) - 0.5) * 0.12, vPane, gl_FrontFacing ? 1.0 : -1.0);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
if (!gl_FrontFacing) roughnessFactor = 0.4;`).replace("#include <emissivemap_fragment>",`float lamp = gl_FrontFacing ? clamp(emissive.r, 0.0, 1.0) : 0.0;
totalEmissiveRadiance *= gl_FrontFacing ? 0.8 + 0.4 * own : 0.0;`).replace("#include <opaque_fragment>",`float graze = pow(1.0 - abs(dot(normalize(vViewPosition), normal)), 4.0);
diffuseColor.a *= gl_FrontFacing ? mix(mix(0.55, 0.94, graze), 0.62, lamp) : mix(0.07, 0.45, graze);
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>"window-glass",n}function H0(){let n=new qt;n.name="hull";let t=(c,u={},f=c,m=!1)=>{let p=ze(c,u);return p.name=f,p.userData.shell=m,n.add(p),p},e=c=>new Ce(c),i=v0(),s=()=>Ji(e({map:i,roughness:1,metalness:1}),"hull");t("hull_outer_tex",{material:s()},"planking",!0),t("hull_wales_tex",{material:s()},"wales",!0),t("hull_inner_tex",{material:Ji(e({map:_0(),roughness:.85}),"lining"),shadow:!1},"innerPlanking",!0),t("hull_bulwark",{shadow:!1},"bulwark"),t("hull_ports",{shadow:!1});for(let c of["hull_trim","hull_nettings","hull_hammocks","hull_keel","hull_head","figurehead","stern_carving","gallery_carving"])t(c);t("hull_stern_tex",{material:Ji(e({map:y0(c=>Ts(c)*Ra(c)),roughness:.45}),"stern")},"stern",!0),t("hull_stern_in_tex",{material:Ji(e({color:"#cdb98c",roughness:.7}),"transom"),shadow:!1},"innerPlanking",!0);let r=Vh(),o=t("stern_glass",{material:r,shadow:!1},"stern_glass",!0);o.receiveShadow=!1,o.userData.noAO=!0,t("gallery_tex",{material:Ji(e({map:S0(),roughness:.45}),"gallery")},"quarterGalleries",!0),t("gallery_room"),t("gallery_lining",{shadow:!1});let a=t("gallery_glass",{material:r,shadow:!1},"gallery_glass",!0);a.receiveShadow=!1,a.userData.noAO=!0;let l=e({map:w0(),roughness:.45,metalness:.2});return t("fig_shield_tex",{material:l}),t("stern_shield_tex",{material:l}),n.userData.glow=[r],n}var G0=-31,Mf=62,W0=-8.6,q0=17.2,ki="255,0,0",Cs="0,255,0",V0="0,0,255",DM=[[/^(stove|coal|ash_heap)/,ki,1,.5],[/^(sty|goat|sheep|cow|coop|pig)/,ki,.6,.38],[/^(tar_barrel|rope_coil_tar|cable_|paint)/,ki,.35,.45],[/^(wash_tub|laundry|scuttlebutt|steep_tub|fish_tub|pump_|barrel_water|deck_buckets|bucket_water|mop_bucket|m_swab)/,V0,.55,.8],[/^m_scrub/,V0,.6,1.8],[/^(slush_tub|galley_table|chopping|grog_tub|barrel_open_beef)/,ki,.45,.45],[/^(barrel_open_flour|sawhorses|workbench|cooper|hewn_spar|bread_bin)/,Cs,.55,.5],[/^(surgeon_table|operating_tub)/,ki,.6,.5]];function X0(n,t){let e={};for(let i of["orlop","lower","middle","upper","qd","poop"]){let s=document.createElement("canvas");s.width=t,s.height=Math.round(t*q0/Mf);let r=s.getContext("2d"),o=t/Mf,a=gi(i.length*77+i.charCodeAt(0));r.fillStyle="#000",r.fillRect(0,0,s.width,s.height),r.setTransform(o,0,0,o,-G0*o,-W0*o),r.globalCompositeOperation="lighter",r.lineCap="round";let l=(h,d,v,y,_,M=1)=>{r.save(),r.translate(h,d),r.scale(1,M);let w=r.createRadialGradient(0,0,0,0,0,v);w.addColorStop(0,`rgba(${y},${_})`),w.addColorStop(.55,`rgba(${y},${_*.6})`),w.addColorStop(1,`rgba(${y},0)`),r.fillStyle=w,r.beginPath(),r.arc(0,0,v,0,7),r.fill(),r.restore()},c=(h,d,v,y,_)=>{for(let M=0;M<7;M++)l(h+(a()-.5)*v*1.3,d+(a()-.5)*v*1.3,v*(.35+a()*.5),y,_*.4,.6+a()*.5)},u=(h,d,v,y)=>{for(let[_,M]of[[1,.3],[.65,.35],[.35,.35]])r.strokeStyle=`rgba(${v},${y*M})`,r.lineWidth=d*_,r.lineJoin="round",r.beginPath(),h.forEach(([w,S],b)=>b?r.lineTo(w,S):r.moveTo(w,S)),r.stroke()},f=h=>{h(1),h(-1)},m=h=>Oe(h,ct(i,h)+.3),p=i==="poop"?-28:-27,g=i==="poop"?-14:26;f(h=>{let d=[],v=[];for(let y=p;y<=g;y+=.5)d.push([y,h*m(y)]),Math.abs(y)<26&&v.push([y,h*Math.min(i==="qd"&&y>1.2&&y<15.6?m(y)-1.1:2.15,m(y)-1)+Math.sin(y*.9+h)*.12]);u(d,2.4,ki,.55),u(d,.9,ki,.5),u(v,1.3,Cs,i==="orlop"?.3:.5)});for(let h of pi)["qd","poop"].includes(i)||(r.strokeStyle=`rgba(${ki},0.28)`,r.lineWidth=.3,r.strokeRect(h.x-h.w/2-.2,-h.d/2-.2,h.w+.4,h.d+.4));for(let h of eo())for(let[d,v]of[[h.lo,h.foot],[h.hi,h.top]])d===i&&h.a.x===h.b.x&&(c(v.x,v.z,.75,Cs,.55),c(v.x,v.z,.4,ki,.18));for(let h of xh)f(d=>{h.from===i&&c(h.x-Math.sign(h.run)*.5,d*h.z,.7,Cs,.6),h.to===i&&c(h.x+h.run*1.3,d*h.z,.7,Cs,.6)});for(let h of Object.values(ei))l(h.x,0,1,ki,.45);for(let h of fi())h.tier.deck===i&&f(d=>{let y=(Mt(h.x+.05,h.y)-Mt(h.x-.05,h.y))/.1,_=Math.hypot(y,1),M=-y/_,w=d/_,S=d*Mt(h.x,h.y),b=h.tier.bore*3.4;for(let E of[b,-b]){let R=I=>[h.x-M*I+-w*E,S-w*I+M*E];u([R(.7),R(h.tier.len+2)],.2,ki,.8),u([R(1),R(h.tier.len+1.7)],.09,Cs,.7)}c(h.x-M*.8,S-w*.8,.55,ki,.4)});for(let h of n.solids)if(!(h.level!==i||h.state==="battle"||/^m_|^mess_\d/.test(h.name))){r.save(),r.transform(h.c,h.s,-h.s,h.c,h.cx,h.cz);for(let[d,v]of[[.26,.12],[.14,.14],[.05,.18]])r.fillStyle=`rgba(${ki},${v})`,r.fillRect(-h.hx-d,-h.hz-d,2*(h.hx+d),2*(h.hz+d));r.restore()}for(let[h,d]of n.batches){let[v,y,_]=h.split("|");if(!(y!==i||_==="battle")){for(let[M,w,S,b]of DM)if(M.test(v))for(let{m:E}of d){let R=E.elements,I=v==="m_scrub"?.5:0;c(R[12]+R[0]*I,R[14]+R[2]*I,S,w,b)}}}for(let h=0;h<420;h++){let d=p+a()*(g-p),v=(a()*2-1)*m(d),y=a();if(y<.5)l(d,v,.08+a()*.35,ki,.2+a()*.35,.5+a());else if(y<.75)l(d,v,.02+a()*.04,ki,.9);else if(y<.9){let _=a()*7,M=.1+a()*.6;u([[d,v],[d+Math.cos(_)*M,v+Math.sin(_)*M]],.022,Cs,1.2)}else c(d,v,.4,Cs,.35)}let x=new vi(s);x.flipY=!1,x.anisotropy=8,x.colorSpace=Mn,e[i]=x}return e}function Y0(n,t){let e=n.onBeforeCompile,i=n.customProgramCacheKey();return n.onBeforeCompile=(s,r)=>{e?.call(n,s,r),s.uniforms.uWear={value:t},s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying float vTop;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vTop = normal.y;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying float vTop; uniform sampler2D uWear; vec3 gWear;`).replace("#include <roughnessmap_fragment>",`{ // broken up by the grain, so that dirt sits in the low places and wear on the high
  gWear = vTop > 0.0 ? texture2D(uWear, vec2((vDet.x + ${(-G0).toFixed(1)}) / ${Mf.toFixed(1)}, (vDet.z + ${(-W0).toFixed(1)}) / ${q0.toFixed(1)})).rgb : vec3(0.0);
  float rag = clamp(mottle(vDet.xz * 0.45) * 0.6 + mottle(vDet.xz * 1.9 + 0.3) * 0.4, 0.0, 1.0), dirt = clamp(gWear.r * (0.55 + 1.1 * (1.0 - rag)) + (0.5 - gFine) * gWear.r * 0.5, 0.0, 0.9);
  vec3 pale = dot(diffuseColor.rgb, vec3(0.35, 0.45, 0.2)) * vec3(1.42, 1.26, 1.0);
  diffuseColor.rgb = mix(diffuseColor.rgb, pale, clamp(gWear.g * (0.35 + rag) * 0.6, 0.0, 0.6));
  diffuseColor.rgb *= mix(vec3(1.0), vec3(0.3, 0.26, 0.22), dirt);
  gWear.b = smoothstep(0.25, 0.6, gWear.b * (0.6 + rag * 0.9)); diffuseColor.rgb *= mix(vec3(1.0), vec3(0.40, 0.35, 0.29), gWear.b); }
#include <roughnessmap_fragment>`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.46, gWear.b * 0.9);`)},n.customProgramCacheKey=()=>`${i}|worn`,n}var NM={hold:["ballast","hold_frame","ladders_hold"],orlop:["deck_orlop","frame_orlop","ladders_orlop","pillars_orlop"],lower:["deck_lower","frame_lower","ladders_lower","pillars_lower","tiller"],middle:["deck_middle","frame_middle","ladders_middle","pillars_middle"],upper:["deck_upper","frame_upper","ladders_upper"],qd:["deck_qd","frame_qd","ladders_qd","waist","screen_qd"],poop:["deck_poop","frame_poop","poop_rail"]},UM={orlop:.28,lower:.31,middle:.29,upper:.26,qd:.22,poop:.2};function $0(n,t){let e=new qt;e.name="interior",e.userData.levels={};let i=X0(n,t?1024:2048);e.userData.wear=i;let s=o=>Y0(Ji(new Ce({roughness:.85}),"deck",{plank:UM[o]}),i[o]),r=Ji(new Ce({roughness:1}),"shingle");for(let[o,a]of Object.entries(NM)){let l=new qt;l.name=`interior-${o}`;for(let c of a){let u=c.startsWith("deck_")?s(o):c==="ballast"?r:void 0;l.add(ze(c,{material:u,shadow:c!=="ballast"}))}e.add(l),e.userData.levels[o]=l}return e}var ae=Math.PI,st=ae/2,kM=n=>fi().filter(t=>t.tier.name===n).map(t=>t.x),FM=n=>pi.find(t=>t.name===n),Z0=n=>new bt(n),oo=["#24365e","#2c3f66","#1f2c48","#4a5a78","#6b5a48","#7a3a30","#3f5548","#8a8478"].map(Z0),wf=["#efe8d6","#d8cfb8","#9fb2c6","#b8a07a","#c98f7a","#8fa08a","#e6dcc4","#7f93ad"].map(Z0),zM=/m_(stand|arms|talk|rail|pipe|point|lookout|haul1|coil|helm|yard2|sit_drink|sit_cards|dance)$/;function j0(n){let t=h=>h[Math.floor(n.r()*h.length)],e=h=>(n.r()-.5)*2*h,i=h=>({color:t(zM.test(h)?oo:wf)}),s=(h,d,v,y,_,M="day",w={})=>n.put(h,d,v,y,_,{state:M,body:.2,quiet:!0,nudge:.7,...i(h),...w}),r=(h,d,v,y,_,M,w={})=>n.on(h,d,v,y,_,M,{minor:!1,...i(d),...w}),o=h=>{h(1),h(-1)},a=(h,d,v,y)=>{let _=kM(h);_.forEach((M,w)=>{let S=M+(_[1]-_[0])/2;o(b=>{if(S>d&&S<v){let R=b*(Oe(S,ct(h,S)+.3)-.24),I=(w*2+(b>0?0:1))%4,L=n.put(`mess_${I}`,h,S,R,b>0?ae:0,{nudge:.24});if(L){n.side("mess_shelf",h,S,b,1.28,.1);for(let N of[1,-1])for(let P of[.45,.95,1.45])if(n.r()<y){let k=t(I===1?["m_sit_cards","m_sit_drink","m_sit_talk"]:I===3?["m_sit_sew","m_sit_talk","m_sit_drink"]:["m_sit_eat","m_sit_drink","m_sit_talk","m_sit_eat"]);r(L,k,N*.62,0,P+e(.05),N>0?ae:0)}}else n.side("ditty_bags",h,S,b,1.55,.06)}let E=b*(Oe(M,ct(h,M)+.3)-3.9);(w+(b>0?0:1))%2&&n.hang("gun_tools",h,M+.95,b*(Oe(M,ct(h,M)+1.8)-2.2),0),w%3===0?n.put("match_tub",h,M+.55,E,0,{nudge:.5,solid:!0,quiet:!0}):w%3===1&&n.put("bucket_water",h,M-.4,E,n.r()*6)})})},l=h=>{for(let d of pi)o(v=>{let y=v*(d.d/2+.34);d.ladder||n.put(h==="lower"?"shot_garland":"shot_garland_12",h,d.x,y,0,{check:!0,solid:!0,quiet:!0,nudge:.2})})};a("lower",-22,7,.62),a("middle",-15,17,.34),a("upper",-12,.5,.2);for(let h of["lower","middle","upper"])l(h);for(let[h,d,v]of[[-17.5,1.5,"chest"],[-17.5,-1.5,"chest_cards"],[-15.2,1.3,"chest_green"],[-14.8,-1.4,"chest_blue"],[-10,1.7,"chest"],[-10.1,-1.8,"chest_open"],[-4.6,2.7,"chest_blue"],[-4.5,-2.7,"chest"],[4.4,2.1,"chest"],[4.2,-2.2,"chest_green"],[8.2,-2.1,"chest_cards"],[11.9,2.1,"chest"],[15.4,-1.6,"chest_blue"],[15.4,1.6,"chest_open"],[16.4,-2.4,"chest"]])n.put(v,"lower",h,d,n.r()<.5?0:ae);s("m_sit_cards","lower",-17.5,-2.15,-st,"day",{lift:-.06}),s("m_sit_drink","lower",-18.3,-1.4,0,"day",{lift:-.06}),s("m_talk","lower",-16.4,-2.1,2.4),s("m_arms","lower",-16.3,1.8,2.8);{let h=n.put("chess_table","lower",-14,.2,0,{nudge:1});n.on(h,"stool",0,0,.64,0,{minor:!1}),n.on(h,"stool",0,0,-.64,0,{minor:!1}),r(h,"m_chess_move",0,0,.63,st),r(h,"m_chess_think",0,0,-.63,-st),r(h,"m_chess_watch",-.85,0,.05,.05),r(h,"m_arms",-.8,0,1,.75)}for(let h=8.5;h<20.2;h+=2.45)for(let v=-3.3;v<=3.3;v+=.55)pi.some(y=>Math.abs(h-y.x)<y.w/2+.9&&Math.abs(v)<y.d/2+1.1)||Math.abs(v)<.3||n.hang(n.r()<.62?"m_hammock":"hammock_empty","lower",h+e(.06),v,n.r()<.5?0:ae,{minor:!1,state:"dark"});for(let h of[-13.2,-7.4,2.6,9])n.hang("shirt_line","lower",h,h%2?2.5:-2.5,e(.1),{drop:.02,state:"sun"});n.put("grog_tub","lower",-11,2.6,0),s("m_sit_drink","lower",-10.7,3.3,st,"day",{lift:-.5});let c=ei.main.x;n.put("scuttlebutt","lower",.35,-2.6,0),o(h=>{n.put("pump_case","lower",c+1.25,h*1.55),n.put("pump_case","lower",c-1.3,h*1.55),n.put("pump_winch","lower",c,h*1.95,st,{nudge:.3})}),n.put("pump_dale","lower",c+1.6,3.2,0,{quiet:!0}),n.put("bitts","lower",20.9,0),n.put("cable_coil","lower",23.8,2,1,{s:.75}),n.put("hawser_heap","lower",23.6,-1.9,0),n.put("sty","lower",25,0,0,{nudge:.8});for(let[h,d,v,y]of[["pig",24.7,.3,.4],["piglet",25.3,-.35,2],["piglet",25.55,.1,3.4],["piglet",24.5,-.4,5]])n.put(h,"lower",d,v,y,{state:"day"});n.put("hay_bale","lower",22.4,3.3,.4),n.put("bucket_water","lower",23.7,.8),s("m_carry_bucket","lower",22.6,-.9,.2);{let h=n.put("table_bare","lower",-26,0,st);r(h,"m_mid_sit",0,0,.78,st),r(h,"m_mid_sit",-.45,0,-.78,-st);for(let[d,v]of[[0,.72],[-.45,-.72],[.45,-.72],[.5,.72]])n.on(h,"stool",d,0,v,0,{minor:!1})}for(let[h,d,v,y]of[["musket_rack",-26.9,3.4,0],["cutlass_rack",-26.9,-2.4,0],["officer_trunk",-24.4,3.6,st],["chest_blue",-24.4,-3.6,st],["arms_chest",-26.7,4.6,0],["pike_rack",-24.1,1.6,0]])n.put(h,"lower",d,v,y);n.hang("cot","lower",-26.2,-4.3,0),n.fix("pistol_board","lower",-23.68,-2.2,1,-st),n.fix("coat_pegs","lower",-23.7,3.2,1.65,-st),n.put("cartridge_box","lower",-24.2,-1.5),s("m_officer","lower",-25,2.4,2.2),n.put("stove","middle",20.88,0,0,{nudge:.1,s:.88}),s("m_cook","middle",18.35,1.75,.2,"all",{nudge:.8}),s("m_basket","middle",22.9,1.9,2.8,"day"),n.put("chopping_block","middle",23.3,1.1),n.put("galley_table","middle",23.6,2.6,.1),n.put("steep_tub","middle",23.6,-1.9),n.put("coal_heap","middle",21.8,-2.7,0),n.put("firewood","middle",20.3,-2.5,0),n.hang("hams","middle",22.9,-.9,st),n.hang("pan_rail","middle",21.9,1.75,0,{drop:.1}),n.hang("herbs","middle",24.3,1.8,.4),n.put("dresser","middle",16.55,-.95,st,{nudge:.2}),n.put("store_shelves","middle",16.55,.98,st,{nudge:.3,s:.9}),n.put("barrel_open_flour","middle",25,1),n.put("barrel_open_beef","middle",24.9,-.4),n.put("sacks","middle",25.4,-2,1),n.put("barrel_water","middle",22.2,3.4),n.put("crate_cabbage","middle",25,3.2,-.6),n.put("basket_bread","middle",23,3.6),n.put("coop","middle",26.4,.9,-st),n.put("coop","middle",26.4,-.9,-st);for(let[h,d,v,y]of[["hen",25.6,.5,2.6],["hen_white",25.8,-.5,1],["cat_ginger",18.75,-1.55,0]])n.put(h,"middle",d,v,y,{state:"day"});s("m_hips","middle",17.6,2.7,-.6),s("m_carry_sack","middle",15.4,-2.6,.3),n.put("capstan_bars","middle",-6.4,2.3,0),n.put("capstan_bars","middle",3.9,-2.4,0),n.put("scuttlebutt","middle",-4.6,-1.7,0),n.put("grog_tub","middle",.2,2.4,0),s("m_marine","middle",.2,3.1,-st,"all"),s("m_talk","middle",-.7,2.5,.1),s("m_stand","middle",-1.1,3.2,.5);for(let[h,d,v]of[["chest",-10.3,1.7],["chest_cards",-10.2,-1.8],["chest_green",-13.9,1.9],["chest",12,-2.2],["chest_open",15.6,1.9],["hammock_rolls",-13.8,-2],["hammock_rolls",8.2,2.2]])n.put(h,"middle",d,v);{let h=n.put("chest","middle",8.1,-2.4,0);r(h,"m_sit_fiddle",0,-.06,.12,-st),s("m_dance","middle",7.7,-3.6,st),s("m_arms","middle",9,-3.5,1.9),s("m_sit_deck","middle",6.7,-3.4,.7)}{let h=n.put("chess_table_fine","middle",-26,1.5,0,{nudge:1.2});n.on(h,"chair",0,0,.72,ae,{minor:!1}),n.on(h,"chair",0,0,-.72,0,{minor:!1}),r(h,"m_officer_chess",0,0,.66,st),r(h,"m_officer_chess_think",0,0,-.66,-st)}let u=n.put("table_wardroom","middle",-23.6,0,0,{nudge:.3});for(let h=0;h<6;h++)o(d=>{n.on(u,h%2?"chair":"chair_red",-2.15+h*.86,0,d*.86,d>0?ae:0,{minor:!1}),(h*3+(d>0?1:0))%4===0&&r(u,t(["m_officer_sit","m_officer_write"]),-2.15+h*.86,0,d*.8,d>0?st:-st)});n.put("sideboard","middle",-17.3,-2.45,0,{nudge:.3}),n.put("bookcase","middle",-17.5,2.55,ae,{nudge:.3}),n.put("wine_cooler","middle",-20.7,2.35),n.put("floorcloth","middle",-23,0,0),n.put("floorcloth","middle",-26,0,0),n.put("locker_seat","middle",-27.7,0,st,{nudge:.4}),n.fix("painting_sea","middle",-24.3,-2.86,1.35,0),n.fix("painting_lady","middle",-21.6,-2.86,1.35,0),n.fix("barometer","middle",-23.3,2.86,1.35,ae),n.fix("sword_rack","middle",-25.6,2.86,1.5,ae),s("m_officer","middle",-19.9,-1.6,.4),n.put("dog","middle",-20.8,-2.2,.8,{state:"day"});for(let[h,d]of[[-24.5,1],[-24.6,-1],[-19.4,-1],[-16.4,-1]])n.hang("cot","middle",h,d*5,h>-20?st:0,{minor:!1}),n.put("officer_trunk","middle",h+.4,d*6.1,0,{nudge:.8}),n.put("washstand","middle",h-1.1,d*3.5,0,{nudge:1.4}),n.side("shelf_officer","middle",h,d,1.35,.12),n.fix("coat_officer","middle",h+.9,d*2.98,1.55,d>0?0:ae),n.put("commode","middle",h+1.2,d*4.4,st,{nudge:.7,quiet:!0});{let h=n.put("desk","middle",-25.9,5.9,st,{nudge:.9});r(h,"m_officer_write",0,0,.95,st),n.on(h,"chair",0,0,.95,ae,{minor:!1})}n.put("store_shelves","middle",-16.3,6,-st,{nudge:.6}),n.put("crate_bottles","middle",-16.7,4.3),n.put("barrel","middle",-19,6.2,0,{nudge:.8}),n.put("basket_apple","middle",-16.7,3.5),n.put("cheeses","middle",-17,5.2),n.put("carpet","upper",-26.1,0,st);{let h=n.put("desk_writing","upper",-26.3,0,st,{nudge:.2});n.on(h,"armchair",0,0,-.75,0,{minor:!1}),r(h,"m_nelson_write",0,0,-.68,-st)}n.put("locker_seat","upper",-28.1,2,st,{nudge:.4}),n.put("locker_seat","upper",-28.1,-2,st,{nudge:.4}),n.put("settee","upper",-26.2,-5.4,0,{nudge:.6}),n.put("globe","upper",-24.3,2.2),n.put("bookcase","upper",-23.85,-2.6,-st,{nudge:.3});{let h=n.put("table_round","upper",-25.6,4.3,0);for(let d of[.3,2.4,4.5])n.on(h,"armchair",Math.cos(d)*.95,0,Math.sin(d)*.95,-d-st,{minor:!1})}n.put("sideboard","upper",-23.95,-5,-st,{nudge:.4}),n.put("sextant_table","upper",-27.9,4.4,st),n.put("chronometer","upper",-24,3.5,-st,{nudge:.4}),n.put("officer_trunk","upper",-27.8,-3.9,st),n.fix("painting_lady","upper",-23.69,1.5,1.35,-st),n.fix("barometer","upper",-23.69,-1.5,1.35,-st),n.fix("painting_sea","upper",-23.69,5.3,1.35,-st),n.fix("coat_admiral","upper",-23.72,2.5,1.7,-st),s("m_officer","upper",-25,-1.3,2.7),n.put("dog_bed","upper",-27.6,-1.2);{let h=n.put("table_dining_laid","upper",-21.7,0,st,{nudge:.3});for(let d=0;d<5;d++)o(v=>{n.on(h,"chair_red",-1.35+d*.68,0,v*.88,v>0?ae:0,{minor:!1}),(d+(v>0?0:1))%3===0&&r(h,t(["m_officer_sit","m_mid_sit"]),-1.35+d*.68,0,v*.82,v>0?st:-st)});n.put("floorcloth","upper",-21.7,0,0)}n.put("sideboard","upper",-23.2,2.7,st,{nudge:.5}),n.put("wine_cooler","upper",-19.3,2.2),n.fix("painting_sea","upper",-18.68,.3,1.35,-st),n.fix("clock_bracket","upper",-18.75,3.1,1.2,-st),n.put("crate_bottles","upper",-19.1,3.6,0,{nudge:.8}),s("m_marine","upper",-13.2,-1.3,0,"all"),n.hang("cot_nelson","upper",-16.55,4.3,st,{minor:!1}),n.put("washstand","upper",-18.2,2,st,{nudge:.4}),n.put("commode","upper",-16.1,6,-st,{nudge:.5}),n.put("officer_trunk","upper",-16.1,2.3,st,{nudge:.4}),n.fix("mirror","upper",-18.52,2.9,1.4,st),n.fix("coat_admiral","upper",-15.72,3.1,1.7,-st),n.put("chair","upper",-17.9,3,.6,{nudge:.5});{let h=n.put("desk","upper",-16.3,-2.9,ae,{nudge:.6});r(h,"m_officer_write",0,0,.95,st),n.on(h,"chair",0,0,.95,ae,{minor:!1})}n.put("bookcase","upper",-14.05,-4,-st,{nudge:.5}),n.put("chest_open","upper",-16.4,-.5,st,{nudge:.6}),n.fix("coat_pegs","upper",-13.82,.2,1.65,-st),n.put("musket_rack","upper",-18.2,-.4,st,{nudge:.5});{let h=n.put("sail_bench","upper",8.2,-3.1,0,{nudge:.5});r(h,"m_sit_sew",-.45,-.05,0,-st),n.put("sail_bundle","upper",8.2,2.3,0,{nudge:.8,s:.8})}n.put("sawhorses","upper",1.6,-3.2,0,{nudge:.9,s:.85}),s("m_saw","upper",2.6,-3.6,-1.2),n.put("cooper","upper",11.9,3,.4,{nudge:.6}),s("m_hammer","upper",11.1,3.3,.4),n.put("grindstone","upper",12,-3,.3),n.push("spare_spars","qd",n.matrix(8.6,ct("qd",8.6)+.34,4.35),"all"),n.push("spare_spars","qd",n.matrix(8.6,ct("qd",8.6)+.34,-4.35),"all"),n.put("goat","upper",14.6,2,2.6,{state:"day"}),n.put("sheep","upper",14.6,-2,.6,{state:"day"}),n.put("sheep","upper",15.2,-2.7,2.2,{state:"day"}),n.put("hay_bale","upper",16.4,2.1,.3,{nudge:.9}),n.put("wash_tub","upper",.4,2.9),s("m_scrub","upper",-.6,-2.6,.2),s("m_scrub","upper",-1,-3.4,.1),n.put("holystones","upper",-1.8,-2.2),s("m_swab","upper",.4,-3.6,.6);for(let h of[5,9,13])n.hang("shirt_line","upper",h,h===9?-5.2:5.4,0,{drop:.05});for(let[h,d,v]of[["coop",16.8,-3.1],["barrel_stack",20.4,1.2],["crates",20.3,-2.2],["rope_coil",18.9,2.6],["rope_coil_tar",19.6,2.9],["chest_cards",-10.2,1.8],["chest_blue",-10.4,-1.7],["fire_bucket",-3.9,1.7],["mop_bucket",-4.3,-1.6],["hammock_rolls",-6.4,1.9],["scuttlebutt",-5.5,-1.3],["shot_pile",-.2,.9]])n.put(h,"upper",d,v,0);s("m_stand","upper",-9.5,2.5,-2),s("m_talk","upper",-10.3,2.6,.2),s("m_basket","upper",17.6,2.3,2.9);for(let[h,d,v]of[[24,1.35,1],[24,2.25,1],[24,3.15,0],[26.1,1.35,0],[26.1,2.25,1]])n.hang("cot","upper",h,d,0,{minor:!1}),v&&n.hang("m_patient","upper",h+.02,d,ae,{state:"day"});n.put("medicine_chest","upper",23,4.6,st,{nudge:.7}),n.put("table_small","upper",24.4,4.2,0,{nudge:.6}),n.put("bandages","upper",25.6,3.4),n.put("bucket_water","upper",25.2,.95),s("m_surgeon","upper",24.5,3.62,st,"day",{nudge:.4}),n.put("stool","upper",25.4,4),n.put("hawser_heap","upper",25.5,-2.2,.5),n.put("sail_bundle","upper",24,-2.7,.3),n.put("blocks","upper",24.6,-1.1);{let h=n.put("table_chart","qd",-26,0,st,{nudge:.3});n.on(h,"armchair",0,0,-.95,0,{minor:!1}),n.on(h,"chair",.5,0,.9,ae,{minor:!1}),r(h,"m_officer_write",0,0,-.92,-st)}n.put("carpet","qd",-26,0,st,{s:.9}),n.put("locker_seat","qd",-28.4,0,st,{nudge:.6}),n.put("settee","qd",-25.4,4.9,ae,{nudge:.8}),n.put("bookcase","qd",-23.5,2.4,-st,{nudge:.3}),n.put("desk","qd",-24.6,-4.8,0,{nudge:.8}),n.put("globe","qd",-24.2,-1.7),n.fix("painting_sea","qd",-23.29,-2,1.35,-st),n.fix("sword_rack","qd",-23.29,3.7,1.4,-st),n.fix("barometer","qd",-23.29,1.2,1.3,-st);{let h=n.put("table_round","qd",-21.9,-3,0,{nudge:.5});for(let d of[.8,2.4,3.9,5.5])n.on(h,"chair",Math.cos(d)*.88,0,Math.sin(d)*.88,-d-st,{minor:!1});r(h,"m_officer_sit",Math.cos(2.4)*.82,0,Math.sin(2.4)*.82,-2.4+ae)}n.put("sideboard","qd",-22.9,-4.9,st,{nudge:.6}),n.put("wine_cooler","qd",-19.6,-2.1,0,{nudge:.5}),n.hang("cot","qd",-21.7,3.2,0,{minor:!1}),n.put("washstand","qd",-22.8,2.1,st,{nudge:.4}),n.put("officer_trunk","qd",-22,4.7,0,{nudge:.6}),n.fix("coat_officer","qd",-19.58,2.6,1.55,-st),o(h=>{let d=n.put("desk","qd",-15.6,h*2.5,h>0?0:ae,{nudge:.6});d&&(n.on(d,"windsor",0,0,.9,ae,{minor:!1}),h>0&&r(d,"m_officer_write",0,0,.92,st)),n.hang("cot","qd",-16,h*5,0,{minor:!1,drop:-.05}),n.put("chest_green","qd",-16.6,h*5.6,0,{nudge:.9,quiet:!0}),n.side("shelf_officer","qd",-15.9,h,1.3,.12)}),s("m_helm","qd",xe-1.55,1,0,"all",{nudge:.2}),s("m_helm","qd",xe-1.55,-1,0,"all",{nudge:.2}),s("m_nelson","qd",-7.9,2.1,.5,"battle"),s("m_captain","qd",-7,2.9,2.6,"all",{nudge:.4}),s("m_officer_glass","qd",-5.2,-2.6,-1,"all"),s("m_mid","qd",-10.4,-2.3,.4,"all"),s("m_marine","qd",-12.6,2,0,"all"),s("m_marine","qd",-12.6,-2,0,"all"),n.put("grating_a","qd",-11.55,0,0,{solid:!1}),n.put("grating_b","qd",-5.4,0,0,{solid:!1}),n.put("log_reel","qd",-10.7,1.5),n.put("telescope","qd",-10.9,-.6,.6,{lift:.22}),n.put("flag_locker","poop",-27.4,0,st,{nudge:.8});for(let[h,d,v]of[["shot_garland_12",-9.9,2.8],["shot_garland_12",-9.9,-2.8],["fire_bucket",-4,1.7],["fire_bucket",-4,-1.7],["flemish_coil",-1,2],["flemish_coil",-1,-2],["bucket_sand",-6.3,1.9]])n.put(h,"qd",d,v,0);s("m_haul1","qd",-.6,2.9,ae-.1),s("m_haul2","qd",.35,2.95,ae-.1,"day",{nudge:.3}),s("m_haul3","qd",-.6,-2.9,ae),s("m_coil","qd",-3,-2.9,1.2),s("m_swab","qd",-6.8,-3.2,2);for(let[h,d,v,y]of[["m_rail",4.5,1,-st],["m_pipe",5.4,1,.6],["m_marine",2.2,1,-st],["m_carry_cask",9,1,0],["m_stand",12.4,1,2.4],["m_carry_sack",6,-1,0],["m_rail",10.2,-1,st],["m_point",11,-1,.9],["m_sit_deck",13.3,-1,1.4],["m_marine",2.2,-1,st]])s(h,"qd",d,v*(Oe(d,ct("qd",d)+1)-(h==="m_rail"?.75:1.1)),y,h.includes("marine")?"all":"day",{nudge:h==="m_rail"?.2:.6});for(let[h,d,v]of[["rope_coil",18.2,2.2],["rope_coil_tar",18.2,-2.3],["shot_garland_12",19.7,2.9],["flemish_coil",24.6,1.6],["flemish_coil",24.6,-1.6],["hawser_heap",25.6,0],["bucket_water",19.6,-2],["tar_barrel",17.6,-3.4],["paint_pots",17.2,2.9],["blocks",25.2,-2.2]])n.put(h,"qd",d,v,n.r()*3);s("m_lookout","qd",26.2,.6,.15,"all"),s("m_coil","qd",24,-2,.6),s("m_sit_sew","qd",18.1,-1.2,2.2,"day",{lift:-.4}),s("m_barber","qd",24.4,2.6,.4),s("m_talk","qd",20,-2.6,-2),s("m_arms","qd",19.1,-2.8,.2),s("m_haul2","qd",17.4,1.7,.1);for(let[h,d,v,y]of[["arms_chest",-21.5,1.2,0],["arms_chest",-21.5,-1.2,0],["flemish_coil",-25.2,2.4,0],["flemish_coil",-25.2,-2.4,0],["coop",-24.6,0,0],["signal_bundle",-26.4,1.5,.4],["rope_coil",-16.2,1.9,0],["rope_coil",-16.2,-1.9,0],["telescope",-21.4,1.2,.3]])n.put(h,"poop",d,v,y,h==="telescope"?{lift:.63}:{});s("m_mid","poop",-26.2,-1.4,2.8,"all"),s("m_officer_glass","poop",-24.5,3.4,2.4,"all"),s("m_marine","poop",-28,1.8,ae,"all"),s("m_marine_rest","poop",-18,3.2,-.7),s("m_marine_rest","poop",-17.2,3.9,2.2),s("m_haul1","poop",-20.6,-3.4,.2),s("m_rail","poop",-22.5,-Oe(-22.5,ct("poop",-22.5)+1)+.72,st,"day",{nudge:.15});for(let[h,d,v]of[["hen",-24,.7],["hen_white",-25.3,-.6]])n.put(h,"poop",d,v,n.r()*6,{state:"day"});n.put("surgeon_table","orlop",-15.6,0,0,{nudge:.3,state:"battle"}),n.put("surgeon_tools","orlop",-17.3,.95,0,{nudge:.4,state:"battle"}),n.put("operating_tub","orlop",-14.3,.95,0,{state:"battle"}),n.put("bandages","orlop",-14.2,-.95),n.put("bucket_water","orlop",-16.6,-.95),n.put("lantern_deck","orlop",-17.6,-.9),n.put("m_operated","orlop",-15.6,0,0,{state:"battle",lift:.02}),s("m_surgeon","orlop",-15.6,.85,st,"battle",{nudge:.3}),s("m_surgeon","orlop",-15.1,-.85,-st,"battle",{nudge:.3});{let h=n.put("table_small","orlop",-15.6,0,st,{nudge:.3,state:"day"});n.on(h,"bandages",0,.75,0,.4,{state:"day",s:.7})}s("m_mid","orlop",-17.3,.2,0,"day",{nudge:.5});for(let[h,d,v]of[[-9.7,2.2,0],[-9.6,3.3,.1],[-9.7,-2.3,.05],[-7.2,2.4,0],[-7,3.5,0],[-5.8,-2.6,.2],[-7.3,-3.6,0],[-9.8,-3.5,0],[-4.7,3,.1]])n.put("pallet","orlop",h,d,v,{state:"battle",nudge:.4}),n.put("m_wounded","orlop",h,d,v,{state:"battle",nudge:0,lift:.02});s("m_carry_bucket","orlop",-11,2.5,2.6,"battle"),s("m_talk","orlop",-8.4,-2.9,.4,"battle");{let h=n.put("table_bare","orlop",-14,-4,0,{nudge:.4});for(let[d,v]of[[-.45,.8],[.45,.8],[0,-.8]])n.on(h,"stool",d,0,v,0,{minor:!1});r(h,"m_mid_sit",-.45,0,.84,st,{state:"day"}),r(h,"m_mid_sit",0,0,-.84,-st,{state:"day"})}for(let[h,d,v]of[["chest_blue",-16.3,-5],["chest",-11.7,-4.9],["officer_trunk",-11.8,-2.5],["chest_open",-16.3,-2.4]])n.put(h,"orlop",d,v,st,{nudge:.6});n.hang("hammock_empty","orlop",-14,-5.4,0),n.hang("lantern_brass","orlop",-13,-3.6),n.fix("coat_pegs","orlop",-16.92,-3.6,1.45,st),n.fix("cutlass_rack","orlop",-11.12,-3.9,.1,-st,{s:.8});for(let[h,d]of[[-25.9,-2.9],[-26.3,-1],[-26.3,1.3],[-24.3,-3.3],[-24.3,-1.2]])n.put("bread_bin","orlop",h,d,st,{nudge:.3});n.put("barrel_open_biscuit","orlop",-24.1,.9,0,{nudge:.3}),n.put("sacks_flat","orlop",-26,3.2,st,{nudge:1,s:.7}),n.put("rat","orlop",-23.9,.4,2,{state:"all"}),n.put("slop_shelves","orlop",-22.3,-5.5,0,{nudge:.8,s:.9}),n.put("purser_desk","orlop",-21,-2.2,ae,{nudge:.5}),s("m_purser","orlop",-21,-3.2,-st,"day",{nudge:.5}),n.put("candle_box","orlop",-22.9,-2.3),n.put("scales","orlop",-22.9,-3.8,st,{nudge:.6}),n.put("chest","orlop",-20.9,-5.5,st,{nudge:.6}),n.put("marine_shelves","orlop",-19.3,-5.7,0,{nudge:.8}),n.put("chest_green","orlop",-19.6,-2.2,0,{nudge:.6}),n.put("musket_rack","orlop",-19.8,-3.8,st,{nudge:.6}),n.put("store_shelves","orlop",-22.4,5.4,ae,{nudge:.8}),n.put("cheeses","orlop",-21.55,2),n.put("crate_bottles","orlop",-21.55,2.8,st),n.hang("cot","orlop",-20.3,4.6,st,{minor:!1}),n.put("medicine_chest","orlop",-18.7,5,-st,{nudge:.8}),n.put("table_small","orlop",-19.4,2.3,0,{nudge:.5}),n.put("stool","orlop",-19.4,2.9),n.put("bookcase","orlop",-20.7,2.4,st,{nudge:.5,s:.95}),n.put("cartridge_rack","orlop",-22.4,-1.1,0,{nudge:.3,s:.8});for(let h of[-.6,-.1])n.put("powder","orlop",-21.6,h,0,{nudge:.3});for(let h of[2.7,11.4])o(d=>n.put("cable_coil","orlop",h,d*4.4,h*d,{nudge:.5}));for(let[h,d,v,y]of[["hawser_heap",4,2.4,0],["rope_reel",8.1,-2.6,0],["rope_coil_tar",4.2,-2.6,0],["spare_spars",-5.4,5,.05],["crates",-9.4,4.7,0],["barrel_stack",-7.2,-4.9,.4],["barrel",-5.9,-5,0],["barrel",-5.2,-4.8,0],["sacks",-9.2,-5,0],["crate_lemons",-3.4,4.6,.1],["crate_oranges",-1.9,3.6,.2],["sack_potato",-3.2,-4.8,0],["sack_onion",-2.4,-4.9,0],["barrel_open_apples",-1.6,-4.8,0],["canvas_bolts",-.8,4.8,0],["pump_case",-3.3,1.1,0],["pump_case",-1.5,-1.1,0],["fire_bucket",-4.6,1.4,0],["firewood",12.4,2.7,st],["cat",0,2.2,1]])n.put(h,"orlop",d,v,y,{nudge:.6,...h==="cat"?{state:"all"}:{}});s("m_carry_cask","orlop",-3,3,ae),s("m_carry_sack","orlop",9.9,2.9,ae),s("m_sit_deck","orlop",.2,-3,1),n.put("blocks_rack","orlop",15.9,5,ae,{nudge:.8}),n.fix("rope_wall","orlop",14.08,3.6,-.02,st,{s:.92}),n.put("rope_coil","orlop",16.6,2.4),n.put("rope_coil_tar","orlop",16.7,3.4),n.put("tar_barrel","orlop",14.6,4.4,0,{nudge:.6}),n.put("blocks","orlop",15.4,3.6),n.put("paint_pots","orlop",14.8,2.4),s("m_coil","orlop",15.8,2.4,.4),n.put("workbench","orlop",15.8,-4.3,ae,{nudge:.6}),s("m_plane","orlop",15.7,-3.2,st,"day",{nudge:.5}),n.fix("tool_wall","orlop",17.42,-3.6,1.05,-st,{s:.85}),n.put("timber","orlop",15.8,-5.3,0,{nudge:.6,s:.8}),n.put("shot_plugs","orlop",14.6,-2.4,st,{nudge:.5}),n.put("sail_stack","orlop",19.2,3.2,0,{nudge:.6,s:.85}),n.put("sail_bundle","orlop",19.2,1.3,0,{nudge:.5,s:.85}),n.put("canvas_bolts","orlop",18.1,2.2,st,{nudge:.5}),n.put("rope_reel","orlop",19.6,-3.4,st,{nudge:.6}),n.put("rope_coil","orlop",18.4,-3.2,0,{nudge:.5}),n.put("rope_coil","orlop",19.6,-2.1,0,{nudge:.5}),n.put("blocks","orlop",19.9,-1),n.fix("rope_wall","orlop",20.5,-2.2,-.02,-st,{s:.9}),n.put("cartridge_rack","orlop",21.7,1,ae,{nudge:.4,s:.9});for(let h of[-1.3,1.3])n.put("powder","orlop",21.2,h,0,{nudge:.3});for(let h of[-.9,.9])n.put("cartridge_box","orlop",22.6,h);let f=(h,d,v)=>Math.abs(d)>1+v&&!(Math.abs(h-c)<3.1&&Math.abs(d)<2.7+v)&&!(h>-.4&&h<4&&d<.4&&d>-5.6),m=(h,d,v,y,_)=>{for(let M=h;M<=d;M+=y+.06)for(let w=0;w<3;w++){let S=-5.3+_+w*_*1.75,b=Oe(M+y/2,S)-.16,E=Oe(M-y/2,S)-.16,R=Math.min(b,E)-_;for(let I=1.1+_+w%2*_;I<=R-(w===2?.8:0);I+=2*_+.02)o(L=>{if(!f(M,L*I,_)||n.r()<.02*w)return;let N=n.matrix(M+e(.03),-5.3+w*_*1.75,L*I,n.r()<.5?0:ae);n.push(v,"hold",N,"all"),w===0&&n.solids.push({...n.footprint(v,N,1),level:"hold",state:"all",name:v})})}};m(5.1,13.8,"leaguer",1.6,.52),m(-18.4,-10.2,"butt",1.3,.42),m(-9,-6.2,"hogshead",1,.36);for(let[h,d,v,y]of[["shot_locker",-5.3,.95,st],["shot_locker",.35,1.5,st],["ballast_pigs",-5.7,2.6,0],["sacks_flat",1.6,2.4,0],["sacks_flat",2.8,2.5,.1],["sacks",1.4,3.6,0],["barrel_open_beef",2.6,3.7,0],["crates",3.2,4.4,0],["crate",.8,4.4,0],["barrel",4,1.7,0],["barrel",4.4,2.4,0],["lantern_deck",4.3,1.1,0],["rat",5,.7,1],["rat",-8,-.6,3],["barrel_water",4.4,-1.5,0],["bucket",4.2,-.8,0]])n.put(h,"hold",d,v,y,{nudge:.8});s("m_carry_cask","hold",3.4,.7,ae,"all"),s("m_hips","hold",6.2,-.4,2.6,"all"),s("m_carry_bucket","hold",-9.2,.3,.1,"all"),n.put("filling_table","hold",16.4,-1.9,0,{nudge:.5}),n.put("cartridge_rack","hold",17.6,1.9,ae,{nudge:.5,s:.9}),n.put("light_room","hold",15.5,1.7,st,{nudge:.5}),n.put("powder_open","hold",15.6,-1.3,0,{nudge:.4}),n.put("felt_slippers","hold",15.3,.7,.4),n.put("cartridge_box","hold",17.4,-.8),s("m_boy","hold",16.8,.6,ae,"all");for(let h=18.5;h<21.6;h+=.44)for(let d=0;d<2;d++){let v=Math.min(2.7,Oe(h,-5.1)-.3);for(let y=.75;y<=v;y+=.43)o(_=>{let M=n.matrix(h,-5.3+d*.57,_*y);n.push("powder","hold",M,"all"),d||n.solids.push({...n.footprint("powder",M,1),level:"hold",state:"all",name:"powder"})})}for(let[h,d,v,y]of[["lower",-21,22,"lantern"],["middle",-14,24,"lantern"],["upper",-12.5,1,"lantern"],["upper",17,26,"lantern"],["orlop",-10,13,"lantern"],["hold",-17,14,"lantern"]])for(let _=d,M=0;_<=v;_+=3.4,M++)(!pi.some(w=>Math.abs(_-w.x)<w.w/2+.2)||h==="hold")&&n.hang(y,h,_,M%2?1.05:-1.05,0,{minor:!1});for(let[h,d,v]of[["middle",-23,0],["middle",-26.5,0],["middle",-24.6,4.6],["middle",-18,4.6],["middle",-24,-4.6],["middle",-18.4,-4.6],["upper",-26,1.6],["upper",-26.4,-3],["upper",-21.6,0],["upper",-17.2,3.4],["upper",-16.2,-3],["qd",-26,0],["qd",-21.6,-3.6],["qd",-21.3,3.8],["qd",-15.8,3],["qd",-15.8,-3],["orlop",-15.6,0],["orlop",-21,-3.8],["orlop",-22,3.6],["orlop",-19.6,3.8],["orlop",15.8,3],["orlop",15.8,-3],["orlop",19,2],["orlop",19,-2],["lower",-26,.4]])n.hang("lantern_brass",h,d,v,0,{minor:!1});for(let h of fi())o(d=>{let v=h.tier,y=v.deck,_=new A(...(R=>[-R,0,d])((Mt(h.x+.05,h.y)-Mt(h.x-.05,h.y))/.1)).normalize(),M=Math.atan2(-_.z,_.x),w=Mt(h.x,h.y),S=new A(-_.z,0,_.x),b=(R,I,L,N=0,P={})=>{let k=h.x+_.x*-I+S.x*L,H=d*w+_.z*-I+S.z*L;s(R,y,k,H,M+N,"battle",{nudge:.35,...P})},E=Math.round((h.x-v.x0)/v.dx);if((E+(d>0?0:1))%2){b("m_spike",v.len*.8,1.05,.9);return}b("m_lanyard",v.len+1.8,.1),b("m_tackle",v.len*.7,1.15,ae),b("m_tackle",v.len*.7,-1.15,ae),b("m_shot",1.2,1.1,-.6),b("m_ram",1.6,-1.12,.1),E%4===0&&b("m_boy",v.len+1.8,1,.4)});o(h=>{for(let d=-27;d<-14.5;d+=1.5)s("m_marine_fire","poop",d,h*(Oe(d,ct("poop",d)+1)-.55),h>0?-st:st,"battle",{nudge:.2});for(let d=2.4;d<15;d+=1.7)s("m_marine_fire","qd",d,h*(Oe(d,ct("qd",d)+1)-.55),h>0?-st:st,"battle",{nudge:.2})});for(let[h,d,v,y]of[["lower",-1,3.2,.5],["lower",9,-2.6,2],["middle",-9,2.6,1],["middle",12,2.5,3],["upper",-6,2.6,.4],["upper",6,-3,2.6]])s("m_boy",h,d,v,y,"battle");let p=h=>h<xe?"poop":"qd",g=(h,d,v)=>{let y=Math.max(2,Math.round((d-h)/.3)),_=[];for(let M=0;M<=y;M++){let w=h+(d-h)*M/y,S=ct(p(w),w)+.95;_.push(new A(w,S,v*(Oe(w,S)-.09)))}for(let M=0;M<y;M++){let w=_[M],S=_[M+1],b=n.matrix((w.x+S.x)/2,(w.y+S.y)/2,(w.z+S.z)/2,Math.atan2(-(S.z-w.z),S.x-w.x));n.push("pin_rail",p(w.x),b.scale(new A(w.distanceTo(S),1,1)),"all")}_.forEach((M,w)=>{!w||w===y||(n.push("pin",p(M.x),n.matrix(M.x,M.y,M.z),"all",{minor:!0}),w%2&&n.push(w%5?"hang_coil":"hang_coil_tar",p(M.x),n.matrix(M.x,M.y+.02,M.z-v*.07,st+e(.15)),"all",{minor:w%4===1}))});for(let M=h+.7;M<d-.4;M+=2.9)n.fix("rope_coil_s",p(M),M,v*(Oe(M,ct(p(M),M)+.3)-.5),.01,M)},x=fi().filter(h=>h.tier.deck==="qd").map(h=>h.x).sort((h,d)=>h-d);o(h=>{for(let d=0;d<x.length-1;d++){let v=x[d]+.65,y=x[d+1]-.65;y-v>.8&&v>xe+.3&&y-v<4&&g(v,y,h)}g(Yr+1.4,ji-.4,h),g(x[x.length-1]+.7,Ci(8)-3.4,h),g(li(10)+3,xe-.8,h);for(let d=-27;d<xe-2.2;d+=1.75)n.side("fire_buckets","poop",d,h,.62,.05,{s:.92})});for(let h of[ei.main.x,ei.fore.x]){n.push("fife_rail","qd",n.matrix(h,ct("qd",h)+.09,0),"all");for(let[d,v]of[[-1.7,1],[1.6,-1.1],[-1.6,-1.3]])n.fix("rope_coil","qd",h+d,v,0)}for(let h of fi())o(d=>{for(let[v,y]of[[-.62,.55],[.62,.55],[0,h.tier.len+1.35]]){let _=d*(Mt(h.x,h.y)-y-(y>1?0:.2));n.fix("ring_bolt",h.tier.deck,h.x+v,_,.005,st*d)}});for(let h of["after hatch","fore hatch","main hatch"]){let d=FM(h);d.x>Yr&&d.x<ji&&n.push(`hatch_grate_${h.replace(" ","_")}`,"upper",n.matrix(d.x,ct("upper",d.x)+.12,0),"all")}for(let h of["middle","lower"])n.push("hatch_grate_forward_hatch",h,n.matrix(18.2,ct(h,18.2)+.12,0),"all")}var Ps=Math.PI,Ge=Ps/2;function K0(n){let t=gi(2110),e=()=>t()*Ps*2,i=x=>{x(1),x(-1)},s=x=>x[Math.floor(t()*x.length)],r={minor:!0},o=(x,h,d,v,y=0,_={})=>n.put(x,h,d,v,y,{check:!0,nudge:.6,..._}),a=(x,h,d,v,y=e(),_={})=>n.put(x,h,d,v,y,{solid:!1,minor:!0,..._}),l=(x,h,d,v,y,_="day",M={})=>n.put(x,h,d,v,y,{state:_,body:.2,nudge:.8,color:s(/stand|arms|talk|coil|haul1/.test(x)?oo:wf),...M}),c=(x,h,d)=>(n.batches.get(`mess_shelf|${x}|day|1`)||[]).some(({m:v})=>Math.abs(v.elements[12]-h)<1&&v.elements[14]*d>0),u=(x,h,d,v)=>{let y=null,_=4;for(let[M,w]of n.batches){let[S,b,E]=M.split("|");if(!(S!==x||b!==h))for(let{m:R}of w){let I=Math.hypot(R.elements[12]-d,R.elements[14]-v);I<_&&(_=I,y={m:R,level:h,state:E})}}return y||n.refused.push(`nothing called ${x} near ${d}, ${v} on ${h}`),y},f=(x,h,d,v,y)=>{for(let _=x,M=0;_<y;_+=1.25,M++)_>v&&M%d===0&&i(w=>n.hang("hammock_battens",h,_+.15,w*Math.min(3.1,Oe(_,ct(h,_)+1.5)-1.6),Ge,r))};f(-26.4,"lower",1,-21,21.5),f(-26.6,"middle",2,-13,15);for(let[x,h,d]of[["lower",-21,21],["middle",-14,21],["upper",-13,21]])fi().filter(v=>v.tier.name===x&&v.x>h&&v.x<d).forEach((v,y)=>i(_=>{let M=y*2+(_>0?1:0);M%3===0&&n.side("gun_horns",x,v.x+v.tier.w/2+.27,_,1.3,.05,{s:.55}),M%5===1&&n.side("crows",x,v.x-1.5,_,.45,.06),M%6===2&&x!=="upper"&&!(v.x>(x==="lower"?8:6)&&(x==="lower"||v.x<10))&&n.hang("wad_net",x,v.x-.7,_*(Oe(v.x,v.y+1)-3.6),0,r),!c(x,v.x-1.5,_)&&!(x==="upper"&&v.x>5&&v.x<10)&&n.side("hat_pegs",x,v.x-1.5,_,1.62,.06,{state:"day"}),M%6===5&&x!=="upper"&&n.hang("mess_net",x,v.x-1.5,_*(Oe(v.x,v.y+1)-2.7),Ge,r)}));for(let[x,h,d,v]of[["lower",-18.9,1.9,"kit_heap"],["lower",-15.8,2.2,"shoes"],["lower",-8.4,2.6,"kit_heap"],["lower",-4,-3,"shoes"],["lower",5.4,2.6,"kit_heap"],["lower",8.6,2.6,"shoes"],["lower",9.4,-2.3,"kit_heap"],["lower",12,-2.4,"shoes"],["lower",14.7,2.4,"kit_heap"],["lower",17,2.6,"shoes"],["lower",19,-2.5,"kit_heap"],["middle",-11.4,2.3,"kit_heap"],["middle",-9.4,-2.6,"shoes"],["middle",4.6,2.7,"kit_heap"],["middle",11.4,2.7,"shoes"],["middle",14,-2.5,"kit_heap"],["upper",-11.6,2.5,"kit_heap"],["upper",-9.6,-2.7,"shoes"],["upper",17.6,-2.7,"kit_heap"]])o(v,x,h,d,e(),r);n.push("cables_in","lower",new ht,"riding"),n.push("hawse_plugs","lower",new ht,"passage"),n.push("hawse_holes","lower",new ht,"all");for(let[x,h]of[[25.1,.1],[24.2,.7],[25.8,-.6],[23.4,-.2]])a("straw_litter","lower",x,h);o("dice_game","lower",-5.3,3,.3,r),l("m_sit_deck","lower",-5.9,3.5,.6),l("m_sit_deck","lower",-4.5,3.4,2.7),o("oakum_pile","lower",.6,2.5,1,r),l("m_sit_deck","lower",1.4,2.7,2.8),o("mess_kids","lower",11.6,3,.2),o("broom","lower",-2.45,.56,0,r),o("laundry","lower",6.3,-2.6,.4,{nudge:1.2}),a("peelings","lower",-9.8,-3.2),a("rope_ends","lower",18,-2.9),o("grape_shot","lower",7.9,1.8,0),o("bar_shot","lower",-10,2.4,.2,r),o("rat_trap","lower",21.7,-3.4,.6,r),o("sea_boots","lower",-24.3,.9,2,r),n.fix("chart_rack","lower",-23.7,4.6,1.2,-Ge),a("coal_spill","middle",21.6,-2),a("coal_spill","middle",22.6,-2.5,1),o("ash_heap","middle",23.9,0,.4,r),o("slush_tub","middle",19.3,2.5),n.hang("ladle_rail","middle",20.2,1.65,0,{drop:.05}),o("mess_kids","middle",17.4,3.4,.1),o("mess_kids","middle",16,3.3,.2),l("m_talk","middle",16.6,2.6,.4),a("peelings","middle",24.2,2),a("peelings","middle",23.7,.5),o("sack_pease","middle",24.4,3.7),a("straw_litter","middle",26,.2),a("straw_litter","middle",25.6,-.8),o("oakum_pile","middle",-8.9,2.9,2,r),l("m_sit_deck","middle",-8.2,3.2,2.6),o("dice_game","middle",12.9,3.1,1.2,r),l("m_sit_deck","middle",13.5,3.6,2.5),o("basket_empty","middle",14.6,3,1,r),o("laundry","middle",-4.4,2.9,.3),o("broom","middle",16.1,-2.1,0,r),o("grape_shot","middle",-10.9,-3,.1);let m=(x,h)=>{let d=mh.find(v=>v.deck===x);for(let[v,y]of d.panes){let _=(v+y)/2,M=s0(_,d.lo)+n0+.06;n.fix("curtains",x,M,_,d.hi+.05-Bi(x,M,_),Ge,{s:.9,state:h})}};m("middle","day"),n.fix("chart_wall","middle",-15.88,-1.9,1.3,-Ge),n.fix("chart_rack","middle",-21.5,2.8,1.35,Ps),o("sea_boots","middle",-23.4,5.4,1,r),o("sea_boots","middle",-20.3,-5.6,2,r),o("shaving_stand","middle",-21.5,6.1,0,{nudge:.9}),o("shaving_stand","middle",-22.6,-5.6,0,{nudge:.9}),o("charts_floor","middle",-27,-1.6,.2,r),n.fix("coat_marine","middle",-17.2,-2.98,1.55,Ps,{state:"day"}),m("upper","day");{let x=u("table_round","upper",-25.6,4.3);x&&n.on(x,"decanter_tray",-.12,.755,-.28,.5)}o("charts_floor","upper",-25.3,-3.2,.5,r),n.fix("chart_wall","upper",-23.69,-3.6,1.3,-Ge),n.fix("chart_rack","upper",-23.5,-4.2,1.35,Ge),o("parrot","upper",-24.3,1.5,.6,{state:"day",nudge:.3}),o("sea_boots","upper",-17.2,6.2,1,r),o("shaving_stand","upper",-17.9,5.4,2,{nudge:.9}),n.fix("sword_rack","upper",-18.5,5,1.35,Ge),a("letters","upper",-15.4,-2.2,.4),o("charts_floor","upper",-15.2,-1,1,{...r,nudge:1.2}),a("sawdust","upper",1.6,-3,.2),a("sawdust","upper",2.5,-3.1,1.4),a("shavings","upper",.9,-3.5),a("oak_chips","upper",11.6,3.3),a("shavings","upper",12.4,2.7),o("hewn_spar","upper",-7.9,-2.5,.05),l("m_hammer","upper",-7.7,-1.8,Ge),a("oak_chips","upper",-8.4,-2.4),a("oak_chips","upper",-7.3,-2.6),o("cow","upper",16,.1,Ge,{solid:!0,state:"day",nudge:.5}),o("milking","upper",15.2,.3,2,{nudge:.6});for(let[x,h]of[[14.6,2.1],[14.8,-2.2],[15.7,-2.5],[16,.9],[15.9,-.6],[16.4,-2.9]])a("straw_litter","upper",x,h);o("spare_oars","upper",-4.6,3.2,.04,{nudge:1}),a("rope_ends","upper",7.4,-2.3),a("rope_ends","upper",8.6,3.2),o("oakum_pile","upper",-8.4,2.7,1,r),l("m_sit_deck","upper",-7.7,3.1,2.6),o("laundry","upper",-1.2,2.5,.4),o("cask_rack","upper",21.2,1.9,0,{nudge:1.4}),n.side("swab_rack","upper",4.93,1,1.75,.06),n.side("swab_rack","upper",7.98,-1,1.75,.06),n.fix("surgeon_shelf","upper",25.4,.7,1.35,0),o("basket_linen","upper",23.2,2.7,0,r),o("shoes","upper",24.9,2.8,1,r),a("rope_ends","upper",24.4,-2),o("hen_ladder","upper",17.4,-2.5,.8,r),m("qd","day"),o("watch_stand","qd",xe+.62,1.2,1.3,{nudge:.4});for(let[x,h]of[["mizzen","poop"],["main","upper"]]){let{x:d,rake:v}=ei[x],y=ct(h,d)+1.1;n.fix("pikes_mast",h,d-Math.tan(v)*y,0,0,0)}n.fix("chart_wall","qd",-23.29,-4.6,1.25,-Ge,{s:.9}),n.fix("chart_rack","qd",-17.9,-4.3,1.3,Ge),o("charts_floor","qd",-27.2,2.2,.3,r),a("letters","qd",-16.2,-3.2,1.2),o("sea_boots","qd",-20.4,4.25,2,r),o("shaving_stand","qd",-20.2,3.4,0,{nudge:.7}),a("letters","qd",-15,3.7,.5);{let x=u("table_round","qd",-21.9,-3);x&&n.on(x,"decanter_tray",-.12,.755,-.28,.2)}o("deck_buckets","qd",-4.6,2.9,.1,r),o("deck_buckets","qd",-8.6,-1.6,0,r),o("signal_open","qd",-2.2,3.1,.2,r),a("rope_ends","qd",-1.4,-2.4),i(x=>o("anchor_buoy","qd",23.6,x*3.4,x*.3,{nudge:.9})),o("fish_tub","qd",20.6,3,.4,{nudge:.9}),l("m_sit_deck","qd",21.7,2.8,2.9),o("laundry","qd",24.9,.9,1.1),o("deck_buckets","qd",18.2,-3.3,.4,r),a("rope_ends","qd",24.3,-2.6),a("oak_chips","qd",17.6,2.4),o("oakum_pile","qd",19.4,.4,.6,r),o("dice_game","qd",22.7,-2.6,.7,r),o("hewn_spar","qd",16.9,-2,Ge,{nudge:1}),o("signal_open","poop",-25.5,.9,.3,r),o("signal_open","poop",-22.8,-2,2.2,r),o("deck_buckets","poop",-15.4,3.4,.2,r),o("deck_buckets","poop",-27.9,-2.6,1.2,r),o("mop_bucket","poop",-14.4,-4.2,1,r),o("hen_ladder","poop",-23.7,-.3,1,r),a("straw_litter","poop",-24.3,.4,0,{s:.7}),a("rope_ends","poop",-19.6,-2.8),o("kit_heap","poop",-17.6,2.6,.7,r),o("dice_game","poop",-17.6,3.5,.5,r),i(x=>{for(let h of[-26,-23])n.fix("swivel","poop",h,x*(Oe(h,ct("poop",h)+1.4)+.1),1.2,x>0?-Ge:Ge,{s:.8})});for(let x of[5.55,8.25])i(h=>o("cable_tier","orlop",x,h*4.75,0,{nudge:.4,s:.78}));for(let x of[3.4,6.6,8.8])i(h=>n.hang("nippers_hung","orlop",x,h*3.1,Ge,r));o("gun_spares","orlop",-6.9,-2.4,.1),o("gun_spares","orlop",-8.3,3.4,1.5,{nudge:1,state:"day"}),o("iron_stores","orlop",-4,-3.3,.2,{nudge:1}),o("iron_stores","orlop",12.9,-3.2,1.3,{nudge:1}),o("cask_rack","orlop",-8.9,-3.9,0,{nudge:1.2,state:"day"}),o("cask_rack","orlop",-6.4,3.8,0,{nudge:1.2}),o("shooks","orlop",-.4,-5.2,.2,{nudge:1}),o("shooks","orlop",.4,5.1,2.8,{nudge:1}),o("sack_pease","orlop",-2.2,-3.9),o("sack_pease","orlop",-1.5,-3.6,2),o("crates","orlop",-2.4,5,.05,{nudge:1}),o("mess_kid","orlop",-5,1.9),o("basket_empty","orlop",-4.6,3.9,0,r),o("oakum_pile","orlop",.5,-3.7,.6,r),a("rope_ends","orlop",7.4,-2.1),a("rope_ends","orlop",3.6,3.2),l("m_coil","orlop",7.6,2.7,-1.5),l("m_stand","orlop",-8,1.6,2.4),a("straw_litter","orlop",-3.2,4),a("straw_litter","orlop",-8.7,4.2);for(let[x,h]of[[-1,2.7],[11.9,-2.2],[-24.2,2.6],[13,3.9]])o("rat_trap","orlop",x,h,e(),r);for(let[x,h]of[[-8.6,2],[-6,-1.9],[-4.7,2.4],[-.6,-2.8]])n.hang("mess_net","orlop",x,h,0,r),n.hang("ham_net","orlop",x+.7,h+.3,0,r);for(let x of[-8.6,-4.4,-.2,4,8.2,12.2])i(h=>n.side("lantern_side","orlop",x,h,1,.06));n.fix("surgeon_shelf","orlop",-18.12,2.2,1.15,Ge),n.fix("surgeon_shelf","orlop",-21.12,3,1.2,Ge);{let x=o("chest","orlop",-14.6,1.15,0,{solid:!0,nudge:.7});n.on(x,"saw_roll",0,.45,0,.05,{state:"battle"})}o("basket_linen","orlop",-16.1,1.2,0,r);{let x=u("chest","orlop",-11.7,-4.9);x&&n.on(x,"berth_litter",0,.45,.02)}o("sea_boots","orlop",-12.6,-5.3,1,r),o("shoes","orlop",-15.6,-5.2,2,r),n.hang("ham_net","orlop",-15.7,-3,0,r),a("letters","orlop",-14.9,-2.7,1),n.fix("coat_marine","orlop",-20.12,-2.9,1.5,Ge,{state:"all"}),n.fix("coat_marine","orlop",-20.12,-4.9,1.5,Ge,{state:"all"}),n.hang("ham_net","orlop",-22.3,4.6,0,r),n.hang("mess_net","orlop",-22.4,3.6,Ge,r),a("straw_litter","orlop",-21.8,2.4,0,{s:.8}),a("shavings","orlop",15.7,-3),a("shavings","orlop",14.9,-3.4,2),a("sawdust","orlop",16.6,-3.3),a("oak_chips","orlop",15.2,-2.5),a("rope_ends","orlop",16.1,3.1),a("rope_ends","orlop",18.8,-2.3),n.hang("nippers_hung","orlop",18.4,-1.6,Ge,r);for(let x=-18;x<14.5;x+=1.15)i(h=>{Math.abs(x-ei.main.x)>2.6&&a("shingle","hold",x+t()*.5,h*(.75+t()*.35),e(),{s:.7})});for(let x=5.4;x<14;x+=1.7)i(h=>a("cask_wedges","hold",x,h*1.12,t()<.5?0:Ps));for(let x=-17.8;x<-10.4;x+=1.9)i(h=>a("cask_wedges","hold",x,h*1.08,t()<.5?0:Ps));n.hang("cask_tackle","hold",1.8,.75,0,{drop:-.75}),o("dunnage","hold",3.4,1.8,.1,{nudge:.6}),o("shooks","hold",-5.4,3.7,.3,{nudge:1}),o("shooks","hold",1.6,4.3,2.6,{nudge:1.4}),o("cooper_kit","hold",-7.3,.6,.5,r),o("rat_trap","hold",4.6,-2.4,.4,r),l("m_haul2","hold",2.9,1,Ps,"all"),o("lantern_deck","hold",-9,.7,0,{nudge:.8});let p=[...n.batches].filter(([x])=>/^(m_hammock|hammock_empty)\|/.test(x)).flatMap(([x,h])=>h.map(({m:d})=>[x.split("|")[1],d.elements[12],d.elements[14]])),g=[...n.batches].filter(([x])=>/^(lantern\w*|pump_\w+|scuttlebutt|wad_net|mess_net|m_marine\w*)\|/.test(x)).flatMap(([x,h])=>h.map(({m:d})=>[x.split("|")[1],d.elements[12],d.elements[14]]));for(let[x,h,d,v]of[["lower",-18.15,8,2.45],["middle",-11.4,14,3.05]])for(let y=h;y<d;y+=v){let _=Oe(y,ct(x,y)+1.4)-2;for(let M=-_;M<=_;M+=.58)Math.abs(M)<.95||pi.some(w=>Math.abs(y-w.x)<w.w/2+1.1&&Math.abs(M)<w.d/2+1.2)||p.some(([w,S,b])=>w===x&&Math.abs(S-y)<2.3&&Math.abs(b-M)<.5)||g.some(([w,S,b])=>w===x&&Math.abs(S-y)<1.35&&Math.abs(b-M)<.55)||n.hang(t()<.6?"m_hammock":"hammock_empty",x,y+(t()-.5)*.1,M+(t()-.5)*.06,t()<.5?0:Ps,{minor:!1,state:"dark"})}}function Q0(n){let t=new qt,e={hips:[],knees:[],shoulders:[],elbows:[]},i=(r,o,a,l,c,u)=>{let f=new qt;f.position.set(a,l,c);let m=n(u);return m&&f.add(m),r.add(f),o.push(f),f},s=n("body");s&&t.add(s);for(let r of[1,-1])i(i(t,e.shoulders,0,1.375,r*.2,"uarm"),e.elbows,0,-.28,0,"farm"),i(i(t,e.hips,0,.9,r*.092,"thigh"),e.knees,0,-.415,0,"shin");return{root:t,joints:e}}function Sf(n,t,e){for(let i of[0,1]){let s=t+i*Math.PI,r=Math.sin(s);n.hips[i].rotation.z=r*e,n.knees[i].rotation.z=-Math.max(0,Math.cos(s))*e*1.5-.04,n.shoulders[i].rotation.z=-r*e*.8,n.elbows[i].rotation.z=.18+e*.7+Math.max(0,-r)*e*.4}}function tg(){let n=Oi("figure"),{root:t,joints:e}=Q0(i=>{let s=new di(ze(`w_sailor_${i}`).geometry,n,1);return s.setMatrixAt(0,new ht),s.setColorAt(0,new bt("#2f4c86")),s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,s});return e.ankles=e.knees.map(i=>{let s=i.children[0],r=s.geometry,o=r.attributes.position,a=r.index.array,l=[],c=[];for(let p=0;p<a.length;p+=3){let g=[a[p],a[p+1],a[p+2]],x=g.reduce((d,v)=>d+o.getY(v),0)/3,h=x<-.3&&g.every(d=>Math.hypot(o.getX(d),o.getZ(d))<.04);(x<-.385||h)&&c.push(...g),(x>=-.385||h)&&l.push(...g)}let u=p=>{let g=new Zt;for(let[x,h]of Object.entries(r.attributes))g.setAttribute(x,h);return g.setIndex(p),g.boundingSphere=r.boundingSphere,g.boundingBox=r.boundingBox,g},f=new di(u(c),n,1),m=new qt;return f.setMatrixAt(0,new ht),f.setColorAt(0,new bt("#2f4c86")),f.castShadow=f.receiveShadow=!0,f.frustumCulled=!1,s.geometry=u(l),m.position.y=-.4,f.position.y=.4,m.add(f),i.add(m),m}),t.userData.joints=e,t}var J0=["hold","orlop","lower","middle","upper","qd","poop"],Gh=class{constructor(t,e){this.map=e;let i=this.r=gi(74),s=[["qd","officer"],["qd","marine"],["qd","sailor"],["qd","sailor"],["qd","sailor"],["poop","officer"],["poop","sailor"],["upper","sailor"],["upper","sailor"],["upper","marine"],["upper","sailor"],["middle","sailor"],["middle","sailor"],["middle","sailor"],["middle","officer"],["lower","sailor"],["lower","sailor"],["lower","sailor"],["lower","sailor"],["orlop","sailor"],["orlop","sailor"],["hold","sailor"]];this.men=s.map(([r,o])=>({level:r,kind:o,x:0,z:0,ry:i()*6,phase:i()*6,wait:i()*3,amp:0,placed:!1,speed:.75+i()*.35,color:oo[Math.floor(i()*oo.length)]}));for(let r of this.men)r.home=r.level;for(let r of this.men)r.first=this.men.find(o=>o.level===r.level)===r;this.kinds={};for(let r of["sailor","officer","marine"]){let o=this.men.filter(f=>f.kind===r),a=f=>Array.from({length:f},()=>new ht),l=(f,m)=>{let p=mi(`w_${r}_${f}`,a(o.length*m),{cull:!1,material:Oi("figure"),colors:o.flatMap(g=>Array(m).fill(g.color))});return t.add(p),p},{root:c,joints:u}=Q0(()=>new ge);this.kinds[r]={men:o,root:c,joints:u,mesh:{body:l("body",1),uarm:l("uarm",2),farm:l("farm",2),thigh:l("thigh",2),shin:l("shin",2)}}}this.version=-1}clearLine(t,e,i,s,r){let o=Math.ceil(Math.hypot(s-e,r-i)/.12);for(let a=0;a<=o;a++)if(!this.map.free(t,e+(s-e)*a/o,i+(r-i)*a/o))return!1;return!0}ladder(t){let e=J0.indexOf(t.home),i=[];return this.map.portals.forEach((s,r)=>{for(let o of[!0,!1]){if((o?s.lo:s.hi)!==t.level||Math.abs(J0.indexOf(o?s.hi:s.lo)-e)>1||this.busy(r))continue;let a=o?s.foot:s.top;Math.hypot(a.x-t.x,a.z-t.z)<9&&this.clearLine(t.level,t.x,t.z,a.x,a.z)&&i.push({i:r,p:s,up:o,x:a.x,z:a.z})}}),i[Math.floor(this.r()*i.length)]}busy(t){let e=this.map.portals[t],i=this.sailor;return this.men.some(s=>s.on?.i===t||s.to?.i===t)||!!i&&(i.climb?.f===e||[[e.lo,e.foot],[e.hi,e.top]].some(([s,r])=>i.level===s&&Math.hypot(i.x-r.x,i.z-r.z)<1.5))}place(t){for(let e=0;e<400;e++){let i=-26+this.r()*51,s=(this.r()-.5)*12;if(this.map.free(t.level,i,s)&&this.clearLine(t.level,i-.6,s,i+.6,s)){t.x=i,t.z=s,t.placed=!0,t.to=null;return}}t.placed=!1}update(t,e){if(this.map.version!==this.version){this.version=this.map.version;for(let s of this.men)!s.on&&(!s.placed||!this.map.free(s.level,s.x,s.z))&&this.place(s)}let i=new ht().makeScale(0,0,0);for(let s of Object.values(this.kinds)){s.men.forEach((r,o)=>{let a=this.eye&&Math.hypot(this.eye.x-r.x,this.eye.z-r.z)<.9&&Math.abs(this.eye.y-Bi(r.level,r.x,r.z)-1)<1.2,l=r.placed&&!a&&(e(r.level)||r.on&&e(r.on.next))&&(this.below!==!1||["qd","poop"].includes(r.level)||r.first);if(r.on&&!l&&(r.level=r.on.next,r.x=r.on.climb.end.x,r.z=r.on.climb.end.z,r.on=null),r.on){let f=r.on.climb,m=f.move(t*.85,!1,s.joints,r.ry);r.ry=m.yaw,r.x=m.x,r.z=m.z,s.root.position.set(m.x,m.y,m.z),s.root.rotation.y=m.yaw,s.root.updateMatrixWorld(!0),f.done&&(r.level=r.on.next,r.x=f.end.x,r.z=f.end.z,r.on=null,r.wait=0,r.amp=0)}else if(l){let f=!1;if(r.to){let m=r.to.x-r.x,p=r.to.z-r.z,g=Math.hypot(m,p);if(g<.1&&r.to.p){let{i:x,p:h,up:d}=r.to,v=new to(h,d,{x:r.x,y:Bi(r.level,r.x,r.z),z:r.z});v.t=1,r.on={i:x,climb:v,next:d?h.hi:h.lo},r.to=null}else if(g<.1)r.to=null,r.wait=1.5+this.r()*5;else{let x=Math.min(g,r.speed*t),h=Math.atan2(-p,m),d=Math.atan2(Math.sin(h-r.ry),Math.cos(h-r.ry));r.ry+=d*Math.min(1,t*5),Math.abs(d)<.9&&(r.x+=m/g*x,r.z+=p/g*x,f=!0)}}else if((r.wait-=t)<0){r.wait=.4;let m=r.kind!=="marine"&&this.below!==!1&&this.r()<.1?this.ladder(r):null,p=this.r()*6.28,g=1.5+this.r()*7,x=r.x+Math.cos(p)*g,h=r.z+Math.sin(p)*g*.6;r.to=m??(this.clearLine(r.level,r.x,r.z,x,h)?{x,z:h}:null)}r.amp+=((f?.42:0)-r.amp)*Math.min(1,t*7),r.phase+=t*6.3*r.speed;for(let m of s.joints.shoulders)m.rotation.x=0;Sf(s.joints,r.phase,r.amp),s.root.position.set(r.x,Bi(r.level,r.x,r.z),r.z),s.root.rotation.y=r.ry,s.root.updateMatrixWorld(!0)}let c=s.joints,u=(f,m,p)=>f.setMatrixAt(m,l?p.matrixWorld:i);u(s.mesh.body,o,s.root);for(let f of[0,1])u(s.mesh.uarm,o*2+f,c.shoulders[f]),u(s.mesh.farm,o*2+f,c.elbows[f]),u(s.mesh.thigh,o*2+f,c.hips[f]),u(s.mesh.shin,o*2+f,c.knees[f])});for(let r of Object.values(s.mesh))r.instanceMatrix.needsUpdate=!0}}},Wh=class{constructor(t,e=16){let i=gi(9),s=r=>Array.from({length:r},()=>new ht);this.birds=Array.from({length:e},(r,o)=>({R:14+i()*42,h:6+i()*44,x:(i()-.6)*36,w:(.14+i()*.12)*(o%2?1:-1),p:i()*6.28,f:5+i()*3,s:1+i()*.35})),this.body=mi("gull_body",s(e),{cull:!1}),this.wing=mi("gull_wing",s(e*2),{cull:!1});for(let r of[this.body,this.wing])t.add(r);this.o=new ge,this.o.rotation.order="YXZ",this.k=new ge,this.o.add(this.k)}update(t,e){if(this.body.visible=this.wing.visible=e<.9,e>=.9)return;let i=this.o,s=this.k;this.birds.forEach((r,o)=>{let a=r.p+t*r.w,l=r.R*(1+.15*Math.sin(a*2.3+r.p));i.position.set(r.x+Math.cos(a)*l,r.h+Math.sin(t*.35+r.p)*2.2,Math.sin(a)*l),i.rotation.set(-.35*Math.sign(r.w),Math.atan2(-Math.cos(a)*r.w,-Math.sin(a)*r.w),.05*Math.sin(t+r.p)),i.scale.setScalar(r.s);let c=Math.max(0,Math.sin(t*.5+r.p*3)),u=.12+Math.sin(t*r.f+r.p)*.55*c;s.rotation.set(0,0,0),s.scale.set(1,1,1),i.updateMatrixWorld(!0),this.body.setMatrixAt(o,i.matrixWorld),s.rotation.set(-u,0,0),s.updateMatrixWorld(!0),this.wing.setMatrixAt(o*2,s.matrixWorld),s.rotation.set(Math.PI+u,0,0),s.updateMatrixWorld(!0),this.wing.setMatrixAt(o*2+1,s.matrixWorld)}),this.body.instanceMatrix.needsUpdate=this.wing.instanceMatrix.needsUpdate=!0}};function eg(n,t){let e=gi(12),i=()=>new bt(["#efe8d6","#9fb2c6","#c98f7a","#d8cfb8","#2c3f66"][Math.floor(e()*5)]),s=(c,u,f)=>{if(!f.length)return;let m=mi(u,f,{material:Oi("alive"),colors:f.map(i)});c.add(m)},r=[],o=(c,u,f,m)=>new ht().makeRotationY(m).setPosition(c,u,f);for(let c of Object.values(n.masts)){for(let f of Object.values(c.yards)){if(f.name==="royal"||f.name==="course"&&c.name==="mizzen")continue;let m={m_yard1:[],m_yard2:[]};for(let g of f.name==="topsail"?[-.3,-.21,.24,.33]:[-.22,.26]){let x=g*f.L,h=x/(f.L*.47),d=-f.r-.9*(1-h*h)-.15;m[e()<.5?"m_yard1":"m_yard2"].push(o(-.36,Math.min(d,-.85),x,0))}let p=new qt;p.visible=!1,f.group.add(p),r.push({kind:f.name,group:p,until:-1});for(let[g,x]of Object.entries(m))s(p,g,x)}let u=c.h;s(c.group,"m_lookout",[o(u.topLen*.3,u.topY+.28,u.topW*.2,.3)]),s(c.group,"m_stand",[o(-u.topLen*.36,u.topY+.28,-u.topW*.18,2)])}let a={m_climb:[],m_climb2:[]},l=new A(0,1,0);for(let[c,u,f,m]of[["main",.35,1,3],["main",.6,-1,4],["fore",.45,1,3],["fore",.25,-1,2],["mizzen",.4,1,2]]){let p=t.colliders[c].lower,g=p.length/2,[x,h]=p[(f>0?0:g)+m],d=x.clone().lerp(h,u),v=h.clone().sub(x).normalize(),y=new A(1,0,0).addScaledVector(v,-v.x).normalize(),_=new A().crossVectors(v,y);_.z*f>0&&(_.negate(),y.negate());let M=new ht().makeBasis(_,v,y).setPosition(d.addScaledVector(_,-.2));a[e()<.5?"m_climb":"m_climb2"].push(M)}for(let[c,u]of Object.entries(a))s(n.group,c,u);return r}var Xh=.24,Fa=-31,za=-8.6,Fn=.1,Js=620,qh=172;function OM(n){switch(n){case"hold":return[-20.6,19.6];case"orlop":return[li(Jt.orlop)+.5,Ci(Jt.orlop)-.7];case"lower":case"middle":return[li(Jt[n])+.45,Ci(Jt[n])-.6];case"upper":return[li(Jt.upper)+.8,Ci(Jt.upper)-.8];case"qd":return[li(Jt.qd)+.6,Ci(Jt.qd)-.6];default:return[li(Jt.poop)+.6,xe-.15]}}function BM(n,t,e){let{door:i,floor:[s,r],wall:o}=Ri,a=Mt(n,e+.5);return n>s&&n<r&&t>a+Xh+.02&&t<a+r0(n)-o-Xh||Math.abs(n-i.x)<i.w/2-Xh-.03&&t>a-ii-.4&&t<a+.4}var Yh=class{constructor(){this.grids=Object.fromEntries(yi.map(t=>[t,new Uint8Array(Js*qh)])),this.portals=[],this.version=-1}cell(t,e){let i=Math.floor((t-Fa)/Fn),s=Math.floor((e-za)/Fn);return i<0||s<0||i>=Js||s>=qh?-1:s*Js+i}free(t,e,i){let s=this.cell(e,i);return s>=0&&this.grids[t][s]===1}sync(t){this.version!==t.layoutVersion&&(this.version=t.layoutVersion,this.build(t))}build(t){let e=Eh(),i={},s=!!t.isCleared;for(let r of yi){let o=s&&r!=="orlop"&&r!=="hold";i[r]=[...e[r].fixed.filter(a=>!a.gun),...o?[]:e[r].walls]}for(let r of t.guns.ports)i[r.tier.deck].push(Ua(r,r.side,(t.guns.out(r)+.9)/1.6));for(let r of t.stock.solids)Na(r.state,t.when)&&i[r.level].push(r);this.portals=eo(),this.shapes=i;for(let r of yi){let o=this.grids[r],[a,l]=OM(r),c=r;for(let u=0;u<Js;u++){let f=Fa+(u+.5)*Fn,m=f>a&&f<l,p=r==="hold"?Pi:ct(c,f),g=Mt(f,p+.5)-ii-.32;for(let x=0;x<qh;x++){let h=za+(x+.5)*Fn,d=m&&Math.abs(h)<g;d&&r==="qd"&&f>Yr&&f<ji&&(d=Math.abs(h)>g+.32-l0+.25),!d&&Ri.decks.includes(r)&&(d=BM(f,Math.abs(h),p)),o[x*Js+u]=d?1:0}}for(let u of i[r])this.stamp(o,u)}}stamp(t,e){let i=Xh,s=Math.abs(e.c)*e.hx+Math.abs(e.s)*e.hz+i,r=Math.abs(e.s)*e.hx+Math.abs(e.c)*e.hz+i,o=e.cx-s,a=e.cx+s,l=e.cz-r,c=e.cz+r,u=Math.max(0,Math.floor((o-Fa)/Fn)),f=Math.min(Js-1,Math.floor((a-Fa)/Fn)),m=Math.max(0,Math.floor((l-za)/Fn)),p=Math.min(qh-1,Math.floor((c-za)/Fn));for(let g=u;g<=f;g++){let x=Fa+(g+.5)*Fn;for(let h=m;h<=p;h++){let d=za+(h+.5)*Fn,v=x-e.cx,y=d-e.cz,_=v*e.c+y*e.s,M=-v*e.s+y*e.c;Math.abs(_)<e.hx+i&&Math.abs(M)<e.hz+i&&(t[h*Js+g]=0)}}}},$h=class{constructor(t,e){this.figure=tg(),this.figure.visible=!1,t.add(this.figure),this.map=e,this.level="qd",this.x=-9.5,this.z=2.4,this.heading=0,this.phase=0,this.climb=null,this.target=null,this.blocked=0,this.lastPortal=null,this.version=-1}setActive(t,e){this.figure.visible=t,t&&this.rebuild(e)}rebuild(t){this.map.sync(t),this.version=t.layoutVersion,this.map.free(this.level,this.x,this.z)||this.respawn()}respawn(){for(let t of[this.level,"qd"])for(let e=0;e<12;e+=.2)for(let i=0;i<Math.PI*2;i+=.4){let s=this.x+Math.cos(i)*e,r=this.z+Math.sin(i)*e;if(this.map.free(t,s,r)){this.level=t,this.x=s,this.z=r;return}}}floorY(t=this.level,e=this.x,i=this.z){return Bi(t,e,i)}walkTo(t,e){this.target={x:t,z:e},this.blocked=0}update(t,e,i,s){s.layoutVersion!==this.version&&this.rebuild(s);let r=this.figure.userData.joints;if(this.climb){let p=this.climb,g=p.move(t,i,r,this.figure.rotation.y);if(this.x=g.x,this.z=g.z,this.figure.position.set(g.x,g.y,g.z),this.heading=this.figure.rotation.y=g.yaw,p.done){this.x=p.end.x,this.z=p.end.z,this.level=p.to,this.climb=null,this.lastPortal=p.portalKey,this.amp=0;for(let x of[0,1])r.shoulders[x].rotation.x=0,r.ankles[x].rotation.z=0}return}let o=e.x,a=e.z;if(this.target&&!o&&!a){let p=this.target.x-this.x,g=this.target.z-this.z,x=Math.hypot(p,g);x<.12?this.target=null:(o=p/x,a=g/x)}else(o||a)&&(this.target=null);let l=Math.hypot(o,a),c=0;if(l>.01){o/=l,a/=l,c=i?3.2:1.5;let p=c*t,g=this.x+o*p,x=this.z+a*p,h=!1;this.map.free(this.level,g,x)?(this.x=g,this.z=x,h=!0):this.map.free(this.level,g,this.z)?(this.x=g,h=!0):this.map.free(this.level,this.x,x)&&(this.z=x,h=!0),!h&&this.target&&(this.blocked+=t)>.5&&(this.target=null),this.heading=Math.atan2(-a,o),this.checkPortals(o,a)}let u=Math.min(1,c/1.5)*(c>2?.75:.55);if(c>0&&(this.phase+=t*(c>2?11:7.5)),this.amp=(this.amp||0)+(u-(this.amp||0))*Math.min(1,t*10),Sf(r,this.phase,this.amp),this.pose&&this.amp<.2){this.phase+=t*(this.pose==="work"?4:0);let p=this.pose==="work"?Math.sin(this.phase)*.35:0;for(let g of[0,1])r.shoulders[g].rotation.z=1.25+p+(this.pose==="helm"?g?.25:-.25:0),r.elbows[g].rotation.z=.35-p*.8}let f=this.figure.rotation.y,m=this.heading-f;m=Math.atan2(Math.sin(m),Math.cos(m)),this.figure.rotation.y=f+m*Math.min(1,t*12),this.figure.position.set(this.x,this.floorY(),this.z)}checkPortals(t,e){let i=null;this.map.portals.forEach((s,r)=>{for(let o of["foot","top"]){if((o==="foot"?s.lo:s.hi)!==this.level)continue;let a=s[o],l=o==="foot"?s.upDir:s.downDir,c=`${r}${o}`,u=Math.hypot(this.x-a.x,this.z-a.z);if(u>=.55){this.lastPortal===c&&(this.lastPortal=null);continue}this.lastPortal===c||t*l.x+e*l.z<.6||i&&i.d<u||(i={p:s,i:r,d:u,up:o==="foot"})}}),i&&(this.climb=Object.assign(new to(i.p,i.up,{x:this.x,y:this.floorY(),z:this.z}),{to:i.up?i.p.hi:i.p.lo,portalKey:`${i.i}${i.up?"top":"foot"}`}),this.target=null)}};var Zh=n=>n*Math.PI/180,Ef=n=>Math.min(1,Math.max(0,n)),ng=n=>(n+540)%360-180,HM=(n,t)=>{if(t<=n[0][0])return n[0][1];for(let e=1;e<n.length;e++)if(t<=n[e][0])return n[e-1][1]+(n[e][1]-n[e-1][1])*(t-n[e-1][0])/(n[e][0]-n[e-1][0]);return n[n.length-1][1]},jh=n=>.8+19*Math.pow(Ef(n),1.6),Tf=[.3,1.6,3.4,5.5,8,10.8,13.9,17.2,20.8],Af=n=>{let t=0;for(;t<Tf.length&&n>=Tf[t];)t++;return t},sg=["Calm","Light air","Light breeze","Gentle breeze","Moderate breeze","Fresh breeze","Strong breeze","Near gale","Gale","Strong gale"],VM=67.5,Qs={fore:[.11,.22,.33,.45],main:[.11,.22,.33,.45],mizzen:[.14,.27,.41]};function Oa(n,t){let e=Qs[n]||Qs.main,i=Math.min(t,e.length),s=Math.floor(i),r=o=>o<=0?0:e[Math.min(o,e.length)-1];return r(s)+(r(s+1)-r(s))*(i-s)}var rg={course:.3,topsail:.32,topgallant:.13,royal:.05,sprit:0,foreTopmastStaysail:.04,jib:.04,flyingJib:.03,mainTopmastStaysail:.02,mizzenStaysail:.02,spanker:.05,stunTop:.06,stunTg:.03,stunLower:.05},Kh=Object.keys(rg);function Rf(n,t){let e=Math.abs(ng(n)),s=jh(t)*(1-.2*Math.max(0,-Math.cos(Zh(e)))),r=l=>s<Tf[l]?1:0,o=e>=100?1:0,a=e<=150?1:0;return{course:1,topsail:1,topgallant:r(6),royal:r(5),sprit:1,foreTopmastStaysail:1,jib:r(7),flyingJib:r(5),mainTopmastStaysail:r(6)*a,mizzenStaysail:r(6)*a,spanker:r(7),stunTop:o*r(4),stunTg:o*r(3),stunLower:(e>=125?1:0)*r(3),reefs:3-r(5)-r(6)-r(7),lowerPorts:r(5)}}var og={course:50,topsail:50,topgallant:49,royal:48},ig={course:1,topsail:.99,topgallant:.98,royal:.97},Jh=(n,t)=>Zh(og[n]-(n==="course"?0:(n==="topsail"?5:8)*Math.max(0,(t||0)-1))),GM=[[58,0],[63,.3],[VM,.55],[80,.8],[100,.94],[130,1],[155,.95],[180,.84]];function ag(n,t,e){let i=Zh(ng(t*(1-n.anchor))),s=Math.abs(i),r=s*180/Math.PI,o=i<0?-1:1,a=1-n.anchor,l=jh(e),c=Oa("main",n.reefs||0),u=0;for(let M of Kh)u+=rg[M]*(n[`set.${M}`]??0)*(M==="topsail"?1-c:1);let f=Ef((r-55)/11),m=.6*l*Math.sqrt(u)*HM(GM,r),p=5*Math.tanh(m/5)*a,g=[-Math.cos(i)*l,-Math.sin(i)*l],x=[g[0]-p,g[1]],h=Math.hypot(...x),d=Math.abs(Math.atan2(-x[1],-x[0])),v=(Math.PI-d)/2*a,y={};for(let M of Object.keys(ig))y[M]=o*Math.min(Jh(M,n.reefs),v*ig[M]);let _=.0013*h*h*u*Math.sin(d)*Math.min(1,Math.abs(y.topsail)/Zh(og.topsail))*f;return{rel:i,U:l,force:Af(l),lee:i<0?1:-1,area:u,drive:f,speed:p,toward:g,apparent:x,apparentSpeed:h,apparentAngle:d,brace:y,heel:-o*.17*Math.tanh(_/.17),boomSwing:-o*(.06+.5*Ef((d-.6)/2.3))*a,belly:(.3+.7*Math.min(1,e))*Math.max(f,.06)*(1-.35*c),luff:(1-f)*(.2+e),waveScale:(.15+.215*l)/1.86*(1-.5*n.anchor)}}var WM={course:1.15,topsail:.68,topgallant:.45,royal:.2},Qh=class{constructor(){this.group=new qt,this.group.name="rig",this.masts={};for(let[t,e]of Object.entries(ei))this.masts[t]=this.buildMast(t,e);this.buildBowsprit(),this.buildSpankerSpars()}buildMast(t,e){let i=js(t),s=i.scale,r=i.h,{dTop:o,dTg:a}=i,l={name:t,x:e.x,scale:s,group:new qt,yards:{},h:r,r:{lower:i.rl1,top:i.rt1,tg:i.rg1},dTop:o,dTg:a},c=l.group;c.position.set(e.x,0,0),c.rotation.z=e.rake,this.group.add(c),c.add(ze(`mast_${t}`));let u=(p,g,x=0)=>new A(p,g,x),f=r.topLen,m=r.topW/2;l.local={lowerHead:u(0,r.lowerHead-.2),shroudHead:u(0,r.topY-.4),stayLower:u(0,r.topY+.4),topEdge:p=>u(-f*.1,r.topY+.15,p*m*.98),topBack:u(-f*.4,r.topY+.2),topFront:u(f*.5,r.topY+.2),topmastShroudHead:u(o,r.crossY-.3),topmastHead:u(o,r.topmastHead-.2),crossEnd:p=>u(o,r.crossY+.1,p*r.crossW/2),tgHead:u(a,r.tgHead-.2),poleHead:u(a,r.poleHead-.1),futtock:u(0,r.topY-3.2*s)};for(let p of i.yards){let g=new qt;g.position.set(p.off,p.ySet,0),g.add(ze(`yard_${t}_${p.name}`)),c.add(g),l.yards[p.name]={name:p.name,group:g,L:p.L,r:p.r,off:p.off,ySet:p.ySet,yLow:p.yLow,mast:l,headKey:p.head}}return l}buildBowsprit(){let t=new A(io.x,ct("qd",io.x)+.2,0),e=de.degToRad(io.steeve),i=new A(Math.cos(e),Math.sin(e),0),s=(l,c=0)=>t.clone().addScaledVector(i,l).add(new A(-Math.sin(e)*c,Math.cos(e)*c,0));this.group.add(ze("bowsprit")),this.bowsprit={P:s,heel:t,dir:i,steeve:e,stemPoint:s(9),fore:s(10.5,.4),cap:s(21.9,.4),jib:s(28,.8),jibEnd:s(32.2,.8),flyEnd:s(38.6,1),striker:s(22.3,-2.8)};let r=new qt;r.position.copy(s(18,-.7));let o=io.spritL,a=io.spritR;r.add(ze("yard_sprit")),this.group.add(r),this.spritYard={name:"sprit",group:r,L:o,r:a,hoist:1,brace:0,ySet:r.position.y,yLow:r.position.y,mast:null}}buildSpankerSpars(){let t=this.masts.mizzen,e=t.h,i=new qt;i.position.set(-t.r.lower-.1,e.topY-2.4,0);let s=de.degToRad(38);i.rotation.z=Math.PI-s;let r=A0;i.add(ze("gaff")),t.group.add(i);let o=new qt,a=ct("poop",-17.4)+2.3;o.position.set(-t.r.lower-.1,a,0),o.rotation.z=Math.PI-.04;let l=R0;o.add(ze("boom")),t.group.add(o),this.gaff={group:i,L:r},this.boom={group:o,L:l}}allYards(){let t=[];for(let e of Object.values(this.masts))t.push(...Object.values(e.yards));return t}applyYards(t){for(let e of Object.values(this.masts)){let i=e.yards,s=Oa(e.name,t.reefs)*(i.topsail.ySet-i.course.ySet);for(let r of Object.values(i)){let o=r.name==="course"?1:t.hoist[r.name]??1,a=r.ySet-(r.name==="course"?0:s);r.group.position.y=r.yLow+Math.max(0,a-r.yLow)*o;let l=r.name==="course"?0:(r.ySet-r.group.position.y)/(r.ySet-r.yLow),c=Jh(r.name,0)-.4*Math.max(0,l-.15),u=t.brace[r.name]*(e.name!=="mizzen"?1:r.name==="course"?.8:.95),f=Math.sign(u)*Math.min(c,Math.abs(u));r.group.rotation.y=f;let m=Math.min(1,Math.abs(f)/Jh(r.name,0));r.group.position.x=r.off+WM[r.name]*m,r.name==="royal"&&(r.group.visible=o>.02)}}this.boom.group.rotation.y=t.boomSwing,this.gaff.group.rotation.y=t.boomSwing*1.2}};var tu=null,Ba={uSunView:{value:new A(0,1,0)},uSunCol:{value:new bt(1,.95,.85)}};function qM(n){return n.onBeforeCompile=t=>{t.uniforms.uSunView=Ba.uSunView,t.uniforms.uSunCol=Ba.uSunCol,t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSunView; uniform vec3 uSunCol;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{ float back = max(0.0, -dot(normal, uSunView));
  reflectedLight.directDiffuse += diffuseColor.rgb * uSunCol * back * back * 0.22; }`)},n.customProgramCacheKey=()=>"sail-translucent",n}function xi(){if(tu)return tu;let n=(e,i=.7,s=0,r={})=>new Ce({color:e,roughness:i,metalness:s,...r}),t=e=>Ji(qM(n("#ebe2cb",.92,0,{side:Be})),"sail",e);return tu={black:n(_i.black,.6),ochre:n(_i.ochre,.6),red:n(_i.red,.75),inside:n("#c9a965",.75),carriage:n("#8a6e44",.8),gold:n(_i.gold,.35,.8),iron:n("#26282a",.55,.6),brass:n("#b58d3e",.3,.9),copper:n(_i.copper,.45,.8),spar:n("#24211d",.78),rope:Ji(n("#4a3b2b",.9),"rope"),ropeLight:Ji(n("#a48c68",.9),"rope"),canvas:t(),canvasReef:t({reefs:Qs.main,hoist:17}),canvasReefMizzen:t({reefs:Qs.mizzen,hoist:12}),furl:n("#c4b99c",.95),glass:n("#2b3a48",.15,.4,{emissive:"#000000"}),lantern:n("#ffd27a",.3,0,{emissive:"#ffb347",emissiveIntensity:0}),white:n("#eeeeee",.6)},tu}function eu(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Zt,c=0;for(let u=0;u<n.length;++u){let f=n[u],m=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),m++}if(m!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p])}if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0,f=[];for(let m=0;m<n.length;++m){let p=n[m].index;for(let g=0;g<p.count;++g)f.push(p.getX(g)+u);u+=n[m].attributes.position.count}l.setIndex(f)}for(let u in r){let f=lg(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let m=0;m<f;++m){let p=[];for(let x=0;x<o[u].length;++x)p.push(o[u][x][m]);let g=lg(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}}return l}function lg(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new te(o,e,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let f=l/e;for(let m=0,p=u.count;m<p;m++)for(let g=0;g<e;g++){let x=u.getComponent(m,g);a.setComponent(m+f,g,x)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}var XM=new ht,YM=new ht,$M=new A;function Ne(n,t,e,i=new A){return i.copy(n),t.localToWorld(i),e.worldToLocal(i)}function nu(n,t){let e=new Zt;e.setAttribute("position",new te(new Float32Array(n*t*3),3)),e.setAttribute("uv",new te(new Float32Array(n*t*2),2));let i=[];for(let s=0;s<t-1;s++)for(let r=0;r<n-1;r++){let o=s*n+r,a=o+1,l=o+n,c=l+1;i.push(o,a,c,o,c,l)}return e.setIndex(i),e}var Ha=n=>n*n*(3-2*n);function ZM(n,t){let e=xi(),i=[],s=60,r=1.35;for(let c=0;c<=s;c++){let u=-n/2+c/s*n,f=2*u/n,m=.5+.5*Math.pow(Math.max(0,1-f*f),.7),p=.9+.1*Math.abs(Math.sin(Math.PI*u/r)),g=Math.sqrt(Math.max(0,1-Math.pow(Math.abs(f),8)));i.push(new rt(Math.max(.001,t*m*p*g),u))}let o=new qt,a=new Bt(new Yo(i,12),e.furl);a.castShadow=!0,o.add(a);let l=[];for(let c=r*Math.ceil(-n/2/r+.3);c<n/2-.3;c+=r){let u=2*c/n,f=t*(.5+.5*Math.pow(Math.max(0,1-u*u),.7))*.9;l.push(new Zo(f,.022,4,14).rotateX(Math.PI/2).translate(0,c,0))}return l.length&&o.add(new Bt(eu(l),e.rope)),o}var iu=class{constructor(t,e,i,s){let r=xi();this.name=t,this.yard=e,this.foot=i,this.fullness=s,this.roach=i.yard?.13:.03,this.NU=15,this.NV=13,this.geo=nu(this.NU,this.NV),this.mesh=new Bt(this.geo,r.canvas),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,e.group.add(this.mesh);let o=e.L*.86,a=Math.min(.38,.12+e.L*.009);this.furl=ZM(o,a*1.15),this.furl.rotation.x=Math.PI/2,this.furl.position.set(.12,e.r+a*.7,0),e.group.add(this.furl),this.set=-1}update(t,e,i,s=0,r=0){let o=this.NU,a=this.NV,l=this.yard;this.setNow=t;let c=this.rf=this.reef?Oa(this.mastName,r):0,u=t>.015;this.mesh.visible=u;let f=Math.max(1-Ha(Math.min(1,t/.35)),c?.3+.7*c:0);if(this.furl.visible=f>.02,this.furl.scale.set(Math.max(.05,f),1,Math.max(.05,f)),!u)return;let m=l.L*.465,p=new A(0,-l.r,-m),g=new A(0,-l.r,m),x,h;if(this.foot.yard){let S=this.foot.yard,b=S.L*.465;x=Ne(new A(0,S.r,-b),S.group,l.group),h=Ne(new A(0,S.r,b),S.group,l.group)}else{let S=this.foot.drop();x=new A(.6,-S,-m*.74),h=new A(.6,-S,m*.74)}let d=(x.y+h.y)/2*-1;this.height=Math.max(1,d);let v=this.clearY?Math.min(.38,Math.max(this.roach,(this.clearY-l.group.position.y+d)/d)):this.roach,y=this.fullness*e*t**2.5,_=this.geo.attributes.position.array,M=this.geo.attributes.uv.array,w=Math.sin(i*2.1+l.L)*.04*e;for(let S=0;S<a;S++){let b=S/(a-1);for(let E=0;E<o;E++){let R=E/(o-1),I=S*o+E,L=p.x+(g.x-p.x)*R,N=p.y+(g.y-p.y)*R,P=p.z+(g.z-p.z)*R,k=Math.sin(Math.PI*R)*v*d,H=x.x+(h.x-x.x)*R,U=x.y+(h.y-x.y)*R+k,Q=x.z+(h.z-x.z)*R,V=b*t,j=L+(H-L)*V,tt=N+(U-N)*V,$=P+(Q-P)*V,ot=Math.sin(Math.PI*R)**.9*Math.sin(Math.PI*(.06+.82*b));j+=y*ot*(1+w*Math.sin(R*9+i*3)),j+=(1-t)*.25*Math.sin(R*Math.PI*14)*b*Math.sin(Math.PI*R);for(let ut of[0,1]){let wt=Math.hypot(R-ut,(b-1)*.7);wt<.35&&(j+=y*.06*Math.sin(wt*45+Math.atan2(b-1,R-ut)*6)*(1-wt/.35))}s>0&&(j+=s*.3*(.5+.5*Math.sin(i*9+R*7+b*4))*Math.sin(Math.PI*R)*b),_[I*3]=j,_[I*3+1]=tt,_[I*3+2]=$,M[I*2]=$/2,M[I*2+1]=this.reef?1-(c+(1-c)*b):tt/4}}(this.colliders?.length||this.stays?.length)&&this.drape(_),this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.uv.needsUpdate=!0,this.geo.computeVertexNormals()}drape(t){let e=XM.copy(this.space.matrixWorld).invert().multiply(this.yard.group.matrixWorld),i=YM.copy(e).invert(),s=$M,r=.2+(this.kind==="topsail"?.45:.25)*this.setNow,o=3,a=this.foot.yard?Ha(Math.min(1,this.setNow/.4)):1;for(let l=0;l<t.length;l+=3){s.set(t[l],t[l+1],t[l+2]).applyMatrix4(e);let c=s.x,u=l/3,f=u%this.NU/(this.NU-1),m=Math.floor(u/this.NU)/(this.NV-1),p=this.foot.yard?Ha(Math.min(1,m*8))*Ha(Math.min(1,Math.hypot(Math.min(f,1-f),1-m)*7)):1,g=-1/0;for(let[h,d]of this.colliders){if(s.y<Math.min(h.y,d.y)||s.y>Math.max(h.y,d.y)||Math.sign(s.z)!==Math.sign(h.z))continue;let v=(s.y-h.y)/(d.y-h.y),y=h.x+(d.x-h.x)*v,_=Math.abs(h.z+(d.z-h.z)*v),M=Math.abs(s.z)-_,w=Math.max(0,1+(M<0?M/o:this.foot.yard?-M/2.2:0));if(w<=0)continue;let S=y+r;s.x<S&&(g=Math.max(g,s.x+(S-s.x)*w*w*(3-2*w)))}let x=!1;g>s.x&&(s.x=g,x=!0);for(let[h,d]of this.stays||[]){if(s.y<Math.min(h.y,d.y)||s.y>Math.max(h.y,d.y))continue;let v=(s.y-h.y)/(d.y-h.y),y=h.x+(d.x-h.x)*v,_=h.z+(d.z-h.z)*v,M=1-Math.min(1,Math.abs(s.z-_)/2.2),w=y-.3;M>0&&s.x>w&&(s.x-=(s.x-w)*M*M*(3-2*M),x=!0)}x&&(s.x=c+(s.x-c)*a*p,s.applyMatrix4(i),t[l]=s.x,t[l+1]=s.y,t[l+2]=s.z)}}},Cf=class{constructor(t,e,i,s,r,o){this.name=t,this.tack=i,this.head=s,this.clew=r,this.fullness=o,this.NU=12,this.NV=9,this.geo=nu(this.NU,this.NV),this.mesh=new Bt(this.geo,xi().canvas),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,e.add(this.mesh)}update(t,e,i,s=1){if(this.mesh.visible=t>.015,!this.mesh.visible)return;let r=this.tack,o=r.clone().lerp(this.head,t),a=this.clew.clone();a.z=Math.abs(a.z)*s;let l=r.clone().lerp(a,.15+.85*t);this.side=s;let c=new A().subVectors(o,r).cross(new A().subVectors(l,r)).normalize();c.z*s<0&&c.negate();let u=o.distanceTo(r),f=this.fullness*e*t*u*.06,m=this.geo.attributes.position.array,p=this.geo.attributes.uv.array,g=this.NU,x=this.NV,h=new A,d=new A;for(let v=0;v<x;v++){let y=v/(x-1);for(let _=0;_<g;_++){let M=_/(g-1);d.copy(r).lerp(l,M),h.copy(d).lerp(o,y);let w=Math.sin(Math.PI*M)*Math.sin(Math.PI*Math.min(1,y*.9+.08))*(1-y*.4);h.addScaledVector(c,f*w*(1+.03*Math.sin(i*3+M*8)));let S=v*g+_;m[S*3]=h.x,m[S*3+1]=h.y,m[S*3+2]=h.z,p[S*2]=M*r.distanceTo(this.clew)/2,p[S*2+1]=y*u/4}}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.uv.needsUpdate=!0,this.geo.computeVertexNormals()}},Pf=class{constructor(t,e,i){this.name="spanker",this.mast=t,this.gaff=e,this.boom=i,this.NU=12,this.NV=12,this.geo=nu(this.NU,this.NV),this.mesh=new Bt(this.geo,xi().canvas),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,t.group.add(this.mesh);let s=xi();this.brail=new Bt(new qo(.35,1,4,8),s.furl),this.brail.castShadow=!0,t.group.add(this.brail)}update(t,e,i,s=1){let r=this.mast.group,o=Ne(new A(.3,-.15,0),this.gaff.group,r),a=Ne(new A(this.gaff.L-.3,-.15,0),this.gaff.group,r),l=Ne(new A(.3,.2,0),this.boom.group,r),c=Ne(new A(this.boom.L-2,.2,0),this.boom.group,r),u=1-Ha(Math.min(1,t/.4));this.brail.visible=u>.02;let f=o.clone().lerp(l,.5).add(new A(-.5,0,0));if(this.brail.position.copy(f),this.brail.scale.set(u,(o.y-l.y-.7)/1.7,u),this.mesh.visible=t>.015,!this.mesh.visible)return;let m=new A(0,0,s),p=this.geo.attributes.position.array,g=this.geo.attributes.uv.array,x=this.NU,h=this.NV,d=new A,v=new A,y=new A,_=1.3*e*t;for(let M=0;M<h;M++){let w=M/(h-1);for(let S=0;S<x;S++){let b=S/(x-1)*t;d.copy(l).lerp(c,b),v.copy(o).lerp(a,b),y.copy(d).lerp(v,w);let E=Math.sin(Math.PI*Math.min(1,b/Math.max(t,.01)))*Math.sin(Math.PI*(.08+.84*w));y.addScaledVector(m,_*E+(1-t)*.2*Math.sin(b*30));let R=M*x+S;p[R*3]=y.x,p[R*3+1]=y.y,p[R*3+2]=y.z,g[R*2]=y.x/2,g[R*2+1]=y.y/4}}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.uv.needsUpdate=!0,this.geo.computeVertexNormals()}},Va=class{constructor(t,e,i,s,r=null){this.name=t,this.yard=e,this.footYard=i,this.side=s,this.lower=r,this.NU=8,this.NV=10,this.geo=nu(this.NU,this.NV),this.mesh=new Bt(this.geo,xi().canvas),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,e.group.add(this.mesh),r&&(this.boom=new Bt(new jn(.11,.08,1,8).translate(0,.5,0).rotateZ(-Math.PI/2),xi().spar),this.boom.castShadow=!0,r.parent.add(this.boom))}update(t,e,i){let s=t>.02;if(this.mesh.visible=s,this.boom&&(this.boom.visible=s),!s)return;let r=this.yard,o=this.side,a=r.L,l=a*.465,c=a/2+2.4*r.mast.scale,u=Math.min(c-l+.6,a*.32),f=new A(.25,-r.r,o*l),m=new A(.25,-r.r,o*(l+u*t)),p,g;if(this.footYard){let w=this.footYard,S=w.L/2+2.4*w.mast.scale;p=Ne(new A(.25,w.r,o*w.L*.465),w.group,r.group),g=Ne(new A(.25,w.r,o*(w.L*.465+(S-w.L*.465)*t)),w.group,r.group)}else{let{root:w,dropTo:S,reach:b}=this.lower,E=l*.78+.6;p=new A(.6,-S(),o*E),g=new A(.6,-S(),o*(E+b*t));let R=Ne(w.clone(),this.lower.parent,this.lower.parent),I=Ne(g.clone(),r.group,this.lower.parent);this.boom.position.copy(R),this.boom.scale.set(R.distanceTo(I),1,1),this.boom.quaternion.setFromUnitVectors(new A(1,0,0),I.clone().sub(R).normalize())}let x=this.geo.attributes.position.array,h=this.geo.attributes.uv.array,d=this.NU,v=this.NV,y=new A,_=new A,M=new A;for(let w=0;w<v;w++){let S=w/(v-1);for(let b=0;b<d;b++){let E=b/(d-1);_.copy(f).lerp(m,E),M.copy(p).lerp(g,E),y.copy(_).lerp(M,S),y.x+=1.1*e*t*Math.sin(Math.PI*E)*Math.sin(Math.PI*(.06+.82*S));let R=w*d+b;x[R*3]=y.x,x[R*3+1]=y.y,x[R*3+2]=y.z,h[R*2]=y.z/2,h[R*2+1]=y.y/4}}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.uv.needsUpdate=!0,this.geo.computeVertexNormals()}};function cg(n,t){let e={square:[],stay:[],spanker:null},i={course:1.7,topsail:2,topgallant:1.3,royal:.8};for(let v of Object.values(n.masts)){let y=v.yards,_=(M,w)=>{if(!y[M]||!w&&M!=="course")return;let S=w?{yard:w}:{drop:()=>y.course.group.position.y-(De(v.x)+2.2)},b=new iu(`${v.name}-${M}`,y[M],S,i[M]*v.scale);b.mastName=v.name,b.kind=M,M==="topsail"&&(b.clearY=v.h.topY+1),M==="topgallant"&&(b.clearY=v.h.crossY+.4),M==="topsail"&&(b.reef=!0,b.mesh.material=v.name==="mizzen"?xi().canvasReefMizzen:xi().canvasReef),e.square.push(b)};v.name!=="mizzen"&&_("course"),_("topsail",y.course),_("topgallant",y.topsail),_("royal",y.topgallant)}{let v=n.spritYard,y=new iu("spritsail",v,{drop:()=>3},.8);y.kind="sprit",e.square.push(y)}let s=n.bowsprit,r=n.masts.fore,o=n.masts.main,a=n.masts.mizzen;n.group.updateMatrixWorld(!0);let l=(v,y)=>Ne(v.local[y].clone(),v.group,n.group),c=(v,y,_,M,w)=>{let S=new Cf(v,n.group,y,_,M,w);S.kind=v,e.stay.push(S)},u=(v,y,_)=>v.clone().lerp(y,_),f=l(r,"topmastShroudHead"),m=l(r,"tgHead"),p=f.clone().add(new A(.8,0,0));c("foreTopmastStaysail",u(s.cap,p,.04),u(s.cap,p,.82),new A(r.x+4.5,ct("qd",24)+5,1.8),1),c("jib",u(s.jibEnd,f,.05),u(s.jibEnd,f,.78),new A(r.x+7,ct("qd",24)+8,4),1),c("flyingJib",u(s.flyEnd,m,.04),u(s.flyEnd,m,.62),new A(r.x+10.5,ct("qd",24)+13,6),.9);let g=l(o,"topmastShroudHead"),x=l(r,"lowerHead");c("mainTopmastStaysail",u(x,g,.14),u(x,g,.85),new A(o.x+4.5,o.h.topY+1.5,.6),.9);let h=l(a,"topmastShroudHead"),d=l(o,"topBack");c("mizzenStaysail",u(d,h,.14),u(d,h,.8),new A(a.x+3,a.h.topY+.5,.6),.8),e.spanker=new Pf(a,n.gaff,n.boom),e.stun=[];for(let v of[r,o]){let y=v.yards;for(let _ of[1,-1]){let M=(w,S)=>{S.kind=w,S.mastName=v.name,e.stun.push(S)};if(M("stunTop",new Va(`${v.name}-topmast-stunsail`,y.topsail,y.course,_)),M("stunTg",new Va(`${v.name}-topgallant-stunsail`,y.topgallant,y.topsail,_)),v===r){let w=ct("upper",v.x)+1.95;M("stunLower",new Va("fore-lower-stunsail",y.course,null,_,{parent:n.group,root:new A(v.x+.5,w+.4,_*(Mt(v.x+.5,w)+.9)),dropTo:()=>y.course.group.position.y-(De(v.x)+1.4),reach:7.5}))}}}return e}function hg(n,t,e,i,s=!1){let r=new Float32Array(n*t*3),o=new Float32Array(n*t*2);for(let c=0;c<t;c++)for(let u=0;u<n;u++){let f=c*n+u,m=e(u,c);r[f*3]=m[0],r[f*3+1]=m[1],r[f*3+2]=m[2];let p=i?i(u,c,m):[u/(n-1),c/(t-1)];o[f*2]=p[0],o[f*2+1]=p[1]}let a=[];for(let c=0;c<t-1;c++)for(let u=0;u<n-1;u++){let f=c*n+u,m=f+1,p=f+n,g=p+1;s?a.push(f,g,m,f,p,g):a.push(f,m,g,f,g,p)}let l=new Zt;return l.setAttribute("position",new te(r,3)),l.setAttribute("uv",new te(o,2)),l.setIndex(a),l.computeVertexNormals(),l}var ug=new A(0,1,0);function If(n,t,e,i,s=ug){let r=new A().subVectors(t,n),o=r.length(),a=new Fi(o,i,e),l=r.clone().normalize(),c=new A().crossVectors(l,s);c.lengthSq()<1e-6&&c.set(0,0,1),c.normalize();let u=new A().crossVectors(c,l),f=new ht().makeBasis(l,u,c);return f.setPosition(n.clone().add(t).multiplyScalar(.5)),a.applyMatrix4(f),a}function hi(n,t,e,i=e,s=10){let r=new A().subVectors(t,n),o=r.length(),a=new jn(i,e,o,s,1),l=new Ve().setFromUnitVectors(ug,r.clone().normalize());return a.applyQuaternion(l),a.translate((n.x+t.x)/2,(n.y+t.y)/2,(n.z+t.z)/2),a}function tr(n){let t=n.map(e=>e.index?e.toNonIndexed():e);for(let e of t)e.attributes.uv||e.setAttribute("uv",new te(new Float32Array(e.attributes.position.count*2),2)),e.attributes.normal||e.computeVertexNormals();return eu(t)}var dg=new A(0,1,0),Sn=class{constructor(t,e,i){let s=new jn(1,1,1,6,1,!0);s.translate(0,.5,0),this.mesh=new di(s,e,i),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,t.add(this.mesh),this.capacity=i,this._m=new ht,this._q=new Ve,this._s=new A,this._d=new A}begin(){this.n=0,this.segs=[],this.tag=""}add(t,e,i){if(this.n>=this.capacity||this.gone?.(t,e,this.tag))return;let s=[t.clone(),e.clone(),this.tag,i];s.at=this.n,this.segs.push(s);let r=this._d.subVectors(e,t),o=r.length();o<1e-4||(this._q.setFromUnitVectors(dg,r.multiplyScalar(1/o)),this._s.set(i,o,i),this._m.compose(t,this._q,this._s),this.mesh.setMatrixAt(this.n++,this._m))}addSag(t,e,i,s=.02,r=4){let o=t.distanceTo(e),a=t.clone();for(let l=1;l<=r;l++){let c=l/r,u=t.clone().lerp(e,c);u.y-=s*o*4*c*(1-c),this.add(a,u,i),a=u}}end(){this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0}without(t){if(this.whole??=this.mesh.instanceMatrix.array.slice(0,this.n*16),this.mesh.instanceMatrix.array.set(this.whole),t)for(let e of this.segs)t(e[0],e[1],e[2])&&this.mesh.instanceMatrix.array.fill(0,e.at*16,e.at*16+16);this.mesh.instanceMatrix.needsUpdate=!0}},Ga=class{constructor(t,e){this.mesh=new di(La("rig_block"),Oi(),e),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,t.add(this.mesh),this.capacity=e,this._m=new ht,this._q=new Ve}begin(){this.n=0}add(t,e,i=.35,s=1){if(this.n>=this.capacity||this.gone?.(t,e,""))return;let r=new A().subVectors(e,t),o=r.length();if(o<.001)return;r.multiplyScalar(1/o);let a=t.clone().addScaledVector(r,Math.min(i,o*.5));this._q.setFromUnitVectors(dg,r),this._m.compose(a,this._q,new A(s,s,s)),this.mesh.setMatrixAt(this.n++,this._m)}end(){this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0}},su=class{constructor(t){let e=xi();this.rig=t,this.space=t.group,this.standing=new Sn(this.space,e.rope,9e3),this.running=new Sn(this.space,e.ropeLight,600),this.sailLines=new Sn(this.space,e.ropeLight,7e3),this.blocks=new Ga(this.space,400),this.sailLines.mesh.castShadow=!1,this.fittings=new qt,this.space.add(this.fittings),t.group.updateMatrixWorld(!0),this.colliders={},this.buildStanding(e)}P(t,e,...i){let s=t.local[e],r=typeof s=="function"?s(...i):s.clone();return Ne(r,t.group,this.space)}L(t,e){return Ne(e,t.group,this.space)}buildStanding(t){let e=this.standing;e.begin();let i=this.rig,s=[],r=[],o=[],a=(y,_,M)=>new A(y,_,M),l=(y,_,M,w,S,b)=>{for(let E=0;E<y.length-1;E++){let[R,I]=y[E],[L,N]=y[E+1];for(let P=M;P<w;P+=S){let k=(P-R.y)/(I.y-R.y),H=(P-L.y)/(N.y-L.y);k<0||k>1||H<0||H>1||e.add(R.clone().lerp(I,k),L.clone().lerp(N,H),b)}}};for(let y of Object.values(i.masts)){let _=y.scale,M=this.colliders[y.name]={lower:[],lowerHead:[],futtock:[],topmast:[],tg:[],backstay:[]},w=y.name==="main"?9:y.name==="fore"?8:6,S=y.x+.4*_,b=Math.max(y.x-7.8*_,y.name==="mizzen"?-21.9:-99),E=ct("upper",y.x)+1.95;for(let R of[1,-1]){let I=Mt(S,E),L=Mt(b,E);s.push(If(a(S,E,R*(I+.5)),a(b,E,R*(L+.5)),1.2,.2));let N=[],P=[],k=this.P(y,"shroudHead");for(let ut=0;ut<w;ut++){let wt=S-.3-ut*(S-b-.6)/(w-1),At=Mt(wt,E)+1.05,X=a(wt,E+.2,R*At),K=a(wt,E+1.25,R*(At-.03));r.push(X,K),e.tag=`${y.name} lanyard`,e.add(X,K,.025);let ft=Zr[2],Nt=Math.round((wt-ft.x0)/ft.dx-.5),F=ft.x0+(Nt+.5)*ft.dx,lt=F+Math.max(-.7,Math.min(.7,wt-F)),Ut=Mt(lt,E-2.6)+.12;o.push([X.clone().add(a(0,-.15,0)),a(lt,E-2.6,R*Ut)]);let Pt=k.clone().add(a(0,0,R*(y.r.lower+.12)));e.tag=`${y.name} lower shroud`;let Yt=y.h.topY-2.3*_,jt=K.clone().lerp(Pt,(Yt-K.y)/(Pt.y-K.y));jt.z=R*Math.max(y.r.lower+.3,Math.abs(jt.z)*.48);let Wt=.06*(.8+.2*_);e.add(K,jt,Wt),e.add(jt,Pt,Wt),M.lower.push([K,jt]),M.lowerHead.push([jt,Pt]),N.push([K,jt]),P.push(jt)}if(e.tag=`${y.name} futtock stave`,e.add(P[0],P[w-1],.045),R===1)for(let ut=2;ut<w;ut++)e.add(P[ut],P[ut].clone().multiply(a(1,1,-1)),.02);e.tag=`${y.name} lower ratline`,l(N,null,E+1.8,P[0].y-.1,.42,.016);let H=[],U=y.h;for(let ut=0;ut<4;ut++){let wt=-U.topLen*(.45-ut*.1),At=this.L(y,a(wt,U.topY+.2,R*U.topW*.48));r.push(At);let X=P[0].clone().lerp(P[w-1],(3-ut)/3);e.tag=`${y.name} futtock shroud`,e.add(At,X,.035),M.futtock.push([X,At]),e.tag=`${y.name} topmast shroud`;let K=this.L(y,a(y.dTop,U.crossY-.3,R*.3));e.add(At.clone().add(a(0,.9,0)),K,.045),M.topmast.push([At.clone().add(a(0,.9,0)),K],[At,At.clone().add(a(0,.9,0))]),e.add(At,At.clone().add(a(0,.9,0)),.02),H.push([At.clone().add(a(0,.9,0)),K])}e.tag=`${y.name} topmast ratline`,l(H,null,U.topY+1.6,U.crossY-1.2,.4,.013),e.tag=`${y.name} topgallant shroud`;let Q=this.P(y,"crossEnd",R),V=this.L(y,a(y.dTg,U.tgHead-.4,R*.14));e.add(Q.clone().add(a(-.5,0,0)),V,.03),e.add(Q.clone().add(a(-1.1,0,0)),V,.03),M.tg.push([Q.clone().add(a(-.5,0,0)),V],[Q.clone().add(a(-1.1,0,0)),V]),e.tag=`${y.name} backstay`;let j=E+.15,tt=ut=>{if(y.name==="mizzen"){let At=-24.3-ut*.7,X=De(At)-.3;return a(At,X,R*(Mt(At,X)+.6))}let wt=b-.9-ut*1.1;return a(wt,j,R*(Mt(wt,j)+.9))};for(let ut=0;ut<2;ut++){let wt=tt(ut);r.push(wt),s.push(If(wt.clone().add(a(.4,-.1,-R*.6)),wt.clone().add(a(-.4,-.1,-R*.6)),1.2,.2));let At=this.L(y,a(y.dTop,U.topmastHead-.6,R*.25));e.add(wt,At,.05),M.backstay.push([wt,At])}let $=this.L(y,a(y.dTg,U.tgHead-.3,R*.12)),ot=this.L(y,a(y.dTg,U.poleHead-.2,R*.1));e.add(tt(2),$,.035),e.add(tt(2),ot,.025),M.backstay.push([tt(2),$],[tt(2),ot])}}let c=i.bowsprit,u=i.masts.fore,f=i.masts.main,m=i.masts.mizzen,p=[["fore stay",this.P(u,"stayLower"),c.P(14.5,.4),.13],["fore preventer stay",this.P(u,"stayLower").add(a(0,-.3,0)),c.P(16.8,.4),.1],["fore topmast stay",this.P(u,"topmastShroudHead").add(a(.8,0,0)),c.cap,.08],["jib stay",this.P(u,"topmastShroudHead"),c.jibEnd,.06],["fore topgallant stay",this.P(u,"tgHead"),c.flyEnd,.045],["fore royal stay",this.P(u,"poleHead"),c.flyEnd,.03],["main stay",this.P(f,"stayLower"),a(u.x+2.2,ct("qd",u.x+2.2)+.6,0),.14],["main preventer stay",this.P(f,"stayLower").add(a(0,-.3,0)),a(u.x+3,ct("qd",u.x+3)+.6,0),.1],["main topmast stay",this.P(f,"topmastShroudHead"),this.P(u,"lowerHead"),.08],["main topgallant stay",this.P(f,"tgHead"),this.P(u,"topmastShroudHead"),.045],["main royal stay",this.P(f,"poleHead"),this.P(u,"tgHead"),.03],["mizzen stay",this.P(m,"stayLower"),this.L(f,a(0,ct("qd",f.x)+3.5,0)),.1],["mizzen topmast stay",this.P(m,"topmastShroudHead"),this.P(f,"topBack"),.06],["mizzen topgallant stay",this.P(m,"tgHead"),this.P(f,"lowerHead"),.035]];this.stayLines={};for(let[y,_,M,w]of p)e.tag=y,e.add(_,M,w),this.stayLines[y]=[_,M];e.tag="bowsprit rigging";let g=y=>a(31+(y-2)*.35,y,0);e.tag="bobstay",e.add(c.P(10.5,-.3),g(1.6),.08),e.add(c.P(13.5,-.3),g(3.4),.08);for(let y of[1,-1])e.tag="bowsprit shroud",e.add(c.P(12,0),a(28.3,4.5,y*Mt(28.3,4.5)),.06),e.add(c.P(16,0),a(28.5,5,y*Mt(28.5,5)),.06),e.tag="martingale back rope",e.add(c.striker,a(27.5,ct("qd",27)-.6,y*Mt(27.5,ct("qd",27)-.6)),.04);e.tag="martingale stay",e.add(c.jibEnd,c.striker,.04),e.add(c.flyEnd,c.striker,.035),e.end();let x=new Sn(this.space,t.iron.clone(),o.length);x.begin();for(let[y,_]of o)x.add(y,_,.04);x.end();let h=new Bt(tr(s),t.black.clone());h.userData.side=x.mesh.userData.side=!0,h.castShadow=!0,this.fittings.add(h);let d=new di(La("rig_deadeye"),Oi(),r.length),v=new ht;r.forEach((y,_)=>{v.makeTranslation(y.x,y.y,y.z),d.setMatrixAt(_,v)}),this.fittings.add(d)}setGone(t){!t&&!this.gone||(this.gone=this.running.gone=this.sailLines.gone=this.blocks.gone=t,this.standing.without(t))}updateRunning(t,e,i){let s=this.running,r=this.rig,o=(h,d,v)=>new A(h,d,v);s.begin();let a=this.blocks;a.begin();let l=r.masts.main,c=r.masts.mizzen,u=(h,d,v)=>{let y=v;if(h.name==="fore"){if(d.name==="course")return o(l.x+3.5,De(l.x+3.5)+.3,y*7.2);let[_,M]={topsail:["main topmast stay",.3],topgallant:["main topgallant stay",.28],royal:["main royal stay",.25]}[d.name],[w,S]=this.stayLines[_];return w.clone().lerp(S,M).add(o(0,-.1,y*.12))}return h.name==="main"?d.name==="course"?o(-21.5,De(-21.5)+.3,y*(Mt(-21.5,9)+.1)):d.name==="topsail"?o(c.x+1,De(c.x+1)+.6,y*(Mt(c.x+1,9)+.4)):this.P(c,"poleHead").add(o(0,.2,0)):d.name==="course"?this.L(l,o(-1.5,ct("qd",l.x)+6,y*3)):d.name==="topsail"?this.L(l,o(-l.r.lower-.3,l.h.topY+.9,y*.5)):this.L(l,o(l.dTop-.4,l.h.crossY-.6,y*.35))},f={course:"lowerHead",topsail:"topmastHead",topgallant:"tgHead",royal:"poleHead"};for(let h of Object.values(r.masts))for(let d of Object.values(h.yards)){if(!d.group.visible)continue;let v=this.P(h,f[d.name]);for(let y of[1,-1]){let _=Ne(o(0,0,y*d.L*.48),d.group,this.space);s.tag=`${h.name} ${d.name} lift`;let M=v.clone().add(o(0,0,y*.3));s.add(_,M,.025),a.add(M,_,.25,.8+.2*h.scale),a.add(_,M,.3,.7+.2*h.scale),s.tag=`${h.name} ${d.name} brace`;let w=u(h,d,y);s.addSag(_,w,.022,.012,3),a.add(_,w,.9,.8+.2*h.scale),a.add(w,_,.3,.8)}if(s.tag=`${h.name} ${d.name} tie`,s.add(Ne(o(0,d.r,0),d.group,this.space),v,.04),d.name!=="course"){s.tag=`${h.name} ${d.name} halyard`;let y=d.name==="topgallant"?-1:1,_=o(h.x-1.3,ct("upper",h.x)+(h.x>1&&h.x<15?.6:2.6),y*.9);s.add(v.clone().add(o(-.35,-.3,y*.2)),_,.03)}}for(let h of t.square){if(h.kind!=="course"||!h.mesh.visible)continue;let d=h.geo.attributes.position,v=[d.count-h.NU,d.count-1];s.tag=`${h.mastName} course sheet/tack`,v.forEach((y,_)=>{let M=Ne(o(d.getX(y),d.getY(y),d.getZ(y)),h.yard.group,this.space),w=Math.sign(M.z)||(_===0?-1:1),S=h.mastName==="fore"?9:-12;s.addSag(M,o(S,De(S)+.3,w*(Mt(S,9)+.1)),.03,.01,3),s.add(M,o(M.x+6,De(M.x+6)+.2,w*(Mt(M.x+6,9)-.1)),.03)})}for(let h of t.stay){if(!h.mesh.visible)continue;let d=h.geo.attributes.position,v=o(d.getX(h.NU-1),d.getY(h.NU-1),d.getZ(h.NU-1)),_=h.kind==="mainTopmastStaysail"||h.kind==="mizzenStaysail"?v.x+3:Math.min(23,v.x-4);s.tag=`${h.name} sheet`,s.addSag(v,o(_,De(_)+.3,Math.sign(v.z)*(Mt(_,9)-.2)),.025,.02,3)}let m=Ne(o(r.boom.L-.3,0,0),r.boom.group,this.space),p=Ne(o(r.gaff.L-.2,0,0),r.gaff.group,this.space);s.tag="boom topping lift";let g=1.3*i.belly*e["set.spanker"];for(let h of[1,-1]){let d=Ne(o(r.boom.L-.3,0,h*.45),r.boom.group,this.space),v=this.P(c,"lowerHead").add(o(0,0,h*.9)),y=h===i.lee?g+.35:0,_=d;for(let M=1;M<=8;M++){let w=M/8,S=d.clone().lerp(v,w);S.z+=h*y*Math.sin(Math.PI*Math.min(1,w*1.25)),s.add(_,S,.03),_=S}}s.tag="spanker sheet",s.addSag(m,o(-29,De(-29)+.3,0),.04,.01,2),s.tag="gaff vang",s.addSag(p,Ne(o(r.boom.L-.4,.15,0),r.boom.group,this.space),.02,.02,3),s.addSag(p,o(-28.5,De(-28.5)+.2,-i.lee*(Mt(-28.5,De(-28.5))-.1)),.02,.02,3),s.tag="peak halyard",s.add(p,this.P(c,this.gone?"lowerHead":"topmastShroudHead"),.03);let x=r.spritYard;s.tag="spritsail yard rigging";for(let h of[1,-1]){let d=Ne(o(0,0,h*x.L*.48),x.group,this.space);s.add(d,r.bowsprit.cap,.022),s.addSag(d,o(26.5,De(26.5)+.3,h*3.5),.02,.02,3)}s.end(),a.end(),this.updateSailLines(t)}updateSailLines(t){let e=this.sailLines;e.begin();let i=new ht().copy(this.space.matrixWorld).invert(),s=new ht,r=new A,o=new A,a=new A,l=(x,h,d,v,y)=>{let _=x.geo.attributes.position,M=x.geo.attributes.normal,w=d*x.NU+h;return r.fromBufferAttribute(_,w),a.fromBufferAttribute(M,w),x.faceAt!==_.version&&(x.faceAt=_.version,x.face=o.fromBufferAttribute(M,(x.NV>>1)*x.NU+(x.NU>>1)).dot(y)<0?-1:1),a.multiplyScalar(x.face),r.clone().addScaledVector(a,v).applyMatrix4(s)},c=(x,h,d,v,y,_)=>{let M=null;for(let w=x.NV-1;w>=0;w--){let S=l(x,h,w,d,v);M&&e.add(M,S,y),M=S}_&&e.add(M,_.clone().applyMatrix4(s),y)},u=new A(1,0,0),f=(x,h,d,v,y)=>{let _=h*(x.NU-1),M=d*(x.NV-1),w=Math.min(x.NU-2,Math.floor(_)),S=Math.min(x.NV-2,Math.floor(M)),b=_-w,E=M-S,R=l(x,w,S,v,y),I=l(x,w+1,S,v,y),L=l(x,w,S+1,v,y),N=l(x,w+1,S+1,v,y);return b>=E?R.addScaledVector(I.clone().sub(R),b).addScaledVector(N.clone().sub(I),E):R.addScaledVector(L.clone().sub(R),E).addScaledVector(N.clone().sub(L),b)},m=(x,h,d,v=.022)=>{for(let y of h)for(let _=0;_<x.NV-1;_++)e.add(l(x,y,_,0,u),l(x,y,_+1,0,u),v);if(d!=null)for(let y=0;y<x.NU-1;y++)e.add(l(x,y,d,0,u),l(x,y+1,d,0,u),v)},p={course:[.2,.4,.6,.8],topsail:[.28,.5,.72],topgallant:[.35,.65]};for(let x of t.square){if(!x.mesh.visible||!p[x.kind])continue;s.multiplyMatrices(i,x.yard.group.matrixWorld);let h=x.yard.L*.465;e.tag=`${x.name} buntline`;for(let d of p[x.kind]){let v=Math.round(d*(x.NU-1)),y=-h+2*h*v/(x.NU-1);c(x,v,.06,u,.018,new A(x.yard.r+.05,x.yard.r*.6,y))}if(e.tag=`${x.name} bolt rope`,m(x,[0,x.NU-1],x.NV-1),x.reef&&x.mesh.visible){e.tag=`${x.name} reef points`;let d=x.yard.L*.93,v=Math.round(d/.6);for(let y of Qs[x.mastName]){if(y<x.rf-.005)continue;let _=(y-x.rf)/(1-x.rf);for(let M=1;M<v;M++)for(let w of[.05,-.05]){let S=Math.max(0,_),b=.26/Math.max(1,x.height||10),E=w*1.6,R=f(x,M/v,S,E,u),I=f(x,M/v,Math.min(1,S+b),E,u);e.add(R,I,.008)}}}if(x.kind==="course"){e.tag=`${x.name} leechline`;for(let d of[.1,.9])c(x,Math.round(d*(x.NU-1)),-.06,u,.016,null)}e.tag=`${x.name} clewline`;for(let d of[0,x.NU-1]){let v=l(x,d,x.NV-1,-.05,u),y=d===0?-1:1;e.add(v,new A(-.25,-x.yard.r,y*h*.55).applyMatrix4(s),.018)}}for(let x of t.stay)if(x.mesh.visible){s.multiplyMatrices(i,x.mesh.matrixWorld),e.tag=`${x.name} bolt rope`;for(let h=0;h<x.NV-1;h++)e.add(l(x,x.NU-1,h,0,u),l(x,x.NU-1,h+1,0,u),.02);for(let h=0;h<x.NU-1;h++)e.add(l(x,h,0,0,u),l(x,h+1,0,0,u),.02)}let g=t.spanker;if(g.mesh.visible){s.multiplyMatrices(i,g.mast.group.matrixWorld),e.tag="spanker bolt rope";for(let h=0;h<g.NV-1;h++)e.add(l(g,g.NU-1,h,0,u),l(g,g.NU-1,h+1,0,u),.02);e.tag="spanker brail";let x=new A(0,0,1);for(let h of[.3,.55,.8]){let d=Math.round(h*(g.NV-1));for(let v of[.06,-.06]){let y=null;for(let _=g.NU-1;_>=0;_--){let M=l(g,_,d,v,x);y&&e.add(y,M,.016),y=M}}}}e.end()}};function Lf(n,t,e){let s=Mt(n,t),r=(Mt(n+.05,t)-Mt(n-.05,t))/(2*.05),o=(Mt(n,t+.05)-Mt(n,t-.05))/(2*.05),a=new A(-r,-o,e).normalize(),l=new A().crossVectors(new A(0,1,0),a).normalize(),c=new A().crossVectors(a,l).normalize();return{p:new A(n,t,e*s),n:a,a:l,up:c}}var ru=class{constructor(t){let e=xi();this.group=new qt,this.group.name="guns",t.add(this.group),this.ports=[];for(let i of fi())for(let s of[1,-1]){let r=Lf(i.x,i.y,s),o=new A(r.n.x,0,r.n.z).normalize();this.ports.push({...i,side:s,basis:r,out:o,recoil:0,fireAt:-1})}this.byTier=new Map;for(let i of this.ports){let s=i.tier.name;this.byTier.has(s)||this.byTier.set(s,[]),this.byTier.get(s).push(i)}this.barrels=[],this.carriages=[];for(let[i,s]of this.byTier){let r=i==="fc"?"qd":i,o=s.map(()=>new ht),a=mi(`tampion_${r}`,o,{cull:!1}),l=mi(`gun_${r}`,o,{cull:!1}),c=mi(`carriage_${r}`,o,{cull:!1});this.group.add(l,c,a),this.barrels.push({mesh:l,list:s,tampions:a}),this.carriages.push({mesh:c,list:s})}this.lidPorts=this.ports.filter(i=>i.tier.lid),this.lids={};for(let i of this.lidPorts)(this.lids[i.tier.name]||=[]).push(i);for(let[i,s]of Object.entries(this.lids)){let r=mi(`lid_${i}`,s.map(()=>new ht),{cull:!1});s.forEach((o,a)=>{o.lid={mesh:r,i:a}}),this.group.add(r),this.lids[i]=r}this.lidRopes=new Sn(this.group,e.rope,this.lidPorts.length*7),this.lidBlocks=new Ga(this.group,this.lidPorts.length*2),this.lidBlocks.mesh.castShadow=!1,this.lidRopes.mesh.castShadow=!1,this.breeching=new Sn(this.group,e.rope,this.ports.length*6),this.breeching.mesh.castShadow=!1,this._m=new ht,this._b=new ht,this._r=new ht,this.apply(0,0)}out(t){return Math.max(-.9,-.9+t.run*1.6-t.recoil*1.4)}apply(t,e,i=1){for(let m of this.ports){let p=m.tier.name==="lower"?i:1;m.open=t*p,m.run=Math.min(e,p<1?p*p*e:e)}let s=this._m,r=this._b,o=this._r;this.lidPorts.forEach(m=>{let{a:p,up:g,n:x,p:h}=m.basis,d=m.tier,v=h.clone().addScaledVector(g,d.h/2+.04).addScaledVector(x,.02);r.makeBasis(p,g,x).setPosition(v),o.makeRotationX(-m.open*1.45),s.copy(r).multiply(o),m.lid.mesh.setMatrixAt(m.lid.i,s)});for(let m of Object.values(this.lids))m.instanceMatrix.needsUpdate=!0;let a=this.lidRopes;a.begin(),this.lidBlocks.begin();{let m=new A;this.lidPorts.forEach(p=>{p.lid.mesh.getMatrixAt(p.lid.i,s);let{a:g,up:x,n:h,p:d}=p.basis;for(let v of[-.32,.32]){m.set(v*p.tier.w,-p.tier.h*.94,.1).applyMatrix4(s);let y=d.clone().addScaledVector(x,p.tier.h/2+.42).addScaledVector(g,v*p.tier.w).addScaledVector(h,.03);p.open>.05&&a.add(m,y,.018);let _=y.clone().addScaledVector(p.out,-ii-.05),M=d.clone().addScaledVector(p.out,-ii-.4-.55*p.open).setY(y.y-.05);if(a.add(y,_,.018),a.add(_,M,.016),v>0){let w=d.clone().addScaledVector(p.out,-ii-1.75).setY(y.y-.02),S=w.clone().addScaledVector(p.out,.12).addScaledVector(g,.1).setY(y.y-.42);a.add(M,w,.012),a.add(w,S,.012),a.add(S,w.clone().addScaledVector(g,.16),.012),this.lidBlocks.add(M,w,.06,.55),this.lidBlocks.add(w,M,.06,.55)}}})}a.end(),this.lidBlocks.end();let l=new Ve,c=new A,u=new A(1,1,1),f=new A(0,0,1);for(let{mesh:m,list:p,tampions:g}of this.barrels)p.forEach((x,h)=>{let d=x.tier;l.setFromUnitVectors(f,x.out);let v=ct(d.deck,x.x),y=x.basis.p.clone(),_=this.out(x);c.copy(y).addScaledVector(x.out,_-d.len),c.y=x.y-.02,m.setMatrixAt(h,s.compose(c,l,u)),x.run>.3&&s.makeScale(0,0,0),g.setMatrixAt(h,s)}),m.instanceMatrix.needsUpdate=g.instanceMatrix.needsUpdate=!0;for(let{mesh:m,list:p}of this.carriages)p.forEach((g,x)=>{let h=g.tier;l.setFromUnitVectors(f,g.out);let d=g.basis.p.clone(),v=this.out(g);c.copy(d).addScaledVector(g.out,v-h.len*(h.carronade?1.2:.88)),c.y=ct(h.deck,g.x)+.02,m.setMatrixAt(x,s.compose(c,l,u))}),m.instanceMatrix.needsUpdate=!0;this.updateBreeching()}updateBreeching(){let t=this.breeching;t.begin();for(let e of this.ports){let i=e.tier;if(i.carronade)continue;let s=this.out(e),r=e.basis.p.clone().addScaledVector(e.out,s-i.len-.1).setY(e.y-.02);for(let o of[1,-1]){let a=e.basis.p.clone().addScaledVector(e.basis.a,o*(i.w/2+.28)).addScaledVector(e.basis.n,-.04);a.y=e.y-.25,t.addSag(a,r,.028,.06,3)}}t.end()}muzzle(t){let e=this.out(t);return t.basis.p.clone().addScaledVector(t.out,e+.1).setY(t.y)}};function fg(n,t,e){let i=n.geometry,s=i.attributes.position,r=i.index.array,o=[],a=[];for(let f=0;f<r.length;f+=3){let m=[0,1,2].map(p=>(s.array[r[f]*3+p]+s.array[r[f+1]*3+p]+s.array[r[f+2]*3+p])/3);(e(...m)?a:o).push(r[f],r[f+1],r[f+2])}let l=f=>{let m=new Zt;for(let[p,g]of Object.entries(i.attributes))m.setAttribute(p,g);return m.setIndex(f),m.boundingSphere=i.boundingSphere,m.boundingBox=i.boundingBox,m},c=new qt,u=new Bt(l(a),n.material);return n.geometry=l(o),u.name=`${n.name}_moving`,u.castShadow=u.receiveShadow=!0,u.position.copy(t).negate(),c.position.copy(t),c.add(u),n.add(c),c}var ou=class{constructor(t,e){let i=xi();this.group=new qt,this.group.name="fittings",t.add(this.group);let s=this.group,r=(p=0,g=0,x=0)=>new A(p,g,x),o=(p,g,x,h,d=0)=>{let v=ze(p);return v.position.set(g,x,h),v.rotation.y=d,s.add(v),v};this.levels={middle:new qt,lower:new qt},s.add(...Object.values(this.levels));let a=p=>ct("qd",p)+.35;o("boat_launch",8.8,a(8.8)+1.1,0),o("boat_barge",8.4,a(8.4)+.95,2.95),o("boat_pinnace",8.8,a(8.8)+.9,-2.9);let l=[];for(let p of[1,-1]){let x=De(-26.4)-.4,h=Mt(-26.4,x)+1.7;o("boat_cutter",-26.4,x,p*h);for(let d of[-2.6,2.6]){let v=o("davit",-26.4+d,De(-26.4+d)-.2,p*h,p>0?0:Math.PI);for(let y of[-.06,.06])l.push(hi(r(-26.4+d+y,v.position.y+1.15,p*(h+.42)),r(-26.4+d*.85+y,x-.1,p*(h+.05)),.018,.018,4))}}let c=new Bt(tr(l),i.rope);c.castShadow=!0,s.add(c);let u=xe-1;this.wheel=fg(o("wheel",u,ct("qd",u)+.09,0),r(0,1.15,0),(p,g,x)=>Math.abs(p)<.68&&g>.15&&Math.hypot(g-1.15,x)<(Math.abs(p)<.44?.27:.98)),o("binnacle",u+2,ct("qd",u+2)+.09,0);for(let[p,g]of[["middle",""],["lower","_l"]])for(let[x,h]of[["capstan_main",-6.4],["capstan_jeer",3.7]]){let d=ze(x+g);d.position.set(h,ct(p,h)+.09,0),this.levels[p].add(d)}o("skylight",Ca.x,ct("qd",Ca.x)+.08,0),this.skylight=Vh();{let p=ze("skylight_glass",{material:this.skylight,shadow:!1});p.position.set(Ca.x,ct("qd",Ca.x)+.08,0),p.receiveShadow=!1,p.userData.noAO=!0,s.add(p)}this.bell=fg(o("belfry",ji+.8,ct("qd",ji+.8)+.09,0),r(0,1.4,0),(p,g,x)=>g>.6&&g<1.39&&Math.hypot(p,x)<.3),this.ringing=0,o("chimney",20.3,ct("qd",20.3)+.08,1.6),this.lanterns=[];{let p=li(De(-29.4))+.5,g=De(-29.4)+.1;for(let[x,h]of[[0,1.25],[3.2,.9],[-3.2,.9]]){let d=o("poop_lantern",p-.3,g+.4,x);d.scale.setScalar(h);let v=new ge;v.position.y=.55,d.add(v),this.lanterns.push(v)}}let f=(p,g,x)=>{let h=ze("staff"),d=g.clone().sub(p),v=d.length();return h.position.copy(p),h.quaternion.setFromUnitVectors(r(0,1,0),d.divideScalar(v)),h.scale.set(x,v/6.7,x),s.add(h),g};{let p=li(De(-29.4))+.6;this.ensignStaff=f(r(p,De(-29.4)-.5),r(p-2.2,De(-29.4)+6.5),1);let g=e.bowsprit.cap.clone().add(r(0,.4,0));this.jackStaff=f(g,g.clone().add(r(.6,4.2,0)),.75)}let m=()=>{let p=ze("anchor");return s.add(p),p};this.anchors=[];for(let p of[1,-1]){let x=ct("qd",25.6)+.55,h=Mt(25.6,x)-.4,d=r(25.6+1.35,x+.2,p*(h+1.85)),v=m(),y=r(Math.cos(1.05),Math.sin(1.05),p*.05).normalize(),_=d.clone().add(r(0,-.5,0)),M=_.clone().addScaledVector(y,-5.65);M.z=p*(Mt(M.x,M.y)+2);let w=_.clone().sub(M).normalize(),S=r(0,0,p).sub(w.clone().multiplyScalar(w.z*p)).normalize(),b=r().crossVectors(S,w);v.quaternion.setFromRotationMatrix(new ht().makeBasis(S,w,b)),v.position.copy(M),this.anchors.push({obj:v,side:p,home:v.position.clone()})}for(let[p,g]of[[14.075,1],[14.075,-1],[11.025,1]]){let x=m(),h=ct("upper",p)+3.4,d=Mt(p,h-4)+.35;x.position.set(p,h-5.65,g*d),x.rotation.set(g*.06,Math.PI/2,0)}for(let[p,g,x]of[[.6,12.6,4.7],[.42,12.4,-4.7]]){let h=m();h.scale.setScalar(p),h.rotation.set(Math.PI/2,0,-Math.PI/2),h.position.set(g-2.6*p,ct("qd",g)+.5,x)}this.cable=new Bt(new Zt,i.rope),this.cable.castShadow=!0,s.add(this.cable),this.hawse=r(28.58,2.77,Mt(28.58,2.77)+.02)}ring(t){this.strokes=Array.from({length:t},(e,i)=>i*.55+Math.floor(i/2)*.6),this.rung=0,this.ringing=this.strokes.at(-1)+2.5}update(t,e){if(this.turned=(this.turned??0)+(e*5-(this.turned??0))*Math.min(1,t*4),this.wheel.rotation.x=this.turned,this.ringing>0){for(let s of this.strokes)this.rung<=s&&this.rung+t>s&&this.onStroke?.();this.ringing-=t,this.rung+=t;let i=0;for(let s of this.strokes)this.rung>s&&(i+=Math.sin((this.rung-s)*9)*Math.exp(-(this.rung-s)*2.2)*.32);this.bell.rotation.x=this.ringing>0?i:0}}setAnchor(t){let e=this.anchors[0];if(e.obj.visible=t<.95,e.obj.position.copy(e.home).add(new A(0,-t*16,0)),t>.02){let i=this.hawse,s=new A(i.x+4+t*18,Jn(i.y-1,-9,t),i.z+t*3),r=i.clone().lerp(s,.5).add(new A(0,-t*2.5,0)),o=new Bs(i,r,s);this.cable.geometry.dispose(),this.cable.geometry=new jo(o,16,.14,6),this.cable.visible=!0}else this.cable.visible=!1}};var au={uTime:{value:0},uWind:{value:1}},ns=class{constructor(t,e,i,s,r=0){let o=new $i(e,i,24,6);o.translate(e/2,-i/2,0);let a=new Ce({map:b0(t),side:Be,roughness:.85});a.onBeforeCompile=l=>{l.uniforms.uTime=au.uTime,l.uniforms.uWind=au.uWind,l.uniforms.uW={value:e},l.uniforms.uTaper={value:r},l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime, uWind, uW, uTaper;`).replace("#include <begin_vertex>",`vec3 transformed = position;
float f = position.x / uW;
transformed.y = (transformed.y + ${(i/2).toFixed(3)}) * (1.0 - uTaper * f) - ${(i/2).toFixed(3)};
float droop = (1.0 - uWind) * 0.75;
float wv = sin(position.x * 0.9 - uTime * (3.0 + 4.0 * uWind) + position.y * 0.4) * f * (0.18 + 0.35 * uWind) * uW * 0.12;
transformed.z += wv;
transformed.x *= mix(1.0, 0.55, droop);
transformed.y -= f * droop * uW * 0.6;
transformed.x -= abs(wv) * 0.25;`)},this.mesh=new Bt(o,a),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,this.mesh.userData.noAO=!0,s.add(this.mesh)}place(t,e){this.mesh.position.copy(t),this.mesh.rotation.set(0,Math.atan2(-e.z,e.x),0)}static update(t,e){au.uTime.value=t,au.uWind.value=e}};var pg=90,jM=["topsail","topgallant","royal"];function lu(n,t){let e=n.attributes.position,i=n.index.array,s=[];for(let o=0;o<i.length;o+=3)t(...[0,1,2].map(a=>(e.getComponent(i[o],a)+e.getComponent(i[o+1],a)+e.getComponent(i[o+2],a))/3))&&s.push(i[o],i[o+1],i[o+2]);let r=new Zt;for(let[o,a]of Object.entries(n.attributes))r.setAttribute(o,a);return r.setIndex(s),r.boundingSphere=n.boundingSphere,r.boundingBox=n.boundingBox,r}var cu=(n,t)=>{let e=new Bt(t,n.material);return e.name=`${n.name}_part`,e.castShadow=e.receiveShadow=!0,e},hu=class{constructor(t){this.ship=t;let{rig:e,body:i,fittings:s}=t,r=gi(1805),o=(...b)=>new A(...b),a=fi(),l=[];for(;l.length<pg;){let b=-21+48*Math.sqrt(r()),E=.9+r()*7.4+Pe(b),R=r()<.62?1:-1;if(b>Ci(E)-.8||a.some(N=>Math.abs(N.x-b)<N.tier.w/2+.4&&Math.abs(N.y-E)<N.tier.h/2+.4))continue;let I=Lf(b,E,R),L=.8+r()*.9;l.push(new ht().makeBasis(I.a,I.up,I.n).setPosition(I.p.addScaledVector(I.n,.004)).multiply(new ht().makeRotationZ(r()*6.28)).scale(o(L,L*(.8+r()*.4),L)))}this.holes=mi("shot_hole",l,{cull:!1}),i.add(this.holes);let c=this.mz=e.masts.mizzen,u=c.group.children[0],f=this.cap=c.h.lowerHead+.5,m=u.geometry;u.geometry=lu(m,(b,E)=>E<f),this.upper=cu(u,lu(m,(b,E)=>E>=f)),this.stump=ze("mast_stump"),this.stump.position.set(c.dTop,f-.3,0),c.group.add(this.upper,this.stump);let p=this.wreck=new qt,g=o(c.x-.3,c.h.topY+.6,-2.7),x=o(.06,-.9,-.43).normalize(),h=cu(u,this.upper.geometry),d=ze("yard_mizzen_topsail"),v=new qt;h.position.set(-c.dTop,-f,0),d.position.set(.3,6.2,0),d.rotation.set(1.15,.3,0),v.add(h,d),v.position.copy(g),v.quaternion.setFromUnitVectors(o(0,1,0),x),p.add(v),e.group.add(p);let y=new Sn(p,xi().rope,60),_=(b,E=0)=>g.clone().addScaledVector(x,b).add(o(E,0,0));y.begin();for(let b=0;b<7;b++)y.addSag(o(c.x+(r()-.7)*2.4,c.h.topY+.3,(r()-.6)*4),_(3+r()*10,(r()-.5)*.4),.03,.05+r()*.1,5);for(let b=0;b<4;b++){let E=_(5+b*3.6,r()-.5);y.addSag(E,E.clone().add(o((r()-.5)*2,-3-r()*4,-.6)),.022,.03,3)}y.end();let M=this.wheel=s.wheel,w=M.children[0],S=(b,E,R)=>{let I=Math.atan2(R,E-1.15)+(b>0?.5:-.4);return I>1.5||I<-2.6||Math.hypot(E-1.15,R)<.24};this.wheelLeft=cu(w,lu(w.geometry,S)),this.wheelLeft.position.copy(w.position),this.wheelGone=new qt,[[-.75,1.35,.4,(b,E,R)=>!S(b,E,R)&&b<0&&R>0],[.95,-1.3,1.9,(b,E,R)=>!S(b,E,R)&&b>0&&R>0],[.6,1.7,-.8,(b,E,R)=>!S(b,E,R)&&b>0&&R<=0]].forEach(([b,E,R,I],L)=>{let N=cu(w,lu(w.geometry,I)),P=new qt;N.position.set(0,-1.15,0),P.add(N),P.rotation.set(0,R,Math.PI/2+.05,"YXZ"),P.position.set(xe-1+b,ct("qd",xe-1)+.55+L*.01,E),this.wheelGone.add(P)}),M.parent.add(this.wheelLeft),this.wheelLeft.position.add(M.position),i.add(this.wheelGone);for(let b of this.wheelGone.children){b.updateMatrixWorld(!0);let E=new Ni().setFromObject(b),R=this.lowest(b);b.position.y+=ct("qd",b.position.x)+.11-R}this.set()}lowest(t){let e=1/0,i=new A;return t.traverse(s=>{if(s.isMesh)for(let r of s.geometry.index.array)e=Math.min(e,i.fromBufferAttribute(s.geometry.attributes.position,r).applyMatrix4(s.matrixWorld).y)}),e}set({holes:t=0,wheel:e=!1,mizzen:i=!1,wreck:s=!1}={}){this.mizzen=i,this.holes.count=Math.round(pg*t),this.holes.visible=t>0,bf.uShot.value=t,this.upper.visible=!i,this.stump.visible=i,this.wreck.visible=i&&s,this.wheel.visible=!e,this.wheelLeft.visible=this.wheelGone.visible=e;let r=this.mz.x,o=this.cap+.2,a=i?(l,c,u)=>/^mizzen (topmast|topgallant|royal|backstay)/.test(u)||[l,c].some(f=>f.y>o&&Math.abs(f.x-r)<5.5):null;this.ship.rigging.setGone(a),this.yards(),this.ship.dirty=!0}yards(){for(let t of jM)this.mizzen?this.mz.yards[t].group.visible=!1:t!=="royal"&&(this.mz.yards[t].group.visible=!0)}};var KM=`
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
}`,JM=`
uniform sampler2D map;
varying vec2 vUv; varying vec4 vColor;
#include <fog_pars_fragment>
void main() {
  vec4 t = texture2D(map, vUv);
  gl_FragColor = vec4(vColor.rgb, t.a * vColor.a);
  if (gl_FragColor.a < 0.003) discard;
  #include <fog_fragment>
}`,uu=class{constructor(t,e,i){this.max=e;let s=new na,r=new $i(1,1);s.index=r.index,s.attributes.position=r.attributes.position,s.attributes.uv=r.attributes.uv,this.data=new Float32Array(e*4),this.color=new Float32Array(e*4),s.setAttribute("iData",new Zn(this.data,4).setUsage(lh)),s.setAttribute("iColor",new Zn(this.color,4).setUsage(lh)),s.instanceCount=0,this.geo=s;let o=new he({uniforms:ti.merge([vt.fog,{map:{value:hf()}}]),vertexShader:KM,fragmentShader:JM,transparent:!0,depthWrite:!1,fog:!0,blending:i?Vs:bs});o.uniforms.map.value=hf(),this.mesh=new Bt(s,o),this.mesh.frustumCulled=!1,this.mesh.userData.noAO=!0,this.mesh.renderOrder=i?11:10,t.add(this.mesh),this.list=[]}spawn(t){this.list.length<this.max&&this.list.push(t)}update(t,e){let i=this.list;for(let s=i.length-1;s>=0;s--){let r=i[s];if(r.age+=t,r.age>=r.life){i.splice(s,1);continue}r.pos.addScaledVector(r.vel,t),r.vel.multiplyScalar(Math.exp(-r.drag*t)),r.vel.addScaledVector(r.acc,t)}e&&i.sort((s,r)=>r.pos.distanceToSquared(e)-s.pos.distanceToSquared(e)),i.forEach((s,r)=>{let o=s.age/s.life;this.data[r*4]=s.pos.x,this.data[r*4+1]=s.pos.y,this.data[r*4+2]=s.pos.z,this.data[r*4+3]=s.size0+(s.size1-s.size0)*Math.sqrt(o);let a=s.alpha*Math.min(1,s.age/(s.fadeIn||1e-4))*(1-o)**s.fadePow;this.color[r*4]=s.color[0],this.color[r*4+1]=s.color[1],this.color[r*4+2]=s.color[2],this.color[r*4+3]=a}),this.geo.instanceCount=i.length,this.geo.attributes.iData.needsUpdate=!0,this.geo.attributes.iColor.needsUpdate=!0}},du=class{constructor(t){this.scene=t,this.smoke=new uu(t,1800,!1),this.flash=new uu(t,200,!0),this.rand=gi(99),this.lights=[];for(let e=0;e<2;e++){let i=new Kn("#ffb060",0,20,1.6);t.add(i),this.lights.push({l:i,t:1})}this.li=0}gunshot(t,e,i){this.onShot?.(t);let s=this.rand;for(let o=0;o<3;o++)this.flash.spawn({pos:t.clone().addScaledVector(e,.6+o*.9),vel:e.clone().multiplyScalar(14),acc:new A,drag:6,age:0,life:.14+s()*.06,size0:2.6-o*.5,size1:3.6-o*.6,color:[1,.62,.25],alpha:1,fadePow:1});for(let o=0;o<14;o++){let a=e.clone().multiplyScalar(10+s()*22).add(new A((s()-.5)*4,(s()-.3)*3,(s()-.5)*4)),l=(.82+s()*.12)*(this.light??1);this.smoke.spawn({pos:t.clone().addScaledVector(e,.5),vel:a,acc:new A(i.x,.35,i.z),drag:1.4+s()*.6,age:0,life:9+s()*7,fadeIn:.15,size0:1.2+s(),size1:9+s()*7,color:[l,l,l*.98],alpha:.55,fadePow:1.6})}let r=this.lights[this.li++%this.lights.length];r.l.position.copy(t).addScaledVector(e,2),r.t=0}splash(t){let e=this.rand,i=.95*(this.light??1);for(let s=0;s<16;s++)this.smoke.spawn({pos:t.clone().add(new A((e()-.5)*.8,0,(e()-.5)*.8)),vel:new A((e()-.5)*2,5+e()*9,(e()-.5)*2),acc:new A(0,-9.8,0),drag:.25,age:0,life:1.3+e()*.8,fadeIn:.04,size0:.7+e()*.5,size1:2.2+e()*1.6,color:[i,i,i],alpha:.8,fadePow:1.1})}musket(t,e,i){let s=this.rand,r=.85*(this.light??1);this.flash.spawn({pos:t.clone(),vel:e.clone().multiplyScalar(5),acc:new A,drag:6,age:0,life:.1,size0:.35,size1:.6,color:[1,.7,.35],alpha:1,fadePow:1}),this.smoke.spawn({pos:t.clone(),vel:e.clone().multiplyScalar(4+s()*2),acc:new A(i.x,.3,i.z),drag:2.2,age:0,life:2.5+s()*1.5,fadeIn:.05,size0:.3,size1:2+s(),color:[r,r,r],alpha:.5,fadePow:1.5}),this.onMusket?.(t)}chimney(t,e){let i=this.rand,s=(.4+i()*.14)*(this.light??1);this.smoke.spawn({pos:t.clone().add(new A((i()-.5)*.1,0,(i()-.5)*.1)),vel:new A(-.35,1.3+i()*.4,0),acc:new A(e.x*.09,.62,e.z*.09),drag:.55,age:0,life:5+i()*3,fadeIn:.4,size0:.28+i()*.12,size1:2.6+i()*1.6,color:[s,s,s*1.02],alpha:.42,fadePow:1.4})}spray(t,e,i,s){let r=this.rand,o=Math.floor(s+r());for(let a=0;a<o;a++){let l=e.clone().multiplyScalar(1.5+r()*3).add(new A(0,2.5+r()*3.5,0)).add(i.clone().multiplyScalar(.6)),c=.9*(this.light??1);this.smoke.spawn({pos:t.clone().add(new A((r()-.5)*1.5,r()*.3,(r()-.5)*.6)),vel:l,acc:new A(0,-9.8,0),drag:.8,age:0,life:.9+r()*.5,fadeIn:.05,size0:.9+r()*.6,size1:3.5+r()*2.5,color:[c,c,c],alpha:.85,fadePow:1.1})}}update(t,e){this.smoke.update(t,e),this.flash.update(t,null);for(let i of this.lights)i.t+=t,i.l.intensity=i.t<.18?900*(1-i.t/.18):0}},fu=class{constructor(t,e){let i=document.createElement("canvas");i.width=i.height=256;let s=i.getContext("2d"),r=gi(41);s.fillStyle="rgba(0,0,0,0)",s.fillRect(0,0,256,256);for(let d=0;d<1400;d++){let v=r()*256,y=r()*256,_=1+r()*7;s.fillStyle=`rgba(255,255,255,${.1+r()*.35})`,s.beginPath(),s.ellipse(v,y,_*1.6,_,0,0,Math.PI*2),s.fill();for(let[M,w]of[[256,0],[-256,0],[0,256],[0,-256]])s.beginPath(),s.ellipse(v+M,y+w,_*1.6,_,0,0,Math.PI*2),s.fill()}let o=new vi(i);o.wrapS=o.wrapT=si,this.tex=o,this.uniforms={uFoam:{value:o},uScroll:{value:0},uStrength:{value:0},uLight:{value:1}};let a=[],l=[],c=[],u=[],f=(d,v,y,_=12)=>{let M=a.length/3;for(let w=0;w<d;w++){let S=y(w/(d-1));for(let b=0;b<v;b++){let E=b/(v-1)*2-1,R=S.x+S.px*E*S.half,I=S.z+S.pz*E*S.half;a.push(R,0,I),l.push(R/_,I/_),c.push(Math.min(1,S.a(E)))}}for(let w=0;w<d-1;w++)for(let S=0;S<v-1;S++){let b=M+w*v+S,E=b+v,R=b+1,I=E+1;u.push(b,E,R,E,I,R)}},m=li(0)+.3,p=Ci(0);for(let d of[1,-1])f(110,6,v=>{let y=m+(p-m)*v,_=1.6+6.5*v**3,M=Mt(y,.05);return{x:y+.6*v**2,z:d*(M-.3+_/2),px:0,pz:d,half:_/2,a:w=>(1-(w+1)/2)**1.3*(.6+1.3*v**2.2)}},9);f(60,9,d=>({x:m-d*260,z:0,px:0,pz:1,half:2.6+18*d**.8,a:v=>(1-d)**1.8*(1-v*v)*.95*Math.min(1,d*40+.3)}),14);let g=de.degToRad(19.5);for(let d of[1,-1]){let v=p-3.5,y=d*(Mt(v,.05)+1.5),_=-Math.cos(g),M=d*Math.sin(g);f(50,5,w=>{let S=w*240;return{x:v+_*S,z:y+M*S,px:M*d,pz:-_*d,half:1.4+S*.035,a:b=>.6*(1-w)**1.5*(1-b*b)*Math.min(1,w*30+.2)}},12)}let x=new Zt;x.setAttribute("position",new se(a,3)),x.setAttribute("uv",new se(l,2)),x.setAttribute("alpha",new se(c,1)),x.setIndex(u);let h=new he({uniforms:ti.merge([vt.fog,this.uniforms]),vertexShader:`attribute float alpha; varying float vA; varying vec2 vUv; varying vec3 vWorldP;
        ${z0}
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
        ${yf}
        #include <fog_pars_fragment>
        void main(){ if (insideHull(vWorldP)) discard; float f = texture2D(uFoam, vUv + vec2(uScroll, 0.0)).a;
        float f2 = texture2D(uFoam, vUv * 0.6 + vec2(uScroll * 0.7, 0.31)).a;
        gl_FragColor = vec4(vec3(0.95) * uLight, (f * 0.7 + f2 * 0.6) * vA * clamp(uStrength * (1.0 + vWash * 0.7), 0.0, 1.2));
        #include <fog_fragment>
        }`,transparent:!0,depthWrite:!1,fog:!0,side:Be,polygonOffset:!0,polygonOffsetFactor:-2});h.uniforms.uFoam.value=o;for(let d of["uWaveDir","uWaveAmp","uWavePhase","uShipInv","uHB0","uHB1","uHB2",...Object.keys(wn),"uRoomEye"])h.uniforms[d]=e[d];this.uniforms=h.uniforms,this.mesh=new Bt(x,h),this.mesh.renderOrder=2,this.mesh.userData.noAO=!0,this.mesh.frustumCulled=!1,t.add(this.mesh)}update(t,e){this.uniforms.uScroll.value=t/9%1,this.uniforms.uStrength.value=Math.min(1,e/4)}};var QM={stunTop:0,stunTg:0,stunLower:0},pu=n=>Object.fromEntries(Kh.map(t=>[t,n])),Vi={sail:{set:{...pu(1),sprit:0,...QM},hoist:{topsail:1,topgallant:1,royal:1},ports:0,runOut:0,anchor:0,gaffEnsign:1,jack:0,unionStays:0,cleared:0,cables:0,swell:.3,swellTurn:.45},trafalgar:{set:{...pu(1),sprit:0},hoist:{topsail:1,topgallant:1,royal:1},ports:1,runOut:1,anchor:0,gaffEnsign:1,jack:0,unionStays:1,cleared:1,cables:1,swell:1.5,swellTurn:-.35,wind:{dir:-160,str:.22},sun:{elev:42,az:-8}},action:{set:{...pu(0),topsail:1,foreTopmastStaysail:1,jib:1,spanker:1},hoist:{topsail:1,topgallant:1,royal:0},ports:1,runOut:1,anchor:0,gaffEnsign:1,jack:0,unionStays:0,cleared:1,cables:1,swell:.3,swellTurn:.45},anchor:{set:pu(0),hoist:{topsail:0,topgallant:0,royal:0},ports:0,airing:1,runOut:0,anchor:1,gaffEnsign:0,jack:1,unionStays:0,cleared:0,cables:1,swell:.06,swellTurn:.45}};Vi.close={...Vi.action,unionStays:1,swell:1.3,swellTurn:-.35,wind:Vi.trafalgar.wind,sun:Vi.trafalgar.sun,hidden:!0};var mg=n=>(n+540)%360-180;function gg(n){let t={};for(let[e,i]of Object.entries(n))if(!(e==="wind"||e==="sun"||e==="hidden"))if(typeof i=="object")for(let[s,r]of Object.entries(i))t[`${e}.${s}`]=r;else t[e]=i;return t}var xg=90,vg=5,mu=n=>n<.5?4*n*n*n:1-(-2*n+2)**3/2;function tw(n,t,e){let i=e>t;return n.startsWith("set.stun")?i?[.75,1]:[0,.3]:n.startsWith("set.")?i?[.35,.9]:[0,.55]:n.startsWith("hoist.")?i?[.05,.45]:[.45,.9]:n==="ports"?i?[.1,.45]:[.5,.85]:n==="runOut"?i?[.45,.95]:[.05,.45]:n==="anchor"?i?[.55,.95]:[0,.4]:n==="cables"?i?[.3,.32]:[.6,.62]:n==="gaffEnsign"||n==="jack"||n==="unionStays"?[.5,.52]:n==="cleared"?i?[.05,.25]:[.7,.9]:[0,1]}var gu=class{constructor(t,e,i=!1){this.scene=t,this.sea=e,this.root=new qt,this.body=new qt,this.root.add(this.body);let s=H0();this.body.add(s),this.rig=new Qh,this.body.add(this.rig.group),this.root.updateMatrixWorld(!0),this.sails=cg(this.rig,this.body),this.rigging=new su(this.rig),this.guns=new ru(this.body),this.fittings=new ou(this.body,this.rig);let r=new Sh;j0(r),K0(r),this.interior=$0(r,i),this.body.add(this.interior),this.furnishing=r.build(),this.stock=this.furnishing.userData,this.body.add(this.furnishing),this.topmen=eg(this.rig,this.rigging),this.walkMap=new Yh,this.strollers=new Gh(this.body,this.walkMap),this.gulls=new Wh(this.root),this.night=0,this.nightMaterials=[...m0().map(o=>[o,1.1,3.2]),...s.userData.glow.map(o=>[o,0,.75]),[this.fittings.skylight,0,.5]],this.lanterns=this.stock.lanterns.map(o=>({p:o})),this.root.updateMatrixWorld(!0);for(let o of this.fittings.lanterns){let a=o.getWorldPosition(new A);this.lanterns.push({p:this.body.worldToLocal(a)})}this.clearables=[],this.isCleared=null,this.when={cleared:!1,night:!1,riding:!1},this.hammocks=s.getObjectByName("hull_hammocks"),this.layoutVersion=0;for(let o of this.sails.square){let a=this.rigging.colliders[o.mastName];if(!a)continue;o.space=this.rig.group,o.colliders={course:[...a.lower,...a.lowerHead,...a.futtock,...a.backstay],topsail:[...a.topmast,...a.backstay],topgallant:[...a.tg,...a.backstay],royal:[...a.backstay]}[o.kind]||[];let l={fore:{course:["fore stay","fore preventer stay"],topsail:["fore topmast stay","jib stay"],topgallant:["fore topgallant stay","fore topmast stay","jib stay"],royal:["fore royal stay","fore topgallant stay"]},main:{course:["main stay","main preventer stay"],topsail:["main topmast stay"],topgallant:["main topgallant stay","main topmast stay"],royal:["main royal stay","main topgallant stay"]},mizzen:{topsail:["mizzen topmast stay"],topgallant:["mizzen topgallant stay","mizzen topmast stay"],royal:["mizzen topgallant stay"]}}[o.mastName]?.[o.kind]||[];o.stays=l.map(c=>this.rigging.stayLines[c]).filter(Boolean)}this.flags={ensign:new ns("ensign",8.5,4.25,this.body),admiral:new ns("admiral",5,2.5,this.body),jack:new ns("union",4.2,2.1,this.body),unionFore:new ns("union",3.6,1.8,this.body),unionMain:new ns("union",3.6,1.8,this.body)},this.damage=new hu(this),this.effects=new du(t),this.wake=new fu(t,e.uniforms),this.helm=0,this.distance=0,this.pose="sail",this.cur=gg(Vi.sail),this.tween=null,this.dirty=!0,this.time=0,this.windTarget={dir:-135,str:.6},this.windNow={...this.windTarget},this.carry={...Rf(this.windTarget.dir,this.windTarget.str)},this.snap=!0}setWind(t,e,i=!1){t!=null&&(this.windTarget.dir=t),e!=null&&(this.windTarget.str=e),i&&(this.windNow={...this.windTarget},this.snap=!0),this.dirty=!0}poseNames(){return Object.keys(Vi).filter(t=>!Vi[t].hidden)}setPose(t,e=!1){if(!Vi[t])return;this.pose=t;let i=gg(Vi[t]);if(e){this.cur=i,this.tween=null,this.dirty=!0;return}this.tween={from:{...this.cur},to:i,k:0,dur:8}}get portsOpen(){return Math.max(this.cur.ports,this.aired??0)}loaded(t){return this.guns.ports.filter(e=>e.side===t&&e.firedAt==null&&e.fireAt<0&&e.run>.98)}fireBroadside(t=1){return!Vi[this.pose].ports||this.reloading(t)>0?!1:(this.loaded(t).sort((e,i)=>i.x-e.x).forEach((e,i)=>{e.fireAt=this.time+i*.075+Math.random()*.08}),!0)}readyGuns(){for(let t of this.guns.ports)t.fireAt=-1,t.firedAt=null,t.recoil=0,t.served=!1;this.gunsMoved=0,this.dirty=!0,this.layoutVersion++}reloading(t){let e=0;for(let i of this.guns.ports)i.side===t&&!i.served&&(i.firedAt!=null||i.fireAt>=0)&&(e=Math.max(e,i.firedAt==null?xg:i.firedAt+i.readyIn+vg-this.time));return e}report(){let t=this.state,e=this.W,i=this.carry,s=["no","one reef","two reefs","three reefs"];if(!e)return null;let r=Math.abs(this.windTarget.dir),o=this.cur.anchor>.5,a=[];if(o)return{sail:"Riding to her anchor, swung head to wind.",hint:"",anchored:o};let l=Math.round(i.reefs),c=f=>t[`set.${f}`]>.5;l&&a.push(`${s[l]} in the topsails`),c("topgallant")?c("royal")?a.push(c("stunTop")?"every stitch set, studding sails too":"all plain sail"):a.push("royals in, their yards sent down"):a.push("topgallants furled");let u=[];return r<62&&u.push("Too close to the wind: her sails shiver and she loses way. She lies no nearer than six points (67\xB0)."),this.cur.ports>.5&&i.lowerPorts<.5&&u.push("Too much sea to open the lower-deck ports: the 32-pounders stay housed."),{sail:`Making ${(e.speed/.5144).toFixed(1)} knots: ${a.join(", ")}.`,hint:u.join(" ")}}update(t,e){if(this.time=t,this.tween){let P=this.tween;P.k=Math.min(1,P.k+e/P.dur);for(let k of Object.keys(P.to)){let H=P.from[k],U=P.to[k],[Q,V]=tw(k,H,U),j=Math.min(1,Math.max(0,(P.k-Q)/(V-Q)));this.cur[k]=H+(U-H)*mu(j)}P.k>=1&&(this.tween=null,this.layoutVersion++),this.dirty=!0}let i=Rf(this.windTarget.dir*(1-this.cur.anchor),this.windTarget.str),s=this.carry;this.snap||(s.reefs>1.01&&(i.topgallant=0),(s.reefs>.01||s.topgallant<1)&&(i.royal=0),s.royal>0&&(i.reefs=Math.min(i.reefs,s.reefs),i.topgallant=Math.max(i.topgallant,s.topgallant)),s.topgallant>0&&(i.reefs=Math.min(i.reefs,Math.max(1,s.reefs))));for(let[P,k]of Object.entries(i)){let H=this.carry[P],U=this.snap?1/0:e/5;H!==k&&(this.carry[P]=H+Math.max(-U,Math.min(U,k-H)),P==="lowerPorts"&&this.carry[P]===k&&this.layoutVersion++,this.dirty=!0)}this.snap=!1;let r=this.state={...this.cur,reefs:this.carry.reefs};for(let P of Kh){let k=this.carry[P],H=`hoist.${P}`;H in r&&P!=="topsail"?(r[H]*=mu(Math.min(1,k/.55)),r[`set.${P}`]*=mu(Math.max(0,(k-.55)/.45))):r[`set.${P}`]*=mu(k)}for(let P of this.topmen){let k=r[`set.${P.kind}`];(k>.01&&k<.99||P.kind==="topsail"&&r.reefs%1>.01&&r.reefs%1<.99)&&(P.until=t+4),P.group.visible=t<P.until&&P.until-t<5}let o=this.windNow,a=this.windTarget,l=1-Math.exp(-e*1.2),c=mg(a.dir-o.dir),u=a.str-o.str;(Math.abs(c)>.05||Math.abs(u)>.001)&&(o.dir=mg(o.dir+c*l),o.str+=u*l,this.dirty=!0);let f=ag(r,o.dir,o.str);f.toward=new A(f.toward[0],0,f.toward[1]),f.apparent=new A(f.apparent[0],0,f.apparent[1]),this.W=f,this.sea.setCaps(o.str);let m=this.sea;this.distance+=f.speed*e;let p=Math.atan2(f.toward.z,f.toward.x);m.setState({windTo:p,scale:f.waveScale,swellTo:p+r.swellTurn,swell:r.swell,wind:f.U}),m.advance(t,this.distance);let g=m.motion(f.speed);this.root.position.y=g.heave,this.root.rotation.z=g.pitch,this.root.rotation.x=-g.roll,this.body.rotation.x=f.heel,this.body.rotation.z=af,this.dirty&&(this.rig.applyYards({hoist:{topsail:r["hoist.topsail"],topgallant:r["hoist.topgallant"],royal:r["hoist.royal"]},reefs:r.reefs,brace:f.brace,boomSwing:f.boomSwing}),this.damage.yards()),this.root.updateMatrixWorld(!0),this.sea.uniforms.uShipInv.value.copy(this.body.matrixWorld).invert();for(let P of this.sails.square)P.update(r[`set.${P.kind}`],f.belly,t,f.luff,r.reefs);for(let P of this.sails.stay)P.update(r[`set.${P.kind}`],f.belly,t,f.lee);this.sails.spanker.update(r["set.spanker"],f.belly,t,f.lee);for(let P of this.sails.stun)P.update(r[`set.${P.kind}`],f.belly,t);let x=this.dirty,h=f.apparent.clone().multiplyScalar(.5);for(let P of this.guns.ports){if(P.fireAt>=0&&t>=P.fireAt&&(P.fireAt=-1,r.runOut>.9&&(P.firedAt=t,P.readyIn=xg*(.85+Math.random()*.15),this.effects.gunshot(this.body.localToWorld(this.guns.muzzle(P)),P.out.clone().transformDirection(this.body.matrixWorld),h))),P.firedAt==null)continue;let k=t-P.firedAt,H=(k-P.readyIn)/vg,U=P.recoil;P.recoil=k<0||H>=1?0:k<.14?k/.14:H>0?1-H*H*(3-2*H):1,(k<0||H>=1)&&(P.firedAt=null),(U<1&&P.recoil===1||U>0&&P.recoil===0)&&(this.gunsMoved=t+1),P.recoil!==U&&(x=!0)}this.gunsMoved&&t>this.gunsMoved&&(this.gunsMoved=0,this.layoutVersion++);let d=r.airing&&this.night<.6&&!(this.rain>.15)?r.airing:0,v=this.aired??d;this.aired=this.snap||Math.abs(d-v)<.004?d:v+(d-v)*Math.min(1,e*.8),this.aired!==this.wasAired&&(this.wasAired=this.aired,x=!0),x&&this.guns.apply(this.portsOpen,r.runOut,this.carry.lowerPorts),this.rigging.updateRunning(this.sails,r,f),this.dirty&&this.fittings.setAnchor(r.anchor),this.fittings.update(e,this.helm);let y=r.cleared>.5;if(y!==this.isCleared){this.isCleared=y;for(let P of this.clearables)P.setCleared(y);this.when.changed=!0}let _=this.night>.9,M=r.cables>.5,w=this.when;(w.changed||w.night!==_||w.riding!==M)&&(this.when={cleared:y,night:_,riding:M},this.stock.setWhen(this.when),this.hammocks.visible=y||!_,this.strollers.below=!_||y,this.layoutVersion++),Ia.uTime.value=t,Ia.uSway.value.set(-Math.tan(this.root.rotation.x+f.heel),Math.tan(this.root.rotation.z+af)),this.walkMap.sync(this),this.strollers.update(e,P=>this.furnishing.userData.levels[P].visible),this.gulls.update(t,this.night);let S=this.rig,b=f.apparent.clone().setY(0).normalize();ns.update(t,.2+.8*Math.min(1,f.apparent.length()/12));let E=(P,k)=>Ne(P.local[k].clone(),P.group,this.body),R=Ne(new A(S.gaff.L-.1,0,0),S.gaff.group,this.body),I=this.flags.ensign,L=!(this.night>.9)||y;I.mesh.visible=L,r.gaffEnsign>.5?I.place(R,b):I.place(this.fittings.ensignStaff,b),this.flags.admiral.place(E(S.masts.fore,"poleHead").add(new A(0,.1,0)),b);let N=(P,k)=>{let[H,U]=this.rigging.stayLines[P];return H.clone().lerp(U,k).add(new A(0,-.3,0))};for(let[P,k,H]of[[this.flags.unionFore,"fore topgallant stay",.42],[this.flags.unionMain,"main topmast stay",.5]])P.mesh.visible=r.unionStays>.5,P.place(N(k,H),b);if(this.flags.jack.mesh.visible=r.jack>.5&&L,this.flags.jack.place(this.fittings.jackStaff,b),e>0&&f.speed>.5&&!this.cutOpen){let P=this.sea.heightAt(27.5,0),k=Math.max(0,P-this.root.position.y+.2),H=f.speed/6*(.6+3*k)*e*60*.9;if(H>.05)for(let U of[1,-1]){let Q=this.body.localToWorld(new A(27.2,.2,U*1.6)),V=new A(.5,0,U).normalize().transformDirection(this.body.matrixWorld);this.effects.spray(Q,V,new A(0,0,0),H)}}this.puff=(this.puff??0)-e,e>0&&this.puff<=0&&!(r.cleared>.5)&&this.chimneyShown!==!1&&(this.puff=.16,this.effects.chimney(this.body.localToWorld(new A(19.78,ct("qd",20.3)+2.12,1.6)),f.apparent)),this.effects.update(e,this.scene.userData.camera?.position),this.wake.update(this.distance,f.speed),this.dirty=!1}};var Is={fair:{cover:.36,thick:.4,grey:0,sun:1,sky:1,far:3800,rain:0,storm:0},cloudy:{cover:.62,thick:.8,grey:.12,sun:.85,sky:1.05,far:3600,rain:0,storm:0},overcast:{cover:.9,thick:1,grey:.99,sun:.2,sky:2.8,far:2800,rain:0,storm:0},rain:{cover:.95,thick:1,grey:.995,sun:.08,sky:3,far:1300,rain:.65,storm:0},squall:{cover:1,thick:1,grey:1,sun:.04,sky:2.5,far:700,rain:1,storm:1},fog:{cover:.8,thick:1,grey:1,sun:.06,sky:2.5,far:170,rain:0,storm:0}},Nf={auto:"With the wind",fair:"Fair",overcast:"Overcast",rain:"Rain",squall:"Squall",fog:"Fog"},yg=Object.keys(Is.fair),Df=[[.4,"fair"],[.68,"cloudy"],[.84,"overcast"],[.95,"rain"]];function _g(n,t){if(Is[n])return{...Is[n]};let e=Df.findIndex(([l])=>t<=l);if(e===0)return{...Is.fair};if(e<0)return{...Is.rain};let[i,s]=Df[e-1],[r,o]=Df[e],a=(t-i)/(r-i);return Object.fromEntries(yg.map(l=>[l,Is[s][l]+(Is[o][l]-Is[s][l])*a]))}var qa=new A(36,22,36),xu=class{constructor(t,e,i){this.env=e,this.name="auto",this.now=_g("fair",0),this.calm=matchMedia("(prefers-reduced-motion: reduce)").matches,this.flash=0,this.next=5,this.stale=0;let s=i?1500:5e3,r=new Float32Array(s*6),o=new Float32Array(s*2);for(let l=0;l<s;l++){let c=[Math.random()*qa.x,Math.random()*qa.y,Math.random()*qa.z];r.set([...c,...c],l*6),o[l*2+1]=.6+Math.random()*.8}let a=new Zt;a.setAttribute("position",new te(r,3)),a.setAttribute("end",new te(o,1)),this.count=s,this.rainU={uFall:{value:new A},uVel:{value:new A(0,-8,0)},uMid:{value:new A},uBox:{value:qa},uA:{value:0},uLight:{value:1}},this.rain=new Ho(a,new he({uniforms:this.rainU,transparent:!0,depthWrite:!1,vertexShader:`attribute float end; uniform vec3 uFall, uVel, uMid, uBox; varying float vA;
        void main() { vec3 p = mod(position + uFall - uMid, uBox) - uBox * 0.5;
          vA = (1.0 - smoothstep(0.35, 0.5, max(abs(p.x) / uBox.x, abs(p.z) / uBox.z))) * (end > 0.0 ? 0.15 : 1.0);
          gl_Position = projectionMatrix * viewMatrix * vec4(p + uMid - uVel * end * 0.045, 1.0); }`,fragmentShader:"uniform float uA, uLight; varying float vA; void main() { gl_FragColor = vec4(vec3(0.62, 0.67, 0.7) * uLight, uA * vA); }"})),this.rain.frustumCulled=!1,this.rain.visible=!1,this.rain.renderOrder=12,this.rain.userData.noAO=!0,t.add(this.rain),this.apply()}set(t,e=!1){this.name=Nf[t]?t:"auto",this.instant=e}update(t,{wind:e,windVec:i,eye:s,under:r,seconds:o=5}){let a=_g(this.name,e),l=this.now,c=this.instant?1:t/o,u=!1;for(let m of yg){let p=a[m]-l[m],g=(m==="far"?3800:1)*c;if(Math.abs(p)<1e-4){l[m]=a[m];continue}l[m]+=Math.sign(p)*Math.min(Math.abs(p),Math.max(g,m==="far"?Math.abs(p)*c*3:0)),u=!0}if(this.stale+=u?t:0,u&&this.apply(),(u&&(this.instant||this.stale>.8)||!u&&this.stale>0)&&(this.env.relight(),this.stale=0),this.instant=!1,l.storm>.6&&t>0&&(this.next-=t,this.next<=0)){this.next=7+Math.random()*14;let m=.4+Math.random()*2.6;this.calm||(this.flash=1.2-m*.2),this.onThunder?.(m*2.9,1/(.6+m))}(this.flash>0||this.lit)&&(this.flash=Math.max(0,this.flash-t*2.8),this.env.setFlash(this.flash*this.flash),this.lit=this.flash>0);let f=this.rainU;this.rain.visible=l.rain>.02&&!r,f.uVel.value.set(i.x*.8,-8.5,i.z*.8),f.uFall.value.addScaledVector(f.uVel.value,t);for(let m of["x","y","z"])f.uFall.value[m]%=qa[m];f.uMid.value.copy(s),f.uA.value=.42*Math.min(1,l.rain*1.3),f.uLight.value=this.env.light,this.rain.geometry.setDrawRange(0,2*Math.floor(this.count*Math.min(1,l.rain)))}apply(){this.env.setAir(this.now)}};var Uf={sail:"Full sail",trafalgar:"Trafalgar, 1805",action:"Cleared for action",anchor:"At anchor",quarter:"Quarter",broadside:"Broadside",bow:"Bow",stern:"Stern",deck:"Deck",aloft:"Aloft",galleries:"Galleries",head:"Figurehead",inside:"Inside",all:"All",quarterdeck:"Quarterdeck",upper:"Upper deck",middle:"Middle deck",lower:"Lower deck",orlop:"Orlop",hold:"Hold"};function vu(n,t,e=!1){let i=Math.abs(n),s=n<0?"port":"starboard",r=i<22.5?"dead ahead":i<67.5?`on the ${s} bow`:i<112.5?`on the ${s} beam`:i<157.5?`on the ${s} quarter`:"dead astern",o=jh(t),a=Af(o);return`${sg[a]} (force ${a}, ${Math.round(o/.5144)} knots)${e?"":`, ${r}`}`}var _u=class{constructor({onBattle:t,onWeather:e,onSound:i,onTour:s,onPose:r,onView:o,onFire:a,onWind:l,wind:c,poses:u,views:f,levels:m,onLevel:p,onCut:g,rooms:x,onRoom:h,onWhole:d,onXray:v,onLabels:y,onMode:_,onTime:M,onQuality:w,touch:S}){let b=document.getElementById("ui");b.innerHTML=`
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
      </div>`;let E=b.querySelector("#panelBody"),R=$=>{E.style.display=$?"none":"",b.classList.toggle("collapsed",$)};b.querySelector("#collapse").onclick=()=>R(E.style.display!=="none"),window.innerWidth<700&&R(!0),b.querySelector("#startBattle").onclick=$=>{$.currentTarget.blur(),t()},b.querySelector("#startTour").onclick=$=>{$.currentTarget.blur(),s()},this.qualityButtons={};for(let[$,ot]of[["high","High"],["medium","Medium"],["low","Low"]]){let ut=document.createElement("button");ut.textContent=ot,ut.onclick=()=>w($),b.querySelector("#qualities").appendChild(ut),this.qualityButtons[$]=ut}this.modeButtons={};let I=b.querySelector("#modes");for(let[$,ot]of[["free","Free camera"],["sailor","Sailor (isometric)"]]){let ut=document.createElement("button");ut.textContent=ot,ut.onclick=()=>{_($),this.setMode($)},I.appendChild(ut),this.modeButtons[$]=ut}this.el=b,this.timeButtons={};let L=b.querySelector("#times");for(let[$,ot]of[["day","Day"],["dusk","Dusk"],["night","Night"]]){let ut=document.createElement("button");ut.textContent=ot,ut.onclick=()=>M($),L.appendChild(ut),this.timeButtons[$]=ut}this.weatherButtons={};for(let[$,ot]of Object.entries(Nf)){let ut=document.createElement("button");ut.textContent=ot,ut.onclick=()=>e($),b.querySelector("#weathers").appendChild(ut),this.weatherButtons[$]=ut}let N=b.querySelector("#sound");N.onclick=()=>{let $=N.getAttribute("aria-pressed")!=="true";N.setAttribute("aria-pressed",$),N.textContent=$?"On":"Off",N.classList.toggle("active",$),i($)},this.poseButtons={};let P=b.querySelector("#poses");for(let $ of u){let ot=document.createElement("button");ot.textContent=Uf[$]||$,ot.onclick=()=>{r($),this.setPose($)},P.appendChild(ot),this.poseButtons[$]=ot}let k=b.querySelector("#views");for(let $ of f){let ot=document.createElement("button");ot.textContent=Uf[$]||$,ot.onclick=()=>o($),k.appendChild(ot)}this.levelButtons={};let H=b.querySelector("#levels");for(let $ of m){let ot=document.createElement("button");ot.textContent=Uf[$]||$,ot.onclick=()=>{p($),this.setLevel($)},H.appendChild(ot),this.levelButtons[$]=ot}this.setLevel("all");let U=b.querySelector("#room");for(let[$,ot]of x){let ut=document.createElement("optgroup");ut.label=$;for(let wt of ot)ut.appendChild(new Option(wt,wt));U.appendChild(ut)}U.onchange=()=>{U.blur(),h(U.value)},this.setRoom=$=>{U.value=$||""},b.querySelector("#whole").onchange=$=>{$.target.blur(),d($.target.checked)},b.querySelector("#cut").oninput=$=>g(+$.target.value/100),b.querySelector("#xray").onchange=$=>v($.target.checked),b.querySelector("#labels").onchange=$=>y($.target.checked),this.fireGroup=b.querySelector("#fireGroup"),this.fireButtons=[-1,1].map($=>{let ot=document.createElement("button");return ot.className="accent",ot.onclick=()=>a($),b.querySelector("#fire").appendChild(ot),{b:ot,side:$,name:$<0?"Port":"Starboard"}}),this.windText=b.querySelector("#windText"),this.sailText=b.querySelector("#sailText"),this.windHint=b.querySelector("#windHint");let Q=b.querySelector("#windDir"),V=b.querySelector("#windStr"),j=b.querySelector("#windText");Q.value=c.dir,V.value=Math.round(c.str*100);let tt=()=>{let $=+Q.value,ot=+V.value/100;j.textContent=vu($,ot),l($,ot)};Q.oninput=V.oninput=tt,j.textContent=vu(c.dir,c.str),this.windSet=($,ot)=>{Q.value=$,V.value=Math.round(ot*100),j.textContent=vu($,ot)}}report(t){let e=(s,r)=>{s.textContent!==r&&(s.textContent=r)},i=t.report();e(this.windText,vu(t.windTarget.dir,t.windTarget.str,i?.anchored)),i&&(e(this.sailText,i.sail),e(this.windHint,i.hint));for(let{b:s,side:r,name:o}of this.fireButtons){let a=t.reloading(r),l=a<=0&&t.loaded(r).length>0;e(s,a>0?`${o}: loading, ${Math.ceil(a)} s`:l?o:`${o}: running out`),s.disabled=!l}}setQuality(t){for(let[e,i]of Object.entries(this.qualityButtons))i.classList.toggle("active",e===t)}setWeather(t){for(let[e,i]of Object.entries(this.weatherButtons))i.classList.toggle("active",e===t)}setTime(t){for(let[e,i]of Object.entries(this.timeButtons))i.classList.toggle("active",e===t)}setMode(t){for(let[e,i]of Object.entries(this.modeButtons))i.classList.toggle("active",e===t);this.el.querySelector("#sailorHint").style.display=t==="sailor"?"":"none",this.el.querySelector("#levels").style.opacity=t==="sailor"?.45:1,this.el.querySelector("#levels").style.pointerEvents=t==="sailor"?"none":"",this.el.querySelector("#views").style.opacity=t==="sailor"?.45:1,this.el.querySelector("#views").style.pointerEvents=t==="sailor"?"none":""}setLevel(t){for(let[e,i]of Object.entries(this.levelButtons))i.classList.toggle("active",e===t)}setPose(t){for(let[e,i]of Object.entries(this.poseButtons))i.classList.toggle("active",e===t);this.fireGroup.style.display=t==="action"||t==="trafalgar"?"":"none"}};var ew=1e-7,kf=new A,Ff=new A,zf=new A,Of=new A,Bf=new A,Hf=new A;function bg(n,t,e,i,s){Hf.subVectors(t,n),kf.subVectors(i,e),Ff.subVectors(s,e),zf.crossVectors(Hf,Ff);let r=kf.dot(zf);if(Math.abs(r)<ew)return!1;let o=1/r;Of.subVectors(n,e);let a=Of.dot(zf)*o;if(a<0||a>1)return!1;Bf.crossVectors(Of,kf);let l=Hf.dot(Bf)*o;if(l<0||a+l>1)return!1;let c=Ff.dot(Bf)*o;return c>0&&c<1}function iw(n,t){let e=n.mesh;if(!e.visible)return null;let i=new ht().multiplyMatrices(t,e.matrixWorld),s=e.geometry.attributes.position,r=n.NU,o=n.NV,a=(f,m)=>new A().fromBufferAttribute(s,m*r+f).applyMatrix4(i),l=[],c=new Ni,u=[];for(let f=1;f<o-2;f++)for(let m=1;m<r-2;m++){let p=a(m,f),g=a(m+1,f),x=a(m,f+1),h=a(m+1,f+1);l.push([p,g,h],[p,h,x]),c.expandByPoint(p).expandByPoint(g).expandByPoint(x).expandByPoint(h),u.push([p,g],[p,x])}return{name:n.name,tris:l,box:c,lines:u}}function nw(n){n.root.updateMatrixWorld(!0);let t=[];for(let e of n.sails.square){if(!e.foot.yard||e.setNow<.999)continue;let i=e.mesh.geometry.attributes.position,s=e.foot.yard;for(let[r,o]of[[i.count-e.NU,-1],[i.count-1,1]])e.mesh.localToWorld(new A().fromBufferAttribute(i,r)).distanceTo(s.group.localToWorld(new A(0,s.r,o*s.L*.465)))>.3&&t.push(`1	${e.name} clew ${o>0?"starboard":"port"} off the yardarm`)}return t}function Vf(n){n.root.updateMatrixWorld(!0);let t=new ht().copy(n.body.matrixWorld).invert(),e=[],i=new A,s=new A,r=new A,o=a=>Math.min(1,Math.max(0,a));for(let a of Object.values(n.rig.masts))for(let l of Object.values(a.yards)){if(!l.group.visible)continue;let c=new ht().multiplyMatrices(t,l.group.matrixWorld),u=new A(0,0,-l.L/2).applyMatrix4(c),f=new A(0,0,l.L/2).applyMatrix4(c);i.subVectors(f,u);let m=null;for(let[p,g,x,h]of n.rigging.standing.segs){if(Math.max(p.y,g.y)<Math.min(u.y,f.y)-1||Math.min(p.y,g.y)>Math.max(u.y,f.y)+1)continue;s.subVectors(g,p),r.subVectors(u,p);let d=i.dot(i),v=s.dot(s),y=s.dot(r),_=i.dot(r),M=i.dot(s),w=d*v-M*M,S=w>1e-9?o((M*y-_*v)/w):0,b=(M*S+y)/v;b<0?(b=0,S=o(-_/d)):b>1&&(b=1,S=o((M-_)/d));let E=u.clone().addScaledVector(i,S).distanceTo(p.clone().addScaledVector(s,b))-l.r*(1-.5*Math.abs(2*S-1))-h;(!m||E<m.gap)&&(m={gap:E,yard:`${a.name} ${l.name}`,rope:x})}m&&e.push(m)}return e.sort((a,l)=>a.gap-l.gap)}function Mg(n){n.root.updateMatrixWorld(!0);let t=new ht().copy(n.body.matrixWorld).invert(),i=[...n.sails.square,...n.sails.stay,n.sails.spanker,...n.sails.stun].map(u=>iw(u,t)).filter(Boolean),s=[];for(let u of[n.rigging.standing,n.rigging.running,n.rigging.sailLines])for(let f of u.segs)s.push(f);let r=(u,f,m)=>new A(u,f,m),o=(u,f)=>f.applyMatrix4(new ht().multiplyMatrices(t,u.matrixWorld));for(let u of Object.values(n.rig.masts)){for(let x of Object.values(u.yards))s.push([o(x.group,r(0,0,-x.L/2)),o(x.group,r(0,0,x.L/2)),`${u.name} ${x.name} yard`]);let f=u.h;s.push([o(u.group,r(0,0,0)),o(u.group,r(0,f.lowerHead,0)),`${u.name} lower mast`]),s.push([o(u.group,r(u.dTop,f.topmastHeel,0)),o(u.group,r(u.dTop,f.topmastHead,0)),`${u.name} topmast`]),s.push([o(u.group,r(u.dTg,f.tgHeel,0)),o(u.group,r(u.dTg,f.poleHead,0)),`${u.name} topgallant mast`]);let m=f.topLen,p=f.topW/2,g=f.topY+.2;s.push([o(u.group,r(-m*.45,g,-p)),o(u.group,r(m*.55,g,-p)),`${u.name} top`]),s.push([o(u.group,r(-m*.45,g,p)),o(u.group,r(m*.55,g,p)),`${u.name} top`]),s.push([o(u.group,r(m*.55,g,-p)),o(u.group,r(m*.55,g,p)),`${u.name} top`])}let a=new Map;for(let u of Vf(n))u.gap<-.12&&a.set(`${u.yard} yard  x  ${u.rope}`,1);let l=new Ni,c=(u,f)=>{let m=`${u}  x  ${f}`;a.set(m,(a.get(m)||0)+1)};for(let[u,f,m]of s){l.makeEmpty().expandByPoint(u).expandByPoint(f);for(let p of i)if(l.intersectsBox(p.box)){for(let[g,x,h]of p.tris)if(bg(u,f,g,x,h)){c(m,p.name);break}}}for(let u of i)for(let f of i){if(u===f||!u.box.intersectsBox(f.box))continue;let m=0;for(let[p,g]of u.lines)if(l.makeEmpty().expandByPoint(p).expandByPoint(g),!!l.intersectsBox(f.box)){for(let[x,h,d]of f.tris)if(bg(p,g,x,h,d)){m++;break}}m&&u.name<f.name&&c(`sail ${u.name}`,f.name)}return[...a.entries()].sort((u,f)=>f[1]-u[1]).map(([u,f])=>`${f}	${u}`).concat(nw(n))}var Gf={all:1/0,quarterdeck:Jt.poop-.52,upper:Jt.qd-.52,middle:Jt.upper-.52,lower:Jt.middle-.52,orlop:Jt.lower-.52,hold:Jt.orlop-.52},sw={poop:Jt.poop+2.1},zn=Zr.slice(0,3),ao=n=>n.toFixed(3),wg=zn.flatMap(n=>Array.from({length:n.count},(t,e)=>{let i=n.x0+e*n.dx;return Mt(i,Jt[n.deck]+n.cy+Pe(i))-ii})),rw=`
uniform vec3 uPortSky, uPortOpen; uniform float uBelow; varying vec3 vPortLight;
uniform float uPortZ[${wg.length}]; // the inner face of the side at each port
vec3 portLight(vec3 p, vec3 n) {
  float up = p.y - 0.85 * pow((p.x - 2.0) / 28.0, 2.0);
  if (up < 0.95 || up > 7.2) return vec3(0.0);
  int d = up < 3.05 ? 0 : up < 5.15 ? 1 : 2, first = d == 0 ? 0 : d == 1 ? ${zn[0].count} : ${zn[0].count+zn[1].count};
  ${["x0","dx","count","w","h"].map(n=>`float ${n} = d == 0 ? ${ao(zn[0][n])} : d == 1 ? ${ao(zn[1][n])} : ${ao(zn[2][n])};`).join(" ")}
  float cy = d == 0 ? ${ao(Jt.lower+zn[0].cy)} : d == 1 ? ${ao(Jt.middle+zn[1].cy)} : ${ao(Jt.upper+zn[2].cy)}, near = floor((p.x - x0) / dx + 0.5), sum = 0.0;
  for (int k = -1; k <= 1; k++) {
    float i = near + float(k);
    float is = step(-0.5, i) * step(i, count - 0.5), z = uPortZ[first + int(clamp(i, 0.0, count - 1.0))];
    vec3 l = vec3(x0 + i * dx, p.y - up + cy, z) - p, m = vec3(l.xy, -z - p.z); // starboard, larboard
    float a = dot(l, l), b = dot(m, m); l *= inversesqrt(a); m *= inversesqrt(b);
    sum += is * w * h * (max(0.0, dot(n, l) * 0.85 + 0.15) * max(0.0, l.z) / (3.1416 * a + w * h) + max(0.0, dot(n, m) * 0.85 + 0.15) * max(0.0, -m.z) / (3.1416 * b + w * h));
  }
  return uPortSky * uPortOpen[d] * sum;
}`,ow=`
{ // back along the line of sight to where it came in through the cut
  vec3 eye = (uShipInv * vec4(cameraPosition, 1.0)).xyz, d = isOrthographic ? -mat3(uShipInv) * vec3(viewMatrix[0].z, viewMatrix[1].z, viewMatrix[2].z) * 200.0 : vCutPos - eye;
  float tz = (vCutPos.z * uCutSide - uCutZ) / (d.z * uCutSide), ty = 0.0; vec3 q = vCutPos;
  for (int i = 0; i < 3; i++) { float e = (q.x - 2.0) / 28.0; ty += (q.y - uCutY - 0.85 * e * e) / (d.y - 0.0607 * e * d.x); q = vCutPos - ty * d; }
  if (d.z * uCutSide >= 0.0 || tz < 0.0 || tz > 1.0) tz = 9.0;
  if (d.y >= 0.0 || ty < 0.0 || ty > 1.0) ty = 9.0;
  if (min(ty, tz) > 1.0) discard;
  level = ty < tz; sawnBack = min(ty, tz); sawnAt = vCutPos - min(ty, tz) * d; sawnTo = level ? vec3(0.0, 1.0, 0.0) : vec3(0.0, 0.0, uCutSide);
}`,yu=class{constructor(t,e,i){this.ship=t,this.sun=e,this.rooms=i,this.uniforms={uShipInv:{value:new ht},uCutY:{value:1e5},uCutZ:{value:1e5},uCutSide:{value:1}},this.uniforms.uBelow={value:1},this.uniforms.uPortSky={value:new bt},this.uniforms.uPortOpen={value:new A},this.uniforms.uWet={value:0},this.rigCutZ={value:1e5},this.shellCutY={value:1e5},this.headCutY={value:1e5},this.level="all",this.cutZ=1e5,this.xray=!1,this.box=null,this.applied=new WeakSet,this.sections=[],this.section(),this.applyAll()}applyAll(){let t=[this.ship.rig.group,...Object.values(this.ship.flags).map(s=>s.mesh)],e=s=>{if(s.userData.side)return!1;for(let r=s;r;r=r.parent)if(t.includes(r))return!0;return!1},i=s=>this.ship.body.traverse(r=>{if(!(!r.material||e(r)!==s)){for(let o of Array.isArray(r.material)?r.material:[r.material])this.inject(o,s,!!r.userData.shell);r.castShadow&&(r.customDepthMaterial=this.depth(s,!!r.userData.shell,!!r.material.userData?.people))}});i(!1),i(!0)}section(){let t={},e=this.ship,i=Object.values(e.rig.masts).map(l=>l.group.children[0]),s=e.body.getObjectByName("hull");this.side=new _n(new Float32Array(lo*4),lo,1,Ti,zi);let r=(l,c)=>{for(let u=l;u;u=u.parent)if(u===c)return!0;return!1},o=(l,c)=>{let u=!!l.userData.shell,f=`${u}|${c}`,m=t[f]??=aw(c,this.side),p=l.isInstancedMesh?new di(l.geometry,m,0):new Bt(l.geometry,m);l.isInstancedMesh&&(p.instanceMatrix=l.instanceMatrix,p.count=l.count,p.frustumCulled=l.frustumCulled,p.boundingSphere=l.boundingSphere),p.name=`${l.name}-section`,p.userData={shell:u,section:!0,prop:c==="prop"&&!r(l,s)},p.visible=!1,p.receiveShadow=!1,this.sections.push(p),l.add(p)},a=[];e.body.traverse(l=>{l.isMesh&&a.push(l)});for(let l of a)if(i.includes(l))o(l,"timber");else{if(r(l,e.rig.group))continue;r(l,s)||r(l,e.interior)?/hammocks|nettings|shield|glass|lining|carving|figurehead/.test(l.name)||o(l,l.name==="ballast"?"stone":/^(planking|innerPlanking|bulwark|hull_ports|stern)$/.test(l.name)?"wall":/^hull_(keel|head)$/.test(l.name)?"prop":"timber"):l.geometry.userData.closed&&o(l,"prop")}}depth(t,e,i){let s=(t?"R":"")+(e?"S":"")+(i?"P":"");return this.depths||={},this.depths[s]||(this.depths[s]=new kr,Object.assign(this.depths[s].userData,{people:i,depth:!0}),this.inject(this.depths[s],t,e)),this.depths[s]}inject(t,e=!1,i=!1){if(this.applied.has(t))return;this.applied.add(t);let s=!!t.userData.people,r=!!t.userData.depth,o=!r&&!e&&!!t.isMeshStandardMaterial,a=e&&t.side===Be;e&&!r&&(t.alphaToCoverage=!0);let l=this.uniforms,c=t.onBeforeCompile,u=t.customProgramCacheKey?t.customProgramCacheKey():"";t.onBeforeCompile=(f,m)=>{c&&c.call(t,f,m),f.uniforms.uShipInv=l.uShipInv,Object.assign(f.uniforms,wn,{uRoomEye:r?xf:so}),f.uniforms.uCutY=i?this.shellCutY:s?this.headCutY:l.uCutY,f.uniforms.uCutZ=e?this.rigCutZ:l.uCutZ,f.uniforms.uCutSide=l.uCutSide,f.uniforms.uBelow=l.uBelow,f.uniforms.uWet=l.uWet,r||Object.assign(f.uniforms,{uPortSky:l.uPortSky,uPortOpen:l.uPortOpen,uPortZ:{value:wg}}),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uShipInv;
varying vec3 vCutPos;`+(o?rw:"")).replace("#include <project_vertex>",`#include <project_vertex>
vec4 cutP = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
cutP = instanceMatrix * cutP;
#endif
vCutPos = (uShipInv * modelMatrix * cutP).xyz;
${o?"vPortLight = uBelow < 0.98 ? (1.0 - uBelow) * portLight(vCutPos, mat3(uShipInv) * inverseTransformDirection(transformedNormal, viewMatrix)) : vec3(0.0);":""}`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
uniform float uCutY, uCutZ, uCutSide, uBelow, uWet;
varying vec3 vCutPos;`+Dh+(o?`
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
  ${o?"reflectedLight.indirectDiffuse += vPortLight * BRDF_Lambert(material.diffuseColor);":""} }`)},t.customProgramCacheKey=()=>`${u}|cut${e?"R":""}${a?"C":""}${i?"S":""}${s?"P":""}`,t.needsUpdate=!0}get active(){return this.level!=="all"||this.cutZ<50||!!this.box}get opened(){return wn.uRoomK.value}openBox(t){t?.level!==this.box?.level&&(this.culled=null),this.box=t}look(t,e,i){let s=wn,r=this.box,o=1-Math.exp(-i*7),a=s.uRoomK.value;if(r){let f=a<.02?1:o;s.uRoomLo.value.lerp(r.lo,f),s.uRoomHi.value.lerp(r.hi,f),s.uRoomDeck.value.lerp(r.deck,f),s.uRoomSide.value.lerp(r.side,f),s.uRoomLit.value+=(r.lit-s.uRoomLit.value)*f}if(s.uRoomK.value=r?Math.min(1,a+(1.001-a)*o):a<.02?0:a*(1-o),!s.uRoomK.value)return;let l=this.uniforms.uShipInv.value,c=s.uRoomDeck.value,u=new A;t.updateMatrixWorld(),t.isPerspectiveCamera?(u.setFromMatrixPosition(t.matrixWorld).applyMatrix4(l),so.value.set(u.x,u.y-c.x-c.y*u.x,u.z,1)):(u.setFromMatrixColumn(t.matrixWorld,2).transformDirection(l),so.value.set(u.x,u.y-c.y*u.x,u.z,0)),u.copy(e).transformDirection(l),xf.value.set(u.x,u.y-c.y*u.x,u.z,0)}setLevel(t){this.level=t;let e=Gf[t]??sw[t];this.uniforms.uCutY.value=Number.isFinite(e)?e:1e5,this.shellCutY.value=Math.max(this.uniforms.uCutY.value,.6),this.headCutY.value=this.uniforms.uCutY.value+.62,this.refresh()}setCut(t){this.cutZ=t<=.001?1e5:9-t*8.97,this.uniforms.uCutZ.value=this.cutZ,this.uniforms.uCutSide.value=1,this.refresh()}setCutPlane(t,e){this.cutZ=t,this.uniforms.uCutZ.value=t,this.uniforms.uCutSide.value=e,this.refresh()}setXray(t){this.xray=t,this.ship.body.traverse(e=>{if(!e.isMesh||!e.userData.shell||e.userData.section)return;let i=e.material;e.userData.solid||(e.userData.solid={transparent:i.transparent,opacity:i.opacity,depthWrite:i.depthWrite});let s=e.userData.solid;i.transparent=t?!0:s.transparent,i.opacity=t?.14:s.opacity,i.depthWrite=t?!1:s.depthWrite,i.needsUpdate=!0}),this.refresh()}refresh(){this.ship.cutOpen=this.level!=="all"||this.cutZ<50,this.ship.chimneyShown=["all","poop"].includes(this.level)&&this.cutZ>50;for(let t of this.sections)t.visible=this.ship.cutOpen&&!this.xray&&(!t.userData.prop||this.cutZ<50);if(this.shellCutY.value<100){let t=this.side.image.data,e=i=>this.shellCutY.value+Pe(i);for(let i=0;i<lo;i++){let s=-31+62*i/(lo-1),r=Mt(s,e(s)),o=(Mt(s+.05,e(s))-Mt(s-.05,e(s)))*10;t[i*4]=r,t[i*4+1]=r-ii*Math.hypot(1,o)}this.side.needsUpdate=!0}this.culled=null}shown(t,e){let i=yi.indexOf(t);if(this.box){let r=yi.indexOf(this.box.level);if(i===r||i===r-1)return!0}if(this.level==="all")return this.cutZ<50||this.xray||e?!0:i>=3||i===2&&this.ship.portsOpen>.02;let s=yi.indexOf({quarterdeck:"qd"}[this.level]??this.level);return i<=s&&(i>=s-1||this.cutZ<50)}update(t){this.uniforms.uShipInv.value.copy(this.ship.body.matrixWorld).invert();let e=this.ship.body.worldToLocal(t.position.clone()),i=this.level==="all"&&e.x>-29&&e.x<29&&e.y<Math.min(De(e.x),ct("qd",e.x)+1.4)&&Math.abs(e.z)<Mt(e.x,e.y);this.inboard=i,this.eye=e;let s=`${this.box?.level}|${this.level}|${this.cutZ<50}|${this.xray}|${i}|${this.ship.portsOpen>.02}`;if(s===this.culled)return;this.culled=s;let r=this.ship;for(let o of yi){let a=this.shown(o,i);for(let l of[r.interior.userData.levels[o],r.stock.levels[o],this.rooms.levels[o],r.fittings.levels[o]])l&&(l.visible=a)}for(let{mesh:o,list:a,tampions:l}of[...r.guns.barrels,...r.guns.carriages])for(let c of[o,l])c&&(c.visible=this.shown(a[0].tier.deck,i)||this.level==="all"&&this.ship.cur.runOut>.02)}},lo=512;function aw(n,t){let e=new Ce({side:Ye,roughness:.85,vertexColors:n==="prop"}),i=n==="wall",s=i||n==="stone",r=n==="stone",o=n==="prop";return e.onBeforeCompile=a=>{a.uniforms.uDetail=kn,a.uniforms.uSide={value:t},s&&(a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
flat varying vec2 vLens;`).replace("#include <project_vertex>",`#include <project_vertex>
vLens = vec2(projectionMatrix[2][2], projectionMatrix[3][2]);`)),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform mat4 uShipInv; uniform sampler2D uSide; vec3 sawnAt, sawnTo; bool level; float sawnBack;${s?` flat varying vec2 vLens;
void atCut() { float z = isOrthographic ? -vViewPosition.z + 200.0 * sawnBack : -vViewPosition.z * (1.0 - sawnBack); gl_FragDepth = clamp((isOrthographic ? vLens.x * z + vLens.y : -(vLens.x * z + vLens.y) / z) * 0.5 + 0.5, 0.0, 1.0); }`:""}
${is}`).replace("#include <map_fragment>",`${ow}
${i?`gl_FragDepth = gl_FragCoord.z;
if (level) { // mouldings and racks let into the side must not show through its sawn top: give that its true depth
  float i = (sawnAt.x + 31.0) / 62.0 * ${(lo-1).toFixed(1)}; vec2 w = mix(texelFetch(uSide, ivec2(int(i), 0), 0).xy, texelFetch(uSide, ivec2(int(i) + 1, 0), 0).xy, fract(i));
  if (i > 0.0 && i < ${(lo-1).toFixed(1)} && abs(sawnAt.z) < w.x && abs(sawnAt.z) > w.y) atCut();
}`:r?`gl_FragDepth = gl_FragCoord.z; if (sawnAt.y < ${(Pi+.03).toFixed(2)}) atCut(); // it lies in the hold's lining, which must not show before it`:""}
{ vec2 m = level ? sawnAt.xz : sawnAt.xy; float tone = hash1(vec2(floor(sawnAt.x / 0.55), 3.0));
  vec4 g = fine(${r?6:0}, ${r?"m":"m * vec2(1.0, 1.6) + tone * 5.0"}); float saw = 0.5 + 0.5 * sin((m.x + m.y * 0.35) * 190.0), near = smoothstep(0.02, 0.004, length(fwidth(m)));
  diffuseColor.rgb = ${r?"vec3(0.20, 0.19, 0.17) * (0.35 + 1.3 * g.z)":o?"vec3(0.75 + 0.5 * g.z) * (1.0 - 0.10 * saw * near)":"vec3(0.47, 0.30, 0.145) * (0.80 + 0.34 * tone) * (0.62 + 0.76 * g.z) * (1.0 - 0.10 * saw * near)"}; }`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize((viewMatrix * vec4(transpose(mat3(uShipInv)) * sawnTo, 0.0)).xyz);`)},e.customProgramCacheKey=()=>`sawn-${n}`,e}var bu=class extends ge{constructor(t=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=t,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new rt(.5,.5),this.rotation2D=0,this.addEventListener("removed",function(){this.traverse(function(e){e.element&&e.element instanceof e.element.ownerDocument.defaultView.Element&&e.element.parentNode!==null&&e.element.remove()})})}copy(t,e){return super.copy(t,e),this.element=t.element.cloneNode(!0),this.center=t.center,this.rotation2D=t.rotation2D,this}},co=new A,Sg=new ht,Eg=new ht,Tg=new A,Ag=new A,Mu=class{constructor(t={}){let e=this,i,s,r,o,a={objects:new WeakMap},l=t.element!==void 0?t.element:document.createElement("div");l.style.overflow="hidden",this.domElement=l,this.sortObjects=!0,this.getSize=function(){return{width:i,height:s}},this.render=function(g,x){g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),x.parent===null&&x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),Sg.copy(x.matrixWorldInverse),Eg.multiplyMatrices(x.projectionMatrix,Sg),u(g,g,x),this.sortObjects&&p(g)},this.setSize=function(g,x){i=g,s=x,r=i/2,o=s/2,l.style.width=g+"px",l.style.height=x+"px"};function c(g){g.isCSS2DObject&&(g.element.style.display="none");for(let x=0,h=g.children.length;x<h;x++)c(g.children[x])}function u(g,x,h){if(g.visible===!1){c(g);return}if(g.isCSS2DObject){co.setFromMatrixPosition(g.matrixWorld),co.applyMatrix4(Eg);let d=co.z>=-1&&co.z<=1&&g.layers.test(h.layers)===!0,v=g.element;if(v.style.display=d===!0?"":"none",d===!0){g.onBeforeRender(e,x,h);let _=100*g.center.x,M=100*g.center.y;v.style.transformOrigin=`${_}% ${M}%`;let w=-g.rotation2D,S=co.x*r+r,b=-co.y*o+o;v.style.transform=`translate(${-_}%, ${-M}%) translate(${S}px, ${b}px) rotate(${w}rad)`,v.parentNode!==l&&l.appendChild(v),g.onAfterRender(e,x,h)}let y={distanceToCameraSquared:f(h,g)};a.objects.set(g,y)}for(let d=0,v=g.children.length;d<v;d++)u(g.children[d],x,h)}function f(g,x){return Tg.setFromMatrixPosition(g.matrixWorld),Ag.setFromMatrixPosition(x.matrixWorld),Tg.distanceToSquared(Ag)}function m(g){let x=[];return g.traverseVisible(function(h){h.isCSS2DObject&&x.push(h)}),x}function p(g){let x=m(g).sort(function(d,v){if(d.renderOrder!==v.renderOrder)return v.renderOrder-d.renderOrder;let y=a.objects.get(d).distanceToCameraSquared,_=a.objects.get(v).distanceToCameraSquared;return y-_}),h=x.length;for(let d=0,v=x.length;d<v;d++)x[d].element.style.zIndex=h-d}}};var wu=class{constructor(t,e,i){this.group=new qt,this.group.name="rooms",t.add(this.group),this.levels={},this.clearable=[];for(let s of["hold","orlop","lower","middle","upper","qd"]){let r=ze(`walls_${s}`);r.name="bulkheads";let o=new qt;o.add(r),this.levels[s]=o,this.group.add(o),s!=="orlop"&&s!=="hold"&&this.clearable.push(r)}this.renderer=new Mu,this.renderer.domElement.className="labels",e.appendChild(this.renderer.domElement),this.labels=[];for(let s of Ki){let r=document.createElement("div");r.className="room-label",r.textContent=s.name,r.onclick=c=>{c.stopPropagation(),i(s)};let o=new bu(r),a=s.lx??(s.x0+s.x1)/2,l=s.lz??(s.z0+s.z1)/2;o.position.set(a,ct(s.deck,a)+(s.ly??1.1),l),o.userData.room=s,this.group.add(o),this.labels.push(o)}this.level="all",this.enabled=!0,this.refresh()}setLevel(t){this.level=t,this.refresh()}setHere(t){if(t!==this.here){this.here=t;for(let e of this.labels)e.element.classList.toggle("far",!!t&&e.userData.room.name!==t)}}setCleared(t){for(let e of this.clearable)e.visible=!t}setEnabled(t){this.enabled=t,this.refresh()}refresh(){for(let t of this.labels){let e=t.userData.room;t.visible=this.enabled&&this.level!=="all"&&_h[e.deck]===this.level}}render(t,e,i,s){this.renderer.setSize(i,s),this.renderer.render(t,e);let r=new A().setFromMatrixPosition(e.matrixWorld),o=new A,a=[],l=this.labels.filter(c=>c.visible).map(c=>{c.getWorldPosition(o);let u=c.userData.room.name===this.here?-1:o.distanceTo(r);return o.project(e),c.userData.w||=c.element.offsetWidth,{l:c,d:u,x:(o.x+1)*i/2,y:(1-o.y)*s/2,w:c.userData.w}}).sort((c,u)=>c.d-u.d);for(let c of l){let u=a.some(f=>Math.abs(c.x-f.x)<(c.w+f.w)/2+4&&Math.abs(c.y-f.y)<24);u||a.push(c),c.l.element.style.visibility=u?"hidden":""}}};var Su={x:xe-.45,z:1.02},Rg={x:ji+.8,z:0},lw=["One bell","Two bells","Three bells","Four bells","Five bells","Six bells","Seven bells","Eight bells"],cw=["half an hour","an hour","an hour and a half","two hours","two and a half hours","three hours","three and a half hours"],Xa=[{ask:"Sponge her out",doing:"Sponging: no spark may be left to meet the next charge",secs:5},{ask:"Ram home the cartridge",doing:"Ramming home the cartridge",secs:5},{ask:"Load shot and wad",doing:"Shot, then a wad to hold it as she rolls",secs:6},{ask:"Prime, and run her out",doing:"Priming",secs:3}],hw=2.6,Eu=class{constructor(t,e,i){this.ship=t,this.sailor=e,this.onWind=i,this.bells=0,this.mode=null,this.gun=null,this.note="",this.noteFor=0,this.offer=null;let s=this.el=document.createElement("div");s.id="task",s.innerHTML='<div class="note" role="status"></div><button class="do"></button>',document.body.append(s),this.noteEl=s.firstChild,this.button=s.lastChild,this.button.onclick=()=>{this.button.blur(),this.act()}}say(t,e=6){this.note=t,this.noteFor=e}act(){this.offer&&!this.offer.off&&this.offer.act()}gunHere(){let t=this.sailor,e=null,i=1.9;for(let s of this.ship.guns.ports){if(s.tier.deck!==t.level)continue;let r=s.tier.len+.6-this.ship.guns.out(s),o=Math.hypot(s.basis.p.x-s.out.x*r-t.x,s.basis.p.z-s.out.z*r-t.z);o<i&&(i=o,e=s)}return e}inRecoil(t){let e=this.sailor;return $s({cx:e.x,cz:e.z,hx:.3,hz:.3,c:1,s:0,y0:0,y1:1.7},Ua({...t,x:t.basis.p.x},t.side,0),0)}leave(){if(this.gun){let t=this.gun.p;t.served&&t.firedAt!=null&&(t.readyIn=Math.max(t.crewIn,this.ship.time-t.firedAt+20)),t.served=!1}this.gun=null,this.mode=null,this.offer=null,this.ship.helm=0,this.sailor.pose=null,this.noteFor=0,this.el.style.display="none"}update(t,e,i){let{ship:s,sailor:r}=this;this.offer=null;let o=!1;r.climb?(this.gun||this.mode)&&this.leave():this.mode==="helm"?o=this.helm(t,e):this.gun?o=this.drill(t,i):this.look(),this.noteFor-=t;let a=this.noteFor>0?this.note:"";this.noteEl.textContent!==a&&(this.noteEl.textContent=a);let l=this.offer?.text??"";return this.button.dataset.t!==l&&(this.button.dataset.t=l,this.button.textContent=l),this.button.disabled=!!this.offer?.off,this.button.style.display=l?"":"none",this.el.style.display=a||l?"flex":"none",o}look(){let{ship:t,sailor:e}=this;if(e.level==="qd"&&Math.hypot(e.x-Su.x,e.z-Su.z)<1.1){this.offer=t.cur.anchor>.5?{text:"At anchor: nothing to steer",off:!0}:{text:"Take the wheel",act:()=>{this.mode="helm",e.target=null}};return}if(e.level==="qd"&&Math.hypot(e.x-Rg.x,e.z-Rg.z)<1.5){this.offer={text:"Strike the bell",off:t.fittings.ringing>0,act:()=>this.strike()};return}if(t.cur.runOut<.98)return;let i=this.gunHere();if(!(!i||i.run<.98||i.fireAt>=0)){if(i.firedAt!=null){i.recoil===1&&!i.served&&(this.offer={text:"Lend a hand at this gun",act:()=>this.serve(i)});return}this.offer=this.inRecoil(i)?{text:"Stand clear of the recoil to fire",off:!0}:{text:"Fire this gun",act:()=>{i.fireAt=t.time,this.serve(i)}}}}strike(){let t=this.bells=this.bells%8+1;this.ship.fittings.ring(t),this.say(t===8?"Eight bells: the watch is over, and the next one comes on deck.":`${lw[t-1]}: ${cw[t-1]} into the watch.`,7)}helm(t,e){let{ship:i,sailor:s}=this;if(i.cur.anchor>.5)return this.leave(),!1;s.x=Su.x,s.z=Su.z,s.heading=0,s.pose="helm",i.helm+=(e-i.helm)*Math.min(1,t*2.5);let r=de.clamp((i.W?.speed??0)/3.5,.3,1);if(Math.abs(i.helm)>.01){let l=(i.windTarget.dir-i.helm*hw*r*t+540)%360-180;this.onWind(l,i.windTarget.str)}let o=i.report(),a=i.windTarget.dir<0?"port":"starboard";return this.say(`${((i.W?.speed??0)/.5144).toFixed(1)} knots, wind ${Math.round(Math.abs(i.windTarget.dir))}\xB0 off the ${a} bow. ${o?.hint||"Left and right turn her."}`,.5),this.offer={text:"Let go the wheel",act:()=>this.leave()},!0}serve(t){this.gun={p:t,step:0,left:0},this.sailor.target=null}drill(t,e){let{ship:i,sailor:s}=this,r=this.gun,o=r.p,a=Math.hypot(o.basis.p.x-s.x,o.basis.p.z-s.z);if(i.cur.runOut<.9||o.tier.deck!==s.level||a>o.tier.len+4)return this.leave(),!1;if(o.fireAt>=0)return!1;if(o.firedAt==null)return this.leave(),!1;if(o.served||(o.served=!0,o.crewIn=o.readyIn,o.readyIn=1/0),r.left>0){if(e)return r.left=0,s.pose=null,!1;if(r.left-=t,s.pose="work",s.heading=Math.atan2(-(o.basis.p.z-s.z),o.basis.p.x-s.x),this.say(`${Xa[r.step].doing}\u2026`,.5),r.left>0)return!0;if(s.pose=null,++r.step===Xa.length)return o.readyIn=i.time-o.firedAt,o.served=!1,this.leave(),this.say(`Loaded in ${Math.round(o.readyIn)} seconds, and running out. (The real work took a good crew about ninety.)`,7),!1}return o.recoil===1&&(this.offer={text:`${Xa[r.step].ask} (${r.step+1} of ${Xa.length})`,act:()=>{r.left=Xa[r.step].secs,s.target=null}}),!1}};var Cg={hold:"hold",orlop:"orlop",lower:"lower",middle:"middle",upper:"upper",qd:"quarterdeck",poop:"poop"},Wf=de.degToRad(40),Tu=class{constructor({ship:t,cut:e,rooms:i,renderer:s,ui:r,onWind:o}){this.ship=t,this.cut=e,this.rooms=i,this.renderer=s,this.ui=r,this.sailor=new $h(t.body,t.walkMap),this.tasks=new Eu(t,this.sailor,o),this.above=this.camera=new rn(-1,1,1,-1,1,2e3),this.own=new ni(62,1,.1,9e3),this.eyes=!1,this.gaze={h:0,p:0},this.lens=this.lensNow=62;let a=this.see=document.createElement("button");a.id="eyes",a.onclick=()=>{a.blur(),this.setEyes(!this.eyes)};let l=document.createElement("div");l.id="glass",document.body.append(a,l),this.zoom=9,this.theta=de.degToRad(135),this.thetaTarget=this.theta,this.focus=new A,this.keys=new Set,this.active=!1,this.whole=!0,this.level=null,this.ray=new ra,window.addEventListener("keydown",_=>{this.active&&(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(_.code)&&_.preventDefault(),_.code==="KeyF"&&!_.repeat&&this.tasks.act(),_.code==="KeyV"&&!_.repeat&&this.setEyes(!this.eyes),_.code==="KeyQ"&&!this.eyes&&(this.thetaTarget-=Math.PI/2),_.code==="KeyE"&&!this.eyes&&(this.thetaTarget+=Math.PI/2),this.keys.add(_.code))}),window.addEventListener("keyup",_=>this.keys.delete(_.code)),window.addEventListener("blur",()=>this.keys.clear());let c=s.domElement;c.addEventListener("wheel",_=>{this.active&&(_.preventDefault(),this.eyes?this.lens*=_.deltaY>0?1.15:1/1.15:this.zoom=de.clamp(this.zoom*(_.deltaY>0?1.12:1/1.12),1.4,40))},{passive:!1}),this.stick={x:0,y:0};let u=document.createElement("div");u.id="stick",u.innerHTML='<div class="nub"></div>';let f=document.createElement("div");f.id="turn",f.innerHTML='<button data-d="-1">&#10226;</button><button data-d="1">&#10227;</button>',document.body.append(u,f),this.touchUI=[u,f];let m=u.firstChild,p=null,g=_=>{let M=u.getBoundingClientRect(),w=(_.clientX-(M.left+M.width/2))/(M.width/2),S=(_.clientY-(M.top+M.height/2))/(M.height/2),b=Math.hypot(w,S);b>1&&(w/=b,S/=b),this.stick={x:w,y:S},m.style.transform=`translate(${w*38}px, ${S*38}px)`};u.addEventListener("pointerdown",_=>{p=_.pointerId,u.setPointerCapture(p),g(_)}),u.addEventListener("pointermove",_=>{_.pointerId===p&&g(_)});let x=()=>{p=null,this.stick={x:0,y:0},m.style.transform=""};u.addEventListener("pointerup",x),u.addEventListener("pointercancel",x),f.querySelectorAll("button").forEach(_=>{_.onclick=()=>{this.eyes?this.gaze.h-=+_.dataset.d*Math.PI/4:this.thetaTarget+=+_.dataset.d*Math.PI/2}});let h=new Map,d=null;c.addEventListener("pointerdown",_=>{if(!(!this.active||_.pointerType!=="touch")&&(h.set(_.pointerId,{x:_.clientX,y:_.clientY}),h.size===2)){let[M,w]=[...h.values()];d={d:Math.hypot(M.x-w.x,M.y-w.y),zoom:this.zoom,lens:this.lens}}}),c.addEventListener("pointermove",_=>{if(h.has(_.pointerId)&&(h.set(_.pointerId,{x:_.clientX,y:_.clientY}),d&&h.size===2)){let[M,w]=[...h.values()],S=d.d/Math.max(10,Math.hypot(M.x-w.x,M.y-w.y));this.eyes?this.lens=d.lens*S:this.zoom=de.clamp(d.zoom*S,1.4,40)}});let v=_=>{h.delete(_.pointerId),h.size<2&&(d=null)};c.addEventListener("pointerup",v),c.addEventListener("pointercancel",v);let y=null;c.addEventListener("pointerdown",_=>{this.active&&(y={x:_.clientX,y:_.clientY,lx:_.clientX,ly:_.clientY,id:_.pointerId})}),window.addEventListener("pointermove",_=>{if(!this.active||!this.eyes||!y||_.pointerId!==y.id||d)return;let M=.0045*this.lensNow/62;this.gaze.h+=(_.clientX-y.lx)*M,this.gaze.p=de.clamp(this.gaze.p+(_.clientY-y.ly)*M,-1.2,1.35),y.lx=_.clientX,y.ly=_.clientY}),c.addEventListener("pointerup",_=>{!this.active||!y||(Math.hypot(_.clientX-y.x,_.clientY-y.y)<6&&!d&&!this.eyes&&this.clickTo(_.clientX,_.clientY),y=null)})}setEyes(t){t===this.eyes||!this.active||(this.eyes=t,this.level=null,this.sailor.figure.visible=!t,this.sailor.target=null,this.lens=this.lensNow=62,t?(this.gaze.h=this.sailor.figure.rotation.y,this.gaze.p=0):(this.ship.stock.setWhole(null),this.snap=!0),this.camera=t?this.own:this.above,document.body.classList.toggle("own-eyes",t),document.body.classList.remove("spyglass"),this.label())}label(){this.see.textContent=(this.eyes?"Look from above":"Through his eyes")+(matchMedia("(pointer: coarse)").matches?"":" (V)")}enter(){this.active=!0,this.label(),document.body.classList.add("sailor-mode"),this.saved={level:this.cut.level,cutZ:this.cut.cutZ,box:this.cut.box},this.cut.setCut(0),this.sailor.setActive(!0,this.ship),this.level=null,this.snap=!0}exit(){this.setEyes(!1),this.tasks.leave(),this.keys.clear(),this.active=!1,document.body.classList.remove("sailor-mode"),this.sailor.setActive(!1,this.ship),this.cut.setCutPlane(this.saved?.cutZ??1e5,1),this.cut.setLevel(this.saved?.level??"all"),this.rooms.setLevel(this.saved?.box?.level?Cg[this.saved.box.level]:this.saved?.level??"all"),this.rooms.setHere(null),this.cut.openBox(this.saved?.box??null),this.ship.stock.setWhole(this.saved?.box?.level??null),this.ui?.setLevel(this.saved?.level??"all")}setWhole(t){this.whole=t,this.level=null}goTo(t){let e=this.sailor;this.tasks.leave(),Object.assign(e,{level:t.deck,x:(t.x0+t.x1)/2,z:(t.z0+t.z1)/2,climb:null,target:null,lastPortal:null}),e.map.free(e.level,e.x,e.z)||e.respawn()}opening(){let t=this.sailor,i=this.ship.isCleared&&t.level!=="orlop"&&t.level!=="hold"?null:Ki.find(r=>(r.walls||r.out)&&r.deck===t.level&&t.x>r.x0&&t.x<r.x1&&t.z>r.z0&&t.z<r.z1);if(this.rooms.setHere(i?.name??null),i)return Nh(i);let s=Lh(t.level,t.x-6,t.x+6,-9,9);return(t.level==="poop"||t.level==="qd"&&t.x>xe)&&(s.lit=0),s}look(t){this.cut.openBox(null),this.level!=="own"&&(this.level="own",this.cut.cutZ<50&&this.cut.setCutPlane(1e5,1),this.cut.setLevel("all"),this.rooms.setLevel("all"),this.ui?.setLevel("all")),this.ship.stock.setWhole(this.sailor.level);let e=this.gaze,i=this.keys,s=this.sailor.level==="qd"||this.sailor.level==="poop";e.h+=((i.has("KeyQ")?1:0)-(i.has("KeyE")?1:0))*t*1.6,this.lens=de.clamp(this.lens,s?5:35,75),this.lensNow+=(this.lens-this.lensNow)*Math.min(1,t*10),document.body.classList.toggle("spyglass",this.lensNow<22);let r=this.own,o=this.sailor.figure.position.clone();o.y+=1.58;let a=new A(Math.cos(e.h)*Math.cos(e.p),Math.sin(e.p),-Math.sin(e.h)*Math.cos(e.p)).add(o);this.ship.body.localToWorld(o),this.ship.body.localToWorld(a),r.position.copy(o),r.lookAt(a),r.fov=this.lensNow,r.aspect=window.innerWidth/window.innerHeight,r.updateProjectionMatrix(),r.updateMatrixWorld()}clickTo(t,e){let i=new rt(t/window.innerWidth*2-1,-(e/window.innerHeight)*2+1);this.ray.setFromCamera(i,this.camera);let s=new ht().copy(this.ship.body.matrixWorld).invert(),r=this.ray.ray.origin.clone().applyMatrix4(s),o=this.ray.ray.direction.clone().transformDirection(s),a=this.sailor.floorY();if(Math.abs(o.y)<1e-4)return;let l=(a-r.y)/o.y;l<0||this.sailor.walkTo(r.x+o.x*l,r.z+o.z*l)}update(t){let e=this.keys,i=(e.has("KeyW")||e.has("ArrowUp")?1:0)-(e.has("KeyS")||e.has("ArrowDown")?1:0),s=(e.has("KeyD")||e.has("ArrowRight")?1:0)-(e.has("KeyA")||e.has("ArrowLeft")?1:0),r=Math.cos(this.theta),o=Math.sin(this.theta),a=i||-this.stick.y,l=s||this.stick.x,c=this.gaze,u=Math.cos(c.h),f=Math.sin(c.h),m=this.eyes?{x:u*a+f*l,z:-f*a+u*l}:{x:-r*a+o*l,z:-o*a-r*l};if(this.tasks.update(t,de.clamp(l,-1,1),Math.hypot(a,l)>.1)&&(m={x:0,z:0}),this.sailor.update(t,m,e.has("ShiftLeft")||e.has("ShiftRight"),this.ship),this.eyes){this.look(t);return}let p=Cg[this.sailor.level];if(p!==this.level&&(this.level=p,this.cut.setLevel(this.whole?"all":p),this.ship.stock.setWhole(this.whole?this.sailor.level:null),this.whole||(this.cut.openBox(null),this.rooms.setHere(null)),this.rooms.setLevel(p),this.ui?.setLevel(p)),this.whole)this.cut.cutZ<50&&this.cut.setCutPlane(1e5,1),this.cut.openBox(this.opening());else if(this.sailor.level==="hold"||this.sailor.level==="orlop"){let v=Math.sin(this.theta)>=0?1:-1;this.cut.setCutPlane(v*this.sailor.z+2.4,v)}else this.cut.cutZ<50&&this.cut.setCutPlane(1e5,1);this.theta+=(this.thetaTarget-this.theta)*Math.min(1,t*6);let g=this.sailor.figure.position.clone().add(new A(0,1,0));this.ship.body.localToWorld(g),this.snap?(this.focus.copy(g),this.snap=!1):this.focus.lerp(g,Math.min(1,t*6));let h=new A(Math.cos(this.theta)*Math.cos(Wf),Math.sin(Wf),Math.sin(this.theta)*Math.cos(Wf)).multiplyScalar(160);this.camera.position.copy(this.focus).add(h),this.camera.lookAt(this.focus);let d=window.innerWidth/window.innerHeight;Object.assign(this.camera,{left:-this.zoom*d,right:this.zoom*d,top:this.zoom,bottom:-this.zoom}),this.camera.updateProjectionMatrix()}};var On={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Au=class extends Ui{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof he?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ti.clone(t.uniforms),this.material=new he({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new an(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ya=class extends Ui{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Ru=class extends Ui{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Cu=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new rt);this._width=i.width,this._height=i.height,e=new Se(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Fe}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Au(On),this.copyPass.material.blending=$e,this.timer=new sa}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ya!==void 0&&(o instanceof Ya?i=!0:o instanceof Ru&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new rt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Pu=class extends Ui{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new bt}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var $a={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new rt},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new ht},cameraProjectionMatrixInverse:{value:new ht},cameraWorldMatrix:{value:new ht},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new A(-1,-1,-1)},sceneBoxMax:{value:new A(1,1,1)}},vertexShader:`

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
		}`},Za={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Iu={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function Pg(n=5){let t=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),e=uw(t),i=e.length,s=new Uint8Array(i*4);for(let o=0;o<i;++o){let a=e[o],l=2*Math.PI*a/i,c=new A(Math.cos(l),Math.sin(l),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new _n(s,t,t);return r.wrapS=si,r.wrapT=si,r.needsUpdate=!0,r}function uw(n){let t=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),e=t*t,i=Array(e).fill(0),s=Math.floor(t/2),r=t-1;for(let o=1;o<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),i[s*t+r]!==0){r-=2,s++;continue}else i[s*t+r]=o++;r++,s--}return i}var ja={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:qf(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new rt},cameraProjectionMatrixInverse:{value:new ht},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function qf(n,t,e){let i=dw(n,t,e),s="vec3[SAMPLES](";for(let r=0;r<n;r++){let o=i[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<n-1?",":")"}`}return s}function dw(n,t,e){let i=[];for(let s=0;s<n;s++){let r=2*Math.PI*t*s/n,o=Math.pow(s/(n-1),e);i.push(new A(Math.cos(r),Math.sin(r),o))}return i}var Lu=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let i,s,r,o=.5*(Math.sqrt(3)-1),a=(t+e)*o,l=Math.floor(t+a),c=Math.floor(e+a),u=(3-Math.sqrt(3))/6,f=(l+c)*u,m=l-f,p=c-f,g=t-m,x=e-p,h,d;g>x?(h=1,d=0):(h=0,d=1);let v=g-h+u,y=x-d+u,_=g-1+2*u,M=x-1+2*u,w=l&255,S=c&255,b=this.perm[w+this.perm[S]]%12,E=this.perm[w+h+this.perm[S+d]]%12,R=this.perm[w+1+this.perm[S+1]]%12,I=.5-g*g-x*x;I<0?i=0:(I*=I,i=I*I*this._dot(this.grad3[b],g,x));let L=.5-v*v-y*y;L<0?s=0:(L*=L,s=L*L*this._dot(this.grad3[E],v,y));let N=.5-_*_-M*M;return N<0?r=0:(N*=N,r=N*N*this._dot(this.grad3[R],_,M)),70*(i+s+r)}noise3d(t,e,i){let s,r,o,a,c=(t+e+i)*.3333333333333333,u=Math.floor(t+c),f=Math.floor(e+c),m=Math.floor(i+c),p=1/6,g=(u+f+m)*p,x=u-g,h=f-g,d=m-g,v=t-x,y=e-h,_=i-d,M,w,S,b,E,R;v>=y?y>=_?(M=1,w=0,S=0,b=1,E=1,R=0):v>=_?(M=1,w=0,S=0,b=1,E=0,R=1):(M=0,w=0,S=1,b=1,E=0,R=1):y<_?(M=0,w=0,S=1,b=0,E=1,R=1):v<_?(M=0,w=1,S=0,b=0,E=1,R=1):(M=0,w=1,S=0,b=1,E=1,R=0);let I=v-M+p,L=y-w+p,N=_-S+p,P=v-b+2*p,k=y-E+2*p,H=_-R+2*p,U=v-1+3*p,Q=y-1+3*p,V=_-1+3*p,j=u&255,tt=f&255,$=m&255,ot=this.perm[j+this.perm[tt+this.perm[$]]]%12,ut=this.perm[j+M+this.perm[tt+w+this.perm[$+S]]]%12,wt=this.perm[j+b+this.perm[tt+E+this.perm[$+R]]]%12,At=this.perm[j+1+this.perm[tt+1+this.perm[$+1]]]%12,X=.6-v*v-y*y-_*_;X<0?s=0:(X*=X,s=X*X*this._dot3(this.grad3[ot],v,y,_));let K=.6-I*I-L*L-N*N;K<0?r=0:(K*=K,r=K*K*this._dot3(this.grad3[ut],I,L,N));let ft=.6-P*P-k*k-H*H;ft<0?o=0:(ft*=ft,o=ft*ft*this._dot3(this.grad3[wt],P,k,H));let Nt=.6-U*U-Q*Q-V*V;return Nt<0?a=0:(Nt*=Nt,a=Nt*Nt*this._dot3(this.grad3[At],U,Q,V)),32*(s+r+o+a)}noise4d(t,e,i,s){let r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,u,f,m,p,g,x=(t+e+i+s)*l,h=Math.floor(t+x),d=Math.floor(e+x),v=Math.floor(i+x),y=Math.floor(s+x),_=(h+d+v+y)*c,M=h-_,w=d-_,S=v-_,b=y-_,E=t-M,R=e-w,I=i-S,L=s-b,N=E>R?32:0,P=E>I?16:0,k=R>I?8:0,H=E>L?4:0,U=R>L?2:0,Q=I>L?1:0,V=N+P+k+H+U+Q,j=o[V][0]>=3?1:0,tt=o[V][1]>=3?1:0,$=o[V][2]>=3?1:0,ot=o[V][3]>=3?1:0,ut=o[V][0]>=2?1:0,wt=o[V][1]>=2?1:0,At=o[V][2]>=2?1:0,X=o[V][3]>=2?1:0,K=o[V][0]>=1?1:0,ft=o[V][1]>=1?1:0,Nt=o[V][2]>=1?1:0,F=o[V][3]>=1?1:0,lt=E-j+c,Ut=R-tt+c,Pt=I-$+c,Yt=L-ot+c,jt=E-ut+2*c,Wt=R-wt+2*c,Kt=I-At+2*c,ue=L-X+2*c,We=E-K+3*c,Ee=R-ft+3*c,Ue=I-Nt+3*c,O=L-F+3*c,Ke=E-1+4*c,fe=R-1+4*c,D=I-1+4*c,T=L-1+4*c,G=h&255,Y=d&255,J=v&255,dt=y&255,gt=a[G+a[Y+a[J+a[dt]]]]%32,et=a[G+j+a[Y+tt+a[J+$+a[dt+ot]]]]%32,nt=a[G+ut+a[Y+wt+a[J+At+a[dt+X]]]]%32,xt=a[G+K+a[Y+ft+a[J+Nt+a[dt+F]]]]%32,Ft=a[G+1+a[Y+1+a[J+1+a[dt+1]]]]%32,mt=.6-E*E-R*R-I*I-L*L;mt<0?u=0:(mt*=mt,u=mt*mt*this._dot4(r[gt],E,R,I,L));let pt=.6-lt*lt-Ut*Ut-Pt*Pt-Yt*Yt;pt<0?f=0:(pt*=pt,f=pt*pt*this._dot4(r[et],lt,Ut,Pt,Yt));let It=.6-jt*jt-Wt*Wt-Kt*Kt-ue*ue;It<0?m=0:(It*=It,m=It*It*this._dot4(r[nt],jt,Wt,Kt,ue));let Ot=.6-We*We-Ee*Ee-Ue*Ue-O*O;Ot<0?p=0:(Ot*=Ot,p=Ot*Ot*this._dot4(r[xt],We,Ee,Ue,O));let $t=.6-Ke*Ke-fe*fe-D*D-T*T;return $t<0?g=0:($t*=$t,g=$t*$t*this._dot4(r[Ft],Ke,fe,D,T)),27*(u+f+m+p+g)}_dot(t,e,i){return t[0]*e+t[1]*i}_dot3(t,e,i,s){return t[0]*e+t[1]*i+t[2]*s}_dot4(t,e,i,s,r){return t[0]*e+t[1]*i+t[2]*s+t[3]*r}};var ho=class n extends Ui{constructor(t,e,i=512,s=512,r,o,a){super(),this.width=i,this.height=s,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Pg(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Se(this.width,this.height,{type:Fe,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new he({defines:Object.assign({},$a.defines),uniforms:ti.clone($a.uniforms),vertexShader:$a.vertexShader,fragmentShader:$a.fragmentShader,blending:$e,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Ko,this.normalMaterial.blending=$e,this.pdMaterial=new he({defines:Object.assign({},ja.defines),uniforms:ti.clone(ja.uniforms),vertexShader:ja.vertexShader,fragmentShader:ja.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new he({defines:Object.assign({},Za.defines),uniforms:ti.clone(Za.uniforms),vertexShader:Za.vertexShader,fragmentShader:Za.fragmentShader,blending:$e}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new he({uniforms:ti.clone(On.uniforms),vertexShader:On.vertexShader,fragmentShader:On.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:ca,blendDst:Gs,blendEquation:on,blendSrcAlpha:la,blendDstAlpha:Gs,blendEquationAlpha:on}),this.blendMaterial=new he({uniforms:ti.clone(Iu.uniforms),vertexShader:Iu.vertexShader,fragmentShader:Iu.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:vc,blendSrc:ca,blendDst:Gs,blendEquation:on,blendSrcAlpha:la,blendDstAlpha:Gs,blendEquationAlpha:on}),this._fsQuad=new an(null),this._originalClearColor=new bt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new In,this.depthTexture.format=Dn,this.depthTexture.type=ws,this.normalRenderTarget=new Se(this.width,this.height,{minFilter:ke,magFilter:ke,type:Fe,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let i=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=qf(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,i){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case n.OUTPUT.Off:break;case n.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=$e,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=$e,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=$e,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=$e,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=$e,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,i,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_renderOverride(t,e,i,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(i){(i.isPoints||i.isLine||i.isLine2)&&i.visible&&(i.visible=!1,e.push(i))})}_restoreVisibility(){let t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){let e=new Lu,i=t*t*4,s=new Uint8Array(i);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let l=o,c=a;s[(o*t+a)*4]=(e.noise(l,c)*.5+.5)*255,s[(o*t+a)*4+1]=(e.noise(l+t,c)*.5+.5)*255,s[(o*t+a)*4+2]=(e.noise(l,c+t)*.5+.5)*255,s[(o*t+a)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}let r=new _n(s,t,t,Ti,Ei);return r.wrapS=si,r.wrapT=si,r.needsUpdate=!0,r}};ho.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Ig={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new bt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var uo=class n extends Ui{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new rt(t.x,t.y):new rt(256,256),this.clearColor=new bt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Se(r,o,{type:Fe,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new Se(r,o,{type:Fe,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let m=new Se(r,o,{type:Fe,depthBuffer:!1});m.texture.name="UnrealBloomPass.v"+u,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),r=Math.round(r/2),o=Math.round(o/2)}let a=Ig;this.highPassUniforms=ti.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new he({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new rt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ti.clone(On.uniforms),this.blendMaterial=new he({uniforms:this.copyUniforms,vertexShader:On.vertexShader,fragmentShader:On.fragmentShader,premultipliedAlpha:!0,blending:Vs,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new bt,this._oldClearAlpha=1,this._basic=new vn,this._fsQuad=new an(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new rt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new he({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new rt(.5,.5)},direction:{value:new rt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}};uo.BlurDirectionX=new rt(1,0);uo.BlurDirectionY=new rt(0,1);var Ka={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Du=class extends Ui{constructor(){super(),this.isOutputPass=!0,this.uniforms=ti.clone(Ka.uniforms),this.material=new Ur({name:Ka.name,uniforms:this.uniforms,vertexShader:Ka.vertexShader,fragmentShader:Ka.fragmentShader}),this._fsQuad=new an(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},re.getTransfer(this._outputColorSpace)===me&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ha?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ua?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===da?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===fa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ma?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ws?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===pa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Nu=class{constructor(t,e,i){this.renderer=t,this.scene=e;let s=t.getDrawingBufferSize(new rt),r=new Se(s.x,s.y,{type:Fe,samples:4});this.composer=new Cu(t,r),this.renderPass=new Pu(e,i),this.composer.addPass(this.renderPass),this.ao=new ho(e,i,s.x,s.y),this.ao.output=ho.OUTPUT.Default,this.ao.blendIntensity=.85,this.ao.updateGtaoMaterial({radius:.6,distanceExponent:1.4,thickness:1.2,scale:1,samples:12}),this.ao.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:16});let o=this.ao._overrideVisibility.bind(this.ao),a=this.sheet=new Bt(new $i(3e3,3e3).rotateX(-Math.PI/2),new vn);a.visible=!1,a.position.y=-.9,e.add(a),this.smoky=0,this.ao._overrideVisibility=()=>{o(),a.visible=!this.indoors,e.traverse(c=>{c.userData.noAO&&c.visible&&(c.visible=!1,this.ao._visibilityCache.push(c))})};let l=this.ao._restoreVisibility.bind(this.ao);this.ao._restoreVisibility=()=>{l(),a.visible=!1},this.composer.addPass(this.ao),this.bloom=new uo(new rt(s.x/2,s.y/2),.35,.5,2.2),this.composer.addPass(this.bloom),this.composer.addPass(new Du),this.aoWanted=!0}setCamera(t){this.renderPass.camera!==t&&(this.renderPass.camera=t,this.ao.camera=t,this.ao.gtaoMaterial.defines.PERSPECTIVE_CAMERA=t.isPerspectiveCamera?1:0,this.ao.gtaoMaterial.needsUpdate=!0,"PERSPECTIVE_CAMERA"in this.ao.pdMaterial.defines&&(this.ao.pdMaterial.defines.PERSPECTIVE_CAMERA=t.isPerspectiveCamera?1:0,this.ao.pdMaterial.needsUpdate=!0))}setSize(t,e){this.composer.setSize(t,e)}render(t,e=!1,i=0){this.indoors=e,this.smoky+=(i-this.smoky)*.2,this.ao.blendIntensity=.85*(1-this.smoky),this.ao.enabled=this.aoWanted&&!t,this.composer.render()}};var Uu=class extends xn{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Fi;t.deleteAttribute("uv");let e=new Ce({side:Ye}),i=new Ce,s=new Kn(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Bt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new di(t,i,6),a=new ge;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Bt(t,fo(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Bt(t,fo(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new Bt(t,fo(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let f=new Bt(t,fo(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let m=new Bt(t,fo(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let p=new Bt(t,fo(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function fo(n){return new Jo({color:0,emissive:16777215,emissiveIntensity:n})}function Lg(n,t){let e=p0().filter(h=>new RegExp(n.get("models")).test(h)&&!h.endsWith("_tex")),i=new xn;i.background=new bt("#a9adb1"),i.environment=new Es(t).fromScene(new Uu,.04).texture,i.environmentIntensity=.55,t.toneMappingExposure=1;let s=innerWidth,r=innerHeight,o=e.length,a=1;for(;Math.ceil(o/a)>Math.max(1,Math.floor(a*r/s+.001))&&a<60;)a++;o===1&&(a=s/r*1.05);let l=Math.ceil(o/a);document.head.insertAdjacentHTML("beforeend","<style>body > :not(#app) { display: none !important }</style>");let c=new rn(-a/2,a/2,a/2*r/s,-a/2*r/s,.1,100);c.zoom=+(n.get("zoom")||1),c.updateProjectionMatrix();let u=new A(1,.62,1.25).normalize();c.position.copy(u).multiplyScalar(40),c.lookAt(0,0,0),c.updateMatrixWorld(!0);let f=new A().setFromMatrixColumn(c.matrixWorld,0),m=new A().setFromMatrixColumn(c.matrixWorld,1);c.position.addScaledVector(f,+(n.get("cx")||0)).addScaledVector(m,+(n.get("cy")||0));let p=new gs("#fff0d8",2.6);p.position.set(-2,6,7);let g=new gs("#cfe0ff",1.6);g.position.set(3,3,-6),i.add(p,g);let x=de.degToRad(+(n.get("turn")||0));e.forEach((h,d)=>{let v=ln(h).geo,y=new ht().makeRotationY(x),_=v.boundingBox.clone(),M=[];for(let L=0;L<8;L++)M.push(new A(L&1?_.max.x:_.min.x,L&2?_.max.y:_.min.y,L&4?_.max.z:_.min.z).applyMatrix4(y));let w=M.map(L=>L.dot(f)),S=M.map(L=>L.dot(m)),b=.92/Math.max(Math.max(...w)-Math.min(...w),Math.max(...S)-Math.min(...S)),E=_.getCenter(new A).applyMatrix4(y),R=f.clone().multiplyScalar(h===1?0:d%a-(a-1)/2).addScaledVector(m,(l-1)/2-Math.floor(d/a)),I=mi(h,[y.clone().scale(new A(b,b,b)).setPosition(R.sub(E.multiplyScalar(b)))],{material:Oi("still"),colors:[new bt("#5a6f96")],cull:!1});i.add(I)}),t.render(i,c),t.render(i,c),document.getElementById("loading")?.remove(),window.__ready=!0}var Ls={pose:"sail",wind:[-135,.38],time:"day"},Ja={pose:"action",wind:[-120,.3],time:"day"},Dg=[{title:"HMS Victory, 1805",at:[74,20,88],to:[0,21,0],drift:[-26,-4,6],fov:40,...Ls,text:"A first-rate ship of the line: 104 guns on three gun decks, and some 820 men. She is shown as she was in the year of Trafalgar, when she was already forty years afloat. The tour goes down through her decks to the hold, and then into action."},{title:"Figurehead",at:[44,8.5,15],to:[30,7.5,0],drift:[-3,.6,4],fov:40,...Ls,text:"Two cupids hold up the royal arms under a crown. This is a plainer figurehead, fitted in her great repair of 1800 to 1803. The oversized original had figures for the four continents.",source:'Wikipedia, "HMS Victory"'},{room:"Wheel",at:[-9.6,1.6,1.9],to:[-14.4,1,0],drift:[-.8,0,-.5],...Ls},{room:"Great cabin",at:[-24.1,1.55,2.9],to:[-27,.95,-.5],drift:[-.3,0,-1],...Ls},{room:"Galley (Brodie stove)",at:[18.9,1.5,3.7],to:[20.9,.9,0],drift:[.9,0,.1],...Ls},{room:"Crew messes",at:[1,1.5,1.4],to:[-5,.8,4.9],drift:[-.9,0,0],...Ls},{room:"Main hold",at:[1.2,2.6,.2],to:[9,.9,.6],drift:[.4,0,0],...Ls},{title:"Cleared for action",at:[34,9,62],to:[0,9,0],drift:[-22,1,2],fov:42,...Ja,animate:!0,fire:1,text:"The drum beats to quarters. Cabins are struck down, the galley fire is put out, the ports go up and the guns are run out. Then a rolling broadside from forward aft, each gun as it bears. A good crew needed about a minute and a half to load again."},{title:"The great guns",deck:"lower",at:[6.5,1.5,1.7],to:[-3,.8,5],drift:[-.6,0,0],...Ja,text:"The same deck where the men were eating. The mess tables are gone, and the 32-pounders, the heaviest guns of her main battery, stand run out through ports barely 1.4 m above the water."},{room:"Where Nelson fell",at:[-3.9,1.65,-.4],to:[-7.7,1.15,2.2],drift:[-.6,0,-.5],...Ja},{room:"Cockpit",at:[-12.1,1.5,.3],to:[-15.6,.85,0],drift:[-.7,0,-.2],...Ja},{room:"Midshipmen's berth (where Nelson died)",title:"Where Nelson died",at:[-12,1.45,-2.4],to:[-15,.6,-4.8],drift:[-.5,0,-.2],...Ja},{title:"Evening",at:[84,12,44],to:[0,21,0],drift:[-6,2,-16],fov:40,...Ls,time:"dusk",text:"That is the round of the ship. End the tour to look about for yourself: peel back her decks, set her sails to any wind, or walk her as one of the crew in sailor mode."}].map(n=>{if(!n.room)return n;let t=Ki.find(e=>e.name===n.room);if(!t)throw new Error(`Tour: no room called ${n.room}`);return{title:t.name,deck:t.deck,text:t.note,source:t.source,...n}}),fw=.45,pw=3.2,Ng=n=>n*n*(3-2*n),mw=n=>5+n.text.split(/\s+/).length*.34,ku=class{constructor(t,e=Dg){this.host=t,this.stops=e,this.active=!1,this.calm=matchMedia("(prefers-reduced-motion: reduce)").matches,this.eye=new A,this.look=new A,this.turn={x:0,y:0};let i=this.dark=document.createElement("div");i.id="tourDark";let s=this.bar=document.createElement("div");s.id="tour",s.setAttribute("role","region"),s.setAttribute("aria-label","Guided tour"),s.innerHTML=`<div class="time"><i></i></div>
      <div class="words" aria-live="polite"><h2></h2><div class="deck"></div><p></p><div class="src"></div></div>
      <div class="keys"><span class="count"></span><button data-k="back">Back</button><button data-k="pause">Pause</button><button data-k="next">Next</button><button data-k="end">End tour</button></div>`,document.body.append(i,s),this.$=l=>s.querySelector(l);let r={back:()=>this.go(this.i-1),next:()=>this.next(),pause:()=>this.setPaused(!this.paused),end:()=>this.end()};for(let l of s.querySelectorAll("button"))l.onclick=r[l.dataset.k];window.addEventListener("keydown",l=>{if(!this.active||l.ctrlKey||l.altKey||l.metaKey)return;let c={ArrowRight:"next",ArrowLeft:"back",Escape:"end",Space:"pause"}[l.code];!c||l.code==="Space"&&l.target.tagName==="BUTTON"||(l.preventDefault(),r[c]())});let o=null;t.canvas.addEventListener("pointerdown",l=>{this.active&&(o={id:l.pointerId,x:l.clientX,y:l.clientY})}),window.addEventListener("pointermove",l=>{if(!this.active||!o||l.pointerId!==o.id)return;let c=l.clientX-o.x,u=l.clientY-o.y;!o.moved&&Math.hypot(c,u)<5||(o.moved||(o.moved=!0,this.setPaused(!0)),this.turn.x+=c*.004,this.turn.y=de.clamp(this.turn.y+u*.004,-.9,.9),o.x=l.clientX,o.y=l.clientY)});let a=l=>{o?.id===l.pointerId&&(o=null)};window.addEventListener("pointerup",a),window.addEventListener("pointercancel",a)}start(t=0,{cut:e=!1,paused:i=!1,stops:s=Dg}={}){this.active||(this.stops=s,this.restore=this.host.save(),this.active=!0,document.body.classList.add("touring"),this.i=-1,this.go(t,e),this.setPaused(i))}end(){this.active&&(this.active=!1,this.dark.style.opacity=0,document.body.classList.remove("touring"),this.restore())}next(){this.i>=this.stops.length-1?this.end():this.go(this.i+1)}setPaused(t){this.paused=t,this.$("[data-k=pause]").textContent=t?"Play":"Pause"}go(t,e=!1){if(t<0||t>=this.stops.length||t===this.i)return;let i=this.stops[this.i],s=this.stops[t];this.i=t,this.words(s),!(this.phase==="out"&&this.active&&i)&&(e||!i?this.arrive():!i.deck&&!s.deck&&this.shown===i&&i.pose===s.pose&&i.time===s.time&&i.fleet===s.fleet&&!this.calm?(this.fly={eye:this.eye.clone(),look:this.look.clone(),fov:this.host.camera.fov,k:0},this.set(s,!1)):(this.phase="out",this.k=0))}arrive(){this.fly=null,this.phase="in",this.k=0,this.set(this.stops[this.i],!0)}set(t,e){this.shown=t,this.t=0,this.fired=!1,this.turn.x=this.turn.y=0,this.host.state(t,e&&!t.animate)}words(t){this.$("h2").textContent=t.title,this.$(".deck").textContent=[t.clock,t.deck&&Da[t.deck]].filter(Boolean).join(" \xB7 "),this.$("p").textContent=t.text,this.$(".src").textContent=t.source?`Source: ${t.source}`:"",this.$(".words").scrollTop=0,this.$(".count").textContent=`${this.i+1} of ${this.stops.length}`,this.$("[data-k=back]").disabled=this.i===0,this.$("[data-k=next]").textContent=this.i===this.stops.length-1?"Finish":"Next",this.$(".time i").style.width=0}point(t,e,i){return t.deck?this.host.ship.body.localToWorld(i.set(e[0],ct(t.deck,e[0])+e[1],e[2])):i.set(...e)}update(t){if(!this.active)return;this.phase&&(this.k=Math.min(1,this.k+t/fw),this.dark.style.opacity=this.phase==="out"?this.k:1-this.k,this.k>=1&&(this.phase==="out"?this.arrive():this.phase=null));let e=this.shown,{camera:i,target:s,ship:r}=this.host,o=mw(e);!this.paused&&this.phase!=="out"&&(this.t+=t,this.$(".time i").style.width=`${Math.min(100,this.t/o*100)}%`,this.t>=o&&(this.i<this.stops.length-1?this.go(this.i+1):this.setPaused(!0))),e.fire&&!this.fired&&!r.tween&&this.shown===e&&r.loaded(e.fire).length&&(this.fired=r.fireBroadside(e.fire));let a=this.calm?0:Ng(Math.min(1,this.t/o));this.point(e,e.at.map((m,p)=>m+(e.drift?.[p]??0)*a),this.eye),this.point(e,e.to,this.look);let l=e.fov??58,c=Math.tan(de.degToRad(e.deck?21:20))/i.aspect;if(l=Math.max(l,Math.min(80,de.radToDeg(Math.atan(c))*2)),this.fly){let m=this.fly;m.k=Math.min(1,m.k+t/pw);let p=Ng(m.k);this.eye.lerpVectors(m.eye,this.eye,p),this.look.lerpVectors(m.look,this.look,p),l=m.fov+(l-m.fov)*p,m.k>=1&&(this.fly=null)}if(this.turn.x||this.turn.y){let m=new A().subVectors(this.look,this.eye),p=new xs().setFromVector3(e.deck?m:m.negate());p.theta+=e.deck?this.turn.x:-this.turn.x,p.phi=de.clamp(p.phi-this.turn.y,.25,e.deck?2.9:1.53),m.setFromSpherical(p),e.deck?this.look.copy(this.eye).add(m):this.eye.copy(this.look).add(m)}i.position.copy(this.eye),i.lookAt(this.look),i.fov=l;let u=window.innerWidth,f=window.innerHeight;i.setViewOffset(u,f,0,f*(i.aspect<1?.13:.09),u,f),i.updateMatrixWorld(),s.copy(this.look)}};var ss="Beatty, Authentic Narrative of the Death of Lord Nelson (1807)",Qa='Wikipedia, "Battle of Trafalgar"',Xf={pose:"trafalgar",wind:[-160,.22],time:"day"},er={wheel:!0,mizzen:!0},po={pose:"close",wind:[-160,.2],time:"day"},tl=[{clock:"Morning",title:"The enemy in sight",at:[-62,26,38],to:[60,14,-8],drift:[14,3,-10],fov:42,...Xf,fleet:"sighted",text:"The Combined Fleet of France and Spain, thirty-three ships of the line, stretches across the eastern horizon. Nelson has twenty-seven, in two columns. He means to break the line in the middle and destroy that half before the rest can turn back. With so little wind it will take all morning to reach them.",source:`${Qa}; ${ss}`},{clock:"About 11:45",title:"England expects",deck:"poop",at:[-16.6,2.6,-3.6],to:[2,2.4,1.5],drift:[.8,.1,.8],...Xf,fleet:"signal",whole:"qd",text:'"England expects that every man will do his duty." Nelson wanted "confides"; Lieutenant Pasco, at the signal flags, asked for "expects", which was in the code book and needed no spelling out. Union flags fly from the stays, so that friends may be known in the smoke.',source:`${Qa}; ${ss}`},{clock:"11:50",title:"Under fire",at:[-52,24,-30],to:[80,9,-14],drift:[18,-2,4],fov:46,...Xf,fleet:"fire",hurt:{holes:.25},shoot:{rate:4,reach:620,splash:!0},text:'Eight or nine ships open on Victory as she comes on, bows first, unable to reply. Nelson\u2019s secretary is killed beside Hardy. One shot kills eight marines on the poop. A splinter tears the buckle from Hardy\u2019s shoe. "This is too warm work, Hardy, to last long."',source:ss},{clock:"12:04",title:"Through the line",at:[-58,17,-50],to:[6,9,-15],drift:[16,2,-6],fov:46,...po,hurt:{...er,holes:.45,wreck:!0},fleet:"rake",fire:-1,text:"She has lost about twenty men killed without firing a gun. Her mizzen topmast is over the side and her wheel is shot to pieces, so she is steered by the tiller, down in the gunroom. Now she passes close under the stern of Bucentaure, Villeneuve\u2019s flagship, and her port guns fire in turn through the cabin windows, down the whole length of the ship.",source:`${ss}; ${Qa} (which puts this at 12:45)`},{clock:"12:20",title:"Aboard the Redoutable",at:[66,33,-52],to:[4,9,12],drift:[-16,5,-4],fov:46,...po,hurt:{...er,holes:.6,wreck:!0},fleet:"aboard",fire:1,shoot:{rate:1.6,reach:700},text:'With her tiller ropes shot away, Victory runs aboard the Redoutable. Then Temeraire comes up on the Frenchman\u2019s other side, with Fougueux beyond: four ships of the line locked together, "as compact a tier as if they had been moored". Victory\u2019s guns touch the enemy\u2019s side.',source:ss},{clock:"1:15",title:"Nelson falls",deck:"qd",at:[-10.9,1.65,-.9],to:[-6,3,5],drift:[.35,0,-.2],...po,hurt:{...er,holes:.75},fleet:"aboard",snipe:!0,shoot:{rate:.8,reach:700},text:'Marksmen in Redoutable\u2019s mizzen top fire down on the quarterdeck, hardly fifteen yards away. Nelson is walking with Hardy, and turning, when a ball goes through his left shoulder and into his spine. "They have done for me at last, Hardy." Hardy hopes not. "Yes. My backbone is shot through."',source:ss},{clock:"Soon after",title:"The cockpit",deck:"orlop",at:[-12.1,1.5,.3],to:[-15.6,.85,0],drift:[-.7,0,-.2],...po,hurt:{...er,holes:.75},fleet:"aboard",text:'He is carried below with a handkerchief over his face, so that the crew shall not know. Below the waterline the surgeon, William Beatty, is working by lantern light, with about forty wounded brought to him at that moment. "Ah, Mr Beatty! You can do nothing for me."',source:ss},{clock:"1:30",title:"The Redoutable strikes",at:[70,33,-10],to:[4,6,13],drift:[-12,5,-4],fov:46,...po,hurt:{...er,holes:.85},fleet:"struck",shoot:{rate:1,reach:800},text:"Between Victory and Temeraire the Redoutable is beaten to a wreck, and hauls down her colours. She has lost more than three hundred men, and will sink in tow the following evening, when the gale comes on.",source:`${ss}; ${Qa} (which puts the surrender at 1:55)`},{clock:"4:30",title:"The death of Nelson",deck:"orlop",at:[-12,1.45,-2.4],to:[-15,.6,-4.8],drift:[-.5,0,-.2],...po,hurt:{...er,holes:1},fleet:"after",text:'Hardy has been down to tell him that the day is won. "Thank God, I have done my duty," he says again and again, for as long as he can speak. He dies two and three quarter hours by the surgeon\u2019s reckoning after he was hit, as the last distant guns are heard.',source:`${ss}. (From 1:15 to 4:30 is longer; Beatty gives both.)`},{clock:"Evening",title:"After the battle",at:[84,13,46],to:[10,15,10],drift:[-6,2,-18],fov:44,pose:"close",wind:[-160,.24],time:"dusk",hurt:{...er,holes:1},fleet:"after",text:"Twenty of the enemy\u2019s ships are taken, and not one of Nelson\u2019s. But a gale follows, and most of the prizes break their tow ropes, and many are lost. Victory, badly cut up, carries Nelson\u2019s body to Gibraltar and then home.",source:Qa}];var el=(n,t,e,i,s)=>hg(n,t,(r,o)=>e(r/(n-1),o/(t-1)),(r,o)=>i(r/(n-1),o/(t-1)),s),Ds=n=>{let t=Math.sin(n*127.1+3.7)*43758.5;return t-Math.floor(t)},le=(n,t,e)=>new A(n,t,e),He=(n,t)=>{let e=new bt(t),i=n.attributes.position.count,s=new Float32Array(i*3);for(let a=0;a<i;a++)s.set([e.r,e.g,e.b],a*3);let r=n.index?n.toNonIndexed():n.clone(),o=new Float32Array(r.attributes.position.count*3);for(let a=0;a<o.length;a+=3)o.set([e.r,e.g,e.b],a);for(let a of Object.keys(r.attributes))["position","normal"].includes(a)||r.deleteAttribute(a);return r.setAttribute("color",new te(o,3)),r},Qi=(n,t,e,i,s,r,o)=>He(new Fi(n,t,e).translate(i,s,r),o),Yf={french:["#17181a","#a8432c",2],french80:["#17181a","#c9a24a",2],spanish:["#1b1a18","#b98f3c",2],santisima:["#5e1d1a","#d8cfbd",4],santaana:["#131415","#26272a",3],british:["#1d2024","#d6b25e",2],british98:["#1d2024","#d6b25e",3]},jf={2:7.6,3:9.2,4:9.9},mo=(n,t)=>1.75+t*2.08;function gw([n,t,e]){let i=document.createElement("canvas");i.width=2048,i.height=512;let s=i.getContext("2d"),r=jf[e]+1.4,o=l=>512*(1-(l+1.6)/(r+1.6));s.fillStyle=n,s.fillRect(0,0,2048,512),s.fillStyle="#6b3d26",s.fillRect(0,o(-.1),2048,512);for(let l=0;l<e;l++)s.fillStyle=t,s.fillRect(0,o(mo(e,l)+.62),2048,o(0)-o(1.24));for(let l=-1;l<r;l+=.32)s.fillStyle="rgba(0,0,0,0.13)",s.fillRect(0,o(l),2048,1.5);for(let l=0;l<e;l++)for(let c=0;c<14;c++){let u=230+c*118+l%2*40;s.fillStyle="#0b0b0c",s.fillRect(u,o(mo(e,l)+.45),34,o(0)-o(.9))}let a=new vi(i);return a.colorSpace=Xe,a.anisotropy=4,a}var bi=-27.6,il=28.6;function xw(n){let t=jf[n],e=(o,a)=>-1.6+o*(t+1.6+(a<-13?1.4:0))+Pe(a),i=(o,a)=>Ts(a)*gh((o-bi)/(il-bi),a),s=[1,-1].map(o=>el(48,9,(a,l)=>{let c=bi+a*(il-bi),u=e(l,c);return[c,u,o*i(c,u)]},(a,l)=>[a,l*(t+1.6)/(t+3)],o<0)),r=tr(s);return r.computeVertexNormals(),r}function vw(n,t,e,i){let s=[],r=jf[n],o="#a98a58",a="#2a2320",l="#b5aa8e",c=(d,v)=>Ts(v)*gh((d-bi)/(il-bi),v),u=el(24,2,(d,v)=>{let y=bi+d*(il-bi),_=r-1.2+Pe(y);return[y,_,(v*2-1)*c(y,_)]},(d,v)=>[d,v],!0);u.computeVertexNormals(),s.push(He(u,o));let f=d=>r-1.2+Pe(d);if(!i){for(let[d,v]of[[-10,2.4],[3,3],[9,3.4],[16,2.2]])s.push(Qi(v+.4,.3,3,d,f(d)+.12,0,"#6e5534")),s.push(Qi(v,.34,2.6,d,f(d)+.13,0,"#1d1812"));for(let d=-6;d<=6;d+=.5)s.push(Qi(44,.02,.035,0,f(0)+.1,d,"#5c4a2f"));if(t!=="wreck")for(let d of[1.3,-1.3])s.push(He(new $o(1,10,6,0,Math.PI*2,Math.PI/2,Math.PI/2).scale(4.2,1.1,1.05).translate(7,f(7)+1.7,d),"#5f4a30"));for(let d of[1,-1])for(let v=0;v<11;v++){let y=-20+v*4,_=c(y,f(y))-1.5;s.push(He(hi(le(y,f(y)+.75,d*(_-1.1)),le(y,f(y)+.75,d*(_+1.3)),.2,.14,6),"#141414"),Qi(.75,.5,1.5,y,f(y)+.35,d*(_-.3),"#7d3a26")),s.push(Qi(3.4,.45,.4,y,r+.25+Pe(y),d*c(y,r),"#8f8871"))}for(let d=0;d<(t==="wreck"?30:70);d++){let v=-24+Ds(d)*46,y=(Ds(d+200)-.5)*1.75*c(v,f(v)),_=t==="wreck"&&d%3===0,M=e==="britain"||!e?["#26365c","#a32a2a","#c9c0a8"][d%3]:["#26365c","#3a4a78","#c9c0a8","#7a3b2c"][d%4];if(_){s.push(Qi(1.1,.25,.42,v,f(v)+.2,y,M));continue}s.push(Qi(.24,.8,.32,v,f(v)+.42,y,"#cfc8b4"),Qi(.28,.62,.46,v,f(v)+1.1,y,M),Qi(.2,.26,.2,v,f(v)+1.55,y,"#b98a68"))}}let m=c(bi,5);s.push(Qi(.5,r+1.5,m*1.9,bi,(r+1.5)/2+1.6,0,a));for(let d=1;d<Math.min(3,n)+1;d++)for(let v=-4;v<=4;v++)s.push(Qi(.16,1.05,m*.15,bi-.27,mo(n,d)+.55,v*m*.2,"#8fa3ad"));for(let d=1;d<Math.min(3,n)+2;d++)s.push(Qi(.3,.16,m*1.94,bi-.27,mo(n,d)-.3,0,"#c39a45"));if(!i)for(let d of[1,-1])for(let v=0;v<n;v++)for(let y=0;y<14;y++){let _=bi+(il-bi)*(247+y*118+v%2*40)/2048,M=mo(n,v)+Pe(_),w=c(_,M);s.push(He(hi(le(_,M,d*(w-.4)),le(_,M,d*(w+.75)),.2,.15,6),"#141414"))}let p=t==="wreck",g=Object.keys(ei).map(d=>js(d)),x=le(21.5,r+.3,0),h=le(p?34:47,r+(p?7:14.5),0);if(s.push(He(hi(x,h,.45,.2,7),o)),g.forEach((d,v)=>{let y=d.h,_=r-1.5,M=p?[15,11.5,19][v]:y.lowerHead;if(s.push(He(hi(le(d.x,_,0),le(d.x-.4,M,0),d.rl0,d.rl1,8),o)),p){let b=v===1?1:-1,E=le(d.x+5-v*4,-.5,b*21);s.push(He(hi(le(d.x,M-.4,0),E,.33,.18,7),o)),s.push(He(hi(le(d.x-6,r,b*6),le(d.x+7,1.2,b*15),.2,.14,6),o));let R=el(6,6,(I,L)=>[d.x-6+I*11,r+.7-L*(r+.2)+Math.sin(I*9+L*5)*.35,b*(6.9+L*6+Math.sin(I*7)*.5)],(I,L)=>[I,L]);R.computeVertexNormals(),s.push(He(R,l));return}s.push(He(hi(le(d.x+.4,y.topmastHeel,0),le(d.x+.1,y.topmastHead,0),d.rt0,d.rt1,7),o),He(hi(le(d.x+.5,y.tgHeel,0),le(d.x+.3,y.poleHead,0),d.rg0,d.rg1,6),o)),s.push(Qi(y.topLen,.22,y.topW,d.x,y.topY,0,a));for(let b of[1,-1]){let R=L=>{let N=d.x-L*1.15-.2;return le(N,r+.3,b*(Mt(N,r)+.5))},I=le(d.x-.2,y.topY+1.6,b*.4);for(let L=0;L<7;L+=i?3:1)s.push(He(hi(R(L),I,.05,.05,3),a));if(!i)for(let L=1;L<16;L++)s.push(He(hi(R(0).lerp(I,L/17),R(6).lerp(I,L/17),.022,.022,3),a));if(!i)for(let L=0;L<3;L++)s.push(He(hi(le(d.x-.6*L+.4,y.topY,b*y.topW*.48),le(d.x,y.crossY+1.5,b*.25),.035,.035,3),a))}s.push(He(hi(le(d.x+.4,y.topY+2,0),v===0?x.clone().lerp(h,.5):le(g.find(b=>b.x>d.x+3&&b.x<d.x+25)?.x??d.x+15,r+1,0),.07,.07,4),a));let w=t==="sail"?["topsail","topgallant","course"]:["topsail"],S=d.yards.filter(b=>b.name!=="royal");S.forEach((b,E)=>{let R=w.includes(b.name)||b.name==="course"?b.ySet:b.yLow,I=d.x+.9,L=b.L*.94;if(s.push(He(hi(le(I,R,0),le(I,R,L/2),b.r,b.r*.5,6),o),He(hi(le(I,R,0),le(I,R,-L/2),b.r,b.r*.5,6),o)),!w.includes(b.name)||b.name==="course"&&d.name==="mizzen"){s.push(He(hi(le(I,R+.3,-L*.44),le(I,R+.3,L*.44),.26,.26,6),l));return}let N=S[E-1],P=N?N.ySet+.5:r+3.5,k=N?N.L*.88:L*.96,H=el(8,8,(U,Q)=>{let V=U*2-1;return[I+.3+2.1*Math.sin(Math.PI*Math.min(1,Q*.8+.1))*(1-V*V*.55),R+(P-R)*Q+Q*V*V*-.6,V*(L*.46+(k*.5-L*.46)*Q)]},(U,Q)=>[U,Q]);H.computeVertexNormals(),s.push(He(H,l))})}),!p)for(let[d,v]of[[.55,.62],[.95,.9]]){let y=g.find(b=>b.name==="fore"),_=x.clone().lerp(h,d),M=le(y.x+1.5,y.h.topmastHead*v,0),w=le(y.x+5,r+5,1.6),S=new Zt().setFromPoints([_,M,w]);S.setIndex([0,1,2]),S.computeVertexNormals(),s.push(He(S,l))}if(e&&!p){let d=le(bi-1.5,r+9.5,0),v=7,y=3.9;s.push(He(hi(le(bi+.5,r+1,0),le(bi-1.6,r+9.8,0),.12,.07,5),o));let _=(M,w,S,b,E,R=0)=>{let I=el(6,2,(L,N)=>{let P=M+(w-M)*L;return[d.x+P*v*.9,d.y-(S+(b-S)*N)*y-P*.9,Math.sin(P*7)*.4*P+1.4*P+R]},(L,N)=>[L,N]);I.computeVertexNormals(),s.push(He(I,E))};if(e==="france"&&(_(0,1/3,0,1,"#1f3277"),_(1/3,2/3,0,1,"#e9e6dc"),_(2/3,1,0,1,"#b3202a")),e==="spain"&&(_(0,1,0,.25,"#b3202a"),_(0,1,.25,.75,"#e0b13a"),_(0,1,.75,1,"#b3202a")),e==="britain"){_(0,1,0,1,"#ece9df");for(let M of[.03,-.03])_(0,1,.44,.56,"#b3202a",M),_(.46,.54,0,1,"#b3202a",M),_(0,.44,0,.42,"#1f3277",M)}}return tr(s)}var Zf=Math.PI/2,Kf=0,_w=new Set([1,3,6,7,9,14,15,18,22,24,26,28,30,31,32]),Fu=(n,t={})=>Array.from({length:33},(e,i)=>{let s=_w.has(i)?"spain":"france",r=i===9?"santisima":i===18?"santaana":i===10?"french80":s==="spain"?"spanish":"french";return{id:{9:"Santisima Trinidad",10:"Bucentaure",11:"Redoutable",18:"Santa Ana"}[i],kind:r,flag:s,rig:"sail",x:n+(Ds(i)-.5)*130+((i-14)/14)**2*-90,z:(i-10.4)*165+(Ds(i+40)-.5)*50,h:Zf+(Ds(i+80)-.5)*.2,vx:-1.3,...t}}),zu=(n=11,t=-170,e="sail")=>Array.from({length:n},(i,s)=>({id:s?void 0:"Temeraire",kind:s<2?"british98":"british",flag:"britain",rig:e,x:t-s*185,z:45+(Ds(s+7)-.5)*90,h:Kf+(Ds(s)-.5)*.12})),$f=n=>Array.from({length:15},(t,e)=>({id:e?void 0:"Royal Sovereign",kind:e?"british":"british98",flag:"britain",rig:"sail",x:n-e*170,z:1300+e*25+(Ds(e+60)-.5)*80,h:Kf})),Ug=(n,t="action")=>[{id:"Redoutable",kind:"french",flag:"france",rig:n,x:14,z:15.7,h:Kf,s:.93},{id:"Temeraire",kind:"british98",flag:"britain",rig:t,x:6,z:31.2,h:.03,s:.98},{id:"Fougueux",kind:"french",flag:"france",rig:"wreck",x:12,z:46.6,h:.02,s:.93}],kg=[{id:"Bucentaure",kind:"french80",flag:"france",rig:"wreck",x:30,z:-230,h:1.2},{id:"Santisima Trinidad",kind:"santisima",flag:"spain",rig:"action",x:190,z:-330,h:1.4,s:1.05},{kind:"british",flag:"britain",rig:"action",x:-70,z:-300,h:1},{kind:"british98",flag:"britain",rig:"action",x:90,z:-420,h:1.5},{kind:"french",flag:"france",rig:"action",x:420,z:-120,h:1.9},{kind:"british",flag:"britain",rig:"action",x:350,z:330,h:.5},{kind:"spanish",flag:"spain",rig:"action",x:430,z:420,h:1.1},{kind:"french",flag:"france",rig:"wreck",x:260,z:620,h:2.2},{kind:"british",flag:"britain",rig:"action",x:160,z:700,h:.3},{id:"Santa Ana",kind:"santaana",flag:"spain",rig:"wreck",x:300,z:1050,h:1.4},{id:"Royal Sovereign",kind:"british98",flag:"britain",rig:"wreck",x:240,z:1080,h:1.3},...Array.from({length:9},(n,t)=>({kind:"french",flag:"france",rig:"sail",x:700+t*60,z:-900-t*170,h:2.4}))],yw={sighted:()=>[...Fu(2500),...zu(),...$f(-150)],signal:()=>[...Fu(1250),...zu(),...$f(850)],fire:()=>[...Fu(360),...zu(),...$f(1250)],rake:()=>[...Fu(0).filter((n,t)=>t!==10&&t!==11&&t!==12),{id:"Bucentaure",kind:"french80",flag:"france",rig:"action",x:13,z:-44,h:Zf,vx:-1.1},{id:"Redoutable",kind:"french",flag:"france",rig:"action",x:62,z:74,h:Zf+.15,vx:-1.1,s:.93},...zu(11,-150,"action")].map(n=>n.id==="Santisima Trinidad"?{...n,x:60,z:-250}:n),aboard:()=>[...Ug("action"),...kg],struck:()=>[...Ug("wreck"),...kg],after:()=>[{id:"Redoutable",kind:"french",flag:"",rig:"wreck",x:120,z:95,h:.7,s:.93},{id:"Temeraire",kind:"british98",flag:"britain",rig:"wreck",x:30,z:210,h:.4},{id:"Bucentaure",kind:"french80",flag:"",rig:"wreck",x:260,z:-160,h:1.6},{kind:"santisima",flag:"",rig:"wreck",x:420,z:-330,h:1.1,s:1.05},{kind:"british",flag:"britain",rig:"action",x:-160,z:-200,h:.6},{kind:"british",flag:"britain",rig:"action",x:330,z:330,h:.2},{kind:"spanish",flag:"",rig:"wreck",x:520,z:420,h:2},{kind:"british",flag:"britain",rig:"action",x:640,z:180,h:.9},{kind:"french",flag:"",rig:"wreck",x:-260,z:420,h:2.4}]},Ou=class{constructor(t,e,i){this.group=new qt,this.group.name="fleet",this.group.visible=!1,t.add(this.group),this.sea=e,this.effects=i,this.ships=[],this.guns=0,this.scene=null,this.hulls={},this.uppers={},this.mats={},this.works=new Ce({vertexColors:!0,roughness:.85,side:Be}),this.o=new ge,this.o.rotation.order="YXZ"}set(t){if(t===this.scene)return;this.scene=t;for(let s of[...this.group.children])this.group.remove(s),s.dispose();this.ships=t?yw[t]():[],this.group.visible=this.ships.length>0;let e=new Map,i=(s,r,o)=>{e.has(s)||e.set(s,{make:r,list:[]}),e.get(s).list.push(o)};for(let s of this.ships){s.obj=new ht;let r=Yf[s.kind][2],o=Math.hypot(s.x,s.z)>260;i(`h|${s.kind}|${o}`,()=>[this.hulls[r]??=xw(r),this.mats[s.kind]??=new Ce({map:gw(Yf[s.kind]),roughness:.75,side:Be})],s);let a=`${r}|${s.rig}|${s.flag}|${o}`;i(`u|${a}`,()=>[this.uppers[a]??=vw(r,s.rig,s.flag,o),this.works],s)}this.meshes=[...e].map(([s,{make:r,list:o}])=>{let a=new di(...r(),o.length);return a.frustumCulled=!1,a.castShadow=a.receiveShadow=!s.endsWith("true"),a.userData.noAO=s.endsWith("true"),this.group.add(a),{m:a,list:o}})}update(t,e){if(this.ships.length){this.ships.forEach((i,s)=>{let r=this.o,o=i.x+(i.vx??0)*t,a=i.z+(i.vz??0)*t,c=Math.hypot(o,a)<400?(this.sea.heightAt(o,a)+this.sea.heightAt(o+14,a)+this.sea.heightAt(o-14,a))/3:0;r.position.set(o,c*.7,a),r.rotation.set(.03*Math.sin(e*.62+s*1.9),i.h,.012*Math.sin(e*.5+s)),r.scale.setScalar(i.s??1),r.updateMatrix(),i.obj.copy(r.matrix)});for(let{m:i,list:s}of this.meshes)s.forEach((r,o)=>i.setMatrixAt(o,r.obj)),i.instanceMatrix.needsUpdate=!0}}shoot(t,{rate:e,reach:i=900,splash:s=!1},r){for(this.guns+=t*e;this.guns>=1;){this.guns--;let o=this.ships.filter(h=>h.rig!=="wreck"&&(h.kind.startsWith("british")?!h.id:!0)&&Math.hypot(h.obj.elements[12],h.obj.elements[14])<i);if(!o.length)return;let a=o[Math.floor(Math.random()*o.length)],l=Yf[a.kind][2],c=-20+Math.random()*40,u=mo(l,Math.floor(Math.random()*l))+Pe(c),f=a.obj.elements,m=!a.kind.startsWith("british"),p=Math.sign(-f[12]*f[8]+-f[14]*f[10])*(m?1:-1)||1,g=le(c,u,p*(Mt(c,u)+.8)).applyMatrix4(a.obj),x=le(0,0,p).transformDirection(a.obj);if(this.effects.gunshot(g,x,r),s&&m){let h=-38+Math.random()*85,d=(Math.random()<.5?-1:1)*(12+Math.random()*30);this.effects.splash(le(h,this.sea.heightAt(h,d),d))}}}snipe(t,e){this.shots=(this.shots??0)+t*2.2;let i=this.ships.find(s=>s.id==="Redoutable");for(;this.shots>=1&&i;){this.shots--;let s=js("mizzen"),r=le(s.x+(Math.random()-.5)*3,s.h.topY+1.4,-s.h.topW*.45).applyMatrix4(i.obj);this.effects.musket(r,le(-6,9,2).sub(r).normalize(),e)}}};var Gi=(n,t)=>n+Math.random()*(t-n),Bu=class{constructor(){this.on=!1,this.ctx=null,this.creakIn=2,this.gullIn=6}setOn(t){this.on=t,t&&!this.ctx&&this.build(),this.ctx&&(t&&this.ctx.resume(),this.master.gain.setTargetAtTime(t?.8:0,this.ctx.currentTime,.15),clearTimeout(this.rest),t||(this.rest=setTimeout(()=>this.ctx.suspend(),900)))}build(){let t=this.ctx=new(window.AudioContext||window.webkitAudioContext);this.master=t.createGain(),this.master.gain.value=0;let e=t.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=8,this.master.connect(e).connect(t.destination),this.meter=t.createAnalyser(),e.connect(this.meter),this.muffle=t.createBiquadFilter(),this.muffle.type="lowpass",this.muffle.frequency.value=18e3,this.air=t.createGain(),this.air.connect(this.muffle).connect(this.master),this.below=t.createGain(),this.below.gain.value=.25,this.below.connect(this.master);let i=t.sampleRate*5;this.white=t.createBuffer(1,i,t.sampleRate),this.brown=t.createBuffer(1,i,t.sampleRate);let s=this.white.getChannelData(0),r=this.brown.getChannelData(0),o=0;for(let c=0;c<i;c++)s[c]=Math.random()*2-1,o=(o+.02*s[c])/1.02,r[c]=o*3.5;let a=t.sampleRate>>2;for(let c of[s,r])for(let u=0;u<a;u++){let f=u/a;c[i-a+u]=c[i-a+u]*Math.sqrt(1-f)+c[u]*Math.sqrt(f)}let l=(c,u,f,m,p)=>{let g=t.createBufferSource(),x=t.createBiquadFilter(),h=t.createGain();return g.buffer=c,g.loop=!0,g.loopStart=.25,g.loopEnd=5,x.type=u,x.frequency.value=f,x.Q.value=m,h.gain.value=0,g.connect(x).connect(h).connect(p),g.start(0,Gi(.3,4)),{f:x.frequency,g:h.gain}};this.beds={sea:l(this.brown,"lowpass",520,.3,this.air),hiss:l(this.white,"bandpass",1500,.4,this.air),wash:l(this.white,"bandpass",700,.5,this.air),wind:l(this.white,"bandpass",320,.9,this.air),rigging:l(this.white,"bandpass",760,14,this.air),rain:l(this.white,"highpass",2600,.3,this.air),hull:l(this.brown,"lowpass",190,.6,this.below)},document.addEventListener("visibilitychange",()=>{this.on&&(document.hidden?t.suspend():t.resume())})}update(t,e){if(!this.on)return;let i=this.ctx.currentTime,s=this.beds,r=(u,f,m=.4)=>u.setTargetAtTime(f,i,m),o=.8+.2*Math.sin(i*.37)+.16*Math.sin(i*.91+1),a=.75+.25*e.crest;r(this.muffle.frequency,e.under?420:18e3,.2),r(this.air.gain,e.under?.75:1),r(this.below.gain,e.under?1:.22);let l=Math.min(1,e.wind/20),c=Math.min(1,e.waves/3.5);r(s.sea.g,(.1+.5*c)*a),r(s.hiss.g,(.012+.07*c)*a*a),r(s.wash.g,.09*Math.min(1,e.speed/4.5)*a),r(s.wash.f,550+90*e.speed),r(s.wind.g,.02+.55*l*l*o),r(s.wind.f,240+420*l*o),r(s.rigging.g,.9*Math.max(0,l-.35)**1.5*o),r(s.rigging.f,560+520*l*o),r(s.rain.g,.13*e.rain),r(s.hull.g,.25+.6*c*a),this.creakIn-=t*(.5+Math.min(3,Math.abs(e.roll)*22+c)),this.creakIn<=0&&(this.creakIn=Gi(1.2,4.5),this.creak()),this.gullIn-=t,this.gullIn<=0&&(this.gullIn=Gi(7,24),!e.night&&e.rain<.3&&this.gull())}shape(t,e,i=this.ctx.currentTime){let s=this.ctx.createGain();s.gain.setValueAtTime(1e-4,i);for(let[r,o]of t)s.gain.exponentialRampToValueAtTime(Math.max(o,1e-4),i+r);return s.connect(e),s}burst(t,e,i,s,r,o,a,l=this.ctx.currentTime){let c=this.ctx.createBufferSource(),u=this.ctx.createBiquadFilter();c.buffer=t,c.loop=!0,u.type=e,u.frequency.setValueAtTime(i,l),u.frequency.exponentialRampToValueAtTime(s,l+r),c.connect(u).connect(this.shape(o,a,l)),c.start(l,Gi(0,4)),c.stop(l+r+.1)}tone(t,e,i,s,r,o,a=this.ctx.currentTime){let l=this.ctx.createOscillator();l.type=t,l.frequency.setValueAtTime(e,a),l.frequency.exponentialRampToValueAtTime(i,a+s),l.connect(this.shape(r,o,a)),l.start(a),l.stop(a+s+.05)}creak(){let t=this.ctx,e=t.currentTime,i=Gi(.35,1.1),s=t.createOscillator(),r=t.createBiquadFilter(),o=Gi(.05,.16);s.type="sawtooth",s.frequency.setValueAtTime(Gi(28,60),e);for(let a=1;a<=6;a++)s.frequency.linearRampToValueAtTime(Gi(30,95),e+i*a/6);r.type="bandpass",r.Q.value=7,r.frequency.setValueAtTime(Gi(330,720),e),r.frequency.linearRampToValueAtTime(Gi(330,720),e+i),s.connect(r).connect(this.shape([[i*.25,o],[i*.8,o*.6],[i,1e-4]],this.below,e)),s.start(e),s.stop(e+i+.05)}gull(){let t=this.ctx.currentTime,e=2+Math.floor(Gi(0,4)),i=Gi(.9,1.2),s=Gi(.008,.028);for(let r=0;r<e;r++){let o=t+r*Gi(.33,.42);this.tone("triangle",1500*i,850*i,.28,[[.05,s],[.16,s*.7],[.28,1e-4]],this.air,o),this.tone("sawtooth",1480*i,860*i,.26,[[.05,s*.25],[.26,1e-4]],this.air,o)}}gun(t=1){if(!this.on)return;let e=.55*t;this.burst(this.white,"lowpass",3800,140,.5,[[.004,e],[.12,e*.3],[.5,1e-4]],this.air),this.burst(this.brown,"lowpass",500,60,2.4,[[.01,e*1.6],[.5,e*.5],[2.4,1e-4]],this.air),this.tone("sine",92,30,.7,[[.006,e*1.5],[.7,1e-4]],this.air)}musket(){this.on&&this.burst(this.white,"bandpass",2600,700,.16,[[.002,.2],[.03,.06],[.16,1e-4]],this.air)}bell(){if(this.on)for(let[t,e,i]of[[.5,.05,3.4],[1,.17,3],[1.19,.08,2.4],[1.5,.06,1.9],[2,.1,1.6],[2.74,.05,.9],[4.07,.03,.5]])this.tone("sine",620*t,619*t,i,[[.003,e],[i,1e-4]],this.air)}thunder(t,e){if(!this.on)return;let i=this.ctx.currentTime+t,s=.9*Math.min(1,e);e>.8&&this.burst(this.white,"lowpass",2600,200,.7,[[.01,s*.4],[.7,1e-4]],this.air,i),this.burst(this.brown,"lowpass",260,60,5.5,[[.08,s],[.7,s*.35],[1.3,s*.8],[2.4,s*.3],[3.1,s*.45],[5.5,1e-4]],this.air,i)}level(){if(!this.ctx)return 0;let t=new Float32Array(this.meter.fftSize);return this.meter.getFloatTimeDomainData(t),Math.sqrt(t.reduce((e,i)=>e+i*i,0)/t.length)}};var bw=32;function Mw(){let n=new URLSearchParams(location.search),t=matchMedia("(pointer: coarse)").matches,e=t&&Math.min(screen.width,screen.height)<900?"low":"high",i=n.get("quality")||localStorage.getItem("victory-quality")||e,s=new dh({antialias:i!=="low",preserveDrawingBuffer:n.has("shot")});if(s.setPixelRatio(Math.min(window.devicePixelRatio,i==="high"?2:i==="medium"?1.5:1)),s.setSize(window.innerWidth,window.innerHeight),s.toneMapping=Ws,s.toneMappingExposure=.55,s.shadowMap.enabled=!0,s.shadowMap.type=Hs,document.getElementById("app").appendChild(s.domElement),d0(s,e==="low"?512:1024),n.has("models")){Lg(n,s);return}let r=new xn,o=new ni(40,window.innerWidth/window.innerHeight,.15,9e3);r.userData.camera=o;let a=null,l=new Ch(s,r),c=l.sun;l.setTime("day");let u=r.environment,f=new Oh(u,e==="low");r.add(f.mesh);let m=new xu(r,l,e==="low"),p=new Bu;m.onThunder=(F,lt)=>p.thunder(F,lt);let g=new gu(r,f,e==="low");r.add(g.root);let x=new Ou(r,f,g.effects);g.effects.onMusket=()=>p.musket(),g.fittings.onStroke=()=>p.bell(),g.effects.onShot=F=>p.gun(U.active?.8:de.clamp(60/o.position.distanceTo(F),.06,1));let h=document.getElementById("info");function d(F){h.innerHTML=`<span class="close">\xD7</span><h2>${F.name}</h2><div class="deck">${Da[F.deck]}</div>
      <div>${F.note}</div>${F.source?`<div class="src">Source: ${F.source}</div>`:""}`,h.style.display="block",h.querySelector(".close").onclick=()=>{h.style.display="none"}}let v=new wu(g.body,document.body,F=>U.active?d(F):P(F));g.clearables.push(v);let y=new ka(v,g);v.setCleared(g.isCleared);let _=new yu(g,c,v),M=new Rh(o,s.domElement);M.enableDamping=!0,M.dampingFactor=.08,M.maxPolarAngle=Math.PI*.495,M.minDistance=.8,M.maxDistance=600;let w={quarter:[[78,24,96],[0,22,0]],broadside:[[4,18,132],[2,24,0]],bow:[[92,14,34],[12,20,0]],stern:[[-84,20,-46],[-14,16,0]],deck:[[-21,15.5,7],[10,9,0]],aloft:[[30,76,52],[0,30,0]],galleries:[[-44,9,24],[-26,7,0]],head:[[44,9,16],[30,8,0]],inside:[[-26,34,46],[0,2,0]]},S=!0;function b(F,lt=!1){let Ut=w[F];if(!Ut)return;let Pt=new A(...Ut[0]),Yt=new A(...Ut[1]);lt?(o.position.copy(Pt),M.target.copy(Yt)):E={p0:o.position.clone(),t0:M.target.clone(),p1:Pt,t1:Yt,k:0}}let E=null,R=n.get("ui")==="0"?null:new _u({onPose:F=>{g.setPose(F),V==="day"&&j("day");let lt=Vi[F].wind;lt&&I(lt.dir,lt.str)},onTour:()=>$.start(),onBattle:()=>$.start(0,{stops:tl}),onWeather:F=>H(F),onSound:F=>p.setOn(F),onView:F=>b(F),onFire:F=>g.fireBroadside(F),onWind:(F,lt)=>g.setWind(F,lt),wind:{dir:+(n.get("wind")??-135),str:+(n.get("windStr")??.6)},levels:Object.keys(Gf),onLevel:F=>{k(!1),L(F)},rooms:Object.entries(Da).map(([F,lt])=>[lt,Ki.filter(Ut=>Ut.deck===F).map(Ut=>Ut.name)]),onRoom:F=>{let lt=Ki.find(Ut=>Ut.name===F);lt?P(lt):k()},onWhole:F=>U.setWhole(F),onLabels:F=>v.setEnabled(F),onCut:F=>{k(!1),_.setCut(F)},onXray:F=>_.setXray(F),onMode:F=>tt(F),onTime:F=>j(F),onQuality:F=>ot(F),touch:t,poses:g.poseNames(),views:Object.keys(w)});function I(F,lt,Ut=!1){g.setWind(F,lt,Ut),R?.windSet(F,lt)}function L(F){_.setLevel(F),v.setLevel(F),R?.setLevel(F)}let N=null;function P(F,lt=!1){if(d(F),U.active){U.goTo(F),R?.setRoom("");return}N??={level:_.level,cutZ:_.cutZ},_.xray&&_.setXray(!1),_.setCutPlane(1e5,1);let Ut=Nh(F),Pt=Ut.lo.clone().add(Ut.hi).multiplyScalar(.5);Pt.y+=Ut.deck.x+Ut.deck.y*Pt.x,_.setLevel("all"),_.openBox(Ut),R?.setLevel("all"),v.setLevel(_h[F.deck]),v.setHere(F.name),g.stock.setWhole(F.deck),R?.setRoom(F.name);let Yt=o.position.clone().sub(M.target).setY(0),jt=(Yt.z<0?-1:1)*de.degToRad(Yt.x<0?125:55),Wt=de.clamp(Math.max(Ut.hi.x-Ut.lo.x,Ut.hi.z-Ut.lo.z)*2.6,24,44),Kt=.7,ue=new A(Math.cos(jt)*Math.cos(Kt),Math.sin(Kt),Math.sin(jt)*Math.cos(Kt)).multiplyScalar(Wt).add(Pt);lt?(o.position.copy(ue),M.target.copy(Pt)):E={p0:o.position.clone(),t0:M.target.clone(),p1:ue,t1:Pt,k:0}}function k(F=!0){N&&(_.openBox(null),v.setHere(null),g.stock.setWhole(null),R?.setRoom(""),h.style.display="none",F&&(L(N.level),_.setCutPlane(N.cutZ,1)),N=null)}window.addEventListener("keydown",F=>{F.code==="Escape"&&!U.active&&!$.active&&k()});function H(F,lt=!1){m.set(F,lt),R?.setWeather(m.name)}let U=new Tu({ship:g,cut:_,rooms:v,renderer:s,ui:R,onWind:(F,lt)=>I(F,lt)});l.nightMaterials.push(...g.nightMaterials);let Q=new Ph(g,g.lanterns),V="day";function j(F){V=F,l.setTime(F,f,Vi[g.pose].sun),g.wake.uniforms.uLight.value=l.light*(l.night>.9?.45:1),g.effects.light=l.light,g.night=l.night,f.uniforms.uLight.value=l.light,f.deep.material.color.set("#0b2f40").multiplyScalar(l.light),R?.setTime(F),a&&ut()}function tt(F){F==="sailor"&&!U.active&&(k(),U.enter(),M.enabled=!1),F==="free"&&U.active&&(U.exit(),M.enabled=!0)}R?.setMode("free");let $=new ku({ship:g,camera:o,canvas:s.domElement,target:M.target,save(){let F=U.active;tt("free"),k(),E=null;let lt={weather:m.name,pose:g.pose,wind:{...g.windTarget},time:V,level:_.level,cutZ:_.cutZ,xray:_.xray,p:o.position.clone(),t:M.target.clone(),fov:o.fov};return h.style.display="none",M.enabled=!1,lt.xray&&_.setXray(!1),_.setCutPlane(1e5,1),L("all"),H("auto",!0),()=>{H(lt.weather,!0),g.stock.setWhole(null),x.set(null),g.damage.set(),g.readyGuns(),g.setPose(lt.pose,!0),R?.setPose(lt.pose),I(lt.wind.dir,lt.wind.str,!0),j(lt.time),L(lt.level),_.setCutPlane(lt.cutZ,1),lt.xray&&_.setXray(!0),o.position.copy(lt.p),M.target.copy(lt.t),o.fov=lt.fov,o.clearViewOffset(),M.enabled=!0,F&&tt("sailor")}},state(F,lt){x.set(F.fleet??null),g.damage.set(F.hurt);let Ut=g.pose!==F.pose;(Ut||lt&&g.tween)&&g.setPose(F.pose,lt),g.readyGuns(),I(...F.wind,lt),(Ut||V!==F.time)&&j(F.time),g.stock.setWhole(F.whole??F.deck??null)}});g.setPose(n.get("pose")||"sail",!0);{let F=Vi[g.pose].wind,lt=+(n.get("wind")??F?.dir??-135),Ut=+(n.get("windStr")??F?.str??.6);g.setWind(lt,Ut,!0),R?.windSet(lt,Ut)}if(j(n.get("time")||"day"),b(n.get("view")||"quarter",!0),n.has("cam")){let F=n.get("cam").split(",").map(Number);o.position.set(F[0],F[1],F[2]),M.target.set(F[3],F[4],F[5])}if(R?.setPose(g.pose),H(n.get("weather")||"auto",!0),n.has("level")&&(_.setLevel(n.get("level")),v.setLevel(n.get("level")),R?.setLevel(n.get("level"))),n.has("cut")&&_.setCut(+n.get("cut")),n.has("room")){let F=Ki.find(lt=>lt.name.toLowerCase().startsWith(n.get("room").toLowerCase()));F&&P(F,!0)}n.has("xray")&&_.setXray(!0),n.has("fire")&&setTimeout(()=>g.fireBroadside(n.get("fire")==="port"?-1:1),300),n.get("mode")==="sailor"&&(n.has("peel")&&U.setWhole(!1),n.has("sx")&&(U.sailor.x=+n.get("sx"),U.sailor.z=+n.get("sz"),U.sailor.level=n.get("sl")||"qd"),n.has("zoom")&&(U.zoom=+n.get("zoom")),tt("sailor"),R?.setMode("sailor")),a=new Nu(s,r,o);function ot(F){i=F,localStorage.setItem("victory-quality",F),s.setPixelRatio(Math.min(window.devicePixelRatio,F==="high"?2:F==="medium"?1.5:1)),s.setSize(window.innerWidth,window.innerHeight),a.setSize(window.innerWidth,window.innerHeight),a.aoWanted=F==="high";let lt=F==="low"?0:4;for(let Pt of[a.composer.renderTarget1,a.composer.renderTarget2])Pt.samples!==lt&&(Pt.samples=lt,Pt.dispose());s.shadowMap.enabled=F!=="low",g.stock.setSparse(F==="low"),wn.uRoomDither.value=F==="low"?1:0;let Ut=F==="high"?4096:2048;l.sun.shadow.mapSize.x!==Ut&&(l.sun.shadow.mapSize.set(Ut,Ut),l.sun.shadow.map?.dispose(),l.sun.shadow.map=null),r.traverse(Pt=>{if(Pt.material)for(let Yt of[].concat(Pt.material))Yt.needsUpdate=!0}),R?.setQuality(F)}function ut(){a.bloom.enabled=l.night>.9&&i!=="low",a.bloom.threshold=.75,a.bloom.strength=.55}ut(),ot(i),n.has("battle")?$.start(de.clamp(Math.round(+n.get("battle")||1),1,tl.length)-1,{cut:!0,paused:n.has("shot"),stops:tl}):n.has("tour")&&$.start(de.clamp(Math.round(+n.get("tour")||1),1,$.stops.length)-1,{cut:!0,paused:n.has("shot")}),window.addEventListener("resize",()=>{o.aspect=window.innerWidth/window.innerHeight,o.updateProjectionMatrix(),s.setSize(window.innerWidth,window.innerHeight),a.setSize(window.innerWidth,window.innerHeight)});let wt=new oa,At=n.has("t")?parseFloat(n.get("t")):null,X=At??0,K=0;function ft(){let F=Math.min(wt.getDelta(),.05);if(X=At??X+F,g.update(X,At!=null?1/30:F),$.update(F),$.active&&x.ships.length){let Kt=$.shown,ue=g.W.apparent.clone().multiplyScalar(.5);x.update($.t,X),Kt.shoot&&!$.paused&&x.shoot(F,Kt.shoot,ue),Kt.snipe&&!$.paused&&x.snipe(F,ue)}g.strollers.sailor=U.active?U.sailor:null,g.strollers.eye=$.active||U.eyes?g.body.worldToLocal((U.eyes?U.camera:o).position.clone()):null,_.update(U.active?U.camera:o);{let Kt=U.active?U.sailor:_.inboard?ka.under(_.eye):null,ue=g.strollers.men.filter(We=>We.placed&&!We.on);y.update(Math.min(F,.1),Kt?[Kt,...ue]:ue,$.active)}if(f.update(X,g.distance),E){E.k=Math.min(1,E.k+F/1.6);let Kt=E.k<.5?2*E.k**2:1-(-2*E.k+2)**2/2;o.position.lerpVectors(E.p0,E.p1,Kt),M.target.lerpVectors(E.t0,E.t1,Kt),E.k>=1&&(E=null)}let lt=U.active?U.camera:o,Ut=_.inboard||U.active&&!["qd","poop"].includes(U.sailor.level);m.update(At!=null?1/30:F,{wind:g.windNow.str,windVec:g.W.apparent,eye:U.active&&!U.eyes?U.focus:lt.position,under:Ut}),l.sky.material.uniforms.time.value=X*6;{let Kt=g.portsOpen,ue=_.uniforms;ue.uPortOpen.value.set(Kt*g.carry.lowerPorts,Kt,Kt),ue.uPortSky.value.set("#dfe8f2").lerp(l.sun.color,.25).multiplyScalar(l.light*bw*(1-.35*m.now.grey)),g.rain=m.now.rain}_.uniforms.uWet.value=f.uniforms.uRain.value=Math.min(1,m.now.rain*1.5),p.update(F,{wind:g.W.U,speed:g.W.speed,waves:g.W.waveScale,rain:m.now.rain,roll:g.root.rotation.x,under:Ut,night:l.night>.9,crest:Math.sin(X*.8)*.5+Math.sin(X*.53)*.5});let Pt=U.active?U.sailor.figure.position.clone():g.body.worldToLocal(M.target.clone()),Yt=_.inboard&&!_.active&&!_.xray&&(!U.active||U.eyes)?1:0,jt=_.uniforms.uBelow;jt.value+=(1-Yt-jt.value)*(At!=null?1:1-Math.exp(-F*3)),Q.day=g.portsOpen*l.light,Q.update(F,Yt?_.eye:Pt,l.night,_.uniforms.uCutY.value,1-jt.value,!_.active&&!_.xray&&!_.inboard&&(!U.active||U.eyes),_.opened*wn.uRoomLit.value);let Wt=o;U.active?(U.update(At!=null?1/30:F),Wt=U.camera):$.active||M.update(),Ba.uSunView.value.copy(l.sun.position).normalize().transformDirection(Wt.matrixWorldInverse),Ba.uSunCol.value.copy(l.sun.color).multiplyScalar(l.sun.intensity/3.2),_.look(Wt,l.sun.position.clone().sub(l.sun.target.position),At!=null?1/30:F),a.setCamera(Wt),a.render(_.active||_.xray,_.inboard,Math.min(1,Math.max(0,g.effects.smoke.list.length-150)/300+Math.max(0,1-m.now.far/1300)*(_.inboard?0:1))),v.render(r,Wt,window.innerWidth,window.innerHeight),K++%15===0&&R?.report(g),K===3&&(window.__ready=!0),requestAnimationFrame(ft)}ft();let Nt=document.getElementById("loading");Nt&&(Nt.classList.add("done"),setTimeout(()=>Nt.remove(),700)),window.__victory={HATCHES:pi,doors:y,ship:g,camera:o,controls:M,scene:r,setView:b,cut:_,iso:U,tour:$,BATTLE:tl,fleet:x,weather:m,sound:p,env:l,sea:f,setMode:tt,ROOMS:Ki,post:a,clashes:()=>Mg(g),clearance:()=>Vf(g)}}requestAnimationFrame(()=>setTimeout(()=>f0().then(Mw).catch(n=>{console.error(n);let t=document.getElementById("loading");t&&(t.innerHTML=`The ship could not be loaded<small>${n.message}</small>`)}),30));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
