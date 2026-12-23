(()=>{var Ss={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Es={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},g0=0,Yd=1,x0=2;var Zs=1,v0=2,jr=3,Ts=0,ti=1,We=2,ei=0,As=1,js=2,$d=3,Zd=4,Uc=5;var un=100,_0=101,y0=102,b0=103,M0=104,Ks=200,w0=201,S0=202,E0=203,jd=204,Kd=205,Sa=206,T0=207,Ea=208,A0=209,R0=210,C0=211,P0=212,I0=213,L0=214,Jl=0,Ql=1,tc=2,Ur=3,ec=4,ic=5,nc=6,sc=7,kc=0,D0=1,N0=2,Sn=0,Ta=1,Aa=2,Ra=3,Ca=4,Pa=5,Ia=6,Js=7;var Jd=300,Rs=301,Qs=302,Fc=303,zc=304,La=306,di=1e3,Un=1001,rc=1002,He=1003,U0=1004;var Da=1005;var fi=1006,Oc=1007;var zn=1008;var Pi=1009,Qd=1010,tf=1011,Kr=1012,Bc=1013,En=1014,Hi=1015,Ge=1016,Hc=1017,Vc=1018,Cs=1020,ef=35902,nf=35899,sf=1021,rf=1022,Ii=1023,kn=1026,On=1027,Gc=1028,Wc=1029,Ps=1030,qc=1031;var Xc=1033,Na=33776,Ua=33777,ka=33778,Fa=33779,Yc=35840,$c=35841,Zc=35842,jc=35843,Kc=36196,Jc=37492,Qc=37496,th=37488,eh=37489,za=37490,ih=37491,nh=37808,sh=37809,rh=37810,oh=37811,ah=37812,lh=37813,ch=37814,hh=37815,uh=37816,dh=37817,fh=37818,ph=37819,mh=37820,gh=37821,xh=36492,vh=36494,_h=36495,yh=36283,bh=36284,Oa=36285,Mh=36286;var Xo=2300,oc=2301,jl=2302,Fd=2303,zd=2400,Od=2401,Bd=2402;var k0=3200;var Jr=0,F0=1,Tn="",oi="srgb",Yo="srgb-linear",$o="linear",xe="srgb";var Kl=7680;var z0=519,O0=512,B0=513,H0=514,wh=515,V0=516,G0=517,Sh=518,W0=519,of=35044,Qr=35048;var Ba="300 es",vn=2e3,kr=2001;function Sx(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ex(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Zo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function q0(){let n=Zo("canvas");return n.style.display="block",n}var Dp={},Fr=null;function jo(...n){let t="THREE."+n.shift();Fr?Fr("log",t,...n):console.log(t,...n)}function X0(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Wt(...n){n=X0(n);let t="THREE."+n.shift();if(Fr)Fr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function $t(...n){n=X0(n);let t="THREE."+n.shift();if(Fr)Fr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ys(...n){let t=n.join(" ");t in Dp||(Dp[t]=!0,Wt(...n))}function Y0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var $0={[Jl]:Ql,[tc]:nc,[ec]:sc,[Ur]:ic,[Ql]:Jl,[nc]:tc,[sc]:ec,[ic]:Ur},_n=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ai=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Np=1234567,Vo=Math.PI/180,zr=180/Math.PI;function Jn(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ai[n&255]+Ai[n>>8&255]+Ai[n>>16&255]+Ai[n>>24&255]+"-"+Ai[t&255]+Ai[t>>8&255]+"-"+Ai[t>>16&15|64]+Ai[t>>24&255]+"-"+Ai[e&63|128]+Ai[e>>8&255]+"-"+Ai[e>>16&255]+Ai[e>>24&255]+Ai[i&255]+Ai[i>>8&255]+Ai[i>>16&255]+Ai[i>>24&255]).toLowerCase()}function ie(n,t,e){return Math.max(t,Math.min(e,n))}function af(n,t){return(n%t+t)%t}function Tx(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Ax(n,t,e){return n!==t?(e-n)/(t-n):0}function Go(n,t,e){return(1-e)*n+e*t}function Rx(n,t,e,i){return Go(n,t,1-Math.exp(-e*i))}function Cx(n,t=1){return t-Math.abs(af(n,t*2)-t)}function Px(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Ix(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Lx(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Dx(n,t){return n+Math.random()*(t-n)}function Nx(n){return n*(.5-Math.random())}function Ux(n){n!==void 0&&(Np=n);let t=Np+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function kx(n){return n*Vo}function Fx(n){return n*zr}function zx(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Ox(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Bx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Hx(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),u=o((t+i)/2),d=r((t-i)/2),p=o((t-i)/2),m=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*u,l*d,l*p,a*c);break;case"YZY":n.set(l*p,a*u,l*d,a*c);break;case"ZXZ":n.set(l*d,l*p,a*u,a*c);break;case"XZX":n.set(a*u,l*g,l*m,a*c);break;case"YXY":n.set(l*m,a*u,l*g,a*c);break;case"ZYZ":n.set(l*g,l*m,a*u,a*c);break;default:Wt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Me(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var re={DEG2RAD:Vo,RAD2DEG:zr,generateUUID:Jn,clamp:ie,euclideanModulo:af,mapLinear:Tx,inverseLerp:Ax,lerp:Go,damp:Rx,pingpong:Cx,smoothstep:Px,smootherstep:Ix,randInt:Lx,randFloat:Dx,randFloatSpread:Nx,seededRandom:Ux,degToRad:kx,radToDeg:Fx,isPowerOfTwo:zx,ceilPowerOfTwo:Ox,floorPowerOfTwo:Bx,setQuaternionFromProperEuler:Hx,normalize:Me,denormalize:xn},ot=class n{static{n.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ve=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],p=r[o+0],m=r[o+1],g=r[o+2],v=r[o+3];if(d!==v||l!==p||c!==m||u!==g){let f=l*p+c*m+u*g+d*v;f<0&&(p=-p,m=-m,g=-g,v=-v,f=-f);let h=1-a;if(f<.9995){let x=Math.acos(f),_=Math.sin(x);h=Math.sin(h*x)/_,a=Math.sin(a*x)/_,l=l*h+p*a,c=c*h+m*a,u=u*h+g*a,d=d*h+v*a}else{l=l*h+p*a,c=c*h+m*a,u=u*h+g*a,d=d*h+v*a;let x=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=x,c*=x,u*=x,d*=x}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[o],p=r[o+1],m=r[o+2],g=r[o+3];return t[e]=a*g+u*d+l*m-c*p,t[e+1]=l*g+u*p+c*d-a*m,t[e+2]=c*g+u*m+a*p-l*d,t[e+3]=u*g-a*d-l*p-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),d=a(r/2),p=l(i/2),m=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=p*u*d+c*m*g,this._y=c*m*d-p*u*g,this._z=c*u*g+p*m*d,this._w=c*u*d-p*m*g;break;case"YXZ":this._x=p*u*d+c*m*g,this._y=c*m*d-p*u*g,this._z=c*u*g-p*m*d,this._w=c*u*d+p*m*g;break;case"ZXY":this._x=p*u*d-c*m*g,this._y=c*m*d+p*u*g,this._z=c*u*g+p*m*d,this._w=c*u*d-p*m*g;break;case"ZYX":this._x=p*u*d-c*m*g,this._y=c*m*d+p*u*g,this._z=c*u*g-p*m*d,this._w=c*u*d+p*m*g;break;case"YZX":this._x=p*u*d+c*m*g,this._y=c*m*d+p*u*g,this._z=c*u*g-p*m*d,this._w=c*u*d-p*m*g;break;case"XZY":this._x=p*u*d-c*m*g,this._y=c*m*d-p*u*g,this._z=c*u*g+p*m*d,this._w=c*u*d+p*m*g;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],d=e[10],p=i+a+d;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(i>a&&i>d){let m=2*Math.sqrt(1+i-a-d);this._w=(u-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>d){let m=2*Math.sqrt(1+a-i-d);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+d-i-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class n{static{n.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Up.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Up.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),u=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+l*c+o*d-a*u,this.y=i+l*u+a*c-r*d,this.z=s+l*d+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ud.copy(this).projectOnVector(t),this.sub(ud)}reflect(t){return this.sub(ud.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ud=new T,Up=new Ve,Jt=class n{static{n.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],p=i[2],m=i[5],g=i[8],v=s[0],f=s[3],h=s[6],x=s[1],_=s[4],y=s[7],b=s[2],w=s[5],S=s[8];return r[0]=o*v+a*x+l*b,r[3]=o*f+a*_+l*w,r[6]=o*h+a*y+l*S,r[1]=c*v+u*x+d*b,r[4]=c*f+u*_+d*w,r[7]=c*h+u*y+d*S,r[2]=p*v+m*x+g*b,r[5]=p*f+m*_+g*w,r[8]=p*h+m*y+g*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=u*o-a*c,p=a*l-u*r,m=c*r-o*l,g=e*d+i*p+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=d*v,t[1]=(s*c-u*i)*v,t[2]=(a*i-s*o)*v,t[3]=p*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=m*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ys("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dd.makeScale(t,e)),this}rotate(t){return Ys("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dd.makeRotation(-t)),this}translate(t,e){return Ys("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},dd=new Jt,kp=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fp=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vx(){let n={enabled:!0,workingColorSpace:Yo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xe&&(s.r=Qn(s.r),s.g=Qn(s.g),s.b=Qn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xe&&(s.r=Nr(s.r),s.g=Nr(s.g),s.b=Nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Tn?$o:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ys("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ys("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Yo]:{primaries:t,whitePoint:i,transfer:$o,toXYZ:kp,fromXYZ:Fp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:oi},outputColorSpaceConfig:{drawingBufferColorSpace:oi}},[oi]:{primaries:t,whitePoint:i,transfer:xe,toXYZ:kp,fromXYZ:Fp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:oi}}}),n}var ae=Vx();function Qn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Nr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var gr,ac=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{gr===void 0&&(gr=Zo("canvas")),gr.width=t.width,gr.height=t.height;let s=gr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=gr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Zo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Qn(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Qn(e[i]/255)*255):e[i]=Qn(e[i]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Gx=0,Or=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gx++}),this.uuid=Jn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(fd(s[o].image)):r.push(fd(s[o]))}else r=fd(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function fd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ac.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var Wx=0,pd=new T,ki=class n extends _n{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Un,s=Un,r=fi,o=zn,a=Ii,l=Pi,c=n.DEFAULT_ANISOTROPY,u=Tn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wx++}),this.uuid=Jn(),this.name="",this.source=new Or(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(pd).x}get height(){return this.source.getSize(pd).y}get depth(){return this.source.getSize(pd).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case di:t.x=t.x-Math.floor(t.x);break;case Un:t.x=t.x<0?0:1;break;case rc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case di:t.y=t.y-Math.floor(t.y);break;case Un:t.y=t.y<0?0:1;break;case rc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ki.DEFAULT_IMAGE=null;ki.DEFAULT_MAPPING=Jd;ki.DEFAULT_ANISOTROPY=1;var we=class n{static{n.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],d=l[8],p=l[1],m=l[5],g=l[9],v=l[2],f=l[6],h=l[10];if(Math.abs(u-p)<.01&&Math.abs(d-v)<.01&&Math.abs(g-f)<.01){if(Math.abs(u+p)<.1&&Math.abs(d+v)<.1&&Math.abs(g+f)<.1&&Math.abs(c+m+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,y=(m+1)/2,b=(h+1)/2,w=(u+p)/4,S=(d+v)/4,M=(g+f)/4;return _>y&&_>b?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=w/i,r=S/i):y>b?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=w/s,r=M/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=S/r,s=M/r),this.set(i,s,r,e),this}let x=Math.sqrt((f-g)*(f-g)+(d-v)*(d-v)+(p-u)*(p-u));return Math.abs(x)<.001&&(x=1),this.x=(f-g)/x,this.y=(d-v)/x,this.z=(p-u)/x,this.w=Math.acos((c+m+h-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lc=class extends _n{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:i.depth},r=new ki(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:fi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Or(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Re=class extends lc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Br=class extends ki{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Ko=class extends Re{constructor(t=1,e=1,i=1,s={}){super(t,e,s),this.isWebGLArrayRenderTarget=!0,this.depth=i,this.texture=new Br(null,t,e,i),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},cc=class extends ki{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var lt=class n{static{n.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,u,d,p,m,g,v,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,u,d,p,m,g,v,f)}set(t,e,i,s,r,o,a,l,c,u,d,p,m,g,v,f){let h=this.elements;return h[0]=t,h[4]=e,h[8]=i,h[12]=s,h[1]=r,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=d,h[14]=p,h[3]=m,h[7]=g,h[11]=v,h[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/xr.setFromMatrixColumn(t,0).length(),r=1/xr.setFromMatrixColumn(t,1).length(),o=1/xr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let p=o*u,m=o*d,g=a*u,v=a*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=m+g*c,e[5]=p-v*c,e[9]=-a*l,e[2]=v-p*c,e[6]=g+m*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*u,m=l*d,g=c*u,v=c*d;e[0]=p+v*a,e[4]=g*a-m,e[8]=o*c,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=m*a-g,e[6]=v+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*u,m=l*d,g=c*u,v=c*d;e[0]=p-v*a,e[4]=-o*d,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*u,e[9]=v-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*u,m=o*d,g=a*u,v=a*d;e[0]=l*u,e[4]=g*c-m,e[8]=p*c+v,e[1]=l*d,e[5]=v*c+p,e[9]=m*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,m=o*c,g=a*l,v=a*c;e[0]=l*u,e[4]=v-p*d,e[8]=g*d+m,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=m*d+g,e[10]=p-v*d}else if(t.order==="XZY"){let p=o*l,m=o*c,g=a*l,v=a*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=p*d+v,e[5]=o*u,e[9]=m*d-g,e[2]=g*d-m,e[6]=a*u,e[10]=v*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qx,t,Xx)}lookAt(t,e,i){let s=this.elements;return Zi.subVectors(t,e),Zi.lengthSq()===0&&(Zi.z=1),Zi.normalize(),fs.crossVectors(i,Zi),fs.lengthSq()===0&&(Math.abs(i.z)===1?Zi.x+=1e-4:Zi.z+=1e-4,Zi.normalize(),fs.crossVectors(i,Zi)),fs.normalize(),wl.crossVectors(Zi,fs),s[0]=fs.x,s[4]=wl.x,s[8]=Zi.x,s[1]=fs.y,s[5]=wl.y,s[9]=Zi.y,s[2]=fs.z,s[6]=wl.z,s[10]=Zi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],p=i[9],m=i[13],g=i[2],v=i[6],f=i[10],h=i[14],x=i[3],_=i[7],y=i[11],b=i[15],w=s[0],S=s[4],M=s[8],E=s[12],R=s[1],P=s[5],L=s[9],N=s[13],I=s[2],U=s[6],O=s[10],B=s[14],G=s[3],W=s[7],K=s[11],tt=s[15];return r[0]=o*w+a*R+l*I+c*G,r[4]=o*S+a*P+l*U+c*W,r[8]=o*M+a*L+l*O+c*K,r[12]=o*E+a*N+l*B+c*tt,r[1]=u*w+d*R+p*I+m*G,r[5]=u*S+d*P+p*U+m*W,r[9]=u*M+d*L+p*O+m*K,r[13]=u*E+d*N+p*B+m*tt,r[2]=g*w+v*R+f*I+h*G,r[6]=g*S+v*P+f*U+h*W,r[10]=g*M+v*L+f*O+h*K,r[14]=g*E+v*N+f*B+h*tt,r[3]=x*w+_*R+y*I+b*G,r[7]=x*S+_*P+y*U+b*W,r[11]=x*M+_*L+y*O+b*K,r[15]=x*E+_*N+y*B+b*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],d=t[6],p=t[10],m=t[14],g=t[3],v=t[7],f=t[11],h=t[15],x=l*m-c*p,_=a*m-c*d,y=a*p-l*d,b=o*m-c*u,w=o*p-l*u,S=o*d-a*u;return e*(v*x-f*_+h*y)-i*(g*x-f*b+h*w)+s*(g*_-v*b+h*S)-r*(g*y-v*w+f*S)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-i*(r*u-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=t[9],p=t[10],m=t[11],g=t[12],v=t[13],f=t[14],h=t[15],x=e*a-i*o,_=e*l-s*o,y=e*c-r*o,b=i*l-s*a,w=i*c-r*a,S=s*c-r*l,M=u*v-d*g,E=u*f-p*g,R=u*h-m*g,P=d*f-p*v,L=d*h-m*v,N=p*h-m*f,I=x*N-_*L+y*P+b*R-w*E+S*M;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/I;return t[0]=(a*N-l*L+c*P)*U,t[1]=(s*L-i*N-r*P)*U,t[2]=(v*S-f*w+h*b)*U,t[3]=(p*w-d*S-m*b)*U,t[4]=(l*R-o*N-c*E)*U,t[5]=(e*N-s*R+r*E)*U,t[6]=(f*y-g*S-h*_)*U,t[7]=(u*S-p*y+m*_)*U,t[8]=(o*L-a*R+c*M)*U,t[9]=(i*R-e*L-r*M)*U,t[10]=(g*w-v*y+h*x)*U,t[11]=(d*y-u*w-m*x)*U,t[12]=(a*E-o*P-l*M)*U,t[13]=(e*P-i*E+s*M)*U,t[14]=(v*_-g*b-f*x)*U,t[15]=(u*b-d*_+p*x)*U,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,d=a+a,p=r*c,m=r*u,g=r*d,v=o*u,f=o*d,h=a*d,x=l*c,_=l*u,y=l*d,b=i.x,w=i.y,S=i.z;return s[0]=(1-(v+h))*b,s[1]=(m+y)*b,s[2]=(g-_)*b,s[3]=0,s[4]=(m-y)*w,s[5]=(1-(p+h))*w,s[6]=(f+x)*w,s[7]=0,s[8]=(g+_)*S,s[9]=(f-x)*S,s[10]=(1-(p+v))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=xr.set(s[0],s[1],s[2]).length(),a=xr.set(s[4],s[5],s[6]).length(),l=xr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),pn.copy(this);let c=1/o,u=1/a,d=1/l;return pn.elements[0]*=c,pn.elements[1]*=c,pn.elements[2]*=c,pn.elements[4]*=u,pn.elements[5]*=u,pn.elements[6]*=u,pn.elements[8]*=d,pn.elements[9]*=d,pn.elements[10]*=d,e.setFromRotationMatrix(pn),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=vn,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(i-s),p=(e+t)/(e-t),m=(i+s)/(i-s),g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===vn)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===kr)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=vn,l=!1){let c=this.elements,u=2/(e-t),d=2/(i-s),p=-(e+t)/(e-t),m=-(i+s)/(i-s),g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===vn)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===kr)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},xr=new T,pn=new lt,qx=new T(0,0,0),Xx=new T(1,1,1),fs=new T,wl=new T,Zi=new T,zp=new lt,Op=new Ve,an=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],p=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return zp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Op.setFromEuler(this),this.setFromQuaternion(Op,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};an.DEFAULT_ORDER="XYZ";var Hr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Yx=0,Bp=new T,vr=new Ve,Xn=new lt,Sl=new T,Lo=new T,$x=new T,Zx=new Ve,Hp=new T(1,0,0),Vp=new T(0,1,0),Gp=new T(0,0,1),Wp={type:"added"},jx={type:"removed"},_r={type:"childadded",child:null},md={type:"childremoved",child:null},fe=class n extends _n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yx++}),this.uuid=Jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new T,e=new an,i=new Ve,s=new T(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new Jt}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vr.setFromAxisAngle(t,e),this.quaternion.multiply(vr),this}rotateOnWorldAxis(t,e){return vr.setFromAxisAngle(t,e),this.quaternion.premultiply(vr),this}rotateX(t){return this.rotateOnAxis(Hp,t)}rotateY(t){return this.rotateOnAxis(Vp,t)}rotateZ(t){return this.rotateOnAxis(Gp,t)}translateOnAxis(t,e){return Bp.copy(t).applyQuaternion(this.quaternion),this.position.add(Bp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hp,t)}translateY(t){return this.translateOnAxis(Vp,t)}translateZ(t){return this.translateOnAxis(Gp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Sl.copy(t):Sl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(Lo,Sl,this.up):Xn.lookAt(Sl,Lo,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),vr.setFromRotationMatrix(Xn),this.quaternion.premultiply(vr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wp),_r.child=t,this.dispatchEvent(_r),_r.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jx),md.child=t,this.dispatchEvent(md),md.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wp),_r.child=t,this.dispatchEvent(_r),_r.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,t,$x),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,Zx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),d=o(t.shapes),p=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),p.length>0&&(i.skeletons=p),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};fe.DEFAULT_UP=new T(0,1,0);fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qt=class extends fe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kx={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let f=e.getJointPose(v,i),h=this._getHandJoint(c,v);f!==null&&(h.matrix.fromArray(f.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=f.radius),h.visible=f!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=u.position.distanceTo(d.position),m=.02,g=.005;c.inputState.pinching&&p>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Kx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new qt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Z0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ps={h:0,s:0,l:0},El={h:0,s:0,l:0};function gd(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ft=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=oi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ae.workingColorSpace){if(t=af(t,1),e=ie(e,0,1),i=ie(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=gd(o,r,t+1/3),this.g=gd(o,r,t),this.b=gd(o,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=oi){function i(r){r!==void 0&&parseFloat(r)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=oi){let i=Z0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qn(t.r),this.g=Qn(t.g),this.b=Qn(t.b),this}copyLinearToSRGB(t){return this.r=Nr(t.r),this.g=Nr(t.g),this.b=Nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=oi){return ae.workingToColorSpace(Ri.copy(this),t),Math.round(ie(Ri.r*255,0,255))*65536+Math.round(ie(Ri.g*255,0,255))*256+Math.round(ie(Ri.b*255,0,255))}getHexString(t=oi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(Ri.copy(this),e);let i=Ri.r,s=Ri.g,r=Ri.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(Ri.copy(this),e),t.r=Ri.r,t.g=Ri.g,t.b=Ri.b,t}getStyle(t=oi){ae.workingToColorSpace(Ri.copy(this),t);let e=Ri.r,i=Ri.g,s=Ri.b;return t!==oi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ps),this.setHSL(ps.h+t,ps.s+e,ps.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ps),t.getHSL(El);let i=Go(ps.h,El.h,e),s=Go(ps.s,El.s,e),r=Go(ps.l,El.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ri=new ft;ft.NAMES=Z0;var Jo=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new ft(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},yn=class extends fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},mn=new T,Yn=new T,xd=new T,$n=new T,yr=new T,br=new T,qp=new T,vd=new T,_d=new T,yd=new T,bd=new we,Md=new we,wd=new we,Kn=class n{constructor(t=new T,e=new T,i=new T){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),mn.subVectors(t,e),s.cross(mn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){mn.subVectors(s,e),Yn.subVectors(i,e),xd.subVectors(t,e);let o=mn.dot(mn),a=mn.dot(Yn),l=mn.dot(xd),c=Yn.dot(Yn),u=Yn.dot(xd),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let p=1/d,m=(c*l-a*u)*p,g=(o*u-a*l)*p;return r.set(1-m-g,g,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,$n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$n.x),l.addScaledVector(o,$n.y),l.addScaledVector(a,$n.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return bd.setScalar(0),Md.setScalar(0),wd.setScalar(0),bd.fromBufferAttribute(t,e),Md.fromBufferAttribute(t,i),wd.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(bd,r.x),o.addScaledVector(Md,r.y),o.addScaledVector(wd,r.z),o}static isFrontFacing(t,e,i,s){return mn.subVectors(i,e),Yn.subVectors(t,e),mn.cross(Yn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),mn.cross(Yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;yr.subVectors(s,i),br.subVectors(r,i),vd.subVectors(t,i);let l=yr.dot(vd),c=br.dot(vd);if(l<=0&&c<=0)return e.copy(i);_d.subVectors(t,s);let u=yr.dot(_d),d=br.dot(_d);if(u>=0&&d<=u)return e.copy(s);let p=l*d-u*c;if(p<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(i).addScaledVector(yr,o);yd.subVectors(t,r);let m=yr.dot(yd),g=br.dot(yd);if(g>=0&&m<=g)return e.copy(r);let v=m*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(br,a);let f=u*g-m*d;if(f<=0&&d-u>=0&&m-g>=0)return qp.subVectors(r,s),a=(d-u)/(d-u+(m-g)),e.copy(s).addScaledVector(qp,a);let h=1/(f+v+p);return o=v*h,a=p*h,e.copy(i).addScaledVector(yr,o).addScaledVector(br,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fi=class{constructor(t=new T(1/0,1/0,1/0),e=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,gn):gn.fromBufferAttribute(r,o),gn.applyMatrix4(t.matrixWorld),this.expandByPoint(gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Tl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Tl.copy(i.boundingBox)),Tl.applyMatrix4(t.matrixWorld),this.union(Tl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gn),gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Do),Al.subVectors(this.max,Do),Mr.subVectors(t.a,Do),wr.subVectors(t.b,Do),Sr.subVectors(t.c,Do),ms.subVectors(wr,Mr),gs.subVectors(Sr,wr),Gs.subVectors(Mr,Sr);let e=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-Gs.z,Gs.y,ms.z,0,-ms.x,gs.z,0,-gs.x,Gs.z,0,-Gs.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-Gs.y,Gs.x,0];return!Sd(e,Mr,wr,Sr,Al)||(e=[1,0,0,0,1,0,0,0,1],!Sd(e,Mr,wr,Sr,Al))?!1:(Rl.crossVectors(ms,gs),e=[Rl.x,Rl.y,Rl.z],Sd(e,Mr,wr,Sr,Al))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Zn=[new T,new T,new T,new T,new T,new T,new T,new T],gn=new T,Tl=new Fi,Mr=new T,wr=new T,Sr=new T,ms=new T,gs=new T,Gs=new T,Do=new T,Al=new T,Rl=new T,Ws=new T;function Sd(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ws.fromArray(n,r);let a=s.x*Math.abs(Ws.x)+s.y*Math.abs(Ws.y)+s.z*Math.abs(Ws.z),l=t.dot(Ws),c=e.dot(Ws),u=i.dot(Ws);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var ri=new T,Cl=new ot,Jx=0,te=class extends _n{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=of,this.updateRanges=[],this.gpuType=Hi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Cl.fromBufferAttribute(this,e),Cl.applyMatrix3(t),this.setXY(e,Cl.x,Cl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.applyMatrix3(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.applyMatrix4(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.applyNormalMatrix(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.transformDirection(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=xn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Me(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=xn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=xn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=xn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=xn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var Qo=class extends te{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ta=class extends te{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Kt=class extends te{constructor(t,e,i){super(new Float32Array(t),e,i)}},Qx=new Fi,No=new T,Ed=new T,ln=class{constructor(t=new T,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Qx.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;No.subVectors(t,this.center);let e=No.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(No,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ed.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(No.copy(t.center).add(Ed)),this.expandByPoint(No.copy(t.center).sub(Ed))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},tv=0,on=new lt,Td=new fe,Er=new T,ji=new Fi,Uo=new Fi,vi=new T,Zt=class n extends _n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tv++}),this.uuid=Jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Sx(t)?ta:Qo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,i){return on.makeTranslation(t,e,i),this.applyMatrix4(on),this}scale(t,e,i){return on.makeScale(t,e,i),this.applyMatrix4(on),this}lookAt(t){return Td.lookAt(t),Td.updateMatrix(),this.applyMatrix4(Td.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Kt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ji.setFromBufferAttribute(r),this.morphTargetsRelative?(vi.addVectors(this.boundingBox.min,ji.min),this.boundingBox.expandByPoint(vi),vi.addVectors(this.boundingBox.max,ji.max),this.boundingBox.expandByPoint(vi)):(this.boundingBox.expandByPoint(ji.min),this.boundingBox.expandByPoint(ji.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(t){let i=this.boundingSphere.center;if(ji.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Uo.setFromBufferAttribute(a),this.morphTargetsRelative?(vi.addVectors(ji.min,Uo.min),ji.expandByPoint(vi),vi.addVectors(ji.max,Uo.max),ji.expandByPoint(vi)):(ji.expandByPoint(Uo.min),ji.expandByPoint(Uo.max))}ji.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)vi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(vi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)vi.fromBufferAttribute(a,c),l&&(Er.fromBufferAttribute(t,c),vi.add(Er)),s=Math.max(s,i.distanceToSquared(vi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new te(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[];for(let M=0;M<i.count;M++)a[M]=new T,l[M]=new T;let c=new T,u=new T,d=new T,p=new ot,m=new ot,g=new ot,v=new T,f=new T;function h(M,E,R){c.fromBufferAttribute(i,M),u.fromBufferAttribute(i,E),d.fromBufferAttribute(i,R),p.fromBufferAttribute(r,M),m.fromBufferAttribute(r,E),g.fromBufferAttribute(r,R),u.sub(c),d.sub(c),m.sub(p),g.sub(p);let P=1/(m.x*g.y-g.x*m.y);isFinite(P)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(d,-m.y).multiplyScalar(P),f.copy(d).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(P),a[M].add(v),a[E].add(v),a[R].add(v),l[M].add(f),l[E].add(f),l[R].add(f))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let M=0,E=x.length;M<E;++M){let R=x[M],P=R.start,L=R.count;for(let N=P,I=P+L;N<I;N+=3)h(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let _=new T,y=new T,b=new T,w=new T;function S(M){b.fromBufferAttribute(s,M),w.copy(b);let E=a[M];_.copy(E),_.sub(b.multiplyScalar(b.dot(E))).normalize(),y.crossVectors(w,E);let P=y.dot(l[M])<0?-1:1;o.setXYZW(M,_.x,_.y,_.z,P)}for(let M=0,E=x.length;M<E;++M){let R=x[M],P=R.start,L=R.count;for(let N=P,I=P+L;N<I;N+=3)S(t.getX(N+0)),S(t.getX(N+1)),S(t.getX(N+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new te(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,m=i.count;p<m;p++)i.setXYZ(p,0,0,0);let s=new T,r=new T,o=new T,a=new T,l=new T,c=new T,u=new T,d=new T;if(t)for(let p=0,m=t.count;p<m;p+=3){let g=t.getX(p+0),v=t.getX(p+1),f=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,f),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,f),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let p=0,m=e.count;p<m;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)vi.fromBufferAttribute(t,e),vi.normalize(),t.setXYZ(e,vi.x,vi.y,vi.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,d=a.normalized,p=new c.constructor(l.length*u),m=0,g=0;for(let v=0,f=l.length;v<f;v++){a.isInterleavedBufferAttribute?m=l[v]*a.data.stride+a.offset:m=l[v]*u;for(let h=0;h<u;h++)p[g++]=c[m++]}return new te(p,u,d)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let p=c[u],m=t(p,i);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,p=c.length;d<p;d++){let m=c[d];u.push(m.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let p=0,m=d.length;p<m;p++)u.push(d[p].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ea=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=of,this.updateRanges=[],this.version=0,this.uuid=Jn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}},Ui=new T,Gr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ui.fromBufferAttribute(this,e),Ui.applyMatrix4(t),this.setXYZ(e,Ui.x,Ui.y,Ui.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ui.fromBufferAttribute(this,e),Ui.applyNormalMatrix(t),this.setXYZ(e,Ui.x,Ui.y,Ui.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ui.fromBufferAttribute(this,e),Ui.transformDirection(t),this.setXYZ(e,Ui.x,Ui.y,Ui.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=xn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Me(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=xn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=xn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=xn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=xn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){jo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new te(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){jo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ad=new T,ev=new T,iv=new Jt,Ki=class{constructor(t=new T(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ad.subVectors(i,e).cross(ev.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Ad),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||iv.getNormalMatrix(t),s=this.coplanarPoint(Ad).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},nv=0,Ji=class extends _n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nv++}),this.uuid=Jn(),this.name="",this.type="Material",this.blending=As,this.side=Ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jd,this.blendDst=Kd,this.blendEquation=un,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=Ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=z0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kl,this.stencilZFail=Kl,this.stencilZPass=Kl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ki().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ot().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ot().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Wr=class extends Ji{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Tr,ko=new T,Ar=new T,Rr=new T,Cr=new ot,Fo=new ot,j0=new lt,Pl=new T,zo=new T,Il=new T,Xp=new ot,Rd=new ot,Yp=new ot,ia=class extends fe{constructor(t=new Wr){if(super(),this.isSprite=!0,this.type="Sprite",Tr===void 0){Tr=new Zt;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ea(e,5);Tr.setIndex([0,1,2,0,2,3]),Tr.setAttribute("position",new Gr(i,3,0,!1)),Tr.setAttribute("uv",new Gr(i,2,3,!1))}this.geometry=Tr,this.material=t,this.center=new ot(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&$t('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ar.setFromMatrixScale(this.matrixWorld),j0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Rr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ar.multiplyScalar(-Rr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Ll(Pl.set(-.5,-.5,0),Rr,o,Ar,s,r),Ll(zo.set(.5,-.5,0),Rr,o,Ar,s,r),Ll(Il.set(.5,.5,0),Rr,o,Ar,s,r),Xp.set(0,0),Rd.set(1,0),Yp.set(1,1);let a=t.ray.intersectTriangle(Pl,zo,Il,!1,ko);if(a===null&&(Ll(zo.set(-.5,.5,0),Rr,o,Ar,s,r),Rd.set(0,1),a=t.ray.intersectTriangle(Pl,Il,zo,!1,ko),a===null))return;let l=t.ray.origin.distanceTo(ko);l<t.near||l>t.far||e.push({distance:l,point:ko.clone(),uv:Kn.getInterpolation(ko,Pl,zo,Il,Xp,Rd,Yp,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ll(n,t,e,i,s,r){Cr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Fo.x=r*Cr.x-s*Cr.y,Fo.y=s*Cr.x+r*Cr.y):Fo.copy(Cr),n.copy(t),n.x+=Fo.x,n.y+=Fo.y,n.applyMatrix4(j0)}var jn=new T,Cd=new T,Dl=new T,Nl=new T,ts=class{constructor(t=new T,e=new T(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(jn.copy(this.origin).addScaledVector(this.direction,e),jn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Cd.copy(t).add(e).multiplyScalar(.5),Dl.copy(e).sub(t).normalize(),Nl.copy(this.origin).sub(Cd);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Dl),a=Nl.dot(this.direction),l=-Nl.dot(Dl),c=Nl.lengthSq(),u=Math.abs(1-o*o),d,p,m,g;if(u>0)if(d=o*l-a,p=o*a-l,g=r*u,d>=0)if(p>=-g)if(p<=g){let v=1/u;d*=v,p*=v,m=d*(d+o*p+2*a)+p*(o*d+p+2*l)+c}else p=r,d=Math.max(0,-(o*p+a)),m=-d*d+p*(p+2*l)+c;else p=-r,d=Math.max(0,-(o*p+a)),m=-d*d+p*(p+2*l)+c;else p<=-g?(d=Math.max(0,-(-o*r+a)),p=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+p*(p+2*l)+c):p<=g?(d=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+c):(d=Math.max(0,-(o*r+a)),p=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+p*(p+2*l)+c);else p=o>0?-r:r,d=Math.max(0,-(o*p+a)),m=-d*d+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Cd).addScaledVector(Dl,p),m}intersectSphere(t,e){if(t.radius<0)return null;jn.subVectors(t.center,this.origin);let i=jn.dot(this.direction),s=jn.dot(jn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),u>=0?(r=(t.min.y-p.y)*u,o=(t.max.y-p.y)*u):(r=(t.max.y-p.y)*u,o=(t.min.y-p.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-p.z)*d,l=(t.max.z-p.z)*d):(a=(t.max.z-p.z)*d,l=(t.min.z-p.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,jn)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=t.x-o.x,p=t.y-o.y,m=t.z-o.z,g=e.x-o.x,v=e.y-o.y,f=e.z-o.z,h=i.x-o.x,x=i.y-o.y,_=i.z-o.z,y=Math.abs(l),b=Math.abs(c),w=Math.abs(u),S,M,E,R,P,L,N,I,U,O,B,G;if(y>=b&&y>=w?(E=l,L=d,U=g,G=h,l>=0?(S=c,M=u,R=p,P=m,N=v,I=f,O=x,B=_):(S=u,M=c,R=m,P=p,N=f,I=v,O=_,B=x)):b>=w?(E=c,L=p,U=v,G=x,c>=0?(S=u,M=l,R=m,P=d,N=f,I=g,O=_,B=h):(S=l,M=u,R=d,P=m,N=g,I=f,O=h,B=_)):(E=u,L=m,U=f,G=_,u>=0?(S=l,M=c,R=d,P=p,N=g,I=v,O=h,B=x):(S=c,M=l,R=p,P=d,N=v,I=g,O=x,B=h)),E===0)return null;let W=S/E,K=M/E,tt=1/E,J=R-W*L,it=P-K*L,ct=N-W*U,Et=I-K*U,Lt=O-W*G,Y=B-K*G,Z=Lt*Et-Y*ct,dt=J*Y-it*Lt,Ut=ct*it-Et*J;if(s){if(Z<0||dt<0||Ut<0)return null}else if((Z<0||dt<0||Ut<0)&&(Z>0||dt>0||Ut>0))return null;let _t=Z+dt+Ut;if(_t===0)return null;let H=tt*(Z*L+dt*U+Ut*G);return(_t>0?H<0:H>0)?null:this.at(H/_t,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bn=class extends Ji{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},$p=new lt,qs=new ts,Ul=new ln,Zp=new T,kl=new T,Fl=new T,zl=new T,Pd=new T,Ol=new T,jp=new T,Bl=new T,Bt=class extends fe{constructor(t=new Zt,e=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ol.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],d=r[l];u!==0&&(Pd.fromBufferAttribute(d,t),o?Ol.addScaledVector(Pd,u):Ol.addScaledVector(Pd.sub(e),u))}e.add(Ol)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ul.copy(i.boundingSphere),Ul.applyMatrix4(r),qs.copy(t.ray).recast(t.near),!(Ul.containsPoint(qs.origin)===!1&&(qs.intersectSphere(Ul,Zp)===null||qs.origin.distanceToSquared(Zp)>(t.far-t.near)**2))&&($p.copy(r).invert(),qs.copy(t.ray).applyMatrix4($p),!(i.boundingBox!==null&&qs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,qs)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,p=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){let f=p[g],h=o[f.materialIndex],x=Math.max(f.start,m.start),_=Math.min(a.count,Math.min(f.start+f.count,m.start+m.count));for(let y=x,b=_;y<b;y+=3){let w=a.getX(y),S=a.getX(y+1),M=a.getX(y+2);s=Hl(this,h,t,i,c,u,d,w,S,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let f=g,h=v;f<h;f+=3){let x=a.getX(f),_=a.getX(f+1),y=a.getX(f+2);s=Hl(this,o,t,i,c,u,d,x,_,y),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){let f=p[g],h=o[f.materialIndex],x=Math.max(f.start,m.start),_=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let y=x,b=_;y<b;y+=3){let w=y,S=y+1,M=y+2;s=Hl(this,h,t,i,c,u,d,w,S,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let f=g,h=v;f<h;f+=3){let x=f,_=f+1,y=f+2;s=Hl(this,o,t,i,c,u,d,x,_,y),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function sv(n,t,e,i,s,r,o,a){let l;if(t.side===ti?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Ts,a),l===null)return null;Bl.copy(a),Bl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Bl);return c<e.near||c>e.far?null:{distance:c,point:Bl.clone(),object:n}}function Hl(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,kl),n.getVertexPosition(l,Fl),n.getVertexPosition(c,zl);let u=sv(n,t,e,i,kl,Fl,zl,jp);if(u){let d=new T;Kn.getBarycoord(jp,kl,Fl,zl,d),s&&(u.uv=Kn.getInterpolatedAttribute(s,a,l,c,d,new ot)),r&&(u.uv1=Kn.getInterpolatedAttribute(r,a,l,c,d,new ot)),o&&(u.normal=Kn.getInterpolatedAttribute(o,a,l,c,d,new T),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new T,materialIndex:0};Kn.getNormal(kl,Fl,zl,p.normal),u.face=p,u.barycoord=d}return u}var Mn=class extends ki{constructor(t=null,e=1,i=1,s,r,o,a,l,c=He,u=He,d,p){super(null,o,a,l,c,u,s,r,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wn=class extends te{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Pr=new lt,Kp=new lt,Vl=[],Jp=new Fi,rv=new lt,Oo=new Bt,Bo=new ln,Qe=class extends Bt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new wn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,rv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Pr),Jp.copy(t.boundingBox).applyMatrix4(Pr),this.boundingBox.union(Jp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ln),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Pr),Bo.copy(t.boundingSphere).applyMatrix4(Pr),this.boundingSphere.union(Bo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Oo.geometry=this.geometry,Oo.material=this.material,Oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bo.copy(this.boundingSphere),Bo.applyMatrix4(i),t.ray.intersectsSphere(Bo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Pr),Kp.multiplyMatrices(i,Pr),Oo.matrixWorld=Kp,Oo.raycast(t,Vl);for(let o=0,a=Vl.length;o<a;o++){let l=Vl[o];l.instanceId=r,l.object=this,e.push(l)}Vl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new wn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Mn(new Float32Array(s*this.count),s,this.count,Gc,Hi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xs=new ln,ov=new ot(.5,.5),Gl=new T,qr=class{constructor(t=new Ki,e=new Ki,i=new Ki,s=new Ki,r=new Ki,o=new Ki){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=vn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],p=r[6],m=r[7],g=r[8],v=r[9],f=r[10],h=r[11],x=r[12],_=r[13],y=r[14],b=r[15];if(s[0].setComponents(c-o,m-u,h-g,b-x).normalize(),s[1].setComponents(c+o,m+u,h+g,b+x).normalize(),s[2].setComponents(c+a,m+d,h+v,b+_).normalize(),s[3].setComponents(c-a,m-d,h-v,b-_).normalize(),i)s[4].setComponents(l,p,f,y).normalize(),s[5].setComponents(c-l,m-p,h-f,b-y).normalize();else if(s[4].setComponents(c-l,m-p,h-f,b-y).normalize(),e===vn)s[5].setComponents(c+l,m+p,h+f,b+y).normalize();else if(e===kr)s[5].setComponents(l,p,f,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(t){Xs.center.set(0,0,0);let e=ov.distanceTo(t.center);return Xs.radius=.7071067811865476+e,Xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Gl.x=s.normal.x>0?t.max.x:t.min.x,Gl.y=s.normal.y>0?t.max.y:t.min.y,Gl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Gl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var hc=class extends Ji{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},uc=new T,dc=new T,Qp=new lt,Ho=new ts,Wl=new ln,Id=new T,t0=new T,fc=class extends fe{constructor(t=new Zt,e=new hc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)uc.fromBufferAttribute(e,s-1),dc.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=uc.distanceTo(dc);t.setAttribute("lineDistance",new Kt(i,1))}else Wt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wl.copy(i.boundingSphere),Wl.applyMatrix4(s),Wl.radius+=r,t.ray.intersectsSphere(Wl)===!1)return;Qp.copy(s).invert(),Ho.copy(t.ray).applyMatrix4(Qp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,p=i.attributes.position;if(u!==null){let m=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=m,f=g-1;v<f;v+=c){let h=u.getX(v),x=u.getX(v+1),_=ql(this,t,Ho,l,h,x,v);_&&e.push(_)}if(this.isLineLoop){let v=u.getX(g-1),f=u.getX(m),h=ql(this,t,Ho,l,v,f,g-1);h&&e.push(h)}}else{let m=Math.max(0,o.start),g=Math.min(p.count,o.start+o.count);for(let v=m,f=g-1;v<f;v+=c){let h=ql(this,t,Ho,l,v,v+1,v);h&&e.push(h)}if(this.isLineLoop){let v=ql(this,t,Ho,l,g-1,m,g-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ql(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(uc.fromBufferAttribute(a,s),dc.fromBufferAttribute(a,r),e.distanceSqToSegment(uc,dc,Id,t0)>i)return;Id.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Id);if(!(c<t.near||c>t.far))return{distance:c,point:t0.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var e0=new T,i0=new T,na=class extends fc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)e0.fromBufferAttribute(e,s),i0.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+e0.distanceTo(i0);t.setAttribute("lineDistance",new Kt(i,1))}else Wt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Xr=class extends Ji{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},n0=new lt,Hd=new ts,Xl=new ln,Yl=new T,sa=class extends fe{constructor(t=new Zt,e=new Xr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Xl.copy(i.boundingSphere),Xl.applyMatrix4(s),Xl.radius+=r,t.ray.intersectsSphere(Xl)===!1)return;n0.copy(s).invert(),Hd.copy(t.ray).applyMatrix4(n0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let p=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let g=p,v=m;g<v;g++){let f=c.getX(g);Yl.fromBufferAttribute(d,f),s0(Yl,f,l,s,t,e,this)}}else{let p=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let g=p,v=m;g<v;g++)Yl.fromBufferAttribute(d,g),s0(Yl,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function s0(n,t,e,i,s,r,o){let a=Hd.distanceSqToPoint(n);if(a<e){let l=new T;Hd.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ra=class extends ki{constructor(t=[],e=Rs,i,s,r,o,a,l,c,u){super(t,e,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ci=class extends ki{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fn=class extends ki{constructor(t,e,i=En,s,r,o,a=He,l=He,c,u=kn,d=1){if(u!==kn&&u!==On)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:d};super(p,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Or(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},pc=class extends Fn{constructor(t,e=En,i=Rs,s,r,o=He,a=He,l,c=kn){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,i,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},oa=class extends ki{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Bi=class n extends Zt{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],p=0,m=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(d,2));function g(v,f,h,x,_,y,b,w,S,M,E){let R=y/S,P=b/M,L=y/2,N=b/2,I=w/2,U=S+1,O=M+1,B=0,G=0,W=new T;for(let K=0;K<O;K++){let tt=K*P-N;for(let J=0;J<U;J++){let it=J*R-L;W[v]=it*x,W[f]=tt*_,W[h]=I,c.push(W.x,W.y,W.z),W[v]=0,W[f]=0,W[h]=w>0?1:-1,u.push(W.x,W.y,W.z),d.push(J/S),d.push(1-K/M),B+=1}}for(let K=0;K<M;K++)for(let tt=0;tt<S;tt++){let J=p+tt+U*K,it=p+tt+U*(K+1),ct=p+(tt+1)+U*(K+1),Et=p+(tt+1)+U*K;l.push(J,it,Et),l.push(it,ct,Et),G+=6}a.addGroup(m,G,E),m+=G,p+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},aa=class n extends Zt{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=e/2,d=Math.PI/2*t,p=e,m=2*d+p,g=i*2+r,v=s+1,f=new T,h=new T;for(let x=0;x<=g;x++){let _=0,y=0,b=0,w=0;if(x<=i){let E=x/i,R=E*Math.PI/2;y=-u-t*Math.cos(R),b=t*Math.sin(R),w=-t*Math.cos(R),_=E*d}else if(x<=i+r){let E=(x-i)/r;y=-u+E*e,b=t,w=0,_=d+E*p}else{let E=(x-i-r)/i,R=E*Math.PI/2;y=u+t*Math.sin(R),b=t*Math.cos(R),w=t*Math.sin(R),_=d+p+E*d}let S=Math.max(0,Math.min(1,_/m)),M=0;x===0?M=.5/s:x===g&&(M=-.5/s);for(let E=0;E<=s;E++){let R=E/s,P=R*Math.PI*2,L=Math.sin(P),N=Math.cos(P);h.x=-b*N,h.y=y,h.z=b*L,a.push(h.x,h.y,h.z),f.set(-b*N,w,b*L),f.normalize(),l.push(f.x,f.y,f.z),c.push(R+M,S)}if(x>0){let E=(x-1)*v;for(let R=0;R<s;R++){let P=E+R,L=E+R+1,N=x*v+R,I=x*v+R+1;o.push(P,L,N),o.push(L,I,N)}}}this.setIndex(o),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var es=class n extends Zt{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],p=[],m=[],g=0,v=[],f=i/2,h=0;x(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(p,3)),this.setAttribute("uv",new Kt(m,2));function x(){let y=new T,b=new T,w=0,S=(e-t)/i;for(let M=0;M<=r;M++){let E=[],R=M/r,P=R*(e-t)+t;for(let L=0;L<=s;L++){let N=L/s,I=N*l+a,U=Math.sin(I),O=Math.cos(I);b.x=P*U,b.y=-R*i+f,b.z=P*O,d.push(b.x,b.y,b.z),y.set(U,S,O).normalize(),p.push(y.x,y.y,y.z),m.push(N,1-R),E.push(g++)}v.push(E)}for(let M=0;M<s;M++)for(let E=0;E<r;E++){let R=v[E][M],P=v[E+1][M],L=v[E+1][M+1],N=v[E][M+1];(t>0||E!==0)&&(u.push(R,P,N),w+=3),(e>0||E!==r-1)&&(u.push(P,L,N),w+=3)}c.addGroup(h,w,0),h+=w}function _(y){let b=g,w=new ot,S=new T,M=0,E=y===!0?t:e,R=y===!0?1:-1;for(let L=1;L<=s;L++)d.push(0,f*R,0),p.push(0,R,0),m.push(.5,.5),g++;let P=g;for(let L=0;L<=s;L++){let I=L/s*l+a,U=Math.cos(I),O=Math.sin(I);S.x=E*O,S.y=f*R,S.z=E*U,d.push(S.x,S.y,S.z),p.push(0,R,0),w.x=U*.5+.5,w.y=O*.5*R+.5,m.push(w.x,w.y),g++}for(let L=0;L<s;L++){let N=b+L,I=P+L;y===!0?u.push(I,I+1,N):u.push(I+1,I,N),M+=3}c.addGroup(h,M,y===!0?1:2),h+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Wt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],p=i[s+1]-u,m=(o-u)/p;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ot:new T);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new T,s=[],r=[],o=[],a=new T,l=new lt;for(let m=0;m<=t;m++){let g=m/t;s[m]=this.getTangentAt(g,new T)}r[0]=new T,o[0]=new T;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),p<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ie(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,g))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(ie(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],m*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},la=class extends cn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ot){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=l-this.aX,m=c-this.aY;l=p*u-m*d+this.aX,c=p*d+m*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},mc=class extends la{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function lf(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,d){let p=(o-r)/c-(a-r)/(c+u)+(a-o)/u,m=(a-o)/u-(l-o)/(u+d)+(l-a)/d;p*=u,m*=u,s(o,a,p,m)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var r0=new T,o0=new T,Ld=new lf,Dd=new lf,Nd=new lf,vs=class extends cn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new T){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(o0.subVectors(s[0],s[1]).add(s[0]),c=o0);let d=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(r0.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=r0),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),m),v=Math.pow(d.distanceToSquared(p),m),f=Math.pow(p.distanceToSquared(u),m);v<1e-4&&(v=1),g<1e-4&&(g=v),f<1e-4&&(f=v),Ld.initNonuniformCatmullRom(c.x,d.x,p.x,u.x,g,v,f),Dd.initNonuniformCatmullRom(c.y,d.y,p.y,u.y,g,v,f),Nd.initNonuniformCatmullRom(c.z,d.z,p.z,u.z,g,v,f)}else this.curveType==="catmullrom"&&(Ld.initCatmullRom(c.x,d.x,p.x,u.x,this.tension),Dd.initCatmullRom(c.y,d.y,p.y,u.y,this.tension),Nd.initCatmullRom(c.z,d.z,p.z,u.z,this.tension));return i.set(Ld.calc(l),Dd.calc(l),Nd.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new T().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function a0(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function av(n,t){let e=1-n;return e*e*t}function lv(n,t){return 2*(1-n)*n*t}function cv(n,t){return n*n*t}function Wo(n,t,e,i){return av(n,t)+lv(n,e)+cv(n,i)}function hv(n,t){let e=1-n;return e*e*e*t}function uv(n,t){let e=1-n;return 3*e*e*n*t}function dv(n,t){return 3*(1-n)*n*n*t}function fv(n,t){return n*n*n*t}function qo(n,t,e,i,s){return hv(n,t)+uv(n,e)+dv(n,i)+fv(n,s)}var gc=class extends cn{constructor(t=new ot,e=new ot,i=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ot){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(qo(t,s.x,r.x,o.x,a.x),qo(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xc=class extends cn{constructor(t=new T,e=new T,i=new T,s=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new T){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(qo(t,s.x,r.x,o.x,a.x),qo(t,s.y,r.y,o.y,a.y),qo(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vc=class extends cn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_c=class extends cn{constructor(t=new T,e=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new T){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new T){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yc=class extends cn{constructor(t=new ot,e=new ot,i=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ot){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Wo(t,s.x,r.x,o.x),Wo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$s=class extends cn{constructor(t=new T,e=new T,i=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new T){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Wo(t,s.x,r.x,o.x),Wo(t,s.y,r.y,o.y),Wo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bc=class extends cn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(a0(a,l.x,c.x,u.x,d.x),a0(a,l.y,c.y,u.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new ot().fromArray(s))}return this}},pv=Object.freeze({__proto__:null,ArcCurve:mc,CatmullRomCurve3:vs,CubicBezierCurve:gc,CubicBezierCurve3:xc,EllipseCurve:la,LineCurve:vc,LineCurve3:_c,QuadraticBezierCurve:yc,QuadraticBezierCurve3:$s,SplineCurve:bc});var ca=class n extends Zt{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ie(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,d=new T,p=new ot,m=new T,g=new T,v=new T,f=0,h=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:f=t[x+1].x-t[x].x,h=t[x+1].y-t[x].y,m.x=h*1,m.y=-f,m.z=h*0,v.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:f=t[x+1].x-t[x].x,h=t[x+1].y-t[x].y,m.x=h*1,m.y=-f,m.z=h*0,g.copy(m),m.x+=v.x,m.y+=v.y,m.z+=v.z,m.normalize(),l.push(m.x,m.y,m.z),v.copy(g)}for(let x=0;x<=e;x++){let _=i+x*u*s,y=Math.sin(_),b=Math.cos(_);for(let w=0;w<=t.length-1;w++){d.x=t[w].x*y,d.y=t[w].y,d.z=t[w].x*b,o.push(d.x,d.y,d.z),p.x=x/e,p.y=w/(t.length-1),a.push(p.x,p.y);let S=l[3*w+0]*y,M=l[3*w+1],E=l[3*w+0]*b;c.push(S,M,E)}}for(let x=0;x<e;x++)for(let _=0;_<t.length-1;_++){let y=_+x*t.length,b=y,w=y+t.length,S=y+t.length+1,M=y+1;r.push(b,w,M),r.push(S,M,w)}this.setIndex(r),this.setAttribute("position",new Kt(o,3)),this.setAttribute("uv",new Kt(a,2)),this.setAttribute("normal",new Kt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Qi=class n extends Zt{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,d=t/a,p=e/l,m=[],g=[],v=[],f=[];for(let h=0;h<u;h++){let x=h*p-o;for(let _=0;_<c;_++){let y=_*d-r;g.push(y,-x,0),v.push(0,0,1),f.push(_/a),f.push(1-h/l)}}for(let h=0;h<l;h++)for(let x=0;x<a;x++){let _=x+c*h,y=x+c*(h+1),b=x+1+c*(h+1),w=x+1+c*h;m.push(_,y,w),m.push(y,b,w)}this.setIndex(m),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(v,3)),this.setAttribute("uv",new Kt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var ha=class n extends Zt{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new T,p=new T,m=[],g=[],v=[],f=[];for(let h=0;h<=i;h++){let x=[],_=h/i,y=o+_*a,b=t*Math.cos(y),w=Math.sqrt(t*t-b*b),S=0;h===0&&o===0?S=.5/e:h===i&&l===Math.PI&&(S=-.5/e);for(let M=0;M<=e;M++){let E=M/e,R=s+E*r;d.x=-w*Math.cos(R),d.y=b,d.z=w*Math.sin(R),g.push(d.x,d.y,d.z),p.copy(d).normalize(),v.push(p.x,p.y,p.z),f.push(E+S,1-_),x.push(c++)}u.push(x)}for(let h=0;h<i;h++)for(let x=0;x<e;x++){let _=u[h][x+1],y=u[h][x],b=u[h+1][x],w=u[h+1][x+1];(h!==0||o>0)&&m.push(_,y,w),(h!==i-1||l<Math.PI)&&m.push(y,b,w)}this.setIndex(m),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(v,3)),this.setAttribute("uv",new Kt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ua=class n extends Zt{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],d=[],p=new T,m=new T,g=new T;for(let v=0;v<=i;v++){let f=o+v/i*a;for(let h=0;h<=s;h++){let x=h/s*r;m.x=(t+e*Math.cos(f))*Math.cos(x),m.y=(t+e*Math.cos(f))*Math.sin(x),m.z=e*Math.sin(f),c.push(m.x,m.y,m.z),p.x=t*Math.cos(x),p.y=t*Math.sin(x),g.subVectors(m,p).normalize(),u.push(g.x,g.y,g.z),d.push(h/s),d.push(v/i)}}for(let v=1;v<=i;v++)for(let f=1;f<=s;f++){let h=(s+1)*v+f-1,x=(s+1)*(v-1)+f-1,_=(s+1)*(v-1)+f,y=(s+1)*v+f;l.push(h,x,y),l.push(x,_,y)}this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var da=class n extends Zt{constructor(t=new $s(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new T,l=new T,c=new ot,u=new T,d=[],p=[],m=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(p,3)),this.setAttribute("uv",new Kt(m,2));function v(){for(let _=0;_<e;_++)f(_);f(r===!1?e:0),x(),h()}function f(_){u=t.getPointAt(_/e,u);let y=o.normals[_],b=o.binormals[_];for(let w=0;w<=s;w++){let S=w/s*Math.PI*2,M=Math.sin(S),E=-Math.cos(S);l.x=E*y.x+M*b.x,l.y=E*y.y+M*b.y,l.z=E*y.z+M*b.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,d.push(a.x,a.y,a.z)}}function h(){for(let _=1;_<=e;_++)for(let y=1;y<=s;y++){let b=(s+1)*(_-1)+(y-1),w=(s+1)*_+(y-1),S=(s+1)*_+y,M=(s+1)*(_-1)+y;g.push(b,w,M),g.push(w,S,M)}}function x(){for(let _=0;_<=e;_++)for(let y=0;y<=s;y++)c.x=_/e,c.y=y/s,m.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new pv[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function tr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(l0(s))s.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(l0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Li(n){let t={};for(let e=0;e<n.length;e++){let i=tr(n[e]);for(let s in i)t[s]=i[s]}return t}function l0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function mv(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function cf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var ai={clone:tr,merge:Li},gv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,de=class extends Ji{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gv,this.fragmentShader=xv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=tr(t.uniforms),this.uniformsGroups=mv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new ft().setHex(s.value);break;case"v2":this.uniforms[i].value=new ot().fromArray(s.value);break;case"v3":this.uniforms[i].value=new T().fromArray(s.value);break;case"v4":this.uniforms[i].value=new we().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Jt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new lt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Yr=class extends de{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Se=class extends Ji{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jr,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var fa=class extends Ji{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jr,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},pa=class extends Ji{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jr,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=kc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},$r=class extends Ji{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=k0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Mc=class extends Ji{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ir(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ud(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var _s=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wc=class extends _s{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zd,endingEnd:zd}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Od:r=t,a=2*e-i;break;case Bd:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Od:o=t,l=2*i-e;break;case Bd:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,m=this._weightNext,g=(i-e)/(s-e),v=g*g,f=v*g,h=-p*f+2*p*v-p*g,x=(1+p)*f+(-1.5-2*p)*v+(-.5+p)*g+1,_=(-1-m)*f+(1.5+m)*v+.5*g,y=m*f-m*v;for(let b=0;b!==a;++b)r[b]=h*o[u+b]+x*o[c+b]+_*o[l+b]+y*o[d+b];return r}},Sc=class extends _s{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(i-e)/(s-e),d=1-u;for(let p=0;p!==a;++p)r[p]=o[c+p]*d+o[l+p]*u;return r}},Ec=class extends _s{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Tc=class extends _s{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(i-e)/(s-e),v=1-g;for(let f=0;f!==a;++f)r[f]=o[c+f]*v+o[l+f]*g;return r}let p=a*2,m=t-1;for(let g=0;g!==a;++g){let v=o[c+g],f=o[l+g],h=m*p+g*2,x=d[h],_=d[h+1],y=t*p+g*2,b=u[y],w=u[y+1],S=_v(i,e,x,b,s);r[g]=K0(S,v,_,w,f)}return r}};function K0(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function vv(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function _v(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=K0(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=vv(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var tn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ir(e,this.TimeBufferType),this.values=Ir(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ir(t.times,Array),values:Ir(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Ud(t.settings)&&(i.settings={inTangents:Ir(t.settings.inTangents,Array),outTangents:Ir(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Sc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Tc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Xo:e=this.InterpolantFactoryMethodDiscrete;break;case oc:e=this.InterpolantFactoryMethodLinear;break;case jl:e=this.InterpolantFactoryMethodSmooth;break;case Fd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Wt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xo;case this.InterpolantFactoryMethodLinear:return oc;case this.InterpolantFactoryMethodSmooth:return jl;case this.InterpolantFactoryMethodBezier:return Fd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Ud(this.settings)&&(c0(this.settings.inTangents,t),c0(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){$t("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){$t("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Ex(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){$t("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===jl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*i,p=d-i,m=d+i;for(let g=0;g!==i;++g){let v=e[d+g];if(v!==e[p+g]||v!==e[m+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*i,p=o*i;for(let m=0;m!==i;++m)e[p+m]=e[d+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ud(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function c0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}tn.prototype.ValueTypeName="";tn.prototype.TimeBufferType=Float32Array;tn.prototype.ValueBufferType=Float32Array;tn.prototype.DefaultInterpolation=oc;var ys=class extends tn{constructor(t,e,i){super(t,e,i)}};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=Xo;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Ac=class extends tn{constructor(t,e,i,s){super(t,e,i,s)}};Ac.prototype.ValueTypeName="color";var Rc=class extends tn{constructor(t,e,i,s){super(t,e,i,s)}};Rc.prototype.ValueTypeName="number";var Cc=class extends _s{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)Ve.slerpFlat(r,0,o,c-a,o,c,l);return r}},ma=class extends tn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Cc(this.times,this.values,this.getValueSize(),t)}};ma.prototype.ValueTypeName="quaternion";ma.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends tn{constructor(t,e,i){super(t,e,i)}};bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Xo;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Pc=class extends tn{constructor(t,e,i,s){super(t,e,i,s)}};Pc.prototype.ValueTypeName="vector";var Ic=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,p=c.length;d<p;d+=2){let m=c[d],g=c[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},J0=new Ic,Lc=class{constructor(t){this.manager=t!==void 0?t:J0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Lc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zr=class extends fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ga=class extends Zr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},kd=new lt,h0=new T,u0=new T,xa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=Pi,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qr,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;h0.setFromMatrixPosition(t.matrixWorld),e.position.copy(h0),u0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(u0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){kd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(kd,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===kr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(kd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},$l=new T,Zl=new Ve,Nn=new T,va=class extends fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose($l,Zl,Nn),Nn.x===1&&Nn.y===1&&Nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($l,Zl,Nn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose($l,Zl,Nn),Nn.x===1&&Nn.y===1&&Nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($l,Zl,Nn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},xs=new T,d0=new ot,f0=new ot,ui=class extends va{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=zr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zr*2*Math.atan(Math.tan(Vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xs.x,xs.y).multiplyScalar(-t/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xs.x,xs.y).multiplyScalar(-t/xs.z)}getViewSize(t,e){return this.getViewBounds(t,d0,f0),e.subVectors(f0,d0)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Vo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Vd=class extends xa{constructor(){super(new ui(90,1,.5,500)),this.isPointLightShadow=!0}},is=class extends Zr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Vd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},hn=class extends va{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gd=class extends xa{constructor(){super(new hn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ms=class extends Zr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.target=new fe,this.shadow=new Gd}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var _a=class extends Zt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Lr=-90,Dr=1,Dc=class extends fe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ui(Lr,Dr,t,e);s.layers=this.layers,this.add(s);let r=new ui(Lr,Dr,t,e);r.layers=this.layers,this.add(r);let o=new ui(Lr,Dr,t,e);o.layers=this.layers,this.add(o);let a=new ui(Lr,Dr,t,e);a.layers=this.layers,this.add(a);let l=new ui(Lr,Dr,t,e);l.layers=this.layers,this.add(l);let c=new ui(Lr,Dr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===vn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===kr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,p,m),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Nc=class extends ui{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},ya=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=yv.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function yv(){this._document.hidden===!1&&this.reset()}var hf="\\[\\]\\.:\\/",bv=new RegExp("["+hf+"]","g"),uf="[^"+hf+"]",Mv="[^"+hf.replace("\\.","")+"]",wv=/((?:WC+[\/:])*)/.source.replace("WC",uf),Sv=/(WCOD+)?/.source.replace("WCOD",Mv),Ev=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uf),Tv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uf),Av=new RegExp("^"+wv+Sv+Ev+Tv+"$"),Rv=["material","materials","bones","map"],Wd=class{constructor(t,e,i){let s=i||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ke=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(bv,"")}static parseTrackName(t){let e=Av.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Rv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=Wd;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var f2=new Float32Array(1);var p0=new lt,ba=class{constructor(t,e,i=0,s=1/0){this.ray=new ts(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Hr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):$t("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return p0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(p0),this}intersectObject(t,e=!0,i=[]){return qd(t,this,i,e),i.sort(m0),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)qd(t[s],this,i,e);return i.sort(m0),i}};function m0(n,t){return n.distance-t.distance}function qd(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)qd(r[o],t,e,!0)}}var Ma=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Wt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}},ws=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ie(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ie(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Xd=class n{static{n.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var wa=class extends _n{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function df(n,t,e,i){let s=Cv(i);switch(e){case sf:return n*t;case Gc:return n*t/s.components*s.byteLength;case Wc:return n*t/s.components*s.byteLength;case Ps:return n*t*2/s.components*s.byteLength;case qc:return n*t*2/s.components*s.byteLength;case rf:return n*t*3/s.components*s.byteLength;case Ii:return n*t*4/s.components*s.byteLength;case Xc:return n*t*4/s.components*s.byteLength;case Na:case Ua:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ka:case Fa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $c:case jc:return Math.max(n,16)*Math.max(t,8)/4;case Yc:case Zc:return Math.max(n,8)*Math.max(t,8)/2;case Kc:case Jc:case th:case eh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Qc:case za:case ih:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case sh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case rh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case oh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ah:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case lh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ch:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case hh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case uh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case dh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case fh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ph:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case mh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case gh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case xh:case vh:case _h:return Math.ceil(n/4)*Math.ceil(t/4)*16;case yh:case bh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Oa:case Mh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cv(n){switch(n){case Pi:case Qd:return{byteLength:1,components:1};case Kr:case tf:case Ge:return{byteLength:2,components:1};case Hc:case Vc:return{byteLength:2,components:4};case En:case Bc:case Hi:return{byteLength:4,components:1};case ef:case nf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function ym(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Nv(n){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,d=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,u),a.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let u=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,u);else{d.sort((m,g)=>m.start-g.start);let p=0;for(let m=1;m<d.length;m++){let g=d[p],v=d[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++p,d[p]=v)}d.length=p+1;for(let m=0,g=d.length;m<g;m++){let v=d[m];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Uv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kv=`#ifdef USE_ALPHAHASH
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
#endif`,Fv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ov=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hv=`#ifdef USE_AOMAP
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
#endif`,Vv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gv=`#ifdef USE_BATCHING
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
#endif`,Wv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$v=`#ifdef USE_IRIDESCENCE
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
#endif`,Zv=`#ifdef USE_BUMPMAP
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
#endif`,jv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,t_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,e_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,i_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,n_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,s_=`#define PI 3.141592653589793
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
} // validated`,r_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,o_=`vec3 transformedNormal = objectNormal;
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
#endif`,a_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,l_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,c_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,h_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,u_="gl_FragColor = linearToOutputTexel( gl_FragColor );",d_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,f_=`#ifdef USE_ENVMAP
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
#endif`,p_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,m_=`#ifdef USE_ENVMAP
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
#endif`,g_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,x_=`#ifdef USE_ENVMAP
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
#endif`,v_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,__=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,y_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,b_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,M_=`#ifdef USE_GRADIENTMAP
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
}`,w_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,S_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,E_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,T_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,A_=`#ifdef USE_ENVMAP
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
#endif`,R_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,C_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,P_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,I_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,L_=`PhysicalMaterial material;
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
#endif`,D_=`uniform sampler2D dfgLUT;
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
}`,N_=`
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
#endif`,U_=`#if defined( RE_IndirectDiffuse )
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
#endif`,k_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,F_=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,z_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,O_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,V_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,G_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,W_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,q_=`#if defined( USE_POINTS_UV )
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
#endif`,X_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Y_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Z_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,j_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K_=`#ifdef USE_MORPHTARGETS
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
#endif`,J_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,e1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,s1=`#ifdef USE_NORMALMAP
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
#endif`,r1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,a1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,l1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,c1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,h1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,u1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,d1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,f1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,p1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,m1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,g1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,y1=`float getShadowMask() {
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
}`,b1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,M1=`#ifdef USE_SKINNING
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
#endif`,w1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S1=`#ifdef USE_SKINNING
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
#endif`,E1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,T1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,A1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,R1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,C1=`#ifdef USE_TRANSMISSION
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
#endif`,P1=`#ifdef USE_TRANSMISSION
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
#endif`,I1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,U1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,k1=`uniform sampler2D t2D;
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
}`,F1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,O1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H1=`#include <common>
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
}`,V1=`#if DEPTH_PACKING == 3200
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
}`,G1=`#define DISTANCE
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
}`,W1=`#define DISTANCE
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
}`,q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,X1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y1=`uniform float scale;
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
}`,$1=`uniform vec3 diffuse;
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
}`,Z1=`#include <common>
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
}`,j1=`uniform vec3 diffuse;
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
}`,K1=`#define LAMBERT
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
}`,J1=`#define LAMBERT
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
}`,Q1=`#define MATCAP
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
}`,ty=`#define MATCAP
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
}`,ey=`#define NORMAL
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
}`,iy=`#define NORMAL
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
}`,ny=`#define PHONG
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
}`,sy=`#define PHONG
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
}`,ry=`#define STANDARD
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
}`,oy=`#define STANDARD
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
}`,ay=`#define TOON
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
}`,ly=`#define TOON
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
}`,cy=`uniform float size;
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
}`,hy=`uniform vec3 diffuse;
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
}`,uy=`#include <common>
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
}`,dy=`uniform vec3 color;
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
}`,fy=`uniform float rotation;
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
}`,py=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:Uv,alphahash_pars_fragment:kv,alphamap_fragment:Fv,alphamap_pars_fragment:zv,alphatest_fragment:Ov,alphatest_pars_fragment:Bv,aomap_fragment:Hv,aomap_pars_fragment:Vv,batching_pars_vertex:Gv,batching_vertex:Wv,begin_vertex:qv,beginnormal_vertex:Xv,bsdfs:Yv,iridescence_fragment:$v,bumpmap_pars_fragment:Zv,clipping_planes_fragment:jv,clipping_planes_pars_fragment:Kv,clipping_planes_pars_vertex:Jv,clipping_planes_vertex:Qv,color_fragment:t_,color_pars_fragment:e_,color_pars_vertex:i_,color_vertex:n_,common:s_,cube_uv_reflection_fragment:r_,defaultnormal_vertex:o_,displacementmap_pars_vertex:a_,displacementmap_vertex:l_,emissivemap_fragment:c_,emissivemap_pars_fragment:h_,colorspace_fragment:u_,colorspace_pars_fragment:d_,envmap_fragment:f_,envmap_common_pars_fragment:p_,envmap_pars_fragment:m_,envmap_pars_vertex:g_,envmap_physical_pars_fragment:A_,envmap_vertex:x_,fog_vertex:v_,fog_pars_vertex:__,fog_fragment:y_,fog_pars_fragment:b_,gradientmap_pars_fragment:M_,lightmap_pars_fragment:w_,lights_lambert_fragment:S_,lights_lambert_pars_fragment:E_,lights_pars_begin:T_,lights_toon_fragment:R_,lights_toon_pars_fragment:C_,lights_phong_fragment:P_,lights_phong_pars_fragment:I_,lights_physical_fragment:L_,lights_physical_pars_fragment:D_,lights_fragment_begin:N_,lights_fragment_maps:U_,lights_fragment_end:k_,lightprobes_pars_fragment:F_,logdepthbuf_fragment:z_,logdepthbuf_pars_fragment:O_,logdepthbuf_pars_vertex:B_,logdepthbuf_vertex:H_,map_fragment:V_,map_pars_fragment:G_,map_particle_fragment:W_,map_particle_pars_fragment:q_,metalnessmap_fragment:X_,metalnessmap_pars_fragment:Y_,morphinstance_vertex:$_,morphcolor_vertex:Z_,morphnormal_vertex:j_,morphtarget_pars_vertex:K_,morphtarget_vertex:J_,normal_fragment_begin:Q_,normal_fragment_maps:t1,normal_pars_fragment:e1,normal_pars_vertex:i1,normal_vertex:n1,normalmap_pars_fragment:s1,clearcoat_normal_fragment_begin:r1,clearcoat_normal_fragment_maps:o1,clearcoat_pars_fragment:a1,iridescence_pars_fragment:l1,opaque_fragment:c1,packing:h1,premultiplied_alpha_fragment:u1,project_vertex:d1,dithering_fragment:f1,dithering_pars_fragment:p1,roughnessmap_fragment:m1,roughnessmap_pars_fragment:g1,shadowmap_pars_fragment:x1,shadowmap_pars_vertex:v1,shadowmap_vertex:_1,shadowmask_pars_fragment:y1,skinbase_vertex:b1,skinning_pars_vertex:M1,skinning_vertex:w1,skinnormal_vertex:S1,specularmap_fragment:E1,specularmap_pars_fragment:T1,tonemapping_fragment:A1,tonemapping_pars_fragment:R1,transmission_fragment:C1,transmission_pars_fragment:P1,uv_pars_fragment:I1,uv_pars_vertex:L1,uv_vertex:D1,worldpos_vertex:N1,background_vert:U1,background_frag:k1,backgroundCube_vert:F1,backgroundCube_frag:z1,cube_vert:O1,cube_frag:B1,depth_vert:H1,depth_frag:V1,distance_vert:G1,distance_frag:W1,equirect_vert:q1,equirect_frag:X1,linedashed_vert:Y1,linedashed_frag:$1,meshbasic_vert:Z1,meshbasic_frag:j1,meshlambert_vert:K1,meshlambert_frag:J1,meshmatcap_vert:Q1,meshmatcap_frag:ty,meshnormal_vert:ey,meshnormal_frag:iy,meshphong_vert:ny,meshphong_frag:sy,meshphysical_vert:ry,meshphysical_frag:oy,meshtoon_vert:ay,meshtoon_frag:ly,points_vert:cy,points_frag:hy,shadow_vert:uy,shadow_frag:dy,sprite_vert:fy,sprite_frag:py},bt={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new T},probesMax:{value:new T},probesResolution:{value:new T}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Hn={basic:{uniforms:Li([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:Li([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new ft(0)},envMapIntensity:{value:1}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:Li([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:Li([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:Li([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new ft(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:Li([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:Li([bt.points,bt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:Li([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:Li([bt.common,bt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:Li([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:Li([bt.sprite,bt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distance:{uniforms:Li([bt.common,bt.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distance_vert,fragmentShader:ee.distance_frag},shadow:{uniforms:Li([bt.lights,bt.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Hn.physical={uniforms:Li([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var Eh={r:0,b:0,g:0},my=new lt,bm=new Jt;bm.set(-1,0,0,0,1,0,0,0,1);function gy(n,t,e,i,s,r){let o=new ft(0),a=s===!0?0:1,l,c,u=null,d=0,p=null;function m(x){let _=x.isScene===!0?x.background:null;if(_&&_.isTexture){let y=x.backgroundBlurriness>0;_=t.get(_,y)}return _}function g(x){let _=!1,y=m(x);y===null?f(o,a):y&&y.isColor&&(f(y,1),_=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(x,_){let y=m(_);y&&(y.isCubeTexture||y.mapping===La)?(c===void 0&&(c=new Bt(new Bi(1,1,1),new de({name:"BackgroundCubeMaterial",uniforms:tr(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,w,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(my.makeRotationFromEuler(_.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(bm),c.material.toneMapped=ae.getTransfer(y.colorSpace)!==xe,(u!==y||d!==y.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,p=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Bt(new Qi(2,2),new de({name:"BackgroundMaterial",uniforms:tr(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:Ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ae.getTransfer(y.colorSpace)!==xe,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,p=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function f(x,_){x.getRGB(Eh,cf(n)),e.buffers.color.setClear(Eh.r,Eh.g,Eh.b,_,r)}function h(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),a=_,f(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,f(o,a)},render:g,addToRenderList:v,dispose:h}}function xy(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(P,L,N,I,U){let O=!1,B=d(P,I,N,L);r!==B&&(r=B,c(r.object)),O=m(P,I,N,U),O&&g(P,I,N,U),U!==null&&t.update(U,n.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,y(P,L,N,I),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function u(P){return n.deleteVertexArray(P)}function d(P,L,N,I){let U=I.wireframe===!0,O=i[L.id];O===void 0&&(O={},i[L.id]=O);let B=P.isInstancedMesh===!0?P.id:0,G=O[B];G===void 0&&(G={},O[B]=G);let W=G[N.id];W===void 0&&(W={},G[N.id]=W);let K=W[U];return K===void 0&&(K=p(l()),W[U]=K),K}function p(P){let L=[],N=[],I=[];for(let U=0;U<e;U++)L[U]=0,N[U]=0,I[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:I,object:P,attributes:{},index:null}}function m(P,L,N,I){let U=r.attributes,O=L.attributes,B=0,G=N.getAttributes();for(let W in G)if(G[W].location>=0){let tt=U[W],J=O[W];if(J===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(J=P.instanceColor)),tt===void 0||tt.attribute!==J||J&&tt.data!==J.data)return!0;B++}return r.attributesNum!==B||r.index!==I}function g(P,L,N,I){let U={},O=L.attributes,B=0,G=N.getAttributes();for(let W in G)if(G[W].location>=0){let tt=O[W];tt===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(tt=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(tt=P.instanceColor));let J={};J.attribute=tt,tt&&tt.data&&(J.data=tt.data),U[W]=J,B++}r.attributes=U,r.attributesNum=B,r.index=I}function v(){let P=r.newAttributes;for(let L=0,N=P.length;L<N;L++)P[L]=0}function f(P){h(P,0)}function h(P,L){let N=r.newAttributes,I=r.enabledAttributes,U=r.attributeDivisors;N[P]=1,I[P]===0&&(n.enableVertexAttribArray(P),I[P]=1),U[P]!==L&&(n.vertexAttribDivisor(P,L),U[P]=L)}function x(){let P=r.newAttributes,L=r.enabledAttributes;for(let N=0,I=L.length;N<I;N++)L[N]!==P[N]&&(n.disableVertexAttribArray(N),L[N]=0)}function _(P,L,N,I,U,O,B){B===!0?n.vertexAttribIPointer(P,L,N,U,O):n.vertexAttribPointer(P,L,N,I,U,O)}function y(P,L,N,I){v();let U=I.attributes,O=N.getAttributes(),B=L.defaultAttributeValues;for(let G in O){let W=O[G];if(W.location>=0){let K=U[G];if(K===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(K=P.instanceColor)),K!==void 0){let tt=K.normalized,J=K.itemSize,it=t.get(K);if(it===void 0)continue;let ct=it.buffer,Et=it.type,Lt=it.bytesPerElement,Y=Et===n.INT||Et===n.UNSIGNED_INT||K.gpuType===Bc;if(K.isInterleavedBufferAttribute){let Z=K.data,dt=Z.stride,Ut=K.offset;if(Z.isInstancedInterleavedBuffer){for(let _t=0;_t<W.locationSize;_t++)h(W.location+_t,Z.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let _t=0;_t<W.locationSize;_t++)f(W.location+_t);n.bindBuffer(n.ARRAY_BUFFER,ct);for(let _t=0;_t<W.locationSize;_t++)_(W.location+_t,J/W.locationSize,Et,tt,dt*Lt,(Ut+J/W.locationSize*_t)*Lt,Y)}else{if(K.isInstancedBufferAttribute){for(let Z=0;Z<W.locationSize;Z++)h(W.location+Z,K.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Z=0;Z<W.locationSize;Z++)f(W.location+Z);n.bindBuffer(n.ARRAY_BUFFER,ct);for(let Z=0;Z<W.locationSize;Z++)_(W.location+Z,J/W.locationSize,Et,tt,J*Lt,J/W.locationSize*Z*Lt,Y)}}else if(B!==void 0){let tt=B[G];if(tt!==void 0)switch(tt.length){case 2:n.vertexAttrib2fv(W.location,tt);break;case 3:n.vertexAttrib3fv(W.location,tt);break;case 4:n.vertexAttrib4fv(W.location,tt);break;default:n.vertexAttrib1fv(W.location,tt)}}}}x()}function b(){E();for(let P in i){let L=i[P];for(let N in L){let I=L[N];for(let U in I){let O=I[U];for(let B in O)u(O[B].object),delete O[B];delete I[U]}}delete i[P]}}function w(P){if(i[P.id]===void 0)return;let L=i[P.id];for(let N in L){let I=L[N];for(let U in I){let O=I[U];for(let B in O)u(O[B].object),delete O[B];delete I[U]}}delete i[P.id]}function S(P){for(let L in i){let N=i[L];for(let I in N){let U=N[I];if(U[P.id]===void 0)continue;let O=U[P.id];for(let B in O)u(O[B].object),delete O[B];delete U[P.id]}}}function M(P){for(let L in i){let N=i[L],I=P.isInstancedMesh===!0?P.id:0,U=N[I];if(U!==void 0){for(let O in U){let B=U[O];for(let G in B)u(B[G].object),delete B[G];delete U[O]}delete N[I],Object.keys(N).length===0&&delete i[L]}}}function E(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:S,initAttributes:v,enableAttribute:f,disableUnusedAttributes:x}}function vy(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let p=0;for(let m=0;m<u;m++)p+=c[m];e.update(p,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function _y(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==Ii&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let M=S===Ge&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==Pi&&S!==Hi&&!M&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Wt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&p===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:f,maxAttributes:h,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:y,maxSamples:b,samples:w}}function yy(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Ki,a=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let m=d.length!==0||p||i!==0||s;return s=p,i=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=u(d,p,0)},this.setState=function(d,p,m){let g=d.clippingPlanes,v=d.clipIntersection,f=d.clipShadows,h=n.get(d);if(!s||g===null||g.length===0||r&&!f)r?u(null):c();else{let x=r?0:i,_=x*4,y=h.clippingState||null;l.value=y,y=u(g,p,_,m);for(let b=0;b!==_;++b)y[b]=e[b];h.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,p,m,g){let v=d!==null?d.length:0,f=null;if(v!==0){if(f=l.value,g!==!0||f===null){let h=m+v*4,x=p.matrixWorldInverse;a.getNormalMatrix(x),(f===null||f.length<h)&&(f=new Float32Array(h));for(let _=0,y=m;_!==v;++_,y+=4)o.copy(d[_]).applyMatrix4(x,a),o.normal.toArray(f,y),f[y+3]=o.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,f}}var eo=4,by=6,My=20,wy=256,Ha=new hn,Q0=new ft,ff=null,pf=0,mf=0,gf=!1,Sy=new T,er=new T,Is=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Sy}=r;ff=this._renderer.getRenderTarget(),pf=this._renderer.getActiveCubeFace(),mf=this._renderer.getActiveMipmapLevel(),gf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=im(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=em(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(ff,pf,mf),this._renderer.xr.enabled=gf,t.scissorTest=!1,to(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Rs||t.mapping===Qs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ff=this._renderer.getRenderTarget(),pf=this._renderer.getActiveCubeFace(),mf=this._renderer.getActiveMipmapLevel(),gf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:fi,minFilter:fi,generateMipmaps:!1,type:Ge,format:Ii,colorSpace:Yo,depthBuffer:!1},s=tm(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tm(t,e,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Ey(r)),this._blurMaterial=Ay(r,t,e),this._ggxMaterial=Ty(r,t,e)}return s}_compileMaterial(t){let e=new Bt(new Zt,t);this._renderer.compile(e,Ha)}_sceneToCubeUV(t,e,i,s,r){let l=new ui(90,1,e,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,p=d.autoClear,m=d.toneMapping;d.getClearColor(Q0),d.toneMapping=Sn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Bt(new Bi,new bn({name:"PMREM.Background",side:ti,depthWrite:!1,depthTest:!1})));let v=this._backgroundBox,f=v.material,h=!1,x=t.background;x?x.isColor&&(f.color.copy(x),t.background=null,h=!0):(f.color.copy(Q0),h=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[_],r.y,r.z)):y===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[_]));let b=this._cubeSize;to(s,y*b,_>2?b:0,b,b),d.setRenderTarget(s),h&&d.render(v,l),d.render(t,l)}d.toneMapping=m,d.autoClear=p,t.background=x}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Rs||t.mapping===Qs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=im()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=em());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;to(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Ha)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=i}_applyGGXFilter(t,e,i){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let l=o.uniforms,c=i/(this._lodMeshes.length-1),u=e/(this._lodMeshes.length-1),d=Math.sqrt(c*c-u*u),p=c*1.25,m=d*p,{_lodMax:g}=this,v=this._sizeLods[i],f=3*v*(i>g-eo?i-g+eo:0),h=4*(this._cubeSize-v);l.envMap.value=t.texture,l.roughness.value=m,l.mipInt.value=g-e,to(r,f,h,3*v,2*v),s.setRenderTarget(r),s.render(a,Ha),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-i,to(t,f,h,3*v,2*v),s.setRenderTarget(t),s.render(a,Ha)}_blur(t,e,i,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,i,o),this._blurPass(r,t,i,i,o)}_blurPass(t,e,i,s,r){let o=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;let c=a.uniforms;c.envMap.value=t.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-i;let u=this._sizeLods[s],d=3*u*(s>this._lodMax-eo?s-this._lodMax+eo:0),p=4*(this._cubeSize-u);to(e,d,p,3*u,2*u),o.setRenderTarget(e),o.render(l,Ha)}};function Ey(n){let t=[],e=[],i=n,s=n-eo+1+by;for(let r=0;r<s;r++){let o=Math.pow(2,i);t.push(o);let a=1/(o-2),l=-a,c=1+a,u=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,p=6,m=3,g=new Float32Array(m*p*d),v=new Float32Array(m*p*d);for(let h=0;h<d;h++){let x=h%3*2/3-1,_=h>2?0:-1,y=[x,_,0,x+2/3,_,0,x+2/3,_+1,0,x,_,0,x+2/3,_+1,0,x,_+1,0];g.set(y,m*p*h);for(let b=0;b<p;b++){let w=u[b*2]*2-1,S=u[b*2+1]*2-1;h===0?er.set(1,S,w):h===1?er.set(-w,1,-S):h===2?er.set(-w,S,1):h===3?er.set(-1,S,-w):h===4?er.set(-w,-1,S):er.set(w,S,-1),er.toArray(v,(h*p+b)*m)}}let f=new Zt;f.setAttribute("position",new te(g,m)),f.setAttribute("outputDirection",new te(v,m)),e.push(new Bt(f,null)),i>eo&&i--}return{lodMeshes:e,sizeLods:t}}function tm(n,t,e){let i=new Re(n,t,e);return i.texture.mapping=La,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function to(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Ty(n,t,e){return new de({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:wy,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ch(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Ay(n,t,e){return new de({name:"SphericalGaussianBlur",defines:{SAMPLES:My,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Ch(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function em(){return new de({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ch(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function im(){return new de({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Ch(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Ah=class extends Re{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ra(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bi(5,5,5),r=new de({name:"CubemapFromEquirect",uniforms:tr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ti,blending:ei});r.uniforms.tEquirect.value=e;let o=new Bt(s,r),a=e.minFilter;return e.minFilter===zn&&(e.minFilter=fi),new Dc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}};function Ry(n){let t=new WeakMap,e=new WeakMap,i=null;function s(p,m=!1){return p==null?null:m?o(p):r(p)}function r(p){if(p&&p.isTexture){let m=p.mapping;if(m===Fc||m===zc)if(t.has(p)){let g=t.get(p).texture;return a(g,p.mapping)}else{let g=p.image;if(g&&g.height>0){let v=new Ah(g.height);return v.fromEquirectangularTexture(n,p),t.set(p,v),p.addEventListener("dispose",c),a(v.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture){let m=p.mapping,g=m===Fc||m===zc,v=m===Rs||m===Qs;if(g||v){let f=e.get(p),h=f!==void 0?f.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==h)return i===null&&(i=new Is(n)),f=g?i.fromEquirectangular(p,f):i.fromCubemap(p,f),f.texture.pmremVersion=p.pmremVersion,e.set(p,f),f.texture;if(f!==void 0)return f.texture;{let x=p.image;return g&&x&&x.height>0||v&&x&&l(x)?(i===null&&(i=new Is(n)),f=g?i.fromEquirectangular(p):i.fromCubemap(p),f.texture.pmremVersion=p.pmremVersion,e.set(p,f),p.addEventListener("dispose",u),f.texture):null}}}return p}function a(p,m){return m===Fc?p.mapping=Rs:m===zc&&(p.mapping=Qs),p}function l(p){let m=0,g=6;for(let v=0;v<g;v++)p[v]!==void 0&&m++;return m===g}function c(p){let m=p.target;m.removeEventListener("dispose",c);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function u(p){let m=p.target;m.removeEventListener("dispose",u);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Cy(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ys("WebGLRenderer: "+i+" extension not supported."),s}}}function Py(n,t,e,i){let s={},r=new WeakMap;function o(d){let p=d.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id];let m=r.get(p);m&&(t.remove(m),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(d,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function l(d){let p=d.attributes;for(let m in p)t.update(p[m],n.ARRAY_BUFFER)}function c(d){let p=[],m=d.index,g=d.attributes.position,v=0;if(g===void 0)return;if(m!==null){let x=m.array;v=m.version;for(let _=0,y=x.length;_<y;_+=3){let b=x[_+0],w=x[_+1],S=x[_+2];p.push(b,w,w,S,S,b)}}else{let x=g.array;v=g.version;for(let _=0,y=x.length/3-1;_<y;_+=3){let b=_+0,w=_+1,S=_+2;p.push(b,w,w,S,S,b)}}let f=new(g.count>=65535?ta:Qo)(p,1);f.version=v;let h=r.get(d);h&&t.remove(h),r.set(d,f)}function u(d){let p=r.get(d);if(p){let m=d.index;m!==null&&p.version<m.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function Iy(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){n.drawElements(i,p,r,d*o),e.update(p,i,1)}function c(d,p,m){m!==0&&(n.drawElementsInstanced(i,p,r,d*o,m),e.update(p,i,m))}function u(d,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,m);let v=0;for(let f=0;f<m;f++)v+=p[f];e.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Ly(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:$t("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Dy(n,t,e){let i=new WeakMap,s=new we;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,p=i.get(a);if(p===void 0||p.count!==d){let E=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",E)};p!==void 0&&p.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],_=0;m===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let y=a.attributes.position.count*_,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*b*4*d),S=new Br(w,y,b,d);S.type=Hi,S.needsUpdate=!0;let M=_*4;for(let R=0;R<d;R++){let P=f[R],L=h[R],N=x[R],I=y*b*4*R;for(let U=0;U<P.count;U++){let O=U*M;m===!0&&(s.fromBufferAttribute(P,U),w[I+O+0]=s.x,w[I+O+1]=s.y,w[I+O+2]=s.z,w[I+O+3]=0),g===!0&&(s.fromBufferAttribute(L,U),w[I+O+4]=s.x,w[I+O+5]=s.y,w[I+O+6]=s.z,w[I+O+7]=0),v===!0&&(s.fromBufferAttribute(N,U),w[I+O+8]=s.x,w[I+O+9]=s.y,w[I+O+10]=s.z,w[I+O+11]=N.itemSize===4?s.w:1)}}p={count:d,texture:S,size:new ot(y,b)},i.set(a,p),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];let g=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function Ny(n,t,e,i,s){let r=new WeakMap;function o(c){let u=s.render.frame,d=c.geometry,p=t.get(c,d);if(r.get(p)!==u&&(t.update(p),r.set(p,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return p}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var Uy={[Ta]:"LINEAR_TONE_MAPPING",[Aa]:"REINHARD_TONE_MAPPING",[Ra]:"CINEON_TONE_MAPPING",[Ca]:"ACES_FILMIC_TONE_MAPPING",[Ia]:"AGX_TONE_MAPPING",[Js]:"NEUTRAL_TONE_MAPPING",[Pa]:"CUSTOM_TONE_MAPPING"};function ky(n,t,e,i,s,r){let o=new Re(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=new Zt;c.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Kt([0,2,0,0,2,0],2));let u=new Yr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Bt(c,u),p=new hn(-1,1,1,-1,0,1),m=null,g=null,v=!1,f,h=null,x=[],_=!1;this.setSize=function(y,b){o.setSize(y,b),a!==null&&a.setSize(y,b),l!==null&&l.setSize(y,b);for(let w=0;w<x.length;w++){let S=x[w];S.setSize&&S.setSize(y,b)}},this.setEffects=function(y){x=y,_=x.length>0&&x[0].isRenderPass===!0;let b=o.width,w=o.height;x.length>0&&a===null&&(a=new Re(b,w,{type:Ge,depthBuffer:!1,stencilBuffer:!1}),l=new Re(b,w,{type:Ge,depthBuffer:!1,stencilBuffer:!1}));for(let S=0;S<x.length;S++){let M=x[S];M.setSize&&M.setSize(b,w)}},this.begin=function(y,b){if(v||y.toneMapping===Sn&&x.length===0)return!1;if(h=b,b!==null){let w=b.width,S=b.height;(o.width!==w||o.height!==S)&&this.setSize(w,S)}return _===!1&&y.setRenderTarget(o),f=y.toneMapping,y.toneMapping=Sn,!0},this.hasRenderPass=function(){return _},this.end=function(y,b){y.toneMapping=f,v=!0;let w=o,S=a;for(let M=0;M<x.length;M++){let E=x[M];E.enabled!==!1&&(E.render(y,S,w,b),E.needsSwap!==!1&&(w=S,S=S===a?l:a))}if(m!==y.outputColorSpace||g!==y.toneMapping){m=y.outputColorSpace,g=y.toneMapping,u.defines={},ae.getTransfer(m)===xe&&(u.defines.SRGB_TRANSFER="");let M=Uy[g];M&&(u.defines[M]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=w.texture,y.setRenderTarget(h),y.render(d,p),h=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),u.dispose()}}var Mm=new ki,_f=new Fn(1,1),wm=new Br,Sm=new cc,Em=new ra,nm=[],sm=[],rm=new Float32Array(16),om=new Float32Array(9),am=new Float32Array(4);function no(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=nm[s];if(r===void 0&&(r=new Float32Array(s),nm[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function pi(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function mi(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ph(n,t){let e=sm[t];e===void 0&&(e=new Int32Array(t),sm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Fy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function zy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pi(e,t))return;n.uniform2fv(this.addr,t),mi(e,t)}}function Oy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pi(e,t))return;n.uniform3fv(this.addr,t),mi(e,t)}}function By(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pi(e,t))return;n.uniform4fv(this.addr,t),mi(e,t)}}function Hy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(pi(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),mi(e,t)}else{if(pi(e,i))return;am.set(i),n.uniformMatrix2fv(this.addr,!1,am),mi(e,i)}}function Vy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(pi(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),mi(e,t)}else{if(pi(e,i))return;om.set(i),n.uniformMatrix3fv(this.addr,!1,om),mi(e,i)}}function Gy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(pi(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),mi(e,t)}else{if(pi(e,i))return;rm.set(i),n.uniformMatrix4fv(this.addr,!1,rm),mi(e,i)}}function Wy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function qy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pi(e,t))return;n.uniform2iv(this.addr,t),mi(e,t)}}function Xy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pi(e,t))return;n.uniform3iv(this.addr,t),mi(e,t)}}function Yy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pi(e,t))return;n.uniform4iv(this.addr,t),mi(e,t)}}function $y(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Zy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pi(e,t))return;n.uniform2uiv(this.addr,t),mi(e,t)}}function jy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pi(e,t))return;n.uniform3uiv(this.addr,t),mi(e,t)}}function Ky(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pi(e,t))return;n.uniform4uiv(this.addr,t),mi(e,t)}}function Jy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(_f.compareFunction=e.isReversedDepthBuffer()?Sh:wh,r=_f):r=Mm,e.setTexture2D(t||r,s)}function Qy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Sm,s)}function tb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Em,s)}function eb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||wm,s)}function ib(n){switch(n){case 5126:return Fy;case 35664:return zy;case 35665:return Oy;case 35666:return By;case 35674:return Hy;case 35675:return Vy;case 35676:return Gy;case 5124:case 35670:return Wy;case 35667:case 35671:return qy;case 35668:case 35672:return Xy;case 35669:case 35673:return Yy;case 5125:return $y;case 36294:return Zy;case 36295:return jy;case 36296:return Ky;case 35678:case 36198:case 36298:case 36306:case 35682:return Jy;case 35679:case 36299:case 36307:return Qy;case 35680:case 36300:case 36308:case 36293:return tb;case 36289:case 36303:case 36311:case 36292:return eb}}function nb(n,t){n.uniform1fv(this.addr,t)}function sb(n,t){let e=no(t,this.size,2);n.uniform2fv(this.addr,e)}function rb(n,t){let e=no(t,this.size,3);n.uniform3fv(this.addr,e)}function ob(n,t){let e=no(t,this.size,4);n.uniform4fv(this.addr,e)}function ab(n,t){let e=no(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function lb(n,t){let e=no(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function cb(n,t){let e=no(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function hb(n,t){n.uniform1iv(this.addr,t)}function ub(n,t){n.uniform2iv(this.addr,t)}function db(n,t){n.uniform3iv(this.addr,t)}function fb(n,t){n.uniform4iv(this.addr,t)}function pb(n,t){n.uniform1uiv(this.addr,t)}function mb(n,t){n.uniform2uiv(this.addr,t)}function gb(n,t){n.uniform3uiv(this.addr,t)}function xb(n,t){n.uniform4uiv(this.addr,t)}function vb(n,t,e){let i=this.cache,s=t.length,r=Ph(e,s);pi(i,r)||(n.uniform1iv(this.addr,r),mi(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=_f:o=Mm;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function _b(n,t,e){let i=this.cache,s=t.length,r=Ph(e,s);pi(i,r)||(n.uniform1iv(this.addr,r),mi(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Sm,r[o])}function yb(n,t,e){let i=this.cache,s=t.length,r=Ph(e,s);pi(i,r)||(n.uniform1iv(this.addr,r),mi(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Em,r[o])}function bb(n,t,e){let i=this.cache,s=t.length,r=Ph(e,s);pi(i,r)||(n.uniform1iv(this.addr,r),mi(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||wm,r[o])}function Mb(n){switch(n){case 5126:return nb;case 35664:return sb;case 35665:return rb;case 35666:return ob;case 35674:return ab;case 35675:return lb;case 35676:return cb;case 5124:case 35670:return hb;case 35667:case 35671:return ub;case 35668:case 35672:return db;case 35669:case 35673:return fb;case 5125:return pb;case 36294:return mb;case 36295:return gb;case 36296:return xb;case 35678:case 36198:case 36298:case 36306:case 35682:return vb;case 35679:case 36299:case 36307:return _b;case 35680:case 36300:case 36308:case 36293:return yb;case 36289:case 36303:case 36311:case 36292:return bb}}var yf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ib(e.type)}},bf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Mb(e.type)}},Mf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},xf=/(\w+)(\])?(\[|\.)?/g;function lm(n,t){n.seq.push(t),n.map[t.id]=t}function wb(n,t,e){let i=n.name,s=i.length;for(xf.lastIndex=0;;){let r=xf.exec(i),o=xf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){lm(e,c===void 0?new yf(a,n,t):new bf(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new Mf(a),lm(e,d)),e=d}}}var io=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);wb(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function cm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Sb=37297,Eb=0;function Tb(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var hm=new Jt;function Ab(n){ae._getMatrix(hm,ae.workingColorSpace,n);let t=`mat3( ${hm.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(n)){case $o:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function um(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Tb(n.getShaderSource(t),a)}else return r}function Rb(n,t){let e=Ab(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var Cb={[Ta]:"Linear",[Aa]:"Reinhard",[Ra]:"Cineon",[Ca]:"ACESFilmic",[Ia]:"AgX",[Js]:"Neutral",[Pa]:"Custom"};function Pb(n,t){let e=Cb[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Th=new T;function Ib(){ae.getLuminanceCoefficients(Th);let n=Th.x.toFixed(4),t=Th.y.toFixed(4),e=Th.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ga).join(`
`)}function Db(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Nb(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ga(n){return n!==""}function dm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function fm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ub=/^[ \t]*#include +<([\w\d./]+)>/gm;function wf(n){return n.replace(Ub,Fb)}var kb=new Map;function Fb(n,t){let e=ee[t];if(e===void 0){let i=kb.get(t);if(i!==void 0)e=ee[i],Wt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return wf(e)}var zb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pm(n){return n.replace(zb,Ob)}function Ob(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mm(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var Bb={[Zs]:"SHADOWMAP_TYPE_PCF",[jr]:"SHADOWMAP_TYPE_VSM"};function Hb(n){return Bb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Vb={[Rs]:"ENVMAP_TYPE_CUBE",[Qs]:"ENVMAP_TYPE_CUBE",[La]:"ENVMAP_TYPE_CUBE_UV"};function Gb(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Vb[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var Wb={[Qs]:"ENVMAP_MODE_REFRACTION"};function qb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Wb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Xb={[kc]:"ENVMAP_BLENDING_MULTIPLY",[D0]:"ENVMAP_BLENDING_MIX",[N0]:"ENVMAP_BLENDING_ADD"};function Yb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Xb[n.combine]||"ENVMAP_BLENDING_NONE"}function $b(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Zb(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Hb(e),c=Gb(e),u=qb(e),d=Yb(e),p=$b(e),m=Lb(e),g=Db(r),v=s.createProgram(),f,h,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ga).join(`
`),f.length>0&&(f+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ga).join(`
`),h.length>0&&(h+=`
`)):(f=[mm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ga).join(`
`),h=[mm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Sn?"#define TONE_MAPPING":"",e.toneMapping!==Sn?ee.tonemapping_pars_fragment:"",e.toneMapping!==Sn?Pb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,Rb("linearToOutputTexel",e.outputColorSpace),Ib(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ga).join(`
`)),o=wf(o),o=dm(o,e),o=fm(o,e),a=wf(a),a=dm(a,e),a=fm(a,e),o=pm(o),a=pm(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,f=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,h=["#define varying in",e.glslVersion===Ba?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ba?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let _=x+f+o,y=x+h+a,b=cm(s,s.VERTEX_SHADER,_),w=cm(s,s.FRAGMENT_SHADER,y);s.attachShader(v,b),s.attachShader(v,w),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function S(P){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(v)||"",N=s.getShaderInfoLog(b)||"",I=s.getShaderInfoLog(w)||"",U=L.trim(),O=N.trim(),B=I.trim(),G=!0,W=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,b,w);else{let K=um(s,b,"vertex"),tt=um(s,w,"fragment");$t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+K+`
`+tt)}else U!==""?Wt("WebGLProgram: Program Info Log:",U):(O===""||B==="")&&(W=!1);W&&(P.diagnostics={runnable:G,programLog:U,vertexShader:{log:O,prefix:f},fragmentShader:{log:B,prefix:h}})}s.deleteShader(b),s.deleteShader(w),M=new io(s,v),E=Nb(s,v)}let M;this.getUniforms=function(){return M===void 0&&S(this),M};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(v,Sb)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Eb++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=w,this}var jb=0,Sf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ef(t),e.set(t,i)),i}},Ef=class{constructor(t){this.id=jb++,this.code=t,this.usedTimes=0}};function Kb(n){return n===Ps||n===za||n===Oa}function Jb(n,t,e,i,s,r){let o=new Hr,a=new Sf,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,p=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return l.add(M),M===0?"uv":`uv${M}`}function v(M,E,R,P,L,N){let I=P.fog,U=L.geometry,O=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?P.environment:null,B=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,G=t.get(M.envMap||O,B),W=G&&G.mapping===La?G.image.height:null,K=m[M.type];M.precision!==null&&(p=i.getMaxPrecision(M.precision),p!==M.precision&&Wt("WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let tt=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,J=tt!==void 0?tt.length:0,it=0;U.morphAttributes.position!==void 0&&(it=1),U.morphAttributes.normal!==void 0&&(it=2),U.morphAttributes.color!==void 0&&(it=3);let ct,Et,Lt,Y;if(K){let Ie=Hn[K];ct=Ie.vertexShader,Et=Ie.fragmentShader}else{ct=M.vertexShader,Et=M.fragmentShader;let Ie=a.getVertexShaderStage(M),ye=a.getFragmentShaderStage(M);a.update(M,Ie,ye),Lt=Ie.id,Y=ye.id}let Z=n.getRenderTarget(),dt=n.state.buffers.depth.getReversed(),Ut=L.isInstancedMesh===!0,_t=L.isBatchedMesh===!0,H=!!M.map,Mt=!!M.matcap,gt=!!G,Ht=!!M.aoMap,Xt=!!M.lightMap,Yt=!!M.bumpMap&&M.wireframe===!1,ue=!!M.normalMap,ne=!!M.displacementMap,ve=!!M.emissiveMap,_e=!!M.metalnessMap,Be=!!M.roughnessMap,F=M.anisotropy>0,ni=M.clearcoat>0,me=M.dispersion>0,D=M.retroreflectivity>0,A=M.iridescence>0,V=M.sheen>0,$=M.transmission>0,Q=F&&!!M.anisotropyMap,ht=ni&&!!M.clearcoatMap,vt=ni&&!!M.clearcoatNormalMap,et=ni&&!!M.clearcoatRoughnessMap,st=A&&!!M.iridescenceMap,yt=A&&!!M.iridescenceThicknessMap,Ft=V&&!!M.sheenColorMap,xt=V&&!!M.sheenRoughnessMap,pt=!!M.specularMap,It=!!M.specularColorMap,Ot=!!M.specularIntensityMap,jt=$&&!!M.transmissionMap,z=$&&!!M.thicknessMap,wt=!!M.gradientMap,nt=!!M.alphaMap,St=M.alphaTest>0,Rt=!!M.alphaHash,at=!!M.extensions,Vt=Sn;M.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Vt=n.toneMapping);let kt={shaderID:K,shaderType:M.type,shaderName:M.name,vertexShader:ct,fragmentShader:Et,defines:M.defines,customVertexShaderID:Lt,customFragmentShaderID:Y,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:_t,batchingColor:_t&&L._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&L.instanceColor!==null,instancingMorph:Ut&&L.morphTexture!==null,outputColorSpace:Z===null?n.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:ae.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:H,matcap:Mt,envMap:gt,envMapMode:gt&&G.mapping,envMapCubeUVHeight:W,aoMap:Ht,lightMap:Xt,bumpMap:Yt,normalMap:ue,displacementMap:ne,emissiveMap:ve,normalMapObjectSpace:ue&&M.normalMapType===F0,normalMapTangentSpace:ue&&M.normalMapType===Jr,packedNormalMap:ue&&M.normalMapType===Jr&&Kb(M.normalMap.format),metalnessMap:_e,roughnessMap:Be,anisotropy:F,anisotropyMap:Q,clearcoat:ni,clearcoatMap:ht,clearcoatNormalMap:vt,clearcoatRoughnessMap:et,dispersion:me,retroreflection:D,iridescence:A,iridescenceMap:st,iridescenceThicknessMap:yt,sheen:V,sheenColorMap:Ft,sheenRoughnessMap:xt,specularMap:pt,specularColorMap:It,specularIntensityMap:Ot,transmission:$,transmissionMap:jt,thicknessMap:z,gradientMap:wt,opaque:M.transparent===!1&&M.blending===As&&M.alphaToCoverage===!1,alphaMap:nt,alphaTest:St,alphaHash:Rt,combine:M.combine,mapUv:H&&g(M.map.channel),aoMapUv:Ht&&g(M.aoMap.channel),lightMapUv:Xt&&g(M.lightMap.channel),bumpMapUv:Yt&&g(M.bumpMap.channel),normalMapUv:ue&&g(M.normalMap.channel),displacementMapUv:ne&&g(M.displacementMap.channel),emissiveMapUv:ve&&g(M.emissiveMap.channel),metalnessMapUv:_e&&g(M.metalnessMap.channel),roughnessMapUv:Be&&g(M.roughnessMap.channel),anisotropyMapUv:Q&&g(M.anisotropyMap.channel),clearcoatMapUv:ht&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:vt&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:st&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:xt&&g(M.sheenRoughnessMap.channel),specularMapUv:pt&&g(M.specularMap.channel),specularColorMapUv:It&&g(M.specularColorMap.channel),specularIntensityMapUv:Ot&&g(M.specularIntensityMap.channel),transmissionMapUv:jt&&g(M.transmissionMap.channel),thicknessMapUv:z&&g(M.thicknessMap.channel),alphaMapUv:nt&&g(M.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ue||F),vertexNormals:!!U.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!U.attributes.uv&&(H||nt),fog:!!I,useFog:M.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||U.attributes.normal===void 0&&ue===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:dt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:it,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:N.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Vt,decodeVideoTexture:H&&M.map.isVideoTexture===!0&&ae.getTransfer(M.map.colorSpace)===xe,decodeVideoTextureEmissive:ve&&M.emissiveMap.isVideoTexture===!0&&ae.getTransfer(M.emissiveMap.colorSpace)===xe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===We,flipSided:M.side===ti,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:at&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&M.extensions.multiDraw===!0||_t)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function f(M){let E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(let R in M.defines)E.push(R),E.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(h(E,M),x(E,M),E.push(n.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function h(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapCubeUVHeight),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.morphAttributeCount),M.push(E.numSunLights),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numSunLightShadows),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function x(M,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function _(M){let E=m[M.type],R;if(E){let P=Hn[E];R=ai.clone(P.uniforms)}else R=M.uniforms;return R}function y(M,E){let R=u.get(E);return R!==void 0?++R.usedTimes:(R=new Zb(n,E,M,s),c.push(R),u.set(E,R)),R}function b(M){if(--M.usedTimes===0){let E=c.indexOf(M);c[E]=c[c.length-1],c.pop(),u.delete(M.cacheKey),M.destroy()}}function w(M){a.remove(M)}function S(){a.dispose()}return{getParameters:v,getProgramCacheKey:f,getUniforms:_,acquireProgram:y,releaseProgram:b,releaseShaderCache:w,programs:c,dispose:S}}function Qb(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function tM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function gm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function xm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(p){let m=0;return p.isInstancedMesh&&(m+=2),p.isSkinnedMesh&&(m+=1),m}function a(p,m,g,v,f,h){let x=n[t];return x===void 0?(x={id:p.id,object:p,geometry:m,material:g,materialVariant:o(p),groupOrder:v,renderOrder:p.renderOrder,z:f,group:h},n[t]=x):(x.id=p.id,x.object=p,x.geometry=m,x.material=g,x.materialVariant=o(p),x.groupOrder=v,x.renderOrder=p.renderOrder,x.z=f,x.group=h),t++,x}function l(p,m,g,v,f,h,x){x.reversedDepth===!0&&(f=-f);let _=a(p,m,g,v,f,h);g.transmission>0?i.push(_):g.transparent===!0?s.push(_):e.push(_)}function c(p,m,g,v,f,h){let x=a(p,m,g,v,f,h);g.transmission>0?i.unshift(x):g.transparent===!0?s.unshift(x):e.unshift(x)}function u(p,m){e.length>1&&e.sort(p||tM),i.length>1&&i.sort(m||gm),s.length>1&&s.sort(m||gm)}function d(){for(let p=t,m=n.length;p<m;p++){let g=n[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function eM(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new xm,n.set(i,[o])):s>=r.length?(o=new xm,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function iM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new T,color:new ft};break;case"SpotLight":e={position:new T,direction:new T,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new T,color:new ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new T,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":e={color:new ft,position:new T,halfWidth:new T,halfHeight:new T};break}return n[t.id]=e,e}}}function nM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var sM=0;function rM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function oM(n){let t=new iM,e=nM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new T);let s=new T,r=new lt,o=new lt;function a(c){let u=0,d=0,p=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let m=0,g=0,v=0,f=0,h=0,x=0,_=0,y=0,b=0,w=0,S=0,M=0,E=0,R=0;c.sort(rM);for(let L=0,N=c.length;L<N;L++){let I=c[L],U=I.color,O=I.intensity,B=I.distance,G=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ps?G=I.shadow.map.texture:G=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=U.r*O,d+=U.g*O,p+=U.b*O;else if(I.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(I.sh.coefficients[W],O);R++}else if(I.isSunLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let K=I.shadow,tt=e.get(I);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[g]=tt,i.sunShadowMap[g]=G;let J=K.getViewportCount();for(let it=0;it<J;it++)i.sunShadowMatrix[v+it]=K.getMatrix(it),i.sunShadowCascade[v+it]=K._cascadeData[it];v+=J,g++}i.sun[m]=W,m++}else if(I.isDirectionalLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let K=I.shadow,tt=e.get(I);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,i.directionalShadow[f]=tt,i.directionalShadowMap[f]=G,i.directionalShadowMatrix[f]=I.shadow.matrix,b++}i.directional[f]=W,f++}else if(I.isSpotLight){let W=t.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(U).multiplyScalar(O),W.distance=B,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,i.spot[x]=W;let K=I.shadow;if(I.map&&(i.spotLightMap[M]=I.map,M++,K.updateMatrices(I),I.castShadow&&E++),i.spotLightMatrix[x]=K.matrix,I.castShadow){let tt=e.get(I);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,i.spotShadow[x]=tt,i.spotShadowMap[x]=G,S++}x++}else if(I.isRectAreaLight){let W=t.get(I);W.color.copy(U).multiplyScalar(O),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),i.rectArea[_]=W,_++}else if(I.isPointLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){let K=I.shadow,tt=e.get(I);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,tt.shadowCameraNear=K.camera.near,tt.shadowCameraFar=K.camera.far,i.pointShadow[h]=tt,i.pointShadowMap[h]=G,i.pointShadowMatrix[h]=I.shadow.matrix,w++}i.point[h]=W,h++}else if(I.isHemisphereLight){let W=t.get(I);W.skyColor.copy(I.color).multiplyScalar(O),W.groundColor.copy(I.groundColor).multiplyScalar(O),i.hemi[y]=W,y++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=p;let P=i.hash;(P.sunLength!==m||P.directionalLength!==f||P.pointLength!==h||P.spotLength!==x||P.rectAreaLength!==_||P.hemiLength!==y||P.numSunShadows!==g||P.numDirectionalShadows!==b||P.numPointShadows!==w||P.numSpotShadows!==S||P.numSpotMaps!==M||P.numLightProbes!==R)&&(i.sun.length=m,i.directional.length=f,i.spot.length=x,i.rectArea.length=_,i.point.length=h,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=S,i.spotShadowMap.length=S,i.spotLightMatrix.length=S+M-E,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=R,P.sunLength=m,P.directionalLength=f,P.pointLength=h,P.spotLength=x,P.rectAreaLength=_,P.hemiLength=y,P.numSunShadows=g,P.numDirectionalShadows=b,P.numPointShadows=w,P.numSpotShadows=S,P.numSpotMaps=M,P.numLightProbes=R,i.version=sM++)}function l(c,u){let d=0,p=0,m=0,g=0,v=0,f=0,h=u.matrixWorldInverse;for(let x=0,_=c.length;x<_;x++){let y=c[x];if(y.isSunLight){let b=i.sun[d];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(h),d++}else if(y.isDirectionalLight){let b=i.directional[p];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(h),p++}else if(y.isSpotLight){let b=i.spot[g];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(h),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(h),g++}else if(y.isRectAreaLight){let b=i.rectArea[v];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(h),o.identity(),r.copy(y.matrixWorld),r.premultiply(h),o.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){let b=i.point[m];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(h),m++}else if(y.isHemisphereLight){let b=i.hemi[f];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(h),f++}}}return{setup:a,setupView:l,state:i}}function vm(n){let t=new oM(n),e=[],i=[],s=[];function r(p){d.camera=p,e.length=0,i.length=0,s.length=0}function o(p){e.push(p)}function a(p){i.push(p)}function l(p){s.push(p)}function c(){t.setup(e)}function u(p){t.setupView(e,p)}let d={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:u,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function aM(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new vm(n),t.set(s,[a])):r>=o.length?(a=new vm(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var lM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cM=`uniform sampler2D shadow_pass;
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
}`,hM=[new T(1,0,0),new T(-1,0,0),new T(0,1,0),new T(0,-1,0),new T(0,0,1),new T(0,0,-1)],uM=[new T(0,-1,0),new T(0,-1,0),new T(0,0,1),new T(0,0,-1),new T(0,-1,0),new T(0,-1,0)],_m=new lt,Va=new T,vf=new T;function dM(n,t,e){let i=new qr,s=new ot,r=new ot,o=new we,a=new $r,l=new Mc,c={},u=e.maxTextureSize,d={[Ts]:ti,[ti]:Ts,[We]:We},p=new de({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:lM,fragmentShader:cM}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let g=new Zt;g.setAttribute("position",new te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Bt(g,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zs;let h=this.type;this.render=function(w,S,M){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;this.type===v0&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zs);let E=n.getRenderTarget(),R=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),L=n.state;L.setBlending(ei),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let N=h!==this.type;N&&S.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(U=>U.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,U=w.length;I<U;I++){let O=w[I],B=O.shadow;if(B===void 0){Wt("WebGLShadowMap:",O,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let G=B.getFrameExtents();s.multiply(G),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/G.x),s.x=r.x*G.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/G.y),s.y=r.y*G.y,B.mapSize.y=r.y));let W=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=W,B.map===null||N===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===jr){if(O.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Re(s.x,s.y,{format:Ps,type:Ge,minFilter:fi,magFilter:fi,generateMipmaps:!1}),B.map.texture.name=O.name+".shadowMap",B.map.depthTexture=new Fn(s.x,s.y,Hi),B.map.depthTexture.name=O.name+".shadowMapDepth",B.map.depthTexture.format=kn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=He,B.map.depthTexture.magFilter=He}else O.isPointLight?(B.map=new Ah(s.x),B.map.depthTexture=new pc(s.x,En)):(B.map=new Re(s.x,s.y),B.map.depthTexture=new Fn(s.x,s.y,En)),B.map.depthTexture.name=O.name+".shadowMap",B.map.depthTexture.format=kn,this.type===Zs?(B.map.depthTexture.compareFunction=W?Sh:wh,B.map.depthTexture.minFilter=fi,B.map.depthTexture.magFilter=fi):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=He,B.map.depthTexture.magFilter=He);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let K=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();O.isPointLight!==!0&&B.updateMatrices(O,M);for(let tt=0;tt<K;tt++){let J=B.getCamera(tt);if(O.isPointLight){let it=B.camera,ct=B.matrix,Et=O.distance||it.far;Et!==it.far&&(it.far=Et,it.updateProjectionMatrix()),Va.setFromMatrixPosition(O.matrixWorld),it.position.copy(Va),vf.copy(it.position),vf.add(hM[tt]),it.up.copy(uM[tt]),it.lookAt(vf),it.updateMatrixWorld(),ct.makeTranslation(-Va.x,-Va.y,-Va.z),_m.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),B._frustum.setFromProjectionMatrix(_m,it.coordinateSystem,it.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,tt),n.clear();else{tt===0&&(n.setRenderTarget(B.map),n.clear());let it=B.getViewport(tt);o.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),L.viewport(o)}i=B.getFrustum(tt),y(S,M,J,O,this.type)}B.isPointLightShadow!==!0&&this.type===jr&&x(B,M),B.needsUpdate=!1}h=this.type,f.needsUpdate=!1,n.setRenderTarget(E,R,P)};function x(w,S){let M=t.update(v);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null?w.mapPass=new Re(s.x,s.y,{format:Ps,type:Ge}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),p.uniforms.shadow_pass.value=w.map.depthTexture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(S,null,M,p,v,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value.set(w.map.width,w.map.height),m.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(S,null,M,m,v,null)}function _(w,S,M,E){let R=null,P=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)R=P;else if(R=M.isPointLight===!0?l:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let L=R.uuid,N=S.uuid,I=c[L];I===void 0&&(I={},c[L]=I);let U=I[N];U===void 0&&(U=R.clone(),I[N]=U,S.addEventListener("dispose",b)),R=U}if(R.visible=S.visible,R.wireframe=S.wireframe,E===jr?R.side=S.shadowSide!==null?S.shadowSide:S.side:R.side=S.shadowSide!==null?S.shadowSide:d[S.side],R.alphaMap=S.alphaMap,R.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,R.map=S.map,R.clipShadows=S.clipShadows,R.clippingPlanes=S.clippingPlanes,R.clipIntersection=S.clipIntersection,R.displacementMap=S.displacementMap,R.displacementScale=S.displacementScale,R.displacementBias=S.displacementBias,R.wireframeLinewidth=S.wireframeLinewidth,R.linewidth=S.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let L=n.properties.get(R);L.light=M}return R}function y(w,S,M,E,R){if(w.visible===!1)return;if(w.layers.test(S.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&R===jr)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let N=t.update(w),I=w.material;if(Array.isArray(I)){let U=N.groups;for(let O=0,B=U.length;O<B;O++){let G=U[O],W=I[G.materialIndex];if(W&&W.visible){let K=_(w,W,E,R);w.onBeforeShadow(n,w,S,M,N,K,G),n.renderBufferDirect(M,null,N,K,w,G),w.onAfterShadow(n,w,S,M,N,K,G)}}}else if(I.visible){let U=_(w,I,E,R);w.onBeforeShadow(n,w,S,M,N,U,null),n.renderBufferDirect(M,null,N,U,w,null),w.onAfterShadow(n,w,S,M,N,U,null)}}let L=w.children;for(let N=0,I=L.length;N<I;N++)y(L[N],S,M,E,R)}function b(w){w.target.removeEventListener("dispose",b);for(let M in c){let E=c[M],R=w.target.uuid;R in E&&(E[R].dispose(),delete E[R])}}}function fM(n,t){function e(){let z=!1,wt=new we,nt=null,St=new we(0,0,0,0);return{setMask:function(Rt){nt!==Rt&&!z&&(n.colorMask(Rt,Rt,Rt,Rt),nt=Rt)},setLocked:function(Rt){z=Rt},setClear:function(Rt,at,Vt,kt,Ie){Ie===!0&&(Rt*=kt,at*=kt,Vt*=kt),wt.set(Rt,at,Vt,kt),St.equals(wt)===!1&&(n.clearColor(Rt,at,Vt,kt),St.copy(wt))},reset:function(){z=!1,nt=null,St.set(-1,0,0,0)}}}function i(){let z=!1,wt=!1,nt=null,St=null,Rt=null;return{setReversed:function(at){if(wt!==at){let Vt=t.get("EXT_clip_control");at?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),wt=at;let kt=Rt;Rt=null,this.setClear(kt)}},getReversed:function(){return wt},setTest:function(at){at?Z(n.DEPTH_TEST):dt(n.DEPTH_TEST)},setMask:function(at){nt!==at&&!z&&(n.depthMask(at),nt=at)},setFunc:function(at){if(wt&&(at=$0[at]),St!==at){switch(at){case Jl:n.depthFunc(n.NEVER);break;case Ql:n.depthFunc(n.ALWAYS);break;case tc:n.depthFunc(n.LESS);break;case Ur:n.depthFunc(n.LEQUAL);break;case ec:n.depthFunc(n.EQUAL);break;case ic:n.depthFunc(n.GEQUAL);break;case nc:n.depthFunc(n.GREATER);break;case sc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}St=at}},setLocked:function(at){z=at},setClear:function(at){Rt!==at&&(Rt=at,wt&&(at=1-at),n.clearDepth(at))},reset:function(){z=!1,nt=null,St=null,Rt=null,wt=!1}}}function s(){let z=!1,wt=null,nt=null,St=null,Rt=null,at=null,Vt=null,kt=null,Ie=null;return{setTest:function(ye){z||(ye?Z(n.STENCIL_TEST):dt(n.STENCIL_TEST))},setMask:function(ye){wt!==ye&&!z&&(n.stencilMask(ye),wt=ye)},setFunc:function(ye,fn,Ln){(nt!==ye||St!==fn||Rt!==Ln)&&(n.stencilFunc(ye,fn,Ln),nt=ye,St=fn,Rt=Ln)},setOp:function(ye,fn,Ln){(at!==ye||Vt!==fn||kt!==Ln)&&(n.stencilOp(ye,fn,Ln),at=ye,Vt=fn,kt=Ln)},setLocked:function(ye){z=ye},setClear:function(ye){Ie!==ye&&(n.clearStencil(ye),Ie=ye)},reset:function(){z=!1,wt=null,nt=null,St=null,Rt=null,at=null,Vt=null,kt=null,Ie=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,u={},d={},p={},m=new WeakMap,g=[],v=null,f=!1,h=null,x=null,_=null,y=null,b=null,w=null,S=null,M=new ft(0,0,0),E=0,R=!1,P=null,L=null,N=null,I=null,U=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,G=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=G>=1):W.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=G>=2);let K=null,tt={},J=n.getParameter(n.SCISSOR_BOX),it=n.getParameter(n.VIEWPORT),ct=new we().fromArray(J),Et=new we().fromArray(it);function Lt(z,wt,nt,St){let Rt=new Uint8Array(4),at=n.createTexture();n.bindTexture(z,at),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Vt=0;Vt<nt;Vt++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(wt,0,n.RGBA,1,1,St,0,n.RGBA,n.UNSIGNED_BYTE,Rt):n.texImage2D(wt+Vt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Rt);return at}let Y={};Y[n.TEXTURE_2D]=Lt(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=Lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=Lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=Lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(n.DEPTH_TEST),o.setFunc(Ur),Yt(!1),ue(Yd),Z(n.CULL_FACE),Ht(ei);function Z(z){u[z]!==!0&&(n.enable(z),u[z]=!0)}function dt(z){u[z]!==!1&&(n.disable(z),u[z]=!1)}function Ut(z,wt){return p[z]!==wt?(n.bindFramebuffer(z,wt),p[z]=wt,z===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=wt),z===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=wt),!0):!1}function _t(z,wt){let nt=g,St=!1;if(z){nt=m.get(wt),nt===void 0&&(nt=[],m.set(wt,nt));let Rt=z.textures;if(nt.length!==Rt.length||nt[0]!==n.COLOR_ATTACHMENT0){for(let at=0,Vt=Rt.length;at<Vt;at++)nt[at]=n.COLOR_ATTACHMENT0+at;nt.length=Rt.length,St=!0}}else nt[0]!==n.BACK&&(nt[0]=n.BACK,St=!0);St&&n.drawBuffers(nt)}function H(z){return v!==z?(n.useProgram(z),v=z,!0):!1}let Mt={[un]:n.FUNC_ADD,[_0]:n.FUNC_SUBTRACT,[y0]:n.FUNC_REVERSE_SUBTRACT};Mt[b0]=n.MIN,Mt[M0]=n.MAX;let gt={[Ks]:n.ZERO,[w0]:n.ONE,[S0]:n.SRC_COLOR,[jd]:n.SRC_ALPHA,[R0]:n.SRC_ALPHA_SATURATE,[Ea]:n.DST_COLOR,[Sa]:n.DST_ALPHA,[E0]:n.ONE_MINUS_SRC_COLOR,[Kd]:n.ONE_MINUS_SRC_ALPHA,[A0]:n.ONE_MINUS_DST_COLOR,[T0]:n.ONE_MINUS_DST_ALPHA,[C0]:n.CONSTANT_COLOR,[P0]:n.ONE_MINUS_CONSTANT_COLOR,[I0]:n.CONSTANT_ALPHA,[L0]:n.ONE_MINUS_CONSTANT_ALPHA};function Ht(z,wt,nt,St,Rt,at,Vt,kt,Ie,ye){if(z===ei){f===!0&&(dt(n.BLEND),f=!1);return}if(f===!1&&(Z(n.BLEND),f=!0),z!==Uc){if(z!==h||ye!==R){if((x!==un||b!==un)&&(n.blendEquation(n.FUNC_ADD),x=un,b=un),ye)switch(z){case As:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case js:n.blendFunc(n.ONE,n.ONE);break;case $d:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:$t("WebGLState: Invalid blending: ",z);break}else switch(z){case As:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case js:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case $d:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zd:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",z);break}_=null,y=null,w=null,S=null,M.set(0,0,0),E=0,h=z,R=ye}return}Rt=Rt||wt,at=at||nt,Vt=Vt||St,(wt!==x||Rt!==b)&&(n.blendEquationSeparate(Mt[wt],Mt[Rt]),x=wt,b=Rt),(nt!==_||St!==y||at!==w||Vt!==S)&&(n.blendFuncSeparate(gt[nt],gt[St],gt[at],gt[Vt]),_=nt,y=St,w=at,S=Vt),(kt.equals(M)===!1||Ie!==E)&&(n.blendColor(kt.r,kt.g,kt.b,Ie),M.copy(kt),E=Ie),h=z,R=!1}function Xt(z,wt){z.side===We?dt(n.CULL_FACE):Z(n.CULL_FACE);let nt=z.side===ti;wt&&(nt=!nt),Yt(nt),z.blending===As&&z.transparent===!1?Ht(ei):Ht(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let St=z.stencilWrite;a.setTest(St),St&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ve(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Z(n.SAMPLE_ALPHA_TO_COVERAGE):dt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(z){P!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),P=z)}function ue(z){z!==g0?(Z(n.CULL_FACE),z!==L&&(z===Yd?n.cullFace(n.BACK):z===x0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):dt(n.CULL_FACE),L=z}function ne(z){z!==N&&(B&&n.lineWidth(z),N=z)}function ve(z,wt,nt){z?(Z(n.POLYGON_OFFSET_FILL),(I!==wt||U!==nt)&&(I=wt,U=nt,o.getReversed()&&(wt=-wt),n.polygonOffset(wt,nt))):dt(n.POLYGON_OFFSET_FILL)}function _e(z){z?Z(n.SCISSOR_TEST):dt(n.SCISSOR_TEST)}function Be(z){z===void 0&&(z=n.TEXTURE0+O-1),K!==z&&(n.activeTexture(z),K=z)}function F(z,wt,nt){nt===void 0&&(K===null?nt=n.TEXTURE0+O-1:nt=K);let St=tt[nt];St===void 0&&(St={type:void 0,texture:void 0},tt[nt]=St),(St.type!==z||St.texture!==wt)&&(K!==nt&&(n.activeTexture(nt),K=nt),n.bindTexture(z,wt||Y[z]),St.type=z,St.texture=wt)}function ni(){let z=tt[K];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function me(){try{n.compressedTexImage2D(...arguments)}catch(z){$t("WebGLState:",z)}}function D(){try{n.compressedTexImage3D(...arguments)}catch(z){$t("WebGLState:",z)}}function A(){try{n.texSubImage2D(...arguments)}catch(z){$t("WebGLState:",z)}}function V(){try{n.texSubImage3D(...arguments)}catch(z){$t("WebGLState:",z)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(z){$t("WebGLState:",z)}}function Q(){try{n.compressedTexSubImage3D(...arguments)}catch(z){$t("WebGLState:",z)}}function ht(){try{n.texStorage2D(...arguments)}catch(z){$t("WebGLState:",z)}}function vt(){try{n.texStorage3D(...arguments)}catch(z){$t("WebGLState:",z)}}function et(){try{n.texImage2D(...arguments)}catch(z){$t("WebGLState:",z)}}function st(){try{n.texImage3D(...arguments)}catch(z){$t("WebGLState:",z)}}function yt(z){return d[z]!==void 0?d[z]:n.getParameter(z)}function Ft(z,wt){d[z]!==wt&&(n.pixelStorei(z,wt),d[z]=wt)}function xt(z){ct.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),ct.copy(z))}function pt(z){Et.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),Et.copy(z))}function It(z,wt){let nt=c.get(wt);nt===void 0&&(nt=new WeakMap,c.set(wt,nt));let St=nt.get(z);St===void 0&&(St=n.getUniformBlockIndex(wt,z.name),nt.set(z,St))}function Ot(z,wt){let St=c.get(wt).get(z);l.get(wt)!==St&&(n.uniformBlockBinding(wt,St,z.__bindingPointIndex),l.set(wt,St))}function jt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},K=null,tt={},p={},m=new WeakMap,g=[],v=null,f=!1,h=null,x=null,_=null,y=null,b=null,w=null,S=null,M=new ft(0,0,0),E=0,R=!1,P=null,L=null,N=null,I=null,U=null,ct.set(0,0,n.canvas.width,n.canvas.height),Et.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Z,disable:dt,bindFramebuffer:Ut,drawBuffers:_t,useProgram:H,setBlending:Ht,setMaterial:Xt,setFlipSided:Yt,setCullFace:ue,setLineWidth:ne,setPolygonOffset:ve,setScissorTest:_e,activeTexture:Be,bindTexture:F,unbindTexture:ni,compressedTexImage2D:me,compressedTexImage3D:D,texImage2D:et,texImage3D:st,pixelStorei:Ft,getParameter:yt,updateUBOMapping:It,uniformBlockBinding:Ot,texStorage2D:ht,texStorage3D:vt,texSubImage2D:A,texSubImage3D:V,compressedTexSubImage2D:$,compressedTexSubImage3D:Q,scissor:xt,viewport:pt,reset:jt}}function pM(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,u=new WeakMap,d=new Set,p,m=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(D,A){return g?new OffscreenCanvas(D,A):Zo("canvas")}function f(D,A,V){let $=1,Q=me(D);if((Q.width>V||Q.height>V)&&($=V/Math.max(Q.width,Q.height)),$<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ht=Math.floor($*Q.width),vt=Math.floor($*Q.height);p===void 0&&(p=v(ht,vt));let et=A?v(ht,vt):p;return et.width=ht,et.height=vt,et.getContext("2d").drawImage(D,0,0,ht,vt),Wt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ht+"x"+vt+")."),et}else return"data"in D&&Wt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),D;return D}function h(D){return D.generateMipmaps}function x(D){n.generateMipmap(D)}function _(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(D,A,V,$,Q,ht=!1){if(D!==null){if(n[D]!==void 0)return n[D];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let vt;$&&(vt=t.get("EXT_texture_norm16"),vt||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=A;if(A===n.RED&&(V===n.FLOAT&&(et=n.R32F),V===n.HALF_FLOAT&&(et=n.R16F),V===n.UNSIGNED_BYTE&&(et=n.R8),V===n.UNSIGNED_SHORT&&vt&&(et=vt.R16_EXT),V===n.SHORT&&vt&&(et=vt.R16_SNORM_EXT)),A===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(et=n.R8UI),V===n.UNSIGNED_SHORT&&(et=n.R16UI),V===n.UNSIGNED_INT&&(et=n.R32UI),V===n.BYTE&&(et=n.R8I),V===n.SHORT&&(et=n.R16I),V===n.INT&&(et=n.R32I)),A===n.RG&&(V===n.FLOAT&&(et=n.RG32F),V===n.HALF_FLOAT&&(et=n.RG16F),V===n.UNSIGNED_BYTE&&(et=n.RG8),V===n.UNSIGNED_SHORT&&vt&&(et=vt.RG16_EXT),V===n.SHORT&&vt&&(et=vt.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(et=n.RG8UI),V===n.UNSIGNED_SHORT&&(et=n.RG16UI),V===n.UNSIGNED_INT&&(et=n.RG32UI),V===n.BYTE&&(et=n.RG8I),V===n.SHORT&&(et=n.RG16I),V===n.INT&&(et=n.RG32I)),A===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(et=n.RGB8UI),V===n.UNSIGNED_SHORT&&(et=n.RGB16UI),V===n.UNSIGNED_INT&&(et=n.RGB32UI),V===n.BYTE&&(et=n.RGB8I),V===n.SHORT&&(et=n.RGB16I),V===n.INT&&(et=n.RGB32I)),A===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(et=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(et=n.RGBA16UI),V===n.UNSIGNED_INT&&(et=n.RGBA32UI),V===n.BYTE&&(et=n.RGBA8I),V===n.SHORT&&(et=n.RGBA16I),V===n.INT&&(et=n.RGBA32I)),A===n.RGB&&(V===n.UNSIGNED_SHORT&&vt&&(et=vt.RGB16_EXT),V===n.SHORT&&vt&&(et=vt.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(et=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(et=n.R11F_G11F_B10F)),A===n.RGBA){let st=ht?$o:ae.getTransfer(Q);V===n.FLOAT&&(et=n.RGBA32F),V===n.HALF_FLOAT&&(et=n.RGBA16F),V===n.UNSIGNED_BYTE&&(et=st===xe?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&vt&&(et=vt.RGBA16_EXT),V===n.SHORT&&vt&&(et=vt.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(et=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(et=n.RGB5_A1)}return(et===n.R16F||et===n.R32F||et===n.RG16F||et===n.RG32F||et===n.RGBA16F||et===n.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function b(D,A){let V;return D?A===null||A===En||A===Cs?V=n.DEPTH24_STENCIL8:A===Hi?V=n.DEPTH32F_STENCIL8:A===Kr&&(V=n.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===En||A===Cs?V=n.DEPTH_COMPONENT24:A===Hi?V=n.DEPTH_COMPONENT32F:A===Kr&&(V=n.DEPTH_COMPONENT16),V}function w(D,A){return h(D)===!0||D.isFramebufferTexture&&D.minFilter!==He&&D.minFilter!==fi?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function S(D){let A=D.target;A.removeEventListener("dispose",S),E(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&d.delete(A)}function M(D){let A=D.target;A.removeEventListener("dispose",M),P(A)}function E(D){let A=i.get(D);if(A.__webglInit===void 0)return;let V=D.source,$=m.get(V);if($){let Q=$[A.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&R(D),Object.keys($).length===0&&m.delete(V)}i.remove(D)}function R(D){let A=i.get(D);n.deleteTexture(A.__webglTexture);let V=D.source,$=m.get(V);delete $[A.__cacheKey],o.memory.textures--}function P(D){let A=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(A.__webglFramebuffer[$]))for(let Q=0;Q<A.__webglFramebuffer[$].length;Q++)n.deleteFramebuffer(A.__webglFramebuffer[$][Q]);else n.deleteFramebuffer(A.__webglFramebuffer[$]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[$])}else{if(Array.isArray(A.__webglFramebuffer))for(let $=0;$<A.__webglFramebuffer.length;$++)n.deleteFramebuffer(A.__webglFramebuffer[$]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let $=0;$<A.__webglColorRenderbuffer.length;$++)A.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[$]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let V=D.textures;for(let $=0,Q=V.length;$<Q;$++){let ht=i.get(V[$]);ht.__webglTexture&&(n.deleteTexture(ht.__webglTexture),o.memory.textures--),i.remove(V[$])}i.remove(D)}let L=0;function N(){L=0}function I(){return L}function U(D){L=D}function O(){let D=L;return D>=s.maxTextures&&Wt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,D}function B(D){let A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function G(D,A){let V=i.get(D);if(D.isVideoTexture&&F(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&V.__version!==D.version){let $=D.image;if($===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(V,D,A);return}}else D.isExternalTexture&&(V.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+A)}function W(D,A){let V=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&V.__version!==D.version){dt(V,D,A);return}else D.isExternalTexture&&(V.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+A)}function K(D,A){let V=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&V.__version!==D.version){dt(V,D,A);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+A)}function tt(D,A){let V=i.get(D);if(D.isCubeDepthTexture!==!0&&D.version>0&&V.__version!==D.version){Ut(V,D,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+A)}let J={[di]:n.REPEAT,[Un]:n.CLAMP_TO_EDGE,[rc]:n.MIRRORED_REPEAT},it={[He]:n.NEAREST,[U0]:n.NEAREST_MIPMAP_NEAREST,[Da]:n.NEAREST_MIPMAP_LINEAR,[fi]:n.LINEAR,[Oc]:n.LINEAR_MIPMAP_NEAREST,[zn]:n.LINEAR_MIPMAP_LINEAR},ct={[O0]:n.NEVER,[W0]:n.ALWAYS,[B0]:n.LESS,[wh]:n.LEQUAL,[H0]:n.EQUAL,[Sh]:n.GEQUAL,[V0]:n.GREATER,[G0]:n.NOTEQUAL};function Et(D,A){if(A.type===Hi&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===fi||A.magFilter===Oc||A.magFilter===Da||A.magFilter===zn||A.minFilter===fi||A.minFilter===Oc||A.minFilter===Da||A.minFilter===zn)&&Wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,J[A.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,J[A.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,J[A.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,it[A.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,it[A.minFilter]),A.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,ct[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===He||A.minFilter!==Da&&A.minFilter!==zn||A.type===Hi&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Lt(D,A){let V=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",S));let $=A.source,Q=m.get($);Q===void 0&&(Q={},m.set($,Q));let ht=B(A);if(ht!==D.__cacheKey){Q[ht]===void 0&&(Q[ht]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),Q[ht].usedTimes++;let vt=Q[D.__cacheKey];vt!==void 0&&(Q[D.__cacheKey].usedTimes--,vt.usedTimes===0&&R(A)),D.__cacheKey=ht,D.__webglTexture=Q[ht].texture}return V}function Y(D,A,V){return Math.floor(Math.floor(D/V)/A)}function Z(D,A,V,$){let ht=D.updateRanges;if(ht.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,V,$,A.data);else{ht.sort((Ft,xt)=>Ft.start-xt.start);let vt=0;for(let Ft=1;Ft<ht.length;Ft++){let xt=ht[vt],pt=ht[Ft],It=xt.start+xt.count,Ot=Y(pt.start,A.width,4),jt=Y(xt.start,A.width,4);pt.start<=It+1&&Ot===jt&&Y(pt.start+pt.count-1,A.width,4)===Ot?xt.count=Math.max(xt.count,pt.start+pt.count-xt.start):(++vt,ht[vt]=pt)}ht.length=vt+1;let et=e.getParameter(n.UNPACK_ROW_LENGTH),st=e.getParameter(n.UNPACK_SKIP_PIXELS),yt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let Ft=0,xt=ht.length;Ft<xt;Ft++){let pt=ht[Ft],It=Math.floor(pt.start/4),Ot=Math.ceil(pt.count/4),jt=It%A.width,z=Math.floor(It/A.width),wt=Ot,nt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,jt),e.pixelStorei(n.UNPACK_SKIP_ROWS,z),e.texSubImage2D(n.TEXTURE_2D,0,jt,z,wt,nt,V,$,A.data)}D.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,et),e.pixelStorei(n.UNPACK_SKIP_PIXELS,st),e.pixelStorei(n.UNPACK_SKIP_ROWS,yt)}}function dt(D,A,V){let $=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&($=n.TEXTURE_3D);let Q=Lt(D,A),ht=A.source;e.bindTexture($,D.__webglTexture,n.TEXTURE0+V);let vt=i.get(ht);if(ht.version!==vt.__version||Q===!0){if(e.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let nt=ae.getPrimaries(ae.workingColorSpace),St=A.colorSpace===Tn?null:ae.getPrimaries(A.colorSpace),Rt=A.colorSpace===Tn||nt===St?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let st=f(A.image,!1,s.maxTextureSize);st=ni(A,st);let yt=r.convert(A.format,A.colorSpace),Ft=r.convert(A.type),xt=y(A.internalFormat,yt,Ft,A.normalized,A.colorSpace,A.isVideoTexture);Et($,A);let pt,It=A.mipmaps,Ot=A.isVideoTexture!==!0,jt=vt.__version===void 0||Q===!0,z=ht.dataReady,wt=w(A,st);if(A.isDepthTexture)xt=b(A.format===On,A.type),jt&&(Ot?e.texStorage2D(n.TEXTURE_2D,1,xt,st.width,st.height):e.texImage2D(n.TEXTURE_2D,0,xt,st.width,st.height,0,yt,Ft,null));else if(A.isDataTexture)if(It.length>0){Ot&&jt&&e.texStorage2D(n.TEXTURE_2D,wt,xt,It[0].width,It[0].height);for(let nt=0,St=It.length;nt<St;nt++)pt=It[nt],Ot?z&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,pt.width,pt.height,yt,Ft,pt.data):e.texImage2D(n.TEXTURE_2D,nt,xt,pt.width,pt.height,0,yt,Ft,pt.data);A.generateMipmaps=!1}else Ot?(jt&&e.texStorage2D(n.TEXTURE_2D,wt,xt,st.width,st.height),z&&Z(A,st,yt,Ft)):e.texImage2D(n.TEXTURE_2D,0,xt,st.width,st.height,0,yt,Ft,st.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Ot&&jt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,wt,xt,It[0].width,It[0].height,st.depth);for(let nt=0,St=It.length;nt<St;nt++)if(pt=It[nt],A.format!==Ii)if(yt!==null)if(Ot){if(z)if(A.layerUpdates.size>0){let Rt=df(pt.width,pt.height,A.format,A.type);for(let at of A.layerUpdates){let Vt=pt.data.subarray(at*Rt/pt.data.BYTES_PER_ELEMENT,(at+1)*Rt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,at,pt.width,pt.height,1,yt,Vt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,pt.width,pt.height,st.depth,yt,pt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,nt,xt,pt.width,pt.height,st.depth,0,pt.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?z&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,pt.width,pt.height,st.depth,yt,Ft,pt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,nt,xt,pt.width,pt.height,st.depth,0,yt,Ft,pt.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Ot&&jt&&e.texStorage2D(n.TEXTURE_2D,wt,xt,It[0].width,It[0].height);for(let nt=0,St=It.length;nt<St;nt++)pt=It[nt],A.format!==Ii?yt!==null?Ot?z&&e.compressedTexSubImage2D(n.TEXTURE_2D,nt,0,0,pt.width,pt.height,yt,pt.data):e.compressedTexImage2D(n.TEXTURE_2D,nt,xt,pt.width,pt.height,0,pt.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?z&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,pt.width,pt.height,yt,Ft,pt.data):e.texImage2D(n.TEXTURE_2D,nt,xt,pt.width,pt.height,0,yt,Ft,pt.data)}else if(A.isDataArrayTexture)if(Ot){if(jt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,wt,xt,st.width,st.height,st.depth),z)if(A.layerUpdates.size>0){let nt=df(st.width,st.height,A.format,A.type);for(let St of A.layerUpdates){let Rt=st.data.subarray(St*nt/st.data.BYTES_PER_ELEMENT,(St+1)*nt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,St,st.width,st.height,1,yt,Ft,Rt)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,yt,Ft,st.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,xt,st.width,st.height,st.depth,0,yt,Ft,st.data);else if(A.isData3DTexture)Ot?(jt&&e.texStorage3D(n.TEXTURE_3D,wt,xt,st.width,st.height,st.depth),z&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,yt,Ft,st.data)):e.texImage3D(n.TEXTURE_3D,0,xt,st.width,st.height,st.depth,0,yt,Ft,st.data);else if(A.isFramebufferTexture){if(jt)if(Ot)e.texStorage2D(n.TEXTURE_2D,wt,xt,st.width,st.height);else{let nt=st.width,St=st.height;for(let Rt=0;Rt<wt;Rt++)e.texImage2D(n.TEXTURE_2D,Rt,xt,nt,St,0,yt,Ft,null),nt>>=1,St>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in n){let nt=n.canvas;if(nt.hasAttribute("layoutsubtree")||nt.setAttribute("layoutsubtree","true"),st.parentNode!==nt){nt.appendChild(st),d.add(A),nt.onpaint=St=>{let Rt=St.changedElements;for(let at of d)Rt.includes(at.image)&&(at.needsUpdate=!0)},nt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,st);else{let Rt=n.RGBA,at=n.RGBA,Vt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Rt,at,Vt,st)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(It.length>0){if(Ot&&jt){let nt=me(It[0]);e.texStorage2D(n.TEXTURE_2D,wt,xt,nt.width,nt.height)}for(let nt=0,St=It.length;nt<St;nt++)pt=It[nt],Ot?z&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,yt,Ft,pt):e.texImage2D(n.TEXTURE_2D,nt,xt,yt,Ft,pt);A.generateMipmaps=!1}else if(Ot){if(jt){let nt=me(st);e.texStorage2D(n.TEXTURE_2D,wt,xt,nt.width,nt.height)}z&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,yt,Ft,st)}else e.texImage2D(n.TEXTURE_2D,0,xt,yt,Ft,st);h(A)&&x($),vt.__version=ht.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function Ut(D,A,V){if(A.image.length!==6)return;let $=Lt(D,A),Q=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+V);let ht=i.get(Q);if(Q.version!==ht.__version||$===!0){e.activeTexture(n.TEXTURE0+V);let vt=ae.getPrimaries(ae.workingColorSpace),et=A.colorSpace===Tn?null:ae.getPrimaries(A.colorSpace),st=A.colorSpace===Tn||vt===et?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let yt=A.isCompressedTexture||A.image[0].isCompressedTexture,Ft=A.image[0]&&A.image[0].isDataTexture,xt=[];for(let at=0;at<6;at++)!yt&&!Ft?xt[at]=f(A.image[at],!0,s.maxCubemapSize):xt[at]=Ft?A.image[at].image:A.image[at],xt[at]=ni(A,xt[at]);let pt=xt[0],It=r.convert(A.format,A.colorSpace),Ot=r.convert(A.type),jt=y(A.internalFormat,It,Ot,A.normalized,A.colorSpace),z=A.isVideoTexture!==!0,wt=ht.__version===void 0||$===!0,nt=Q.dataReady,St=w(A,pt);Et(n.TEXTURE_CUBE_MAP,A);let Rt;if(yt){z&&wt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,St,jt,pt.width,pt.height);for(let at=0;at<6;at++){Rt=xt[at].mipmaps;for(let Vt=0;Vt<Rt.length;Vt++){let kt=Rt[Vt];A.format!==Ii?It!==null?z?nt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Vt,0,0,kt.width,kt.height,It,kt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Vt,jt,kt.width,kt.height,0,kt.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Vt,0,0,kt.width,kt.height,It,Ot,kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Vt,jt,kt.width,kt.height,0,It,Ot,kt.data)}}}else{if(Rt=A.mipmaps,z&&wt){Rt.length>0&&St++;let at=me(xt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,St,jt,at.width,at.height)}for(let at=0;at<6;at++)if(Ft){z?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,xt[at].width,xt[at].height,It,Ot,xt[at].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,jt,xt[at].width,xt[at].height,0,It,Ot,xt[at].data);for(let Vt=0;Vt<Rt.length;Vt++){let Ie=Rt[Vt].image[at].image;z?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Vt+1,0,0,Ie.width,Ie.height,It,Ot,Ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Vt+1,jt,Ie.width,Ie.height,0,It,Ot,Ie.data)}}else{z?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,It,Ot,xt[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,jt,It,Ot,xt[at]);for(let Vt=0;Vt<Rt.length;Vt++){let kt=Rt[Vt];z?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Vt+1,0,0,It,Ot,kt.image[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Vt+1,jt,It,Ot,kt.image[at])}}}h(A)&&x(n.TEXTURE_CUBE_MAP),ht.__version=Q.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function _t(D,A,V,$,Q,ht){let vt=r.convert(V.format,V.colorSpace),et=r.convert(V.type),st=y(V.internalFormat,vt,et,V.normalized,V.colorSpace),yt=i.get(A),Ft=i.get(V);if(Ft.__renderTarget=A,!yt.__hasExternalTextures){let xt=Math.max(1,A.width>>ht),pt=Math.max(1,A.height>>ht);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?e.texImage3D(Q,ht,st,xt,pt,A.depth,0,vt,et,null):e.texImage2D(Q,ht,st,xt,pt,0,vt,et,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),Be(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,Q,Ft.__webglTexture,0,_e(A)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,Q,Ft.__webglTexture,ht),e.bindFramebuffer(n.FRAMEBUFFER,null)}function H(D,A,V){if(n.bindRenderbuffer(n.RENDERBUFFER,D),A.depthBuffer){let $=A.depthTexture,Q=$&&$.isDepthTexture?$.type:null,ht=b(A.stencilBuffer,Q),vt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Be(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_e(A),ht,A.width,A.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,_e(A),ht,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,ht,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,vt,n.RENDERBUFFER,D)}else{let $=A.textures;for(let Q=0;Q<$.length;Q++){let ht=$[Q],vt=r.convert(ht.format,ht.colorSpace),et=r.convert(ht.type),st=y(ht.internalFormat,vt,et,ht.normalized,ht.colorSpace);Be(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_e(A),st,A.width,A.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,_e(A),st,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,st,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Mt(D,A,V){let $=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(A.depthTexture);if(Q.__renderTarget=A,(!Q.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),$){if(Q.__webglInit===void 0&&(Q.__webglInit=!0,A.depthTexture.addEventListener("dispose",S)),Q.__webglTexture===void 0){Q.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),Et(n.TEXTURE_CUBE_MAP,A.depthTexture);let yt=r.convert(A.depthTexture.format),Ft=r.convert(A.depthTexture.type),xt;A.depthTexture.format===kn?xt=n.DEPTH_COMPONENT24:A.depthTexture.format===On&&(xt=n.DEPTH24_STENCIL8);for(let pt=0;pt<6;pt++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,xt,A.width,A.height,0,yt,Ft,null)}}else G(A.depthTexture,0);let ht=Q.__webglTexture,vt=_e(A),et=$?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,st=A.depthTexture.format===On?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===kn)Be(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,et,ht,0,vt):n.framebufferTexture2D(n.FRAMEBUFFER,st,et,ht,0);else if(A.depthTexture.format===On)Be(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,et,ht,0,vt):n.framebufferTexture2D(n.FRAMEBUFFER,st,et,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function gt(D){let A=i.get(D),V=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){let $=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),$){let Q=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,$.removeEventListener("dispose",Q)};$.addEventListener("dispose",Q),A.__depthDisposeCallback=Q}A.__boundDepthTexture=$}if(D.depthTexture&&!A.__autoAllocateDepthBuffer)if(V)for(let $=0;$<6;$++)Mt(A.__webglFramebuffer[$],D,$);else{let $=D.texture.mipmaps;$&&$.length>0?Mt(A.__webglFramebuffer[0],D,0):Mt(A.__webglFramebuffer,D,0)}else if(V){A.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[$]),A.__webglDepthbuffer[$]===void 0)A.__webglDepthbuffer[$]=n.createRenderbuffer(),H(A.__webglDepthbuffer[$],D,!1);else{let Q=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=A.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,ht),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ht)}}else{let $=D.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),H(A.__webglDepthbuffer,D,!1);else{let Q=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ht),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ht)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ht(D,A,V){let $=i.get(D);A!==void 0&&_t($.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&gt(D)}function Xt(D){let A=D.texture,V=i.get(D),$=i.get(A);D.addEventListener("dispose",M);let Q=D.textures,ht=D.isWebGLCubeRenderTarget===!0,vt=Q.length>1;if(vt||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=A.version,o.memory.textures++),ht){V.__webglFramebuffer=[];for(let et=0;et<6;et++)if(A.mipmaps&&A.mipmaps.length>0){V.__webglFramebuffer[et]=[];for(let st=0;st<A.mipmaps.length;st++)V.__webglFramebuffer[et][st]=n.createFramebuffer()}else V.__webglFramebuffer[et]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){V.__webglFramebuffer=[];for(let et=0;et<A.mipmaps.length;et++)V.__webglFramebuffer[et]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(vt)for(let et=0,st=Q.length;et<st;et++){let yt=i.get(Q[et]);yt.__webglTexture===void 0&&(yt.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&Be(D)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let et=0;et<Q.length;et++){let st=Q[et];V.__webglColorRenderbuffer[et]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[et]);let yt=r.convert(st.format,st.colorSpace),Ft=r.convert(st.type),xt=y(st.internalFormat,yt,Ft,st.normalized,st.colorSpace,D.isXRRenderTarget===!0),pt=_e(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,xt,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+et,n.RENDERBUFFER,V.__webglColorRenderbuffer[et])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),H(V.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ht){e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),Et(n.TEXTURE_CUBE_MAP,A);for(let et=0;et<6;et++)if(A.mipmaps&&A.mipmaps.length>0)for(let st=0;st<A.mipmaps.length;st++)_t(V.__webglFramebuffer[et][st],D,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+et,st);else _t(V.__webglFramebuffer[et],D,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);h(A)&&x(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(vt){for(let et=0,st=Q.length;et<st;et++){let yt=Q[et],Ft=i.get(yt),xt=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(xt=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(xt,Ft.__webglTexture),Et(xt,yt),_t(V.__webglFramebuffer,D,yt,n.COLOR_ATTACHMENT0+et,xt,0),h(yt)&&x(xt)}e.unbindTexture()}else{let et=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(et=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(et,$.__webglTexture),Et(et,A),A.mipmaps&&A.mipmaps.length>0)for(let st=0;st<A.mipmaps.length;st++)_t(V.__webglFramebuffer[st],D,A,n.COLOR_ATTACHMENT0,et,st);else _t(V.__webglFramebuffer,D,A,n.COLOR_ATTACHMENT0,et,0);h(A)&&x(et),e.unbindTexture()}D.depthBuffer&&gt(D)}function Yt(D){let A=D.textures;for(let V=0,$=A.length;V<$;V++){let Q=A[V];if(h(Q)){let ht=_(D),vt=i.get(Q).__webglTexture;e.bindTexture(ht,vt),x(ht),e.unbindTexture()}}}let ue=[],ne=[];function ve(D){if(D.samples>0){if(Be(D)===!1){let A=D.textures,V=D.width,$=D.height,Q=n.COLOR_BUFFER_BIT,ht=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=i.get(D),et=A.length>1;if(et)for(let yt=0;yt<A.length;yt++)e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer);let st=D.texture.mipmaps;st&&st.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let yt=0;yt<A.length;yt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),et){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,vt.__webglColorRenderbuffer[yt]);let Ft=i.get(A[yt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ft,0)}n.blitFramebuffer(0,0,V,$,0,0,V,$,Q,n.NEAREST),l===!0&&(ue.length=0,ne.length=0,ue.push(n.COLOR_ATTACHMENT0+yt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&(ue.push(ht),ne.push(ht),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ne)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ue))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),et)for(let yt=0;yt<A.length;yt++){e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,vt.__webglColorRenderbuffer[yt]);let Ft=i.get(A[yt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,Ft,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let A=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function _e(D){return Math.min(s.maxSamples,D.samples)}function Be(D){let A=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function F(D){let A=o.render.frame;u.get(D)!==A&&(u.set(D,A),D.update())}function ni(D,A){let V=D.colorSpace,$=D.format,Q=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||V!==Yo&&V!==Tn&&(ae.getTransfer(V)===xe?($!==Ii||Q!==Pi)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",V)),A}function me(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=N,this.getTextureUnits=I,this.setTextureUnits=U,this.setTexture2D=G,this.setTexture2DArray=W,this.setTexture3D=K,this.setTextureCube=tt,this.rebindTextures=Ht,this.setupRenderTarget=Xt,this.updateRenderTargetMipmap=Yt,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=Be,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function mM(n,t){function e(i,s=Tn){let r,o=ae.getTransfer(s);if(i===Pi)return n.UNSIGNED_BYTE;if(i===Hc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Vc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ef)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===nf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Qd)return n.BYTE;if(i===tf)return n.SHORT;if(i===Kr)return n.UNSIGNED_SHORT;if(i===Bc)return n.INT;if(i===En)return n.UNSIGNED_INT;if(i===Hi)return n.FLOAT;if(i===Ge)return n.HALF_FLOAT;if(i===sf)return n.ALPHA;if(i===rf)return n.RGB;if(i===Ii)return n.RGBA;if(i===kn)return n.DEPTH_COMPONENT;if(i===On)return n.DEPTH_STENCIL;if(i===Gc)return n.RED;if(i===Wc)return n.RED_INTEGER;if(i===Ps)return n.RG;if(i===qc)return n.RG_INTEGER;if(i===Xc)return n.RGBA_INTEGER;if(i===Na||i===Ua||i===ka||i===Fa)if(o===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Yc||i===$c||i===Zc||i===jc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Yc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$c)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Zc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===jc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Kc||i===Jc||i===Qc||i===th||i===eh||i===za||i===ih)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Kc||i===Jc)return o===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Qc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===th)return r.COMPRESSED_R11_EAC;if(i===eh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===za)return r.COMPRESSED_RG11_EAC;if(i===ih)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===nh||i===sh||i===rh||i===oh||i===ah||i===lh||i===ch||i===hh||i===uh||i===dh||i===fh||i===ph||i===mh||i===gh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===nh)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===sh)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===rh)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===oh)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ah)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===lh)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ch)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===hh)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===uh)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===dh)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fh)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ph)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===mh)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===gh)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===xh||i===vh||i===_h)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===xh)return o===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===vh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_h)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===yh||i===bh||i===Oa||i===Mh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===yh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===bh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Oa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Mh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Cs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var gM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xM=`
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

}`,Tf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new oa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new de({vertexShader:gM,fragmentShader:xM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Bt(new Qi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Af=class extends _n{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,p=null,m=null,g=null,v=typeof XRWebGLBinding<"u",f=new Tf,h={},x=e.getContextAttributes(),_=null,y=null,b=[],w=[],S=new ot,M=null,E=null,R=new ui;R.viewport=new we;let P=new ui;P.viewport=new we;let L=[R,P],N=new Nc,I=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Z=b[Y];return Z===void 0&&(Z=new Vr,b[Y]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(Y){let Z=b[Y];return Z===void 0&&(Z=new Vr,b[Y]=Z),Z.getGripSpace()},this.getHand=function(Y){let Z=b[Y];return Z===void 0&&(Z=new Vr,b[Y]=Z),Z.getHandSpace()};function O(Y){let Z=w.indexOf(Y.inputSource);if(Z===-1)return;let dt=b[Z];dt!==void 0&&(dt.update(Y.inputSource,Y.frame,c||o),dt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",G);for(let Y=0;Y<b.length;Y++){let Z=w[Y];Z!==null&&(w[Y]=null,b[Y].disconnect(Z))}I=null,U=null,f.reset();for(let Y in h)delete h[Y];if(t.setRenderTarget(_),m=null,p=null,d=null,s=null,y=null,Lt.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(S.width,S.height,!1),E!==null){let Y=E.camera;Y.fov=E.fov,Y.zoom=E.zoom,Y.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",B),s.addEventListener("inputsourceschange",G),x.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(S),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,Ut=null,_t=null;x.depth&&(_t=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=x.stencil?On:kn,Ut=x.stencil?Cs:En);let H={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};d=this.getBinding(),p=d.createProjectionLayer(H),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),y=new Re(p.textureWidth,p.textureHeight,{format:Ii,type:Pi,depthTexture:new Fn(p.textureWidth,p.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let dt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new Re(m.framebufferWidth,m.framebufferHeight,{format:Ii,type:Pi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Lt.setContext(s),Lt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function G(Y){for(let Z=0;Z<Y.removed.length;Z++){let dt=Y.removed[Z],Ut=w.indexOf(dt);Ut>=0&&(w[Ut]=null,b[Ut].disconnect(dt))}for(let Z=0;Z<Y.added.length;Z++){let dt=Y.added[Z],Ut=w.indexOf(dt);if(Ut===-1){for(let H=0;H<b.length;H++)if(H>=w.length){w.push(dt),Ut=H;break}else if(w[H]===null){w[H]=dt,Ut=H;break}if(Ut===-1)break}let _t=b[Ut];_t&&_t.connect(dt)}}let W=new T,K=new T;function tt(Y,Z,dt){W.setFromMatrixPosition(Z.matrixWorld),K.setFromMatrixPosition(dt.matrixWorld);let Ut=W.distanceTo(K),_t=Z.projectionMatrix.elements,H=dt.projectionMatrix.elements,Mt=_t[14]/(_t[10]-1),gt=_t[14]/(_t[10]+1),Ht=(_t[9]+1)/_t[5],Xt=(_t[9]-1)/_t[5],Yt=(_t[8]-1)/_t[0],ue=(H[8]+1)/H[0],ne=Mt*Yt,ve=Mt*ue,_e=Ut/(-Yt+ue),Be=_e*-Yt;if(Z.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Be),Y.translateZ(_e),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),_t[10]===-1)Y.projectionMatrix.copy(Z.projectionMatrix),Y.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let F=Mt+_e,ni=gt+_e,me=ne-Be,D=ve+(Ut-Be),A=Ht*gt/ni*F,V=Xt*gt/ni*F;Y.projectionMatrix.makePerspective(me,D,A,V,F,ni),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function J(Y,Z){Z===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Z.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let Z=Y.near,dt=Y.far;f.texture!==null&&(f.depthNear>0&&(Z=f.depthNear),f.depthFar>0&&(dt=f.depthFar)),N.near=P.near=R.near=Z,N.far=P.far=R.far=dt,(I!==N.near||U!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),I=N.near,U=N.far),N.layers.mask=Y.layers.mask|6,R.layers.mask=N.layers.mask&-5,P.layers.mask=N.layers.mask&-3;let Ut=Y.parent,_t=N.cameras;J(N,Ut);for(let H=0;H<_t.length;H++)J(_t[H],Ut);_t.length===2?tt(N,R,P):N.projectionMatrix.copy(R.projectionMatrix),E===null&&Y.isPerspectiveCamera&&(E={camera:Y,fov:Y.fov,zoom:Y.zoom}),it(Y,N,Ut)};function it(Y,Z,dt){dt===null?Y.matrix.copy(Z.matrixWorld):(Y.matrix.copy(dt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Z.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Z.projectionMatrix),Y.projectionMatrixInverse.copy(Z.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=zr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(Y){l=Y,p!==null&&(p.fixedFoveation=Y),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Y)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(N)},this.getCameraTexture=function(Y){return h[Y]};let ct=null;function Et(Y,Z){if(u=Z.getViewerPose(c||o),g=Z,u!==null){let dt=u.views;m!==null&&(t.setRenderTargetFramebuffer(y,m.framebuffer),t.setRenderTarget(y));let Ut=!1;dt.length!==N.cameras.length&&(N.cameras.length=0,Ut=!0);for(let gt=0;gt<dt.length;gt++){let Ht=dt[gt],Xt=null;if(m!==null)Xt=m.getViewport(Ht);else{let ue=d.getViewSubImage(p,Ht);Xt=ue.viewport,gt===0&&(t.setRenderTargetTextures(y,ue.colorTexture,ue.depthStencilTexture),t.setRenderTarget(y))}let Yt=L[gt];Yt===void 0&&(Yt=new ui,Yt.layers.enable(gt),Yt.viewport=new we,L[gt]=Yt),Yt.matrix.fromArray(Ht.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(Ht.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),gt===0&&(N.matrix.copy(Yt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ut===!0&&N.cameras.push(Yt)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=i.getBinding();let gt=d.getDepthInformation(dt[0]);gt&&gt.isValid&&gt.texture&&f.init(gt,s.renderState)}if(_t&&_t.includes("camera-access")&&v){t.state.unbindTexture(),d=i.getBinding();for(let gt=0;gt<dt.length;gt++){let Ht=dt[gt].camera;if(Ht){let Xt=h[Ht];Xt||(Xt=new oa,h[Ht]=Xt);let Yt=d.getCameraImage(Ht);Xt.sourceTexture=Yt}}}}for(let dt=0;dt<b.length;dt++){let Ut=w[dt],_t=b[dt];Ut!==null&&_t!==void 0&&_t.update(Ut,Z,c||o)}ct&&ct(Y,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),g=null}let Lt=new ym;Lt.setAnimationLoop(Et),this.setAnimationLoop=function(Y){ct=Y},this.dispose=function(){}}},vM=new lt,Tm=new Jt;Tm.set(-1,0,0,0,1,0,0,0,1);function _M(n,t){function e(f,h){f.matrixAutoUpdate===!0&&f.updateMatrix(),h.value.copy(f.matrix)}function i(f,h){h.color.getRGB(f.fogColor.value,cf(n)),h.isFog?(f.fogNear.value=h.near,f.fogFar.value=h.far):h.isFogExp2&&(f.fogDensity.value=h.density)}function s(f,h,x,_,y){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(f,h):h.isMeshLambertMaterial?(r(f,h),h.envMap&&(f.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(f,h),d(f,h)):h.isMeshPhongMaterial?(r(f,h),u(f,h),h.envMap&&(f.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(f,h),p(f,h),h.isMeshPhysicalMaterial&&m(f,h,y)):h.isMeshMatcapMaterial?(r(f,h),g(f,h)):h.isMeshDepthMaterial?r(f,h):h.isMeshDistanceMaterial?(r(f,h),v(f,h)):h.isMeshNormalMaterial?r(f,h):h.isLineBasicMaterial?(o(f,h),h.isLineDashedMaterial&&a(f,h)):h.isPointsMaterial?l(f,h,x,_):h.isSpriteMaterial?c(f,h):h.isShadowMaterial?(f.color.value.copy(h.color),f.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(f,h){f.opacity.value=h.opacity,h.color&&f.diffuse.value.copy(h.color),h.emissive&&f.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(f.map.value=h.map,e(h.map,f.mapTransform)),h.alphaMap&&(f.alphaMap.value=h.alphaMap,e(h.alphaMap,f.alphaMapTransform)),h.bumpMap&&(f.bumpMap.value=h.bumpMap,e(h.bumpMap,f.bumpMapTransform),f.bumpScale.value=h.bumpScale,h.side===ti&&(f.bumpScale.value*=-1)),h.normalMap&&(f.normalMap.value=h.normalMap,e(h.normalMap,f.normalMapTransform),f.normalScale.value.copy(h.normalScale),h.side===ti&&f.normalScale.value.negate()),h.displacementMap&&(f.displacementMap.value=h.displacementMap,e(h.displacementMap,f.displacementMapTransform),f.displacementScale.value=h.displacementScale,f.displacementBias.value=h.displacementBias),h.emissiveMap&&(f.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,f.emissiveMapTransform)),h.specularMap&&(f.specularMap.value=h.specularMap,e(h.specularMap,f.specularMapTransform)),h.alphaTest>0&&(f.alphaTest.value=h.alphaTest);let x=t.get(h),_=x.envMap,y=x.envMapRotation;_&&(f.envMap.value=_,f.envMapRotation.value.setFromMatrix4(vM.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Tm),f.reflectivity.value=h.reflectivity,f.ior.value=h.ior,f.refractionRatio.value=h.refractionRatio),h.lightMap&&(f.lightMap.value=h.lightMap,f.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,f.lightMapTransform)),h.aoMap&&(f.aoMap.value=h.aoMap,f.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,f.aoMapTransform))}function o(f,h){f.diffuse.value.copy(h.color),f.opacity.value=h.opacity,h.map&&(f.map.value=h.map,e(h.map,f.mapTransform))}function a(f,h){f.dashSize.value=h.dashSize,f.totalSize.value=h.dashSize+h.gapSize,f.scale.value=h.scale}function l(f,h,x,_){f.diffuse.value.copy(h.color),f.opacity.value=h.opacity,f.size.value=h.size*x,f.scale.value=_*.5,h.map&&(f.map.value=h.map,e(h.map,f.uvTransform)),h.alphaMap&&(f.alphaMap.value=h.alphaMap,e(h.alphaMap,f.alphaMapTransform)),h.alphaTest>0&&(f.alphaTest.value=h.alphaTest)}function c(f,h){f.diffuse.value.copy(h.color),f.opacity.value=h.opacity,f.rotation.value=h.rotation,h.map&&(f.map.value=h.map,e(h.map,f.mapTransform)),h.alphaMap&&(f.alphaMap.value=h.alphaMap,e(h.alphaMap,f.alphaMapTransform)),h.alphaTest>0&&(f.alphaTest.value=h.alphaTest)}function u(f,h){f.specular.value.copy(h.specular),f.shininess.value=Math.max(h.shininess,1e-4)}function d(f,h){h.gradientMap&&(f.gradientMap.value=h.gradientMap)}function p(f,h){f.metalness.value=h.metalness,h.metalnessMap&&(f.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,f.metalnessMapTransform)),f.roughness.value=h.roughness,h.roughnessMap&&(f.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,f.roughnessMapTransform)),h.envMap&&(f.envMapIntensity.value=h.envMapIntensity)}function m(f,h,x){f.ior.value=h.ior,h.sheen>0&&(f.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),f.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(f.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,f.sheenColorMapTransform)),h.sheenRoughnessMap&&(f.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,f.sheenRoughnessMapTransform))),h.clearcoat>0&&(f.clearcoat.value=h.clearcoat,f.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(f.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,f.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(f.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===ti&&f.clearcoatNormalScale.value.negate())),h.dispersion>0&&(f.dispersion.value=h.dispersion),h.retroreflectivity>0&&(f.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(f.iridescence.value=h.iridescence,f.iridescenceIOR.value=h.iridescenceIOR,f.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(f.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,f.iridescenceMapTransform)),h.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),h.transmission>0&&(f.transmission.value=h.transmission,f.transmissionSamplerMap.value=x.texture,f.transmissionSamplerSize.value.set(x.width,x.height),h.transmissionMap&&(f.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,f.transmissionMapTransform)),f.thickness.value=h.thickness,h.thicknessMap&&(f.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=h.attenuationDistance,f.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(f.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(f.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=h.specularIntensity,f.specularColor.value.copy(h.specularColor),h.specularColorMap&&(f.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,f.specularColorMapTransform)),h.specularIntensityMap&&(f.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,h){h.matcap&&(f.matcap.value=h.matcap)}function v(f,h){let x=t.get(h).light;f.referencePosition.value.setFromMatrixPosition(x.matrixWorld),f.nearDistance.value=x.shadow.camera.near,f.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function yM(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){let w=b.program;i.uniformBlockBinding(y,w)}function c(y,b){let w=s[y.id];w===void 0&&(f(y),w=u(y),s[y.id]=w,y.addEventListener("dispose",x));let S=b.program;i.updateUBOMapping(y,S);let M=t.render.frame;r[y.id]!==M&&(p(y),r[y.id]=M)}function u(y){let b=d();y.__bindingPointIndex=b;let w=n.createBuffer(),S=y.__size,M=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,S,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,w),w}function d(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return $t("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){let b=s[y.id],w=y.uniforms,S=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let M=0,E=w.length;M<E;M++){let R=w[M];if(Array.isArray(R))for(let P=0,L=R.length;P<L;P++)m(R[P],M,P,S);else m(R,M,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(y,b,w,S){if(v(y,b,w,S)===!0){let M=y.__offset,E=y.value;if(Array.isArray(E)){let R=0;for(let P=0;P<E.length;P++){let L=E[P],N=h(L);g(L,y.__data,R),typeof L!="number"&&typeof L!="boolean"&&!L.isMatrix3&&!ArrayBuffer.isView(L)&&(R+=N.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(E,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,y.__data)}}function g(y,b,w){typeof y=="number"||typeof y=="boolean"?b[0]=y:y.isMatrix3?(b[0]=y.elements[0],b[1]=y.elements[1],b[2]=y.elements[2],b[3]=0,b[4]=y.elements[3],b[5]=y.elements[4],b[6]=y.elements[5],b[7]=0,b[8]=y.elements[6],b[9]=y.elements[7],b[10]=y.elements[8],b[11]=0):ArrayBuffer.isView(y)?b.set(new y.constructor(y.buffer,y.byteOffset,b.length)):y.toArray(b,w)}function v(y,b,w,S){let M=y.value,E=b+"_"+w;if(S[E]===void 0)return typeof M=="number"||typeof M=="boolean"?S[E]=M:ArrayBuffer.isView(M)?S[E]=M.slice():S[E]=M.clone(),!0;{let R=S[E];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return S[E]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(R.equals(M)===!1)return R.copy(M),!0}}return!1}function f(y){let b=y.uniforms,w=0,S=16;for(let E=0,R=b.length;E<R;E++){let P=Array.isArray(b[E])?b[E]:[b[E]];for(let L=0,N=P.length;L<N;L++){let I=P[L],U=Array.isArray(I.value)?I.value:[I.value];for(let O=0,B=U.length;O<B;O++){let G=U[O],W=h(G),K=w%S,tt=K%W.boundary,J=K+tt;w+=tt,J!==0&&S-J<W.storage&&(w+=S-J),I.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=w,w+=W.storage}}}let M=w%S;return M>0&&(w+=S-M),y.__size=w,y.__cache={},this}function h(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",y),b}function x(y){let b=y.target;b.removeEventListener("dispose",x);let w=o.indexOf(b.__bindingPointIndex);o.splice(w,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function _(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:_}}var bM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bn=null;function MM(){return Bn===null&&(Bn=new Mn(bM,16,16,Ps,Ge),Bn.name="DFG_LUT",Bn.minFilter=fi,Bn.magFilter=fi,Bn.wrapS=Un,Bn.wrapT=Un,Bn.generateMipmaps=!1,Bn.needsUpdate=!0),Bn}var Rh=class{constructor(t={}){let{canvas:e=q0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1,outputBufferType:m=Pi}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let v=m,f=new Set([Xc,qc,Wc]),h=new Set([Pi,En,Kr,Cs,Hc,Vc]),x=new Uint32Array(4),_=new Int32Array(4),y=new T,b=null,w=null,S=[],M=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Sn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,L=null,N=null,I=null,U=null;this._outputColorSpace=oi;let O=0,B=0,G=null,W=-1,K=null,tt=new we,J=new we,it=null,ct=new ft(0),Et=0,Lt=e.width,Y=e.height,Z=1,dt=null,Ut=null,_t=new we(0,0,Lt,Y),H=new we(0,0,Lt,Y),Mt=!1,gt=new qr,Ht=!1,Xt=!1,Yt=new lt,ue=new T,ne=new we,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function Be(){return G===null?Z:1}let F=i;function ni(C,k){return e.getContext(C,k)}let me,D,A,V,$,Q,ht,vt,et,st,yt,Ft,xt,pt,It,Ot,jt,z,wt,nt,St,Rt,at;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",Ie,!1),e.addEventListener("webglcontextrestored",ye,!1),e.addEventListener("webglcontextcreationerror",fn,!1),F===null){let k="webgl2";if(F=ni(k,C),F===null)throw ni(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(C){throw e.removeEventListener("webglcontextlost",Ie,!1),e.removeEventListener("webglcontextrestored",ye,!1),e.removeEventListener("webglcontextcreationerror",fn,!1),$t("WebGLRenderer: "+C.message),C}function Vt(){me=new Cy(F),me.init(),St=new mM(F,me),D=new _y(F,me,t,St),A=new fM(F,me),D.reversedDepthBuffer&&p&&A.buffers.depth.setReversed(!0),N=F.createFramebuffer(),I=F.createFramebuffer(),U=F.createFramebuffer(),V=new Ly(F),$=new Qb,Q=new pM(F,me,A,$,D,St,V),ht=new Ry(R),vt=new Nv(F),Rt=new xy(F,vt),et=new Py(F,vt,V,Rt),st=new Ny(F,et,vt,Rt,V),z=new Dy(F,D,Q),It=new yy($),yt=new Jb(R,ht,me,D,Rt,It),Ft=new _M(R,$),xt=new eM,pt=new aM(me),jt=new gy(R,ht,A,st,g,l),Ot=new dM(R,st,D),at=new yM(F,V,D,A),wt=new vy(F,me,V),nt=new Iy(F,me,V),V.programs=yt.programs,R.capabilities=D,R.extensions=me,R.properties=$,R.renderLists=xt,R.shadowMap=Ot,R.state=A,R.info=V}v!==Pi&&(E=new ky(v,e.width,e.height,a,s,r));let kt=new Af(R,F);this.xr=kt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let C=me.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=me.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(C){C!==void 0&&(Z=C,this.setSize(Lt,Y,!1))},this.getSize=function(C){return C.set(Lt,Y)},this.setSize=function(C,k,j=!0){if(kt.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}Lt=C,Y=k,e.width=Math.floor(C*Z),e.height=Math.floor(k*Z),j===!0&&(e.style.width=C+"px",e.style.height=k+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,C,k)},this.getDrawingBufferSize=function(C){return C.set(Lt*Z,Y*Z).floor()},this.setDrawingBufferSize=function(C,k,j){Lt=C,Y=k,Z=j,e.width=Math.floor(C*j),e.height=Math.floor(k*j),this.setViewport(0,0,C,k)},this.setEffects=function(C){if(v===Pi){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let k=0;k<C.length;k++)if(C[k].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(tt)},this.getViewport=function(C){return C.copy(_t)},this.setViewport=function(C,k,j,q){C.isVector4?_t.set(C.x,C.y,C.z,C.w):_t.set(C,k,j,q),A.viewport(tt.copy(_t).multiplyScalar(Z).round())},this.getScissor=function(C){return C.copy(H)},this.setScissor=function(C,k,j,q){C.isVector4?H.set(C.x,C.y,C.z,C.w):H.set(C,k,j,q),A.scissor(J.copy(H).multiplyScalar(Z).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(C){A.setScissorTest(Mt=C)},this.setOpaqueSort=function(C){dt=C},this.setTransparentSort=function(C){Ut=C},this.getClearColor=function(C){return C.copy(jt.getClearColor())},this.setClearColor=function(){jt.setClearColor(...arguments)},this.getClearAlpha=function(){return jt.getClearAlpha()},this.setClearAlpha=function(){jt.setClearAlpha(...arguments)},this.clear=function(C=!0,k=!0,j=!0){let q=0;if(C){let X=!1;if(G!==null){let At=G.texture.format;X=f.has(At)}if(X){let At=G.texture.type,Pt=h.has(At),Tt=jt.getClearColor(),Dt=jt.getClearAlpha(),zt=Tt.r,se=Tt.g,he=Tt.b;Pt?(x[0]=zt,x[1]=se,x[2]=he,x[3]=Dt,F.clearBufferuiv(F.COLOR,0,x)):(_[0]=zt,_[1]=se,_[2]=he,_[3]=Dt,F.clearBufferiv(F.COLOR,0,_))}else q|=F.COLOR_BUFFER_BIT}k&&(q|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(q|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&F.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),L=C},this.dispose=function(){e.removeEventListener("webglcontextlost",Ie,!1),e.removeEventListener("webglcontextrestored",ye,!1),e.removeEventListener("webglcontextcreationerror",fn,!1),jt.dispose(),xt.dispose(),pt.dispose(),$.dispose(),ht.dispose(),st.dispose(),Rt.dispose(),at.dispose(),yt.dispose(),kt.dispose(),kt.removeEventListener("sessionstart",Sp),kt.removeEventListener("sessionend",Ep),Vs.stop()};function Ie(C){C.preventDefault(),jo("WebGLRenderer: Context Lost."),P=!0}function ye(){jo("WebGLRenderer: Context Restored."),P=!1;let C=V.autoReset,k=Ot.enabled,j=Ot.autoUpdate,q=Ot.needsUpdate,X=Ot.type;Vt(),V.autoReset=C,Ot.enabled=k,Ot.autoUpdate=j,Ot.needsUpdate=q,Ot.type=X}function fn(C){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ln(C){let k=C.target;k.removeEventListener("dispose",Ln),xx(k)}function xx(C){vx(C),$.remove(C)}function vx(C){let k=$.get(C).programs;k!==void 0&&(k.forEach(function(j){yt.releaseProgram(j)}),C.isShaderMaterial&&yt.releaseShaderCache(C))}this.renderBufferDirect=function(C,k,j,q,X,At){k===null&&(k=ve);let Pt=X.isMesh&&X.matrixWorld.determinantAffine()<0,Tt=bx(C,k,j,q,X);A.setMaterial(q,Pt);let Dt=j.index,zt=1;if(q.wireframe===!0){if(Dt=et.getWireframeAttribute(j),Dt===void 0)return;zt=2}let se=j.drawRange,he=j.attributes.position,Nt=se.start*zt,be=(se.start+se.count)*zt;At!==null&&(Nt=Math.max(Nt,At.start*zt),be=Math.min(be,(At.start+At.count)*zt)),Dt!==null?(Nt=Math.max(Nt,0),be=Math.min(be,Dt.count)):he!=null&&(Nt=Math.max(Nt,0),be=Math.min(be,he.count));let si=be-Nt;if(si<0||si===1/0)return;Rt.setup(X,q,Tt,j,Dt);let Ue,Pe=wt;if(Dt!==null&&(Ue=vt.get(Dt),Pe=nt,Pe.setIndex(Ue)),X.isMesh)q.wireframe===!0?(A.setLineWidth(q.wireframeLinewidth*Be()),Pe.setMode(F.LINES)):Pe.setMode(F.TRIANGLES);else if(X.isLine){let Ti=q.linewidth;Ti===void 0&&(Ti=1),A.setLineWidth(Ti*Be()),X.isLineSegments?Pe.setMode(F.LINES):X.isLineLoop?Pe.setMode(F.LINE_LOOP):Pe.setMode(F.LINE_STRIP)}else X.isPoints?Pe.setMode(F.POINTS):X.isSprite&&Pe.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(me.get("WEBGL_multi_draw"))Pe.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ti=X._multiDrawStarts,Ct=X._multiDrawCounts,Ni=X._multiDrawCount,ge=Dt?vt.get(Dt).bytesPerElement:1,rn=$.get(q).currentProgram.getUniforms();for(let Dn=0;Dn<Ni;Dn++)rn.setValue(F,"_gl_DrawID",Dn),Pe.render(Ti[Dn]/ge,Ct[Dn])}else if(X.isInstancedMesh)Pe.renderInstances(Nt,si,X.count);else if(j.isInstancedBufferGeometry){let Ti=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ct=Math.min(j.instanceCount,Ti);Pe.renderInstances(Nt,si,Ct)}else Pe.render(Nt,si)};function wp(C,k,j,q){L!==null&&C.isNodeMaterial&&L.setObject(q,C),Ht===!0&&It.setState(C,j,!1),C.transparent===!0&&C.side===We&&C.forceSinglePass===!1?(C.side=ti,C.needsUpdate=!0,Ml(C,k,q),C.side=Ts,C.needsUpdate=!0,Ml(C,k,q),C.side=We):Ml(C,k,q)}this.compile=function(C,k,j=null){j===null&&(j=C),L!==null&&L.renderStart(C,k,j),w=pt.get(j),w.init(k),M.push(w),j.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),C!==j&&C.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),w.setupLights(),L!==null&&L.updateLights(w.state.lightsArray),Xt=this.localClippingEnabled,Ht=It.init(this.clippingPlanes,Xt),Ht===!0&&It.setGlobalState(this.clippingPlanes,k),L!==null&&Ot.render(w.state.shadowsArray,j,k);let q=new Set;return C.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let At=X.material;if(At)if(Array.isArray(At))for(let Pt=0;Pt<At.length;Pt++){let Tt=At[Pt];wp(Tt,j,k,X),q.add(Tt)}else wp(At,j,k,X),q.add(At)}),w=M.pop(),L!==null&&L.renderEnd(),q},this.compileAsync=function(C,k,j=null){let q=this.compile(C,k,j);return new Promise(X=>{function At(){if(q.forEach(function(Pt){let Dt=$.get(Pt).currentProgram;(Dt===void 0||Dt.isReady())&&q.delete(Pt)}),q.size===0){X(C);return}setTimeout(At,10)}me.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let cd=null;function _x(C){cd&&cd(C)}function Sp(){Vs.stop()}function Ep(){Vs.start()}let Vs=new ym;Vs.setAnimationLoop(_x),typeof self<"u"&&Vs.setContext(self),this.setAnimationLoop=function(C){cd=C,kt.setAnimationLoop(C),C===null?Vs.stop():Vs.start()},kt.addEventListener("sessionstart",Sp),kt.addEventListener("sessionend",Ep),this.render=function(C,k){if(k!==void 0&&k.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;L!==null&&L.renderStart(C,k);let j=kt.enabled===!0&&kt.isPresenting===!0,q=E!==null&&(G===null||j)&&E.begin(R,G);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),kt.enabled===!0&&kt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(kt.cameraAutoUpdate===!0&&kt.updateCamera(k),k=kt.getCamera()),C.isScene===!0&&C.onBeforeRender(R,C,k,G),w=pt.get(C,M.length),w.init(k),w.state.textureUnits=Q.getTextureUnits(),M.push(w),Yt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),gt.setFromProjectionMatrix(Yt,vn,k.reversedDepth),Xt=this.localClippingEnabled,Ht=It.init(this.clippingPlanes,Xt),b=xt.get(C,S.length),b.init(),S.push(b),kt.enabled===!0&&kt.isPresenting===!0){let Pt=R.xr.getDepthSensingMesh();Pt!==null&&hd(Pt,k,-1/0,R.sortObjects)}hd(C,k,0,R.sortObjects),b.finish(),L!==null&&L.updateLights(w.state.lightsArray),R.sortObjects===!0&&b.sort(dt,Ut),_e=kt.enabled===!1||kt.isPresenting===!1||kt.hasDepthSensing()===!1,_e&&jt.addToRenderList(b,C),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Ht===!0&&It.beginShadows();let X=w.state.shadowsArray;if(Ot.render(X,C,k),Ht===!0&&It.endShadows(),(q&&E.hasRenderPass())===!1){let Pt=b.opaque,Tt=b.transmissive;if(w.setupLights(),k.isArrayCamera){let Dt=k.cameras;if(Tt.length>0)for(let zt=0,se=Dt.length;zt<se;zt++){let he=Dt[zt];Ap(Pt,Tt,C,he)}_e&&jt.render(C);for(let zt=0,se=Dt.length;zt<se;zt++){let he=Dt[zt];Tp(b,C,he,he.viewport)}}else Tt.length>0&&Ap(Pt,Tt,C,k),_e&&jt.render(C),Tp(b,C,k)}G!==null&&B===0&&(Q.updateMultisampleRenderTarget(G),Q.updateRenderTargetMipmap(G)),q&&E.end(R),C.isScene===!0&&C.onAfterRender(R,C,k),Rt.resetDefaultState(),W=-1,K=null,M.pop(),M.length>0?(w=M[M.length-1],Q.setTextureUnits(w.state.textureUnits),Ht===!0&&It.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,S.pop(),S.length>0?b=S[S.length-1]:b=null,L!==null&&L.renderEnd()};function hd(C,k,j,q){if(C.visible===!1)return;if(C.layers.test(k.layers)){if(C.isGroup)j=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(k);else if(C.isLightProbeGrid)w.pushLightProbeGrid(C);else if(C.isLight)w.pushLight(C),C.castShadow&&w.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||C.intersectsFrustum(gt)){q&&ne.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Yt);let Pt=st.update(C),Tt=C.material;Tt.visible&&b.push(C,Pt,Tt,j,ne.z,null,k)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||C.intersectsFrustum(gt))){let Pt=st.update(C),Tt=C.material;if(q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ne.copy(C.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),ne.copy(Pt.boundingSphere.center)),ne.applyMatrix4(C.matrixWorld).applyMatrix4(Yt)),Array.isArray(Tt)){let Dt=Pt.groups;for(let zt=0,se=Dt.length;zt<se;zt++){let he=Dt[zt],Nt=Tt[he.materialIndex];Nt&&Nt.visible&&b.push(C,Pt,Nt,j,ne.z,he,k)}}else Tt.visible&&b.push(C,Pt,Tt,j,ne.z,null,k)}}let At=C.children;for(let Pt=0,Tt=At.length;Pt<Tt;Pt++)hd(At[Pt],k,j,q)}function Tp(C,k,j,q){let{opaque:X,transmissive:At,transparent:Pt}=C;w.setupLightsView(j),Ht===!0&&It.setGlobalState(R.clippingPlanes,j),q&&A.viewport(tt.copy(q)),X.length>0&&bl(X,k,j),At.length>0&&bl(At,k,j),Pt.length>0&&bl(Pt,k,j),A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),A.setPolygonOffset(!1)}function Ap(C,k,j,q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[q.id]===void 0){let Nt=me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[q.id]=new Re(1,1,{generateMipmaps:!0,type:Nt?Ge:Pi,minFilter:zn,samples:Math.max(4,D.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ae.workingColorSpace})}let At=w.state.transmissionRenderTarget[q.id],Pt=q.viewport||tt;At.setSize(Pt.z*R.transmissionResolutionScale,Pt.w*R.transmissionResolutionScale);let Tt=R.getRenderTarget(),Dt=R.getActiveCubeFace(),zt=R.getActiveMipmapLevel();R.setRenderTarget(At),R.getClearColor(ct),Et=R.getClearAlpha(),Et<1&&R.setClearColor(16777215,.5),R.clear(),_e&&jt.render(j);let se=R.toneMapping;R.toneMapping=Sn;let he=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),w.setupLightsView(q),Ht===!0&&It.setGlobalState(R.clippingPlanes,q),bl(C,j,q),Q.updateMultisampleRenderTarget(At),Q.updateRenderTargetMipmap(At),me.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let be=0,si=k.length;be<si;be++){let Ue=k[be],{object:Pe,geometry:Ti,material:Ct,group:Ni}=Ue;if(Ct.side===We&&Pe.layers.test(q.layers)){let ge=Ct.side;Ct.side=ti,Ct.needsUpdate=!0,Rp(Pe,j,q,Ti,Ct,Ni),Ct.side=ge,Ct.needsUpdate=!0,Nt=!0}}Nt===!0&&(Q.updateMultisampleRenderTarget(At),Q.updateRenderTargetMipmap(At))}R.setRenderTarget(Tt,Dt,zt),R.setClearColor(ct,Et),he!==void 0&&(q.viewport=he),R.toneMapping=se}function bl(C,k,j){let q=k.isScene===!0?k.overrideMaterial:null;for(let X=0,At=C.length;X<At;X++){let Pt=C[X],{object:Tt,geometry:Dt,group:zt}=Pt,se=Pt.material;se.allowOverride===!0&&q!==null&&(se=q),Tt.layers.test(j.layers)&&Rp(Tt,k,j,Dt,se,zt)}}function Rp(C,k,j,q,X,At){L!==null&&X.isNodeMaterial&&L.setObject(C,X),C.onBeforeRender(R,k,j,q,X,At),C.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),X.onBeforeRender(R,k,j,q,C,At),X.transparent===!0&&X.side===We&&X.forceSinglePass===!1?(X.side=ti,X.needsUpdate=!0,R.renderBufferDirect(j,k,q,X,C,At),X.side=Ts,X.needsUpdate=!0,R.renderBufferDirect(j,k,q,X,C,At),X.side=We):R.renderBufferDirect(j,k,q,X,C,At),C.onAfterRender(R,k,j,q,X,At)}function Ml(C,k,j){k.isScene!==!0&&(k=ve);let q=$.get(C),X=w.state.lights,At=w.state.shadowsArray,Pt=X.state.version,Tt=yt.getParameters(C,X.state,At,k,j,w.state.lightProbeGridArray),Dt=yt.getProgramCacheKey(Tt),zt=q.programs;q.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?k.environment:null,q.fog=k.fog;let se=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;q.envMap=ht.get(C.envMap||q.environment,se),q.envMapRotation=q.environment!==null&&C.envMap===null?k.environmentRotation:C.envMapRotation,zt===void 0&&(C.addEventListener("dispose",Ln),zt=new Map,q.programs=zt);let he=zt.get(Dt);if(he!==void 0){if(q.currentProgram===he&&q.lightsStateVersion===Pt)return Pp(C,Tt),he}else Tt.uniforms=yt.getUniforms(C),L!==null&&C.isNodeMaterial&&L.build(C,j,Tt),C.onBeforeCompile(Tt,R),he=yt.acquireProgram(Tt,Dt),zt.set(Dt,he),q.uniforms=Tt.uniforms;let Nt=q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Nt.clippingPlanes=It.uniform),Pp(C,Tt),q.needsLights=wx(C),q.lightsStateVersion=Pt,q.needsLights&&(Nt.ambientLightColor.value=X.state.ambient,Nt.lightProbe.value=X.state.probe,Nt.sunLights.value=X.state.sun,Nt.sunLightShadows.value=X.state.sunShadow,Nt.directionalLights.value=X.state.directional,Nt.directionalLightShadows.value=X.state.directionalShadow,Nt.spotLights.value=X.state.spot,Nt.spotLightShadows.value=X.state.spotShadow,Nt.rectAreaLights.value=X.state.rectArea,Nt.ltc_1.value=X.state.rectAreaLTC1,Nt.ltc_2.value=X.state.rectAreaLTC2,Nt.pointLights.value=X.state.point,Nt.pointLightShadows.value=X.state.pointShadow,Nt.hemisphereLights.value=X.state.hemi,Nt.sunShadowMatrix.value=X.state.sunShadowMatrix,Nt.sunShadowCascade.value=X.state.sunShadowCascade,Nt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Nt.spotLightMatrix.value=X.state.spotLightMatrix,Nt.spotLightMap.value=X.state.spotLightMap,Nt.pointShadowMatrix.value=X.state.pointShadowMatrix),q.lightProbeGrid=w.state.lightProbeGridArray.length>0,q.currentProgram=he,q.uniformsList=null,he}function Cp(C){if(C.uniformsList===null){let k=C.currentProgram.getUniforms();C.uniformsList=io.seqWithValue(k.seq,C.uniforms)}return C.uniformsList}function Pp(C,k){let j=$.get(C);j.outputColorSpace=k.outputColorSpace,j.batching=k.batching,j.batchingColor=k.batchingColor,j.instancing=k.instancing,j.instancingColor=k.instancingColor,j.instancingMorph=k.instancingMorph,j.skinning=k.skinning,j.morphTargets=k.morphTargets,j.morphNormals=k.morphNormals,j.morphColors=k.morphColors,j.morphTargetsCount=k.morphTargetsCount,j.numClippingPlanes=k.numClippingPlanes,j.numIntersection=k.numClipIntersection,j.vertexAlphas=k.vertexAlphas,j.vertexTangents=k.vertexTangents,j.toneMapping=k.toneMapping}function yx(C,k){if(C.length===0)return null;if(C.length===1)return C[0].texture!==null?C[0]:null;y.setFromMatrixPosition(k.matrixWorld);for(let j=0,q=C.length;j<q;j++){let X=C[j];if(X.texture!==null&&X.boundingBox.containsPoint(y))return X}return null}function bx(C,k,j,q,X){k.isScene!==!0&&(k=ve),Q.resetTextureUnits();let At=k.fog,Pt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?k.environment:null,Tt=G===null?R.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:ae.workingColorSpace,Dt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,zt=ht.get(q.envMap||Pt,Dt),se=q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,he=!!j.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Nt=!!j.morphAttributes.position,be=!!j.morphAttributes.normal,si=!!j.morphAttributes.color,Ue=Sn;q.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Ue=R.toneMapping);let Pe=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ti=Pe!==void 0?Pe.length:0,Ct=$.get(q),Ni=w.state.lights;if(Ht===!0&&(Xt===!0||C!==K)){let Le=C===K&&q.id===W;It.setState(q,C,Le)}let ge=!1;q.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==Ni.state.version||Ct.outputColorSpace!==Tt||X.isBatchedMesh&&Ct.batching===!1||!X.isBatchedMesh&&Ct.batching===!0||X.isBatchedMesh&&Ct.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ct.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ct.instancing===!1||!X.isInstancedMesh&&Ct.instancing===!0||X.isSkinnedMesh&&Ct.skinning===!1||!X.isSkinnedMesh&&Ct.skinning===!0||X.isInstancedMesh&&Ct.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ct.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ct.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ct.instancingMorph===!1&&X.morphTexture!==null||Ct.envMap!==zt||q.fog===!0&&Ct.fog!==At||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==It.numPlanes||Ct.numIntersection!==It.numIntersection)||Ct.vertexAlphas!==se||Ct.vertexTangents!==he||Ct.morphTargets!==Nt||Ct.morphNormals!==be||Ct.morphColors!==si||Ct.toneMapping!==Ue||Ct.morphTargetsCount!==Ti||!!Ct.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(ge=!0):(ge=!0,Ct.__version=q.version);let rn=Ct.currentProgram;ge===!0&&(rn=Ml(q,k,X),L&&q.isNodeMaterial&&L.onUpdateProgram(q,rn,Ct));let Dn=!1,hs=!1,pr=!1,Ae=rn.getUniforms(),Je=Ct.uniforms;if(A.useProgram(rn.program)&&(Dn=!0,hs=!0,pr=!0),q.id!==W&&(W=q.id,hs=!0),Ct.needsLights){let Le=yx(w.state.lightProbeGridArray,X);Ct.lightProbeGrid!==Le&&(Ct.lightProbeGrid=Le,hs=!0)}if(Dn||K!==C){A.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ae.setValue(F,"projectionMatrix",C.projectionMatrix),Ae.setValue(F,"viewMatrix",C.matrixWorldInverse);let ds=Ae.map.cameraPosition;ds!==void 0&&ds.setValue(F,ue.setFromMatrixPosition(C.matrixWorld)),D.logarithmicDepthBuffer&&Ae.setValue(F,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ae.setValue(F,"isOrthographic",C.isOrthographicCamera===!0),K!==C&&(K=C,hs=!0,pr=!0)}if(Ct.needsLights&&(Ni.state.sunShadowMap.length>0&&Ae.setValue(F,"sunShadowMap",Ni.state.sunShadowMap,Q),Ni.state.directionalShadowMap.length>0&&Ae.setValue(F,"directionalShadowMap",Ni.state.directionalShadowMap,Q),Ni.state.spotShadowMap.length>0&&Ae.setValue(F,"spotShadowMap",Ni.state.spotShadowMap,Q),Ni.state.pointShadowMap.length>0&&Ae.setValue(F,"pointShadowMap",Ni.state.pointShadowMap,Q)),X.isSkinnedMesh){Ae.setOptional(F,X,"bindMatrix"),Ae.setOptional(F,X,"bindMatrixInverse");let Le=X.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),Ae.setValue(F,"boneTexture",Le.boneTexture,Q))}X.isBatchedMesh&&(Ae.setOptional(F,X,"batchingTexture"),Ae.setValue(F,"batchingTexture",X._matricesTexture,Q),Ae.setOptional(F,X,"batchingIdTexture"),Ae.setValue(F,"batchingIdTexture",X._indirectTexture,Q),Ae.setOptional(F,X,"batchingColorTexture"),X._colorsTexture!==null&&Ae.setValue(F,"batchingColorTexture",X._colorsTexture,Q));let us=j.morphAttributes;if((us.position!==void 0||us.normal!==void 0||us.color!==void 0)&&z.update(X,j,rn),(hs||Ct.receiveShadow!==X.receiveShadow)&&(Ct.receiveShadow=X.receiveShadow,Ae.setValue(F,"receiveShadow",X.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&k.environment!==null&&(Je.envMapIntensity.value=k.environmentIntensity),Je.dfgLUT!==void 0&&(Je.dfgLUT.value=MM()),hs){if(Ae.setValue(F,"toneMappingExposure",R.toneMappingExposure),Ct.needsLights&&Mx(Je,pr),At&&q.fog===!0&&Ft.refreshFogUniforms(Je,At),Ft.refreshMaterialUniforms(Je,q,Z,Y,w.state.transmissionRenderTarget[C.id]),Ct.needsLights&&Ct.lightProbeGrid){let Le=Ct.lightProbeGrid;Je.probesSH.value=Le.texture,Je.probesMin.value.copy(Le.boundingBox.min),Je.probesMax.value.copy(Le.boundingBox.max),Je.probesResolution.value.copy(Le.resolution)}io.upload(F,Cp(Ct),Je,Q)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(io.upload(F,Cp(Ct),Je,Q),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ae.setValue(F,"center",X.center),Ae.setValue(F,"modelViewMatrix",X.modelViewMatrix),Ae.setValue(F,"normalMatrix",X.normalMatrix),Ae.setValue(F,"modelMatrix",X.matrixWorld),q.uniformsGroups!==void 0){let Le=q.uniformsGroups;for(let ds=0,mr=Le.length;ds<mr;ds++){let Lp=Le[ds];at.update(Lp,rn),at.bind(Lp,rn)}}return rn}function Mx(C,k){C.ambientLightColor.needsUpdate=k,C.lightProbe.needsUpdate=k,C.sunLights.needsUpdate=k,C.sunLightShadows.needsUpdate=k,C.directionalLights.needsUpdate=k,C.directionalLightShadows.needsUpdate=k,C.pointLights.needsUpdate=k,C.pointLightShadows.needsUpdate=k,C.spotLights.needsUpdate=k,C.spotLightShadows.needsUpdate=k,C.rectAreaLights.needsUpdate=k,C.hemisphereLights.needsUpdate=k}function wx(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(C,k,j){let q=$.get(C);q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),$.get(C.texture).__webglTexture=k,$.get(C.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:j,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,k){let j=$.get(C);j.__webglFramebuffer=k,j.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(C,k=0,j=0){G=C,O=k,B=j;let q=null,X=!1,At=!1;if(C){let Tt=$.get(C);if(Tt.__useDefaultFramebuffer!==void 0){A.bindFramebuffer(F.FRAMEBUFFER,Tt.__webglFramebuffer),tt.copy(C.viewport),J.copy(C.scissor),it=C.scissorTest,A.viewport(tt),A.scissor(J),A.setScissorTest(it),W=-1;return}else if(Tt.__webglFramebuffer===void 0)Q.setupRenderTarget(C);else if(Tt.__hasExternalTextures)Q.rebindTextures(C,$.get(C.texture).__webglTexture,$.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let se=C.depthTexture;if(Tt.__boundDepthTexture!==se){if(se!==null&&$.has(se)&&(C.width!==se.image.width||C.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Q.setupDepthRenderbuffer(C)}}let Dt=C.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(At=!0);let zt=$.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(zt[k])?q=zt[k][j]:q=zt[k],X=!0):C.samples>0&&Q.useMultisampledRTT(C)===!1?q=$.get(C).__webglMultisampledFramebuffer:Array.isArray(zt)?q=zt[j]:q=zt,tt.copy(C.viewport),J.copy(C.scissor),it=C.scissorTest}else tt.copy(_t).multiplyScalar(Z).floor(),J.copy(H).multiplyScalar(Z).floor(),it=Mt;if(j!==0&&(q=N),A.bindFramebuffer(F.FRAMEBUFFER,q)&&A.drawBuffers(C,q),A.viewport(tt),A.scissor(J),A.setScissorTest(it),X){let Tt=$.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+k,Tt.__webglTexture,j)}else if(At){let Tt=k;for(let Dt=0;Dt<C.textures.length;Dt++){let zt=$.get(C.textures[Dt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Dt,zt.__webglTexture,j,Tt)}}else if(C!==null&&j!==0){let Tt=$.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Tt.__webglTexture,j)}W=-1};function Ip(C){let k=$.get(C);return(k.__readFormat!==C.format||k.__readType!==C.type)&&(k.__readFormat=C.format,k.__readType=C.type,k.__formatReadable=D.textureFormatReadable(C.format),k.__typeReadable=D.textureTypeReadable(C.type)),k}this.readRenderTargetPixels=function(C,k,j,q,X,At,Pt,Tt=0){if(!(C&&C.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=$.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Pt!==void 0&&(Dt=Dt[Pt]),Dt){A.bindFramebuffer(F.FRAMEBUFFER,Dt);try{let zt=C.textures[Tt],se=zt.format,he=zt.type;C.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Tt);let Nt=Ip(zt);if(Nt.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Nt.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=C.width-q&&j>=0&&j<=C.height-X&&F.readPixels(k,j,q,X,St.convert(se),St.convert(he),At)}finally{let zt=G!==null?$.get(G).__webglFramebuffer:null;A.bindFramebuffer(F.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(C,k,j,q,X,At,Pt,Tt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=$.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Pt!==void 0&&(Dt=Dt[Pt]),Dt)if(k>=0&&k<=C.width-q&&j>=0&&j<=C.height-X){A.bindFramebuffer(F.FRAMEBUFFER,Dt);let zt=C.textures[Tt],se=zt.format,he=zt.type;C.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Tt);let Nt=Ip(zt);if(Nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let be=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,be),F.bufferData(F.PIXEL_PACK_BUFFER,At.byteLength,F.STREAM_READ),F.readPixels(k,j,q,X,St.convert(se),St.convert(he),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let si=G!==null?$.get(G).__webglFramebuffer:null;A.bindFramebuffer(F.FRAMEBUFFER,si);let Ue=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Y0(F,Ue,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,be),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,At),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(be),F.deleteSync(Ue),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,k=null,j=0){let q=Math.pow(2,-j),X=Math.floor(C.image.width*q),At=Math.floor(C.image.height*q),Pt=k!==null?k.x:0,Tt=k!==null?k.y:0;Q.setTexture2D(C,0),F.copyTexSubImage2D(F.TEXTURE_2D,j,0,0,Pt,Tt,X,At),A.unbindTexture()},this.copyTextureToTexture=function(C,k,j=null,q=null,X=0,At=0){let Pt,Tt,Dt,zt,se,he,Nt,be,si,Ue=C.isCompressedTexture?C.mipmaps[At]:C.image;if(j!==null)Pt=j.max.x-j.min.x,Tt=j.max.y-j.min.y,Dt=j.isBox3?j.max.z-j.min.z:1,zt=j.min.x,se=j.min.y,he=j.isBox3?j.min.z:0;else{let Je=Math.pow(2,-X);Pt=Math.floor(Ue.width*Je),Tt=Math.floor(Ue.height*Je),C.isDataArrayTexture?Dt=Ue.depth:C.isData3DTexture?Dt=Math.floor(Ue.depth*Je):Dt=1,zt=0,se=0,he=0}q!==null?(Nt=q.x,be=q.y,si=q.z):(Nt=0,be=0,si=0);let Pe=St.convert(k.format),Ti=St.convert(k.type),Ct;k.isData3DTexture?(Q.setTexture3D(k,0),Ct=F.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Q.setTexture2DArray(k,0),Ct=F.TEXTURE_2D_ARRAY):(Q.setTexture2D(k,0),Ct=F.TEXTURE_2D),A.activeTexture(F.TEXTURE0),A.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,k.flipY),A.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),A.pixelStorei(F.UNPACK_ALIGNMENT,k.unpackAlignment);let Ni=A.getParameter(F.UNPACK_ROW_LENGTH),ge=A.getParameter(F.UNPACK_IMAGE_HEIGHT),rn=A.getParameter(F.UNPACK_SKIP_PIXELS),Dn=A.getParameter(F.UNPACK_SKIP_ROWS),hs=A.getParameter(F.UNPACK_SKIP_IMAGES);A.pixelStorei(F.UNPACK_ROW_LENGTH,Ue.width),A.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ue.height),A.pixelStorei(F.UNPACK_SKIP_PIXELS,zt),A.pixelStorei(F.UNPACK_SKIP_ROWS,se),A.pixelStorei(F.UNPACK_SKIP_IMAGES,he);let pr=C.isDataArrayTexture||C.isData3DTexture,Ae=k.isDataArrayTexture||k.isData3DTexture;if(C.isDepthTexture){let Je=$.get(C),us=$.get(k),Le=$.get(Je.__renderTarget),ds=$.get(us.__renderTarget);A.bindFramebuffer(F.READ_FRAMEBUFFER,Le.__webglFramebuffer),A.bindFramebuffer(F.DRAW_FRAMEBUFFER,ds.__webglFramebuffer);for(let mr=0;mr<Dt;mr++)pr&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,$.get(C).__webglTexture,X,he+mr),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,$.get(k).__webglTexture,At,si+mr)),F.blitFramebuffer(zt,se,Pt,Tt,Nt,be,Pt,Tt,F.DEPTH_BUFFER_BIT,F.NEAREST);A.bindFramebuffer(F.READ_FRAMEBUFFER,null),A.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(X!==0||C.isRenderTargetTexture||$.has(C)){let Je=$.get(C),us=$.get(k);A.bindFramebuffer(F.READ_FRAMEBUFFER,I),A.bindFramebuffer(F.DRAW_FRAMEBUFFER,U);for(let Le=0;Le<Dt;Le++)pr?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Je.__webglTexture,X,he+Le):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Je.__webglTexture,X),Ae?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,us.__webglTexture,At,si+Le):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,us.__webglTexture,At),X!==0?F.blitFramebuffer(zt,se,Pt,Tt,Nt,be,Pt,Tt,F.COLOR_BUFFER_BIT,F.NEAREST):Ae?F.copyTexSubImage3D(Ct,At,Nt,be,si+Le,zt,se,Pt,Tt):F.copyTexSubImage2D(Ct,At,Nt,be,zt,se,Pt,Tt);A.bindFramebuffer(F.READ_FRAMEBUFFER,null),A.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ae?C.isDataTexture||C.isData3DTexture?F.texSubImage3D(Ct,At,Nt,be,si,Pt,Tt,Dt,Pe,Ti,Ue.data):k.isCompressedArrayTexture?F.compressedTexSubImage3D(Ct,At,Nt,be,si,Pt,Tt,Dt,Pe,Ue.data):F.texSubImage3D(Ct,At,Nt,be,si,Pt,Tt,Dt,Pe,Ti,Ue):C.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,At,Nt,be,Pt,Tt,Pe,Ti,Ue.data):C.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,At,Nt,be,Ue.width,Ue.height,Pe,Ue.data):F.texSubImage2D(F.TEXTURE_2D,At,Nt,be,Pt,Tt,Pe,Ti,Ue);A.pixelStorei(F.UNPACK_ROW_LENGTH,Ni),A.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ge),A.pixelStorei(F.UNPACK_SKIP_PIXELS,rn),A.pixelStorei(F.UNPACK_SKIP_ROWS,Dn),A.pixelStorei(F.UNPACK_SKIP_IMAGES,hs),At===0&&k.generateMipmaps&&F.generateMipmap(Ct),A.unbindTexture()},this.initRenderTarget=function(C){$.get(C).__webglFramebuffer===void 0&&Q.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Q.setTextureCube(C,0):C.isData3DTexture?Q.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Q.setTexture2DArray(C,0):Q.setTexture2D(C,0),A.unbindTexture()},this.resetState=function(){O=0,B=0,G=null,A.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var ro=n=>Math.min(1,Math.max(0,n)),ns=(n,t,e)=>n+(t-n)*e,oo=(n,t,e)=>{let i=ro((e-n)/(t-n));return i*i*(3-2*i)};var Qt={hold:-5.75,orlop:-1.15,lower:1,middle:3.1,upper:5.2,qd:7.25,poop:9.15},Ls=1.2,Vi=15.6,pe=-13.4;function De(n){let t=(n-2)/28;return .85*t*t}function ut(n,t){return Qt[n]+De(t)}function Ee(n){let t=8.65+De(n);return t+=1.9*oo(pe+1,pe-1,n),t+=.35*oo(-25,-29.5,n),t}function _i(n){if(n<2){let t=ro((n- -7.4)/9.4);return 24.75+4.3*(1-(1-t)*(1-t))}return 29.05+.06*(n-2)}var Rf=1.6;function gi(n){if(n<Rf){let t=ro((n- -7.4)/(Rf- -7.4));return ns(-25.75,-27.65,t)}return-27.65-1.1*oo(Rf,4.5,n)-.11*Math.max(0,n-4.5)}function Ds(n){if(n<=-7.4)return 0;if(n<1.6){let e=(1.6-n)/9;return 7.9*Math.pow(1-Math.pow(e,2.4),1/2.4)}let t=(n-1.6)/(13-1.6);return 7.9*(1-.17*Math.pow(t,1.6))}function Wa(n){return .8*oo(-2.4,2.4,n)}var Rm=.25;function Cm(n,t){let e=Ds(t)*Wa(t);return gi(t)-.45*oo(1,3,t)*(1-(e>0?Math.min(1,(n/e)**2):1))}var Am=.27,ao=[["middle",.45,1.75],["upper",.45,1.75],["qd",.4,1.6]].map(([n,t,e])=>{let i=ut(n,-28.5),s=i+t,r=i+e,o=Ds((s+r)/2)*Wa((s+r)/2)-.55,a=(2*o+Am)/9;return{deck:n,lo:s,hi:r,step:a,panes:Array.from({length:9},(l,c)=>[-o+c*a,-o+(c+1)*a-Am])}}),wi={x0:-28.4,x1:-23.45,out:1,round:1,rake:.08,wall:.08,decks:["middle","upper"],door:{x:-24.55,w:.84,lo:.2,hi:1.63},floor:[-26.85,-24.2]},Pm=n=>n>wi.x1?0:wi.out*Math.sqrt(1-ro((n-wi.x1+wi.round)/wi.round)**2);function Ih(n,t){let e=oo(-6.5,1.5,t),i=ns(.58,.73,e);if(n>i){let r=ro((n-i)/(1-i)),o=ns(1.7,2.2,e),a=ns(1.05,.46,e);return Math.pow(Math.max(0,1-Math.pow(r,o)),a)}let s=ns(.44,.24,e);if(n<s){let r=ro((s-n)/s),o=ns(1.6,2,e),a=ns(1.15,.65,e),l=Wa(t);return l+(1-l)*Math.pow(Math.max(0,1-Math.pow(r,o)),a)}return 1}function mt(n,t){let e=gi(t),i=_i(t);return n<e||n>i?0:Ds(t)*Ih((n-e)/(i-e),t)}var ss=-31,lo=31,Ns=-10,rs=14;var co=[{name:"lower",deck:"lower",count:15,x0:-20.4,dx:3,cy:.82,w:1.05,h:.95,lid:!0,bore:.165,len:3,reach:1.5},{name:"middle",deck:"middle",count:14,x0:-21,dx:3.05,cy:.78,w:.95,h:.86,lid:!0,bore:.15,len:2.9,reach:1.42},{name:"upper",deck:"upper",count:15,x0:-21,dx:3.05,cy:.74,w:.85,h:.8,lid:!0,bore:.12,len:2.6,reach:1.3},{name:"qd",deck:"qd",count:6,x0:-20.4,dx:3,cy:.68,w:.75,h:.7,lid:!1,bore:.12,len:2.2,reach:1.19},{name:"fc",deck:"qd",count:1,x0:18.6,dx:3,cy:.68,w:.75,h:.7,lid:!1,bore:.12,len:2.2,reach:1.19},{name:"carronade",deck:"qd",count:1,x0:21.4,dx:3,cy:.66,w:.85,h:.75,lid:!1,bore:.2,len:1.6,reach:1.25,carronade:!0}];function yi(){let n=[];for(let t of co)for(let e=0;e<t.count;e++){let i=t.x0+e*t.dx;n.push({tier:t,x:i,y:Qt[t.deck]+t.cy+De(i)})}return n}var bi=[{name:"after hatch",x:-8.4,w:2.2,d:2},{name:"main hatch",x:1.8,w:2.6,d:2.4},{name:"main ladderway",x:6,w:2.4,d:2.4,ladder:!0},{name:"fore ladderway",x:10.2,w:3,d:2.6,ladder:!0},{name:"fore hatch",x:13.6,w:1.8,d:1.8},{name:"forward hatch",x:18.2,w:2.2,d:2},{name:"after ladderway",x:-12.2,w:2,d:1.6,ladder:!0}],qa={name:"skylight",x:-8.8,w:2.2,d:1.6},ho={rise:.235,width:.76,rope:.8,sag:.13,coaming:.31};function Im(n,t=1){let e=t*(n.d/2-.14);return{x:n.x+t*(n.w/4+.03),zFoot:e-t*1.05,zTop:e,side:t}}var Di=-5.3;function Lm(){let n=bi.find(e=>e.name==="main hatch"),t=n.d/2-.14;return{x:n.x,zFoot:t-1.9,zTop:t,side:1,hatch:n}}var Lh=[{from:"upper",to:"qd",x:Ls+2.2,run:-2,z:2.6},{from:"upper",to:"qd",x:Vi-2.2,run:2,z:2.6},{from:"qd",to:"poop",x:pe+2.3,run:-2,z:3.4}],Dm=2.5,Nm=co.slice(0,3).map(n=>{let t=Qt[n.deck]+n.cy;return[t-n.h/2-.2,t+n.h/2+.2]}),os=.45,wM={orlop:[-26.2,26.8],lower:[-26.5,27.3],middle:[-26.8,27.4],upper:[-27,27.4],qd:[-27.5,27.6],poop:[-28.2,pe]},so=1.25,Um={orlop:.43,lower:.43,middle:.43,upper:.43,qd:.38,poop:.3},Dh=(n,t)=>{let[e,i]=wM[n],s=Math.ceil((i-e-.4)/so)-1;return e+.4+so*Math.max(0,Math.min(s,Math.round((t-e-.4)/so)))},Gi={x:19.775,z:1.6},Xa={x:20.275,z:0},li={fore:{x:22.75,scale:.9,rake:0},main:{x:-2.45,scale:1,rake:.035},mizzen:{x:-19.15,scale:.72,rake:.052}},km={main:{course:31.19,topsail:22.25,topgallant:14.86,royal:10.97},fore:{course:27.15,topsail:19.66,topgallant:13.11,royal:9.75},mizzen:{course:19.66,topsail:14.94,topgallant:9.98,royal:7.32}},Fm=Object.fromEntries([["orlop","lower"],["lower","middle"],["middle","upper"]].map(([n,t])=>{let e=[];for(let i=-20;i<20;i+=2.5){let s=Dh(t,i)+(n==="middle"&&i===-15?so:0);bi.some(r=>Math.abs(s-r.x)<r.w/2+.3)||n==="orlop"&&(s<-14||s>15)||n==="lower"&&s<-19||Object.values(li).some(r=>Math.abs(s-r.x)<.75)||[-6.4,3.7].some(r=>n!=="orlop"&&Math.abs(s-r)<1.1)||e.push(s)}return[n,e]})),Cf=-.0068;var zi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},SM=new hn(-1,1,1,-1,0,1),Pf=class extends Zt{constructor(){super(),this.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Kt([0,2,0,0,2,0],2))}},EM=new Pf,dn=class{constructor(t){this._mesh=new Bt(EM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,SM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Vn={value:null},Ya=[[1.6,.4],[1.2,.6],[.1,.1],[1/3,1/6],[.5,.5],[.6,.6],[.9,.9]],TM=`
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
void main() { vec3 s = surfaceAt(vUv); outColor = vec4(s.x * 1000.0, s.yz, 1.0); }`,AM=`
precision highp float; precision highp int;
in vec2 vUv; out vec4 outColor;
uniform sampler2D uFrom; uniform vec2 uTile;
void main() {
  ivec2 N = textureSize(uFrom, 0), p = ivec2(gl_FragCoord.xy), dx = ivec2(1, 0), dy = ivec2(0, 1);
  #define H(q) texelFetch(uFrom, ((q) + N) % N, 0).x
  vec2 slope = vec2(H(p + dx) - H(p - dx), H(p + dy) - H(p - dy)) * 0.001 * vec2(N) / (2.0 * uTile);
  outColor = vec4(clamp(slope * 0.5 + 0.5, 0.0, 1.0), clamp(texelFetch(uFrom, p, 0).yz, 0.0, 1.0));
}`;function Om(n,t){n.extensions.get("EXT_color_buffer_float"),n.extensions.get("EXT_color_buffer_half_float");let e=new Ko(t,t,Ya.length,{depthBuffer:!1,generateMipmaps:!0,wrapS:di,wrapT:di,minFilter:zn,magFilter:fi,anisotropy:t>512?8:4}),i=new Re(t,t,{type:Ge,depthBuffer:!1,minFilter:He,magFilter:He}),s=(l,c)=>new de({glslVersion:Ba,depthTest:!1,depthWrite:!1,toneMapped:!1,fragmentShader:l,vertexShader:"out vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",...c}),r=new dn,o=n.getRenderTarget(),a=s(AM,{uniforms:{uFrom:{value:i.texture},uTile:{value:new ot}}});Ya.forEach((l,c)=>{let u=r.material=s(TM,{defines:{LAYER:c}});n.setRenderTarget(i),r.render(n),u.dispose(),r.material=a,a.uniforms.uTile.value.set(...l),e.texture.generateMipmaps=c===Ya.length-1,n.setRenderTarget(e,c),r.render(n)}),n.setRenderTarget(o),r.dispose(),a.dispose(),i.dispose(),Vn.value=e.texture}var zm=n=>n.toFixed(5),as=`
uniform sampler2DArray uDetail;
const vec2 TILE[${Ya.length}] = vec2[](${Ya.map(([n,t])=>`vec2(${zm(1/n)}, ${zm(1/t)})`).join(", ")});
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
}`;var Nh=new Map;async function RM(n){let t=atob(n),e=new Uint8Array(t.length);for(let i=0;i<t.length;i++)e[i]=t.charCodeAt(i);return new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}var CM=new Uint16Array(256).map((n,t)=>{let e=t/255;return Math.round((e<=.04045?e/12.92:((e+.055)/1.055)**2.4)*65535)});function PM(n){let t=new DataView(n).getUint32(4,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(n,8,t)));for(let i of e){let s=i.v,r=i.b?3:2,o=new Uint8Array(n,8+t+i.o,s*20+i.i*r),a=new Float32Array(s*3),l=new Float32Array(s*2),c=new Int8Array(s*4),u=new Uint16Array(s*4),d=new Uint8Array(s*4),p=(f,h,x,_,y,b)=>{for(let w=0,S=0,M=2*f*s,E=M+s;w<s;w++)S=S+(o[M+w]|o[E+w]<<8)&65535,h[w*x+_]=y+S/65535*b},m=(f,h)=>{for(let x=0,_=0,y=(10+f)*s;x<s;x++)_=_+o[y+x]&255,h(x,_)};for(let f=0;f<3;f++)p(f,a,3,f,i.lo[f],i.sc[f]);for(let f=0;f<2;f++)p(3+f,l,2,f,i.ul[f],i.us[f]);for(let f=0;f<3;f++)m(f,(h,x)=>{c[h*4+f]=x<<24>>24}),m(3+f,(h,x)=>{u[h*4+f]=CM[x]});for(let f=0;f<4;f++)m(6+f,(h,x)=>{d[h*4+f]=x});let g=i.b?new Uint32Array(i.i):new Uint16Array(i.i);for(let f=0,h=0,x=s*20;f<i.i;f++){let _=h-(o[x+f]|o[x+i.i+f]<<8|(i.b?o[x+2*i.i+f]<<16:0));g[f]=_,_===h&&h++}let v=new Zt;v.setAttribute("position",new te(a,3)),v.setAttribute("normal",new te(c,4,!0)),v.setAttribute("uv",new te(l,2)),v.setAttribute("color",new te(u,4,!0));for(let f=3;f<u.length;f+=4)u[f]=65535;v.setAttribute("surf",new te(d,4,!0)),v.setIndex(new te(g,1)),v.computeBoundingBox(),v.computeBoundingSphere(),v.name=i.n,Nh.set(i.n,{geo:v,meta:i})}}async function Bm(){let n=window.VICTORY_ASSETS;if(!n)throw new Error('dist/assets.js is missing: run "npm run assets"');for(let t of await Promise.all(Object.values(n).map(RM)))PM(t);window.VICTORY_ASSETS=null;for(let t of window.VICTORY_SOLID||[])Nh.has(t)&&!An(t).meta.alive&&($a(t).userData.closed=!0)}function An(n){let t=Nh.get(n);if(!t)throw new Error(`No model called ${n}`);return t}var $a=n=>An(n).geo;var Hm=()=>[...Nh.keys()];ee.lights_fragment_maps+=`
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
`;var ir={uSway:{value:new ot},uTime:{value:0}},Lf="transformed += transpose(mat3(instanceMatrix)) * vec3(uSway.y, 0.0, uSway.x) * min(0.0, transformed.y);",If={};function Wi(n="still"){if(If[n])return If[n];let t=n==="alive"||n==="figure",e=new Se({vertexColors:!0,roughness:1,metalness:1,emissive:"#ffffff",emissiveIntensity:.9});return e.name=`surface-${n}`,e.userData.hang=n==="hang",e.userData.people=t,e.onBeforeCompile=i=>{i.uniforms.uDetail=Vn,i.uniforms.uSway=ir.uSway,i.uniforms.uTime=ir.uTime,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 surf; varying vec4 vSurf; varying vec2 vGrain; varying vec3 vOwn; varying float vSeed; uniform vec2 uSway; uniform float uTime;`).replace("#include <color_vertex>",`vColor = color; vSurf = surf; vGrain = uv; vOwn = position; vSeed = 0.5;
#ifdef USE_INSTANCING
${t?"":"vSeed = fract(float(gl_InstanceID) * 0.618034 + 0.5); vGrain += vec2(7.3, 3.1) * vSeed;"} // no two of a kind cut from the same board
#endif
#ifdef USE_INSTANCING_COLOR
if (surf.w > 0.8) vColor.rgb *= instanceColor.rgb;
#endif`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
${n==="hang"?Lf:""}
${n==="alive"?`float ph = instanceMatrix[3].x * 2.7 + instanceMatrix[3].z * 4.1;
transformed.xz += vec2(sin(uTime * 0.8 + ph), cos(uTime * 0.63 + ph * 1.3)) * 0.012 * max(0.0, transformed.y);
transformed.y += sin(uTime * 1.7 + ph) * 0.003 * smoothstep(0.7, 1.3, transformed.y);`:""}
#endif`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vSurf; varying vec2 vGrain; varying vec3 vOwn; varying float vSeed; float gEdge, gMask, gFineness; vec2 gSlope, gAt;
${as}`).replace("#include <color_fragment>",`#include <color_fragment>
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
normal = tilted(normal, -vViewPosition, gSlope, gAt, gl_FrontFacing ? 1.0 : -1.0);`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance *= diffuseColor.rgb * step(0.4, vSurf.w) * step(vSurf.w, 0.6);")},e.customProgramCacheKey=()=>`surface-${n}`,If[n]=e}var Vm=()=>["still","hang","alive","figure"].map(Wi);function ii(n,t,{material:e,colors:i,shadow:s=!0,cull:r=!0}={}){let{geo:o,meta:a}=An(n),l=new Qe(o,e||Wi(a.hang?"hang":"still"),t.length);return t.forEach((c,u)=>l.setMatrixAt(u,c)),i&&i.forEach((c,u)=>l.setColorAt(u,c)),l.name=n,l.castShadow=s,l.receiveShadow=!0,l.frustumCulled=r,r&&t.length&&l.computeBoundingSphere(),l}function Fe(n,{shadow:t=!0,material:e}={}){let i=new Bt($a(n),e||Wi());return i.name=n,i.castShadow=t,i.receiveShadow=!0,i}var Uh={qd:"quarterdeck",upper:"upper",middle:"middle",lower:"lower",orlop:"orlop",hold:"hold"},Za={qd:"Quarterdeck and forecastle",upper:"Upper gun deck",middle:"Middle gun deck",lower:"Lower gun deck",orlop:"Orlop",hold:"Hold"},Gt={wp:'Wikipedia, "HMS Victory" (citing McGowan)',hv:"HMS Victory official site (archived deck pages)",nmrn:"National Museum of the Royal Navy",beatty:"Beatty, Authentic Narrative of the Death of Lord Nelson (1807)",mckay:"modellers' readings of McKay's plans"},en=[{deck:"upper",name:"Admiral's quarter gallery (starboard)",out:1,x0:-27.2,x1:-23.8,z0:7,z1:8.4,note:"A glazed closet hung out over the water, reached by a door from the great cabin. Quarter galleries gave officers light, a view along the ship's side, and a private privy: the seat of ease at the after end emptied straight into the sea.",source:"general practice in ships of the period; the fittings shown are assumed"},{deck:"upper",name:"Admiral's quarter gallery (larboard)",out:-1,x0:-27.2,x1:-23.8,z0:-8.4,z1:-7,note:"The larboard twin of the admiral's gallery, with its seat of ease aft and a washstand forward. The men had only the open seats at the ship's head.",source:"general practice in ships of the period; the fittings shown are assumed"},{deck:"middle",name:"Wardroom quarter gallery (starboard)",out:1,x0:-27.2,x1:-23.8,z0:7,z1:8.4,note:"The lower storey of the starboard gallery, opening from the First Lieutenant's cabin, who had the use of it.",source:"general practice in ships of the period; the fittings shown are assumed"},{deck:"middle",name:"Wardroom quarter gallery (larboard)",out:-1,x0:-27.2,x1:-23.8,z0:-8.4,z1:-7,note:"The lower storey of the larboard gallery, opening from the lieutenants' cabins.",source:"general practice in ships of the period; the fittings shown are assumed"},{deck:"qd",name:"Captain Hardy's day cabin",x0:-28.6,x1:-23.2,z0:-7,z1:7,walls:[["fore",7]],note:"The aftermost part of the quarterdeck, under the poop, lit by the stern windows. Hardy's day cabin held two guns, cleared away like the rest of the ship for battle.",source:`${Gt.wp}; photo captions`},{deck:"qd",name:"Captain's dining cabin",x0:-23.2,x1:-18,z0:-7,z1:-1.6,walls:[["stbd",2]],note:"Where the captain dined, often with his officers. Its exact side is not certain.",source:`photo captions; ${Gt.mckay}`},{deck:"qd",name:"Captain's bed place",x0:-23.2,x1:-19.5,z0:1.6,z1:7,walls:["fore",["port",1.5]],note:"Hardy's sleeping cabin, part of his quarters under the poop.",source:"photo captions (medium confidence)"},{deck:"qd",name:"Master's cabin",x0:-18,x1:-13.6,z0:-7,z1:-1.7,walls:[["stbd",2],"fore"],note:"The master was responsible for navigation. His cabin was on the larboard (port) side, beside the wheel.",source:`R. Fraser / P. Milford deck notes; ${Gt.mckay}`},{deck:"qd",name:"Secretary's cabin",x0:-18,x1:-13.6,z0:1.7,z1:7,walls:[["port",2],"fore"],note:"Nelson's secretary, John Scott, was killed early in the battle. His cabin was to starboard of the wheel.",source:"R. Fraser / P. Milford deck notes (medium confidence)"},{deck:"qd",name:"Wheel",obj:!0,x0:-15,x1:-14,z0:-1,z1:1,lx:-14.4,ly:2.4,note:"The double wheel stands under the overhang of the poop, with the binnacle (compass) forward of it. At Trafalgar the wheel was shot away and she was steered from the gunroom below.",source:`${Gt.hv}; ${Gt.beatty}`},{deck:"qd",name:"Where Nelson fell",x0:-9,x1:-7,z0:1,z1:3,ly:.6,note:"Nelson was shot by a French marksman in the mizzen top of the Redoutable at about 1:15 pm while walking the quarterdeck with Hardy. A brass plaque marks the spot today; its exact position here is approximate.",source:`${Gt.hv}; ${Gt.beatty}`},{deck:"qd",name:"Forecastle",x0:18,x1:22,z0:-1,z1:1,ly:1.8,note:"Two 12-pounders and two 68-pounder carronades, the belfry and the galley chimney. The bell struck the half-hours of each watch.",source:Gt.wp},{deck:"upper",name:"Great cabin",x0:-28.9,x1:-23.6,z0:-7.4,z1:7.4,walls:[["fore",7.4]],note:"Nelson's day cabin and office at the stern windows, where he wrote his last prayer on the morning of the battle. With the dining cabin and sleeping quarters it took up about a quarter of the deck. His coffin later stood in the after part of this cabin.",source:`${Gt.hv}; ${Gt.beatty}`},{deck:"upper",name:"Dining cabin",x0:-23.6,x1:-18.6,z0:-7.4,z1:7.4,walls:[["fore",5.5]],note:"Where Nelson entertained his captains: the 'Band of Brothers' dined here before Trafalgar.",source:Gt.hv},{deck:"upper",name:"Nelson's sleeping cabin",x0:-18.6,x1:-15.65,z0:1.2,z1:7.4,walls:[["port",1.7],"fore"],note:"Nelson's cot hung between two 12-pounders. Which side it was on is not recorded in the sources found; it is shown to starboard.",source:"R. Fraser / P. Milford deck notes (side not found)"},{deck:"upper",name:"Steerage (ante-room)",x0:-18.6,x1:-13.75,z0:-7.4,z1:1.2,walls:[["fore",6]],note:"An ante-room for the admiral's clerks and secretary, leading to the dining and day cabins.",source:Gt.hv},{deck:"upper",name:"Sick berth",x0:22.45,x1:27.4,z0:.6,z1:6,walls:[["aft",3],"port"],note:"Forward, in the bow under the forecastle, where the air was best. Cots hung over the guns; the surgeon worked just forward of the foremast. In battle the wounded were taken below to the cockpit instead. The side is uncertain.",source:`${Gt.nmrn}; ${Gt.mckay}`},{deck:"middle",name:"Wardroom",x0:-29.2,x1:-15.8,z0:-2.9,z1:2.9,walls:[["fore",2.9]],note:"The commissioned officers' mess, aft, with a long table over the rudder head and the officers' cabins along both sides.",source:`${Gt.wp}; ${Gt.mckay}`},{deck:"middle",name:"First Lieutenant's cabin",x0:-26.4,x1:-22.4,z0:2.9,z1:7.6,walls:[["port",3.5],"fore"],note:"On the starboard side, with the use of the starboard quarter gallery.",source:`${Gt.mckay} (low-medium confidence)`},{deck:"middle",name:"Officer's cabin",x0:-22.4,x1:-19.3,z0:2.9,z1:7.6,walls:[["port",2.6],"fore"],lx:-21.2,note:"One of seven small cabins of lieutenants and senior officers round the wardroom, separated by light partitions that could be taken down when the ship cleared for action.",source:Gt.mckay},{deck:"middle",name:"Officers' pantry",x0:-19.3,x1:-15.8,z0:2.9,z1:7.6,walls:[["port",2.75],"fore"],note:"The wardroom's pantry, around the mizzen mast.",source:`${Gt.mckay} (low-medium confidence)`},{deck:"middle",name:"Officers' cabins",x0:-26.4,x1:-15.8,z0:-7.6,z1:-2.9,walls:[["stbd",2]],note:"Lieutenants' cabins on the larboard side of the wardroom.",source:Gt.mckay},{deck:"middle",name:"Main capstan",obj:!0,x0:-7,x1:-5.8,z0:-.6,z1:.6,ly:1.7,note:"Abaft the mainmast. Its drumhead is on this deck, with a second drumhead below on the lower deck, so men on two decks could heave on the bars at once to weigh the anchors.",source:`${Gt.nmrn} conservation log`},{deck:"middle",name:"Jeer capstan",obj:!0,x0:3.1,x1:4.3,z0:-.6,z1:.6,ly:1.7,note:"Forward of the mainmast, used to sway up the heavy lower yards and for other heavy lifts.",source:`${Gt.nmrn} conservation log`},{deck:"middle",name:"Galley (Brodie stove)",x0:18.6,x1:22,z0:-2.2,z1:2.2,ly:1.6,note:"Just abaft the foremast, on a stone hearth. The iron Brodie stove cooked for some 820 men and distilled a little fresh water. The museum places it on this deck; the stove now aboard dates from the 1920s.",source:`${Gt.nmrn}; ${Gt.mckay}`},{deck:"middle",name:"Galley pantry",x0:16.2,x1:18.6,z0:-1.8,z1:1.8,walls:["aft",["port",1.2],["stbd",1.2]],note:"Behind (abaft) the galley.",source:Gt.mckay},{deck:"lower",name:"Gunroom",x0:-28.6,x1:-23.6,z0:-6.6,z1:6.6,walls:[["fore",8.2]],note:"Aft on this deck: the gunner's domain and the junior officers' mess, with the tiller sweeping overhead. Some sources put a gun room on the orlop instead. After the wheel was shot away Victory was steered from here.",source:`${Gt.wp} (Gunroom); ${Gt.beatty}`},{deck:"lower",name:"Crew messes",x0:-12,x1:12,z0:3.5,z1:5.5,lx:-4,lz:4.6,note:"About 600 men ate here and 460 slept, in hammocks slung from the beams in rows 14 inches wide. Messes of up to a dozen men ate at tables hung between the guns.",source:`${Gt.hv}; ${Gt.nmrn}`},{deck:"lower",name:"Chain pumps",obj:!0,x0:-1,x1:1,z0:1.4,z1:2.6,note:"Two chain pumps each side of the mainmast drew water from the well in the hold; there was also an elm-tree pump.",source:`on-board placard; ${Gt.mckay}`},{deck:"lower",name:"Riding bitts",obj:!0,x0:20,x1:21,z0:-1,z1:1,ly:1.4,note:"The great timbers that held the anchor cables. Their posts ran down to the hold. Forward of them, the hawse holes and the manger that caught water coming in with the cables.",source:Gt.mckay},{deck:"orlop",name:"Bread room",x0:-27,x1:-23.5,z0:-6,z1:6,walls:[["fore",9.5]],note:"Right aft, lined to keep out damp and rats: ship's biscuit for months at sea.",source:Gt.mckay},{deck:"orlop",name:"After hanging magazine",x0:-23.5,x1:-21.2,z0:-1.6,z1:1.6,walls:["aft","fore","port",["stbd",1.1]],note:"A small magazine for filled cartridges for the after guns.",source:Gt.mckay},{deck:"orlop",name:"Purser's store",x0:-23.5,x1:-20.2,z0:-6.5,z1:-1.6,walls:[["fore",2.5]],note:"The purser's stores and cabin: clothing, tobacco, soap and candles, sold to the men.",source:Gt.mckay},{deck:"orlop",name:"Marines' clothes store",x0:-20.2,x1:-18.2,z0:-6.5,z1:-1.6,walls:[["fore",2.5]],note:"Store for the uniforms and kit of the 146 Royal Marines aboard.",source:Gt.mckay},{deck:"orlop",name:"Steward's room",x0:-23.5,x1:-21.2,z0:1.6,z1:6.5,walls:[["fore",2.4]],note:"The steward issued provisions from the bread room and stores.",source:Gt.mckay},{deck:"orlop",name:"Surgeon's cabin",x0:-21.2,x1:-18.2,z0:1.6,z1:6.5,walls:[["fore",2.4]],note:"William Beatty, the surgeon, kept his cabin next to the cockpit.",source:`${Gt.mckay} (low-medium confidence)`},{deck:"orlop",name:"Cockpit",x0:-18.2,x1:-11,z0:-1.6,z1:1.6,ly:.9,note:"In battle the surgeon's station. Beatty's journal lists 102 wounded that day; he operated by lantern light below the waterline, safe from shot.",source:`${Gt.hv}; ${Gt.beatty}; National Archives, Beatty's journal`},{deck:"orlop",name:"Midshipmen's berth (where Nelson died)",x0:-17,x1:-11,z0:-6.4,z1:-1.6,walls:["aft","fore",["stbd",3]],lx:-13,lz:-3.6,note:"Nelson was carried to one of the midshipmen's berths on the larboard side, and died here at about 4:30 pm, three hours after he was shot. His last words were recorded by Beatty and the chaplain. A lantern marks the spot; it was moved about 6 m forward after Goodwin's study.",source:`${Gt.beatty}; ${Gt.nmrn}`},{deck:"orlop",name:"Pump room",x0:-4,x1:-1,z0:-1.5,z1:1.5,ly:.9,note:"Around the mainmast, over the well, where the pump chains ran down.",source:Gt.mckay},{deck:"orlop",name:"Cable tiers",x0:.5,x1:12,z0:2.6,z1:6,lx:6.5,lz:4.2,note:"The great hemp anchor cables were coiled down here on both sides when the anchors were up.",source:Gt.mckay},{deck:"orlop",name:"Boatswain's store",x0:14,x1:17.5,z0:1.6,z1:6,walls:["aft",["port",1.8],"fore"],note:"The boatswain's cabin and store: spare rope, blocks and rigging stores.",source:Gt.mckay},{deck:"orlop",name:"Carpenter's workshop",x0:14,x1:17.5,z0:-6,z1:-1.6,walls:["aft",["stbd",1.8],"fore"],note:"The carpenter and his crew plugged shot holes from the carpenter's walk along the hull during the battle.",source:Gt.mckay},{deck:"orlop",name:"Sail room",x0:17.5,x1:20.6,z0:.4,z1:5.4,walls:[["port",1.5],"fore"],note:"Spare sails, kept forward and dry.",source:Gt.mckay},{deck:"orlop",name:"Rope and block room",x0:17.5,x1:20.6,z0:-5.4,z1:-.4,walls:[["stbd",1.5],"fore"],note:"Spare cordage and blocks.",source:Gt.mckay},{deck:"orlop",name:"Fore hanging magazine",x0:20.6,x1:23.6,z0:-1.8,z1:1.8,walls:[["aft",1.8],"fore","port","stbd"],note:"Filled cartridges ready for the forward guns, with ladders down to the grand magazine. The light-room entry was above the foremast step.",source:Gt.mckay},{deck:"hold",name:"After hold",x0:-20,x1:-4.5,z0:-4,z1:4,lx:-10,ly:1.4,note:"Seven compartments, among them the after powder room and the flour store.",source:`${Gt.mckay} (low-medium confidence)`},{deck:"hold",name:"Well and shot lockers",obj:!0,x0:-4.5,x1:-.5,z0:-1.8,z1:1.8,walls:["aft","fore","port","stbd"],note:"Around the foot of the mainmast: the well, where the pumps drew from, with the shot lockers forward and aft of it.",source:`${Gt.mckay}; Longridge`},{deck:"hold",name:"Main hold",x0:-.5,x1:15,z0:-4,z1:4,lx:7,ly:1.4,note:"Water casks bedded on iron and shingle ballast: enough fresh water for several months, with beer, salt beef and pork.",source:Gt.mckay},{deck:"hold",name:"Filling room",x0:15,x1:18,z0:-3,z1:3,walls:[["aft",3],["fore",3]],note:"Where powder was made up into cartridges, lit only from the light room through glass.",source:`${Gt.mckay}; ${Gt.wp}`},{deck:"hold",name:"Grand magazine",x0:18,x1:22.1,z0:-3,z1:3,walls:["fore"],note:"Forward, copper-lined, below the waterline. It held the ship's main stock of gunpowder; men wore felt slippers and nothing iron was allowed inside. The layout changed after 1805.",source:`${Gt.mckay}; ${Gt.wp}`}];var ci=.36,Fh=.5,kh=(n,t,e)=>{let i=mt(t,ut(n,t)+1)-ci;return Math.max(-i,Math.min(i,e))};function zh(){let n=[];for(let t of en)for(let e of t.walls||[]){let[i,s]=Array.isArray(e)?e:[e,null],r,o,a=0;if(i==="fore"||i==="aft"){let l=i==="fore"?t.x1:t.x0;r={x:l,z:kh(t.deck,l,t.z0)},o={x:l,z:kh(t.deck,l,t.z1)},a=r.z-t.z0}else{let l=i==="stbd"?t.z1:t.z0;r={x:t.x0,z:kh(t.deck,t.x0,l)},o={x:t.x1,z:kh(t.deck,t.x1,l)}}n.push({deck:t.deck,a:r,b:o,door:s==null?null:s-a})}return n}function nr(n,t){let e=document.createElement("canvas");return e.width=n,e.height=t,e}function hi(n=1){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function sr(n,{srgb:t=!0,repeat:e=!1,aniso:i=8}={}){let s=new Ci(n);return t&&(s.colorSpace=oi),e&&(s.wrapS=s.wrapT=di),s.anisotropy=i,s.needsUpdate=!0,s}var $e={black:"#2a2d30",ochre:"#cfa65a",red:"#a88a52",deck:"#b49c76",canvas:"#e8dfc8",copper:"#a8603a",gold:"#d4a640"};function qm(){let e=nr(4096,1024),i=e.getContext("2d"),s=hi(7),r=4096/(lo-ss),o=1024/(rs-Ns),a=m=>(m-ss)*r,l=m=>(rs-m)*o;i.fillStyle="rgb(128,128,128)",i.fillRect(0,0,4096,1024);let c=(m,g,v,f,h,x)=>{let y=(s()-.5)*.25,b=m;for(let w=0;w<14;w++){let S=w/14,M=g+f*S,E=f/14+.6,R=v*(.55+.7*S);b+=(s()-.5)*v*.22+y*v*.2;let P=i.createLinearGradient(b-R,0,b+R,0),L=x*(1-S)**1.3;P.addColorStop(0,`rgba(${h},0)`),P.addColorStop(.35+s()*.3,`rgba(${h},${L})`),P.addColorStop(1,`rgba(${h},0)`),i.fillStyle=P,i.fillRect(b-R,M,R*2,E)}},u="46,34,22",d="92,44,18",p="176,176,168";for(let m of yi()){let g=m.tier,v=a(m.x-g.w/2),f=g.w*r,h=l(m.y-De(m.x)-g.h/2);for(let x=0;x<9;x++)c(v+s()*f,h,2+s()*7,(.25+s()*s()*1.9)*o,u,.25+s()*.4);for(let x of[.22,.78])s()<.75&&c(v+f*x,h-g.h*o,2+s()*3,(.9+s()*1.1)*o,d,.3+s()*.35)}for(let m of["lower","middle","upper"])for(let g=-24;g<24;g+=4.6){let v=a(g+(m==="middle"?1.5:0)),f=l(Qt[m]-.05);for(let h=0;h<4;h++)c(v+(s()-.5)*8,f,4+s()*7,(.8+s()*1.4)*o,h?u:d,.4+s()*.25);i.fillStyle="rgb(150,152,154)",i.beginPath(),i.ellipse(v,f,6.5,4.4,0,0,7),i.fill(),i.fillStyle="rgb(6,5,4)",i.beginPath(),i.ellipse(v,f,4,2.8,0,0,7),i.fill()}for(let m=0;m<700;m++)c(s()*4096,l(8.4-s()*8),1.5+s()*6,(.3+s()*1.4)*o,s()<.65?u:p,.05+s()*.16);return sr(e,{srgb:!1,aniso:16})}function Xm(){let e=nr(4096,1024),i=e.getContext("2d"),s=4096/(lo-ss),r=1024/(rs-Ns),o=c=>(c-ss)*s,a=c=>(rs-c)*r,l=(c,u,d)=>{i.fillStyle=d,i.fillRect(0,a(u),4096,a(c)-a(u))};l(Ns,Qt.orlop,"#7a6549"),l(Qt.orlop,Qt.lower,"#d8d0bd"),l(Qt.lower,rs,"#c9a965");for(let c of["orlop","lower","middle","upper","qd"])i.fillStyle="rgba(60,40,20,0.55)",i.fillRect(0,a(Qt[c]+.3),4096,.3*r),i.fillRect(0,a(Qt[c]-.25),4096,.25*r);for(let c of yi()){let u=c.tier,d=c.y-De(c.x),p=o(c.x-u.w/2),m=a(d+u.h/2);i.fillStyle="#9c7f48",i.fillRect(p,m,u.w*s,u.h*r),i.fillStyle="#120b06",i.fillRect(p+.08*s,m+.08*r,(u.w-.16)*s,(u.h-.16)*r)}return sr(e,{aniso:16})}var IM=-2.4,Gm=13.6;function Ym(n){let i=nr(2048,2048),s=i.getContext("2d"),r=c=>(Gm-c)/(Gm-IM)*2048,o=De(-28.5);s.fillStyle=$e.black,s.fillRect(0,0,2048,2048),s.fillStyle=$e.copper,s.fillRect(0,r(os),2048,2048);let a=c=>Qt[c]+o;s.fillStyle=$e.ochre,s.fillRect(0,r(a("middle")-.1),2048,.25/16*2048),s.font=`bold ${.55/16*2048}px Georgia, serif`,s.textAlign="center",s.textBaseline="middle",s.fillStyle=$e.gold,s.fillText("V I C T O R Y",2048/2,r(a("middle")-.75));for(let{lo:c,hi:u}of ao){let d=n((c+u)/2),p=m=>(m/(2*d)+.5)*2048;s.fillStyle=$e.ochre,s.fillRect(0,r(u+.4),2048,r(c-.45)-r(u+.4)),s.fillStyle="rgba(0,0,0,0.5)";for(let m=-d;m<d;m+=.22)s.fillRect(p(m),r(c-.08),3,r(c-.38)-r(c-.08))}let l=a("poop")+.02;return s.fillStyle=$e.black,s.fillRect(0,0,2048,r(l)),sr(i,{aniso:16})}function Wm(n,t,e,i,s){n.fillStyle="#1f2f6b",n.fillRect(t,e,i,s);let r=(o,a)=>{n.strokeStyle=a,n.lineWidth=o,n.beginPath(),n.moveTo(t,e),n.lineTo(t+i,e+s),n.moveTo(t+i,e),n.lineTo(t,e+s),n.stroke()};n.save(),n.beginPath(),n.rect(t,e,i,s),n.clip(),r(s*.2,"#fff"),r(s*.07,"#c8202f"),n.restore(),n.fillStyle="#fff",n.fillRect(t+i/2-s*.17,e,s*.34,s),n.fillRect(t,e+s/2-s*.17,i,s*.34),n.fillStyle="#c8202f",n.fillRect(t+i/2-s*.1,e,s*.2,s),n.fillRect(t,e+s/2-s*.1,i,s*.2)}function $m(n){let i=nr(512,256),s=i.getContext("2d");return n==="union"?Wm(s,0,0,512,256):n==="pennant"?(s.fillStyle="#fff",s.fillRect(0,0,512,256),s.fillStyle="#c8202f",s.fillRect(0,0,40,256),s.fillRect(0,256/2-18,40,36)):(s.fillStyle="#f4f2ec",s.fillRect(0,0,512,256),s.fillStyle="#c8202f",s.fillRect(512/2-20,0,40,256),s.fillRect(0,256/2-20,512,40),n==="ensign"&&Wm(s,0,0,512/2-20,256/2-20)),sr(i)}function Df(){let t=nr(128,128),e=t.getContext("2d"),i=hi(17);for(let s=0;s<18;s++){let r=64+(i()-.5)*128*.35,o=128/2+(i()-.5)*128*.35,a=128*(.18+i()*.2),l=e.createRadialGradient(r,o,0,r,o,a);l.addColorStop(0,"rgba(255,255,255,0.35)"),l.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=l,e.fillRect(0,0,128,128)}return sr(t)}function Zm(){let t=new Float32Array(65536),e=hi(23),i=[];for(let l=0;l<40;l++){let c=Math.round((e()-.5)*24),u=Math.round((e()-.5)*24);!c&&!u||i.push([c,u,e()*Math.PI*2,1/Math.hypot(c,u)])}for(let l=0;l<256;l++)for(let c=0;c<256;c++){let u=0;for(let[d,p,m,g]of i)u+=g*Math.sin((d*c+p*l)/256*Math.PI*2+m);t[l*256+c]=u}let s=nr(256,256),r=s.getContext("2d"),o=r.createImageData(256,256),a=2.2;for(let l=0;l<256;l++)for(let c=0;c<256;c++){let u=t[l*256+(c+1)%256]-t[l*256+(c-1+256)%256],d=t[(l+1)%256*256+c]-t[(l-1+256)%256*256+c],p=-u*a,m=-d*a,g=1,v=Math.hypot(p,m,g);p/=v,m/=v,g/=v;let f=(l*256+c)*4;o.data[f]=(p*.5+.5)*255,o.data[f+1]=(m*.5+.5)*255,o.data[f+2]=(g*.5+.5)*255,o.data[f+3]=255}return r.putImageData(o,0,0),sr(s,{srgb:!1,repeat:!0})}function jm(){let n=document.createElement("canvas");n.width=512,n.height=600;let t=n.getContext("2d"),e="#e2b33c",i="#b8202a",s="#1f3c8c",r=(c,u,d,p,m)=>{t.save(),t.translate(c,u),t.scale(d,d),p&&t.rotate(-.9),t.fillStyle=m,t.beginPath(),t.ellipse(0,0,.42,.17,0,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(-.45,-.12,.15,0,Math.PI*2),t.fill(),t.beginPath(),t.moveTo(-.6,-.12),t.lineTo(-.72,-.05),t.lineTo(-.58,-.02),t.fill(),t.lineWidth=.07,t.strokeStyle=m,t.lineCap="round";for(let[g,v]of[[-.28,-.4],[-.15,-.05],[.2,.12],[.32,.45]])t.beginPath(),t.moveTo(g,.08),t.lineTo(v,p?.42:.38),t.stroke();t.beginPath(),t.moveTo(.4,-.05),t.quadraticCurveTo(.75,-.2,.62,-.5),t.stroke(),t.beginPath(),t.arc(.6,-.52,.06,0,Math.PI*2),t.fill(),t.restore()},o=256,a=300;for(let[c,u]of[[0,0],[o,a]]){t.fillStyle=i,t.fillRect(c,u,o,a);for(let d=0;d<3;d++)r(c+o/2,u+60+d*85,120,!1,e)}t.fillStyle=e,t.fillRect(o,0,o,a),t.strokeStyle=i,t.lineWidth=5,t.strokeRect(o+18,18,o-36,a-36),t.strokeRect(o+30,30,o-60,a-60),r(o+o/2,a/2+10,170,!0,i),t.fillStyle=s,t.fillRect(0,a,o,a),t.strokeStyle=e,t.lineWidth=12,t.lineCap="round",t.beginPath(),t.moveTo(80,a+240),t.lineTo(80,a+70),t.quadraticCurveTo(150,a+40,190,a+90),t.lineTo(80,a+240),t.stroke(),t.lineWidth=3;for(let c=1;c<6;c++)t.beginPath(),t.moveTo(80+c*17,a+70+c*5),t.lineTo(80+c*17,a+240-c*25),t.stroke();t.fillStyle=i,t.beginPath(),t.moveTo(206,250),t.lineTo(306,250),t.lineTo(306,320),t.quadraticCurveTo(256,370,206,320),t.closePath(),t.fill(),t.fillStyle="#f0ece0",t.beginPath(),t.ellipse(256,300,26,12,-.3,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(234,282,8,14,.5,0,Math.PI*2),t.fill(),t.fillStyle=e,t.fillRect(226,232,60,14),t.strokeStyle="#d4a640",t.lineWidth=24,t.strokeRect(0,0,512,600);let l=new Ci(n);return l.colorSpace=oi,l.anisotropy=8,l}function Km(){let n=Qt.middle+De(-28.5)-.12,t=ao[2].hi+.2,e=t+.5,i=n-1.7,s=nr(64,1024),r=s.getContext("2d"),o=(a,l,c)=>{let u=d=>(e-d)/(e-i)*1024;r.fillStyle=c,r.fillRect(0,u(l),64,u(a)-u(l))};o(i,e,$e.ochre),o(i,n-.88,$e.black),o(n-.32,n-.02,$e.black);for(let{lo:a,hi:l}of ao)o(a-.4,a-.08,"#5a4526"),l<t-.5&&o(l+.12,l+.26,$e.black);return o(t+.03,e,"#6d7276"),sr(s,{aniso:8})}var Oh=new Set(["lower","middle","upper","qd"]),Bh={hold:"orlop",orlop:"lower",lower:"middle",middle:"upper",upper:"qd",qd:"poop"},LM=new T(0,1,0);function qe(n,t,e){if(n==="hold")return Di;let i=ut(n,t),s=Math.max(.5,mt(t,i+.25)-.1);return i+.1*(1-Math.min(1,(e/s)**2))}var ze=(n,t)=>mt(n,t)-ci,Vh=(n,t,e=9)=>qe(Bh[n],t,e)-Um[Bh[n]]-.005;function DM(n,t,e=.3){let i=Bh[n];return!i||i==="poop"&&t>pe||i==="qd"&&t>Ls&&t<Vi?!1:Math.abs(Dh(i,t)-t)<e}function Us(n,t,e,i=0,s=1,r=0,o=t,a=e){let c=(qe(n,o+.15,a)-qe(n,o-.15,a))/.3,u=(qe(n,o,a+.15)-qe(n,o,a-.15))/(2*.15),d=new T(-c,1,-u).normalize(),p=new T(Math.cos(i),0,-Math.sin(i));p.addScaledVector(d,-p.dot(d)).normalize();let m=qe(n,o,a)+(t-o)*c+(e-a)*u+r;return new lt().makeBasis(p,d,new T().crossVectors(p,d)).scale(new T(s,s,s)).setPosition(t,m,e)}function ja(n,{cleared:t,night:e,riding:i}){return n==="all"?!0:n==="riding"?i:n==="passage"?!i:n==="battle"?t:!t&&(n==="day"||n==="dark"===e)}var NM=[{cleared:!0},{night:!1},{night:!0}].map(n=>({riding:!0,cleared:!1,...n})),UM=(n,t)=>NM.some(e=>ja(n,e)&&ja(t,e)),Jm=(n,t,e)=>e==="day"&&["lower","middle","upper"].includes(t)&&/^m_(?!hammock|patient|marine|officer|nelson|surgeon)/.test(n)?"sun":e,Hh=class{constructor(){this.batches=new Map,this.solids=[],this.refused=[],this.crowded=[],this.lanterns=[],this.count=0,this.r=hi(1805)}footprint(t,e,i){let{lo:s,sc:r}=An(t).meta,o=e.elements,a=s[0]+r[0]/2,l=s[2]+r[2]/2;return{cx:o[12]+o[0]*a+o[8]*l,cz:o[14]+o[2]*a+o[10]*l,hx:r[0]/2*i,hz:r[2]/2*i,c:o[0]/i,s:o[2]/i,y0:o[13]+s[1]*i,y1:o[13]+(s[1]+r[1])*i}}clash(t,e,i,s=.03){let r=Gh()[t],o=i==="battle"&&Oh.has(t);for(let a of r.fixed)if(rr(e,a,s))return a.tag;for(let a of r.keep)if(!(o&&a.wall)&&rr(e,a,s))return a.tag;if(!o){for(let a of r.walls)if(rr(e,a,s))return a.tag}for(let a of this.solids)if(a.level===t&&UM(a.state,i)&&rr(e,a,s))return a.name;for(let a of[1,-1])for(let l of[1,-1]){let c=e.cx+e.c*e.hx*a-e.s*e.hz*l,u=e.cz+e.s*e.hx*a+e.c*e.hz*l,d=t==="hold"?Di:ut(t,c);if(c>_i(d+.5)-.6||c<gi(d+.5)+.5)return"end of the ship";let p=Math.min(ze(c,d+.02)-.2,ze(c,d+.25)-.16,ze(c,d+Math.min(1.9,Math.max(.3,e.y1-e.y0))));if(Math.abs(u)>p+.05)return"ship's side"}return null}matrix(t,e,i,s=0,r=1){return new lt().compose(new T(t,e,i),new Ve().setFromAxisAngle(LM,s),new T(r,r,r))}push(t,e,i,s,r={}){s=Jm(t,e,s);let o=`${t}|${e}|${s}|${r.minor?1:0}`;return this.batches.has(o)||this.batches.set(o,[]),this.batches.get(o).push({m:i,color:r.color}),this.count++,t.startsWith("lantern")&&t!=="lantern_deck"&&this.lanterns.push(new T(0,0,t==="lantern_side"?.3:0).applyMatrix4(i)),{name:t,level:e,m:i,state:s,x:i.elements[12],y:i.elements[13],z:i.elements[14]}}put(t,e,i,s,r=0,o={}){let a=An(t).meta,l=o.s??1,c=o.state??(a.clear&&Oh.has(e)?"day":"all"),u=a.lo[0]+a.sc[0]/2,d=a.lo[2]+a.sc[2]/2,p=t.startsWith("m_"),m=(h,x)=>p?this.matrix(h,qe(e,h,x)+(o.lift??0),x,r,l):Us(e,h,x,r,l,o.lift??0,h+(u*Math.cos(r)+d*Math.sin(r))*l,x+(-u*Math.sin(r)+d*Math.cos(r))*l),g=o.solid??a.solid;if(!g&&!o.check){if(o.body){let h=a.lo[1]+a.sc[1]>1.5,x=(b,w)=>(h&&DM(e,b)?"a beam":null)??this.clash(e,{cx:b,cz:w,hx:.12,hz:.12,c:1,s:0,y0:0,y1:1.7},c,0),_=x(i,s),y=null;for(let b=.1;_&&!y&&b<=Math.max(.7,o.nudge??0);b+=.1)for(let w=0;w<12&&!y;w++){let S=i+Math.cos(w*Math.PI/6)*b,M=s+Math.sin(w*Math.PI/6)*b;x(S,M)||(y=[S,M])}y?[i,s]=y:_&&this.crowded.push(`${t} on ${e} (${c}) at ${i.toFixed(1)}, ${s.toFixed(1)}: in ${_}`)}return this.push(t,e,m(i,s),c,{minor:!0,...o})}let v=null,f=[[0,0]];for(let h=.08;h<=(o.nudge??.4);h+=.08)for(let x=0;x<8;x++)f.push([Math.cos(x*Math.PI/4)*h,Math.sin(x*Math.PI/4)*h]);for(let[h,x]of f){let _=m(i+h,s+x),y=this.footprint(t,_,l);o.body&&(y.hx=y.hz=o.body,y.cx=i+h,y.cz=s+x,y.c=1,y.s=0);let b=this.clash(e,y,c);if(v??=b,!b)return(g||o.body)&&this.solids.push({...y,level:e,state:Jm(t,e,c),name:t}),this.push(t,e,_,c,o)}return o.quiet||this.refused.push(`${t} on ${e} at ${i.toFixed(1)}, ${s.toFixed(1)}: ${v}`),null}near(t,e,i,s,r,o){for(let[a,l]of this.batches){let[c,u]=a.split("|");if(u===e&&t.test(c)&&l.some(({m:d})=>Math.abs(d.elements[12]-i)<r&&Math.abs(d.elements[14]-s)<o))return!0}return!1}hang(t,e,i,s,r=0,o={}){let a=o.state??(An(t).meta.clear&&Oh.has(e)?"day":"all");if(o.snap!==!1){let l=Dh(Bh[e],i);i=t==="shirt_line"?l+(i<l?-1:1)*so/2:l}return this.push(t,e,this.matrix(i,Vh(e,i,s)-(o.drop??0),s,r,o.s??1),a,o)}fix(t,e,i,s,r,o=0,a={}){let l=a.state??(An(t).meta.clear&&Oh.has(e)?"day":"all");return this.push(t,e,r<.05&&r>=0?Us(e,i,s,o,a.s??1,r):this.matrix(i,qe(e,i,s)+r,s,o,a.s??1),l,{minor:!0,...a})}side(t,e,i,s,r,o=.1,a={}){let l=e==="hold"?Di:ut(e,i),c=ze(i,l+r)-o,u=Math.atan2(mt(i+.3,l+r)-mt(i-.3,l+r),.6);return this.fix(t,e,i,s*c,r,s>0?Math.PI+u:-u,a)}on(t,e,i,s,r,o=0,a={}){if(!t)return null;let l=t.m.clone().multiply(this.matrix(i,s,r,o,a.s??1));return this.push(e,t.level,l,a.state??t.state,{minor:!0,...a})}build(){let t=new qt;t.name="furnishing";let e=Object.fromEntries(Si.map(u=>{let d=new qt;return d.name=`stock-${u}`,t.add(d),[u,d]})),i=[],s=[],r=new ft("#d8d2c4");for(let[u,d]of this.batches){let[p,m,g,v]=u.split("|"),f=An(p).meta,h=Math.max(...f.sc)<.35,x=ii(p,d.map(_=>_.m),{material:Wi(f.alive?"alive":f.hang?"hang":"still"),colors:d.some(_=>_.color)?d.map(_=>_.color||r):null,shadow:!h&&!p.startsWith("lantern")&&p!=="carpet"&&p!=="floorcloth"});p==="curtains"&&(x.userData.noAO=!0),g!=="all"&&i.push([x,g]),v==="1"&&s.push([x,m]),e[m].add(x)}let o={cleared:!1,night:!1,riding:!0},a=!1,l=null,c=()=>{for(let[u]of i)u.visible=!0;for(let[u,d]of s)u.visible=!a||d===l;for(let[u,d]of i)ja(d,o)||(u.visible=!1)};return Object.assign(t.userData,{levels:e,lanterns:this.lanterns,solids:this.solids,refused:this.refused,crowded:this.crowded,count:this.count,setWhen:u=>{o=u,c()},setSparse:u=>{a=u,c()},setWhole:u=>{u!==l&&(l=u,c())}}),c(),t}};var uo=["orlop","lower","middle","upper"];function po(){let n=[],t=(r,o,a,l,c,u)=>{let d=Math.max(3,Math.round((l.y-a.y)/ho.rise)),p=c.map(v=>({...v,on:0}));for(let v=1;v<d;v++)p.push({x:a.x+(l.x-a.x)*v/d,y:a.y+(l.y-a.y)*v/d+.0225,z:a.z+(l.z-a.z)*v/d,on:1});p.push(...u.map(v=>({...v,on:0})));let m=(v,f)=>{let h=Math.hypot(f.x-v.x,f.z-v.z);return{x:(f.x-v.x)/h,z:(f.z-v.z)/h}},g=m(a,l);n.push({lo:r,hi:o,a,b:l,up:g,steps:p,foot:p[0],top:p[p.length-1],upDir:g,downDir:{x:-g.x,z:-g.z}})},e=(r,o,a)=>({x:o,y:qe(r,o,a),z:a}),i=ho.coaming,s=(r,o,a,l)=>[{x:o,y:ut(r,a.x)+i,z:l*(a.d/2+.09)},e(r,o,l*(a.d/2+.5)),e(r,o,l*(a.d/2+.68))];for(let r=0;r<3;r++)for(let o of bi.filter(a=>a.ladder)){if(r===0&&!(o.x>-14&&o.x<15))continue;let a=r%2?1:-1,l=Im(o,a),c=ut(uo[r],o.x)+i,u=-(o.d/2+.09),d=a*l.zFoot-.1,p=Math.max(1,Math.round((d-u)/.42));t(uo[r],uo[r+1],{x:l.x,y:c,z:l.zFoot},{x:l.x,y:ut(uo[r+1],o.x)+i,z:l.zTop},[e(uo[r],l.x,-a*(o.d/2+.56)),...Array.from({length:p+1},(m,g)=>({x:l.x,y:c,z:a*(u+(d-u)*g/p)}))],s(uo[r+1],l.x,o,a))}{let r=Lm(),o=r.side;t("hold","orlop",{x:r.x,y:Di,z:r.zFoot},{x:r.x,y:ut("orlop",r.x)+i,z:r.zTop},[e("hold",r.x,r.zFoot-o*.5),e("hold",r.x,r.zFoot-o*.1)],s("orlop",r.x,r.hatch,o))}for(let r of Lh)for(let o of[1,-1]){let a=Math.sign(r.run),l=o*r.z,c=r.x+r.run;t(r.from,r.to,{x:r.x,y:ut(r.from,r.x)+.05,z:l},{x:c,y:ut(r.to,c),z:l},[e(r.from,r.x-a*.5,l),e(r.from,r.x-a*.08,l)],[e(r.to,c+a*.14,l),e(r.to,c+a*.6,l)])}return n}var kM=.415,FM=.4,zM=.07,OM=.28,BM=.29,or=(n,t,e)=>Math.min(e,Math.max(t,n));function Qm(n,t,e,i){let s=or(Math.hypot(n,t),.12,e+i-.001);return[Math.atan2(n,t),Math.acos(or((e*e+s*s-i*i)/(2*e*s),-1,1)),Math.PI-Math.acos(or((e*e+i*i-s*s)/(2*e*i),-1,1))]}var fo=class{constructor(t,e,i){this.f=t,this.up=e,this.t=0,this.steps=t.steps.slice(),this.steps[e?0:this.steps.length-1]={...i,on:0},this.first=this.steps.findIndex(s=>s.on),this.b=e?-1:this.steps.length-1,this.yaw=Math.atan2(-t.up.z,t.up.x)}get done(){return this.up?this.b>=this.steps.length-1:this.b<=-1}get end(){return this.steps[this.up?this.steps.length-1:0]}move(t,e,i,s){let r=this.steps,o=r.length-1,a=this.f;this.b=or(this.b+(this.up?1:-1)*t/(e?.13:.2),-1,o),this.t+=t;let l=S=>r[or(S,0,o)],c=or(this.b,0,o),u=Math.min(o-1,Math.floor(c)),d=c-u,p=S=>r[u][S]+(r[u+1][S]-r[u][S])*d,m=p("on"),g=!this.up&&this.b<this.first-1?this.yaw+Math.PI:this.yaw,v=Math.atan2(Math.sin(g-s),Math.cos(g-s));s+=v*Math.min(1,t*14);let f=Math.cos(s),h=Math.sin(s),x={x:p("x")-a.up.x*.1*m,y:p("y")-.045,z:p("z")-a.up.z*.1*m,yaw:s},_=Math.floor(this.b),y=this.b-_,b=Math.min(1,this.t*8),w=(S,M)=>{S.rotation.z+=(M-S.rotation.z)*b};for(let S of[0,1]){let M=(_%2+2)%2===S,E=l(_+1);if(M){let ct=l(_),Et=l(_+2),Lt=y*y,Y=1-(1-y)*(1-y),Z=Et.y>ct.y+.01,dt=Et.y<ct.y-.01,Ut=ct===Et?0:Math.abs(Et.y-ct.y)>.1&&!(ct.on&&Et.on)?.12:.07,_t=Z?Lt:dt?Y:y,H=Z?Y:dt?Lt:y;E={x:ct.x+(Et.x-ct.x)*_t,y:ct.y+(Et.y-ct.y)*H+Ut*Math.sin(Math.PI*y),z:ct.z+(Et.z-ct.z)*_t}}let R=(E.x-x.x)*f-(E.z-x.z)*h-.05,P=x.y+.9-E.y-zM,[L,N,I]=Qm(R,P,kM,FM);w(i.hips[S],L+N),w(i.knees[S],-I),i.ankles&&w(i.ankles[S],-(L+N-I));let U=.3+.1*Math.sin(Math.PI*this.b+S*Math.PI),O=Math.hypot(a.b.x-a.a.x,a.b.z-a.a.z),B=or(((x.x-a.a.x)*a.up.x+(x.z-a.a.z)*a.up.z+U)/O,0,1),G=1.375+x.y-(a.a.y+(a.b.y-a.a.y)*B+ho.rope-ho.sag*4*B*(1-B)),W=ho.width/2+.03-.2,[K,tt,J]=Qm(U,Math.hypot(Math.max(.05,G),W),OM,BM),it=Math.sin(Math.PI*this.b+S*Math.PI)*.35;w(i.shoulders[S],(K-tt)*m-it*(1-m)),w(i.elbows[S],J*m+.35*(1-m)),i.shoulders[S].rotation.x=-(S?-1:1)*Math.atan2(W,Math.max(.05,G))*m}return x}};var ks={lowerHead:34,topY:30.6,topLen:5.3,topW:7.1,rLower:[.5,.4],topmastHeel:29.6,topmastHead:50.4,crossY:47,crossW:4.6,rTop:[.33,.22],tgHeel:46.4,tgHead:58.4,poleHead:63.4,rTg:[.19,.08],yards:[{name:"course",ySet:27.5,yLow:27.5,r:.33,head:"lowerHead"},{name:"topsail",ySet:45.4,yLow:35,r:.25,head:"topmastHead"},{name:"topgallant",ySet:57.1,yLow:52.2,r:.16,head:"tgHead"},{name:"royal",ySet:62.2,yLow:58.9,r:.11,head:"poleHead"}]};function ar(n){let t=li[n],e=t.scale,i=ut("upper",t.x),s=f=>i+(f-5.76)*e,r={topLen:ks.topLen*e,topW:ks.topW*e,crossW:ks.crossW*e};for(let f of["lowerHead","topY","topmastHeel","topmastHead","crossY","tgHeel","tgHead","poleHead"])r[f]=s(ks[f]);let o=.75+.25*e,[a,l]=ks.rLower.map(f=>f*o),[c,u]=ks.rTop.map(f=>f*o),[d,p]=ks.rTg.map(f=>f*o),m=l+c+.05,g=m+u+d+.03,v=ks.yards.map(f=>{let h=f.r*o,x=f.name==="course"?l+h+.1:f.name==="topsail"?m+u+h+.05:g+h+.18;return{name:f.name,L:km[n][f.name],r:h,ySet:s(f.ySet),yLow:s(f.yLow),off:x,head:f.head}});return{name:n,x:t.x,scale:e,rake:t.rake,d0:i,h:r,rl0:a,rl1:l,rt0:c,rt1:u,rg0:d,rg1:p,dTop:m,dTg:g,yards:v}}var mo={x:21.2,steeve:30,spritL:19.66,spritR:.2},tg=13.9,eg=22.25;var Si=["hold","orlop","lower","middle","upper","qd","poop"],Wh=pe-4.6,HM=n=>n==="qd"||n==="poop"||n==="hold"?[]:n==="orlop"?bi.filter(t=>t.x>-14&&t.x<15):bi,Ze=(n,t,e,i,s=0,r="")=>({cx:n,cz:t,hx:e,hz:i,c:Math.cos(s),s:Math.sin(s),tag:r});function VM(n,t){let i=(mt(n+.05,t)-mt(n-.05,t))/.1,s=Math.hypot(i,1);return{x:-i/s,z:1/s}}function Ka(n,t,e=null){let i=n.tier,s=VM(n.x,n.y),r=s.x,o=s.z*t,a=(e??0)*i.reach-.9-i.len-.42,l=Math.min((e??1)*i.reach-.9,0),c=(a+l)/2;return{...Ze(n.x+r*c,t*mt(n.x,n.y)+o*c,(l-a)/2,i.carronade?.42:Math.min(.62,i.bore*1.62*1.09+i.bore*1.75+.02),Math.atan2(o,r),"gun"),gun:!0}}var Nf=null;function Gh(){if(Nf)return Nf;let n=Object.fromEntries(Si.map(o=>[o,{fixed:[],walls:[],keep:[]}])),t=o=>o.deck==="qd"?"qd":o.deck;for(let o of Si)for(let a of HM(o))n[o].fixed.push(Ze(a.x,0,a.w/2+.2,a.d/2+.2,0,a.name));for(let o of yi())for(let a of[1,-1])n[t(o.tier)].fixed.push(Ka(o,a));for(let[o,a]of Object.entries(li)){let l=ar(o).rl0+.04;for(let c of Si)!(c==="poop"&&a.x>pe)&&!(c==="hold"&&o==="mizzen")&&n[c].fixed.push(Ze(a.x,0,l,l,0,`${o} mast`))}for(let[o,a]of Object.entries(Fm))for(let l of a)n[o].fixed.push(Ze(l,0,.11,.11,0,"pillar"));{let o=Gi.x-Xa.x,a=Gi.z-Xa.z;n.upper.fixed.push(Ze((Gi.x+Xa.x)/2,(Gi.z+Xa.z)/2,Math.hypot(o,a)/2+.2,.22,Math.atan2(a,o),"flue"))}let e={middle:[.92,.7],lower:[.79,.61]};for(let[o,[a,l]]of Object.entries(e))n[o].fixed.push(Ze(-6.4,0,a*.93,a*.93,0,"capstan"),Ze(3.7,0,l*.93,l*.93,0,"capstan"));let i=n.qd.fixed;i.push(Ze(pe-1,0,.98,.8,0,"wheel"),Ze(pe+1,0,.32,.68,0,"binnacle"),Ze(-8.8,0,1.35,1.05,0,"skylight"),Ze(Vi+.8,0,.55,.55,0,"belfry"),Ze(Gi.x,Gi.z,.36,.36,0,"chimney"),Ze(li.main.x,0,1.12,1.12,0,"fife rail"),Ze(li.fore.x,0,1.12,1.12,0,"fife rail"));for(let o of[1,-1])i.push(Ze(21.2,0,1.6,.5,0,"bowsprit heel"));for(let o of wi.decks)for(let a of[1,-1]){let{x:l,w:c}=wi.door,u=mt(l,ut(o,l)+.9)-ci;n[o].keep.push(Ze(l,a*(u-.55),c/2,.55,0,"gallery door"));for(let d of[1,-1])n[o].fixed.push(Ze(l+d*(c/2+.02),a*(u-.2),.02,.2,0,"gallery door"))}for(let{lo:o,hi:a,a:l,b:c,foot:u,top:d}of po()){let p=l.x===c.x;n[o].fixed.push(Ze((l.x+c.x)/2,(l.z+c.z)/2,Math.abs(c.x-l.x)/2+(p?.47:.05),Math.abs(c.z-l.z)/2+(p?.05:.47),0,"ladder")),n[o].keep.push(Ze(u.x,u.z,.5,.5,0,"ladder foot")),n[a].keep.push(Ze(d.x,d.z,.5,.5,0,"ladder head"))}let s=(o,a,l,c)=>{let u=Math.hypot(l.x-a.x,l.z-a.z);if(u<.05)return;let d=(l.x-a.x)/u,p=(l.z-a.z)/u,m=Math.atan2(p,d),g=(v,f)=>{f-v>.05&&n[o].walls.push({...Ze(a.x+d*(v+f)/2,a.z+p*(v+f)/2,(f-v)/2,.06,m,"bulkhead"),wall:!0})};c==null?g(0,u):(g(0,c-Fh),g(c+Fh,u),n[o].keep.push({...Ze(a.x+d*c,a.z+p*c,Fh,.75,m,"doorway"),wall:!0}))};for(let o of zh())s(o.deck,o.a,o.b,o.door);let r=mt(Wh,ut("qd",Wh)+1)-ci;return s("qd",{x:Wh,z:-r},{x:Wh,z:r},r),Nf=n}function rr(n,t,e=0){let i=t.cx-n.cx,s=t.cz-n.cz;for(let r of[n,t])for(let[o,a]of[[r.c,r.s],[-r.s,r.c]]){let l=n.hx*Math.abs(n.c*o+n.s*a)+n.hz*Math.abs(-n.s*o+n.c*a),c=t.hx*Math.abs(t.c*o+t.s*a)+t.hz*Math.abs(-t.s*o+t.c*a);if(Math.abs(i*o+s*a)>l+c-e)return!1}return!0}var lr=.9,ig=1.6,GM=1.2,WM=new T(0,1,0),Ja=class{constructor(t,e){this.ship=e,this.list=[];let i=(o,a)=>o==="hold"?Di:ut(o,a),s=o=>["hold","orlop","lower"].includes(o),r=(o,a,l,c,u,d,p,m={})=>{let v=(i(o,l+u*.4)-i(o,l))/.4,f=a==="door_leaf"?i(o,l):Math.max(...[0,.5,1].flatMap(h=>[0,1,2,3].map(x=>qe(o,l+Math.cos(x*Math.PI/2)*h*lr,c+Math.sin(x*Math.PI/2)*h*lr)-v*(Math.cos(x*Math.PI/2)*h*lr*u+Math.sin(x*Math.PI/2)*h*lr*d))));this.list.push({level:o,model:a,hinge:new T(l,f+(m.lift??0),c),u:new T(u,v,d),n:new T(-d,0,u),mid:p,turn:0,to:0,idle:0,...m})};for(let o of[...zh(),{deck:"qd",a:{x:pe-4.6,z:-3},b:{x:pe-4.6,z:3},door:3,stays:!0}]){if(o.door==null)continue;let a=Math.hypot(o.b.x-o.a.x,o.b.z-o.a.z),l=(o.b.x-o.a.x)/a,c=(o.b.z-o.a.z)/a,u=p=>({x:o.a.x+l*p,z:o.a.z+c*p}),d=u(o.door-lr/2);r(o.deck,s(o.deck)?"door_rough":o.deck==="qd"?"door_low":"door_fine",d.x,d.z,l,c,u(o.door),{lift:o.deck==="hold"?.15:0,stays:o.stays||o.deck==="orlop"||o.deck==="hold"})}for(let o of wi.decks)for(let a of[1,-1])for(let l of[1,-1]){let{x:c,w:u,lo:d}=wi.door,p=c-l*(u/2-.005),m=mt(p,ut(o,p)+.9)-ci-.075;r(o,"door_leaf",p,a*m,l,0,{x:c,z:a*m},{lift:d+.015,stays:!0,only:-a*l})}this.meshes=[];for(let o of Si)for(let a of["door_fine","door_low","door_rough","door_leaf"])for(let l of[!1,!0]){let c=this.list.filter(d=>d.level===o&&d.model===a&&!!d.stays===l);if(!c.length||!t.levels[o])continue;let u=ii(a,c.map(()=>new lt),{cull:!1});t.levels[o].add(u),l||t.clearable.push(u),c.forEach((d,p)=>{d.mesh=u,d.i=p,this.hang(d)}),this.meshes.push(u)}this.version=-1}hang(t){let e=new lt().makeBasis(t.u,WM,t.n).setPosition(t.hinge);t.mesh.setMatrixAt(t.i,e.multiply(new lt().makeRotationY(-t.turn))),t.mesh.instanceMatrix.needsUpdate=!0}room(t,e){let i=t.model==="door_leaf"?.4:lr,s=this.ship.walkMap.shapes?.[t.level]??[];for(let r=.35;r<=ig;r+=.1)for(let o of[.5,.8,1]){let a=Math.cos(r)*i*o,l=Math.sin(r)*i*o*e,c=t.hinge.x+t.u.x*a+t.n.x*l,u=t.hinge.z+t.u.z*a+t.n.z*l;if(s.some(d=>{if(d.wall||/door/.test(d.tag))return!1;let p=c-d.cx,m=u-d.cz;return Math.abs(p*d.c+m*d.s)<d.hx&&Math.abs(-p*d.s+m*d.c)<d.hz}))return r-.15}return ig}measure(t){if(t.only){t.free={[t.only]:1.5};return}let e=()=>({1:this.room(t,1),"-1":this.room(t,-1)}),i=o=>Math.max(o[1],o[-1]),s=()=>{t.hinge.addScaledVector(t.u,lr),t.u.negate(),t.n.negate()};if(t.free=e(),i(t.free)>1.1)return;s();let r=e();i(r)>i(t.free)?(t.free=r,t.turn=t.to=0,this.hang(t)):s()}update(t,e,i=!1){let s=this.ship.walkMap;if(s.version!==this.version){this.version=s.version;for(let r of this.list)this.measure(r)}for(let r of this.list){let o=null,a=1;for(let u of e){if(u.level!==r.level)continue;let d=u.x-r.mid.x,p=u.z-r.mid.z,m=d*r.n.x+p*r.n.z;if(Math.abs(m)<GM&&Math.abs(d*r.u.x+p*r.u.z)<.75){o=u,a=m>0?1:-1;break}}if(o||i){if(r.idle=0,!r.to){let u=r.only??(r.free[-a]>1.1||r.free[-a]>=r.free[a]?-a:a);r.to=u*r.free[u]}}else r.to&&(r.idle+=t)>.6&&(r.to=0);if(r.turn===r.to)continue;let l=t*3.4,c=r.to-r.turn;r.turn=Math.abs(c)<=l*.2?r.to:r.turn+Math.sign(c)*Math.min(Math.abs(c),l*Math.min(1,.2+Math.abs(c))),this.hang(r)}}static under(t){for(let e of Si){let i=t.y-qe(e,t.x,t.z);if(i>.4&&i<2)return{level:e,x:t.x,z:t.z}}return null}};var ng={type:"change"},kf={type:"start"},rg={type:"end"},qh=new ts,sg=new Ki,qM=Math.cos(70*re.DEG2RAD),xi=new T,qi=2*Math.PI,Te={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Uf=1e-6,Xh=class extends wa{constructor(t,e=null){super(t,e),this.state=Te.NONE,this.target=new T,this.cursor=new T,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ss.ROTATE,MIDDLE:Ss.DOLLY,RIGHT:Ss.PAN},this.touches={ONE:Es.ROTATE,TWO:Es.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new T,this._lastQuaternion=new Ve,this._lastTargetPosition=new T,this._quat=new Ve().setFromUnitVectors(t.up,new T(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ws,this._sphericalDelta=new ws,this._scale=1,this._panOffset=new T,this._rotateStart=new ot,this._rotateEnd=new ot,this._rotateDelta=new ot,this._panStart=new ot,this._panEnd=new ot,this._panDelta=new ot,this._dollyStart=new ot,this._dollyEnd=new ot,this._dollyDelta=new ot,this._dollyDirection=new T,this._mouse=new ot,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=YM.bind(this),this._onPointerDown=XM.bind(this),this._onPointerUp=$M.bind(this),this._onContextMenu=ew.bind(this),this._onMouseWheel=KM.bind(this),this._onKeyDown=JM.bind(this),this._onTouchStart=QM.bind(this),this._onTouchMove=tw.bind(this),this._onMouseDown=ZM.bind(this),this._onMouseMove=jM.bind(this),this._interceptControlDown=iw.bind(this),this._interceptControlUp=nw.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Te.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let t=this.domElement.getRootNode();t.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),t.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ng),this.update(),this.state=Te.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;xi.copy(e).sub(this.target),xi.applyQuaternion(this._quat),this._spherical.setFromVector3(xi),this.autoRotate&&this.state===Te.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=qi:i>Math.PI&&(i-=qi),s<-Math.PI?s+=qi:s>Math.PI&&(s-=qi),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(xi.setFromSpherical(this._spherical),xi.applyQuaternion(this._quatInverse),e.copy(this.target).add(xi),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=xi.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new T(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new T(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=xi.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(qh.origin.copy(this.object.position),qh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(qh.direction))<qM?this.object.lookAt(this.target):(sg.setFromNormalAndCoplanarPoint(this.object.up,this.target),qh.intersectPlane(sg,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Uf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Uf||this._lastTargetPosition.distanceToSquared(this.target)>Uf?(this.dispatchEvent(ng),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?qi/60*this.autoRotateSpeed*t:qi/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){xi.setFromMatrixColumn(e,0),xi.multiplyScalar(-t),this._panOffset.add(xi)}_panUp(t,e){this.screenSpacePanning===!0?xi.setFromMatrixColumn(e,1):(xi.setFromMatrixColumn(e,0),xi.crossVectors(this.object.up,xi)),xi.multiplyScalar(t),this._panOffset.add(xi)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;xi.copy(s).sub(this.target);let r=xi.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(qi*this._rotateDelta.x/e.clientHeight),this._rotateUp(qi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(qi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-qi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(qi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-qi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(qi*this._rotateDelta.x/e.clientHeight),this._rotateUp(qi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ot,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function XM(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function YM(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function $M(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(rg),this.state=Te.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function ZM(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ss.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Te.DOLLY;break;case Ss.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Te.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Te.ROTATE}break;case Ss.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Te.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Te.PAN}break;default:this.state=Te.NONE}this.state!==Te.NONE&&this.dispatchEvent(kf)}function jM(n){switch(this.state){case Te.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Te.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Te.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function KM(n){this.enabled===!1||this.enableZoom===!1||this.state!==Te.NONE||(n.preventDefault(),this.dispatchEvent(kf),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(rg))}function JM(n){this.enabled!==!1&&this._handleKeyDown(n)}function QM(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Es.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Te.TOUCH_ROTATE;break;case Es.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Te.TOUCH_PAN;break;default:this.state=Te.NONE}break;case 2:switch(this.touches.TWO){case Es.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Te.TOUCH_DOLLY_PAN;break;case Es.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Te.TOUCH_DOLLY_ROTATE;break;default:this.state=Te.NONE}break;default:this.state=Te.NONE}this.state!==Te.NONE&&this.dispatchEvent(kf)}function tw(n){switch(this._trackPointer(n),this.state){case Te.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Te.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Te.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Te.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Te.NONE}}function ew(n){this.enabled!==!1&&n.preventDefault()}function iw(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function nw(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var go=class n extends Bt{constructor(){let t=n.SkyShader,e=new de({name:t.name,uniforms:ai.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:ti,depthWrite:!1});super(new Bi(1,1,1),e),this.isSky=!0}};go.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new T},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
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

		}`};var og={day:{elev:28,az:215,color:"#ffe9c8",intensity:3.6,hemi:["#e6e2d6","#4a4238",.55],exposure:.6,fog:"#b9c8d2",env:.4,sky:[2.2,2.2,.003,.82],night:0,light:1},dusk:{elev:2.5,az:255,color:"#ffb27a",intensity:1.9,hemi:["#e0b8a0","#302830",.32],exposure:.62,fog:"#b98f7a",env:.55,sky:[6,2.8,.006,.9],night:.5,light:.6},night:{elev:-14,az:255,moon:{elev:34,az:140},color:"#b4c6ff",intensity:1,hemi:["#3a4c78","#06080e",.7],exposure:1.25,fog:"#0d1526",env:.45,sky:[1.2,.4,.002,.8],night:1,light:.16}};function sw(){let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,20,64,64,64);e.addColorStop(0,"rgba(255,250,235,1)"),e.addColorStop(.5,"rgba(255,250,235,1)"),e.addColorStop(.56,"rgba(200,210,255,0.35)"),e.addColorStop(1,"rgba(200,210,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),t.fillStyle="rgba(160,160,150,0.35)";for(let[s,r,o]of[[52,50,8],[74,60,6],[60,78,9],[80,44,4]])t.beginPath(),t.arc(s,r,o,0,Math.PI*2),t.fill();let i=new Ci(n);return i.colorSpace=oi,i}function ag(n,t){let e=n.material;return Object.assign(e.uniforms,t),e.fragmentShader=e.fragmentShader.replace("uniform float time;","uniform float time; uniform float uGrey, uFlash; uniform vec3 uAir;").replace("gl_FragColor = vec4( texColor, 1.0 );",`float up = max(direction.y, 0.0);
			float mottled = 1.0 + (0.22 * fbm(direction.xz / (up + 0.18) * 1.3 + time * 0.004, 0.0) - 0.1) * smoothstep(0.02, 0.35, up);
			texColor = mix(texColor, uAir * mottled, uGrey);
			gl_FragColor = vec4(texColor + vec3(0.75, 0.8, 1.0) * uFlash * (0.4 + 0.6 * up), 1.0);`),n}var Yh=class{constructor(t,e){this.renderer=t,this.scene=e,this.air={uGrey:{value:0},uFlash:{value:0},uAir:{value:new ft}},this.wx={cover:.4,thick:.4,grey:0,sun:1,sky:1,far:3800,rain:0},this.sky=ag(new go,this.air),this.sky.scale.setScalar(8e3),this.sky.userData.noAO=!0,e.add(this.sky),this.pmrem=new Is(t),this.envScene=new yn,this.envSky=ag(new go,this.air),this.envSky.scale.setScalar(1e3),this.envScene.add(this.envSky),this.sun=new Ms("#fff1dc",3.2),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(4096,4096);let i=this.sun.shadow.camera;i.left=-60,i.right=60,i.top=60,i.bottom=-60,i.near=10,i.far=400,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.04,e.add(this.sun,this.sun.target),this.hemi=new ga("#cfe0f0","#30404a",.5),e.add(this.hemi),e.fog=new Jo("#b9c8d2",400,3800);let s=1800,r=new Float32Array(s*3);for(let a=0;a<s;a++){let l=Math.random(),c=Math.random()*.95+.05,u=l*Math.PI*2,d=Math.acos(1-c);r[a*3]=Math.sin(d)*Math.cos(u)*3e3,r[a*3+1]=Math.cos(d)*3e3,r[a*3+2]=Math.sin(d)*Math.sin(u)*3e3}let o=new Zt;o.setAttribute("position",new te(r,3)),this.stars=new sa(o,new Xr({color:"#dfe6ff",size:1.6,sizeAttenuation:!1,fog:!1,transparent:!0,depthWrite:!1})),this.stars.renderOrder=-1,e.add(this.stars),this.moon=new ia(new Wr({map:sw(),fog:!1,depthWrite:!1})),this.moon.scale.setScalar(150),this.moon.userData.noAO=!0,e.add(this.moon),this.nightMaterials=[],this.name=null}dir(t,e){return new T().setFromSphericalCoords(1,re.degToRad(90-t),re.degToRad(e))}setAir(t){this.wx=t;let e=this.T;if(!e)return;this.sun.intensity=e.intensity*t.sun,this.hemi.intensity=e.hemi[2]*t.sky;let i=this.air.uAir.value.set(e.moon?"#10151f":e.night?"#6d6468":"#a9b2b8").multiplyScalar((e.night?1:1.75)*(1-.3*t.rain));this.scene.fog.color.set(e.fog).lerp(i,Math.min(1,t.grey*1.1)),this.scene.environmentIntensity=e.env*(1+.8*t.grey),this.scene.fog.near=Math.min(400,t.far*.08),this.scene.fog.far=t.far,this.air.uGrey.value=t.grey;for(let s of[this.sky,this.envSky])s.material.uniforms.cloudCoverage.value=t.cover,s.material.uniforms.cloudDensity.value=t.thick;this.stars.material.opacity=Math.max(0,1-t.grey*1.3)*(1-.5*Math.max(0,t.cover-.4)),this.moon.material.opacity=Math.max(.08,1-t.grey)*(t.far<1e3?.4:1),this.sea&&this.sea.setLight(this.sun,e.moon?.12:1)}setFlash(t){this.air.uFlash.value=t*.8,this.T&&(this.hemi.intensity=this.T.hemi[2]*this.wx.sky+t*3)}relight(){let t=this.air.uFlash.value;this.air.uFlash.value=0,this.envRT?.dispose(),this.envRT=this.pmrem.fromScene(this.envScene,0,.1,2e3),this.air.uFlash.value=t,this.scene.environment=this.envRT.texture,this.sea&&(this.sea.mesh.material.envMap=this.envRT.texture)}setTime(t,e,i){let s={...og[t]||og.day,...i&&t==="day"?i:{}};this.name=t,this.night=s.night;let r=this.dir(s.elev,s.az);for(let a of[this.sky,this.envSky]){let l=a.material.uniforms;[l.turbidity.value,l.rayleigh.value,l.mieCoefficient.value,l.mieDirectionalG.value]=s.sky,l.sunPosition.value.copy(r)}let o=s.moon?this.dir(s.moon.elev,s.moon.az):r;this.sun.position.copy(o).multiplyScalar(150),this.sun.color.set(s.color),this.T=s,this.hemi.color.set(s.hemi[0]),this.hemi.groundColor.set(s.hemi[1]),this.renderer.toneMappingExposure=s.exposure,this.sea=e??this.sea,this.setAir(this.wx),this.stars.visible=this.moon.visible=!!s.moon,s.moon&&this.moon.position.copy(o).multiplyScalar(2900),this.relight(),e&&(e.mesh.material.envMapIntensity=s.moon?.07:.4,e.mesh.material.roughness=s.moon?.32:.14);for(let[a,l,c]of this.nightMaterials)a.emissiveIntensity=l+(c-l)*s.night;return this.light=s.light,s}},$h=class{constructor(t,e,i=8){this.ship=t,this.lanterns=e,this.lights=[];for(let s=0;s<i;s++){let r=new is("#ffb35c",0,14,1.4);t.body.add(r),this.lights.push(r)}this.timer=0}update(t,e,i,s=1/0,r=0,o=!1,a=0){if(this.timer-=t,this.timer<=0){this.timer=.3;let c=this.lanterns.filter(u=>(!o||u.p.y>ut("qd",u.p.x)+1)&&u.p.y<s+De(u.p.x)+.3&&(r<.5||Math.abs(u.p.y-e.y)<1.5)).map(u=>({l:u,d:u.p.distanceToSquared(e)})).sort((u,d)=>u.d-d.d);this.lights.forEach((u,d)=>{let p=c[d];p&&u.position.copy(p.l.p).add(new T(0,-.3,0)),u.userData.on=!!p})}let l=16*i*(1-r)*(1-.6*a)+(5-2.9*i)*r*(1-.7*(this.day??0));for(let c of this.lights)c.intensity=c.userData.on?l:0}};var rw={hold:Qt.orlop,orlop:Qt.lower,lower:Qt.middle,middle:Qt.upper,upper:Qt.qd,qd:Qt.poop},Zh=.15,Rn={uRoomK:{value:0},uRoomLo:{value:new T},uRoomHi:{value:new T},uRoomDeck:{value:new ot},uRoomSide:{value:new ot},uRoomLit:{value:0},uRoomDither:{value:0}},xo={value:new we(0,1,0,0)},zf={value:new we(0,1,0,0)},Kh=`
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
}`,Ff=(n,t)=>{let e=n==="hold"?Di:ut(n,t);return Math.min(mt(t,e+.5),mt(t,e+1.7))-ci};function jh(n,t,e,i,s){let r=n==="hold"?Di+1:ut(n,0)+1;t=Math.max(t,gi(r)+.3)+Zh,e=Math.min(e,_i(r)-.5)-Zh;let o=(t+e)/2,a=n==="hold",l=a?0:(De(e)-De(t))/(e-t),c=a?Di:ut(n,o)-l*o,u=Ff(n,t),d=Ff(n,e),p=(d-u)/(e-t),m=Math.max(u,d,Ff(n,o)),g=n==="poop"?2.1:rw[n]-.52+De(o)-(c+l*o);return{level:n,lit:1,deck:new ot(c,l),side:new ot(u-p*t-.05,p),lo:new T(t,-.02,Math.max(i+Zh,-m)),hi:new T(e,g,Math.min(s-Zh,m))}}function Jh(n){let{x0:t,x1:e,z0:i,z1:s}=n;if(n.out){let r=jh(n.deck,t-.6,e+.4,-9,9),o=u=>mt(u,ut(n.deck,u)+1),a=(t+e)/2,l=(o(e)-o(t))/(e-t),c=[o(t-.6)-.05,o(a)+wi.out+.1];return r.lo.z=n.out>0?c[0]:-c[1],r.hi.z=n.out>0?c[1]:-c[0],r.side.set(o(a)-l*a+wi.out*.72,l),r}if(!n.walls){let r=(t+e)/2,o=(i+s)/2,a=Math.max(3.5,(e-t)/2),l=Math.max(3.5,(s-i)/2);t=r-a,e=r+a,i=o-l,s=o+l}return jh(n.deck,t,e,i,s)}var dg=9.81,Bf=[[1,.35,64,.55,.5],[.75,-.65,37,.32,.55],[.25,1,19,.16,.6],[-.55,.8,11,.08,.6],[.9,-.2,7,.045,.5]],iu=Bf.length;Bf.push([1,0,130,1,0]);var nn=Bf.map(([n,t,e,i,s],r)=>{let o=Math.hypot(n,t),a=2*Math.PI/e;return{dx:n/o,dz:t/o,k:a,A:i,Q:r<iu?s/(a*i*iu):.5,c:Math.sqrt(dg/a)}}),ow=50,aw=13,lw=9.5,lg=.16,Qh=n=>Math.abs(n)<.001?1:Math.sin(n)/n,cg=n=>Math.abs(n)<.01?1:3*(Math.sin(n)-n*Math.cos(n))/(n*n*n),cr=64,nu=-30,fg=30,eu=[-1.2,0,1.2],Of=eu.map(n=>Array.from({length:cr},(t,e)=>mt(nu+e/(cr-1)*(fg-nu),n))),Hf=`
uniform mat4 uShipInv; uniform float uHB0[${cr}], uHB1[${cr}], uHB2[${cr}];
${Kh}
bool insideHull(vec3 world) {
  vec3 lp = (uShipInv * vec4(world, 1.0)).xyz;
  if (roomCut(lp, 0.0) == 1) return true; // water before a room opened below the waterline
  float fx = (lp.x - (${nu.toFixed(1)})) / ${(fg-nu).toFixed(1)} * ${(cr-1).toFixed(1)};
  if (fx <= 0.0 || fx >= ${(cr-1).toFixed(1)}) return false;
  int i = int(floor(fx)); float f = fract(fx);
  float a = mix(uHB0[i], uHB0[i + 1], f), b = mix(uHB1[i], uHB1[i + 1], f), c = mix(uHB2[i], uHB2[i + 1], f);
  float t = clamp((lp.y - (${eu[0].toFixed(1)})) / ${(eu[2]-eu[0]).toFixed(1)}, 0.0, 1.0);
  float hb = t < 0.5 ? mix(a, b, t * 2.0) : mix(b, c, t * 2.0 - 1.0);
  return abs(lp.z) < hb - 0.04;
}`;function cw(){return{uShipInv:{value:new lt},...Rn,uRoomEye:xo,uHB0:{value:Of[0]},uHB1:{value:Of[1]},uHB2:{value:Of[2]}}}var _o=nn.length,pg=`
uniform vec2 uWaveDir[${_o}]; uniform float uWaveAmp[${_o}], uWavePhase[${_o}];
float seaHeight(vec2 q) {
  float y = 0.0;
${nn.map((n,t)=>`  y += uWaveAmp[${t}] * sin(${n.k.toFixed(5)} * dot(uWaveDir[${t}], q) - uWavePhase[${t}]);`).join(`
`)}
  return y;
}`;function hw(){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,256,256);let i=5,s=()=>(i=i*16807%2147483647,i/2147483647);for(let o=0;o<700;o++){let a=s()*256,l=s()*256,c=2+s()*14,u=.15+s()*.35;for(let[d,p]of[[0,0],[256,0],[-256,0],[0,256],[0,-256]]){let m=e.createRadialGradient(a+d,l+p,0,a+d,l+p,c);m.addColorStop(0,`rgba(255,255,255,${u})`),m.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=m,e.fillRect(a+d-c,l+p-c,c*2,c*2)}}let r=new Ci(t);return r.wrapS=r.wrapT=di,r}function uw(n){let t=11,e=()=>(t=t*16807%2147483647,t/2147483647);return Array.from({length:n},(i,s)=>{let r=13*Math.pow(.04230769230769231,(s+e()*.6)/n),o=2*Math.PI/r;return{off:(e()-.5)*2*(.55+.6*s/n),k:o,w:Math.sqrt(dg*o),ph:e()*6.28}})}var su=420,Vf=4e3,mg=2.6,vo=n=>{let t=n/(su-1)*2-1;return Math.sign(t)*Math.abs(t)**mg*Vf},hg=n=>Math.max(0,Math.min(su-2,Math.floor((Math.sign(n)*(Math.abs(n)/Vf)**(1/mg)+1)/2*(su-1)))),ug=new T,tu=new T,ru=class{constructor(t,e=!1){this.chop=uw(e?9:18);let i=this.chop.length;this.time=0,this.offset=new ot;let s=su,r=Vf,o=new Float32Array(s*s*3),a=new Float32Array(s*s*2);for(let f=0;f<s;f++)for(let h=0;h<s;h++){let x=f*s+h,_=vo(h),y=vo(f);o[x*3]=_,o[x*3+1]=0,o[x*3+2]=y,a[x*2]=_/70,a[x*2+1]=y/70}let l=new Uint32Array((s-1)*(s-1)*6),c=0;for(let f=0;f<s-1;f++)for(let h=0;h<s-1;h++){let x=f*s+h,_=x+1,y=x+s,b=y+1;l[c++]=x,l[c++]=y,l[c++]=_,l[c++]=_,l[c++]=y,l[c++]=b}let u=new Zt;u.setAttribute("position",new te(o,3)),u.setAttribute("uv",new te(a,2)),u.setAttribute("normal",new te(new Float32Array(s*s*3).fill(0).map((f,h)=>h%3===1?1:0),3)),u.setIndex(new te(l,1)),u.boundingSphere=new ln(new T,r*1.5);let d=Zm(),p=new Se({color:"#062a3a",roughness:.14,metalness:0,envMap:t,envMapIntensity:.4,normalMap:d,normalScale:new ot(.09,.09)});this.uniforms={uTime:{value:0},uOffset:{value:this.offset},uWaveDir:{value:nn.map(f=>new ot(f.dx,f.dz))},uWaveAmp:{value:nn.map(f=>f.A)},uWavePhase:{value:nn.map(()=>0)},uPinch:{value:1},uCaps:{value:0},uFoamTex:{value:hw()},uLight:{value:1},uChop:{value:this.chop.map(()=>new we)},uSlope:{value:.03},uRain:{value:0},uWindTo:{value:new ot(1,0)},uSunDir:{value:new T(0,1,0)},uSunCol:{value:new ft},...cw()};let m=this.uniforms,g=nn.map((f,h)=>`wave(p, uWaveDir[${h}], ${f.k.toFixed(5)}, uWaveAmp[${h}], ${f.Q.toFixed(5)} * uPinch, uWavePhase[${h}], disp, tx, tz);`).join(`
`);p.defines={...p.defines,SKY_BLUE:1},p.onBeforeCompile=f=>{Object.assign(f.uniforms,m),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
uniform vec2 uWaveDir[${_o}]; uniform float uWaveAmp[${_o}], uWavePhase[${_o}], uPinch;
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
${g}
disp *= fade;
vec3 objectNormal = normalize(mix(vec3(0.0, 1.0, 0.0), cross(tz, tx), fade));
vCrest = disp.y;
// How sharply the Gerstner waves pinch at this point (the Jacobian of the horizontal motion).
vSteep = 1.0 - (tx.x * tz.z - tx.z * tz.x);
#ifdef USE_TANGENT
vec3 objectTangent = vec3(tangent.xyz);
#endif`).replace("#include <begin_vertex>",`vec3 transformed = position + disp;
vSeaWorld = transformed;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying float vCrest; varying vec3 vSeaWorld; varying float vSteep;
uniform vec4 uChop[${i}]; uniform float uSlope, uRain; uniform vec2 uWindTo; uniform vec3 uSunDir, uSunCol;
uniform float uCaps, uTime, uLight; uniform vec2 uOffset; uniform sampler2D uFoamTex;
${Hf}`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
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
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.92) * uLight, clamp(cap * 1.4, 0.0, 0.9));`)};let v=p.onBeforeCompile;p.onBeforeCompile=(f,h)=>{v(f,h),f.fragmentShader=f.fragmentShader.replace("#include <emissivemap_fragment>",`
{ vec3 ray = normalize(vSeaWorld - cameraPosition); float into = max(0.0, dot(normalize(ray.xz + 1e-4), normalize(uSunDir.xz + 1e-4)));
  float thin = smoothstep(-0.2, 1.8, vCrest) * (0.35 + 0.65 * smoothstep(0.05, 0.4, vSteep));
  totalEmissiveRadiance += uSunCol * vec3(0.012, 0.075, 0.062) * thin * (0.3 + 0.9 * into * into) * (1.0 - smoothstep(200.0, 900.0, length(vSeaWorld.xz))) * (1.0 - clamp(cap, 0.0, 1.0)); }`),f.fragmentShader=f.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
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
  roughnessFactor = clamp(sqrt(sqrt(pow(roughnessFactor, 4.0) + 2.0 * lost * calm + 0.012 * uRain)) + 0.4 * clamp(cap, 0.0, 1.0), 0.08, 1.0); }`)},this.normalMap=d,this.mesh=new Bt(u,p),this.mesh.receiveShadow=!1,this.mesh.frustumCulled=!1,this.mesh.name="sea",this.mesh.userData.noAO=!0,this.deep=new Bt(new Qi(1600,1600).rotateX(-Math.PI/2),new bn({color:"#0b2f40"})),this.deep.position.y=-14,this.deep.userData.noAO=!0,this.mesh.add(this.deep)}update(t,e){this.time=t,this.uniforms.uTime.value=t,this.offset.set(e,0),this.normalMap.offset.set((e/70+t*.004)%1,t*.003%1)}setState({windTo:t,scale:e,swellTo:i,swell:s,wind:r=5}){this.uniforms.uWindTo.value.set(Math.cos(t),Math.sin(t)),this.uniforms.uSlope.value=Math.sqrt(.003+.00512*r),this.chopTo=t;let o=this.uniforms,a=Math.atan2(nn[0].dz,nn[0].dx);nn.forEach((l,c)=>{let u=c<iu?Math.atan2(l.dz,l.dx)+t-a:i;o.uWaveDir.value[c].set(Math.cos(u),Math.sin(u)),o.uWaveAmp.value[c]=c<iu?l.A*e:s}),o.uPinch.value=Math.min(1,1.25/e)}advance(t,e){let i=t-(this.lastT??0),s=e-(this.lastRun??0),r=this.uniforms;this.lastT=t,this.lastRun=e;let o=r.uSlope.value*Math.sqrt(1.3/this.chop.length);this.chop.forEach((a,l)=>{let c=(this.chopTo??0)+a.off,u=Math.cos(c),d=Math.sin(c);a.ph=(a.ph+a.w*i-a.k*u*s)%(2*Math.PI),r.uChop.value[l].set(u*a.k,d*a.k,a.ph,o)}),nn.forEach((a,l)=>{r.uWavePhase.value[l]=(r.uWavePhase.value[l]+a.k*(a.c*i-r.uWaveDir.value[l].x*s))%(2*Math.PI)})}motion(t){let e=this.uniforms,i=2*Math.PI/lw,s={heave:0,pitch:0,roll:0};return nn.forEach((r,o)=>{let a=e.uWaveDir.value[o],l=e.uWaveAmp.value[o],c=e.uWavePhase.value[o],u=r.k*a.x*ow/2,d=r.k*a.y*aw/2,p=Qh(u)*Qh(d);s.heave+=-l*p*Math.sin(c),s.pitch+=l*r.k*a.x*cg(u)*Qh(d)*Math.cos(c);let m=r.k*(r.c-a.x*t),g=Math.abs(m)/i,v=1/Math.hypot(1-g*g,2*lg*g),f=Math.atan2(2*lg*g,1-g*g)*Math.sign(m);s.roll+=l*r.k*a.y*Qh(u)*cg(d)*v*Math.cos(c-f)}),s}setLight(t,e){this.uniforms.uSunDir.value.copy(t.position).normalize(),this.uniforms.uSunCol.value.copy(t.color).multiplyScalar(t.intensity*e)}setCaps(t){this.uniforms.uCaps.value=Math.max(0,Math.min(1,(t-.35)/.6))}heightAt(t,e){let i=this.uniforms,s=0;return nn.forEach((r,o)=>{let a=i.uWaveDir.value[o];s+=i.uWaveAmp.value[o]*Math.sin(r.k*(a.x*t+a.y*e)-i.uWavePhase.value[o])}),s}drift(t,e,i){let s=this.uniforms,r=1-re.smoothstep(Math.hypot(t,e),600,2500);return i.set(0,0,0),nn.forEach((o,a)=>{let l=s.uWaveDir.value[a],c=s.uWaveAmp.value[a]*r,u=o.k*(l.x*t+l.y*e)-s.uWavePhase.value[a],d=o.Q*s.uPinch.value*c*Math.cos(u);i.x+=d*l.x,i.y+=c*Math.sin(u),i.z+=d*l.y}),i}float(t,e,i){let s=hg(t),r=hg(e),o=vo(s),a=vo(s+1),l=vo(r),c=vo(r+1),u=(t-o)/(a-o),d=(e-l)/(c-l),p=u+d<=1;this.drift(p?o:a,p?l:c,i);let m=p?1-u-d:u+d-1;return i.multiplyScalar(m),i.addScaledVector(this.drift(a,l,ug),p?u:1-d).addScaledVector(this.drift(o,c,ug),p?d:1-u),i.x+=t,i.z+=e,i}surfaceAt(t,e){let i=t,s=e;for(let r=0;r<3;r++)this.float(i,s,tu),i+=t-tu.x,s+=e-tu.z;return this.float(i,s,tu).y}};var je=n=>n.toFixed(4),Gf=n=>{let t=new ft(n);return`vec3(${je(t.r)}, ${je(t.g)}, ${je(t.b)})`},ou=`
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
}`,gg=`
// Sheathing in plates 4 ft by 14 in, lapped, nailed, and turned by the sea.
void coppered(inout vec3 c, vec2 m) {
  float row = floor(m.y / 0.36), fy = fract(m.y / 0.36), u = m.x / 1.22 + 0.5 * mod(row, 2.0), col = floor(u), fx = fract(u);
  vec2 id = vec2(col, row), q = vec2(fx * 1.22, fy * 0.36); float px = length(fwidth(m)) * 0.7 + 1e-6;
  float t = hash1(id + 3.0), t2 = hash1(id + 17.0);
  vec4 g = fine(4, m + id * 0.37); float broad = mottle(m * 0.21 + 0.1), mid = mottle(m * vec2(0.62, 0.8) + t * 0.12), spot = mottle(m * 2.3);
  vec3 bright = vec3(0.245, 0.118, 0.072), brown = vec3(0.105, 0.064, 0.046), green = vec3(0.15, 0.27, 0.215);
  c = mix(bright, brown, clamp(0.2 + 0.62 * t + 0.55 * (broad - 0.5) + 0.7 * (g.w - 0.5), 0.0, 1.0)) * (0.82 + 0.36 * g.z);
  float air = smoothstep(-1.0, ${je(os)}, m.y); // verdigris where air and water take turns
  float turned = smoothstep(0.52, 0.86, mid * 0.62 + spot * 0.34 + 0.24 * air + 0.22 * (t2 - 0.5));
  c = mix(c, green * (0.7 + 0.6 * spot), turned * 0.72);
  float lap = min(q.x, q.y), far = min(1.22 - q.x, 0.36 - q.y), near = smoothstep(0.05, 0.012, px);
  vec2 n = vec2(abs(mod(q.x, 0.075) - 0.0375), min(q.y, 0.36 - q.y) - 0.018), n2 = vec2(min(q.x, 1.22 - q.x) - 0.018, abs(mod(q.y, 0.072) - 0.036));
  float nail = min(length(n), length(n2)), head = smoothstep(0.008, 0.005, nail) * near;
  c *= (1.0 - 0.6 * ruled(lap, 0.0022, px)) * (1.0 - 0.25 * near * smoothstep(0.014, 0.007, nail) * (1.0 - head)) * (1.0 + 0.25 * head);
  gSlope = g.xy * 1.6; float r = 0.55 * near; gSlope.x += r * exp(-q.x * 160.0); gSlope.y += r * exp(-q.y * 160.0);
  gSlope += near * 0.05 * vec2(sin(q.x * 84.0), 0.0) * exp(-abs(n.y) * 60.0); // drawn in at the nails
  gAt = m; gMetal = mix(0.55, 0.05, turned); gRough = mix(0.5 + 0.3 * (g.w - 0.5), 0.85, turned); gFine = 0.5;
}`,au={hull:{pars:ou+gg,body:`
vec2 m = vec2(vMapUv.x * ${je(lo-ss)} + ${je(ss)}, vMapUv.y * ${je(rs-Ns)} + ${je(Ns)}); vec3 c; float sea = vDet.y;
vec3 stain = texture2D(map, vMapUv).rgb * 2.0;
if (sea < ${je(os)}) { coppered(c, vec2(m.x, sea - ${je(os)})); }
else {
  float px = length(vec2(dFdx(m.y), dFdy(m.y))) + 1e-6, y = 0.0, h = m.y + 0.006 * (mottle(vec2(m.x * 0.6, 0.2)) - 0.5);
  ${[...Nm,[Qt.qd+.93,Qt.qd+1.02]].map(([n,t])=>`y += clamp((h - ${je(n)}) / px + 0.5, 0.0, 1.0) * clamp((${je(t)} - h) / px + 0.5, 0.0, 1.0);`).join(`
  `)}
  c = mix(${Gf($e.black)}, ${Gf($e.ochre)}, y);
  painted(c, m, 0.22, 1.0);
  c = c * mix(vec3(1.0), stain, 0.95) + (stain.g > 1.0 ? (stain - 1.0) * 0.05 : vec3(0.0));
  // Wind and water: weed and damp on the lowest strakes, higher in some places than others.
  float reach = sea - ${je(os)} - 0.55 * mottle(vec2(m.x * 0.35, 0.6)) + 0.35 * (mottle(m * 1.7) - 0.5), wet = smoothstep(0.45, 0.0, reach);
  c = mix(c, vec3(0.035, 0.045, 0.022) * (0.5 + mottle(m * 3.1)), 0.75 * smoothstep(0.25, -0.12, reach)); c *= 1.0 - 0.4 * wet; gRough = mix(gRough, 0.3, wet * 0.8);
}
diffuseColor.rgb = c;`},lining:{pars:ou,body:`
vec2 m = vec2(vMapUv.x * ${je(lo-ss)}, vMapUv.y * ${je(rs-Ns)}); vec3 c = diffuseColor.rgb;
painted(c, m, 0.24, 0.85); gRough += 0.15; diffuseColor.rgb = c;`},transom:{pars:ou,body:`vec3 c = vDet.y > ${je(ut("poop",-28.5)-.02)} ? ${Gf($e.ochre)} : diffuseColor.rgb; painted(c, vec2(vDet.z, vDet.y), 0.24, 0.6); diffuseColor.rgb = c;`},stern:{pars:ou+gg,body:`
vec2 m = vec2(vDet.z, vDet.y); vec3 c = diffuseColor.rgb;
if (vDet.y < ${je(os)}) coppered(c, m - vec2(0.0, ${je(os)}));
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
diffuseColor.rgb = c; gFine = g.z; gAt = m; gSlope = g.xy * 1.2; gRough = 0.75;`}};au.gallery={pars:au.stern.pars,body:au.stern.body.replace("vec2(vDet.z, vDet.y)","vec2(vDet.x, vDet.y)").replace(/vDet\.y < 3\.6 \|\| vDet\.y > 11\.2 \? 0\.8 : 0\.12/,"0.12")};var Wf={uShot:{value:0}};function Xi(n,t,e={}){if(t==="rope")return dw(n);let i=au[t],s=n.onBeforeCompile,r=n.customProgramCacheKey();return n.onBeforeCompile=(o,a)=>{s?.call(n,o,a),o.uniforms.uDetail=Vn,t==="sail"&&(o.uniforms.uShot=Wf.uShot),e.plank&&(o.uniforms.uPlank={value:e.plank}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vDet; varying vec2 vUvS;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vDet = position; vUvS = uv;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vDet; varying vec2 vUvS; float gFine = 0.5, gRough = 0.8, gMetal = 0.0; vec2 gSlope = vec2(0.0), gAt = vec2(0.0);
${as}${i.pars}`).replace("#include <map_fragment>",`#include <map_fragment>
{ ${typeof i.body=="function"?i.body(e):i.body} }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = clamp(gRough, 0.05, 1.0);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor = gMetal;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal = tilted(normal, -vViewPosition, gSlope, gAt, gl_FrontFacing ? 1.0 : -1.0);`)},n.customProgramCacheKey=()=>`${r}|${t}${e.plank?"":JSON.stringify(e)}`,n}function dw(n){let t=n.onBeforeCompile,e=n.customProgramCacheKey();return n.onBeforeCompile=(i,s)=>{t?.call(n,i,s),i.uniforms.uDetail=Vn,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vDet, vLay;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vDet = position;
#ifdef USE_INSTANCING
{ float R = length(instanceMatrix[0].xyz); vLay = vec3(uv.x, position.y * length(instanceMatrix[1].xyz) / R, R); vDet = (instanceMatrix * vec4(position, 1.0)).xyz; }
#else
vLay = vec3(uv.x, position.y * 20.0, 0.05);
#endif`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vDet, vLay; float gFine;
${as}`).replace("#include <map_fragment>",`#include <map_fragment>
{ float turn = vLay.x * 3.0 + vLay.y * 0.42, w = fwidth(vLay.y * 0.42), sharp = clamp(1.0 - w * 1.6, 0.0, 1.0), close = clamp(1.0 - w * 9.0, 0.0, 1.0);
  float strand = sqrt(abs(sin(turn * 3.14159265))), yarn = abs(sin((vLay.x * 9.0 - vLay.y * 2.1) * 3.14159265));
  gFine = mix(0.6, strand * (1.0 - 0.22 * close * (1.0 - yarn)), sharp);
  float broad = mottle(vDet.xy * 0.23 + vDet.zz * 0.17), fuzz = mottle(vec2(vLay.x * 1.7, vLay.y * vLay.z * 3.0));
  diffuseColor.rgb *= max(0.0, 0.55 + gFine * 0.72) * (0.72 + 0.32 * broad + 0.24 * fuzz); }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor + (0.5 - gFine) * 0.25, 0.05, 1.0);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{ vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition), r1 = cross(dy, normal), r2 = cross(normal, dx);
  float det = dot(dx, r1) * (gl_FrontFacing ? 1.0 : -1.0), h = gFine * vLay.z * 0.22;
  normal = normalize(abs(det) * normal - sign(det) * (dFdx(h) * r1 + dFdy(h) * r2) * smoothstep(0.02, 0.003, length(dx))); }`)},n.customProgramCacheKey=()=>`${e}|rope`,n}function lu(){let n=new Se({color:"#1d2a33",roughness:.08,metalness:.3,emissive:"#ffb562",emissiveIntensity:0,transparent:!0,depthWrite:!1,side:We});return n.forceSinglePass=!0,n.onBeforeCompile=t=>{t.uniforms.uDetail=Vn,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vPane;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPane = uv;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vPane;
${as}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
vec2 light = floor(vPane * vec2(3.1, 3.15)); float own = hash1(light + 3.0); // each light set a little differently
normal = tilted(normal, -vViewPosition, (vec2(own, hash1(light + 9.0)) - 0.5) * 0.05 + (vec2(mottle(vPane * 0.33), mottle(vPane * 0.33 + 0.5)) - 0.5) * 0.12, vPane, gl_FrontFacing ? 1.0 : -1.0);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
if (!gl_FrontFacing) roughnessFactor = 0.4;`).replace("#include <emissivemap_fragment>",`float lamp = gl_FrontFacing ? clamp(emissive.r, 0.0, 1.0) : 0.0;
totalEmissiveRadiance *= gl_FrontFacing ? 0.8 + 0.4 * own : 0.0;`).replace("#include <opaque_fragment>",`float graze = pow(1.0 - abs(dot(normalize(vViewPosition), normal)), 4.0);
diffuseColor.a *= gl_FrontFacing ? mix(mix(0.55, 0.94, graze), 0.62, lamp) : mix(0.07, 0.45, graze);
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>"window-glass",n}function xg(){let n=new qt;n.name="hull";let t=(c,u={},d=c,p=!1)=>{let m=Fe(c,u);return m.name=d,m.userData.shell=p,n.add(m),m},e=c=>new Se(c),i=qm(),s=()=>Xi(e({map:i,roughness:1,metalness:1}),"hull");t("hull_outer_tex",{material:s()},"planking",!0),t("hull_wales_tex",{material:s()},"wales",!0),t("hull_inner_tex",{material:Xi(e({map:Xm(),roughness:.85}),"lining"),shadow:!1},"innerPlanking",!0),t("hull_bulwark",{shadow:!1},"bulwark"),t("hull_ports",{shadow:!1});for(let c of["hull_trim","hull_nettings","hull_hammocks","hull_keel","hull_head","figurehead","stern_carving","gallery_carving"])t(c);t("hull_keel_tex",{material:Xi(e({color:$e.black,roughness:.6}),"gallery")}),t("hull_stern_tex",{material:Xi(e({map:Ym(c=>Ds(c)*Wa(c)),roughness:.45}),"stern")},"stern",!0),t("hull_stern_in_tex",{material:Xi(e({color:"#cdb98c",roughness:.7}),"transom"),shadow:!1},"innerPlanking",!0);let r=lu(),o=t("stern_glass",{material:r,shadow:!1},"stern_glass",!0);o.receiveShadow=!1,o.userData.noAO=!0,t("gallery_tex",{material:Xi(e({map:Km(),roughness:.45}),"gallery")},"quarterGalleries",!0),t("gallery_room"),t("gallery_lining",{shadow:!1});let a=t("gallery_glass",{material:r,shadow:!1},"gallery_glass",!0);a.receiveShadow=!1,a.userData.noAO=!0;let l=e({map:jm(),roughness:.45,metalness:.2});return t("fig_shield_tex",{material:l}),t("stern_shield_tex",{material:l}),n.userData.glow=[r],n}var _g=-31,qf=62,yg=-8.6,bg=17.2,Oi="255,0,0",Fs="0,255,0",vg="0,0,255",fw=[[/^(stove|coal|ash_heap)/,Oi,1,.5],[/^(sty|goat|sheep|cow|coop|pig)/,Oi,.6,.38],[/^(tar_barrel|rope_coil_tar|cable_|paint)/,Oi,.35,.45],[/^(wash_tub|laundry|scuttlebutt|steep_tub|fish_tub|pump_|barrel_water|deck_buckets|bucket_water|mop_bucket|m_swab)/,vg,.55,.8],[/^m_scrub/,vg,.6,1.8],[/^(slush_tub|galley_table|chopping|grog_tub|barrel_open_beef)/,Oi,.45,.45],[/^(barrel_open_flour|sawhorses|workbench|cooper|hewn_spar|bread_bin)/,Fs,.55,.5],[/^(surgeon_table|operating_tub)/,Oi,.6,.5]];function Mg(n,t){let e={};for(let i of["orlop","lower","middle","upper","qd","poop"]){let s=document.createElement("canvas");s.width=t,s.height=Math.round(t*bg/qf);let r=s.getContext("2d"),o=t/qf,a=hi(i.length*77+i.charCodeAt(0));r.fillStyle="#000",r.fillRect(0,0,s.width,s.height),r.setTransform(o,0,0,o,-_g*o,-yg*o),r.globalCompositeOperation="lighter",r.lineCap="round";let l=(f,h,x,_,y,b=1)=>{r.save(),r.translate(f,h),r.scale(1,b);let w=r.createRadialGradient(0,0,0,0,0,x);w.addColorStop(0,`rgba(${_},${y})`),w.addColorStop(.55,`rgba(${_},${y*.6})`),w.addColorStop(1,`rgba(${_},0)`),r.fillStyle=w,r.beginPath(),r.arc(0,0,x,0,7),r.fill(),r.restore()},c=(f,h,x,_,y)=>{for(let b=0;b<7;b++)l(f+(a()-.5)*x*1.3,h+(a()-.5)*x*1.3,x*(.35+a()*.5),_,y*.4,.6+a()*.5)},u=(f,h,x,_)=>{for(let[y,b]of[[1,.3],[.65,.35],[.35,.35]])r.strokeStyle=`rgba(${x},${_*b})`,r.lineWidth=h*y,r.lineJoin="round",r.beginPath(),f.forEach(([w,S],M)=>M?r.lineTo(w,S):r.moveTo(w,S)),r.stroke()},d=f=>{f(1),f(-1)},p=f=>ze(f,ut(i,f)+.3),m=i==="poop"?-28:-27,g=i==="poop"?-14:26;d(f=>{let h=[],x=[];for(let _=m;_<=g;_+=.5)h.push([_,f*p(_)]),Math.abs(_)<26&&x.push([_,f*Math.min(i==="qd"&&_>1.2&&_<15.6?p(_)-1.1:2.15,p(_)-1)+Math.sin(_*.9+f)*.12]);u(h,2.4,Oi,.55),u(h,.9,Oi,.5),u(x,1.3,Fs,i==="orlop"?.3:.5)});for(let f of bi)["qd","poop"].includes(i)||(r.strokeStyle=`rgba(${Oi},0.28)`,r.lineWidth=.3,r.strokeRect(f.x-f.w/2-.2,-f.d/2-.2,f.w+.4,f.d+.4));for(let f of po())for(let[h,x]of[[f.lo,f.foot],[f.hi,f.top]])h===i&&f.a.x===f.b.x&&(c(x.x,x.z,.75,Fs,.55),c(x.x,x.z,.4,Oi,.18));for(let f of Lh)d(h=>{f.from===i&&c(f.x-Math.sign(f.run)*.5,h*f.z,.7,Fs,.6),f.to===i&&c(f.x+f.run*1.3,h*f.z,.7,Fs,.6)});for(let f of Object.values(li))l(f.x,0,1,Oi,.45);for(let f of yi())f.tier.deck===i&&d(h=>{let _=(mt(f.x+.05,f.y)-mt(f.x-.05,f.y))/.1,y=Math.hypot(_,1),b=-_/y,w=h/y,S=h*mt(f.x,f.y),M=f.tier.bore*3.4;for(let E of[M,-M]){let R=P=>[f.x-b*P+-w*E,S-w*P+b*E];u([R(.7),R(f.tier.len+2)],.2,Oi,.8),u([R(1),R(f.tier.len+1.7)],.09,Fs,.7)}c(f.x-b*.8,S-w*.8,.55,Oi,.4)});for(let f of n.solids)if(!(f.level!==i||f.state==="battle"||/^m_|^mess_\d/.test(f.name))){r.save(),r.transform(f.c,f.s,-f.s,f.c,f.cx,f.cz);for(let[h,x]of[[.26,.12],[.14,.14],[.05,.18]])r.fillStyle=`rgba(${Oi},${x})`,r.fillRect(-f.hx-h,-f.hz-h,2*(f.hx+h),2*(f.hz+h));r.restore()}for(let[f,h]of n.batches){let[x,_,y]=f.split("|");if(!(_!==i||y==="battle")){for(let[b,w,S,M]of fw)if(b.test(x))for(let{m:E}of h){let R=E.elements,P=x==="m_scrub"?.5:0;c(R[12]+R[0]*P,R[14]+R[2]*P,S,w,M)}}}for(let f=0;f<420;f++){let h=m+a()*(g-m),x=(a()*2-1)*p(h),_=a();if(_<.5)l(h,x,.08+a()*.35,Oi,.2+a()*.35,.5+a());else if(_<.75)l(h,x,.02+a()*.04,Oi,.9);else if(_<.9){let y=a()*7,b=.1+a()*.6;u([[h,x],[h+Math.cos(y)*b,x+Math.sin(y)*b]],.022,Fs,1.2)}else c(h,x,.4,Fs,.35)}let v=new Ci(s);v.flipY=!1,v.anisotropy=8,v.colorSpace=Tn,e[i]=v}return e}function wg(n,t){let e=n.onBeforeCompile,i=n.customProgramCacheKey();return n.onBeforeCompile=(s,r)=>{e?.call(n,s,r),s.uniforms.uWear={value:t},s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying float vTop;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vTop = normal.y;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying float vTop; uniform sampler2D uWear; vec3 gWear;`).replace("#include <roughnessmap_fragment>",`{ // broken up by the grain, so that dirt sits in the low places and wear on the high
  gWear = vTop > 0.0 ? texture2D(uWear, vec2((vDet.x + ${(-_g).toFixed(1)}) / ${qf.toFixed(1)}, (vDet.z + ${(-yg).toFixed(1)}) / ${bg.toFixed(1)})).rgb : vec3(0.0);
  float rag = clamp(mottle(vDet.xz * 0.45) * 0.6 + mottle(vDet.xz * 1.9 + 0.3) * 0.4, 0.0, 1.0), dirt = clamp(gWear.r * (0.55 + 1.1 * (1.0 - rag)) + (0.5 - gFine) * gWear.r * 0.5, 0.0, 0.9);
  vec3 pale = dot(diffuseColor.rgb, vec3(0.35, 0.45, 0.2)) * vec3(1.42, 1.26, 1.0);
  diffuseColor.rgb = mix(diffuseColor.rgb, pale, clamp(gWear.g * (0.35 + rag) * 0.6, 0.0, 0.6));
  diffuseColor.rgb *= mix(vec3(1.0), vec3(0.3, 0.26, 0.22), dirt);
  gWear.b = smoothstep(0.25, 0.6, gWear.b * (0.6 + rag * 0.9)); diffuseColor.rgb *= mix(vec3(1.0), vec3(0.40, 0.35, 0.29), gWear.b); }
#include <roughnessmap_fragment>`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.46, gWear.b * 0.9);`)},n.customProgramCacheKey=()=>`${i}|worn`,n}var pw={hold:["ballast","hold_frame","ladders_hold"],orlop:["deck_orlop","frame_orlop","ladders_orlop","pillars_orlop"],lower:["deck_lower","frame_lower","ladders_lower","pillars_lower","tiller"],middle:["deck_middle","frame_middle","ladders_middle","pillars_middle","stove_flue"],upper:["deck_upper","frame_upper","ladders_upper"],qd:["deck_qd","frame_qd","ladders_qd","waist","screen_qd"],poop:["deck_poop","frame_poop","poop_rail"]},mw={orlop:.28,lower:.31,middle:.29,upper:.26,qd:.22,poop:.2};function Sg(n,t){let e=new qt;e.name="interior",e.userData.levels={};let i=Mg(n,t?1024:2048);e.userData.wear=i;let s=o=>wg(Xi(new Se({roughness:.85}),"deck",{plank:mw[o]}),i[o]),r=Xi(new Se({roughness:1}),"shingle");for(let[o,a]of Object.entries(pw)){let l=new qt;l.name=`interior-${o}`;for(let c of a){let u=c.startsWith("deck_")?s(o):c==="ballast"?r:void 0;l.add(Fe(c,{material:u,shadow:c!=="ballast"}))}e.add(l),e.userData.levels[o]=l}return e}var le=Math.PI,rt=le/2,gw=n=>yi().filter(t=>t.tier.name===n).map(t=>t.x),xw=n=>bi.find(t=>t.name===n),Eg=n=>new ft(n),yo=["#24365e","#2c3f66","#1f2c48","#4a5a78","#6b5a48","#7a3a30","#3f5548","#8a8478"].map(Eg),Xf=["#efe8d6","#d8cfb8","#9fb2c6","#b8a07a","#c98f7a","#8fa08a","#e6dcc4","#7f93ad"].map(Eg),vw=/m_(stand|arms|talk|rail|pipe|point|lookout|haul1|coil|helm|yard2|sit_drink|sit_cards|dance)$/;function Tg(n){let t=h=>h[Math.floor(n.r()*h.length)],e=h=>(n.r()-.5)*2*h,i=h=>({color:t(vw.test(h)?yo:Xf)}),s=(h,x,_,y,b,w="day",S={})=>n.put(h,x,_,y,b,{state:w,body:.2,quiet:!0,nudge:.7,...i(h),...S}),r=(h,x,_,y,b,w,S={})=>n.on(h,x,_,y,b,w,{minor:!1,...i(x),...S}),o=(h,x,_,y,b)=>r(n.put("stool",x,_,y,b,{nudge:.8}),h,0,0,0,0,{state:"day"}),a=h=>{h(1),h(-1)},l=(h,x,_,y)=>{let b=gw(h);b.forEach((w,S)=>{let M=w+(b[1]-b[0])/2;a(E=>{if(M>x&&M<_){let P=E*(ze(M,ut(h,M)+.3)-.24),L=(S*2+(E>0?0:1))%4,N=n.put(`mess_${L}`,h,M,P,E>0?le:0,{nudge:.24});if(N){n.side("mess_shelf",h,M,E,1.28,.1);for(let I of[1,-1])for(let U of[.45,.95,1.45])if(n.r()<y){let O=t(L===1?["m_sit_cards","m_sit_drink","m_sit_talk"]:L===3?["m_sit_sew","m_sit_talk","m_sit_drink"]:["m_sit_eat","m_sit_drink","m_sit_talk","m_sit_eat"]);r(N,O,I*.62,0,U+e(.05),I>0?le:0)}}else n.side("ditty_bags",h,M,E,1.55,.06)}let R=E*(ze(w,ut(h,w)+.3)-3.9);(S+(E>0?0:1))%2&&n.hang("gun_tools",h,w+.95,E*(ze(w,ut(h,w)+1.8)-2.2),0),S%3===0?n.put("match_tub",h,w+.55,R,0,{nudge:.5,solid:!0,quiet:!0}):S%3===1&&n.put("bucket_water",h,w-.4,R,n.r()*6)})})},c=h=>{for(let x of bi)a(_=>{let y=_*(x.d/2+.34);x.ladder||n.put(h==="lower"?"shot_garland":"shot_garland_12",h,x.x,y,0,{check:!0,solid:!0,quiet:!0,nudge:.2})})};l("lower",-22,7,.62),l("middle",-15,17,.34),l("upper",-12,.5,.2);for(let h of["lower","middle","upper"])c(h);for(let[h,x,_]of[[-17.5,1.5,"chest"],[-17.5,-1.5,"chest_cards"],[-15.2,1.3,"chest_green"],[-14.8,-1.4,"chest_blue"],[-10,1.7,"chest"],[-10.1,-1.8,"chest_open"],[-4.6,2.7,"chest_blue"],[-4.5,-2.7,"chest"],[4.4,2.1,"chest"],[4.2,-2.2,"chest_green"],[8.2,-2.1,"chest_cards"],[11.9,2.1,"chest"],[15.4,-1.6,"chest_blue"],[15.4,1.6,"chest_open"],[16.4,-2.4,"chest"]])n.put(_,"lower",h,x,n.r()<.5?0:le);o("m_sit_cards","lower",-17.5,-2.15,-rt),o("m_sit_drink","lower",-18.75,-1.5,0),s("m_talk","lower",-16.4,-2.1,2.4),s("m_arms","lower",-16.3,1.8,2.8);{let h=n.put("chess_table","lower",-14,.2,0,{nudge:1});n.on(h,"stool",0,0,.64,0,{minor:!1}),n.on(h,"stool",0,0,-.64,0,{minor:!1}),r(h,"m_chess_move",0,0,.63,rt),r(h,"m_chess_think",0,0,-.63,-rt),r(h,"m_chess_watch",-.85,0,.05,.05),r(h,"m_arms",-.35,0,1.4,1.3)}for(let h=8.6;h<20.2;h+=2.5)for(let _=-3.3;_<=3.3;_+=.55){if(bi.some(w=>Math.abs(h-w.x)<w.w/2+.9&&Math.abs(_)<w.d/2+1.1)||Math.abs(_)<.3)continue;let y=n.r()<.62?"m_hammock":"hammock_empty",b=n.r()<.5?0:le;e(1),!n.near(/^gun_tools$/,"lower",h,_,2.4,1.7)&&Math.abs(Math.abs(_)-1.05)>.45&&n.hang(y,"lower",h,_,b,{minor:!1,state:"dark"})}for(let h of[-13.2,-7.4,2.6,9])n.hang("shirt_line","lower",h,h%2?3.4:-3.4,e(.02),{drop:.02,state:"sun"});n.put("grog_tub","lower",-11,2.6,0),o("m_sit_drink","lower",-12.15,2.7,0);let u=li.main.x;n.put("scuttlebutt","lower",.35,-2.6,0),a(h=>{n.put("pump_case","lower",u+1.25,h*1.55),n.put("pump_case","lower",u-1.3,h*1.55),n.put("pump_winch","lower",u,h*1.95,rt,{nudge:.3})}),n.put("pump_dale","lower",u+1.6,3.2,0,{quiet:!0}),n.put("bitts","lower",20.9,0),n.put("cable_coil","lower",23.8,2,1,{s:.75}),n.put("hawser_heap","lower",23.6,-1.9,0),n.put("sty","lower",25,0,0,{nudge:.8});for(let[h,x,_,y]of[["pig",24.7,.3,.4],["piglet",25.3,-.35,2],["piglet",25.55,.1,3.4],["piglet",24.5,-.4,5]])n.put(h,"lower",x,_,y,{state:"day"});n.put("hay_bale","lower",22.4,3.3,.4),n.put("bucket_water","lower",23.7,.8),s("m_carry_bucket","lower",22.6,-.9,.2);{let h=n.put("table_bare","lower",-25.6,-1.5,rt);r(h,"m_mid_sit",0,0,.78,rt),r(h,"m_mid_sit",-.45,0,-.78,-rt);for(let[x,_]of[[0,.72],[-.45,-.72],[.45,-.72],[.5,.72]])n.on(h,"stool",x,0,_,0,{minor:!1})}for(let[h,x,_,y]of[["musket_rack",-26.9,3.4,0],["cutlass_rack",-26.9,-2.4,0],["officer_trunk",-24.4,3.6,rt],["chest_blue",-24.4,-3.6,rt],["arms_chest",-26.7,4.6,0],["pike_rack",-27,1.4,0]])n.put(h,"lower",x,_,y,h==="pike_rack"?{s:.7}:{});n.hang("cot","lower",-26.2,-4.3,0),n.fix("pistol_board","lower",-23.68,-2.2,1,-rt),n.fix("coat_pegs","lower",-23.7,3.2,1.65,-rt),n.put("cartridge_box","lower",-24.2,-1.5),s("m_officer","lower",-25,2.4,2.2),n.put("stove","middle",20.88,0,0,{nudge:.1,s:.88}),s("m_cook","middle",18.35,1.75,.2,"all",{nudge:.8}),s("m_basket","middle",22.9,1.9,2.8,"day"),n.put("chopping_block","middle",23.3,1.1),n.put("galley_table","middle",23.6,2.6,.1),n.put("steep_tub","middle",23.6,-1.9),n.put("coal_heap","middle",21.8,-2.7,0),n.put("firewood","middle",20.3,-2.5,0),n.hang("hams","middle",22.9,-.9,rt),n.hang("pan_rail","middle",21.9,1.75,0,{drop:.1}),n.hang("herbs","middle",24.3,1.8,.4),n.put("dresser","middle",16.55,-.95,rt,{nudge:.2}),n.put("store_shelves","middle",16.55,.98,rt,{nudge:.3,s:.9}),n.put("barrel_open_flour","middle",25,1),n.put("barrel_open_beef","middle",24.9,-.4),n.put("sacks","middle",25.4,-2,1),n.put("barrel_water","middle",22.2,3.4),n.put("crate_cabbage","middle",25,3.2,-.6),n.put("basket_bread","middle",23,3.6),n.put("coop","middle",26.4,.9,-rt),n.put("coop","middle",26.4,-.9,-rt);for(let[h,x,_,y]of[["hen",25.6,.5,2.6],["hen_white",25.8,-.5,1],["cat_ginger",18.75,-1.55,0]])n.put(h,"middle",x,_,y,{state:"day"});s("m_hips","middle",17.6,2.7,-.6),s("m_carry_sack","middle",15.4,-2.6,.3),n.put("capstan_bars","middle",-6.4,2.3,0),n.put("capstan_bars","middle",3.9,-2.4,0),n.put("scuttlebutt","middle",-4.6,-1.7,0),n.put("grog_tub","middle",.2,2.4,0),s("m_marine","middle",.2,3.1,-rt,"all"),s("m_talk","middle",-.7,2.5,.1),s("m_stand","middle",-1.1,3.2,.5);for(let[h,x,_]of[["chest",-10.3,1.7],["chest_cards",-10.2,-1.8],["chest_green",-13.9,1.9],["chest",12,-2.2],["chest_open",15.6,1.9],["hammock_rolls",-13.8,-2],["hammock_rolls",8.2,2.2]])n.put(h,"middle",x,_);{let h=n.put("chest","middle",8.1,-2.4,0);r(h,"m_sit_fiddle",0,0,.12,-rt),s("m_dance","middle",7.7,-3.6,rt),s("m_arms","middle",9,-3.5,1.9),s("m_sit_deck","middle",6.7,-3.4,.7)}{let h=n.put("chess_table_fine","middle",-26.6,1.7,0,{nudge:1.2});n.on(h,"chair",0,0,.72,le,{minor:!1}),n.on(h,"chair",0,0,-.72,0,{minor:!1}),r(h,"m_officer_chess",0,0,.66,rt),r(h,"m_officer_chess_think",0,0,-.66,-rt)}let d=n.put("table_wardroom","middle",-23.6,0,0,{nudge:.3});for(let h=0;h<6;h++)a(x=>{n.on(d,h%2?"chair":"chair_red",-2.15+h*.86,0,x*.86,x>0?le:0,{minor:!1}),(h*3+(x>0?1:0))%4===0&&r(d,t(["m_officer_sit","m_officer_write"]),-2.15+h*.86,0,x*.8,x>0?rt:-rt)});n.put("sideboard","middle",-17.3,-2.45,0,{nudge:.3}),n.put("bookcase","middle",-17.5,2.55,le,{nudge:.3}),n.put("wine_cooler","middle",-20.7,2.35),n.put("floorcloth","middle",-23,0,0),n.put("floorcloth","middle",-26,0,0),n.put("locker_seat","middle",-27.7,0,rt,{nudge:.4}),n.fix("painting_sea","middle",-24.3,-2.86,1.35,0),n.fix("painting_lady","middle",-21.6,-2.86,1.35,0),n.fix("barometer","middle",-23.3,2.86,1.35,le),n.fix("sword_rack","middle",-25.6,2.86,1.5,le),s("m_officer","middle",-19.9,-1.6,.4),n.put("dog","middle",-20.8,-2.2,.8,{state:"day"});for(let[h,x]of[[-24.5,1],[-24.6,-1],[-19.4,-1],[-16.4,-1]])n.hang("cot","middle",h,x*5,h>-20?rt:0,{minor:!1}),n.put("officer_trunk","middle",h+.4,x*6.1,0,{nudge:.8}),n.put("washstand","middle",h-1.1,x*3.5,0,{nudge:1.4}),n.side("shelf_officer","middle",h,x,1.35,.12),n.fix("coat_officer","middle",h+.9,x*2.98,1.55,x>0?0:le),n.put("commode","middle",h+1.2,x*4.4,rt,{nudge:.7,quiet:!0});{let h=n.put("desk","middle",-25.9,5.9,rt,{nudge:.9});r(h,"m_officer_write",0,0,.95,rt),n.on(h,"chair",0,0,.95,le,{minor:!1})}n.put("store_shelves","middle",-16.3,6,-rt,{nudge:.6}),n.put("crate_bottles","middle",-16.7,4.3),n.put("barrel","middle",-19,6.2,0,{nudge:.8}),n.put("basket_apple","middle",-16.7,3.5),n.put("cheeses","middle",-17,5.2),n.put("carpet","upper",-26.1,0,rt);{let h=n.put("desk_writing","upper",-26.3,0,rt,{nudge:.2});n.on(h,"armchair",0,0,-.75,0,{minor:!1}),r(h,"m_nelson_write",0,0,-.68,-rt)}n.put("locker_seat","upper",-28.1,2,rt,{nudge:.4}),n.put("locker_seat","upper",-28.1,-2,rt,{nudge:.4}),n.put("settee","upper",-26.2,-5.4,0,{nudge:.6}),n.put("globe","upper",-24.3,2.2),n.put("bookcase","upper",-23.85,-2.6,-rt,{nudge:.3});{let h=n.put("table_round","upper",-25.6,4.3,0);for(let x of[.3,2.4,4.5])n.on(h,"armchair",Math.cos(x)*.95,0,Math.sin(x)*.95,-x-rt,{minor:!1})}n.put("sideboard","upper",-23.95,-5,-rt,{nudge:.4}),n.put("sextant_table","upper",-27.9,4.4,rt),n.put("chronometer","upper",-24,3.5,-rt,{nudge:.4}),n.put("officer_trunk","upper",-27.8,-3.9,rt),n.fix("painting_lady","upper",-23.69,1.5,1.35,-rt),n.fix("barometer","upper",-23.69,-1.5,1.35,-rt),n.fix("painting_sea","upper",-23.69,5.3,1.35,-rt),n.fix("coat_admiral","upper",-23.72,2.5,1.7,-rt),s("m_officer","upper",-25,-1.3,2.7),n.put("dog_bed","upper",-27.6,-1.2);{let h=n.put("table_dining_laid","upper",-21.5,0,rt,{nudge:.3});for(let x=0;x<5;x++)a(_=>{n.on(h,"chair_red",-1.35+x*.68,0,_*.88,_>0?le:0,{minor:!1}),(x+(_>0?0:1))%3===0&&r(h,t(["m_officer_sit","m_mid_sit"]),-1.35+x*.68,0,_*.82,_>0?rt:-rt)});n.put("floorcloth","upper",-21.7,0,0)}n.put("sideboard","upper",-23.2,2.7,rt,{nudge:.5}),n.put("wine_cooler","upper",-19.3,2.2),n.fix("painting_sea","upper",-18.68,.3,1.35,-rt),n.fix("clock_bracket","upper",-18.75,3.1,1.2,-rt),n.put("crate_bottles","upper",-19.1,3.6,0,{nudge:.8}),s("m_marine","upper",-14.1,-2.4,0,"all"),n.hang("cot_nelson","upper",-16.55,4.3,rt,{minor:!1}),n.put("washstand","upper",-18.2,2,rt,{nudge:.4}),n.put("commode","upper",-16.1,6,-rt,{nudge:.5}),n.put("officer_trunk","upper",-16.1,2.3,rt,{nudge:.4}),n.fix("mirror","upper",-18.52,2.9,1.4,rt),n.fix("coat_admiral","upper",-15.72,3.1,1.7,-rt),n.put("chair","upper",-17.9,3,.6,{nudge:.5});{let h=n.put("desk","upper",-16.3,-2.9,le,{nudge:.6});r(h,"m_officer_write",0,0,.95,rt),n.on(h,"chair",0,0,.95,le,{minor:!1})}n.put("bookcase","upper",-14.05,-4,-rt,{nudge:.5}),n.put("chest_open","upper",-16.4,-.5,rt,{nudge:.6}),n.fix("coat_pegs","upper",-13.82,.2,1.65,-rt),n.put("musket_rack","upper",-18.2,-.4,rt,{nudge:.5,s:.9});{let h=n.put("sail_bench","upper",8.2,-3.1,0,{nudge:.5});r(h,"m_sit_sew",-.45,0,0,-rt),n.put("sail_bundle","upper",8.2,2.3,0,{nudge:.8,s:.8})}n.put("sawhorses","upper",2.3,-3.6,0,{nudge:.9,s:.85}),s("m_saw","upper",3.4,-4,-1.2),n.put("cooper","upper",11.9,3,.4,{nudge:.6}),s("m_hammer","upper",11.1,3.3,.4),n.put("grindstone","upper",12,-3,.3);for(let h of[1,-1])n.push("spare_spars","qd",n.matrix(7,ut("qd",7)+.36,h*4.33,0,.8),"all");n.put("goat","upper",14.6,2,2.6,{state:"day"}),n.put("sheep","upper",14.6,-2,.6,{state:"day"}),n.put("sheep","upper",15.2,-2.7,2.2,{state:"day"}),n.put("hay_bale","upper",16.4,2.1,.3,{nudge:.9}),n.put("wash_tub","upper",.4,2.9),s("m_scrub","upper",-.6,-2.6,.2),s("m_scrub","upper",-1,-3.4,.1),n.put("holystones","upper",-1.8,-2.2),s("m_swab","upper",.4,-3.6,.6);for(let h of[5,9,13])n.hang("shirt_line","upper",h,h===9?-5.2:5.4,0,{drop:.05});for(let[h,x,_]of[["coop",16.8,-3.1],["barrel_stack",20.4,1.2],["crates",20.3,-2.2],["rope_coil",18.9,2.6],["rope_coil_tar",19.6,2.9],["chest_cards",-10.2,1.8],["chest_blue",-10.4,-1.7],["fire_bucket",-3.9,1.7],["mop_bucket",-4.3,-1.6],["hammock_rolls",-6.4,1.9],["scuttlebutt",-5.5,-1.3],["shot_pile",-.2,.9]])n.put(h,"upper",x,_,0);s("m_stand","upper",-9.5,2.5,-2),s("m_talk","upper",-10.3,2.6,.2),s("m_basket","upper",17.6,2.3,2.9);for(let[h,x,_]of[[24,1.3,1],[24,2.18,1],[26.5,1.3,0],[26.5,2.18,1]])n.hang("cot","upper",h,x,0,{minor:!1}),_&&n.hang("m_patient","upper",h+.02,x,le,{state:"day"});n.put("medicine_chest","upper",23,4.6,rt,{nudge:.7}),n.put("table_small","upper",24.4,4.2,0,{nudge:.6}),n.put("bandages","upper",25.6,3.4),n.put("bucket_water","upper",25.2,.95),s("m_surgeon","upper",24.5,3.62,rt,"day",{nudge:.4}),n.put("stool","upper",25.4,4),n.put("hawser_heap","upper",25.5,-2.2,.5),n.put("sail_bundle","upper",24,-2.7,.3),n.put("blocks","upper",24.6,-1.1);{let h=n.put("table_chart","qd",-26,0,rt,{nudge:.3});n.on(h,"armchair",0,0,-.95,0,{minor:!1}),n.on(h,"chair",.5,0,.9,le,{minor:!1}),r(h,"m_officer_write",0,0,-.92,-rt)}n.put("carpet","qd",-26,0,rt,{s:.9}),n.put("locker_seat","qd",-28.4,0,rt,{nudge:.6}),n.put("settee","qd",-25.4,4.9,le,{nudge:.8}),n.put("bookcase","qd",-23.5,2.4,-rt,{nudge:.3}),n.put("desk","qd",-24.6,-4.8,0,{nudge:.8}),n.put("globe","qd",-24.2,-1.7),n.fix("painting_sea","qd",-23.29,-2,1.35,-rt),n.fix("sword_rack","qd",-23.29,3.7,1.4,-rt),n.fix("barometer","qd",-23.29,1.2,1.3,-rt);{let h=n.put("table_round","qd",-21.9,-3,0,{nudge:.5});for(let x of[.8,2.4,3.9,5.5])n.on(h,"chair",Math.cos(x)*.88,0,Math.sin(x)*.88,-x-rt,{minor:!1});r(h,"m_officer_sit",Math.cos(2.4)*.82,0,Math.sin(2.4)*.82,-2.4+le)}n.put("sideboard","qd",-22.9,-4.9,rt,{nudge:.6}),n.put("wine_cooler","qd",-19.6,-2.1,0,{nudge:.5}),n.hang("cot","qd",-21.7,3.2,0,{minor:!1}),n.put("washstand","qd",-22.8,2.1,rt,{nudge:.4}),n.put("officer_trunk","qd",-22,4.7,0,{nudge:.6}),n.fix("coat_officer","qd",-19.58,2.6,1.55,-rt),a(h=>{let x=n.put("desk","qd",-15.8,h*2.5,h>0?0:le,{nudge:.6});x&&(n.on(x,"windsor",0,0,.9,le,{minor:!1}),h>0&&r(x,"m_officer_write",0,0,.92,rt)),n.hang("cot","qd",-15.4,h*5.3,rt,{minor:!1}),n.put("chest_green","qd",-16.6,h*5.6,0,{nudge:.9,quiet:!0}),n.side("shelf_officer","qd",-15.9,h,1.3,.12)}),s("m_helm","qd",pe-1.55,1,0,"all",{nudge:.2}),s("m_helm","qd",pe-1.55,-1,0,"all",{nudge:.2}),s("m_nelson","qd",-7.9,2.1,.5,"battle"),s("m_captain","qd",-7,2.9,2.6,"all",{nudge:.4}),s("m_officer_glass","qd",-5.2,-2.6,-1,"all"),s("m_mid","qd",-10.4,-2.3,.4,"all"),s("m_marine","qd",-12.6,2,0,"all"),s("m_marine","qd",-12.6,-2,0,"all"),n.put("grating_a","qd",-11.55,0,0,{solid:!1}),n.put("grating_b","qd",-5.4,0,0,{solid:!1}),n.put("log_reel","qd",-10.7,1.5),n.put("telescope","qd",-10.9,-.6,.6,{lift:.22}),n.put("flag_locker","poop",-27.4,0,rt,{nudge:.8});for(let[h,x,_]of[["shot_garland_12",-9.9,2.8],["shot_garland_12",-9.9,-2.8],["fire_bucket",-4,1.7],["fire_bucket",-4,-1.7],["flemish_coil",-1,2],["flemish_coil",-1,-2],["bucket_sand",-6.3,1.9]])n.put(h,"qd",x,_,0);s("m_haul1","qd",-.6,2.9,le-.1),s("m_haul2","qd",.35,2.95,le-.1,"day",{nudge:.3}),s("m_haul3","qd",-.6,-2.9,le),s("m_coil","qd",-3,-2.9,1.2),s("m_swab","qd",-6.8,-3.2,2);for(let[h,x,_,y]of[["m_rail",4.5,1,-rt],["m_pipe",5.4,1,.6],["m_marine",2.2,1,-rt],["m_carry_cask",9,1,0],["m_stand",12.4,1,2.4],["m_carry_sack",6,-1,0],["m_rail",10.2,-1,rt],["m_point",11,-1,.9],["m_sit_deck",13.3,-1,1.4],["m_marine",2.2,-1,rt]])s(h,"qd",x,_*(ze(x,ut("qd",x)+1)-(h==="m_rail"?.75:1.1)),y,h.includes("marine")?"all":"day",{nudge:h==="m_rail"?.2:.6});for(let[h,x,_]of[["rope_coil",18.2,2.2],["rope_coil_tar",18.2,-2.3],["shot_garland_12",19.7,2.9],["flemish_coil",24.6,1.6],["flemish_coil",24.6,-1.6],["hawser_heap",25.6,0],["bucket_water",19.6,-2],["tar_barrel",17.6,-3.4],["paint_pots",17.2,2.9],["blocks",25.2,-2.2]])n.put(h,"qd",x,_,n.r()*3);s("m_lookout","qd",26.2,.6,.15,"all"),s("m_coil","qd",24,-2,.6),o("m_sit_sew","qd",18.1,-1.2,2.2),s("m_barber","qd",24.4,2.6,.4),s("m_talk","qd",20,-2.6,-2),s("m_arms","qd",19.1,-2.8,.2),s("m_haul2","qd",17.4,1.7,.1);for(let[h,x,_,y]of[["arms_chest",-21.5,1.2,0],["arms_chest",-21.5,-1.2,0],["flemish_coil",-25.2,2.4,0],["flemish_coil",-25.2,-2.4,0],["coop",-24.6,0,0],["signal_bundle",-26.4,1.5,.4],["rope_coil",-16.2,1.9,0],["rope_coil",-16.2,-1.9,0],["telescope",-21.4,1.2,.3]])n.put(h,"poop",x,_,y,h==="telescope"?{lift:.63}:{});s("m_mid","poop",-26.2,-1.4,2.8,"all"),s("m_officer_glass","poop",-24.5,3.4,2.4,"all"),s("m_marine","poop",-28,1.8,le,"all"),s("m_marine_rest","poop",-18,3.2,-.7),s("m_marine_rest","poop",-17.2,3.9,2.2),s("m_haul1","poop",-20.6,-3.4,.2),s("m_rail","poop",-22.5,-ze(-22.5,ut("poop",-22.5)+1)+.72,rt,"day",{nudge:.15});for(let[h,x,_]of[["hen",-24,.7],["hen_white",-25.3,-.6]])n.put(h,"poop",x,_,n.r()*6,{state:"day"});n.put("surgeon_table","orlop",-15.6,0,0,{nudge:.3,state:"battle"}),n.put("surgeon_tools","orlop",-17.3,.95,0,{nudge:.4,state:"battle"}),n.put("operating_tub","orlop",-14.3,.95,0,{state:"battle"}),n.put("bandages","orlop",-14.2,-.95),n.put("bucket_water","orlop",-16.6,-.95),n.put("lantern_deck","orlop",-17.6,-.9),n.put("m_operated","orlop",-15.6,0,0,{state:"battle",lift:.02}),s("m_surgeon","orlop",-15.6,.85,rt,"battle",{nudge:.3}),s("m_surgeon","orlop",-15.1,-.85,-rt,"battle",{nudge:.3});{let h=n.put("table_small","orlop",-15.6,0,rt,{nudge:.3,state:"day"});n.on(h,"bandages",0,.75,0,.4,{state:"day",s:.7})}s("m_mid","orlop",-17.3,.2,0,"day",{nudge:.5});for(let[h,x,_]of[[-9.7,2.2,0],[-9.6,3.3,.1],[-9.7,-2.3,.05],[-7.2,2.4,0],[-7,3.5,0],[-5.8,-2.6,.2],[-7.3,-3.6,0],[-9.8,-3.5,0],[-4.7,3,.1]])n.put("pallet","orlop",h,x,_,{state:"battle",nudge:.4}),n.put("m_wounded","orlop",h,x,_,{state:"battle",nudge:0,lift:.02});s("m_carry_bucket","orlop",-11,2.5,2.6,"battle"),s("m_talk","orlop",-8.4,-2.9,.4,"battle");{let h=n.put("table_bare","orlop",-14,-4,0,{nudge:.4});for(let[x,_]of[[-.45,.8],[.45,.8],[0,-.8]])n.on(h,"stool",x,0,_,0,{minor:!1});r(h,"m_mid_sit",-.45,0,.84,rt,{state:"day"}),r(h,"m_mid_sit",0,0,-.84,-rt,{state:"day"})}for(let[h,x,_]of[["chest_blue",-16.3,-5],["chest",-11.7,-4.9],["officer_trunk",-11.8,-2.5],["chest_open",-16.3,-2.4]])n.put(h,"orlop",x,_,rt,{nudge:.6});n.hang("hammock_empty","orlop",-14,-5.4,0),n.hang("lantern_brass","orlop",-13,-3.6),n.fix("coat_pegs","orlop",-16.92,-3.6,1.45,rt),n.fix("cutlass_rack","orlop",-11.12,-3.9,.1,-rt,{s:.8});for(let[h,x]of[[-25.4,-2.4],[-26.3,-1],[-26.3,1.3],[-24.3,-3.3],[-24.3,-1.2]])n.put("bread_bin","orlop",h,x,rt,{nudge:.3});n.put("barrel_open_biscuit","orlop",-24.1,.9,0,{nudge:.3}),n.put("sacks_flat","orlop",-26,3.2,rt,{nudge:1,s:.7}),n.put("rat","orlop",-23.9,.4,2,{state:"all"}),n.put("slop_shelves","orlop",-21.9,-5,0,{nudge:.9,s:.8}),n.put("purser_desk","orlop",-21,-2.2,le,{nudge:.5}),s("m_purser","orlop",-21,-3.2,-rt,"day",{nudge:.5}),n.put("candle_box","orlop",-22.9,-2.3),n.put("scales","orlop",-22.9,-3.8,rt,{nudge:.6}),n.put("chest","orlop",-20.9,-5.5,rt,{nudge:.6}),n.put("marine_shelves","orlop",-19.3,-5.7,0,{nudge:.8}),n.put("chest_green","orlop",-19.6,-2.2,0,{nudge:.6}),n.put("musket_rack","orlop",-19.8,-3.8,rt,{nudge:.6}),n.put("store_shelves","orlop",-22.4,5.4,le,{nudge:.8}),n.put("cheeses","orlop",-21.55,2),n.put("crate_bottles","orlop",-21.55,2.8,rt),n.hang("cot","orlop",-20.3,4.6,rt,{minor:!1}),n.put("medicine_chest","orlop",-18.7,5,-rt,{nudge:.8}),n.put("table_small","orlop",-19.4,2.3,0,{nudge:.5}),n.put("stool","orlop",-19.4,2.9),n.put("bookcase","orlop",-20.7,2.4,rt,{nudge:.5,s:.95}),n.put("cartridge_rack","orlop",-22.4,-1.1,0,{nudge:.3,s:.8});for(let h of[-.6,-.1])n.put("powder","orlop",-21.6,h,0,{nudge:.3});for(let h of[2.7,11.4])a(x=>n.put("cable_coil","orlop",h,x*4.4,h*x,{nudge:.5}));for(let[h,x,_,y]of[["hawser_heap",4,2.4,0],["rope_reel",8.1,-2.6,0],["rope_coil_tar",4.2,-2.6,0],["spare_spars",-5.4,5,.05],["crates",-9.4,4.7,0],["barrel_stack",-7.2,-4.9,.4],["barrel",-5.9,-5,0],["barrel",-5.2,-4.8,0],["sacks",-9.2,-5,0],["crate_lemons",-3.4,4.6,.1],["crate_oranges",-1.9,3.6,.2],["sack_potato",-3.2,-4.8,0],["sack_onion",-2.4,-4.9,0],["barrel_open_apples",-1.6,-4.8,0],["canvas_bolts",-.8,4.8,0],["pump_case",-3.3,1.1,0],["pump_case",-1.5,-1.1,0],["fire_bucket",-4.6,1.4,0],["firewood",12.4,2.7,rt],["cat",0,2.2,1]])n.put(h,"orlop",x,_,y,{nudge:.6,...h==="cat"?{state:"all"}:{}});s("m_carry_cask","orlop",-3,3,le),s("m_carry_sack","orlop",9.9,2.9,le),s("m_sit_deck","orlop",.2,-3,1),n.put("blocks_rack","orlop",15.9,5,le,{nudge:.8,s:.9}),n.fix("rope_wall","orlop",14.08,3.6,-.02,rt,{s:.92}),n.put("rope_coil","orlop",16.6,2.4),n.put("rope_coil_tar","orlop",16.7,3.4),n.put("tar_barrel","orlop",14.6,4.4,0,{nudge:.6}),n.put("blocks","orlop",15.4,3.6),n.put("paint_pots","orlop",14.8,2.4),s("m_coil","orlop",15.8,2.4,.4),n.put("workbench","orlop",15.8,-4.3,le,{nudge:.6}),s("m_plane","orlop",15.7,-3.2,rt,"day",{nudge:.5}),n.fix("tool_wall","orlop",17.42,-3.6,1.05,-rt,{s:.85}),n.put("timber","orlop",15.8,-5.3,0,{nudge:.6,s:.8}),n.put("shot_plugs","orlop",14.6,-2.4,rt,{nudge:.5}),n.put("sail_stack","orlop",19.2,3.2,0,{nudge:.6,s:.85}),n.put("sail_bundle","orlop",19.2,1.3,0,{nudge:.5,s:.85}),n.put("canvas_bolts","orlop",18.1,2.2,rt,{nudge:.5}),n.put("rope_reel","orlop",19.6,-3.4,rt,{nudge:.6}),n.put("rope_coil","orlop",18.4,-3.2,0,{nudge:.5}),n.put("rope_coil","orlop",19.6,-2.1,0,{nudge:.5}),n.put("blocks","orlop",19.9,-1),n.fix("rope_wall","orlop",20.5,-2.2,-.02,-rt,{s:.9}),n.put("cartridge_rack","orlop",21.7,1,le,{nudge:.4,s:.9});for(let h of[-1.3,1.3])n.put("powder","orlop",21.2,h,0,{nudge:.3});for(let h of[-.9,.9])n.put("cartridge_box","orlop",22.6,h);let p=(h,x,_)=>Math.abs(x)>1+_&&!(Math.abs(h-u)<3.1&&Math.abs(x)<2.7+_)&&!(h>-.4&&h<4&&x<.4&&x>-5.6),m=(h,x,_,y,b)=>{for(let w=h;w<=x;w+=y+.06)for(let S=0;S<3;S++){let M=-5.3+b+S*b*1.75,E=ze(w+y/2,M)-.28,R=ze(w-y/2,M)-.28,P=Math.min(E,R)-b;for(let L=1.1+b+S%2*b;L<=P-(S===2?.8:0);L+=2*b+.02)a(N=>{if(!p(w,N*L,b)||n.r()<.02*S)return;let I=n.matrix(w+e(.03),-5.3+S*b*1.75,N*L,n.r()<.5?0:le);n.push(_,"hold",I,"all"),S===0&&n.solids.push({...n.footprint(_,I,1),level:"hold",state:"all",name:_})})}};m(5.1,13.8,"leaguer",1.6,.52),m(-18.4,-10.2,"butt",1.3,.42),m(-9,-6.2,"hogshead",1,.36);for(let[h,x,_,y]of[["shot_locker",-5.3,1.2,rt],["shot_locker",.35,1.5,rt],["ballast_pigs",-5.7,2.6,0],["sacks_flat",1.6,2.4,0],["sacks_flat",2.8,2.5,.1],["sacks",1.4,3.6,0],["barrel_open_beef",2.6,3.7,0],["crates",3.2,4.4,0],["crate",.8,4.4,0],["barrel",4,1.7,0],["barrel",4.4,2.4,0],["lantern_deck",4.3,1.1,0],["rat",5,.7,1],["rat",-8,-.6,3],["barrel_water",4.4,-1.5,0],["bucket",4.2,-.8,0]])n.put(h,"hold",x,_,y,{nudge:.8});s("m_carry_cask","hold",3.4,.7,le,"all"),s("m_hips","hold",6.2,-.4,2.6,"all"),s("m_carry_bucket","hold",-9.2,.3,.1,"all"),n.put("filling_table","hold",16.4,-1.9,0,{nudge:.5}),n.put("cartridge_rack","hold",17.6,1.9,le,{nudge:.5,s:.9}),n.put("light_room","hold",15.5,1.7,rt,{nudge:.5}),n.put("powder_open","hold",15.6,-1.3,0,{nudge:.4}),n.put("felt_slippers","hold",15.3,.7,.4),n.put("cartridge_box","hold",17.4,-.8),s("m_boy","hold",16.8,.6,le,"all");for(let h=18.5;h<21.6;h+=.44)for(let x=0;x<2;x++){let _=Math.min(2.7,ze(h,-5.25)-.4);for(let y=.75;y<=_;y+=.43)a(b=>{let w=n.matrix(h,-5.3+x*.57,b*y);n.push("powder","hold",w,"all"),x||n.solids.push({...n.footprint("powder",w,1),level:"hold",state:"all",name:"powder"})})}for(let[h,x,_,y]of[["lower",-21,22,"lantern"],["middle",-14,24,"lantern"],["upper",-12.5,1,"lantern"],["upper",17,26,"lantern"],["orlop",-10,13,"lantern"],["hold",-17,14,"lantern"]])for(let b=x,w=0;b<=_;b+=3.4,w++)(!bi.some(S=>Math.abs(b-S.x)<S.w/2+.2)||h==="hold")&&n.hang(y,h,b,w%2?1.05:-1.05,0,{minor:!1});for(let[h,x,_]of[["middle",-23,0],["middle",-26.5,0],["middle",-24.6,4.6],["middle",-18,4.6],["middle",-24,-4.6],["middle",-18.4,-4.6],["upper",-26,1.6],["upper",-26.4,-3],["upper",-20.9,0],["upper",-17.2,3.4],["upper",-16.2,-3],["qd",-25.2,1],["qd",-21.6,-3.6],["qd",-21.3,3.8],["qd",-15.8,3],["qd",-15.8,-3],["orlop",-15.6,0],["orlop",-21,-3.8],["orlop",-22,3.6],["orlop",-19.6,3.8],["orlop",15.8,3],["orlop",15.8,-3],["orlop",19,2],["orlop",19,-2],["lower",-26,.4]])n.hang("lantern_brass",h,x,_,0,{minor:!1});for(let h of yi())a(x=>{let _=h.tier,y=_.deck,b=new T(...(P=>[-P,0,x])((mt(h.x+.05,h.y)-mt(h.x-.05,h.y))/.1)).normalize(),w=Math.atan2(-b.z,b.x),S=mt(h.x,h.y),M=new T(-b.z,0,b.x),E=(P,L,N,I=0,U={})=>{let O=h.x+b.x*-L+M.x*N,B=x*S+b.z*-L+M.z*N;s(P,y,O,B,w+I,"battle",{nudge:.35,...U})},R=Math.round((h.x-_.x0)/_.dx);if((R+(x>0?0:1))%2){E("m_spike",_.len*.8,1.05,.9);return}E("m_lanyard",_.len+1.8,.1),E("m_tackle",_.len*.7,1.15,le),E("m_tackle",_.len*.7,-1.15,le),E("m_shot",1.2,1.1,-.6),E("m_ram",1.6,-1.12,.1),R%4===0&&E("m_boy",_.len+1.8,1,.4)});a(h=>{for(let x=-27;x<-14.5;x+=1.5)s("m_marine_fire","poop",x,h*(ze(x,ut("poop",x)+1)-.55),h>0?-rt:rt,"battle",{nudge:.2});for(let x=2.4;x<15;x+=1.7)s("m_marine_fire","qd",x,h*(ze(x,ut("qd",x)+1)-.55),h>0?-rt:rt,"battle",{nudge:.2})});for(let[h,x,_,y]of[["lower",-1,3.2,.5],["lower",9,-2.6,2],["middle",-9,2.6,1],["middle",12,2.5,3],["upper",-6,2.6,.4],["upper",6,-3,2.6]])s("m_boy",h,x,_,y,"battle");let g=h=>h<pe?"poop":"qd",v=(h,x,_)=>{let y=Math.max(2,Math.round((x-h)/.3)),b=[];for(let w=0;w<=y;w++){let S=h+(x-h)*w/y,M=ut(g(S),S)+.95;b.push(new T(S,M,_*(ze(S,M)-.15)))}for(let w=0;w<y;w++){let S=b[w],M=b[w+1],E=n.matrix((S.x+M.x)/2,(S.y+M.y)/2,(S.z+M.z)/2,Math.atan2(-(M.z-S.z),M.x-S.x));n.push("pin_rail",g(S.x),E.scale(new T(S.distanceTo(M),1,1)),"all")}b.forEach((w,S)=>{!S||S===y||(n.push("pin",g(w.x),n.matrix(w.x,w.y,w.z),"all",{minor:!0}),S%2&&n.push(S%5?"hang_coil":"hang_coil_tar",g(w.x),n.matrix(w.x,w.y+.02,w.z-_*.07,rt+e(.15)),"all",{minor:S%4===1}))});for(let w=h+.7;w<x-.4;w+=2.9)n.fix("rope_coil_s",g(w),w,_*(ze(w,ut(g(w),w)+.3)-.5),.01,w)},f=yi().filter(h=>h.tier.deck==="qd").map(h=>h.x).sort((h,x)=>h-x);a(h=>{for(let x=0;x<f.length-1;x++){let _=f[x]+.65,y=f[x+1]-.65;y-_>.8&&_>pe+.3&&y-_<4&&v(_,y,h)}v(Ls+1.4,Vi-.4,h),v(f[f.length-1]+.7,_i(8)-4.6,h),v(gi(10)+3,pe-.8,h);for(let x=-27;x<pe-2.2;x+=1.75)n.side("fire_buckets","poop",x,h,.62,.05,{s:.92})});for(let h of[li.main.x,li.fore.x]){n.push("fife_rail","qd",Us("qd",h,0),"all");for(let[x,_]of[[-1.7,1],[1.6,-1.1],[-1.6,-1.3]])n.fix("rope_coil","qd",h+x,_,0)}for(let h of yi())a(x=>{for(let[_,y]of[[-.62,.55],[.62,.55],[0,h.tier.len+1.35]]){let b=x*(mt(h.x,h.y)-y-(y>1?0:.2));n.fix("ring_bolt",h.tier.deck,h.x+_,b,.005,rt*x)}});for(let h of["after hatch","fore hatch","main hatch"]){let x=xw(h);x.x>Ls&&x.x<Vi&&n.push(`hatch_grate_${h.replace(" ","_")}`,"upper",n.matrix(x.x,ut("upper",x.x)+.12,0),"all")}for(let h of["middle","lower"])n.push("hatch_grate_forward_hatch",h,n.matrix(18.2,ut(h,18.2)+.12,0),"all")}var zs=Math.PI,Xe=zs/2;function Ag(n){let t=hi(2110),e=()=>t()*zs*2,i=v=>{v(1),v(-1)},s=v=>v[Math.floor(t()*v.length)],r={minor:!0},o=(v,f,h,x,_=0,y={})=>n.put(v,f,h,x,_,{check:!0,nudge:.6,...y}),a=(v,f,h,x,_=e(),y={})=>n.put(v,f,h,x,_,{solid:!1,minor:!0,...y}),l=(v,f,h,x,_,y="day",b={})=>n.put(v,f,h,x,_,{state:y,body:.2,nudge:.8,color:s(/stand|arms|talk|coil|haul1/.test(v)?yo:Xf),...b}),c=(v,f,h)=>(n.batches.get(`mess_shelf|${v}|day|1`)||[]).some(({m:x})=>Math.abs(x.elements[12]-f)<1&&x.elements[14]*h>0),u=(v,f,h,x)=>{let _=null,y=4;for(let[b,w]of n.batches){let[S,M,E]=b.split("|");if(!(S!==v||M!==f))for(let{m:R}of w){let P=Math.hypot(R.elements[12]-h,R.elements[14]-x);P<y&&(y=P,_={m:R,level:f,state:E})}}return _||n.refused.push(`nothing called ${v} near ${h}, ${x} on ${f}`),_},d=(v,f,h,x,_)=>{for(let y=v,b=0;y<_;y+=1.25,b++)y>x&&b%h===0&&i(w=>n.hang("hammock_battens",f,y+.15,w*Math.min(3.1,ze(y,ut(f,y)+1.5)-1.6),Xe,r))};d(-26.4,"lower",1,-21,21.5),d(-26.6,"middle",2,-13,15);for(let[v,f,h]of[["lower",-21,21],["middle",-14,21],["upper",-13,21]])yi().filter(x=>x.tier.name===v&&x.x>f&&x.x<h).forEach((x,_)=>i(y=>{let b=_*2+(y>0?1:0);b%3===0&&n.side("gun_horns",v,x.x+x.tier.w/2+.27,y,1.3,.05,{s:.55}),b%5===1&&n.side("crows",v,x.x-1.5,y,.45,.06),b%6===2&&v!=="upper"&&!(x.x>(v==="lower"?8:6)&&(v==="lower"||x.x<10))&&n.hang("wad_net",v,x.x-.7,y*(ze(x.x,x.y+1)-3.6),0,r),!c(v,x.x-1.5,y)&&!(v==="upper"&&x.x>5&&x.x<10)&&n.side("hat_pegs",v,x.x-1.5,y,1.62,.06,{state:"day"}),b%6===5&&v!=="upper"&&n.hang("mess_net",v,x.x-1.5,y*(ze(x.x,x.y+1)-2.7),Xe,r)}));for(let[v,f,h,x]of[["lower",-18.9,1.9,"kit_heap"],["lower",-15.8,2.2,"shoes"],["lower",-8.4,2.6,"kit_heap"],["lower",-4,-3,"shoes"],["lower",5.4,2.6,"kit_heap"],["lower",8.6,2.6,"shoes"],["lower",9.4,-2.3,"kit_heap"],["lower",12,-2.4,"shoes"],["lower",14.7,2.4,"kit_heap"],["lower",17,2.6,"shoes"],["lower",19,-2.5,"kit_heap"],["middle",-11.4,2.3,"kit_heap"],["middle",-9.4,-2.6,"shoes"],["middle",4.6,2.7,"kit_heap"],["middle",11.4,2.7,"shoes"],["middle",14,-2.5,"kit_heap"],["upper",-11.6,2.5,"kit_heap"],["upper",-9.6,-2.7,"shoes"],["upper",17.6,-2.7,"kit_heap"]])o(x,v,f,h,e(),r);n.push("cables_in","lower",new lt,"riding"),n.push("hawse_plugs","lower",new lt,"passage"),n.push("hawse_holes","lower",new lt,"all");for(let[v,f]of[[25.1,.1],[24.2,.7],[25.8,-.6],[23.4,-.2]])a("straw_litter","lower",v,f);o("dice_game","lower",-5.3,3,.3,r),l("m_sit_deck","lower",-5.9,3.5,.6),l("m_sit_deck","lower",-4.5,3.4,2.7),o("oakum_pile","lower",.6,2.5,1,r),l("m_sit_deck","lower",1.4,2.7,2.8),o("mess_kids","lower",11.6,3,.2),o("broom","lower",-2.45,.56,0,r),o("laundry","lower",6.3,-2.6,.4,{nudge:1.2}),a("peelings","lower",-9.8,-3.2),a("rope_ends","lower",18,-2.9),o("grape_shot","lower",7.9,1.8,0),o("bar_shot","lower",-10,2.4,.2,r),o("rat_trap","lower",21.7,-3.4,.6,r),o("sea_boots","lower",-24.3,.9,2,r),n.fix("chart_rack","lower",-23.7,4.6,1.2,-Xe),a("coal_spill","middle",21.6,-2),a("coal_spill","middle",22.6,-2.5,1),o("ash_heap","middle",23.9,0,.4,r),o("slush_tub","middle",19.3,2.5),n.hang("ladle_rail","middle",20.2,1.65,0,{drop:.05}),o("mess_kids","middle",17.4,3.4,.1),o("mess_kids","middle",16,3.3,.2),l("m_talk","middle",16.6,2.6,.4),a("peelings","middle",24.2,2),a("peelings","middle",23.7,.5),o("sack_pease","middle",24.4,3.7),a("straw_litter","middle",26,.2),a("straw_litter","middle",25.6,-.8),o("oakum_pile","middle",-8.9,2.9,2,r),l("m_sit_deck","middle",-8.2,3.2,2.6),o("dice_game","middle",12.9,3.1,1.2,r),l("m_sit_deck","middle",13.5,3.6,2.5),o("basket_empty","middle",14.6,3,1,r),o("laundry","middle",-4.4,2.9,.3),o("broom","middle",16.1,-2.1,0,r),o("grape_shot","middle",-10.9,-3,.1);let p=(v,f)=>{let h=ao.find(x=>x.deck===v);for(let[x,_]of h.panes){let y=(x+_)/2,b=Cm(y,h.lo)+Rm+.06;n.fix("curtains",v,b,y,h.hi+.05-qe(v,b,y),Xe,{s:.9,state:f})}};p("middle","day"),n.fix("chart_wall","middle",-15.88,-1.9,1.3,-Xe),n.fix("chart_rack","middle",-21.5,2.8,1.35,zs),o("sea_boots","middle",-23.4,5.4,1,r),o("sea_boots","middle",-20.3,-5.6,2,r),o("shaving_stand","middle",-21.5,6.1,0,{nudge:.9}),o("shaving_stand","middle",-22.6,-5.6,0,{nudge:.9}),o("charts_floor","middle",-27,-1.6,.2,r),n.fix("coat_marine","middle",-17.2,-2.98,1.55,zs,{state:"day"}),p("upper","day");{let v=u("table_round","upper",-25.6,4.3);v&&n.on(v,"decanter_tray",-.12,.755,-.28,.5)}o("charts_floor","upper",-25.3,-3.2,.5,r),n.fix("chart_wall","upper",-23.69,-3.6,1.3,-Xe),n.fix("chart_rack","upper",-23.5,-4.2,1.35,Xe);{let v=u("armchair","upper",-25,3.8);v&&n.on(v,"parrot",0,.955,-.33,-Xe,{state:"day",minor:!1})}o("sea_boots","upper",-17.2,6.2,1,r),o("shaving_stand","upper",-17.9,5.4,2,{nudge:.9}),n.fix("sword_rack","upper",-18.5,5,1.35,Xe),a("letters","upper",-15.4,-2.2,.4),o("charts_floor","upper",-15.2,-1,1,{...r,nudge:1.2}),a("sawdust","upper",1.6,-3,.2),a("sawdust","upper",2.5,-3.1,1.4),a("shavings","upper",.9,-3.5),a("oak_chips","upper",11.6,3.3),a("shavings","upper",12.4,2.7),o("hewn_spar","upper",-7.9,-2.5,.05),l("m_hammer","upper",-7.7,-1.8,Xe),a("oak_chips","upper",-8.4,-2.4),a("oak_chips","upper",-7.3,-2.6),o("cow","upper",16,.1,Xe,{solid:!0,state:"day",nudge:.5}),o("milking","upper",15.2,.3,2,{nudge:.6});for(let[v,f]of[[14.6,2.1],[14.8,-2.2],[15.7,-2.5],[16,.9],[15.9,-.6],[16.4,-2.9]])a("straw_litter","upper",v,f);o("spare_oars","upper",-4.6,3.2,.04,{nudge:1}),a("rope_ends","upper",7.4,-2.3),a("rope_ends","upper",8.6,3.2),o("oakum_pile","upper",-8.4,2.7,1,r),l("m_sit_deck","upper",-7.7,3.1,2.6),o("laundry","upper",-1.2,2.5,.4),o("cask_rack","upper",21.2,1.9,0,{nudge:1.4}),n.side("swab_rack","upper",4.93,1,1.75,.06),n.side("swab_rack","upper",7.98,-1,1.75,.06),n.fix("surgeon_shelf","upper",25.4,.7,1.35,0),o("basket_linen","upper",23.2,2.7,0,r),o("shoes","upper",24.9,2.8,1,r),a("rope_ends","upper",24.4,-2),o("hen_ladder","upper",17.4,-2.5,.8,r),p("qd","day"),o("watch_stand","qd",pe+.62,1.2,1.3,{nudge:.4});for(let[v,f]of[["mizzen","poop"],["main","upper"]]){let{x:h,rake:x}=li[v],_=ut(f,h)+1.1;n.fix("pikes_mast",f,h-Math.tan(x)*_,0,0,0)}n.fix("chart_wall","qd",-23.29,-4.6,1.25,-Xe,{s:.9}),n.fix("chart_rack","qd",-17.9,-4.3,1.3,Xe),o("charts_floor","qd",-27.2,2.2,.3,r),a("letters","qd",-16.2,-3.2,1.2),o("sea_boots","qd",-20.4,4.25,2,r),o("shaving_stand","qd",-20.2,3.4,0,{nudge:.7}),a("letters","qd",-15,3.7,.5);{let v=u("table_round","qd",-21.9,-3);v&&n.on(v,"decanter_tray",-.12,.755,-.28,.2)}o("deck_buckets","qd",-4.6,2.9,.1,r),o("deck_buckets","qd",-8.6,-1.6,0,r),o("signal_open","qd",-2.2,3.1,.2,r),a("rope_ends","qd",-1.4,-2.4),i(v=>o("anchor_buoy","qd",23.6,v*3.4,v*.3,{nudge:.9,lift:.02})),o("fish_tub","qd",20.6,3,.4,{nudge:.9}),l("m_sit_deck","qd",21.7,2.8,2.9),o("laundry","qd",24.9,.9,1.1),o("deck_buckets","qd",18.2,-3.3,.4,r),a("rope_ends","qd",24.3,-2.6),a("oak_chips","qd",17.6,2.4),o("oakum_pile","qd",19.4,.4,.6,r),o("dice_game","qd",22.7,-2.6,.7,r),o("hewn_spar","qd",16.9,-2,Xe,{nudge:1}),o("signal_open","poop",-25.5,.9,.3,r),o("signal_open","poop",-22.8,-2,2.2,r),o("deck_buckets","poop",-15.4,3.4,.2,r),o("deck_buckets","poop",-27.9,-2.6,1.2,r),o("mop_bucket","poop",-14.4,-4.2,1,r),o("hen_ladder","poop",-23.7,-.3,1,r),a("straw_litter","poop",-24.3,.4,0,{s:.7}),a("rope_ends","poop",-19.6,-2.8),o("kit_heap","poop",-17.6,2.6,.7,r),o("dice_game","poop",-17.6,3.5,.5,r),i(v=>{for(let f of[-26,-23])n.fix("swivel","poop",f,v*(ze(f,ut("poop",f)+1.4)+.1),1.2,v>0?-Xe:Xe,{s:.8})});for(let v of[5.55,8.25])i(f=>o("cable_tier","orlop",v,f*4.75,0,{nudge:.4,s:.78}));for(let v of[3.4,6.6,8.8])i(f=>n.hang("nippers_hung","orlop",v,f*3.1,Xe,r));o("gun_spares","orlop",-6.9,-2.4,.1),o("gun_spares","orlop",-8.3,3.4,1.5,{nudge:1,state:"day"}),o("iron_stores","orlop",-4,-3.3,.2,{nudge:1}),o("iron_stores","orlop",12.9,-3.2,1.3,{nudge:1}),o("cask_rack","orlop",-8.9,-3.9,0,{nudge:1.2,state:"day"}),o("cask_rack","orlop",-6.4,3.8,0,{nudge:1.2}),o("shooks","orlop",-.4,-5.2,.2,{nudge:1}),o("shooks","orlop",.4,5.1,2.8,{nudge:1}),o("sack_pease","orlop",-2.2,-3.9),o("sack_pease","orlop",-1.5,-3.6,2),o("crates","orlop",-2.4,5,.05,{nudge:1}),o("mess_kid","orlop",-5,1.9),o("basket_empty","orlop",-4.6,3.9,0,r),o("oakum_pile","orlop",.5,-3.7,.6,r),a("rope_ends","orlop",7.4,-2.1),a("rope_ends","orlop",3.6,3.2),l("m_coil","orlop",7.6,2.7,-1.5),l("m_stand","orlop",-8,1.6,2.4),a("straw_litter","orlop",-3.2,4),a("straw_litter","orlop",-8.7,4.2);for(let[v,f]of[[-1,2.7],[11.9,-2.2],[-24.2,2.6],[13,3.9]])o("rat_trap","orlop",v,f,e(),r);for(let[v,f]of[[-8.6,2],[-6,-1.9],[-4.7,2.4],[-.6,-2.8]])n.hang("mess_net","orlop",v,f,0,r),n.hang("ham_net","orlop",v+.7,f+.3,0,r);for(let v of[-8.6,-4.4,-.2,4,8.2,12.2])i(f=>n.side("lantern_side","orlop",v,f,1,.06));n.fix("surgeon_shelf","orlop",-18.12,2.2,1.15,Xe),n.fix("surgeon_shelf","orlop",-21.12,3,1.2,Xe);{let v=o("chest","orlop",-14.6,1.15,0,{solid:!0,nudge:.7});n.on(v,"saw_roll",0,.45,0,.05,{state:"battle"})}o("basket_linen","orlop",-16.1,1.2,0,r);{let v=u("chest","orlop",-11.7,-4.9);v&&n.on(v,"berth_litter",0,.45,.02)}o("sea_boots","orlop",-12.6,-5.3,1,r),o("shoes","orlop",-15.6,-5.2,2,r),n.hang("ham_net","orlop",-15.7,-3,0,r),a("letters","orlop",-14.9,-2.7,1),n.fix("coat_marine","orlop",-20.12,-2.9,1.5,Xe,{state:"all"}),n.fix("coat_marine","orlop",-20.12,-4.9,1.5,Xe,{state:"all"}),n.hang("ham_net","orlop",-22.3,4.6,0,r),n.hang("mess_net","orlop",-22.4,3.6,Xe,r),a("straw_litter","orlop",-21.8,2.4,0,{s:.8}),a("shavings","orlop",15.7,-3),a("shavings","orlop",14.9,-3.4,2),a("sawdust","orlop",16.6,-3.3),a("oak_chips","orlop",15.2,-2.5),a("rope_ends","orlop",16.1,3.1),a("rope_ends","orlop",18.8,-2.3),n.hang("nippers_hung","orlop",18.4,-1.6,Xe,r);for(let v=-18;v<14.5;v+=1.15)i(f=>{Math.abs(v-li.main.x)>2.6&&a("shingle","hold",v+t()*.5,f*(.75+t()*.35),e(),{s:.7})});for(let v=5.4;v<14;v+=1.7)i(f=>a("cask_wedges","hold",v,f*1.12,t()<.5?0:zs));for(let v=-17.8;v<-10.4;v+=1.9)i(f=>a("cask_wedges","hold",v,f*1.08,t()<.5?0:zs));n.hang("cask_tackle","hold",1.8,.75,0,{drop:-.75,snap:!1}),o("dunnage","hold",3.4,1.8,.1,{nudge:.6}),o("shooks","hold",-5.4,3.7,.3,{nudge:1}),o("shooks","hold",1.6,4.3,2.6,{nudge:1.4}),o("cooper_kit","hold",-7.3,.6,.5,r),o("rat_trap","hold",4.6,-2.4,.4,r),l("m_haul2","hold",2.9,1,zs,"all"),o("lantern_deck","hold",-9,.7,0,{nudge:.8});let m=[...n.batches].filter(([v])=>/^(m_hammock|hammock_empty)\|/.test(v)).flatMap(([v,f])=>f.map(({m:h})=>[v.split("|")[1],h.elements[12],h.elements[14]])),g=[...n.batches].filter(([v])=>/^(lantern\w*|pump_\w+|scuttlebutt|wad_net|mess_net|m_marine\w*)\|/.test(v)).flatMap(([v,f])=>f.map(({m:h})=>[v.split("|")[1],h.elements[12],h.elements[14]]));for(let[v,f,h,x]of[["lower",-18.9,7.5,2.5],["middle",-11.6,14,2.5]])for(let _=f;_<h;_+=x){let y=ze(_,ut(v,_)+1.4)-2.5;for(let b=-y;b<=y;b+=.58)Math.abs(b)<.95||bi.some(w=>Math.abs(_-w.x)<w.w/2+1.1&&Math.abs(b)<w.d/2+1.2)||m.some(([w,S,M])=>w===v&&Math.abs(S-_)<2.3&&Math.abs(M-b)<.5)||g.some(([w,S,M])=>w===v&&Math.abs(S-_)<1.35&&Math.abs(M-b)<.68)||n.near(/^gun_tools$/,v,_,b,2.4,1.7)||n.hang(t()<.6?"m_hammock":"hammock_empty",v,_,b+(t()-.5)*.04,t()<.5?0:zs,{minor:!1,state:"dark"})}}function Cg(n){let t=new qt,e={hips:[],knees:[],shoulders:[],elbows:[]},i=(r,o,a,l,c,u)=>{let d=new qt;d.position.set(a,l,c);let p=n(u);return p&&d.add(p),r.add(d),o.push(d),d},s=n("body");s&&t.add(s);for(let r of[1,-1])i(i(t,e.shoulders,0,1.375,r*.2,"uarm"),e.elbows,0,-.28,0,"farm"),i(i(t,e.hips,0,.9,r*.092,"thigh"),e.knees,0,-.415,0,"shin");return{root:t,joints:e}}function Yf(n,t,e){for(let i of[0,1]){let s=t+i*Math.PI,r=Math.sin(s);n.hips[i].rotation.z=r*e,n.knees[i].rotation.z=-Math.max(0,Math.cos(s))*e*1.5-.04,n.shoulders[i].rotation.z=-r*e*.8,n.elbows[i].rotation.z=.18+e*.7+Math.max(0,-r)*e*.4}}function Pg(){let n=Wi("figure"),{root:t,joints:e}=Cg(i=>{let s=new Qe(Fe(`w_sailor_${i}`).geometry,n,1);return s.setMatrixAt(0,new lt),s.setColorAt(0,new ft("#2f4c86")),s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,s});return e.ankles=e.knees.map(i=>{let s=i.children[0],r=s.geometry,o=r.attributes.position,a=r.index.array,l=[],c=[];for(let m=0;m<a.length;m+=3){let g=[a[m],a[m+1],a[m+2]],v=g.reduce((h,x)=>h+o.getY(x),0)/3,f=v<-.3&&g.every(h=>Math.hypot(o.getX(h),o.getZ(h))<.04);(v<-.385||f)&&c.push(...g),(v>=-.385||f)&&l.push(...g)}let u=m=>{let g=new Zt;for(let[v,f]of Object.entries(r.attributes))g.setAttribute(v,f);return g.setIndex(m),g.boundingSphere=r.boundingSphere,g.boundingBox=r.boundingBox,g},d=new Qe(u(c),n,1),p=new qt;return d.setMatrixAt(0,new lt),d.setColorAt(0,new ft("#2f4c86")),d.castShadow=d.receiveShadow=!0,d.frustumCulled=!1,s.geometry=u(l),p.position.y=-.4,d.position.y=.4,p.add(d),i.add(p),p}),t.userData.joints=e,t}var Rg=["hold","orlop","lower","middle","upper","qd","poop"],cu=class{constructor(t,e){this.map=e;let i=this.r=hi(74),s=[["qd","officer"],["qd","marine"],["qd","sailor"],["qd","sailor"],["qd","sailor"],["poop","officer"],["poop","sailor"],["upper","sailor"],["upper","sailor"],["upper","marine"],["upper","sailor"],["middle","sailor"],["middle","sailor"],["middle","sailor"],["middle","officer"],["lower","sailor"],["lower","sailor"],["lower","sailor"],["lower","sailor"],["orlop","sailor"],["orlop","sailor"],["hold","sailor"]];this.men=s.map(([r,o])=>({level:r,kind:o,x:0,z:0,ry:i()*6,phase:i()*6,wait:i()*3,amp:0,placed:!1,speed:.75+i()*.35,color:yo[Math.floor(i()*yo.length)]}));for(let r of this.men)r.home=r.level;for(let r of this.men)r.first=this.men.find(o=>o.level===r.level)===r;this.kinds={};for(let r of["sailor","officer","marine"]){let o=this.men.filter(d=>d.kind===r),a=d=>Array.from({length:d},()=>new lt),l=(d,p)=>{let m=ii(`w_${r}_${d}`,a(o.length*p),{cull:!1,material:Wi("figure"),colors:o.flatMap(g=>Array(p).fill(g.color))});return t.add(m),m},{root:c,joints:u}=Cg(()=>new fe);this.kinds[r]={men:o,root:c,joints:u,mesh:{body:l("body",1),uarm:l("uarm",2),farm:l("farm",2),thigh:l("thigh",2),shin:l("shin",2)}}}this.version=-1}clearLine(t,e,i,s,r){let o=Math.ceil(Math.hypot(s-e,r-i)/.12);for(let a=0;a<=o;a++)if(!this.map.free(t,e+(s-e)*a/o,i+(r-i)*a/o))return!1;return!0}ladder(t){let e=Rg.indexOf(t.home),i=[];return this.map.portals.forEach((s,r)=>{for(let o of[!0,!1]){if((o?s.lo:s.hi)!==t.level||Math.abs(Rg.indexOf(o?s.hi:s.lo)-e)>1||this.busy(r))continue;let a=o?s.foot:s.top;Math.hypot(a.x-t.x,a.z-t.z)<9&&this.clearLine(t.level,t.x,t.z,a.x,a.z)&&i.push({i:r,p:s,up:o,x:a.x,z:a.z})}}),i[Math.floor(this.r()*i.length)]}busy(t){let e=this.map.portals[t],i=this.sailor;return this.men.some(s=>s.on?.i===t||s.to?.i===t)||!!i&&(i.climb?.f===e||[[e.lo,e.foot],[e.hi,e.top]].some(([s,r])=>i.level===s&&Math.hypot(i.x-r.x,i.z-r.z)<1.5))}place(t){for(let e=0;e<400;e++){let i=-26+this.r()*51,s=(this.r()-.5)*12;if(this.map.free(t.level,i,s)&&this.clearLine(t.level,i-.6,s,i+.6,s)){t.x=i,t.z=s,t.placed=!0,t.to=null;return}}t.placed=!1}update(t,e){if(this.map.version!==this.version){this.version=this.map.version;for(let s of this.men)!s.on&&(!s.placed||!this.map.free(s.level,s.x,s.z))&&this.place(s)}let i=new lt().makeScale(0,0,0);for(let s of Object.values(this.kinds)){s.men.forEach((r,o)=>{let a=this.eye&&Math.hypot(this.eye.x-r.x,this.eye.z-r.z)<.9&&Math.abs(this.eye.y-qe(r.level,r.x,r.z)-1)<1.2,l=r.placed&&!a&&(e(r.level)||r.on&&e(r.on.next))&&(this.below!==!1||["qd","poop"].includes(r.level)||r.first);if(r.on&&!l&&(r.level=r.on.next,r.x=r.on.climb.end.x,r.z=r.on.climb.end.z,r.on=null),r.on){let d=r.on.climb,p=d.move(t*.85,!1,s.joints,r.ry);r.ry=p.yaw,r.x=p.x,r.z=p.z,s.root.position.set(p.x,p.y,p.z),s.root.rotation.y=p.yaw,s.root.updateMatrixWorld(!0),d.done&&(r.level=r.on.next,r.x=d.end.x,r.z=d.end.z,r.on=null,r.wait=0,r.amp=0)}else if(l){let d=!1;if(r.to){let p=r.to.x-r.x,m=r.to.z-r.z,g=Math.hypot(p,m);if(g<.1&&r.to.p){let{i:v,p:f,up:h}=r.to,x=new fo(f,h,{x:r.x,y:qe(r.level,r.x,r.z),z:r.z});x.t=1,r.on={i:v,climb:x,next:h?f.hi:f.lo},r.to=null}else if(g<.1)r.to=null,r.wait=1.5+this.r()*5;else{let v=Math.min(g,r.speed*t),f=Math.atan2(-m,p),h=Math.atan2(Math.sin(f-r.ry),Math.cos(f-r.ry));r.ry+=h*Math.min(1,t*5),Math.abs(h)<.9&&(r.x+=p/g*v,r.z+=m/g*v,d=!0)}}else if((r.wait-=t)<0){r.wait=.4;let p=r.kind!=="marine"&&this.below!==!1&&this.r()<.1?this.ladder(r):null,m=this.r()*6.28,g=1.5+this.r()*7,v=r.x+Math.cos(m)*g,f=r.z+Math.sin(m)*g*.6;r.to=p??(this.clearLine(r.level,r.x,r.z,v,f)?{x:v,z:f}:null)}r.amp+=((d?.42:0)-r.amp)*Math.min(1,t*7),r.phase+=t*6.3*r.speed;for(let p of s.joints.shoulders)p.rotation.x=0;Yf(s.joints,r.phase,r.amp),s.root.position.set(r.x,qe(r.level,r.x,r.z),r.z),s.root.rotation.y=r.ry,s.root.updateMatrixWorld(!0)}let c=s.joints,u=(d,p,m)=>d.setMatrixAt(p,l?m.matrixWorld:i);u(s.mesh.body,o,s.root);for(let d of[0,1])u(s.mesh.uarm,o*2+d,c.shoulders[d]),u(s.mesh.farm,o*2+d,c.elbows[d]),u(s.mesh.thigh,o*2+d,c.hips[d]),u(s.mesh.shin,o*2+d,c.knees[d])});for(let r of Object.values(s.mesh))r.instanceMatrix.needsUpdate=!0}}},hu=class{constructor(t,e=16){let i=hi(9),s=r=>Array.from({length:r},()=>new lt);this.birds=Array.from({length:e},(r,o)=>({R:14+i()*42,h:6+i()*44,x:(i()-.6)*36,w:(.14+i()*.12)*(o%2?1:-1),p:i()*6.28,f:5+i()*3,s:1+i()*.35})),this.body=ii("gull_body",s(e),{cull:!1}),this.wing=ii("gull_wing",s(e*2),{cull:!1});for(let r of[this.body,this.wing])t.add(r);this.o=new fe,this.o.rotation.order="YXZ",this.k=new fe,this.o.add(this.k)}update(t,e){if(this.body.visible=this.wing.visible=e<.9,e>=.9)return;let i=this.o,s=this.k;this.birds.forEach((r,o)=>{let a=r.p+t*r.w,l=r.R*(1+.15*Math.sin(a*2.3+r.p));i.position.set(r.x+Math.cos(a)*l,r.h+Math.sin(t*.35+r.p)*2.2,Math.sin(a)*l),i.rotation.set(-.35*Math.sign(r.w),Math.atan2(-Math.cos(a)*r.w,-Math.sin(a)*r.w),.05*Math.sin(t+r.p)),i.scale.setScalar(r.s);let c=Math.max(0,Math.sin(t*.5+r.p*3)),u=.12+Math.sin(t*r.f+r.p)*.55*c;s.rotation.set(0,0,0),s.scale.set(1,1,1),i.updateMatrixWorld(!0),this.body.setMatrixAt(o,i.matrixWorld),s.rotation.set(-u,0,0),s.updateMatrixWorld(!0),this.wing.setMatrixAt(o*2,s.matrixWorld),s.rotation.set(Math.PI+u,0,0),s.updateMatrixWorld(!0),this.wing.setMatrixAt(o*2+1,s.matrixWorld)}),this.body.instanceMatrix.needsUpdate=this.wing.instanceMatrix.needsUpdate=!0}};function Ig(n,t){let e=hi(12),i=()=>new ft(["#efe8d6","#9fb2c6","#c98f7a","#d8cfb8","#2c3f66"][Math.floor(e()*5)]),s=(c,u,d)=>{if(!d.length)return;let p=ii(u,d,{material:Wi("alive"),colors:d.map(i)});c.add(p)},r=[],o=(c,u,d,p)=>new lt().makeRotationY(p).setPosition(c,u,d);for(let c of Object.values(n.masts)){for(let d of Object.values(c.yards)){if(d.name==="royal"||d.name==="course"&&c.name==="mizzen")continue;let p={m_yard1:[],m_yard2:[]};for(let g of d.name==="topsail"?[-.3,-.21,.24,.33]:[-.22,.26]){let v=g*d.L,f=v/(d.L*.47),h=-d.r-.9*(1-f*f)-.15;p[e()<.5?"m_yard1":"m_yard2"].push(o(-.36,Math.min(h,-.85),v,0))}let m=new qt;m.visible=!1,d.group.add(m),r.push({kind:d.name,group:m,until:-1});for(let[g,v]of Object.entries(p))s(m,g,v)}let u=c.h;s(c.group,"m_lookout",[o(u.topLen*.3,u.topY+.28,u.topW*.2,.3)]),s(c.group,"m_stand",[o(-u.topLen*.36,u.topY+.28,-u.topW*.18,2)])}let a={m_climb:[],m_climb2:[]},l=new T(0,1,0);for(let[c,u,d,p]of[["main",.35,1,3],["main",.6,-1,4],["fore",.45,1,3],["fore",.25,-1,2],["mizzen",.4,1,2]]){let m=t.colliders[c].lower,g=m.length/2,[v,f]=m[(d>0?0:g)+p],h=v.clone().lerp(f,u),x=f.clone().sub(v).normalize(),_=new T(1,0,0).addScaledVector(x,-x.x).normalize(),y=new T().crossVectors(x,_);y.z*d>0&&(y.negate(),_.negate());let b=new lt().makeBasis(y,x,_).setPosition(h.addScaledVector(y,-.2));a[e()<.5?"m_climb":"m_climb2"].push(b)}for(let[c,u]of Object.entries(a))s(n.group,c,u);return r}var du=.24,Qa=-31,tl=-8.6,Gn=.1,hr=620,uu=172;function _w(n){switch(n){case"hold":return[-20.6,19.6];case"orlop":return[gi(Qt.orlop)+.5,_i(Qt.orlop)-.7];case"lower":case"middle":return[gi(Qt[n])+.45,_i(Qt[n])-.6];case"upper":return[gi(Qt.upper)+.8,_i(Qt.upper)-.8];case"qd":return[gi(Qt.qd)+.6,_i(Qt.qd)-.6];default:return[gi(Qt.poop)+.6,pe-.15]}}function yw(n,t,e){let{door:i,floor:[s,r],wall:o}=wi,a=mt(n,e+.5);return n>s&&n<r&&t>a+du+.02&&t<a+Pm(n)-o-du||Math.abs(n-i.x)<i.w/2-du-.03&&t>a-ci-.4&&t<a+.4}var fu=class{constructor(){this.grids=Object.fromEntries(Si.map(t=>[t,new Uint8Array(hr*uu)])),this.portals=[],this.version=-1}cell(t,e){let i=Math.floor((t-Qa)/Gn),s=Math.floor((e-tl)/Gn);return i<0||s<0||i>=hr||s>=uu?-1:s*hr+i}free(t,e,i){let s=this.cell(e,i);return s>=0&&this.grids[t][s]===1}sync(t){this.version!==t.layoutVersion&&(this.version=t.layoutVersion,this.build(t))}build(t){let e=Gh(),i={},s=!!t.isCleared;for(let r of Si){let o=s&&r!=="orlop"&&r!=="hold";i[r]=[...e[r].fixed.filter(a=>!a.gun),...o?[]:e[r].walls]}for(let r of t.guns.ports)i[r.tier.deck].push(Ka(r,r.side,(t.guns.out(r)+.9)/r.tier.reach));for(let r of t.stock.solids)ja(r.state,t.when)&&i[r.level].push(r);this.portals=po(),this.shapes=i;for(let r of Si){let o=this.grids[r],[a,l]=_w(r),c=r;for(let u=0;u<hr;u++){let d=Qa+(u+.5)*Gn,p=d>a&&d<l,m=r==="hold"?Di:ut(c,d),g=mt(d,m+.5)-ci-.32;for(let v=0;v<uu;v++){let f=tl+(v+.5)*Gn,h=p&&Math.abs(f)<g;h&&r==="qd"&&d>Ls&&d<Vi&&(h=Math.abs(f)>g+.32-Dm+.25),!h&&wi.decks.includes(r)&&(h=yw(d,Math.abs(f),m)),o[v*hr+u]=h?1:0}}for(let u of i[r])this.stamp(o,u)}}stamp(t,e){let i=du,s=Math.abs(e.c)*e.hx+Math.abs(e.s)*e.hz+i,r=Math.abs(e.s)*e.hx+Math.abs(e.c)*e.hz+i,o=e.cx-s,a=e.cx+s,l=e.cz-r,c=e.cz+r,u=Math.max(0,Math.floor((o-Qa)/Gn)),d=Math.min(hr-1,Math.floor((a-Qa)/Gn)),p=Math.max(0,Math.floor((l-tl)/Gn)),m=Math.min(uu-1,Math.floor((c-tl)/Gn));for(let g=u;g<=d;g++){let v=Qa+(g+.5)*Gn;for(let f=p;f<=m;f++){let h=tl+(f+.5)*Gn,x=v-e.cx,_=h-e.cz,y=x*e.c+_*e.s,b=-x*e.s+_*e.c;Math.abs(y)<e.hx+i&&Math.abs(b)<e.hz+i&&(t[f*hr+g]=0)}}}},pu=class{constructor(t,e){this.figure=Pg(),this.figure.visible=!1,t.add(this.figure),this.map=e,this.level="qd",this.x=-9.5,this.z=2.4,this.heading=0,this.phase=0,this.climb=null,this.target=null,this.blocked=0,this.lastPortal=null,this.version=-1}setActive(t,e){this.figure.visible=t,t&&this.rebuild(e)}rebuild(t){this.map.sync(t),this.version=t.layoutVersion,this.map.free(this.level,this.x,this.z)||this.respawn()}respawn(){for(let t of[this.level,"qd"])for(let e=0;e<12;e+=.2)for(let i=0;i<Math.PI*2;i+=.4){let s=this.x+Math.cos(i)*e,r=this.z+Math.sin(i)*e;if(this.map.free(t,s,r)){this.level=t,this.x=s,this.z=r;return}}}floorY(t=this.level,e=this.x,i=this.z){return qe(t,e,i)}walkTo(t,e){this.target={x:t,z:e},this.blocked=0}update(t,e,i,s){s.layoutVersion!==this.version&&this.rebuild(s);let r=this.figure.userData.joints;if(this.climb){let m=this.climb,g=m.move(t,i,r,this.figure.rotation.y);if(this.x=g.x,this.z=g.z,this.figure.position.set(g.x,g.y,g.z),this.heading=this.figure.rotation.y=g.yaw,m.done){this.x=m.end.x,this.z=m.end.z,this.level=m.to,this.climb=null,this.lastPortal=m.portalKey,this.amp=0;for(let v of[0,1])r.shoulders[v].rotation.x=0,r.ankles[v].rotation.z=0}return}let o=e.x,a=e.z;if(this.target&&!o&&!a){let m=this.target.x-this.x,g=this.target.z-this.z,v=Math.hypot(m,g);v<.12?this.target=null:(o=m/v,a=g/v)}else(o||a)&&(this.target=null);let l=Math.hypot(o,a),c=0;if(l>.01){o/=l,a/=l,c=i?3.2:1.5;let m=c*t,g=this.x+o*m,v=this.z+a*m,f=!1;this.map.free(this.level,g,v)?(this.x=g,this.z=v,f=!0):this.map.free(this.level,g,this.z)?(this.x=g,f=!0):this.map.free(this.level,this.x,v)&&(this.z=v,f=!0),!f&&this.target&&(this.blocked+=t)>.5&&(this.target=null),this.heading=Math.atan2(-a,o),this.checkPortals(o,a)}let u=Math.min(1,c/1.5)*(c>2?.75:.55);if(c>0&&(this.phase+=t*(c>2?11:7.5)),this.amp=(this.amp||0)+(u-(this.amp||0))*Math.min(1,t*10),Yf(r,this.phase,this.amp),this.pose&&this.amp<.2){this.phase+=t*(this.pose==="work"?4:0);let m=this.pose==="work"?Math.sin(this.phase)*.35:0;for(let g of[0,1])r.shoulders[g].rotation.z=1.25+m+(this.pose==="helm"?g?.25:-.25:0),r.elbows[g].rotation.z=.35-m*.8}let d=this.figure.rotation.y,p=this.heading-d;p=Math.atan2(Math.sin(p),Math.cos(p)),this.figure.rotation.y=d+p*Math.min(1,t*12),this.figure.position.set(this.x,this.floorY(),this.z)}checkPortals(t,e){let i=null;this.map.portals.forEach((s,r)=>{for(let o of["foot","top"]){if((o==="foot"?s.lo:s.hi)!==this.level)continue;let a=s[o],l=o==="foot"?s.upDir:s.downDir,c=`${r}${o}`,u=Math.hypot(this.x-a.x,this.z-a.z);if(u>=.55){this.lastPortal===c&&(this.lastPortal=null);continue}this.lastPortal===c||t*l.x+e*l.z<.6||i&&i.d<u||(i={p:s,i:r,d:u,up:o==="foot"})}}),i&&(this.climb=Object.assign(new fo(i.p,i.up,{x:this.x,y:this.floorY(),z:this.z}),{to:i.up?i.p.hi:i.p.lo,portalKey:`${i.i}${i.up?"top":"foot"}`}),this.target=null)}};var mu=n=>n*Math.PI/180,$f=n=>Math.min(1,Math.max(0,n)),Dg=n=>(n+540)%360-180,bw=(n,t)=>{if(t<=n[0][0])return n[0][1];for(let e=1;e<n.length;e++)if(t<=n[e][0])return n[e-1][1]+(n[e][1]-n[e-1][1])*(t-n[e-1][0])/(n[e][0]-n[e-1][0]);return n[n.length-1][1]},gu=n=>.8+19*Math.pow($f(n),1.6),Zf=[.3,1.6,3.4,5.5,8,10.8,13.9,17.2,20.8],jf=n=>{let t=0;for(;t<Zf.length&&n>=Zf[t];)t++;return t},Ng=["Calm","Light air","Light breeze","Gentle breeze","Moderate breeze","Fresh breeze","Strong breeze","Near gale","Gale","Strong gale"],Mw=67.5,ur={fore:[.11,.22,.33,.45],main:[.11,.22,.33,.45],mizzen:[.14,.27,.41]};function el(n,t){let e=ur[n]||ur.main,i=Math.min(t,e.length),s=Math.floor(i),r=o=>o<=0?0:e[Math.min(o,e.length)-1];return r(s)+(r(s+1)-r(s))*(i-s)}var Ug={course:.3,topsail:.32,topgallant:.13,royal:.05,sprit:0,foreTopmastStaysail:.04,jib:.04,flyingJib:.03,mainTopmastStaysail:.02,mizzenStaysail:.02,spanker:.05,stunTop:.06,stunTg:.03,stunLower:.05},xu=Object.keys(Ug);function Kf(n,t){let e=Math.abs(Dg(n)),s=gu(t)*(1-.2*Math.max(0,-Math.cos(mu(e)))),r=l=>s<Zf[l]?1:0,o=e>=100?1:0,a=e<=150?1:0;return{course:1,topsail:1,topgallant:r(6),royal:r(5),sprit:1,foreTopmastStaysail:1,jib:r(7),flyingJib:r(5),mainTopmastStaysail:r(6)*a,mizzenStaysail:r(6)*a,spanker:r(7),stunTop:o*r(4),stunTg:o*r(3),stunLower:(e>=125?1:0)*r(3),reefs:3-r(5)-r(6)-r(7),lowerPorts:r(5)}}var kg={course:50,topsail:50,topgallant:49,royal:48},Lg={course:1,topsail:.99,topgallant:.98,royal:.97},vu=(n,t)=>mu(kg[n]-(n==="course"?0:(n==="topsail"?5:8)*Math.max(0,(t||0)-1))),ww=[[58,0],[63,.3],[Mw,.55],[80,.8],[100,.94],[130,1],[155,.95],[180,.84]];function Fg(n,t,e){let i=mu(Dg(t*(1-n.anchor))),s=Math.abs(i),r=s*180/Math.PI,o=i<0?-1:1,a=1-n.anchor,l=gu(e),c=el("main",n.reefs||0),u=0;for(let b of xu)u+=Ug[b]*(n[`set.${b}`]??0)*(b==="topsail"?1-c:1);let d=$f((r-55)/11),p=.6*l*Math.sqrt(u)*bw(ww,r),m=5*Math.tanh(p/5)*a,g=[-Math.cos(i)*l,-Math.sin(i)*l],v=[g[0]-m,g[1]],f=Math.hypot(...v),h=Math.abs(Math.atan2(-v[1],-v[0])),x=(Math.PI-h)/2*a,_={};for(let b of Object.keys(Lg))_[b]=o*Math.min(vu(b,n.reefs),x*Lg[b]);let y=.0013*f*f*u*Math.sin(h)*Math.min(1,Math.abs(_.topsail)/mu(kg.topsail))*d;return{rel:i,U:l,force:jf(l),lee:i<0?1:-1,area:u,drive:d,speed:m,toward:g,apparent:v,apparentSpeed:f,apparentAngle:h,brace:_,heel:-o*.17*Math.tanh(y/.17),boomSwing:-o*(.06+.3*$f((h-.6)/2.3))*a,belly:(.3+.7*Math.min(1,e))*Math.max(d,.06)*(1-.35*c),luff:(1-d)*(.2+e),waveScale:(.15+.215*l)/1.86*(1-.5*n.anchor)}}var Sw={course:1.15,topsail:.68,topgallant:.45,royal:.2},_u=class{constructor(){this.group=new qt,this.group.name="rig",this.masts={};for(let[t,e]of Object.entries(li))this.masts[t]=this.buildMast(t,e);this.buildBowsprit(),this.buildSpankerSpars()}buildMast(t,e){let i=ar(t),s=i.scale,r=i.h,{dTop:o,dTg:a}=i,l={name:t,x:e.x,scale:s,group:new qt,yards:{},h:r,r:{lower:i.rl1,top:i.rt1,tg:i.rg1},dTop:o,dTg:a},c=l.group;c.position.set(e.x,0,0),c.rotation.z=e.rake,this.group.add(c),c.add(Fe(`mast_${t}`));let u=(m,g,v=0)=>new T(m,g,v),d=r.topLen,p=r.topW/2;l.local={lowerHead:u(0,r.lowerHead-.2),shroudHead:u(0,r.topY-.4),stayLower:u(0,r.topY+.4),topEdge:m=>u(-d*.1,r.topY+.15,m*p*.98),topBack:u(-d*.4,r.topY+.2),topFront:u(d*.5,r.topY+.2),topmastShroudHead:u(o,r.crossY-.3),topmastHead:u(o,r.topmastHead-.2),crossEnd:m=>u(o,r.crossY+.1,m*r.crossW/2),tgHead:u(a,r.tgHead-.2),poleHead:u(a,r.poleHead-.1),futtock:u(0,r.topY-3.2*s)};for(let m of i.yards){let g=new qt;g.position.set(m.off,m.ySet,0),g.add(Fe(`yard_${t}_${m.name}`)),c.add(g),l.yards[m.name]={name:m.name,group:g,L:m.L,r:m.r,off:m.off,ySet:m.ySet,yLow:m.yLow,mast:l,headKey:m.head}}return l}buildBowsprit(){let t=new T(mo.x,ut("qd",mo.x)+.2,0),e=re.degToRad(mo.steeve),i=new T(Math.cos(e),Math.sin(e),0),s=(l,c=0)=>t.clone().addScaledVector(i,l).add(new T(-Math.sin(e)*c,Math.cos(e)*c,0));this.group.add(Fe("bowsprit")),this.bowsprit={P:s,heel:t,dir:i,steeve:e,stemPoint:s(9),fore:s(10.5,.4),cap:s(21.9,.4),jib:s(28,.8),jibEnd:s(32.2,.8),flyEnd:s(38.6,1),striker:s(22.3,-2.8)};let r=new qt;r.position.copy(s(18,-.7));let o=mo.spritL,a=mo.spritR;r.add(Fe("yard_sprit")),this.group.add(r),this.spritYard={name:"sprit",group:r,L:o,r:a,hoist:1,brace:0,ySet:r.position.y,yLow:r.position.y,mast:null}}buildSpankerSpars(){let t=this.masts.mizzen,e=t.h,i=new qt;i.position.set(-t.r.lower-.1,e.topY-2.4,0);let s=re.degToRad(38);i.rotation.z=Math.PI-s;let r=tg;i.add(Fe("gaff")),t.group.add(i);let o=new qt,a=ut("poop",-17.4)+2.3;o.position.set(-t.r.lower-.1,a,0),o.rotation.z=Math.PI-.13;let l=eg;o.add(Fe("boom")),t.group.add(o),this.gaff={group:i,L:r},this.boom={group:o,L:l}}allYards(){let t=[];for(let e of Object.values(this.masts))t.push(...Object.values(e.yards));return t}applyYards(t){for(let e of Object.values(this.masts)){let i=e.yards,s=el(e.name,t.reefs)*(i.topsail.ySet-i.course.ySet);for(let r of Object.values(i)){let o=r.name==="course"?1:t.hoist[r.name]??1,a=r.ySet-(r.name==="course"?0:s);r.group.position.y=r.yLow+Math.max(0,a-r.yLow)*o;let l=r.name==="course"?0:(r.ySet-r.group.position.y)/(r.ySet-r.yLow),c=vu(r.name,0)-.4*Math.max(0,l-.15),u=t.brace[r.name]*(e.name!=="mizzen"?1:r.name==="course"?.8:.95),d=Math.sign(u)*Math.min(c,Math.abs(u));r.group.rotation.y=d;let p=Math.min(1,Math.abs(d)/vu(r.name,0));r.group.position.x=r.off+Sw[r.name]*p,r.name==="royal"&&(r.group.visible=o>.02)}}this.boom.group.rotation.y=Math.abs(t.boomSwing)<.12?t.boomSwing>0?.12:-.12:t.boomSwing,this.gaff.group.rotation.y=t.boomSwing*1.2}};var yu=null,il={uSunView:{value:new T(0,1,0)},uSunCol:{value:new ft(1,.95,.85)}};function Ew(n){return n.onBeforeCompile=t=>{t.uniforms.uSunView=il.uSunView,t.uniforms.uSunCol=il.uSunCol,t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSunView; uniform vec3 uSunCol;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{ float back = max(0.0, -dot(normal, uSunView));
  reflectedLight.directDiffuse += diffuseColor.rgb * uSunCol * back * back * 0.22; }`)},n.customProgramCacheKey=()=>"sail-translucent",n}function Mi(){if(yu)return yu;let n=(e,i=.7,s=0,r={})=>new Se({color:e,roughness:i,metalness:s,...r}),t=e=>Xi(Ew(n("#ebe2cb",.92,0,{side:We})),"sail",e);return yu={black:n($e.black,.6),ochre:n($e.ochre,.6),red:n($e.red,.75),inside:n("#c9a965",.75),carriage:n("#8a6e44",.8),gold:n($e.gold,.35,.8),iron:n("#26282a",.55,.6),brass:n("#b58d3e",.3,.9),copper:n($e.copper,.45,.8),spar:n("#24211d",.78),rope:Xi(n("#4a3b2b",.9),"rope"),ropeLight:Xi(n("#a48c68",.9),"rope"),canvas:t(),canvasReef:t({reefs:ur.main,hoist:17}),canvasReefMizzen:t({reefs:ur.mizzen,hoist:12}),furl:n("#c4b99c",.95),glass:n("#2b3a48",.15,.4,{emissive:"#000000"}),lantern:n("#ffd27a",.3,0,{emissive:"#ffb347",emissiveIntensity:0}),white:n("#eeeeee",.6)},yu}function bu(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Zt,c=0;for(let u=0;u<n.length;++u){let d=n[u],p=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(d.morphAttributes[m])}if(t){let m;if(e)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(e){let u=0,d=[];for(let p=0;p<n.length;++p){let m=n[p].index;for(let g=0;g<m.count;++g)d.push(m.getX(g)+u);u+=n[p].attributes.position.count}l.setIndex(d)}for(let u in r){let d=zg(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let p=0;p<d;++p){let m=[];for(let v=0;v<o[u].length;++v)m.push(o[u][v][p]);let g=zg(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}}return l}function zg(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new te(o,e,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let d=l/e;for(let p=0,m=u.count;p<m;p++)for(let g=0;g<e;g++){let v=u.getComponent(p,g);a.setComponent(p+d,g,v)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}var Tw=new lt,Aw=new lt,Rw=new T;function Oe(n,t,e,i=new T){return i.copy(n),t.localToWorld(i),e.worldToLocal(i)}function wu(n,t){let e=new Zt;e.setAttribute("position",new te(new Float32Array(n*t*3),3)),e.setAttribute("uv",new te(new Float32Array(n*t*2),2));let i=[];for(let s=0;s<t-1;s++)for(let r=0;r<n-1;r++){let o=s*n+r,a=o+1,l=o+n,c=l+1;i.push(o,a,c,o,c,l)}return e.setIndex(i),e}var nl=n=>n*n*(3-2*n);function Cw(n,t){let e=Mi(),i=[],s=60,r=1.35;for(let c=0;c<=s;c++){let u=-n/2+c/s*n,d=2*u/n,p=.5+.5*Math.pow(Math.max(0,1-d*d),.7),m=.9+.1*Math.abs(Math.sin(Math.PI*u/r)),g=Math.sqrt(Math.max(0,1-Math.pow(Math.abs(d),8)));i.push(new ot(Math.max(.001,t*p*m*g),u))}let o=new qt,a=new Bt(new ca(i,12),e.furl);a.castShadow=!0,o.add(a);let l=[];for(let c=r*Math.ceil(-n/2/r+.3);c<n/2-.3;c+=r){let u=2*c/n,d=t*(.5+.5*Math.pow(Math.max(0,1-u*u),.7))*.9;l.push(new ua(d,.022,4,14).rotateX(Math.PI/2).translate(0,c,0))}return l.length&&o.add(new Bt(bu(l),e.rope)),o}var Mu=class{constructor(t,e,i,s){let r=Mi();this.name=t,this.yard=e,this.foot=i,this.fullness=s,this.roach=i.yard?.13:.03,this.NU=15,this.NV=13,this.geo=wu(this.NU,this.NV),this.mesh=new Bt(this.geo,r.canvas),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,e.group.add(this.mesh);let o=e.L*.86,a=Math.min(.38,.12+e.L*.009);this.furl=Cw(o,a*1.15),this.furl.rotation.x=Math.PI/2,this.furl.position.set(.12,e.r+a*.7,0),e.group.add(this.furl),this.set=-1}update(t,e,i,s=0,r=0){let o=this.NU,a=this.NV,l=this.yard;this.setNow=t;let c=this.rf=this.reef?el(this.mastName,r):0,u=t>.015;this.mesh.visible=u;let d=Math.max(1-nl(Math.min(1,t/.35)),c?.3+.7*c:0);if(this.furl.visible=d>.02,this.furl.scale.set(Math.max(.05,d),1,Math.max(.05,d)),!u)return;let p=l.L*.465,m=new T(0,-l.r,-p),g=new T(0,-l.r,p),v,f;if(this.foot.yard){let S=this.foot.yard,M=S.L*.465;v=Oe(new T(0,S.r,-M),S.group,l.group),f=Oe(new T(0,S.r,M),S.group,l.group)}else{let S=this.foot.drop();v=new T(.6,-S,-p*.74),f=new T(.6,-S,p*.74)}let h=(v.y+f.y)/2*-1;this.height=Math.max(1,h);let x=this.clearY?Math.min(.38,Math.max(this.roach,(this.clearY-l.group.position.y+h)/h)):this.roach,_=this.fullness*e*t**2.5,y=this.geo.attributes.position.array,b=this.geo.attributes.uv.array,w=Math.sin(i*2.1+l.L)*.04*e;for(let S=0;S<a;S++){let M=S/(a-1);for(let E=0;E<o;E++){let R=E/(o-1),P=S*o+E,L=m.x+(g.x-m.x)*R,N=m.y+(g.y-m.y)*R,I=m.z+(g.z-m.z)*R,U=Math.sin(Math.PI*R)*x*h,O=v.x+(f.x-v.x)*R,B=v.y+(f.y-v.y)*R+U,G=v.z+(f.z-v.z)*R,W=M*t,K=L+(O-L)*W,tt=N+(B-N)*W,J=I+(G-I)*W,it=Math.sin(Math.PI*R)**.9*Math.sin(Math.PI*(.06+.82*M));K+=_*it*(1+w*Math.sin(R*9+i*3)),K+=(1-t)*.25*Math.sin(R*Math.PI*14)*M*Math.sin(Math.PI*R);for(let ct of[0,1]){let Et=Math.hypot(R-ct,(M-1)*.7);Et<.35&&(K+=_*.06*Math.sin(Et*45+Math.atan2(M-1,R-ct)*6)*(1-Et/.35))}s>0&&(K+=s*.3*(.5+.5*Math.sin(i*9+R*7+M*4))*Math.sin(Math.PI*R)*M),y[P*3]=K,y[P*3+1]=tt,y[P*3+2]=J,b[P*2]=J/2,b[P*2+1]=this.reef?1-(c+(1-c)*M):tt/4}}(this.colliders?.length||this.stays?.length)&&this.drape(y),this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.uv.needsUpdate=!0,this.geo.computeVertexNormals()}drape(t){let e=Tw.copy(this.space.matrixWorld).invert().multiply(this.yard.group.matrixWorld),i=Aw.copy(e).invert(),s=Rw,r=.2+(this.kind==="topsail"?.45:.25)*this.setNow,o=3,a=this.foot.yard?nl(Math.min(1,this.setNow/.4)):1;for(let l=0;l<t.length;l+=3){s.set(t[l],t[l+1],t[l+2]).applyMatrix4(e);let c=s.x,u=l/3,d=u%this.NU/(this.NU-1),p=Math.floor(u/this.NU)/(this.NV-1),m=this.foot.yard?nl(Math.min(1,p*8))*nl(Math.min(1,Math.hypot(Math.min(d,1-d),1-p)*7)):1,g=-1/0;for(let[f,h]of this.colliders){if(s.y<Math.min(f.y,h.y)||s.y>Math.max(f.y,h.y)||Math.sign(s.z)!==Math.sign(f.z))continue;let x=(s.y-f.y)/(h.y-f.y),_=f.x+(h.x-f.x)*x,y=Math.abs(f.z+(h.z-f.z)*x),b=Math.abs(s.z)-y,w=Math.max(0,1+(b<0?b/o:this.foot.yard?-b/2.2:0));if(w<=0)continue;let S=_+r;s.x<S&&(g=Math.max(g,s.x+(S-s.x)*w*w*(3-2*w)))}let v=!1;g>s.x&&(s.x=g,v=!0);for(let[f,h]of this.stays||[]){if(s.y<Math.min(f.y,h.y)||s.y>Math.max(f.y,h.y))continue;let x=(s.y-f.y)/(h.y-f.y),_=f.x+(h.x-f.x)*x,y=f.z+(h.z-f.z)*x,b=1-Math.min(1,Math.abs(s.z-y)/2.2),w=_-.3;b>0&&s.x>w&&(s.x-=(s.x-w)*b*b*(3-2*b),v=!0)}v&&(s.x=c+(s.x-c)*a*m,s.applyMatrix4(i),t[l]=s.x,t[l+1]=s.y,t[l+2]=s.z)}}},Jf=class{constructor(t,e,i,s,r,o){this.name=t,this.tack=i,this.head=s,this.clew=r,this.fullness=o,this.NU=12,this.NV=9,this.geo=wu(this.NU,this.NV),this.mesh=new Bt(this.geo,Mi().canvas),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,e.add(this.mesh)}update(t,e,i,s=1){if(this.mesh.visible=t>.015,!this.mesh.visible)return;let r=this.tack,o=r.clone().lerp(this.head,t),a=this.clew.clone();a.z=Math.abs(a.z)*s;let l=r.clone().lerp(a,.15+.85*t);this.side=s;let c=new T().subVectors(o,r).cross(new T().subVectors(l,r)).normalize();c.z*s<0&&c.negate();let u=o.distanceTo(r),d=this.fullness*e*t*u*.06,p=this.geo.attributes.position.array,m=this.geo.attributes.uv.array,g=this.NU,v=this.NV,f=new T,h=new T;for(let x=0;x<v;x++){let _=x/(v-1);for(let y=0;y<g;y++){let b=y/(g-1);h.copy(r).lerp(l,b),f.copy(h).lerp(o,_);let w=Math.sin(Math.PI*b)*Math.sin(Math.PI*Math.min(1,_*.9+.08))*(1-_*.4);f.addScaledVector(c,d*w*(1+.03*Math.sin(i*3+b*8)));let S=x*g+y;p[S*3]=f.x,p[S*3+1]=f.y,p[S*3+2]=f.z,m[S*2]=b*r.distanceTo(this.clew)/2,m[S*2+1]=_*u/4}}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.uv.needsUpdate=!0,this.geo.computeVertexNormals()}},Qf=class{constructor(t,e,i){this.name="spanker",this.mast=t,this.gaff=e,this.boom=i,this.NU=12,this.NV=12,this.geo=wu(this.NU,this.NV),this.mesh=new Bt(this.geo,Mi().canvas),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,t.group.add(this.mesh);let s=Mi();this.brail=new Bt(new aa(.35,1,4,8),s.furl),this.brail.castShadow=!0,t.group.add(this.brail)}update(t,e,i,s=1){let r=this.mast.group,o=Oe(new T(.3,-.15,0),this.gaff.group,r),a=Oe(new T(this.gaff.L-.3,-.15,0),this.gaff.group,r),l=Oe(new T(.3,.2,0),this.boom.group,r),c=Oe(new T(this.boom.L-2,.2,0),this.boom.group,r),u=1-nl(Math.min(1,t/.4));this.brail.visible=u>.02;let d=o.clone().lerp(l,.5).add(new T(-.5,0,0));if(this.brail.position.copy(d),this.brail.scale.set(u,(o.y-l.y-.7)/1.7,u),this.mesh.visible=t>.015,!this.mesh.visible)return;let p=new T(0,0,s),m=this.geo.attributes.position.array,g=this.geo.attributes.uv.array,v=this.NU,f=this.NV,h=new T,x=new T,_=new T,y=1.3*e*t;for(let b=0;b<f;b++){let w=b/(f-1);for(let S=0;S<v;S++){let M=S/(v-1)*t;h.copy(l).lerp(c,M),x.copy(o).lerp(a,M),_.copy(h).lerp(x,w);let E=Math.sin(Math.PI*Math.min(1,M/Math.max(t,.01)))*Math.sin(Math.PI*(.08+.84*w));_.addScaledVector(p,y*E+(1-t)*.2*Math.sin(M*30));let R=b*v+S;m[R*3]=_.x,m[R*3+1]=_.y,m[R*3+2]=_.z,g[R*2]=_.x/2,g[R*2+1]=_.y/4}}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.uv.needsUpdate=!0,this.geo.computeVertexNormals()}},sl=class{constructor(t,e,i,s,r=null){this.name=t,this.yard=e,this.footYard=i,this.side=s,this.lower=r,this.NU=8,this.NV=10,this.geo=wu(this.NU,this.NV),this.mesh=new Bt(this.geo,Mi().canvas),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,e.group.add(this.mesh),r&&(this.boom=new Bt(new es(.11,.08,1,8).translate(0,.5,0).rotateZ(-Math.PI/2),Mi().spar),this.boom.castShadow=!0,r.parent.add(this.boom))}update(t,e,i){let s=t>.02;if(this.mesh.visible=s,this.boom&&(this.boom.visible=s),!s)return;let r=this.yard,o=this.side,a=r.L,l=a*.465,c=a/2+2.4*r.mast.scale,u=Math.min(c-l+.6,a*.32),d=new T(.25,-r.r,o*l),p=new T(.25,-r.r,o*(l+u*t)),m,g;if(this.footYard){let w=this.footYard,S=w.L/2+2.4*w.mast.scale;m=Oe(new T(.25,w.r,o*w.L*.465),w.group,r.group),g=Oe(new T(.25,w.r,o*(w.L*.465+(S-w.L*.465)*t)),w.group,r.group)}else{let{root:w,dropTo:S,reach:M}=this.lower,E=l*.78+.6;m=new T(.6,-S(),o*E),g=new T(.6,-S(),o*(E+M*t));let R=Oe(w.clone(),this.lower.parent,this.lower.parent),P=Oe(g.clone(),r.group,this.lower.parent);this.boom.position.copy(R),this.boom.scale.set(R.distanceTo(P),1,1),this.boom.quaternion.setFromUnitVectors(new T(1,0,0),P.clone().sub(R).normalize())}let v=this.geo.attributes.position.array,f=this.geo.attributes.uv.array,h=this.NU,x=this.NV,_=new T,y=new T,b=new T;for(let w=0;w<x;w++){let S=w/(x-1);for(let M=0;M<h;M++){let E=M/(h-1);y.copy(d).lerp(p,E),b.copy(m).lerp(g,E),_.copy(y).lerp(b,S),_.x+=1.1*e*t*Math.sin(Math.PI*E)*Math.sin(Math.PI*(.06+.82*S));let R=w*h+M;v[R*3]=_.x,v[R*3+1]=_.y,v[R*3+2]=_.z,f[R*2]=_.z/2,f[R*2+1]=_.y/4}}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.uv.needsUpdate=!0,this.geo.computeVertexNormals()}};function Og(n,t){let e={square:[],stay:[],spanker:null},i={course:1.7,topsail:2,topgallant:1.3,royal:.8};for(let x of Object.values(n.masts)){let _=x.yards,y=(b,w)=>{if(!_[b]||!w&&b!=="course")return;let S=w?{yard:w}:{drop:()=>_.course.group.position.y-(Ee(x.x)+2.2)},M=new Mu(`${x.name}-${b}`,_[b],S,i[b]*x.scale);M.mastName=x.name,M.kind=b,b==="topsail"&&(M.clearY=x.h.topY+1),b==="topgallant"&&(M.clearY=x.h.crossY+.4),b==="topsail"&&(M.reef=!0,M.mesh.material=x.name==="mizzen"?Mi().canvasReefMizzen:Mi().canvasReef),e.square.push(M)};x.name!=="mizzen"&&y("course"),y("topsail",_.course),y("topgallant",_.topsail),y("royal",_.topgallant)}{let x=n.spritYard,_=new Mu("spritsail",x,{drop:()=>3},.8);_.kind="sprit",e.square.push(_)}let s=n.bowsprit,r=n.masts.fore,o=n.masts.main,a=n.masts.mizzen;n.group.updateMatrixWorld(!0);let l=(x,_)=>Oe(x.local[_].clone(),x.group,n.group),c=(x,_,y,b,w)=>{let S=new Jf(x,n.group,_,y,b,w);S.kind=x,e.stay.push(S)},u=(x,_,y)=>x.clone().lerp(_,y),d=l(r,"topmastShroudHead"),p=l(r,"tgHead"),m=d.clone().add(new T(.8,0,0));c("foreTopmastStaysail",u(s.cap,m,.04),u(s.cap,m,.82),new T(r.x+4.5,ut("qd",24)+5,1.8),1),c("jib",u(s.jibEnd,d,.05),u(s.jibEnd,d,.78),new T(r.x+7,ut("qd",24)+8,4),1),c("flyingJib",u(s.flyEnd,p,.04),u(s.flyEnd,p,.62),new T(r.x+10.5,ut("qd",24)+13,6),.9);let g=l(o,"topmastShroudHead"),v=l(r,"lowerHead");c("mainTopmastStaysail",u(v,g,.14),u(v,g,.85),new T(o.x+4.5,o.h.topY+1.5,.6),.9);let f=l(a,"topmastShroudHead"),h=l(o,"topBack");c("mizzenStaysail",u(h,f,.14),u(h,f,.8),new T(a.x+3,a.h.topY+.5,.6),.8),e.spanker=new Qf(a,n.gaff,n.boom),e.stun=[];for(let x of[r,o]){let _=x.yards;for(let y of[1,-1]){let b=(w,S)=>{S.kind=w,S.mastName=x.name,e.stun.push(S)};if(b("stunTop",new sl(`${x.name}-topmast-stunsail`,_.topsail,_.course,y)),b("stunTg",new sl(`${x.name}-topgallant-stunsail`,_.topgallant,_.topsail,y)),x===r){let w=ut("upper",x.x)+1.95;b("stunLower",new sl("fore-lower-stunsail",_.course,null,y,{parent:n.group,root:new T(x.x+.5,w+.4,y*(mt(x.x+.5,w)+.9)),dropTo:()=>_.course.group.position.y-(Ee(x.x)+1.4),reach:7.5}))}}}return e}function Bg(n,t,e,i,s=!1){let r=new Float32Array(n*t*3),o=new Float32Array(n*t*2);for(let c=0;c<t;c++)for(let u=0;u<n;u++){let d=c*n+u,p=e(u,c);r[d*3]=p[0],r[d*3+1]=p[1],r[d*3+2]=p[2];let m=i?i(u,c,p):[u/(n-1),c/(t-1)];o[d*2]=m[0],o[d*2+1]=m[1]}let a=[];for(let c=0;c<t-1;c++)for(let u=0;u<n-1;u++){let d=c*n+u,p=d+1,m=d+n,g=m+1;s?a.push(d,g,p,d,m,g):a.push(d,p,g,d,g,m)}let l=new Zt;return l.setAttribute("position",new te(r,3)),l.setAttribute("uv",new te(o,2)),l.setIndex(a),l.computeVertexNormals(),l}var Hg=new T(0,1,0);function tp(n,t,e,i,s=Hg){let r=new T().subVectors(t,n),o=r.length(),a=new Bi(o,i,e),l=r.clone().normalize(),c=new T().crossVectors(l,s);c.lengthSq()<1e-6&&c.set(0,0,1),c.normalize();let u=new T().crossVectors(c,l),d=new lt().makeBasis(l,u,c);return d.setPosition(n.clone().add(t).multiplyScalar(.5)),a.applyMatrix4(d),a}function Ke(n,t,e,i=e,s=10){let r=new T().subVectors(t,n),o=r.length(),a=new es(i,e,o,s,1),l=new Ve().setFromUnitVectors(Hg,r.clone().normalize());return a.applyQuaternion(l),a.translate((n.x+t.x)/2,(n.y+t.y)/2,(n.z+t.z)/2),a}function dr(n){let t=n.map(e=>e.index?e.toNonIndexed():e);for(let e of t)e.attributes.uv||e.setAttribute("uv",new te(new Float32Array(e.attributes.position.count*2),2)),e.attributes.normal||e.computeVertexNormals();return bu(t)}var Vg=new T(0,1,0),Cn=class{constructor(t,e,i){let s=new es(1,1,1,6,1,!0);s.translate(0,.5,0),this.mesh=new Qe(s,e,i),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,t.add(this.mesh),this.capacity=i,this._m=new lt,this._q=new Ve,this._s=new T,this._d=new T}begin(){this.n=0,this.segs=[],this.tag=""}add(t,e,i){if(this.n>=this.capacity||this.gone?.(t,e,this.tag))return;let s=[t.clone(),e.clone(),this.tag,i];s.at=this.n,this.segs.push(s);let r=this._d.subVectors(e,t),o=r.length();o<1e-4||(this._q.setFromUnitVectors(Vg,r.multiplyScalar(1/o)),this._s.set(i,o,i),this._m.compose(t,this._q,this._s),this.mesh.setMatrixAt(this.n++,this._m))}addSag(t,e,i,s=.02,r=4){let o=t.distanceTo(e),a=t.clone();for(let l=1;l<=r;l++){let c=l/r,u=t.clone().lerp(e,c);u.y-=s*o*4*c*(1-c),this.add(a,u,i),a=u}}end(){this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0}without(t){if(this.whole??=this.mesh.instanceMatrix.array.slice(0,this.n*16),this.mesh.instanceMatrix.array.set(this.whole),t)for(let e of this.segs)t(e[0],e[1],e[2])&&this.mesh.instanceMatrix.array.fill(0,e.at*16,e.at*16+16);this.mesh.instanceMatrix.needsUpdate=!0}},rl=class{constructor(t,e){this.mesh=new Qe($a("rig_block"),Wi(),e),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,t.add(this.mesh),this.capacity=e,this._m=new lt,this._q=new Ve}begin(){this.n=0}add(t,e,i=.35,s=1){if(this.n>=this.capacity||this.gone?.(t,e,""))return;let r=new T().subVectors(e,t),o=r.length();if(o<.001)return;r.multiplyScalar(1/o);let a=t.clone().addScaledVector(r,Math.min(i,o*.5));this._q.setFromUnitVectors(Vg,r),this._m.compose(a,this._q,new T(s,s,s)),this.mesh.setMatrixAt(this.n++,this._m)}end(){this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0}},Su=class{constructor(t){let e=Mi();this.rig=t,this.space=t.group,this.standing=new Cn(this.space,e.rope,9e3),this.running=new Cn(this.space,e.ropeLight,600),this.sailLines=new Cn(this.space,e.ropeLight,7e3),this.blocks=new rl(this.space,400),this.sailLines.mesh.castShadow=!1,this.fittings=new qt,this.space.add(this.fittings),t.group.updateMatrixWorld(!0),this.colliders={},this.buildStanding(e)}P(t,e,...i){let s=t.local[e],r=typeof s=="function"?s(...i):s.clone();return Oe(r,t.group,this.space)}L(t,e){return Oe(e,t.group,this.space)}buildStanding(t){let e=this.standing;e.begin();let i=this.rig,s=[],r=[],o=[],a=(_,y,b)=>new T(_,y,b),l=(_,y,b,w,S,M)=>{for(let E=0;E<_.length-1;E++){let[R,P]=_[E],[L,N]=_[E+1];for(let I=b;I<w;I+=S){let U=(I-R.y)/(P.y-R.y),O=(I-L.y)/(N.y-L.y);U<0||U>1||O<0||O>1||e.add(R.clone().lerp(P,U),L.clone().lerp(N,O),M)}}};for(let _ of Object.values(i.masts)){let y=_.scale,b=this.colliders[_.name]={lower:[],lowerHead:[],futtock:[],topmast:[],tg:[],backstay:[]},w=_.name==="main"?9:_.name==="fore"?8:6,S=_.x+.4*y,M=Math.max(_.x-7.8*y,_.name==="mizzen"?-21.9:-99),E=ut("upper",_.x)+1.95;for(let R of[1,-1]){let P=mt(S,E),L=mt(M,E);s.push(tp(a(S,E,R*(P+.5)),a(M,E,R*(L+.5)),1.2,.2));let N=[],I=[],U=this.P(_,"shroudHead");for(let ct=0;ct<w;ct++){let Et=S-.3-ct*(S-M-.6)/(w-1),Lt=mt(Et,E)+1.05,Y=a(Et,E+.2,R*Lt),Z=a(Et,E+1.25,R*(Lt-.03));r.push(Y,Z),e.tag=`${_.name} lanyard`,e.add(Y,Z,.025);let dt=co[2],Ut=Math.round((Et-dt.x0)/dt.dx-.5),_t=dt.x0+(Ut+.5)*dt.dx,H=_t+Math.max(-.7,Math.min(.7,Et-_t)),Mt=mt(H,E-2.6)+.12;o.push([Y.clone().add(a(0,-.15,0)),a(H,E-2.6,R*Mt)]);let gt=U.clone().add(a(0,0,R*(_.r.lower+.12)));e.tag=`${_.name} lower shroud`;let Ht=_.h.topY-2.3*y,Xt=Z.clone().lerp(gt,(Ht-Z.y)/(gt.y-Z.y));Xt.z=R*Math.max(_.r.lower+.3,Math.abs(Xt.z)*.48);let Yt=.06*(.8+.2*y);e.add(Z,Xt,Yt),e.add(Xt,gt,Yt),b.lower.push([Z,Xt]),b.lowerHead.push([Xt,gt]),N.push([Z,Xt]),I.push(Xt)}if(e.tag=`${_.name} futtock stave`,e.add(I[0],I[w-1],.045),R===1)for(let ct=2;ct<w;ct++)e.add(I[ct],I[ct].clone().multiply(a(1,1,-1)),.02);e.tag=`${_.name} lower ratline`,l(N,null,E+1.8,I[0].y-.1,.42,.016);let O=[],B=_.h;for(let ct=0;ct<4;ct++){let Et=-B.topLen*(.45-ct*.1),Lt=this.L(_,a(Et,B.topY+.2,R*B.topW*.48));r.push(Lt);let Y=I[0].clone().lerp(I[w-1],(3-ct)/3);e.tag=`${_.name} futtock shroud`,e.add(Lt,Y,.035),b.futtock.push([Y,Lt]),e.tag=`${_.name} topmast shroud`;let Z=this.L(_,a(_.dTop,B.crossY-.3,R*.3));e.add(Lt.clone().add(a(0,.9,0)),Z,.045),b.topmast.push([Lt.clone().add(a(0,.9,0)),Z],[Lt,Lt.clone().add(a(0,.9,0))]),e.add(Lt,Lt.clone().add(a(0,.9,0)),.02),O.push([Lt.clone().add(a(0,.9,0)),Z])}e.tag=`${_.name} topmast ratline`,l(O,null,B.topY+1.6,B.crossY-1.2,.4,.013),e.tag=`${_.name} topgallant shroud`;let G=this.P(_,"crossEnd",R),W=this.L(_,a(_.dTg,B.tgHead-.4,R*.14));e.add(G.clone().add(a(-.5,0,0)),W,.03),e.add(G.clone().add(a(-1.1,0,0)),W,.03),b.tg.push([G.clone().add(a(-.5,0,0)),W],[G.clone().add(a(-1.1,0,0)),W]),e.tag=`${_.name} backstay`;let K=E+.15,tt=ct=>{if(_.name==="mizzen"){let Lt=-24.3-ct*.7,Y=Ee(Lt)-.3;return a(Lt,Y,R*(mt(Lt,Y)+.6))}let Et=M-.9-ct*1.1;return a(Et,K,R*(mt(Et,K)+.9))};for(let ct=0;ct<2;ct++){let Et=tt(ct);r.push(Et),s.push(tp(Et.clone().add(a(.4,-.1,-R*.6)),Et.clone().add(a(-.4,-.1,-R*.6)),1.2,.2));let Lt=this.L(_,a(_.dTop,B.topmastHead-.6,R*.25));e.add(Et,Lt,.05),b.backstay.push([Et,Lt])}let J=this.L(_,a(_.dTg,B.tgHead-.3,R*.12)),it=this.L(_,a(_.dTg,B.poleHead-.2,R*.1));e.add(tt(2),J,.035),e.add(tt(2),it,.025),b.backstay.push([tt(2),J],[tt(2),it])}}let c=i.bowsprit,u=i.masts.fore,d=i.masts.main,p=i.masts.mizzen,m=[["fore stay",this.P(u,"stayLower"),c.P(14.5,.4),.13],["fore preventer stay",this.P(u,"stayLower").add(a(0,-.3,0)),c.P(16.8,.4),.1],["fore topmast stay",this.P(u,"topmastShroudHead").add(a(.8,0,0)),c.cap,.08],["jib stay",this.P(u,"topmastShroudHead"),c.jibEnd,.06],["fore topgallant stay",this.P(u,"tgHead"),c.flyEnd,.045],["fore royal stay",this.P(u,"poleHead"),c.flyEnd,.03],["main stay",this.P(d,"stayLower"),a(u.x+2.2,ut("qd",u.x+2.2)+.6,0),.14],["main preventer stay",this.P(d,"stayLower").add(a(0,-.3,0)),a(u.x+3,ut("qd",u.x+3)+.6,0),.1],["main topmast stay",this.P(d,"topmastShroudHead"),this.P(u,"lowerHead"),.08],["main topgallant stay",this.P(d,"tgHead"),this.P(u,"topmastShroudHead"),.045],["main royal stay",this.P(d,"poleHead"),this.P(u,"tgHead"),.03],["mizzen stay",this.P(p,"stayLower"),this.L(d,a(0,ut("qd",d.x)+3.5,0)),.1],["mizzen topmast stay",this.P(p,"topmastShroudHead"),this.P(d,"topBack"),.06],["mizzen topgallant stay",this.P(p,"tgHead"),this.P(d,"lowerHead"),.035]];this.stayLines={};for(let[_,y,b,w]of m)e.tag=_,e.add(y,b,w),this.stayLines[_]=[y,b];e.tag="bowsprit rigging";let g=_=>a(31+(_-2)*.35,_,0);e.tag="bobstay",e.add(c.P(10.5,-.3),g(1.6),.08),e.add(c.P(13.5,-.3),g(3.4),.08);for(let _ of[1,-1])e.tag="bowsprit shroud",e.add(c.P(12,0),a(28.3,4.5,_*mt(28.3,4.5)),.06),e.add(c.P(16,0),a(28.5,5,_*mt(28.5,5)),.06),e.tag="martingale back rope",e.add(c.striker,a(27.5,ut("qd",27)-.6,_*mt(27.5,ut("qd",27)-.6)),.04);e.tag="martingale stay",e.add(c.jibEnd,c.striker,.04),e.add(c.flyEnd,c.striker,.035),e.end();let v=new Cn(this.space,t.iron.clone(),o.length);v.begin();for(let[_,y]of o)v.add(_,y,.04);v.end();let f=new Bt(dr(s),t.black.clone());f.userData.side=v.mesh.userData.side=!0,f.castShadow=!0,this.fittings.add(f);let h=new Qe($a("rig_deadeye"),Wi(),r.length),x=new lt;r.forEach((_,y)=>{x.makeTranslation(_.x,_.y,_.z),h.setMatrixAt(y,x)}),this.fittings.add(h)}setGone(t){!t&&!this.gone||(this.gone=this.running.gone=this.sailLines.gone=this.blocks.gone=t,this.standing.without(t))}updateRunning(t,e,i){let s=this.running,r=this.rig,o=(f,h,x)=>new T(f,h,x);s.begin();let a=this.blocks;a.begin();let l=r.masts.main,c=r.masts.mizzen,u=(f,h,x)=>{let _=x;if(f.name==="fore"){if(h.name==="course")return o(l.x+3.5,Ee(l.x+3.5)+.3,_*7.2);let[y,b]={topsail:["main topmast stay",.3],topgallant:["main topgallant stay",.28],royal:["main royal stay",.25]}[h.name],[w,S]=this.stayLines[y];return w.clone().lerp(S,b).add(o(0,-.1,_*.12))}return f.name==="main"?h.name==="course"?o(-21.5,Ee(-21.5)+.3,_*(mt(-21.5,9)+.1)):h.name==="topsail"?o(c.x+1,Ee(c.x+1)+.6,_*(mt(c.x+1,9)+.4)):this.P(c,"poleHead").add(o(0,.2,0)):h.name==="course"?this.L(l,o(-1.5,ut("qd",l.x)+6,_*3)):h.name==="topsail"?this.L(l,o(-l.r.lower-.3,l.h.topY+.9,_*.5)):this.L(l,o(l.dTop-.4,l.h.crossY-.6,_*.35))},d={course:"lowerHead",topsail:"topmastHead",topgallant:"tgHead",royal:"poleHead"};for(let f of Object.values(r.masts))for(let h of Object.values(f.yards)){if(!h.group.visible)continue;let x=this.P(f,d[h.name]);for(let _ of[1,-1]){let y=Oe(o(0,0,_*h.L*.48),h.group,this.space);s.tag=`${f.name} ${h.name} lift`;let b=x.clone().add(o(0,0,_*.3));s.add(y,b,.025),a.add(b,y,.25,.8+.2*f.scale),a.add(y,b,.3,.7+.2*f.scale),s.tag=`${f.name} ${h.name} brace`;let w=u(f,h,_);s.addSag(y,w,.022,.012,3),a.add(y,w,.9,.8+.2*f.scale),a.add(w,y,.3,.8)}if(s.tag=`${f.name} ${h.name} tie`,s.add(Oe(o(0,h.r,0),h.group,this.space),x,.04),h.name!=="course"){s.tag=`${f.name} ${h.name} halyard`;let _=h.name==="topgallant"?-1:1,y=o(f.x-1.3,ut("upper",f.x)+(f.x>1&&f.x<15?.6:2.6),_*.9);s.add(x.clone().add(o(-.35,-.3,_*.2)),y,.03)}}for(let f of t.square){if(f.kind!=="course"||!f.mesh.visible)continue;let h=f.geo.attributes.position,x=[h.count-f.NU,h.count-1];s.tag=`${f.mastName} course sheet/tack`,x.forEach((_,y)=>{let b=Oe(o(h.getX(_),h.getY(_),h.getZ(_)),f.yard.group,this.space),w=Math.sign(b.z)||(y===0?-1:1),S=f.mastName==="fore"?9:-12;s.addSag(b,o(S,Ee(S)+.3,w*(mt(S,9)+.1)),.03,.01,3),s.add(b,o(b.x+6,Ee(b.x+6)+.2,w*(mt(b.x+6,9)-.1)),.03)})}for(let f of t.stay){if(!f.mesh.visible)continue;let h=f.geo.attributes.position,x=o(h.getX(f.NU-1),h.getY(f.NU-1),h.getZ(f.NU-1)),y=f.kind==="mainTopmastStaysail"||f.kind==="mizzenStaysail"?x.x+3:Math.min(23,x.x-4);s.tag=`${f.name} sheet`,s.addSag(x,o(y,Ee(y)+.3,Math.sign(x.z)*(mt(y,9)-.2)),.025,.02,3)}let p=Oe(o(r.boom.L-.3,0,0),r.boom.group,this.space),m=Oe(o(r.gaff.L-.2,0,0),r.gaff.group,this.space);s.tag="boom topping lift";let g=1.3*i.belly*e["set.spanker"];for(let f of[1,-1]){let h=Oe(o(r.boom.L-.3,0,f*.45),r.boom.group,this.space),x=this.P(c,"lowerHead").add(o(0,0,f*.9)),_=f===i.lee?g+.35:0,y=h;for(let b=1;b<=8;b++){let w=b/8,S=h.clone().lerp(x,w);S.z+=f*_*Math.sin(Math.PI*Math.min(1,w*1.25)),s.add(y,S,.03),y=S}}s.tag="spanker sheet",s.addSag(p,o(-29,Ee(-29)+.3,0),.04,.01,2),s.tag="gaff vang",s.addSag(m,Oe(o(r.boom.L-.4,.15,0),r.boom.group,this.space),.02,.02,3),s.addSag(m,o(-28.5,Ee(-28.5)+.2,-i.lee*(mt(-28.5,Ee(-28.5))-.1)),.02,.02,3),s.tag="peak halyard",s.add(m,this.P(c,this.gone?"lowerHead":"topmastShroudHead"),.03);let v=r.spritYard;s.tag="spritsail yard rigging";for(let f of[1,-1]){let h=Oe(o(0,0,f*v.L*.48),v.group,this.space);s.add(h,r.bowsprit.cap,.022),s.addSag(h,o(26.5,Ee(26.5)+.3,f*3.5),.02,.02,3)}s.end(),a.end(),this.updateSailLines(t)}updateSailLines(t){let e=this.sailLines;e.begin();let i=new lt().copy(this.space.matrixWorld).invert(),s=new lt,r=new T,o=new T,a=new T,l=(v,f,h,x,_)=>{let y=v.geo.attributes.position,b=v.geo.attributes.normal,w=h*v.NU+f;return r.fromBufferAttribute(y,w),a.fromBufferAttribute(b,w),v.faceAt!==y.version&&(v.faceAt=y.version,v.face=o.fromBufferAttribute(b,(v.NV>>1)*v.NU+(v.NU>>1)).dot(_)<0?-1:1),a.multiplyScalar(v.face),r.clone().addScaledVector(a,x).applyMatrix4(s)},c=(v,f,h,x,_,y)=>{let b=null;for(let w=v.NV-1;w>=0;w--){let S=l(v,f,w,h,x);b&&e.add(b,S,_),b=S}y&&e.add(b,y.clone().applyMatrix4(s),_)},u=new T(1,0,0),d=(v,f,h,x,_)=>{let y=f*(v.NU-1),b=h*(v.NV-1),w=Math.min(v.NU-2,Math.floor(y)),S=Math.min(v.NV-2,Math.floor(b)),M=y-w,E=b-S,R=l(v,w,S,x,_),P=l(v,w+1,S,x,_),L=l(v,w,S+1,x,_),N=l(v,w+1,S+1,x,_);return M>=E?R.addScaledVector(P.clone().sub(R),M).addScaledVector(N.clone().sub(P),E):R.addScaledVector(L.clone().sub(R),E).addScaledVector(N.clone().sub(L),M)},p=(v,f,h,x=.022)=>{for(let _ of f)for(let y=0;y<v.NV-1;y++)e.add(l(v,_,y,0,u),l(v,_,y+1,0,u),x);if(h!=null)for(let _=0;_<v.NU-1;_++)e.add(l(v,_,h,0,u),l(v,_+1,h,0,u),x)},m={course:[.2,.4,.6,.8],topsail:[.28,.5,.72],topgallant:[.35,.65]};for(let v of t.square){if(!v.mesh.visible||!m[v.kind])continue;s.multiplyMatrices(i,v.yard.group.matrixWorld);let f=v.yard.L*.465;e.tag=`${v.name} buntline`;for(let h of m[v.kind]){let x=Math.round(h*(v.NU-1)),_=-f+2*f*x/(v.NU-1);c(v,x,.06,u,.018,new T(v.yard.r+.05,v.yard.r*.6,_))}if(e.tag=`${v.name} bolt rope`,p(v,[0,v.NU-1],v.NV-1),v.reef&&v.mesh.visible){e.tag=`${v.name} reef points`;let h=v.yard.L*.93,x=Math.round(h/.6);for(let _ of ur[v.mastName]){if(_<v.rf-.005)continue;let y=(_-v.rf)/(1-v.rf);for(let b=1;b<x;b++)for(let w of[.05,-.05]){let S=Math.max(0,y),M=.26/Math.max(1,v.height||10),E=w*1.6,R=d(v,b/x,S,E,u),P=d(v,b/x,Math.min(1,S+M),E,u);e.add(R,P,.008)}}}if(v.kind==="course"){e.tag=`${v.name} leechline`;for(let h of[.1,.9])c(v,Math.round(h*(v.NU-1)),-.06,u,.016,null)}e.tag=`${v.name} clewline`;for(let h of[0,v.NU-1]){let x=l(v,h,v.NV-1,-.05,u),_=h===0?-1:1;e.add(x,new T(-.25,-v.yard.r,_*f*.55).applyMatrix4(s),.018)}}for(let v of t.stay)if(v.mesh.visible){s.multiplyMatrices(i,v.mesh.matrixWorld),e.tag=`${v.name} bolt rope`;for(let f=0;f<v.NV-1;f++)e.add(l(v,v.NU-1,f,0,u),l(v,v.NU-1,f+1,0,u),.02);for(let f=0;f<v.NU-1;f++)e.add(l(v,f,0,0,u),l(v,f+1,0,0,u),.02)}let g=t.spanker;if(g.mesh.visible){s.multiplyMatrices(i,g.mast.group.matrixWorld),e.tag="spanker bolt rope";for(let f=0;f<g.NV-1;f++)e.add(l(g,g.NU-1,f,0,u),l(g,g.NU-1,f+1,0,u),.02);e.tag="spanker brail";let v=new T(0,0,1);for(let f of[.3,.55,.8]){let h=Math.round(f*(g.NV-1));for(let x of[.06,-.06]){let _=null;for(let y=g.NU-1;y>=0;y--){let b=l(g,y,h,x,v);_&&e.add(_,b,.016),_=b}}}}e.end()}};function ep(n,t,e){let s=mt(n,t),r=(mt(n+.05,t)-mt(n-.05,t))/(2*.05),o=(mt(n,t+.05)-mt(n,t-.05))/(2*.05),a=new T(-r,-o,e).normalize(),l=new T().crossVectors(new T(0,1,0),a).normalize(),c=new T().crossVectors(a,l).normalize();return{p:new T(n,t,e*s),n:a,a:l,up:c}}var Eu=class{constructor(t){let e=Mi();this.group=new qt,this.group.name="guns",t.add(this.group),this.ports=[];for(let i of yi())for(let s of[1,-1]){let r=ep(i.x,i.y,s),o=new T(r.n.x,0,r.n.z).normalize();this.ports.push({...i,side:s,basis:r,out:o,recoil:0,fireAt:-1})}this.byTier=new Map;for(let i of this.ports){let s=i.tier.name;this.byTier.has(s)||this.byTier.set(s,[]),this.byTier.get(s).push(i)}this.barrels=[],this.carriages=[];for(let[i,s]of this.byTier){let r=i==="fc"?"qd":i,o=s.map(()=>new lt),a=ii(`tampion_${r}`,o,{cull:!1}),l=ii(`gun_${r}`,o,{cull:!1}),c=ii(`carriage_${r}`,o,{cull:!1});this.group.add(l,c,a),this.barrels.push({mesh:l,list:s,tampions:a}),this.carriages.push({mesh:c,list:s})}this.lidPorts=this.ports.filter(i=>i.tier.lid),this.lids={};for(let i of this.lidPorts)(this.lids[i.tier.name]||=[]).push(i);for(let[i,s]of Object.entries(this.lids)){let r=ii(`lid_${i}`,s.map(()=>new lt),{cull:!1});s.forEach((o,a)=>{o.lid={mesh:r,i:a}}),this.group.add(r),this.lids[i]=r}this.lidRopes=new Cn(this.group,e.rope,this.lidPorts.length*7),this.lidBlocks=new rl(this.group,this.lidPorts.length*2),this.lidBlocks.mesh.castShadow=!1,this.lidRopes.mesh.castShadow=!1,this.breeching=new Cn(this.group,e.rope,this.ports.length*6),this.breeching.mesh.castShadow=!1,this._m=new lt,this._b=new lt,this._r=new lt,this.apply(0,0)}out(t){return Math.max(-.9,-.9+t.run*t.tier.reach-t.recoil*1.4)}rise(t){let e=this.out(t)-t.tier.len*(t.tier.carronade?.55:.6),i=t.basis.p.x+t.out.x*e,s=t.basis.p.z+t.out.z*e;return qe(t.tier.deck,i,s)+.01-(t.y-t.tier.cy)}apply(t,e,i=1){for(let p of this.ports){let m=p.tier.name==="lower"?i:1;p.open=t*m,p.run=Math.min(e,m<1?m*m*e:e)}let s=this._m,r=this._b,o=this._r;this.lidPorts.forEach(p=>{let{a:m,up:g,n:v,p:f}=p.basis,h=p.tier,x=f.clone().addScaledVector(g,h.h/2+.04).addScaledVector(v,.02);r.makeBasis(m,g,v).setPosition(x),o.makeRotationX(-p.open*1.45),s.copy(r).multiply(o),p.lid.mesh.setMatrixAt(p.lid.i,s)});for(let p of Object.values(this.lids))p.instanceMatrix.needsUpdate=!0;let a=this.lidRopes;a.begin(),this.lidBlocks.begin();{let p=new T;this.lidPorts.forEach(m=>{m.lid.mesh.getMatrixAt(m.lid.i,s);let{a:g,up:v,n:f,p:h}=m.basis;for(let x of[-.32,.32]){p.set(x*m.tier.w,-m.tier.h*.94,.1).applyMatrix4(s);let _=h.clone().addScaledVector(v,m.tier.h/2+.42).addScaledVector(g,x*m.tier.w).addScaledVector(f,.03);m.open>.05&&a.add(p,_,.018);let y=_.clone().addScaledVector(m.out,-ci-.05),b=h.clone().addScaledVector(m.out,-ci-.4-.55*m.open);if(b.y=Math.min(_.y-.05,Vh(m.tier.deck,b.x,b.z)-.13),a.add(_,y,.018),a.add(y,b,.016),x>0){let w=h.clone().addScaledVector(m.out,-ci-1.75);w.y=Math.min(_.y-.02,Vh(m.tier.deck,w.x,w.z)-.13);let S=w.clone().addScaledVector(m.out,.12).addScaledVector(g,.1).setY(_.y-.42);a.add(b,w,.012),a.add(w,S,.012),a.add(S,w.clone().addScaledVector(g,.16),.012),this.lidBlocks.add(b,w,.06,.55),this.lidBlocks.add(w,b,.06,.55)}}})}a.end(),this.lidBlocks.end();let l=new Ve,c=new T,u=new T(1,1,1),d=new T(0,0,1);for(let{mesh:p,list:m,tampions:g}of this.barrels)m.forEach((v,f)=>{let h=v.tier;l.setFromUnitVectors(d,v.out);let x=v.basis.p.clone(),_=this.out(v);c.copy(x).addScaledVector(v.out,_-h.len*(h.carronade?1.15:1)),c.y=v.y-.02+this.rise(v),p.setMatrixAt(f,s.compose(c,l,u)),v.run>.3&&s.makeScale(0,0,0),g.setMatrixAt(f,s)}),p.instanceMatrix.needsUpdate=g.instanceMatrix.needsUpdate=!0;for(let{mesh:p,list:m}of this.carriages)m.forEach((g,v)=>{let f=g.tier,h=this.out(g);c.copy(g.basis.p).addScaledVector(g.out,h-f.len*(f.carronade?1.26:.88));let x=c.clone().addScaledVector(g.out,f.len*.25);p.setMatrixAt(v,Us(f.deck,c.x,c.z,Math.atan2(g.out.x,g.out.z),1,.01,x.x,x.z))}),p.instanceMatrix.needsUpdate=!0;this.updateBreeching()}updateBreeching(){let t=this.breeching;t.begin();for(let e of this.ports){let i=e.tier;if(i.carronade)continue;let s=this.out(e),r=e.basis.p.clone().addScaledVector(e.out,s-i.len-.1).setY(e.y-.02+this.rise(e));for(let o of[1,-1]){let a=e.basis.p.clone().addScaledVector(e.basis.a,o*(i.w/2+.28)).addScaledVector(e.basis.n,-.04);a.y=e.y-.25,t.addSag(a,r,.028,.06,3)}}t.end()}muzzle(t){let e=this.out(t);return t.basis.p.clone().addScaledVector(t.out,e+.1).setY(t.y+this.rise(t))}};function Gg(n,t,e){let i=n.geometry,s=i.attributes.position,r=i.index.array,o=[],a=[];for(let d=0;d<r.length;d+=3){let p=[0,1,2].map(m=>(s.array[r[d]*3+m]+s.array[r[d+1]*3+m]+s.array[r[d+2]*3+m])/3);(e(...p)?a:o).push(r[d],r[d+1],r[d+2])}let l=d=>{let p=new Zt;for(let[m,g]of Object.entries(i.attributes))p.setAttribute(m,g);return p.setIndex(d),p.boundingSphere=i.boundingSphere,p.boundingBox=i.boundingBox,p.userData.closed=i.userData.closed,p},c=new qt,u=new Bt(l(a),n.material);return n.geometry=l(o),u.name=`${n.name}_moving`,u.castShadow=u.receiveShadow=!0,u.position.copy(t).negate(),c.position.copy(t),c.add(u),n.add(c),c}var bo=.9545,Pw=.83,Tu=class{constructor(t,e){let i=Mi();this.group=new qt,this.group.name="fittings",t.add(this.group);let s=this.group,r=(g=0,v=0,f=0)=>new T(g,v,f),o=(g,v,f,h,x=0)=>{let _=Fe(g);return _.position.set(v,f,h),_.rotation.y=x,s.add(_),_},a=(g,v,f,h=0)=>{let x=Fe(g);return Us(v,f,h).decompose(x.position,x.quaternion,x.scale),s.add(x),x};this.levels={middle:new qt,lower:new qt},s.add(...Object.values(this.levels));let l=g=>ut("qd",g)+.35;o("boat_launch",8.8,l(8.8)+1.1,0),o("boat_barge",8.4,l(8.4)+.95,2.95),o("boat_pinnace",8.8,l(8.8)+.9,-2.9);let c=[];for(let g of[1,-1]){let f=Ee(-26.4)-.4,h=mt(-26.4,f)+2;o("boat_cutter",-26.4,f,g*h);for(let x of[-2.6,2.6]){let _=-26.4+x,y=Ee(_)-.75,b=r(_,y,g*(mt(_,y)+.09)),w=r(-26.4+x*.94,f+1.75,g*(h+.05)),S=o("davit",b.x,b.y,b.z),M=w.clone().sub(b),E=M.length();S.quaternion.setFromUnitVectors(r(0,1,0),M.divideScalar(E)),S.scale.y=E/3,o("davit_shoe",b.x,b.y,b.z,g>0?0:Math.PI);for(let R of[-.06,.06])c.push(Ke(w.clone().add(r(R,-.12,0)),r(-26.4+x*.85+R,f-.1,g*h),.018,.018,4));for(let R of[-1.7,1.7]){let P=Math.max(-29,_+R);c.push(Ke(w.clone().add(r(0,.02,0)),r(P,Ee(P)+.06,g*(mt(P,Ee(P))-.1)),.014,.014,4))}}}let u=pe-1;this.wheel=Gg(a("wheel","qd",u),r(0,bo,0),(g,v,f)=>Math.abs(g)<.68&&v>.125&&Math.hypot(v-bo,f)<(Math.abs(g)<.44?.27:.98)*Pw),a("binnacle","qd",u+2);for(let[g,v]of[["middle",""],["lower","_l"]])for(let[f,h]of[["capstan_main",-6.4],["capstan_jeer",3.7]]){let x=Fe(f+v);x.position.set(h,ut(g,h)+.09,0),this.levels[g].add(x)}o("skylight",qa.x,ut("qd",qa.x)+.08,0),this.skylight=lu();{let g=Fe("skylight_glass",{material:this.skylight,shadow:!1});g.position.set(qa.x,ut("qd",qa.x)+.08,0),g.receiveShadow=!1,g.userData.noAO=!0,s.add(g)}this.bell=Gg(a("belfry","qd",Vi+.8),r(0,1.4,0),(g,v,f)=>v>.6&&v<1.39&&Math.hypot(g,f)<.3),this.ringing=0,a("chimney","qd",Gi.x,Gi.z),this.lanterns=[];{let g=gi(Ee(-29.4))+.5,v=Ee(-29.4)+.1;for(let[f,h]of[[0,1.25],[4.7,.9],[-4.7,.9]]){let x=o("poop_lantern",g-.3,v+.4,f);x.scale.setScalar(h);let _=new fe;_.position.y=.55,x.add(_),this.lanterns.push(_)}}let d=(g,v,f)=>{let h=Fe("staff"),x=v.clone().sub(g),_=x.length();return h.position.copy(g),h.quaternion.setFromUnitVectors(r(0,1,0),x.divideScalar(_)),h.scale.set(f,_/6.7,f),s.add(h),v};{let g=gi(Ee(-29.4))+.6;this.ensignStaff=d(r(g,Ee(-29.4)-.5),r(g-2.2,Ee(-29.4)+6.5),1);let v=e.bowsprit.cap.clone().add(r(0,.4,0));this.jackStaff=d(v,v.clone().add(r(.6,4.2,0)),.75)}let p=()=>{let g=Fe("anchor");return s.add(g),g};this.anchors=[];for(let g of[1,-1]){let f=ut("qd",25.6)+.55,h=mt(25.6,f)-.4,x=r(25.6+1.35,f+.2,g*(h+1.85)),_=p(),y=r(Math.cos(1.05),Math.sin(1.05),g*.05).normalize(),b=x.clone().add(r(0,-.5,0)),w=b.clone().addScaledVector(y,-5.65);w.z=g*(mt(w.x,w.y)+2);let S=b.clone().sub(w).normalize(),M=r(0,0,g).sub(S.clone().multiplyScalar(S.z*g)).normalize(),E=r().crossVectors(M,S);_.quaternion.setFromRotationMatrix(new lt().makeBasis(M,S,E)),_.position.copy(w),this.anchors.push({obj:_,side:g,home:_.position.clone()})}this.stowed=[];for(let[g,v,f]of[[17.6,1,1],[17.6,-1,1],[9.4,1,1],[10.6,-1,.6],[6.4,-1,.42]]){let h=p();h.scale.setScalar(f),this.stowed.push(h);let x=ut("upper",g)-.35,_=Math.max(mt(g,x),mt(g-1.5,x))+2.02*f,y=g-5*f;h.position.set(g,x,v*_),h.quaternion.setFromRotationMatrix(new lt().makeBasis(r(0,0,v),r(-1,0,0),r(0,-v,0)));for(let b of[g-.9*f,y+.5*f])for(let w of[-.05,.05])c.push(Ke(r(b+w,x,v*_),r(b+w,Ee(b)-.15,v*(mt(b,Ee(b))+.02)),.022,.022,5),Ke(r(b+w,x,v*_),r(b+w,x-1,v*(mt(b,x-1)+.06)),.022,.022,5))}let m=new Bt(dr(c),i.rope);m.castShadow=!0,s.add(m),this.cable=new Bt(new Zt,i.rope),this.cable.castShadow=!0,s.add(this.cable),this.hawse=r(28.58,2.77,mt(28.58,2.77)+.02)}ring(t){this.strokes=Array.from({length:t},(e,i)=>i*.55+Math.floor(i/2)*.6),this.rung=0,this.ringing=this.strokes.at(-1)+2.5}update(t,e){if(this.turned=(this.turned??0)+(e*5-(this.turned??0))*Math.min(1,t*4),this.wheel.rotation.x=this.turned,this.ringing>0){for(let s of this.strokes)this.rung<=s&&this.rung+t>s&&this.onStroke?.();this.ringing-=t,this.rung+=t;let i=0;for(let s of this.strokes)this.rung>s&&(i+=Math.sin((this.rung-s)*9)*Math.exp(-(this.rung-s)*2.2)*.32);this.bell.rotation.x=this.ringing>0?i:0}}setAnchor(t){let e=this.anchors[0];if(e.obj.visible=t<.95,e.obj.position.copy(e.home).add(new T(0,-t*16,0)),t>.02){let i=this.hawse,s=new T(i.x+4+t*18,ns(i.y-1,-9,t),i.z+t*3),r=i.clone().lerp(s,.5).add(new T(0,-t*2.5,0)),o=new $s(i,r,s);this.cable.geometry.dispose(),this.cable.geometry=new da(o,16,.14,6),this.cable.visible=!0}else this.cable.visible=!1}};var Au={uTime:{value:0},uWind:{value:1}},ls=class{constructor(t,e,i,s,r=0){let o=new Qi(e,i,24,6);o.translate(e/2,-i/2,0);let a=new Se({map:$m(t),side:We,roughness:.85});a.onBeforeCompile=l=>{l.uniforms.uTime=Au.uTime,l.uniforms.uWind=Au.uWind,l.uniforms.uW={value:e},l.uniforms.uTaper={value:r},l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime, uWind, uW, uTaper;`).replace("#include <begin_vertex>",`vec3 transformed = position;
float f = position.x / uW;
transformed.y = (transformed.y + ${(i/2).toFixed(3)}) * (1.0 - uTaper * f) - ${(i/2).toFixed(3)};
float droop = (1.0 - uWind) * 0.75;
float wv = sin(position.x * 0.9 - uTime * (3.0 + 4.0 * uWind) + position.y * 0.4) * f * (0.18 + 0.35 * uWind) * uW * 0.12;
transformed.z += wv;
transformed.x *= mix(1.0, 0.55, droop);
transformed.y -= f * droop * uW * 0.6;
transformed.x -= abs(wv) * 0.25;`)},this.mesh=new Bt(o,a),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,this.mesh.userData.noAO=!0,s.add(this.mesh)}place(t,e){this.mesh.position.copy(t),this.mesh.rotation.set(0,Math.atan2(-e.z,e.x),0)}static update(t,e){Au.uTime.value=t,Au.uWind.value=e}};var Wg=90,Iw=["topsail","topgallant","royal"];function Ru(n,t){let e=n.attributes.position,i=n.index.array,s=[];for(let o=0;o<i.length;o+=3)t(...[0,1,2].map(a=>(e.getComponent(i[o],a)+e.getComponent(i[o+1],a)+e.getComponent(i[o+2],a))/3))&&s.push(i[o],i[o+1],i[o+2]);let r=new Zt;for(let[o,a]of Object.entries(n.attributes))r.setAttribute(o,a);return r.userData.closed=n.userData.closed,r.setIndex(s),r.boundingSphere=n.boundingSphere,r.boundingBox=n.boundingBox,r}var Cu=(n,t)=>{let e=new Bt(t,n.material);return e.name=`${n.name}_part`,e.castShadow=e.receiveShadow=!0,e},Pu=class{constructor(t){this.ship=t;let{rig:e,body:i,fittings:s}=t,r=hi(1805),o=(...M)=>new T(...M),a=yi(),l=[];for(;l.length<Wg;){let M=-21+48*Math.sqrt(r()),E=.9+r()*7.4+De(M),R=r()<.62?1:-1;if(M>_i(E)-.8||a.some(N=>Math.abs(N.x-M)<N.tier.w/2+.4&&Math.abs(N.y-E)<N.tier.h/2+.4))continue;let P=ep(M,E,R),L=.8+r()*.9;l.push(new lt().makeBasis(P.a,P.up,P.n).setPosition(P.p.addScaledVector(P.n,.004)).multiply(new lt().makeRotationZ(r()*6.28)).scale(o(L,L*(.8+r()*.4),L)))}this.holes=ii("shot_hole",l,{cull:!1}),i.add(this.holes);let c=this.mz=e.masts.mizzen,u=c.group.children[0],d=this.cap=c.h.lowerHead+.5,p=u.geometry;u.geometry=Ru(p,(M,E)=>E<d),this.upper=Cu(u,Ru(p,(M,E)=>E>=d)),this.stump=Fe("mast_stump"),this.stump.position.set(c.dTop,d-.3,0),c.group.add(this.upper,this.stump);let m=this.wreck=new qt,g=o(c.x-.3,c.h.topY+.6,-2.7),v=o(.06,-.9,-.43).normalize(),f=Cu(u,this.upper.geometry),h=Fe("yard_mizzen_topsail"),x=new qt;f.position.set(-c.dTop,-d,0),h.position.set(.3,6.2,0),h.rotation.set(1.15,.3,0),x.add(f,h),x.position.copy(g),x.quaternion.setFromUnitVectors(o(0,1,0),v),m.add(x),e.group.add(m);let _=new Cn(m,Mi().rope,60),y=(M,E=0)=>g.clone().addScaledVector(v,M).add(o(E,0,0));_.begin();for(let M=0;M<7;M++)_.addSag(o(c.x+(r()-.7)*2.4,c.h.topY+.3,(r()-.6)*4),y(3+r()*10,(r()-.5)*.4),.03,.05+r()*.1,5);for(let M=0;M<4;M++){let E=y(5+M*3.6,r()-.5);_.addSag(E,E.clone().add(o((r()-.5)*2,-3-r()*4,-.6)),.022,.03,3)}_.end();let b=this.wheel=s.wheel,w=b.children[0],S=(M,E,R)=>{let P=Math.atan2(R,E-bo)+(M>0?.5:-.4);return P>1.5||P<-2.6||Math.hypot(E-bo,R)<.2};this.wheelLeft=Cu(w,Ru(w.geometry,S)),this.wheelLeft.position.copy(w.position),this.wheelGone=new qt,[[-.75,1.35,.4,(M,E,R)=>!S(M,E,R)&&M<0&&R>0],[.95,-1.3,1.9,(M,E,R)=>!S(M,E,R)&&M>0&&R>0],[.6,1.7,-.8,(M,E,R)=>!S(M,E,R)&&M>0&&R<=0]].forEach(([M,E,R,P],L)=>{let N=Cu(w,Ru(w.geometry,P)),I=new qt;N.position.set(0,-bo,0),I.add(N),I.rotation.set(0,R,Math.PI/2+.05,"YXZ"),I.position.set(pe-1+M,ut("qd",pe-1)+.55+L*.01,E),this.wheelGone.add(I)}),b.parent.add(this.wheelLeft),this.wheelLeft.position.add(b.position),i.add(this.wheelGone);for(let M of this.wheelGone.children){M.updateMatrixWorld(!0);let E=new Fi().setFromObject(M),R=this.lowest(M);M.position.y+=ut("qd",M.position.x)+.11-R}this.set()}lowest(t){let e=1/0,i=new T;return t.traverse(s=>{if(s.isMesh)for(let r of s.geometry.index.array)e=Math.min(e,i.fromBufferAttribute(s.geometry.attributes.position,r).applyMatrix4(s.matrixWorld).y)}),e}set({holes:t=0,wheel:e=!1,mizzen:i=!1,wreck:s=!1}={}){this.mizzen=i,this.holes.count=Math.round(Wg*t),this.holes.visible=t>0,Wf.uShot.value=t,this.upper.visible=!i,this.stump.visible=i,this.wreck.visible=i&&s,this.wheel.visible=!e,this.wheelLeft.visible=this.wheelGone.visible=e;let r=this.mz.x,o=this.cap+.2,a=i?(l,c,u)=>/^mizzen (topmast|topgallant|royal|backstay)/.test(u)||[l,c].some(d=>d.y>o&&Math.abs(d.x-r)<5.5):null;this.ship.rigging.setGone(a),this.yards(),this.ship.dirty=!0}yards(){for(let t of Iw)this.mizzen?this.mz.yards[t].group.visible=!1:t!=="royal"&&(this.mz.yards[t].group.visible=!0)}};var Lw=`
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
}`,Dw=`
uniform sampler2D map;
varying vec2 vUv; varying vec4 vColor;
#include <fog_pars_fragment>
void main() {
  vec4 t = texture2D(map, vUv);
  gl_FragColor = vec4(vColor.rgb, t.a * vColor.a);
  if (gl_FragColor.a < 0.003) discard;
  #include <fog_fragment>
}`,Iu=class{constructor(t,e,i){this.max=e;let s=new _a,r=new Qi(1,1);s.index=r.index,s.attributes.position=r.attributes.position,s.attributes.uv=r.attributes.uv,this.data=new Float32Array(e*4),this.color=new Float32Array(e*4),s.setAttribute("iData",new wn(this.data,4).setUsage(Qr)),s.setAttribute("iColor",new wn(this.color,4).setUsage(Qr)),s.instanceCount=0,this.geo=s;let o=new de({uniforms:ai.merge([bt.fog,{map:{value:Df()}}]),vertexShader:Lw,fragmentShader:Dw,transparent:!0,depthWrite:!1,fog:!0,blending:i?js:As});o.uniforms.map.value=Df(),this.mesh=new Bt(s,o),this.mesh.frustumCulled=!1,this.mesh.userData.noAO=!0,this.mesh.renderOrder=i?11:10,t.add(this.mesh),this.list=[]}spawn(t){this.list.length<this.max&&this.list.push(t)}update(t,e){let i=this.list;for(let s=i.length-1;s>=0;s--){let r=i[s];if(r.age+=t,r.age>=r.life){i.splice(s,1);continue}r.pos.addScaledVector(r.vel,t),r.vel.multiplyScalar(Math.exp(-r.drag*t)),r.vel.addScaledVector(r.acc,t)}e&&i.sort((s,r)=>r.pos.distanceToSquared(e)-s.pos.distanceToSquared(e)),i.forEach((s,r)=>{let o=s.age/s.life;this.data[r*4]=s.pos.x,this.data[r*4+1]=s.pos.y,this.data[r*4+2]=s.pos.z,this.data[r*4+3]=s.size0+(s.size1-s.size0)*Math.sqrt(o);let a=s.alpha*Math.min(1,s.age/(s.fadeIn||1e-4))*(1-o)**s.fadePow;this.color[r*4]=s.color[0],this.color[r*4+1]=s.color[1],this.color[r*4+2]=s.color[2],this.color[r*4+3]=a}),this.geo.instanceCount=i.length,this.geo.attributes.iData.needsUpdate=!0,this.geo.attributes.iColor.needsUpdate=!0}},Lu=class{constructor(t){this.scene=t,this.smoke=new Iu(t,1800,!1),this.flash=new Iu(t,200,!0),this.rand=hi(99),this.lights=[];for(let e=0;e<2;e++){let i=new is("#ffb060",0,20,1.6);t.add(i),this.lights.push({l:i,t:1})}this.li=0}gunshot(t,e,i){this.onShot?.(t);let s=this.rand;for(let o=0;o<3;o++)this.flash.spawn({pos:t.clone().addScaledVector(e,.6+o*.9),vel:e.clone().multiplyScalar(14),acc:new T,drag:6,age:0,life:.14+s()*.06,size0:2.6-o*.5,size1:3.6-o*.6,color:[1,.62,.25],alpha:1,fadePow:1});for(let o=0;o<14;o++){let a=e.clone().multiplyScalar(10+s()*22).add(new T((s()-.5)*4,(s()-.3)*3,(s()-.5)*4)),l=(.82+s()*.12)*(this.light??1);this.smoke.spawn({pos:t.clone().addScaledVector(e,.5),vel:a,acc:new T(i.x,.35,i.z),drag:1.4+s()*.6,age:0,life:9+s()*7,fadeIn:.15,size0:1.2+s(),size1:9+s()*7,color:[l,l,l*.98],alpha:.55,fadePow:1.6})}let r=this.lights[this.li++%this.lights.length];r.l.position.copy(t).addScaledVector(e,2),r.t=0}splash(t){let e=this.rand,i=.95*(this.light??1);for(let s=0;s<16;s++)this.smoke.spawn({pos:t.clone().add(new T((e()-.5)*.8,0,(e()-.5)*.8)),vel:new T((e()-.5)*2,5+e()*9,(e()-.5)*2),acc:new T(0,-9.8,0),drag:.25,age:0,life:1.3+e()*.8,fadeIn:.04,size0:.7+e()*.5,size1:2.2+e()*1.6,color:[i,i,i],alpha:.8,fadePow:1.1})}musket(t,e,i){let s=this.rand,r=.85*(this.light??1);this.flash.spawn({pos:t.clone(),vel:e.clone().multiplyScalar(5),acc:new T,drag:6,age:0,life:.1,size0:.35,size1:.6,color:[1,.7,.35],alpha:1,fadePow:1}),this.smoke.spawn({pos:t.clone(),vel:e.clone().multiplyScalar(4+s()*2),acc:new T(i.x,.3,i.z),drag:2.2,age:0,life:2.5+s()*1.5,fadeIn:.05,size0:.3,size1:2+s(),color:[r,r,r],alpha:.5,fadePow:1.5}),this.onMusket?.(t)}chimney(t,e){let i=this.rand,s=(.4+i()*.14)*(this.light??1);this.smoke.spawn({pos:t.clone().add(new T((i()-.5)*.1,0,(i()-.5)*.1)),vel:new T(-.35,1.3+i()*.4,0),acc:new T(e.x*.09,.62,e.z*.09),drag:.55,age:0,life:5+i()*3,fadeIn:.4,size0:.28+i()*.12,size1:2.6+i()*1.6,color:[s,s,s*1.02],alpha:.42,fadePow:1.4})}spray(t,e,i,s){let r=this.rand,o=Math.floor(s+r());for(let a=0;a<o;a++){let l=e.clone().multiplyScalar(1.5+r()*3).add(new T(0,2.5+r()*3.5,0)).add(i.clone().multiplyScalar(.6)),c=.9*(this.light??1);this.smoke.spawn({pos:t.clone().add(new T((r()-.5)*1.5,r()*.3,(r()-.5)*.6)),vel:l,acc:new T(0,-9.8,0),drag:.8,age:0,life:.9+r()*.5,fadeIn:.05,size0:.9+r()*.6,size1:3.5+r()*2.5,color:[c,c,c],alpha:.85,fadePow:1.1})}}update(t,e){this.smoke.update(t,e),this.flash.update(t,null);for(let i of this.lights)i.t+=t,i.l.intensity=i.t<.18?900*(1-i.t/.18):0}},Du=class{constructor(t,e){let i=document.createElement("canvas");i.width=i.height=256;let s=i.getContext("2d"),r=hi(41);s.fillStyle="rgba(0,0,0,0)",s.fillRect(0,0,256,256);for(let h=0;h<1400;h++){let x=r()*256,_=r()*256,y=1+r()*7;s.fillStyle=`rgba(255,255,255,${.1+r()*.35})`,s.beginPath(),s.ellipse(x,_,y*1.6,y,0,0,Math.PI*2),s.fill();for(let[b,w]of[[256,0],[-256,0],[0,256],[0,-256]])s.beginPath(),s.ellipse(x+b,_+w,y*1.6,y,0,0,Math.PI*2),s.fill()}let o=new Ci(i);o.wrapS=o.wrapT=di,this.tex=o,this.uniforms={uFoam:{value:o},uScroll:{value:0},uStrength:{value:0},uLight:{value:1}};let a=[],l=[],c=[],u=[],d=(h,x,_,y=12)=>{let b=a.length/3;for(let w=0;w<h;w++){let S=_(w/(h-1));for(let M=0;M<x;M++){let E=M/(x-1)*2-1,R=S.x+S.px*E*S.half,P=S.z+S.pz*E*S.half;a.push(R,0,P),l.push(R/y,P/y),c.push(Math.min(1,S.a(E)))}}for(let w=0;w<h-1;w++)for(let S=0;S<x-1;S++){let M=b+w*x+S,E=M+x,R=M+1,P=E+1;u.push(M,E,R,E,P,R)}},p=gi(0)+.3,m=_i(0);for(let h of[1,-1])d(110,6,x=>{let _=p+(m-p)*x,y=1.6+6.5*x**3,b=mt(_,.05);return{x:_+.6*x**2,z:h*(b-.3+y/2),px:0,pz:h,half:y/2,a:w=>(1-(w+1)/2)**1.3*(.6+1.3*x**2.2)}},9);d(60,9,h=>({x:p-h*260,z:0,px:0,pz:1,half:2.6+18*h**.8,a:x=>(1-h)**1.8*(1-x*x)*.95*Math.min(1,h*40+.3)}),14);let g=re.degToRad(19.5);for(let h of[1,-1]){let x=m-3.5,_=h*(mt(x,.05)+1.5),y=-Math.cos(g),b=h*Math.sin(g);d(50,5,w=>{let S=w*240;return{x:x+y*S,z:_+b*S,px:b*h,pz:-y*h,half:1.4+S*.035,a:M=>.6*(1-w)**1.5*(1-M*M)*Math.min(1,w*30+.2)}},12)}let v=new Zt;v.setAttribute("position",new Kt(a,3)),v.setAttribute("uv",new Kt(l,2)),v.setAttribute("alpha",new Kt(c,1)),v.setIndex(u);let f=new de({uniforms:ai.merge([bt.fog,this.uniforms]),vertexShader:`attribute float alpha; varying float vA; varying vec2 vUv; varying vec3 vWorldP;
        ${pg}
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
        ${Hf}
        #include <fog_pars_fragment>
        void main(){ if (insideHull(vWorldP)) discard; float f = texture2D(uFoam, vUv + vec2(uScroll, 0.0)).a;
        float f2 = texture2D(uFoam, vUv * 0.6 + vec2(uScroll * 0.7, 0.31)).a;
        gl_FragColor = vec4(vec3(0.95) * uLight, (f * 0.7 + f2 * 0.6) * vA * clamp(uStrength * (1.0 + vWash * 0.7), 0.0, 1.2));
        #include <fog_fragment>
        }`,transparent:!0,depthWrite:!1,fog:!0,side:We,polygonOffset:!0,polygonOffsetFactor:-2});f.uniforms.uFoam.value=o;for(let h of["uWaveDir","uWaveAmp","uWavePhase","uShipInv","uHB0","uHB1","uHB2",...Object.keys(Rn),"uRoomEye"])f.uniforms[h]=e[h];this.uniforms=f.uniforms,this.mesh=new Bt(v,f),this.mesh.renderOrder=2,this.mesh.userData.noAO=!0,this.mesh.frustumCulled=!1,t.add(this.mesh)}update(t,e){this.uniforms.uScroll.value=t/9%1,this.uniforms.uStrength.value=Math.min(1,e/4)}};var Nw={stunTop:0,stunTg:0,stunLower:0},Nu=n=>Object.fromEntries(xu.map(t=>[t,n])),Yi={sail:{set:{...Nu(1),sprit:0,...Nw},hoist:{topsail:1,topgallant:1,royal:1},ports:0,runOut:0,anchor:0,gaffEnsign:1,jack:0,unionStays:0,cleared:0,cables:0,swell:.3,swellTurn:.45},trafalgar:{set:{...Nu(1),sprit:0},hoist:{topsail:1,topgallant:1,royal:1},ports:1,runOut:1,anchor:0,gaffEnsign:1,jack:0,unionStays:1,cleared:1,cables:1,swell:1.5,swellTurn:-.35,wind:{dir:-160,str:.22},sun:{elev:42,az:-8}},action:{set:{...Nu(0),topsail:1,foreTopmastStaysail:1,jib:1,spanker:1},hoist:{topsail:1,topgallant:1,royal:0},ports:1,runOut:1,anchor:0,gaffEnsign:1,jack:0,unionStays:0,cleared:1,cables:1,swell:.3,swellTurn:.45},anchor:{set:Nu(0),hoist:{topsail:0,topgallant:0,royal:0},ports:0,airing:1,runOut:0,anchor:1,gaffEnsign:0,jack:1,unionStays:0,cleared:0,cables:1,swell:.06,swellTurn:.45}};Yi.close={...Yi.action,unionStays:1,swell:1.3,swellTurn:-.35,wind:Yi.trafalgar.wind,sun:Yi.trafalgar.sun,hidden:!0};var qg=n=>(n+540)%360-180;function Xg(n){let t={};for(let[e,i]of Object.entries(n))if(!(e==="wind"||e==="sun"||e==="hidden"))if(typeof i=="object")for(let[s,r]of Object.entries(i))t[`${e}.${s}`]=r;else t[e]=i;return t}var Yg=90,$g=5,Uu=n=>n<.5?4*n*n*n:1-(-2*n+2)**3/2;function Uw(n,t,e){let i=e>t;return n.startsWith("set.stun")?i?[.75,1]:[0,.3]:n.startsWith("set.")?i?[.35,.9]:[0,.55]:n.startsWith("hoist.")?i?[.05,.45]:[.45,.9]:n==="ports"?i?[.1,.45]:[.5,.85]:n==="runOut"?i?[.45,.95]:[.05,.45]:n==="anchor"?i?[.55,.95]:[0,.4]:n==="cables"?i?[.3,.32]:[.6,.62]:n==="gaffEnsign"||n==="jack"||n==="unionStays"?[.5,.52]:n==="cleared"?i?[.05,.25]:[.7,.9]:[0,1]}var ku=class{constructor(t,e,i=!1){this.scene=t,this.sea=e,this.root=new qt,this.body=new qt,this.root.add(this.body);let s=xg();this.body.add(s),this.rig=new _u,this.body.add(this.rig.group),this.root.updateMatrixWorld(!0),this.sails=Og(this.rig,this.body),this.rigging=new Su(this.rig),this.guns=new Eu(this.body),this.fittings=new Tu(this.body,this.rig);let r=new Hh;Tg(r),Ag(r),this.interior=Sg(r,i),this.body.add(this.interior),this.furnishing=r.build(),this.stock=this.furnishing.userData,this.body.add(this.furnishing),this.topmen=Ig(this.rig,this.rigging),this.walkMap=new fu,this.strollers=new cu(this.body,this.walkMap),this.gulls=new hu(this.root),this.night=0,this.nightMaterials=[...Vm().map(o=>[o,1.1,3.2]),...s.userData.glow.map(o=>[o,0,.75]),[this.fittings.skylight,0,.5]],this.lanterns=this.stock.lanterns.map(o=>({p:o})),this.root.updateMatrixWorld(!0);for(let o of this.fittings.lanterns){let a=o.getWorldPosition(new T);this.lanterns.push({p:this.body.worldToLocal(a)})}this.clearables=[],this.isCleared=null,this.when={cleared:!1,night:!1,riding:!1},this.hammocks=s.getObjectByName("hull_hammocks"),this.layoutVersion=0;for(let o of this.sails.square){let a=this.rigging.colliders[o.mastName];if(!a)continue;o.space=this.rig.group,o.colliders={course:[...a.lower,...a.lowerHead,...a.futtock,...a.backstay],topsail:[...a.topmast,...a.backstay],topgallant:[...a.tg,...a.backstay],royal:[...a.backstay]}[o.kind]||[];let l={fore:{course:["fore stay","fore preventer stay"],topsail:["fore topmast stay","jib stay"],topgallant:["fore topgallant stay","fore topmast stay","jib stay"],royal:["fore royal stay","fore topgallant stay"]},main:{course:["main stay","main preventer stay"],topsail:["main topmast stay"],topgallant:["main topgallant stay","main topmast stay"],royal:["main royal stay","main topgallant stay"]},mizzen:{topsail:["mizzen topmast stay"],topgallant:["mizzen topgallant stay","mizzen topmast stay"],royal:["mizzen topgallant stay"]}}[o.mastName]?.[o.kind]||[];o.stays=l.map(c=>this.rigging.stayLines[c]).filter(Boolean)}this.flags={ensign:new ls("ensign",8.5,4.25,this.body),admiral:new ls("admiral",5,2.5,this.body),jack:new ls("union",4.2,2.1,this.body),unionFore:new ls("union",3.6,1.8,this.body),unionMain:new ls("union",3.6,1.8,this.body)},this.damage=new Pu(this),this.effects=new Lu(t),this.wake=new Du(t,e.uniforms),this.helm=0,this.distance=0,this.pose="sail",this.cur=Xg(Yi.sail),this.tween=null,this.dirty=!0,this.time=0,this.windTarget={dir:-135,str:.6},this.windNow={...this.windTarget},this.carry={...Kf(this.windTarget.dir,this.windTarget.str)},this.snap=!0}setWind(t,e,i=!1){t!=null&&(this.windTarget.dir=t),e!=null&&(this.windTarget.str=e),i&&(this.windNow={...this.windTarget},this.snap=!0),this.dirty=!0}poseNames(){return Object.keys(Yi).filter(t=>!Yi[t].hidden)}setPose(t,e=!1){if(!Yi[t])return;this.pose=t;let i=Xg(Yi[t]);if(e){this.cur=i,this.tween=null,this.dirty=!0;return}this.tween={from:{...this.cur},to:i,k:0,dur:8}}get portsOpen(){return Math.max(this.cur.ports,this.aired??0)}loaded(t){return this.guns.ports.filter(e=>e.side===t&&e.firedAt==null&&e.fireAt<0&&e.run>.98)}fireBroadside(t=1){return!Yi[this.pose].ports||this.reloading(t)>0?!1:(this.loaded(t).sort((e,i)=>i.x-e.x).forEach((e,i)=>{e.fireAt=this.time+i*.075+Math.random()*.08}),!0)}readyGuns(){for(let t of this.guns.ports)t.fireAt=-1,t.firedAt=null,t.recoil=0,t.served=!1;this.gunsMoved=0,this.dirty=!0,this.layoutVersion++}reloading(t){let e=0;for(let i of this.guns.ports)i.side===t&&!i.served&&(i.firedAt!=null||i.fireAt>=0)&&(e=Math.max(e,i.firedAt==null?Yg:i.firedAt+i.readyIn+$g-this.time));return e}report(){let t=this.state,e=this.W,i=this.carry,s=["no","one reef","two reefs","three reefs"];if(!e)return null;let r=Math.abs(this.windTarget.dir),o=this.cur.anchor>.5,a=[];if(o)return{sail:"Riding to her anchor, swung head to wind.",hint:"",anchored:o};let l=Math.round(i.reefs),c=d=>t[`set.${d}`]>.5;l&&a.push(`${s[l]} in the topsails`),c("topgallant")?c("royal")?a.push(c("stunTop")?"every stitch set, studding sails too":"all plain sail"):a.push("royals in, their yards sent down"):a.push("topgallants furled");let u=[];return r<62&&u.push("Too close to the wind: her sails shiver and she loses way. She lies no nearer than six points (67\xB0)."),this.cur.ports>.5&&i.lowerPorts<.5&&u.push("Too much sea to open the lower-deck ports: the 32-pounders stay housed."),{sail:`Making ${(e.speed/.5144).toFixed(1)} knots: ${a.join(", ")}.`,hint:u.join(" ")}}update(t,e){if(this.time=t,this.tween){let I=this.tween;I.k=Math.min(1,I.k+e/I.dur);for(let U of Object.keys(I.to)){let O=I.from[U],B=I.to[U],[G,W]=Uw(U,O,B),K=Math.min(1,Math.max(0,(I.k-G)/(W-G)));this.cur[U]=O+(B-O)*Uu(K)}I.k>=1&&(this.tween=null,this.layoutVersion++),this.dirty=!0}let i=Kf(this.windTarget.dir*(1-this.cur.anchor),this.windTarget.str),s=this.carry;this.snap||(s.reefs>1.01&&(i.topgallant=0),(s.reefs>.01||s.topgallant<1)&&(i.royal=0),s.royal>0&&(i.reefs=Math.min(i.reefs,s.reefs),i.topgallant=Math.max(i.topgallant,s.topgallant)),s.topgallant>0&&(i.reefs=Math.min(i.reefs,Math.max(1,s.reefs))));for(let[I,U]of Object.entries(i)){let O=this.carry[I],B=this.snap?1/0:e/5;O!==U&&(this.carry[I]=O+Math.max(-B,Math.min(B,U-O)),I==="lowerPorts"&&this.carry[I]===U&&this.layoutVersion++,this.dirty=!0)}this.snap=!1;let r=this.state={...this.cur,reefs:this.carry.reefs};for(let I of xu){let U=this.carry[I],O=`hoist.${I}`;O in r&&I!=="topsail"?(r[O]*=Uu(Math.min(1,U/.55)),r[`set.${I}`]*=Uu(Math.max(0,(U-.55)/.45))):r[`set.${I}`]*=Uu(U)}for(let I of this.topmen){let U=r[`set.${I.kind}`];(U>.01&&U<.99||I.kind==="topsail"&&r.reefs%1>.01&&r.reefs%1<.99)&&(I.until=t+4),I.group.visible=t<I.until&&I.until-t<5}let o=this.windNow,a=this.windTarget,l=1-Math.exp(-e*1.2),c=qg(a.dir-o.dir),u=a.str-o.str;(Math.abs(c)>.05||Math.abs(u)>.001)&&(o.dir=qg(o.dir+c*l),o.str+=u*l,this.dirty=!0);let d=Fg(r,o.dir,o.str);d.toward=new T(d.toward[0],0,d.toward[1]),d.apparent=new T(d.apparent[0],0,d.apparent[1]),this.W=d,this.sea.setCaps(o.str);let p=this.sea;this.distance+=d.speed*e;let m=Math.atan2(d.toward.z,d.toward.x);p.setState({windTo:m,scale:d.waveScale,swellTo:m+r.swellTurn,swell:r.swell,wind:d.U}),p.advance(t,this.distance);let g=p.motion(d.speed);this.root.position.y=g.heave,this.root.rotation.z=g.pitch,this.root.rotation.x=-g.roll,this.body.rotation.x=d.heel,this.body.rotation.z=Cf,this.dirty&&(this.rig.applyYards({hoist:{topsail:r["hoist.topsail"],topgallant:r["hoist.topgallant"],royal:r["hoist.royal"]},reefs:r.reefs,brace:d.brace,boomSwing:d.boomSwing}),this.damage.yards()),this.root.updateMatrixWorld(!0),this.sea.uniforms.uShipInv.value.copy(this.body.matrixWorld).invert();for(let I of this.sails.square)I.update(r[`set.${I.kind}`],d.belly,t,d.luff,r.reefs);for(let I of this.sails.stay)I.update(r[`set.${I.kind}`],d.belly,t,d.lee);this.sails.spanker.update(r["set.spanker"],d.belly,t,d.lee);for(let I of this.sails.stun)I.update(r[`set.${I.kind}`],d.belly,t);let v=this.dirty,f=d.apparent.clone().multiplyScalar(.5);for(let I of this.guns.ports){if(I.fireAt>=0&&t>=I.fireAt&&(I.fireAt=-1,r.runOut>.9&&(I.firedAt=t,I.readyIn=Yg*(.85+Math.random()*.15),this.effects.gunshot(this.body.localToWorld(this.guns.muzzle(I)),I.out.clone().transformDirection(this.body.matrixWorld),f))),I.firedAt==null)continue;let U=t-I.firedAt,O=(U-I.readyIn)/$g,B=I.recoil;I.recoil=U<0||O>=1?0:U<.14?U/.14:O>0?1-O*O*(3-2*O):1,(U<0||O>=1)&&(I.firedAt=null),(B<1&&I.recoil===1||B>0&&I.recoil===0)&&(this.gunsMoved=t+1),I.recoil!==B&&(v=!0)}this.gunsMoved&&t>this.gunsMoved&&(this.gunsMoved=0,this.layoutVersion++);let h=r.airing&&this.night<.6&&!(this.rain>.15)?r.airing:0,x=this.aired??h;this.aired=this.snap||Math.abs(h-x)<.004?h:x+(h-x)*Math.min(1,e*.8),this.aired!==this.wasAired&&(this.wasAired=this.aired,v=!0),v&&this.guns.apply(this.portsOpen,r.runOut,this.carry.lowerPorts),this.rigging.updateRunning(this.sails,r,d),this.dirty&&this.fittings.setAnchor(r.anchor),this.fittings.update(e,this.helm);let _=r.cleared>.5;if(_!==this.isCleared){this.isCleared=_;for(let I of this.clearables)I.setCleared(_);this.when.changed=!0}let y=this.night>.9,b=r.cables>.5,w=this.when;(w.changed||w.night!==y||w.riding!==b)&&(this.when={cleared:_,night:y,riding:b},this.stock.setWhen(this.when),this.hammocks.visible=_||!y,this.strollers.below=!y||_,this.layoutVersion++),ir.uTime.value=t,ir.uSway.value.set(-Math.tan(this.root.rotation.x+d.heel),Math.tan(this.root.rotation.z+Cf)),this.walkMap.sync(this),this.strollers.update(e,I=>this.furnishing.userData.levels[I].visible),this.gulls.update(t,this.night);let S=this.rig,M=d.apparent.clone().setY(0).normalize();ls.update(t,.2+.8*Math.min(1,d.apparent.length()/12));let E=(I,U)=>Oe(I.local[U].clone(),I.group,this.body),R=Oe(new T(S.gaff.L-.1,0,0),S.gaff.group,this.body),P=this.flags.ensign,L=!(this.night>.9)||_;P.mesh.visible=L,r.gaffEnsign>.5?P.place(R,M):P.place(this.fittings.ensignStaff,M),this.flags.admiral.place(E(S.masts.fore,"poleHead").add(new T(0,.1,0)),M);let N=(I,U)=>{let[O,B]=this.rigging.stayLines[I];return O.clone().lerp(B,U).add(new T(0,-.3,0))};for(let[I,U,O]of[[this.flags.unionFore,"fore topgallant stay",.42],[this.flags.unionMain,"main topmast stay",.5]])I.mesh.visible=r.unionStays>.5,I.place(N(U,O),M);if(this.flags.jack.mesh.visible=r.jack>.5&&L,this.flags.jack.place(this.fittings.jackStaff,M),e>0&&d.speed>.5&&!this.cutOpen){let I=this.sea.heightAt(27.5,0),U=Math.max(0,I-this.root.position.y+.2),O=d.speed/6*(.6+3*U)*e*60*.9;if(O>.05)for(let B of[1,-1]){let G=this.body.localToWorld(new T(27.2,.2,B*1.6)),W=new T(.5,0,B).normalize().transformDirection(this.body.matrixWorld);this.effects.spray(G,W,new T(0,0,0),O)}}this.puff=(this.puff??0)-e,e>0&&this.puff<=0&&!(r.cleared>.5)&&this.chimneyShown!==!1&&(this.puff=.16,this.effects.chimney(this.body.localToWorld(new T(Gi.x-.52,ut("qd",Gi.x)+2.12,Gi.z)),d.apparent)),this.effects.update(e,this.scene.userData.camera?.position),this.wake.update(this.distance,d.speed),this.dirty=!1}};var Os={fair:{cover:.36,thick:.4,grey:0,sun:1,sky:1,far:3800,rain:0,storm:0},cloudy:{cover:.62,thick:.8,grey:.12,sun:.85,sky:1.05,far:3600,rain:0,storm:0},overcast:{cover:.9,thick:1,grey:.99,sun:.2,sky:2.8,far:2800,rain:0,storm:0},rain:{cover:.95,thick:1,grey:.995,sun:.08,sky:3,far:1300,rain:.65,storm:0},squall:{cover:1,thick:1,grey:1,sun:.04,sky:2.5,far:700,rain:1,storm:1},fog:{cover:.8,thick:1,grey:1,sun:.06,sky:2.5,far:170,rain:0,storm:0}},np={auto:"With the wind",fair:"Fair",overcast:"Overcast",rain:"Rain",squall:"Squall",fog:"Fog"},jg=Object.keys(Os.fair),ip=[[.4,"fair"],[.68,"cloudy"],[.84,"overcast"],[.95,"rain"]];function Zg(n,t){if(Os[n])return{...Os[n]};let e=ip.findIndex(([l])=>t<=l);if(e===0)return{...Os.fair};if(e<0)return{...Os.rain};let[i,s]=ip[e-1],[r,o]=ip[e],a=(t-i)/(r-i);return Object.fromEntries(jg.map(l=>[l,Os[s][l]+(Os[o][l]-Os[s][l])*a]))}var al=new T(36,22,36),Fu=class{constructor(t,e,i){this.env=e,this.name="auto",this.now=Zg("fair",0),this.calm=matchMedia("(prefers-reduced-motion: reduce)").matches,this.flash=0,this.next=5,this.stale=0;let s=i?1500:5e3,r=new Float32Array(s*6),o=new Float32Array(s*2);for(let l=0;l<s;l++){let c=[Math.random()*al.x,Math.random()*al.y,Math.random()*al.z];r.set([...c,...c],l*6),o[l*2+1]=.6+Math.random()*.8}let a=new Zt;a.setAttribute("position",new te(r,3)),a.setAttribute("end",new te(o,1)),this.count=s,this.rainU={uFall:{value:new T},uVel:{value:new T(0,-8,0)},uMid:{value:new T},uBox:{value:al},uA:{value:0},uLight:{value:1}},this.rain=new na(a,new de({uniforms:this.rainU,transparent:!0,depthWrite:!1,vertexShader:`attribute float end; uniform vec3 uFall, uVel, uMid, uBox; varying float vA;
        void main() { vec3 p = mod(position + uFall - uMid, uBox) - uBox * 0.5;
          vA = (1.0 - smoothstep(0.35, 0.5, max(abs(p.x) / uBox.x, abs(p.z) / uBox.z))) * (end > 0.0 ? 0.15 : 1.0);
          gl_Position = projectionMatrix * viewMatrix * vec4(p + uMid - uVel * end * 0.045, 1.0); }`,fragmentShader:"uniform float uA, uLight; varying float vA; void main() { gl_FragColor = vec4(vec3(0.62, 0.67, 0.7) * uLight, uA * vA); }"})),this.rain.frustumCulled=!1,this.rain.visible=!1,this.rain.renderOrder=12,this.rain.userData.noAO=!0,t.add(this.rain),this.apply()}set(t,e=!1){this.name=np[t]?t:"auto",this.instant=e}update(t,{wind:e,windVec:i,eye:s,under:r,seconds:o=5}){let a=Zg(this.name,e),l=this.now,c=this.instant?1:t/o,u=!1;for(let p of jg){let m=a[p]-l[p],g=(p==="far"?3800:1)*c;if(Math.abs(m)<1e-4){l[p]=a[p];continue}l[p]+=Math.sign(m)*Math.min(Math.abs(m),Math.max(g,p==="far"?Math.abs(m)*c*3:0)),u=!0}if(this.stale+=u?t:0,u&&this.apply(),(u&&(this.instant||this.stale>.8)||!u&&this.stale>0)&&(this.env.relight(),this.stale=0),this.instant=!1,l.storm>.6&&t>0&&(this.next-=t,this.next<=0)){this.next=7+Math.random()*14;let p=.4+Math.random()*2.6;this.calm||(this.flash=1.2-p*.2),this.onThunder?.(p*2.9,1/(.6+p))}(this.flash>0||this.lit)&&(this.flash=Math.max(0,this.flash-t*2.8),this.env.setFlash(this.flash*this.flash),this.lit=this.flash>0);let d=this.rainU;this.rain.visible=l.rain>.02&&!r,d.uVel.value.set(i.x*.8,-8.5,i.z*.8),d.uFall.value.addScaledVector(d.uVel.value,t);for(let p of["x","y","z"])d.uFall.value[p]%=al[p];d.uMid.value.copy(s),d.uA.value=.42*Math.min(1,l.rain*1.3),d.uLight.value=this.env.light,this.rain.geometry.setDrawRange(0,2*Math.floor(this.count*Math.min(1,l.rain)))}apply(){this.env.setAir(this.now)}};var sp={sail:"Full sail",trafalgar:"Trafalgar, 1805",action:"Cleared for action",anchor:"At anchor",quarter:"Quarter",broadside:"Broadside",bow:"Bow",stern:"Stern",deck:"Deck",aloft:"Aloft",galleries:"Galleries",head:"Figurehead",inside:"Inside",all:"All",quarterdeck:"Quarterdeck",upper:"Upper deck",middle:"Middle deck",lower:"Lower deck",orlop:"Orlop",hold:"Hold"};function zu(n,t,e=!1){let i=Math.abs(n),s=n<0?"port":"starboard",r=i<22.5?"dead ahead":i<67.5?`on the ${s} bow`:i<112.5?`on the ${s} beam`:i<157.5?`on the ${s} quarter`:"dead astern",o=gu(t),a=jf(o);return`${Ng[a]} (force ${a}, ${Math.round(o/.5144)} knots)${e?"":`, ${r}`}`}var Ou=class{constructor({onBattle:t,onWeather:e,onSound:i,onTour:s,onPose:r,onView:o,onFire:a,onWind:l,wind:c,poses:u,views:d,levels:p,onLevel:m,onCut:g,rooms:v,onRoom:f,onWhole:h,onXray:x,onLabels:_,onMode:y,onTime:b,onQuality:w,touch:S}){let M=document.getElementById("ui");M.innerHTML=`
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
      </div>`;let E=M.querySelector("#panelBody"),R=J=>{E.style.display=J?"none":"",M.classList.toggle("collapsed",J)};M.querySelector("#collapse").onclick=()=>R(E.style.display!=="none"),window.innerWidth<700&&R(!0),M.querySelector("#startBattle").onclick=J=>{J.currentTarget.blur(),t()},M.querySelector("#startTour").onclick=J=>{J.currentTarget.blur(),s()},this.qualityButtons={};for(let[J,it]of[["high","High"],["medium","Medium"],["low","Low"]]){let ct=document.createElement("button");ct.textContent=it,ct.onclick=()=>w(J),M.querySelector("#qualities").appendChild(ct),this.qualityButtons[J]=ct}this.modeButtons={};let P=M.querySelector("#modes");for(let[J,it]of[["free","Free camera"],["sailor","Sailor (isometric)"]]){let ct=document.createElement("button");ct.textContent=it,ct.onclick=()=>{y(J),this.setMode(J)},P.appendChild(ct),this.modeButtons[J]=ct}this.el=M,this.timeButtons={};let L=M.querySelector("#times");for(let[J,it]of[["day","Day"],["dusk","Dusk"],["night","Night"]]){let ct=document.createElement("button");ct.textContent=it,ct.onclick=()=>b(J),L.appendChild(ct),this.timeButtons[J]=ct}this.weatherButtons={};for(let[J,it]of Object.entries(np)){let ct=document.createElement("button");ct.textContent=it,ct.onclick=()=>e(J),M.querySelector("#weathers").appendChild(ct),this.weatherButtons[J]=ct}let N=M.querySelector("#sound");N.onclick=()=>{let J=N.getAttribute("aria-pressed")!=="true";N.setAttribute("aria-pressed",J),N.textContent=J?"On":"Off",N.classList.toggle("active",J),i(J)},this.poseButtons={};let I=M.querySelector("#poses");for(let J of u){let it=document.createElement("button");it.textContent=sp[J]||J,it.onclick=()=>{r(J),this.setPose(J)},I.appendChild(it),this.poseButtons[J]=it}let U=M.querySelector("#views");for(let J of d){let it=document.createElement("button");it.textContent=sp[J]||J,it.onclick=()=>o(J),U.appendChild(it)}this.levelButtons={};let O=M.querySelector("#levels");for(let J of p){let it=document.createElement("button");it.textContent=sp[J]||J,it.onclick=()=>{m(J),this.setLevel(J)},O.appendChild(it),this.levelButtons[J]=it}this.setLevel("all");let B=M.querySelector("#room");for(let[J,it]of v){let ct=document.createElement("optgroup");ct.label=J;for(let Et of it)ct.appendChild(new Option(Et,Et));B.appendChild(ct)}B.onchange=()=>{B.blur(),f(B.value)},this.setRoom=J=>{B.value=J||""},M.querySelector("#whole").onchange=J=>{J.target.blur(),h(J.target.checked)},M.querySelector("#cut").oninput=J=>g(+J.target.value/100),M.querySelector("#xray").onchange=J=>x(J.target.checked),M.querySelector("#labels").onchange=J=>_(J.target.checked),this.fireGroup=M.querySelector("#fireGroup"),this.fireButtons=[-1,1].map(J=>{let it=document.createElement("button");return it.className="accent",it.onclick=()=>a(J),M.querySelector("#fire").appendChild(it),{b:it,side:J,name:J<0?"Port":"Starboard"}}),this.windText=M.querySelector("#windText"),this.sailText=M.querySelector("#sailText"),this.windHint=M.querySelector("#windHint");let G=M.querySelector("#windDir"),W=M.querySelector("#windStr"),K=M.querySelector("#windText");G.value=c.dir,W.value=Math.round(c.str*100);let tt=()=>{let J=+G.value,it=+W.value/100;K.textContent=zu(J,it),l(J,it)};G.oninput=W.oninput=tt,K.textContent=zu(c.dir,c.str),this.windSet=(J,it)=>{G.value=J,W.value=Math.round(it*100),K.textContent=zu(J,it)}}report(t){let e=(s,r)=>{s.textContent!==r&&(s.textContent=r)},i=t.report();e(this.windText,zu(t.windTarget.dir,t.windTarget.str,i?.anchored)),i&&(e(this.sailText,i.sail),e(this.windHint,i.hint));for(let{b:s,side:r,name:o}of this.fireButtons){let a=t.reloading(r),l=a<=0&&t.loaded(r).length>0;e(s,a>0?`${o}: loading, ${Math.ceil(a)} s`:l?o:`${o}: running out`),s.disabled=!l}}setQuality(t){for(let[e,i]of Object.entries(this.qualityButtons))i.classList.toggle("active",e===t)}setWeather(t){for(let[e,i]of Object.entries(this.weatherButtons))i.classList.toggle("active",e===t)}setTime(t){for(let[e,i]of Object.entries(this.timeButtons))i.classList.toggle("active",e===t)}setMode(t){for(let[e,i]of Object.entries(this.modeButtons))i.classList.toggle("active",e===t);this.el.querySelector("#sailorHint").style.display=t==="sailor"?"":"none",this.el.querySelector("#levels").style.opacity=t==="sailor"?.45:1,this.el.querySelector("#levels").style.pointerEvents=t==="sailor"?"none":"",this.el.querySelector("#views").style.opacity=t==="sailor"?.45:1,this.el.querySelector("#views").style.pointerEvents=t==="sailor"?"none":""}setLevel(t){for(let[e,i]of Object.entries(this.levelButtons))i.classList.toggle("active",e===t)}setPose(t){for(let[e,i]of Object.entries(this.poseButtons))i.classList.toggle("active",e===t);this.fireGroup.style.display=t==="action"||t==="trafalgar"?"":"none"}};var kw=1e-7,rp=new T,op=new T,ap=new T,lp=new T,cp=new T,hp=new T;function Kg(n,t,e,i,s){hp.subVectors(t,n),rp.subVectors(i,e),op.subVectors(s,e),ap.crossVectors(hp,op);let r=rp.dot(ap);if(Math.abs(r)<kw)return!1;let o=1/r;lp.subVectors(n,e);let a=lp.dot(ap)*o;if(a<0||a>1)return!1;cp.crossVectors(lp,rp);let l=hp.dot(cp)*o;if(l<0||a+l>1)return!1;let c=op.dot(cp)*o;return c>0&&c<1}function Fw(n,t){let e=n.mesh;if(!e.visible)return null;let i=new lt().multiplyMatrices(t,e.matrixWorld),s=e.geometry.attributes.position,r=n.NU,o=n.NV,a=(d,p)=>new T().fromBufferAttribute(s,p*r+d).applyMatrix4(i),l=[],c=new Fi,u=[];for(let d=1;d<o-2;d++)for(let p=1;p<r-2;p++){let m=a(p,d),g=a(p+1,d),v=a(p,d+1),f=a(p+1,d+1);l.push([m,g,f],[m,f,v]),c.expandByPoint(m).expandByPoint(g).expandByPoint(v).expandByPoint(f),u.push([m,g],[m,v])}return{name:n.name,tris:l,box:c,lines:u}}function zw(n){n.root.updateMatrixWorld(!0);let t=[];for(let e of n.sails.square){if(!e.foot.yard||e.setNow<.999)continue;let i=e.mesh.geometry.attributes.position,s=e.foot.yard;for(let[r,o]of[[i.count-e.NU,-1],[i.count-1,1]])e.mesh.localToWorld(new T().fromBufferAttribute(i,r)).distanceTo(s.group.localToWorld(new T(0,s.r,o*s.L*.465)))>.3&&t.push(`1	${e.name} clew ${o>0?"starboard":"port"} off the yardarm`)}return t}function up(n){n.root.updateMatrixWorld(!0);let t=new lt().copy(n.body.matrixWorld).invert(),e=[],i=new T,s=new T,r=new T,o=a=>Math.min(1,Math.max(0,a));for(let a of Object.values(n.rig.masts))for(let l of Object.values(a.yards)){if(!l.group.visible)continue;let c=new lt().multiplyMatrices(t,l.group.matrixWorld),u=new T(0,0,-l.L/2).applyMatrix4(c),d=new T(0,0,l.L/2).applyMatrix4(c);i.subVectors(d,u);let p=null;for(let[m,g,v,f]of n.rigging.standing.segs){if(Math.max(m.y,g.y)<Math.min(u.y,d.y)-1||Math.min(m.y,g.y)>Math.max(u.y,d.y)+1)continue;s.subVectors(g,m),r.subVectors(u,m);let h=i.dot(i),x=s.dot(s),_=s.dot(r),y=i.dot(r),b=i.dot(s),w=h*x-b*b,S=w>1e-9?o((b*_-y*x)/w):0,M=(b*S+_)/x;M<0?(M=0,S=o(-y/h)):M>1&&(M=1,S=o((b-y)/h));let E=u.clone().addScaledVector(i,S).distanceTo(m.clone().addScaledVector(s,M))-l.r*(1-.5*Math.abs(2*S-1))-f;(!p||E<p.gap)&&(p={gap:E,yard:`${a.name} ${l.name}`,rope:v})}p&&e.push(p)}return e.sort((a,l)=>a.gap-l.gap)}function Jg(n){n.root.updateMatrixWorld(!0);let t=new lt().copy(n.body.matrixWorld).invert(),i=[...n.sails.square,...n.sails.stay,n.sails.spanker,...n.sails.stun].map(u=>Fw(u,t)).filter(Boolean),s=[];for(let u of[n.rigging.standing,n.rigging.running,n.rigging.sailLines])for(let d of u.segs)s.push(d);let r=(u,d,p)=>new T(u,d,p),o=(u,d)=>d.applyMatrix4(new lt().multiplyMatrices(t,u.matrixWorld));for(let u of Object.values(n.rig.masts)){for(let v of Object.values(u.yards))s.push([o(v.group,r(0,0,-v.L/2)),o(v.group,r(0,0,v.L/2)),`${u.name} ${v.name} yard`]);let d=u.h;s.push([o(u.group,r(0,0,0)),o(u.group,r(0,d.lowerHead,0)),`${u.name} lower mast`]),s.push([o(u.group,r(u.dTop,d.topmastHeel,0)),o(u.group,r(u.dTop,d.topmastHead,0)),`${u.name} topmast`]),s.push([o(u.group,r(u.dTg,d.tgHeel,0)),o(u.group,r(u.dTg,d.poleHead,0)),`${u.name} topgallant mast`]);let p=d.topLen,m=d.topW/2,g=d.topY+.2;s.push([o(u.group,r(-p*.45,g,-m)),o(u.group,r(p*.55,g,-m)),`${u.name} top`]),s.push([o(u.group,r(-p*.45,g,m)),o(u.group,r(p*.55,g,m)),`${u.name} top`]),s.push([o(u.group,r(p*.55,g,-m)),o(u.group,r(p*.55,g,m)),`${u.name} top`])}let a=new Map;for(let u of up(n))u.gap<-.12&&a.set(`${u.yard} yard  x  ${u.rope}`,1);let l=new Fi,c=(u,d)=>{let p=`${u}  x  ${d}`;a.set(p,(a.get(p)||0)+1)};for(let[u,d,p]of s){l.makeEmpty().expandByPoint(u).expandByPoint(d);for(let m of i)if(l.intersectsBox(m.box)){for(let[g,v,f]of m.tris)if(Kg(u,d,g,v,f)){c(p,m.name);break}}}for(let u of i)for(let d of i){if(u===d||!u.box.intersectsBox(d.box))continue;let p=0;for(let[m,g]of u.lines)if(l.makeEmpty().expandByPoint(m).expandByPoint(g),!!l.intersectsBox(d.box)){for(let[v,f,h]of d.tris)if(Kg(m,g,v,f,h)){p++;break}}p&&u.name<d.name&&c(`sail ${u.name}`,d.name)}return[...a.entries()].sort((u,d)=>d[1]-u[1]).map(([u,d])=>`${d}	${u}`).concat(zw(n))}var dp={all:1/0,quarterdeck:Qt.poop-.52,upper:Qt.qd-.52,middle:Qt.upper-.52,lower:Qt.middle-.52,orlop:Qt.lower-.52,hold:Qt.orlop-.52},Ow={poop:Qt.poop+2.1},Wn=co.slice(0,3),Mo=n=>n.toFixed(3),Qg=Wn.flatMap(n=>Array.from({length:n.count},(t,e)=>{let i=n.x0+e*n.dx;return mt(i,Qt[n.deck]+n.cy+De(i))-ci})),Bw=`
uniform vec3 uPortSky, uPortOpen; uniform float uBelow; varying vec3 vPortLight;
uniform float uPortZ[${Qg.length}]; // the inner face of the side at each port
vec3 portLight(vec3 p, vec3 n) {
  float up = p.y - 0.85 * pow((p.x - 2.0) / 28.0, 2.0);
  if (up < 0.95 || up > 7.2) return vec3(0.0);
  int d = up < 3.05 ? 0 : up < 5.15 ? 1 : 2, first = d == 0 ? 0 : d == 1 ? ${Wn[0].count} : ${Wn[0].count+Wn[1].count};
  ${["x0","dx","count","w","h"].map(n=>`float ${n} = d == 0 ? ${Mo(Wn[0][n])} : d == 1 ? ${Mo(Wn[1][n])} : ${Mo(Wn[2][n])};`).join(" ")}
  float cy = d == 0 ? ${Mo(Qt.lower+Wn[0].cy)} : d == 1 ? ${Mo(Qt.middle+Wn[1].cy)} : ${Mo(Qt.upper+Wn[2].cy)}, near = floor((p.x - x0) / dx + 0.5), sum = 0.0;
  for (int k = -1; k <= 1; k++) {
    float i = near + float(k);
    float is = step(-0.5, i) * step(i, count - 0.5), z = uPortZ[first + int(clamp(i, 0.0, count - 1.0))];
    vec3 l = vec3(x0 + i * dx, p.y - up + cy, z) - p, m = vec3(l.xy, -z - p.z); // starboard, larboard
    float a = dot(l, l), b = dot(m, m); l *= inversesqrt(a); m *= inversesqrt(b);
    sum += is * w * h * (max(0.0, dot(n, l) * 0.85 + 0.15) * max(0.0, l.z) / (3.1416 * a + w * h) + max(0.0, dot(n, m) * 0.85 + 0.15) * max(0.0, -m.z) / (3.1416 * b + w * h));
  }
  return uPortSky * uPortOpen[d] * sum;
}`,Hw=`
{ // back along the line of sight to where it came in through the cut
  vec3 eye = (uShipInv * vec4(cameraPosition, 1.0)).xyz, d = isOrthographic ? -mat3(uShipInv) * vec3(viewMatrix[0].z, viewMatrix[1].z, viewMatrix[2].z) * 200.0 : vCutPos - eye;
  float tz = (vCutPos.z * uCutSide - uCutZ) / (d.z * uCutSide), ty = 0.0; vec3 q = vCutPos;
  for (int i = 0; i < 3; i++) { float e = (q.x - 2.0) / 28.0; ty += (q.y - uCutY - 0.85 * e * e) / (d.y - 0.0607 * e * d.x); q = vCutPos - ty * d; }
  if (d.z * uCutSide >= 0.0 || tz < 0.0 || tz > 1.0) tz = 9.0;
  if (d.y >= 0.0 || ty < 0.0 || ty > 1.0) ty = 9.0;
  if (min(ty, tz) > 1.0) discard;
  level = ty < tz; sawnBack = min(ty, tz); sawnAt = vCutPos - min(ty, tz) * d; sawnTo = level ? vec3(0.0, 1.0, 0.0) : vec3(0.0, 0.0, uCutSide);
}`,Bu=class{constructor(t,e,i){this.ship=t,this.sun=e,this.rooms=i,this.uniforms={uShipInv:{value:new lt},uCutY:{value:1e5},uCutZ:{value:1e5},uCutSide:{value:1}},this.uniforms.uBelow={value:1},this.uniforms.uPortSky={value:new ft},this.uniforms.uPortOpen={value:new T},this.uniforms.uWet={value:0},this.rigCutZ={value:1e5},this.shellCutY={value:1e5},this.headCutY={value:1e5},this.level="all",this.cutZ=1e5,this.xray=!1,this.box=null,this.applied=new WeakSet,this.sections=[],this.section(),this.applyAll()}applyAll(){let t=[this.ship.rig.group,...Object.values(this.ship.flags).map(s=>s.mesh)],e=s=>{if(s.userData.side)return!1;for(let r=s;r;r=r.parent)if(t.includes(r))return!0;return!1},i=s=>this.ship.body.traverse(r=>{if(!(!r.material||e(r)!==s)){for(let o of Array.isArray(r.material)?r.material:[r.material])this.inject(o,s,!!r.userData.shell);r.castShadow&&(r.customDepthMaterial=this.depth(s,!!r.userData.shell,!!r.material.userData?.people))}});i(!1),i(!0)}section(){let t={},e=this.ship,i=Object.values(e.rig.masts).map(l=>l.group.children[0]),s=e.body.getObjectByName("hull");this.side=new Mn(new Float32Array(wo*4),wo,1,Ii,Hi);let r=(l,c)=>{for(let u=l;u;u=u.parent)if(u===c)return!0;return!1},o=(l,c)=>{let u=!!l.userData.shell,d=!!l.material.userData?.hang,p=`${u}|${c}|${d}`,m=t[p]??=Vw(c,this.side,d),g=l.isInstancedMesh?new Qe(l.geometry,m,0):new Bt(l.geometry,m);l.isInstancedMesh&&(g.instanceMatrix=l.instanceMatrix,g.count=l.count,g.frustumCulled=l.frustumCulled,g.boundingSphere=l.boundingSphere),g.name=`${l.name}-section`,g.userData={shell:u,section:!0},g.visible=!1,g.receiveShadow=!1,this.sections.push(g),l.add(g)},a=[];e.body.traverse(l=>{l.isMesh&&a.push(l)});for(let l of a)if(i.includes(l))o(l,"timber");else{if(r(l,e.rig.group))continue;r(l,s)||r(l,e.interior)?/glass$/.test(l.name)||o(l,l.name==="ballast"?"stone":/^(planking|innerPlanking|bulwark|hull_ports|stern)$/.test(l.name)?"wall":/^(hull_(keel|head|hammocks|nettings)|figurehead|\w+_(carving|lining|room)|stove_flue)$/.test(l.name)?"prop":"timber"):(l.geometry.userData.closed||/_moving(_part)?$/.test(l.name))&&o(l,"prop")}}depth(t,e,i){let s=(t?"R":"")+(e?"S":"")+(i?"P":"");return this.depths||={},this.depths[s]||(this.depths[s]=new $r,Object.assign(this.depths[s].userData,{people:i,depth:!0}),this.inject(this.depths[s],t,e)),this.depths[s]}inject(t,e=!1,i=!1){if(this.applied.has(t))return;this.applied.add(t);let s=!!t.userData.people,r=!!t.userData.depth,o=!r&&!e&&!!t.isMeshStandardMaterial,a=e&&t.side===We;e&&!r&&(t.alphaToCoverage=!0);let l=this.uniforms,c=t.onBeforeCompile,u=t.customProgramCacheKey?t.customProgramCacheKey():"";t.onBeforeCompile=(d,p)=>{c&&c.call(t,d,p),d.uniforms.uShipInv=l.uShipInv,Object.assign(d.uniforms,Rn,{uRoomEye:r?zf:xo}),d.uniforms.uCutY=i?this.shellCutY:s?this.headCutY:l.uCutY,d.uniforms.uCutZ=e?this.rigCutZ:l.uCutZ,d.uniforms.uCutSide=l.uCutSide,d.uniforms.uBelow=l.uBelow,d.uniforms.uWet=l.uWet,r||Object.assign(d.uniforms,{uPortSky:l.uPortSky,uPortOpen:l.uPortOpen,uPortZ:{value:Qg}}),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uShipInv;
varying vec3 vCutPos;`+(s?`
varying vec3 vMan;`:"")+(o?Bw:"")).replace("#include <project_vertex>",`#include <project_vertex>
vec4 cutP = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
cutP = instanceMatrix * cutP;
#endif
vCutPos = (uShipInv * modelMatrix * cutP).xyz;
${s?`// A man is not sawn through: he is there or he is not, by where he stands (or hangs in his hammock).
cutP = vec4(0.0, position.y < -0.01 ? -0.4 : 0.9, 0.0, 1.0);
#ifdef USE_INSTANCING
cutP = instanceMatrix * cutP;
#endif
vMan = (uShipInv * modelMatrix * cutP).xyz;`:""}
${o?"vPortLight = uBelow < 0.98 ? (1.0 - uBelow) * portLight(vCutPos, mat3(uShipInv) * inverseTransformDirection(transformedNormal, viewMatrix)) : vec3(0.0);":""}`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
uniform float uCutY, uCutZ, uCutSide, uBelow, uWet;
varying vec3 vCutPos;`+(s?`
varying vec3 vMan;`:"")+Kh+(o?`
varying vec3 vPortLight;`:"")).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
{ vec3 at = ${s?"vMan":"vCutPos"}; float cutSheer = 0.85 * pow((at.x - 2.0) / 28.0, 2.0);
  if (at.y > uCutY + cutSheer || at.z * uCutSide > uCutZ) discard; }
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
  ${o?"reflectedLight.indirectDiffuse += vPortLight * BRDF_Lambert(material.diffuseColor);":""} }`)},t.customProgramCacheKey=()=>`${u}|cut${e?"R":""}${a?"C":""}${i?"S":""}${s?"P":""}`,t.needsUpdate=!0}get active(){return this.level!=="all"||this.cutZ<50||!!this.box}get opened(){return Rn.uRoomK.value}openBox(t){t?.level!==this.box?.level&&(this.culled=null),this.box=t}look(t,e,i){let s=Rn,r=this.box,o=1-Math.exp(-i*7),a=s.uRoomK.value;if(r){let d=a<.02?1:o;s.uRoomLo.value.lerp(r.lo,d),s.uRoomHi.value.lerp(r.hi,d),s.uRoomDeck.value.lerp(r.deck,d),s.uRoomSide.value.lerp(r.side,d),s.uRoomLit.value+=(r.lit-s.uRoomLit.value)*d}if(s.uRoomK.value=r?Math.min(1,a+(1.001-a)*o):a<.02?0:a*(1-o),!s.uRoomK.value)return;let l=this.uniforms.uShipInv.value,c=s.uRoomDeck.value,u=new T;t.updateMatrixWorld(),t.isPerspectiveCamera?(u.setFromMatrixPosition(t.matrixWorld).applyMatrix4(l),xo.value.set(u.x,u.y-c.x-c.y*u.x,u.z,1)):(u.setFromMatrixColumn(t.matrixWorld,2).transformDirection(l),xo.value.set(u.x,u.y-c.y*u.x,u.z,0)),u.copy(e).transformDirection(l),zf.value.set(u.x,u.y-c.y*u.x,u.z,0)}setLevel(t){this.level=t;let e=dp[t]??Ow[t];this.uniforms.uCutY.value=Number.isFinite(e)?e:1e5,this.shellCutY.value=Math.max(this.uniforms.uCutY.value,.6),this.headCutY.value=this.uniforms.uCutY.value+.62,this.refresh()}setCut(t){this.cutZ=t<=.001?1e5:9-t*8.97,this.uniforms.uCutZ.value=this.cutZ,this.uniforms.uCutSide.value=1,this.refresh()}setCutPlane(t,e){this.cutZ=t,this.uniforms.uCutZ.value=t,this.uniforms.uCutSide.value=e,this.refresh()}setXray(t){this.xray=t,this.ship.body.traverse(e=>{if(!e.isMesh||!e.userData.shell||e.userData.section)return;let i=e.material;e.userData.solid||(e.userData.solid={transparent:i.transparent,opacity:i.opacity,depthWrite:i.depthWrite});let s=e.userData.solid;i.transparent=t?!0:s.transparent,i.opacity=t?.14:s.opacity,i.depthWrite=t?!1:s.depthWrite,i.needsUpdate=!0}),this.refresh()}refresh(){this.ship.cutOpen=this.level!=="all"||this.cutZ<50;for(let t of this.ship.fittings.stowed)t.visible=!["middle","lower","orlop","hold"].includes(this.level);this.ship.chimneyShown=["all","poop"].includes(this.level)&&this.cutZ>50;for(let t of this.sections)t.visible=this.ship.cutOpen&&!this.xray;if(this.shellCutY.value<100){let t=this.side.image.data,e=i=>this.shellCutY.value+De(i);for(let i=0;i<wo;i++){let s=-31+62*i/(wo-1),r=mt(s,e(s)),o=(mt(s+.05,e(s))-mt(s-.05,e(s)))*10;t[i*4]=r,t[i*4+1]=r-ci*Math.hypot(1,o)}this.side.needsUpdate=!0}this.culled=null}shown(t,e){let i=Si.indexOf(t);if(this.box){let r=Si.indexOf(this.box.level);if(i===r||i===r-1)return!0}if(this.level==="all")return this.cutZ<50||this.xray||e?!0:i>=3||i===2&&this.ship.portsOpen>.02;let s=Si.indexOf({quarterdeck:"qd"}[this.level]??this.level);return i<=s&&(i>=s-1||this.cutZ<50)}update(t){this.uniforms.uShipInv.value.copy(this.ship.body.matrixWorld).invert();let e=this.ship.body.worldToLocal(t.position.clone()),i=this.level==="all"&&e.x>-29&&e.x<29&&e.y<Math.min(Ee(e.x),ut("qd",e.x)+1.4)&&Math.abs(e.z)<mt(e.x,e.y);this.inboard=i,this.eye=e;let s=`${this.box?.level}|${this.level}|${this.cutZ<50}|${this.xray}|${i}|${this.ship.portsOpen>.02}`;if(s===this.culled)return;this.culled=s;let r=this.ship;for(let o of Si){let a=this.shown(o,i);for(let l of[r.interior.userData.levels[o],r.stock.levels[o],this.rooms.levels[o],r.fittings.levels[o]])l&&(l.visible=a)}for(let{mesh:o,list:a,tampions:l}of[...r.guns.barrels,...r.guns.carriages])for(let c of[o,l])c&&(c.visible=this.shown(a[0].tier.deck,i)||this.level==="all"&&this.ship.cur.runOut>.02)}},wo=512;function Vw(n,t,e=!1){let i=new Se({side:ti,roughness:.85,vertexColors:n==="prop"}),s=n==="wall",r=s||n==="stone",o=n==="stone",a=n==="prop";return i.onBeforeCompile=l=>{l.uniforms.uDetail=Vn,l.uniforms.uSide={value:t},e&&(l.uniforms.uSway=ir.uSway,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
uniform vec2 uSway;`).replace("#include <begin_vertex>",`#include <begin_vertex>
${Lf}`)),r&&(l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
flat varying vec2 vLens;`).replace("#include <project_vertex>",`#include <project_vertex>
vLens = vec2(projectionMatrix[2][2], projectionMatrix[3][2]);`)),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
uniform mat4 uShipInv; uniform sampler2D uSide; vec3 sawnAt, sawnTo; bool level; float sawnBack;${r?` flat varying vec2 vLens;
void atCut() { float z = isOrthographic ? -vViewPosition.z + 200.0 * sawnBack : -vViewPosition.z * (1.0 - sawnBack); gl_FragDepth = clamp((isOrthographic ? vLens.x * z + vLens.y : -(vLens.x * z + vLens.y) / z) * 0.5 + 0.5, 0.0, 1.0); }`:""}
${as}`).replace("#include <map_fragment>",`${Hw}
${s?`gl_FragDepth = gl_FragCoord.z;
if (level) { // mouldings and racks let into the side must not show through its sawn top: give that its true depth
  float i = (sawnAt.x + 31.0) / 62.0 * ${(wo-1).toFixed(1)}; vec2 w = mix(texelFetch(uSide, ivec2(int(i), 0), 0).xy, texelFetch(uSide, ivec2(int(i) + 1, 0), 0).xy, fract(i));
  if (i > 0.0 && i < ${(wo-1).toFixed(1)} && abs(sawnAt.z) < w.x && abs(sawnAt.z) > w.y) atCut();
}`:o?`gl_FragDepth = gl_FragCoord.z; if (sawnAt.y < ${(Di+.03).toFixed(2)}) atCut(); // it lies in the hold's lining, which must not show before it`:""}
{ vec2 m = level ? sawnAt.xz : sawnAt.xy; float tone = hash1(vec2(floor(sawnAt.x / 0.55), 3.0));
  vec4 g = fine(${o?6:0}, ${o?"m":"m * vec2(1.0, 1.6) + tone * 5.0"}); float saw = 0.5 + 0.5 * sin((m.x + m.y * 0.35) * 190.0), near = smoothstep(0.02, 0.004, length(fwidth(m)));
  diffuseColor.rgb = ${o?"vec3(0.20, 0.19, 0.17) * (0.35 + 1.3 * g.z)":a?"vec3(0.75 + 0.5 * g.z) * (1.0 - 0.10 * saw * near)":"vec3(0.47, 0.30, 0.145) * (0.80 + 0.34 * tone) * (0.62 + 0.76 * g.z) * (1.0 - 0.10 * saw * near)"}; }`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize((viewMatrix * vec4(transpose(mat3(uShipInv)) * sawnTo, 0.0)).xyz);`)},i.customProgramCacheKey=()=>`sawn-${n}${e?"-hang":""}`,i}var Hu=class extends fe{constructor(t=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=t,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new ot(.5,.5),this.rotation2D=0,this.addEventListener("removed",function(){this.traverse(function(e){e.element&&e.element instanceof e.element.ownerDocument.defaultView.Element&&e.element.parentNode!==null&&e.element.remove()})})}copy(t,e){return super.copy(t,e),this.element=t.element.cloneNode(!0),this.center=t.center,this.rotation2D=t.rotation2D,this}},So=new T,tx=new lt,ex=new lt,ix=new T,nx=new T,Vu=class{constructor(t={}){let e=this,i,s,r,o,a={objects:new WeakMap},l=t.element!==void 0?t.element:document.createElement("div");l.style.overflow="hidden",this.domElement=l,this.sortObjects=!0,this.getSize=function(){return{width:i,height:s}},this.render=function(g,v){g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),v.parent===null&&v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),tx.copy(v.matrixWorldInverse),ex.multiplyMatrices(v.projectionMatrix,tx),u(g,g,v),this.sortObjects&&m(g)},this.setSize=function(g,v){i=g,s=v,r=i/2,o=s/2,l.style.width=g+"px",l.style.height=v+"px"};function c(g){g.isCSS2DObject&&(g.element.style.display="none");for(let v=0,f=g.children.length;v<f;v++)c(g.children[v])}function u(g,v,f){if(g.visible===!1){c(g);return}if(g.isCSS2DObject){So.setFromMatrixPosition(g.matrixWorld),So.applyMatrix4(ex);let h=So.z>=-1&&So.z<=1&&g.layers.test(f.layers)===!0,x=g.element;if(x.style.display=h===!0?"":"none",h===!0){g.onBeforeRender(e,v,f);let y=100*g.center.x,b=100*g.center.y;x.style.transformOrigin=`${y}% ${b}%`;let w=-g.rotation2D,S=So.x*r+r,M=-So.y*o+o;x.style.transform=`translate(${-y}%, ${-b}%) translate(${S}px, ${M}px) rotate(${w}rad)`,x.parentNode!==l&&l.appendChild(x),g.onAfterRender(e,v,f)}let _={distanceToCameraSquared:d(f,g)};a.objects.set(g,_)}for(let h=0,x=g.children.length;h<x;h++)u(g.children[h],v,f)}function d(g,v){return ix.setFromMatrixPosition(g.matrixWorld),nx.setFromMatrixPosition(v.matrixWorld),ix.distanceToSquared(nx)}function p(g){let v=[];return g.traverseVisible(function(f){f.isCSS2DObject&&v.push(f)}),v}function m(g){let v=p(g).sort(function(h,x){if(h.renderOrder!==x.renderOrder)return x.renderOrder-h.renderOrder;let _=a.objects.get(h).distanceToCameraSquared,y=a.objects.get(x).distanceToCameraSquared;return _-y}),f=v.length;for(let h=0,x=v.length;h<x;h++)v[h].element.style.zIndex=f-h}}};var Gu=class{constructor(t,e,i){this.group=new qt,this.group.name="rooms",t.add(this.group),this.levels={},this.clearable=[];for(let s of["hold","orlop","lower","middle","upper","qd"]){let r=Fe(`walls_${s}`);r.name="bulkheads";let o=new qt;o.add(r),this.levels[s]=o,this.group.add(o),s!=="orlop"&&s!=="hold"&&this.clearable.push(r)}this.renderer=new Vu,this.renderer.domElement.className="labels",e.appendChild(this.renderer.domElement),this.labels=[];for(let s of en){let r=document.createElement("div");r.className="room-label",r.textContent=s.name,r.onclick=c=>{c.stopPropagation(),i(s)};let o=new Hu(r),a=s.lx??(s.x0+s.x1)/2,l=s.lz??(s.z0+s.z1)/2;o.position.set(a,ut(s.deck,a)+(s.ly??1.1),l),o.userData.room=s,this.group.add(o),this.labels.push(o)}this.level="all",this.enabled=!0,this.refresh()}setLevel(t){this.level=t,this.refresh()}setHere(t){if(t!==this.here){this.here=t;for(let e of this.labels)e.element.classList.toggle("far",!!t&&e.userData.room.name!==t)}}setCleared(t){for(let e of this.clearable)e.visible=!t}setEnabled(t){this.enabled=t,this.refresh()}refresh(){for(let t of this.labels){let e=t.userData.room;t.visible=this.enabled&&this.level!=="all"&&Uh[e.deck]===this.level}}render(t,e,i,s){this.renderer.setSize(i,s),this.renderer.render(t,e);let r=new T().setFromMatrixPosition(e.matrixWorld),o=new T,a=[],l=this.labels.filter(c=>c.visible).map(c=>{c.getWorldPosition(o);let u=c.userData.room.name===this.here?-1:o.distanceTo(r);return o.project(e),c.userData.w||=c.element.offsetWidth,{l:c,d:u,x:(o.x+1)*i/2,y:(1-o.y)*s/2,w:c.userData.w}}).sort((c,u)=>c.d-u.d);for(let c of l){let u=a.some(d=>Math.abs(c.x-d.x)<(c.w+d.w)/2+4&&Math.abs(c.y-d.y)<24);u||a.push(c),c.l.element.style.visibility=u?"hidden":""}}};var Wu={x:pe-.45,z:.98},sx={x:Vi+.8,z:0},Gw=["One bell","Two bells","Three bells","Four bells","Five bells","Six bells","Seven bells","Eight bells"],Ww=["half an hour","an hour","an hour and a half","two hours","two and a half hours","three hours","three and a half hours"],ll=[{ask:"Sponge her out",doing:"Sponging: no spark may be left to meet the next charge",secs:5},{ask:"Ram home the cartridge",doing:"Ramming home the cartridge",secs:5},{ask:"Load shot and wad",doing:"Shot, then a wad to hold it as she rolls",secs:6},{ask:"Prime, and run her out",doing:"Priming",secs:3}],qw=2.6,qu=class{constructor(t,e,i){this.ship=t,this.sailor=e,this.onWind=i,this.bells=0,this.mode=null,this.gun=null,this.note="",this.noteFor=0,this.offer=null;let s=this.el=document.createElement("div");s.id="task",s.innerHTML='<div class="note" role="status"></div><button class="do"></button>',document.body.append(s),this.noteEl=s.firstChild,this.button=s.lastChild,this.button.onclick=()=>{this.button.blur(),this.act()}}say(t,e=6){this.note=t,this.noteFor=e}act(){this.offer&&!this.offer.off&&this.offer.act()}gunHere(){let t=this.sailor,e=null,i=1.9;for(let s of this.ship.guns.ports){if(s.tier.deck!==t.level)continue;let r=s.tier.len+.6-this.ship.guns.out(s),o=Math.hypot(s.basis.p.x-s.out.x*r-t.x,s.basis.p.z-s.out.z*r-t.z);o<i&&(i=o,e=s)}return e}inRecoil(t){let e=this.sailor;return rr({cx:e.x,cz:e.z,hx:.3,hz:.3,c:1,s:0,y0:0,y1:1.7},Ka({...t,x:t.basis.p.x},t.side,0),0)}leave(){if(this.gun){let t=this.gun.p;t.served&&t.firedAt!=null&&(t.readyIn=Math.max(t.crewIn,this.ship.time-t.firedAt+20)),t.served=!1}this.gun=null,this.mode=null,this.offer=null,this.ship.helm=0,this.sailor.pose=null,this.noteFor=0,this.el.style.display="none"}update(t,e,i){let{ship:s,sailor:r}=this;this.offer=null;let o=!1;r.climb?(this.gun||this.mode)&&this.leave():this.mode==="helm"?o=this.helm(t,e):this.gun?o=this.drill(t,i):this.look(),this.noteFor-=t;let a=this.noteFor>0?this.note:"";this.noteEl.textContent!==a&&(this.noteEl.textContent=a);let l=this.offer?.text??"";return this.button.dataset.t!==l&&(this.button.dataset.t=l,this.button.textContent=l),this.button.disabled=!!this.offer?.off,this.button.style.display=l?"":"none",this.el.style.display=a||l?"flex":"none",o}look(){let{ship:t,sailor:e}=this;if(e.level==="qd"&&Math.hypot(e.x-Wu.x,e.z-Wu.z)<1.1){this.offer=t.cur.anchor>.5?{text:"At anchor: nothing to steer",off:!0}:{text:"Take the wheel",act:()=>{this.mode="helm",e.target=null}};return}if(e.level==="qd"&&Math.hypot(e.x-sx.x,e.z-sx.z)<1.5){this.offer={text:"Strike the bell",off:t.fittings.ringing>0,act:()=>this.strike()};return}if(t.cur.runOut<.98)return;let i=this.gunHere();if(!(!i||i.run<.98||i.fireAt>=0)){if(i.firedAt!=null){i.recoil===1&&!i.served&&(this.offer={text:"Lend a hand at this gun",act:()=>this.serve(i)});return}this.offer=this.inRecoil(i)?{text:"Stand clear of the recoil to fire",off:!0}:{text:"Fire this gun",act:()=>{i.fireAt=t.time,this.serve(i)}}}}strike(){let t=this.bells=this.bells%8+1;this.ship.fittings.ring(t),this.say(t===8?"Eight bells: the watch is over, and the next one comes on deck.":`${Gw[t-1]}: ${Ww[t-1]} into the watch.`,7)}helm(t,e){let{ship:i,sailor:s}=this;if(i.cur.anchor>.5)return this.leave(),!1;s.x=Wu.x,s.z=Wu.z,s.heading=0,s.pose="helm",i.helm+=(e-i.helm)*Math.min(1,t*2.5);let r=re.clamp((i.W?.speed??0)/3.5,.3,1);if(Math.abs(i.helm)>.01){let l=(i.windTarget.dir-i.helm*qw*r*t+540)%360-180;this.onWind(l,i.windTarget.str)}let o=i.report(),a=i.windTarget.dir<0?"port":"starboard";return this.say(`${((i.W?.speed??0)/.5144).toFixed(1)} knots, wind ${Math.round(Math.abs(i.windTarget.dir))}\xB0 off the ${a} bow. ${o?.hint||"Left and right turn her."}`,.5),this.offer={text:"Let go the wheel",act:()=>this.leave()},!0}serve(t){this.gun={p:t,step:0,left:0},this.sailor.target=null}drill(t,e){let{ship:i,sailor:s}=this,r=this.gun,o=r.p,a=Math.hypot(o.basis.p.x-s.x,o.basis.p.z-s.z);if(i.cur.runOut<.9||o.tier.deck!==s.level||a>o.tier.len+4)return this.leave(),!1;if(o.fireAt>=0)return!1;if(o.firedAt==null)return this.leave(),!1;if(o.served||(o.served=!0,o.crewIn=o.readyIn,o.readyIn=1/0),r.left>0){if(e)return r.left=0,s.pose=null,!1;if(r.left-=t,s.pose="work",s.heading=Math.atan2(-(o.basis.p.z-s.z),o.basis.p.x-s.x),this.say(`${ll[r.step].doing}\u2026`,.5),r.left>0)return!0;if(s.pose=null,++r.step===ll.length)return o.readyIn=i.time-o.firedAt,o.served=!1,this.leave(),this.say(`Loaded in ${Math.round(o.readyIn)} seconds, and running out. (The real work took a good crew about ninety.)`,7),!1}return o.recoil===1&&(this.offer={text:`${ll[r.step].ask} (${r.step+1} of ${ll.length})`,act:()=>{r.left=ll[r.step].secs,s.target=null}}),!1}};var rx={hold:"hold",orlop:"orlop",lower:"lower",middle:"middle",upper:"upper",qd:"quarterdeck",poop:"poop"},fp=re.degToRad(40),Xu=class{constructor({ship:t,cut:e,rooms:i,renderer:s,ui:r,onWind:o}){this.ship=t,this.cut=e,this.rooms=i,this.renderer=s,this.ui=r,this.sailor=new pu(t.body,t.walkMap),this.tasks=new qu(t,this.sailor,o),this.above=this.camera=new hn(-1,1,1,-1,1,2e3),this.own=new ui(62,1,.1,9e3),this.eyes=!1,this.gaze={h:0,p:0},this.lens=this.lensNow=62;let a=this.see=document.createElement("button");a.id="eyes",a.onclick=()=>{a.blur(),this.setEyes(!this.eyes)};let l=document.createElement("div");l.id="glass",document.body.append(a,l),this.zoom=9,this.theta=re.degToRad(135),this.thetaTarget=this.theta,this.focus=new T,this.keys=new Set,this.active=!1,this.whole=!0,this.level=null,this.ray=new ba,window.addEventListener("keydown",y=>{this.active&&(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(y.code)&&y.preventDefault(),y.code==="KeyF"&&!y.repeat&&this.tasks.act(),y.code==="KeyV"&&!y.repeat&&this.setEyes(!this.eyes),y.code==="KeyQ"&&!this.eyes&&(this.thetaTarget-=Math.PI/2),y.code==="KeyE"&&!this.eyes&&(this.thetaTarget+=Math.PI/2),this.keys.add(y.code))}),window.addEventListener("keyup",y=>this.keys.delete(y.code)),window.addEventListener("blur",()=>this.keys.clear());let c=s.domElement;c.addEventListener("wheel",y=>{this.active&&(y.preventDefault(),this.eyes?this.lens*=y.deltaY>0?1.15:1/1.15:this.zoom=re.clamp(this.zoom*(y.deltaY>0?1.12:1/1.12),1.4,40))},{passive:!1}),this.stick={x:0,y:0};let u=document.createElement("div");u.id="stick",u.innerHTML='<div class="nub"></div>';let d=document.createElement("div");d.id="turn",d.innerHTML='<button data-d="-1">&#10226;</button><button data-d="1">&#10227;</button>',document.body.append(u,d),this.touchUI=[u,d];let p=u.firstChild,m=null,g=y=>{let b=u.getBoundingClientRect(),w=(y.clientX-(b.left+b.width/2))/(b.width/2),S=(y.clientY-(b.top+b.height/2))/(b.height/2),M=Math.hypot(w,S);M>1&&(w/=M,S/=M),this.stick={x:w,y:S},p.style.transform=`translate(${w*38}px, ${S*38}px)`};u.addEventListener("pointerdown",y=>{m=y.pointerId,u.setPointerCapture(m),g(y)}),u.addEventListener("pointermove",y=>{y.pointerId===m&&g(y)});let v=()=>{m=null,this.stick={x:0,y:0},p.style.transform=""};u.addEventListener("pointerup",v),u.addEventListener("pointercancel",v),d.querySelectorAll("button").forEach(y=>{y.onclick=()=>{this.eyes?this.gaze.h-=+y.dataset.d*Math.PI/4:this.thetaTarget+=+y.dataset.d*Math.PI/2}});let f=new Map,h=null;c.addEventListener("pointerdown",y=>{if(!(!this.active||y.pointerType!=="touch")&&(f.set(y.pointerId,{x:y.clientX,y:y.clientY}),f.size===2)){let[b,w]=[...f.values()];h={d:Math.hypot(b.x-w.x,b.y-w.y),zoom:this.zoom,lens:this.lens}}}),c.addEventListener("pointermove",y=>{if(f.has(y.pointerId)&&(f.set(y.pointerId,{x:y.clientX,y:y.clientY}),h&&f.size===2)){let[b,w]=[...f.values()],S=h.d/Math.max(10,Math.hypot(b.x-w.x,b.y-w.y));this.eyes?this.lens=h.lens*S:this.zoom=re.clamp(h.zoom*S,1.4,40)}});let x=y=>{f.delete(y.pointerId),f.size<2&&(h=null)};c.addEventListener("pointerup",x),c.addEventListener("pointercancel",x);let _=null;c.addEventListener("pointerdown",y=>{this.active&&(_={x:y.clientX,y:y.clientY,lx:y.clientX,ly:y.clientY,id:y.pointerId})}),window.addEventListener("pointermove",y=>{if(!this.active||!this.eyes||!_||y.pointerId!==_.id||h)return;let b=.0045*this.lensNow/62;this.gaze.h+=(y.clientX-_.lx)*b,this.gaze.p=re.clamp(this.gaze.p+(y.clientY-_.ly)*b,-1.2,1.35),_.lx=y.clientX,_.ly=y.clientY}),c.addEventListener("pointerup",y=>{!this.active||!_||(Math.hypot(y.clientX-_.x,y.clientY-_.y)<6&&!h&&!this.eyes&&this.clickTo(y.clientX,y.clientY),_=null)})}setEyes(t){t===this.eyes||!this.active||(this.eyes=t,this.level=null,this.sailor.figure.visible=!t,this.sailor.target=null,this.lens=this.lensNow=62,t?(this.gaze.h=this.sailor.figure.rotation.y,this.gaze.p=0):(this.ship.stock.setWhole(null),this.snap=!0),this.camera=t?this.own:this.above,document.body.classList.toggle("own-eyes",t),document.body.classList.remove("spyglass"),this.label())}label(){this.see.textContent=(this.eyes?"Look from above":"Through his eyes")+(matchMedia("(pointer: coarse)").matches?"":" (V)")}enter(){this.active=!0,this.label(),document.body.classList.add("sailor-mode"),this.saved={level:this.cut.level,cutZ:this.cut.cutZ,box:this.cut.box},this.cut.setCut(0),this.sailor.setActive(!0,this.ship),this.level=null,this.snap=!0}exit(){this.setEyes(!1),this.tasks.leave(),this.keys.clear(),this.active=!1,document.body.classList.remove("sailor-mode"),this.sailor.setActive(!1,this.ship),this.cut.setCutPlane(this.saved?.cutZ??1e5,1),this.cut.setLevel(this.saved?.level??"all"),this.rooms.setLevel(this.saved?.box?.level?rx[this.saved.box.level]:this.saved?.level??"all"),this.rooms.setHere(null),this.cut.openBox(this.saved?.box??null),this.ship.stock.setWhole(this.saved?.box?.level??null),this.ui?.setLevel(this.saved?.level??"all")}setWhole(t){this.whole=t,this.level=null}goTo(t){let e=this.sailor;this.tasks.leave(),Object.assign(e,{level:t.deck,x:(t.x0+t.x1)/2,z:(t.z0+t.z1)/2,climb:null,target:null,lastPortal:null}),e.map.free(e.level,e.x,e.z)||e.respawn()}opening(){let t=this.sailor,i=this.ship.isCleared&&t.level!=="orlop"&&t.level!=="hold"?null:en.find(r=>(r.walls||r.out)&&r.deck===t.level&&t.x>r.x0&&t.x<r.x1&&t.z>r.z0&&t.z<r.z1);if(this.rooms.setHere(i?.name??null),i)return Jh(i);let s=jh(t.level,t.x-6,t.x+6,-9,9);return(t.level==="poop"||t.level==="qd"&&t.x>pe)&&(s.lit=0),s}look(t){this.cut.openBox(null),this.level!=="own"&&(this.level="own",this.cut.cutZ<50&&this.cut.setCutPlane(1e5,1),this.cut.setLevel("all"),this.rooms.setLevel("all"),this.ui?.setLevel("all")),this.ship.stock.setWhole(this.sailor.level);let e=this.gaze,i=this.keys,s=this.sailor.level==="qd"||this.sailor.level==="poop";e.h+=((i.has("KeyQ")?1:0)-(i.has("KeyE")?1:0))*t*1.6,this.lens=re.clamp(this.lens,s?5:35,75),this.lensNow+=(this.lens-this.lensNow)*Math.min(1,t*10),document.body.classList.toggle("spyglass",this.lensNow<22);let r=this.own,o=this.sailor.figure.position.clone();o.y+=1.58;let a=new T(Math.cos(e.h)*Math.cos(e.p),Math.sin(e.p),-Math.sin(e.h)*Math.cos(e.p)).add(o);this.ship.body.localToWorld(o),this.ship.body.localToWorld(a),r.position.copy(o),r.lookAt(a),r.fov=this.lensNow,r.aspect=window.innerWidth/window.innerHeight,r.updateProjectionMatrix(),r.updateMatrixWorld()}clickTo(t,e){let i=new ot(t/window.innerWidth*2-1,-(e/window.innerHeight)*2+1);this.ray.setFromCamera(i,this.camera);let s=new lt().copy(this.ship.body.matrixWorld).invert(),r=this.ray.ray.origin.clone().applyMatrix4(s),o=this.ray.ray.direction.clone().transformDirection(s),a=this.sailor.floorY();if(Math.abs(o.y)<1e-4)return;let l=(a-r.y)/o.y;l<0||this.sailor.walkTo(r.x+o.x*l,r.z+o.z*l)}update(t){let e=this.keys,i=(e.has("KeyW")||e.has("ArrowUp")?1:0)-(e.has("KeyS")||e.has("ArrowDown")?1:0),s=(e.has("KeyD")||e.has("ArrowRight")?1:0)-(e.has("KeyA")||e.has("ArrowLeft")?1:0),r=Math.cos(this.theta),o=Math.sin(this.theta),a=i||-this.stick.y,l=s||this.stick.x,c=this.gaze,u=Math.cos(c.h),d=Math.sin(c.h),p=this.eyes?{x:u*a+d*l,z:-d*a+u*l}:{x:-r*a+o*l,z:-o*a-r*l};if(this.tasks.update(t,re.clamp(l,-1,1),Math.hypot(a,l)>.1)&&(p={x:0,z:0}),this.sailor.update(t,p,e.has("ShiftLeft")||e.has("ShiftRight"),this.ship),this.eyes){this.look(t);return}let m=rx[this.sailor.level];if(m!==this.level&&(this.level=m,this.cut.setLevel(this.whole?"all":m),this.ship.stock.setWhole(this.whole?this.sailor.level:null),this.whole||(this.cut.openBox(null),this.rooms.setHere(null)),this.rooms.setLevel(m),this.ui?.setLevel(m)),this.whole)this.cut.cutZ<50&&this.cut.setCutPlane(1e5,1),this.cut.openBox(this.opening());else if(this.sailor.level==="hold"||this.sailor.level==="orlop"){let x=Math.sin(this.theta)>=0?1:-1;this.cut.setCutPlane(x*this.sailor.z+2.4,x)}else this.cut.cutZ<50&&this.cut.setCutPlane(1e5,1);this.theta+=(this.thetaTarget-this.theta)*Math.min(1,t*6);let g=this.sailor.figure.position.clone().add(new T(0,1,0));this.ship.body.localToWorld(g),this.snap?(this.focus.copy(g),this.snap=!1):this.focus.lerp(g,Math.min(1,t*6));let f=new T(Math.cos(this.theta)*Math.cos(fp),Math.sin(fp),Math.sin(this.theta)*Math.cos(fp)).multiplyScalar(160);this.camera.position.copy(this.focus).add(f),this.camera.lookAt(this.focus);let h=window.innerWidth/window.innerHeight;Object.assign(this.camera,{left:-this.zoom*h,right:this.zoom*h,top:this.zoom,bottom:-this.zoom}),this.camera.updateProjectionMatrix()}};var qn={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Yu=class extends zi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof de?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ai.clone(t.uniforms),this.material=new de({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new dn(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var cl=class extends zi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},$u=class extends zi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Zu=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new ot);this._width=i.width,this._height=i.height,e=new Re(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ge}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Yu(qn),this.copyPass.material.blending=ei,this.timer=new ya}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}cl!==void 0&&(o instanceof cl?i=!0:o instanceof $u&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ot);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ju=class extends zi{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ft}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var hl={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ot},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new lt},cameraProjectionMatrixInverse:{value:new lt},cameraWorldMatrix:{value:new lt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new T(-1,-1,-1)},sceneBoxMax:{value:new T(1,1,1)}},vertexShader:`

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
		}`},ul={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Ku={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function ox(n=5){let t=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),e=Xw(t),i=e.length,s=new Uint8Array(i*4);for(let o=0;o<i;++o){let a=e[o],l=2*Math.PI*a/i,c=new T(Math.cos(l),Math.sin(l),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new Mn(s,t,t);return r.wrapS=di,r.wrapT=di,r.needsUpdate=!0,r}function Xw(n){let t=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),e=t*t,i=Array(e).fill(0),s=Math.floor(t/2),r=t-1;for(let o=1;o<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),i[s*t+r]!==0){r-=2,s++;continue}else i[s*t+r]=o++;r++,s--}return i}var dl={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:pp(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ot},cameraProjectionMatrixInverse:{value:new lt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function pp(n,t,e){let i=Yw(n,t,e),s="vec3[SAMPLES](";for(let r=0;r<n;r++){let o=i[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<n-1?",":")"}`}return s}function Yw(n,t,e){let i=[];for(let s=0;s<n;s++){let r=2*Math.PI*t*s/n,o=Math.pow(s/(n-1),e);i.push(new T(Math.cos(r),Math.sin(r),o))}return i}var Ju=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let i,s,r,o=.5*(Math.sqrt(3)-1),a=(t+e)*o,l=Math.floor(t+a),c=Math.floor(e+a),u=(3-Math.sqrt(3))/6,d=(l+c)*u,p=l-d,m=c-d,g=t-p,v=e-m,f,h;g>v?(f=1,h=0):(f=0,h=1);let x=g-f+u,_=v-h+u,y=g-1+2*u,b=v-1+2*u,w=l&255,S=c&255,M=this.perm[w+this.perm[S]]%12,E=this.perm[w+f+this.perm[S+h]]%12,R=this.perm[w+1+this.perm[S+1]]%12,P=.5-g*g-v*v;P<0?i=0:(P*=P,i=P*P*this._dot(this.grad3[M],g,v));let L=.5-x*x-_*_;L<0?s=0:(L*=L,s=L*L*this._dot(this.grad3[E],x,_));let N=.5-y*y-b*b;return N<0?r=0:(N*=N,r=N*N*this._dot(this.grad3[R],y,b)),70*(i+s+r)}noise3d(t,e,i){let s,r,o,a,c=(t+e+i)*.3333333333333333,u=Math.floor(t+c),d=Math.floor(e+c),p=Math.floor(i+c),m=1/6,g=(u+d+p)*m,v=u-g,f=d-g,h=p-g,x=t-v,_=e-f,y=i-h,b,w,S,M,E,R;x>=_?_>=y?(b=1,w=0,S=0,M=1,E=1,R=0):x>=y?(b=1,w=0,S=0,M=1,E=0,R=1):(b=0,w=0,S=1,M=1,E=0,R=1):_<y?(b=0,w=0,S=1,M=0,E=1,R=1):x<y?(b=0,w=1,S=0,M=0,E=1,R=1):(b=0,w=1,S=0,M=1,E=1,R=0);let P=x-b+m,L=_-w+m,N=y-S+m,I=x-M+2*m,U=_-E+2*m,O=y-R+2*m,B=x-1+3*m,G=_-1+3*m,W=y-1+3*m,K=u&255,tt=d&255,J=p&255,it=this.perm[K+this.perm[tt+this.perm[J]]]%12,ct=this.perm[K+b+this.perm[tt+w+this.perm[J+S]]]%12,Et=this.perm[K+M+this.perm[tt+E+this.perm[J+R]]]%12,Lt=this.perm[K+1+this.perm[tt+1+this.perm[J+1]]]%12,Y=.6-x*x-_*_-y*y;Y<0?s=0:(Y*=Y,s=Y*Y*this._dot3(this.grad3[it],x,_,y));let Z=.6-P*P-L*L-N*N;Z<0?r=0:(Z*=Z,r=Z*Z*this._dot3(this.grad3[ct],P,L,N));let dt=.6-I*I-U*U-O*O;dt<0?o=0:(dt*=dt,o=dt*dt*this._dot3(this.grad3[Et],I,U,O));let Ut=.6-B*B-G*G-W*W;return Ut<0?a=0:(Ut*=Ut,a=Ut*Ut*this._dot3(this.grad3[Lt],B,G,W)),32*(s+r+o+a)}noise4d(t,e,i,s){let r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,u,d,p,m,g,v=(t+e+i+s)*l,f=Math.floor(t+v),h=Math.floor(e+v),x=Math.floor(i+v),_=Math.floor(s+v),y=(f+h+x+_)*c,b=f-y,w=h-y,S=x-y,M=_-y,E=t-b,R=e-w,P=i-S,L=s-M,N=E>R?32:0,I=E>P?16:0,U=R>P?8:0,O=E>L?4:0,B=R>L?2:0,G=P>L?1:0,W=N+I+U+O+B+G,K=o[W][0]>=3?1:0,tt=o[W][1]>=3?1:0,J=o[W][2]>=3?1:0,it=o[W][3]>=3?1:0,ct=o[W][0]>=2?1:0,Et=o[W][1]>=2?1:0,Lt=o[W][2]>=2?1:0,Y=o[W][3]>=2?1:0,Z=o[W][0]>=1?1:0,dt=o[W][1]>=1?1:0,Ut=o[W][2]>=1?1:0,_t=o[W][3]>=1?1:0,H=E-K+c,Mt=R-tt+c,gt=P-J+c,Ht=L-it+c,Xt=E-ct+2*c,Yt=R-Et+2*c,ue=P-Lt+2*c,ne=L-Y+2*c,ve=E-Z+3*c,_e=R-dt+3*c,Be=P-Ut+3*c,F=L-_t+3*c,ni=E-1+4*c,me=R-1+4*c,D=P-1+4*c,A=L-1+4*c,V=f&255,$=h&255,Q=x&255,ht=_&255,vt=a[V+a[$+a[Q+a[ht]]]]%32,et=a[V+K+a[$+tt+a[Q+J+a[ht+it]]]]%32,st=a[V+ct+a[$+Et+a[Q+Lt+a[ht+Y]]]]%32,yt=a[V+Z+a[$+dt+a[Q+Ut+a[ht+_t]]]]%32,Ft=a[V+1+a[$+1+a[Q+1+a[ht+1]]]]%32,xt=.6-E*E-R*R-P*P-L*L;xt<0?u=0:(xt*=xt,u=xt*xt*this._dot4(r[vt],E,R,P,L));let pt=.6-H*H-Mt*Mt-gt*gt-Ht*Ht;pt<0?d=0:(pt*=pt,d=pt*pt*this._dot4(r[et],H,Mt,gt,Ht));let It=.6-Xt*Xt-Yt*Yt-ue*ue-ne*ne;It<0?p=0:(It*=It,p=It*It*this._dot4(r[st],Xt,Yt,ue,ne));let Ot=.6-ve*ve-_e*_e-Be*Be-F*F;Ot<0?m=0:(Ot*=Ot,m=Ot*Ot*this._dot4(r[yt],ve,_e,Be,F));let jt=.6-ni*ni-me*me-D*D-A*A;return jt<0?g=0:(jt*=jt,g=jt*jt*this._dot4(r[Ft],ni,me,D,A)),27*(u+d+p+m+g)}_dot(t,e,i){return t[0]*e+t[1]*i}_dot3(t,e,i,s){return t[0]*e+t[1]*i+t[2]*s}_dot4(t,e,i,s,r){return t[0]*e+t[1]*i+t[2]*s+t[3]*r}};var Eo=class n extends zi{constructor(t,e,i=512,s=512,r,o,a){super(),this.width=i,this.height=s,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=ox(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Re(this.width,this.height,{type:Ge,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new de({defines:Object.assign({},hl.defines),uniforms:ai.clone(hl.uniforms),vertexShader:hl.vertexShader,fragmentShader:hl.fragmentShader,blending:ei,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new fa,this.normalMaterial.blending=ei,this.pdMaterial=new de({defines:Object.assign({},dl.defines),uniforms:ai.clone(dl.uniforms),vertexShader:dl.vertexShader,fragmentShader:dl.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new de({defines:Object.assign({},ul.defines),uniforms:ai.clone(ul.uniforms),vertexShader:ul.vertexShader,fragmentShader:ul.fragmentShader,blending:ei}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new de({uniforms:ai.clone(qn.uniforms),vertexShader:qn.vertexShader,fragmentShader:qn.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Ea,blendDst:Ks,blendEquation:un,blendSrcAlpha:Sa,blendDstAlpha:Ks,blendEquationAlpha:un}),this.blendMaterial=new de({uniforms:ai.clone(Ku.uniforms),vertexShader:Ku.vertexShader,fragmentShader:Ku.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Uc,blendSrc:Ea,blendDst:Ks,blendEquation:un,blendSrcAlpha:Sa,blendDstAlpha:Ks,blendEquationAlpha:un}),this._fsQuad=new dn(null),this._originalClearColor=new ft,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new Fn,this.depthTexture.format=On,this.depthTexture.type=Cs,this.normalRenderTarget=new Re(this.width,this.height,{minFilter:He,magFilter:He,type:Ge,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let i=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=pp(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,i){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case n.OUTPUT.Off:break;case n.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=ei,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=ei,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=ei,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=ei,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=ei,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,i,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_renderOverride(t,e,i,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(i){(i.isPoints||i.isLine||i.isLine2)&&i.visible&&(i.visible=!1,e.push(i))})}_restoreVisibility(){let t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){let e=new Ju,i=t*t*4,s=new Uint8Array(i);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let l=o,c=a;s[(o*t+a)*4]=(e.noise(l,c)*.5+.5)*255,s[(o*t+a)*4+1]=(e.noise(l+t,c)*.5+.5)*255,s[(o*t+a)*4+2]=(e.noise(l,c+t)*.5+.5)*255,s[(o*t+a)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}let r=new Mn(s,t,t,Ii,Pi);return r.wrapS=di,r.wrapT=di,r.needsUpdate=!0,r}};Eo.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var ax={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ft(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var To=class n extends zi{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new ot(t.x,t.y):new ot(256,256),this.clearColor=new ft(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Re(r,o,{type:Ge,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Re(r,o,{type:Ge,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let p=new Re(r,o,{type:Ge,depthBuffer:!1});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),o=Math.round(o/2)}let a=ax;this.highPassUniforms=ai.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new de({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ot(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ai.clone(qn.uniforms),this.blendMaterial=new de({uniforms:this.copyUniforms,vertexShader:qn.vertexShader,fragmentShader:qn.fragmentShader,premultipliedAlpha:!0,blending:js,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ft,this._oldClearAlpha=1,this._basic=new bn,this._fsQuad=new dn(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ot(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new de({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ot(.5,.5)},direction:{value:new ot(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new de({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};To.BlurDirectionX=new ot(1,0);To.BlurDirectionY=new ot(0,1);var fl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Qu=class extends zi{constructor(){super(),this.isOutputPass=!0,this.uniforms=ai.clone(fl.uniforms),this.material=new Yr({name:fl.name,uniforms:this.uniforms,vertexShader:fl.vertexShader,fragmentShader:fl.fragmentShader}),this._fsQuad=new dn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ae.getTransfer(this._outputColorSpace)===xe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ta?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Aa?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ra?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ca?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ia?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Js?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Pa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var td=class{constructor(t,e,i){this.renderer=t,this.scene=e;let s=t.getDrawingBufferSize(new ot),r=new Re(s.x,s.y,{type:Ge,samples:4});this.composer=new Zu(t,r),this.renderPass=new ju(e,i),this.composer.addPass(this.renderPass),this.ao=new Eo(e,i,s.x,s.y),this.ao.output=Eo.OUTPUT.Default,this.ao.blendIntensity=.85,this.ao.updateGtaoMaterial({radius:.6,distanceExponent:1.4,thickness:1.2,scale:1,samples:12}),this.ao.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:16});let o=this.ao._overrideVisibility.bind(this.ao),a=this.sheet=new Bt(new Qi(3e3,3e3).rotateX(-Math.PI/2),new bn);a.visible=!1,a.position.y=-.9,e.add(a),this.smoky=0,this.ao._overrideVisibility=()=>{o(),a.visible=!this.indoors,e.traverse(c=>{c.userData.noAO&&c.visible&&(c.visible=!1,this.ao._visibilityCache.push(c))})};let l=this.ao._restoreVisibility.bind(this.ao);this.ao._restoreVisibility=()=>{l(),a.visible=!1},this.composer.addPass(this.ao),this.bloom=new To(new ot(s.x/2,s.y/2),.35,.5,2.2),this.composer.addPass(this.bloom),this.composer.addPass(new Qu),this.aoWanted=!0}setCamera(t){this.renderPass.camera!==t&&(this.renderPass.camera=t,this.ao.camera=t,this.ao.gtaoMaterial.defines.PERSPECTIVE_CAMERA=t.isPerspectiveCamera?1:0,this.ao.gtaoMaterial.needsUpdate=!0,"PERSPECTIVE_CAMERA"in this.ao.pdMaterial.defines&&(this.ao.pdMaterial.defines.PERSPECTIVE_CAMERA=t.isPerspectiveCamera?1:0,this.ao.pdMaterial.needsUpdate=!0))}setSize(t,e){this.composer.setSize(t,e)}render(t,e=!1,i=0){this.indoors=e,this.smoky+=(i-this.smoky)*.2,this.ao.blendIntensity=.85*(1-this.smoky),this.ao.enabled=this.aoWanted&&!t,this.composer.render()}};var ed=class extends yn{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Bi;t.deleteAttribute("uv");let e=new Se({side:ti}),i=new Se,s=new is(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Bt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Qe(t,i,6),a=new fe;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Bt(t,Ao(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Bt(t,Ao(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new Bt(t,Ao(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let d=new Bt(t,Ao(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let p=new Bt(t,Ao(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let m=new Bt(t,Ao(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Ao(n){return new pa({color:0,emissive:16777215,emissiveIntensity:n})}function lx(n,t){let e=Hm().filter(f=>new RegExp(n.get("models")).test(f)&&!f.endsWith("_tex")),i=new yn;i.background=new ft("#a9adb1"),i.environment=new Is(t).fromScene(new ed,.04).texture,i.environmentIntensity=.55,t.toneMappingExposure=1;let s=innerWidth,r=innerHeight,o=e.length,a=1;for(;Math.ceil(o/a)>Math.max(1,Math.floor(a*r/s+.001))&&a<60;)a++;o===1&&(a=s/r*1.05);let l=Math.ceil(o/a);document.head.insertAdjacentHTML("beforeend","<style>body > :not(#app) { display: none !important }</style>");let c=new hn(-a/2,a/2,a/2*r/s,-a/2*r/s,.1,100);c.zoom=+(n.get("zoom")||1),c.updateProjectionMatrix();let u=new T(1,.62,1.25).normalize();c.position.copy(u).multiplyScalar(40),c.lookAt(0,0,0),c.updateMatrixWorld(!0);let d=new T().setFromMatrixColumn(c.matrixWorld,0),p=new T().setFromMatrixColumn(c.matrixWorld,1);c.position.addScaledVector(d,+(n.get("cx")||0)).addScaledVector(p,+(n.get("cy")||0));let m=new Ms("#fff0d8",2.6);m.position.set(-2,6,7);let g=new Ms("#cfe0ff",1.6);g.position.set(3,3,-6),i.add(m,g);let v=re.degToRad(+(n.get("turn")||0));e.forEach((f,h)=>{let x=An(f).geo,_=new lt().makeRotationY(v),y=x.boundingBox.clone(),b=[];for(let L=0;L<8;L++)b.push(new T(L&1?y.max.x:y.min.x,L&2?y.max.y:y.min.y,L&4?y.max.z:y.min.z).applyMatrix4(_));let w=b.map(L=>L.dot(d)),S=b.map(L=>L.dot(p)),M=.92/Math.max(Math.max(...w)-Math.min(...w),Math.max(...S)-Math.min(...S)),E=y.getCenter(new T).applyMatrix4(_),R=d.clone().multiplyScalar(f===1?0:h%a-(a-1)/2).addScaledVector(p,(l-1)/2-Math.floor(h/a)),P=ii(f,[_.clone().scale(new T(M,M,M)).setPosition(R.sub(E.multiplyScalar(M)))],{material:Wi("still"),colors:[new ft("#5a6f96")],cull:!1});i.add(P)}),t.render(i,c),t.render(i,c),document.getElementById("loading")?.remove(),window.__ready=!0}var Bs={pose:"sail",wind:[-135,.38],time:"day"},pl={pose:"action",wind:[-120,.3],time:"day"},cx=[{title:"HMS Victory, 1805",at:[74,20,88],to:[0,21,0],drift:[-26,-4,6],fov:40,...Bs,text:"A first-rate ship of the line: 104 guns on three gun decks, and some 820 men. She is shown as she was in the year of Trafalgar, when she was already forty years afloat. The tour goes down through her decks to the hold, and then into action."},{title:"Figurehead",at:[44,8.5,15],to:[30,7.5,0],drift:[-3,.6,4],fov:40,...Bs,text:"Two cupids hold up the royal arms under a crown. This is a plainer figurehead, fitted in her great repair of 1800 to 1803. The oversized original had figures for the four continents.",source:'Wikipedia, "HMS Victory"'},{room:"Wheel",at:[-9.6,1.6,1.9],to:[-14.4,1,0],drift:[-.8,0,-.5],...Bs},{room:"Great cabin",at:[-24.1,1.55,2.9],to:[-27,.95,-.5],drift:[-.3,0,-1],...Bs},{room:"Galley (Brodie stove)",at:[18.9,1.5,3.7],to:[20.9,.9,0],drift:[.9,0,.1],...Bs},{room:"Crew messes",at:[1,1.5,1.4],to:[-5,.8,4.9],drift:[-.9,0,0],...Bs},{room:"Main hold",at:[1.2,2.6,.2],to:[9,.9,.6],drift:[.4,0,0],...Bs},{title:"Cleared for action",at:[34,9,62],to:[0,9,0],drift:[-22,1,2],fov:42,...pl,animate:!0,fire:1,text:"The drum beats to quarters. Cabins are struck down, the galley fire is put out, the ports go up and the guns are run out. Then a rolling broadside from forward aft, each gun as it bears. A good crew needed about a minute and a half to load again."},{title:"The great guns",deck:"lower",at:[6.5,1.5,1.7],to:[-3,.8,5],drift:[-.6,0,0],...pl,text:"The same deck where the men were eating. The mess tables are gone, and the 32-pounders, the heaviest guns of her main battery, stand run out through ports barely 1.4 m above the water."},{room:"Where Nelson fell",at:[-3.9,1.65,-.4],to:[-7.7,1.15,2.2],drift:[-.6,0,-.5],...pl},{room:"Cockpit",at:[-12.1,1.5,.3],to:[-15.6,.85,0],drift:[-.7,0,-.2],...pl},{room:"Midshipmen's berth (where Nelson died)",title:"Where Nelson died",at:[-12,1.45,-2.4],to:[-15,.6,-4.8],drift:[-.5,0,-.2],...pl},{title:"Evening",at:[84,12,44],to:[0,21,0],drift:[-6,2,-16],fov:40,...Bs,time:"dusk",text:"That is the round of the ship. End the tour to look about for yourself: peel back her decks, set her sails to any wind, or walk her as one of the crew in sailor mode."}].map(n=>{if(!n.room)return n;let t=en.find(e=>e.name===n.room);if(!t)throw new Error(`Tour: no room called ${n.room}`);return{title:t.name,deck:t.deck,text:t.note,source:t.source,...n}}),$w=.45,Zw=3.2,hx=n=>n*n*(3-2*n),jw=n=>5+n.text.split(/\s+/).length*.34,id=class{constructor(t,e=cx){this.host=t,this.stops=e,this.active=!1,this.calm=matchMedia("(prefers-reduced-motion: reduce)").matches,this.eye=new T,this.look=new T,this.turn={x:0,y:0};let i=this.dark=document.createElement("div");i.id="tourDark";let s=this.bar=document.createElement("div");s.id="tour",s.setAttribute("role","region"),s.setAttribute("aria-label","Guided tour"),s.innerHTML=`<div class="time"><i></i></div>
      <div class="words" aria-live="polite"><h2></h2><div class="deck"></div><p></p><div class="src"></div></div>
      <div class="keys"><span class="count"></span><button data-k="back">Back</button><button data-k="pause">Pause</button><button data-k="next">Next</button><button data-k="end">End tour</button></div>`,document.body.append(i,s),this.$=l=>s.querySelector(l);let r={back:()=>this.go(this.i-1),next:()=>this.next(),pause:()=>this.setPaused(!this.paused),end:()=>this.end()};for(let l of s.querySelectorAll("button"))l.onclick=r[l.dataset.k];window.addEventListener("keydown",l=>{if(!this.active||l.ctrlKey||l.altKey||l.metaKey)return;let c={ArrowRight:"next",ArrowLeft:"back",Escape:"end",Space:"pause"}[l.code];!c||l.code==="Space"&&l.target.tagName==="BUTTON"||(l.preventDefault(),r[c]())});let o=null;t.canvas.addEventListener("pointerdown",l=>{this.active&&(o={id:l.pointerId,x:l.clientX,y:l.clientY})}),window.addEventListener("pointermove",l=>{if(!this.active||!o||l.pointerId!==o.id)return;let c=l.clientX-o.x,u=l.clientY-o.y;!o.moved&&Math.hypot(c,u)<5||(o.moved||(o.moved=!0,this.setPaused(!0)),this.turn.x+=c*.004,this.turn.y=re.clamp(this.turn.y+u*.004,-.9,.9),o.x=l.clientX,o.y=l.clientY)});let a=l=>{o?.id===l.pointerId&&(o=null)};window.addEventListener("pointerup",a),window.addEventListener("pointercancel",a)}start(t=0,{cut:e=!1,paused:i=!1,stops:s=cx}={}){this.active||(this.stops=s,this.restore=this.host.save(),this.active=!0,document.body.classList.add("touring"),this.i=-1,this.go(t,e),this.setPaused(i))}end(){this.active&&(this.active=!1,this.dark.style.opacity=0,document.body.classList.remove("touring"),this.restore())}next(){this.i>=this.stops.length-1?this.end():this.go(this.i+1)}setPaused(t){this.paused=t,this.$("[data-k=pause]").textContent=t?"Play":"Pause"}go(t,e=!1){if(t<0||t>=this.stops.length||t===this.i)return;let i=this.stops[this.i],s=this.stops[t];this.i=t,this.words(s),!(this.phase==="out"&&this.active&&i)&&(e||!i?this.arrive():!i.deck&&!s.deck&&this.shown===i&&i.pose===s.pose&&i.time===s.time&&i.fleet===s.fleet&&!this.calm?(this.fly={eye:this.eye.clone(),look:this.look.clone(),fov:this.host.camera.fov,k:0},this.set(s,!1)):(this.phase="out",this.k=0))}arrive(){this.fly=null,this.phase="in",this.k=0,this.set(this.stops[this.i],!0)}set(t,e){this.shown=t,this.t=0,this.fired=!1,this.turn.x=this.turn.y=0,this.host.state(t,e&&!t.animate)}words(t){this.$("h2").textContent=t.title,this.$(".deck").textContent=[t.clock,t.deck&&Za[t.deck]].filter(Boolean).join(" \xB7 "),this.$("p").textContent=t.text,this.$(".src").textContent=t.source?`Source: ${t.source}`:"",this.$(".words").scrollTop=0,this.$(".count").textContent=`${this.i+1} of ${this.stops.length}`,this.$("[data-k=back]").disabled=this.i===0,this.$("[data-k=next]").textContent=this.i===this.stops.length-1?"Finish":"Next",this.$(".time i").style.width=0}point(t,e,i){return t.deck?this.host.ship.body.localToWorld(i.set(e[0],ut(t.deck,e[0])+e[1],e[2])):i.set(...e)}update(t){if(!this.active)return;this.phase&&(this.k=Math.min(1,this.k+t/$w),this.dark.style.opacity=this.phase==="out"?this.k:1-this.k,this.k>=1&&(this.phase==="out"?this.arrive():this.phase=null));let e=this.shown,{camera:i,target:s,ship:r}=this.host,o=jw(e);!this.paused&&this.phase!=="out"&&(this.t+=t,this.$(".time i").style.width=`${Math.min(100,this.t/o*100)}%`,this.t>=o&&(this.i<this.stops.length-1?this.go(this.i+1):this.setPaused(!0))),e.fire&&!this.fired&&!r.tween&&this.shown===e&&r.loaded(e.fire).length&&(this.fired=r.fireBroadside(e.fire));let a=this.calm?0:hx(Math.min(1,this.t/o));this.point(e,e.at.map((p,m)=>p+(e.drift?.[m]??0)*a),this.eye),this.point(e,e.to,this.look);let l=e.fov??58,c=Math.tan(re.degToRad(e.deck?21:20))/i.aspect;if(l=Math.max(l,Math.min(80,re.radToDeg(Math.atan(c))*2)),this.fly){let p=this.fly;p.k=Math.min(1,p.k+t/Zw);let m=hx(p.k);this.eye.lerpVectors(p.eye,this.eye,m),this.look.lerpVectors(p.look,this.look,m),l=p.fov+(l-p.fov)*m,p.k>=1&&(this.fly=null)}if(this.turn.x||this.turn.y){let p=new T().subVectors(this.look,this.eye),m=new ws().setFromVector3(e.deck?p:p.negate());m.theta+=e.deck?this.turn.x:-this.turn.x,m.phi=re.clamp(m.phi-this.turn.y,.25,e.deck?2.9:1.53),p.setFromSpherical(m),e.deck?this.look.copy(this.eye).add(p):this.eye.copy(this.look).add(p)}i.position.copy(this.eye),i.lookAt(this.look),i.fov=l;let u=window.innerWidth,d=window.innerHeight;i.setViewOffset(u,d,0,d*(i.aspect<1?.13:.09),u,d),i.updateMatrixWorld(),s.copy(this.look)}};var cs="Beatty, Authentic Narrative of the Death of Lord Nelson (1807)",ml='Wikipedia, "Battle of Trafalgar"',mp={pose:"trafalgar",wind:[-160,.22],time:"day"},fr={wheel:!0,mizzen:!0},Ro={pose:"close",wind:[-160,.2],time:"day"},gl=[{clock:"Morning",title:"The enemy in sight",at:[-62,26,38],to:[60,14,-8],drift:[14,3,-10],fov:42,...mp,fleet:"sighted",text:"The Combined Fleet of France and Spain, thirty-three ships of the line, stretches across the eastern horizon. Nelson has twenty-seven, in two columns. He means to break the line in the middle and destroy that half before the rest can turn back. With so little wind it will take all morning to reach them.",source:`${ml}; ${cs}`},{clock:"About 11:45",title:"England expects",deck:"poop",at:[-16.6,2.6,-3.6],to:[2,2.4,1.5],drift:[.8,.1,.8],...mp,fleet:"signal",whole:"qd",text:'"England expects that every man will do his duty." Nelson wanted "confides"; Lieutenant Pasco, at the signal flags, asked for "expects", which was in the code book and needed no spelling out. Union flags fly from the stays, so that friends may be known in the smoke.',source:`${ml}; ${cs}`},{clock:"11:50",title:"Under fire",at:[-52,24,-30],to:[80,9,-14],drift:[18,-2,4],fov:46,...mp,fleet:"fire",hurt:{holes:.25},shoot:{rate:4,reach:620,splash:!0},text:'Eight or nine ships open on Victory as she comes on, bows first, unable to reply. Nelson\u2019s secretary is killed beside Hardy. One shot kills eight marines on the poop. A splinter tears the buckle from Hardy\u2019s shoe. "This is too warm work, Hardy, to last long."',source:cs},{clock:"12:04",title:"Through the line",at:[-58,17,-50],to:[6,9,-15],drift:[16,2,-6],fov:46,...Ro,hurt:{...fr,holes:.45,wreck:!0},fleet:"rake",fire:-1,text:"She has lost about twenty men killed without firing a gun. Her mizzen topmast is over the side and her wheel is shot to pieces, so she is steered by the tiller, down in the gunroom. Now she passes close under the stern of Bucentaure, Villeneuve\u2019s flagship, and her port guns fire in turn through the cabin windows, down the whole length of the ship.",source:`${cs}; ${ml} (which puts this at 12:45)`},{clock:"12:20",title:"Aboard the Redoutable",at:[66,33,-52],to:[4,9,12],drift:[-16,5,-4],fov:46,...Ro,hurt:{...fr,holes:.6,wreck:!0},fleet:"aboard",fire:1,shoot:{rate:1.6,reach:700},text:'With her tiller ropes shot away, Victory runs aboard the Redoutable. Then Temeraire comes up on the Frenchman\u2019s other side, with Fougueux beyond: four ships of the line locked together, "as compact a tier as if they had been moored". Victory\u2019s guns touch the enemy\u2019s side.',source:cs},{clock:"1:15",title:"Nelson falls",deck:"qd",at:[-10.9,1.65,-.9],to:[-6,3,5],drift:[.35,0,-.2],...Ro,hurt:{...fr,holes:.75},fleet:"aboard",snipe:!0,shoot:{rate:.8,reach:700},text:'Marksmen in Redoutable\u2019s mizzen top fire down on the quarterdeck, hardly fifteen yards away. Nelson is walking with Hardy, and turning, when a ball goes through his left shoulder and into his spine. "They have done for me at last, Hardy." Hardy hopes not. "Yes. My backbone is shot through."',source:cs},{clock:"Soon after",title:"The cockpit",deck:"orlop",at:[-12.1,1.5,.3],to:[-15.6,.85,0],drift:[-.7,0,-.2],...Ro,hurt:{...fr,holes:.75},fleet:"aboard",text:'He is carried below with a handkerchief over his face, so that the crew shall not know. Below the waterline the surgeon, William Beatty, is working by lantern light, with about forty wounded brought to him at that moment. "Ah, Mr Beatty! You can do nothing for me."',source:cs},{clock:"1:30",title:"The Redoutable strikes",at:[70,33,-10],to:[4,6,13],drift:[-12,5,-4],fov:46,...Ro,hurt:{...fr,holes:.85},fleet:"struck",shoot:{rate:1,reach:800},text:"Between Victory and Temeraire the Redoutable is beaten to a wreck, and hauls down her colours. She has lost more than three hundred men, and will sink in tow the following evening, when the gale comes on.",source:`${cs}; ${ml} (which puts the surrender at 1:55)`},{clock:"4:30",title:"The death of Nelson",deck:"orlop",at:[-12,1.45,-2.4],to:[-15,.6,-4.8],drift:[-.5,0,-.2],...Ro,hurt:{...fr,holes:1},fleet:"after",text:'Hardy has been down to tell him that the day is won. "Thank God, I have done my duty," he says again and again, for as long as he can speak. He dies two and three quarter hours by the surgeon\u2019s reckoning after he was hit, as the last distant guns are heard.',source:`${cs}. (From 1:15 to 4:30 is longer; Beatty gives both.)`},{clock:"Evening",title:"After the battle",at:[84,13,46],to:[10,15,10],drift:[-6,2,-18],fov:44,pose:"close",wind:[-160,.24],time:"dusk",hurt:{...fr,holes:1},fleet:"after",text:"Twenty of the enemy\u2019s ships are taken, and not one of Nelson\u2019s. But a gale follows, and most of the prizes break their tow ropes, and many are lost. Victory, badly cut up, carries Nelson\u2019s body to Gibraltar and then home.",source:ml}];var xl=(n,t,e,i,s)=>Bg(n,t,(r,o)=>e(r/(n-1),o/(t-1)),(r,o)=>i(r/(n-1),o/(t-1)),s),Hs=n=>{let t=Math.sin(n*127.1+3.7)*43758.5;return t-Math.floor(t)},ce=(n,t,e)=>new T(n,t,e),Ye=(n,t)=>{let e=new ft(t),i=n.attributes.position.count,s=new Float32Array(i*3);for(let a=0;a<i;a++)s.set([e.r,e.g,e.b],a*3);let r=n.index?n.toNonIndexed():n.clone(),o=new Float32Array(r.attributes.position.count*3);for(let a=0;a<o.length;a+=3)o.set([e.r,e.g,e.b],a);for(let a of Object.keys(r.attributes))["position","normal"].includes(a)||r.deleteAttribute(a);return r.setAttribute("color",new te(o,3)),r},sn=(n,t,e,i,s,r,o)=>Ye(new Bi(n,t,e).translate(i,s,r),o),gp={french:["#17181a","#a8432c",2],french80:["#17181a","#c9a24a",2],spanish:["#1b1a18","#b98f3c",2],santisima:["#5e1d1a","#d8cfbd",4],santaana:["#131415","#26272a",3],british:["#1d2024","#d6b25e",2],british98:["#1d2024","#d6b25e",3]},_p={2:7.6,3:9.2,4:9.9},Co=(n,t)=>1.75+t*2.08;function Kw([n,t,e]){let i=document.createElement("canvas");i.width=2048,i.height=512;let s=i.getContext("2d"),r=_p[e]+1.4,o=l=>512*(1-(l+1.6)/(r+1.6));s.fillStyle=n,s.fillRect(0,0,2048,512),s.fillStyle="#6b3d26",s.fillRect(0,o(-.1),2048,512);for(let l=0;l<e;l++)s.fillStyle=t,s.fillRect(0,o(Co(e,l)+.62),2048,o(0)-o(1.24));for(let l=-1;l<r;l+=.32)s.fillStyle="rgba(0,0,0,0.13)",s.fillRect(0,o(l),2048,1.5);for(let l=0;l<e;l++)for(let c=0;c<14;c++){let u=230+c*118+l%2*40;s.fillStyle="#0b0b0c",s.fillRect(u,o(Co(e,l)+.45),34,o(0)-o(.9))}let a=new Ci(i);return a.colorSpace=oi,a.anisotropy=4,a}var Ei=-27.6,vl=28.6;function Jw(n){let t=_p[n],e=(o,a)=>-1.6+o*(t+1.6+(a<-13?1.4:0))+De(a),i=(o,a)=>Ds(a)*Ih((o-Ei)/(vl-Ei),a),s=[1,-1].map(o=>xl(48,9,(a,l)=>{let c=Ei+a*(vl-Ei),u=e(l,c);return[c,u,o*i(c,u)]},(a,l)=>[a,l*(t+1.6)/(t+3)],o<0)),r=dr(s);return r.computeVertexNormals(),r}function Qw(n,t,e,i){let s=[],r=_p[n],o="#a98a58",a="#2a2320",l="#b5aa8e",c=(h,x)=>Ds(x)*Ih((h-Ei)/(vl-Ei),x),u=xl(24,2,(h,x)=>{let _=Ei+h*(vl-Ei),y=r-1.2+De(_);return[_,y,(x*2-1)*c(_,y)]},(h,x)=>[h,x],!0);u.computeVertexNormals(),s.push(Ye(u,o));let d=h=>r-1.2+De(h);if(!i){for(let[h,x]of[[-10,2.4],[3,3],[9,3.4],[16,2.2]])s.push(sn(x+.4,.3,3,h,d(h)+.12,0,"#6e5534")),s.push(sn(x,.34,2.6,h,d(h)+.13,0,"#1d1812"));for(let h=-6;h<=6;h+=.5)s.push(sn(44,.02,.035,0,d(0)+.1,h,"#5c4a2f"));if(t!=="wreck")for(let h of[1.3,-1.3])s.push(Ye(new ha(1,10,6,0,Math.PI*2,Math.PI/2,Math.PI/2).scale(4.2,1.1,1.05).translate(7,d(7)+1.7,h),"#5f4a30"));for(let h of[1,-1])for(let x=0;x<11;x++){let _=-20+x*4,y=c(_,d(_))-1.5;s.push(Ye(Ke(ce(_,d(_)+.75,h*(y-1.1)),ce(_,d(_)+.75,h*(y+1.3)),.2,.14,6),"#141414"),sn(.75,.5,1.5,_,d(_)+.35,h*(y-.3),"#7d3a26")),s.push(sn(3.4,.45,.4,_,r+.25+De(_),h*c(_,r),"#8f8871"))}for(let h=0;h<(t==="wreck"?30:70);h++){let x=-24+Hs(h)*46,_=(Hs(h+200)-.5)*1.75*c(x,d(x)),y=t==="wreck"&&h%3===0,b=e==="britain"||!e?["#26365c","#a32a2a","#c9c0a8"][h%3]:["#26365c","#3a4a78","#c9c0a8","#7a3b2c"][h%4];if(y){s.push(sn(1.1,.25,.42,x,d(x)+.2,_,b));continue}s.push(sn(.24,.8,.32,x,d(x)+.42,_,"#cfc8b4"),sn(.28,.62,.46,x,d(x)+1.1,_,b),sn(.2,.26,.2,x,d(x)+1.55,_,"#b98a68"))}}let p=c(Ei,5);s.push(sn(.5,r+1.5,p*1.9,Ei,(r+1.5)/2+1.6,0,a));for(let h=1;h<Math.min(3,n)+1;h++)for(let x=-4;x<=4;x++)s.push(sn(.16,1.05,p*.15,Ei-.27,Co(n,h)+.55,x*p*.2,"#8fa3ad"));for(let h=1;h<Math.min(3,n)+2;h++)s.push(sn(.3,.16,p*1.94,Ei-.27,Co(n,h)-.3,0,"#c39a45"));if(!i)for(let h of[1,-1])for(let x=0;x<n;x++)for(let _=0;_<14;_++){let y=Ei+(vl-Ei)*(247+_*118+x%2*40)/2048,b=Co(n,x)+De(y),w=c(y,b);s.push(Ye(Ke(ce(y,b,h*(w-.4)),ce(y,b,h*(w+.75)),.2,.15,6),"#141414"))}let m=t==="wreck",g=Object.keys(li).map(h=>ar(h)),v=ce(21.5,r+.3,0),f=ce(m?34:47,r+(m?7:14.5),0);if(s.push(Ye(Ke(v,f,.45,.2,7),o)),g.forEach((h,x)=>{let _=h.h,y=r-1.5,b=m?[15,11.5,19][x]:_.lowerHead;if(s.push(Ye(Ke(ce(h.x,y,0),ce(h.x-.4,b,0),h.rl0,h.rl1,8),o)),m){let M=x===1?1:-1,E=ce(h.x+5-x*4,-.5,M*21);s.push(Ye(Ke(ce(h.x,b-.4,0),E,.33,.18,7),o)),s.push(Ye(Ke(ce(h.x-6,r,M*6),ce(h.x+7,1.2,M*15),.2,.14,6),o));let R=xl(6,6,(P,L)=>[h.x-6+P*11,r+.7-L*(r+.2)+Math.sin(P*9+L*5)*.35,M*(6.9+L*6+Math.sin(P*7)*.5)],(P,L)=>[P,L]);R.computeVertexNormals(),s.push(Ye(R,l));return}s.push(Ye(Ke(ce(h.x+.4,_.topmastHeel,0),ce(h.x+.1,_.topmastHead,0),h.rt0,h.rt1,7),o),Ye(Ke(ce(h.x+.5,_.tgHeel,0),ce(h.x+.3,_.poleHead,0),h.rg0,h.rg1,6),o)),s.push(sn(_.topLen,.22,_.topW,h.x,_.topY,0,a));for(let M of[1,-1]){let R=L=>{let N=h.x-L*1.15-.2;return ce(N,r+.3,M*(mt(N,r)+.5))},P=ce(h.x-.2,_.topY+1.6,M*.4);for(let L=0;L<7;L+=i?3:1)s.push(Ye(Ke(R(L),P,.05,.05,3),a));if(!i)for(let L=1;L<16;L++)s.push(Ye(Ke(R(0).lerp(P,L/17),R(6).lerp(P,L/17),.022,.022,3),a));if(!i)for(let L=0;L<3;L++)s.push(Ye(Ke(ce(h.x-.6*L+.4,_.topY,M*_.topW*.48),ce(h.x,_.crossY+1.5,M*.25),.035,.035,3),a))}s.push(Ye(Ke(ce(h.x+.4,_.topY+2,0),x===0?v.clone().lerp(f,.5):ce(g.find(M=>M.x>h.x+3&&M.x<h.x+25)?.x??h.x+15,r+1,0),.07,.07,4),a));let w=t==="sail"?["topsail","topgallant","course"]:["topsail"],S=h.yards.filter(M=>M.name!=="royal");S.forEach((M,E)=>{let R=w.includes(M.name)||M.name==="course"?M.ySet:M.yLow,P=h.x+.9,L=M.L*.94;if(s.push(Ye(Ke(ce(P,R,0),ce(P,R,L/2),M.r,M.r*.5,6),o),Ye(Ke(ce(P,R,0),ce(P,R,-L/2),M.r,M.r*.5,6),o)),!w.includes(M.name)||M.name==="course"&&h.name==="mizzen"){s.push(Ye(Ke(ce(P,R+.3,-L*.44),ce(P,R+.3,L*.44),.26,.26,6),l));return}let N=S[E-1],I=N?N.ySet+.5:r+3.5,U=N?N.L*.88:L*.96,O=xl(8,8,(B,G)=>{let W=B*2-1;return[P+.3+2.1*Math.sin(Math.PI*Math.min(1,G*.8+.1))*(1-W*W*.55),R+(I-R)*G+G*W*W*-.6,W*(L*.46+(U*.5-L*.46)*G)]},(B,G)=>[B,G]);O.computeVertexNormals(),s.push(Ye(O,l))})}),!m)for(let[h,x]of[[.55,.62],[.95,.9]]){let _=g.find(M=>M.name==="fore"),y=v.clone().lerp(f,h),b=ce(_.x+1.5,_.h.topmastHead*x,0),w=ce(_.x+5,r+5,1.6),S=new Zt().setFromPoints([y,b,w]);S.setIndex([0,1,2]),S.computeVertexNormals(),s.push(Ye(S,l))}if(e&&!m){let h=ce(Ei-1.5,r+9.5,0),x=7,_=3.9;s.push(Ye(Ke(ce(Ei+.5,r+1,0),ce(Ei-1.6,r+9.8,0),.12,.07,5),o));let y=(b,w,S,M,E,R=0)=>{let P=xl(6,2,(L,N)=>{let I=b+(w-b)*L;return[h.x+I*x*.9,h.y-(S+(M-S)*N)*_-I*.9,Math.sin(I*7)*.4*I+1.4*I+R]},(L,N)=>[L,N]);P.computeVertexNormals(),s.push(Ye(P,E))};if(e==="france"&&(y(0,1/3,0,1,"#1f3277"),y(1/3,2/3,0,1,"#e9e6dc"),y(2/3,1,0,1,"#b3202a")),e==="spain"&&(y(0,1,0,.25,"#b3202a"),y(0,1,.25,.75,"#e0b13a"),y(0,1,.75,1,"#b3202a")),e==="britain"){y(0,1,0,1,"#ece9df");for(let b of[.03,-.03])y(0,1,.44,.56,"#b3202a",b),y(.46,.54,0,1,"#b3202a",b),y(0,.44,0,.42,"#1f3277",b)}}return dr(s)}var vp=Math.PI/2,yp=0,t2=new Set([1,3,6,7,9,14,15,18,22,24,26,28,30,31,32]),nd=(n,t={})=>Array.from({length:33},(e,i)=>{let s=t2.has(i)?"spain":"france",r=i===9?"santisima":i===18?"santaana":i===10?"french80":s==="spain"?"spanish":"french";return{id:{9:"Santisima Trinidad",10:"Bucentaure",11:"Redoutable",18:"Santa Ana"}[i],kind:r,flag:s,rig:"sail",x:n+(Hs(i)-.5)*130+((i-14)/14)**2*-90,z:(i-10.4)*165+(Hs(i+40)-.5)*50,h:vp+(Hs(i+80)-.5)*.2,vx:-1.3,...t}}),sd=(n=11,t=-170,e="sail")=>Array.from({length:n},(i,s)=>({id:s?void 0:"Temeraire",kind:s<2?"british98":"british",flag:"britain",rig:e,x:t-s*185,z:45+(Hs(s+7)-.5)*90,h:yp+(Hs(s)-.5)*.12})),xp=n=>Array.from({length:15},(t,e)=>({id:e?void 0:"Royal Sovereign",kind:e?"british":"british98",flag:"britain",rig:"sail",x:n-e*170,z:1300+e*25+(Hs(e+60)-.5)*80,h:yp})),ux=(n,t="action")=>[{id:"Redoutable",kind:"french",flag:"france",rig:n,x:14,z:15.7,h:yp,s:.93},{id:"Temeraire",kind:"british98",flag:"britain",rig:t,x:6,z:31.2,h:.03,s:.98},{id:"Fougueux",kind:"french",flag:"france",rig:"wreck",x:12,z:46.6,h:.02,s:.93}],dx=[{id:"Bucentaure",kind:"french80",flag:"france",rig:"wreck",x:30,z:-230,h:1.2},{id:"Santisima Trinidad",kind:"santisima",flag:"spain",rig:"action",x:190,z:-330,h:1.4,s:1.05},{kind:"british",flag:"britain",rig:"action",x:-70,z:-300,h:1},{kind:"british98",flag:"britain",rig:"action",x:90,z:-420,h:1.5},{kind:"french",flag:"france",rig:"action",x:420,z:-120,h:1.9},{kind:"british",flag:"britain",rig:"action",x:350,z:330,h:.5},{kind:"spanish",flag:"spain",rig:"action",x:430,z:420,h:1.1},{kind:"french",flag:"france",rig:"wreck",x:260,z:620,h:2.2},{kind:"british",flag:"britain",rig:"action",x:160,z:700,h:.3},{id:"Santa Ana",kind:"santaana",flag:"spain",rig:"wreck",x:300,z:1050,h:1.4},{id:"Royal Sovereign",kind:"british98",flag:"britain",rig:"wreck",x:240,z:1080,h:1.3},...Array.from({length:9},(n,t)=>({kind:"french",flag:"france",rig:"sail",x:700+t*60,z:-900-t*170,h:2.4}))],e2={sighted:()=>[...nd(2500),...sd(),...xp(-150)],signal:()=>[...nd(1250),...sd(),...xp(850)],fire:()=>[...nd(360),...sd(),...xp(1250)],rake:()=>[...nd(0).filter((n,t)=>t!==10&&t!==11&&t!==12),{id:"Bucentaure",kind:"french80",flag:"france",rig:"action",x:13,z:-44,h:vp,vx:-1.1},{id:"Redoutable",kind:"french",flag:"france",rig:"action",x:62,z:74,h:vp+.15,vx:-1.1,s:.93},...sd(11,-150,"action")].map(n=>n.id==="Santisima Trinidad"?{...n,x:60,z:-250}:n),aboard:()=>[...ux("action"),...dx],struck:()=>[...ux("wreck"),...dx],after:()=>[{id:"Redoutable",kind:"french",flag:"",rig:"wreck",x:120,z:95,h:.7,s:.93},{id:"Temeraire",kind:"british98",flag:"britain",rig:"wreck",x:30,z:210,h:.4},{id:"Bucentaure",kind:"french80",flag:"",rig:"wreck",x:260,z:-160,h:1.6},{kind:"santisima",flag:"",rig:"wreck",x:420,z:-330,h:1.1,s:1.05},{kind:"british",flag:"britain",rig:"action",x:-160,z:-200,h:.6},{kind:"british",flag:"britain",rig:"action",x:330,z:330,h:.2},{kind:"spanish",flag:"",rig:"wreck",x:520,z:420,h:2},{kind:"british",flag:"britain",rig:"action",x:640,z:180,h:.9},{kind:"french",flag:"",rig:"wreck",x:-260,z:420,h:2.4}]},rd=class{constructor(t,e,i){this.group=new qt,this.group.name="fleet",this.group.visible=!1,t.add(this.group),this.sea=e,this.effects=i,this.ships=[],this.guns=0,this.scene=null,this.hulls={},this.uppers={},this.mats={},this.works=new Se({vertexColors:!0,roughness:.85,side:We}),this.o=new fe,this.o.rotation.order="YXZ"}set(t){if(t===this.scene)return;this.scene=t;for(let s of[...this.group.children])this.group.remove(s),s.dispose();this.ships=t?e2[t]():[],this.group.visible=this.ships.length>0;let e=new Map,i=(s,r,o)=>{e.has(s)||e.set(s,{make:r,list:[]}),e.get(s).list.push(o)};for(let s of this.ships){s.obj=new lt;let r=gp[s.kind][2],o=Math.hypot(s.x,s.z)>260;i(`h|${s.kind}|${o}`,()=>[this.hulls[r]??=Jw(r),this.mats[s.kind]??=new Se({map:Kw(gp[s.kind]),roughness:.75,side:We})],s);let a=`${r}|${s.rig}|${s.flag}|${o}`;i(`u|${a}`,()=>[this.uppers[a]??=Qw(r,s.rig,s.flag,o),this.works],s)}this.meshes=[...e].map(([s,{make:r,list:o}])=>{let a=new Qe(...r(),o.length);return a.frustumCulled=!1,a.castShadow=a.receiveShadow=!s.endsWith("true"),a.userData.noAO=s.endsWith("true"),this.group.add(a),{m:a,list:o}})}update(t,e){if(this.ships.length){this.ships.forEach((i,s)=>{let r=this.o,o=i.x+(i.vx??0)*t,a=i.z+(i.vz??0)*t,c=Math.hypot(o,a)<400?(this.sea.heightAt(o,a)+this.sea.heightAt(o+14,a)+this.sea.heightAt(o-14,a))/3:0;r.position.set(o,c*.7,a),r.rotation.set(.03*Math.sin(e*.62+s*1.9),i.h,.012*Math.sin(e*.5+s)),r.scale.setScalar(i.s??1),r.updateMatrix(),i.obj.copy(r.matrix)});for(let{m:i,list:s}of this.meshes)s.forEach((r,o)=>i.setMatrixAt(o,r.obj)),i.instanceMatrix.needsUpdate=!0}}shoot(t,{rate:e,reach:i=900,splash:s=!1},r){for(this.guns+=t*e;this.guns>=1;){this.guns--;let o=this.ships.filter(f=>f.rig!=="wreck"&&(f.kind.startsWith("british")?!f.id:!0)&&Math.hypot(f.obj.elements[12],f.obj.elements[14])<i);if(!o.length)return;let a=o[Math.floor(Math.random()*o.length)],l=gp[a.kind][2],c=-20+Math.random()*40,u=Co(l,Math.floor(Math.random()*l))+De(c),d=a.obj.elements,p=!a.kind.startsWith("british"),m=Math.sign(-d[12]*d[8]+-d[14]*d[10])*(p?1:-1)||1,g=ce(c,u,m*(mt(c,u)+.8)).applyMatrix4(a.obj),v=ce(0,0,m).transformDirection(a.obj);if(this.effects.gunshot(g,v,r),s&&p){let f=-38+Math.random()*85,h=(Math.random()<.5?-1:1)*(12+Math.random()*30);this.effects.splash(ce(f,this.sea.heightAt(f,h),h))}}}snipe(t,e){this.shots=(this.shots??0)+t*2.2;let i=this.ships.find(s=>s.id==="Redoutable");for(;this.shots>=1&&i;){this.shots--;let s=ar("mizzen"),r=ce(s.x+(Math.random()-.5)*3,s.h.topY+1.4,-s.h.topW*.45).applyMatrix4(i.obj);this.effects.musket(r,ce(-6,9,2).sub(r).normalize(),e)}}};var{clamp:bp,lerp:Io,smoothstep:Ne}=re,Po=9.81,Ce=(n,t,e)=>new T(n,t,e);function In(n,t){let e=n.length,i=n[0].length,s=[],r=[];for(let p of n)for(let m of p)s.push(m.x,m.y,m.z);for(let p=0;p<e-1;p++)for(let m=0;m<i;m++){let g=p*i+m,v=p*i+(m+1)%i,f=g+i,h=v+i;r.push(g,v,f,v,h,f)}for(let[p,m]of[[0,!0],[e-1,!1]]){let g=n[p].reduce((f,h)=>f.add(h),Ce(0,0,0)).multiplyScalar(1/i),v=s.length/3;s.push(g.x,g.y,g.z);for(let f=0;f<i;f++){let h=p*i+f,x=p*i+(f+1)%i;r.push(...m?[v,x,h]:[v,h,x])}}let o=0,a=p=>Ce(s[p*3],s[p*3+1],s[p*3+2]);for(let p=0;p<r.length;p+=3)o+=a(r[p]).dot(a(r[p+1]).cross(a(r[p+2])));if(o<0)for(let p=0;p<r.length;p+=3)[r[p],r[p+1]]=[r[p+1],r[p]];let l=new Zt;l.setAttribute("position",new Kt(s,3)),l.setIndex(r),l.computeVertexNormals();let c=new Float32Array(s.length),u=l.attributes.normal,d=Ce(0,0,0);for(let p=0;p<s.length/3;p++){let m=t(a(p),d.fromBufferAttribute(u,p));c.set([m.r,m.g,m.b],p*3)}return l.setAttribute("color",new te(c,3)),l}function Mp(n){let t=[],e=[],i=[],s=[];for(let o of n){let a=t.length/3;for(let l of o.attributes.position.array)t.push(l);for(let l of o.attributes.normal.array)e.push(l);for(let l of o.attributes.color.array)i.push(l);for(let l of o.index.array)s.push(a+l)}let r=new Zt;return r.setAttribute("position",new Kt(t,3)),r.setAttribute("normal",new Kt(e,3)),r.setAttribute("color",new Kt(i,3)),r.setIndex(s),r}function gx(n,t,e,i=1){let s=[1,2,3].map(r=>new vs(n.map(o=>Ce(o[0],o[r],0)),!1,"centripetal"));return Array.from({length:t},(r,o)=>{let a=o/(t-1),[l,c,u]=s.map(p=>p.getPoint(a)),d=Io(1,i,Ne(l.x,n[0][0]*.2,n[0][0]*.6));return Array.from({length:e},(p,m)=>{let g=m/e*Math.PI*2,v=Math.sin(g),f=Math.cos(g),h=x=>Math.sign(x)*Math.abs(x)**d;return Ce(l.x,u.y+h(v)*l.y,h(f)*c.y)})})}function _l(n,t,e=12){let i=[[0,0],[.12,.7],[.35,1],[.7,.55],[1,0],[.7,-.55],[.35,-1],[.12,-.7]];return Array.from({length:e},(s,r)=>{let o=n(r/(e-1));return i.map(([a,l])=>Ce(Io(o.lead,o.trail,a),o.y,o.z).addScaledVector(t,l*o.thick))})}var yl=Ce(0,1,0),i2=Ce(0,0,1);function n2(){let n=Object.fromEntries(Object.entries({back:"#23282e",tan:"#b7a47a",grey:"#7d868d",white:"#e4e2da"}).map(([r,o])=>[r,new ft(o)])),t=gx([[1.16,.012,.016,-.035],[1.11,.028,.034,-.034],[1.02,.036,.042,-.03],[.97,.06,.062,-.018],[.9,.112,.102,.002],[.74,.165,.15,.006],[.45,.212,.19,0],[.15,.222,.2,0],[-.15,.2,.172,.005],[-.5,.145,.108,.018],[-.8,.09,.052,.024],[-1,.052,.028,.024],[-1.12,.022,.018,.024]],72,32),e=(r,o)=>{let a=.32-.62*Math.exp(-(((r.x-.02)/.27)**2))+.25*Ne(r.x,.75,1),l=-.5+.35*Ne(-r.x,.5,1),c=n.white.clone().lerp(n.tan.clone().lerp(n.grey,Ne(-r.x,-.12,.1)),Ne(o.y,l-.12,l+.12)).lerp(n.back,Ne(o.y,a-.07,a+.07)),u=Math.hypot(r.x-.86,r.y-.005);return c.lerp(n.back,Math.max(1-Ne(u,.018,.04),Ne(r.x,.98,1.02)*.8))},i=()=>n.back,s=[In(t,e)];s.push(In(_l(r=>({lead:.17-.4*r**1.15,trail:-.16-.1*r+.09*Math.sin(Math.PI*r),y:.18+.25*r**.9,z:0,thick:.022*(1-r)+.002}),i2),i));for(let r of[1,-1])s.push(In(_l(o=>({lead:-.94-.2*o**1.4,trail:-1.15-.05*o**3+.03*Math.sin(Math.PI*o),y:.024,z:r*.29*o,thick:.017*(1-o)+.002}),yl),i)),s.push(In(_l(o=>({lead:.58-.22*o**1.3,trail:.42-.12*o,y:-.1-.15*o,z:r*(.13+.2*o),thick:.018*(1-o)+.002}),yl),i));return Mp(s)}function s2(){let n=new ft("#3b3a3a"),t=new ft("#6d6a66"),e=gx([[7.5,.5,.35,.3],[7.4,1,.72,.28],[6.6,1.3,1,.2],[4,1.42,1.22,.1],[1.5,1.5,1.42,0],[-1,1.38,1.3,0],[-3.4,1.02,.86,.08],[-5.4,.62,.44,.14],[-6.8,.34,.2,.16],[-7.4,.18,.12,.16]],96,36,.8);for(let o of e)for(let a of o){let l=Ne(a.y,.1,.9),c=Ne(-a.x,-3.5,-1);a.y+=l*(.42*Math.exp(-(((a.x+2.2)/.75)**2))+.1*Math.max(0,Math.sin(a.x*5.4))*Ne(-a.x,2.8,3.6)*Ne(a.x,-6.6,-5.6))+.022*c*Math.sin(a.x*13+Math.sin(a.z*4)*1.5)}let i=o=>.5+.25*Math.sin(o.x*2.1+o.z*3)+.25*Math.sin(o.x*5.3-o.y*4.1),s=o=>n.clone().lerp(t,.35*i(o)*Ne(-o.y,-1.2,1)+.1*i(o)),r=[In(e,s)];for(let o of[1,-1])r.push(In(_l(a=>({lead:-6.5-1.15*a**1.3,trail:-7.75-.35*Math.sin(Math.PI*Math.min(1,a*1.15))-.05*a,y:.16,z:o*2.15*a,thick:.13*(1-a)+.012}),yl,16),s)),r.push(In(_l(a=>({lead:3.3-.35*a,trail:2.4-.2*a,y:-.75-.6*a,z:o*(1.1+.9*a),thick:.12*(1-a)+.02}),yl),s));return Mp(r)}function r2(){let n=new ft("#e9e7e1"),t=new ft("#141414"),e=new ft("#c08a26"),i=[[-.36,.038,.004,5],[-.27,.03,.02,1.9],[-.18,.018,.047,1.25],[-.07,.006,.07,1.1],[.03,.006,.075,1.05],[.105,.03,.06,1],[.14,.075,.042,.95],[.153,.118,.034,.92],[.17,.152,.035,.9],[.2,.165,.032,.88],[.228,.158,.02,.85],[.24,.153,.009,.9]],s=new vs(i.map(([u,d])=>Ce(u,d,0)),!1,"centripetal"),r=new vs(i.map(([,,u,d],p)=>Ce(p,u,d)),!1,"centripetal"),o=Array.from({length:44},(u,d)=>{let p=d/43,m=s.getPoint(p),g=s.getTangent(p),v=Ce(-g.y,g.x,0),f=r.getPoint(p);return Array.from({length:18},(h,x)=>{let _=x/18*Math.PI*2;return m.clone().addScaledVector(v,Math.sin(_)*f.y).setZ(Math.cos(_)*f.y*f.z)})}),a=[In(o,u=>n.clone())];a.push(In([[.228,.156,.0125],[.262,.15,.0095],[.285,.142,.0065],[.295,.134,.001]].map(([u,d,p])=>Array.from({length:8},(m,g)=>{let v=g/8*Math.PI*2;return Ce(u,d+Math.sin(v)*p,Math.cos(v)*p*.7)})),()=>e));for(let u of[1,-1])a.push(In([[.0065,0],[.005,.003],[.001,.0045]].map(([d,p])=>Array.from({length:8},(m,g)=>{let v=g/8*Math.PI*2;return Ce(.202+Math.cos(v)*d,.17+Math.sin(v)*d,u*(.0265+p))})),()=>t));let l=new ft("#8d949b"),c=new ft("#1b1c1e");for(let u of[1,-1]){let d=[[.125,.012,.012,.03,.036],[.09,.034,.016,.026,.05],[.02,.046,.017,.026,.056],[-.08,.043,.015,.028,.05],[-.18,.029,.011,.034,.032],[-.27,.016,.007,.04,.014],[-.36,.004,.003,.045,-.006]].map(([p,m,g,v,f])=>Array.from({length:12},(h,x)=>{let _=x/12*Math.PI*2,y=Math.sin(_)*m,b=Math.cos(_)*g;return Ce(p,v+.012+y*.85+b*.3,u*(f-y*.5+b))}));a.push(In(d,p=>l.clone().lerp(c,Ne(-p.x,.2,.25))))}return Mp(a)}function fx(n,t){let e=new Se({vertexColors:!0,roughness:t,metalness:0});return e.onBeforeCompile=i=>{i.uniforms.uLong={value:n},i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 iBend; uniform float uLong;
void bend(float x, out vec2 mid, out float turn) {
  float k = abs(iBend.z) < 1e-4 ? 1e-4 : iBend.z, a = k * x, w = clamp((uLong * 0.15 - x) / (uLong * 0.65), 0.0, 1.0), f = iBend.x + x * 4.0 / uLong;
  mid = vec2(sin(a) / k, (cos(a) - 1.0) / k + iBend.y * w * w * sin(f));
  turn = -a + iBend.y * (w * w * cos(f) * 4.0 / uLong - 2.0 * w / (uLong * 0.65) * sin(f));
}`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vec2 mid; float turn; bend(position.x, mid, turn);
mat2 swing = mat2(cos(turn), sin(turn), -sin(turn), cos(turn));
objectNormal.xy = swing * objectNormal.xy;`).replace("#include <begin_vertex>","vec3 transformed = vec3(mid + swing * vec2(0.0, position.y), position.z);")},e.customProgramCacheKey=()=>"hide",e}function px(n,t,e,i){let s=new wn(new Float32Array(i*3),3).setUsage(Qr);t.setAttribute("iBend",s);let r=od(new Qe(t,e,i),n);for(let o=0;o<i;o++)r.setMatrixAt(o,Pn);return Object.assign(r,{bend:s})}function od(n,t){return n.name=t,n.frustumCulled=!1,n.castShadow=n.receiveShadow=!1,n.userData.noAO=!0,n.visible=!1,n}var o2=7,a2=9,l2=15,mx=.018,Pn=new lt().makeScale(0,0,0),ad=class{constructor(t,e,i,s=!1){this.sea=e,this.effects=i,this.r=hi(1805);let r=this.r;this.dolphins=px("dolphins",n2(),fx(2.3,.22),s?5:o2),this.whale=px("whale",s2(),fx(l2,.32),1);let o=s?6:a2,a=l=>Array.from({length:l},()=>Pn.clone());this.body=od(ii("gull_body",a(o),{cull:!1}),"sea gulls"),this.wing=od(ii("gull_wing",a(o*2),{cull:!1}),"sea gull wings"),this.fold=od(new Qe(r2(),new Se({vertexColors:!0,roughness:.75}),o),"resting gulls");for(let l=0;l<o;l++)this.fold.setMatrixAt(l,Pn);t.add(this.dolphins,this.whale,this.body,this.wing,this.fold),this.pod={state:"away",until:9,k:0,side:1,members:[]};for(let l=0;l<this.dolphins.count;l++){let c=l%2?-1:1,u=_i(0)+6.5-Math.floor(l/2)*4.2-r()*1.5;this.pod.members.push({x:u,z:c*(Math.max(mt(u-1.5,0),1)+1.9+r()*1.6),size:.9+r()*.16,seed:r()*6.28,next:r()*4,leap:null,pos:Ce(0,-9,0)})}this.sight={state:"away",until:40,x:0,z:0,blow:0,pos:Ce(0,-9,0)},this.flock=Array.from({length:o},(l,c)=>({side:c%3?1:-1,state:"off",until:0,pos:Ce(0,30,0),vel:Ce(0,0,0),aim:Ce(0,0,0),x:0,z:0,lag:Ce(0,0,0),up:Ce(0,1,0),yaw:0,open:1,bank:0,seed:r()*6.28,size:1+r()*.3})),this.o=new fe,this.o.rotation.order="YZX",this.k=new fe,this.o.add(this.k),this.p=Ce(0,0,0),this.gone=!0}call(t){if(t==="dolphins"&&(Object.assign(this.pod,{state:"ride",until:90,k:1}),this.pod.members.forEach((e,i)=>{e.next=.3*i})),t==="whale"&&this.surface(110),t==="gulls")for(let e of this.flock)this.hatch(e),this.settle(e,-25+this.r()*55,e.side*(20+this.r()*22)),e.lag.set(0,0,0),e.open=0}update(t,e){if(this.now=e,!this.warm){this.warm=!0;for(let i of[this.dolphins,this.whale,this.body,this.wing,this.fold])i.visible=!0;return}if(e.battle){this.gone||this.clear();return}this.gone=!1,this.swim(t),this.wander(t),this.fly(t)}clear(){Object.assign(this.pod,{state:"away",until:30}),Object.assign(this.sight,{state:"away",until:90});for(let t of this.flock)t.state="off",t.until=5;for(let t of[this.dolphins,this.whale,this.body,this.wing,this.fold])t.visible=!1;this.gone=!0}puff(t,e,i,s,r,o,a,l,c,u=-Po){let d=.93*(this.effects.light??1);this.effects.smoke.spawn({pos:Ce(t,e,i),vel:Ce(s,r,o),acc:Ce(0,u,0),drag:.9,age:0,life:l,fadeIn:.04,size0:a*.45,size1:a*1.5,color:[d,d,d],alpha:c,fadePow:1.2})}splash(t,e,i,s,r){let o=this.r,a=this.sea.surfaceAt(t,e);for(let l=0;l<i;l++)this.puff(t+(o()-.5)*.7,a,e+(o()-.5)*.4,(o()-.5)*1.6-r*.4,s*(.4+o()*.8),(o()-.5)*1.8,.35+o()*.3,.45+o()*.35,.65)}swim(t){let e=this.pod,i=this.now,s=this.r,r=i.speed>2&&i.quiet&&i.night<.9;if(e.until-=t,e.state==="away"&&e.until<=0&&r){e.state="come",e.k=0,e.side=s()<.5?1:-1;for(let u of e.members)u.next=.3+s()*2}else e.state==="come"?(e.k=Math.min(1,e.k+t/13),e.k===1&&(e.state="ride",e.until=45+s()*45)):e.state==="ride"&&(e.until<=0||!r)?e.state="leave":e.state==="leave"&&(e.k=Math.max(0,e.k-t/14),e.k===0&&(e.state="away",e.until=50+s()*70));let o=this.dolphins;if(o.visible=e.state!=="away",!o.visible)return;let a=e.k*e.k*(3-2*e.k),l=6*e.k*(1-e.k)*(e.state==="come"?1/13:e.state==="leave"?-1/14:0),c=e.state==="leave"?10:46;e.members.forEach((u,d)=>{if(u.next-=t,!u.leap&&u.next<=0&&!(e.state==="leave"&&e.k<.25)){let M=e.members[d-2];if(M?.leap&&M.leap.t<0&&s()<.6)u.leap={...M.leap,t:M.leap.t-.12};else if(s()<bp((i.speed-2)/3,.15,.6)){let E=4.1+s()*1.5;u.leap={T:E/Po,v:E,high:!0,t:0}}else u.leap={T:.62,high:!1,t:0};u.leap.lead??=u.leap.T+.45,u.leap.t||(u.leap.t=-u.leap.lead)}let p=u.leap,m=-3,g=0,v=0,f=0;if(p){let M=p.t;p.t+=t;let E=p.t,R=Math.abs(E);if(p.high?(m=p.v*p.v/(2*Po)-Po*E*E/2-.05,g=-Po*E,v=Po):(m=-.07-.95*E*E,g=-1.9*E,v=1.9),f=Math.sign(E)*(R<p.T?R:p.T*Math.exp((p.T-R)/.8))*1.4,p.high&&M<-p.T&&E>=-p.T&&this.splash(u.pos.x+.6,u.pos.z,4,2.2,i.speed),p.high&&M<p.T&&E>=p.T&&this.splash(u.pos.x+.9,u.pos.z,9,3.4,i.speed),!p.high&&M<0&&E>=0)for(let P=0;P<2;P++)this.puff(u.pos.x+.7,u.pos.y+.3,u.pos.z,-i.speed*.5,1.6+s(),(s()-.5)*.4,.22,.5,.35,-2);E>p.lead&&(u.leap=null,u.next=.6+s()*3.2)}let h=Math.sign(u.z),x=1-a,_=e.side===h?1:.35;u.pos.x=u.x-c*x+f+.7*Math.sin(this.beat*.31+u.seed),u.pos.z=u.z+h*((26+34*_)*x+.45+.45*Math.sin(this.beat*.23+u.seed*2));let y=Math.max(.5,i.speed+c*l),b=-h*(26+34*_)*l;if(u.pos.y=this.sea.surfaceAt(u.pos.x,u.pos.z)+m,u.shown=m>-.95,!u.shown){o.setMatrixAt(d,Pn);return}let w=this.o,S=Math.max(3.5,Math.hypot(y,b))+(p.high?1.4:0);w.position.copy(u.pos),w.scale.setScalar(u.size),w.rotation.set(.12*Math.sin(this.beat*.9+u.seed),Math.atan2(-b,y),Math.atan2(g,S)),w.updateMatrixWorld(!0),o.setMatrixAt(d,w.matrixWorld),o.bend.setXYZ(d,this.beat*13+u.seed,p.high?.05:.09,Math.min(.55,v/(S*S)))}),this.beat+=t,o.instanceMatrix.needsUpdate=o.bend.needsUpdate=!0}beat=0;surface(t){let e=this.r;Object.assign(this.sight,{state:"up",t:0,x:t??150+e()*60,z:(e()<.5?-1:1)*(85+e()*60),blows:5+Math.floor(e()*3),blow:2.5})}wander(t){let e=this.sight,i=this.now,s=this.r,r=this.whale;if(e.state==="away"){e.until-=t,r.visible=!1,e.until<=0&&i.speed>1&&i.quiet&&i.night<.9&&i.far>600&&this.surface();return}e.t+=t,e.x+=(1.1-i.speed)*t;let o=Io(-3.4,-.75,Ne(e.t,0,4)),a=Io(.16,0,Ne(e.t,0,5)),l=0,c=.12;if(e.state==="up"&&(e.blow-=t,e.blow<=0&&(e.blows-- >0?(e.blow=9+s()*3,e.breath=1,this.onBlow?.(e.pos)):(e.state="dive",e.d=0)),(e.x<-190||!i.quiet||i.night>=.9)&&(e.state="dive",e.d=0)),e.state==="dive"){let d=e.d+=t;if(l=.13*Ne(d,0,3.5)*(1-Ne(d,4.2,8)),a=-.32*Ne(d,1,4)-1*Ne(d,3.6,8),o=-.75+.5*Ne(d,0,2.5)-4.4*Ne(d,3.4,8)-1.5*Math.max(0,d-7.4)**1.15,c=.12*(1-Ne(d,0,2)),d>8&&d-t<=8&&this.splash(e.x,e.z,6,1.6,i.speed),d>13){e.state="away",e.until=150+s()*150,r.visible=!1;return}}if(e.level=Io(e.level??0,this.sea.surfaceAt(e.x,e.z),e.t<.1?1:1-Math.exp(-t*1.2)),e.pos.set(e.x,e.level+o,e.z),e.breath>0)for(e.breath-=t/1.1,e.due=(e.due??0)+t*45;e.due>=1;e.due--)this.puff(e.x+7,e.pos.y+1.6,e.z-.4,2.6+s()*1.6-i.speed*.6,5+s()*2.6,-1.6-s()*1.2,1.5+s()*1,1.7+s()*.9,.5,-3.2);let u=this.o;u.position.copy(e.pos),u.rotation.set(0,0,a),u.scale.setScalar(1),u.updateMatrixWorld(!0),r.visible=!0,r.setMatrixAt(0,u.matrixWorld),r.bend.setXYZ(0,e.t*1.3,c,l),r.instanceMatrix.needsUpdate=r.bend.needsUpdate=!0}hatch(t){let e=this.r;t.pos.set(-60+e()*160,14+e()*10,t.side*(190+e()*60)),t.vel.set(4,0,-t.side*8),t.open=1,t.state="air",t.until=8+e()*14,this.roam(t)}roam(t){let e=this.r;t.aim.set(-45+e()*110,2.5+e()*9,t.side*(28+e()*34)),t.turn=3+e()*4}settle(t,e,i){t.state="sit",t.until=25+this.r()*50,t.x=e,t.z=i,t.lag.copy(t.pos).sub(this.sea.float(e,i,this.p))}fly(t){let e=this.now,i=this.r,s=e.night<.9,r=s&&e.quiet&&e.rain<.3&&e.waves<1.9,o=!1;this.flock.forEach((a,l)=>{if(a.until-=t,a.state==="off")if(a.until<=0&&r)this.hatch(a);else{this.body.setMatrixAt(l,Pn),this.fold.setMatrixAt(l,Pn),this.wing.setMatrixAt(l*2,Pn),this.wing.setMatrixAt(l*2+1,Pn);return}o=!0;let c=this.o,u=this.k,d=this.p,p=0,m=0;if(a.state==="sit"){a.x-=e.speed*t,a.lag.multiplyScalar(Math.exp(-t*5)),this.sea.float(a.x,a.z,d);let v=.5,f=Ce(d.x+v,this.sea.surfaceAt(d.x+v,d.z),d.z).sub(d),h=Ce(d.x,this.sea.surfaceAt(d.x,d.z+v),d.z+v).sub(d);a.up.lerp(h.cross(f).normalize(),1-Math.exp(-t*4)).normalize(),a.pos.copy(d).add(a.lag),a.pos.y+=mx*a.size,a.open=Math.max(0,a.open-t*1.8),a.yaw+=.12*Math.sin(this.beatOf(a)*.4)*t,a.bank*=Math.exp(-t*5),p=-.7*a.open,(a.until<=0||!r||a.x<-100)&&(a.state="air",a.until=10+i()*16,a.vel.set(3-e.speed,3.2,a.side),this.roam(a),a.aim.x=20+i()*50,a.aim.y=7+i()*6,a.turn=7)}else{let v=Ce(0,0,0),f=a.state==="land";if(f){a.x-=e.speed*t,this.sea.float(a.x,a.z,d),d.y+=mx*a.size,v.copy(d).sub(a.pos);let x=v.length();v.multiplyScalar(Math.min(11,1.1*x+1)/Math.max(x,.01)),v.x-=e.speed,v.y=Math.max(v.y,-2.6),p=x<6?-.45+.5*Math.sin(this.beatOf(a)*13):.1,m=.45*(1-Ne(x,1,7)),x<.3?this.settle(a,a.x,a.z):r||(a.state="air",a.until=10,this.roam(a))}else{a.turn-=t,!s||!e.quiet?(a.aim.set(a.pos.x+40,20,a.side*400),a.turn=9,(Math.abs(a.pos.z)>260||!s)&&(a.state="off",a.until=15+i()*25)):a.until<=0&&r?(a.state="land",a.x=-5+i()*55+e.speed*5,a.z=a.side*(20+i()*26)):(a.turn<=0||a.aim.distanceTo(a.pos)<7)&&this.roam(a),v.copy(a.aim).sub(a.pos).setLength(9.5);let x=Math.sin(this.beatOf(a)*.6);p=.1+.5*Math.sin(this.beatOf(a)*9)*Ne(x+Math.max(0,a.vel.y)*.7,0,.8)}let h=a.yaw;if(a.vel.lerp(v,1-Math.exp(-t*(f?2.4:1.3))),a.pos.addScaledVector(a.vel,t),a.state!=="sit"){a.pos.y=Math.max(a.pos.y,this.sea.surfaceAt(a.pos.x,a.pos.z)+(f?.03:.6)),a.open=Math.min(1,a.open+t*4),(a.vel.x+e.speed||a.vel.z)&&(a.yaw=Math.atan2(-a.vel.z,a.vel.x+e.speed));let x=Math.atan2(Math.sin(a.yaw-h),Math.cos(a.yaw-h))/Math.max(t,.001);a.bank+=(bp(-x*.6,-.8,.8)-a.bank)*(1-Math.exp(-t*3)),m+=bp(a.vel.y*.05,-.3,.35)}a.up.set(0,1,0)}c.position.copy(a.pos),c.scale.setScalar(a.size),c.quaternion.setFromUnitVectors(yl,a.up).multiply(c2.setFromEuler(h2.set(a.bank,a.yaw,m,"YZX"))),u.rotation.set(0,0,0),u.scale.set(1,1,1),c.updateMatrixWorld(!0),this.body.setMatrixAt(l,a.open<.25?Pn:c.matrixWorld),this.fold.setMatrixAt(l,a.open<.25?c.matrixWorld:Pn);let g=Ne(a.open,.2,.9);for(let[v,f]of[[0,-p],[1,Math.PI+p]]){if(a.open<.25){this.wing.setMatrixAt(l*2+v,Pn);continue}u.rotation.set(f,0,0),u.scale.set(1,1,Io(.15,1,g)),u.updateMatrixWorld(!0),this.wing.setMatrixAt(l*2+v,u.matrixWorld)}}),this.wings+=t;for(let a of[this.body,this.wing,this.fold])a.visible=o,a.instanceMatrix.needsUpdate=!0}wings=0;beatOf(t){return this.wings+t.seed}},c2=new Ve,h2=new an;var $i=(n,t)=>n+Math.random()*(t-n),ld=class{constructor(){this.on=!1,this.ctx=null,this.creakIn=2,this.gullIn=6}setOn(t){this.on=t,t&&!this.ctx&&this.build(),this.ctx&&(t&&this.ctx.resume(),this.master.gain.setTargetAtTime(t?.8:0,this.ctx.currentTime,.15),clearTimeout(this.rest),t||(this.rest=setTimeout(()=>this.ctx.suspend(),900)))}build(){let t=this.ctx=new(window.AudioContext||window.webkitAudioContext);this.master=t.createGain(),this.master.gain.value=0;let e=t.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=8,this.master.connect(e).connect(t.destination),this.meter=t.createAnalyser(),e.connect(this.meter),this.muffle=t.createBiquadFilter(),this.muffle.type="lowpass",this.muffle.frequency.value=18e3,this.air=t.createGain(),this.air.connect(this.muffle).connect(this.master),this.below=t.createGain(),this.below.gain.value=.25,this.below.connect(this.master);let i=t.sampleRate*5;this.white=t.createBuffer(1,i,t.sampleRate),this.brown=t.createBuffer(1,i,t.sampleRate);let s=this.white.getChannelData(0),r=this.brown.getChannelData(0),o=0;for(let c=0;c<i;c++)s[c]=Math.random()*2-1,o=(o+.02*s[c])/1.02,r[c]=o*3.5;let a=t.sampleRate>>2;for(let c of[s,r])for(let u=0;u<a;u++){let d=u/a;c[i-a+u]=c[i-a+u]*Math.sqrt(1-d)+c[u]*Math.sqrt(d)}let l=(c,u,d,p,m)=>{let g=t.createBufferSource(),v=t.createBiquadFilter(),f=t.createGain();return g.buffer=c,g.loop=!0,g.loopStart=.25,g.loopEnd=5,v.type=u,v.frequency.value=d,v.Q.value=p,f.gain.value=0,g.connect(v).connect(f).connect(m),g.start(0,$i(.3,4)),{f:v.frequency,g:f.gain}};this.beds={sea:l(this.brown,"lowpass",520,.3,this.air),hiss:l(this.white,"bandpass",1500,.4,this.air),wash:l(this.white,"bandpass",700,.5,this.air),wind:l(this.white,"bandpass",320,.9,this.air),rigging:l(this.white,"bandpass",760,14,this.air),rain:l(this.white,"highpass",2600,.3,this.air),hull:l(this.brown,"lowpass",190,.6,this.below)},document.addEventListener("visibilitychange",()=>{this.on&&(document.hidden?t.suspend():t.resume())})}update(t,e){if(!this.on)return;let i=this.ctx.currentTime,s=this.beds,r=(u,d,p=.4)=>u.setTargetAtTime(d,i,p),o=.8+.2*Math.sin(i*.37)+.16*Math.sin(i*.91+1),a=.75+.25*e.crest;r(this.muffle.frequency,e.under?420:18e3,.2),r(this.air.gain,e.under?.75:1),r(this.below.gain,e.under?1:.22);let l=Math.min(1,e.wind/20),c=Math.min(1,e.waves/3.5);r(s.sea.g,(.1+.5*c)*a),r(s.hiss.g,(.012+.07*c)*a*a),r(s.wash.g,.09*Math.min(1,e.speed/4.5)*a),r(s.wash.f,550+90*e.speed),r(s.wind.g,.02+.55*l*l*o),r(s.wind.f,240+420*l*o),r(s.rigging.g,.9*Math.max(0,l-.35)**1.5*o),r(s.rigging.f,560+520*l*o),r(s.rain.g,.13*e.rain),r(s.hull.g,.25+.6*c*a),this.creakIn-=t*(.5+Math.min(3,Math.abs(e.roll)*22+c)),this.creakIn<=0&&(this.creakIn=$i(1.2,4.5),this.creak()),this.gullIn-=t,this.gullIn<=0&&(this.gullIn=$i(7,24),!e.night&&e.rain<.3&&this.gull())}shape(t,e,i=this.ctx.currentTime){let s=this.ctx.createGain();s.gain.setValueAtTime(1e-4,i);for(let[r,o]of t)s.gain.exponentialRampToValueAtTime(Math.max(o,1e-4),i+r);return s.connect(e),s}burst(t,e,i,s,r,o,a,l=this.ctx.currentTime){let c=this.ctx.createBufferSource(),u=this.ctx.createBiquadFilter();c.buffer=t,c.loop=!0,u.type=e,u.frequency.setValueAtTime(i,l),u.frequency.exponentialRampToValueAtTime(s,l+r),c.connect(u).connect(this.shape(o,a,l)),c.start(l,$i(0,4)),c.stop(l+r+.1)}tone(t,e,i,s,r,o,a=this.ctx.currentTime){let l=this.ctx.createOscillator();l.type=t,l.frequency.setValueAtTime(e,a),l.frequency.exponentialRampToValueAtTime(i,a+s),l.connect(this.shape(r,o,a)),l.start(a),l.stop(a+s+.05)}creak(){let t=this.ctx,e=t.currentTime,i=$i(.35,1.1),s=t.createOscillator(),r=t.createBiquadFilter(),o=$i(.05,.16);s.type="sawtooth",s.frequency.setValueAtTime($i(28,60),e);for(let a=1;a<=6;a++)s.frequency.linearRampToValueAtTime($i(30,95),e+i*a/6);r.type="bandpass",r.Q.value=7,r.frequency.setValueAtTime($i(330,720),e),r.frequency.linearRampToValueAtTime($i(330,720),e+i),s.connect(r).connect(this.shape([[i*.25,o],[i*.8,o*.6],[i,1e-4]],this.below,e)),s.start(e),s.stop(e+i+.05)}gull(){let t=this.ctx.currentTime,e=2+Math.floor($i(0,4)),i=$i(.9,1.2),s=$i(.008,.028);for(let r=0;r<e;r++){let o=t+r*$i(.33,.42);this.tone("triangle",1500*i,850*i,.28,[[.05,s],[.16,s*.7],[.28,1e-4]],this.air,o),this.tone("sawtooth",1480*i,860*i,.26,[[.05,s*.25],[.26,1e-4]],this.air,o)}}blow(t){if(!this.on)return;let e=.16*t;this.burst(this.white,"bandpass",900,420,1.3,[[.09,e],[.5,e*.45],[1.3,1e-4]],this.air)}gun(t=1){if(!this.on)return;let e=.55*t;this.burst(this.white,"lowpass",3800,140,.5,[[.004,e],[.12,e*.3],[.5,1e-4]],this.air),this.burst(this.brown,"lowpass",500,60,2.4,[[.01,e*1.6],[.5,e*.5],[2.4,1e-4]],this.air),this.tone("sine",92,30,.7,[[.006,e*1.5],[.7,1e-4]],this.air)}musket(){this.on&&this.burst(this.white,"bandpass",2600,700,.16,[[.002,.2],[.03,.06],[.16,1e-4]],this.air)}bell(){if(this.on)for(let[t,e,i]of[[.5,.05,3.4],[1,.17,3],[1.19,.08,2.4],[1.5,.06,1.9],[2,.1,1.6],[2.74,.05,.9],[4.07,.03,.5]])this.tone("sine",620*t,619*t,i,[[.003,e],[i,1e-4]],this.air)}thunder(t,e){if(!this.on)return;let i=this.ctx.currentTime+t,s=.9*Math.min(1,e);e>.8&&this.burst(this.white,"lowpass",2600,200,.7,[[.01,s*.4],[.7,1e-4]],this.air,i),this.burst(this.brown,"lowpass",260,60,5.5,[[.08,s],[.7,s*.35],[1.3,s*.8],[2.4,s*.3],[3.1,s*.45],[5.5,1e-4]],this.air,i)}level(){if(!this.ctx)return 0;let t=new Float32Array(this.meter.fftSize);return this.meter.getFloatTimeDomainData(t),Math.sqrt(t.reduce((e,i)=>e+i*i,0)/t.length)}};var u2=32;function d2(){let n=new URLSearchParams(location.search),t=matchMedia("(pointer: coarse)").matches,e=t&&Math.min(screen.width,screen.height)<900?"low":"high",i=n.get("quality")||localStorage.getItem("victory-quality")||e,s=new Rh({antialias:i!=="low",preserveDrawingBuffer:n.has("shot")});if(s.setPixelRatio(Math.min(window.devicePixelRatio,i==="high"?2:i==="medium"?1.5:1)),s.setSize(window.innerWidth,window.innerHeight),s.toneMapping=Js,s.toneMappingExposure=.55,s.shadowMap.enabled=!0,s.shadowMap.type=Zs,document.getElementById("app").appendChild(s.domElement),Om(s,e==="low"?512:1024),n.has("models")){lx(n,s);return}let r=new yn,o=new ui(40,window.innerWidth/window.innerHeight,.15,9e3);r.userData.camera=o;let a=null,l=new Yh(s,r),c=l.sun;l.setTime("day");let u=r.environment,d=new ru(u,e==="low");r.add(d.mesh);let p=new Fu(r,l,e==="low"),m=new ld;p.onThunder=(H,Mt)=>m.thunder(H,Mt);let g=new ku(r,d,e==="low");r.add(g.root);let v=new rd(r,d,g.effects),f=new ad(r,d,g.effects,e==="low");f.onBlow=H=>m.blow(re.clamp(40/o.position.distanceTo(H),.05,1)),g.effects.onMusket=()=>m.musket(),g.fittings.onStroke=()=>m.bell(),g.effects.onShot=H=>m.gun(G.active?.8:re.clamp(60/o.position.distanceTo(H),.06,1));let h=document.getElementById("info");function x(H){h.innerHTML=`<span class="close">\xD7</span><h2>${H.name}</h2><div class="deck">${Za[H.deck]}</div>
      <div>${H.note}</div>${H.source?`<div class="src">Source: ${H.source}</div>`:""}`,h.style.display="block",h.querySelector(".close").onclick=()=>{h.style.display="none"}}let _=new Gu(g.body,document.body,H=>G.active?x(H):U(H));g.clearables.push(_);let y=new Ja(_,g);_.setCleared(g.isCleared);let b=new Bu(g,c,_),w=new Xh(o,s.domElement);w.enableDamping=!0,w.dampingFactor=.08,w.maxPolarAngle=Math.PI*.495,w.minDistance=.8,w.maxDistance=600;let S={quarter:[[78,24,96],[0,22,0]],broadside:[[4,18,132],[2,24,0]],bow:[[92,14,34],[12,20,0]],stern:[[-84,20,-46],[-14,16,0]],deck:[[-21,15.5,7],[10,9,0]],aloft:[[30,76,52],[0,30,0]],galleries:[[-44,9,24],[-26,7,0]],head:[[44,9,16],[30,8,0]],inside:[[-26,34,46],[0,2,0]]},M=!0;function E(H,Mt=!1){let gt=S[H];if(!gt)return;let Ht=new T(...gt[0]),Xt=new T(...gt[1]);Mt?(o.position.copy(Ht),w.target.copy(Xt)):R={p0:o.position.clone(),t0:w.target.clone(),p1:Ht,t1:Xt,k:0}}let R=null,P=n.get("ui")==="0"?null:new Ou({onPose:H=>{g.setPose(H),K==="day"&&tt("day");let Mt=Yi[H].wind;Mt&&L(Mt.dir,Mt.str)},onTour:()=>it.start(),onBattle:()=>it.start(0,{stops:gl}),onWeather:H=>B(H),onSound:H=>m.setOn(H),onView:H=>E(H),onFire:H=>g.fireBroadside(H),onWind:(H,Mt)=>g.setWind(H,Mt),wind:{dir:+(n.get("wind")??-135),str:+(n.get("windStr")??.6)},levels:Object.keys(dp),onLevel:H=>{O(!1),N(H)},rooms:Object.entries(Za).map(([H,Mt])=>[Mt,en.filter(gt=>gt.deck===H).map(gt=>gt.name)]),onRoom:H=>{let Mt=en.find(gt=>gt.name===H);Mt?U(Mt):O()},onWhole:H=>G.setWhole(H),onLabels:H=>_.setEnabled(H),onCut:H=>{O(!1),b.setCut(H)},onXray:H=>b.setXray(H),onMode:H=>J(H),onTime:H=>tt(H),onQuality:H=>ct(H),touch:t,poses:g.poseNames(),views:Object.keys(S)});function L(H,Mt,gt=!1){g.setWind(H,Mt,gt),P?.windSet(H,Mt)}function N(H){b.setLevel(H),_.setLevel(H),P?.setLevel(H)}let I=null;function U(H,Mt=!1){if(x(H),G.active){G.goTo(H),P?.setRoom("");return}I??={level:b.level,cutZ:b.cutZ},b.xray&&b.setXray(!1),b.setCutPlane(1e5,1);let gt=Jh(H),Ht=gt.lo.clone().add(gt.hi).multiplyScalar(.5);Ht.y+=gt.deck.x+gt.deck.y*Ht.x,b.setLevel("all"),b.openBox(gt),P?.setLevel("all"),_.setLevel(Uh[H.deck]),_.setHere(H.name),g.stock.setWhole(H.deck),P?.setRoom(H.name);let Xt=o.position.clone().sub(w.target).setY(0),Yt=(Xt.z<0?-1:1)*re.degToRad(Xt.x<0?125:55),ue=re.clamp(Math.max(gt.hi.x-gt.lo.x,gt.hi.z-gt.lo.z)*2.6,24,44),ne=.7,ve=new T(Math.cos(Yt)*Math.cos(ne),Math.sin(ne),Math.sin(Yt)*Math.cos(ne)).multiplyScalar(ue).add(Ht);Mt?(o.position.copy(ve),w.target.copy(Ht)):R={p0:o.position.clone(),t0:w.target.clone(),p1:ve,t1:Ht,k:0}}function O(H=!0){I&&(b.openBox(null),_.setHere(null),g.stock.setWhole(null),P?.setRoom(""),h.style.display="none",H&&(N(I.level),b.setCutPlane(I.cutZ,1)),I=null)}window.addEventListener("keydown",H=>{H.code==="Escape"&&!G.active&&!it.active&&O()});function B(H,Mt=!1){p.set(H,Mt),P?.setWeather(p.name)}let G=new Xu({ship:g,cut:b,rooms:_,renderer:s,ui:P,onWind:(H,Mt)=>L(H,Mt)});l.nightMaterials.push(...g.nightMaterials);let W=new $h(g,g.lanterns),K="day";function tt(H){K=H,l.setTime(H,d,Yi[g.pose].sun),g.wake.uniforms.uLight.value=l.light*(l.night>.9?.45:1),g.effects.light=l.light,g.night=l.night,d.uniforms.uLight.value=l.light,d.deep.material.color.set("#0b2f40").multiplyScalar(l.light),P?.setTime(H),a&&Et()}function J(H){H==="sailor"&&!G.active&&(O(),G.enter(),w.enabled=!1),H==="free"&&G.active&&(G.exit(),w.enabled=!0)}P?.setMode("free");let it=new id({ship:g,camera:o,canvas:s.domElement,target:w.target,save(){let H=G.active;J("free"),O(),R=null;let Mt={weather:p.name,pose:g.pose,wind:{...g.windTarget},time:K,level:b.level,cutZ:b.cutZ,xray:b.xray,p:o.position.clone(),t:w.target.clone(),fov:o.fov};return h.style.display="none",w.enabled=!1,Mt.xray&&b.setXray(!1),b.setCutPlane(1e5,1),N("all"),B("auto",!0),()=>{B(Mt.weather,!0),g.stock.setWhole(null),v.set(null),g.damage.set(),g.readyGuns(),g.setPose(Mt.pose,!0),P?.setPose(Mt.pose),L(Mt.wind.dir,Mt.wind.str,!0),tt(Mt.time),N(Mt.level),b.setCutPlane(Mt.cutZ,1),Mt.xray&&b.setXray(!0),o.position.copy(Mt.p),w.target.copy(Mt.t),o.fov=Mt.fov,o.clearViewOffset(),w.enabled=!0,H&&J("sailor")}},state(H,Mt){v.set(H.fleet??null),g.damage.set(H.hurt);let gt=g.pose!==H.pose;(gt||Mt&&g.tween)&&g.setPose(H.pose,Mt),g.readyGuns(),L(...H.wind,Mt),(gt||K!==H.time)&&tt(H.time),g.stock.setWhole(H.whole??H.deck??null)}});g.setPose(n.get("pose")||"sail",!0);{let H=Yi[g.pose].wind,Mt=+(n.get("wind")??H?.dir??-135),gt=+(n.get("windStr")??H?.str??.6);g.setWind(Mt,gt,!0),P?.windSet(Mt,gt)}if(tt(n.get("time")||"day"),E(n.get("view")||"quarter",!0),n.has("cam")){let H=n.get("cam").split(",").map(Number);o.position.set(H[0],H[1],H[2]),w.target.set(H[3],H[4],H[5])}if(P?.setPose(g.pose),B(n.get("weather")||"auto",!0),n.has("level")&&(b.setLevel(n.get("level")),_.setLevel(n.get("level")),P?.setLevel(n.get("level"))),n.has("cut")&&b.setCut(+n.get("cut")),n.has("room")){let H=en.find(Mt=>Mt.name.toLowerCase().startsWith(n.get("room").toLowerCase()));H&&U(H,!0)}n.has("xray")&&b.setXray(!0),n.has("fire")&&setTimeout(()=>g.fireBroadside(n.get("fire")==="port"?-1:1),300),n.get("mode")==="sailor"&&(n.has("peel")&&G.setWhole(!1),n.has("sx")&&(G.sailor.x=+n.get("sx"),G.sailor.z=+n.get("sz"),G.sailor.level=n.get("sl")||"qd"),n.has("zoom")&&(G.zoom=+n.get("zoom")),J("sailor"),P?.setMode("sailor")),n.has("sealife")&&f.call(n.get("sealife")),a=new td(s,r,o);function ct(H){i=H,localStorage.setItem("victory-quality",H),s.setPixelRatio(Math.min(window.devicePixelRatio,H==="high"?2:H==="medium"?1.5:1)),s.setSize(window.innerWidth,window.innerHeight),a.setSize(window.innerWidth,window.innerHeight),a.aoWanted=H==="high";let Mt=H==="low"?0:4;for(let Ht of[a.composer.renderTarget1,a.composer.renderTarget2])Ht.samples!==Mt&&(Ht.samples=Mt,Ht.dispose());s.shadowMap.enabled=H!=="low",g.stock.setSparse(H==="low"),Rn.uRoomDither.value=H==="low"?1:0;let gt=H==="high"?4096:2048;l.sun.shadow.mapSize.x!==gt&&(l.sun.shadow.mapSize.set(gt,gt),l.sun.shadow.map?.dispose(),l.sun.shadow.map=null),r.traverse(Ht=>{if(Ht.material)for(let Xt of[].concat(Ht.material))Xt.needsUpdate=!0}),P?.setQuality(H)}function Et(){a.bloom.enabled=l.night>.9&&i!=="low",a.bloom.threshold=.75,a.bloom.strength=.55}Et(),ct(i),n.has("battle")?it.start(re.clamp(Math.round(+n.get("battle")||1),1,gl.length)-1,{cut:!0,paused:n.has("shot"),stops:gl}):n.has("tour")&&it.start(re.clamp(Math.round(+n.get("tour")||1),1,it.stops.length)-1,{cut:!0,paused:n.has("shot")}),window.addEventListener("resize",()=>{o.aspect=window.innerWidth/window.innerHeight,o.updateProjectionMatrix(),s.setSize(window.innerWidth,window.innerHeight),a.setSize(window.innerWidth,window.innerHeight)});let Lt=new Ma,Y=n.has("t")?parseFloat(n.get("t")):null,Z=Y??0,dt=0;function Ut(){let H=Math.min(Lt.getDelta(),.05);if(Z=Y??Z+H,g.update(Z,Y!=null?1/30:H),it.update(H),it.active&&v.ships.length){let ne=it.shown,ve=g.W.apparent.clone().multiplyScalar(.5);v.update(it.t,Z),ne.shoot&&!it.paused&&v.shoot(H,ne.shoot,ve),ne.snipe&&!it.paused&&v.snipe(H,ve)}g.strollers.sailor=G.active?G.sailor:null,g.strollers.eye=it.active||G.eyes?g.body.worldToLocal((G.eyes?G.camera:o).position.clone()):null,b.update(G.active?G.camera:o);{let ne=G.active?G.sailor:b.inboard?Ja.under(b.eye):null,ve=g.strollers.men.filter(_e=>_e.placed&&!_e.on);y.update(Math.min(H,.1),ne?[ne,...ve]:ve,it.active)}if(d.update(Z,g.distance),f.update(Y!=null?0:H,{speed:g.W.speed,waves:g.W.waveScale,night:l.night,rain:p.now.rain,far:p.now.far,quiet:!g.isCleared,battle:v.ships.length>0}),R){R.k=Math.min(1,R.k+H/1.6);let ne=R.k<.5?2*R.k**2:1-(-2*R.k+2)**2/2;o.position.lerpVectors(R.p0,R.p1,ne),w.target.lerpVectors(R.t0,R.t1,ne),R.k>=1&&(R=null)}let Mt=G.active?G.camera:o,gt=b.inboard||G.active&&!["qd","poop"].includes(G.sailor.level);p.update(Y!=null?1/30:H,{wind:g.windNow.str,windVec:g.W.apparent,eye:G.active&&!G.eyes?G.focus:Mt.position,under:gt}),l.sky.material.uniforms.time.value=Z*6;{let ne=g.portsOpen,ve=b.uniforms;ve.uPortOpen.value.set(ne*g.carry.lowerPorts,ne,ne),ve.uPortSky.value.set("#dfe8f2").lerp(l.sun.color,.25).multiplyScalar(l.light*u2*(1-.35*p.now.grey)),g.rain=p.now.rain}b.uniforms.uWet.value=d.uniforms.uRain.value=Math.min(1,p.now.rain*1.5),m.update(H,{wind:g.W.U,speed:g.W.speed,waves:g.W.waveScale,rain:p.now.rain,roll:g.root.rotation.x,under:gt,night:l.night>.9,crest:Math.sin(Z*.8)*.5+Math.sin(Z*.53)*.5});let Ht=G.active?G.sailor.figure.position.clone():g.body.worldToLocal(w.target.clone()),Xt=b.inboard&&!b.active&&!b.xray&&(!G.active||G.eyes)?1:0,Yt=b.uniforms.uBelow;Yt.value+=(1-Xt-Yt.value)*(Y!=null?1:1-Math.exp(-H*3)),W.day=g.portsOpen*l.light,W.update(H,Xt?b.eye:Ht,l.night,b.uniforms.uCutY.value,1-Yt.value,!b.active&&!b.xray&&!b.inboard&&(!G.active||G.eyes),b.opened*Rn.uRoomLit.value);let ue=o;G.active?(G.update(Y!=null?1/30:H),ue=G.camera):it.active||w.update(),il.uSunView.value.copy(l.sun.position).normalize().transformDirection(ue.matrixWorldInverse),il.uSunCol.value.copy(l.sun.color).multiplyScalar(l.sun.intensity/3.2),b.look(ue,l.sun.position.clone().sub(l.sun.target.position),Y!=null?1/30:H),a.setCamera(ue),a.render(b.active||b.xray,b.inboard,Math.min(1,Math.max(0,g.effects.smoke.list.length-150)/300+Math.max(0,1-p.now.far/1300)*(b.inboard?0:1))),_.render(r,ue,window.innerWidth,window.innerHeight),dt++%15===0&&P?.report(g),dt===3&&(window.__ready=!0),requestAnimationFrame(Ut)}Ut();let _t=document.getElementById("loading");_t&&(_t.classList.add("done"),setTimeout(()=>_t.remove(),700)),window.__victory={HATCHES:bi,doors:y,rooms:_,ship:g,camera:o,controls:w,scene:r,setView:E,cut:b,iso:G,tour:it,BATTLE:gl,fleet:v,life:f,weather:p,sound:m,env:l,sea:d,setMode:J,ROOMS:en,post:a,clashes:()=>Jg(g),clearance:()=>up(g)}}requestAnimationFrame(()=>setTimeout(()=>Bm().then(d2).catch(n=>{console.error(n);let t=document.getElementById("loading");t&&(t.innerHTML=`The ship could not be loaded<small>${n.message}</small>`)}),30));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
