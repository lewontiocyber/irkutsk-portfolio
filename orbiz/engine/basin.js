(()=>{var Nn=0,ws=1;var Ei=1;var yi=100;var wi=204,vi=205;var Li=0,Oi=1,Vi=2,nn=3,ki=4,Hi=5,Qi=6,Gi=7,vs=0;var Wi=300;var Si=1e3,$t=1001,Ti=1002;var Ss=1006;var Ts=1008;var bs=1009;var Bs=1015;var Cs=1023;var sn=2300,zn=2301,Fn=2302,bi=2400,Bi=2401,Ci=2402;var Rs=0;var Yi="",Fe="srgb",Ri="srgb-linear",Ii="linear",Dn="srgb";var wt=7680;var Ui=519;var Fi=35044;var en=2e3,Di=2001;var vt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}},Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ss=1234567,Is=Math.PI/180,Ji=180/Math.PI;function Gt(){let o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Be[o&255]+Be[o>>8&255]+Be[o>>16&255]+Be[o>>24&255]+"-"+Be[e&255]+Be[e>>8&255]+"-"+Be[e>>16&15|64]+Be[e>>24&255]+"-"+Be[t&63|128]+Be[t>>8&255]+"-"+Be[t>>16&255]+Be[t>>24&255]+Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]).toLowerCase()}function te(o,e,t){return Math.max(e,Math.min(t,o))}function Xi(o,e){return(o%e+e)%e}function ar(o,e,t,n,i){return n+(o-e)*(i-n)/(t-e)}function cr(o,e,t){return o!==e?(t-o)/(e-o):0}function tn(o,e,t){return(1-t)*o+t*e}function Ar(o,e,t,n){return tn(o,e,1-Math.exp(-t*n))}function lr(o,e=1){return e-Math.abs(Xi(o,e*2)-e)}function hr(o,e,t){return o<=e?0:o>=t?1:(o=(o-e)/(t-e),o*o*(3-2*o))}function ur(o,e,t){return o<=e?0:o>=t?1:(o=(o-e)/(t-e),o*o*o*(o*(o*6-15)+10))}function dr(o,e){return o+Math.floor(Math.random()*(e-o+1))}function fr(o,e){return o+Math.random()*(e-o)}function pr(o){return o*(.5-Math.random())}function mr(o){o!==void 0&&(ss=o);let e=ss+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function gr(o){return o*Is}function Mr(o){return o*Ji}function xr(o){return(o&o-1)===0&&o!==0}function Er(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function yr(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function wr(o,e,t,n,i){let s=Math.cos,r=Math.sin,A=s(t/2),a=r(t/2),c=s((e+n)/2),l=r((e+n)/2),h=s((e-n)/2),u=r((e-n)/2),d=s((n-e)/2),f=r((n-e)/2);switch(i){case"XYX":o.set(A*l,a*h,a*u,A*c);break;case"YZY":o.set(a*u,A*l,a*h,A*c);break;case"ZXZ":o.set(a*h,a*u,A*l,A*c);break;case"XZX":o.set(A*l,a*f,a*d,A*c);break;case"YXY":o.set(a*d,A*l,a*f,A*c);break;case"ZYZ":o.set(a*f,a*d,A*l,A*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function kt(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Ie(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}var jn={DEG2RAD:Is,RAD2DEG:Ji,generateUUID:Gt,clamp:te,euclideanModulo:Xi,mapLinear:ar,inverseLerp:cr,lerp:tn,damp:Ar,pingpong:lr,smoothstep:hr,smootherstep:ur,randInt:dr,randFloat:fr,randFloatSpread:pr,seededRandom:mr,degToRad:gr,radToDeg:Mr,isPowerOfTwo:xr,ceilPowerOfTwo:Er,floorPowerOfTwo:yr,setQuaternionFromProperEuler:wr,normalize:Ie,denormalize:kt},we=class o{constructor(e=0,t=0){o.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=te(this.x,e.x,t.x),this.y=te(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=te(this.x,e,t),this.y=te(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(te(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,A){let a=n[i+0],c=n[i+1],l=n[i+2],h=n[i+3],u=s[r+0],d=s[r+1],f=s[r+2],p=s[r+3];if(A===0){e[t+0]=a,e[t+1]=c,e[t+2]=l,e[t+3]=h;return}if(A===1){e[t+0]=u,e[t+1]=d,e[t+2]=f,e[t+3]=p;return}if(h!==p||a!==u||c!==d||l!==f){let g=1-A,M=a*u+c*d+l*f+h*p,S=M>=0?1:-1,b=1-M*M;if(b>Number.EPSILON){let B=Math.sqrt(b),R=Math.atan2(B,M*S);g=Math.sin(g*R)/B,A=Math.sin(A*R)/B}let y=A*S;if(a=a*g+u*y,c=c*g+d*y,l=l*g+f*y,h=h*g+p*y,g===1-A){let B=1/Math.sqrt(a*a+c*c+l*l+h*h);a*=B,c*=B,l*=B,h*=B}}e[t]=a,e[t+1]=c,e[t+2]=l,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,r){let A=n[i],a=n[i+1],c=n[i+2],l=n[i+3],h=s[r],u=s[r+1],d=s[r+2],f=s[r+3];return e[t]=A*f+l*h+a*d-c*u,e[t+1]=a*f+l*u+c*h-A*d,e[t+2]=c*f+l*d+A*u-a*h,e[t+3]=l*f-A*h-a*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,r=e._order,A=Math.cos,a=Math.sin,c=A(n/2),l=A(i/2),h=A(s/2),u=a(n/2),d=a(i/2),f=a(s/2);switch(r){case"XYZ":this._x=u*l*h+c*d*f,this._y=c*d*h-u*l*f,this._z=c*l*f+u*d*h,this._w=c*l*h-u*d*f;break;case"YXZ":this._x=u*l*h+c*d*f,this._y=c*d*h-u*l*f,this._z=c*l*f-u*d*h,this._w=c*l*h+u*d*f;break;case"ZXY":this._x=u*l*h-c*d*f,this._y=c*d*h+u*l*f,this._z=c*l*f+u*d*h,this._w=c*l*h-u*d*f;break;case"ZYX":this._x=u*l*h-c*d*f,this._y=c*d*h+u*l*f,this._z=c*l*f-u*d*h,this._w=c*l*h+u*d*f;break;case"YZX":this._x=u*l*h+c*d*f,this._y=c*d*h+u*l*f,this._z=c*l*f-u*d*h,this._w=c*l*h-u*d*f;break;case"XZY":this._x=u*l*h-c*d*f,this._y=c*d*h-u*l*f,this._z=c*l*f+u*d*h,this._w=c*l*h+u*d*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],A=t[5],a=t[9],c=t[2],l=t[6],h=t[10],u=n+A+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(l-a)*d,this._y=(s-c)*d,this._z=(r-i)*d}else if(n>A&&n>h){let d=2*Math.sqrt(1+n-A-h);this._w=(l-a)/d,this._x=.25*d,this._y=(i+r)/d,this._z=(s+c)/d}else if(A>h){let d=2*Math.sqrt(1+A-n-h);this._w=(s-c)/d,this._x=(i+r)/d,this._y=.25*d,this._z=(a+l)/d}else{let d=2*Math.sqrt(1+h-n-A);this._w=(r-i)/d,this._x=(s+c)/d,this._y=(a+l)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(te(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,r=e._w,A=t._x,a=t._y,c=t._z,l=t._w;return this._x=n*l+r*A+i*c-s*a,this._y=i*l+r*a+s*A-n*c,this._z=s*l+r*c+n*a-i*A,this._w=r*l-n*A-i*a-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,r=this._w,A=r*e._w+n*e._x+i*e._y+s*e._z;if(A<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,A=-A):this.copy(e),A>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let a=1-A*A;if(a<=Number.EPSILON){let d=1-t;return this._w=d*r+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(a),l=Math.atan2(c,A),h=Math.sin((1-t)*l)/c,u=Math.sin(t*l)/c;return this._w=r*h+this._w*u,this._x=n*h+this._x*u,this._y=i*h+this._y*u,this._z=s*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},E=class o{constructor(e=0,t=0,n=0){o.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rs.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rs.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,r=e.y,A=e.z,a=e.w,c=2*(r*i-A*n),l=2*(A*t-s*i),h=2*(s*n-r*t);return this.x=t+a*c+r*h-A*l,this.y=n+a*l+A*c-s*h,this.z=i+a*h+s*l-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=te(this.x,e.x,t.x),this.y=te(this.y,e.y,t.y),this.z=te(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=te(this.x,e,t),this.y=te(this.y,e,t),this.z=te(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,r=t.x,A=t.y,a=t.z;return this.x=i*a-s*A,this.y=s*r-n*a,this.z=n*A-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ei.copy(this).projectOnVector(e),this.sub(ei)}reflect(e){return this.sub(ei.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(te(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ei=new E,rs=new nt,q=class o{constructor(e,t,n,i,s,r,A,a,c){o.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,r,A,a,c)}set(e,t,n,i,s,r,A,a,c){let l=this.elements;return l[0]=e,l[1]=i,l[2]=A,l[3]=t,l[4]=s,l[5]=a,l[6]=n,l[7]=r,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],A=n[3],a=n[6],c=n[1],l=n[4],h=n[7],u=n[2],d=n[5],f=n[8],p=i[0],g=i[3],M=i[6],S=i[1],b=i[4],y=i[7],B=i[2],R=i[5],F=i[8];return s[0]=r*p+A*S+a*B,s[3]=r*g+A*b+a*R,s[6]=r*M+A*y+a*F,s[1]=c*p+l*S+h*B,s[4]=c*g+l*b+h*R,s[7]=c*M+l*y+h*F,s[2]=u*p+d*S+f*B,s[5]=u*g+d*b+f*R,s[8]=u*M+d*y+f*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],A=e[5],a=e[6],c=e[7],l=e[8];return t*r*l-t*A*c-n*s*l+n*A*a+i*s*c-i*r*a}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],A=e[5],a=e[6],c=e[7],l=e[8],h=l*r-A*c,u=A*a-l*s,d=c*s-r*a,f=t*h+n*u+i*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/f;return e[0]=h*p,e[1]=(i*c-l*n)*p,e[2]=(A*n-i*r)*p,e[3]=u*p,e[4]=(l*t-i*a)*p,e[5]=(i*s-A*t)*p,e[6]=d*p,e[7]=(n*a-c*t)*p,e[8]=(r*t-n*s)*p,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,A){let a=Math.cos(s),c=Math.sin(s);return this.set(n*a,n*c,-n*(a*r+c*A)+r+e,-i*c,i*a,-i*(-c*r+a*A)+A+t,0,0,1),this}scale(e,t){return this.premultiply(ti.makeScale(e,t)),this}rotate(e){return this.premultiply(ti.makeRotation(-e)),this}translate(e,t){return this.premultiply(ti.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ti=new q;function Us(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Ni(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}var os={};function zi(o){o in os||(os[o]=!0,console.warn(o))}var as=new q().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cs=new q().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vr(){let o={enabled:!0,workingColorSpace:Ri,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Dn&&(i.r=tt(i.r),i.g=tt(i.g),i.b=tt(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Dn&&(i.r=Ht(i.r),i.g=Ht(i.g),i.b=Ht(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Yi?Ii:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return zi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return zi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return o.define({[Ri]:{primaries:e,whitePoint:n,transfer:Ii,toXYZ:as,fromXYZ:cs,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:e,whitePoint:n,transfer:Dn,toXYZ:as,fromXYZ:cs,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),o}var Oe=vr();function tt(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Ht(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}var Ut,Pn=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ut===void 0&&(Ut=Ni("canvas")),Ut.width=e.width,Ut.height=e.height;let i=Ut.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Ut}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ni("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=tt(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(tt(t[n]/255)*255):t[n]=tt(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sr=0,_n=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sr++}),this.uuid=Gt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,A=i.length;r<A;r++)i[r].isDataTexture?s.push(ni(i[r].image)):s.push(ni(i[r]))}else s=ni(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function ni(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?Pn.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Tr=0,ii=new E,St=class o extends vt{constructor(e=o.DEFAULT_IMAGE,t=o.DEFAULT_MAPPING,n=$t,i=$t,s=Ss,r=Ts,A=Cs,a=bs,c=o.DEFAULT_ANISOTROPY,l=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tr++}),this.uuid=Gt(),this.name="",this.source=new _n(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=A,this.internalFormat=null,this.type=a,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new q,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ii).x}get height(){return this.source.getSize(ii).y}get depth(){return this.source.getSize(ii).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wi)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Si:e.x=e.x-Math.floor(e.x);break;case $t:e.x=e.x<0?0:1;break;case Ti:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Si:e.y=e.y-Math.floor(e.y);break;case $t:e.y=e.y<0?0:1;break;case Ti:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};St.DEFAULT_IMAGE=null;St.DEFAULT_MAPPING=Wi;St.DEFAULT_ANISOTROPY=1;var Qt=class o{constructor(e=0,t=0,n=0,i=1){o.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,a=e.elements,c=a[0],l=a[4],h=a[8],u=a[1],d=a[5],f=a[9],p=a[2],g=a[6],M=a[10];if(Math.abs(l-u)<.01&&Math.abs(h-p)<.01&&Math.abs(f-g)<.01){if(Math.abs(l+u)<.1&&Math.abs(h+p)<.1&&Math.abs(f+g)<.1&&Math.abs(c+d+M-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,y=(d+1)/2,B=(M+1)/2,R=(l+u)/4,F=(h+p)/4,U=(f+g)/4;return b>y&&b>B?b<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(b),i=R/n,s=F/n):y>B?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=R/i,s=U/i):B<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(B),n=F/s,i=U/s),this.set(n,i,s,t),this}let S=Math.sqrt((g-f)*(g-f)+(h-p)*(h-p)+(u-l)*(u-l));return Math.abs(S)<.001&&(S=1),this.x=(g-f)/S,this.y=(h-p)/S,this.z=(u-l)/S,this.w=Math.acos((c+d+M-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=te(this.x,e.x,t.x),this.y=te(this.y,e.y,t.y),this.z=te(this.z,e.z,t.z),this.w=te(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=te(this.x,e,t),this.y=te(this.y,e,t),this.z=te(this.z,e,t),this.w=te(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var Je=class{constructor(e=new E(1/0,1/0,1/0),t=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ke.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ke.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ke.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,A=s.count;r<A;r++)e.isMesh===!0?e.getVertexPosition(r,ke):ke.fromBufferAttribute(s,r),ke.applyMatrix4(e.matrixWorld),this.expandByPoint(ke);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pn.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pn.copy(n.boundingBox)),pn.applyMatrix4(e.matrixWorld),this.union(pn)}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ke),ke.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(jt),mn.subVectors(this.max,jt),Ft.subVectors(e.a,jt),Dt.subVectors(e.b,jt),Nt.subVectors(e.c,jt),ct.subVectors(Dt,Ft),At.subVectors(Nt,Dt),xt.subVectors(Ft,Nt);let t=[0,-ct.z,ct.y,0,-At.z,At.y,0,-xt.z,xt.y,ct.z,0,-ct.x,At.z,0,-At.x,xt.z,0,-xt.x,-ct.y,ct.x,0,-At.y,At.x,0,-xt.y,xt.x,0];return!si(t,Ft,Dt,Nt,mn)||(t=[1,0,0,0,1,0,0,0,1],!si(t,Ft,Dt,Nt,mn))?!1:(gn.crossVectors(ct,At),t=[gn.x,gn.y,gn.z],si(t,Ft,Dt,Nt,mn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ke).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ke).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ze[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ze[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ze[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ze[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ze[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ze[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ze[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ze[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ze),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ze=[new E,new E,new E,new E,new E,new E,new E,new E],ke=new E,pn=new Je,Ft=new E,Dt=new E,Nt=new E,ct=new E,At=new E,xt=new E,jt=new E,mn=new E,gn=new E,Et=new E;function si(o,e,t,n,i){for(let s=0,r=o.length-3;s<=r;s+=3){Et.fromArray(o,s);let A=i.x*Math.abs(Et.x)+i.y*Math.abs(Et.y)+i.z*Math.abs(Et.z),a=e.dot(Et),c=t.dot(Et),l=n.dot(Et);if(Math.max(-Math.max(a,c,l),Math.min(a,c,l))>A)return!1}return!0}var br=new Je,Zt=new E,ri=new E,rn=class{constructor(e=new E,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):br.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zt.subVectors(e,this.center);let t=Zt.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Zt,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ri.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zt.copy(e.center).add(ri)),this.expandByPoint(Zt.copy(e.center).sub(ri))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ke=new E,oi=new E,Mn=new E,lt=new E,ai=new E,xn=new E,ci=new E,on=class{constructor(e=new E,t=new E(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ke)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ke.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ke.copy(this.origin).addScaledVector(this.direction,t),Ke.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){oi.copy(e).add(t).multiplyScalar(.5),Mn.copy(t).sub(e).normalize(),lt.copy(this.origin).sub(oi);let s=e.distanceTo(t)*.5,r=-this.direction.dot(Mn),A=lt.dot(this.direction),a=-lt.dot(Mn),c=lt.lengthSq(),l=Math.abs(1-r*r),h,u,d,f;if(l>0)if(h=r*a-A,u=r*A-a,f=s*l,h>=0)if(u>=-f)if(u<=f){let p=1/l;h*=p,u*=p,d=h*(h+r*u+2*A)+u*(r*h+u+2*a)+c}else u=s,h=Math.max(0,-(r*u+A)),d=-h*h+u*(u+2*a)+c;else u=-s,h=Math.max(0,-(r*u+A)),d=-h*h+u*(u+2*a)+c;else u<=-f?(h=Math.max(0,-(-r*s+A)),u=h>0?-s:Math.min(Math.max(-s,-a),s),d=-h*h+u*(u+2*a)+c):u<=f?(h=0,u=Math.min(Math.max(-s,-a),s),d=u*(u+2*a)+c):(h=Math.max(0,-(r*s+A)),u=h>0?s:Math.min(Math.max(-s,-a),s),d=-h*h+u*(u+2*a)+c);else u=r>0?-s:s,h=Math.max(0,-(r*u+A)),d=-h*h+u*(u+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(oi).addScaledVector(Mn,u),d}intersectSphere(e,t){Ke.subVectors(e.center,this.origin);let n=Ke.dot(this.direction),i=Ke.dot(Ke)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),A=n-r,a=n+r;return a<0?null:A<0?this.at(a,t):this.at(A,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,r,A,a,c=1/this.direction.x,l=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),l>=0?(s=(e.min.y-u.y)*l,r=(e.max.y-u.y)*l):(s=(e.max.y-u.y)*l,r=(e.min.y-u.y)*l),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),h>=0?(A=(e.min.z-u.z)*h,a=(e.max.z-u.z)*h):(A=(e.max.z-u.z)*h,a=(e.min.z-u.z)*h),n>a||A>i)||((A>n||n!==n)&&(n=A),(a<i||i!==i)&&(i=a),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ke)!==null}intersectTriangle(e,t,n,i,s){ai.subVectors(t,e),xn.subVectors(n,e),ci.crossVectors(ai,xn);let r=this.direction.dot(ci),A;if(r>0){if(i)return null;A=1}else if(r<0)A=-1,r=-r;else return null;lt.subVectors(this.origin,e);let a=A*this.direction.dot(xn.crossVectors(lt,xn));if(a<0)return null;let c=A*this.direction.dot(ai.cross(lt));if(c<0||a+c>r)return null;let l=-A*lt.dot(ci);return l<0?null:this.at(l/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Te=class o{constructor(e,t,n,i,s,r,A,a,c,l,h,u,d,f,p,g){o.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,r,A,a,c,l,h,u,d,f,p,g)}set(e,t,n,i,s,r,A,a,c,l,h,u,d,f,p,g){let M=this.elements;return M[0]=e,M[4]=t,M[8]=n,M[12]=i,M[1]=s,M[5]=r,M[9]=A,M[13]=a,M[2]=c,M[6]=l,M[10]=h,M[14]=u,M[3]=d,M[7]=f,M[11]=p,M[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new o().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/zt.setFromMatrixColumn(e,0).length(),s=1/zt.setFromMatrixColumn(e,1).length(),r=1/zt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,r=Math.cos(n),A=Math.sin(n),a=Math.cos(i),c=Math.sin(i),l=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let u=r*l,d=r*h,f=A*l,p=A*h;t[0]=a*l,t[4]=-a*h,t[8]=c,t[1]=d+f*c,t[5]=u-p*c,t[9]=-A*a,t[2]=p-u*c,t[6]=f+d*c,t[10]=r*a}else if(e.order==="YXZ"){let u=a*l,d=a*h,f=c*l,p=c*h;t[0]=u+p*A,t[4]=f*A-d,t[8]=r*c,t[1]=r*h,t[5]=r*l,t[9]=-A,t[2]=d*A-f,t[6]=p+u*A,t[10]=r*a}else if(e.order==="ZXY"){let u=a*l,d=a*h,f=c*l,p=c*h;t[0]=u-p*A,t[4]=-r*h,t[8]=f+d*A,t[1]=d+f*A,t[5]=r*l,t[9]=p-u*A,t[2]=-r*c,t[6]=A,t[10]=r*a}else if(e.order==="ZYX"){let u=r*l,d=r*h,f=A*l,p=A*h;t[0]=a*l,t[4]=f*c-d,t[8]=u*c+p,t[1]=a*h,t[5]=p*c+u,t[9]=d*c-f,t[2]=-c,t[6]=A*a,t[10]=r*a}else if(e.order==="YZX"){let u=r*a,d=r*c,f=A*a,p=A*c;t[0]=a*l,t[4]=p-u*h,t[8]=f*h+d,t[1]=h,t[5]=r*l,t[9]=-A*l,t[2]=-c*l,t[6]=d*h+f,t[10]=u-p*h}else if(e.order==="XZY"){let u=r*a,d=r*c,f=A*a,p=A*c;t[0]=a*l,t[4]=-h,t[8]=c*l,t[1]=u*h+p,t[5]=r*l,t[9]=d*h-f,t[2]=f*h-d,t[6]=A*l,t[10]=p*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Br,e,Cr)}lookAt(e,t,n){let i=this.elements;return De.subVectors(e,t),De.lengthSq()===0&&(De.z=1),De.normalize(),ht.crossVectors(n,De),ht.lengthSq()===0&&(Math.abs(n.z)===1?De.x+=1e-4:De.z+=1e-4,De.normalize(),ht.crossVectors(n,De)),ht.normalize(),En.crossVectors(De,ht),i[0]=ht.x,i[4]=En.x,i[8]=De.x,i[1]=ht.y,i[5]=En.y,i[9]=De.y,i[2]=ht.z,i[6]=En.z,i[10]=De.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],A=n[4],a=n[8],c=n[12],l=n[1],h=n[5],u=n[9],d=n[13],f=n[2],p=n[6],g=n[10],M=n[14],S=n[3],b=n[7],y=n[11],B=n[15],R=i[0],F=i[4],U=i[8],H=i[12],_=i[1],j=i[5],k=i[9],G=i[13],$=i[2],ie=i[6],ce=i[10],P=i[14],Z=i[3],Y=i[7],K=i[11],x=i[15];return s[0]=r*R+A*_+a*$+c*Z,s[4]=r*F+A*j+a*ie+c*Y,s[8]=r*U+A*k+a*ce+c*K,s[12]=r*H+A*G+a*P+c*x,s[1]=l*R+h*_+u*$+d*Z,s[5]=l*F+h*j+u*ie+d*Y,s[9]=l*U+h*k+u*ce+d*K,s[13]=l*H+h*G+u*P+d*x,s[2]=f*R+p*_+g*$+M*Z,s[6]=f*F+p*j+g*ie+M*Y,s[10]=f*U+p*k+g*ce+M*K,s[14]=f*H+p*G+g*P+M*x,s[3]=S*R+b*_+y*$+B*Z,s[7]=S*F+b*j+y*ie+B*Y,s[11]=S*U+b*k+y*ce+B*K,s[15]=S*H+b*G+y*P+B*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],A=e[5],a=e[9],c=e[13],l=e[2],h=e[6],u=e[10],d=e[14],f=e[3],p=e[7],g=e[11],M=e[15];return f*(+s*a*h-i*c*h-s*A*u+n*c*u+i*A*d-n*a*d)+p*(+t*a*d-t*c*u+s*r*u-i*r*d+i*c*l-s*a*l)+g*(+t*c*h-t*A*d-s*r*h+n*r*d+s*A*l-n*c*l)+M*(-i*A*l-t*a*h+t*A*u+i*r*h-n*r*u+n*a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],A=e[5],a=e[6],c=e[7],l=e[8],h=e[9],u=e[10],d=e[11],f=e[12],p=e[13],g=e[14],M=e[15],S=h*g*c-p*u*c+p*a*d-A*g*d-h*a*M+A*u*M,b=f*u*c-l*g*c-f*a*d+r*g*d+l*a*M-r*u*M,y=l*p*c-f*h*c+f*A*d-r*p*d-l*A*M+r*h*M,B=f*h*a-l*p*a-f*A*u+r*p*u+l*A*g-r*h*g,R=t*S+n*b+i*y+s*B;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/R;return e[0]=S*F,e[1]=(p*u*s-h*g*s-p*i*d+n*g*d+h*i*M-n*u*M)*F,e[2]=(A*g*s-p*a*s+p*i*c-n*g*c-A*i*M+n*a*M)*F,e[3]=(h*a*s-A*u*s-h*i*c+n*u*c+A*i*d-n*a*d)*F,e[4]=b*F,e[5]=(l*g*s-f*u*s+f*i*d-t*g*d-l*i*M+t*u*M)*F,e[6]=(f*a*s-r*g*s-f*i*c+t*g*c+r*i*M-t*a*M)*F,e[7]=(r*u*s-l*a*s+l*i*c-t*u*c-r*i*d+t*a*d)*F,e[8]=y*F,e[9]=(f*h*s-l*p*s-f*n*d+t*p*d+l*n*M-t*h*M)*F,e[10]=(r*p*s-f*A*s+f*n*c-t*p*c-r*n*M+t*A*M)*F,e[11]=(l*A*s-r*h*s-l*n*c+t*h*c+r*n*d-t*A*d)*F,e[12]=B*F,e[13]=(l*p*i-f*h*i+f*n*u-t*p*u-l*n*g+t*h*g)*F,e[14]=(f*A*i-r*p*i-f*n*a+t*p*a+r*n*g-t*A*g)*F,e[15]=(r*h*i-l*A*i+l*n*a-t*h*a-r*n*u+t*A*u)*F,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,r=e.x,A=e.y,a=e.z,c=s*r,l=s*A;return this.set(c*r+n,c*A-i*a,c*a+i*A,0,c*A+i*a,l*A+n,l*a-i*r,0,c*a-i*A,l*a+i*r,s*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,r=t._y,A=t._z,a=t._w,c=s+s,l=r+r,h=A+A,u=s*c,d=s*l,f=s*h,p=r*l,g=r*h,M=A*h,S=a*c,b=a*l,y=a*h,B=n.x,R=n.y,F=n.z;return i[0]=(1-(p+M))*B,i[1]=(d+y)*B,i[2]=(f-b)*B,i[3]=0,i[4]=(d-y)*R,i[5]=(1-(u+M))*R,i[6]=(g+S)*R,i[7]=0,i[8]=(f+b)*F,i[9]=(g-S)*F,i[10]=(1-(u+p))*F,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=zt.set(i[0],i[1],i[2]).length(),r=zt.set(i[4],i[5],i[6]).length(),A=zt.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],He.copy(this);let c=1/s,l=1/r,h=1/A;return He.elements[0]*=c,He.elements[1]*=c,He.elements[2]*=c,He.elements[4]*=l,He.elements[5]*=l,He.elements[6]*=l,He.elements[8]*=h,He.elements[9]*=h,He.elements[10]*=h,t.setFromRotationMatrix(He),n.x=s,n.y=r,n.z=A,this}makePerspective(e,t,n,i,s,r,A=en,a=!1){let c=this.elements,l=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),f,p;if(a)f=s/(r-s),p=r*s/(r-s);else if(A===en)f=-(r+s)/(r-s),p=-2*r*s/(r-s);else if(A===Di)f=-r/(r-s),p=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+A);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,r,A=en,a=!1){let c=this.elements,l=2/(t-e),h=2/(n-i),u=-(t+e)/(t-e),d=-(n+i)/(n-i),f,p;if(a)f=1/(r-s),p=r/(r-s);else if(A===en)f=-2/(r-s),p=-(r+s)/(r-s);else if(A===Di)f=-1/(r-s),p=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+A);return c[0]=l,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=f,c[14]=p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},zt=new E,He=new Te,Br=new E(0,0,0),Cr=new E(1,1,1),ht=new E,En=new E,De=new E,As=new Te,ls=new nt,Tt=class o{constructor(e=0,t=0,n=0,i=o.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],A=i[8],a=i[1],c=i[5],l=i[9],h=i[2],u=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(te(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(-l,d),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(A,d),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(a,s));break;case"ZYX":this._y=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(a,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(A,d));break;case"XZY":this._z=Math.asin(-te(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(A,s)):(this._x=Math.atan2(-l,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return As.makeRotationFromQuaternion(e),this.setFromRotationMatrix(As,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ls.setFromEuler(this),this.setFromQuaternion(ls,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tt.DEFAULT_ORDER="XYZ";var an=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Rr=0,hs=new E,Pt=new nt,qe=new Te,yn=new E,Kt=new E,Ir=new E,Ur=new nt,us=new E(1,0,0),ds=new E(0,1,0),fs=new E(0,0,1),ps={type:"added"},Fr={type:"removed"},_t={type:"childadded",child:null},Ai={type:"childremoved",child:null},it=class o extends vt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rr++}),this.uuid=Gt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=o.DEFAULT_UP.clone();let e=new E,t=new Tt,n=new nt,i=new E(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Te},normalMatrix:{value:new q}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=o.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=o.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new an,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Pt.setFromAxisAngle(e,t),this.quaternion.multiply(Pt),this}rotateOnWorldAxis(e,t){return Pt.setFromAxisAngle(e,t),this.quaternion.premultiply(Pt),this}rotateX(e){return this.rotateOnAxis(us,e)}rotateY(e){return this.rotateOnAxis(ds,e)}rotateZ(e){return this.rotateOnAxis(fs,e)}translateOnAxis(e,t){return hs.copy(e).applyQuaternion(this.quaternion),this.position.add(hs.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(us,e)}translateY(e){return this.translateOnAxis(ds,e)}translateZ(e){return this.translateOnAxis(fs,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qe.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?yn.copy(e):yn.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Kt.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qe.lookAt(Kt,yn,this.up):qe.lookAt(yn,Kt,this.up),this.quaternion.setFromRotationMatrix(qe),i&&(qe.extractRotation(i.matrixWorld),Pt.setFromRotationMatrix(qe),this.quaternion.premultiply(Pt.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ps),_t.child=e,this.dispatchEvent(_t),_t.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fr),Ai.child=e,this.dispatchEvent(Ai),Ai.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qe.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qe.multiply(e.parent.matrixWorld)),e.applyMatrix4(qe),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ps),_t.child=e,this.dispatchEvent(_t),_t.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kt,e,Ir),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kt,Ur,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(A=>({...A,boundingBox:A.boundingBox?A.boundingBox.toJSON():void 0,boundingSphere:A.boundingSphere?A.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(A=>({...A})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(A,a){return A[a.uuid]===void 0&&(A[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let A=this.geometry.parameters;if(A!==void 0&&A.shapes!==void 0){let a=A.shapes;if(Array.isArray(a))for(let c=0,l=a.length;c<l;c++){let h=a[c];s(e.shapes,h)}else s(e.shapes,a)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let A=[];for(let a=0,c=this.material.length;a<c;a++)A.push(s(e.materials,this.material[a]));i.material=A}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let A=0;A<this.children.length;A++)i.children.push(this.children[A].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let A=0;A<this.animations.length;A++){let a=this.animations[A];i.animations.push(s(e.animations,a))}}if(t){let A=r(e.geometries),a=r(e.materials),c=r(e.textures),l=r(e.images),h=r(e.shapes),u=r(e.skeletons),d=r(e.animations),f=r(e.nodes);A.length>0&&(n.geometries=A),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),l.length>0&&(n.images=l),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),f.length>0&&(n.nodes=f)}return n.object=i,n;function r(A){let a=[];for(let c in A){let l=A[c];delete l.metadata,a.push(l)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};it.DEFAULT_UP=new E(0,1,0);it.DEFAULT_MATRIX_AUTO_UPDATE=!0;it.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qe=new E,$e=new E,li=new E,et=new E,Lt=new E,Ot=new E,ms=new E,hi=new E,ui=new E,di=new E,fi=new Qt,pi=new Qt,mi=new Qt,dt=class o{constructor(e=new E,t=new E,n=new E){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Qe.subVectors(e,t),i.cross(Qe);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Qe.subVectors(i,t),$e.subVectors(n,t),li.subVectors(e,t);let r=Qe.dot(Qe),A=Qe.dot($e),a=Qe.dot(li),c=$e.dot($e),l=$e.dot(li),h=r*c-A*A;if(h===0)return s.set(0,0,0),null;let u=1/h,d=(c*a-A*l)*u,f=(r*l-A*a)*u;return s.set(1-d-f,f,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,et)===null?!1:et.x>=0&&et.y>=0&&et.x+et.y<=1}static getInterpolation(e,t,n,i,s,r,A,a){return this.getBarycoord(e,t,n,i,et)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(s,et.x),a.addScaledVector(r,et.y),a.addScaledVector(A,et.z),a)}static getInterpolatedAttribute(e,t,n,i,s,r){return fi.setScalar(0),pi.setScalar(0),mi.setScalar(0),fi.fromBufferAttribute(e,t),pi.fromBufferAttribute(e,n),mi.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(fi,s.x),r.addScaledVector(pi,s.y),r.addScaledVector(mi,s.z),r}static isFrontFacing(e,t,n,i){return Qe.subVectors(n,t),$e.subVectors(e,t),Qe.cross($e).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qe.subVectors(this.c,this.b),$e.subVectors(this.a,this.b),Qe.cross($e).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return o.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return o.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return o.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return o.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return o.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,A;Lt.subVectors(i,n),Ot.subVectors(s,n),hi.subVectors(e,n);let a=Lt.dot(hi),c=Ot.dot(hi);if(a<=0&&c<=0)return t.copy(n);ui.subVectors(e,i);let l=Lt.dot(ui),h=Ot.dot(ui);if(l>=0&&h<=l)return t.copy(i);let u=a*h-l*c;if(u<=0&&a>=0&&l<=0)return r=a/(a-l),t.copy(n).addScaledVector(Lt,r);di.subVectors(e,s);let d=Lt.dot(di),f=Ot.dot(di);if(f>=0&&d<=f)return t.copy(s);let p=d*c-a*f;if(p<=0&&c>=0&&f<=0)return A=c/(c-f),t.copy(n).addScaledVector(Ot,A);let g=l*f-d*h;if(g<=0&&h-l>=0&&d-f>=0)return ms.subVectors(s,i),A=(h-l)/(h-l+(d-f)),t.copy(i).addScaledVector(ms,A);let M=1/(g+p+u);return r=p*M,A=u*M,t.copy(n).addScaledVector(Lt,r).addScaledVector(Ot,A)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fs={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ut={h:0,s:0,l:0},wn={h:0,s:0,l:0};function gi(o,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?o+(e-o)*6*t:t<1/2?e:t<2/3?o+(e-o)*6*(2/3-t):o}var Ae=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Fe){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Oe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Oe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Oe.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Oe.workingColorSpace){if(e=Xi(e,1),t=te(t,0,1),n=te(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=gi(r,s,e+1/3),this.g=gi(r,s,e),this.b=gi(r,s,e-1/3)}return Oe.colorSpaceToWorking(this,i),this}setStyle(e,t=Fe){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],A=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(A))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(A))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(A))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Fe){let n=Fs[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=tt(e.r),this.g=tt(e.g),this.b=tt(e.b),this}copyLinearToSRGB(e){return this.r=Ht(e.r),this.g=Ht(e.g),this.b=Ht(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Fe){return Oe.workingToColorSpace(Ce.copy(this),e),Math.round(te(Ce.r*255,0,255))*65536+Math.round(te(Ce.g*255,0,255))*256+Math.round(te(Ce.b*255,0,255))}getHexString(e=Fe){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Oe.workingColorSpace){Oe.workingToColorSpace(Ce.copy(this),t);let n=Ce.r,i=Ce.g,s=Ce.b,r=Math.max(n,i,s),A=Math.min(n,i,s),a,c,l=(A+r)/2;if(A===r)a=0,c=0;else{let h=r-A;switch(c=l<=.5?h/(r+A):h/(2-r-A),r){case n:a=(i-s)/h+(i<s?6:0);break;case i:a=(s-n)/h+2;break;case s:a=(n-i)/h+4;break}a/=6}return e.h=a,e.s=c,e.l=l,e}getRGB(e,t=Oe.workingColorSpace){return Oe.workingToColorSpace(Ce.copy(this),t),e.r=Ce.r,e.g=Ce.g,e.b=Ce.b,e}getStyle(e=Fe){Oe.workingToColorSpace(Ce.copy(this),e);let t=Ce.r,n=Ce.g,i=Ce.b;return e!==Fe?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ut),this.setHSL(ut.h+e,ut.s+t,ut.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ut),e.getHSL(wn);let n=tn(ut.h,wn.h,t),i=tn(ut.s,wn.s,t),s=tn(ut.l,wn.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ce=new Ae;Ae.NAMES=Fs;var Dr=0,cn=class extends vt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dr++}),this.uuid=Gt(),this.name="",this.type="Material",this.blending=Ei,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wi,this.blendDst=vi,this.blendEquation=yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=nn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ui,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wt,this.stencilZFail=wt,this.stencilZPass=wt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ei&&(n.blending=this.blending),this.side!==Nn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==wi&&(n.blendSrc=this.blendSrc),this.blendDst!==vi&&(n.blendDst=this.blendDst),this.blendEquation!==yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==nn&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ui&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==wt&&(n.stencilFail=this.stencilFail),this.stencilZFail!==wt&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==wt&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let r=[];for(let A in s){let a=s[A];delete a.metadata,r.push(a)}return r}if(t){let s=i(e.textures),r=i(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Xe=class extends cn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tt,this.combine=vs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ye=new E,vn=new we,Nr=0,Ge=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nr++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Fi,this.updateRanges=[],this.gpuType=Bs,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix3(e),this.setXY(t,vn.x,vn.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ye.fromBufferAttribute(this,t),ye.applyMatrix3(e),this.setXYZ(t,ye.x,ye.y,ye.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ye.fromBufferAttribute(this,t),ye.applyMatrix4(e),this.setXYZ(t,ye.x,ye.y,ye.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ye.fromBufferAttribute(this,t),ye.applyNormalMatrix(e),this.setXYZ(t,ye.x,ye.y,ye.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ye.fromBufferAttribute(this,t),ye.transformDirection(e),this.setXYZ(t,ye.x,ye.y,ye.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=kt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ie(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=kt(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ie(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=kt(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ie(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=kt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ie(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=kt(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ie(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ie(t,this.array),n=Ie(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Ie(t,this.array),n=Ie(n,this.array),i=Ie(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Ie(t,this.array),n=Ie(n,this.array),i=Ie(i,this.array),s=Ie(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Fi&&(e.usage=this.usage),e}};var Ln=class extends Ge{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var On=class extends Ge{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var he=class extends Ge{constructor(e,t,n){super(new Float32Array(e),t,n)}},zr=0,Le=new Te,Mi=new it,Vt=new E,Ne=new Je,qt=new Je,Se=new E,We=class o extends vt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zr++}),this.uuid=Gt(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Us(e)?On:Ln)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new q().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Le.makeRotationFromQuaternion(e),this.applyMatrix4(Le),this}rotateX(e){return Le.makeRotationX(e),this.applyMatrix4(Le),this}rotateY(e){return Le.makeRotationY(e),this.applyMatrix4(Le),this}rotateZ(e){return Le.makeRotationZ(e),this.applyMatrix4(Le),this}translate(e,t,n){return Le.makeTranslation(e,t,n),this.applyMatrix4(Le),this}scale(e,t,n){return Le.makeScale(e,t,n),this.applyMatrix4(Le),this}lookAt(e){return Mi.lookAt(e),Mi.updateMatrix(),this.applyMatrix4(Mi.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vt).negate(),this.translate(Vt.x,Vt.y,Vt.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new he(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Je);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Ne.setFromBufferAttribute(s),this.morphTargetsRelative?(Se.addVectors(this.boundingBox.min,Ne.min),this.boundingBox.expandByPoint(Se),Se.addVectors(this.boundingBox.max,Ne.max),this.boundingBox.expandByPoint(Se)):(this.boundingBox.expandByPoint(Ne.min),this.boundingBox.expandByPoint(Ne.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(e){let n=this.boundingSphere.center;if(Ne.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let A=t[s];qt.setFromBufferAttribute(A),this.morphTargetsRelative?(Se.addVectors(Ne.min,qt.min),Ne.expandByPoint(Se),Se.addVectors(Ne.max,qt.max),Ne.expandByPoint(Se)):(Ne.expandByPoint(qt.min),Ne.expandByPoint(qt.max))}Ne.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)Se.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Se));if(t)for(let s=0,r=t.length;s<r;s++){let A=t[s],a=this.morphTargetsRelative;for(let c=0,l=A.count;c<l;c++)Se.fromBufferAttribute(A,c),a&&(Vt.fromBufferAttribute(e,c),Se.add(Vt)),i=Math.max(i,n.distanceToSquared(Se))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ge(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),A=[],a=[];for(let U=0;U<n.count;U++)A[U]=new E,a[U]=new E;let c=new E,l=new E,h=new E,u=new we,d=new we,f=new we,p=new E,g=new E;function M(U,H,_){c.fromBufferAttribute(n,U),l.fromBufferAttribute(n,H),h.fromBufferAttribute(n,_),u.fromBufferAttribute(s,U),d.fromBufferAttribute(s,H),f.fromBufferAttribute(s,_),l.sub(c),h.sub(c),d.sub(u),f.sub(u);let j=1/(d.x*f.y-f.x*d.y);isFinite(j)&&(p.copy(l).multiplyScalar(f.y).addScaledVector(h,-d.y).multiplyScalar(j),g.copy(h).multiplyScalar(d.x).addScaledVector(l,-f.x).multiplyScalar(j),A[U].add(p),A[H].add(p),A[_].add(p),a[U].add(g),a[H].add(g),a[_].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let U=0,H=S.length;U<H;++U){let _=S[U],j=_.start,k=_.count;for(let G=j,$=j+k;G<$;G+=3)M(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let b=new E,y=new E,B=new E,R=new E;function F(U){B.fromBufferAttribute(i,U),R.copy(B);let H=A[U];b.copy(H),b.sub(B.multiplyScalar(B.dot(H))).normalize(),y.crossVectors(R,H);let j=y.dot(a[U])<0?-1:1;r.setXYZW(U,b.x,b.y,b.z,j)}for(let U=0,H=S.length;U<H;++U){let _=S[U],j=_.start,k=_.count;for(let G=j,$=j+k;G<$;G+=3)F(e.getX(G+0)),F(e.getX(G+1)),F(e.getX(G+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ge(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new E,s=new E,r=new E,A=new E,a=new E,c=new E,l=new E,h=new E;if(e)for(let u=0,d=e.count;u<d;u+=3){let f=e.getX(u+0),p=e.getX(u+1),g=e.getX(u+2);i.fromBufferAttribute(t,f),s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,g),l.subVectors(r,s),h.subVectors(i,s),l.cross(h),A.fromBufferAttribute(n,f),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,g),A.add(l),a.add(l),c.add(l),n.setXYZ(f,A.x,A.y,A.z),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),l.subVectors(r,s),h.subVectors(i,s),l.cross(h),n.setXYZ(u+0,l.x,l.y,l.z),n.setXYZ(u+1,l.x,l.y,l.z),n.setXYZ(u+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Se.fromBufferAttribute(e,t),Se.normalize(),e.setXYZ(t,Se.x,Se.y,Se.z)}toNonIndexed(){function e(A,a){let c=A.array,l=A.itemSize,h=A.normalized,u=new c.constructor(a.length*l),d=0,f=0;for(let p=0,g=a.length;p<g;p++){A.isInterleavedBufferAttribute?d=a[p]*A.data.stride+A.offset:d=a[p]*l;for(let M=0;M<l;M++)u[f++]=c[d++]}return new Ge(u,l,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new o,n=this.index.array,i=this.attributes;for(let A in i){let a=i[A],c=e(a,n);t.setAttribute(A,c)}let s=this.morphAttributes;for(let A in s){let a=[],c=s[A];for(let l=0,h=c.length;l<h;l++){let u=c[l],d=e(u,n);a.push(d)}t.morphAttributes[A]=a}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let A=0,a=r.length;A<a;A++){let c=r[A];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(e[c]=a[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let a in n){let c=n[a];e.data.attributes[a]=c.toJSON(e.data)}let i={},s=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],l=[];for(let h=0,u=c.length;h<u;h++){let d=c[h];l.push(d.toJSON(e.data))}l.length>0&&(i[a]=l,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let A=this.boundingSphere;return A!==null&&(e.data.boundingSphere=A.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let l=i[c];this.setAttribute(c,l.clone(t))}let s=e.morphAttributes;for(let c in s){let l=[],h=s[c];for(let u=0,d=h.length;u<d;u++)l.push(h[u].clone(t));this.morphAttributes[c]=l}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,l=r.length;c<l;c++){let h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}let A=e.boundingBox;A!==null&&(this.boundingBox=A.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gs=new Te,yt=new on,Sn=new rn,Ms=new E,Tn=new E,bn=new E,Bn=new E,xi=new E,Cn=new E,xs=new E,Rn=new E,le=class extends it{constructor(e=new We,t=new Xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let A=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[A]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let A=this.morphTargetInfluences;if(s&&A){Cn.set(0,0,0);for(let a=0,c=s.length;a<c;a++){let l=A[a],h=s[a];l!==0&&(xi.fromBufferAttribute(h,e),r?Cn.addScaledVector(xi,l):Cn.addScaledVector(xi.sub(t),l))}t.add(Cn)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sn.copy(n.boundingSphere),Sn.applyMatrix4(s),yt.copy(e.ray).recast(e.near),!(Sn.containsPoint(yt.origin)===!1&&(yt.intersectSphere(Sn,Ms)===null||yt.origin.distanceToSquared(Ms)>(e.far-e.near)**2))&&(gs.copy(s).invert(),yt.copy(e.ray).applyMatrix4(gs),!(n.boundingBox!==null&&yt.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,yt)))}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,A=s.index,a=s.attributes.position,c=s.attributes.uv,l=s.attributes.uv1,h=s.attributes.normal,u=s.groups,d=s.drawRange;if(A!==null)if(Array.isArray(r))for(let f=0,p=u.length;f<p;f++){let g=u[f],M=r[g.materialIndex],S=Math.max(g.start,d.start),b=Math.min(A.count,Math.min(g.start+g.count,d.start+d.count));for(let y=S,B=b;y<B;y+=3){let R=A.getX(y),F=A.getX(y+1),U=A.getX(y+2);i=In(this,M,e,n,c,l,h,R,F,U),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let f=Math.max(0,d.start),p=Math.min(A.count,d.start+d.count);for(let g=f,M=p;g<M;g+=3){let S=A.getX(g),b=A.getX(g+1),y=A.getX(g+2);i=In(this,r,e,n,c,l,h,S,b,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(a!==void 0)if(Array.isArray(r))for(let f=0,p=u.length;f<p;f++){let g=u[f],M=r[g.materialIndex],S=Math.max(g.start,d.start),b=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=S,B=b;y<B;y+=3){let R=y,F=y+1,U=y+2;i=In(this,M,e,n,c,l,h,R,F,U),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let f=Math.max(0,d.start),p=Math.min(a.count,d.start+d.count);for(let g=f,M=p;g<M;g+=3){let S=g,b=g+1,y=g+2;i=In(this,r,e,n,c,l,h,S,b,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function Pr(o,e,t,n,i,s,r,A){let a;if(e.side===ws?a=n.intersectTriangle(r,s,i,!0,A):a=n.intersectTriangle(i,s,r,e.side===Nn,A),a===null)return null;Rn.copy(A),Rn.applyMatrix4(o.matrixWorld);let c=t.ray.origin.distanceTo(Rn);return c<t.near||c>t.far?null:{distance:c,point:Rn.clone(),object:o}}function In(o,e,t,n,i,s,r,A,a,c){o.getVertexPosition(A,Tn),o.getVertexPosition(a,bn),o.getVertexPosition(c,Bn);let l=Pr(o,e,t,n,Tn,bn,Bn,xs);if(l){let h=new E;dt.getBarycoord(xs,Tn,bn,Bn,h),i&&(l.uv=dt.getInterpolatedAttribute(i,A,a,c,h,new we)),s&&(l.uv1=dt.getInterpolatedAttribute(s,A,a,c,h,new we)),r&&(l.normal=dt.getInterpolatedAttribute(r,A,a,c,h,new E),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let u={a:A,b:a,c,normal:new E,materialIndex:0};dt.getNormal(Tn,bn,Bn,u.normal),l.face=u,l.barycoord=h}return l}var ue=class o extends We{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let A=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],c=[],l=[],h=[],u=0,d=0;f("z","y","x",-1,-1,n,t,e,r,s,0),f("z","y","x",1,-1,n,t,-e,r,s,1),f("x","z","y",1,1,e,n,t,i,r,2),f("x","z","y",1,-1,e,n,-t,i,r,3),f("x","y","z",1,-1,e,t,n,i,s,4),f("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(a),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(l,3)),this.setAttribute("uv",new he(h,2));function f(p,g,M,S,b,y,B,R,F,U,H){let _=y/F,j=B/U,k=y/2,G=B/2,$=R/2,ie=F+1,ce=U+1,P=0,Z=0,Y=new E;for(let K=0;K<ce;K++){let x=K*j-G;for(let D=0;D<ie;D++){let L=D*_-k;Y[p]=L*S,Y[g]=x*b,Y[M]=$,c.push(Y.x,Y.y,Y.z),Y[p]=0,Y[g]=0,Y[M]=R>0?1:-1,l.push(Y.x,Y.y,Y.z),h.push(D/F),h.push(1-K/U),P+=1}}for(let K=0;K<U;K++)for(let x=0;x<F;x++){let D=u+x+ie*K,L=u+x+ie*(K+1),w=u+(x+1)+ie*(K+1),v=u+(x+1)+ie*K;a.push(D,L,v),a.push(L,w,v),Z+=6}A.addGroup(d,Z,H),d+=Z,u+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new o(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ds(o){let e={};for(let t in o){e[t]={};for(let n in o[t]){let i=o[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Ue(o){let e={};for(let t=0;t<o.length;t++){let n=Ds(o[t]);for(let i in n)e[i]=n[i]}return e}var Re=class extends it{constructor(){super(),this.isGroup=!0,this.type="Group"}};var An=class extends St{constructor(e,t,n,i,s,r,A,a,c){super(e,t,n,i,s,r,A,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ee=class o extends We{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,A=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:A,thetaLength:a};let c=this;i=Math.floor(i),s=Math.floor(s);let l=[],h=[],u=[],d=[],f=0,p=[],g=n/2,M=0;S(),r===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(l),this.setAttribute("position",new he(h,3)),this.setAttribute("normal",new he(u,3)),this.setAttribute("uv",new he(d,2));function S(){let y=new E,B=new E,R=0,F=(t-e)/n;for(let U=0;U<=s;U++){let H=[],_=U/s,j=_*(t-e)+e;for(let k=0;k<=i;k++){let G=k/i,$=G*a+A,ie=Math.sin($),ce=Math.cos($);B.x=j*ie,B.y=-_*n+g,B.z=j*ce,h.push(B.x,B.y,B.z),y.set(ie,F,ce).normalize(),u.push(y.x,y.y,y.z),d.push(G,1-_),H.push(f++)}p.push(H)}for(let U=0;U<i;U++)for(let H=0;H<s;H++){let _=p[H][U],j=p[H+1][U],k=p[H+1][U+1],G=p[H][U+1];(e>0||H!==0)&&(l.push(_,j,G),R+=3),(t>0||H!==s-1)&&(l.push(j,k,G),R+=3)}c.addGroup(M,R,0),M+=R}function b(y){let B=f,R=new we,F=new E,U=0,H=y===!0?e:t,_=y===!0?1:-1;for(let k=1;k<=i;k++)h.push(0,g*_,0),u.push(0,_,0),d.push(.5,.5),f++;let j=f;for(let k=0;k<=i;k++){let $=k/i*a+A,ie=Math.cos($),ce=Math.sin($);F.x=H*ce,F.y=g*_,F.z=H*ie,h.push(F.x,F.y,F.z),u.push(0,_,0),R.x=ie*.5+.5,R.y=ce*.5*_+.5,d.push(R.x,R.y),f++}for(let k=0;k<i;k++){let G=B+k,$=j+k;y===!0?l.push($,$+1,G):l.push($+1,$,G),U+=3}c.addGroup(M,U,y===!0?1:2),M+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new o(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ln=class o extends We{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,A=Math.floor(n),a=Math.floor(i),c=A+1,l=a+1,h=e/A,u=t/a,d=[],f=[],p=[],g=[];for(let M=0;M<l;M++){let S=M*u-r;for(let b=0;b<c;b++){let y=b*h-s;f.push(y,-S,0),p.push(0,0,1),g.push(b/A),g.push(1-M/a)}}for(let M=0;M<a;M++)for(let S=0;S<A;S++){let b=S+c*M,y=S+c*(M+1),B=S+1+c*(M+1),R=S+1+c*M;d.push(b,y,R),d.push(y,B,R)}this.setIndex(d),this.setAttribute("position",new he(f,3)),this.setAttribute("normal",new he(p,3)),this.setAttribute("uv",new he(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new o(e.width,e.height,e.widthSegments,e.heightSegments)}};var bt=class o extends We{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,A=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:A},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let a=Math.min(r+A,Math.PI),c=0,l=[],h=new E,u=new E,d=[],f=[],p=[],g=[];for(let M=0;M<=n;M++){let S=[],b=M/n,y=0;M===0&&r===0?y=.5/t:M===n&&a===Math.PI&&(y=-.5/t);for(let B=0;B<=t;B++){let R=B/t;h.x=-e*Math.cos(i+R*s)*Math.sin(r+b*A),h.y=e*Math.cos(r+b*A),h.z=e*Math.sin(i+R*s)*Math.sin(r+b*A),f.push(h.x,h.y,h.z),u.copy(h).normalize(),p.push(u.x,u.y,u.z),g.push(R+y,1-b),S.push(c++)}l.push(S)}for(let M=0;M<n;M++)for(let S=0;S<t;S++){let b=l[M][S+1],y=l[M][S],B=l[M+1][S],R=l[M+1][S+1];(M!==0||r>0)&&d.push(b,y,R),(M!==n-1||a<Math.PI)&&d.push(y,B,R)}this.setIndex(d),this.setAttribute("position",new he(f,3)),this.setAttribute("normal",new he(p,3)),this.setAttribute("uv",new he(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new o(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ft=class o extends We{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let r=[],A=[],a=[],c=[],l=new E,h=new E,u=new E;for(let d=0;d<=n;d++)for(let f=0;f<=i;f++){let p=f/i*s,g=d/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(p),h.y=(e+t*Math.cos(g))*Math.sin(p),h.z=t*Math.sin(g),A.push(h.x,h.y,h.z),l.x=e*Math.cos(p),l.y=e*Math.sin(p),u.subVectors(h,l).normalize(),a.push(u.x,u.y,u.z),c.push(f/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let f=1;f<=i;f++){let p=(i+1)*d+f-1,g=(i+1)*(d-1)+f-1,M=(i+1)*(d-1)+f,S=(i+1)*d+f;r.push(p,g,S),r.push(g,M,S)}this.setIndex(r),this.setAttribute("position",new he(A,3)),this.setAttribute("normal",new he(a,3)),this.setAttribute("uv",new he(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new o(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var me=class extends cn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rs,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Un(o,e){return!o||o.constructor===e?o:typeof e.BYTES_PER_ELEMENT=="number"?new e(o):Array.prototype.slice.call(o)}function _r(o){return ArrayBuffer.isView(o)&&!(o instanceof DataView)}var Bt=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let A=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===A)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let A=t[1];e<A&&(n=2,s=A);for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}for(;n<r;){let A=n+r>>>1;e<t[A]?r=A:n=A+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Vn=class extends Bt{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bi,endingEnd:bi}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,A=i[s],a=i[r];if(A===void 0)switch(this.getSettings_().endingStart){case Bi:s=e,A=2*t-n;break;case Ci:s=i.length-2,A=t+i[s]-i[s+1];break;default:s=e,A=n}if(a===void 0)switch(this.getSettings_().endingEnd){case Bi:r=e,a=2*n-t;break;case Ci:r=1,a=n+i[1]-i[0];break;default:r=e-1,a=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-A),this._weightNext=c/(a-n),this._offsetPrev=s*l,this._offsetNext=r*l}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,A=this.valueSize,a=e*A,c=a-A,l=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,f=(n-t)/(i-t),p=f*f,g=p*f,M=-u*g+2*u*p-u*f,S=(1+u)*g+(-1.5-2*u)*p+(-.5+u)*f+1,b=(-1-d)*g+(1.5+d)*p+.5*f,y=d*g-d*p;for(let B=0;B!==A;++B)s[B]=M*r[l+B]+S*r[c+B]+b*r[a+B]+y*r[h+B];return s}},kn=class extends Bt{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,A=this.valueSize,a=e*A,c=a-A,l=(n-t)/(i-t),h=1-l;for(let u=0;u!==A;++u)s[u]=r[c+u]*h+r[a+u]*l;return s}},Hn=class extends Bt{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},ze=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Un(t,this.TimeBufferType),this.values=Un(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Un(e.times,Array),values:Un(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Hn(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new kn(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vn(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case sn:t=this.InterpolantFactoryMethodDiscrete;break;case zn:t=this.InterpolantFactoryMethodLinear;break;case Fn:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sn;case this.InterpolantFactoryMethodLinear:return zn;case this.InterpolantFactoryMethodSmooth:return Fn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<e;)++s;for(;r!==-1&&n[r]>t;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let A=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*A,r*A)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let A=0;A!==s;A++){let a=n[A];if(typeof a=="number"&&isNaN(a)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,A,a),e=!1;break}if(r!==null&&r>a){console.error("THREE.KeyframeTrack: Out of order keys.",this,A,a,r),e=!1;break}r=a}if(i!==void 0&&_r(i))for(let A=0,a=i.length;A!==a;++A){let c=i[A];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,A,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Fn,s=e.length-1,r=1;for(let A=1;A<s;++A){let a=!1,c=e[A],l=e[A+1];if(c!==l&&(A!==1||c!==e[0]))if(i)a=!0;else{let h=A*n,u=h-n,d=h+n;for(let f=0;f!==n;++f){let p=t[h+f];if(p!==t[u+f]||p!==t[d+f]){a=!0;break}}}if(a){if(A!==r){e[r]=e[A];let h=A*n,u=r*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++r}}if(s>0){e[r]=e[s];for(let A=s*n,a=r*n,c=0;c!==n;++c)t[a+c]=t[A+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};ze.prototype.ValueTypeName="";ze.prototype.TimeBufferType=Float32Array;ze.prototype.ValueBufferType=Float32Array;ze.prototype.DefaultInterpolation=zn;var pt=class extends ze{constructor(e,t,n){super(e,t,n)}};pt.prototype.ValueTypeName="bool";pt.prototype.ValueBufferType=Array;pt.prototype.DefaultInterpolation=sn;pt.prototype.InterpolantFactoryMethodLinear=void 0;pt.prototype.InterpolantFactoryMethodSmooth=void 0;var Qn=class extends ze{constructor(e,t,n,i){super(e,t,n,i)}};Qn.prototype.ValueTypeName="color";var Gn=class extends ze{constructor(e,t,n,i){super(e,t,n,i)}};Gn.prototype.ValueTypeName="number";var Wn=class extends Bt{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,A=this.valueSize,a=(n-t)/(i-t),c=e*A;for(let l=c+A;c!==l;c+=4)nt.slerpFlat(s,0,r,c-A,r,c,a);return s}},hn=class extends ze{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Wn(this.times,this.values,this.getValueSize(),e)}};hn.prototype.ValueTypeName="quaternion";hn.prototype.InterpolantFactoryMethodSmooth=void 0;var mt=class extends ze{constructor(e,t,n){super(e,t,n)}};mt.prototype.ValueTypeName="string";mt.prototype.ValueBufferType=Array;mt.prototype.DefaultInterpolation=sn;mt.prototype.InterpolantFactoryMethodLinear=void 0;mt.prototype.InterpolantFactoryMethodSmooth=void 0;var Yn=class extends ze{constructor(e,t,n,i){super(e,t,n,i)}};Yn.prototype.ValueTypeName="vector";var Jn=class{constructor(e,t,n){let i=this,s=!1,r=0,A=0,a,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(l){A++,s===!1&&i.onStart!==void 0&&i.onStart(l,r,A),s=!0},this.itemEnd=function(l){r++,i.onProgress!==void 0&&i.onProgress(l,r,A),r===A&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(l){i.onError!==void 0&&i.onError(l)},this.resolveURL=function(l){return a?a(l):l},this.setURLModifier=function(l){return a=l,this},this.addHandler=function(l,h){return c.push(l,h),this},this.removeHandler=function(l){let h=c.indexOf(l);return h!==-1&&c.splice(h,2),this},this.getHandler=function(l){for(let h=0,u=c.length;h<u;h+=2){let d=c[h],f=c[h+1];if(d.global&&(d.lastIndex=0),d.test(l))return f}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ns=new Jn,Xn=class{constructor(e){this.manager=e!==void 0?e:Ns,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Xn.DEFAULT_MATERIAL_NAME="__DEFAULT";var ji="\\[\\]\\.:\\/",Lr=new RegExp("["+ji+"]","g"),Zi="[^"+ji+"]",Or="[^"+ji.replace("\\.","")+"]",Vr=/((?:WC+[\/:])*)/.source.replace("WC",Zi),kr=/(WCOD+)?/.source.replace("WCOD",Or),Hr=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zi),Qr=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zi),Gr=new RegExp("^"+Vr+kr+Hr+Qr+"$"),Wr=["material","materials","bones","map"],Pi=class{constructor(e,t,n){let i=n||fe.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},fe=class o{constructor(e,t,n){this.path=t,this.parsedPath=n||o.parseTrackName(t),this.node=o.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new o.Composite(e,t,n):new o(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Lr,"")}static parseTrackName(e){let t=Gr.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Wr.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let A=s[r];if(A.name===t||A.uuid===t)return A;let a=n(A.children);if(a)return a}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=o.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===c){c=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[i];if(r===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let A=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?A=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(A=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(a=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][A]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fe.Composite=Pi;fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fe.prototype.GetterByBindingType=[fe.prototype._getValue_direct,fe.prototype._getValue_array,fe.prototype._getValue_arrayElement,fe.prototype._getValue_toArray];fe.prototype.SetterByBindingTypeAndVersioning=[[fe.prototype._setValue_direct,fe.prototype._setValue_direct_setNeedsUpdate,fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_array,fe.prototype._setValue_array_setNeedsUpdate,fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_arrayElement,fe.prototype._setValue_arrayElement_setNeedsUpdate,fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_fromArray,fe.prototype._setValue_fromArray_setNeedsUpdate,fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jc=new Float32Array(1);var Es=new Te,Ct=class{constructor(e,t,n=0,i=1/0){this.ray=new on(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new an,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Es.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Es),this}intersectObject(e,t=!0,n=[]){return _i(e,this,n,t),n.sort(ys),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)_i(e[i],this,n,t);return n.sort(ys),n}};function ys(o,e){return o.distance-e.distance}function _i(o,e,t,n){let i=!0;if(o.layers.test(e.layers)&&o.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let s=o.children;for(let r=0,A=s.length;r<A;r++)_i(s[r],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");var qr=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$r=`#ifdef USE_ALPHAHASH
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
#endif`,eo=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,to=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,no=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,io=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,so=`#ifdef USE_AOMAP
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
#endif`,ro=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,oo=`#ifdef USE_BATCHING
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
#endif`,ao=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,co=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ao=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lo=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ho=`#ifdef USE_IRIDESCENCE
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
#endif`,uo=`#ifdef USE_BUMPMAP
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
#endif`,fo=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,po=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mo=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,go=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mo=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xo=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Eo=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yo=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wo=`#define PI 3.141592653589793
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
} // validated`,vo=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,So=`vec3 transformedNormal = objectNormal;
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
#endif`,To=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bo=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bo=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Co=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ro="gl_FragColor = linearToOutputTexel( gl_FragColor );",Io=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Uo=`#ifdef USE_ENVMAP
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
#endif`,Fo=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Do=`#ifdef USE_ENVMAP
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
#endif`,No=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zo=`#ifdef USE_ENVMAP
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
#endif`,Po=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_o=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lo=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Oo=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vo=`#ifdef USE_GRADIENTMAP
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
}`,ko=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ho=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qo=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Go=`uniform bool receiveShadow;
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
#endif`,Wo=`#ifdef USE_ENVMAP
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
#endif`,Yo=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jo=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xo=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jo=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zo=`PhysicalMaterial material;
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
#endif`,Ko=`struct PhysicalMaterial {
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
}`,qo=`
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
#endif`,$o=`#if defined( RE_IndirectDiffuse )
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
#endif`,ea=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ta=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,na=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ia=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sa=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ra=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,oa=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,aa=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ca=`#if defined( USE_POINTS_UV )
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
#endif`,Aa=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,la=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ha=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ua=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,da=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fa=`#ifdef USE_MORPHTARGETS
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
#endif`,pa=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ma=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ga=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ma=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xa=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ea=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ya=`#ifdef USE_NORMALMAP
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
#endif`,wa=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,va=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sa=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ta=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ba=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ba=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ca=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ra=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ia=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ua=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fa=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Da=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Na=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,za=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pa=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_a=`float getShadowMask() {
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
}`,La=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Oa=`#ifdef USE_SKINNING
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
#endif`,Va=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ka=`#ifdef USE_SKINNING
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
#endif`,Ha=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qa=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ga=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wa=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ya=`#ifdef USE_TRANSMISSION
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
#endif`,Ja=`#ifdef USE_TRANSMISSION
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
#endif`,Xa=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ja=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Za=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ka=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qa=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$a=`uniform sampler2D t2D;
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
}`,ec=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tc=`#ifdef ENVMAP_TYPE_CUBE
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
}`,nc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ic=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sc=`#include <common>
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
}`,rc=`#if DEPTH_PACKING == 3200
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
}`,oc=`#define DISTANCE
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
}`,ac=`#define DISTANCE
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
}`,cc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ac=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lc=`uniform float scale;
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
}`,hc=`uniform vec3 diffuse;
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
}`,uc=`#include <common>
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
}`,dc=`uniform vec3 diffuse;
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
}`,fc=`#define LAMBERT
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
}`,pc=`#define LAMBERT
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
}`,mc=`#define MATCAP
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
}`,gc=`#define MATCAP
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
}`,Mc=`#define NORMAL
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
}`,xc=`#define NORMAL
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
}`,Ec=`#define PHONG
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
}`,yc=`#define PHONG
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
}`,wc=`#define STANDARD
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
}`,vc=`#define STANDARD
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
}`,Sc=`#define TOON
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
}`,Tc=`#define TOON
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
}`,bc=`uniform float size;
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
}`,Bc=`uniform vec3 diffuse;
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
}`,Cc=`#include <common>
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
}`,Rc=`uniform vec3 color;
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
}`,Ic=`uniform float rotation;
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
}`,Uc=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:qr,alphahash_pars_fragment:$r,alphamap_fragment:eo,alphamap_pars_fragment:to,alphatest_fragment:no,alphatest_pars_fragment:io,aomap_fragment:so,aomap_pars_fragment:ro,batching_pars_vertex:oo,batching_vertex:ao,begin_vertex:co,beginnormal_vertex:Ao,bsdfs:lo,iridescence_fragment:ho,bumpmap_pars_fragment:uo,clipping_planes_fragment:fo,clipping_planes_pars_fragment:po,clipping_planes_pars_vertex:mo,clipping_planes_vertex:go,color_fragment:Mo,color_pars_fragment:xo,color_pars_vertex:Eo,color_vertex:yo,common:wo,cube_uv_reflection_fragment:vo,defaultnormal_vertex:So,displacementmap_pars_vertex:To,displacementmap_vertex:bo,emissivemap_fragment:Bo,emissivemap_pars_fragment:Co,colorspace_fragment:Ro,colorspace_pars_fragment:Io,envmap_fragment:Uo,envmap_common_pars_fragment:Fo,envmap_pars_fragment:Do,envmap_pars_vertex:No,envmap_physical_pars_fragment:Wo,envmap_vertex:zo,fog_vertex:Po,fog_pars_vertex:_o,fog_fragment:Lo,fog_pars_fragment:Oo,gradientmap_pars_fragment:Vo,lightmap_pars_fragment:ko,lights_lambert_fragment:Ho,lights_lambert_pars_fragment:Qo,lights_pars_begin:Go,lights_toon_fragment:Yo,lights_toon_pars_fragment:Jo,lights_phong_fragment:Xo,lights_phong_pars_fragment:jo,lights_physical_fragment:Zo,lights_physical_pars_fragment:Ko,lights_fragment_begin:qo,lights_fragment_maps:$o,lights_fragment_end:ea,logdepthbuf_fragment:ta,logdepthbuf_pars_fragment:na,logdepthbuf_pars_vertex:ia,logdepthbuf_vertex:sa,map_fragment:ra,map_pars_fragment:oa,map_particle_fragment:aa,map_particle_pars_fragment:ca,metalnessmap_fragment:Aa,metalnessmap_pars_fragment:la,morphinstance_vertex:ha,morphcolor_vertex:ua,morphnormal_vertex:da,morphtarget_pars_vertex:fa,morphtarget_vertex:pa,normal_fragment_begin:ma,normal_fragment_maps:ga,normal_pars_fragment:Ma,normal_pars_vertex:xa,normal_vertex:Ea,normalmap_pars_fragment:ya,clearcoat_normal_fragment_begin:wa,clearcoat_normal_fragment_maps:va,clearcoat_pars_fragment:Sa,iridescence_pars_fragment:Ta,opaque_fragment:ba,packing:Ba,premultiplied_alpha_fragment:Ca,project_vertex:Ra,dithering_fragment:Ia,dithering_pars_fragment:Ua,roughnessmap_fragment:Fa,roughnessmap_pars_fragment:Da,shadowmap_pars_fragment:Na,shadowmap_pars_vertex:za,shadowmap_vertex:Pa,shadowmask_pars_fragment:_a,skinbase_vertex:La,skinning_pars_vertex:Oa,skinning_vertex:Va,skinnormal_vertex:ka,specularmap_fragment:Ha,specularmap_pars_fragment:Qa,tonemapping_fragment:Ga,tonemapping_pars_fragment:Wa,transmission_fragment:Ya,transmission_pars_fragment:Ja,uv_pars_fragment:Xa,uv_pars_vertex:ja,uv_vertex:Za,worldpos_vertex:Ka,background_vert:qa,background_frag:$a,backgroundCube_vert:ec,backgroundCube_frag:tc,cube_vert:nc,cube_frag:ic,depth_vert:sc,depth_frag:rc,distanceRGBA_vert:oc,distanceRGBA_frag:ac,equirect_vert:cc,equirect_frag:Ac,linedashed_vert:lc,linedashed_frag:hc,meshbasic_vert:uc,meshbasic_frag:dc,meshlambert_vert:fc,meshlambert_frag:pc,meshmatcap_vert:mc,meshmatcap_frag:gc,meshnormal_vert:Mc,meshnormal_frag:xc,meshphong_vert:Ec,meshphong_frag:yc,meshphysical_vert:wc,meshphysical_frag:vc,meshtoon_vert:Sc,meshtoon_frag:Tc,points_vert:bc,points_frag:Bc,shadow_vert:Cc,shadow_frag:Rc,sprite_vert:Ic,sprite_frag:Uc},z={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new q}},envmap:{envMap:{value:null},envMapRotation:{value:new q},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new q}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new q}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new q},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new q},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new q},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new q}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new q}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new q}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0},uvTransform:{value:new q}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}}},zs={basic:{uniforms:Ue([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:Ue([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.fog,z.lights,{emissive:{value:new Ae(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:Ue([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.fog,z.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:Ue([z.common,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.roughnessmap,z.metalnessmap,z.fog,z.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:Ue([z.common,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.gradientmap,z.fog,z.lights,{emissive:{value:new Ae(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:Ue([z.common,z.bumpmap,z.normalmap,z.displacementmap,z.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:Ue([z.points,z.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:Ue([z.common,z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:Ue([z.common,z.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:Ue([z.common,z.bumpmap,z.normalmap,z.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:Ue([z.sprite,z.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new q},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new q}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:Ue([z.common,z.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:Ue([z.lights,z.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};zs.physical={uniforms:Ue([zs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new q},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new q},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new q},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new q},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new q},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new q},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new q},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new q},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new q},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new q},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new q},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new q}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var Rt=(1+Math.sqrt(5))/2,Wt=1/Rt,Yf=[new E(-Rt,Wt,0),new E(Rt,Wt,0),new E(-Wt,0,Rt),new E(Wt,0,Rt),new E(0,Rt,-Wt),new E(0,Rt,Wt),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)];var Jf=new Float32Array(16),Xf=new Float32Array(9),jf=new Float32Array(4);var Zf={[Li]:Oi,[Vi]:Qi,[ki]:Gi,[nn]:Hi,[Oi]:Li,[Qi]:Vi,[Gi]:ki,[Hi]:nn};var Ps="data:font/ttf;base64,AAEAAAAPAIAAAwBwR0RFRgIhAiQAAAEMAAAAFkdQT1OHMKUbAAAp+AAAGCxHU1VCMtcoVgAAAgAAAAGgT1MvMmUTc8gAAAGgAAAAYGNtYXAM1YKIAAAMEAAABkRnYXNwAAAAEAAAAQQAAAAIZ2x5Zl6/tq0AAEIkAACeBmhlYWQVrTKuAAABaAAAADZoaGVhBusGWwAAAUQAAAAkaG10eODtXSQAABJUAAAIzGxvY2FR1ipNAAAHpAAABGptYXhwAjwANQAAASQAAAAgbmFtZWcuhUIAAAOgAAAEBHBvc3QDa2NFAAAbIAAADtZwcmVwaAaMhQAAAPwAAAAHuAH/hbAEjQAAAQAB//8ADwABAAAADAAAAAAAAAACAAECDwIjAAMAAAABAAACNAA0AAcAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAEAAAPo/zgAAAVb/e3/lQUTAAEAAAAAAAAAAAAAAAAAAAIyAAEAAAACAIOVwurhXw889QADA+gAAAAA2cpdnAAAAADZypAG/e3/GAUTBI4AAAAGAAIAAAAAAAAABAJQAZAABQAAAooCWAAAAEsCigJYAAABXgAyATkAAAAAAAAAAAAAAAAgAAAHAAAAAAAAAAAAAAAASlVTVADAAA37AgPo/zgAAATRARcAAACDAAAAAAILAuEAAAAgAAIAAQAAAAoAigDsAAJERkxUAHRsYXRuAA4AAAAHQVpFIABeQ1JUIABWS0FaIABOTU9MIABGUk9NIAA+VEFUIAA2VFJLIAAuAAD//wABAAYAAP//AAEABQAA//8AAQAEAAD//wABAAMAAP//AAEAAgAA//8AAQABAAD//wABAAAABAAAAAD//wABAAcACGxvY2wAXGxvY2wAVmxvY2wAUGxvY2wASmxvY2wARGxvY2wAPmxvY2wAOG9yZG4AMgAAAAEACAAAAAEABwAAAAEABgAAAAEABQAAAAEABAAAAAEAAwAAAAEAAgAAAAEAAQAJAJIAfgB+AH4AXABcAH4AfgAUAAYAAAACACQACgADAAEANAABABIAAAABAAAAAAABAAIAbAE0AAMAAQAaAAEAEgAAAAEAAAAAAAEAAgADAMoAAgABAZUBngAAAAEAAAABAAgAAgAOAAQAmQCgAWEBZwABAAQAlwCfAV8BZgABAAAAAQAIAAEABgAHAAEAAQEQAAEAAAABAAgAAgAOAAQBkwGUAZMBlAABAAQAAwBsAMoBNAAAAA0AogADAAEECQAAALACsgADAAEECQABABACogADAAEECQACAA4ClAADAAEECQADADYCXgADAAEECQAEACACPgADAAEECQAFABoCJAADAAEECQAGACACBAADAAEECQAIABgB7AADAAEECQAJADwBsAADAAEECQALADIBfgADAAEECQAMACoBVAADAAEECQANASAANAADAAEECQAOADQAAABoAHQAdABwADoALwAvAHMAYwByAGkAcAB0AHMALgBzAGkAbAAuAG8AcgBnAC8ATwBGAEwAVABoAGkAcwAgAEYAbwBuAHQAIABTAG8AZgB0AHcAYQByAGUAIABpAHMAIABsAGkAYwBlAG4AcwBlAGQAIAB1AG4AZABlAHIAIAB0AGgAZQAgAFMASQBMACAATwBwAGUAbgAgAEYAbwBuAHQAIABMAGkAYwBlAG4AcwBlACwAIABWAGUAcgBzAGkAbwBuACAAMQAuADEALgAgAFQAaABpAHMAIABsAGkAYwBlAG4AcwBlACAAaQBzACAAYQB2AGEAaQBsAGEAYgBsAGUAIAB3AGkAdABoACAAYQAgAEYAQQBRACAAYQB0ADoAIABoAHQAdABwADoALwAvAHMAYwByAGkAcAB0AHMALgBzAGkAbAAuAG8AcgBnAC8ATwBGAEwAaAB0AHQAcAA6AC8ALwBjAG8AbgB0AHIAYQBzAHQALgBwAGEAcgB0AHMAaAB0AHQAcAA6AC8ALwB3AHcAdwAuAGoAdQBzAHQAaQBuAHQAeQBwAGUALgBjAG8AbQBUAG8AbgB5ACAAZABlACAATQBhAHIAYwBvACwAIABNAG8AbgBpAGMAYQAgAFIAaQB6AHoAbwBsAGwAaQBKAHUAcwB0ACAAaQBuACAAVAB5AHAAZQBUAG8AbQBvAHIAcgBvAHcALQBSAGUAZwB1AGwAYQByAFYAZQByAHMAaQBvAG4AIAAyAC4AMAAwADIAVABvAG0AbwByAHIAbwB3ACAAUgBlAGcAdQBsAGEAcgAyAC4AMAAwADIAOwBKAFUAUwBUADsAVABvAG0AbwByAHIAbwB3AC0AUgBlAGcAdQBsAGEAcgBSAGUAZwB1AGwAYQByAFQAbwBtAG8AcgByAG8AdwBDAG8AcAB5AHIAaQBnAGgAdAAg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AAAAAAAAA1IAAANaAAAAAAQIBAwEEAAAAAAAAAAAAAAAAAAAAAAEBAAAAAAEAgQGAAAEBgQIAAAAAAAAAAAAAAAAAAAD/AAAAAAAAAAAAAAAAAAAAAIBrAHMAbMB1QH6Af4BzQG2AbcBsgHqAagBvAGnAbQBqQGqAfEB7gHwAa4B/QADAB4AHwAlACsAPwBAAEYASQBXAFkAWwBjAGQAbACLAI0AjgCUAJwAoQC2ALcAvAC9AMYBugG1AbsB+AHBAisAygDlAOYA7ADxAQYBBwENARABHwEiASUBLAEtATQBUwFVAVYBXAFjAWgBfQF+AYMBhAGNAbgCBwG5AfYB0AGtAdIB5AHUAeYCCAIAAikCAQGTAcgB9wG9AgICLQIEAfQBoAGhAiQB+QH/AbACJwGfAZQByQGlAaQBpgGvABQABAALABsAEgAZABwAIgA5ACwALwA2AFEASgBMAE4AJwBrAHoAbQBvAIgAdgHsAIYAqACiAKQApgC+AIwBYgDbAMsA0gDiANkA4ADjAOkA/wDyAPUA/AEZARIBFAEWAO0BMwFCATUBNwFQAT4B7QFOAW8BaQFrAW0BhQFUAYcAFwDeAAUAzAAYAN8AIADnACMA6gAkAOsAIQDoACgA7gApAO8APAECAC0A8wA3AP0APQEDAC4A9ABDAQoAQQEIAEUBDABEAQsASAEPAEcBDgBWAR4AVAEcAEsBEwBVAR0ATwERAFgBIQBaASMBJABdASYAXwEoAF4BJwBgASkAYgErAGYBLgBoATAAZwEvAGkBMQCEAUwAbgE2AIIBSgCKAVIAjwFXAJEBWQCQAVgAlQFdAJgBYACXAV8AlgFeAJ8BZgCeAWUAnQFkALUBfACyAXkAowFqALQBewCwAXcAswF6ALkBgAC/AYYAwADHAY4AyQGQAMgBjwB8AUQAqgFxACYAKgDwAFwAYQEqAGUAagEyAEIBCQCFAU0AGgDhAB0A5ACHAU8AEQDYABYA3QA1APsAOwEBAE0BFQBTARsAdQE9AIMBSwCSAVoAkwFbAKUBbACxAXgAmQFhAKABZwB3AT8AiQFRAHgBQADEAYsCDgINAigCJgIlAioCLwIuAjACLAIRAhICFAIYAhkCFgIQAg8CGgIXAhMCFQC7AYIAuAF/ALoBgQATANoAFQDcAAwA0wAOANUADwDWABAA1wANANQABgDNAAgAzwAJANAACgDRAAcAzgA4AP4AOgEAAD4BBAAwAPYAMgD4ADMA+QA0APoAMQD3AFIBGgBQARgAeQFBAHsBQwBwATgAcgE6AHMBOwB0ATwAcQE5AH0BRQB/AUcAgAFIAIEBSQB+AUYApwFuAKkBcACrAXIArQF0AK4BdQCvAXYArAFzAMIBiQDBAYgAwwGKAMUBjAHGAccBwgHEAcUBwwIJAgoBsQHZAdwB1gHXAdsB4QHaAeMB3QHeAeIB8wHyArYAUgJYAAAA3gAAApsADgKbAA4CmwAOApsADgKbAA4CmwAOApsADgKbAA4CmwAOApsADgKbAA4CmwAOApsADgKbAA4CmwAOApsADgKbAA4CmwAOApsADgKbAA4CmwAOApsADgKbAA4CmwAOApsADgPBAA0DwQANArIAVwKHAEQChwBEAocARAKHAEQChwBEAocARALBAFcFWwBXAsEADgLBAFcCwQAOBQwAVwJxAFcCcQBXAnEAVwJxAFcCcQBXAnEAVwJxAFcCcf/3AnEAVwJxAFcCcQBXAnEAVwJxAFcCcQBXAnEAVwJxAFcCcQBXAnEAVwJxAFcCcQBXAkEAVwLHAEQCxwBEAscARALHAEQCxwBEAscARALQAFcC0AAUAtAAVwGLAD4BiwA+AYsAOwGLACsBi//bAYsAFQGLAD4BiwA+AYsAIAGLAD4BiwA7AYsAFQGLAD4BiwAXAkEAMgJBADICkABXApAAVwIvAFcEhQBXAi8AVwIvAFcCLwBXAi8AVwM7AFcCLwAZA3cAVwLOAFcFKgBXAs4AVwLOAFcCzgBXAs4AVwPfAFcCzgBXArYARAK2AEQCtgBEArYARAK2AEQCtgBEArYACQK2AEQCtgBEArYARAK2AEQCtgBEArYARAK2AEQCtgBEArYARAK2AEQCtgBEArYARAK2AEQCtgBEArYARAK2AEQCtgBEArYARAK2AEQCtgBEArYARAK2AEQCtgBEBDAARAJiAFcCYgBXArYARAKlAFcCpQBXAqUAVwKlAFcCpQBQAqUAVwKSAD4CkgA+ApIAPgKSAD4CkgA+ApIAPgKxAFcC+ABEAisADQIrAA0CKwANAisADQIrAA0CvwBJAr8ASQK/AEkCvwBJAr8ASQK/AEkCvwBJAr8ASQK/AEkCvwBJAr8ASQK/AEkCvwBJAr8ASQK/AEkCvwBJAr8ASQK/AEkCvwBJAr8ASQK/AEkCmgANA40ADQONAA0DjQANA40ADQONAA0CeAANAnkADQJ5AA0CeQANAnkADQJ5AA0CeQANAnkADQJ5AA0CeQANApcASAKXAEgClwBIApcASAI6ACMCOgAjAjoAIwI6ACMCOgAjAjoAIwI6ACMCOgAjAjoAIwI6ACMCOgAjAjr/xgI6ACMCOgAjAjoAIwI6ACMCOgAjAjoAIwI6ACMCOgAjAjoAIwI6ACMCOgAjAjoAIwI6ACMDlgAjA5YAIwJpAFICLwBGAi8ARgIvAEYCLwBGAi8ARgIvAEYCaQBGAlYARgJpAEYCaQBGBJMARgJHAEYCRwBGAkcARgJHAEYCRwBGAkcARgJHAEYCR//SAkcARgJHAEYCRwA5AkcARgJHAEYCRwBGAkcARgJHAEYCRwBGAkcARgJHAEYCRwBGAkcARgEwACACaQBGAmkARgJpAEYCaQBGAmkARgJpAEYCcABSAnAAFAJwAFIA+wBSAPsAUgD7AFIA+//0APv/4wD7/5MA+//NAPsAUgD7AFIA+//ZAPsAIwD7//QA+//NAPsAOwD7/88BCP/YAQj/2AEI/9gCHwBSAh8AUgIfAFIA+wBSAPsAUgD7AFIA+wAqAcMAUgIHAFIBgQBSA/MAUgJ7AFICewBSAnsAUgJ7AFICewBSA4YAUgJ7AFICVgBGAlYARgJWAEYCVgBGAlYARgJWAEYCVv/ZAlYARgJWAEYCVgBAAlYARgJWAEYCVgBGAlYARgJWAEYCVgBGAo8ARgKPAEYCjwBGAo8ARgKPAEYCjwBGAlYARgJWAEYCVgBGAlYARgJWAEYCVgBGAlYARgJWAEYDuQBGAmkAUgJpAFICaQBGAZYAUgGWAFIBlgBJAZYAKQGW//oBlgBSAicAOQInADkCJwA5AicAOQInADkCJwA5Ao0AVwFPACEBTwAhAU8AIQFPACEBTwAhAmwATQJsAE0CbABNAmwATQJsAEkCbABNAmwATQJsAE0CbABNAsoATQLKAE0CygBNAsoATQLKAE0CygBNAmwATQJsAE0CbABNAmwATQJsAE0CbABNAkMADQNGAA0DRgANA0YADQNGAA0DRgANAi4ADQI1AA0CNQANAjUADQI1AA0CNQANAjUADQI1AA0CNQANAjUADQIhADUCIQA1AiEANQIhADUB9QAgAg4AIAHQAD8B1gA/ApoARAGoADkCegBAAoQAMwJbABcCewAzAqEARAIJABQCpQBEAp0ATAEYADkBkgA/AZAAMwF6ACgC7QBSAxMAUwLtAFMDNABSAOAAPwDgABcA4AA/AOAAFwJ3AD8A+wBSAPsAUgIlACgCIgA5APsAUgGSAFIBoQAvAwAAUgGrAA0BqwANAV8AUgFfACEBswBSAbMAFwFbAFIBWwAhAcgAPwJ2ADkCTgA5AzsAOQJ2ADkCHAANAPcAPAGNADwBhwA1AYcANQDqADUA6gA1AkEAHQJBACEBaAAdAWgAIQFTADUAvwA1AY4ATwGOABcA3gAAAocARAIvAEYChwBEAjgAPAKSAD4CZgBGAtgAPwE3/+MCgQA/AscARALEAD8CpAA/Ak8APwK2AEQDFQA/At8APwLjAD8ClwA/AmAAVwKkAD8DtABAAnkADQDhAD8CpgA/Au0AUgJxAD8CcQA/AoUAPwKPAD8CnABGApwARgGvAD8BrwA6Ab0APwG9ADoCfwA/AksAUgJLAFICYAA5AksAUgJsAE0DYwA/BO0APwItAA0EDgBEAwkAVwL0AEYCbgBXA6wARAK+ADsDIgAbAY8AFwDqADUBhwA1AQUAVwEFAFcBnwANAZ8ADQRlAFcA6gA1AYEAMADqADUAAP59AAD/WwAA/xgAAP8YAAD+egAA/qkAAP6pAAD+ywAA/wQAAP5+AAD+fQAA/xUAAP56AAD+ywAA/0cAAP8pAAD/aQAA/1sAAP94AAD/cAAA/q8BCQAhAWQALwGTADwAqQAhAYUALwGxAC8A+wBSAQkAIQGoACEBsQAvALMAIwErAC8BsQAvAlgAAAAAAAAAAgAAAAAAAP+cADIAAAAAAAAAAAAAAAAAAAAAAAAAAAI0AAABAgADACQAyQEDAQQBBQEGAQcBCADHAQkBCgELAQwBDQEOAGIBDwCtARABEQESARMAYwEUAK4AkAEVACUAJgD9AP8AZAEWARcAJwEYAOkBGQEaARsAKABlARwBHQDIAR4BHwEgASEBIgEjAMoBJAElAMsBJgEnASgBKQEqACkAKgD4ASsBLAEtAS4AKwEvATAALADMATEAzQEyAM4A+gEzAM8BNAE1ATYBNwE4AC0BOQAuAToALwE7ATwBPQE+AT8BQADiADAAMQFBAUIBQwFEAUUBRgBmADIA0AFHANEBSAFJAUoBSwFMAU0AZwFOAU8BUADTAVEBUgFTAVQBVQFWAVcBWAFZAVoBWwCRAVwArwFdALAAMwDtADQANQFeAV8BYAFhAWIANgFjAOQA+wFkAWUBZgFnADcBaAFpAWoBawA4ANQBbADVAW0AaAFuANYBbwFwAXEBcgFzAXQBdQF2AXcBeAF5AXoBewA5ADoBfAF9AX4BfwA7ADwA6wGAALsBgQGCAYMBhAGFAD0BhgDmAYcARABpAYgBiQGKAYsBjAGNAGsBjgGPAZABkQGSAZMAbAGUAGoBlQGWAZcBmABuAZkAbQCgAZoARQBGAP4BAABvAZsBnABHAOoBnQEBAZ4ASABwAZ8BoAByAaEBogGjAaQBpQGmAHMBpwGoAHEBqQGqAasBrAGtAa4ASQBKAPkBrwGwAbEBsgBLAbMBtABMANcAdAG1AHYBtgB3AbcBuAB1AbkBugG7AbwBvQBNAb4BvwBOAcABwQBPAcIBwwHEAcUBxgDjAFAAUQHHAcgByQHKAcsAeABSAHkBzAB7Ac0BzgHPAdAB0QHSAHwB0wHUAdUAegHWAdcB2AHZAdoB2wHcAd0B3gHfAeAAoQHhAH0B4gCxAFMA7gBUAFUB4wHkAeUB5gHnAFYB6ADlAPwB6QHqAIkAVwHrAewB7QHuAFgAfgHvAIAB8ACBAfEAfwHyAfMB9AH1AfYB9wH4AfkB+gH7AfwB/QH+AFkAWgH/AgACAQICAFsAXADsAgMAugIEAgUCBgIHAggAXQIJAOcCCgDAAMEAnQCeABMAFAAVABYAFwAYABkAGgAbABwCCwIMAg0CDgC8APQA9QD2ABEADwAdAB4AqwAEAKMAIgCiAMMAhwANAAYAEgA/AAsADABeAGAAPgBAABACDwCyALMCEABCAMQAxQC0ALUAtgC3AKkAqgC+AL8ABQAKAhECEgITAhQAhAIVAL0ABwIWAhcApgD3AhgCGQIaAhsCHAIdAh4CHwIgAiEAhQIiAJYCIwIkAiUADgDvAPAAuAAgAI8AIQAfAJUAlACTAKcAYQCkAEECJgAIAMYAuQAjAAkAiACGAIsAigCMAIMCJwIoAF8A6ACCAMICKQIqAisCLAItAi4CLwIwAjECMgIzAjQCNQI2AjcCOAI5AjoCOwI8Aj0CPgI/AkACQQCNANsA4QDeANgAjgDcAEMA3wDaAOAA3QDZAkICQwJEAkNSBkFicmV2ZQd1bmkxRUFFB3VuaTFFQjYHdW5pMUVCMAd1bmkxRUIyB3VuaTFFQjQHdW5pMUVBNAd1bmkxRUFDB3VuaTFFQTYHdW5pMUVBOAd1bmkxRUFBB3VuaTAyMDAHdW5pMUVBMAd1bmkxRUEyB3VuaTAyMDIHQW1hY3JvbgdBb2dvbmVrCkFyaW5nYWN1dGUHQUVhY3V0ZQtDY2lyY3VtZmxleApDZG90YWNjZW50B3VuaTAxQzQGRGNhcm9uBkRjcm9hdAd1bmkwMUM1BkVicmV2ZQZFY2Fyb24HdW5pMUVCRQd1bmkxRUM2B3VuaTFFQzAHdW5pMUVDMgd1bmkxRUM0B3VuaTAyMDQKRWRvdGFjY2VudAd1bmkxRUI4B3VuaTFFQkEHdW5pMDIwNgdFbWFjcm9uB0VvZ29uZWsHdW5pMUVCQwZHY2Fyb24LR2NpcmN1bWZsZXgHdW5pMDEyMgpHZG90YWNjZW50BEhiYXILSGNpcmN1bWZsZXgGSWJyZXZlB3VuaTAyMDgHdW5pMUVDQQd1bmkxRUM4B3VuaTAyMEEHSW1hY3JvbgdJb2dvbmVrBkl0aWxkZQtKY2lyY3VtZmxleAd1bmkwMTM2B3VuaTAxQzcGTGFjdXRlBkxjYXJvbgd1bmkwMTNCBExkb3QHdW5pMDFDOAd1bmkwMUNBBk5hY3V0ZQZOY2Fyb24HdW5pMDE0NQNFbmcHdW5pMDFDQgZPYnJldmUHdW5pMUVEMAd1bmkxRUQ4B3VuaTFFRDIHdW5pMUVENAd1bmkxRUQ2B3VuaTAyMEMHdW5pMDIyQQd1bmkwMjMwB3VuaTFFQ0MHdW5pMUVDRQVPaG9ybgd1bmkxRURBB3VuaTFFRTIHdW5pMUVEQwd1bmkxRURFB3VuaTFFRTANT2h1bmdhcnVtbGF1dAd1bmkwMjBFB09tYWNyb24HdW5pMDFFQQtPc2xhc2hhY3V0ZQd1bmkwMjJDBlJhY3V0ZQZSY2Fyb24HdW5pMDE1Ngd1bmkwMjEwB3VuaTAyMTIGU2FjdXRlC1NjaXJjdW1mbGV4B3VuaTAyMTgHdW5pMUU5RQd1bmkwMThGBFRiYXIGVGNhcm9uB3VuaTAxNjIHdW5pMDIxQQZVYnJldmUHdW5pMDIxNAd1bmkxRUU0B3VuaTFFRTYFVWhvcm4HdW5pMUVFOAd1bmkxRUYwB3VuaTFFRUEHdW5pMUVFQwd1bmkxRUVFDVVodW5nYXJ1bWxhdXQHdW5pMDIxNgdVbWFjcm9uB1VvZ29uZWsFVXJpbmcGVXRpbGRlBldhY3V0ZQtXY2lyY3VtZmxleAlXZGllcmVzaXMGV2dyYXZlC1ljaXJjdW1mbGV4B3VuaTFFRjQGWWdyYXZlB3VuaTFFRjYHdW5pMDIzMgd1bmkxRUY4BlphY3V0ZQpaZG90YWNjZW50BmFicmV2ZQd1bmkxRUFGB3VuaTFFQjcHdW5pMUVCMQd1bmkxRUIzB3VuaTFFQjUHdW5pMUVBNQd1bmkxRUFEB3VuaTFFQTcHdW5pMUVBOQd1bmkxRUFCB3VuaTAyMDEHdW5pMUVBMQd1bmkxRUEzB3VuaTAyMDMHYW1hY3Jvbgdhb2dvbmVrCmFyaW5nYWN1dGUHYWVhY3V0ZQtjY2lyY3VtZmxleApjZG90YWNjZW50BmRjYXJvbgd1bmkwMUM2BmVicmV2ZQZlY2Fyb24HdW5pMUVCRgd1bmkxRUM3B3VuaTFFQzEHdW5pMUVDMwd1bmkxRUM1B3VuaTAyMDUKZWRvdGFjY2VudAd1bmkxRUI5B3VuaTFFQkIHdW5pMDIwNwdlbWFjcm9uB2VvZ29uZWsHdW5pMUVCRAd1bmkwMjU5BmdjYXJvbgtnY2lyY3VtZmxleAd1bmkwMTIzCmdkb3RhY2NlbnQEaGJhcgtoY2lyY3VtZmxleAZpYnJldmUHdW5pMDIwOQlpLmxvY2xUUksHdW5pMUVDQgd1bmkxRUM5B3VuaTAyMEIHaW1hY3Jvbgdpb2dvbmVrBml0aWxkZQd1bmkwMjM3C2pjaXJjdW1mbGV4B3VuaTAxMzcMa2dyZWVubGFuZGljBmxhY3V0ZQZsY2Fyb24HdW5pMDEzQwRsZG90B3VuaTAxQzkGbmFjdXRlBm5jYXJvbgd1bmkwMTQ2A2VuZwd1bmkwMUNDBm9icmV2ZQd1bmkxRUQxB3VuaTFFRDkHdW5pMUVEMwd1bmkxRUQ1B3VuaTFFRDcHdW5pMDIwRAd1bmkwMjJCB3VuaTAyMzEHdW5pMUVDRAd1bmkxRUNGBW9ob3JuB3VuaTFFREIHdW5pMUVFMwd1bmkxRUREB3VuaTFFREYHdW5pMUVFMQ1vaHVuZ2FydW1sYXV0B3VuaTAyMEYHb21hY3Jvbgd1bmkwMUVCC29zbGFzaGFjdXRlB3VuaTAyMkQGcmFjdXRlBnJjYXJvbgd1bmkwMTU3B3VuaTAyMTEHdW5pMDIxMwZzYWN1dGULc2NpcmN1bWZsZXgHdW5pMDIxOQR0YmFyBnRjYXJvbgd1bmkwMTYzB3VuaTAyMUIGdWJyZXZlB3VuaTAyMTUHdW5pMUVFNQd1bmkxRUU3BXVob3JuB3VuaTFFRTkHdW5pMUVGMQd1bmkxRUVCB3VuaTFFRUQHdW5pMUVFRg11aHVuZ2FydW1sYXV0B3VuaTAyMTcHdW1hY3Jvbgd1b2dvbmVrBXVyaW5nBnV0aWxkZQZ3YWN1dGULd2NpcmN1bWZsZXgJd2RpZXJlc2lzBndncmF2ZQt5Y2lyY3VtZmxleAd1bmkxRUY1BnlncmF2ZQd1bmkxRUY3B3VuaTAyMzMHdW5pMUVGOQZ6YWN1dGUKemRvdGFjY2VudAd1bmkwMEI5B3VuaTAwQjIHdW5pMDBCMwd1bmkyMDc0B3VuaTAwQUQHdW5pMjAxMAd1bmkyN0U4B3VuaTI3RTkHdW5pMDBBMAd1bmkyMEI1DWNvbG9ubW9uZXRhcnkEZG9uZwRFdXJvB3VuaTIwQjIHdW5pMjBBRARsaXJhB3VuaTIwQkEHdW5pMjBCQwd1bmkyMEE2BnBlc2V0YQd1bmkyMEIxB3VuaTIwQkQHdW5pMjBCOQd1bmkyMEE5B3VuaTIyMTkHdW5pMjA1Mgd1bmkyMjE1B3VuaTAwQjUGbWludXRlBnNlY29uZAd1bmkyMTE2B3VuaTAyQkMHdW5pMDJCQQd1bmkwMkI5B3VuaTAzMDgHdW5pMDMwNwlncmF2ZWNvbWIJYWN1dGVjb21iB3VuaTAzMEIHdW5pMDMwMgd1bmkwMzBDB3VuaTAzMDYHdW5pMDMwQQl0aWxkZWNvbWIHdW5pMDMwNA1ob29rYWJvdmVjb21iB3VuaTAzMEYHdW5pMDMxMQd1bmkwMzEyB3VuaTAzMUIMZG90YmVsb3djb21iB3VuaTAzMjYHdW5pMDMyNwd1bmkwMzI4B3VuaTAzMzUHdW5pRTBGRgd1bmlFRkZEB3VuaUYwMDAAAAABAAAACgAeACwAAURGTFQACAAEAAAAAP//AAEAAAABa2VybgAIAAAAAQAAAAEABAACAAgAAg6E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/+0A2v/tANv/7QDc/+0A3f/tAN7/7QDf/+0A4P/tAOH/7QDi/+0A4//tAOT/7QFo//oBaf/6AWr/+gFr//oBbP/6AW3/+gFu//oBb//6AXD/+gFx//oBcv/6AXP/+gF0//oBdf/6AXb/+gF3//oBeP/6AXn/+gF6//oBe//6AXz/+gAhALb/3wC3/+8AuP/vALn/7wC6/+8Au//vAMr/6gDL/+oAzP/qAM3/6gDO/+oAz//qAND/6gDR/+oA0v/qANP/6gDU/+oA1f/qANb/6gDX/+oA2P/qANn/6gDa/+oA2//qANz/6gDd/+oA3v/qAN//6gDg/+oA4f/qAOL/6gDj/+oA5P/qACYAyv/qAMv/6gDM/+oAzf/qAM7/6gDP/+oA0P/qANH/6gDS/+oA0//qANT/6gDV/+oA1v/qANf/6gDY/+oA2f/qANr/6gDb/+oA3P/qAN3/6gDe/+oA3//qAOD/6gDh/+oA4v/qAOP/6gDk/+oBBf/1AX0AFAGEABQBhQAUAYYAFAGHABQBiAAUAYkAFAGKABQBiwAUAYwAFAABARkAUAABAX3/8wAFAJwAUQCdAFEAngBRAJ8AUQCgAFEAGwDK/+0Ay//tAMz/7QDN/+0Azv/tAM//7QDQ/+0A0f/tANL/7QDT/+0A1P/tANX/7QDW/+0A1//tANj/7QDZ/+0A2v/tANv/7QDc/+0A3f/tAN7/7QDf/+0A4P/tAOH/7QDi/+AA4//tAOT/7QABAQX/9QAEAPgAAAEVAIIBFgA8AToAAAAfAMr/3wDL/98AzP/fAM3/3wDO/98Az//fAND/3wDR/98A0v/fANP/3wDU/98A1QAAANb/3wDX/98A2P/fANn/3wDa/98A2//fANz/3wDd/98A3v/fAN//3wDg/98A4f/fAOL/3wDj/98A5P/fAPgAAAEVAIIBFgA8AToAAAAiAMr/vgDL/74AzP++AM3/vgDO/74Az/++AND/vgDR/74A0v++ANP/vgDU/74A1QAUANb/vgDX/74A2P/2ANn/vgDa/74A2/++ANz/vgDd/74A3v++AN//vgDg/74A4f++AOL/vgDj/74A5P++APgAAAD7/+IBFQCCARYAPAEcADIBOv/2AT3/7AAQAJwAVwCdAFcAngBXAJ8AVwCgAFcAtgBaALwAWgC9AFoAvgBaAL8AWgDAAFoAwQBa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";var Ki;function _s(o,e,t,n,i,s,r,A,a=!1){let c=document.createElement("canvas");c.width=r,c.height=A;let l=new An(c);l.colorSpace=Fe,l.anisotropy=8;let h=new le(new ln(e,t),new Xe({map:l,toneMapped:!1}));return h.position.set(n,i,s),a&&(h.rotation.y=Math.PI),o.add(h),[c.getContext("2d"),l]}function Yt(o,e,t,n,i,s,r,A=!1,a="#102e3e",c="#fff1cd"){let h=Math.round(1024*n/t),[u,d]=_s(o,t,n,i,s,r,1024,h,A);u.fillStyle=a,u.fillRect(0,0,1024,h),u.font="900 "+Math.round(h*.66)+'px "Segoe UI", Arial',u.textAlign="center",u.textBaseline="middle",u.fillStyle=c,u.fillText(e,1024/2,h*.47,1024*.92),d.needsUpdate=!0}function Ls(o){for(let e of o.props){if(e.p.kind==="market"){e.tag?.removeFromParent();let t=e.model,n=new le(new ue(1.76,.36,.065),new me({color:1583412}));n.position.set(0,2.34,0),t.add(n);for(let i of[-1,1])Yt(t,"\u041F\u0420\u0418\u0401\u041C \u0412\u041E\u0414\u042B",1.69,.303,0,2.34,i*.034,i<0,"#12485c","#cdfae5")}e.p.kind==="gauge"&&Fc(o,e)}}function Fc(o,e){let t=o.net,n=e.model;n.clear(),n.scale.set(1,1,1);let i=new me({color:5067353}),s=(p,g,M,S,b,y,B,R=0)=>{let F=new le(new ue(g,M,S),B);F.position.set(R,b,y),p.add(F)},r=new le(new Ee(.02,.02,.81,24),i);r.position.y=.405,n.add(r),s(n,.14,.015,.14,.0075,0,i);let A=new Re;A.position.y=.83,A.rotation.x=-Math.PI/4,n.add(A),s(A,.96,.46,.016,0,0,new me({color:857119}));for(let p of[-1,1])s(A,.978,.018,.022,p*.23,0,i),s(A,.018,.46,.022,0,0,i,p*.48);let[a,c]=_s(A,.96,.46,0,0,.012,1920,920);if(!Ki){let p=new FontFace("TomorrowGauge","url("+Ps+")");document.fonts.add(p),Ki=p.load().catch(()=>null)}let l="",h=0,u=[],d=0,f=(p,g,M,S,b=!1)=>{a.font=M*2.3+"px TomorrowGauge, Arial, sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillStyle=S,b&&(a.lineWidth=28,a.lineJoin="round",a.strokeStyle="#080f1a",a.strokeText(p,960,g,1780)),a.fillText(p,960,g,1780)};e.update=()=>{let p=t.s.elapsed,g=t.s.level[1],M=t.ratio(1);if(p<h-1&&(u=[],h=0,d=0),p>=h){h=p+1,u.push([p,g]),u.length>11&&u.shift();let[b,y]=u[0];d=Math.round(Math.max(0,y-g)/Math.max(1,p-b))}let S=g+":"+d;S!==l&&(l=S,a.fillStyle="#0d141f",a.fillRect(0,0,1920,920),a.fillStyle="#242e38",a.fillRect(90,130,1740,260),a.fillStyle="#5cb8f2",a.fillRect(90,130,1740*M,260),f((100*M).toFixed(5)+"%",268,104,"#f5faff",!0),f("\u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C: "+(g/1e3).toFixed(2)+" \u0442",550,52,"#d9e0e6"),f("\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C: "+d+" \u043B/\u0441",760,48,"#73d9ff"),c.needsUpdate=!0)},e.update(),Ki.then(()=>{l="",e.update()})}function Jt(o,e=!1){let t=o[0].index!==null,n=new Set(Object.keys(o[0].attributes)),i=new Set(Object.keys(o[0].morphAttributes)),s={},r={},A=o[0].morphTargetsRelative,a=new We,c=0;for(let l=0;l<o.length;++l){let h=o[l],u=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(h.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(A!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;a.addGroup(c,d,l),c+=d}}if(t){let l=0,h=[];for(let u=0;u<o.length;++u){let d=o[u].index;for(let f=0;f<d.count;++f)h.push(d.getX(f)+l);l+=o[u].attributes.position.count}a.setIndex(h)}for(let l in s){let h=Os(s[l]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;a.setAttribute(l,h)}for(let l in r){let h=r[l][0].length;if(h===0)break;a.morphAttributes=a.morphAttributes||{},a.morphAttributes[l]=[];for(let u=0;u<h;++u){let d=[];for(let p=0;p<r[l].length;++p)d.push(r[l][p][u]);let f=Os(d);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;a.morphAttributes[l].push(f)}}return a}function Os(o){let e,t,n,i=-1,s=0;for(let c=0;c<o.length;++c){let l=o[c];if(e===void 0&&(e=l.array.constructor),e!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=l.itemSize),t!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=l.gpuType),i!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=l.count*t}let r=new e(s),A=new Ge(r,t,n),a=0;for(let c=0;c<o.length;++c){let l=o[c];if(l.isInterleavedBufferAttribute){let h=a/t;for(let u=0,d=l.count;u<d;u++)for(let f=0;f<t;f++){let p=l.getComponent(u,f);A.setComponent(u+h,f,p)}}else r.set(l.array,a);a+=l.count*t}return i!==void 0&&(A.gpuType=i),A}function Dc(o){let e=new Set;for(let{n:t,p:n}of o.ground)if(["bank","step"].includes(n.kind)){let i=t.mesh.material;if(e.has(i))continue;e.add(i);let s=i.onBeforeCompile;i.onBeforeCompile=(r,A)=>{s.call(i,r,A),r.fragmentShader.includes("varying vec3 pit")&&(r.fragmentShader=r.fragmentShader.replace("#include <alphamap_fragment>",`
    if(pit.y<-.01 && abs(pit.x)<48.02 && abs(pit.z)<36.02){
     vec3 dx=dFdx(pit),dz=dFdy(pit);
     vec3 face=abs(normalize(cross(dx,dz)));
     bool vertical=face.y<.6;
     vec2 grid=vertical ? vec2(face.x>.5?pit.z:pit.x,pit.y):pit.xz;
     vec2 block=grid/vec2(4.,vertical?1.5:4.);
     vec2 outline=abs(fract(block+.5)-.5);
     vec2 join=1.-smoothstep(vec2(.0),max(vec2(.005,.009),fwidth(block)),outline);
     float stain=.025*sin(grid.x*12.+sin(grid.y*.56))+.013*sin(grid.x*14.+grid.y*.11);
     float dirt=fract(sin(dot(floor(block),vec2(14.19,7.13)))*3458.12);
     vec3 concrete=mix(vec3(.32,.357,.348),vec3(.397,.432,.40),dirt)+stain*.37;
     float band=mod(-pit.y,3.);
     if(vertical){
      concrete+=stain*(1.-smoothstep(.0,1.5,band));
      if(band>.17 && band<.38)concrete=vec3(.035,.22,.23);
      if(band>.38 && band<.43)concrete=vec3(.95,.60,.19);
      float bolt=length((outline-vec2(.044,.109))*vec2(4.,1.5));
      concrete*=.63+.37*smoothstep(.021,.043,bolt);
     }else{
      float rim=1e3;
      if(pit.y> -10.0){
       float stage=floor((-pit.y+1.)/3.);
       rim=max(abs(pit.x)-48.+9.*stage,abs(pit.z)-36.+8.*stage);
      }
      if(rim>0. && rim<.11)concrete=vec3(.96,.63,.11);
      if(rim>.11 && rim<.25)concrete=vec3(.065,.098,.11);
     }
     concrete*=1.-.33*max(join.x,join.y);
     float wetness=1.-smoothstep(level-.02,level+.76+.17*grit,pit.y);
     diffuseColor.rgb=concrete*(.978+.034*grit)*mix(vec3(1.),vec3(.31,.52,.57),wetness);
    }
    #include <alphamap_fragment>`))},i.customProgramCacheKey=()=>"bank-25",i.needsUpdate=!0}}var Nc=new me({vertexColors:!0,roughness:.7}),zc=16775132,Vs=15748124,qi=3162965;function Zn(o){let e=[];function t(r,A,a=0,c=0,l=0,h=0,u=0,d=0){r.index&&(r=r.toNonIndexed()),r.deleteAttribute("uv"),r.rotateX(h),r.rotateY(u),r.rotateZ(d),r.translate(a,c,l);let f=[],p=new Ae(A);for(let g=0;g<r.attributes.position.count;g++)f.push(p.r,p.g,p.b);r.setAttribute("color",new he(f,3)),e.push(r)}o(t,(r,A,a,c,l,h,u)=>t(new bt(1,14,9).scale(c,l,h),u,r,A,a),(r,A,a,c,l,h,u,d)=>t(new ue(c,l,h),u,r,A,a,0,d));let s=new le(Jt(e),Nc);return s.castShadow=!0,s.receiveShadow=!0,s}function Pc(o){let e=Zn((t,n,i)=>{for(let s=0;s<4;s++)for(let r of[-1,1]){let A=48-s*9,a=36-s*8,c=-1.52-3*s;for(let l of[-1,1]){let h=r*(A-7),u=l*(a-.014);t(new Ee(.81,.81,.026,24),1122088,h,c,u,Math.PI/2),t(new ft(.78,.069,8,28),qi,h,c,u-l*.025),t(new ft(.63,.024,6,24),9214879,h,c,u-l*.028);for(let d=-3;d<=3;d++)i(h+d*.17,c,u-l*.06,.047,2*Math.sqrt(.42-.0289*d*d),.038,5005414);for(let d=0;d<8;d++){let f=d*Math.PI/4;i(h+.78*Math.sin(f),c+.78*Math.cos(f),u-l*.09,.065,.065,.045,10267304)}}for(let l=-2;l<=2;l++){let h=l*(a-4)/2;i(r*(A-.027),c,h,.045,2.88,.32,3360590),i(r*(A-.052),c,h,.025,2.74,.19,15195318);for(let u=0;u<12;u++)i(r*(A-.068),c+1.24-u*.22,h+.02,.014,.067,u%4?.1:.19,u%4?qi:Vs)}}for(let s of[-1,1]){i(s*3.35,-9.6,-2.974,.92,4.76,.04,qi);for(let r=0;r<6;r++)i(s*3.35,-11.42+r*.72,-2.937,.48,.43,.045,r%2?14987837:1056295);i(s*2.67,-7.74,-2.94,.37,.18,.11,15838519)}i(0,-7.7,-2.97,5.64,.52,.04,2316127);for(let s=-1;s<2;s++)i(s*.77,-7.7,-2.94,.46,.085,.035,16177292)});e.name="\u0412\u043E\u0434\u043E\u0441\u0431\u0440\u043E\u0441\u044B \u0438 \u043E\u0442\u043C\u0435\u0442\u043A\u0438",o.root.add(e)}function ks(o){Dc(o),Pc(o);let e=Zn(l=>{for(let h=0;h<8;h++){let u=Math.PI/4;l(new ft(.46,.13,10,9,u).rotateZ(h*u),h%2?zc:Vs,0,0,0,Math.PI/2)}l(new ft(.607,.016,5,32),15773547,0,0,0,Math.PI/2)}),t=Zn((l,h)=>{h(0,.086,0,.19,.15,.252,16764696),h(0,.269,.139,.147,.147,.14,16764696),h(0,.23,.275,.09,.033,.09,16738342),h(0,.185,-.17,.094,.084,.085,16764696);for(let d of[-1,1])h(d*.083,.303,.242,.019,.019,.017,1251359),h(d*.14,.12,-.043,.071,.075,.148,15967239)}),n=Zn(l=>{l(new Ee(.12,.15,1.57,9),8541746,0,0,0,Math.PI/2),l(new Ee(.074,.1,.53,7),7557171,.17,.085,.18,.86,0,-.8);for(let h of[-1,1])l(new Ee(.105,.105,.014,9),15185783,0,0,.786*h,Math.PI/2)}),i=new Ct,s=new E(0,-1,0),r=[...o.surfaces,...o.blocks.filter(l=>l.a.name==="\u0421\u0432\u043E\u0434").map(l=>l.mesh)],A=[[e,-10,31,.6],[n,4,22,.64],[t,-6,32.4,.22],[e,16,-14,.6],[n,-18,6,.64],[t,4,-3,.22],[n,26,23,.64],[e,-33,-19,.6]].map(([l,h,u,d],f)=>{let p=l.clone();return p.position.set(h,0,u),o.root.add(p),{m:p,r:d,i:f,dx:0,dz:0,x:1/0,z:1/0,bed:-12}}),a=o.draw,c=0;o.draw=(l,h)=>{if(a(l,h),h)return;c+=l;let u=o.w.player.root.position,d=o.net.height;for(let f of A){let{m:p,r:g,i:M}=f,S=p.position;Math.hypot(f.x-S.x,f.z-S.z)>.08&&(i.set(new E(S.x,2,S.z),s),f.bed=i.intersectObjects(r,!1)[0]?.point.y??-12,f.x=S.x,f.z=S.z);let b=d>f.bed+.16,y=S.x-u.x,B=S.z-u.z,R=Math.hypot(y,B)||.01;b&&R<g+.51&&Math.abs(u.y-d)<1.17&&(f.dx=2.9*y/R,f.dz=2.9*B/R),b&&(S.x=jn.clamp(S.x+l*f.dx,-47,47),S.z=jn.clamp(S.z+l*f.dz,-35,35)),f.dx*=Math.exp(-2.2*l),f.dz*=Math.exp(-2.2*l),S.y=b?d+.014+.035*Math.sin(c*1.6+M):f.bed+(g>.4?.142:.063),p.rotation.set(b?.061*Math.cos(c*1.1+M):0,M*1.19+.23*Math.sin(c*.38+M),b?.072*Math.sin(c*1.55+M):0)}}}function Hs(o,e,t,n){let i=o.net,s=i.collect.bind(i),r=i.status.bind(i),A=i.tick.bind(i),a=f=>f?.sku==="bottling_line",c=f=>f.tray??={count:0,value:0,progress:0},l=f=>o.plantPower?.has(f);function h(f){let p=c(f);if(!p.count)return;let g=p.value;return i.s.money+=g,i.s.sold+=p.count*10,p.count=p.value=0,g}i.collect=f=>{if(!a(f))return s(f);c(f).count===12&&i.next(f)&&h(f)},i.status=f=>{if(!a(f))return r(f);let p=c(f);return p.count===12?"E \xB7 \u043F\u0440\u043E\u0434\u0430\u0442\u044C 12 \u0431\u0443\u0442\u044B\u043B\u043E\u043A":f.litres<10-1e-7?p.count?"E \xB7 \u043F\u0440\u043E\u0434\u0430\u0442\u044C "+p.count+" \u0448\u0442.":"\u0412\u043E\u0434\u0430 "+Math.floor(f.litres)+"/10 \u043B":l(f)?"\u0420\u043E\u0437\u043B\u0438\u0432 "+p.count+"/12"+(f.mineral?" \xB7 \xD7"+e[f.mineral].mult:""):"\u041D\u0443\u0436\u043D\u043E "+e[f.sku].watts+" \u0412\u0442"},i.tick=f=>{if(A(f),!(!f||i.s.won)){for(let p of i.units)if(a(p)){let g=c(p);if(g.count>=12||!l(p)||p.litres<10-1e-7)continue;for(p.active=!0,g.progress+=f;g.progress>=1&&g.count<12&&p.litres>=10-1e-7;){let M=p.value*Math.min(1,10/p.litres);p.litres=Math.max(0,p.litres-10),p.value=Math.max(0,p.value-M),g.progress--,g.count++,g.value+=M*1.75*(e[p.mineral]?.mult||1),p.mineral&&e[p.mineral].life&&--p.life<=0&&delete p.mineral}}}};let u=o.use;o.use=f=>{if(o.ghost||i.s.won||t.hammer()||o.transferJob)return u(f);let p=o.closest(f),g=t.slot();if(g?.id.startsWith("mineral_"))return a(p)?p.mineral?o.msg("\u0414\u043E\u0431\u0430\u0432\u043A\u0430 \u0443\u0436\u0435 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0430"):(p.mineral=g.id,p.life=g.life??e[g.id].life??0,t.consume(),o.save(),o.msg("\u041C\u0438\u043D\u0435\u0440\u0430\u043B\u044B \xB7 \xD7"+e[p.mineral].mult)):o.msg("\u041F\u043E\u0434\u043E\u0439\u0434\u0438 \u043A \u043B\u0438\u043D\u0438\u0438 \u0440\u043E\u0437\u043B\u0438\u0432\u0430");if(!a(p)||g)return u(f);let M=h(p);if(M)return o.save(),o.msg("\u0411\u0443\u0442\u044B\u043B\u043A\u0438 \u043F\u0440\u043E\u0434\u0430\u043D\u044B \xB7 +"+n(M/10));if(p.litres>0&&(!l(p)||p.litres<10-1e-7)&&!i.units.some(S=>S.out===p.id||S.branches?.includes(p.id)))return i.s.money+=p.value,i.s.sold+=p.litres,p.litres=p.value=c(p).progress=0,o.save(),o.msg("\u041E\u0441\u0442\u0430\u0442\u043E\u043A \u043F\u0440\u043E\u0434\u0430\u043D \u043A\u0430\u043A \u0432\u043E\u0434\u0430");o.msg(i.status(p))};let d=o.draw;o.draw=(f,p)=>{d(f,p);for(let[g,{group:M}]of o.units)if(a(g)){let S=c(g);for(let y=0;y<12;y++){let B=M.getObjectByName("product"+y);B&&(B.visible=y<S.count)}let b=M.getObjectByName("nozzle");b&&(b.position.y=1.19-.11*Math.sin(S.progress*Math.PI))}}}function Qs(o,e,t,n,i,s){let r=o.net,A=o.w,[a,c,l]=e.children,h=A.player.body,u=new Te;if(o.ground.some(P=>P.n.a.name==="\u0421\u0442\u0440\u043E\u0439\u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0430"&&P.n.root.scale.x>=44))for(let P of o.root.children)if(P.isInstancedMesh){for(let Z=0;Z<P.count;Z++){P.getMatrixAt(Z,u);let Y=u.elements,K=Y[12],x=Y[14];Math.abs(K)>=70&&Math.abs(x)<61&&(Y[12]+=Math.sign(K)*20,P.setMatrixAt(Z,u))}P.instanceMatrix.needsUpdate=!0,P.boundingSphere=null}else P.position.y===-15&&P.scale.x===32&&(P.position.x*=1.65);let f=!1,p=!1,g=o.afterStep.bind(o),M=A.player.player;M.jump||=4.35;let S=M.speed,b=M.sprint;function y(P){f=P,M.speed=P?3.5:S,M.sprint=P?4.7:b}o.afterStep=()=>{let P=h.translation(),Z=h.linvel(),Y=r.height,K=A.keys.has("Space"),x=r.s.level[1]>0&&Math.abs(P.x)<48.1&&Math.abs(P.z)<36.1;x&&P.y<=Y+.18&&Z.y<=.1?(y(!0),h.setTranslation({...P,y:Y+.18},!0),h.setLinvel({...Z,y:K&&!p?5.65:0},!0)):(f&&y(!1),!x&&P.y<-12.7&&g()),p=K};let B=()=>{o.transferJob=null,o.holding=!1,o.lever=null,o.stroke=0,s(),y(!1),A.keys.clear(),o.home(),o.save(),o.ui.resume()},R=document.createElement("style");R.textContent=`
 .q21money{position:absolute;top:14px;left:16px;display:flex;align-items:center;gap:10px;background:#0a201fdf;padding:8px 13px;border:1px solid #89ffc740;border-radius:11px;color:#75f7a9;font:750 clamp(18px,2.1vw,30px)/1.15 "Segoe UI Variable","Segoe UI",sans-serif;font-variant-numeric:tabular-nums;letter-spacing:-.03em;box-shadow:0 3px 14px #061b2226}
 .q21money svg{width:1.28em;height:1.05em}
 .pit-layer .pit-sheet.q21{position:absolute;inset:0;margin:auto;max-height:92%;height:fit-content;overflow:auto;width:min(92%,460px);background:#10232df7;color:#f6fafb;border:1px solid #5b7782;outline:0;border-radius:15px;padding:20px;font:600 15px/1.35 "Segoe UI",sans-serif}
 .pit-layer .q21 header strong{font:700 25px "Segoe UI";text-shadow:none}
 .pit-layer .q21 nav,.pit-layer .q21 footer{display:none}
 .pit-layer .q21 header span{background:none;color:#75f7a9}
 .pit-layer .q21 .content{display:grid;gap:7px;max-height:none;overflow:visible;margin-top:12px;padding:0}
 .pit-layer .q21 button{padding:10px;border:1px solid #57717e;background:#243d4a;border-radius:8px;color:white;font:600 15px "Segoe UI"}
 .pit-layer .q21 button:hover{background:#356077}
 .pit-layer .q21 .go21{background:#69e8ad;color:#0b3026;border:0}
 .pit-layer .q21 .entry21{display:flex;align-items:center;gap:10px;justify-content:space-between;padding:5px 0;border-bottom:1px solid #ffffff20;text-align:right;font-size:14px}
 .q21 .entry21 b{white-space:nowrap;color:#82efbd}
 `,e.append(R);let F=document.createElement("div");F.className="q21money",F.innerHTML='<svg viewBox="0 0 36 28" fill="none" aria-hidden="true"><rect x="1" y="6" width="31" height="19" rx="3" fill="#269563" transform="rotate(-8 16 15)"/><rect x="4" y="3" width="31" height="19" rx="3" fill="#75f7a9"/><rect x="7" y="6" width="25" height="13" rx="2" stroke="#1b754e" stroke-width="1.5"/><circle cx="19.5" cy="12.5" r="5" fill="#197048"/><path d="M10 12.5h2m15 0h2" stroke="#197048" stroke-width="2"/></svg><span></span>',e.append(F),a.style.display=c.style.display="none";let U="",H="",_=!1,j=[["WASD","\u0414\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u0438 \u043F\u043B\u0430\u0432\u0430\u043D\u0438\u0435"],["Shift","\u0423\u0441\u043A\u043E\u0440\u0438\u0442\u044C\u0441\u044F"],["\u041F\u0440\u043E\u0431\u0435\u043B","\u041F\u0440\u044B\u0433\u043D\u0443\u0442\u044C \u0438\u043B\u0438 \u0432\u044B\u0431\u0440\u0430\u0442\u044C\u0441\u044F \u0438\u0437 \u0432\u043E\u0434\u044B"],["E","\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u0435 \xB7 \u043D\u0430 \u043F\u0440\u0438\u0451\u043C\u043A\u0435 \u0441\u0434\u0430\u0442\u044C \u0432\u0441\u044E \u0432\u043E\u0434\u0443"],["\u0417\u0430\u0436\u0430\u0442\u044C E","\u0423 \u0432\u043E\u0434\u044B \u043D\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u044C \u0432\u0441\u044E \u0442\u0430\u0440\u0443"],["1\u20135 \xB7 \u041A\u043E\u043B\u0435\u0441\u043E","\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u043F\u0440\u0435\u0434\u043C\u0435\u0442"],["0 \xB7 \u041B\u041A\u041C","\u041C\u043E\u043B\u043E\u0442\u043E\u043A \xB7 \u0440\u0430\u0437\u043E\u0431\u0440\u0430\u0442\u044C"],["\u041B\u041A\u041C","\u0423\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0439, \u0447\u0442\u043E\u0431\u044B \u0442\u044F\u043D\u0443\u0442\u044C \u043B\u0438\u043D\u0438\u044E"],["R","\u041F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u043F\u0440\u0438 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0435"],["P / Esc","\u041F\u0430\u0443\u0437\u0430"],["H","\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435"]],k=t.querySelector(".content"),G=o.ui.resume;function $(){_=!1,U="",t.classList.remove("q21")}o.ui.resume=()=>{$(),G()};function ie(P){o.pause(!0),o.ui.show("pause"),_=!0,U=P?"help":"pause",t.classList.add("q21"),t.querySelector("header strong").textContent=P?"\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435":"\u041F\u0430\u0443\u0437\u0430",t.querySelector("header span").textContent=n(),k.replaceChildren();function Z(K,x,D){let L=document.createElement("button");L.textContent=K,L.className=D?"go21":"",L.onclick=w=>{w.stopPropagation(),x()},k.append(L)}function Y(K,x){let D=document.createElement("div");D.className="entry21";let L=document.createElement("b");L.textContent=K,D.append(L,document.createTextNode(x)),k.append(D)}if(P)for(let K of j)Y(...K);else{Y("\u041A\u043E\u0442\u043B\u043E\u0432\u0430\u043D",Math.ceil(r.s.level[1]).toLocaleString("ru")+" \u043B \xB7 "+Math.round(r.speed)+" \u043B/\u0441"),r.s.cup&&Y(r.vessel,Number(r.s.carry.toFixed(2))+" / "+r.capacity+" \u043B");let K=i().pending.reduce((x,D)=>x+D.count,0);K&&Y("\u0420\u0435\u0437\u0435\u0440\u0432",K+" \u0448\u0442. \xB7 \u0437\u0430\u0439\u043C\u0443\u0442 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0435 \u0441\u043B\u043E\u0442\u044B"),Z("\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C",o.ui.resume,!0),Z("\u0412\u043E\u0437\u0440\u043E\u0434\u0438\u0442\u044C\u0441\u044F \u043D\u0430 \u0431\u0435\u0440\u0435\u0433\u0443",B),Z("\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \xB7 H",()=>ie(!0));for(let x of t.querySelectorAll("nav button"))!x.dataset.act&&x.style.display!=="none"&&Z(x.textContent,()=>{$(),x.click()});Z("\u041D\u0430\u0447\u0430\u0442\u044C \u0437\u0430\u043D\u043E\u0432\u043E\u2026",()=>{o.resetShift()&&B()})}P&&(Z("\u041D\u0430\u0437\u0430\u0434",()=>ie(!1)),Z("\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C",o.ui.resume,!0))}window.addEventListener("keydown",P=>{if(!(!o.ready||P.target.closest?.("input,textarea,dialog"))){if(P.code==="Space"){P.preventDefault();return}if(_&&P.code==="KeyR"){P.stopImmediatePropagation();return}["KeyP","KeyH","Escape"].includes(P.code)&&(P.preventDefault(),P.stopImmediatePropagation(),!P.repeat&&(P.code==="KeyH"?U==="help"?o.ui.resume():ie(!0):A.ui.paused()?o.ui.resume():ie(!1)))}},{capture:!0,signal:o.events.signal});let ce=o.draw;o.draw=(P,Z)=>{ce(P,Z),!Z&&_&&$(),Z&&!_&&!o.menu&&t.querySelector("header strong").textContent==="\u0421\u043C\u0435\u043D\u0430"&&ie(!1),F.hidden=Z,F.style.display=Z?"none":"flex";let Y=n();H!==Y&&(H=Y,F.lastElementChild.textContent=Y);let K=l.textContent,x=performance.now()<o.until||o.transferJob||r.s.won||o.ghost||o.line.selected()||/Открыть магазин|продать 1 ×|слей воду|предмет для продажи/.test(K);l.style.display=!Z&&x&&!/WASD|F порт|ЛКМ · разобрать|E действие/.test(K)?"block":"none"}}function Gs(o,e){let t=o.w,n=new Re;n.position.set(9,0,45),o.root.add(n);function i(c,l,h,u,d,f,p){let g=new le(new ue(u,d,f),new me({color:p}));return n.add(g),g.position.set(c,l,h),g}let s=2107683;i(0,.68,0,1.8,1,1,3765070),i(0,1.21,0,1.91,.1,1.08,s),i(0,1.26,.24,1.87,.08,.51,2372906).rotation.x=.095,i(0,1.53,.47,1.86,.52,.06,s).rotation.x=.17,i(0,.79,-.52,.68,.23,.04,16041314);for(let c of[-.78,.78]){i(c,.66,-.51,.062,.91,.06,2710075),i(c,.93,-.56,.28,.05,.1,11385267);for(let l of[-.36,.36]){let h=new le(new Ee(.13,.13,.09,14),new me({color:s}));h.rotation.z=Math.PI/2,h.position.set(c,.13,l),n.add(h)}}Yt(n,"\u0423\u0422\u0418\u041B\u0418\u0417\u0410\u0426\u0418\u042F",1.38,.22,0,.97,-.518,!0,"#214831","#f1f8d8"),Yt(n,"\u0412\u041E\u0417\u0412\u0420\u0410\u0422 50%",.98,.17,0,.53,-.518,!0,"#214831","#b7f2ce");let A=()=>{let c=t.player.root.position,l=9-c.x,h=45-c.z,u=Math.hypot(l,h);return u<2.8&&Math.abs(c.y-1)<1.5&&-l*Math.sin(t.yaw)-h*Math.cos(t.yaw)>.42*u},a=o.check.bind(o);return o.check=c=>e.blocked(c)?"\u041C\u0443\u0441\u043E\u0440\u043A\u0430":a(c),A}var gt=(o,e,t)=>new E(o,e,t),Pe=o=>o.x+":"+o.z,It=(o,e)=>Math.hypot(o.x-e.x,o.z-e.z),Ws=o=>[[1,0],[-1,0],[0,1],[0,-1]].map(([e,t])=>({x:o.x+e,z:o.z+t}));function Ys(o,e,t,n,i,s){let r=o.net,A=o.w,a=new Re,c=new Ct;o.root.add(a);let l=w=>["pipe","wire"].includes(e[w]?.sub),h=()=>l(t.slot()?.id)&&!o.ghost&&!A.ui.paused()&&!r.s.won,u=()=>r.s.conduits??=[];if(!r.s.conduits){let w=new Map,v=(N,V,re)=>{if(!N||!V)return;let J=Math.round(N.x),se=Math.round(N.z),pe=Math.round(V.x)-J,de=Math.round(V.z)-se,Me=Math.abs(pe)+Math.abs(de);for(let xe=1;xe<Me;xe++){let Ve={id:re,x:J+Math.sign(pe)*Math.min(xe,Math.abs(pe)),z:se+Math.sign(de)*Math.max(0,xe-Math.abs(pe)),y:N.y+(V.y-N.y)*xe/Me};r.units.some(be=>It(be,Ve)<.52)||w.set(re+Pe(Ve),Ve)}},O=N=>r.units.find(V=>V.id===N);for(let N of r.units)for(let V of[N.out,...N.branches||[]])V&&v(N,O(V),"pipe");for(let[N,V]of r.s.cables||[])v(O(N),O(V),"wire");r.s.conduits=[...w.values()]}let d=w=>new me({color:w,roughness:.7}),f=[d(2376277),d(3222569)],p=[d(8429483),d(14648889)],g=[5568238,16759626].map(w=>new Xe({color:w})),M=[.037,.019].map(w=>new Ee(w,w,1,8)),S=new le(new ue(.88,.045,.88),new Xe({color:4380855,transparent:!0,opacity:.38,depthWrite:!1}));S.visible=!1,o.root.add(S);let b=new ue(.76,.19,.76),y=new Xe({visible:!1}),B=[],R=[],F=!1,U,H,_=-1/0,j=w=>({x:Math.round(w.x),z:Math.round(w.z)}),k=(w,v)=>gt(w.x+(v?.09:0),w.y+(v?.128:.055),w.z+(v?.09:0)),G=(w,v)=>v?w.kind==="gen"||w.kind==="motor"||e[w.sku]?.watts>0:w.kind!=="gen",$=(w,v)=>({motor:["filter","tank"],hand:["filter","tank"],filter:["tank"],tank:["sale"]})[w.kind]?.includes(v.kind);function ie(w,v,O,N,V){let re=v.clone().sub(w),J=re.length();if(J<.012)return;let se=new le(M[O],f[O]);se.position.copy(w).lerp(v,.5),se.scale.y=J,se.quaternion.setFromUnitVectors(gt(0,1,0),re.normalize()),a.add(se),V&&(se.userData.part=V);let pe=new le(M[O],p[O]);pe.quaternion.copy(se.quaternion),pe.position.copy(w).lerp(v,.11),pe.scale.set(1.38,.065,1.38),a.add(pe),N.bands.push(pe)}function ce(){a.clear(),B=[],R=[],_=r.height;let w=r.units;for(let v of w)delete v.out,delete v.branches;r.s.cables=[];for(let v of[0,1]){let O=new Map(u().filter(V=>e[V.id]?.sub===(v?"wire":"pipe")).map(V=>[Pe(V),V])),N=new Set;for(let V of O.values()){if(N.has(V))continue;let re=[V],J={k:v,bands:[],ends:new Set,pairs:[]};N.add(V),R.push(J);for(let de of re){let Me=k(de,v),xe=new le(b,y);xe.position.copy(Me),xe.userData.part=de,B.push(xe),a.add(xe);let Ve=new le(M[v],p[v]);Ve.scale.setScalar(de.id.endsWith("junction")?2.8:1.55),Ve.scale.y=v?.06:.091,Ve.position.copy(Me),a.add(Ve);for(let be of Ws(de)){let Ye=O.get(Pe(be));!Ye||Math.abs(Ye.y-de.y)>.68||(N.has(Ye)||(N.add(Ye),re.push(Ye)),Pe(de)<Pe(Ye)&&ie(Me,k(Ye,v),v,J,de))}for(let be of w)!G(be,v)||Math.abs(be.y-de.y)>.6||It(de,be)>1.24||J.ends.has(be)||(J.ends.add(be),ie(Me,gt(be.x,be.y+.14,be.z),v,J,de))}let se=[...J.ends],pe=re.some(de=>de.id.endsWith("junction"));if(v)for(let de of se.slice(1))r.s.cables.push([se[0].id,de.id]);else{let de=se.some(Me=>Me.kind==="filter");for(let Me of se)for(let xe of se)!$(Me,xe)||de&&["motor","hand"].includes(Me.kind)&&xe.kind==="tank"||Me.out===xe.id||Me.branches?.includes(xe.id)||Me.out&&!pe||(Me.out?(Me.branches??=[]).push(xe.id):Me.out=xe.id,J.pairs.push(Me.id+":"+xe.id))}}}for(let v of w)if(["motor","hand"].includes(v.kind)&&r.waterDistance(v)<=r.range.reach){let O={k:0,bands:[],intake:v};R.push(O);let N=o.shore(v),V=gt(N.x,v.y+.09,N.z);ie(gt(v.x,v.y+.12,v.z),V,0,O),ie(V,gt(N.x,N.y,N.z),0,O)}a.updateMatrixWorld(!0),o.redraw=!0}function P(w){c.set(gt(w.x,A.player.root.position.y+2,w.z),gt(0,-1,0));let v=c.intersectObjects(o.surfaces,!1)[0];if(!v||v.point.y<r.height-.03)return;let O=v.point.y;if(r.units.some(V=>It(w,V)<.52&&Math.abs(O-V.y)<1)||t.blocked(w))return;let N=c.intersectObjects(o.blocks.map(V=>V.mesh),!1)[0];if(!(N&&N.distance<v.distance-.03))return{...w,y:O}}function Z(){c.setFromCamera({x:0,y:0},A.camera);let w=c.intersectObjects(o.surfaces,!1)[0];if(!w||w.distance>8)return;let v=j(w.point);if(r.units.find(N=>It(v,N)<.52)){let N=U||A.player.root.position;v=Ws(v).sort((V,re)=>It(V,N)-It(re,N))[0]}return P(v)}function Y(w){if(!w||!h())return;let v=t.slot().id,O=e[v].sub,N=U&&It(U,w)<=9?{...U}:{...w},V=!1;for(let re=0;re<16&&t.slot()?.id===v;re++){if(Pe(N)!==Pe(w)){let pe=Math.abs(N.x-w.x)>Math.abs(N.z-w.z)?"x":"z";N[pe]+=Math.sign(w[pe]-N[pe])}let J=P({x:N.x,z:N.z});if(!J)break;let se=u().find(pe=>Pe(pe)===Pe(J)&&e[pe.id].sub===O);if(se)v.endsWith("junction")&&se.id!==v&&t.take()&&(t.put(se.id),se.id=v,V=!0);else{if(u().length>=1200){o.msg("\u041B\u0438\u043C\u0438\u0442 \u043B\u0438\u043D\u0438\u0439");break}if(!t.take())break;u().push({...J,id:v}),V=!0}if(U=J,Pe(N)===Pe(w))break}V&&(ce(),o.save())}function K(){c.setFromCamera({x:0,y:0},A.camera);let w=c.intersectObjects(B,!1)[0];if(!w||w.distance>6)return!1;let v=c.intersectObjects(o.blocks.map(N=>N.mesh).concat(o.surfaces),!1)[0];if(v&&v.distance+.02<w.distance)return!1;let O=w.object.userData.part;return t.put(O.id)?(u().splice(u().indexOf(O),1),ce(),o.save(),o.msg("\u0421\u0435\u043A\u0446\u0438\u044F \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0435\u043D\u0430 \u0432 \u0438\u043D\u0432\u0435\u043D\u0442\u0430\u0440\u044C"),!0):(o.msg("\u041E\u0441\u0432\u043E\u0431\u043E\u0434\u0438 \u0441\u043B\u043E\u0442"),!0)}let x=()=>{F=!1,U=null,H=null},D={signal:o.events.signal,capture:!0};A.canvas.addEventListener("pointerdown",w=>{w.button!==0||!h()||(w.stopImmediatePropagation(),F=!0,U=null,Y(Z()))},D);for(let w of["pointerup","pointercancel","blur"])window.addEventListener(w,x,D);function L(){h()||x();let w=h()?Z():null;S.visible=!!w,w&&(S.position.set(w.x,w.y+.065,w.z),F&&Pe(w)!==H&&(Y(w),H=Pe(w))),h()&&(n.textContent=e[t.slot().id].title+" \xD7"+t.slot().count+" \xB7 "+(w?"\u0412\u0435\u0434\u0438 \u041B\u041A\u041C \xB7 \u0441\u0442\u044B\u043A \u0440\u044F\u0434\u043E\u043C \u0441 \u043C\u0430\u0448\u0438\u043D\u043E\u0439":"\u041D\u0430\u0432\u0435\u0434\u0438 \u043D\u0430 \u0437\u0435\u043C\u043B\u044E \u0431\u043B\u0438\u0436\u0435")),Math.abs(_-r.height)>.12&&ce();for(let v of R){let N=(v.intake?v.intake.active:v.k?[...v.ends].some(V=>i.get(V)?.load>0):v.pairs.some(V=>s.has(V)))&&v.bands.length?Math.floor(r.s.elapsed*4)%v.bands.length:-1;N!==v.step&&(v.step>=0&&(v.bands[v.step].material=p[v.k]),N>=0&&(v.bands[N].material=g[v.k]),v.step=N)}}return{layer:a,rebuild:ce,cut:K,draw:L,place:Y,aim:Z,selected:h,stop:x}}var ve=10990781,ge=2108471,je=16098089,rt=15132895,ot=2647478,$i=new Map,_c=new me({vertexColors:!0,roughness:.65});function Js(o){$i.has(o)||$i.set(o,Lc(o));let e=$i.get(o).clone(),t=e.getObjectByName("lamp");return t&&(t.material=t.material.clone()),e}function Lc(o){let e=new Re,t=[];function n(a,c,l,h,u,d=0,f=0){a.index&&(a=a.toNonIndexed()),a.deleteAttribute("uv"),a.rotateX(d),a.rotateZ(f),a.translate(l,h,u);let p=new Ae(c),g=[];for(let M=0;M<a.attributes.position.count;M++)g.push(...p.toArray());a.setAttribute("color",new he(g,3)),t.push(a)}let i=(a,c,l,h,u,d,f,p,g)=>n(new ue(h,u,d),f,a,c,l,p,g),s=(a,c,l,h,u,d,f,p)=>n(new Ee(h,h,u,24),d,a,c,l,f,p),r=(a,c,l,h)=>{s(a,c,l,.082,.13,ge,Math.PI/2),s(a,c,l+.065,.094,.035,h,Math.PI/2)};function A(a,c,l,h,u,d){let f=new le(u,new me({color:d}));return f.name=a,f.position.set(c,l,h),e.add(f),f}if(o==="bottling_line"){i(0,.37,0,1.8,.66,.85,1659499),i(0,.74,0,1.86,.13,.91,ve);for(let a of[-.78,.78])for(let c of[-.32,.32])i(a,.08,c,.15,.16,.15,ge);for(let a of[-.81,-.12])i(a,1.19,-.34,.075,.82,.08,ve);i(-.46,1.56,0,.92,.26,.88,1476750),i(-.46,1.43,0,.92,.05,.91,je),s(-.46,1.34,0,.09,.24,ve),A("nozzle",-.46,1.19,0,new Ee(.055,.042,.25,12),ge),i(0,.82,0,1.74,.026,.72,ge),r(-.65,.45,.46,ot),A("lamp",-.47,1.56,.45,new ue(.37,.08,.04),2254421);for(let a=0;a<12;a++){let c=.04+a%4*.212,l=(Math.floor(a/4)-1)*.224,h=new Re;h.name="product"+a,e.add(h);for(let[u,d,f,p,g]of[[.083,.081,.22,.95,5153482],[.034,.083,.061,1.09,11397876],[.034,.034,.034,1.14,je],[.085,.085,.075,.95,rt]]){let M=new le(new Ee(u,d,f,10),new me({color:g}));M.position.set(c,p,l),h.add(M)}}}else if(o.startsWith("tank_")){let[a,c,l]={tank_mini:[.145,.4,6862028],tank_small:[.2,.6,rt],tank_drum:[.29,.88,ot],tank_ibc:[.475,1.1,rt],tank_poly:[.72,2.4,4608603]}[o];if(o==="tank_ibc"){i(0,.54,0,.92,.89,.92,rt),i(0,.05,0,1,.1,1,ge);for(let u=-3;u<=3;u++)for(let d of[-1,1])i(u*.15,.54,d*.475,.015,.92,.02,ve),i(d*.475,.54,u*.15,.02,.92,.015,ve),i(0,.54+u*.14,d*.465,.95,.018,.02,ve),i(d*.465,.54+u*.14,0,.02,.018,.95,ve)}else{s(0,c*.48,0,a,c*.96,l);for(let u of[.06,.26,.74,.94])s(0,c*u,0,a*1.04,c*.04,u<.1||u>.9?ge:ve);if(o==="tank_poly")for(let u=0;u<12;u++)i(0,u*.18+.13,-.76,.39,.027,.04,ve)}s(0,c*.99,0,a*.39,.072,ge),i(0,c*.5,a+.014,a*.46,c*.64,.025,ge);let h=A("fill",0,c*.18,a+.032,new ue(a*.29,c*.64,.019).translate(0,c*.32,0),3727337);for(let u=0;u<=6;u++)i(.26*a,c*(.18+u*.105),a+.028,a*.18,.009,.02,rt);r(0,.102,a*.91,ot)}else if(o==="solar_panel"){s(0,.38,0,.043,.76,ve),i(0,.04,0,.65,.08,.56,ge);let a=.43633;i(0,.78,0,.96,.04,.96,ve,a);for(let c=-3;c<=3;c++)for(let l=-3;l<=3;l++)i(l*.131,.806-c*.131*Math.sin(a),.012+c*.131*Math.cos(a),.125,.014,.125,1057874,a)}else if(o.startsWith("wind_")){let a=o.endsWith("big")?4.7:2.55;s(0,.09,0,.44,.18,ge),s(0,.4,0,.21,.6,ve),n(new Ee(.065,.14,a,16),rt,0,a/2,0);for(let l of[.26,.32])s(0,a*l,0,.13,.083,14180400);i(0,a,0,.27,.25,.68,rt),s(0,a,.38,.16,.17,je,Math.PI/2);let c=new Re;c.name="rotor",c.position.set(0,a,.39),e.add(c);for(let l=0;l<3;l++){let h=new Re;h.rotation.z=l*Math.PI*2/3,c.add(h);for(let[u,d,f]of[[.22,.39,rt],[.434,.038,14111537]]){let p=new le(new ue(.128,a*d,.038),new me({color:f}));p.position.set(-u*.16,a*u,0),p.rotation.set(0,.32,.06),h.add(p)}}}else if(o.startsWith("power_bank")){let a=o.endsWith("charge")?4971185:je;i(0,.29,0,.6,.5,.42,2699060),i(0,.555,0,.62,.05,.44,a);for(let c of[-1,1])i(c*.22,.02,0,.1,.04,.4,ge),s(c*.18,.61,.08,.035,.06,c>0?12724256:ge),i(c*.12,.63,-.08,.03,.1,.03,ge);i(0,.68,-.08,.27,.03,.03,ge),i(0,.3,.22,.48,.26,.025,1119509),A("charge",-.2,.3,.24,new ue(.4,.13,.018).translate(.2,0,0),a)}else if(o==="hand_crank"||o.startsWith("hand_pump")){let a=o==="hand_pump"?.115:.17;s(0,.06,0,.29,.12,ge),s(0,.5,0,a,.87,o.endsWith("heavy")?je:2454382);for(let c of[.15,.78,.92])s(0,c,0,a+.025,.053,ve);r(0,.62,a,ot),A("lever",0,.93,0,new ue(o==="hand_pump"?.63:1.28,.062,.07).translate(.24,0,0),je)}else if(o.includes("pump")){let[a,c,l,h]={auto_pump:[1.5,1.5,.7,3771481],pump_submersible:[1.7,1.9,.8,3437772],pump_diesel:[1.6,.9,1.2,14260764],pump_industrial:[1.8,1.1,1.6,12793382],pump_siphon:[2.8,.6,2.8,6448488]}[o];i(0,.08,0,a,.16,l,ge);for(let u of[-1,1]){let d=u*a*.25,f=Math.min(l*.29,c*.28);s(d,.16+(c-.16)/2,0,f,c-.16,h);for(let p=0;p<7;p++)s(d,.18+(c-.2)*p/6,0,f+.021,.028,p===0||p===6?ge:ve);r(d,.3,f,u>0?ot:je)}i(0,c*.58,0,.25,.34,.28,ge),A("lamp",0,c*.6,.15,new ue(.14,.08,.035),2576708)}else if(o.startsWith("filter_")){let a=o.endsWith("advanced")?4:o.endsWith("auto")?3:2;i(0,.07,0,a*.34,.14,.56,ge),i(0,1.08,0,a*.34,.15,.46,ve);for(let c=0;c<a;c++){let l=.32*(c-(a-1)/2);s(l,.58,0,.13,.9,[rt,ot,5093554,je][c]),s(l,.94,0,.15,.12,ge)}r(0,1.09,.24,ot)}else if(o.startsWith("water_relay"))s(0,.42,0,.145,.84,[ve,15091255,ot,je][["water_relay_25","water_relay","water_relay_75","water_relay_100"].indexOf(o)]),s(0,.06,0,.25,.12,ge),s(0,.81,0,.19,.09,ve),r(0,.55,.18,ot);else if(o.startsWith("storage")){i(0,.38,0,1,.76,.76,12024130);for(let a of[-.42,.42])i(a,.38,0,.078,.79,.79,ge)}else{i(0,.31,0,1.65,.18,.7,ge);for(let a=-6;a<=6;a++)s(.12*a,.42,0,.047,.65,a%3?ve:je,Math.PI/2);for(let a of[-.7,.7])i(a,.15,0,.09,.3,.54,ve)}return t.length&&e.add(new le(Jt(t),_c)),o.includes("pump")&&e.scale.setScalar(o.includes("hand")?.8:.64),e}var Oc=(o,e)=>Math.hypot(o.x-e.x,o.y-e.y,o.z-e.z);function Xs(o,e,t,n,i,s){let r=o.net,A=o.w,a=x=>e[x?.sku]||{},c=()=>r.s.pack?.gear||{},l=x=>x.sku?.startsWith("power_bank"),h=x=>a(x).watts??(x.kind==="motor"?150:x.kind==="gen"?400:0),u=x=>a(x).cap||r.max,d=()=>r.s.cables??=[],f=x=>r.units.find(D=>D.id===x),p=x=>[x.out,...x.branches||[]].map(f).filter(Boolean),g=x=>x.sku==="bottling_line"||x.kind==="motor"||x.kind==="filter"&&h(x),M=x=>r.units.filter(D=>p(D).includes(x)),S=x=>p(x).flatMap(D=>D.kind==="filter"?p(D).map(L=>[D,L]):[[null,D]]),b=new Map,y=new Set,B=new Set,R=null;o.plantPower=y;let F=o.preview.bind(o),U=o.refresh.bind(o),H=r.disconnect.bind(r),_=x=>x?.sku&&e[x.sku]?.kind?Js(x.sku):null;o.preview=(x,D)=>{F(x,D);let L=_(D||{sku:t()?.id});L&&(o.ghost.removeFromParent(),o.ghost=L,L.traverse(w=>{w.isMesh&&(w.material=o.previewMaterial)}),o.root.add(L))},o.refresh=()=>{U();for(let[x,D]of o.units){let L=_(x);if(!L)continue;let w=new Je().setFromObject(L).getSize(new E),v=Math.min(w.y,2.4),O=Math.max(.16,Math.min(.95,Math.max(w.x,w.z)*.46));D.body.setTranslation({x:x.x,y:x.y+v/2,z:x.z},!0);let N=D.body.collider(0);N.setHalfHeight(v/2),N.setRadius(O),D.group.removeFromParent(),L.position.copy(x),L.rotation.y=x.r||0,D.group=L,o.root.add(L),D.tag.position.y=x.y+v+.33}j.rebuild()},r.disconnect=x=>{H(x),delete x.branches;for(let D of r.units)D!==x&&(D.branches=(D.branches||[]).filter(L=>L!==x.id),!D.out&&D.branches.length&&(D.out=D.branches.shift()));r.s.cables=d().filter(D=>!D.includes(x.id))};let j=Ys(o,e,s,n,b,B);o.line=j;function k(x){b.clear(),y.clear(),B.clear();let D=r.units.filter(w=>w.kind==="gen"||g(w)),L=new Set;for(let w of D){if(L.has(w))continue;let v=[w];L.add(w);for(let J of v)for(let se of D)L.has(se)||((J.kind==="gen"||se.kind==="gen")&&Oc(J,se)<=3.35||d().some(pe=>pe.includes(J.id)&&pe.includes(se.id)))&&(L.add(se),v.push(se));let O=v.filter(l),N=v.filter(J=>J.kind==="gen"&&!l(J)).reduce((J,se)=>J+(se.sku==="hand_crank"&&!(se.spin>0)?0:h(se)),0);for(let J of O)J.energy??=72e3;let V=N+O.reduce((J,se)=>J+Math.min(1200,se.energy/Math.max(.001,x)),0),re={supply:N,capacity:V,load:0,banks:O};for(let J of v)b.set(J,re)}for(let w of r.units)if(w.kind==="motor"||w.kind==="hand"&&o.lever===w&&(o.stroke>0||x===0)){if(r.waterDistance(w)>r.range.reach||!r.s.level[1])continue;for(let[v,O]of S(w)){if(O.litres>=u(O)-1e-8)continue;let N=[w,v].filter(re=>re&&g(re)&&!y.has(re)),V=new Map;for(let re of N){let J=b.get(re);V.set(J,(V.get(J)||0)+h(re))}if(![...V].some(([re,J])=>re.load+J>re.capacity+.001))for(let re of N)y.add(re),b.get(re).load+=h(re)}}for(let w of D)if(w.sku==="bottling_line"&&w.litres>=10-1e-7&&(w.tray?.count||0)<12){let v=b.get(w);v.load+h(w)<=v.capacity+.001&&(v.load+=h(w),y.add(w))}for(let w of new Set(b.values())){let v=w.load-w.supply;for(let O of w.banks){let N=v>=0?Math.min(v,1200):O.sku==="power_bank_charge"?Math.max(v,-1200,(O.energy-72e3)/Math.max(.001,x)):0;O.energy=Math.max(0,Math.min(72e3,O.energy-N*x)),v-=N}}}let G=x=>!g(x)||y.has(x),$=r.status.bind(r),ie=r.tick.bind(r),ce=r.pump.bind(r),P=r.next.bind(r);r.next=x=>R&&x===R.source?R.filter||R.tank:R&&x&&x===R.filter?R.tank:P(x),r.status=x=>{let D=b.get(x);if(x.kind==="gen")return(l(x)?Math.ceil((x.energy??72e3)/720)+"% \xB7 ":x.sku==="hand_crank"?"E \xB7 ":"")+Math.round(D?.load||0)+" / "+Math.round(D?.capacity||0)+" \u0412\u0442";if(["hand","motor"].includes(x.kind)){if(r.waterDistance(x)>r.range.reach)return"\u0414\u0430\u043B\u0435\u043A\u043E \u043E\u0442 \u0432\u043E\u0434\u044B";if(!r.s.level[1])return"\u0421\u0443\u0445\u043E";if(!x.out)return x.kind==="hand"?"E \xB7 \u043A\u0430\u0447\u0430\u0442\u044C \u0432\u0440\u0443\u0447\u043D\u0443\u044E":"\u041F\u0440\u043E\u043B\u043E\u0436\u0438 \u0442\u0440\u0443\u0431\u0443";let L=S(x).filter(([,w])=>w.litres<u(w)-1e-8);return L.length?G(x)?L.some(([w])=>!w||G(w))?x.kind==="hand"?"E \xB7 \u043A\u0430\u0447\u0430\u0442\u044C \u0432 \u0431\u0430\u043A":"\u0420\u0430\u0431\u043E\u0442\u0430\u0435\u0442":"\u041D\u0435\u0442 \u043F\u0438\u0442\u0430\u043D\u0438\u044F \u0444\u0438\u043B\u044C\u0442\u0440\u0430":"\u041F\u0438\u0442\u0430\u043D\u0438\u0435 "+Math.round((D?.capacity||0)-(D?.load||0))+" / "+h(x)+" \u0412\u0442":S(x).length?"\u0411\u0430\u043A \u043F\u043E\u043B\u043E\u043D":"\u041D\u0443\u0436\u0435\u043D \u0431\u0430\u043A"}return x.kind==="filter"&&h(x)&&!G(x)?"\u041D\u0443\u0436\u043D\u043E "+h(x)+" \u0412\u0442":$(x)},r.pump=(x,D)=>{if(x.kind==="hand"&&x.out&&(o.lever=x,k(0)),!x.out)return ce(x,D);if(!G(x))return 0;let L=S(x).filter(([v,O])=>(!v||G(v))&&O.litres<u(O)-1e-8),w=0;for(let[v,O]of L){R={source:x,filter:v,tank:O};try{let N=ce(x,D/L.length);N&&(w+=N,B.add(x.id+":"+(v||O).id),v&&(B.add(v.id+":"+O.id),v.active=!0))}finally{R=null}}return w},r.tick=x=>{if(x&&!r.s.won){k(x);for(let D of r.units)D.spin&&(D.spin=Math.max(0,D.spin-x))}ie(x)};let Z=r.remove.bind(r);r.remove=x=>{x.sku==="power_bank"&&(x.cost=Math.floor(x.cost*Math.min(1,(x.energy??72e3)/72e3))),Z(x)};let Y=o.use;o.use=x=>{let D=o.closest(x);if(!s.slot()&&!o.ghost&&D?.sku==="hand_crank")return D.spin=5,o.msg("\u0413\u0435\u043D\u0435\u0440\u0430\u0442\u043E\u0440 \xB7 5 \u0441");Y(x)};let K=o.draw;o.draw=(x,D)=>{K(x,D);for(let L of o.root.children)L!==j.layer&&L.children[0]?.geometry?.type==="TubeGeometry"&&L.children[0].geometry.parameters.radius===.075&&(L.visible=!1);for(let[L,{group:w,tag:v}]of o.units){let O=w.getObjectByName("rotor"),N=w.getObjectByName("charge");if(O&&(O.rotation.z+=x*(L.sku==="wind_turbine"?2.4:1.55)),N&&(N.scale.x=Math.max(.001,(L.energy??72e3)/72e3)),!v.custom&&a(L).title){let V=v.update;v.update=(re,J)=>V(a(L).title,J),v.custom=!0}}D||r.s.won||(o.ghost?n.textContent=(e[t()?.id]?.title||"\u0423\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430")+" \xB7 "+(o.spot().error||"E \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C")+" \xB7 R \u043F\u043E\u0432\u043E\u0440\u043E\u0442":performance.now()>o.until&&o.closest(3.2,!0)&&!n.textContent.includes("\u041B\u041A\u041C")&&(n.textContent="E \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435 \xB7 0 \u043C\u043E\u043B\u043E\u0442\u043E\u043A"),j.draw(),s.prompt())},o.refresh()}var js=[{bottling_line:{name:"Bottling Line",cost:2500,watts:1e3,desc:"A bottle assembly line. Boxes every 12 bottles into a pack on its tray.",tab:"bottling",sub:"line",icon:"icon_bp_bottling"},mineral_lite:{name:"Mineral Sachet",cost:500,life:300,mult:1.25,desc:"Adds minerals to every bottle: +25% sale price. Lasts 5 minutes of bottling.",tab:"bottling",sub:"line",icon:"icon_mineral_lite"},mineral_filter:{name:"Mineral Pack",cost:1200,life:300,mult:1.5,desc:"Adds high quality minerals to every bottle: +50% sale price. Lasts 5 minutes of bottling.",tab:"bottling",sub:"line",icon:"icon_mineral"},mineral_perm:{name:"Mineral Dispenser (Permanent)",cost:8e3,mult:1.5,desc:"A high quality *Mineral Pack* that never wears out: +50% sale price.",tab:"bottling",sub:"line",icon:"icon_mineral_perm"},ice_station:{name:"Ice Station",cost:15e3,watts:3500,desc:"Freezes water into huge ice blocks that sell for far more than water. Belt them to the sell store: they melt in the sun.",tab:"bottling",sub:"ice",icon:"icon_bp_ice"},conveyor:{name:"Conveyor",cost:25,desc:"Moves bottle packs along.",tab:"utility",sub:"logistics",icon:"icon_conveyor"},conveyor_conduit:{name:"Conveyor Conduit",cost:800,desc:"Merges up to three belts into one.",tab:"utility",sub:"logistics",icon:"icon_conduit"},v0:{name:"Cup",liters:.1,cost:.02,scoop:1,icon:"icon_cup",desc:"Where every great plan begins.",tab:"container",sub:"containers"},v1:{name:"Bottle",liters:1,cost:.25,scoop:1.3,icon:"icon_water_bottle",desc:"A plastic bottle.",tab:"container",sub:"containers"},v2:{name:"Jug",liters:5,cost:2,scoop:1.6,icon:"icon_jug",desc:"A metal jug.",tab:"container",sub:"containers"},v3:{name:"Bucket",liters:15,cost:12,scoop:1.9,icon:"icon_bucket",desc:"The classic bucket.",tab:"container",sub:"containers"},v4:{name:"Barrel",liters:60,cost:35,scoop:2.3,icon:"icon_water_barrel",desc:"Heavy water barrel.",tab:"container",sub:"containers"},water_relay_25:{name:"Relay I",cost:400,desc:"A hydrant for your pipes: sells the water nothing else takes, at 50% of its price.",tab:"container",sub:"relay",icon:"icon_relay_25"},water_relay:{name:"Relay II",cost:1200,desc:"A hydrant for your pipes: sells the water nothing else takes, at 75% of its price.",tab:"container",sub:"relay",icon:"icon_relay"},water_relay_75:{name:"Relay III",cost:3500,desc:"A hydrant for your pipes: sells the water nothing else takes, at 100% of its price.",tab:"container",sub:"relay",icon:"icon_relay_75"},water_relay_100:{name:"Relay IV",cost:10500,desc:"A hydrant for your pipes: sells the water nothing else takes, at 125% price.",tab:"container",sub:"relay",icon:"icon_relay_100"},filter_primitive:{name:"Primitive Filter Station",cost:120,lps:2,desc:"Cleans water with gravity, no power needed.",tab:"filter",sub:"station",icon:"icon_bp_filter"},filter_auto:{name:"Auto Filter Station",cost:650,lps:6,watts:500,desc:"Runs on power, has input pipe.",tab:"filter",sub:"station",icon:"icon_bp_filter_auto"},filter_advanced:{name:"Advanced Filter Station",cost:5e3,lps:22,watts:2e3,desc:"Takes every cartridge, has input pipe",tab:"filter",sub:"station",icon:"icon_bp_filter_adv"},cart_cloth:{name:"Cloth Filter",cost:15,life:400,desc:"An old T-shirt. Cheap and fits any filter.",tab:"filter",sub:"cartridge",icon:"icon_cart_cloth"},cart_sand:{name:"Sand Filter",cost:75,life:400,desc:"Gravel and sand. Fits any filter.",tab:"filter",sub:"cartridge",icon:"icon_cart_sand"},cart_charcoal:{name:"Charcoal Filter",cost:250,life:350,desc:"Activated carbon. Auto and Advanced Filter Stations only.",tab:"filter",sub:"cartridge",icon:"icon_cart_charcoal"},cart_ro:{name:"RO Membrane",cost:550,life:300,desc:"Reverse osmosis. Auto and Advanced Filter Stations only.",tab:"filter",sub:"cartridge",icon:"icon_cart_ro"},cart_ro_perm:{name:"RO Membrane (Permanent)",cost:3500,desc:"Reverse osmosis that never wears out. Auto and Advanced Filter Stations only.",tab:"filter",sub:"cartridge",icon:"icon_cart_ro_perm"},cart_lab:{name:"Lab Cartridge",cost:1500,life:300,desc:"UV, RO and mineral polish. Advanced Filter Station only.",tab:"filter",sub:"cartridge",icon:"icon_cart_lab"},cart_lab_perm:{name:"Lab Cartridge (Permanent)",cost:1e4,desc:"UV, RO and mineral polish that never wears out. Advanced Filter Station only.",tab:"filter",sub:"cartridge",icon:"icon_cart_lab_perm"},wire:{name:"Electric Wire",cost:10,desc:"Carries power from generators to machines.",tab:"utility",sub:"wire",icon:"icon_wire"},wire_junction:{name:"Wire Junction",cost:25,desc:"Joins wires and machines on every side.",tab:"utility",sub:"wire",icon:"icon_wire_junction"},solar_panel:{name:"Solar Panel",cost:30,watts:150,desc:"Cheap power. Weak under clouds and in rain.",tab:"power",sub:"gen",icon:"icon_solar_panel"},hand_crank:{name:"Hand Crank",cost:400,watts:400,desc:"Turn the wheel: 400 W for 5s. Each turn starts the 5s over.",tab:"power",sub:"gen",icon:"icon_hand_crank"},wind_turbine:{name:"Small Wind Turbine",cost:450,watts:400,desc:"Steady power in any weather, +50% in rain.",tab:"power",sub:"gen",icon:"icon_wind_turbine"},wind_turbine_big:{name:"Big Wind Turbine",cost:1200,watts:1500,desc:"Lots of steady power in any weather, +50% in rain.",tab:"power",sub:"gen",icon:"icon_wind_turbine_big"},power_bank:{name:"Power Bank",cost:500,watts:1200,life:60,desc:"A charged battery: 1200 W for 60 s. Gone once it's empty.",tab:"power",sub:"gen",icon:"icon_power_bank"},power_bank_charge:{name:"Rechargeable Power Bank",cost:2e3,watts:1200,life:60,desc:"1200 W for 60 s, like a Power Bank, but it stays when empty. Spare power from your panels charges it.",tab:"power",sub:"gen",icon:"icon_power_bank_charge"},motor_boost:{name:"Boost Motor",cost:3500,watts:0,life:60,mult:2,desc:"Boosts up to 2 motor pumps it touches: +100% speed. 60s of pumping, then it's gone.",tab:"power",sub:"overdrive",icon:"icon_motor_boost"},motor_overdrive:{name:"*Overdrive* Motor",cost:1e4,watts:0,life:60,mult:3,desc:"Overdrives up to 2 motor pumps it touches: +200% speed. 60s of pumping, then it's gone.",tab:"power",sub:"overdrive",icon:"icon_motor_overdrive"},hand_pump:{name:"Hand Pump",cost:8,crank:5,desc:"Each press pumps for 5s. No power needed.",tab:"station",sub:"pump",icon:"icon_hand_pump"},hand_pump_adv:{name:"Advanced Hand Pump",cost:50,crank:24,desc:"A bigger hand pump. Each press pumps for 5s.",tab:"station",sub:"pump",icon:"icon_hand_pump_adv"},hand_pump_heavy:{name:"Heavy Hand Pump",cost:1200,crank:75,desc:"A huge hand pump. Each press pumps for 5s. No power needed.",tab:"station",sub:"pump",icon:"icon_hand_pump_heavy"},auto_pump:{name:"Auto Pump",cost:90,lps:3,watts:150,desc:"A small electric pump, slow.",tab:"station",sub:"pump",icon:"icon_auto_pump"},pump_submersible:{name:"Submersible Pump",cost:350,lps:8,watts:400,desc:"A stronger electric pump.",tab:"station",sub:"pump",icon:"icon_pump_sub"},pump_diesel:{name:"Trash Pump",cost:1100,lps:18,watts:800,desc:"A fast electric pump.",tab:"station",sub:"pump",icon:"icon_pump_diesel"},pump_industrial:{name:"Industrial Pump",cost:6500,lps:45,watts:2e3,desc:"Municipal-grade. Drains the dam fast.",tab:"station",sub:"pump",icon:"icon_pump_industrial"},pump_siphon:{name:"Siphon Array",cost:22e3,lps:95,watts:3500,desc:"A huge siphon over the dam wall. Drains the dam very fast.",tab:"station",sub:"pump",icon:"icon_pump_siphon"},storage_box:{name:"Small Storage Box",cost:50,desc:"Keeps items you're not carrying.",tab:"utility",sub:"storage",icon:"icon_storage"},storage_box_m:{name:"Medium Storage Box",cost:600,desc:"Keeps more items.",tab:"utility",sub:"storage",icon:"icon_storage"},pipe:{name:"Pipe",cost:10,desc:"Carries water between pumps, tanks and machines.",tab:"utility",sub:"pipe",icon:"icon_pipe"},pipe_junction:{name:"Pipe Junction",cost:25,desc:"Joins pipes on every side: merges or splits water. No tank needed.",tab:"utility",sub:"pipe",icon:"icon_pipe_junction"},tank_small:{name:"Small Tank",cost:30,cap:300,desc:"A small tank.",tab:"tank",sub:"tank",icon:"icon_tank_small"},tank_drum:{name:"Drum",cost:100,cap:800,desc:"A big plastic drum.",tab:"tank",sub:"tank",icon:"icon_tank_drum"},tank_ibc:{name:"IBC Tote",cost:350,cap:2e3,desc:"A caged tote.",tab:"tank",sub:"tank",icon:"icon_tank_ibc"},tank_poly:{name:"Tank Tower (Stackable)",cost:1e3,cap:8e3,desc:"Water tower, holds the most.",tab:"tank",sub:"tank",icon:"icon_tank_poly"}},{icon_wire:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAABA9JREFUeJztmsuO3EQYRs9frnL51j0TEQUkFGXBArFC7FjBO2QRiTVvkZdgi3ghFjwDGyJFCMil23aP23ZVsehpTw/pjjIiSeXis+pp1chfHf9ftdUz8vD+vcBHjIodIDazgNgBYjMLiB0gNrOA2AFiMwuIHSA2s4DYAWIzC4gdIDazgNgBYjMLiB0gNrOA2AFiMwuIHSA2s4DYAWKjD38IIRAA9n8pEJD9SxE+RCYBIQREZLfhI3sNIRA+QDEarja/vnD4AI9rg5LAwoyUKZRWMFpxaq8+hPd2aq5V4MF3X/DtN1/y4JcVRgutc6zGnrGrCU2LDA1p2FDogdIECqvIU4USOTo174MYeXj/XpgmYDMySMkf6iuKVKONIdF6CryrQcA5xzD0uP4Cv10T+hrjW6zqKU2gslBadXKj71Kd9P7CIQSWhQa2uNVvrFewcYaeHJ8UJNkZOquwNkNrTZblSF4gcnsS471nNY486S9wzU6Mci2ZdBTaT2J0Iq9Up8M1b0rOVAERwYeAAHfODHemJRfABdvhb+rOU6/hYlB0weKSCmUX6GyBsTmpMRhjsNYiy1uEy9vsvacdHc/7C1zXELZrZGxJ6Sj0QJVClQmpfvt1unYGqMNRh90FLy9mjcIaxe3FfvUAPGN0T2k6R/Ms0PaKxqeMqoS0wmRLtC0wxqC1Jk2XUC0R+Xyamt45/uy3uG2Db3fnjPYtedJTGU+RCoU9Leb/1kkfe/PYx+H+bh4+J4iAToTzUnNe7lc6YE0IK5ruEW3jabZCPRoGKZB0gZjiWp3yvESV1cGGAs55nowDf/UbXFMT+obEtVjpKI2jskKRnq7Tf59pRI5LOSrglJTJySuIEREWecIiT/YrgRZo2Q6eunPUK2gGzSA5TuWobIm2FaktMEbvqpRliHwy3WnvHfU48mzYXtapRo01qXTkyUiVBkq7m9ZjWQNXk34jATcVc1SO7C7+Yp06oJvqtH4a2AyKJmSMkkNakWRLbFZiDs4ZqrNJrvee3vuDOq1haDFhQ54MFNrz6ZlGuHrueS0CXsYrT81ld1+s0wAM+LCi7R5Rrzxtr6jdbmowC5JsiclKtE4xRpPnBVKUiHxGCBD8yGbruF026OF3/nnecF7qScIbFXCKm9ZJHa3TBtiw2T6m3XiaflenPuR4U6LtgsRW2NTSDYqv76b8+MP3/PzTrzxara+yvA//JHVMzL5OpxhGT7P1NNvAuksYnePuOSRKOIs9ATflpueMAEYrbmnFralO6trvvJUz4G1wkzrt5cjr/BR4V3nZ1Bzy0X8jNAuIHSA2s4DYAWIzC4gdIDazgNgBYjMLiB0gNrOA2AFiMwuIHSA2s4DYAWIzC4gdIDazgNgBYjMLiB0gNv8CJ6nj1aOOlfkAAAAASUVORK5CYII=",icon_cart_charcoal:"data:image/png;base64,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",icon_bp_ice:"data:image/png;base64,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",icon_water_bottle:"data:image/png;base64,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",icon_motor_overdrive:"data:image/png;base64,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",icon_pipe:"data:image/png;base64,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",icon_relay:"data:image/png;base64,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",icon_hand_pump_adv:"data:image/png;base64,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",icon_bp_filter_auto:"data:image/png;base64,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",icon_cart_lab_perm:"data:image/png;base64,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",icon_tank_drum:"data:image/png;base64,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",icon_jug:"data:image/png;base64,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",icon_power_bank_charge:"data:image/png;base64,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",icon_conduit:"data:image/png;base64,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",icon_pump_diesel:"data:image/png;base64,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",icon_tank_ibc:"data:image/png;base64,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",icon_auto_pump:"data:image/png;base64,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",icon_mineral_lite:"data:image/png;base64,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",icon_cart_ro:"data:image/png;base64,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",icon_hand_pump_heavy:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAEGJJREFUeJzlm2uspVdZx3/PWu9t389tzpmZMp3OwExpy61gS7AVTVUQBSUhiJoYQmIQEwFN/IAaL1H5BhiFkIhKYowxxhhjSJCGEEG0trRAsVSK0+l0Zs6ZM+e677f3fddafnjfvc/eZ86ZSzidTuuTTHb22e9lPf/1f/7reZ61Ru764Nsd/49NvdgDeLHNu56LnHPgAAEReYGHdHPtmgA46xAlkPvtnHtZgXDVEHDWIkpI1ppUl1PSfoyIZIx4mdi+AGTOK5K1Ng/U7mZeqthBcjPHdlPsCgCcczntFemlJvdXXs3ytx/jaZYJZksvuxCY0oCR2IkShhfa/OaDR/mZH3qK92xoirfNjS7K9PBlAsKYAaO4FiXIxSZvKy7Sbjc4cbjHox8XftqsYHsDRKlMB6x90QZ9kDYVAiKCvdjkwdvfxHe/9wxf/O4GZ5Y1QeDxiY8G/NsH6pzYWh3rwyhcXsomd33w7W7kULrS4qFj9/GNp56gfbvGrxSxg5gH400++1uKINAAfPnRIb/zcIHu/DyQCSYiL8mwyADIhS1pdCk1he68wi9HWGNROiOJNNt88GSTj/6CD6LAWT75dwmfP1/D1SrAzsrxUjIZ1QK71X2UAGXC6MaOlba2+OS7Brz1jQEAw6Hh1z5heSQ6hAr9KSF9KZhMFkMjZ/eis7NunAo7YzndWONzvw5L89lC8vTZhI/8rcfqwmJ+/UsjLORGq8FJmtvugHdGW3ziI14eFo5//MqQjz9SIZ6bGV9/KwNxwwG7o/4WVYr4or6N1/5Jgb9/eAjAe38i4snfG/LzwTKu07/ll80bZsCk7Y73hc11/vwXU95wpw/AdiPlQ5+Gp6pLiFa3pD78QACMbFIfbJLy5t46f/ZhYaaa6cM3v5fw4X8IaCwsZNePkq5bICwOBICRTeqDa/d4/5FtPvZ+f6wPf/0vA/70qRnsbHV8/YutDwcKAHDFshltbfGHP9bnZ98agIoYDmM+80+az52P0OVCds+LmD8cOAAj2x3vJ7ZW+eGTP0rD1PjjX/oSjWaPD3w24PnZxSzfsDu1yM20Fwx2EckdszjnODd/hNX/fIxXrX6fjbrj8ELAv/6B4lNvWqa0tZUVYaPrrcs/7c73F6gJ84LzTpTK+olAZC3zrQa/8enj/MU/p+As73gg4vHfT/nl0jK02tmyqST/VDvfRV6QwuvmBF7OauscNgwpPfZVPvX8Evf/kcd/fDsGUfz2B0Ke/liH+xqXMOst0uUuaqWNW2mTrLUxg2QnNT9Au66u8IGasdhqDaylMz/Pr3zNcPcX1vnMh2BuJuBvfjfFuJi/evgUj/zvApFnSVNHp9/hO5fOoo5WDrQrdfMBADCWES2Up3lm7ggP/WWXH/GOUilEvPJEi+VzljjuI05hnWNuZo5jrQbLbnigy+ZNX3uEaQpngudQtRLPNDtsJiHfejThXL9MIA6sRWE5//xzPLd6/sC70jcXgFEGOAmCwEglN1Sfe12P9NAJoiAEFSBegWKrTnT+DPZoKX/OwQ3pxQmB/UwpXjfs8YpOk5RspgNPU281eTIe8qQ++Pm6KgDjZecGtsTG9NxnK80hOPZ/VqwUDggAEdCAU0IqcqAzP7I9ARip7GRWlpWzO1tkewEypc4TW2ljE7lCA3ab5Ndbsmep/EEy8cyDtD03RkZOJGtNBstbmDidSkhGQjSdrdmsr9ju85by7Sx2M2xlv5m7hjM3q0DaN6gKK0PuLZzmfcMyDz1dx6ynJNsD0l48dnY6W8se9erCId7zkz/Fr77rvaTrbWCaBWP67wnKBOP2FcyDtemdoVF7fK3NXbOnuWf9Am+Yq8HCLO8WYWgMW40+a50ulztdvnb8JLa3TpIYBpEQHa1wtrXGmTNneHblAlKLAHY6y5PvGjnmHBPxcsUAp/TCHLwITGtAPgPHXI2j7U3uLhXoOodLEhygRJgtFDlUKvHGJThUrPDs7BF+vH6RohKeP1vnwlaD/+l+lcd9jQ0cZtBHhx468jE5czApysv2GMZl8HKDd/uLxGk6pv/YXVGkacoDvQKPX2qijtYOLBscAzBqgydbHY5UT3GicRkJQsQ5lOxESmINklq+64d8bzjkvtYa1cAjMcKp+Tles3iI9WHM25RQ9mZpJwn1Vp/n6lucOLRAfzjAn1+gtpyw3W1gj4Z4hZAHj7yOKOkhrW1CpUmcA1FoHL6zmDRBbr+b+22Xx4bPo/MW/A8KwgQDMipGPVj0usxrRQrILtZpBCvCUzPHOFRf5oSvSZRCHAyTlH6aUgKshWYc44uwWC5xtFohThLWrKN78tU81K1z7+Eal5ttnjnfpH2X4ZyK0IUqR02Mby3KOQYI9aiIuvu1pGmXcxcvwPGdkHGjEBq17CfC6HrA2QEgv/iQV2Y2iYmUkLjpFdsJ+Nay6fnYQZ3bkxiZSE6UUijASgacl0tYYi2xMWhrOVOeYbbZ4v5AY53jVbUqS/PzPOz5GGM4GxQ5KyUQL5ME5/Cr0O31uPidJ6hbhVksowNvzy6S7BLSa4GgJi80/ZiZsErNmilFnnoBsK59HB5LWIzIFSy54rsIgQjNMGLVKu7F4AUBTmBgDP3hEOcEJQrlhSgdoBRoDUoLon2SxLE9NLyuFPChbY+3PLqM2ghIN2KSxoC0H2dOW0fc7GKT9LrqhowBOYtsL6ZYrFBodsDzr3TegRVhS/vMD9sUlXC9PQrlHBe9gGq/w5KnSKzLkhwRqs6yGLdY9yKyHNABKqc1WONQYrlvrsLPHT5E5Hu8dn6O94lg7AwDY2lu9znbbPL44VcQbwvNlXNsn56hcGR255zTXuOacjA2iA6InMOyx0ziiIHNoMKMNVmaeh0aJA4SUZwN51hKEwKlpu9zjtPDHqI9bBrnLTCLMyk2jTEmJihUeefhBXyt6CUJzTimPhjQThKMs8xHIeVXniJMDJ1L55HaIv5yxoqr9RlzADJPlRXm4waeujJfd3kWHIvC2ZiS2T9Mdt+ncXS1Jo27HHYWuyt2rVLMmZQH2hvowmz+WEH8MncO2ogoTvU2iJwjthYtCk8UvtJopfCBDdE8mTg2zj2LF/j4/QazcUzc6OYY703VqTxAOcFau2dCkg1pBIAhdPa6MzPlHC2lsVaoKcE4N8UuhWAE5pKYd6x9n5b2UCLM2JR10ZhkyFIaY1SuN7veK9ZyuVShuVXHWksS1QiGLZKohunFMFMah/kVY5v8MqLlfmEtzmFyYQluoDQToC0KJx6hsGc1qBCs1iilmLMpFZMi1nLJD7AqYE4Y7zNO3eccA6U5U5in0ewgIhTS7vjTxWbk3Z5jm2KAVZbtcJa028q+k8+U2rW0kK+511siAwMRFvpbeJIxYE+g8j9byWpAJ4qO53N40CTiykzYCWgHHc9j0KkzGMYQVLAmwYrD83yw8VXHlifpeepZ8Om16jTjmIJWBFrjexpP6Qx5pdDO4RDi3Inr5UEiigiLErk+4cSRAFt+hYoz+94nztHWHr1uh3DQxFrDyQBO+I6aHYCnxk/cy6YYIMWAheIcW4MSm089SbVYoOx5RL5HwfexWlNSGuUF9EQRWItRGjueur2zMAeko9+vs6kjZKA5m1CwZt+ExjlHS/sMBm1S5zhEzPtuuw1fhK61LDeafP58gn9879TZm/xj7bLl2IPH6LTbnL3jbkQHVBoreGmC1+vgLx2hHPg4C6vaZ8EZfGsI04QoCBBPQ64R1mWDs2R7hb6zdK3D7V5b93IqzyRTEcDhO7fP7IMToe8gjhP6KuRVYcBcGDKwlgURqgvzvPlb3+GJV5we7ytMgjBmgBkk3Hn4BGfOnMM6S61aBhxSugODIzGWPtCSTAO2izN8XRyX1hrc2VijqoSSCAWtKAc+BT8g9D08zyPQiqrWXFYKKw4tCuts5tQ+rMmnF5y7at8uFeFyaYkkXUF7Pmv9AQ+vrDLre1Q9D9fv8/Vjxynt00+cqAVgmMTUSlVSkzJqR9j80+WzIflWt1IaBOZny7QWX0PdOuLUUepuIcMBQW9IkLQp4Kg6y7DSo1lbYrV+icViAaVzbfF11ifM2TLaXXYZIgBc64SysxZrLUXTp+GV+XJzSJJ2KVVrnCgWKHkxCz2ffjygFVlU6I3BntYAURhjsrp9YkayNlgGhCiQCT5GUQEH+BqCACgeyfIFZxlYx7axnDcO4xTd5hb/PkhYHCYExlDAUlGKsudRCHwKvo/vefi+j1hLKU1AB/RFoTC4ESvG4x31i3b+VnR9LBbxhWN33MHsbI23JCmvf/091BtNvvSVr7B9PB2X01PVYJqmBOWAYHTawzqsNVhrMc5kHaMMmp3b3E5TY8waB6BBga/ADzJVL4aLqKVDtHBY40iNJTZQaa+hh0P8QY+CSQmNobh0mHIQggRsiWZgEnzPAy2o0TklBDEp84NNlBK6fjmb1cDj5MkTlCtleoMhIvCNJ77N+uV10rVVOH50PH5vNMvK1/z3YBlWn8dLIXI+Vb9ALapQjSqEXoDyfbTn4XBj2qVpirVmhOEYHBHJwcppiqB0PmMOtAfahwigdAzrHAMcPWtJEouns/Ia02ezNMMXdIFw9VmWGlvMBT5F3yfyPcpaUy1CFIbEm2uo2SVOnjxBGAYYY9B58rSycomN9U2C3avAJJ38agGy0ysMgQ0ca6aB7a/j2ilqaAmsR1VHVIMy1ahEISgQRVE+K2BdBkz2z1xxHmjUVd4BZpQZ5r9rTaBc3iqUvCPlUAxZC4psH1vAKZ9qYwVvGBMNOrjEgWhcdYFTp15JGIbj9zrneO65c/TWLqILMwyjylQY7XlcfhxTIiitUOUIMnZhgDqw7bqYQQPXTZAtS2gUJRVRDUqUwxLVqEgQROhcfafCKWfM5JI0xZix4OYgIDgHs/OHUErA2Wx1co6Oc8RJSqHVZnFxCYB77jmN73v81yPfZOXSKvV6nZLWOK1p0iWIZsfv3CWCo42PK9vTU8CQbZp4hQAKwRiYFtBigE06pL0hsm3xE6GAT9mPqEVValGZKCygtRo3LKy1mNRiyRiz0xKXMTAiYK3FOcXk6oRAEGqWFiOsdSRpyoULlzDGcP7CRdrtNiXbJynMULdt/HuXpsC/5t7g9E7PrhL5CnAyYJTvEdQ8qGU/94E+jjVTx/bXsK0EL4HIepR1gVpUohpVKEVFPC8bkjEmF+LsiI3J2ePYmzXWZUf1fN+j0WjSarbpdDqUbJ+0MEPdNgnuPTLlPPyAm6P7gbMXMAgT4ZTtF8TANrDlOpj+Nm47QQ0NvtUUCZkJK9SiMqWwgB8E4Ak6P3A50pksnFx+xDl3ytNoXxMlHdLSHJuuRTRyfld36AXZHb5+YLLfRQleMYRiCIAFOkCHAecHbWwvhrrFT6AkIRW/RDUsUokqRGGI1l4WIs5hzahucKSFGbalRfT6w+P37+4O3dTt8WuG0x7A6MhHRzv9yS7QJeFSuo3pr+JaBj/Olu2KV6AalKiVqmjlsRl0KN4z4fweBdUtcz5gLwGGq4STp1GVImT/V4MhMMSxYduYwRYuTq/pPNxCAOxnNxROMh1O13Mm+ZYHYD+7JjBc3fGRvWQB2M9udK/w/wDY91UsEfefXgAAAABJRU5ErkJggg==",icon_hand_pump:"data:image/png;base64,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",icon_relay_100:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAADXRJREFUeJztm1lsncd1x39nvu1uXEVrIWlrsbxrsR3bcSCnjePEdZEgKYI8BEEDt0D60Kf6oShaIG3Rl7YIUj+0fWiDFkWBxCiKFG2ApHbr2nHrQrYT2Y4Sa7FlUyRlkZRIc7nrt81MH757LymZvPdKpkQH9Z+gRH7f3Jkz/5n5nzNnhjLy609Y/h9DbbUBW42PCNhqA7YaHxGw1QZsNT4iYKsN2Gp8RMBWG7DVcLeiUWst2MsCUBFE5Lrbct0JsMYgSsE6nW2/u464rgS0Omh1ymDtXW7Kl1ECk41+lvPjiOtedxKuGwGtjhXK5/jWL53l4/sdPCebBXFa5qdT0/zO83up9d94XUm4LgS0OjRQnuT53zwPOLy3kqJEQCDVlrt3u/zo8Ske+UdNpX/PdSPhmrdgrc06Ul/he1+eRhvLck1TCBT5QMj5QiEQVmoaEeGfvjCJrS5nS+VyobwGuCYEWGvb3y21f2TgDLu2eVQalpwnJNqgjcUYS6otgSdU6obxHT53c7JV0bUw7xJsOgHWWqTp0kSkOfplvv5ASK2h8Z2snLPGCzhKEMBzIIoND95wEZsm12UWbDoBIgJRHae2iE0TAH5lh+bGbQ6N2NBa1o4jOEpQSnCbYqgURAkM5yLyixNZwV8UAqwxAAxUp5j4reeY+92X+LMDL+CvzPD44QkkreA7dp3+CBbBWlAiRHHCe1XFk4/M49YWrvks2PQZMOTV6dvughKc2jz7nFn2Dq1wovwglXQI39VANuVB8CTEkwREyOVc3p1dou4dIN32RQaTi1mlv0gEaKtAA0pYDh0Sq0iNYjbczeS8TxglaGPRFrAxZxsf41x9D1aHzMyHLFTgvpve4+KZH1AJr96Otgh3wSbGAVlj2gJuCqmLqyA2DoVA8YmhfwMsK3UHS0wjtOikxrv+GLae4BTrKK/EUH+BY6emUURY9dDVWdIU4st/Xg+bQkDm6zN535F3CFdGyHlLDOcTpoL9fOu5U/zeZyqUG4ZCzscaGCwBBIyap5FhhcgwxZxiarZMlKQcXxwjGrk5WypXsElqdTjTpFW7NsLmLIHmVDvsRHzlsd/mr58/yMQ5j13DBbyozMsXd3MiepRqXMDqCGUbuDRwiPBVgichjm3QCCMW6zkq3v2cCm/OBNDonneJrc7vDk/zg0f/k6cf+y8O6uPtd+vhA8+AVqRnG3U+98gRqouTPDT+GlHqc+P4To5+7RTTle28Wf0kk+xjwM5R4CIFtYxDDAgpPjGDLITbeOHdaQKVkKqVNrktD9PChiGytSDCZ/fM8+D9QDXlky+9w88rhze0/4MvgWajflynVNqGWTzJUCEisTkcq0nxGCtdpD/5DufTg6ywjwtmFK19aPoCi8VXKSLzDMkEw+osvroto8e5chNXIhcSSOqGc4sKvI3LbpoIBmJRjovHCp4LRgtgibUB61J0ytzp/TepfZmGKRKbIrrZvCKh4DaI7TJv2SluHR3g2w8s8vLUUc4sepxdyVHVN1DKDXJ2aYlwaEfHjZISCwJKCZ7b2RNsGgENK+gkIkz6OL9gKBQMA0WHbQVFPdSEsYMoHyWGkltBWEGansNawXEd5mtQKha59/ZhBkqKO8YhcEMqaYGXal9ifrHOq68d4+mZCzCyq8OOcVUzrL3k1ysj4JLU1QYpq5YBaWmIbzz1XQ711bjz0w45WeQnb2hePj/Akf2WQ3sC0lTjuoKxlzVrQawQpynj2wMKOYdqXYMCl5C3a2O8h8tbZ05SqVRwdIp5nyWrUBiwBrEmmw0dy3bofGszI0plrqVTYCGC3T7KvMDDn0q464BPGId85+K9lJMA31W0Pt0MftvfTQaw1hJ4inzgEPiKwBVcRxHJICKWRr2OUgqzkS40B0iZPIQ+kfaoRfnmq/Wnwbo1tTqv6svsdmcxVpi2Y5Dr6yGw0FAXiCDWDnld4d4bLdpYfE82jmot+J7izakq+cAhFziUCgGjQ5pCPo+f+gCEcYQp9mcjt4Edx2f28sffvw9rNSfnz2DHTHtPcbntHZfANx84xuNfSMHCV785z7P6k23V3wgOBvwIxOBKgjWWSFsKxmYDreR9S1Ikq9ZzFCNDAe+tRMwtwQsz45yI84x6P+dTh/rxgwJnlidRY9u7DETMXGUQYyyCadu7XvmOBDgOULHoRsr8Ugz9nUpnqDUKPHvsfgruMj+dC4mNSy1W7BhQNCKDshbb7DQtgbKQpIZSwWG4z+Pk2TL1xOE1GUONDDIF/MOpd5CwDjt2b6xpzcHZt32aP3j0Agsrmr9cmGVKbt+QsM4i2CzhuNnevRc0Yo+njt1DmkYsLE2ji4o/fH6E731tmXpscB1pa0FbXxUoK/ieohZpLPDDi7egdg5i0xSUoAolKJSan+u8DIt+zJ5b5tizlFD0O9vbcyjc6548nws5sneCu3bOc8vwNOK6LCZ5hCz5mWiL1lkqrPVlTCaAlVrK4kqK6wg11QeAuG47nrfGdO08gLEKIp8kDjCmc9kubhAwgtGZXveCXC7h64/+CFtVfP/5eZ46cSsOWSbIc7Lsj7VZ9Gftqot2HaHa0CxXEwqBoNDZi0aFgi4TqgKmMNSTDbb9T/u/DbEuAS2GfTEQhKhUk1NBb41bAeOAY0mse4kBbTcoWUpEZO2zLD3mKAGxGJup9nO/9iKH7wBqmn1/cbCnlLmnNLgRnpPiNOOAnt3g2u3k/07cxvjrCbXQMLdShSK9b00tq5HeBrPnci3I5kVLFwVJY+4Y1ejQoVJNkbDaWYibti1WdzB5tkgUJ8yWI2z/xsum4xI4ObeDvzs6ThzHzJePwmin0tcAItQSGCwJ2oLuUbImFnbwp8/cj4hhYul16Mu8Q09xQKuAKMVdu6bZP6rQScTpyRpV6BoHWABjMdqiuwhQV1ibLYmWVvRY3WBhkV0D24gSGMqXmW0ul57dYIupI/vP8pVffhsaKc/+rMi5Hhr3RUNR4WAZzJsPnNDUVsAKxkp3RWsOzp4bZviTL06wtKz5/dkqJ7nn6uKAOHUBA6iu7qQ1K6aT7fztv8yxdyTlr169CRUEOLG+Oh6speRG4LjknXjVM3SBABRDhtJ0NdjaAF22w2us7tr/bI2lpRG+cfrT2cOm47jyzgtWKYzWPPfWndyya4VzF4Q06jE1BqAVqVbQhbSOBAgWNFjd0ucuZl+2Y2xNuUClXT+7FsYa8jYkSjXf/cm95AKhUm3QiN7ovRLpTTI6xgGp9sANEccQtKrr4gZljdraWoWd5iJPPjZDue7j9RBOew6Uayl//vAF/vm0y3AuoVAco6TKOH638czQ0gvb+rkDOsYBz5w6RIRHGGkmFqag1EPrrBL4pf038cRDFWxZY4zgqu7zSATSFDwJ+aPPXmB82zu4Xp5Kpca/vr2fWg/tlzwNDrgCBTftKJ4bO1YRlmoeL03ezI+nd9OIe/PBrQxu3/y77Cr4nD8/g+M4tIOcdQZEZPV5I9LsGyuyd7TEmekyvmvJ9zcoBknPYvLqXB8rM5q5JcNrS9s7ll03DmjNgodvPc39+5eJopjJmRUq0DUOaL27fbCP5eUKdocgTkCSZPcAhMy3tzptUZccYx05uI3+oseLxxdIih/HC95E0jA7cuuCVnj8M3WYm//+tiwtNlho92s9dKx138gin3ngNT5333EG8lFXA9Y2lOgUY1KOVz7PK5Wv4khCMTA4KovqEg1xKpg0BBMSp5a+gsv4DR7/8dIkb59PKY0cQKEghWxiXcEBiZ9DgkLXXWxHLxBpF6IcNkqzgOQK4EiWR1yqQjUWjLObA2NLlIIGRVcjkiU8z0afYD7czqHivyMqYK5cIA4OYQbu5vSZWbirgu035GsJyvbmTdZ6o25b585uUCyIQaTXzfCqiDZSTaFQZP7iDK4oZuUAr87EDOQaDOTrlPwIl5Cw707KcT+n3jxMaPpZDgvovM+Zd94ialT5mxuOcNNIhZkFaDR6kcCW7b1ZfM1uiZ1IFXvm59k5MkIcRyRpjDbCfK3EhUpf81KE4LsXcNQcUTKGEovjWKypU6ss4/s5jp7dzdEpj7BRJ9Wvb7qd3RMiiUWnvYdybREdGOaH5QY7Z9/g7p3b2T44iOu62VmfNasXqciOyPI5AVEopYiiiFpiWXQq/Mbtx6mlOzDRAj+eg96UqHd0JKDoGBh2cWrNw4Ye0YojJMhzIRjjmVqMM/sO/TZlJPAYCAJynkvgZs1HaUojTliJYhbjhLI4pDffieiEL3/saYqDLvWFkCdfuev6EvDEiwd56sQsYQLH2NvqXU8Vt+/2WIt4PmbbTpaB5eZ7awxEzbhO+Uig2nsHyPRewiph4lNMHcL0KjdUXbBhKGytJSzt4n/iXdnDUvds7Hr1tBIRa61vnTaxJq11aZnsYoMVlQlx6wTpGlwm33AGyOWGf4Dr7LI21Gvicv+8tswl7wzXpOMtdHGD7zd8s9ArmVEq6BR0duNl07ElfzDRKwTL6LCFPmEwVCjbW0LkSvChJsD4RT7/7TF+9dYyb5wvUC6OX/GlqW74UBLQTsw6Dq+Ye3jldPP5VQhxN3woCVgLa8zq8fE1+LuiDz0B7ROgayTG/wc5fnhubfX3UwAAAABJRU5ErkJggg==",icon_pump_industrial:"data:image/png;base64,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",icon_pump_sub:"data:image/png;base64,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",icon_mineral_perm:"data:image/png;base64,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",icon_wind_turbine_big:"data:image/png;base64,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",icon_motor_boost:"data:image/png;base64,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",icon_bp_bottling:"data:image/png;base64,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",icon_storage:"data:image/png;base64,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",icon_bp_filter:"data:image/png;base64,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",icon_pipe_junction:"data:image/png;base64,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",icon_tank_small:"data:image/png;base64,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",icon_relay_75:"data:image/png;base64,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",icon_bp_filter_adv:"data:image/png;base64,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",icon_relay_25:"data:image/png;base64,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",icon_cup:"data:image/png;base64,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",icon_water_barrel:"data:image/png;base64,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",icon_pump_siphon:"data:image/png;base64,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",icon_conveyor:"data:image/png;base64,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",icon_cart_ro_perm:"data:image/png;base64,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",icon_tank_poly:"data:image/png;base64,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",icon_hammer:"data:image/png;base64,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",icon_cart_cloth:"data:image/png;base64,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",icon_cart_lab:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAB8tJREFUeJztm02MHEcVx3+vqud7d71er+31V7AtZDvIwpGQgqOQoAiJRUQBIeDCnUhcuABSOHPggLgQcQg3hBQhBSEh8ZGIyCiCiyEgyzbEcXAs27E3a++uvePd2Znurnocuntmdm3HiGz1WA5/aaant2ur6/3rvVfvva6W2aeeVz7CMKMewKjxfwJGPYBRY6QEqCqqo3VB0ShumgmtiJj83AOCiJQ+ltIJUNVcULkLEVo6CaUSUAiYpj2e+OwFnvmcUqnAiROWP79+gMjWSiehZA1QQMC0+cEPa0Cm+sePrTD7Whvs9kGbkjAaJ2gUiOl0UuLE8fbfruPUj2YoZd1IVSn8vRz+PB2/j1qtizVrrNUeJdl9fF3bshDcBFQ9ChgxSK7aN9b2842fPs+u5mmMiXjr0gyXr77I0Tp9h+jVIwzOQyEYAcMeXgDvPZ14jRhLbXIPN9qWy3OPYStKurKM1CdY6l2hRkK9Uscam/cTdokMQsDwUne7u0pn6hNUDs5S2/0pmjVwPRDvGGuCrVja7RXs9k/SeuK7pF2l/f5pkguv0lg8w3i9taHPzcWmE1AM1HvHjbGPM/HsC0xG4FPwCaSdBLAQWVDFKyAWdSlpx4Gx1Pceo3ngGC6G63/5MdPtcxgxQUjYdAMrXN1CdQfbnn0B3+2R3O7heykIiK0gNjOLgVcEEY9EFlBc7EjaXTSO2Tr7HW5UZ/q9bzY2nYDC0cneJ0m7oBikUkNs1BdaneIdeK+oA1SotqYypwcYa5FKHUXRBNj16X7vm41gTtB3ljAW8Jk3V5/Pnkg244a+Oje27qQxOYP3AIJ6xRhBbESawOqlkwxU5gE3gUJNm5dfozM/D1LDxTFiJf+AiTISUEEVjDGYKLsmRjEGXNxlee4SF994menOO3nfm68Bm28CYlD1jNdbNN74Hmvzp4mqVXyc4B1oCkWcI4a+TKqgqYIKPvHMnf0T8//4JQeXfs9Ea0uwVSBIlCFi8N5RqzYwF39Nz0CSekx+Q/FASmb//aNiRUg7q1w58zrtlR5T8Ts0ai28d8HigHBhVj7gA415vv8cbB2HTgrLPViJoesgTqHns9+rKbQTWF65jaxe45vP7WH/lF/XVwgED4UrkeHLR+Ez++Cfc8q/rsK7C7C4oqzFhsgotQpM1JUje4QxB2b1EEeP7OTMbw2hU6TgBBTOf0sDnj4iPH1kcC11YI2sm+D5efj72YjbHUcZOVFwAgrZUs1tn0yjjQiRHbRzHqyB211IvWKNECLw2YjwBREZHOwHeBwjg2Mmejkpcfh6wP8oh/TjwrB44J4LFMudoqVUxsqtCRbPAUQGv4cg1qJZPNzPKUKjNAK8933hRSQ7Dl0vcgVVxbkU7x1lLAOlEWCMQcwHWFzhBK3F2gqoL2UZDOYDitl9ZHt+C3Wgnvt6RfWgKabaZGZreAaCO8F6+yykVyCqDbIf9Tkhw5/M9jVqoM0d1JfOUr+VZYEhvUH4qnC8Aq9+HbZ9BQ5/CSYOZmRshAB4ooUztN58BS7+hu6tFtyl6WYifCRoLWgP3noJLv4CWntg7BFo7IDqRCZ49yasLUEyR/PUWdK/XiXeNg52MvTwSnCCqiAW6pMQKXSuwMq7ZOWfItXJTaNRQ23WVqwgwVOhMkyg+FYHKmBqYOvcYdmqYCXTFnWgtpRIYAT7A/Tu67sCau74U2g8WKFwOeH/OoR3guvCPfLi3+BUiqxXAacMm30ZGlCOCXgy4Qp9y3PePjcFMZKHwl6L0+AI7wSLGbUySPo3QvIvyUrn1khfKUIjuA9IUpdtiJCI/2pOVUAsVjzqwi+DwQgoZu9yvB+iMeguZsubmCwuuOvHIDjoLOIrYyxUD6zrKwSCa4Bv7oHZV9B9X8yISDrQuwm9pfxY/F6CZBUXjZEe+gLJV3+GH5u5/w0+JMI7QZ+A7ESeeRGSZfTWeVi+gHRvoGkPvINqE6rbYPshVpcmcHMpduc0+JcBe99bfBiUsArkdu9iaEwhjeOw6/jwFWBIzeNFJHkbklbQByIFSowEDYMo8G6RoIKJMqIwma94KCpCsuHknrM6tFuCj3BZ/KHfKqta7CPK6oTZeVb/s1bww1Xhh8EHFKrs8qDGmPUZT1YgNutK5GnqcO4hqQoXGx2jyOa7xwbRnfeaT3JGiLVZybxSibKw2IRX0IBV4UyoHYcfB6AXK0laPPHNBLXWZNtjhnKEOE7prPWwkjJ+4PF1fYVAOAJy+z01P8VcG1pNQyWyWGtABK/rP4W9t5oRM1N1Li5UOXdlbV1fIRBcxxY7Fb71c/jaY/DUo7BvCszQ3qCNuHYz4lcnhROn3mPp/evsbIR9kSLgXmGPiKGydIplneVHf4CXTvTYOyXs3yFMj1tqEVijrPaEhduOuWXLuQs9zp08z9jkNC2/UPRGqOpAQA3IBryt/TaLf/wJU09+G6nC5VX493noO3nNgj5jDPUmUJtmvCHUrv2Oj9UToEIo4QEk5Jujw6q70l2l09yNbD9KNH2YaHw3pjaWtYs7JO33cIvnSa++Sas3z3hzyx19hEBQAmDw8sOwEF49zqU47wCwxmJNhBl6eHq3/wuBEuKAPLZXRVEEwYjBRFUqG9oOtykrJC4tFBaR/np+r1dihtuUhZG8ODmKFyTvhQfrwcgI8B8tGk9MLr9IugAAAABJRU5ErkJggg==",icon_solar_panel:"data:image/png;base64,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",icon_wire_junction:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAABNhJREFUeJztmEuPFFUYhp9z6trVt7mBAgqKYUGISMywIYYFbjQxIfGy85f4J/w5JpAgxgUkmLAwQhAnowSHuTDd09O3qq6qc1x0V8PgDNPjdHEmsZ5ld6fO+z39nfNVlfjuyzOa/zHSdADTFAJMBzBNIcB0ANMUAkwHME0hwHQA0xQCTAcwTSHAdADTFAJMBzBNIcB0ANMUAkwHME0hwHSA16G1Rql839nauV79ECitkUIgRL7rHMkOUGpY/FY34cFKRJpjFxy5DkiVxpKCVi/h9p8OYVKiZLd5/7g/7oppcqQ6ICt+sx1za9mjn1h48TqnFzwA8tgNB+oArTUaQA/TZIHEFP6VrPinjQF3VwIGKdTUc75YnB2vPY11XuVAAoQQw6J3yaG0HooZfb+fnEymAJQGSwqWNyJ+Wa0Qp4q3nQbXLsyMf5tH8TChgCzAnaWIXiyYDxRlV1ArSWolScm1hntzl4xaa/QrYjQMT/jRx5aA5Y2Ie2s1okHEmWCbq+frO9bOi30FZAGSVPO04yG9MltdDT2B2kzRaYxvJQRWQsVV1H1NzZfUA4vAlUj571EmgO1+SpJqKr7kyWbMvWcB0aDH2WqHq+fr6JG1PIuHCQRkASwJn34Q0+hust3XtEJBR1mE2qGXukSUaA0sVgagthRpmuCKmEDGlB1FzdfMlCRzZUk7Enxz7SM+vzJDZ73D3UcRz39KURv3uXKuPh57w27RUz1rDiwgQwjBXMVhruLs+DxOFJ2oTydMaXYVrUjQTiV9ZRNqm9iu0Elt1rug2gohLS5f+piGsrh5P2HeK3FjSdLqNbl4zAWG58FuHPScmYRDTwHHlszaktmyzbvzO8P2o5hWP2Srp2iF0A4VOAvYXsD3PzzGdRxOnTjJX09W2Vx7ws+WT+lpTNlJqHmKqgf1kqTqWwSenPicOci9wqGnQLZXx2IAMQpR9i3KvsXJ2Re/b3bb/Lb0Oxsrf2BbNhfOnWXddfBFn1Q79LRPlFo0QwkhqEaKShM8ERM4MVUnpeYzPGdKkrJvYe1yzuQiYDey9ttLDAzHXCblwbOElfBvut0ui6ddGst3qA+afHLJZZAo2v0urb6iHY66JrHoa4cQl0Hi08ZmJQbdUqRpisOAwEoI7JSKqzlek7wz5745AXuRiVFaj/f0j48GNNQsra3nfHbe4cwxD2jCcNzj2pL5qmS+uvNaSarpjs6ZrZ6mFWq2I0lf24TKJhFlOomkgc2vjxt8e3m45iQjNNdngZfv3W8+jGmLWdrNda5/6HC87pIqPe4cKcSe28m2BPXAph7YnJp7cX2tNb1BQieM2O4rNjqaEwsKSzoT3z/kJuDl4m88jNnWNXrNVa5f9JmtOONb35fZbzu9KkYIQdmzKHsWb9Xh3C7X2o9cBOhR8Uppbj5K2VY1Oo1Vvl4sUy3Zuxb/OvYSk60F7JhOuU2BSchaL4oVt5egrauEW/+9+P14nZxJmL6AUY61VsxmGCDCNb5arBB4FmrKxU+DqQvI2u/0gscV3eXETAXPkcO3PEeseMh5Crx3zAdGZ8IRLB7ewBgU5P9EdxhyFTDt93d5cKTeCZqgEGA6gGkKAaYDmKYQYDqAaQoBpgOYphBgOoBpCgGmA5imEGA6gGkKAaYDmKYQYDqAaf4BkWgZjgwR6rcAAAAASUVORK5CYII=",icon_bucket:"data:image/png;base64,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",icon_cart_sand:"data:image/png;base64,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",icon_hand_crank:"data:image/png;base64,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",icon_mineral:"data:image/png;base64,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",icon_wind_turbine:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAACydJREFUeJztm3mUFMUdxz/V3XPPHrDLurggK+FQiYBHFlS8HsEIkmBUjMZoLo0aVDTxIjHxiKg5eBoVcxiJ5lBfMPriQTxjnlFUBI2Kys3i3gcse8zMdk93Vf7o7lmORYXt2fG9+Htvtna6q6t/9a3fUfX7/Ub86LRRiv9j0grNQKHpMwAKzUChqeAAKKVQqnBmqOAACCEQQhQMBKMgb/VISoUCNEEOBCHEoPJQEAmQ3mpni8dy2V0vUTP3J2RtWRBJKAgA/hrbW9ejaRqnnn0+ieqjARhsTSgMAEIgpSIREdw878uYpsVVt/6RDjOEprn3Bo2XQu0EfX13pKIudgwTJtcw7fAxLFs8D13r3x4o5duM4OxE3iVAfoybc6TCdhRbtnzIcV+cTeXkrwKw6xM+IEFOHvIMgFIK7RO4OV0TxONxTNPk8uvvoCdUhSb6VMGfvGUrtlmxQHnMGwA+0x1WhG5zzyAIIQhH4mxc8w6vvLgMgFvue5btGVx74Ik9QPXUM5lz0a258YOgvADgTz5lKhY/voar73mRHnNPbk6hh0KkOttYungBAIlEgtMuvR3pS5DXs+b4WWxa/16gvOYJALetnDAdIQS/++U1JCPaHjc60rFJFJczNNzL4tuuAWD6zK8SrpqS62M7isqqA2mp3+y+IyBeA98JKqXQNEHaUty08Pe8tWoFmS2vEgl9NNZKSQA2LX+YBx+azKbaBn5w8x9YcM6RDIlYZGzByFHVdLbVkwAXgQDsYeAS4K9+2bhj0Q2Dexd+n0hIQ8o9b3MVoJQDQH0qwYN/e4Kuri5KSoo558q73E7hYgBS21sC5TdQAHZc/WtuW8Ibr71CUrbm9F4qhZTeR7n9pQKBQDmStR0JkmNPwqx/lZnHTgTgmBO+RCp6AEXDRrovsXrcNiBvGKgKKAVCgCgaSSgU5v5fXU6p7mKcW/xdGI8YAifbS7xsBEruT/2bj1NzgOKR3/6EE2edAcCVt/0J2+xl3abNhLBwIQuGgrUBHleHH/8V6hsaMDubaROQlRq2FDhKw8FACgOlhZDCAC1MJCrIWhapLcupOcC1BaWhDPfefj0XXHEj+1VWEQqF+MfjjxEzAlJ+jwIDwN/0AFSPmcB/XnmdbSXTKCopRUmJcrJgW5A1EdJGKBuyGZRtIaUkmUxQOulLrN2ygqpwK8mozuoXHoArbkTTNGxH8v6by4mG9+xN9oUC9wK2o4gmS3h20YWMoAuVhrAhMDSBrtHHuADC7qcxOo6tbQ2EutdRPO4k0qEwjRtfYnSsjRsuncsNdy2lbVsHPZ1bgcAcAJAHL2A6sGHtaiqjPRTFdIpjOtGQhqGL3ORd4+caRsuWKKHhODYHlVuUtTxOx9rnKBk9jdrkDGSkHIC6hgbOu3gB3aZ7GPrU7gQdpaOFYmTtvn38jh/wwmBefxeUvpNhJKQxvrSb4vpHyTa8xrcvuZaeVIrmpibGjxtL0YhJ3rjB8BsYACrXCsZ8/ki6s0buuh/3+0i9VQrNu207ilhYo6rY4cDqUTQ0NjOsogKA2V+/BClddxuEFAS/EdKiJIuKiFSM9y7s/Rie5+TUC28GoKG5Cat7OwBHHTeDzmxkX4fejYI/C2gamUyGqTPPJWPJvV4p6Vn4THQk02edTmd3NxvWvMtff34B6VQ3APuNOdLtHAACwQPgmGQtk9HjJ2AmPwfA3kS4NCGwbMnF190DwPaubt5bvowhEYsnlz4AwFHT57h9tYH7gsAA8FkJY9K1rQ3LNJl+1uX09MpciKtfUn1OzQdq6MEzGHvwobRvbWfj5lqs5tUALP/nXwA44qgT6Tb7jOxAKDgAhBu8iIcF/33lGXRdZ0T1aKKjPkm0V6HpBrom6LRCLLjtPhzHJm3avPDoEobGPe+RbqKlqZ6y8goco9h7cmCUl3jAxpVPk0gk2Nbexpe/dSVtaSMX3emPhBBIxwbg1ItuAaCjYzubamvZ9sELgBs7jIcFTy1dAkC8pNJ9eIAIBAqArwalehdvvfwMiWQRmqYxadbFua3ybiIrwNBD9HR1IMsO5YunzKU3naLHtHjygUUMjbubJn/s91Y8D8CQ/Ubu/NJ9pGABEH2rvPKJ31BcVER7WytTT5jJ9tAoYHdVUAq6ujqYevzJXP/rhwHotR3eenMV2YbX3XFzf6C3owGAkaMPYofL+0yBq4DmgVAa7uW5h+5kSk0Nba0tnDbvllyg09nBLSgF0XCIq354OdFYgkwmRVNrO0/fv5BkpC+Q4k80bmTZ1t5KZVV1MPwGMsou5DPbvvop6ta+zTFTa7CsLMMmnwq4YXAfA0MXzJ45g7KyIdiWSXfa5Km//5lymt2x/LOTpz5hQ2Pl8n8xtGJ47vpAKD8AeDF9XRPcv/C7JGMxVr2xijV1Kdb0VNDT66B7PrxHDGHu2d9AOg62gg/WrWfjv/8IsFNewI8eAWz44G3iiaLc+wbiCvOWHvdFvSQqmf+1Kdy59A2eXPY0L708grq6euoaV1JudLBgsav3jmPT2NrGX381n2HxvvDajqR7X9vq1yO9ICoMTArymhnSvURnkWxj4ZXnMXvWydz006s5/ujDMKNVzL/jGQ4ccxC2nSXVa3Hfoh8zzBN9pSDrKDKWpDvjsC3l0NIlaem0STsGTXW1Xr+B+cG8F0j4i5Pe/BIPL/k1Z31nPnNOORlr60YmHDwex3GQUvHqipXUtphYaiJ6KIZmhNGNMEI3PFVQaJqO2Ztm/8pDaPpwYyD8DQIAIpfhWfHYIiYeOY1DJh7BZdctwnHcbNH76zbwl/uXkG58m7AhQFqAg9AUhpDomiKkuafE4phO99otpOPHAQOPDg1KiYyf6IyFNe5ecCaLHlmNYRgYhkFL+1aWPf08LfW1TCnP9Pf0bleEgNbGTe6XASIw6DVCRqKMWCyGk7WwbJtbrz2f1lSMeLIER36IFyDaaVL+v1K5diVZUk5Haz1B5IkHpULEt+gZS3LVLx4EoNfK0tjcwvCKCtfH40aE3HS62/qfvoiSO14oEsfsagV2yDfsIw0SAG5bMWEGI6vHkM1mWb9xAxpw2vd+TOWosdiW+bHnGn+u0XgSzelPXfae8q4C0lv9TlPnZ7fci5SSdK/J4mvPRENiazG0quPQdCMXGujPr/u5ADMrGTZ8FK3vSoJYv0GzAZOmn4OmuQxff8npVMRM706WejMNkNsdflTiIyPDmJZJ2AgmQTIoJTLdJsz95nwA7rvnlyR61gLQ0+uwviOGHo6hR4pY127Qm+2/kML/Gi+vpqVh807XBkJ5BsBti6omUjq0jIaGBlY9cbd3T9EYOpThh5+BrodJFA9h+BfOYrN1QP+DeQs9edpsmmvfD4zHvNYI+eeBOee6q3/7deczJO7V/SgIRYtIp1PY2SyJWIyt7e00t7vp7x1F25ck01aMnzQFkW7x+gycz/wB4LUpUUrNtOlsWL+GbKtb3+MnUZWS6Lrh9hUCKSVZy/Tu7RwzANCHjqepoY7SmPt8EAnS/KmAL/7lrkgvueMGklFtl2CIRAgIebtCQV/2aMfJ+f/2dDTxzL3XeM8GkxvL63EYgPZ3uOCUgwnLNKVxkUt/aZpACB3TtLBME8Ow3YMRu3sC3yiW6t2gf7SX2FsalMNQRTQD9JW/+m2kfQWfO2wetgOGYbB5/fscWtaBmzfffRw/OBpkSf2g7AP2xHhVKcw4ZhI1x54EwE0L5mF2hHOnx10p6DJZGMTTYH/kSLWzTfBM0mD+ZKKgP5kR7FzuVIiy9YL/ZqjQ9BkAhWag0PQZAIVmYGcafDP4KQNg8On/HoD/AYFf/kXfr7uTAAAAAElFTkSuQmCC",icon_power_bank:"data:image/png;base64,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"}];var[X,kc]=js,Hc={container:"\u0422\u0430\u0440\u0430",station:"\u041D\u0430\u0441\u043E\u0441\u044B",tank:"\u0411\u0430\u043A\u0438",filter:"\u0424\u0438\u043B\u044C\u0442\u0440\u044B",power:"\u042D\u043D\u0435\u0440\u0433\u0438\u044F",line:"\u0420\u043E\u0437\u043B\u0438\u0432",bottling:"\u041B\u0451\u0434",utility:"\u0421\u043D\u0430\u0431\u0436\u0435\u043D\u0438\u0435"},Qc={containers:"\u0401\u043C\u043A\u043E\u0441\u0442\u0438",relay:"\u0420\u0435\u043B\u0435",pump:"\u041D\u0430\u0441\u043E\u0441\u044B",tank:"\u0411\u0430\u043A\u0438",station:"\u0421\u0442\u0430\u043D\u0446\u0438\u0438 \u043E\u0447\u0438\u0441\u0442\u043A\u0438",cartridge:"\u041A\u0430\u0440\u0442\u0440\u0438\u0434\u0436\u0438",gen:"\u0413\u0435\u043D\u0435\u0440\u0430\u0442\u043E\u0440\u044B",overdrive:"\u0414\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u0438",line:"\u0420\u043E\u0437\u043B\u0438\u0432 \xB7 10 \u043B \u043D\u0430 \u0431\u0443\u0442\u044B\u043B\u043A\u0443 \xB7 \u0434\u043E 12 \u0432 \u043B\u043E\u0442\u043A\u0435",ice:"\u041B\u0451\u0434",pipe:"\u0422\u0440\u0443\u0431\u044B",wire:"\u041F\u0440\u043E\u0432\u043E\u0434\u043A\u0430",logistics:"\u041A\u043E\u043D\u0432\u0435\u0439\u0435\u0440\u044B",storage:"\u0425\u0440\u0430\u043D\u0435\u043D\u0438\u0435"},Gc="\u041B\u0438\u043D\u0438\u044F \u0440\u043E\u0437\u043B\u0438\u0432\u0430|\u041C\u0438\u043D\u0435\u0440\u0430\u043B\u044C\u043D\u044B\u0439 \u043F\u0430\u043A\u0435\u0442\u0438\u043A|\u041C\u0438\u043D\u0435\u0440\u0430\u043B\u044C\u043D\u0430\u044F \u0441\u043C\u0435\u0441\u044C|\u0414\u043E\u0437\u0430\u0442\u043E\u0440 \u043C\u0438\u043D\u0435\u0440\u0430\u043B\u043E\u0432|\u041B\u0435\u0434\u043E\u0433\u0435\u043D\u0435\u0440\u0430\u0442\u043E\u0440|\u041A\u043E\u043D\u0432\u0435\u0439\u0435\u0440|\u0422\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\u043D\u044B\u0439 \u043A\u0430\u043D\u0430\u043B|\u0421\u0442\u0430\u043A\u0430\u043D|\u0411\u0443\u0442\u044B\u043B\u043A\u0430|\u041A\u0443\u0432\u0448\u0438\u043D|\u0412\u0435\u0434\u0440\u043E|\u0411\u043E\u0447\u043A\u0430|\u0420\u0435\u043B\u0435 I|\u0420\u0435\u043B\u0435 II|\u0420\u0435\u043B\u0435 III|\u0420\u0435\u043B\u0435 IV|\u041F\u0440\u043E\u0441\u0442\u043E\u0439 \u0444\u0438\u043B\u044C\u0442\u0440|\u0410\u0432\u0442\u043E\u0444\u0438\u043B\u044C\u0442\u0440|\u041F\u0440\u043E\u0434\u0432\u0438\u043D\u0443\u0442\u044B\u0439 \u0444\u0438\u043B\u044C\u0442\u0440|\u0422\u043A\u0430\u043D\u0435\u0432\u044B\u0439 \u0444\u0438\u043B\u044C\u0442\u0440|\u041F\u0435\u0441\u043E\u0447\u043D\u044B\u0439 \u0444\u0438\u043B\u044C\u0442\u0440|\u0423\u0433\u043E\u043B\u044C\u043D\u044B\u0439 \u0444\u0438\u043B\u044C\u0442\u0440|\u041C\u0435\u043C\u0431\u0440\u0430\u043D\u0430|\u0412\u0435\u0447\u043D\u0430\u044F \u043C\u0435\u043C\u0431\u0440\u0430\u043D\u0430|\u041B\u0430\u0431\u043E\u0440\u0430\u0442\u043E\u0440\u043D\u044B\u0439 \u043A\u0430\u0440\u0442\u0440\u0438\u0434\u0436|\u0412\u0435\u0447\u043D\u044B\u0439 \u043A\u0430\u0440\u0442\u0440\u0438\u0434\u0436|\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u043F\u0440\u043E\u0432\u043E\u0434|\u0420\u0430\u0437\u0432\u0435\u0442\u0432\u0438\u0442\u0435\u043B\u044C \u043F\u0440\u043E\u0432\u043E\u0434\u043E\u0432|\u0421\u043E\u043B\u043D\u0435\u0447\u043D\u0430\u044F \u043F\u0430\u043D\u0435\u043B\u044C|\u0420\u0443\u0447\u043D\u043E\u0439 \u0433\u0435\u043D\u0435\u0440\u0430\u0442\u043E\u0440|\u041C\u0430\u043B\u0430\u044F \u0432\u0435\u0442\u0440\u043E\u0442\u0443\u0440\u0431\u0438\u043D\u0430|\u0411\u043E\u043B\u044C\u0448\u0430\u044F \u0432\u0435\u0442\u0440\u043E\u0442\u0443\u0440\u0431\u0438\u043D\u0430|\u0410\u043A\u043A\u0443\u043C\u0443\u043B\u044F\u0442\u043E\u0440|\u0417\u0430\u0440\u044F\u0436\u0430\u0435\u043C\u044B\u0439 \u0430\u043A\u043A\u0443\u043C\u0443\u043B\u044F\u0442\u043E\u0440|\u0423\u0441\u0438\u043B\u0438\u0442\u0435\u043B\u044C|\u0424\u043E\u0440\u0441\u0430\u0436|\u0420\u0443\u0447\u043D\u043E\u0439 \u043D\u0430\u0441\u043E\u0441|\u0423\u043B\u0443\u0447\u0448\u0435\u043D\u043D\u044B\u0439 \u043D\u0430\u0441\u043E\u0441|\u0422\u044F\u0436\u0451\u043B\u044B\u0439 \u0440\u0443\u0447\u043D\u043E\u0439 \u043D\u0430\u0441\u043E\u0441|\u0410\u0432\u0442\u043E\u043D\u0430\u0441\u043E\u0441|\u041F\u043E\u0433\u0440\u0443\u0436\u043D\u043E\u0439 \u043D\u0430\u0441\u043E\u0441|\u0414\u0440\u0435\u043D\u0430\u0436\u043D\u044B\u0439 \u043D\u0430\u0441\u043E\u0441|\u041F\u0440\u043E\u043C\u044B\u0448\u043B\u0435\u043D\u043D\u044B\u0439 \u043D\u0430\u0441\u043E\u0441|\u0421\u0438\u0444\u043E\u043D\u043D\u0430\u044F \u0441\u0438\u0441\u0442\u0435\u043C\u0430|\u041C\u0430\u043B\u044B\u0439 \u044F\u0449\u0438\u043A|\u0411\u043E\u043B\u044C\u0448\u043E\u0439 \u044F\u0449\u0438\u043A|\u0422\u0440\u0443\u0431\u0430|\u0420\u0430\u0437\u0432\u0435\u0442\u0432\u0438\u0442\u0435\u043B\u044C \u0442\u0440\u0443\u0431|\u041C\u0430\u043B\u044B\u0439 \u0431\u0430\u043A|\u0411\u043E\u0447\u043A\u0430-\u043D\u0430\u043A\u043E\u043F\u0438\u0442\u0435\u043B\u044C|\u0415\u0432\u0440\u043E\u043A\u0443\u0431|\u0411\u0430\u043A-\u0431\u0430\u0448\u043D\u044F".split("|");Object.entries(X).forEach(([o,e],t)=>{e.title=Gc[t],e.kind={pump:e.crank?"hand":"motor",tank:"tank",station:"filter",gen:"gen",relay:"sale",logistics:"sale",storage:"tank"}[e.sub]});for(let[o,e]of Object.entries({bottling_line:325,mineral_lite:42,mineral_filter:94,mineral_perm:450}))Object.assign(X[o],{tab:"line",cost:e});Object.assign(X.bottling_line,{kind:"tank",cap:120,watts:1e3});X.tank_mini={...X.tank_small,cap:30,cost:5,title:"\u041F\u043E\u0445\u043E\u0434\u043D\u044B\u0439 \u0431\u0430\u043A"};var Mt=o=>o<1?Math.round(o*100)+"\xA2":"$"+o.toLocaleString("en-US",{maximumFractionDigits:2}),es=o=>'<img alt="" src="'+kc[o]+'">';function Zs(o,e,t,n){let i=o.net,s=o.w,[r,A,a,,c]=t.children,l=n.parentElement,h=()=>{let m=i.s.pack??={bag:[null,null,null,null],gear:{},v:i.s.big?3:i.s.bottle?1:0};if(!m.retiredLine){let T=C=>X[C?.id]?.sub==="line",I=C=>{i.s.money+=X[C.id].cost*10*C.count};for(let C of[...m.bag,...m.pending||[]])T(C)&&I(C);m.bag=m.bag.map(C=>T(C)?null:C),m.pending&&(m.pending=m.pending.filter(C=>!T(C)));for(let C of Object.keys(m.gear))X[C]?.sub==="line"&&(I({id:C,count:1}),delete m.gear[C]);m.retiredLine=!0}if(!m.stackVersion){m.pending=[];for(let T of m.bag)T&&T.count>25&&(m.pending.push({...T,count:T.count-25}),T.count=25);m.stackVersion=1}if(!m.separate){m.count>1&&m.pending.push({id:"v"+m.v,count:m.count-1}),m.count=1;for(let T of m.bag)X[T?.id]?.liters&&T.count>1&&(m.pending.push({id:T.id,count:T.count-1}),T.count=1);m.separate=!0}return m.order??=[0,1,2,3,4,5],m},u=()=>X["v"+h().v],d=o.props.find(m=>m.p.kind==="market"&&m.model.position.x>-48);d&&d.model.rotateY(Math.PI);let f=o.root.children.filter(m=>m.children.some(T=>T.geometry?.type==="CircleGeometry"&&T.children.some(I=>I.geometry?.type==="RingGeometry"))),p=new Re;for(let[m,T,I,C,W,ae,Q]of[[0,0,0,.043,.4,.046,11297331],[0,.18,0,.24,.086,.084,5859958],[-.117,.18,0,.04,.096,.097,12634313],[0,-.116,0,.05,.15,.052,2436917]]){let oe=new le(new ue(C,W,ae),new me({color:Q}));oe.position.set(m,T,I),p.add(oe)}o.root.add(p);let g=()=>Mt(i.s.money/10),M=document.createElement("style");M.textContent=`
 .supply17{position:absolute;inset:0;margin:auto;min-height:0;box-sizing:border-box;display:flex;flex-direction:column;width:min(94%,920px);height:min(93%,830px);padding:12px;gap:8px;color:white;background:linear-gradient(#ffffff15 1px,transparent 1px) 0 0/48px 48px,linear-gradient(90deg,#ffffff15 1px,transparent 1px) 0 0/48px 48px,#3376aa;border:3px solid #97c6eb;outline:6px solid #235f89;box-shadow:0 10px 42px #071a37aa;font:800 clamp(12px,2.1cqw,20px)/1.15 system-ui}
 .supply17 button{font:inherit;color:white;border:0;border-radius:2px;cursor:pointer;background:#24547e;padding:6px}
 .supply17 button:hover,.supply17 button:focus-visible{filter:brightness(1.25)}
 .supply17 .stabs{display:flex;overflow-x:auto;flex-shrink:0;border-bottom:2px solid #16416a}
 .supply17 .stabs button{display:flex;align-items:center;gap:4px;white-space:nowrap;flex:auto;justify-content:center;border:1px solid #14385b;font-size:.81em;color:#bedef8}
 .supply17 .stabs .sel{background:#408dc3;color:white}
 .supply17 img,.pack17 img{width:100%;height:100%;object-fit:contain}
 .supply17 .stabs img{width:1.3em;height:1.3em}
 .supply17 .row17{background:#1d4972;border:1px solid #77a6c8;display:flex;align-items:center;padding:5px 10px;margin-bottom:4px;gap:10px}
 .supply17 .row17 i{height:2.25em;width:2.25em;background:#1f6777;flex:none}
 .supply17 .row17 small{color:#abcce4;font-weight:600;margin-left:auto}
 .supply17 .row17 button{width:18%;min-width:76px;background:#23834b;padding:9px 4px;flex:none}
 .supply17 .row17{background:#174a42;border-color:#488f77;border-left:4px solid #5ae49a}
 .supply17 .row17 small{color:#bcead4}
 .supply17 .row17 button{background:#16834c;color:#fff}
 .supply17 .row17.locked{background:#394653;border-color:#687681;border-left:4px solid #8e9ba8;color:#c5cdd4}
 .supply17 .row17.locked i{filter:grayscale(1);opacity:.69}
 .supply17 .row17.locked small{color:#aebac5}
 .supply17 .row17 button:disabled{background:#55626f;color:#d0d7dc;cursor:default;filter:none}
 .supply17 .hd17{font-size:1.28em;padding:12px 0 8px 18px;text-shadow:2px 2px #122840,-1px -1px #122840}
 .pack17{display:flex;position:absolute;bottom:2%;left:50%;transform:translateX(-50%);gap:4px}
 .pack17 span{width:clamp(34px,5vw,62px);aspect-ratio:1;position:relative;background:#112639c9;border:2px solid #e6f4ff77;padding:4px;box-sizing:border-box;border-radius:5px}
 .pack17 b,.pack17 small{position:absolute;left:2px;top:0;color:white;font:900 12px system-ui;text-shadow:1px 1px 2px black}
 .pack17 small{inset:auto 2px 1px auto}
 .pack17 span.hasWater img{height:74%;object-fit:contain}
 .pack17 .volume{position:absolute;inset:auto 0 0;background:#051c2bef;color:#c3f4ff;text-align:center;font:700 clamp(9px,1vw,13px)/1.3 "Segoe UI",sans-serif;font-variant-numeric:tabular-nums;letter-spacing:-.3px;white-space:nowrap;border-radius:0 0 3px 3px}
 .pack17 .volume:before{content:"";position:absolute;top:-2px;left:0;height:2px;background:#48daff;width:var(--level)}
 .pack17 span:last-child{margin-left:7px;background:#443123d9}
 .pack17 span.on{border-color:#ffe36a;box-shadow:0 0 0 2px #ffe36a;background:#326580}
 .pit-layer:has(.supply17:not([hidden])) .pit-sheet,.supply17[hidden],.pack17[hidden]{display:none!important}
 `,t.append(M),a.style.bottom="max(13%,calc(clamp(34px,5vw,62px) + 3% + 6px))";let S=document.createElement("div");S.className="pack17",t.append(S);let b=document.createElement("div");b.className="supply17",b.hidden=!0,l.append(b),b.onclick=m=>m.stopPropagation();let y=0,B="container",R=0,F="",U="";function H(m,T){let I=h(),C=I.bag[m-1];I.bag[m-1]=T?{id:"v"+I.v,count:1,litres:i.s.carry}:null,I.order=I.order.map(W=>W===0?m:W===m?0:W),I.v=+C.id[1],I.count=1,i.s.carry=C.litres||0,i.s.big=I.v>=3,i.s.bottle=I.v>0,y=0}let _=()=>y>0&&y<5?h().bag[y-1]:null;Object.defineProperties(i,{capacity:{get:()=>Math.max(i.s.carry,u().liters)},vessel:{get:()=>u().title},nextSize:{get:()=>{let m=X["v"+Math.min(4,h().v+1)];return{name:m.title,litres:m.liters,cost:m.cost*10}}}});let k=()=>h().gear,G=m=>Object.keys(k()).filter(T=>X[T].sub===m).at(-1),$=m=>["wire","pipe"].includes(X[m]?.sub),ie=(m,T={})=>{let I=h().bag,C=!X[m].liters&&I.find(Q=>Q?.id===m&&Q.count<25&&Q.energy===T.energy&&Q.life===T.life);if(C)return C.count++,!0;let W=h().order.find(Q=>Q>0&&Q<5&&!I[Q-1]);if(!W)return!1;let ae=W-1;return I[ae]={id:m,count:1,...T},!0},ce=()=>{let m=_();return m?(--m.count||(h().bag[y-1]=null,y=0),!0):!1},P={slot:_,put:ie,take:ce,hammer:()=>y===5,consume:()=>{ce(),y=0},blocked:m=>Math.abs(m.x-9)<1.27&&Math.abs(m.z-45)<.95},Z=Gs(o,P);function Y(){let m=h(),T=_(),I=y===0?"v"+m.v:T?.id;return!I||!i.s.cup?{reason:"\u0412\u044B\u0431\u0435\u0440\u0438 \u043F\u0440\u0435\u0434\u043C\u0435\u0442 \u0434\u043B\u044F \u043F\u0440\u043E\u0434\u0430\u0436\u0438"}:!y&&i.s.carry>0||T?.litres>0?{reason:"\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0441\u043B\u0435\u0439 \u0432\u043E\u0434\u0443"}:!y&&(m.count||1)===1&&!m.bag.some(W=>X[W?.id]?.liters)?{reason:"\u041E\u0441\u0442\u0430\u0432\u044C \u043E\u0434\u043D\u0443 \u0451\u043C\u043A\u043E\u0441\u0442\u044C \u0434\u043B\u044F \u0432\u043E\u0434\u044B"}:{refund:X[I].cost*5*(I==="power_bank"?(T.energy??72e3)/72e3:1),id:I}}function K(){let{reason:m,refund:T,id:I}=Y();if(m)return o.msg(m);y?(o.cancel(),ce(),y=0):(h().count||1)>1?h().count--:H(h().bag.findIndex(C=>X[C?.id]?.liters)+1,!1),i.s.money+=T,o.save(),o.msg(X[I].title+" \xB7 +"+Mt(T/10))}P.prompt=()=>{if(Z()&&performance.now()>o.until){let m=Y();a.textContent=m.reason||"E \xB7 \u043F\u0440\u043E\u0434\u0430\u0442\u044C 1 \xD7 "+X[m.id].title+" \u0437\u0430 "+Mt(m.refund/10)}};function x(m){if(!e())return;let T=X[m],I=i.s,C=h(),W=T.cost*10;return I.cup?I.money+1e-7<W?"\u041D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 "+Mt((W-I.money)/10):ie(m)?(I.money=Math.round(Math.max(0,I.money-W)*1e6)/1e6,T.title+" \xB7 \u0432 \u0438\u043D\u0432\u0435\u043D\u0442\u0430\u0440\u0435"):T.liters?"\u0414\u043B\u044F \u043A\u0430\u0436\u0434\u043E\u0439 \u0451\u043C\u043A\u043E\u0441\u0442\u0438 \u043D\u0443\u0436\u0435\u043D \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u0441\u043B\u043E\u0442":"\u041D\u0435\u0442 \u043C\u0435\u0441\u0442\u0430 \xB7 \u0434\u043E 25 \u0448\u0442\u0443\u043A \u0432 \u0441\u043B\u043E\u0442\u0435":"\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043F\u043E\u0434\u0431\u0435\u0440\u0438 \u0441\u0442\u0430\u043A\u0430\u043D \u0443 \u0432\u043E\u0434\u044B"}let D=1;function L(m){let T=X[m].kind||$(m)?D:1,I,C=0;for(;C<T;C++){let W=i.s.money;if(I=x(m),i.s.money===W)break}return C&&o.save(),C?X[m].title+" \xD7"+C+(C<T?" \xB7 "+I:" \xB7 \u0432 \u0438\u043D\u0432\u0435\u043D\u0442\u0430\u0440\u0435"):I}function w(){let m=b.querySelector("section")?.scrollTop||0;b.innerHTML='<div style="display:grid;grid-template-columns:1fr auto 1fr;align-items:center"><span style="color:#aff7b9">'+g()+'</span><strong style="font-size:1.8em;letter-spacing:2px;text-shadow:2px 3px #122944">\u041C\u0410\u0413\u0410\u0417\u0418\u041D</strong><button style="justify-self:end;background:#cf392f;width:2em" aria-label="\u0417\u0430\u043A\u0440\u044B\u0442\u044C">\u2715</button></div><div class="stabs"></div><section style="overflow:auto;min-height:0;flex:1"></section><div style="font-size:.77em;color:#e3f6ff">'+(U||"\u041F\u043E\u043A\u0443\u043F\u043A\u0430 \u043F\u043E\u043F\u0430\u0434\u0430\u0435\u0442 \u0432 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u0441\u043B\u043E\u0442 \xB7 1\u20135 \u0432\u044B\u0431\u043E\u0440 \xB7 0 \u043C\u043E\u043B\u043E\u0442\u043E\u043A")+"</div>",b.querySelector("button").onclick=()=>o.ui.resume();let T=document.createElement("div");T.style.cssText="display:flex;align-items:center;gap:6px;font-size:.8em",T.textContent="\u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E";for(let C of[1,5,20,25]){let W=document.createElement("button");W.textContent="\xD7"+C,C===D&&(W.style.background="#23834b"),W.onclick=()=>{D=C,U="",w()},T.append(W)}b.insertBefore(T,b.querySelector("section"));for(let[C,W]of Object.entries(Hc)){let ae=document.createElement("button");ae.innerHTML=es(Object.values(X).find(Q=>Q.tab===C).icon)+W,ae.className=B===C?"sel":"",ae.onclick=()=>{B=C,U="",w(),b.querySelector("section").scrollTop=0},b.querySelector(".stabs").append(ae)}let I=b.querySelector("section");for(let[C,W]of Object.entries(Qc)){let ae=Object.entries(X).filter(([,oe])=>oe.tab===B&&oe.sub===C);if(!ae.length)continue;C==="tank"&&ae.sort((oe,ee)=>oe[1].cap-ee[1].cap);let Q=document.createElement("div");Q.className="hd17",Q.textContent=W,I.append(Q);for(let[oe,ee]of ae){let _e=document.createElement("div");_e.className="row17";let un=oe==="bottling_line"?"1 \u043A\u0412\u0442 \xB7 \xD71,75":ee.liters||ee.cap?(ee.liters||ee.cap)+" \u043B":ee.crank?ee.crank+" \u043B":ee.lps?ee.lps+" \u043B/\u0441":ee.watts?ee.watts+" \u0412\u0442":ee.mult?"\xD7"+ee.mult:ee.sub==="relay"?25*(ae.findIndex(([$n])=>$n===oe)+1)+"%":ee.sub==="pipe"||ee.sub==="wire"?oe.endsWith("junction")?"\u0412\u0435\u0442\u0432\u043B\u0435\u043D\u0438\u0435":"1 \u0441\u0435\u043A\u0446\u0438\u044F":"";_e.innerHTML="<i>"+es(ee.icon)+'</i><span style="flex:1">'+ee.title+"</span><small>"+un+'</small><button data-id="'+oe+'">'+Mt(ee.cost*(ee.kind||$(oe)?D:1))+"</button>";let at=_e.querySelector("button"),Xt=ee.kind||$(oe)?D:1,qn=h().bag.reduce(($n,fn)=>$n+(fn?!ee.liters&&fn.id===oe&&fn.energy===void 0?25-fn.count:0:ee.liters?1:25),0),is=ee.cost*Xt-i.s.money/10,dn=i.s.cup?k()[oe]&&!$(oe)?"\u0423\u0436\u0435 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u043E":is>1e-8?"\u041D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 "+Mt(is):qn<Xt?"\u041D\u0435\u0442 \u043C\u0435\u0441\u0442\u0430 \u0434\u043B\u044F \u043F\u043E\u043A\u0443\u043F\u043A\u0438":"":"\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043F\u043E\u0434\u0431\u0435\u0440\u0438 \u0441\u0442\u0430\u043A\u0430\u043D";at.disabled=!!dn,_e.classList.toggle("locked",!!dn),_e.title=dn||"\u041A\u0443\u043F\u0438\u0442\u044C \xB7 "+ee.title,at.setAttribute("aria-label",ee.title+" \xB7 "+at.textContent+" \xB7 "+(dn||"\u041A\u0443\u043F\u0438\u0442\u044C")),at.onclick=()=>{U=L(oe),w()},I.append(_e)}}I.scrollTop=m}let v=o.ui.resume,O=o.ui.show;o.ui.resume=()=>{b.hidden=!0,v()},o.ui.show=m=>{if(m!=="shop")return b.hidden=!0,O(m);if(!e())return o.msg("\u041C\u0430\u0433\u0430\u0437\u0438\u043D \u0443 \u0434\u043E\u0440\u043E\u0433\u0438");O("pause"),o.menu=!0,b.hidden=!1,D=1,U="",w()},n.addEventListener("click",m=>{m.target.closest("[data-act=shop]")&&(m.stopImmediatePropagation(),o.ui.show("shop"))},!0);let N=m=>{if(o.transferJob||i.s.won)return;o.cancel(),o.line?.stop(),y=m;let T=_();if(T&&X[T.id].liters){H(m,!0),o.save();return}if(T&&!X[T.id].kind)return o.msg(X[T.id].title+" \xB7 "+($(T.id)?"\u0432\u0435\u0434\u0438 \u041B\u041A\u041C":"E \u043F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u044C"));T?(o.preview(X[T.id].kind),o.msg(X[T.id].title+" \xB7 E \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \xB7 R \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u044C")):m===5&&o.msg("\u041C\u043E\u043B\u043E\u0442\u043E\u043A \xB7 \u041B\u041A\u041C \u0440\u0430\u0437\u043E\u0431\u0440\u0430\u0442\u044C")},V=o.keypress.bind(o),re=o.use.bind(o),J=o.draw.bind(o),se=i.place,pe=o.check.bind(o);o.check=m=>Math.abs(m.x-3)<4.8&&m.z>42&&m.z<51?"\u0412\u0445\u043E\u0434 \u0432 \u043C\u0430\u0433\u0430\u0437\u0438\u043D":pe(m),o.keypress=m=>{if(!["KeyF","KeyB","KeyX","KeyM","KeyG","KeyT"].includes(m)&&!m.startsWith("Digit"))return m==="KeyZ"&&(y=0),V(m)},window.addEventListener("keydown",m=>{if(o.ready&&m.code==="KeyB"&&!m.target.closest?.("input,textarea,dialog")){m.stopImmediatePropagation();return}!o.ready||!/^Digit[0-6]$/.test(m.code)||m.target.closest("input,textarea,dialog")||(m.stopImmediatePropagation(),!s.ui.paused()&&!m.repeat&&m.code!=="Digit6"&&N(h().order[m.code==="Digit0"?5:Number(m.code.at(-1))-1]))},{capture:!0,signal:o.events.signal});let de=0,Me=0;window.addEventListener("wheel",m=>{if(!o.ready||s.ui.paused()||i.s.won||!m.deltaY||m.ctrlKey||m.metaKey||document.pointerLockElement!==s.canvas&&!s.canvas.parentElement.contains(m.target))return;m.preventDefault(),m.stopImmediatePropagation();let T=performance.now(),I=Math.sign(m.deltaY);if((T-Me>180||de*I<0)&&(de=0),Me=T,de+=m.deltaMode?I*48:m.deltaY,Math.abs(de)<36)return;de=0;let C=h(),W=C.order.indexOf(y);for(let ae=1;ae<6;ae++){let Q=C.order[(W+6+ae*I)%6];if(Q===5||(Q===0?i.s.cup:C.bag[Q-1])){N(Q);break}}},{capture:!0,passive:!1,signal:o.events.signal}),i.place=function(m,T,I){if(I)return se.call(i,m,T,I);let C=_(),W=X[C?.id];if(!W||W.kind!==m||i.units.length>=48)return;let ae={kind:m,...T,id:++i.s.seq,cost:W.cost*10,litres:0,value:0,sku:C.id,energy:C.energy};return i.units.push(ae),ce(),y=0,ae};function xe(){o.ray.setFromCamera({x:0,y:0},s.camera);let m,T=3.65;for(let[I,{group:C}]of o.units){let W=o.ray.intersectObject(C,!0)[0]?.distance;W<T&&(m=I,T=W)}if(!(m&&o.ray.intersectObjects(o.blocks.map(I=>I.mesh).concat(o.surfaces),!1)[0]?.distance<T))return m}function Ve(){if(R>0||i.s.won||s.ui.paused()||(R=.34,o.line.cut()))return;let m=xe();if(!m)return o.msg("\u041D\u0430\u0432\u0435\u0434\u0438 \u043D\u0430 \u0441\u0432\u043E\u044E \u0442\u0435\u0445\u043D\u0438\u043A\u0443 \u0432\u0431\u043B\u0438\u0437\u0438");if(o.lever===m&&(o.lever=null),m.tray?.count)return o.msg("\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043F\u0440\u043E\u0434\u0430\u0439 \u0431\u0443\u0442\u044B\u043B\u043A\u0438");if(m.litres>0)return o.msg(m.sku==="bottling_line"?"\u041E\u0442\u0441\u043E\u0435\u0434\u0438\u043D\u0438 \u0442\u0440\u0443\u0431\u0443 \u0438 \u043F\u0440\u043E\u0434\u0430\u0439 \u043E\u0441\u0442\u0430\u0442\u043E\u043A":"\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043E\u043F\u0443\u0441\u0442\u043E\u0448\u0438 \u0431\u0430\u043A");let T=m.sku||{motor:"auto_pump",hand:"hand_pump",gen:"solar_panel",filter:"filter_primitive",tank:"tank_small",sale:"water_relay_25"}[m.kind];if(!ie(T,m.energy==null?{}:{energy:m.energy}))return o.msg("\u041E\u0441\u0432\u043E\u0431\u043E\u0434\u0438 \u0441\u043B\u043E\u0442");m.mineral&&h().pending.push({id:m.mineral,count:1,life:m.life}),i.disconnect(m),i.units.splice(i.units.indexOf(m),1),o.refresh(),o.save(),o.msg("\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0435\u043D\u043E \u0432 \u0438\u043D\u0432\u0435\u043D\u0442\u0430\u0440\u044C")}s.canvas.addEventListener("pointerdown",m=>{y===5&&m.button===0&&!s.ui.paused()&&(m.stopImmediatePropagation(),Ve())},{capture:!0,signal:o.events.signal});let be=m=>Number(m.toFixed(3)).toLocaleString("ru-RU",{maximumFractionDigits:3})+" \u043B";function Ye(m){let T=h(),I=i.s;if(I.level[1]<=0)return o.msg("\u0412\u043E\u0434\u0430 \u0437\u0430\u043A\u043E\u043D\u0447\u0438\u043B\u0430\u0441\u044C");let C=T.order.slice(0,5),W=C.indexOf(0);for(let ae=0;ae<5;ae++){let Q=C[(W+ae)%5],oe=T.bag[Q-1],ee=Q===0?u().liters:X[oe?.id]?.liters,_e=Q===0?I.carry:oe?.litres||0;if(!(!ee||_e>=ee-1e-8)){Q!==0&&H(Q,!0),o.transfer("fill"),o.transferJob.continuous=m;return}}o.msg("\u0412\u0441\u0435 \u0451\u043C\u043A\u043E\u0441\u0442\u0438 \u043F\u043E\u043B\u043D\u044B")}let qs=o.process.bind(o);o.process=m=>{let T=o.transferJob;if(T?.kind!=="fill")return qs(m);if(T.continuous&&!o.holding){o.transferJob=null;return}if(!m)return;let I=s.player.root.position;if(I.distanceTo(o.shore(I))>3.1||o.ghost||i.s.won){o.transferJob=null;return}if(T.left-=m,T.left>0)return;o.transferJob=null;let C=i.s.carry;i.use({kind:"tap",zone:1}),i.s.carry>C&&o.action("scoop"),o.holding?Ye(!0):o.msg(u().title+" \xB7 "+be(i.s.carry)),o.save()};function $s(){let m=i.s,T=h().bag.filter(W=>X[W?.id]?.liters),I=T.reduce((W,ae)=>W+(ae.litres||0),m.carry);if(I<=0)return o.msg("\u0401\u043C\u043A\u043E\u0441\u0442\u0438 \u043F\u0443\u0441\u0442\u044B");let C=m.money;for(let W of T)W.litres=0;m.carry=I,i.sell("carry"),o.action("pour"),o.save(),o.msg("\u041F\u0440\u043E\u0434\u0430\u043D\u043E "+be(I)+" \xB7 +"+Mt((m.money-C)/10))}o.use=m=>{if(o.transferJob||i.s.won)return;if(Z()&&y!==5)return K();let T=o.closest(m);if(!o.ghost&&T?.p?.kind==="market")return $s();if(!y&&!o.ghost&&i.s.cup&&!T&&s.player.root.position.distanceTo(o.shore(s.player.root.position))<m)return Ye(!1);if(y===5)return Ve();if(o.line.selected())return o.line.place(o.line.aim());if(_()&&!o.ghost){let I=_().id;return k()[I]?o.msg("\u0423\u0436\u0435 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u043E"):(k()[I]=!0,ce(),y=0,o.save(),o.msg("\u0423\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u043E"))}return!o.ghost&&e()&&!o.transferJob?V("KeyB"):y&&!o.ghost?o.msg(h().order.indexOf(0)+1+" \xB7 \u0432\u0437\u044F\u0442\u044C \u0451\u043C\u043A\u043E\u0441\u0442\u044C"):re(m)};let er=i.pump,tr=i.status,ts=i.max,nr=i.range.length,Yc=i.range.power,Kn=m=>X[m?.sku]?.cap||ts,ns=m=>{let T=i.next(m);return T?.kind==="filter"?i.next(T):T};i.status=function(m){let T=i.max;i.max=Kn(m.kind==="tank"?m:ns(m));try{return tr.call(i,m)}finally{i.max=T}},i.pump=function(m,T){let I=X[m.sku],C=i.next(m),W=ns(m),ae=i.factor;i.max=Kn(W),I?.crank&&(T*=I.crank/24),I?.lps&&C?.kind==="filter"&&X[C.sku]?.lps&&(T=Math.min(T,T*X[C.sku].lps/I.lps)),I?.lps&&(T*=I.lps/i.rate*(k().motor_overdrive?3:k().motor_boost?2:1)),C?.kind==="filter"&&(i.factor+=({filter_auto:1,filter_advanced:2}[C.sku]||0)+(G("cartridge")?1:0));try{return er.call(i,m,T)}finally{i.max=ts,i.factor=ae}};let ir=i.collect;i.collect=function(m){let T=i.next(m);X[T?.sku]?.sub==="relay"&&(m.value*=1+({water_relay_25:.25,water_relay:.5,water_relay_75:.75,water_relay_100:1}[T.sku]||0)),T&&k().ice_station&&(m.value*=1.25),ir.call(i,m)};let sr=o.transfer.bind(o);o.transfer=(m,T)=>{sr(m,T),m==="fill"&&(o.transferJob.left=o.transferJob.seconds=u().scoop)};let rr=o.resetShift.bind(o);o.resetShift=()=>rr()?(y=0,!0):!1;let or=n.querySelector("nav");o.draw=(m,T)=>{let I=i.s,C=h(),W=s.player.root.position;for(;C.pending?.length&&ie(C.pending[0].id,C.pending[0].life==null?{}:{life:C.pending[0].life});)--C.pending[0].count||C.pending.shift();for(let Q of Object.keys(C.gear))$(Q)&&ie(Q)&&delete C.gear[Q];i.range.length=nr,i.range.power=3.35,J(m,T),c.style.display="none",S.hidden=T||I.won,T||(b.hidden=!0);let ae=JSON.stringify([C.bag,C.v,C.order,I.cup,I.carry,y]);if(ae!==F){F=ae;let Q=[I.cup?u().icon:null,...C.bag.map(oe=>X[oe?.id]?.icon),"icon_hammer"];S.innerHTML=C.order.map((oe,ee)=>{let _e=C.bag[oe-1],un=_e?.count,at=oe===0&&I.cup?u().liters:X[_e?.id]?.liters,Xt=oe===0?I.carry:_e?.litres||0,qn=at?'<em class="volume" style="--level:'+Math.min(100,100*Xt/at)+'%">'+be(Xt)+"</em>":"";return'<span class="'+(y===oe?"on ":"")+(at?"hasWater":"")+'">'+(Q[oe]?es(Q[oe]):"")+"<b>"+(ee===5?0:ee+1)+"</b>"+qn+(un>1?"<small>\xD7"+un+"</small>":"")+"</span>"}).join("")}if(y)for(let Q of f)Q.visible=!1;if(p.visible=y===5&&!T&&!I.won,p.visible){R=Math.max(0,R-m);let Q=Math.sin(R*Math.PI/.34);p.position.set(.32-.12*Q,-.21+.035*Q,-.62-.13*Q).applyQuaternion(s.camera.quaternion).add(s.camera.position),p.quaternion.copy(s.camera.quaternion),p.rotateZ(.24+.78*Q),p.rotateX(-.32-.8*Q)}if(T){for(let Q of or.children)(!Q.dataset.act||Q.dataset.act==="shop")&&(Q.style.display=e()?"":"none");return}if(!I.won){!o.ghost&&e()&&!y?a.textContent="E \xB7 \u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043C\u0430\u0433\u0430\u0437\u0438\u043D":p.visible&&performance.now()>o.until?a.textContent="\u041B\u041A\u041C \xB7 \u0440\u0430\u0437\u043E\u0431\u0440\u0430\u0442\u044C \u0441\u0432\u043E\u044E \u0442\u0435\u0445\u043D\u0438\u043A\u0443":a.textContent=a.textContent.replace(/B\s+сборка/,"1\u20135 \u0441\u043B\u043E\u0442\u044B \xB7 0 \u043C\u043E\u043B\u043E\u0442\u043E\u043A").replace("X \u0440\u0430\u0437\u043E\u0431\u0440\u0430\u0442\u044C","0 \u043C\u043E\u043B\u043E\u0442\u043E\u043A").replace("E \xB7 \u041A\u0443\u043F\u0438\u0442\u044C \xB7","\u0412 \u043C\u0430\u0433\u0430\u0437\u0438\u043D\u0435 \xB7").replace("\u041D\u0430\u0431\u0440\u0430\u043D\u043E +0 \u043B","\u0421\u0442\u0430\u043A\u0430\u043D \u043D\u0430\u043F\u043E\u043B\u043D\u0435\u043D").replace(/E\s+(Бутылка|Кувшин|Ведро|Бочка).*/,"\u041F\u0440\u0438\u0451\u043C \u0432\u043E\u0434\u044B \xB7 \u043F\u043E\u043A\u0443\u043F\u043A\u0438 \u0432 \u043C\u0430\u0433\u0430\u0437\u0438\u043D\u0435");for(let[Q,{group:oe}]of o.units){let ee=oe.getObjectByName("fill");ee&&(ee.scale.y=Math.max(.001,Q.litres/Kn(Q)))}}},Xs(o,X,_,a,xe,P),Hs(o,X,P,Mt),Qs(o,t,n,g,h,()=>{y=0,o.cancel(),o.line.stop()})}var Ks=[["P",[0,0,-1,0,1,0,1,0,0,0,13,-79],[22,26,112],"57544f"],["B",[1,0,0,0,-.645942,.763386,0,-.763386,-.645942,-50,13.452000000000002,-78.46600000000001],[1.6,1.4,34.059],"3d3d3b"],["B",[1,0,0,0,-.645942,.763386,0,-.763386,-.645942,-40,13.452000000000002,-78.46600000000001],[1.6,1.4,34.059],"3d3d3b"],["B",[1,0,0,0,-.645942,.763386,0,-.763386,-.645942,-30,13.452000000000002,-78.46600000000001],[1.6,1.4,34.059],"3d3d3b"],["B",[1,0,0,0,-.645942,.763386,0,-.763386,-.645942,-20,13.452000000000002,-78.46600000000001],[1.6,1.4,34.059],"3d3d3b"],["B",[1,0,0,0,-.645942,.763386,0,-.763386,-.645942,-12,13.452000000000002,-78.46600000000001],[1.6,1.4,34.059],"3d3d3b"],["B",[1,0,0,0,-.645942,.763386,0,-.763386,-.645942,12,13.452000000000002,-78.46600000000001],[1.6,1.4,34.059],"3d3d3b"],["B",[1,0,0,0,-.645942,.763386,0,-.763386,-.645942,20,13.452000000000002,-78.46600000000001],[1.6,1.4,34.059],"3d3d3b"],["B",[1,0,0,0,-.645942,.763386,0,-.763386,-.645942,30,13.452000000000002,-78.46600000000001],[1.6,1.4,34.059],"3d3d3b"],["B",[1,0,0,0,-.645942,.763386,0,-.763386,-.645942,40,13.452000000000002,-78.46600000000001],[1.6,1.4,34.059],"3d3d3b"],["B",[1,0,0,0,-.645942,.763386,0,-.763386,-.645942,50,13.452000000000002,-78.46600000000001],[1.6,1.4,34.059],"3d3d3b"],["B",[1,0,0,0,1,0,0,0,1,0,1,-79],[10,2,22],"3d3d3b"],["B",[1,0,0,0,1,0,0,0,1,0,3,-79.846],[10,2,20.308],"3d3d3b"],["B",[1,0,0,0,1,0,0,0,1,0,5,-80.69200000000001],[10,2,18.615],"3d3d3b"],["B",[1,0,0,0,1,0,0,0,1,0,7,-81.538],[10,2,16.923],"3d3d3b"],["B",[1,0,0,0,1,0,0,0,1,0,9,-82.38499999999999],[10,2,15.231],"3d3d3b"],["B",[1,0,0,0,1,0,0,0,1,0,11,-83.231],[10,2,13.538],"3d3d3b"],["B",[1,0,0,0,1,0,0,0,1,0,13,-84.077],[10,2,11.846],"3d3d3b"],["B",[1,0,0,0,1,0,0,0,1,0,15,-84.923],[10,2,10.154],"3d3d3b"],["B",[1,0,0,0,1,0,0,0,1,0,17,-85.769],[10,2,8.462],"3d3d3b"],["B",[1,0,0,0,1,0,0,0,1,0,19,-86.61500000000001],[10,2,6.769],"3d3d3b"],["B",[1,0,0,0,1,0,0,0,1,0,21,-87.462],[10,2,5.077],"3d3d3b"],["B",[1,0,0,0,1,0,0,0,1,0,23,-88.30799999999999],[10,2,3.385],"3d3d3b"],["B",[1,0,0,0,1,0,0,0,1,0,25,-89.075043],[10,2,1.534084],"3d3d3b"],["B",[1,0,0,0,-.645942,.763386,0,-.763386,-.645942,-5.5,13.396465,-78.438318],[.9,2.4,34.059],"57544f"],["B",[1,0,0,0,-.645942,.763386,0,-.763386,-.645942,5.5,13.396465,-78.438318],[.9,2.4,34.059],"57544f"],["B",[1,0,0,0,1,0,0,0,1,-18,31,-92.341503],[5,10,5],"57544f"],["B",[1,0,0,0,1,0,0,0,1,-18,36.4,-92.341503],[6,.8,6],"3d3d3b"],["B",[1,0,0,0,1,0,0,0,1,18,31,-92.341503],[5,10,5],"57544f"],["B",[1,0,0,0,1,0,0,0,1,18,36.4,-92.341503],[6,.8,6],"3d3d3b"],["B",[1,0,0,0,1,0,0,0,1,0,26.6,-89.6],[112,1.2,.6],"3d3d3b"],["B",[1,0,0,0,1,0,0,0,1,0,14.3,-79.8],[112,1.4,1.8],"3d3d3b"],["B",[1,0,0,0,-.645942,.763386,0,-.763386,-.645942,-30.95,5.2258379999999995,-72.369465],[49.9,.16,.22],"3d3d3b"],["B",[1,0,0,0,-.645942,.763386,0,-.763386,-.645942,30.95,5.2258379999999995,-72.369465],[49.9,.16,.22],"3d3d3b"],["B",[1,0,0,0,-.645942,.763386,0,-.763386,-.645942,-30.95,9.645838000000001,-76.109465],[49.9,.16,.22],"3d3d3b"],["B",[1,0,0,0,-.645942,.763386,0,-.763386,-.645942,30.95,9.645838000000001,-76.109465],[49.9,.16,.22],"3d3d3b"],["B",[1,0,0,0,-.645942,.763386,0,-.763386,-.645942,-30.95,18.745838,-83.80946399999999],[49.9,.16,.22],"3d3d3b"],["B",[1,0,0,0,-.645942,.763386,0,-.763386,-.645942,30.95,18.745838,-83.80946399999999],[49.9,.16,.22],"3d3d3b"],["B",[1,0,0,0,-.645942,.763386,0,-.763386,-.645942,-30.95,22.64584,-87.109467],[49.9,.16,.22],"3d3d3b"],["B",[1,0,0,0,-.645942,.763386,0,-.763386,-.645942,30.95,22.64584,-87.109467],[49.9,.16,.22],"3d3d3b"],["B",[1,0,0,0,1,0,0,0,1,0,27.259999999999998,-89.6],[112.4,.16,.84],"57544f"],["B",[1,0,0,0,1,0,0,0,1,-18,32.6,-89.81],[1.1,1.6,.1],"141414"],["B",[1,0,0,0,1,0,0,0,1,-18,34.6,-92.341503],[5.16,.3,5.16],"3d3d3b"],["B",[1,0,0,0,1,0,0,0,1,18,32.6,-89.81],[1.1,1.6,.1],"141414"],["B",[1,0,0,0,1,0,0,0,1,18,34.6,-92.341503],[5.16,.3,5.16],"3d3d3b"],["C",[1,0,0,0,1,0,0,0,1,-17,-1,0],[1.6,1.6,22],"5c5954"],["C",[1,0,0,0,1,0,0,0,1,-17,-11.75,0],[2,2,.5],"4c4a42"],["C",[1,0,0,0,1,0,0,0,1,-17,2,0],[1.66,1.66,.18],"42403b"],["C",[1,0,0,0,1,0,0,0,1,-17,6,0],[1.66,1.66,.18],"42403b"],["C",[1,0,0,0,1,0,0,0,1,-17,-2,0],[1.66,1.66,.18],"42403b"],["B",[-.70711,0,.70711,0,1,0,-.70711,0,-.70711,-15.8686,0,-1.1313700000000004],[1.25,1.45,.08],"4c4f52"],["B",[-.70711,0,.70711,0,1,0,-.70711,0,-.70711,-15.8545,0,-1.1455099999999998],[1,1.2,.1],"0d0f0f"],["C",[1,0,0,0,1,0,0,0,1,-16.0666,0,-1.4425000000000008],[.02,.02,1.2],"4c2e1c"],["C",[1,0,0,0,1,0,0,0,1,-15.8969,0,-1.2727900000000005],[.02,.02,1.2],"4c2e1c"],["C",[1,0,0,0,1,0,0,0,1,-15.7272,0,-1.10309],[.02,.02,1.2],"4c2e1c"],["C",[1,0,0,0,1,0,0,0,1,-15.5575,0,-.9333799999999997],[.02,.02,1.2],"4c2e1c"],["B",[-.70711,0,.70711,0,1,0,-.70711,0,-.70711,-15.8686,3,-1.1313700000000004],[1.25,1.45,.08],"4c4f52"],["B",[-.70711,0,.70711,0,1,0,-.70711,0,-.70711,-15.8545,3,-1.1455099999999998],[1,1.2,.1],"0d0f0f"],["C",[1,0,0,0,1,0,0,0,1,-16.0666,3,-1.4425000000000008],[.02,.02,1.2],"4c2e1c"],["C",[1,0,0,0,1,0,0,0,1,-15.8969,3,-1.2727900000000005],[.02,.02,1.2],"4c2e1c"],["C",[1,0,0,0,1,0,0,0,1,-15.7272,3,-1.10309],[.02,.02,1.2],"4c2e1c"],["C",[1,0,0,0,1,0,0,0,1,-15.5575,3,-.9333799999999997],[.02,.02,1.2],"4c2e1c"],["B",[-.70711,0,.70711,0,1,0,-.70711,0,-.70711,-15.8686,6,-1.1313700000000004],[1.25,1.45,.08],"4c4f52"],["B",[-.70711,0,.70711,0,1,0,-.70711,0,-.70711,-15.8545,6,-1.1455099999999998],[1,1.2,.1],"0d0f0f"],["C",[1,0,0,0,1,0,0,0,1,-16.0666,6,-1.4425000000000008],[.02,.02,1.2],"4c2e1c"],["C",[1,0,0,0,1,0,0,0,1,-15.8969,6,-1.2727900000000005],[.02,.02,1.2],"4c2e1c"],["C",[1,0,0,0,1,0,0,0,1,-15.7272,6,-1.10309],[.02,.02,1.2],"4c2e1c"],["C",[1,0,0,0,1,0,0,0,1,-15.5575,6,-.9333799999999997],[.02,.02,1.2],"4c2e1c"],["B",[1,0,0,0,1,0,0,0,1,-14.28,2.59,-1.1999999999999993],[.05,1,.05],"4c4f52"],["B",[1,0,0,0,1,0,0,0,1,-14.28,2.59,0],[.05,1,.05],"4c4f52"],["B",[1,0,0,0,1,0,0,0,1,-14.28,2.59,1.2000000000000002],[.05,1,.05],"4c4f52"],["B",[1,0,0,0,1,0,0,0,1,-14.28,2.59,0],[.05,.05,2.6],"4c4f52"],["B",[1,0,0,0,1,0,0,0,1,-14.28,3.09,0],[.05,.05,2.6],"4c4f52"],["B",[1,0,0,0,1,0,0,0,1,-18.2,6.59,2.7199999999999998],[.05,1,.05],"4c4f52"],["B",[1,0,0,0,1,0,0,0,1,-17,6.59,2.7199999999999998],[.05,1,.05],"4c4f52"],["B",[1,0,0,0,1,0,0,0,1,-15.8,6.59,2.7199999999999998],[.05,1,.05],"4c4f52"],["B",[1,0,0,0,1,0,0,0,1,-17,6.59,2.7199999999999998],[2.6,.05,.05],"4c4f52"],["B",[1,0,0,0,1,0,0,0,1,-17,7.09,2.7199999999999998],[2.6,.05,.05],"4c4f52"],["B",[1,0,0,0,1,0,0,0,1,-19.72,-1.4100000000000001,-1.1999999999999993],[.05,1,.05],"4c4f52"],["B",[1,0,0,0,1,0,0,0,1,-19.72,-1.4100000000000001,0],[.05,1,.05],"4c4f52"],["B",[1,0,0,0,1,0,0,0,1,-19.72,-1.4100000000000001,1.2000000000000002],[.05,1,.05],"4c4f52"],["B",[1,0,0,0,1,0,0,0,1,-19.72,-1.4100000000000001,0],[.05,.05,2.6],"4c4f52"],["B",[1,0,0,0,1,0,0,0,1,-19.72,-.9100000000000001,0],[.05,.05,2.6],"4c4f52"],["B",[1,0,0,0,1,0,0,0,1,-17.2,-.9502199999999998,-1.889037],[.05,22.6,.05],"4c4f52"],["B",[1,0,0,0,1,0,0,0,1,-16.8,-.9502199999999998,-1.889037],[.05,22.6,.05],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,-1.6500000000000004,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,-1.3499999999999996,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,-1.0500000000000007,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,-.75,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,-.4499999999999993,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,-.15000000000000036,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,.15000000000000036,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,.4499999999999993,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,.75,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,1.0500000000000007,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,1.3499999999999996,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,1.6500000000000004,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,1.9499999999999993,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,2.25,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,2.5500000000000007,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,2.8499999999999996,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,3.1500000000000004,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,3.4499999999999993,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,3.75,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,4.050000000000001,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,4.350000000000001,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,4.649999999999999,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,4.949999999999999,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,5.25,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,5.550000000000001,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,5.850000000000001,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,6.149999999999999,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,6.449999999999999,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,6.75,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,7.050000000000001,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,7.350000000000001,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,7.649999999999999,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,7.949999999999999,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,8.25,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,8.55,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,8.850000000000001,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,9.149999999999999,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,9.45,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,9.75,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,10.153204000000002,-1.889037],[.015,.015,.4],"4c4f52"],["B",[1,0,0,0,1,0,0,0,1,-18.9,10.55,-.5800000000000001],[.05,1,.05],"4c4f52"],["B",[1,0,0,0,1,0,0,0,1,-20.35,10.55,-.5800000000000001],[.05,1,.05],"4c4f52"],["B",[1,0,0,0,1,0,0,0,1,-21.8,10.55,-.5800000000000001],[.05,1,.05],"4c4f52"],["B",[1,0,0,0,1,0,0,0,1,-20.35,11.05,-.5800000000000001],[3.1,.05,.05],"4c4f52"],["B",[1,0,0,0,1,0,0,0,1,-18.9,10.55,.5800000000000001],[.05,1,.05],"4c4f52"],["B",[1,0,0,0,1,0,0,0,1,-20.35,10.55,.5800000000000001],[.05,1,.05],"4c4f52"],["B",[1,0,0,0,1,0,0,0,1,-21.8,10.55,.5800000000000001],[.05,1,.05],"4c4f52"],["B",[1,0,0,0,1,0,0,0,1,-20.35,11.05,.5800000000000001],[3.1,.05,.05],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,-1.9499999999999993,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,-2.25,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,-2.5500000000000007,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,-2.8499999999999996,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,-3.1500000000000004,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,-3.4499999999999993,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,-3.75,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,-4.05,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,-4.35,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,-4.65,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,-4.95,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,-5.25,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,-5.55,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,-5.85,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,-6.15,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,-6.45,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,-6.75,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,-7.05,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,-7.35,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,-7.65,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,-7.95,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,-8.25,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,-8.55,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,-8.85,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,-9.15,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,-9.45,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,-9.75,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,-10.05,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,-10.35,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,-10.65,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,-10.95,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,-11.25,-1.889037],[.015,.015,.4],"4c4f52"],["C",[0,-1,0,1,0,0,0,0,1,-17,-11.55,-1.889037],[.015,.015,.4],"4c4f52"]];window.installBasin=o=>{let e=o.net,t=[...o.w.nodes.values()].find(h=>h.a.name==="\u041C\u0430\u0433\u0430\u0437\u0438\u043D");if(!t)return;let n=t.root.position,i=[];function s(h,u,d){h.index&&(h=h.toNonIndexed()),h.applyMatrix4(u),h.deleteAttribute("uv");let f=[],p=new Ae("#"+d);for(let g=0;g<h.attributes.position.count;g++)f.push(...p.toArray());h.setAttribute("color",new he(f,3)),i.push(h)}for(let[h,u,d,f]of Ks){let[p,g,M,S,b,y,B,R,F,U,H,_]=u;if(_>-40)continue;let j=h==="C"?new Ee(...d,20):h==="S"?new bt(d[0],12,8):new ue(...d);if(h==="P"){let k=j.attributes.position;for(let G=0;G<k.count;G++)k.getY(G)>0&&k.setX(G,-d[0]/2+.08*Math.sign(k.getX(G)));j.computeVertexNormals()}s(j,new Te().set(p,g,M,U,S,b,y,H,B,R,F,_,0,0,0,1),f)}let r=(h,u,d,f,p,g,M)=>s(new ue(f,p,g),new Te().makeTranslation(h+n.x,u,d+n.z),M);r(0,.041,-1.99,7.64,.08,7.8,"869797"),r(0,3.54,-5,8.5,.9,.18,"133347"),r(0,3,-5,8.4,.11,.21,"ffbb43"),r(0,1.14,0,5.25,.13,1.18,"edac46");for(let h of[-1,1]){r(h*3.65,1.55,-3.9,.26,3.1,.26,"ffac29");for(let u=0;u<6;u++)r(h*3.9,1.8,-3.8+u,.28,3.6,.045,"123646");for(let u of[.65,1.65,2.65]){r(h*2.35,u,1.55,2.3,.12,.68,"d28b40");for(let d=0;d<5;d++)r(h*(1.55+d*.4),u+.34,1.5,.3,.56,.34,["2bbbaf","ffc245","f07343"][Math.floor(u)])}}for(let h of[-1,1])r(h,1.58,0,.98,.69,.16,"10202a"),r(h,1.58,-.09,.86,.54,.04,"46dcbc"),r(h,1.27,-.32,.82,.08,.28,"122535");for(let h=0;h<7;h++)r(0,.034,-5.7-h*.88,2.2,.045,.58,"bfab86");let A=new le(Jt(i),new me({vertexColors:!0,roughness:.83}));A.receiveShadow=!0,A.castShadow=!0,o.root.add(A),Yt(o.root,"\u041C\u0410\u0413\u0410\u0417\u0418\u041D",4,.68,n.x,3.54,n.z-5.096,!0);let a=()=>{let h=o.w.player.root.position;return Math.abs(h.x-n.x)<3.55&&h.z>=n.z-3.85&&h.z<=n.z-.55&&Math.abs(h.y-1)<1.1},c=o.w.canvas.parentElement.querySelector(".pit-sheet"),l=c.parentElement.parentElement;Zs(o,a,l,c),Ls(o),ks(o)};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
