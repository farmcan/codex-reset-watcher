var eh=0,Dc=1,nh=2;var Uc=1,qo=2,Bn=3,Kn=0,Ne=1,me=2,ei=0,Ci=1,ki=2,Nc=3,Fc=4,ih=5,di=100,sh=101,rh=102,oh=103,ah=104,ch=200,lh=201,hh=202,uh=203,mo=204,go=205,fh=206,dh=207,ph=208,mh=209,gh=210,xh=211,_h=212,yh=213,vh=214,Yo=0,Zo=1,Jo=2,Ri=3,$o=4,Ko=5,jo=6,Qo=7,ta=0,Mh=1,Sh=2,ni=0,bh=1,Th=2,wh=3,Eh=4,Ah=5,Ch=6,Rh=7;var Bc=300,Vi=301,Hi=302,ea=303,na=304,Er=306,pi=1e3,fi=1001,xo=1002,Qe=1003,Ih=1004;var Ar=1005;var Ve=1006,ia=1007;var On=1008;var Rn=1009,Oc=1010,zc=1011,Is=1012,sa=1013,xi=1014,In=1015,Ps=1016,ra=1017,oa=1018,Ls=1020,kc=35902,Vc=35899,Hc=1021,Gc=1022,_n=1023,_s=1026,Ds=1027,aa=1028,ca=1029,Wc=1030,la=1031;var ha=1033,Cr=33776,Rr=33777,Ir=33778,Pr=33779,ua=35840,fa=35841,da=35842,pa=35843,ma=36196,ga=37492,xa=37496,_a=37808,ya=37809,va=37810,Ma=37811,Sa=37812,ba=37813,Ta=37814,wa=37815,Ea=37816,Aa=37817,Ca=37818,Ra=37819,Ia=37820,Pa=37821,La=36492,Da=36494,Ua=36495,Na=36283,Fa=36284,Ba=36285,Oa=36286;var rr=2300,_o=2301,po=2302,wc=2400,Ec=2401,Ac=2402;var Ph=3200,Lh=3201;var Lr=0,Dh=1,ii="",ie="srgb",Ii="srgb-linear",or="linear",ce="srgb";var Ai=7680;var Cc=519,Uh=512,Nh=513,Fh=514,Xc=515,Bh=516,Oh=517,zh=518,kh=519,yo=35044;var qc="300 es",En=2e3,ar=2001;var jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Al=1234567,er=Math.PI/180,ys=180/Math.PI;function Jn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ze[i&255]+ze[i>>8&255]+ze[i>>16&255]+ze[i>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[n&255]+ze[n>>8&255]+ze[n>>16&255]+ze[n>>24&255]).toLowerCase()}function Kt(i,t,e){return Math.max(t,Math.min(e,i))}function Yc(i,t){return(i%t+t)%t}function ju(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Qu(i,t,e){return i!==t?(e-i)/(t-i):0}function nr(i,t,e){return(1-e)*i+e*t}function tf(i,t,e,n){return nr(i,t,1-Math.exp(-e*n))}function ef(i,t=1){return t-Math.abs(Yc(i,t*2)-t)}function nf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function sf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function rf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function of(i,t){return i+Math.random()*(t-i)}function af(i){return i*(.5-Math.random())}function cf(i){i!==void 0&&(Al=i);let t=Al+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function lf(i){return i*er}function hf(i){return i*ys}function uf(i){return(i&i-1)===0&&i!==0}function ff(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function df(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function pf(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),h=o(e/2),c=r((t+n)/2),f=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),l=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*f,h*u,h*d,a*c);break;case"YZY":i.set(h*d,a*f,h*u,a*c);break;case"ZXZ":i.set(h*u,h*d,a*f,a*c);break;case"XZX":i.set(a*f,h*m,h*l,a*c);break;case"YXY":i.set(h*l,a*f,h*m,a*c);break;case"ZYZ":i.set(h*m,h*l,a*f,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ae(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var _i={DEG2RAD:er,RAD2DEG:ys,generateUUID:Jn,clamp:Kt,euclideanModulo:Yc,mapLinear:ju,inverseLerp:Qu,lerp:nr,damp:tf,pingpong:ef,smoothstep:nf,smootherstep:sf,randInt:rf,randFloat:of,randFloatSpread:af,seededRandom:cf,degToRad:lf,radToDeg:hf,isPowerOfTwo:uf,ceilPowerOfTwo:ff,floorPowerOfTwo:df,setQuaternionFromProperEuler:pf,normalize:ae,denormalize:wn},Dt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},An=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let h=n[s+0],c=n[s+1],f=n[s+2],u=n[s+3],d=r[o+0],l=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=h,t[e+1]=c,t[e+2]=f,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=l,t[e+2]=m,t[e+3]=x;return}if(u!==x||h!==d||c!==l||f!==m){let g=1-a,p=h*d+c*l+f*m+u*x,_=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let E=Math.sqrt(M),v=Math.atan2(E,p*_);g=Math.sin(g*v)/E,a=Math.sin(a*v)/E}let y=a*_;if(h=h*g+d*y,c=c*g+l*y,f=f*g+m*y,u=u*g+x*y,g===1-a){let E=1/Math.sqrt(h*h+c*c+f*f+u*u);h*=E,c*=E,f*=E,u*=E}}t[e]=h,t[e+1]=c,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],h=n[s+1],c=n[s+2],f=n[s+3],u=r[o],d=r[o+1],l=r[o+2],m=r[o+3];return t[e]=a*m+f*u+h*l-c*d,t[e+1]=h*m+f*d+c*u-a*l,t[e+2]=c*m+f*l+a*d-h*u,t[e+3]=f*m-a*u-h*d-c*l,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,h=Math.sin,c=a(n/2),f=a(s/2),u=a(r/2),d=h(n/2),l=h(s/2),m=h(r/2);switch(o){case"XYZ":this._x=d*f*u+c*l*m,this._y=c*l*u-d*f*m,this._z=c*f*m+d*l*u,this._w=c*f*u-d*l*m;break;case"YXZ":this._x=d*f*u+c*l*m,this._y=c*l*u-d*f*m,this._z=c*f*m-d*l*u,this._w=c*f*u+d*l*m;break;case"ZXY":this._x=d*f*u-c*l*m,this._y=c*l*u+d*f*m,this._z=c*f*m+d*l*u,this._w=c*f*u-d*l*m;break;case"ZYX":this._x=d*f*u-c*l*m,this._y=c*l*u+d*f*m,this._z=c*f*m-d*l*u,this._w=c*f*u+d*l*m;break;case"YZX":this._x=d*f*u+c*l*m,this._y=c*l*u+d*f*m,this._z=c*f*m-d*l*u,this._w=c*f*u-d*l*m;break;case"XZY":this._x=d*f*u-c*l*m,this._y=c*l*u-d*f*m,this._z=c*f*m+d*l*u,this._w=c*f*u+d*l*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],h=e[9],c=e[2],f=e[6],u=e[10],d=n+a+u;if(d>0){let l=.5/Math.sqrt(d+1);this._w=.25/l,this._x=(f-h)*l,this._y=(r-c)*l,this._z=(o-s)*l}else if(n>a&&n>u){let l=2*Math.sqrt(1+n-a-u);this._w=(f-h)/l,this._x=.25*l,this._y=(s+o)/l,this._z=(r+c)/l}else if(a>u){let l=2*Math.sqrt(1+a-n-u);this._w=(r-c)/l,this._x=(s+o)/l,this._y=.25*l,this._z=(h+f)/l}else{let l=2*Math.sqrt(1+u-n-a);this._w=(o-s)/l,this._x=(r+c)/l,this._y=(h+f)/l,this._z=.25*l}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,h=e._y,c=e._z,f=e._w;return this._x=n*f+o*a+s*c-r*h,this._y=s*f+o*h+r*a-n*c,this._z=r*f+o*c+n*h-s*a,this._w=o*f-n*a-s*h-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let h=1-a*a;if(h<=Number.EPSILON){let l=1-e;return this._w=l*o+e*this._w,this._x=l*n+e*this._x,this._y=l*s+e*this._y,this._z=l*r+e*this._z,this.normalize(),this}let c=Math.sqrt(h),f=Math.atan2(c,a),u=Math.sin((1-e)*f)/c,d=Math.sin(e*f)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,h=t.w,c=2*(o*s-a*n),f=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+h*c+o*u-a*f,this.y=n+h*f+a*c-r*u,this.z=s+h*u+r*f-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,h=e.z;return this.x=s*h-r*a,this.y=r*o-n*h,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ja.copy(this).projectOnVector(t),this.sub(ja)}reflect(t){return this.sub(ja.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ja=new J,Cl=new An,Yt=class i{constructor(t,e,n,s,r,o,a,h,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,h,c)}set(t,e,n,s,r,o,a,h,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=h,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],h=n[6],c=n[1],f=n[4],u=n[7],d=n[2],l=n[5],m=n[8],x=s[0],g=s[3],p=s[6],_=s[1],M=s[4],y=s[7],E=s[2],v=s[5],I=s[8];return r[0]=o*x+a*_+h*E,r[3]=o*g+a*M+h*v,r[6]=o*p+a*y+h*I,r[1]=c*x+f*_+u*E,r[4]=c*g+f*M+u*v,r[7]=c*p+f*y+u*I,r[2]=d*x+l*_+m*E,r[5]=d*g+l*M+m*v,r[8]=d*p+l*y+m*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],c=t[7],f=t[8];return e*o*f-e*a*c-n*r*f+n*a*h+s*r*c-s*o*h}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],c=t[7],f=t[8],u=f*o-a*c,d=a*h-f*r,l=c*r-o*h,m=e*u+n*d+s*l;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*c-f*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(f*e-s*h)*x,t[5]=(s*r-a*e)*x,t[6]=l*x,t[7]=(n*h-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let h=Math.cos(r),c=Math.sin(r);return this.set(n*h,n*c,-n*(h*o+c*a)+o+t,-s*c,s*h,-s*(-c*o+h*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Qa.makeScale(t,e)),this}rotate(t){return this.premultiply(Qa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Qa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Qa=new Yt;function Zc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function cr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vh(){let i=cr("canvas");return i.style.display="block",i}var Rl={};function vs(i){i in Rl||(Rl[i]=!0,console.warn(i))}function Hh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Il=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pl=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mf(){let i={enabled:!0,workingColorSpace:Ii,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ce&&(s.r=$n(s.r),s.g=$n(s.g),s.b=$n(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ce&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ii?or:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return vs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return vs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ii]:{primaries:t,whitePoint:n,transfer:or,toXYZ:Il,fromXYZ:Pl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ie},outputColorSpaceConfig:{drawingBufferColorSpace:ie}},[ie]:{primaries:t,whitePoint:n,transfer:ce,toXYZ:Il,fromXYZ:Pl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ie}}}),i}var ne=mf();function $n(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ts,vo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ts===void 0&&(ts=cr("canvas")),ts.width=t.width,ts.height=t.height;let s=ts.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ts}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=cr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=$n(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor($n(e[n]/255)*255):e[n]=$n(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},gf=0,Ms=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=Jn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(tc(s[o].image)):r.push(tc(s[o]))}else r=tc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function tc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?vo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var xf=0,ec=new J,Je=class i extends jn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=fi,s=fi,r=Ve,o=On,a=_n,h=Rn,c=i.DEFAULT_ANISOTROPY,f=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=Jn(),this.name="",this.source=new Ms(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=h,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ec).x}get height(){return this.source.getSize(ec).y}get depth(){return this.source.getSize(ec).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pi:t.x=t.x-Math.floor(t.x);break;case fi:t.x=t.x<0?0:1;break;case xo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pi:t.y=t.y-Math.floor(t.y);break;case fi:t.y=t.y<0?0:1;break;case xo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=Bc;Je.DEFAULT_ANISOTROPY=1;var re=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,h=t.elements,c=h[0],f=h[4],u=h[8],d=h[1],l=h[5],m=h[9],x=h[2],g=h[6],p=h[10];if(Math.abs(f-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+l+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(l+1)/2,E=(p+1)/2,v=(f+d)/4,I=(u+x)/4,U=(m+g)/4;return M>y&&M>E?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=v/n,r=I/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=v/s,r=U/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=I/r,s=U/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-f)*(d-f));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(u-x)/_,this.z=(d-f)/_,this.w=Math.acos((c+l+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mo=class extends jn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ve,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Je(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Ve,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ms(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends Mo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},lr=class extends Je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var So=class extends Je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var He=class{constructor(t=new J(1/0,1/0,1/0),e=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Sn):Sn.fromBufferAttribute(r,o),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wr.copy(n.boundingBox)),Wr.applyMatrix4(t.matrixWorld),this.union(Wr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xs),Xr.subVectors(this.max,Xs),es.subVectors(t.a,Xs),ns.subVectors(t.b,Xs),is.subVectors(t.c,Xs),oi.subVectors(ns,es),ai.subVectors(is,ns),bi.subVectors(es,is);let e=[0,-oi.z,oi.y,0,-ai.z,ai.y,0,-bi.z,bi.y,oi.z,0,-oi.x,ai.z,0,-ai.x,bi.z,0,-bi.x,-oi.y,oi.x,0,-ai.y,ai.x,0,-bi.y,bi.x,0];return!nc(e,es,ns,is,Xr)||(e=[1,0,0,0,1,0,0,0,1],!nc(e,es,ns,is,Xr))?!1:(qr.crossVectors(oi,ai),e=[qr.x,qr.y,qr.z],nc(e,es,ns,is,Xr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Gn=[new J,new J,new J,new J,new J,new J,new J,new J],Sn=new J,Wr=new He,es=new J,ns=new J,is=new J,oi=new J,ai=new J,bi=new J,Xs=new J,Xr=new J,qr=new J,Ti=new J;function nc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ti.fromArray(i,r);let a=s.x*Math.abs(Ti.x)+s.y*Math.abs(Ti.y)+s.z*Math.abs(Ti.z),h=t.dot(Ti),c=e.dot(Ti),f=n.dot(Ti);if(Math.max(-Math.max(h,c,f),Math.min(h,c,f))>a)return!1}return!0}var _f=new He,qs=new J,ic=new J,Nn=class{constructor(t=new J,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):_f.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qs.subVectors(t,this.center);let e=qs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(qs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ic.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qs.copy(t.center).add(ic)),this.expandByPoint(qs.copy(t.center).sub(ic))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Wn=new J,sc=new J,Yr=new J,ci=new J,rc=new J,Zr=new J,oc=new J,hr=class{constructor(t=new J,e=new J(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wn.copy(this.origin).addScaledVector(this.direction,e),Wn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){sc.copy(t).add(e).multiplyScalar(.5),Yr.copy(e).sub(t).normalize(),ci.copy(this.origin).sub(sc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Yr),a=ci.dot(this.direction),h=-ci.dot(Yr),c=ci.lengthSq(),f=Math.abs(1-o*o),u,d,l,m;if(f>0)if(u=o*h-a,d=o*a-h,m=r*f,u>=0)if(d>=-m)if(d<=m){let x=1/f;u*=x,d*=x,l=u*(u+o*d+2*a)+d*(o*u+d+2*h)+c}else d=r,u=Math.max(0,-(o*d+a)),l=-u*u+d*(d+2*h)+c;else d=-r,u=Math.max(0,-(o*d+a)),l=-u*u+d*(d+2*h)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-h),r),l=-u*u+d*(d+2*h)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-h),r),l=d*(d+2*h)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-h),r),l=-u*u+d*(d+2*h)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),l=-u*u+d*(d+2*h)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(sc).addScaledVector(Yr,d),l}intersectSphere(t,e){Wn.subVectors(t.center,this.origin);let n=Wn.dot(this.direction),s=Wn.dot(Wn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,h=n+o;return h<0?null:a<0?this.at(h,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,h,c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),f>=0?(r=(t.min.y-d.y)*f,o=(t.max.y-d.y)*f):(r=(t.max.y-d.y)*f,o=(t.min.y-d.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,h=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,h=(t.min.z-d.z)*u),n>h||a>s)||((a>n||n!==n)&&(n=a),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Wn)!==null}intersectTriangle(t,e,n,s,r){rc.subVectors(e,t),Zr.subVectors(n,t),oc.crossVectors(rc,Zr);let o=this.direction.dot(oc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ci.subVectors(this.origin,t);let h=a*this.direction.dot(Zr.crossVectors(ci,Zr));if(h<0)return null;let c=a*this.direction.dot(rc.cross(ci));if(c<0||h+c>o)return null;let f=-a*ci.dot(oc);return f<0?null:this.at(f/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ee=class i{constructor(t,e,n,s,r,o,a,h,c,f,u,d,l,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,h,c,f,u,d,l,m,x,g)}set(t,e,n,s,r,o,a,h,c,f,u,d,l,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=h,p[2]=c,p[6]=f,p[10]=u,p[14]=d,p[3]=l,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ss.setFromMatrixColumn(t,0).length(),r=1/ss.setFromMatrixColumn(t,1).length(),o=1/ss.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),h=Math.cos(s),c=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*f,l=o*u,m=a*f,x=a*u;e[0]=h*f,e[4]=-h*u,e[8]=c,e[1]=l+m*c,e[5]=d-x*c,e[9]=-a*h,e[2]=x-d*c,e[6]=m+l*c,e[10]=o*h}else if(t.order==="YXZ"){let d=h*f,l=h*u,m=c*f,x=c*u;e[0]=d+x*a,e[4]=m*a-l,e[8]=o*c,e[1]=o*u,e[5]=o*f,e[9]=-a,e[2]=l*a-m,e[6]=x+d*a,e[10]=o*h}else if(t.order==="ZXY"){let d=h*f,l=h*u,m=c*f,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=m+l*a,e[1]=l+m*a,e[5]=o*f,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*h}else if(t.order==="ZYX"){let d=o*f,l=o*u,m=a*f,x=a*u;e[0]=h*f,e[4]=m*c-l,e[8]=d*c+x,e[1]=h*u,e[5]=x*c+d,e[9]=l*c-m,e[2]=-c,e[6]=a*h,e[10]=o*h}else if(t.order==="YZX"){let d=o*h,l=o*c,m=a*h,x=a*c;e[0]=h*f,e[4]=x-d*u,e[8]=m*u+l,e[1]=u,e[5]=o*f,e[9]=-a*f,e[2]=-c*f,e[6]=l*u+m,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*h,l=o*c,m=a*h,x=a*c;e[0]=h*f,e[4]=-u,e[8]=c*f,e[1]=d*u+x,e[5]=o*f,e[9]=l*u-m,e[2]=m*u-l,e[6]=a*f,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(yf,t,vf)}lookAt(t,e,n){let s=this.elements;return sn.subVectors(t,e),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),li.crossVectors(n,sn),li.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),li.crossVectors(n,sn)),li.normalize(),Jr.crossVectors(sn,li),s[0]=li.x,s[4]=Jr.x,s[8]=sn.x,s[1]=li.y,s[5]=Jr.y,s[9]=sn.y,s[2]=li.z,s[6]=Jr.z,s[10]=sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],h=n[8],c=n[12],f=n[1],u=n[5],d=n[9],l=n[13],m=n[2],x=n[6],g=n[10],p=n[14],_=n[3],M=n[7],y=n[11],E=n[15],v=s[0],I=s[4],U=s[8],b=s[12],T=s[1],F=s[5],q=s[9],Z=s[13],Q=s[2],nt=s[6],D=s[10],H=s[14],C=s[3],A=s[7],G=s[11],K=s[15];return r[0]=o*v+a*T+h*Q+c*C,r[4]=o*I+a*F+h*nt+c*A,r[8]=o*U+a*q+h*D+c*G,r[12]=o*b+a*Z+h*H+c*K,r[1]=f*v+u*T+d*Q+l*C,r[5]=f*I+u*F+d*nt+l*A,r[9]=f*U+u*q+d*D+l*G,r[13]=f*b+u*Z+d*H+l*K,r[2]=m*v+x*T+g*Q+p*C,r[6]=m*I+x*F+g*nt+p*A,r[10]=m*U+x*q+g*D+p*G,r[14]=m*b+x*Z+g*H+p*K,r[3]=_*v+M*T+y*Q+E*C,r[7]=_*I+M*F+y*nt+E*A,r[11]=_*U+M*q+y*D+E*G,r[15]=_*b+M*Z+y*H+E*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],h=t[9],c=t[13],f=t[2],u=t[6],d=t[10],l=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*h*u-s*c*u-r*a*d+n*c*d+s*a*l-n*h*l)+x*(+e*h*l-e*c*d+r*o*d-s*o*l+s*c*f-r*h*f)+g*(+e*c*u-e*a*l-r*o*u+n*o*l+r*a*f-n*c*f)+p*(-s*a*f-e*h*u+e*a*d+s*o*u-n*o*d+n*h*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],c=t[7],f=t[8],u=t[9],d=t[10],l=t[11],m=t[12],x=t[13],g=t[14],p=t[15],_=u*g*c-x*d*c+x*h*l-a*g*l-u*h*p+a*d*p,M=m*d*c-f*g*c-m*h*l+o*g*l+f*h*p-o*d*p,y=f*x*c-m*u*c+m*a*l-o*x*l-f*a*p+o*u*p,E=m*u*h-f*x*h-m*a*d+o*x*d+f*a*g-o*u*g,v=e*_+n*M+s*y+r*E;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/v;return t[0]=_*I,t[1]=(x*d*r-u*g*r-x*s*l+n*g*l+u*s*p-n*d*p)*I,t[2]=(a*g*r-x*h*r+x*s*c-n*g*c-a*s*p+n*h*p)*I,t[3]=(u*h*r-a*d*r-u*s*c+n*d*c+a*s*l-n*h*l)*I,t[4]=M*I,t[5]=(f*g*r-m*d*r+m*s*l-e*g*l-f*s*p+e*d*p)*I,t[6]=(m*h*r-o*g*r-m*s*c+e*g*c+o*s*p-e*h*p)*I,t[7]=(o*d*r-f*h*r+f*s*c-e*d*c-o*s*l+e*h*l)*I,t[8]=y*I,t[9]=(m*u*r-f*x*r-m*n*l+e*x*l+f*n*p-e*u*p)*I,t[10]=(o*x*r-m*a*r+m*n*c-e*x*c-o*n*p+e*a*p)*I,t[11]=(f*a*r-o*u*r-f*n*c+e*u*c+o*n*l-e*a*l)*I,t[12]=E*I,t[13]=(f*x*s-m*u*s+m*n*d-e*x*d-f*n*g+e*u*g)*I,t[14]=(m*a*s-o*x*s-m*n*h+e*x*h+o*n*g-e*a*g)*I,t[15]=(o*u*s-f*a*s+f*n*h-e*u*h-o*n*d+e*a*d)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,h=t.z,c=r*o,f=r*a;return this.set(c*o+n,c*a-s*h,c*h+s*a,0,c*a+s*h,f*a+n,f*h-s*o,0,c*h-s*a,f*h+s*o,r*h*h+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,h=e._w,c=r+r,f=o+o,u=a+a,d=r*c,l=r*f,m=r*u,x=o*f,g=o*u,p=a*u,_=h*c,M=h*f,y=h*u,E=n.x,v=n.y,I=n.z;return s[0]=(1-(x+p))*E,s[1]=(l+y)*E,s[2]=(m-M)*E,s[3]=0,s[4]=(l-y)*v,s[5]=(1-(d+p))*v,s[6]=(g+_)*v,s[7]=0,s[8]=(m+M)*I,s[9]=(g-_)*I,s[10]=(1-(d+x))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ss.set(s[0],s[1],s[2]).length(),o=ss.set(s[4],s[5],s[6]).length(),a=ss.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],bn.copy(this);let c=1/r,f=1/o,u=1/a;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=f,bn.elements[5]*=f,bn.elements[6]*=f,bn.elements[8]*=u,bn.elements[9]*=u,bn.elements[10]*=u,e.setFromRotationMatrix(bn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=En,h=!1){let c=this.elements,f=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),l=(n+s)/(n-s),m,x;if(h)m=r/(o-r),x=o*r/(o-r);else if(a===En)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ar)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=l,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=En,h=!1){let c=this.elements,f=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),l=-(n+s)/(n-s),m,x;if(h)m=1/(o-r),x=o/(o-r);else if(a===En)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===ar)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=l,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ss=new J,bn=new ee,yf=new J(0,0,0),vf=new J(1,1,1),li=new J,Jr=new J,sn=new J,Ll=new ee,Dl=new An,Ge=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],h=s[1],c=s[5],f=s[9],u=s[2],d=s[6],l=s[10];switch(e){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,l),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,l),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,l),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,l),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Kt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,l));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,l),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ll.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ll,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dl.setFromEuler(this),this.setFromQuaternion(Dl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ge.DEFAULT_ORDER="XYZ";var Ss=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Mf=0,Ul=new J,rs=new An,Xn=new ee,$r=new J,Ys=new J,Sf=new J,bf=new An,Nl=new J(1,0,0),Fl=new J(0,1,0),Bl=new J(0,0,1),Ol={type:"added"},Tf={type:"removed"},os={type:"childadded",child:null},ac={type:"childremoved",child:null},Ae=class i extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=Jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new J,e=new Ge,n=new An,s=new J(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new Yt}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ss,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.multiply(rs),this}rotateOnWorldAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.premultiply(rs),this}rotateX(t){return this.rotateOnAxis(Nl,t)}rotateY(t){return this.rotateOnAxis(Fl,t)}rotateZ(t){return this.rotateOnAxis(Bl,t)}translateOnAxis(t,e){return Ul.copy(t).applyQuaternion(this.quaternion),this.position.add(Ul.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nl,t)}translateY(t){return this.translateOnAxis(Fl,t)}translateZ(t){return this.translateOnAxis(Bl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$r.copy(t):$r.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(Ys,$r,this.up):Xn.lookAt($r,Ys,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),rs.setFromRotationMatrix(Xn),this.quaternion.premultiply(rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ol),os.child=t,this.dispatchEvent(os),os.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tf),ac.child=t,this.dispatchEvent(ac),ac.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ol),os.child=t,this.dispatchEvent(os),os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,t,Sf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,bf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let h=a.shapes;if(Array.isArray(h))for(let c=0,f=h.length;c<f;c++){let u=h[c];r(t.shapes,u)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let h=0,c=this.material.length;h<c;h++)a.push(r(t.materials,this.material[h]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let h=this.animations[a];s.animations.push(r(t.animations,h))}}if(e){let a=o(t.geometries),h=o(t.materials),c=o(t.textures),f=o(t.images),u=o(t.shapes),d=o(t.skeletons),l=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),h.length>0&&(n.materials=h),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),l.length>0&&(n.animations=l),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let h=[];for(let c in a){let f=a[c];delete f.metadata,h.push(f)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ae.DEFAULT_UP=new J(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tn=new J,qn=new J,cc=new J,Yn=new J,as=new J,cs=new J,zl=new J,lc=new J,hc=new J,uc=new J,fc=new re,dc=new re,pc=new re,Zn=class i{constructor(t=new J,e=new J,n=new J){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Tn.subVectors(t,e),s.cross(Tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Tn.subVectors(s,e),qn.subVectors(n,e),cc.subVectors(t,e);let o=Tn.dot(Tn),a=Tn.dot(qn),h=Tn.dot(cc),c=qn.dot(qn),f=qn.dot(cc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,l=(c*h-a*f)*d,m=(o*f-a*h)*d;return r.set(1-l-m,m,l)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(t,e,n,s,r,o,a,h){return this.getBarycoord(t,e,n,s,Yn)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Yn.x),h.addScaledVector(o,Yn.y),h.addScaledVector(a,Yn.z),h)}static getInterpolatedAttribute(t,e,n,s,r,o){return fc.setScalar(0),dc.setScalar(0),pc.setScalar(0),fc.fromBufferAttribute(t,e),dc.fromBufferAttribute(t,n),pc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(fc,r.x),o.addScaledVector(dc,r.y),o.addScaledVector(pc,r.z),o}static isFrontFacing(t,e,n,s){return Tn.subVectors(n,e),qn.subVectors(t,e),Tn.cross(qn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Tn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),Tn.cross(qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;as.subVectors(s,n),cs.subVectors(r,n),lc.subVectors(t,n);let h=as.dot(lc),c=cs.dot(lc);if(h<=0&&c<=0)return e.copy(n);hc.subVectors(t,s);let f=as.dot(hc),u=cs.dot(hc);if(f>=0&&u<=f)return e.copy(s);let d=h*u-f*c;if(d<=0&&h>=0&&f<=0)return o=h/(h-f),e.copy(n).addScaledVector(as,o);uc.subVectors(t,r);let l=as.dot(uc),m=cs.dot(uc);if(m>=0&&l<=m)return e.copy(r);let x=l*c-h*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(cs,a);let g=f*m-l*u;if(g<=0&&u-f>=0&&l-m>=0)return zl.subVectors(r,s),a=(u-f)/(u-f+(l-m)),e.copy(s).addScaledVector(zl,a);let p=1/(g+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(as,o).addScaledVector(cs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Gh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Kr={h:0,s:0,l:0};function mc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=Yc(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=mc(o,r,t+1/3),this.g=mc(o,r,t),this.b=mc(o,r,t-1/3)}return ne.colorSpaceToWorking(this,s),this}setStyle(t,e=ie){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ie){let n=Gh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$n(t.r),this.g=$n(t.g),this.b=$n(t.b),this}copyLinearToSRGB(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ie){return ne.workingToColorSpace(ke.copy(this),t),Math.round(Kt(ke.r*255,0,255))*65536+Math.round(Kt(ke.g*255,0,255))*256+Math.round(Kt(ke.b*255,0,255))}getHexString(t=ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(ke.copy(this),e);let n=ke.r,s=ke.g,r=ke.b,o=Math.max(n,s,r),a=Math.min(n,s,r),h,c,f=(a+o)/2;if(a===o)h=0,c=0;else{let u=o-a;switch(c=f<=.5?u/(o+a):u/(2-o-a),o){case n:h=(s-r)/u+(s<r?6:0);break;case s:h=(r-n)/u+2;break;case r:h=(n-s)/u+4;break}h/=6}return t.h=h,t.s=c,t.l=f,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=ie){ne.workingToColorSpace(ke.copy(this),t);let e=ke.r,n=ke.g,s=ke.b;return t!==ie?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(hi),this.setHSL(hi.h+t,hi.s+e,hi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(hi),t.getHSL(Kr);let n=nr(hi.h,Kr.h,e),s=nr(hi.s,Kr.s,e),r=nr(hi.l,Kr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ke=new Vt;Vt.NAMES=Gh;var wf=0,Cn=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=Jn(),this.name="",this.type="Material",this.blending=Ci,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mo,this.blendDst=go,this.blendEquation=di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Ri,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ai,this.stencilZFail=Ai,this.stencilZPass=Ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ci&&(n.blending=this.blending),this.side!==Kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==mo&&(n.blendSrc=this.blendSrc),this.blendDst!==go&&(n.blendDst=this.blendDst),this.blendEquation!==di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ri&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ai&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ai&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ai&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let h=r[a];delete h.metadata,o.push(h)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ye=class extends Cn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.combine=ta,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Te=new J,jr=new Dt,Ef=0,Ee=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ef++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yo,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)jr.fromBufferAttribute(this,e),jr.applyMatrix3(t),this.setXY(e,jr.x,jr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=wn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=wn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=wn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=wn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=wn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==yo&&(t.usage=this.usage),t}};var ur=class extends Ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var fr=class extends Ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var zt=class extends Ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},Af=0,pn=new ee,gc=new Ae,ls=new J,rn=new He,Zs=new He,Ie=new J,jt=class i extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=Jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zc(t)?fr:ur)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,n){return pn.makeTranslation(t,e,n),this.applyMatrix4(pn),this}scale(t,e,n){return pn.makeScale(t,e,n),this.applyMatrix4(pn),this}lookAt(t){return gc.lookAt(t),gc.updateMatrix(),this.applyMatrix4(gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new zt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new He);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(t){let n=this.boundingSphere.center;if(rn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Zs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ie.addVectors(rn.min,Zs.min),rn.expandByPoint(Ie),Ie.addVectors(rn.max,Zs.max),rn.expandByPoint(Ie)):(rn.expandByPoint(Zs.min),rn.expandByPoint(Zs.max))}rn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ie.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ie));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],h=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)Ie.fromBufferAttribute(a,c),h&&(ls.fromBufferAttribute(t,c),Ie.add(ls)),s=Math.max(s,n.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ee(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],h=[];for(let U=0;U<n.count;U++)a[U]=new J,h[U]=new J;let c=new J,f=new J,u=new J,d=new Dt,l=new Dt,m=new Dt,x=new J,g=new J;function p(U,b,T){c.fromBufferAttribute(n,U),f.fromBufferAttribute(n,b),u.fromBufferAttribute(n,T),d.fromBufferAttribute(r,U),l.fromBufferAttribute(r,b),m.fromBufferAttribute(r,T),f.sub(c),u.sub(c),l.sub(d),m.sub(d);let F=1/(l.x*m.y-m.x*l.y);isFinite(F)&&(x.copy(f).multiplyScalar(m.y).addScaledVector(u,-l.y).multiplyScalar(F),g.copy(u).multiplyScalar(l.x).addScaledVector(f,-m.x).multiplyScalar(F),a[U].add(x),a[b].add(x),a[T].add(x),h[U].add(g),h[b].add(g),h[T].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let U=0,b=_.length;U<b;++U){let T=_[U],F=T.start,q=T.count;for(let Z=F,Q=F+q;Z<Q;Z+=3)p(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}let M=new J,y=new J,E=new J,v=new J;function I(U){E.fromBufferAttribute(s,U),v.copy(E);let b=a[U];M.copy(b),M.sub(E.multiplyScalar(E.dot(b))).normalize(),y.crossVectors(v,b);let F=y.dot(h[U])<0?-1:1;o.setXYZW(U,M.x,M.y,M.z,F)}for(let U=0,b=_.length;U<b;++U){let T=_[U],F=T.start,q=T.count;for(let Z=F,Q=F+q;Z<Q;Z+=3)I(t.getX(Z+0)),I(t.getX(Z+1)),I(t.getX(Z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,l=n.count;d<l;d++)n.setXYZ(d,0,0,0);let s=new J,r=new J,o=new J,a=new J,h=new J,c=new J,f=new J,u=new J;if(t)for(let d=0,l=t.count;d<l;d+=3){let m=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),a.fromBufferAttribute(n,m),h.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(f),h.add(f),c.add(f),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,h.x,h.y,h.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,l=e.count;d<l;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(a,h){let c=a.array,f=a.itemSize,u=a.normalized,d=new c.constructor(h.length*f),l=0,m=0;for(let x=0,g=h.length;x<g;x++){a.isInterleavedBufferAttribute?l=h[x]*a.data.stride+a.offset:l=h[x]*f;for(let p=0;p<f;p++)d[m++]=c[l++]}return new Ee(d,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let h=s[a],c=t(h,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let h=[],c=r[a];for(let f=0,u=c.length;f<u;f++){let d=c[f],l=t(d,n);h.push(l)}e.morphAttributes[a]=h}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,h=o.length;a<h;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let c in h)h[c]!==void 0&&(t[c]=h[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let h in n){let c=n[h];t.data.attributes[h]=c.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let c=this.morphAttributes[h],f=[];for(let u=0,d=c.length;u<d;u++){let l=c[u];f.push(l.toJSON(t.data))}f.length>0&&(s[h]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],u=r[c];for(let d=0,l=u.length;d<l;d++)f.push(u[d].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,f=o.length;c<f;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},kl=new ee,wi=new hr,Qr=new Nn,Vl=new J,to=new J,eo=new J,no=new J,xc=new J,io=new J,Hl=new J,so=new J,Jt=class extends Ae{constructor(t=new jt,e=new ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){io.set(0,0,0);for(let h=0,c=r.length;h<c;h++){let f=a[h],u=r[h];f!==0&&(xc.fromBufferAttribute(u,t),o?io.addScaledVector(xc,f):io.addScaledVector(xc.sub(e),f))}e.add(io)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere),Qr.applyMatrix4(r),wi.copy(t.ray).recast(t.near),!(Qr.containsPoint(wi.origin)===!1&&(wi.intersectSphere(Qr,Vl)===null||wi.origin.distanceToSquared(Vl)>(t.far-t.near)**2))&&(kl.copy(r).invert(),wi.copy(t.ray).applyMatrix4(kl),!(n.boundingBox!==null&&wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,wi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,h=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,d=r.groups,l=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],_=Math.max(g.start,l.start),M=Math.min(a.count,Math.min(g.start+g.count,l.start+l.count));for(let y=_,E=M;y<E;y+=3){let v=a.getX(y),I=a.getX(y+1),U=a.getX(y+2);s=ro(this,p,t,n,c,f,u,v,I,U),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,l.start),x=Math.min(a.count,l.start+l.count);for(let g=m,p=x;g<p;g+=3){let _=a.getX(g),M=a.getX(g+1),y=a.getX(g+2);s=ro(this,o,t,n,c,f,u,_,M,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],_=Math.max(g.start,l.start),M=Math.min(h.count,Math.min(g.start+g.count,l.start+l.count));for(let y=_,E=M;y<E;y+=3){let v=y,I=y+1,U=y+2;s=ro(this,p,t,n,c,f,u,v,I,U),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,l.start),x=Math.min(h.count,l.start+l.count);for(let g=m,p=x;g<p;g+=3){let _=g,M=g+1,y=g+2;s=ro(this,o,t,n,c,f,u,_,M,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Cf(i,t,e,n,s,r,o,a){let h;if(t.side===Ne?h=n.intersectTriangle(o,r,s,!0,a):h=n.intersectTriangle(s,r,o,t.side===Kn,a),h===null)return null;so.copy(a),so.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(so);return c<e.near||c>e.far?null:{distance:c,point:so.clone(),object:i}}function ro(i,t,e,n,s,r,o,a,h,c){i.getVertexPosition(a,to),i.getVertexPosition(h,eo),i.getVertexPosition(c,no);let f=Cf(i,t,e,n,to,eo,no,Hl);if(f){let u=new J;Zn.getBarycoord(Hl,to,eo,no,u),s&&(f.uv=Zn.getInterpolatedAttribute(s,a,h,c,u,new Dt)),r&&(f.uv1=Zn.getInterpolatedAttribute(r,a,h,c,u,new Dt)),o&&(f.normal=Zn.getInterpolatedAttribute(o,a,h,c,u,new J),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let d={a,b:h,c,normal:new J,materialIndex:0};Zn.getNormal(to,eo,no,d.normal),f.face=d,f.barycoord=u}return f}var De=class i extends jt{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let h=[],c=[],f=[],u=[],d=0,l=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(f,3)),this.setAttribute("uv",new zt(u,2));function m(x,g,p,_,M,y,E,v,I,U,b){let T=y/I,F=E/U,q=y/2,Z=E/2,Q=v/2,nt=I+1,D=U+1,H=0,C=0,A=new J;for(let G=0;G<D;G++){let K=G*F-Z;for(let xt=0;xt<nt;xt++){let V=xt*T-q;A[x]=V*_,A[g]=K*M,A[p]=Q,c.push(A.x,A.y,A.z),A[x]=0,A[g]=0,A[p]=v>0?1:-1,f.push(A.x,A.y,A.z),u.push(xt/I),u.push(1-G/U),H+=1}}for(let G=0;G<U;G++)for(let K=0;K<I;K++){let xt=d+K+nt*G,V=d+K+nt*(G+1),z=d+(K+1)+nt*(G+1),W=d+(K+1)+nt*G;h.push(xt,V,W),h.push(V,z,W),C+=6}a.addGroup(l,C,b),l+=C,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Gi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Xe(i){let t={};for(let e=0;e<i.length;e++){let n=Gi(i[e]);for(let s in n)t[s]=n[s]}return t}function Rf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Jc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var Wh={clone:Gi,merge:Xe},If=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends Cn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=If,this.fragmentShader=Pf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gi(t.uniforms),this.uniformsGroups=Rf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},dr=class extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=En,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ui=new J,Gl=new Dt,Wl=new Dt,Le=class extends dr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ys*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(er*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ys*2*Math.atan(Math.tan(er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ui.x,ui.y).multiplyScalar(-t/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-t/ui.z)}getViewSize(t,e){return this.getViewBounds(t,Gl,Wl),e.subVectors(Wl,Gl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(er*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let h=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/h,e-=o.offsetY*n/c,s*=o.width/h,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},hs=-90,us=1,bo=class extends Ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Le(hs,us,t,e);s.layers=this.layers,this.add(s);let r=new Le(hs,us,t,e);r.layers=this.layers,this.add(r);let o=new Le(hs,us,t,e);o.layers=this.layers,this.add(o);let a=new Le(hs,us,t,e);a.layers=this.layers,this.add(a);let h=new Le(hs,us,t,e);h.layers=this.layers,this.add(h);let c=new Le(hs,us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,h]=e;for(let c of e)this.remove(c);if(t===En)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,h,c,f]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),l=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,h),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,f),t.setRenderTarget(u,d,l),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},pr=class extends Je{constructor(t=[],e=Vi,n,s,r,o,a,h,c,f){super(t,e,n,s,r,o,a,h,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},To=class extends Un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new pr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new De(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:Gi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ne,blending:ei});r.uniforms.tEquirect.value=e;let o=new Jt(s,r),a=e.minFilter;return e.minFilter===On&&(e.minFilter=Ve),new bo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},_e=class extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lf={type:"move"},bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,h=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=f.position.distanceTo(u.position),l=.02,m=.005;c.inputState.pinching&&d>l+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=l-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Lf)))}return a!==null&&(a.visible=s!==null),h!==null&&(h.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new _e;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var mr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Vt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Pi=class extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ge,this.environmentIntensity=1,this.environmentRotation=new Ge,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},gr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=yo,this.updateRanges=[],this.version=0,this.uuid=Jn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ze=new J,Ts=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=wn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=wn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=wn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=wn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=wn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ee(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ws=class extends Cn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},fs,Js=new J,ds=new J,ps=new J,ms=new Dt,$s=new Dt,Xh=new ee,oo=new J,Ks=new J,ao=new J,Xl=new Dt,_c=new Dt,ql=new Dt,xr=class extends Ae{constructor(t=new ws){if(super(),this.isSprite=!0,this.type="Sprite",fs===void 0){fs=new jt;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new gr(e,5);fs.setIndex([0,1,2,0,2,3]),fs.setAttribute("position",new Ts(n,3,0,!1)),fs.setAttribute("uv",new Ts(n,2,3,!1))}this.geometry=fs,this.material=t,this.center=new Dt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ds.setFromMatrixScale(this.matrixWorld),Xh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ps.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ds.multiplyScalar(-ps.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;co(oo.set(-.5,-.5,0),ps,o,ds,s,r),co(Ks.set(.5,-.5,0),ps,o,ds,s,r),co(ao.set(.5,.5,0),ps,o,ds,s,r),Xl.set(0,0),_c.set(1,0),ql.set(1,1);let a=t.ray.intersectTriangle(oo,Ks,ao,!1,Js);if(a===null&&(co(Ks.set(-.5,.5,0),ps,o,ds,s,r),_c.set(0,1),a=t.ray.intersectTriangle(oo,ao,Ks,!1,Js),a===null))return;let h=t.ray.origin.distanceTo(Js);h<t.near||h>t.far||e.push({distance:h,point:Js.clone(),uv:Zn.getInterpolation(Js,oo,Ks,ao,Xl,_c,ql,new Dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function co(i,t,e,n,s,r){ms.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?($s.x=r*ms.x-s*ms.y,$s.y=s*ms.x+r*ms.y):$s.copy(ms),i.copy(t),i.x+=$s.x,i.y+=$s.y,i.applyMatrix4(Xh)}var Qn=class extends Je{constructor(t=null,e=1,n=1,s,r,o,a,h,c=Qe,f=Qe,u,d){super(null,o,a,h,c,f,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Es=class extends Ee{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},gs=new ee,Yl=new ee,lo=[],Zl=new He,Df=new ee,js=new Jt,Qs=new Nn,_r=class extends Jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Es(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Df)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new He),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),Zl.copy(t.boundingBox).applyMatrix4(gs),this.boundingBox.union(Zl)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),Qs.copy(t.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(Qs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(js.geometry=this.geometry,js.material=this.material,js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qs.copy(this.boundingSphere),Qs.applyMatrix4(n),t.ray.intersectsSphere(Qs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gs),Yl.multiplyMatrices(n,gs),js.matrixWorld=Yl,js.raycast(t,lo);for(let o=0,a=lo.length;o<a;o++){let h=lo[o];h.instanceId=r,h.object=this,e.push(h)}lo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Es(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qn(new Float32Array(s*this.count),s,this.count,aa,In));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,h=s*t;r[h]=a,r.set(n,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},yc=new J,Uf=new J,Nf=new Yt,Dn=class{constructor(t=new J(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=yc.subVectors(n,e).cross(Uf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(yc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Nf.getNormalMatrix(t),s=this.coplanarPoint(yc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ei=new Nn,Ff=new Dt(.5,.5),ho=new J,As=class{constructor(t=new Dn,e=new Dn,n=new Dn,s=new Dn,r=new Dn,o=new Dn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=En,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],h=r[2],c=r[3],f=r[4],u=r[5],d=r[6],l=r[7],m=r[8],x=r[9],g=r[10],p=r[11],_=r[12],M=r[13],y=r[14],E=r[15];if(s[0].setComponents(c-o,l-f,p-m,E-_).normalize(),s[1].setComponents(c+o,l+f,p+m,E+_).normalize(),s[2].setComponents(c+a,l+u,p+x,E+M).normalize(),s[3].setComponents(c-a,l-u,p-x,E-M).normalize(),n)s[4].setComponents(h,d,g,y).normalize(),s[5].setComponents(c-h,l-d,p-g,E-y).normalize();else if(s[4].setComponents(c-h,l-d,p-g,E-y).normalize(),e===En)s[5].setComponents(c+h,l+d,p+g,E+y).normalize();else if(e===ar)s[5].setComponents(h,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(t){Ei.center.set(0,0,0);let e=Ff.distanceTo(t.center);return Ei.radius=.7071067811865476+e,Ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ho.x=s.normal.x>0?t.max.x:t.min.x,ho.y=s.normal.y>0?t.max.y:t.min.y,ho.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ho)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var be=class extends Je{constructor(t,e,n,s,r,o,a,h,c){super(t,e,n,s,r,o,a,h,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},yr=class extends Je{constructor(t,e,n=xi,s,r,o,a=Qe,h=Qe,c,f=_s,u=1){if(f!==_s&&f!==Ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,h,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ms(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},vr=class extends Je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Fn=class i extends jt{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],h=[],c=new J,f=new Dt;o.push(0,0,0),a.push(0,0,1),h.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let l=n+u/e*s;c.x=t*Math.cos(l),c.y=t*Math.sin(l),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[d]/t+1)/2,f.y=(o[d+1]/t+1)/2,h.push(f.x,f.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new zt(o,3)),this.setAttribute("normal",new zt(a,3)),this.setAttribute("uv",new zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},mn=class i extends jt{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:h};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],u=[],d=[],l=[],m=0,x=[],g=n/2,p=0;_(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(f),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(d,3)),this.setAttribute("uv",new zt(l,2));function _(){let y=new J,E=new J,v=0,I=(e-t)/n;for(let U=0;U<=r;U++){let b=[],T=U/r,F=T*(e-t)+t;for(let q=0;q<=s;q++){let Z=q/s,Q=Z*h+a,nt=Math.sin(Q),D=Math.cos(Q);E.x=F*nt,E.y=-T*n+g,E.z=F*D,u.push(E.x,E.y,E.z),y.set(nt,I,D).normalize(),d.push(y.x,y.y,y.z),l.push(Z,1-T),b.push(m++)}x.push(b)}for(let U=0;U<s;U++)for(let b=0;b<r;b++){let T=x[b][U],F=x[b+1][U],q=x[b+1][U+1],Z=x[b][U+1];(t>0||b!==0)&&(f.push(T,F,Z),v+=3),(e>0||b!==r-1)&&(f.push(F,q,Z),v+=3)}c.addGroup(p,v,0),p+=v}function M(y){let E=m,v=new Dt,I=new J,U=0,b=y===!0?t:e,T=y===!0?1:-1;for(let q=1;q<=s;q++)u.push(0,g*T,0),d.push(0,T,0),l.push(.5,.5),m++;let F=m;for(let q=0;q<=s;q++){let Q=q/s*h+a,nt=Math.cos(Q),D=Math.sin(Q);I.x=b*D,I.y=g*T,I.z=b*nt,u.push(I.x,I.y,I.z),d.push(0,T,0),v.x=nt*.5+.5,v.y=D*.5*T+.5,l.push(v.x,v.y),m++}for(let q=0;q<s;q++){let Z=E+q,Q=F+q;y===!0?f.push(Q,Q+1,Z):f.push(Q+1,Q,Z),U+=3}c.addGroup(p,U,y===!0?1:2),p+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var wo=class i extends jt{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),f(),this.setAttribute("position",new zt(r,3)),this.setAttribute("normal",new zt(r.slice(),3)),this.setAttribute("uv",new zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let M=new J,y=new J,E=new J;for(let v=0;v<e.length;v+=3)l(e[v+0],M),l(e[v+1],y),l(e[v+2],E),h(M,y,E,_)}function h(_,M,y,E){let v=E+1,I=[];for(let U=0;U<=v;U++){I[U]=[];let b=_.clone().lerp(y,U/v),T=M.clone().lerp(y,U/v),F=v-U;for(let q=0;q<=F;q++)q===0&&U===v?I[U][q]=b:I[U][q]=b.clone().lerp(T,q/F)}for(let U=0;U<v;U++)for(let b=0;b<2*(v-U)-1;b++){let T=Math.floor(b/2);b%2===0?(d(I[U][T+1]),d(I[U+1][T]),d(I[U][T])):(d(I[U][T+1]),d(I[U+1][T+1]),d(I[U+1][T]))}}function c(_){let M=new J;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(_),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function f(){let _=new J;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let y=g(_)/2/Math.PI+.5,E=p(_)/Math.PI+.5;o.push(y,1-E)}m(),u()}function u(){for(let _=0;_<o.length;_+=6){let M=o[_+0],y=o[_+2],E=o[_+4],v=Math.max(M,y,E),I=Math.min(M,y,E);v>.9&&I<.1&&(M<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),E<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function l(_,M){let y=_*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function m(){let _=new J,M=new J,y=new J,E=new J,v=new Dt,I=new Dt,U=new Dt;for(let b=0,T=0;b<r.length;b+=9,T+=6){_.set(r[b+0],r[b+1],r[b+2]),M.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),v.set(o[T+0],o[T+1]),I.set(o[T+2],o[T+3]),U.set(o[T+4],o[T+5]),E.copy(_).add(M).add(y).divideScalar(3);let F=g(E);x(v,T+0,_,F),x(I,T+2,M,F),x(U,T+4,y,F)}}function x(_,M,y,E){E<0&&_.x===1&&(o[M]=_.x-1),y.x===0&&y.z===0&&(o[M]=E/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Mr=class i extends wo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,h=r-1,c;for(;a<=h;)if(s=Math.floor(a+(h-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)h=s-1;else{h=s;break}if(s=h,n[s]===o)return s/(r-1);let f=n[s],d=n[s+1]-f,l=(o-f)/d;return(s+l)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),h=e||(o.isVector2?new Dt:new J);return h.copy(a).sub(o).normalize(),h}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new J,s=[],r=[],o=[],a=new J,h=new ee;for(let l=0;l<=t;l++){let m=l/t;s[l]=this.getTangentAt(m,new J)}r[0]=new J,o[0]=new J;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let l=1;l<=t;l++){if(r[l]=r[l-1].clone(),o[l]=o[l-1].clone(),a.crossVectors(s[l-1],s[l]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Kt(s[l-1].dot(s[l]),-1,1));r[l].applyMatrix4(h.makeRotationAxis(a,m))}o[l].crossVectors(s[l],r[l])}if(e===!0){let l=Math.acos(Kt(r[0].dot(r[t]),-1,1));l/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(l=-l);for(let m=1;m<=t;m++)r[m].applyMatrix4(h.makeRotationAxis(s[m],l*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Sr=class extends gn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=h}getPoint(t,e=new Dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,h=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=h-this.aX,l=c-this.aY;h=d*f-l*u+this.aX,c=d*u+l*f+this.aY}return n.set(h,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Eo=class extends Sr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function $c(){let i=0,t=0,e=0,n=0;function s(r,o,a,h){i=r,t=a,e=-3*r+3*o-2*a-h,n=2*r-2*o+a+h}return{initCatmullRom:function(r,o,a,h,c){s(o,a,c*(a-r),c*(h-o))},initNonuniformCatmullRom:function(r,o,a,h,c,f,u){let d=(o-r)/c-(a-r)/(c+f)+(a-o)/f,l=(a-o)/f-(h-o)/(f+u)+(h-a)/u;d*=f,l*=f,s(o,a,d,l)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var uo=new J,vc=new $c,Mc=new $c,Sc=new $c,$e=class extends gn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new J){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),h=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:h===0&&a===r-1&&(a=r-2,h=1);let c,f;this.closed||a>0?c=s[(a-1)%r]:(uo.subVectors(s[0],s[1]).add(s[0]),c=uo);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(uo.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=uo),this.curveType==="centripetal"||this.curveType==="chordal"){let l=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),l),x=Math.pow(u.distanceToSquared(d),l),g=Math.pow(d.distanceToSquared(f),l);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),vc.initNonuniformCatmullRom(c.x,u.x,d.x,f.x,m,x,g),Mc.initNonuniformCatmullRom(c.y,u.y,d.y,f.y,m,x,g),Sc.initNonuniformCatmullRom(c.z,u.z,d.z,f.z,m,x,g)}else this.curveType==="catmullrom"&&(vc.initCatmullRom(c.x,u.x,d.x,f.x,this.tension),Mc.initCatmullRom(c.y,u.y,d.y,f.y,this.tension),Sc.initCatmullRom(c.z,u.z,d.z,f.z,this.tension));return n.set(vc.calc(h),Mc.calc(h),Sc.calc(h)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new J().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Jl(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,h=i*a;return(2*e-2*n+r+o)*h+(-3*e+3*n-2*r-o)*a+r*i+e}function Bf(i,t){let e=1-i;return e*e*t}function Of(i,t){return 2*(1-i)*i*t}function zf(i,t){return i*i*t}function ir(i,t,e,n){return Bf(i,t)+Of(i,e)+zf(i,n)}function kf(i,t){let e=1-i;return e*e*e*t}function Vf(i,t){let e=1-i;return 3*e*e*i*t}function Hf(i,t){return 3*(1-i)*i*i*t}function Gf(i,t){return i*i*i*t}function sr(i,t,e,n,s){return kf(i,t)+Vf(i,e)+Hf(i,n)+Gf(i,s)}var Ao=class extends gn{constructor(t=new Dt,e=new Dt,n=new Dt,s=new Dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Dt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(sr(t,s.x,r.x,o.x,a.x),sr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Co=class extends gn{constructor(t=new J,e=new J,n=new J,s=new J){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new J){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(sr(t,s.x,r.x,o.x,a.x),sr(t,s.y,r.y,o.y,a.y),sr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ro=class extends gn{constructor(t=new Dt,e=new Dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Io=class extends gn{constructor(t=new J,e=new J){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new J){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new J){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Po=class extends gn{constructor(t=new Dt,e=new Dt,n=new Dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Dt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ir(t,s.x,r.x,o.x),ir(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},br=class extends gn{constructor(t=new J,e=new J,n=new J){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new J){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ir(t,s.x,r.x,o.x),ir(t,s.y,r.y,o.y),ir(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lo=class extends gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Dt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,h=s[o===0?o:o-1],c=s[o],f=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Jl(a,h.x,c.x,f.x,u.x),Jl(a,h.y,c.y,f.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Dt().fromArray(s))}return this}},Wf=Object.freeze({__proto__:null,ArcCurve:Eo,CatmullRomCurve3:$e,CubicBezierCurve:Ao,CubicBezierCurve3:Co,EllipseCurve:Sr,LineCurve:Ro,LineCurve3:Io,QuadraticBezierCurve:Po,QuadraticBezierCurve3:br,SplineCurve:Lo});var ti=class i extends jt{constructor(t=[new Dt(0,-.5),new Dt(.5,0),new Dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Kt(s,0,Math.PI*2);let r=[],o=[],a=[],h=[],c=[],f=1/e,u=new J,d=new Dt,l=new J,m=new J,x=new J,g=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,l.x=p*1,l.y=-g,l.z=p*0,x.copy(l),l.normalize(),h.push(l.x,l.y,l.z);break;case t.length-1:h.push(x.x,x.y,x.z);break;default:g=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,l.x=p*1,l.y=-g,l.z=p*0,m.copy(l),l.x+=x.x,l.y+=x.y,l.z+=x.z,l.normalize(),h.push(l.x,l.y,l.z),x.copy(m)}for(let _=0;_<=e;_++){let M=n+_*f*s,y=Math.sin(M),E=Math.cos(M);for(let v=0;v<=t.length-1;v++){u.x=t[v].x*y,u.y=t[v].y,u.z=t[v].x*E,o.push(u.x,u.y,u.z),d.x=_/e,d.y=v/(t.length-1),a.push(d.x,d.y);let I=h[3*v+0]*y,U=h[3*v+1],b=h[3*v+0]*E;c.push(I,U,b)}}for(let _=0;_<e;_++)for(let M=0;M<t.length-1;M++){let y=M+_*t.length,E=y,v=y+t.length,I=y+t.length+1,U=y+1;r.push(E,v,U),r.push(I,U,v)}this.setIndex(r),this.setAttribute("position",new zt(o,3)),this.setAttribute("uv",new zt(a,2)),this.setAttribute("normal",new zt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Ue=class i extends jt{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),h=Math.floor(s),c=a+1,f=h+1,u=t/a,d=e/h,l=[],m=[],x=[],g=[];for(let p=0;p<f;p++){let _=p*d-o;for(let M=0;M<c;M++){let y=M*u-r;m.push(y,-_,0),x.push(0,0,1),g.push(M/a),g.push(1-p/h)}}for(let p=0;p<h;p++)for(let _=0;_<a;_++){let M=_+c*p,y=_+c*(p+1),E=_+1+c*(p+1),v=_+1+c*p;l.push(M,y,v),l.push(y,E,v)}this.setIndex(l),this.setAttribute("position",new zt(m,3)),this.setAttribute("normal",new zt(x,3)),this.setAttribute("uv",new zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var xn=class i extends jt{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let h=Math.min(o+a,Math.PI),c=0,f=[],u=new J,d=new J,l=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let _=[],M=p/n,y=0;p===0&&o===0?y=.5/e:p===n&&h===Math.PI&&(y=-.5/e);for(let E=0;E<=e;E++){let v=E/e;u.x=-t*Math.cos(s+v*r)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(s+v*r)*Math.sin(o+M*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(v+y,1-M),_.push(c++)}f.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let M=f[p][_+1],y=f[p][_],E=f[p+1][_],v=f[p+1][_+1];(p!==0||o>0)&&l.push(M,y,v),(p!==n-1||h<Math.PI)&&l.push(y,E,v)}this.setIndex(l),this.setAttribute("position",new zt(m,3)),this.setAttribute("normal",new zt(x,3)),this.setAttribute("uv",new zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Li=class i extends jt{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],h=[],c=[],f=new J,u=new J,d=new J;for(let l=0;l<=n;l++)for(let m=0;m<=s;m++){let x=m/s*r,g=l/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),f.x=t*Math.cos(x),f.y=t*Math.sin(x),d.subVectors(u,f).normalize(),h.push(d.x,d.y,d.z),c.push(m/s),c.push(l/n)}for(let l=1;l<=n;l++)for(let m=1;m<=s;m++){let x=(s+1)*l+m-1,g=(s+1)*(l-1)+m-1,p=(s+1)*(l-1)+m,_=(s+1)*l+m;o.push(x,g,_),o.push(g,p,_)}this.setIndex(o),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Di=class i extends jt{constructor(t=new br(new J(-1,-1,0),new J(-1,1,0),new J(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new J,h=new J,c=new Dt,f=new J,u=[],d=[],l=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(d,3)),this.setAttribute("uv",new zt(l,2));function x(){for(let M=0;M<e;M++)g(M);g(r===!1?e:0),_(),p()}function g(M){f=t.getPointAt(M/e,f);let y=o.normals[M],E=o.binormals[M];for(let v=0;v<=s;v++){let I=v/s*Math.PI*2,U=Math.sin(I),b=-Math.cos(I);h.x=b*y.x+U*E.x,h.y=b*y.y+U*E.y,h.z=b*y.z+U*E.z,h.normalize(),d.push(h.x,h.y,h.z),a.x=f.x+n*h.x,a.y=f.y+n*h.y,a.z=f.z+n*h.z,u.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=e;M++)for(let y=1;y<=s;y++){let E=(s+1)*(M-1)+(y-1),v=(s+1)*M+(y-1),I=(s+1)*M+y,U=(s+1)*(M-1)+y;m.push(E,v,U),m.push(v,I,U)}}function _(){for(let M=0;M<=e;M++)for(let y=0;y<=s;y++)c.x=M/e,c.y=y/s,l.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Wf[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ui=class extends Cn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lr,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var We=class extends Cn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lr,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.combine=ta,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Do=class extends Cn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ph,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Uo=class extends Cn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Tr=class extends Cn{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Vt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lr,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}};function fo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Xf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ni=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},No=class extends Ni{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wc,endingEnd:wc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],h=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ec:r=t,a=2*e-n;break;case Ac:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Ec:o=t,h=2*n-e;break;case Ac:o=1,h=n+s[1]-s[0];break;default:o=t-1,h=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(h-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=t*a,c=h-a,f=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,l=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,_=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,M=(-1-l)*g+(1.5+l)*x+.5*m,y=l*g-l*x;for(let E=0;E!==a;++E)r[E]=p*o[f+E]+_*o[c+E]+M*o[h+E]+y*o[u+E];return r}},Fo=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=t*a,c=h-a,f=(n-e)/(s-e),u=1-f;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[h+d]*f;return r}},Bo=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},an=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fo(e,this.TimeBufferType),this.values=fo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:fo(t.times,Array),values:fo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new No(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case rr:e=this.InterpolantFactoryMethodDiscrete;break;case _o:e=this.InterpolantFactoryMethodLinear;break;case po:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rr;case this.InterpolantFactoryMethodLinear:return _o;case this.InterpolantFactoryMethodSmooth:return po}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let h=n[a];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,h),t=!1;break}if(o!==null&&o>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,h,o),t=!1;break}o=h}if(s!==void 0&&Xf(s))for(let a=0,h=s.length;a!==h;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===po,r=t.length-1,o=1;for(let a=1;a<r;++a){let h=!1,c=t[a],f=t[a+1];if(c!==f&&(a!==1||c!==t[0]))if(s)h=!0;else{let u=a*n,d=u-n,l=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[d+m]||x!==e[l+m]){h=!0;break}}}if(h){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let l=0;l!==n;++l)e[d+l]=e[u+l]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,h=o*n,c=0;c!==n;++c)e[h+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};an.prototype.ValueTypeName="";an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=_o;var mi=class extends an{constructor(t,e,n){super(t,e,n)}};mi.prototype.ValueTypeName="bool";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=rr;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oo=class extends an{constructor(t,e,n,s){super(t,e,n,s)}};Oo.prototype.ValueTypeName="color";var zo=class extends an{constructor(t,e,n,s){super(t,e,n,s)}};zo.prototype.ValueTypeName="number";var ko=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=(n-e)/(s-e),c=t*a;for(let f=c+a;c!==f;c+=4)An.slerpFlat(r,0,o,c-a,o,c,h);return r}},wr=class extends an{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ko(this.times,this.values,this.getValueSize(),t)}};wr.prototype.ValueTypeName="quaternion";wr.prototype.InterpolantFactoryMethodSmooth=void 0;var gi=class extends an{constructor(t,e,n){super(t,e,n)}};gi.prototype.ValueTypeName="string";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=rr;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Vo=class extends an{constructor(t,e,n,s){super(t,e,n,s)}};Vo.prototype.ValueTypeName="vector";var Ho=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,h,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return h?h(f):f},this.setURLModifier=function(f){return h=f,this},this.addHandler=function(f,u){return c.push(f,u),this},this.removeHandler=function(f){let u=c.indexOf(f);return u!==-1&&c.splice(u,2),this},this.getHandler=function(f){for(let u=0,d=c.length;u<d;u+=2){let l=c[u],m=c[u+1];if(l.global&&(l.lastIndex=0),l.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},qh=new Ho,Go=class{constructor(t){this.manager=t!==void 0?t:qh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Go.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cs=class extends Ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Fi=class extends Cs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},bc=new ee,$l=new J,Kl=new J,Wo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new As,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;$l.setFromMatrixPosition(t.matrixWorld),e.position.copy($l),Kl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Kl),e.updateMatrixWorld(),bc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(bc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var jl=new ee,tr=new J,Tc=new J,Rc=class extends Wo{constructor(){super(new Le(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Dt(4,2),this._viewportCount=6,this._viewports=[new re(2,1,1,1),new re(0,1,1,1),new re(3,1,1,1),new re(1,1,1,1),new re(3,0,1,1),new re(1,0,1,1)],this._cubeDirections=[new J(1,0,0),new J(-1,0,0),new J(0,0,1),new J(0,0,-1),new J(0,1,0),new J(0,-1,0)],this._cubeUps=[new J(0,1,0),new J(0,1,0),new J(0,1,0),new J(0,1,0),new J(0,0,1),new J(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),tr.setFromMatrixPosition(t.matrixWorld),n.position.copy(tr),Tc.copy(n.position),Tc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Tc),n.updateMatrixWorld(),s.makeTranslation(-tr.x,-tr.y,-tr.z),jl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jl,n.coordinateSystem,n.reversedDepth)}},Rs=class extends Cs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Rc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Bi=class extends dr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,h=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ic=class extends Wo{constructor(){super(new Bi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Oi=class extends Cs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new Ic}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Xo=class extends Le{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Kc="\\[\\]\\.:\\/",qf=new RegExp("["+Kc+"]","g"),jc="[^"+Kc+"]",Yf="[^"+Kc.replace("\\.","")+"]",Zf=/((?:WC+[\/:])*)/.source.replace("WC",jc),Jf=/(WCOD+)?/.source.replace("WCOD",Yf),$f=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jc),Kf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jc),jf=new RegExp("^"+Zf+Jf+$f+Kf+"$"),Qf=["material","materials","bones","map"],Pc=class{constructor(t,e,n){let s=n||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(qf,"")}static parseTrackName(t){let e=jf.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Qf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let h=n(a.children);if(h)return h}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=Pc;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yg=new Float32Array(1);var Ql=new ee,zi=class{constructor(t,e,n=0,s=1/0){this.ray=new hr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ss,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ql.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ql),this}intersectObject(t,e=!0,n=[]){return Lc(t,this,n,e),n.sort(th),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Lc(t[s],this,n,e);return n.sort(th),n}};function th(i,t){return i.distance-t.distance}function Lc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Lc(r[o],t,e,!0)}}function Qc(i,t,e,n){let s=td(n);switch(e){case Hc:return i*t;case aa:return i*t/s.components*s.byteLength;case ca:return i*t/s.components*s.byteLength;case Wc:return i*t*2/s.components*s.byteLength;case la:return i*t*2/s.components*s.byteLength;case Gc:return i*t*3/s.components*s.byteLength;case _n:return i*t*4/s.components*s.byteLength;case ha:return i*t*4/s.components*s.byteLength;case Cr:case Rr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ir:case Pr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fa:case pa:return Math.max(i,16)*Math.max(t,8)/4;case ua:case da:return Math.max(i,8)*Math.max(t,8)/2;case ma:case ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ya:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case va:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ma:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Sa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ba:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ta:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case wa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ea:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Aa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ca:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ra:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ia:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Pa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case La:case Da:case Ua:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Na:case Fa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ba:case Oa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function td(i){switch(i){case Rn:case Oc:return{byteLength:1,components:1};case Is:case zc:case Ps:return{byteLength:2,components:1};case ra:case oa:return{byteLength:2,components:4};case xi:case sa:case In:return{byteLength:4,components:1};case kc:case Vc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function gu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function rd(i){let t=new WeakMap;function e(a,h){let c=a.array,f=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(h,d),i.bufferData(h,c,f),a.onUploadCallback();let l;if(c instanceof Float32Array)l=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)l=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?l=i.HALF_FLOAT:l=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)l=i.SHORT;else if(c instanceof Uint32Array)l=i.UNSIGNED_INT;else if(c instanceof Int32Array)l=i.INT;else if(c instanceof Int8Array)l=i.BYTE;else if(c instanceof Uint8Array)l=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)l=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:l,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,h,c){let f=h.array,u=h.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,f);else{u.sort((l,m)=>l.start-m.start);let d=0;for(let l=1;l<u.length;l++){let m=u[d],x=u[l];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let l=0,m=u.length;l<m;l++){let x=u[l];i.bufferSubData(c,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let h=t.get(a);h&&(i.deleteBuffer(h.buffer),t.delete(a))}function o(a,h){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,h));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,h),c.version=a.version}}return{get:s,remove:r,update:o}}var od=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ad=`#ifdef USE_ALPHAHASH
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
#endif`,cd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ld=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ud=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fd=`#ifdef USE_AOMAP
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
#endif`,dd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pd=`#ifdef USE_BATCHING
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
#endif`,md=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_d=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yd=`#ifdef USE_IRIDESCENCE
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
#endif`,vd=`#ifdef USE_BUMPMAP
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
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ed=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ad=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Cd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Rd=`#define PI 3.141592653589793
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
} // validated`,Id=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pd=`vec3 transformedNormal = objectNormal;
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
#endif`,Ld=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ud=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Od=`#ifdef USE_ENVMAP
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
#endif`,zd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kd=`#ifdef USE_ENVMAP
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
#endif`,Vd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hd=`#ifdef USE_ENVMAP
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
#endif`,Gd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yd=`#ifdef USE_GRADIENTMAP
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
}`,Zd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$d=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kd=`uniform bool receiveShadow;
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
#endif`,jd=`#ifdef USE_ENVMAP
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
#endif`,Qd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ep=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ip=`PhysicalMaterial material;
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
#endif`,sp=`struct PhysicalMaterial {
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
}`,rp=`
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
#endif`,op=`#if defined( RE_IndirectDiffuse )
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
#endif`,ap=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,up=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mp=`#if defined( USE_POINTS_UV )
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
#endif`,gp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_p=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mp=`#ifdef USE_MORPHTARGETS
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
#endif`,Sp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ap=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cp=`#ifdef USE_NORMALMAP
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
#endif`,Rp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ip=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Up=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Np=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Op=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wp=`float getShadowMask() {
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
}`,Xp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qp=`#ifdef USE_SKINNING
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
#endif`,Yp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zp=`#ifdef USE_SKINNING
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
#endif`,Jp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$p=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qp=`#ifdef USE_TRANSMISSION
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
#endif`,tm=`#ifdef USE_TRANSMISSION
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
#endif`,em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,om=`uniform sampler2D t2D;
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
}`,am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`#include <common>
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
}`,fm=`#if DEPTH_PACKING == 3200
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
}`,dm=`#define DISTANCE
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
}`,pm=`#define DISTANCE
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
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xm=`uniform float scale;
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
}`,_m=`uniform vec3 diffuse;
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
}`,ym=`#include <common>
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
}`,vm=`uniform vec3 diffuse;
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
}`,Mm=`#define LAMBERT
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
}`,Sm=`#define LAMBERT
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
}`,bm=`#define MATCAP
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
}`,Tm=`#define MATCAP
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
}`,wm=`#define NORMAL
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
}`,Em=`#define NORMAL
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
}`,Am=`#define PHONG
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
}`,Cm=`#define PHONG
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
}`,Rm=`#define STANDARD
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
}`,Im=`#define STANDARD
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
}`,Pm=`#define TOON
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
}`,Lm=`#define TOON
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
}`,Dm=`uniform float size;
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
}`,Um=`uniform vec3 diffuse;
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
}`,Nm=`#include <common>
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
}`,Fm=`uniform vec3 color;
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
}`,Bm=`uniform float rotation;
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
}`,Om=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:od,alphahash_pars_fragment:ad,alphamap_fragment:cd,alphamap_pars_fragment:ld,alphatest_fragment:hd,alphatest_pars_fragment:ud,aomap_fragment:fd,aomap_pars_fragment:dd,batching_pars_vertex:pd,batching_vertex:md,begin_vertex:gd,beginnormal_vertex:xd,bsdfs:_d,iridescence_fragment:yd,bumpmap_pars_fragment:vd,clipping_planes_fragment:Md,clipping_planes_pars_fragment:Sd,clipping_planes_pars_vertex:bd,clipping_planes_vertex:Td,color_fragment:wd,color_pars_fragment:Ed,color_pars_vertex:Ad,color_vertex:Cd,common:Rd,cube_uv_reflection_fragment:Id,defaultnormal_vertex:Pd,displacementmap_pars_vertex:Ld,displacementmap_vertex:Dd,emissivemap_fragment:Ud,emissivemap_pars_fragment:Nd,colorspace_fragment:Fd,colorspace_pars_fragment:Bd,envmap_fragment:Od,envmap_common_pars_fragment:zd,envmap_pars_fragment:kd,envmap_pars_vertex:Vd,envmap_physical_pars_fragment:jd,envmap_vertex:Hd,fog_vertex:Gd,fog_pars_vertex:Wd,fog_fragment:Xd,fog_pars_fragment:qd,gradientmap_pars_fragment:Yd,lightmap_pars_fragment:Zd,lights_lambert_fragment:Jd,lights_lambert_pars_fragment:$d,lights_pars_begin:Kd,lights_toon_fragment:Qd,lights_toon_pars_fragment:tp,lights_phong_fragment:ep,lights_phong_pars_fragment:np,lights_physical_fragment:ip,lights_physical_pars_fragment:sp,lights_fragment_begin:rp,lights_fragment_maps:op,lights_fragment_end:ap,logdepthbuf_fragment:cp,logdepthbuf_pars_fragment:lp,logdepthbuf_pars_vertex:hp,logdepthbuf_vertex:up,map_fragment:fp,map_pars_fragment:dp,map_particle_fragment:pp,map_particle_pars_fragment:mp,metalnessmap_fragment:gp,metalnessmap_pars_fragment:xp,morphinstance_vertex:_p,morphcolor_vertex:yp,morphnormal_vertex:vp,morphtarget_pars_vertex:Mp,morphtarget_vertex:Sp,normal_fragment_begin:bp,normal_fragment_maps:Tp,normal_pars_fragment:wp,normal_pars_vertex:Ep,normal_vertex:Ap,normalmap_pars_fragment:Cp,clearcoat_normal_fragment_begin:Rp,clearcoat_normal_fragment_maps:Ip,clearcoat_pars_fragment:Pp,iridescence_pars_fragment:Lp,opaque_fragment:Dp,packing:Up,premultiplied_alpha_fragment:Np,project_vertex:Fp,dithering_fragment:Bp,dithering_pars_fragment:Op,roughnessmap_fragment:zp,roughnessmap_pars_fragment:kp,shadowmap_pars_fragment:Vp,shadowmap_pars_vertex:Hp,shadowmap_vertex:Gp,shadowmask_pars_fragment:Wp,skinbase_vertex:Xp,skinning_pars_vertex:qp,skinning_vertex:Yp,skinnormal_vertex:Zp,specularmap_fragment:Jp,specularmap_pars_fragment:$p,tonemapping_fragment:Kp,tonemapping_pars_fragment:jp,transmission_fragment:Qp,transmission_pars_fragment:tm,uv_pars_fragment:em,uv_pars_vertex:nm,uv_vertex:im,worldpos_vertex:sm,background_vert:rm,background_frag:om,backgroundCube_vert:am,backgroundCube_frag:cm,cube_vert:lm,cube_frag:hm,depth_vert:um,depth_frag:fm,distanceRGBA_vert:dm,distanceRGBA_frag:pm,equirect_vert:mm,equirect_frag:gm,linedashed_vert:xm,linedashed_frag:_m,meshbasic_vert:ym,meshbasic_frag:vm,meshlambert_vert:Mm,meshlambert_frag:Sm,meshmatcap_vert:bm,meshmatcap_frag:Tm,meshnormal_vert:wm,meshnormal_frag:Em,meshphong_vert:Am,meshphong_frag:Cm,meshphysical_vert:Rm,meshphysical_frag:Im,meshtoon_vert:Pm,meshtoon_frag:Lm,points_vert:Dm,points_frag:Um,shadow_vert:Nm,shadow_frag:Fm,sprite_vert:Bm,sprite_frag:Om},Ut={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},zn={basic:{uniforms:Xe([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Xe([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Vt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Xe([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Xe([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Xe([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Vt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Xe([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Xe([Ut.points,Ut.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Xe([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Xe([Ut.common,Ut.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Xe([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Xe([Ut.sprite,Ut.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:Xe([Ut.common,Ut.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:Xe([Ut.lights,Ut.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};zn.physical={uniforms:Xe([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var za={r:0,b:0,g:0},Wi=new Ge,zm=new ee;function km(i,t,e,n,s,r,o){let a=new Vt(0),h=r===!0?0:1,c,f,u=null,d=0,l=null;function m(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?e:t).get(y)),y}function x(M){let y=!1,E=m(M);E===null?p(a,h):E&&E.isColor&&(p(E,1),y=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(M,y){let E=m(y);E&&(E.isCubeTexture||E.mapping===Er)?(f===void 0&&(f=new Jt(new De(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:Gi(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:Ne,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(v,I,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Wi.copy(y.backgroundRotation),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),f.material.uniforms.envMap.value=E,f.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(zm.makeRotationFromEuler(Wi)),f.material.toneMapped=ne.getTransfer(E.colorSpace)!==ce,(u!==E||d!==E.version||l!==i.toneMapping)&&(f.material.needsUpdate=!0,u=E,d=E.version,l=i.toneMapping),f.layers.enableAll(),M.unshift(f,f.geometry,f.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Jt(new Ue(2,2),new on({name:"BackgroundMaterial",uniforms:Gi(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ne.getTransfer(E.colorSpace)!==ce,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||l!==i.toneMapping)&&(c.material.needsUpdate=!0,u=E,d=E.version,l=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,y){M.getRGB(za,Jc(i)),n.buffers.color.setClear(za.r,za.g,za.b,y,o)}function _(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),h=y,p(a,h)},getClearAlpha:function(){return h},setClearAlpha:function(M){h=M,p(a,h)},render:x,addToRenderList:g,dispose:_}}function Vm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(T,F,q,Z,Q){let nt=!1,D=u(Z,q,F);r!==D&&(r=D,c(r.object)),nt=l(T,Z,q,Q),nt&&m(T,Z,q,Q),Q!==null&&t.update(Q,i.ELEMENT_ARRAY_BUFFER),(nt||o)&&(o=!1,y(T,F,q,Z),Q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer))}function h(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function f(T){return i.deleteVertexArray(T)}function u(T,F,q){let Z=q.wireframe===!0,Q=n[T.id];Q===void 0&&(Q={},n[T.id]=Q);let nt=Q[F.id];nt===void 0&&(nt={},Q[F.id]=nt);let D=nt[Z];return D===void 0&&(D=d(h()),nt[Z]=D),D}function d(T){let F=[],q=[],Z=[];for(let Q=0;Q<e;Q++)F[Q]=0,q[Q]=0,Z[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:q,attributeDivisors:Z,object:T,attributes:{},index:null}}function l(T,F,q,Z){let Q=r.attributes,nt=F.attributes,D=0,H=q.getAttributes();for(let C in H)if(H[C].location>=0){let G=Q[C],K=nt[C];if(K===void 0&&(C==="instanceMatrix"&&T.instanceMatrix&&(K=T.instanceMatrix),C==="instanceColor"&&T.instanceColor&&(K=T.instanceColor)),G===void 0||G.attribute!==K||K&&G.data!==K.data)return!0;D++}return r.attributesNum!==D||r.index!==Z}function m(T,F,q,Z){let Q={},nt=F.attributes,D=0,H=q.getAttributes();for(let C in H)if(H[C].location>=0){let G=nt[C];G===void 0&&(C==="instanceMatrix"&&T.instanceMatrix&&(G=T.instanceMatrix),C==="instanceColor"&&T.instanceColor&&(G=T.instanceColor));let K={};K.attribute=G,G&&G.data&&(K.data=G.data),Q[C]=K,D++}r.attributes=Q,r.attributesNum=D,r.index=Z}function x(){let T=r.newAttributes;for(let F=0,q=T.length;F<q;F++)T[F]=0}function g(T){p(T,0)}function p(T,F){let q=r.newAttributes,Z=r.enabledAttributes,Q=r.attributeDivisors;q[T]=1,Z[T]===0&&(i.enableVertexAttribArray(T),Z[T]=1),Q[T]!==F&&(i.vertexAttribDivisor(T,F),Q[T]=F)}function _(){let T=r.newAttributes,F=r.enabledAttributes;for(let q=0,Z=F.length;q<Z;q++)F[q]!==T[q]&&(i.disableVertexAttribArray(q),F[q]=0)}function M(T,F,q,Z,Q,nt,D){D===!0?i.vertexAttribIPointer(T,F,q,Q,nt):i.vertexAttribPointer(T,F,q,Z,Q,nt)}function y(T,F,q,Z){x();let Q=Z.attributes,nt=q.getAttributes(),D=F.defaultAttributeValues;for(let H in nt){let C=nt[H];if(C.location>=0){let A=Q[H];if(A===void 0&&(H==="instanceMatrix"&&T.instanceMatrix&&(A=T.instanceMatrix),H==="instanceColor"&&T.instanceColor&&(A=T.instanceColor)),A!==void 0){let G=A.normalized,K=A.itemSize,xt=t.get(A);if(xt===void 0)continue;let V=xt.buffer,z=xt.type,W=xt.bytesPerElement,B=z===i.INT||z===i.UNSIGNED_INT||A.gpuType===sa;if(A.isInterleavedBufferAttribute){let N=A.data,k=N.stride,st=A.offset;if(N.isInstancedInterleavedBuffer){for(let dt=0;dt<C.locationSize;dt++)p(C.location+dt,N.meshPerAttribute);T.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let dt=0;dt<C.locationSize;dt++)g(C.location+dt);i.bindBuffer(i.ARRAY_BUFFER,V);for(let dt=0;dt<C.locationSize;dt++)M(C.location+dt,K/C.locationSize,z,G,k*W,(st+K/C.locationSize*dt)*W,B)}else{if(A.isInstancedBufferAttribute){for(let N=0;N<C.locationSize;N++)p(C.location+N,A.meshPerAttribute);T.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=A.meshPerAttribute*A.count)}else for(let N=0;N<C.locationSize;N++)g(C.location+N);i.bindBuffer(i.ARRAY_BUFFER,V);for(let N=0;N<C.locationSize;N++)M(C.location+N,K/C.locationSize,z,G,K*W,K/C.locationSize*N*W,B)}}else if(D!==void 0){let G=D[H];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(C.location,G);break;case 3:i.vertexAttrib3fv(C.location,G);break;case 4:i.vertexAttrib4fv(C.location,G);break;default:i.vertexAttrib1fv(C.location,G)}}}}_()}function E(){U();for(let T in n){let F=n[T];for(let q in F){let Z=F[q];for(let Q in Z)f(Z[Q].object),delete Z[Q];delete F[q]}delete n[T]}}function v(T){if(n[T.id]===void 0)return;let F=n[T.id];for(let q in F){let Z=F[q];for(let Q in Z)f(Z[Q].object),delete Z[Q];delete F[q]}delete n[T.id]}function I(T){for(let F in n){let q=n[F];if(q[T.id]===void 0)continue;let Z=q[T.id];for(let Q in Z)f(Z[Q].object),delete Z[Q];delete q[T.id]}}function U(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:v,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function Hm(i,t,e){let n;function s(c){n=c}function r(c,f){i.drawArrays(n,c,f),e.update(f,n,1)}function o(c,f,u){u!==0&&(i.drawArraysInstanced(n,c,f,u),e.update(f,n,u))}function a(c,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,f,0,u);let l=0;for(let m=0;m<u;m++)l+=f[m];e.update(l,n,1)}function h(c,f,u,d){if(u===0)return;let l=t.get("WEBGL_multi_draw");if(l===null)for(let m=0;m<c.length;m++)o(c[m],f[m],d[m]);else{l.multiDrawArraysInstancedWEBGL(n,c,0,f,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=f[x]*d[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=h}function Gm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==_n&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let U=I===Ps&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Rn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==In&&!U)}function h(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=h(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),l=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,v=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:l,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:E,maxSamples:v}}function Wm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Dn,a=new Yt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let l=u.length!==0||d||n!==0||s;return s=d,n=u.length,l},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=f(u,d,0)},this.setState=function(u,d,l){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?f(null):c();else{let _=r?0:n,M=_*4,y=p.clippingState||null;h.value=y,y=f(m,d,M,l);for(let E=0;E!==M;++E)y[E]=e[E];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){h.value!==e&&(h.value=e,h.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(u,d,l,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=h.value,m!==!0||g===null){let p=l+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,y=l;M!==x;++M,y+=4)o.copy(u[M]).applyMatrix4(_,a),o.normal.toArray(g,y),g[y+3]=o.constant}h.value=g,h.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Xm(i){let t=new WeakMap;function e(o,a){return a===ea?o.mapping=Vi:a===na&&(o.mapping=Hi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ea||a===na)if(t.has(o)){let h=t.get(o).texture;return e(h,o.mapping)}else{let h=o.image;if(h&&h.height>0){let c=new To(h.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let h=t.get(a);h!==void 0&&(t.delete(a),h.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ns=4,Yh=[.125,.215,.35,.446,.526,.582],Yi=20,tl=new Bi,Zh=new Vt,el=null,nl=0,il=0,sl=!1,qi=(1+Math.sqrt(5))/2,Us=1/qi,Jh=[new J(-qi,Us,0),new J(qi,Us,0),new J(-Us,0,qi),new J(Us,0,qi),new J(0,qi,-Us),new J(0,qi,Us),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)],qm=new J,Ha=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=qm}=r;el=this._renderer.getRenderTarget(),nl=this._renderer.getActiveCubeFace(),il=this._renderer.getActiveMipmapLevel(),sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(t,n,s,h,a),e>0&&this._blur(h,0,0,e),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(el,nl,il),this._renderer.xr.enabled=sl,t.scissorTest=!1,ka(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Vi||t.mapping===Hi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),el=this._renderer.getRenderTarget(),nl=this._renderer.getActiveCubeFace(),il=this._renderer.getActiveMipmapLevel(),sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ve,minFilter:Ve,generateMipmaps:!1,type:Ps,format:_n,colorSpace:Ii,depthBuffer:!1},s=$h(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$h(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ym(r)),this._blurMaterial=Zm(r,t,e)}return s}_compileMaterial(t){let e=new Jt(this._lodPlanes[0],t);this._renderer.compile(e,tl)}_sceneToCubeUV(t,e,n,s,r){let h=new Le(90,1,e,n),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,l=u.toneMapping;u.getClearColor(Zh),u.toneMapping=ni,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new ye({name:"PMREM.Background",side:Ne,depthWrite:!1,depthTest:!1}),g=new Jt(new De,x),p=!1,_=t.background;_?_.isColor&&(x.color.copy(_),t.background=null,p=!0):(x.color.copy(Zh),p=!0);for(let M=0;M<6;M++){let y=M%3;y===0?(h.up.set(0,c[M],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+f[M],r.y,r.z)):y===1?(h.up.set(0,0,c[M]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+f[M],r.z)):(h.up.set(0,c[M],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+f[M]));let E=this._cubeSize;ka(s,y*E,M>2?E:0,E,E),u.setRenderTarget(s),p&&u.render(g,h),u.render(t,h)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=l,u.autoClear=d,t.background=_}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Vi||t.mapping===Hi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Jt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let h=this._cubeSize;ka(e,0,0,3*h,2*h),n.setRenderTarget(e),n.render(o,tl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Jh[(s-r-1)%Jh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let h=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,u=new Jt(this._lodPlanes[s],c),d=c.uniforms,l=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*l):2*Math.PI/(2*Yi-1),x=r/m,g=isFinite(r)?1+Math.floor(f*x):Yi;g>Yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Yi}`);let p=[],_=0;for(let I=0;I<Yi;++I){let U=I/x,b=Math.exp(-U*U/2);p.push(b),I===0?_+=b:I<g&&(_+=2*b)}for(let I=0;I<p.length;I++)p[I]=p[I]/_;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:M}=this;d.dTheta.value=m,d.mipInt.value=M-n;let y=this._sizeLods[s],E=3*y*(s>M-Ns?s-M+Ns:0),v=4*(this._cubeSize-y);ka(e,E,v,3*y,2*y),h.setRenderTarget(e),h.render(u,tl)}};function Ym(i){let t=[],e=[],n=[],s=i,r=i-Ns+1+Yh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let h=1/a;o>i-Ns?h=Yh[o-i+Ns-1]:o===0&&(h=0),n.push(h);let c=1/(a-2),f=-c,u=1+c,d=[f,f,u,f,u,u,f,f,u,u,f,u],l=6,m=6,x=3,g=2,p=1,_=new Float32Array(x*m*l),M=new Float32Array(g*m*l),y=new Float32Array(p*m*l);for(let v=0;v<l;v++){let I=v%3*2/3-1,U=v>2?0:-1,b=[I,U,0,I+2/3,U,0,I+2/3,U+1,0,I,U,0,I+2/3,U+1,0,I,U+1,0];_.set(b,x*m*v),M.set(d,g*m*v);let T=[v,v,v,v,v,v];y.set(T,p*m*v)}let E=new jt;E.setAttribute("position",new Ee(_,x)),E.setAttribute("uv",new Ee(M,g)),E.setAttribute("faceIndex",new Ee(y,p)),t.push(E),s>Ns&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function $h(i,t,e){let n=new Un(i,t,e);return n.texture.mapping=Er,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ka(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Zm(i,t,e){let n=new Float32Array(Yi),s=new J(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:Yi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:pl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Kh(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pl(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function jh(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function pl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Jm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let h=a.mapping,c=h===ea||h===na,f=h===Vi||h===Hi;if(c||f){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Ha(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let l=a.image;return c&&l&&l.height>0||f&&l&&s(l)?(e===null&&(e=new Ha(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let h=0,c=6;for(let f=0;f<c;f++)a[f]!==void 0&&h++;return h===c}function r(a){let h=a.target;h.removeEventListener("dispose",r);let c=t.get(h);c!==void 0&&(t.delete(h),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function $m(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&vs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Km(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let l=r.get(d);l&&(t.remove(l),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function h(u){let d=u.attributes;for(let l in d)t.update(d[l],i.ARRAY_BUFFER)}function c(u){let d=[],l=u.index,m=u.attributes.position,x=0;if(l!==null){let _=l.array;x=l.version;for(let M=0,y=_.length;M<y;M+=3){let E=_[M+0],v=_[M+1],I=_[M+2];d.push(E,v,v,I,I,E)}}else if(m!==void 0){let _=m.array;x=m.version;for(let M=0,y=_.length/3-1;M<y;M+=3){let E=M+0,v=M+1,I=M+2;d.push(E,v,v,I,I,E)}}else return;let g=new(Zc(d)?fr:ur)(d,1);g.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function f(u){let d=r.get(u);if(d){let l=u.index;l!==null&&d.version<l.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:h,getWireframeAttribute:f}}function jm(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function h(d,l){i.drawElements(n,l,r,d*o),e.update(l,n,1)}function c(d,l,m){m!==0&&(i.drawElementsInstanced(n,l,r,d*o,m),e.update(l,n,m))}function f(d,l,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=l[p];e.update(g,n,1)}function u(d,l,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,l[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,l,0,r,d,0,x,0,m);let p=0;for(let _=0;_<m;_++)p+=l[_]*x[_];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=h,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function Qm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function t0(i,t,e){let n=new WeakMap,s=new re;function r(o,a,h){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0,d=n.get(a);if(d===void 0||d.count!==u){let b=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let l=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;l===!0&&(M=1),m===!0&&(M=2),x===!0&&(M=3);let y=a.attributes.position.count*M,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let v=new Float32Array(y*E*4*u),I=new lr(v,y,E,u);I.type=In,I.needsUpdate=!0;let U=M*4;for(let T=0;T<u;T++){let F=g[T],q=p[T],Z=_[T],Q=y*E*4*T;for(let nt=0;nt<F.count;nt++){let D=nt*U;l===!0&&(s.fromBufferAttribute(F,nt),v[Q+D+0]=s.x,v[Q+D+1]=s.y,v[Q+D+2]=s.z,v[Q+D+3]=0),m===!0&&(s.fromBufferAttribute(q,nt),v[Q+D+4]=s.x,v[Q+D+5]=s.y,v[Q+D+6]=s.z,v[Q+D+7]=0),x===!0&&(s.fromBufferAttribute(Z,nt),v[Q+D+8]=s.x,v[Q+D+9]=s.y,v[Q+D+10]=s.z,v[Q+D+11]=Z.itemSize===4?s.w:1)}}d={count:u,texture:I,size:new Dt(y,E)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let l=0;for(let x=0;x<c.length;x++)l+=c[x];let m=a.morphTargetsRelative?1:1-l;h.getUniforms().setValue(i,"morphTargetBaseInfluence",m),h.getUniforms().setValue(i,"morphTargetInfluences",c)}h.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),h.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function e0(i,t,e,n){let s=new WeakMap;function r(h){let c=n.render.frame,f=h.geometry,u=t.get(h,f);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",a)===!1&&h.addEventListener("dispose",a),s.get(h)!==c&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),s.set(h,c))),h.isSkinnedMesh){let d=h.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(h){let c=h.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var xu=new Je,Qh=new yr(1,1),_u=new lr,yu=new So,vu=new pr,tu=[],eu=[],nu=new Float32Array(16),iu=new Float32Array(9),su=new Float32Array(4);function Os(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=tu[s];if(r===void 0&&(r=new Float32Array(s),tu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ce(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Re(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ga(i,t){let e=eu[t];e===void 0&&(e=new Int32Array(t),eu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function n0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function i0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2fv(this.addr,t),Re(e,t)}}function s0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;i.uniform3fv(this.addr,t),Re(e,t)}}function r0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4fv(this.addr,t),Re(e,t)}}function o0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;su.set(n),i.uniformMatrix2fv(this.addr,!1,su),Re(e,n)}}function a0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;iu.set(n),i.uniformMatrix3fv(this.addr,!1,iu),Re(e,n)}}function c0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;nu.set(n),i.uniformMatrix4fv(this.addr,!1,nu),Re(e,n)}}function l0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function h0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2iv(this.addr,t),Re(e,t)}}function u0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3iv(this.addr,t),Re(e,t)}}function f0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4iv(this.addr,t),Re(e,t)}}function d0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function p0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2uiv(this.addr,t),Re(e,t)}}function m0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3uiv(this.addr,t),Re(e,t)}}function g0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4uiv(this.addr,t),Re(e,t)}}function x0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Qh.compareFunction=Xc,r=Qh):r=xu,e.setTexture2D(t||r,s)}function _0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||yu,s)}function y0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||vu,s)}function v0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||_u,s)}function M0(i){switch(i){case 5126:return n0;case 35664:return i0;case 35665:return s0;case 35666:return r0;case 35674:return o0;case 35675:return a0;case 35676:return c0;case 5124:case 35670:return l0;case 35667:case 35671:return h0;case 35668:case 35672:return u0;case 35669:case 35673:return f0;case 5125:return d0;case 36294:return p0;case 36295:return m0;case 36296:return g0;case 35678:case 36198:case 36298:case 36306:case 35682:return x0;case 35679:case 36299:case 36307:return _0;case 35680:case 36300:case 36308:case 36293:return y0;case 36289:case 36303:case 36311:case 36292:return v0}}function S0(i,t){i.uniform1fv(this.addr,t)}function b0(i,t){let e=Os(t,this.size,2);i.uniform2fv(this.addr,e)}function T0(i,t){let e=Os(t,this.size,3);i.uniform3fv(this.addr,e)}function w0(i,t){let e=Os(t,this.size,4);i.uniform4fv(this.addr,e)}function E0(i,t){let e=Os(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function A0(i,t){let e=Os(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function C0(i,t){let e=Os(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function R0(i,t){i.uniform1iv(this.addr,t)}function I0(i,t){i.uniform2iv(this.addr,t)}function P0(i,t){i.uniform3iv(this.addr,t)}function L0(i,t){i.uniform4iv(this.addr,t)}function D0(i,t){i.uniform1uiv(this.addr,t)}function U0(i,t){i.uniform2uiv(this.addr,t)}function N0(i,t){i.uniform3uiv(this.addr,t)}function F0(i,t){i.uniform4uiv(this.addr,t)}function B0(i,t,e){let n=this.cache,s=t.length,r=Ga(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||xu,r[o])}function O0(i,t,e){let n=this.cache,s=t.length,r=Ga(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||yu,r[o])}function z0(i,t,e){let n=this.cache,s=t.length,r=Ga(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||vu,r[o])}function k0(i,t,e){let n=this.cache,s=t.length,r=Ga(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||_u,r[o])}function V0(i){switch(i){case 5126:return S0;case 35664:return b0;case 35665:return T0;case 35666:return w0;case 35674:return E0;case 35675:return A0;case 35676:return C0;case 5124:case 35670:return R0;case 35667:case 35671:return I0;case 35668:case 35672:return P0;case 35669:case 35673:return L0;case 5125:return D0;case 36294:return U0;case 36295:return N0;case 36296:return F0;case 35678:case 36198:case 36298:case 36306:case 35682:return B0;case 35679:case 36299:case 36307:return O0;case 35680:case 36300:case 36308:case 36293:return z0;case 36289:case 36303:case 36311:case 36292:return k0}}var ol=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=M0(e.type)}},al=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=V0(e.type)}},cl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},rl=/(\w+)(\])?(\[|\.)?/g;function ru(i,t){i.seq.push(t),i.map[t.id]=t}function H0(i,t,e){let n=i.name,s=n.length;for(rl.lastIndex=0;;){let r=rl.exec(n),o=rl.lastIndex,a=r[1],h=r[2]==="]",c=r[3];if(h&&(a=a|0),c===void 0||c==="["&&o+2===s){ru(e,c===void 0?new ol(a,i,t):new al(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new cl(a),ru(e,u)),e=u}}}var Fs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);H0(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],h=n[a.id];h.needsUpdate!==!1&&a.setValue(t,h.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function ou(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var G0=37297,W0=0;function X0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var au=new Yt;function q0(i){ne._getMatrix(au,ne.workingColorSpace,i);let t=`mat3( ${au.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case or:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function cu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+X0(i.getShaderSource(t),a)}else return r}function Y0(i,t){let e=q0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Z0(i,t){let e;switch(t){case bh:e="Linear";break;case Th:e="Reinhard";break;case wh:e="Cineon";break;case Eh:e="ACESFilmic";break;case Ch:e="AgX";break;case Rh:e="Neutral";break;case Ah:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Va=new J;function J0(){ne.getLuminanceCoefficients(Va);let i=Va.x.toFixed(4),t=Va.y.toFixed(4),e=Va.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dr).join(`
`)}function K0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function j0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Dr(i){return i!==""}function lu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function hu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Q0=/^[ \t]*#include +<([\w\d./]+)>/gm;function ll(i){return i.replace(Q0,eg)}var tg=new Map;function eg(i,t){let e=$t[t];if(e===void 0){let n=tg.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ll(e)}var ng=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uu(i){return i.replace(ng,ig)}function ig(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fu(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function sg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Uc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===qo?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Bn&&(t="SHADOWMAP_TYPE_VSM"),t}function rg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Vi:case Hi:t="ENVMAP_TYPE_CUBE";break;case Er:t="ENVMAP_TYPE_CUBE_UV";break}return t}function og(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Hi&&(t="ENVMAP_MODE_REFRACTION"),t}function ag(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ta:t="ENVMAP_BLENDING_MULTIPLY";break;case Mh:t="ENVMAP_BLENDING_MIX";break;case Sh:t="ENVMAP_BLENDING_ADD";break}return t}function cg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function lg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,h=sg(e),c=rg(e),f=og(e),u=ag(e),d=cg(e),l=$0(e),m=K0(r),x=s.createProgram(),g,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Dr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Dr).join(`
`),p.length>0&&(p+=`
`)):(g=[fu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dr).join(`
`),p=[fu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ni?"#define TONE_MAPPING":"",e.toneMapping!==ni?$t.tonemapping_pars_fragment:"",e.toneMapping!==ni?Z0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,Y0("linearToOutputTexel",e.outputColorSpace),J0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Dr).join(`
`)),o=ll(o),o=lu(o,e),o=hu(o,e),a=ll(a),a=lu(a,e),a=hu(a,e),o=uu(o),a=uu(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[l,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=_+g+o,y=_+p+a,E=ou(s,s.VERTEX_SHADER,M),v=ou(s,s.FRAGMENT_SHADER,y);s.attachShader(x,E),s.attachShader(x,v),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(F){if(i.debug.checkShaderErrors){let q=s.getProgramInfoLog(x)||"",Z=s.getShaderInfoLog(E)||"",Q=s.getShaderInfoLog(v)||"",nt=q.trim(),D=Z.trim(),H=Q.trim(),C=!0,A=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(C=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,E,v);else{let G=cu(s,E,"vertex"),K=cu(s,v,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+nt+`
`+G+`
`+K)}else nt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",nt):(D===""||H==="")&&(A=!1);A&&(F.diagnostics={runnable:C,programLog:nt,vertexShader:{log:D,prefix:g},fragmentShader:{log:H,prefix:p}})}s.deleteShader(E),s.deleteShader(v),U=new Fs(s,x),b=j0(s,x)}let U;this.getUniforms=function(){return U===void 0&&I(this),U};let b;this.getAttributes=function(){return b===void 0&&I(this),b};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(x,G0)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=W0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=v,this}var hg=0,hl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ul(t),e.set(t,n)),n}},ul=class{constructor(t){this.id=hg++,this.code=t,this.usedTimes=0}};function ug(i,t,e,n,s,r,o){let a=new Ss,h=new hl,c=new Set,f=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,l=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,T,F,q,Z){let Q=q.fog,nt=Z.geometry,D=b.isMeshStandardMaterial?q.environment:null,H=(b.isMeshStandardMaterial?e:t).get(b.envMap||D),C=H&&H.mapping===Er?H.image.height:null,A=m[b.type];b.precision!==null&&(l=s.getMaxPrecision(b.precision),l!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",l,"instead."));let G=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,K=G!==void 0?G.length:0,xt=0;nt.morphAttributes.position!==void 0&&(xt=1),nt.morphAttributes.normal!==void 0&&(xt=2),nt.morphAttributes.color!==void 0&&(xt=3);let V,z,W,B;if(A){let oe=zn[A];V=oe.vertexShader,z=oe.fragmentShader}else V=b.vertexShader,z=b.fragmentShader,h.update(b),W=h.getVertexShaderID(b),B=h.getFragmentShaderID(b);let N=i.getRenderTarget(),k=i.state.buffers.depth.getReversed(),st=Z.isInstancedMesh===!0,dt=Z.isBatchedMesh===!0,wt=!!b.map,it=!!b.matcap,R=!!H,ot=!!b.aoMap,ft=!!b.lightMap,pt=!!b.bumpMap,ht=!!b.normalMap,ct=!!b.displacementMap,tt=!!b.emissiveMap,Mt=!!b.metalnessMap,Ct=!!b.roughnessMap,bt=b.anisotropy>0,P=b.clearcoat>0,S=b.dispersion>0,at=b.iridescence>0,mt=b.sheen>0,Y=b.transmission>0,w=bt&&!!b.anisotropyMap,O=P&&!!b.clearcoatMap,X=P&&!!b.clearcoatNormalMap,$=P&&!!b.clearcoatRoughnessMap,rt=at&&!!b.iridescenceMap,et=at&&!!b.iridescenceThicknessMap,gt=mt&&!!b.sheenColorMap,Et=mt&&!!b.sheenRoughnessMap,St=!!b.specularMap,vt=!!b.specularColorMap,Lt=!!b.specularIntensityMap,j=Y&&!!b.transmissionMap,At=Y&&!!b.thicknessMap,It=!!b.gradientMap,Ft=!!b.alphaMap,Rt=b.alphaTest>0,Tt=!!b.alphaHash,Ot=!!b.extensions,qt=ni;b.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(qt=i.toneMapping);let fe={shaderID:A,shaderType:b.type,shaderName:b.name,vertexShader:V,fragmentShader:z,defines:b.defines,customVertexShaderID:W,customFragmentShaderID:B,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:l,batching:dt,batchingColor:dt&&Z._colorsTexture!==null,instancing:st,instancingColor:st&&Z.instanceColor!==null,instancingMorph:st&&Z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:N===null?i.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Ii,alphaToCoverage:!!b.alphaToCoverage,map:wt,matcap:it,envMap:R,envMapMode:R&&H.mapping,envMapCubeUVHeight:C,aoMap:ot,lightMap:ft,bumpMap:pt,normalMap:ht,displacementMap:d&&ct,emissiveMap:tt,normalMapObjectSpace:ht&&b.normalMapType===Dh,normalMapTangentSpace:ht&&b.normalMapType===Lr,metalnessMap:Mt,roughnessMap:Ct,anisotropy:bt,anisotropyMap:w,clearcoat:P,clearcoatMap:O,clearcoatNormalMap:X,clearcoatRoughnessMap:$,dispersion:S,iridescence:at,iridescenceMap:rt,iridescenceThicknessMap:et,sheen:mt,sheenColorMap:gt,sheenRoughnessMap:Et,specularMap:St,specularColorMap:vt,specularIntensityMap:Lt,transmission:Y,transmissionMap:j,thicknessMap:At,gradientMap:It,opaque:b.transparent===!1&&b.blending===Ci&&b.alphaToCoverage===!1,alphaMap:Ft,alphaTest:Rt,alphaHash:Tt,combine:b.combine,mapUv:wt&&x(b.map.channel),aoMapUv:ot&&x(b.aoMap.channel),lightMapUv:ft&&x(b.lightMap.channel),bumpMapUv:pt&&x(b.bumpMap.channel),normalMapUv:ht&&x(b.normalMap.channel),displacementMapUv:ct&&x(b.displacementMap.channel),emissiveMapUv:tt&&x(b.emissiveMap.channel),metalnessMapUv:Mt&&x(b.metalnessMap.channel),roughnessMapUv:Ct&&x(b.roughnessMap.channel),anisotropyMapUv:w&&x(b.anisotropyMap.channel),clearcoatMapUv:O&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:X&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:rt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:et&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Et&&x(b.sheenRoughnessMap.channel),specularMapUv:St&&x(b.specularMap.channel),specularColorMapUv:vt&&x(b.specularColorMap.channel),specularIntensityMapUv:Lt&&x(b.specularIntensityMap.channel),transmissionMapUv:j&&x(b.transmissionMap.channel),thicknessMapUv:At&&x(b.thicknessMap.channel),alphaMapUv:Ft&&x(b.alphaMap.channel),vertexTangents:!!nt.attributes.tangent&&(ht||bt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!nt.attributes.uv&&(wt||Ft),fog:!!Q,useFog:b.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:k,skinning:Z.isSkinnedMesh===!0,morphTargets:nt.morphAttributes.position!==void 0,morphNormals:nt.morphAttributes.normal!==void 0,morphColors:nt.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:xt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:qt,decodeVideoTexture:wt&&b.map.isVideoTexture===!0&&ne.getTransfer(b.map.colorSpace)===ce,decodeVideoTextureEmissive:tt&&b.emissiveMap.isVideoTexture===!0&&ne.getTransfer(b.emissiveMap.colorSpace)===ce,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===me,flipSided:b.side===Ne,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ot&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&b.extensions.multiDraw===!0||dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return fe.vertexUv1s=c.has(1),fe.vertexUv2s=c.has(2),fe.vertexUv3s=c.has(3),c.clear(),fe}function p(b){let T=[];if(b.shaderID?T.push(b.shaderID):(T.push(b.customVertexShaderID),T.push(b.customFragmentShaderID)),b.defines!==void 0)for(let F in b.defines)T.push(F),T.push(b.defines[F]);return b.isRawShaderMaterial===!1&&(_(T,b),M(T,b),T.push(i.outputColorSpace)),T.push(b.customProgramCacheKey),T.join()}function _(b,T){b.push(T.precision),b.push(T.outputColorSpace),b.push(T.envMapMode),b.push(T.envMapCubeUVHeight),b.push(T.mapUv),b.push(T.alphaMapUv),b.push(T.lightMapUv),b.push(T.aoMapUv),b.push(T.bumpMapUv),b.push(T.normalMapUv),b.push(T.displacementMapUv),b.push(T.emissiveMapUv),b.push(T.metalnessMapUv),b.push(T.roughnessMapUv),b.push(T.anisotropyMapUv),b.push(T.clearcoatMapUv),b.push(T.clearcoatNormalMapUv),b.push(T.clearcoatRoughnessMapUv),b.push(T.iridescenceMapUv),b.push(T.iridescenceThicknessMapUv),b.push(T.sheenColorMapUv),b.push(T.sheenRoughnessMapUv),b.push(T.specularMapUv),b.push(T.specularColorMapUv),b.push(T.specularIntensityMapUv),b.push(T.transmissionMapUv),b.push(T.thicknessMapUv),b.push(T.combine),b.push(T.fogExp2),b.push(T.sizeAttenuation),b.push(T.morphTargetsCount),b.push(T.morphAttributeCount),b.push(T.numDirLights),b.push(T.numPointLights),b.push(T.numSpotLights),b.push(T.numSpotLightMaps),b.push(T.numHemiLights),b.push(T.numRectAreaLights),b.push(T.numDirLightShadows),b.push(T.numPointLightShadows),b.push(T.numSpotLightShadows),b.push(T.numSpotLightShadowsWithMaps),b.push(T.numLightProbes),b.push(T.shadowMapType),b.push(T.toneMapping),b.push(T.numClippingPlanes),b.push(T.numClipIntersection),b.push(T.depthPacking)}function M(b,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),T.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let T=m[b.type],F;if(T){let q=zn[T];F=Wh.clone(q.uniforms)}else F=b.uniforms;return F}function E(b,T){let F;for(let q=0,Z=f.length;q<Z;q++){let Q=f[q];if(Q.cacheKey===T){F=Q,++F.usedTimes;break}}return F===void 0&&(F=new lg(i,T,b,r),f.push(F)),F}function v(b){if(--b.usedTimes===0){let T=f.indexOf(b);f[T]=f[f.length-1],f.pop(),b.destroy()}}function I(b){h.remove(b)}function U(){h.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:E,releaseProgram:v,releaseShaderCache:I,programs:f,dispose:U}}function fg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,h){i.get(o)[a]=h}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function dg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function du(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function pu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,l,m,x,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:l,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=l,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function a(u,d,l,m,x,g){let p=o(u,d,l,m,x,g);l.transmission>0?n.push(p):l.transparent===!0?s.push(p):e.push(p)}function h(u,d,l,m,x,g){let p=o(u,d,l,m,x,g);l.transmission>0?n.unshift(p):l.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||dg),n.length>1&&n.sort(d||du),s.length>1&&s.sort(d||du)}function f(){for(let u=t,d=i.length;u<d;u++){let l=i[u];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:h,finish:f,sort:c}}function pg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new pu,i.set(n,[o])):s>=r.length?(o=new pu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function mg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new J,color:new Vt};break;case"SpotLight":e={position:new J,direction:new J,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new J,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new J,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new J,halfWidth:new J,halfHeight:new J};break}return i[t.id]=e,e}}}function gg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var xg=0;function _g(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function yg(i){let t=new mg,e=gg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new J);let s=new J,r=new ee,o=new ee;function a(c){let f=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let l=0,m=0,x=0,g=0,p=0,_=0,M=0,y=0,E=0,v=0,I=0;c.sort(_g);for(let b=0,T=c.length;b<T;b++){let F=c[b],q=F.color,Z=F.intensity,Q=F.distance,nt=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)f+=q.r*Z,u+=q.g*Z,d+=q.b*Z;else if(F.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(F.sh.coefficients[D],Z);I++}else if(F.isDirectionalLight){let D=t.get(F);if(D.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let H=F.shadow,C=e.get(F);C.shadowIntensity=H.intensity,C.shadowBias=H.bias,C.shadowNormalBias=H.normalBias,C.shadowRadius=H.radius,C.shadowMapSize=H.mapSize,n.directionalShadow[l]=C,n.directionalShadowMap[l]=nt,n.directionalShadowMatrix[l]=F.shadow.matrix,_++}n.directional[l]=D,l++}else if(F.isSpotLight){let D=t.get(F);D.position.setFromMatrixPosition(F.matrixWorld),D.color.copy(q).multiplyScalar(Z),D.distance=Q,D.coneCos=Math.cos(F.angle),D.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),D.decay=F.decay,n.spot[x]=D;let H=F.shadow;if(F.map&&(n.spotLightMap[E]=F.map,E++,H.updateMatrices(F),F.castShadow&&v++),n.spotLightMatrix[x]=H.matrix,F.castShadow){let C=e.get(F);C.shadowIntensity=H.intensity,C.shadowBias=H.bias,C.shadowNormalBias=H.normalBias,C.shadowRadius=H.radius,C.shadowMapSize=H.mapSize,n.spotShadow[x]=C,n.spotShadowMap[x]=nt,y++}x++}else if(F.isRectAreaLight){let D=t.get(F);D.color.copy(q).multiplyScalar(Z),D.halfWidth.set(F.width*.5,0,0),D.halfHeight.set(0,F.height*.5,0),n.rectArea[g]=D,g++}else if(F.isPointLight){let D=t.get(F);if(D.color.copy(F.color).multiplyScalar(F.intensity),D.distance=F.distance,D.decay=F.decay,F.castShadow){let H=F.shadow,C=e.get(F);C.shadowIntensity=H.intensity,C.shadowBias=H.bias,C.shadowNormalBias=H.normalBias,C.shadowRadius=H.radius,C.shadowMapSize=H.mapSize,C.shadowCameraNear=H.camera.near,C.shadowCameraFar=H.camera.far,n.pointShadow[m]=C,n.pointShadowMap[m]=nt,n.pointShadowMatrix[m]=F.shadow.matrix,M++}n.point[m]=D,m++}else if(F.isHemisphereLight){let D=t.get(F);D.skyColor.copy(F.color).multiplyScalar(Z),D.groundColor.copy(F.groundColor).multiplyScalar(Z),n.hemi[p]=D,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=d;let U=n.hash;(U.directionalLength!==l||U.pointLength!==m||U.spotLength!==x||U.rectAreaLength!==g||U.hemiLength!==p||U.numDirectionalShadows!==_||U.numPointShadows!==M||U.numSpotShadows!==y||U.numSpotMaps!==E||U.numLightProbes!==I)&&(n.directional.length=l,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+E-v,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=v,n.numLightProbes=I,U.directionalLength=l,U.pointLength=m,U.spotLength=x,U.rectAreaLength=g,U.hemiLength=p,U.numDirectionalShadows=_,U.numPointShadows=M,U.numSpotShadows=y,U.numSpotMaps=E,U.numLightProbes=I,n.version=xg++)}function h(c,f){let u=0,d=0,l=0,m=0,x=0,g=f.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let M=c[p];if(M.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(M.isSpotLight){let y=n.spot[l];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),l++}else if(M.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:h,state:n}}function mu(i){let t=new yg(i),e=[],n=[];function s(f){c.camera=f,e.length=0,n.length=0}function r(f){e.push(f)}function o(f){n.push(f)}function a(){t.setup(e)}function h(f){t.setupView(e,f)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:h,pushLight:r,pushShadow:o}}function vg(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new mu(i),t.set(s,[a])):r>=o.length?(a=new mu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Mg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function bg(i,t,e){let n=new As,s=new Dt,r=new Dt,o=new re,a=new Do({depthPacking:Lh}),h=new Uo,c={},f=e.maxTextureSize,u={[Kn]:Ne,[Ne]:Kn,[me]:me},d=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:Mg,fragmentShader:Sg}),l=d.clone();l.defines.HORIZONTAL_PASS=1;let m=new jt;m.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Jt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uc;let p=this.type;this.render=function(v,I,U){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||v.length===0)return;let b=i.getRenderTarget(),T=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),q=i.state;q.setBlending(ei),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let Z=p!==Bn&&this.type===Bn,Q=p===Bn&&this.type!==Bn;for(let nt=0,D=v.length;nt<D;nt++){let H=v[nt],C=H.shadow;if(C===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;s.copy(C.mapSize);let A=C.getFrameExtents();if(s.multiply(A),r.copy(C.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/A.x),s.x=r.x*A.x,C.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/A.y),s.y=r.y*A.y,C.mapSize.y=r.y)),C.map===null||Z===!0||Q===!0){let K=this.type!==Bn?{minFilter:Qe,magFilter:Qe}:{};C.map!==null&&C.map.dispose(),C.map=new Un(s.x,s.y,K),C.map.texture.name=H.name+".shadowMap",C.camera.updateProjectionMatrix()}i.setRenderTarget(C.map),i.clear();let G=C.getViewportCount();for(let K=0;K<G;K++){let xt=C.getViewport(K);o.set(r.x*xt.x,r.y*xt.y,r.x*xt.z,r.y*xt.w),q.viewport(o),C.updateMatrices(H,K),n=C.getFrustum(),y(I,U,C.camera,H,this.type)}C.isPointLightShadow!==!0&&this.type===Bn&&_(C,U),C.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(b,T,F)};function _(v,I){let U=t.update(x);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,l.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,l.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new Un(s.x,s.y)),d.uniforms.shadow_pass.value=v.map.texture,d.uniforms.resolution.value=v.mapSize,d.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(I,null,U,d,x,null),l.uniforms.shadow_pass.value=v.mapPass.texture,l.uniforms.resolution.value=v.mapSize,l.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(I,null,U,l,x,null)}function M(v,I,U,b){let T=null,F=U.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(F!==void 0)T=F;else if(T=U.isPointLight===!0?h:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let q=T.uuid,Z=I.uuid,Q=c[q];Q===void 0&&(Q={},c[q]=Q);let nt=Q[Z];nt===void 0&&(nt=T.clone(),Q[Z]=nt,I.addEventListener("dispose",E)),T=nt}if(T.visible=I.visible,T.wireframe=I.wireframe,b===Bn?T.side=I.shadowSide!==null?I.shadowSide:I.side:T.side=I.shadowSide!==null?I.shadowSide:u[I.side],T.alphaMap=I.alphaMap,T.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,T.map=I.map,T.clipShadows=I.clipShadows,T.clippingPlanes=I.clippingPlanes,T.clipIntersection=I.clipIntersection,T.displacementMap=I.displacementMap,T.displacementScale=I.displacementScale,T.displacementBias=I.displacementBias,T.wireframeLinewidth=I.wireframeLinewidth,T.linewidth=I.linewidth,U.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let q=i.properties.get(T);q.light=U}return T}function y(v,I,U,b,T){if(v.visible===!1)return;if(v.layers.test(I.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&T===Bn)&&(!v.frustumCulled||n.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,v.matrixWorld);let Z=t.update(v),Q=v.material;if(Array.isArray(Q)){let nt=Z.groups;for(let D=0,H=nt.length;D<H;D++){let C=nt[D],A=Q[C.materialIndex];if(A&&A.visible){let G=M(v,A,b,T);v.onBeforeShadow(i,v,I,U,Z,G,C),i.renderBufferDirect(U,null,Z,G,v,C),v.onAfterShadow(i,v,I,U,Z,G,C)}}}else if(Q.visible){let nt=M(v,Q,b,T);v.onBeforeShadow(i,v,I,U,Z,nt,null),i.renderBufferDirect(U,null,Z,nt,v,null),v.onAfterShadow(i,v,I,U,Z,nt,null)}}let q=v.children;for(let Z=0,Q=q.length;Z<Q;Z++)y(q[Z],I,U,b,T)}function E(v){v.target.removeEventListener("dispose",E);for(let U in c){let b=c[U],T=v.target.uuid;T in b&&(b[T].dispose(),delete b[T])}}}var Tg={[Yo]:Zo,[Jo]:jo,[$o]:Qo,[Ri]:Ko,[Zo]:Yo,[jo]:Jo,[Qo]:$o,[Ko]:Ri};function wg(i,t){function e(){let j=!1,At=new re,It=null,Ft=new re(0,0,0,0);return{setMask:function(Rt){It!==Rt&&!j&&(i.colorMask(Rt,Rt,Rt,Rt),It=Rt)},setLocked:function(Rt){j=Rt},setClear:function(Rt,Tt,Ot,qt,fe){fe===!0&&(Rt*=qt,Tt*=qt,Ot*=qt),At.set(Rt,Tt,Ot,qt),Ft.equals(At)===!1&&(i.clearColor(Rt,Tt,Ot,qt),Ft.copy(At))},reset:function(){j=!1,It=null,Ft.set(-1,0,0,0)}}}function n(){let j=!1,At=!1,It=null,Ft=null,Rt=null;return{setReversed:function(Tt){if(At!==Tt){let Ot=t.get("EXT_clip_control");Tt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),At=Tt;let qt=Rt;Rt=null,this.setClear(qt)}},getReversed:function(){return At},setTest:function(Tt){Tt?N(i.DEPTH_TEST):k(i.DEPTH_TEST)},setMask:function(Tt){It!==Tt&&!j&&(i.depthMask(Tt),It=Tt)},setFunc:function(Tt){if(At&&(Tt=Tg[Tt]),Ft!==Tt){switch(Tt){case Yo:i.depthFunc(i.NEVER);break;case Zo:i.depthFunc(i.ALWAYS);break;case Jo:i.depthFunc(i.LESS);break;case Ri:i.depthFunc(i.LEQUAL);break;case $o:i.depthFunc(i.EQUAL);break;case Ko:i.depthFunc(i.GEQUAL);break;case jo:i.depthFunc(i.GREATER);break;case Qo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ft=Tt}},setLocked:function(Tt){j=Tt},setClear:function(Tt){Rt!==Tt&&(At&&(Tt=1-Tt),i.clearDepth(Tt),Rt=Tt)},reset:function(){j=!1,It=null,Ft=null,Rt=null,At=!1}}}function s(){let j=!1,At=null,It=null,Ft=null,Rt=null,Tt=null,Ot=null,qt=null,fe=null;return{setTest:function(oe){j||(oe?N(i.STENCIL_TEST):k(i.STENCIL_TEST))},setMask:function(oe){At!==oe&&!j&&(i.stencilMask(oe),At=oe)},setFunc:function(oe,Hn,Ln){(It!==oe||Ft!==Hn||Rt!==Ln)&&(i.stencilFunc(oe,Hn,Ln),It=oe,Ft=Hn,Rt=Ln)},setOp:function(oe,Hn,Ln){(Tt!==oe||Ot!==Hn||qt!==Ln)&&(i.stencilOp(oe,Hn,Ln),Tt=oe,Ot=Hn,qt=Ln)},setLocked:function(oe){j=oe},setClear:function(oe){fe!==oe&&(i.clearStencil(oe),fe=oe)},reset:function(){j=!1,At=null,It=null,Ft=null,Rt=null,Tt=null,Ot=null,qt=null,fe=null}}}let r=new e,o=new n,a=new s,h=new WeakMap,c=new WeakMap,f={},u={},d=new WeakMap,l=[],m=null,x=!1,g=null,p=null,_=null,M=null,y=null,E=null,v=null,I=new Vt(0,0,0),U=0,b=!1,T=null,F=null,q=null,Z=null,Q=null,nt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,H=0,C=i.getParameter(i.VERSION);C.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(C)[1]),D=H>=1):C.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(C)[1]),D=H>=2);let A=null,G={},K=i.getParameter(i.SCISSOR_BOX),xt=i.getParameter(i.VIEWPORT),V=new re().fromArray(K),z=new re().fromArray(xt);function W(j,At,It,Ft){let Rt=new Uint8Array(4),Tt=i.createTexture();i.bindTexture(j,Tt),i.texParameteri(j,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(j,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<It;Ot++)j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,Ft,0,i.RGBA,i.UNSIGNED_BYTE,Rt):i.texImage2D(At+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Rt);return Tt}let B={};B[i.TEXTURE_2D]=W(i.TEXTURE_2D,i.TEXTURE_2D,1),B[i.TEXTURE_CUBE_MAP]=W(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[i.TEXTURE_2D_ARRAY]=W(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),B[i.TEXTURE_3D]=W(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),N(i.DEPTH_TEST),o.setFunc(Ri),pt(!1),ht(Dc),N(i.CULL_FACE),ot(ei);function N(j){f[j]!==!0&&(i.enable(j),f[j]=!0)}function k(j){f[j]!==!1&&(i.disable(j),f[j]=!1)}function st(j,At){return u[j]!==At?(i.bindFramebuffer(j,At),u[j]=At,j===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=At),j===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=At),!0):!1}function dt(j,At){let It=l,Ft=!1;if(j){It=d.get(At),It===void 0&&(It=[],d.set(At,It));let Rt=j.textures;if(It.length!==Rt.length||It[0]!==i.COLOR_ATTACHMENT0){for(let Tt=0,Ot=Rt.length;Tt<Ot;Tt++)It[Tt]=i.COLOR_ATTACHMENT0+Tt;It.length=Rt.length,Ft=!0}}else It[0]!==i.BACK&&(It[0]=i.BACK,Ft=!0);Ft&&i.drawBuffers(It)}function wt(j){return m!==j?(i.useProgram(j),m=j,!0):!1}let it={[di]:i.FUNC_ADD,[sh]:i.FUNC_SUBTRACT,[rh]:i.FUNC_REVERSE_SUBTRACT};it[oh]=i.MIN,it[ah]=i.MAX;let R={[ch]:i.ZERO,[lh]:i.ONE,[hh]:i.SRC_COLOR,[mo]:i.SRC_ALPHA,[gh]:i.SRC_ALPHA_SATURATE,[ph]:i.DST_COLOR,[fh]:i.DST_ALPHA,[uh]:i.ONE_MINUS_SRC_COLOR,[go]:i.ONE_MINUS_SRC_ALPHA,[mh]:i.ONE_MINUS_DST_COLOR,[dh]:i.ONE_MINUS_DST_ALPHA,[xh]:i.CONSTANT_COLOR,[_h]:i.ONE_MINUS_CONSTANT_COLOR,[yh]:i.CONSTANT_ALPHA,[vh]:i.ONE_MINUS_CONSTANT_ALPHA};function ot(j,At,It,Ft,Rt,Tt,Ot,qt,fe,oe){if(j===ei){x===!0&&(k(i.BLEND),x=!1);return}if(x===!1&&(N(i.BLEND),x=!0),j!==ih){if(j!==g||oe!==b){if((p!==di||y!==di)&&(i.blendEquation(i.FUNC_ADD),p=di,y=di),oe)switch(j){case Ci:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ki:i.blendFunc(i.ONE,i.ONE);break;case Nc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case Ci:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Nc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}_=null,M=null,E=null,v=null,I.set(0,0,0),U=0,g=j,b=oe}return}Rt=Rt||At,Tt=Tt||It,Ot=Ot||Ft,(At!==p||Rt!==y)&&(i.blendEquationSeparate(it[At],it[Rt]),p=At,y=Rt),(It!==_||Ft!==M||Tt!==E||Ot!==v)&&(i.blendFuncSeparate(R[It],R[Ft],R[Tt],R[Ot]),_=It,M=Ft,E=Tt,v=Ot),(qt.equals(I)===!1||fe!==U)&&(i.blendColor(qt.r,qt.g,qt.b,fe),I.copy(qt),U=fe),g=j,b=!1}function ft(j,At){j.side===me?k(i.CULL_FACE):N(i.CULL_FACE);let It=j.side===Ne;At&&(It=!It),pt(It),j.blending===Ci&&j.transparent===!1?ot(ei):ot(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),o.setFunc(j.depthFunc),o.setTest(j.depthTest),o.setMask(j.depthWrite),r.setMask(j.colorWrite);let Ft=j.stencilWrite;a.setTest(Ft),Ft&&(a.setMask(j.stencilWriteMask),a.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),a.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),tt(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?N(i.SAMPLE_ALPHA_TO_COVERAGE):k(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(j){T!==j&&(j?i.frontFace(i.CW):i.frontFace(i.CCW),T=j)}function ht(j){j!==eh?(N(i.CULL_FACE),j!==F&&(j===Dc?i.cullFace(i.BACK):j===nh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):k(i.CULL_FACE),F=j}function ct(j){j!==q&&(D&&i.lineWidth(j),q=j)}function tt(j,At,It){j?(N(i.POLYGON_OFFSET_FILL),(Z!==At||Q!==It)&&(i.polygonOffset(At,It),Z=At,Q=It)):k(i.POLYGON_OFFSET_FILL)}function Mt(j){j?N(i.SCISSOR_TEST):k(i.SCISSOR_TEST)}function Ct(j){j===void 0&&(j=i.TEXTURE0+nt-1),A!==j&&(i.activeTexture(j),A=j)}function bt(j,At,It){It===void 0&&(A===null?It=i.TEXTURE0+nt-1:It=A);let Ft=G[It];Ft===void 0&&(Ft={type:void 0,texture:void 0},G[It]=Ft),(Ft.type!==j||Ft.texture!==At)&&(A!==It&&(i.activeTexture(It),A=It),i.bindTexture(j,At||B[j]),Ft.type=j,Ft.texture=At)}function P(){let j=G[A];j!==void 0&&j.type!==void 0&&(i.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function at(){try{i.compressedTexImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function mt(){try{i.texSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Y(){try{i.texSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function w(){try{i.compressedTexSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function O(){try{i.compressedTexSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function X(){try{i.texStorage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function $(){try{i.texStorage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function rt(){try{i.texImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function et(){try{i.texImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function gt(j){V.equals(j)===!1&&(i.scissor(j.x,j.y,j.z,j.w),V.copy(j))}function Et(j){z.equals(j)===!1&&(i.viewport(j.x,j.y,j.z,j.w),z.copy(j))}function St(j,At){let It=c.get(At);It===void 0&&(It=new WeakMap,c.set(At,It));let Ft=It.get(j);Ft===void 0&&(Ft=i.getUniformBlockIndex(At,j.name),It.set(j,Ft))}function vt(j,At){let Ft=c.get(At).get(j);h.get(At)!==Ft&&(i.uniformBlockBinding(At,Ft,j.__bindingPointIndex),h.set(At,Ft))}function Lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},A=null,G={},u={},d=new WeakMap,l=[],m=null,x=!1,g=null,p=null,_=null,M=null,y=null,E=null,v=null,I=new Vt(0,0,0),U=0,b=!1,T=null,F=null,q=null,Z=null,Q=null,V.set(0,0,i.canvas.width,i.canvas.height),z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:N,disable:k,bindFramebuffer:st,drawBuffers:dt,useProgram:wt,setBlending:ot,setMaterial:ft,setFlipSided:pt,setCullFace:ht,setLineWidth:ct,setPolygonOffset:tt,setScissorTest:Mt,activeTexture:Ct,bindTexture:bt,unbindTexture:P,compressedTexImage2D:S,compressedTexImage3D:at,texImage2D:rt,texImage3D:et,updateUBOMapping:St,uniformBlockBinding:vt,texStorage2D:X,texStorage3D:$,texSubImage2D:mt,texSubImage3D:Y,compressedTexSubImage2D:w,compressedTexSubImage3D:O,scissor:gt,viewport:Et,reset:Lt}}function Eg(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Dt,f=new WeakMap,u,d=new WeakMap,l=!1;try{l=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,S){return l?new OffscreenCanvas(P,S):cr("canvas")}function x(P,S,at){let mt=1,Y=bt(P);if((Y.width>at||Y.height>at)&&(mt=at/Math.max(Y.width,Y.height)),mt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let w=Math.floor(mt*Y.width),O=Math.floor(mt*Y.height);u===void 0&&(u=m(w,O));let X=S?m(w,O):u;return X.width=w,X.height=O,X.getContext("2d").drawImage(P,0,0,w,O),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+w+"x"+O+")."),X}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,S,at,mt,Y=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let w=S;if(S===i.RED&&(at===i.FLOAT&&(w=i.R32F),at===i.HALF_FLOAT&&(w=i.R16F),at===i.UNSIGNED_BYTE&&(w=i.R8)),S===i.RED_INTEGER&&(at===i.UNSIGNED_BYTE&&(w=i.R8UI),at===i.UNSIGNED_SHORT&&(w=i.R16UI),at===i.UNSIGNED_INT&&(w=i.R32UI),at===i.BYTE&&(w=i.R8I),at===i.SHORT&&(w=i.R16I),at===i.INT&&(w=i.R32I)),S===i.RG&&(at===i.FLOAT&&(w=i.RG32F),at===i.HALF_FLOAT&&(w=i.RG16F),at===i.UNSIGNED_BYTE&&(w=i.RG8)),S===i.RG_INTEGER&&(at===i.UNSIGNED_BYTE&&(w=i.RG8UI),at===i.UNSIGNED_SHORT&&(w=i.RG16UI),at===i.UNSIGNED_INT&&(w=i.RG32UI),at===i.BYTE&&(w=i.RG8I),at===i.SHORT&&(w=i.RG16I),at===i.INT&&(w=i.RG32I)),S===i.RGB_INTEGER&&(at===i.UNSIGNED_BYTE&&(w=i.RGB8UI),at===i.UNSIGNED_SHORT&&(w=i.RGB16UI),at===i.UNSIGNED_INT&&(w=i.RGB32UI),at===i.BYTE&&(w=i.RGB8I),at===i.SHORT&&(w=i.RGB16I),at===i.INT&&(w=i.RGB32I)),S===i.RGBA_INTEGER&&(at===i.UNSIGNED_BYTE&&(w=i.RGBA8UI),at===i.UNSIGNED_SHORT&&(w=i.RGBA16UI),at===i.UNSIGNED_INT&&(w=i.RGBA32UI),at===i.BYTE&&(w=i.RGBA8I),at===i.SHORT&&(w=i.RGBA16I),at===i.INT&&(w=i.RGBA32I)),S===i.RGB&&(at===i.UNSIGNED_INT_5_9_9_9_REV&&(w=i.RGB9_E5),at===i.UNSIGNED_INT_10F_11F_11F_REV&&(w=i.R11F_G11F_B10F)),S===i.RGBA){let O=Y?or:ne.getTransfer(mt);at===i.FLOAT&&(w=i.RGBA32F),at===i.HALF_FLOAT&&(w=i.RGBA16F),at===i.UNSIGNED_BYTE&&(w=O===ce?i.SRGB8_ALPHA8:i.RGBA8),at===i.UNSIGNED_SHORT_4_4_4_4&&(w=i.RGBA4),at===i.UNSIGNED_SHORT_5_5_5_1&&(w=i.RGB5_A1)}return(w===i.R16F||w===i.R32F||w===i.RG16F||w===i.RG32F||w===i.RGBA16F||w===i.RGBA32F)&&t.get("EXT_color_buffer_float"),w}function y(P,S){let at;return P?S===null||S===xi||S===Ls?at=i.DEPTH24_STENCIL8:S===In?at=i.DEPTH32F_STENCIL8:S===Is&&(at=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===xi||S===Ls?at=i.DEPTH_COMPONENT24:S===In?at=i.DEPTH_COMPONENT32F:S===Is&&(at=i.DEPTH_COMPONENT16),at}function E(P,S){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==Qe&&P.minFilter!==Ve?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function v(P){let S=P.target;S.removeEventListener("dispose",v),U(S),S.isVideoTexture&&f.delete(S)}function I(P){let S=P.target;S.removeEventListener("dispose",I),T(S)}function U(P){let S=n.get(P);if(S.__webglInit===void 0)return;let at=P.source,mt=d.get(at);if(mt){let Y=mt[S.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&b(P),Object.keys(mt).length===0&&d.delete(at)}n.remove(P)}function b(P){let S=n.get(P);i.deleteTexture(S.__webglTexture);let at=P.source,mt=d.get(at);delete mt[S.__cacheKey],o.memory.textures--}function T(P){let S=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(S.__webglFramebuffer[mt]))for(let Y=0;Y<S.__webglFramebuffer[mt].length;Y++)i.deleteFramebuffer(S.__webglFramebuffer[mt][Y]);else i.deleteFramebuffer(S.__webglFramebuffer[mt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[mt])}else{if(Array.isArray(S.__webglFramebuffer))for(let mt=0;mt<S.__webglFramebuffer.length;mt++)i.deleteFramebuffer(S.__webglFramebuffer[mt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let mt=0;mt<S.__webglColorRenderbuffer.length;mt++)S.__webglColorRenderbuffer[mt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[mt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let at=P.textures;for(let mt=0,Y=at.length;mt<Y;mt++){let w=n.get(at[mt]);w.__webglTexture&&(i.deleteTexture(w.__webglTexture),o.memory.textures--),n.remove(at[mt])}n.remove(P)}let F=0;function q(){F=0}function Z(){let P=F;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),F+=1,P}function Q(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function nt(P,S){let at=n.get(P);if(P.isVideoTexture&&Mt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&at.__version!==P.version){let mt=P.image;if(mt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(at,P,S);return}}else P.isExternalTexture&&(at.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,at.__webglTexture,i.TEXTURE0+S)}function D(P,S){let at=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&at.__version!==P.version){B(at,P,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,at.__webglTexture,i.TEXTURE0+S)}function H(P,S){let at=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&at.__version!==P.version){B(at,P,S);return}e.bindTexture(i.TEXTURE_3D,at.__webglTexture,i.TEXTURE0+S)}function C(P,S){let at=n.get(P);if(P.version>0&&at.__version!==P.version){N(at,P,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture,i.TEXTURE0+S)}let A={[pi]:i.REPEAT,[fi]:i.CLAMP_TO_EDGE,[xo]:i.MIRRORED_REPEAT},G={[Qe]:i.NEAREST,[Ih]:i.NEAREST_MIPMAP_NEAREST,[Ar]:i.NEAREST_MIPMAP_LINEAR,[Ve]:i.LINEAR,[ia]:i.LINEAR_MIPMAP_NEAREST,[On]:i.LINEAR_MIPMAP_LINEAR},K={[Uh]:i.NEVER,[kh]:i.ALWAYS,[Nh]:i.LESS,[Xc]:i.LEQUAL,[Fh]:i.EQUAL,[zh]:i.GEQUAL,[Bh]:i.GREATER,[Oh]:i.NOTEQUAL};function xt(P,S){if(S.type===In&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Ve||S.magFilter===ia||S.magFilter===Ar||S.magFilter===On||S.minFilter===Ve||S.minFilter===ia||S.minFilter===Ar||S.minFilter===On)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,A[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,A[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,A[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,G[S.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,G[S.minFilter]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,K[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Qe||S.minFilter!==Ar&&S.minFilter!==On||S.type===In&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function V(P,S){let at=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",v));let mt=S.source,Y=d.get(mt);Y===void 0&&(Y={},d.set(mt,Y));let w=Q(S);if(w!==P.__cacheKey){Y[w]===void 0&&(Y[w]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,at=!0),Y[w].usedTimes++;let O=Y[P.__cacheKey];O!==void 0&&(Y[P.__cacheKey].usedTimes--,O.usedTimes===0&&b(S)),P.__cacheKey=w,P.__webglTexture=Y[w].texture}return at}function z(P,S,at){return Math.floor(Math.floor(P/at)/S)}function W(P,S,at,mt){let w=P.updateRanges;if(w.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,at,mt,S.data);else{w.sort((et,gt)=>et.start-gt.start);let O=0;for(let et=1;et<w.length;et++){let gt=w[O],Et=w[et],St=gt.start+gt.count,vt=z(Et.start,S.width,4),Lt=z(gt.start,S.width,4);Et.start<=St+1&&vt===Lt&&z(Et.start+Et.count-1,S.width,4)===vt?gt.count=Math.max(gt.count,Et.start+Et.count-gt.start):(++O,w[O]=Et)}w.length=O+1;let X=i.getParameter(i.UNPACK_ROW_LENGTH),$=i.getParameter(i.UNPACK_SKIP_PIXELS),rt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let et=0,gt=w.length;et<gt;et++){let Et=w[et],St=Math.floor(Et.start/4),vt=Math.ceil(Et.count/4),Lt=St%S.width,j=Math.floor(St/S.width),At=vt,It=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),i.pixelStorei(i.UNPACK_SKIP_ROWS,j),e.texSubImage2D(i.TEXTURE_2D,0,Lt,j,At,It,at,mt,S.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,X),i.pixelStorei(i.UNPACK_SKIP_PIXELS,$),i.pixelStorei(i.UNPACK_SKIP_ROWS,rt)}}function B(P,S,at){let mt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(mt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(mt=i.TEXTURE_3D);let Y=V(P,S),w=S.source;e.bindTexture(mt,P.__webglTexture,i.TEXTURE0+at);let O=n.get(w);if(w.version!==O.__version||Y===!0){e.activeTexture(i.TEXTURE0+at);let X=ne.getPrimaries(ne.workingColorSpace),$=S.colorSpace===ii?null:ne.getPrimaries(S.colorSpace),rt=S.colorSpace===ii||X===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let et=x(S.image,!1,s.maxTextureSize);et=Ct(S,et);let gt=r.convert(S.format,S.colorSpace),Et=r.convert(S.type),St=M(S.internalFormat,gt,Et,S.colorSpace,S.isVideoTexture);xt(mt,S);let vt,Lt=S.mipmaps,j=S.isVideoTexture!==!0,At=O.__version===void 0||Y===!0,It=w.dataReady,Ft=E(S,et);if(S.isDepthTexture)St=y(S.format===Ds,S.type),At&&(j?e.texStorage2D(i.TEXTURE_2D,1,St,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,St,et.width,et.height,0,gt,Et,null));else if(S.isDataTexture)if(Lt.length>0){j&&At&&e.texStorage2D(i.TEXTURE_2D,Ft,St,Lt[0].width,Lt[0].height);for(let Rt=0,Tt=Lt.length;Rt<Tt;Rt++)vt=Lt[Rt],j?It&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,vt.width,vt.height,gt,Et,vt.data):e.texImage2D(i.TEXTURE_2D,Rt,St,vt.width,vt.height,0,gt,Et,vt.data);S.generateMipmaps=!1}else j?(At&&e.texStorage2D(i.TEXTURE_2D,Ft,St,et.width,et.height),It&&W(S,et,gt,Et)):e.texImage2D(i.TEXTURE_2D,0,St,et.width,et.height,0,gt,Et,et.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){j&&At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,St,Lt[0].width,Lt[0].height,et.depth);for(let Rt=0,Tt=Lt.length;Rt<Tt;Rt++)if(vt=Lt[Rt],S.format!==_n)if(gt!==null)if(j){if(It)if(S.layerUpdates.size>0){let Ot=Qc(vt.width,vt.height,S.format,S.type);for(let qt of S.layerUpdates){let fe=vt.data.subarray(qt*Ot/vt.data.BYTES_PER_ELEMENT,(qt+1)*Ot/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,qt,vt.width,vt.height,1,gt,fe)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,0,vt.width,vt.height,et.depth,gt,vt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Rt,St,vt.width,vt.height,et.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?It&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,0,vt.width,vt.height,et.depth,gt,Et,vt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Rt,St,vt.width,vt.height,et.depth,0,gt,Et,vt.data)}else{j&&At&&e.texStorage2D(i.TEXTURE_2D,Ft,St,Lt[0].width,Lt[0].height);for(let Rt=0,Tt=Lt.length;Rt<Tt;Rt++)vt=Lt[Rt],S.format!==_n?gt!==null?j?It&&e.compressedTexSubImage2D(i.TEXTURE_2D,Rt,0,0,vt.width,vt.height,gt,vt.data):e.compressedTexImage2D(i.TEXTURE_2D,Rt,St,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?It&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,vt.width,vt.height,gt,Et,vt.data):e.texImage2D(i.TEXTURE_2D,Rt,St,vt.width,vt.height,0,gt,Et,vt.data)}else if(S.isDataArrayTexture)if(j){if(At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,St,et.width,et.height,et.depth),It)if(S.layerUpdates.size>0){let Rt=Qc(et.width,et.height,S.format,S.type);for(let Tt of S.layerUpdates){let Ot=et.data.subarray(Tt*Rt/et.data.BYTES_PER_ELEMENT,(Tt+1)*Rt/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Tt,et.width,et.height,1,gt,Et,Ot)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,gt,Et,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,St,et.width,et.height,et.depth,0,gt,Et,et.data);else if(S.isData3DTexture)j?(At&&e.texStorage3D(i.TEXTURE_3D,Ft,St,et.width,et.height,et.depth),It&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,gt,Et,et.data)):e.texImage3D(i.TEXTURE_3D,0,St,et.width,et.height,et.depth,0,gt,Et,et.data);else if(S.isFramebufferTexture){if(At)if(j)e.texStorage2D(i.TEXTURE_2D,Ft,St,et.width,et.height);else{let Rt=et.width,Tt=et.height;for(let Ot=0;Ot<Ft;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,St,Rt,Tt,0,gt,Et,null),Rt>>=1,Tt>>=1}}else if(Lt.length>0){if(j&&At){let Rt=bt(Lt[0]);e.texStorage2D(i.TEXTURE_2D,Ft,St,Rt.width,Rt.height)}for(let Rt=0,Tt=Lt.length;Rt<Tt;Rt++)vt=Lt[Rt],j?It&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,gt,Et,vt):e.texImage2D(i.TEXTURE_2D,Rt,St,gt,Et,vt);S.generateMipmaps=!1}else if(j){if(At){let Rt=bt(et);e.texStorage2D(i.TEXTURE_2D,Ft,St,Rt.width,Rt.height)}It&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,Et,et)}else e.texImage2D(i.TEXTURE_2D,0,St,gt,Et,et);g(S)&&p(mt),O.__version=w.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function N(P,S,at){if(S.image.length!==6)return;let mt=V(P,S),Y=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+at);let w=n.get(Y);if(Y.version!==w.__version||mt===!0){e.activeTexture(i.TEXTURE0+at);let O=ne.getPrimaries(ne.workingColorSpace),X=S.colorSpace===ii?null:ne.getPrimaries(S.colorSpace),$=S.colorSpace===ii||O===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let rt=S.isCompressedTexture||S.image[0].isCompressedTexture,et=S.image[0]&&S.image[0].isDataTexture,gt=[];for(let Tt=0;Tt<6;Tt++)!rt&&!et?gt[Tt]=x(S.image[Tt],!0,s.maxCubemapSize):gt[Tt]=et?S.image[Tt].image:S.image[Tt],gt[Tt]=Ct(S,gt[Tt]);let Et=gt[0],St=r.convert(S.format,S.colorSpace),vt=r.convert(S.type),Lt=M(S.internalFormat,St,vt,S.colorSpace),j=S.isVideoTexture!==!0,At=w.__version===void 0||mt===!0,It=Y.dataReady,Ft=E(S,Et);xt(i.TEXTURE_CUBE_MAP,S);let Rt;if(rt){j&&At&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,Lt,Et.width,Et.height);for(let Tt=0;Tt<6;Tt++){Rt=gt[Tt].mipmaps;for(let Ot=0;Ot<Rt.length;Ot++){let qt=Rt[Ot];S.format!==_n?St!==null?j?It&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ot,0,0,qt.width,qt.height,St,qt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ot,Lt,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ot,0,0,qt.width,qt.height,St,vt,qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ot,Lt,qt.width,qt.height,0,St,vt,qt.data)}}}else{if(Rt=S.mipmaps,j&&At){Rt.length>0&&Ft++;let Tt=bt(gt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,Lt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(et){j?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,gt[Tt].width,gt[Tt].height,St,vt,gt[Tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,Lt,gt[Tt].width,gt[Tt].height,0,St,vt,gt[Tt].data);for(let Ot=0;Ot<Rt.length;Ot++){let fe=Rt[Ot].image[Tt].image;j?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ot+1,0,0,fe.width,fe.height,St,vt,fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ot+1,Lt,fe.width,fe.height,0,St,vt,fe.data)}}else{j?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,St,vt,gt[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,Lt,St,vt,gt[Tt]);for(let Ot=0;Ot<Rt.length;Ot++){let qt=Rt[Ot];j?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ot+1,0,0,St,vt,qt.image[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ot+1,Lt,St,vt,qt.image[Tt])}}}g(S)&&p(i.TEXTURE_CUBE_MAP),w.__version=Y.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function k(P,S,at,mt,Y,w){let O=r.convert(at.format,at.colorSpace),X=r.convert(at.type),$=M(at.internalFormat,O,X,at.colorSpace),rt=n.get(S),et=n.get(at);if(et.__renderTarget=S,!rt.__hasExternalTextures){let gt=Math.max(1,S.width>>w),Et=Math.max(1,S.height>>w);Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?e.texImage3D(Y,w,$,gt,Et,S.depth,0,O,X,null):e.texImage2D(Y,w,$,gt,Et,0,O,X,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),tt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,Y,et.__webglTexture,0,ct(S)):(Y===i.TEXTURE_2D||Y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,mt,Y,et.__webglTexture,w),e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(P,S,at){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){let mt=S.depthTexture,Y=mt&&mt.isDepthTexture?mt.type:null,w=y(S.stencilBuffer,Y),O=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=ct(S);tt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,X,w,S.width,S.height):at?i.renderbufferStorageMultisample(i.RENDERBUFFER,X,w,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,w,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,O,i.RENDERBUFFER,P)}else{let mt=S.textures;for(let Y=0;Y<mt.length;Y++){let w=mt[Y],O=r.convert(w.format,w.colorSpace),X=r.convert(w.type),$=M(w.internalFormat,O,X,w.colorSpace),rt=ct(S);at&&tt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,$,S.width,S.height):tt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,$,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,$,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dt(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let mt=n.get(S.depthTexture);mt.__renderTarget=S,(!mt.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),nt(S.depthTexture,0);let Y=mt.__webglTexture,w=ct(S);if(S.depthTexture.format===_s)tt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Y,0,w):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Y,0);else if(S.depthTexture.format===Ds)tt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Y,0,w):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Y,0);else throw new Error("Unknown depthTexture format")}function wt(P){let S=n.get(P),at=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let mt=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),mt){let Y=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,mt.removeEventListener("dispose",Y)};mt.addEventListener("dispose",Y),S.__depthDisposeCallback=Y}S.__boundDepthTexture=mt}if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(at)throw new Error("target.depthTexture not supported in Cube render targets");let mt=P.texture.mipmaps;mt&&mt.length>0?dt(S.__webglFramebuffer[0],P):dt(S.__webglFramebuffer,P)}else if(at){S.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[mt]),S.__webglDepthbuffer[mt]===void 0)S.__webglDepthbuffer[mt]=i.createRenderbuffer(),st(S.__webglDepthbuffer[mt],P,!1);else{let Y=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,w=S.__webglDepthbuffer[mt];i.bindRenderbuffer(i.RENDERBUFFER,w),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,w)}}else{let mt=P.texture.mipmaps;if(mt&&mt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),st(S.__webglDepthbuffer,P,!1);else{let Y=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,w=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,w),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,w)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(P,S,at){let mt=n.get(P);S!==void 0&&k(mt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),at!==void 0&&wt(P)}function R(P){let S=P.texture,at=n.get(P),mt=n.get(S);P.addEventListener("dispose",I);let Y=P.textures,w=P.isWebGLCubeRenderTarget===!0,O=Y.length>1;if(O||(mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture()),mt.__version=S.version,o.memory.textures++),w){at.__webglFramebuffer=[];for(let X=0;X<6;X++)if(S.mipmaps&&S.mipmaps.length>0){at.__webglFramebuffer[X]=[];for(let $=0;$<S.mipmaps.length;$++)at.__webglFramebuffer[X][$]=i.createFramebuffer()}else at.__webglFramebuffer[X]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){at.__webglFramebuffer=[];for(let X=0;X<S.mipmaps.length;X++)at.__webglFramebuffer[X]=i.createFramebuffer()}else at.__webglFramebuffer=i.createFramebuffer();if(O)for(let X=0,$=Y.length;X<$;X++){let rt=n.get(Y[X]);rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&tt(P)===!1){at.__webglMultisampledFramebuffer=i.createFramebuffer(),at.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let X=0;X<Y.length;X++){let $=Y[X];at.__webglColorRenderbuffer[X]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,at.__webglColorRenderbuffer[X]);let rt=r.convert($.format,$.colorSpace),et=r.convert($.type),gt=M($.internalFormat,rt,et,$.colorSpace,P.isXRRenderTarget===!0),Et=ct(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,gt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,at.__webglColorRenderbuffer[X])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(at.__webglDepthRenderbuffer=i.createRenderbuffer(),st(at.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(w){e.bindTexture(i.TEXTURE_CUBE_MAP,mt.__webglTexture),xt(i.TEXTURE_CUBE_MAP,S);for(let X=0;X<6;X++)if(S.mipmaps&&S.mipmaps.length>0)for(let $=0;$<S.mipmaps.length;$++)k(at.__webglFramebuffer[X][$],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,$);else k(at.__webglFramebuffer[X],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);g(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(O){for(let X=0,$=Y.length;X<$;X++){let rt=Y[X],et=n.get(rt),gt=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(gt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,et.__webglTexture),xt(gt,rt),k(at.__webglFramebuffer,P,rt,i.COLOR_ATTACHMENT0+X,gt,0),g(rt)&&p(gt)}e.unbindTexture()}else{let X=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(X=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(X,mt.__webglTexture),xt(X,S),S.mipmaps&&S.mipmaps.length>0)for(let $=0;$<S.mipmaps.length;$++)k(at.__webglFramebuffer[$],P,S,i.COLOR_ATTACHMENT0,X,$);else k(at.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,X,0);g(S)&&p(X),e.unbindTexture()}P.depthBuffer&&wt(P)}function ot(P){let S=P.textures;for(let at=0,mt=S.length;at<mt;at++){let Y=S[at];if(g(Y)){let w=_(P),O=n.get(Y).__webglTexture;e.bindTexture(w,O),p(w),e.unbindTexture()}}}let ft=[],pt=[];function ht(P){if(P.samples>0){if(tt(P)===!1){let S=P.textures,at=P.width,mt=P.height,Y=i.COLOR_BUFFER_BIT,w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,O=n.get(P),X=S.length>1;if(X)for(let rt=0;rt<S.length;rt++)e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,O.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,O.__webglMultisampledFramebuffer);let $=P.texture.mipmaps;$&&$.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,O.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,O.__webglFramebuffer);for(let rt=0;rt<S.length;rt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Y|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Y|=i.STENCIL_BUFFER_BIT)),X){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,O.__webglColorRenderbuffer[rt]);let et=n.get(S[rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,et,0)}i.blitFramebuffer(0,0,at,mt,0,0,at,mt,Y,i.NEAREST),h===!0&&(ft.length=0,pt.length=0,ft.push(i.COLOR_ATTACHMENT0+rt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ft.push(w),pt.push(w),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,pt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ft))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),X)for(let rt=0;rt<S.length;rt++){e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,O.__webglColorRenderbuffer[rt]);let et=n.get(S[rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,O.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,O.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&h){let S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ct(P){return Math.min(s.maxSamples,P.samples)}function tt(P){let S=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Mt(P){let S=o.render.frame;f.get(P)!==S&&(f.set(P,S),P.update())}function Ct(P,S){let at=P.colorSpace,mt=P.format,Y=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||at!==Ii&&at!==ii&&(ne.getTransfer(at)===ce?(mt!==_n||Y!==Rn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",at)),S}function bt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=q,this.setTexture2D=nt,this.setTexture2DArray=D,this.setTexture3D=H,this.setTextureCube=C,this.rebindTextures=it,this.setupRenderTarget=R,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=k,this.useMultisampledRTT=tt}function Ag(i,t){function e(n,s=ii){let r,o=ne.getTransfer(s);if(n===Rn)return i.UNSIGNED_BYTE;if(n===ra)return i.UNSIGNED_SHORT_4_4_4_4;if(n===oa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Oc)return i.BYTE;if(n===zc)return i.SHORT;if(n===Is)return i.UNSIGNED_SHORT;if(n===sa)return i.INT;if(n===xi)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===Ps)return i.HALF_FLOAT;if(n===Hc)return i.ALPHA;if(n===Gc)return i.RGB;if(n===_n)return i.RGBA;if(n===_s)return i.DEPTH_COMPONENT;if(n===Ds)return i.DEPTH_STENCIL;if(n===aa)return i.RED;if(n===ca)return i.RED_INTEGER;if(n===Wc)return i.RG;if(n===la)return i.RG_INTEGER;if(n===ha)return i.RGBA_INTEGER;if(n===Cr||n===Rr||n===Ir||n===Pr)if(o===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Cr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Cr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ua||n===fa||n===da||n===pa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ua)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===da)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ma||n===ga||n===xa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ma||n===ga)return o===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===_a||n===ya||n===va||n===Ma||n===Sa||n===ba||n===Ta||n===wa||n===Ea||n===Aa||n===Ca||n===Ra||n===Ia||n===Pa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_a)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ya)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===va)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ma)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ba)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ta)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ea)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Aa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ca)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ra)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ia)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===La||n===Da||n===Ua)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===La)return o===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Da)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ua)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Na||n===Fa||n===Ba||n===Oa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Na)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ba)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Cg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rg=`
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

}`,fl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new vr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new on({vertexShader:Cg,fragmentShader:Rg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Jt(new Ue(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dl=class extends jn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",h=1,c=null,f=null,u=null,d=null,l=null,m=null,x=typeof XRWebGLBinding<"u",g=new fl,p={},_=e.getContextAttributes(),M=null,y=null,E=[],v=[],I=new Dt,U=null,b=new Le;b.viewport=new re;let T=new Le;T.viewport=new re;let F=[b,T],q=new Xo,Z=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let N=E[B];return N===void 0&&(N=new bs,E[B]=N),N.getTargetRaySpace()},this.getControllerGrip=function(B){let N=E[B];return N===void 0&&(N=new bs,E[B]=N),N.getGripSpace()},this.getHand=function(B){let N=E[B];return N===void 0&&(N=new bs,E[B]=N),N.getHandSpace()};function nt(B){let N=v.indexOf(B.inputSource);if(N===-1)return;let k=E[N];k!==void 0&&(k.update(B.inputSource,B.frame,c||o),k.dispatchEvent({type:B.type,data:B.inputSource}))}function D(){s.removeEventListener("select",nt),s.removeEventListener("selectstart",nt),s.removeEventListener("selectend",nt),s.removeEventListener("squeeze",nt),s.removeEventListener("squeezestart",nt),s.removeEventListener("squeezeend",nt),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",H);for(let B=0;B<E.length;B++){let N=v[B];N!==null&&(v[B]=null,E[B].disconnect(N))}Z=null,Q=null,g.reset();for(let B in p)delete p[B];t.setRenderTarget(M),l=null,d=null,u=null,s=null,y=null,W.stop(),n.isPresenting=!1,t.setPixelRatio(U),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return d!==null?d:l},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",nt),s.addEventListener("selectstart",nt),s.addEventListener("selectend",nt),s.addEventListener("squeeze",nt),s.addEventListener("squeezestart",nt),s.addEventListener("squeezeend",nt),s.addEventListener("end",D),s.addEventListener("inputsourceschange",H),_.xrCompatible!==!0&&await e.makeXRCompatible(),U=t.getPixelRatio(),t.getSize(I),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let k=null,st=null,dt=null;_.depth&&(dt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,k=_.stencil?Ds:_s,st=_.stencil?Ls:xi);let wt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(wt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Un(d.textureWidth,d.textureHeight,{format:_n,type:Rn,depthTexture:new yr(d.textureWidth,d.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let k={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};l=new XRWebGLLayer(s,e,k),s.updateRenderState({baseLayer:l}),t.setPixelRatio(1),t.setSize(l.framebufferWidth,l.framebufferHeight,!1),y=new Un(l.framebufferWidth,l.framebufferHeight,{format:_n,type:Rn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:l.ignoreDepthValues===!1,resolveStencilBuffer:l.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(h),c=null,o=await s.requestReferenceSpace(a),W.setContext(s),W.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(B){for(let N=0;N<B.removed.length;N++){let k=B.removed[N],st=v.indexOf(k);st>=0&&(v[st]=null,E[st].disconnect(k))}for(let N=0;N<B.added.length;N++){let k=B.added[N],st=v.indexOf(k);if(st===-1){for(let wt=0;wt<E.length;wt++)if(wt>=v.length){v.push(k),st=wt;break}else if(v[wt]===null){v[wt]=k,st=wt;break}if(st===-1)break}let dt=E[st];dt&&dt.connect(k)}}let C=new J,A=new J;function G(B,N,k){C.setFromMatrixPosition(N.matrixWorld),A.setFromMatrixPosition(k.matrixWorld);let st=C.distanceTo(A),dt=N.projectionMatrix.elements,wt=k.projectionMatrix.elements,it=dt[14]/(dt[10]-1),R=dt[14]/(dt[10]+1),ot=(dt[9]+1)/dt[5],ft=(dt[9]-1)/dt[5],pt=(dt[8]-1)/dt[0],ht=(wt[8]+1)/wt[0],ct=it*pt,tt=it*ht,Mt=st/(-pt+ht),Ct=Mt*-pt;if(N.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(Ct),B.translateZ(Mt),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),dt[10]===-1)B.projectionMatrix.copy(N.projectionMatrix),B.projectionMatrixInverse.copy(N.projectionMatrixInverse);else{let bt=it+Mt,P=R+Mt,S=ct-Ct,at=tt+(st-Ct),mt=ot*R/P*bt,Y=ft*R/P*bt;B.projectionMatrix.makePerspective(S,at,mt,Y,bt,P),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function K(B,N){N===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(N.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let N=B.near,k=B.far;g.texture!==null&&(g.depthNear>0&&(N=g.depthNear),g.depthFar>0&&(k=g.depthFar)),q.near=T.near=b.near=N,q.far=T.far=b.far=k,(Z!==q.near||Q!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),Z=q.near,Q=q.far),q.layers.mask=B.layers.mask|6,b.layers.mask=q.layers.mask&3,T.layers.mask=q.layers.mask&5;let st=B.parent,dt=q.cameras;K(q,st);for(let wt=0;wt<dt.length;wt++)K(dt[wt],st);dt.length===2?G(q,b,T):q.projectionMatrix.copy(b.projectionMatrix),xt(B,q,st)};function xt(B,N,k){k===null?B.matrix.copy(N.matrixWorld):(B.matrix.copy(k.matrixWorld),B.matrix.invert(),B.matrix.multiply(N.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(N.projectionMatrix),B.projectionMatrixInverse.copy(N.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=ys*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(d===null&&l===null))return h},this.setFoveation=function(B){h=B,d!==null&&(d.fixedFoveation=B),l!==null&&l.fixedFoveation!==void 0&&(l.fixedFoveation=B)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(q)},this.getCameraTexture=function(B){return p[B]};let V=null;function z(B,N){if(f=N.getViewerPose(c||o),m=N,f!==null){let k=f.views;l!==null&&(t.setRenderTargetFramebuffer(y,l.framebuffer),t.setRenderTarget(y));let st=!1;k.length!==q.cameras.length&&(q.cameras.length=0,st=!0);for(let R=0;R<k.length;R++){let ot=k[R],ft=null;if(l!==null)ft=l.getViewport(ot);else{let ht=u.getViewSubImage(d,ot);ft=ht.viewport,R===0&&(t.setRenderTargetTextures(y,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(y))}let pt=F[R];pt===void 0&&(pt=new Le,pt.layers.enable(R),pt.viewport=new re,F[R]=pt),pt.matrix.fromArray(ot.transform.matrix),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.projectionMatrix.fromArray(ot.projectionMatrix),pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert(),pt.viewport.set(ft.x,ft.y,ft.width,ft.height),R===0&&(q.matrix.copy(pt.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),st===!0&&q.cameras.push(pt)}let dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let R=u.getDepthInformation(k[0]);R&&R.isValid&&R.texture&&g.init(R,s.renderState)}if(dt&&dt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let R=0;R<k.length;R++){let ot=k[R].camera;if(ot){let ft=p[ot];ft||(ft=new vr,p[ot]=ft);let pt=u.getCameraImage(ot);ft.sourceTexture=pt}}}}for(let k=0;k<E.length;k++){let st=v[k],dt=E[k];st!==null&&dt!==void 0&&dt.update(st,N,c||o)}V&&V(B,N),N.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:N}),m=null}let W=new gu;W.setAnimationLoop(z),this.setAnimationLoop=function(B){V=B},this.dispose=function(){}}},Xi=new Ge,Ig=new ee;function Pg(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Jc(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),f(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&l(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?h(g,p,_,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ne&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ne&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=t.get(p),M=_.envMap,y=_.envMapRotation;M&&(g.envMap.value=M,Xi.copy(y),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),g.envMapRotation.value.setFromMatrix4(Ig.makeRotationFromEuler(Xi)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function h(g,p,_,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function f(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function l(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ne&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let _=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Lg(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(_,M){let y=M.program;n.uniformBlockBinding(_,y)}function c(_,M){let y=s[_.id];y===void 0&&(m(_),y=f(_),s[_.id]=y,_.addEventListener("dispose",g));let E=M.program;n.updateUBOMapping(_,E);let v=t.render.frame;r[_.id]!==v&&(d(_),r[_.id]=v)}function f(_){let M=u();_.__bindingPointIndex=M;let y=i.createBuffer(),E=_.__size,v=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,E,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let M=s[_.id],y=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let v=0,I=y.length;v<I;v++){let U=Array.isArray(y[v])?y[v]:[y[v]];for(let b=0,T=U.length;b<T;b++){let F=U[b];if(l(F,v,b,E)===!0){let q=F.__offset,Z=Array.isArray(F.value)?F.value:[F.value],Q=0;for(let nt=0;nt<Z.length;nt++){let D=Z[nt],H=x(D);typeof D=="number"||typeof D=="boolean"?(F.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,q+Q,F.__data)):D.isMatrix3?(F.__data[0]=D.elements[0],F.__data[1]=D.elements[1],F.__data[2]=D.elements[2],F.__data[3]=0,F.__data[4]=D.elements[3],F.__data[5]=D.elements[4],F.__data[6]=D.elements[5],F.__data[7]=0,F.__data[8]=D.elements[6],F.__data[9]=D.elements[7],F.__data[10]=D.elements[8],F.__data[11]=0):(D.toArray(F.__data,Q),Q+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,q,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function l(_,M,y,E){let v=_.value,I=M+"_"+y;if(E[I]===void 0)return typeof v=="number"||typeof v=="boolean"?E[I]=v:E[I]=v.clone(),!0;{let U=E[I];if(typeof v=="number"||typeof v=="boolean"){if(U!==v)return E[I]=v,!0}else if(U.equals(v)===!1)return U.copy(v),!0}return!1}function m(_){let M=_.uniforms,y=0,E=16;for(let I=0,U=M.length;I<U;I++){let b=Array.isArray(M[I])?M[I]:[M[I]];for(let T=0,F=b.length;T<F;T++){let q=b[T],Z=Array.isArray(q.value)?q.value:[q.value];for(let Q=0,nt=Z.length;Q<nt;Q++){let D=Z[Q],H=x(D),C=y%E,A=C%H.boundary,G=C+A;y+=A,G!==0&&E-G<H.storage&&(y+=E-G),q.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=y,y+=H.storage}}}let v=y%E;return v>0&&(y+=E-v),_.__size=y,_.__cache={},this}function x(_){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function g(_){let M=_.target;M.removeEventListener("dispose",g);let y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:h,update:c,dispose:p}}var Bs=class{constructor(t={}){let{canvas:e=Vh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let l;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");l=n.getContextAttributes().alpha}else l=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,_=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,E=!1;this._outputColorSpace=ie;let v=0,I=0,U=null,b=-1,T=null,F=new re,q=new re,Z=null,Q=new Vt(0),nt=0,D=e.width,H=e.height,C=1,A=null,G=null,K=new re(0,0,D,H),xt=new re(0,0,D,H),V=!1,z=new As,W=!1,B=!1,N=new ee,k=new J,st=new re,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},wt=!1;function it(){return U===null?C:1}let R=n;function ot(L,lt){return e.getContext(L,lt)}try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",It,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),R===null){let lt="webgl2";if(R=ot(lt,L),R===null)throw ot(lt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let ft,pt,ht,ct,tt,Mt,Ct,bt,P,S,at,mt,Y,w,O,X,$,rt,et,gt,Et,St,vt,Lt;function j(){ft=new $m(R),ft.init(),St=new Ag(R,ft),pt=new Gm(R,ft,t,St),ht=new wg(R,ft),pt.reversedDepthBuffer&&d&&ht.buffers.depth.setReversed(!0),ct=new Qm(R),tt=new fg,Mt=new Eg(R,ft,ht,tt,pt,St,ct),Ct=new Xm(y),bt=new Jm(y),P=new rd(R),vt=new Vm(R,P),S=new Km(R,P,ct,vt),at=new e0(R,S,P,ct),et=new t0(R,pt,Mt),X=new Wm(tt),mt=new ug(y,Ct,bt,ft,pt,vt,X),Y=new Pg(y,tt),w=new pg,O=new vg(ft),rt=new km(y,Ct,bt,ht,at,l,h),$=new bg(y,at,pt),Lt=new Lg(R,ct,pt,ht),gt=new Hm(R,ft,ct),Et=new jm(R,ft,ct),ct.programs=mt.programs,y.capabilities=pt,y.extensions=ft,y.properties=tt,y.renderLists=w,y.shadowMap=$,y.state=ht,y.info=ct}j();let At=new dl(y,R);this.xr=At,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let L=ft.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=ft.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return C},this.setPixelRatio=function(L){L!==void 0&&(C=L,this.setSize(D,H,!1))},this.getSize=function(L){return L.set(D,H)},this.setSize=function(L,lt,_t=!0){if(At.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=L,H=lt,e.width=Math.floor(L*C),e.height=Math.floor(lt*C),_t===!0&&(e.style.width=L+"px",e.style.height=lt+"px"),this.setViewport(0,0,L,lt)},this.getDrawingBufferSize=function(L){return L.set(D*C,H*C).floor()},this.setDrawingBufferSize=function(L,lt,_t){D=L,H=lt,C=_t,e.width=Math.floor(L*_t),e.height=Math.floor(lt*_t),this.setViewport(0,0,L,lt)},this.getCurrentViewport=function(L){return L.copy(F)},this.getViewport=function(L){return L.copy(K)},this.setViewport=function(L,lt,_t,yt){L.isVector4?K.set(L.x,L.y,L.z,L.w):K.set(L,lt,_t,yt),ht.viewport(F.copy(K).multiplyScalar(C).round())},this.getScissor=function(L){return L.copy(xt)},this.setScissor=function(L,lt,_t,yt){L.isVector4?xt.set(L.x,L.y,L.z,L.w):xt.set(L,lt,_t,yt),ht.scissor(q.copy(xt).multiplyScalar(C).round())},this.getScissorTest=function(){return V},this.setScissorTest=function(L){ht.setScissorTest(V=L)},this.setOpaqueSort=function(L){A=L},this.setTransparentSort=function(L){G=L},this.getClearColor=function(L){return L.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor(...arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha(...arguments)},this.clear=function(L=!0,lt=!0,_t=!0){let yt=0;if(L){let ut=!1;if(U!==null){let Pt=U.texture.format;ut=Pt===ha||Pt===la||Pt===ca}if(ut){let Pt=U.texture.type,Nt=Pt===Rn||Pt===xi||Pt===Is||Pt===Ls||Pt===ra||Pt===oa,kt=rt.getClearColor(),Bt=rt.getClearAlpha(),Wt=kt.r,Xt=kt.g,Ht=kt.b;Nt?(m[0]=Wt,m[1]=Xt,m[2]=Ht,m[3]=Bt,R.clearBufferuiv(R.COLOR,0,m)):(x[0]=Wt,x[1]=Xt,x[2]=Ht,x[3]=Bt,R.clearBufferiv(R.COLOR,0,x))}else yt|=R.COLOR_BUFFER_BIT}lt&&(yt|=R.DEPTH_BUFFER_BIT),_t&&(yt|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(yt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),rt.dispose(),w.dispose(),O.dispose(),tt.dispose(),Ct.dispose(),bt.dispose(),at.dispose(),vt.dispose(),Lt.dispose(),mt.dispose(),At.dispose(),At.removeEventListener("sessionstart",Ln),At.removeEventListener("sessionend",Ml),Mi.stop()};function It(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Ft(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let L=ct.autoReset,lt=$.enabled,_t=$.autoUpdate,yt=$.needsUpdate,ut=$.type;j(),ct.autoReset=L,$.enabled=lt,$.autoUpdate=_t,$.needsUpdate=yt,$.type=ut}function Rt(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Tt(L){let lt=L.target;lt.removeEventListener("dispose",Tt),Ot(lt)}function Ot(L){qt(L),tt.remove(L)}function qt(L){let lt=tt.get(L).programs;lt!==void 0&&(lt.forEach(function(_t){mt.releaseProgram(_t)}),L.isShaderMaterial&&mt.releaseShaderCache(L))}this.renderBufferDirect=function(L,lt,_t,yt,ut,Pt){lt===null&&(lt=dt);let Nt=ut.isMesh&&ut.matrixWorld.determinant()<0,kt=qu(L,lt,_t,yt,ut);ht.setMaterial(yt,Nt);let Bt=_t.index,Wt=1;if(yt.wireframe===!0){if(Bt=S.getWireframeAttribute(_t),Bt===void 0)return;Wt=2}let Xt=_t.drawRange,Ht=_t.attributes.position,Qt=Xt.start*Wt,le=(Xt.start+Xt.count)*Wt;Pt!==null&&(Qt=Math.max(Qt,Pt.start*Wt),le=Math.min(le,(Pt.start+Pt.count)*Wt)),Bt!==null?(Qt=Math.max(Qt,0),le=Math.min(le,Bt.count)):Ht!=null&&(Qt=Math.max(Qt,0),le=Math.min(le,Ht.count));let Se=le-Qt;if(Se<0||Se===1/0)return;vt.setup(ut,yt,kt,_t,Bt);let de,ue=gt;if(Bt!==null&&(de=P.get(Bt),ue=Et,ue.setIndex(de)),ut.isMesh)yt.wireframe===!0?(ht.setLineWidth(yt.wireframeLinewidth*it()),ue.setMode(R.LINES)):ue.setMode(R.TRIANGLES);else if(ut.isLine){let Gt=yt.linewidth;Gt===void 0&&(Gt=1),ht.setLineWidth(Gt*it()),ut.isLineSegments?ue.setMode(R.LINES):ut.isLineLoop?ue.setMode(R.LINE_LOOP):ue.setMode(R.LINE_STRIP)}else ut.isPoints?ue.setMode(R.POINTS):ut.isSprite&&ue.setMode(R.TRIANGLES);if(ut.isBatchedMesh)if(ut._multiDrawInstances!==null)vs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ue.renderMultiDrawInstances(ut._multiDrawStarts,ut._multiDrawCounts,ut._multiDrawCount,ut._multiDrawInstances);else if(ft.get("WEBGL_multi_draw"))ue.renderMultiDraw(ut._multiDrawStarts,ut._multiDrawCounts,ut._multiDrawCount);else{let Gt=ut._multiDrawStarts,ge=ut._multiDrawCounts,se=ut._multiDrawCount,en=Bt?P.get(Bt).bytesPerElement:1,Qi=tt.get(yt).currentProgram.getUniforms();for(let nn=0;nn<se;nn++)Qi.setValue(R,"_gl_DrawID",nn),ue.render(Gt[nn]/en,ge[nn])}else if(ut.isInstancedMesh)ue.renderInstances(Qt,Se,ut.count);else if(_t.isInstancedBufferGeometry){let Gt=_t._maxInstanceCount!==void 0?_t._maxInstanceCount:1/0,ge=Math.min(_t.instanceCount,Gt);ue.renderInstances(Qt,Se,ge)}else ue.render(Qt,Se)};function fe(L,lt,_t){L.transparent===!0&&L.side===me&&L.forceSinglePass===!1?(L.side=Ne,L.needsUpdate=!0,Gr(L,lt,_t),L.side=Kn,L.needsUpdate=!0,Gr(L,lt,_t),L.side=me):Gr(L,lt,_t)}this.compile=function(L,lt,_t=null){_t===null&&(_t=L),p=O.get(_t),p.init(lt),M.push(p),_t.traverseVisible(function(ut){ut.isLight&&ut.layers.test(lt.layers)&&(p.pushLight(ut),ut.castShadow&&p.pushShadow(ut))}),L!==_t&&L.traverseVisible(function(ut){ut.isLight&&ut.layers.test(lt.layers)&&(p.pushLight(ut),ut.castShadow&&p.pushShadow(ut))}),p.setupLights();let yt=new Set;return L.traverse(function(ut){if(!(ut.isMesh||ut.isPoints||ut.isLine||ut.isSprite))return;let Pt=ut.material;if(Pt)if(Array.isArray(Pt))for(let Nt=0;Nt<Pt.length;Nt++){let kt=Pt[Nt];fe(kt,_t,ut),yt.add(kt)}else fe(Pt,_t,ut),yt.add(Pt)}),p=M.pop(),yt},this.compileAsync=function(L,lt,_t=null){let yt=this.compile(L,lt,_t);return new Promise(ut=>{function Pt(){if(yt.forEach(function(Nt){tt.get(Nt).currentProgram.isReady()&&yt.delete(Nt)}),yt.size===0){ut(L);return}setTimeout(Pt,10)}ft.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let oe=null;function Hn(L){oe&&oe(L)}function Ln(){Mi.stop()}function Ml(){Mi.start()}let Mi=new gu;Mi.setAnimationLoop(Hn),typeof self<"u"&&Mi.setContext(self),this.setAnimationLoop=function(L){oe=L,At.setAnimationLoop(L),L===null?Mi.stop():Mi.start()},At.addEventListener("sessionstart",Ln),At.addEventListener("sessionend",Ml),this.render=function(L,lt){if(lt!==void 0&&lt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),lt.parent===null&&lt.matrixWorldAutoUpdate===!0&&lt.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(At.cameraAutoUpdate===!0&&At.updateCamera(lt),lt=At.getCamera()),L.isScene===!0&&L.onBeforeRender(y,L,lt,U),p=O.get(L,M.length),p.init(lt),M.push(p),N.multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),z.setFromProjectionMatrix(N,En,lt.reversedDepth),B=this.localClippingEnabled,W=X.init(this.clippingPlanes,B),g=w.get(L,_.length),g.init(),_.push(g),At.enabled===!0&&At.isPresenting===!0){let Pt=y.xr.getDepthSensingMesh();Pt!==null&&$a(Pt,lt,-1/0,y.sortObjects)}$a(L,lt,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(A,G),wt=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,wt&&rt.addToRenderList(g,L),this.info.render.frame++,W===!0&&X.beginShadows();let _t=p.state.shadowsArray;$.render(_t,L,lt),W===!0&&X.endShadows(),this.info.autoReset===!0&&this.info.reset();let yt=g.opaque,ut=g.transmissive;if(p.setupLights(),lt.isArrayCamera){let Pt=lt.cameras;if(ut.length>0)for(let Nt=0,kt=Pt.length;Nt<kt;Nt++){let Bt=Pt[Nt];bl(yt,ut,L,Bt)}wt&&rt.render(L);for(let Nt=0,kt=Pt.length;Nt<kt;Nt++){let Bt=Pt[Nt];Sl(g,L,Bt,Bt.viewport)}}else ut.length>0&&bl(yt,ut,L,lt),wt&&rt.render(L),Sl(g,L,lt);U!==null&&I===0&&(Mt.updateMultisampleRenderTarget(U),Mt.updateRenderTargetMipmap(U)),L.isScene===!0&&L.onAfterRender(y,L,lt),vt.resetDefaultState(),b=-1,T=null,M.pop(),M.length>0?(p=M[M.length-1],W===!0&&X.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function $a(L,lt,_t,yt){if(L.visible===!1)return;if(L.layers.test(lt.layers)){if(L.isGroup)_t=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(lt);else if(L.isLight)p.pushLight(L),L.castShadow&&p.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||z.intersectsSprite(L)){yt&&st.setFromMatrixPosition(L.matrixWorld).applyMatrix4(N);let Nt=at.update(L),kt=L.material;kt.visible&&g.push(L,Nt,kt,_t,st.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||z.intersectsObject(L))){let Nt=at.update(L),kt=L.material;if(yt&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),st.copy(L.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),st.copy(Nt.boundingSphere.center)),st.applyMatrix4(L.matrixWorld).applyMatrix4(N)),Array.isArray(kt)){let Bt=Nt.groups;for(let Wt=0,Xt=Bt.length;Wt<Xt;Wt++){let Ht=Bt[Wt],Qt=kt[Ht.materialIndex];Qt&&Qt.visible&&g.push(L,Nt,Qt,_t,st.z,Ht)}}else kt.visible&&g.push(L,Nt,kt,_t,st.z,null)}}let Pt=L.children;for(let Nt=0,kt=Pt.length;Nt<kt;Nt++)$a(Pt[Nt],lt,_t,yt)}function Sl(L,lt,_t,yt){let ut=L.opaque,Pt=L.transmissive,Nt=L.transparent;p.setupLightsView(_t),W===!0&&X.setGlobalState(y.clippingPlanes,_t),yt&&ht.viewport(F.copy(yt)),ut.length>0&&Hr(ut,lt,_t),Pt.length>0&&Hr(Pt,lt,_t),Nt.length>0&&Hr(Nt,lt,_t),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function bl(L,lt,_t,yt){if((_t.isScene===!0?_t.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[yt.id]===void 0&&(p.state.transmissionRenderTarget[yt.id]=new Un(1,1,{generateMipmaps:!0,type:ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float")?Ps:Rn,minFilter:On,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));let Pt=p.state.transmissionRenderTarget[yt.id],Nt=yt.viewport||F;Pt.setSize(Nt.z*y.transmissionResolutionScale,Nt.w*y.transmissionResolutionScale);let kt=y.getRenderTarget(),Bt=y.getActiveCubeFace(),Wt=y.getActiveMipmapLevel();y.setRenderTarget(Pt),y.getClearColor(Q),nt=y.getClearAlpha(),nt<1&&y.setClearColor(16777215,.5),y.clear(),wt&&rt.render(_t);let Xt=y.toneMapping;y.toneMapping=ni;let Ht=yt.viewport;if(yt.viewport!==void 0&&(yt.viewport=void 0),p.setupLightsView(yt),W===!0&&X.setGlobalState(y.clippingPlanes,yt),Hr(L,_t,yt),Mt.updateMultisampleRenderTarget(Pt),Mt.updateRenderTargetMipmap(Pt),ft.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let le=0,Se=lt.length;le<Se;le++){let de=lt[le],ue=de.object,Gt=de.geometry,ge=de.material,se=de.group;if(ge.side===me&&ue.layers.test(yt.layers)){let en=ge.side;ge.side=Ne,ge.needsUpdate=!0,Tl(ue,_t,yt,Gt,ge,se),ge.side=en,ge.needsUpdate=!0,Qt=!0}}Qt===!0&&(Mt.updateMultisampleRenderTarget(Pt),Mt.updateRenderTargetMipmap(Pt))}y.setRenderTarget(kt,Bt,Wt),y.setClearColor(Q,nt),Ht!==void 0&&(yt.viewport=Ht),y.toneMapping=Xt}function Hr(L,lt,_t){let yt=lt.isScene===!0?lt.overrideMaterial:null;for(let ut=0,Pt=L.length;ut<Pt;ut++){let Nt=L[ut],kt=Nt.object,Bt=Nt.geometry,Wt=Nt.group,Xt=Nt.material;Xt.allowOverride===!0&&yt!==null&&(Xt=yt),kt.layers.test(_t.layers)&&Tl(kt,lt,_t,Bt,Xt,Wt)}}function Tl(L,lt,_t,yt,ut,Pt){L.onBeforeRender(y,lt,_t,yt,ut,Pt),L.modelViewMatrix.multiplyMatrices(_t.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),ut.onBeforeRender(y,lt,_t,yt,L,Pt),ut.transparent===!0&&ut.side===me&&ut.forceSinglePass===!1?(ut.side=Ne,ut.needsUpdate=!0,y.renderBufferDirect(_t,lt,yt,ut,L,Pt),ut.side=Kn,ut.needsUpdate=!0,y.renderBufferDirect(_t,lt,yt,ut,L,Pt),ut.side=me):y.renderBufferDirect(_t,lt,yt,ut,L,Pt),L.onAfterRender(y,lt,_t,yt,ut,Pt)}function Gr(L,lt,_t){lt.isScene!==!0&&(lt=dt);let yt=tt.get(L),ut=p.state.lights,Pt=p.state.shadowsArray,Nt=ut.state.version,kt=mt.getParameters(L,ut.state,Pt,lt,_t),Bt=mt.getProgramCacheKey(kt),Wt=yt.programs;yt.environment=L.isMeshStandardMaterial?lt.environment:null,yt.fog=lt.fog,yt.envMap=(L.isMeshStandardMaterial?bt:Ct).get(L.envMap||yt.environment),yt.envMapRotation=yt.environment!==null&&L.envMap===null?lt.environmentRotation:L.envMapRotation,Wt===void 0&&(L.addEventListener("dispose",Tt),Wt=new Map,yt.programs=Wt);let Xt=Wt.get(Bt);if(Xt!==void 0){if(yt.currentProgram===Xt&&yt.lightsStateVersion===Nt)return El(L,kt),Xt}else kt.uniforms=mt.getUniforms(L),L.onBeforeCompile(kt,y),Xt=mt.acquireProgram(kt,Bt),Wt.set(Bt,Xt),yt.uniforms=kt.uniforms;let Ht=yt.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ht.clippingPlanes=X.uniform),El(L,kt),yt.needsLights=Zu(L),yt.lightsStateVersion=Nt,yt.needsLights&&(Ht.ambientLightColor.value=ut.state.ambient,Ht.lightProbe.value=ut.state.probe,Ht.directionalLights.value=ut.state.directional,Ht.directionalLightShadows.value=ut.state.directionalShadow,Ht.spotLights.value=ut.state.spot,Ht.spotLightShadows.value=ut.state.spotShadow,Ht.rectAreaLights.value=ut.state.rectArea,Ht.ltc_1.value=ut.state.rectAreaLTC1,Ht.ltc_2.value=ut.state.rectAreaLTC2,Ht.pointLights.value=ut.state.point,Ht.pointLightShadows.value=ut.state.pointShadow,Ht.hemisphereLights.value=ut.state.hemi,Ht.directionalShadowMap.value=ut.state.directionalShadowMap,Ht.directionalShadowMatrix.value=ut.state.directionalShadowMatrix,Ht.spotShadowMap.value=ut.state.spotShadowMap,Ht.spotLightMatrix.value=ut.state.spotLightMatrix,Ht.spotLightMap.value=ut.state.spotLightMap,Ht.pointShadowMap.value=ut.state.pointShadowMap,Ht.pointShadowMatrix.value=ut.state.pointShadowMatrix),yt.currentProgram=Xt,yt.uniformsList=null,Xt}function wl(L){if(L.uniformsList===null){let lt=L.currentProgram.getUniforms();L.uniformsList=Fs.seqWithValue(lt.seq,L.uniforms)}return L.uniformsList}function El(L,lt){let _t=tt.get(L);_t.outputColorSpace=lt.outputColorSpace,_t.batching=lt.batching,_t.batchingColor=lt.batchingColor,_t.instancing=lt.instancing,_t.instancingColor=lt.instancingColor,_t.instancingMorph=lt.instancingMorph,_t.skinning=lt.skinning,_t.morphTargets=lt.morphTargets,_t.morphNormals=lt.morphNormals,_t.morphColors=lt.morphColors,_t.morphTargetsCount=lt.morphTargetsCount,_t.numClippingPlanes=lt.numClippingPlanes,_t.numIntersection=lt.numClipIntersection,_t.vertexAlphas=lt.vertexAlphas,_t.vertexTangents=lt.vertexTangents,_t.toneMapping=lt.toneMapping}function qu(L,lt,_t,yt,ut){lt.isScene!==!0&&(lt=dt),Mt.resetTextureUnits();let Pt=lt.fog,Nt=yt.isMeshStandardMaterial?lt.environment:null,kt=U===null?y.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Ii,Bt=(yt.isMeshStandardMaterial?bt:Ct).get(yt.envMap||Nt),Wt=yt.vertexColors===!0&&!!_t.attributes.color&&_t.attributes.color.itemSize===4,Xt=!!_t.attributes.tangent&&(!!yt.normalMap||yt.anisotropy>0),Ht=!!_t.morphAttributes.position,Qt=!!_t.morphAttributes.normal,le=!!_t.morphAttributes.color,Se=ni;yt.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Se=y.toneMapping);let de=_t.morphAttributes.position||_t.morphAttributes.normal||_t.morphAttributes.color,ue=de!==void 0?de.length:0,Gt=tt.get(yt),ge=p.state.lights;if(W===!0&&(B===!0||L!==T)){let Ye=L===T&&yt.id===b;X.setState(yt,L,Ye)}let se=!1;yt.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==ge.state.version||Gt.outputColorSpace!==kt||ut.isBatchedMesh&&Gt.batching===!1||!ut.isBatchedMesh&&Gt.batching===!0||ut.isBatchedMesh&&Gt.batchingColor===!0&&ut.colorTexture===null||ut.isBatchedMesh&&Gt.batchingColor===!1&&ut.colorTexture!==null||ut.isInstancedMesh&&Gt.instancing===!1||!ut.isInstancedMesh&&Gt.instancing===!0||ut.isSkinnedMesh&&Gt.skinning===!1||!ut.isSkinnedMesh&&Gt.skinning===!0||ut.isInstancedMesh&&Gt.instancingColor===!0&&ut.instanceColor===null||ut.isInstancedMesh&&Gt.instancingColor===!1&&ut.instanceColor!==null||ut.isInstancedMesh&&Gt.instancingMorph===!0&&ut.morphTexture===null||ut.isInstancedMesh&&Gt.instancingMorph===!1&&ut.morphTexture!==null||Gt.envMap!==Bt||yt.fog===!0&&Gt.fog!==Pt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==X.numPlanes||Gt.numIntersection!==X.numIntersection)||Gt.vertexAlphas!==Wt||Gt.vertexTangents!==Xt||Gt.morphTargets!==Ht||Gt.morphNormals!==Qt||Gt.morphColors!==le||Gt.toneMapping!==Se||Gt.morphTargetsCount!==ue)&&(se=!0):(se=!0,Gt.__version=yt.version);let en=Gt.currentProgram;se===!0&&(en=Gr(yt,lt,ut));let Qi=!1,nn=!1,Ws=!1,xe=en.getUniforms(),fn=Gt.uniforms;if(ht.useProgram(en.program)&&(Qi=!0,nn=!0,Ws=!0),yt.id!==b&&(b=yt.id,nn=!0),Qi||T!==L){ht.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),xe.setValue(R,"projectionMatrix",L.projectionMatrix),xe.setValue(R,"viewMatrix",L.matrixWorldInverse);let je=xe.map.cameraPosition;je!==void 0&&je.setValue(R,k.setFromMatrixPosition(L.matrixWorld)),pt.logarithmicDepthBuffer&&xe.setValue(R,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(yt.isMeshPhongMaterial||yt.isMeshToonMaterial||yt.isMeshLambertMaterial||yt.isMeshBasicMaterial||yt.isMeshStandardMaterial||yt.isShaderMaterial)&&xe.setValue(R,"isOrthographic",L.isOrthographicCamera===!0),T!==L&&(T=L,nn=!0,Ws=!0)}if(ut.isSkinnedMesh){xe.setOptional(R,ut,"bindMatrix"),xe.setOptional(R,ut,"bindMatrixInverse");let Ye=ut.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),xe.setValue(R,"boneTexture",Ye.boneTexture,Mt))}ut.isBatchedMesh&&(xe.setOptional(R,ut,"batchingTexture"),xe.setValue(R,"batchingTexture",ut._matricesTexture,Mt),xe.setOptional(R,ut,"batchingIdTexture"),xe.setValue(R,"batchingIdTexture",ut._indirectTexture,Mt),xe.setOptional(R,ut,"batchingColorTexture"),ut._colorsTexture!==null&&xe.setValue(R,"batchingColorTexture",ut._colorsTexture,Mt));let dn=_t.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&et.update(ut,_t,en),(nn||Gt.receiveShadow!==ut.receiveShadow)&&(Gt.receiveShadow=ut.receiveShadow,xe.setValue(R,"receiveShadow",ut.receiveShadow)),yt.isMeshGouraudMaterial&&yt.envMap!==null&&(fn.envMap.value=Bt,fn.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),yt.isMeshStandardMaterial&&yt.envMap===null&&lt.environment!==null&&(fn.envMapIntensity.value=lt.environmentIntensity),nn&&(xe.setValue(R,"toneMappingExposure",y.toneMappingExposure),Gt.needsLights&&Yu(fn,Ws),Pt&&yt.fog===!0&&Y.refreshFogUniforms(fn,Pt),Y.refreshMaterialUniforms(fn,yt,C,H,p.state.transmissionRenderTarget[L.id]),Fs.upload(R,wl(Gt),fn,Mt)),yt.isShaderMaterial&&yt.uniformsNeedUpdate===!0&&(Fs.upload(R,wl(Gt),fn,Mt),yt.uniformsNeedUpdate=!1),yt.isSpriteMaterial&&xe.setValue(R,"center",ut.center),xe.setValue(R,"modelViewMatrix",ut.modelViewMatrix),xe.setValue(R,"normalMatrix",ut.normalMatrix),xe.setValue(R,"modelMatrix",ut.matrixWorld),yt.isShaderMaterial||yt.isRawShaderMaterial){let Ye=yt.uniformsGroups;for(let je=0,Ka=Ye.length;je<Ka;je++){let Si=Ye[je];Lt.update(Si,en),Lt.bind(Si,en)}}return en}function Yu(L,lt){L.ambientLightColor.needsUpdate=lt,L.lightProbe.needsUpdate=lt,L.directionalLights.needsUpdate=lt,L.directionalLightShadows.needsUpdate=lt,L.pointLights.needsUpdate=lt,L.pointLightShadows.needsUpdate=lt,L.spotLights.needsUpdate=lt,L.spotLightShadows.needsUpdate=lt,L.rectAreaLights.needsUpdate=lt,L.hemisphereLights.needsUpdate=lt}function Zu(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(L,lt,_t){let yt=tt.get(L);yt.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,yt.__autoAllocateDepthBuffer===!1&&(yt.__useRenderToTexture=!1),tt.get(L.texture).__webglTexture=lt,tt.get(L.depthTexture).__webglTexture=yt.__autoAllocateDepthBuffer?void 0:_t,yt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,lt){let _t=tt.get(L);_t.__webglFramebuffer=lt,_t.__useDefaultFramebuffer=lt===void 0};let Ju=R.createFramebuffer();this.setRenderTarget=function(L,lt=0,_t=0){U=L,v=lt,I=_t;let yt=!0,ut=null,Pt=!1,Nt=!1;if(L){let Bt=tt.get(L);if(Bt.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(R.FRAMEBUFFER,null),yt=!1;else if(Bt.__webglFramebuffer===void 0)Mt.setupRenderTarget(L);else if(Bt.__hasExternalTextures)Mt.rebindTextures(L,tt.get(L.texture).__webglTexture,tt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Ht=L.depthTexture;if(Bt.__boundDepthTexture!==Ht){if(Ht!==null&&tt.has(Ht)&&(L.width!==Ht.image.width||L.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Mt.setupDepthRenderbuffer(L)}}let Wt=L.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Nt=!0);let Xt=tt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Xt[lt])?ut=Xt[lt][_t]:ut=Xt[lt],Pt=!0):L.samples>0&&Mt.useMultisampledRTT(L)===!1?ut=tt.get(L).__webglMultisampledFramebuffer:Array.isArray(Xt)?ut=Xt[_t]:ut=Xt,F.copy(L.viewport),q.copy(L.scissor),Z=L.scissorTest}else F.copy(K).multiplyScalar(C).floor(),q.copy(xt).multiplyScalar(C).floor(),Z=V;if(_t!==0&&(ut=Ju),ht.bindFramebuffer(R.FRAMEBUFFER,ut)&&yt&&ht.drawBuffers(L,ut),ht.viewport(F),ht.scissor(q),ht.setScissorTest(Z),Pt){let Bt=tt.get(L.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Bt.__webglTexture,_t)}else if(Nt){let Bt=lt;for(let Wt=0;Wt<L.textures.length;Wt++){let Xt=tt.get(L.textures[Wt]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Wt,Xt.__webglTexture,_t,Bt)}}else if(L!==null&&_t!==0){let Bt=tt.get(L.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Bt.__webglTexture,_t)}b=-1},this.readRenderTargetPixels=function(L,lt,_t,yt,ut,Pt,Nt,kt=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=tt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Nt!==void 0&&(Bt=Bt[Nt]),Bt){ht.bindFramebuffer(R.FRAMEBUFFER,Bt);try{let Wt=L.textures[kt],Xt=Wt.format,Ht=Wt.type;if(!pt.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pt.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}lt>=0&&lt<=L.width-yt&&_t>=0&&_t<=L.height-ut&&(L.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+kt),R.readPixels(lt,_t,yt,ut,St.convert(Xt),St.convert(Ht),Pt))}finally{let Wt=U!==null?tt.get(U).__webglFramebuffer:null;ht.bindFramebuffer(R.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(L,lt,_t,yt,ut,Pt,Nt,kt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=tt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Nt!==void 0&&(Bt=Bt[Nt]),Bt)if(lt>=0&&lt<=L.width-yt&&_t>=0&&_t<=L.height-ut){ht.bindFramebuffer(R.FRAMEBUFFER,Bt);let Wt=L.textures[kt],Xt=Wt.format,Ht=Wt.type;if(!pt.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pt.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Qt),R.bufferData(R.PIXEL_PACK_BUFFER,Pt.byteLength,R.STREAM_READ),L.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+kt),R.readPixels(lt,_t,yt,ut,St.convert(Xt),St.convert(Ht),0);let le=U!==null?tt.get(U).__webglFramebuffer:null;ht.bindFramebuffer(R.FRAMEBUFFER,le);let Se=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Hh(R,Se,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Qt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,Pt),R.deleteBuffer(Qt),R.deleteSync(Se),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,lt=null,_t=0){let yt=Math.pow(2,-_t),ut=Math.floor(L.image.width*yt),Pt=Math.floor(L.image.height*yt),Nt=lt!==null?lt.x:0,kt=lt!==null?lt.y:0;Mt.setTexture2D(L,0),R.copyTexSubImage2D(R.TEXTURE_2D,_t,0,0,Nt,kt,ut,Pt),ht.unbindTexture()};let $u=R.createFramebuffer(),Ku=R.createFramebuffer();this.copyTextureToTexture=function(L,lt,_t=null,yt=null,ut=0,Pt=null){Pt===null&&(ut!==0?(vs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Pt=ut,ut=0):Pt=0);let Nt,kt,Bt,Wt,Xt,Ht,Qt,le,Se,de=L.isCompressedTexture?L.mipmaps[Pt]:L.image;if(_t!==null)Nt=_t.max.x-_t.min.x,kt=_t.max.y-_t.min.y,Bt=_t.isBox3?_t.max.z-_t.min.z:1,Wt=_t.min.x,Xt=_t.min.y,Ht=_t.isBox3?_t.min.z:0;else{let dn=Math.pow(2,-ut);Nt=Math.floor(de.width*dn),kt=Math.floor(de.height*dn),L.isDataArrayTexture?Bt=de.depth:L.isData3DTexture?Bt=Math.floor(de.depth*dn):Bt=1,Wt=0,Xt=0,Ht=0}yt!==null?(Qt=yt.x,le=yt.y,Se=yt.z):(Qt=0,le=0,Se=0);let ue=St.convert(lt.format),Gt=St.convert(lt.type),ge;lt.isData3DTexture?(Mt.setTexture3D(lt,0),ge=R.TEXTURE_3D):lt.isDataArrayTexture||lt.isCompressedArrayTexture?(Mt.setTexture2DArray(lt,0),ge=R.TEXTURE_2D_ARRAY):(Mt.setTexture2D(lt,0),ge=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,lt.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,lt.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,lt.unpackAlignment);let se=R.getParameter(R.UNPACK_ROW_LENGTH),en=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Qi=R.getParameter(R.UNPACK_SKIP_PIXELS),nn=R.getParameter(R.UNPACK_SKIP_ROWS),Ws=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,de.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,de.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Wt),R.pixelStorei(R.UNPACK_SKIP_ROWS,Xt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ht);let xe=L.isDataArrayTexture||L.isData3DTexture,fn=lt.isDataArrayTexture||lt.isData3DTexture;if(L.isDepthTexture){let dn=tt.get(L),Ye=tt.get(lt),je=tt.get(dn.__renderTarget),Ka=tt.get(Ye.__renderTarget);ht.bindFramebuffer(R.READ_FRAMEBUFFER,je.__webglFramebuffer),ht.bindFramebuffer(R.DRAW_FRAMEBUFFER,Ka.__webglFramebuffer);for(let Si=0;Si<Bt;Si++)xe&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,tt.get(L).__webglTexture,ut,Ht+Si),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,tt.get(lt).__webglTexture,Pt,Se+Si)),R.blitFramebuffer(Wt,Xt,Nt,kt,Qt,le,Nt,kt,R.DEPTH_BUFFER_BIT,R.NEAREST);ht.bindFramebuffer(R.READ_FRAMEBUFFER,null),ht.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(ut!==0||L.isRenderTargetTexture||tt.has(L)){let dn=tt.get(L),Ye=tt.get(lt);ht.bindFramebuffer(R.READ_FRAMEBUFFER,$u),ht.bindFramebuffer(R.DRAW_FRAMEBUFFER,Ku);for(let je=0;je<Bt;je++)xe?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,dn.__webglTexture,ut,Ht+je):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,dn.__webglTexture,ut),fn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ye.__webglTexture,Pt,Se+je):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ye.__webglTexture,Pt),ut!==0?R.blitFramebuffer(Wt,Xt,Nt,kt,Qt,le,Nt,kt,R.COLOR_BUFFER_BIT,R.NEAREST):fn?R.copyTexSubImage3D(ge,Pt,Qt,le,Se+je,Wt,Xt,Nt,kt):R.copyTexSubImage2D(ge,Pt,Qt,le,Wt,Xt,Nt,kt);ht.bindFramebuffer(R.READ_FRAMEBUFFER,null),ht.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else fn?L.isDataTexture||L.isData3DTexture?R.texSubImage3D(ge,Pt,Qt,le,Se,Nt,kt,Bt,ue,Gt,de.data):lt.isCompressedArrayTexture?R.compressedTexSubImage3D(ge,Pt,Qt,le,Se,Nt,kt,Bt,ue,de.data):R.texSubImage3D(ge,Pt,Qt,le,Se,Nt,kt,Bt,ue,Gt,de):L.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,Pt,Qt,le,Nt,kt,ue,Gt,de.data):L.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,Pt,Qt,le,de.width,de.height,ue,de.data):R.texSubImage2D(R.TEXTURE_2D,Pt,Qt,le,Nt,kt,ue,Gt,de);R.pixelStorei(R.UNPACK_ROW_LENGTH,se),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,en),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Qi),R.pixelStorei(R.UNPACK_SKIP_ROWS,nn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ws),Pt===0&&lt.generateMipmaps&&R.generateMipmap(ge),ht.unbindTexture()},this.initRenderTarget=function(L){tt.get(L).__webglFramebuffer===void 0&&Mt.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Mt.setTextureCube(L,0):L.isData3DTexture?Mt.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Mt.setTexture2DArray(L,0):Mt.setTexture2D(L,0),ht.unbindTexture()},this.resetState=function(){v=0,I=0,U=null,ht.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};function Dg(i,t){let n=new Uint8Array(65536);for(let r=0;r<128;r++)for(let o=0;o<128;o++){let a=2*(o+.5)/128-1,h=2*(r+.5)/128-1,c=Math.min(1,Math.hypot(a,h)),f=(M,y,E,v)=>Math.exp(-(((a-M)/E)**2+((h-y)/v)**2)),u=4*(o+r*128),d=.72+.25*h-.085*a-.17*c*c+.22*f(-.32,.2,.52,.53),l=.4*f(-.35,.45,.225,.18)+.47*f(-.41,.47,.106,.099)+.35*f(.77,.15,.105,.43)+.44*f(.24,.86,.49,.063),m=.32*f(.13,-.78,.7,.11)+.15*f(-.85,-.03,.1,.44),x=.54*Math.pow(c,14),g=d+(i?l+m+x:(l+x+m)*.27),p=.77+.16*h-.08*a-.16*c*c+.15*f(-.3,.25,.67,.47)+.5*l+.38*m+.29*x,_=t?[56+233*p,3+224*p,-49+176*p+90*l]:i?[51+228*g,-22+234*g,-74+190*g+90*l]:[43+211*g,22+221*g,16+224*g];for(let M=0;M<3;M++)n[u+M]=Math.max(0,Math.min(255,_[M]));n[u+3]=255}let s=new Qn(n,128,128);return s.colorSpace=ie,s.minFilter=s.magFilter=Ve,s.needsUpdate=!0,new Tr({matcap:s,vertexColors:!0,side:me})}function Mu(){return bu(!0)}function Su(){return bu(!1)}function bu(i){let t=new _e;t.name=i?"Cat abbot":"Sakyamuni";let{PI:e,sin:n,cos:s,sqrt:r,pow:o,abs:a,max:h}=Math,c=2*e,f=[-1,1],u=(N,k,st)=>new J(N,k,st),d=(N,k)=>Math.sign(N)*o(a(N),k),l=(N,k)=>Array.from({length:N},(st,dt)=>k(dt/(N-1))),m=(N,k,st)=>N+(k-N)*st,x=16775121,g=15905876,p=11889454,_=16777212,M=13974562,y=9052185,E=3478803,v=1406315,I=0,U=1,b=2,T=3,F=(i?[0,1,2]:[0,1,2,3]).map(()=>({p:[],c:[],ix:[]})),q=new Vt;function Z(N,k,st,dt,wt,it){let{p:R,c:ot,ix:ft}=F[N],pt=R.length/3;q.set(k);for(let ht=0;ht<=dt;ht++)for(let ct=0;ct<=st;ct++){let tt=ct/st,Mt=ht/dt,Ct=pt+ht*(st+1)+ct,bt=Ct+st+1,P=wt(tt,Mt),S=it?it(tt,Mt,P):1;R.push(P[0],P[1],P[2]),ot.push(q.r*S,q.g*S,q.b*S),ct<st&&ht<dt&&ft.push(Ct,Ct+1,bt,bt,Ct+1,bt+1)}}function Q(N,k,st,dt,wt=dt,it=dt,R=10){Z(N,k,R,Math.ceil(R*.62),(ot,ft)=>{let pt=c*ot,ht=e*(ft-.5);return[st[0]+dt*n(pt)*s(ht),st[1]+wt*n(ht),st[2]+it*s(pt)*s(ht)]})}function nt(N,k,st,dt,wt=16,it=6,R=1){let ot=new $e(st.map(ht=>u(...ht))),ft=ot.computeFrenetFrames(wt,!1),pt=ot.getSpacedPoints(wt);Z(N,k,it,wt,(ht,ct)=>{let tt=Math.round(ct*wt),Mt=typeof dt=="function"?dt(ct):dt;return pt[tt].clone().addScaledVector(ft.normals[tt],Mt*s(c*ht)).addScaledVector(ft.binormals[tt],Mt*R*n(c*ht)).toArray()})}function D(N,k,st,dt,wt,it,R=1){Z(N,k,48,6,(ot,ft)=>{let pt=st+it*s(ft*c);return[pt*n(ot*c),dt+it*n(ft*c),wt+R*pt*s(ot*c)]})}function H(N,k,st,dt=.72){Z(N,k,48,st.length-1,(wt,it)=>{let[R,ot]=st[Math.round(it*(st.length-1))];return[R*n(wt*c),ot,R*dt*s(wt*c)]})}H(I,g,[[0,0],[.748,0],[.797,.02],[.8,.042],[.773,.075],[.69,.099],[.63,.172],[.74,.258],[.725,.39],[0,.39]]),H(U,v,[[.77,.059],[.761,.093],[.72,.123],[.725,.148]]),D(I,x,.777,.06,0,.018,.72),D(I,_,.727,.126,0,.013,.72);for(let N=0;N<44;N++)Q(I,_,[.754*n(N*c/44),.091,.548*s(N*c/44)],.016,.017,.015,5);for(let N of[0,1]){let k=N?14:16;for(let st=0;st<k;st++){let dt=c*(st+(N?0:.5))/k,wt=(it,R,ot=0)=>{let ft=2*it-1,pt=N?R:1-R,ht=Math.sin(e*pt),ct=dt+ft*(.088*(1-pt)+.198*o(ht,.8)+.005),tt=(N?.68:.694)+.168*pt+.115*ht-.118*ft*ft*ht+.034*o(1-a(ft),5)*ht+ot,Mt=(N?.232:.273)+(N?.247:-.146)*pt+.008*ht*(1-ft*ft);return[tt*n(ct),Mt,.72*tt*s(ct)]};if(Z(I,N?x:g,8,8,wt,(it,R)=>.6+.4*(N?R:1-R)-.19*o(a(2*it-1),4)),N)for(let it of[.06,.94])nt(I,_,l(7,R=>wt(it,.15+.84*R,.007)),.006,7,4)}}if(H(U,y,[[.695,.353],[.735,.405],[.708,.443],[.59,.464],[0,.464]]),D(I,x,.71,.424,0,.017,.72),i)A();else{let N=F.map(k=>k.p.length);C(),F.forEach(({p:k},st)=>{for(let dt=N[st]+1;dt<k.length;dt+=3)k[dt]=.43+.925*(k[dt]-.43)})}function C(){let{exp:N,min:k}=Math,st=w=>N(-w*w),dt=w=>k(1,h(0,w)),wt=w=>O=>{let X=w.length-1,$=0;for(;$<X-1&&O>w[$+1][0];)$++;let[rt,et,gt,Et]=[w[h(0,$-1)],w[$],w[$+1],w[k(X,$+2)]],St=gt[0]-et[0],vt=dt((O-et[0])/St);return et.slice(1).map((Lt,j)=>{let At=j+1,It=(gt[At]-rt[At])*St/(gt[0]-rt[0]),Ft=(Et[At]-et[At])*St/(Et[0]-et[0]);return m(et[At],gt[At],vt*vt*(3-2*vt))+vt*(1-vt)*((1-vt)*It-vt*Ft)})},it=wt([[1.668,.001,.096,.098],[1.681,.076,.027,.181],[1.711,.132,-.08,.217],[1.755,.172,-.157,.231],[1.826,.21,-.195,.246],[1.91,.229,-.211,.25],[2.009,.231,-.22,.252],[2.096,.223,-.216,.251],[2.174,.204,-.196,.219],[2.24,.148,-.128,.152],[2.287,0,.004,.008]]),R=w=>1.952+.011*w-.016*n(w*e),ot=w=>2.016+.025*n(e*w*.98)-.012*w,ft=w=>1.791+.006*st((w-.32)/.25)+.012*w*w,pt=(w,O)=>{let X=a(w),$=(Et,St,vt,Lt)=>st((X-Et)/vt)*st((O-St)/Lt),rt=(X-.036)/.126,et=R(rt),gt=ft(X/.075);return .02*$(.121,1.876,.075,.062)+.011*$(.026,1.804,.093,.05)+.016*$(.01,1.731,.065,.033)-.005*$(.03,1.754,.051,.009)-.025*$(.098,1.971,.068,.041)+.013*$(.09,et+.016,.051,.02)-.006*$(.096,et,.051,.005)+.014*$(.092,ot((X-.019)/.173),.075,.028)+.042*$(0,1.929,.032,.09)+.047*$(0,1.876,.031,.032)+.032*$(.036,1.867,.019,.018)-.007*$(.027,1.851,.012,.006)+.006*$(.013,1.829,.007,.016)+.014*$(.02,gt+.011,.042,.01)+.015*$(.014,gt-.011,.042,.012)-.008*$(.064,1.803,.014,.014)},ht=(w,O,X=0)=>{let[$,rt,et]=it(O),gt=r(h(0,1-(w/h(.001,$))**2)),Et=m(rt,et,.5+.5*gt)+gt*pt(w,O)+X;return[w,O-.085*Et,Et+.085*(O-1.915)]};for(let w of[!0,!1])Z(T,x,w?76:18,w?78:23,(O,X)=>{let $=1.668+X*.619,rt=(O-.5)*e,[et,gt,Et]=it($),St=n(rt)*et;if(w)return ht(St,$);let vt=m(gt,Et,.5-.5*s(rt));return[St,$-.085*vt,vt+.085*($-1.915)]},(O,X,$)=>.94+.06*n(X*e)-.24*st((X-.01)/.074));let ct=3152663,tt=2306375;for(let w of f){let O=($,rt,et,gt=U)=>{nt(gt,$,l(18,Et=>ht(...et(Et))),Et=>rt*n(Et*e)**.54,20,6)};O(ct,.0055,$=>[w*(.033+$*.131),R($),.003]),O(10311454,.0025,$=>[w*(.043+$*.114),R($)+.016*n($*e),.002]),O(4991774,.0059,$=>[w*(.016+.173*$),ot($),.003]),O(7945494,.0033,$=>[w*(.016+$*.026),1.852+.004*n(e*$),.003]);let X=($,rt)=>{let et=o(n(rt*e),.34),gt=(.029+.021*rt-.008*n(c*rt))*et,Et=.213+.044*rt+gt*n($)+.007*n(e*rt),St=.022+.037*et*s($)-.073*(rt-.5)-.021*st((rt-.68)/.18)*h(0,s($))**4;return[w*Et,1.674+.342*rt,St]};Z(T,x,18,17,($,rt)=>X(($-.5)*c,rt)),nt(I,x,l(15,$=>X(-.2+1.31*n($*e),.37+.59*$)),$=>.009*n($*e)**.35,18,6),nt(T,g,l(14,$=>X(-.41+.87*n($*e),.26+.59*$)),$=>.006*n($*e)**.44,15,6)}for(let w of f)Z(U,w>0?10042147:13065529,32,5,(O,X)=>{let $=a(O*2-1),rt=w*X*(w>0?.014:.017)*o(n(e*O),.75);return ht((O-.5)*.141,ft($)+rt,.0024)});nt(U,6760220,l(18,w=>ht((w-.5)*.15,ft(a(w*2-1)),.004)),w=>.0028*n(e*w),18,5),Q(I,_,ht(0,2.038,.004),.015,.015,.01,14),Q(U,11215892,ht(0,2.038,.012),.009,.009,.005,10);let Mt=(w,O)=>{let X=h(0,s(w)),$=k(0,s(w)),rt=1.981+.123*X**.51+.127*$+.017*n(e*X)**2,et=O*1.57;return[.246*s(et)*(.997+.033*n(e*O))*n(w),m(rt,2.319,n(et)),.008+.008*O+.279*s(et)*s(w)]};Z(U,tt,44,14,(w,O)=>Mt((w-.5)*c,O));for(let w=0;w<6;w++){let O=[23,22,21,19,15,11][w];for(let X=0;X<O;X++){let $=(X+.5*(w%2))*c/O,rt=w*.145,et=Mt($,rt);Q(U,w%2===0?3424861:3030614,et,.037,.035+.008*(1-s($)),.037,6)}}Q(U,tt,[0,2.303,.025],.14,.102,.148,18);for(let w=0;w<3;w++){let O=[14,11,7][w],X=[.128,.106,.062][w];for(let $=0;$<O;$++){let rt=($+w*.5)*c/O;Q(U,3294045,[X*n(rt),2.323+w*.039,.027+X*s(rt)],.032,.032,.032,6)}}Q(I,x,[0,2.416,.03],.054,.033,.055,14),Q(U,10690833,[0,2.438,.03],.037,.026,.037,14);let Ct=wt([[.56,.421,.268],[.8,.379,.251],[1,.339,.247],[1.174,.349,.239],[1.343,.393,.248],[1.452,.409,.217],[1.514,.371,.184],[1.542,.264,.174],[1.575,.17,.161],[1.62,.152,.157],[1.691,.149,.157],[1.788,.173,.164]]),bt=(w,O,X=0)=>{let[$,rt]=Ct(O),et=s(w),gt=O+.025*et,Et=.0045*(st((gt-1.591)/.009)+st((gt-1.627)/.009)+st((gt-1.662)/.009));return[($+X-Et)*n(w),O,-.021+(rt+X-Et)*et+h(0,et)*(.022*st((O-1.393)/.083)*st((a(w)-.445)/.51)+.01*st((O-1.482-.064*a(w))/.029)-.011*st(w/.123)*st((O-1.51)/.05))]};Z(T,x,40,42,(w,O)=>bt((w-.5)*c,1.14+.635*O**.65),(w,O,X)=>.88+.115*O-.6*dt((X[1]-1.574)*7));let P=(w,O,X=0)=>{let $=h(0,s(w)),rt=1.541-.228*$**2.36+.153*n(w)*$-.012*(1-$),et=m(.64,rt,O),gt=(1-O)*5.28+.04*n(7*w)+.18*(1-O)*n(w*2),Et=.019*n(gt*c)+.005*n(gt*c*2+.5);return bt(w,et,.042+X+Et*(.35+$*.65)+.013*n(9*w+.94*O))};Z(I,16767890,48,47,(w,O)=>P((w-.5)*c,O),(w,O)=>.81+.19*n((1-O)*5.28*c));let S=(w,O=g,X=30,$=.061)=>{Z(I,O,X,5,(et,gt)=>w(et,$*gt,.006+.008*n(gt*e)));let rt=(et,gt)=>w(et,$*gt,.017);Z(U,10236187,X,2,(et,gt)=>rt(et,.156+.598*gt)),Z(I,16768384,X*2,2,(et,gt)=>{let Et=.47+.158*s(e*X*et);return w(et,$*(Et+.069*(gt-.5)),.019)});for(let et of[0,.125,.878]){let gt=et===.125;nt(gt?U:I,gt?y:_,l(X,Et=>w(Et,$*et,.012)),gt?.003:.006,X,5)}};S((w,O,X)=>P((w-.5)*3.5,1-O,X),16766852,40,.072);for(let w of f){let O=(X,$,rt=0)=>{let et=1-$,gt=w>0,Et=w*(m(gt?-.87:.2,1.62,et**1.55)+X*(.87-.38*$)),St=m(1.499,.69,$)-.065*X*$+.047*n(e*$)*X,vt=.08+.017*(gt?1:0)+.041*n(e*X)**.7+.018*n(c*(X*2.55+.25*$))*n(e*X)**.6;return bt(Et,St,(vt+rt)*(.42+.58*n(e*$)**.55)*dt(12*$))};Z(I,w>0?16770994:16766346,19,30,(X,$)=>O(X,$),(X,$)=>.73+.27*n(X*e)),S((X,$,rt)=>O($,X,rt),16764023,30,.135)}Z(I,16769184,60,17,(w,O)=>{let X=(w-.5)*c,$=e*(O-.5),rt=d(n($),.83),et=o(h(0,s($)),.61),gt=n(X),Et=.013*s(X*12-rt*2)+.012*n(X*19+rt)+.021*s(e*rt*2.8+gt*6);return[(.756*et+Et*et)*gt,.603+.186*rt+.023*s(2*X),(.47+Et)*et*s(X)]},(w,O)=>.66+.33*O);for(let w of f){Z(I,16771505,22,30,($,rt)=>{let et=($-.5)*c,gt=n(rt*e)**.61,Et=.726*s(rt*2.02),St=.058+.405*n(rt*e*.625),vt=rt+.05*s(et)-.046*n(et),Lt=gt*(.189+.021*s(vt*c*5.1)-.032*rt+.008*s(5*et+3*rt));return[w*(Et+.108*gt*s(et)),.583+.063*rt+Lt*n(et)+.041*n(e*rt),St+Lt*s(et)]},($,rt)=>.83+.13*n($*c)),Z(T,x,18,18,($,rt)=>{let et=($-.5)*c,gt=(.071+.011*n(e*rt*3))*n(e*rt)**.55;return[w*(.154+.366*rt),.744+.025*n(e*rt)+.051*rt+gt*n(et),.367-.095*rt+1.25*gt*s(et)]});for(let $=0;$<5;$++){let rt=$/4,et=.021-.006*rt;Q(T,x,[w*(.482-.051*rt),.811-.041*rt,.244+.136*rt],.045-.008*rt,et,et,8)}}let at=(w,O,X=0)=>{let $=w*2-1,rt=n(e*O),et=(.027*n(5.7*e*$+.34*O)+.009*s(11.4*e*$+.74*O))*(1-.43*O);return[(.418-.24*O)*$,.442+.426*O+.029*a($)+.024*s(4*$)*O-.019*et,.573+.089*rt-.16*O**6-.13*$*$*(1-.48*O)+et+X]};Z(I,16768916,54,16,at,(w,O)=>.797+.172*n(5.7*e*(2*w-1)+.34*O)),S(at,16765553,54,.112);for(let w of f){let O=w===-1,X=new $e([u(w*.274,1.487,-.019),u(w*.401,1.377,.006),u(w*.475,1.146,.065),u(w*.487,.944,.163),...O?[u(-.461,.912,.272),u(-.392,.998,.386),u(-.343,1.144,.419)]:[u(.462,.879,.277),u(.365,.878,.372),u(.239,.89,.433)]]),$=(rt,et,gt=0)=>{let Et=(rt-.5)*c,St=(.109+.067*n(e*et)**.63+.021*et+.015*s(6*Et+2*et)+.007*n(10*Et+et)+.008*n(18*et+2*Et))*k(1,r(et*7)),vt=X.getPoint(et),Lt=X.getTangent(et),j=u().crossVectors(Lt,u(0,0,1)).normalize(),At=u().crossVectors(j,Lt),It=.117*st((et-.59)/.216)+.03*et;return vt.addScaledVector(j,(St+gt)*n(Et)).addScaledVector(At,(St+gt)*s(Et)).add(u(0,-It*(1-.39*s(Et)),0)).toArray()};Z(I,16768669,28,32,(rt,et)=>$(rt,et),(rt,et)=>.799+.19*s(6*(rt-.5)*c+2*et)),Z(I,10638883,36,5,(rt,et)=>$(rt,1,-.183*et)),S((rt,et,gt)=>$(rt,1-et,gt),16761705,40,.079)}let mt=(w,O,X,$,rt=0)=>{Z(T,x,20,12,(et,gt)=>{let Et=(et-.5)*c,St=(gt-.5)*e,vt=O*d(s(St)*n(Et),.7),Lt=X*d(n(St),.81);return[w[0]+vt*s(rt)-Lt*n(rt),w[1]+Lt*s(rt)+vt*n(rt),w[2]+$*d(s(St)*s(Et),.74)]})},Y=(w,O=.021)=>{nt(T,x,w,X=>O*(1-.24*X+.068*s(4*e*X)),13,8),Q(T,x,w.at(-1),O*.78,O*.78,O*.78,8)};nt(T,x,[[-.364,.978,.401],[-.342,1.107,.426],[-.332,1.216,.435]],w=>.084-.029*w,12,16),mt([-.334,1.272,.445],.087,.113,.043,-.021);for(let w=0;w<4;w++){let O=-.394+w*.039,X=[1.473,1.514,1.534,1.514][w];Y([[O,1.321,.442],[O-.004,1.393,.444],[O+.002,X-.042,.456],[O+.011,X,.473]],.0205+6e-4*w)}Y([[-.291,1.234,.453],[-.25,1.286,.467],[-.222,1.339,.487],[-.222,1.376,.502]],.029),nt(T,x,[[.349,.886,.367],[.238,.884,.441],[.111,.9,.469]],w=>.077-.021*w,12,16),mt([.077,.896,.487],.113,.043,.082,.027);for(let w=0;w<4;w++){let O=.436+.037*w,X=[-.156,-.179,-.164,-.133][w];Y([[.015,.892,O],[-.047,.893,O+.007],[X+.044,.909,O+.014],[X,.932,O+.009]],.0195)}Y([[.134,.897,.531],[.079,.92,.563],[.032,.954,.576],[-.001,.973,.576]],.026)}function A(){let k=new $e([u(.38,.56,-.12),u(.68,.555,-.01),u(.846,.647,.055),u(.936,.85,.08),u(.902,1.009,.089),u(.801,1.03,.102),u(.77,.942,.131)]).getPoints(42).map(ot=>ot.toArray());nt(I,x,k,ot=>.089-.023*ot,40,14),Q(I,x,k.at(-1),.067);for(let ot of[13,22,31])nt(I,g,k.slice(ot,ot+3),.092-ot*54e-5,3,12);Z(U,M,54,18,(ot,ft)=>{let pt=ot*c,ht=e*(ft-.5),ct=o(h(0,s(ht)),.67),tt=.032*s(11*pt+2*ht)+.016*s(18*pt+n(ht*3));return[.705*ct*n(pt),.618+.202*d(n(ht),.76)-.038*s(2*pt)*ct,.03+(.478+tt)*ct*s(pt)]},(ot,ft)=>.56+.44*ft+.12*s(11*c*ot+ft*5));for(let ot of f){let ft=(ht,ct,tt)=>[ot*ht,ct,tt],pt=[ft(.685,.603,.122),ft(.61,.55,.273),ft(.43,.509,.414),ft(.253,.487,.498),ft(0,.478,.528)];nt(I,x,pt,.021),nt(I,g,pt.map(([ht,ct,tt])=>[ht,ct+.045,tt+.013]),.008),Z(I,x,24,12,(ht,ct)=>{let tt=ht*c,Mt=(ct-.5)*e,Ct=.139*d(n(tt)*s(Mt),.86);return[ot*(.389+Ct),.695+.084*n(Mt)+.17*Ct,.456+.079*s(tt)*s(Mt)-.42*Ct]});for(let ht=0;ht<2;ht++)nt(I,p,l(5,ct=>ft(.35+.067*ht+.016*ct,.711-.067*ct+ht*.008,.547-.026*ht)),.005,5,5)}let st=(ot,ft,pt=0)=>{let ht=1-.47*ft*ft+.032*n(12*ot+3.1*ft)*n(e*ft);return[(.51*ht+pt)*n(ot),.624+.85*ft,(.372*ht+pt)*s(ot)+.008]};Z(U,M,42,18,(ot,ft)=>st((ot-.5)*c,ft),(ot,ft)=>.84-.28*o(ft,6)+.11*n(12*c*ot+3.1*ft));for(let ot of f){let ft=(pt,ht)=>st(ot*(1.12-1.78*pt+ht),.963-.841*pt,.024+(ot>0?.018:0));Z(U,ot<0?14975014:11151644,6,24,(pt,ht)=>ft(ht,(pt-.5)*.49));for(let pt of[-1,1])nt(I,x,l(20,ht=>ft(ht,pt*.242)),.014,25)}for(let ot of f){let ft=new $e([u(ot*.21,1.31,.014),u(ot*.408,1.15,.121),u(ot*.485,.933,.213),u(ot*.42,.81,.343),u(ot*.26,.871,.404),u(ot*.19,.943,.442)]),pt=(ct,tt,Mt=0)=>{let Ct=c*ct,bt=.155+.066*n(e*tt)-.014*tt+.016*n(6*Ct+3*tt)*n(e*tt)+Mt,P=ft.getPoint(tt),S=u(ot*s(tt*e-.32),n(tt*e-.32),0),at=ft.getTangent(tt);S.addScaledVector(at,-S.dot(at)).normalize();let mt=u().crossVectors(at,S);return P.addScaledVector(S,bt*s(Ct)).addScaledVector(mt,bt*n(Ct)).toArray()};Z(U,M,26,22,(ct,tt)=>pt(ct,tt),(ct,tt)=>.81+.16*n(c*6*ct+3*tt)),Z(I,x,32,6,(ct,tt)=>pt(ct,.905+tt*.095,.007+.005*n(tt*e))),Z(U,y,32,3,(ct,tt)=>pt(ct,.999,-tt*.135));for(let ct of[.86,.973])nt(I,_,l(25,tt=>pt(tt,ct,.012)),.009,32,5);nt(I,x,[[ot*.243,.828,.413],[ot*.188,.945,.451],[ot*.106,1.074,.519]],.074,9,10);let ht=(ct,tt)=>{let Mt=.103*o(h(0,n(tt*e)),.44);return[ot*(.082+.114*o(1-tt,3)+Mt*n(ct)),.892+.389*tt,.445+.078*n(e*tt*.7)+Mt*s(ct)]};Z(I,x,22,15,(ct,tt)=>ht(c*ct,tt),(ct,tt)=>.83+.17*tt);for(let ct of[-1,1])nt(I,p,l(7,tt=>ht(ct*.357,.985-tt*.21)),tt=>.006*n(e*tt),8,5)}let dt=new $e([u(-.285,1.354,.19),u(-.383,1.235,.331),u(-.402,1.042,.468),u(-.343,.86,.562),u(0,.676,.582),u(.343,.86,.562),u(.402,1.042,.468),u(.383,1.235,.331),u(.285,1.354,.19)]);nt(U,E,dt.getPoints(30).map(ot=>ot.toArray()),.015,38,5);let wt=dt.getSpacedPoints(22);wt.forEach((ot,ft)=>{let pt=ft===11?.061:.043;Q(ft===11?I:U,ft===11?_:ft%6===2?v:5710103,ot.toArray(),pt,pt,pt,10),ft<22&&Q(I,_,ot.clone().lerp(wt[ft+1],.5).toArray(),.016,.016,.016,6)}),Q(U,v,[0,.676,.634],.034,.034,.016);for(let ot=-3;ot<=3;ot++)nt(U,ot%3===0?y:M,[[0,.628,.583],[ot*.012,.562,.584],[ot*.017,.477,.564]],.011,6,4);Q(I,x,[0,.598,.582],.046,.021,.043);let it=(ot,ft)=>{let pt=(ft-1.755)/.444,ht=.597*(1-.1*pt+.04*Math.exp(-10*(pt+.28)**2)),ct=o(h(0,1-o(a(pt),2.34)-o(a(ot/ht),2.25)),1/2.25),tt=(Mt,Ct,bt,P)=>Math.exp(-(((a(ot)-Mt)/bt)**2+((ft-Ct)/P)**2));return .03+ct*(.458+.05*tt(.085,1.622,.122,.077)+.041*tt(.29,1.655,.155,.103)+.023*tt(0,1.72,.088,.114))};Z(I,x,68,36,(ot,ft)=>{let pt=(ot-.5)*c,ht=d(n((ft-.5)*e),2/2.34),tt=.597*(1-.1*ht+.04*Math.exp(-10*(ht+.28)**2))*d(n(pt),2/2.25)*o(h(0,1-o(a(ht),2.34)),1/2.25),Mt=1.755+.444*ht;return[tt,Mt,s(pt)>=0?it(tt,Mt):.06-it(tt,Mt)]},(ot,ft)=>.74+.26*Math.min(1,ft*2.5));function R(ot,ft,pt,ht=U){let ct=ot.map(([tt,Mt])=>[tt,Mt,it(tt,Mt)+.004]);nt(ht,ft,ct,tt=>pt*o(h(0,n(e*tt)),.39),16,7)}for(let ot of f){let ft=(ct,tt)=>{let Mt=ct*c,Ct=.227*o(1-tt,.72)+.002,bt=.367+.132*tt+Ct*n(Mt),P=.017+.051*tt+(.149*o(1-tt,.59)+.004)*s(Mt);return[ot*bt,1.924+.407*tt+.065*n(Mt)*(1-tt),P]};Z(I,x,22,15,ft);let pt=(ct,tt)=>{let Mt=n(e*tt)**.56,Ct=(ct-.5)*2.03*Mt,bt=.213+.652*tt,[P,S,at]=ft(Ct/c,bt);return[P,S,at+.009+.009*(2*ct-1)**2]};Z(U,13851712,16,18,pt,(ct,tt)=>.6+.37*tt+.15*(ct-.5));for(let ct of[0,1])nt(I,_,l(12,tt=>pt(ct,tt)),tt=>.013*o(n(tt*e),.5),16,5);let ht=(ct,tt,Mt,Ct)=>R(ct.map(([bt,P])=>[ot*bt,P]),tt,Mt,Ct);ht([[.097,1.814],[.151,1.782],[.246,1.77],[.332,1.788],[.373,1.819]],E,.022),ht([[.141,1.881],[.208,1.911],[.3,1.89]],g,.013,I),ht([[0,1.658],[.009,1.614],[.06,1.582],[.122,1.589],[.166,1.628]],E,.014);for(let ct=0;ct<3;ct++){let tt=1.636+(ct-1)*.046;ht([[.306,tt],[.405,tt+(ct-1)*.013],[.527,tt+(ct-1)*.043]],9191707,.009)}ht([[.184,2.153],[.143,2.07],[.117,2.018]],g,.027,I)}R([[0,2.19],[0,2.105],[0,1.993]],g,.032,I),Z(U,6758680,24,12,(ot,ft)=>{let pt=.07*o(h(0,n(e*ft)),.44)*(.54+.78*ft);return[pt*n(c*ot),1.63+.075*ft,.536+pt*.55*s(c*ot)]}),Q(I,_,[-.019,1.684,.568],.012,.005,.007,8)}let G=1.493,K=(N,k,st)=>[k*n(N),G+k*s(N),st];function xt(N,k,st,dt=-.536,wt=I){Z(wt,st,84,6,(it,R)=>K(c*it,N+k*s(c*R),dt+k*n(c*R)))}if(!i){let N=(k,st,dt)=>[st*n(k),1.878+st*s(k),dt];for(let k of[.513,.547])Z(I,x,72,6,(st,dt)=>N(st*c,k+.009*n(dt*c),-.481+.009*s(c*dt)));for(let k=0;k<72;k++){let st=k*c/72;Z(b,k%3===0?16767609:15115589,1,1,(dt,wt)=>N(st+(dt-.5)*.015,.392+wt*(k%3===0?.204:.157),-.478))}}xt(.742,.025,g),xt(.781,.009,16770713,-.514,b),xt(.961,.022,x),xt(.992,.007,16768417,-.535,b);for(let N=0;N<40;N++){let k=N*c/40,st=(it,R)=>{let ot=2*it-1,ft=n(R*e);return K(k+.053*R+.078*ot*ft**.74,.776+.188*R,-.533+.048*ft*(1-a(ot)))};Z(I,N%2===0?x:g,4,7,st,(it,R)=>.63+.37*(1-a(2*it-1))),nt(b,16772522,l(7,it=>st(.5,it)),.0045,6,3);let dt=N%5===0?.123:N%2===0?.08:.053;Z(I,x,3,4,(it,R)=>K(k+.008*R+(it-.5)*.054*o(1-R,.85),.958+dt*R,-.528+.018*n(e*it))),Q(b,16771494,K(k,.963+dt,-.52),.01,.01,.01,5),Q(I,_,K(k,.739,-.51),.019,.019,.019,5)}for(let[N,k]of F.entries()){let st=new jt;st.setAttribute("position",new zt(k.p,3)),st.setAttribute("color",new zt(k.c,3)),st.setIndex(k.ix),st.computeVertexNormals();let dt=N===b?new ye({vertexColors:!0,side:me}):Dg(N===I,N===T),wt=new Jt(st,dt);wt.name=["Carved gilt","Vermilion and jade","Halo inlay","Brushed gold"][N],t.add(wt)}let V=new Fn(1.07,80),z=new Uint8Array(9216*4);for(let N=0;N<9216;N++){let k=Math.hypot(N%96-47.5,Math.floor(N/96)-47.5)/48,st=Math.min(1,.32*(1-k*k)+.62*Math.exp(-(((k-.76)/.17)**2)));z.set([255,145,33,Math.round(255*h(0,st)*Math.min(1,h(0,1-k)*10))],4*N)}let W=new Qn(z,96,96);W.minFilter=W.magFilter=Ve,W.colorSpace=ie,W.needsUpdate=!0;let B=new Jt(V,new ye({map:W,transparent:!0,opacity:.56,depthWrite:!1,blending:ki}));return B.position.set(0,G,-.595),B.name="Halo bloom",t.add(B),t}function Wa(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,h=new jt,c=0;for(let f=0;f<i.length;++f){let u=i[f],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let l in u.attributes){if(!n.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+l+'" attribute exists among all geometries, or in none of them.'),null;r[l]===void 0&&(r[l]=[]),r[l].push(u.attributes[l]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let l in u.morphAttributes){if(!s.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[l]===void 0&&(o[l]=[]),o[l].push(u.morphAttributes[l])}if(t){let l;if(e)l=u.index.count;else if(u.attributes.position!==void 0)l=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;h.addGroup(c,l,f),c+=l}}if(e){let f=0,u=[];for(let d=0;d<i.length;++d){let l=i[d].index;for(let m=0;m<l.count;++m)u.push(l.getX(m)+f);f+=i[d].attributes.position.count}h.setIndex(u)}for(let f in r){let u=Tu(r[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;h.setAttribute(f,u)}for(let f in o){let u=o[f][0].length;if(u===0)break;h.morphAttributes=h.morphAttributes||{},h.morphAttributes[f]=[];for(let d=0;d<u;++d){let l=[];for(let x=0;x<o[f].length;++x)l.push(o[f][x][d]);let m=Tu(l);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;h.morphAttributes[f].push(m)}}return h}function Tu(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let f=i[c];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*e}let o=new t(r),a=new Ee(o,e,n),h=0;for(let c=0;c<i.length;++c){let f=i[c];if(f.isInterleavedBufferAttribute){let u=h/e;for(let d=0,l=f.count;d<l;d++)for(let m=0;m<e;m++){let x=f.getComponent(d,m);a.setComponent(d+u,m,x)}}else o.set(f.array,h);h+=f.count*e}return s!==void 0&&(a.gpuType=s),a}function ml(i,t){let e=t?.renderer??new Bs({canvas:i,alpha:!0,antialias:!0});t||e.setClearColor(0,0);let n=t?.group??new Pi,s=new Bi(-3,3,2,-2,.1,30),r=(Y,w,O)=>new J(Y,w,O),{sin:o,cos:a,PI:h,abs:c,sqrt:f,pow:u}=Math,d=2*h,l=(Y=n)=>{let w=new _e;return Y.add(w),w},m=l(),x=l(),g=l(),p=l(g),_=(Y,w=.42,O=0)=>new Ui({color:Y,roughness:w,metalness:O}),M=_(16168013,.26,.45),y=_(16765834,.29,.3),E=_(13510178),v=_(9243934),I=_(10493972,.26),U=_(3543560),b=_(7286284,.49),T=new ye({color:2624774}),F=_(11954480,.32),q=_(11228960,.33),Z=_(15178568,.4),Q=_(16771003,.85);function nt(Y,w,O,X=0,$=0,rt=0){let et=new Jt(w,O);return et.position.set(X,$,rt),Y.add(et),et}function D(Y,w,O,X,$=X,rt=X){let et=nt(Y,new xn(1,24,16),w,...O);return et.scale.set(X,$,rt),et}function H(Y,w,O,X,$=!1,rt=18){let et=new $e(O.map(gt=>r(...gt)),$);return nt(Y,new Di(et,rt,X,6,$),w)}function C(Y,w,O,X,$){let rt=[],et=[],gt=[];for(let St=0;St<=X;St++)for(let vt=0;vt<=O;vt++){let Lt=vt/O,j=St/X;if(rt.push(...$(Lt,j)),et.push(Lt,j),vt<O&&St<X){let At=St*(O+1)+vt,It=At+O+1;gt.push(At,It,At+1,At+1,It,It+1)}}let Et=new jt;return Et.setAttribute("position",new zt(rt,3)),Et.setAttribute("uv",new zt(et,2)),Et.setIndex(gt),Et.computeVertexNormals(),w.side=me,nt(Y,Et,w)}function A(Y,w,O){let X=document.createElement("canvas");X.width=Y,X.height=w,O(X.getContext("2d"));let $=new be(X);return $.colorSpace=ie,$.anisotropy=Math.min(4,e.capabilities.getMaxAnisotropy()),$}let G={value:.13},K=Y=>{Y.uniforms.occlusion=G,Y.vertexShader=`varying vec3 timber;
`+Y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 timber=position;`),Y.fragmentShader=`uniform float occlusion; varying vec3 timber;
`+Y.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec3 p = timber;
      float bends = sin(3.7*p.x + 1.8*p.z) + 0.53*sin(p.x*7.0+4.0*p.z) + sin(3.1*p.z);
      float growth = length(vec2(p.y + 0.19*p.x + 0.046*bends + .57, p.z*.83 + .09*sin(p.x*4.))) * 34.;
      growth += .70*sin(growth*.41)+.118*sin(3.*growth+.4*p.x)+.24*sin(5.*p.z+7.*p.y+14.*p.x)+.053*sin(growth*6.+39.*p.z);
      float veins = .5+.5*sin(growth*3.5+.6*sin(3.*p.x+8.*p.z));
      float fw = fwidth(growth);
      float ring = .085*sin(growth)+.067*cos(growth*.61)-.215*pow(veins, 7.)*(1.-smoothstep(.22,.9,fw));
      ring += .045*sin(growth*7.0+sin(13.*p.x))*(1.-smoothstep(.1,.5,fw));
      diffuseColor.rgb *= 1.+ring;
      float mallet = 1.-smoothstep(.0,.45,length(p-vec3(-.113,2.55,-.087)));
      diffuseColor.rgb *= 1.-mallet*occlusion;
      diffuseColor.rgb *= mix(vec3(.53,.33,.28),vec3(1.),smoothstep(.48,1.43,p.y));
    `)};F.onBeforeCompile=q.onBeforeCompile=K;let xt=_(16777215,.49,.1);xt.map=A(1024,512,Y=>{Y.fillStyle="#bd1420",Y.fillRect(0,0,1024,512);for(let w=0;w<2;w++){Y.save(),Y.translate(w*512,0);let O=Y.createLinearGradient(0,0,512,0);for(let[X,$]of[[0,"#730918"],[.12,w?"#df261c":"#a81020"],[.55,w?"#ee3320":"#c11522"],[.93,w?"#c51220":"#961025"],[1,"#720b18"]])O.addColorStop(X,$);Y.fillStyle=O,Y.fillRect(0,0,512,512),Y.strokeStyle="#ffa849",Y.lineWidth=5,Y.strokeRect(8,-10,496,540);for(let[X,$,rt]of[[256,271,1],[73,116,.48],[439,116,.48],[75,431,.48],[437,431,.48]]){Y.save(),Y.translate(X,$),Y.scale(rt,rt),Y.fillStyle=w?"#ffbd4c":"#e6933b",Y.strokeStyle=Y.fillStyle,Y.lineWidth=7;for(let et=0;et<8;et++)Y.rotate(h/4),Y.beginPath(),Y.moveTo(0,-42),Y.bezierCurveTo(-66,-82,-3,-119,0,-149),Y.bezierCurveTo(3,-119,66,-82,0,-42),Y.fill(),Y.beginPath(),Y.moveTo(57,-107),Y.bezierCurveTo(17,-168,104,-204,126,-151),Y.bezierCurveTo(135,-117,84,-120,100,-146),Y.stroke(),Y.beginPath(),Y.arc(21,-174,9,0,d),Y.fill();Y.beginPath(),Y.arc(0,0,28,0,d),Y.fill(),Y.restore()}Y.restore()}for(let w=0;w<512;w+=4)Y.fillStyle="#ffcc6930",Y.fillRect(0,w,1024,1)}),xt.map.wrapS=xt.map.wrapT=pi,xt.map.repeat.set(5,3),xt.map.offset.y=.12;let z=C(m,xt,160,36,(Y,w)=>{let O=Y*d-.5*h,X=w*d-h,$=u(.5+.5*a(10*Y*d),6),rt=1.17+(.616-.035*$)*a(X);return[rt*a(O),.375+(.365-.025*$)*o(X),rt*o(O)]}),W=z.geometry.attributes.position,B=[];for(let Y=0;Y<W.count;Y++){let w=W.getX(Y),O=W.getY(Y),X=W.getZ(Y),$=Math.hypot(w+.08,X-.05),rt=_i.smoothstep($,.7,1.45)*.77+.23,et=_i.smoothstep(O,0,.4)*.5+.5;B.push(rt*et,rt*et,rt*et)}z.geometry.setAttribute("color",new zt(B,3)),xt.vertexColors=!0;let N=(Y,w)=>Array.from({length:64},(O,X)=>[Y*a(X*d/64),w,Y*o(X*d/64)]);H(m,M,N(1.771,.348),.021,!0,128),H(m,y,N(1.769,.387),.012,!0,128),H(m,v,N(1.768,.315),.017,!0,128),D(m,_(5179408,.85),[0,.358,0],1.05,.311,1.05);for(let Y of[-1,1]){let w=Y*1.395,O=1.14;H(m,M,[[w*.91,.45,O*.97],[w,.374,O],[w*1.043,.37,O+.05]],.034),D(m,v,[w,.34,O],.108),D(m,M,[w,.37,O+.012],.111,.055,.111);for(let X=0;X<15;X++){let $=X/14-.5;H(m,X%4===0?M:E,[[w+$*.13,.317,O],[w+$*.18+Y*.063,.167,O+.08],[w+$*.28+Y*.125,.06,O+.17],[w+$*.37+Y*.19,.048,O+.25+.035*a(X*2.7)]],.024,!1,8)}}let k=(Y,w,O=1)=>[O*1.115*a(w)*o(Y),1.52+O*1.008*o(w),O*(-1.094*a(w)*a(Y)+.1*(1-o(w)))];for(let Y of[-1,1]){let w=function(O){let X=c((O-.5)*d),$=Math.max(0,(X-1.425)/.19),rt=Math.min(1,X/1.61),et=(.065+.032*rt+.092*u(rt,5))*f(Math.max(0,1-$*$));return .239-.262*rt*rt+Y*et};var at=w;C(x,F,192,52,(O,X)=>k((O-.5)*d,w(O)*(1-X)+Y*h*.5*X)),C(x,q,192,5,(O,X)=>k((O-.5)*d,w(O)-Y*.022*o(X*1.57),1-.028*(1-a(X*1.57)))),C(x,T,192,3,(O,X)=>k((O-.5)*d,w(O)-Y*(.022-.006*X),.972-.155*X))}D(x,_(1640710,1),[0,1.52,.1],.919,.87,.903);let st=[0,1.14,1.56];for(let Y of[-1,1]){let w=St=>St.map(([vt,Lt,j])=>[Y*vt,Lt,j]),O=(St,vt,Lt)=>H(x,St,w(vt),Lt),X=(St,vt,Lt,j,At)=>D(x,St,w([vt])[0],Lt,j,At),$=new $e(w([[.38,2.332,.38],[.535,2.147,.635],[.673,1.893,.82],[.71,1.586,1.035],[.61,1.32,1.266],[.445,1.154,1.44],[.254,1.08,1.505],[.088,1.07,1.51]]).map(St=>r(...St))),rt=$.computeFrenetFrames(48,!1);C(x,q,48,24,(St,vt,Lt=0)=>{let j=Math.round(St*48),At=d*vt,It=.189+.044*a(9*St)-.185*u(1-St,12)+.049*St;return $.getPointAt(St).addScaledVector(rt.normals[j],(It+Lt)*a(At)).addScaledVector(rt.binormals[j],(.79*It+Lt)*o(At)).toArray()}),O(Z,[[.33,2.373,.365],[.525,2.261,.604],[.734,1.963,.919],[.814,1.65,1.157],[.73,1.396,1.366],[.53,1.249,1.52]],.034),O(b,[[.33,2.357,.366],[.485,2.265,.602],[.673,1.975,.961],[.74,1.662,1.178],[.674,1.399,1.413],[.501,1.272,1.526]],.022);let gt=(St,vt,Lt)=>k(Y*(h-St),vt,Lt),Et=(St,vt,Lt)=>gt(.78+.284*St+.33*vt,.674-.303*St+.109*vt,Lt);C(x,q,40,10,(St,vt)=>{let Lt=St*d,j=1-vt;return Et(j*a(Lt),j*o(Lt),1.032+.048*vt)});for(let[St,vt]of[[1.032,Z],[1.015,b]])H(x,vt,Array.from({length:40},(Lt,j)=>Et(a(j*d/40),o(j*d/40),St)),.017,!0,56);for(let St=-3;St<=3;St++)for(let vt=-2;vt<=2;vt++){let Lt=St*.213,j=(vt+.5*(St%2))*.367;if(Lt*Lt+j*j>.6)continue;let At=It=>Array.from({length:9},(Ft,Rt)=>{let Tt=Rt*h/8,Ot=Lt+.137*o(Tt),qt=j+.184*a(Tt);return Et(Ot,qt,1.036+.048*(1-Math.hypot(Ot,qt))+It)});H(x,b,At(0),.015,!1,8),H(x,Z,At(.011),.008,!1,8)}X(q,[.348,1.189,1.505],.275,.177,.171),X(b,[.383,1.293,1.61],.096,.069,.067),X(M,[.383,1.312,1.634],.076,.06,.05),X(U,[.375,1.334,1.66],.037,.031,.036),O(Z,[[.18,1.265,1.625],[.34,1.382,1.586],[.464,1.377,1.538],[.568,1.425,1.455]],.032),O(b,[[.14,1.131,1.643],[.279,1.12,1.661],[.512,1.151,1.616],[.58,1.217,1.557]],.017);for(let St=0;St<3;St++){let vt=St*.057;O(b,[[.558+vt,1.263+vt,1.537-vt],[.641+vt,1.229+vt,1.455-vt],[.69+vt,1.272+vt,1.376-vt]],.017)}}D(x,M,st,.134),x.rotation.y=1.182,x.position.set(-.125,-.142,-.1);function dt(Y,w){let O=new ti(Y.map(([X,$])=>new Dt($,X)),40);return O.rotateZ(-h/2),nt(p,O,w)}dt([[-2.61,0],[-2.603,.103],[-2.58,.181],[-2.542,.231],[-2.476,.258],[-2.37,.271],[-2.285,.261],[-2.265,.24],[-2.255,.18],[-2.255,0]],Q),dt([[-2.304,0],[-2.269,.201],[-2.223,.21],[-2.171,.176],[-2.135,.133],[-2.109,.097],[-2.056,.076],[-.59,.072],[-.55,.093],[-.51,.107],[.06,.107],[.107,.092],[.135,.061],[.143,0]],_(11159326,.29)),dt([[-.511,.098],[-.497,.113],[-.455,.119],[-.08,.124],[.014,.114],[.04,.099]],I);for(let[Y,w,O]of[[-2.255,.027,.215],[-2.138,.028,.141],[-2.063,.038,.084],[-1.99,.016,.08],[-.559,.031,.109],[-.48,.018,.12],[-.415,.012,.124],[-.055,.038,.127],[.037,.028,.114]])dt([[Y-w*.5,O*.86],[Y-w*.38,O],[Y+w*.38,O],[Y+w*.5,O*.86]],M);g.rotation.y=.245,g.position.set(2.052,2.965,-.597);function wt(Y,w,O,X,$,rt,et){let gt=A(128,128,St=>{let vt=St.createRadialGradient(64,64,0,64,64,64);for(let[Lt,j]of[[0,1],[.5,.87],[.76,.42],[1,0]])vt.addColorStop(Lt,"rgba(53,15,4,"+j+")");St.fillStyle=vt,St.fillRect(0,0,128,128)}),Et=nt(Y,new Ue($,rt),new ye({map:gt,transparent:!0,opacity:et,depthWrite:!1}),w,O,X);return Et.rotation.x=-h/2,Et}if(wt(n,0,.008,.068,4.48,4.28,.37),wt(n,0,.015,.04,3.67,3.69,.52),!t){let Y=function(w,O,X,$,rt){let et=new Oi(w,O);et.position.set(X,$,rt),n.add(et)};var mt=Y;n.add(new Fi(16773338,16759186,1.35)),Y(16773597,2.03,-4,6,3),Y(16767642,1.78,1,3,-4),Y(13755903,.8,4,2,3)}for(let Y of[m,x,p]){let w=new Map;for(let O of[...Y.children]){O.updateMatrix(),O.geometry.applyMatrix4(O.matrix);let X=O.material;w.has(X)||w.set(X,[]),w.get(X).push(O.geometry),Y.remove(O)}for(let[O,X]of w)X.length===1?nt(Y,X[0],O):(nt(Y,Wa(X),O),X.forEach($=>$.dispose()))}let it=0,R=!1,ot=0,ft=0,pt=0,ht=-.05,ct=.136;p.rotation.z=ht;function tt(){!R&&!t&&e.render(n,s)}function Mt(){if(R)return;let Y=i.clientWidth,w=i.clientHeight;if(!Y||!w)return;e.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),e.setSize(Y,w,!1);let O=Y/w,X=Math.max(2.045,2.45/O);s.left=-X*O,s.right=X*O,s.top=X,s.bottom=-X,s.position.set(.1,5.79,9),s.lookAt(.1,1.39,0),s.updateProjectionMatrix(),tt()}let Ct=t?null:new ResizeObserver(Mt);Ct&&(Ct.observe(i),Mt());function bt(Y){let w=Math.max(0,Y-ot);if(w<65)p.rotation.z=ft+(ct-ft)*u(w/65,1.45),pt=0;else{let O=(w-65)/250;p.rotation.z=O>=1?ht:ht+(ct-ht)*u(1-O,2)*a(4.1*O),pt=O>=1?0:o(22*O)*u(1-O,3)}x.rotation.z=pt*.016,x.position.y=-.142-.025*pt,G.value=.09+.48*Math.max(0,1-(ct-p.rotation.z)*5),tt(),it=w<315?requestAnimationFrame(bt):0}function P(){R||(it&&cancelAnimationFrame(it),ft=p.rotation.z,ot=performance.now(),it=requestAnimationFrame(bt))}function S(){if(R)return;R=!0,Ct?.disconnect(),cancelAnimationFrame(it);let Y=new Set;if(n.traverse(O=>{O.isMesh&&(O.geometry.dispose(),Y.add(O.material))}),Y.forEach(O=>{O.map?.dispose(),O.dispose()}),t)return;let w=e.getContext();w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,!1),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.dispose()}return{knock:P,destroy:S}}var Be=Math.PI,we=[-1,1],he=6959136,Fe=10308651,yi=3152153,Zi=10367008,cn=16236644,tn=12814918,Xa=2515547,gl=1849410,Ur=[2032,993,8,8],te=[512,896,384,128],wu=[896,896,512,128],Eu=[0,0,512,1024],Au=[512,0,896,896],Cu=[1408,0,640,358],Ji=[1408,358,640,196],xl=[1408,554,256,470],Ru=[1664,554,384,200],Iu=[1664,754,192,192],Pu=[1856,754,192,192],Lu=[1664,946,192,78];function Ug(i){let t=document.createElement("canvas");t.width=2048,t.height=1024;let e=t.getContext("2d");e.fillStyle="white",e.fillRect(0,0,2048,1024);function n([u,d,l,m],x,g){e.save(),e.translate(u,d),e.beginPath(),e.rect(0,0,l,m),e.clip(),e.fillStyle=x,e.fillRect(0,0,l,m),g(l,m),e.restore()}function s(u,d,l,m,x,g=1){e.beginPath(),e.moveTo(u,d),e.lineTo(l,m),e.lineWidth=g,e.strokeStyle=x,e.stroke()}function r(u,d,l,m,x){let g=e.createRadialGradient(u,d,0,u,d,l);g.addColorStop(0,m),g.addColorStop(1,x),e.fillStyle=g,e.fillRect(u-l,d-l,l*2,l*2)}function o(u,d,l,m,x="#34221c"){e.fillStyle=x,e.textAlign="center",e.textBaseline="middle",e.font="bold "+m+'px STKaiti, KaiTi, "Songti SC", serif',Array.from(u).forEach((g,p)=>e.fillText(g,d,l+p*m*1.08))}function a(u,d){e.fillStyle="#ae3220",e.fillRect(u-16,d-16,32,32),o("\u91CD\u7F6E",u+7,d-7,12,"#ffeac3"),o("\u5BFA\u5370",u-7,d-7,12,"#ffeac3")}function h(u,d){e.save(),e.scale(u/512,d/1024),e.fillStyle="#d95d3d",e.beginPath(),e.arc(184,331,80,0,2*Be),e.fill();for(let l=0;l<100;l++){let m=i()*512,x=i()*280+240;s(m,x,m+i()*118,x,"#fff4d459",i()*2)}for(let l=0;l<5;l++){let m=390+l*130,x=l%2?1:-1,g=["#8d9890","#668581","#416768","#304f50","#1c353b"][l],p=e.createLinearGradient(0,m-50,0,m+188);p.addColorStop(0,g),p.addColorStop(1,"#f4e5bf"),e.beginPath(),e.moveTo(-1,m+220);for(let _=-1;_<=513;_+=2){let M=_*.013+l*3.22,y=m+x*(_-254)*.38+67*Math.cos(M)+20*Math.sin(M*4)+9*Math.cos(M*9)+i()*11;if(e.lineTo(_,y),l>1&&i()<.18){e.fillStyle=g;let E=i()*(l*6);for(let v=0;v<6;v++)e.fillRect(_-v,y-E+E*v/6,2*v+1,E*.25)}}e.lineTo(514,m+220),e.fillStyle=p,e.fill();for(let _=0;_<36;_++){let M=i()*512,y=m+i()*102+91;s(M,y,M+25+i()*97,y,"#ffedc65e",1+i()*3)}}e.fillStyle="#fff9e1c7";for(let l=0;l<608;l++){let m=1+i()*2;e.fillRect(i()*512,370+i()*620,m,m)}for(let l=0;l<6;l++){let m=189+l*21,x=441-l*10+i()*22;s(m-9,x-3,m,x+1,"#394b49",2),s(m,x+1,m+7,x-6,"#394b49",2)}e.restore()}n(Eu,"#f3dfb4",(u,d)=>{h(u,d),o("\u5C71\u975C\u96EA\u6DF1",410,85,54),a(399,336);for(let l=0;l<3800;l++)e.fillStyle="#412f1718",e.fillRect(i()*u,i()*d,1,1);for(let l of[0,d])r(u/2,l,u*.72,"#66310b4d","#66310b00")}),n(Cu,"#fceac1",(u,d)=>{e.save(),e.beginPath(),e.rect(0,0,285,d),e.clip(),h(245,d),e.restore();let l=e.createLinearGradient(186,0,251,0);l.addColorStop(0,"#fceac100"),l.addColorStop(1,"#fceac1"),e.fillStyle=l,e.fillRect(186,0,65,d),e.strokeStyle="#ae6d42",e.lineWidth=2,e.strokeRect(30,24,u-60,d-48),e.lineWidth=1,e.strokeRect(35,29,u-70,d-58);for(let m=0;m<8;m++)s(247+m*30,29,247+m*30,329,"#af603052");o("\u91CD\u7F6E\u7D00\u4E8B",526,80,59),o("\u85CF\u7D93\u95A3",444,65,23),a(444,170),o("\u6642\u6709\u66F4\u8FED",383,66,21),o("\u5377\u6709\u59CB\u7D42",352,103,21),o("\u5C55\u5377\u53EF\u95B1",292,185,21);for(let m of[0,u])r(m,d/2,210,"#ae66123b","#99571900")}),n(Ji,"#1a4c49",(u,d)=>{for(let l of[6,17,d-6,d-17])s(0,l,u,l,"#e8b062",l===6?7:3);e.translate(u/2,d/2);for(let l of we){e.save(),e.scale(l,1),e.strokeStyle="#daa254",e.lineWidth=5;for(let m=0;m<3;m++)e.beginPath(),e.moveTo(55+m*84,27),e.bezierCurveTo(104+m*84,28,147+m*84,-48,102+m*84,-48),e.bezierCurveTo(66+m*84,-48,72+m*84,6,100+m*84,-14),e.stroke(),e.beginPath(),e.ellipse(102+m*84,38,27,10,-.45,0,2*Be),e.fillStyle="#90ae78",e.fill();e.restore()}for(let l=0;l<8;l++)e.rotate(Be/4),e.beginPath(),e.ellipse(0,26,14,32,0,0,2*Be),e.fillStyle="#a94228",e.fill(),e.strokeStyle="#ffd388",e.lineWidth=3,e.stroke();e.fillStyle="#ffd98b",e.beginPath(),e.arc(0,0,15,0,2*Be),e.fill()}),n(xl,"#ffa855",(u,d)=>{r(u*.4,d*.32,d*.7,"#fffce0","#ffed9200");for(let l=0;l<22;l++){let m=i()*u,x=i()*d;s(m-90,x+60,m,x,"#b05c2344",3);for(let g=0;g<6;g++)e.beginPath(),e.ellipse(m+g*6-30,x+g*2,24,4,i()*2-1,0,2*Be),e.fillStyle="#9e551f43",e.fill()}}),n(Ru,"#fff",(u,d)=>{for(let l=0;l<850;l++)s(i()*u,i()*d,u,i()*d,"#2f1a140a",.9);for(let l of[6,14,d-6,d-14])s(0,l,u,l,"#26130faa",5);for(let l of[27,38,u-27,u-38])s(l,0,l,d,"#53220f80",5)}),n(Iu,"#ffe6aa",(u,d)=>{e.translate(u/2,d/2),e.beginPath();for(let l=0;l<490;l++)e.lineTo(l*.2*Math.cos(l/8),l*.2*Math.sin(l/8));e.strokeStyle="#a85a2b",e.lineWidth=4,e.stroke()}),n(Pu,"#ff9637",(u,d)=>{let l=e.createLinearGradient(0,0,0,d);for(let[m,x]of[[0,"#c94a1b"],[.16,"#ffad40"],[.38,"#ffe28b"],[.53,"#fff4ba"],[.8,"#ffc559"],[1,"#d6641c"]])l.addColorStop(m,x);e.fillStyle=l,e.fillRect(0,0,u,d);for(let m=0;m<d;m+=5)s(0,m,u,m,"#c3633028")}),n(Lu,"#f2d9a5",(u,d)=>{e.strokeStyle="#5f3e25",e.lineWidth=2,e.strokeRect(7,7,u-14,d-14),e.font="bold 34px STKaiti, KaiTi, serif",e.fillStyle="#4c2b1a",e.fillText("\u85CF\u7D93\u95A3\u8A18",26,50)});function c(u,d){for(let l=0;l<d*2;l++){let m=i()*u,x=i()*d;e.beginPath(),e.moveTo(m-330,x),e.bezierCurveTo(m-130,x+i()*5,m-10,x-4,m+300,x+i()*5),e.lineWidth=i()*1.5,e.strokeStyle=i()<.5?"#31120a22":"#ffdaa41a",e.stroke()}}n(te,"#ffefe3",c),n(wu,"#a85830",(u,d)=>{c(u,d),r(385,24,136,"#ffd7855a","#ffd78500");for(let[l,m,x]of[[50,79,81],[455,30,45],[449,94,49],[153,86,95],[271,79,90],[340,78,74]])r(l,m,x,"#240c05ee","#220d0200");e.strokeStyle="#502211a6",e.lineWidth=1.5,e.strokeRect(6,4,u-12,d-8),e.strokeStyle="#eba150a6",e.strokeRect(8,5,u-16,d-10)}),n(Au,"#351915",(u,d)=>{for(let l=0;l<19;l++){e.fillStyle=["#ac5831","#9d502e","#a15532","#b06438"][Math.floor(i()*4)],e.fillRect(0,l*48+2,u,46),s(0,l*48+3,u,l*48+3,"#d38754",1.5);for(let m=i()*410;m<u;m+=404)s(m,l*48,m,l*48+48,"#502118",2)}c(u,d),e.fillStyle="#481712",e.fillRect(149,153,598,602),e.fillStyle="#8f2f22",e.fillRect(153,157,590,593),e.save(),e.translate(448,454);for(let l=0;l<4;l++){e.rotate(Be/2),s(-290,-289,290,-289,"#dda654",3),s(-261,-261,261,-261,"#dda654",2),s(-254,-254,254,-254,"#daa052",1);for(let m=-282;m<280;m+=27)e.strokeStyle="#daa75b",e.lineWidth=3,e.strokeRect(m,-282,21,15),s(m+11,-281,m+11,-274,"#daa75b",3)}e.restore(),r(u/2,d*.38,345,"#170a08de","#160c0b00");for(let l of[0,u])r(l,d*.4,338,"#210e0be8","#210e0b00");for(let l of[242,651])for(let m of[265,407])r(l,m,76,"#160907ee","#16090700");e.transform(1,0,-.56,1,0,0),e.fillStyle="#ffd47830";for(let l=0;l<5;l++)for(let m=0;m<4;m++)e.fillRect(629+l*92,573+m*86,80,71)});let f=new be(t);return f.colorSpace=ie,f.anisotropy=4,f}function Du(i){let t=725,e=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,n=[],s=[],r=[],o=[],a=new De,h=new Ue,c=new mn(1,1,1,12),f=new Fn(1,14),u=new xn(1,12,8),d=new J,l=new J,m=new Vt,x=new ee,g=new Yt,p=new Ge,_=new ee,M=!1;function y(C,A,G,K,xt,V=0,z=0){let W=_;_=W.clone().multiply(new ee().makeRotationFromEuler(p.set(V,K,z,"YXZ")).setPosition(C,A,G)),xt(),_=W}function E(C,A,G,K,xt,V,z,W,B=Ur,N=!1){x.makeScale(xt,V,z).setPosition(A,G,K).premultiply(_),g.getNormalMatrix(x),m.set(W);let k=n.length/3,st=C.attributes,[dt,wt,it,R]=B;for(let ot=0;ot<st.position.count;ot++){d.fromBufferAttribute(st.position,ot).applyMatrix4(x),l.fromBufferAttribute(st.normal,ot).applyNormalMatrix(g),n.push(d.x,d.y,d.z);let ft=.74-Math.abs(d.x),pt=1.68-d.y,ht=.05-d.z,ct=.175/(.13+ft*ft+pt*pt+ht*ht),tt=.72+.23*l.y+.18*l.z-.11*l.x,Mt=1;if(M){let bt=Math.min(1.42-Math.abs(d.x),d.z+.727),P=(d.y-.339)%.302;Mt=Math.min(1,.16+bt*2.92),d.y>.34&&d.y<1.849&&(Mt*=1-Math.max(0,P-.172)*3.8)}let Ct=N?1:Mt*tt*(.52+ct+.24*Math.min(1,d.y)+.14*d.z);s.push(m.r*Ct,m.g*Ct*(N?1:.96-.125*ct),m.b*Ct*(N?1:.97-.207*ct)),r.push((dt+2+st.uv.getX(ot)*(it-4))/2048,1-(wt+2+(1-st.uv.getY(ot))*(R-4))/1024)}for(let ot of C.index.array)o.push(k+ot)}let v=(C,A,G,K,xt,V,z,W)=>E(a,C,A,G,K,xt,V,z,W),I=(C,A,G,K,xt,V,z=16777215,W=!1)=>E(h,C,A,G,K,xt,1,z,V,W),U=(C,A,G,K,xt,V)=>E(c,C,A,G,K,xt,K,V),b=(C,A,G,K,xt,V,z,W=!1)=>E(u,C,A,G,K,xt,V,z,Ur,W),T=(C,A,G,K,xt,V,z=16777215)=>y(C,A,G,0,()=>I(0,0,0,K,xt,V,z,!0),-Be/2),F=(C,A,G,K,xt,V)=>E(new Li(K,xt,5,24),C,A,G,1,1,1,V);T(0,0,.42,2.89,2.82,Au),v(0,1.04,-.706,2.84,2.08,.045,he,te);for(let C=-2;C<=2;C++)v(C*.18,1,-.674,.166,2,.03,Fe,te);v(0,1.257,-.632,.768,1.53,.031,gl),I(0,1.257,-.613,.746,1.49,te,6718070),I(0,1.257,-.61,.639,1.276,Ur,cn),I(0,1.257,-.607,.624,1.256,Eu,16772298,!0);for(let C of we)I(0,1.257+C*.693,-.608,.725,.097,Ji),y(0,1.257+C*.76,-.608,0,()=>{U(0,0,0,.024,.849,yi);for(let A of we)U(0,A*.396,0,.026,.034,cn)},0,Be/2);let q=[4753526,9846319,3167864,7692632];function Z(C,A,G,K,xt,V){for(let z=0;z<xt;z++){let W=.033+e()*.009;y(C+(e()-.5)*.017,A+W*.5,G+e()*.014,(e()-.5)*.062,()=>{v(0,0,0,K,W,.189,16767392);let B=q[V];for(let N of we)v(0,N*(W/2-.002),0,K+.006,.006,.196,B);if(v(0,0,.099,K,W,.008,B,Ru),z===xt-1){T(-K*.16,W*.5+.002,.027,K*.46,.046,Lu);for(let N=0;N<4;N++)v(K*(N*.239-.35),W*.5+.001,-.088,.005,.002,.019,15121012)}I(-K*.21,0,.104,K*.31,W*.57,Ur,16770466);for(let N=0;N<4;N++)I(K*(.055+.107*N),0,.104,.005,W*.8,Ur,15186293)}),A+=W+.001}}function Q(C,A,G){for(let K=0;K<3;K++)for(let xt=0;xt<3-K;xt++){let z=C+(xt-1+K/2)*.087,W=A+.043+K*.076,B=G+e()*.025;y(z,W,B,0,()=>{U(0,0,0,.043,.207,15317352),U(0,.061,0,.043+.001,.024,Zi),U(0,.114,0,.012,.031,yi)},Be/2),E(f,z,W,B+.104,.043,.043,1,16777215,Iu)}}function nt(C,A){M=!0,v(0,.96,.03,C,1.89,.06,yi,te);for(let G of we)v(G*(C/2-.023),.98,.167,.046,1.96,.33,he,te),v(G*(C/2-.022),1,.334,.009,1.87,.005,tn);for(let G=0;G<=5;G++){let K=.34+G*.302;if(v(0,K,.167,C-.08,.037,.31,Fe,te),v(0,K-.018,.31,C-.082,.016,.034,he),G===5)break;for(let xt of we){let V=xt*(C-.08)*.25;(G+A*2+(xt===1?2:0))%5===0?Q(V,K+.02,.18):Z(V,K+.02,.18,.265+e()*.035,3+Math.floor(e()*4),(A+G+(xt===1?1:0))%4)}}v(0,.16,.16,C-.09,.32,.277,he);for(let G of we){let K=G*(C-.085)/4,xt=(C-.109)/2;v(K,.19,.303,xt,.23,.039,Fe,te),v(K,.19,.324,xt-.036,.189,.011,he,te),E(f,K,.201,.332,.052,.052,1,tn),b(K,.201,.342,.017,.017,.018,cn),F(K,.174,.348,.03,.005,cn)}v(0,.044,.17,C+.022,.077,.342,Fe,te),v(0,1.929,.174,C,.126,.319,Fe,te),I(0,1.929,.336,C-.04,.111,Ji),v(0,2.014,.176,C+.042,.05,.355,he,te),v(0,1.991,.344,C+.017,.011,.014,cn),M=!1}for(let C of we)y(.823*C,0,-.727,0,()=>nt(.797,C===1?1:2)),y(C*1.42,0,.015,-C*Be/2,()=>nt(.867,C===1?3:0)),y(C*.936,0,1.518,Be,()=>{v(0,1,.02,.84,2,.04,he,te),I(0,1.273,.042,.71,1.16,xl,16440749,!0);for(let A of we)v(A*.38,1,.043,.055,2,.066,Fe,te),v(0,1.273+A*.59,.051,.72,.041,.052,Fe,te);for(let A=-3;A<=3;A++)v(A*.097,1.273,.055,.017,1.16,.026,he);for(let A=-1;A<=1;A++)v(0,1.273+.311*A,.059,.72,.026,.028,he);v(0,.345,.058,.67,.546,.017,Fe,te),v(0,.345,.071,.611,.485,.016,he,te),I(0,.345,.083,.546,.155,Ji)}),y(C*1.42,0,.987,-C*Be/2,()=>{v(0,1.015,.022,1.075,2.03,.044,he,te),I(0,1.271,.048,.922,1.312,xl,16777215,!0);for(let A of we){v(A*.461,1,.079,.062,2,.068,Fe,te),v(A*.399,1.271,.075,.02,1.32,.039,he),v(0,1.271+A*.658,.081,.924,.062,.069,Fe,te),v(0,1.271+A*.58,.075,.839,.018,.036,he);for(let G of we){let K=G*.292,xt=1.271+A*.47;v(K,xt,.082,.239,.02,.036,he),v(G*.177,1.271+A*.531,.082,.02,.14,.036,he),v(K,1.271+A*.444,.083,.02,.298,.036,he)}}for(let A=-3;A<=3;A++)v(A*.097,1.271,.077,.016,1.166,.032,he);for(let A=-1;A<=1;A++)v(0,1.271+.31*A,.078,.823,.017,.035,he);v(0,.311,.074,.856,.453,.044,Fe,te),v(0,.311,.099,.794,.389,.012,he,te),I(0,.312,.109,.732,.218,Ji)});for(let C of we){for(let A of we){let G=C*.655,K=.07+A*.222;v(G,.285,K,.09,.57,.091,Fe,te),v(G,.297,K,.067,.497,.099,he,te);for(let xt of[.05,.487])v(G,xt,K,.119,.077,.117,he,te),v(G,xt+.028,K,.123,.012,.121,tn);v(G-C*.046,.443,K,.099,.092,.084,Fe,te),v(G-C*.091,.469,K,.087,.084,.081,Fe,te)}v(C*.655,.144,.07,.063,.06,.48,he,te),v(C*.674,.498,.07,.057,.139,.486,Fe,te),v(C*.656,.293,.344,.009,.346,.004,tn)}v(0,.51,.285,1.28,.091,.099,he,te);for(let C of we)I(C*.293,.515,.336,.578,.069,Ji);v(0,.558,.07,1.462,.037,.541,tn),v(0,.593,.07,1.519,.061,.58,Fe,te),T(0,.624,.07,1.436,.527,wu);for(let C of we)v(C*.713,.593,.361,.075,.045,.005,tn),b(C*.714,.592,.364,.008,.009,.004,cn);y(0,.737,.09,0,()=>{v(0,-.022,0,.735,.036,.409,he,te),v(0,0,0,.708,.013,.391,14131273),T(0,.008,0,.677,.382,Cu);for(let C of we)y(C*.351,.017,0,0,()=>{U(0,0,0,.041,.383,16767383),U(0,0,0,.022,.468,yi);for(let A of we)U(0,A*.203,0,.024,.018,cn)},Be/2),v(C*.246,-.088,-.117,.047,.12,.053,he)},.415),Z(-.553,.625,.134,.257,3,2),y(.552,.625,-.067,.15,()=>{U(0,.086,0,.073,.171,Xa);for(let C of[.016,.157])U(0,C,0,.074,.013,tn);U(0,.172,0,.062,.006,yi);for(let C=-2;C<3;C++)y(C*.013,.104,e()*.046-.025,0,()=>{let A=.195+e()*.125;U(0,A/2,0,.008,A,Fe),U(0,A-.01,0,.009,.042,yi),U(0,A+.01,0,.009,.009,cn),b(0,A+.037,0,.011,.027,.011,4663074)},e()*.23-.09,-C*.13)}),b(.544,.654,.18,.104,.036,.078,3289651),b(.55,.678,.18,.079,.013,.06,1644313),v(.586,.69,.206,.023,.013,.091,yi);for(let C of we)y(C*.748,1.68,.05,0,()=>{U(0,.431,0,.009,.49,tn);for(let K of[.262,.303,.345])b(0,K,0,.018,.023,.018,cn);let A=[[.061,-.196],[.109,-.164],[.127,-.114],[.135,0],[.127,.114],[.109,.164],[.061,.196]],G=new ti(A.map(K=>new Dt(...K)),24);E(G,0,0,0,1,1,1,16777215,Pu,!0);for(let K=0;K<8;K++)y(0,0,0,K*Be/4,()=>{for(let xt=1;xt<A.length;xt++){let[V,z]=A[xt-1],[W,B]=A[xt];y(0,(z+B)/2,(V+W)/2+.007,0,()=>U(0,0,0,.004,Math.hypot(W-V,B-z)+.002,tn),Math.atan2(W-V,B-z))}});for(let K of we)U(0,K*.197,0,.102,.025,he),U(0,K*.183,0,.104,.013,cn),U(0,K*.218,0,.065,.022,tn),b(0,K*.231,0,.042,.031,.042,yi);U(0,-.296,0,.007,.099,Zi),b(0,-.3,0,.024,.031,.024,cn),U(0,-.388,0,.022,.128,Zi),U(0,-.336,0,.024,.016,tn)});v(0,2.47,.39,2.91,.043,2.43,gl,te);for(let C=0;C<4;C++)y(0,0,.393,C*Be/2,()=>{v(0,2.229,-1.041,2.154,.294,.146,Zi,te);for(let A of we)I(.523*A,2.221,-.966,.944,.171,Ji),v(0,2.22+A*.102,-1.013,2.109,.021,.147,tn),v(A*1.045,2.333,0,.075,.148,2.23,he,te);for(let A of[-.967,0,.967]){for(let G=0;G<3;G++)v(A,2.064+G*.131,-.967,.135+.094*G,.067,.175,G===1?Zi:Xa),v(A,2.101+G*.131,-.942,.117+.094*G,.011,.145,tn);v(A,2.182,-.95,.073,.239,.163,he)}});for(let C=0;C<8;C++)y(0,0,.393,C*Be/4,()=>{for(let A=0;A<4;A++){let G=.932-.157*A;v(0,2.235+A*.06,-G,G*.831,.074,.167,[Xa,Zi,gl,Xa][A]),v(0,2.192+A*.06,-G,G*.828,.018,.025,cn)}b(0,2.373,.21,.096,.055,.189,tn),b(0,2.341,.21,.061,.039,.122,Zi)});b(0,2.314,.393,.132,.074,.132,cn);let D=new jt;D.setAttribute("position",new zt(n,3)),D.setAttribute("color",new zt(s,3)),D.setAttribute("uv",new zt(r,2)),D.setIndex(o);let H=new Jt(D,new ye({map:Ug(e),vertexColors:!0}));return H.name="\u85CF\u7ECF\u9601",H.position.set(7.88,.58,0),i.add(H),H}function Uu(i){let{width:t,depth:e,rise:n,shape:s,upturn:r=Math.min(.85,n*.1),segmentsX:o=Math.max(18,Math.round(t*.55)),segmentsZ:a=Math.max(14,Math.round(e*.55)),uvUnit:h=3.2}=i,c=t/2,f=e/2,u=s==="pyramid"?0:s==="xieshan"?c*.58:Math.max(c*.08,c-f),d=(_,M)=>{let y=Math.abs(_)/c,E=Math.abs(M)/f,v=0;if(s==="gable")v=E;else if(s==="pyramid")v=Math.max(y,E);else{let F=u/c,q=y>F?(y-F)/Math.max(1e-4,1-F):0;v=Math.max(E,q)}let I=Math.pow(Math.max(0,Math.min(1,v)),1.42),U=n*Math.pow(1-I,1.42),b=Math.pow(y,3.4)*Math.pow(E,3.4),T=r*Math.pow(Math.max(0,Math.min(1,v)),8)*(.38+1.5*b);return s!=="pyramid"&&(U+=r*.18*Math.pow(E,8)*Math.pow(Math.max(0,1-y),1.2)),U+T},l=[],m=[],x=[],g=o+1;for(let _=0;_<=a;_+=1){let M=-f+_/a*e;for(let y=0;y<=o;y+=1){let E=-c+y/o*t,v=d(E,M);l.push(E,v,M),m.push(E/h,(M+f)/h)}}for(let _=0;_<a;_+=1)for(let M=0;M<o;M+=1){let y=_*g+M,E=y+1,v=y+g,I=v+1;x.push(y,v,E,E,v,I)}let p=new jt;return p.setAttribute("position",new zt(l,3)),p.setAttribute("uv",new zt(m,2)),p.setIndex(x),p.computeVertexNormals(),p.computeBoundingSphere(),{geometry:p,halfWidth:c,halfDepth:f,ridgeHalf:u,rise:n,upturn:r,heightAt:d}}var Zt=(...i)=>new J(...i),qe=15923711,_l=13229808,zs=Math.PI,ve=[-1,1],si=11087646,$i=8397336,ln=5252125;var Me=16104023,hn=11893560,Nr=1663067,Fr=1914945,Nu=3231841,Br=15916204,Ki=12498340;function ks(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}function Fu(i){let t=ks(739),e=[],n=[],s=[],r=[],o=new De,a=new mn(1,1,1,8),h=new xn(1,10,7),c=new An,f=new ee,u=new Yt,d=Zt(),l=Zt(),m=new Vt,x=Zt(0,1,0),g=Zt(1,1,1);function p(V,z,W,B,N,k=g,st=null,dt=0){let wt=e.length/3;f.compose(d.set(W,B,N),st||c.identity(),k),u.getNormalMatrix(f),m.set(z);let it=V.attributes.position,R=V.attributes.normal;for(let ot=0;ot<it.count;ot++){d.fromBufferAttribute(it,ot).applyMatrix4(f),l.fromBufferAttribute(R,ot).applyNormalMatrix(u),e.push(d.x,d.y,d.z),n.push(l.x,l.y,l.z);let ft=dt?1-dt*(.5-it.getY(ot)):1;s.push(m.r*ft,m.g*ft,m.b*ft)}if(V.index)for(let ot of V.index.array)r.push(wt+ot);else for(let ot=0;ot<it.count;ot++)r.push(wt+ot)}let _=(V,z,W,B,N,k,st,dt=0)=>p(o,st,V,z,W,Zt(B,N,k),dt?c.setFromAxisAngle(x,dt):null,.14),M=(V,z,W,B,N,k,st)=>p(h,st,V,z,W,Zt(B,N,k));function y(V,z,W,B,N,k,st=B,dt=8){let wt=B===st&&dt===8?a:new mn(st/B,1,1,dt);p(wt,k,V,z+N/2,W,Zt(B,N,B),null,.25)}function E(V,z,W,B,N=0){let k=Zt().subVectors(z,V),st=k.length(),dt=V.clone().lerp(z,.5);p(N?o:a,B,dt.x,dt.y,dt.z,Zt(W,st+.006,N||W),c.setFromUnitVectors(x,k.normalize()))}let v=(V,z,W,B=12,N=5)=>{let k=new $e(V);p(new Di(k,B,z,N,!1),W,0,0,0)},I=(V,z=.14)=>new Vt(V).multiplyScalar(1+(t()-.5)*z);function U(V,z,W,B,N,k=20){p(new ti(B.map(([st,dt])=>new Dt(st,dt)),k),N,V,z,W)}let b=[];function T(V,z,W,B,N,k){_(V,z,W,B+.07,N+.07,.125,ln),_(V,z,W+.07,B,N,.035,Me),_(V,z,W+.096,B-.07,N-.07,.035,1519159),b.push({x:V,y:z,z:W+.118,w:B-.1,h:N-.1,words:k})}function F(V,z,W,B,N,k,st,dt=!1,wt=1){let it=Uu({width:B,depth:N,rise:k,shape:dt?"pyramid":"hip",upturn:st,segmentsX:wt?48:20,segmentsZ:wt?30:16}),{geometry:R,heightAt:ot,ridgeHalf:ft}=it,pt=B/2,ht=N/2,ct=(bt,P,S=0)=>Zt(V+bt,z+ot(bt,P)+S,W+P);p(R,Nu,V,z,W);let tt=R.clone(),Mt=tt.attributes.position;for(let bt=0;bt<Mt.count;bt++){let P=Mt.getX(bt),S=Mt.getZ(bt);Mt.setY(bt,Mt.getY(bt)+.09+.012*Math.sin(3*S+P)+.008*Math.cos(12*P+S*4))}tt.computeVertexNormals(),p(tt,qe,V,z,W);let Ct=Math.max(.041,Math.min(.093,B*.013));for(let bt of ve){for(let P of[!0,!1]){let S=P?pt:ht,at=P?ht:pt,mt=(O,X,$)=>P?ct(O,bt*X,$):ct(bt*X,O,$),Y=Array.from({length:17},(O,X)=>mt(S*(X/8-1),at,-Ct*.76));if(v(Y,Ct*1.58,Fr,22,7),v(Y.map(O=>O.clone().add(Zt(0,Ct*1.58,0))),Ct*.84,qe,32,6),v(Y.map(O=>O.clone().add(Zt(0,-Ct*1.55,0))),Ct*.51,Me,24),v(Y.map(O=>O.clone().add(Zt(0,-Ct*2.64,0))),Ct*.8,$i,24),!wt)continue;let w=Math.ceil(S*2/.18);for(let O=0;O<w;O++){let X=S*((O+.5)*2/w-1),$=P?ht*Math.max(0,(Math.abs(X)-ft)/(pt-ft)):ft+(pt-ft)*Math.abs(X)/ht,rt=Array.from({length:6},(gt,Et)=>mt(X,$+(at-$)*Et/5,.01));if(v(rt.map(gt=>gt.clone().add(Zt(0,.073,0))),.031,I(14740991,.14),7,4),O%7===0&&B>6){let gt=rt.at(-1);y(gt.x,z+ot(gt.x-V,gt.z-W)-.39,gt.z,.006,.32,_l,.041,5)}let et=rt[5];p(a,O%4===0?hn:Fr,et.x,et.y-.018,et.z,Zt(.058,.095,.058),c.setFromAxisAngle(P?Zt(1,0,0):Zt(0,0,1),zs/2))}}for(let P of ve){let S=Array.from({length:12},(mt,Y)=>ct(bt*(ft+(pt-ft)*Y/11),P*ht*Y/11,Ct*.94)),at=S.at(-1);if(S.push(at.clone().add(Zt(bt*.19,.19,P*.19))),v(S,Ct*1.52,2573653,17),v(S.map(mt=>mt.clone().add(Zt(0,Ct*1.42,0))),Ct*.69,qe,17),wt)for(let mt=9;mt<=11;mt++){let Y=S[mt],w=Ct*(1+(mt-9)*.25);y(Y.x,Y.y+Ct,Y.z,w,w*1.7,hn,w*.43),M(Y.x,Y.y+Ct+w*1.77,Y.z,w*.66,w*.69,w*.66,Me)}}}if(dt){y(V,z+k,W,.17,.16,Me,.13),y(V,z+k+.1,W,.11,.86,hn,.008);for(let bt=0;bt<4;bt++)y(V,z+k+.17+bt*.123,W,.14-bt*.019,.053,Me)}else{_(V,z+k+.078,W,2*ft+.28,.205,.21,Fr),_(V,z+k+.215,W,2*ft+.32,.066,.23,Me);for(let bt of ve){let P=V+bt*(ft+.07);v([Zt(P-bt*.22,z+k+.1,W),Zt(P,z+k+.25,W),Zt(P+bt*.09,z+k+.49,W),Zt(P-bt*.075,z+k+.59,W)],.104,hn,9),M(P,z+k+.32,W,.094,.095,.125,Me)}y(V,z+k+.24,W,.115,.24,hn,.058),M(V,z+k+.47,W,.091,.12,.09,Me)}}function q(V,z,W,B=1){y(V,z-.23*B,W,.019,.36*B,ln),M(V,z-.44*B,W,.23*B,.29*B,.23*B,16664348);for(let N=-1;N<=1;N+=2)y(V,z-(.46-N*.246)*B,W,.165*B,.045*B,Me),y(V,z-(.46-N*.202)*B,W,.181*B,.014*B,16759893);y(V,z-.89*B,W,.036*B,.2*B,15873813,.02*B),M(V,z-.772*B,W,.042*B,.052*B,.042*B,Me)}function Z(V,z,W,B){for(let N=0;N<3;N++){_(V,z+N*.124*B,W,B*(.28+.24*N),.129*B,B*(.24+.26*N),[Me,Nr,hn][N]);for(let k of ve)_(V+k*B*(.1+.109*N),z+(.075+N*.124)*B,W,.118*B,.135*B,(.27+.27*N)*B,N===2?Nr:si)}}function Q(V,z,W,B,N,k,st=!1){let dt=st?$i:14142644,wt=(it,R,ot)=>_(V+(N?0:it),z+R,W+(N?it:0),N?ot[1]:ot[0],ot[2],N?ot[0]:ot[1],ot[3]);wt(0,.614,[B,.078,.139,qe]),wt(0,.52,[B,.125,.092,dt]),wt(0,.16,[B,.083,.116,dt]);for(let it=0;it<=k;it++){let R=B*(it/k-.5);if(wt(R,.31,[.137,.137,.68,dt]),wt(R,.646,[.176,.176,.069,st?Me:Br]),wt(R,.706,[.097,.097,.075,st?hn:Ki]),M(V+(N?0:R),z+.77,W+(N?R:0),.122,.068,.122,qe),it<k)for(let ot=1;ot<4;ot++)wt(R+B*ot/(4*k),.32,[.058,.057,.32,dt])}}function nt(V,z,W,B,N,k=0){for(let st=0;st<N;st++){let dt=k+B*(1-st/N);_(V,(dt+k)/2,z+st*.25,W,dt-k,.26,I(Ki)),_(V,dt-.03,z+st*.25,W+.05,.068,.31,13358040);for(let wt of ve)M(V+wt*(W*.5-.18),dt+.012,z+st*.25,W*(.06+.023*Math.sin(st)),.054,.15,qe)}for(let st of ve){let dt=V+st*W*.5;E(Zt(dt,k+B+.1,z-.17),Zt(dt,k+.09,z+N*.25),.21,13090217,.18),_(dt,k+.16,z+N*.25,.29,.38,.27,Br)}}function D(V,z,W,B,N){_(V,(W-.06)/2,z,B,W-.06,N,12036242),_(V,W-.1,z,B+.24,.19,N+.24,15259054),_(V,W-.235,z,B+.1,.086,N+.1,8420208),_(V,.068,z,B+.21,.13,N+.21,Ki)}function H(V,z,W,B,N,k,st,dt=!1){for(let wt of ve){let it=z+wt*N/2;_(V,W+k-.24,it,B+.51,.26,.26,Nr),_(V,W+k-.39,it,B+.46,.075,.28,Me),_(V,W+k-.05,it,B+.42,.11,.27,si);for(let R=0;R<=st;R++){let ot=V+(R/st-.5)*B,ft=B>5?.18:.106;y(ot,W,it,ft*1.29,.21,Ki),y(ot,W+.17,it,ft,k-.36,si);for(let ht of[.232,k-.53,k-.445])y(ot,W+ht,it,ft*1.08,.045,Me);if(Z(ot,W+k-.12,it,.96),R===st)continue;let pt=B/st;if(_(ot+pt/2,W+k-.25,it,pt*.67,.095,.294,2851456),_(ot+pt/2,W+k-.25,it,.117,.12,.305,Br,zs/4),!dt){let ht=ot+pt/2,ct=it-wt*.22;if(R===(st-1)/2&&wt===1){for(let tt of ve){let Mt=ht+tt*(pt/2-.045);_(Mt,W+k*.42,ct-pt*.235,.075,k*.84,pt*.47,ln);for(let Ct=0;Ct<3;Ct++)for(let bt=0;bt<7;bt++)M(Mt-tt*.044,W+.23+bt*k*.11,ct-pt*(.09+Ct*.135),.022,.028,.028,Me);for(let Ct=0;Ct<4;Ct++)_(Mt,W+.08+Ct*k*.258,ct-pt*.235,.09,.065,pt*.47,hn)}_(ht,W+.024,ct,pt,.048,.235,hn),_(ht,W+k-.505,ct,pt,.19,.24,ln);continue}_(ht,W+(k-.33)/2,ct,pt,k-.33,.17,ln);for(let tt of ve){let Mt=ht+tt*pt*.23,Ct=pt*.43;_(Mt,W+k*.39,ct+.16,Ct,k*.78,.09,$i),_(Mt,W+k*.512,ct+.21,Ct*.86,k*.43,.028,16166481);for(let bt=-2;bt<=2;bt++)_(Mt+bt*Ct*.15,W+k*.512,ct+.236,.023,k*.45,.022,ln);for(let bt=-1;bt<=1;bt++)_(Mt,W+k*(.51+bt*.107),ct+.237,Ct*.94,.038,.025,ln);_(Mt,W+k*.171,ct+.214,Ct*.73,k*.155,.037,si)}}}}for(let wt of ve){let it=V+wt*B*.5;dt||_(it,W+k*.44,z,.17,k*.88,N,$i),_(it,W+k-.21,z,.26,.36,N+.4,Nr);for(let R=1;R<=(B>9?3:2);R++){let ot=z+N*(R/(B>9?4:3)-.5);y(it,W,ot,.11,k,si),Z(it,W+k-.1,ot,.94)}}_(V,W+k+.15,z,B+.84,.22,N+.72,ln)}D(0,-6.41,1,11.58,12.47),nt(0,-.09,3.85,1,6),H(0,-6.45,1,10.5,10.4,5.45,7),F(0,6.53,-6.45,13.18,13.04,2.02,.57);for(let[V,z,W,B]of[[7.03,9.36,8.92,1.87],[8.61,8.22,7.43,2.4]]){H(0,-6.45,V,z,W,1.44,7,!0),_(0,V+.69,-6.45,z,1.34,W,$i);for(let N=-3;N<=3;N++){let k=N*z/7;_(k,V+.54,-6.45+W/2,z/9,.65,.04,ln);for(let st=-3;st<=3;st++)_(k+st*z/76,V+.54,-6.41+W/2,z/113,.51,.044,16758103)}F(0,V+1.5,-6.45,z+2.5,W+2.02,B,.55)}T(0,5.48,-.86,2.96,1.07,"\u91CD\u7F6E\u5BFA");for(let V of ve){for(let B of[1.59,3.15,4.66])q(V*B,5.26,-.93,B===1.59?1.78:1.24);Q(V*3.98,1,-.32,3.55,!1,5),Q(V*5.63,1,-5.84,10.87,!0,12);let z=V*7.88,W=.32;if(D(z,W,.57,4.13,4.16),nt(z,2.51,2.1,.57,3),H(z,W,.57,3.04,3.02,2.53,V<0?1:3,V<0),V<0){U(z,.94,-.05,[[.84,0],[.85,.095],[.77,.19],[.67,.52],[.63,1.45],[.52,1.63],[.31,1.76],[0,1.79]],12289849);for(let[N,k]of[[1.05,.86],[1.27,.755],[1.39,.73],[2.18,.67],[2.27,.67],[2.48,.605]])y(z,N,-.05,k,.046,Me,k,24);for(let N=0;N<14;N++){let k=N*zs/7;M(z+.667*Math.sin(k),1.82,-.05+.667*Math.cos(k),.053,.06,.053,Me)}for(let N of ve)for(let k=0;k<6;k++){let st=k*Math.PI/3,dt=Array.from({length:9},(wt,it)=>{let R=st+it*Math.PI/24;return Zt(z+.693*Math.sin(R),1.81+N*(.12+.135*Math.sin(it*Math.PI/8)),-.05+.693*Math.cos(R))});v(dt,.016,Me,10)}y(z,2.7,-.05,.114,.57,ln),E(Zt(z-.95,1.36,-.05-.91),Zt(z+.95,1.36,-.05-.91),.138,ln);for(let N of[-.67,.67])y(z+N,1.37,-.05-.91,.014,1.84,hn),E(Zt(z+N,1.36,-.05-.91),Zt(z+N+.08,1.36,-.05-.91),.145,Me)}F(z,3.19,W,5.28,5.15,1.3,.33,!0),_(z,4.13,W,2.33,.87,2.33,$i),_(z,4.35,W,2.62,.18,2.62,Nr),F(z,4.49,W,4.13,3.99,1.26,.31,!0);for(let B of ve)q(z+B*1.54,3.04,W+1.75,1.04);T(z,V<0?2.65:2.47,W+1.87,V<0?1.02:1.28,V<0?.4:.45,V<0?"\u949F\u697C":"\u85CF\u7ECF\u9601"),Q(V*6.47,.015,4.28,9.45,!1,10),Q(V*11.13,.015,-1.8,12.14,!0,13),_(V*8.27,2.24,-6.56,7.85,.14,.78,qe),_(V*8.27,1,-6.56,7.8,2,.35,si),_(V*8.27,2.02,-6.56,7.87,.22,.67,Fr);for(let B=0;B<31;B++)_(V*(4.42+B*.254),2.15,-6.56,.072,.065,.74,Nu)}for(let V=0;V<5;V++){let z=3.25-V*.39,W=6.8,B=-14;_(W,V*1.52+.8,B,z,1.76,z,$i);for(let N of[-1,0,1])_(W+N*z*.32,V*1.52+.84,B+z/2,.29,.5,.07,ln),_(W+N*z*.32,V*1.52+.81,B+z/2+.04,.16,.37,.02,16761449);F(W,V*1.52+1.21,B,z+1.63,z+1.63,1.11,.31,!0,0)}let C=new Mr(1,0);_(0,-.6,-2,22.6,1.18,13.1,7965860);for(let V=-10;V<=10;V++)for(let z=-7;z<5;z++){let W=Math.abs(V)<=1?12568273:13360106;_(V*1.067,-.055,(z-.47)*.99,1.052,.11,.97,I(W,.14))}for(let V of ve){_(V*1.68,.006,1.96,.12,.04,5.14,qe);for(let z=0;z<46;z++){let W=V*(2.08+t()*10),B=4.57+t()*.66;p(C,I(7829096,.6),W,-.64,B,Zt(.68*t()+.11,.25+t()*.4,.55),c.setFromAxisAngle(x,z))}for(let z=0;z<50;z++){let W=V*(11.07+t()*3.2),B=t()*16.8-11.55;p(C,I(5527890,.45),W,-.47,B,Zt(1+t(),t()*2.02+.66,1.15),c.setFromAxisAngle(x,z)),z%3&&M(W,.8,B,.85,.75,.84,I(_l,.57))}for(let[z,W,B]of[[4.56,.88,1.3],[9.15,-3.9,1.64],[10.28,3.35,.77],[3.32,1.85,.6]])for(let N=0;N<8;N++){let k=t()*.42+.17;p(C,I(N<5?15004671:9351618,.7),V*z+(t()-.5)*1.72,.089,W+(t()-.5)*.81,Zt(k*B,k*.85*B,k*B))}for(let z=0;z<42;z++){let W=V*(t()*9.15+1.9);M(W,.02,4.26-t()*.26,t()*.54+.28,t()*.11+.04,t()*.34+.16,qe),M(W,.022,t()*.87+.34,t()*.68+.3,t()*.19+.11,t()*.39+.35,qe)}}function A(V,z){M(V,1.19,z,.32,.15,.32,qe);for(let[W,B,N,k,st]of[[0,.28,.15,Ki,.205],[.14,.14,.46,Br,.1],[.6,.15,.14,Ki,.27],[.73,.24,.31,16760143,.19],[1.04,.34,.23,Fr,.06],[1.25,.09,.16,hn,.018]])y(V,W,z,B,N,k,st,6);for(let W of ve)y(V+.136*W,.723,z+.156,.021,.34,ln)}for(let V of ve){A(2.23*V,1.48),A(4.85*V,4.02);for(let z=0;z<11;z++){let W=4.38*V+(t()-.5)*2.58,B=2.23+t()*1.2,N=.99+t()*.95;y(W,B,N,.01,.76,Me),_(W,B-.18,N,.156,.4,.031,z%2?si:14561818),_(W,B-.145,N+.022,.041,.181,.011,Br)}}y(-2.68,0,2.32,.69,.144,Ki,.67,16);for(let V of ve)for(let z of ve)y(-2.68+.25*V,.13,2.32+.25*z,.061,.35,hn,.085);U(-2.68,.33,2.32,[[0,0],[.42,.09],[.59,.25],[.58,.42],[.5,.55],[.62,.59],[.62,.67],[.5,.68],[.49,.59],[0,.6]],5464394),y(-2.68,.91,2.32,.64,.053,Me,.64,20);for(let V of ve)v([Zt(-2.68+.54*V,.57,2.32),Zt(-2.68+.78*V,.79,2.32),Zt(-2.68+.76*V,1.04,2.32),Zt(-2.68+.54*V,.96,2.32)],.049,hn);for(let V=0;V<20;V++){let z=V*zs/10;M(-2.68+.568*Math.sin(z),.62,2.32+.568*Math.cos(z),.06,.061,.061,Me)}let G=V=>Zt(0,.59*Math.sin(V*zs)-.025,4.33+V*7.67);for(let V=0;V<24;V++){let z=G((V+.5)/24);for(let W of ve)M(1.47*W,z.y,z.z,.23+t()*.29,.045+t()*.086,.34,qe);p(o,I(9726056),0,z.y-.077,z.z,Zt(3.29,.166,.321),c.setFromAxisAngle(Zt(1,0,0),-.242*Math.cos(zs*V/24)))}for(let V of ve){for(let z=0;z<=8;z++){let W=G(z/8);y(1.51*V,W.y-.32,W.z,.084,1.21,si),M(V*1.51,W.y+1,W.z,.133,.077,.13,qe),M(V*1.51,W.y+.89,W.z,.102,.14,.102,Me)}for(let z of[-.185,.31,.75]){let W=Array.from({length:11},(B,N)=>G(N/10).add(Zt(V*1.51,z,0)));v(W,z<0?.18:.073,si,25),z>.5&&v(W.map(B=>B.clone().add(Zt(0,.079,0))),.063,qe,24)}}for(let V of ve)for(let z=0;z<62;z++){let W=V*(2.8+t()*11),B=z%2?11.91:4.56;M(W,-.534,B,.28+t()*.92,.157+t()*.31,.54+t()*.9,I(qe))}_(0,-.4,18.43,34,.71,12.88,_l);for(let V=-2;V<=2;V++)for(let z=0;z<13;z++)_(V*.87,-.04,12.48+z*.97,.85,.08,.948,I(12833250,.34));for(let V of ve){A(2.22*V,12.51),Q(2.15*V,0,14.85,3.67,!0,5);for(let z=0;z<42;z++){let W=V*(1.98+t()*11),B=12.02+t()*1.26;p(C,I(z%3?qe:8620439,.59),W,-.21,B,Zt(.32+t()*.52,t()*.81+.13,.6),c.setFromAxisAngle(x,z))}}function K(){let V=new jt;V.setAttribute("position",new zt(e,3)),V.setAttribute("normal",new zt(n,3)),V.setAttribute("color",new zt(s,3)),V.setIndex(r);let z=new Jt(V,new We({vertexColors:!0,side:me}));return z.castShadow=z.receiveShadow=!0,i.add(z),e=[],n=[],s=[],r=[],z}K();for(let{x:V,y:z,z:W,w:B,h:N,words:k}of b){let it=function(){dt.clearRect(0,0,512,186),dt.font="146px TempleBrush, KaiTi, serif",dt.textAlign="center",dt.textBaseline="middle",dt.fillStyle="#ffda82",dt.fillText(k,256,100,490),wt.needsUpdate=!0};var xt=it;let st=document.createElement("canvas");st.width=512,st.height=186;let dt=st.getContext("2d"),wt=new be(st);wt.colorSpace=ie,it(),document.fonts.load("146px TempleBrush",k).then(it);let R=new Jt(new Ue(B,N),new ye({map:wt,transparent:!0}));R.position.set(V,z,W),i.add(R)}return function(z){return z({box:_,ball:M,pillar:y,bar:E,polyline:v,lathe:U,lantern:q,bracket:Z,canopy:F,add:p}),K()}}var kn=Math.PI,vn=[-1,1],Vs=(...i)=>new J(...i),Ng=1537138,ji=3282455,Pn=10624530,Ke=16235859,Pe=11760674,Or=472892,qa=["\u56DB\u5B63\u5E73\u5B89","\u798F\u6167\u53CC\u589E","\u9616\u5BB6\u5409\u7965","\u6240\u613F\u7686\u6210","\u8BF8\u4E8B\u987A\u9042","\u5E7F\u7ED3\u5584\u7F18","\u98CE\u8C03\u96E8\u987A","\u56FD\u6CF0\u6C11\u5B89","\u91D1\u699C\u9898\u540D"],yl=["\u6708\u5370\u7985\u6C60\u4E07\u5FF5\u7A7A","\u83B2\u5F00\u51C0\u571F\u5C18\u5FC3\u9759","\u534A\u76CF\u660E\u706F\u7167\u5BA2\u5FC3","\u4E00\u58F0\u6E05\u78EC\u9192\u5343\u68A6"];function Fg(i){let t=document.createElement("canvas"),e=t.getContext("2d");t.width=t.height=2048;let n=new be(t);n.colorSpace=ie,n.anisotropy=4;let s=new Map,r=[],o=[],a=(u,d,l,m,x)=>s.set(u,[d,l,m,x]);yl.forEach((u,d)=>a(u,d*144,0,140,1080)),qa.forEach((u,d)=>a(u,600+102*d,0,96,500)),a("\u4F5B\u5149\u666E\u7167",600,520,1152,304),a("\u56DE\u5934\u662F\u5CB8",600,840,1024,240),a("floral",0,1100,1536,220),a("lotus",0,1330,716,716),a("window",734,1330,512,716),a("carpet",1260,1330,768,716);function h(){e.clearRect(0,0,2048,2048);for(let[l,[m,x,g,p]]of s){if(/^[a-z]/.test(l))continue;let _=p>g;e.textAlign="center",e.textBaseline="middle",e.font=Math.floor(Math.min(g,p)*.91)+"px TempleInk,KaiTi,serif";for(let[M,y]of[...l].entries()){let E=m+g*(_?.5:(M+.5)/l.length),v=x+p*(_?(M+.52)/l.length:.55);e.fillStyle="#712509",e.fillText(y,E+1,v+4),e.fillStyle="#ffdf84",e.fillText(y,E,v)}}function u(l,m,x){e.save(),e.translate(l,m);for(let g=0;g<3;g++){let p=x*(1-g*.27);e.rotate(kn/12),e.fillStyle=["#379888","#aa361b","#f18d3f"][g],e.strokeStyle="#ffcd79",e.lineWidth=x*.016;for(let _=0;_<12;_++)e.rotate(kn/6),e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(-p*.25,-p*.49,-p*.15,-p*.78,0,-p),e.bezierCurveTo(p*.15,-p*.78,p*.25,-p*.49,0,0),e.fill(),e.stroke()}e.fillStyle="#fed882",e.beginPath(),e.arc(0,0,.14*x,0,2*kn),e.fill(),e.restore()}e.fillStyle="#0c4348",e.fillRect(0,1100,1536,220);for(let l=0;l<6;l++){let m=128+256*l;u(m,1210,89);for(let x of vn)e.strokeStyle="#ebb571",e.lineWidth=4,e.beginPath(),e.moveTo(m,1210+x*96),e.bezierCurveTo(m+145*x,1210+101*x,m+152*x,1210-66*x,m+98*x,1210-24*x),e.stroke()}e.fillStyle="#0b4246",e.fillRect(0,1330,716,716),u(358,1688,346);let d=e.createLinearGradient(0,1330,0,2046);d.addColorStop(0,"#7a331c"),d.addColorStop(.28,"#d59053"),d.addColorStop(.69,"#ffe795"),d.addColorStop(1,"#bc6131"),e.fillStyle=d,e.fillRect(734,1330,512,716),e.strokeStyle="#59281a",e.lineWidth=12;for(let l=0;l<=4;l++)for(let m=0;m<=5;m++){let x=734+l*128,g=1330+m*143;e.beginPath(),e.moveTo(x-51,g),e.lineTo(x-51,g+57),e.lineTo(x+51,g+57),e.lineTo(x+51,g-57),e.lineTo(x-51,g-57),e.closePath(),e.stroke()}e.fillStyle="#892319",e.fillRect(1260,1330,768,716);for(let l=0;l<12;l++)for(let m=0;m<13;m++)e.strokeStyle="#ae4430",e.lineWidth=1.7,e.beginPath(),e.moveTo(1260+64*m,1330+62*l),e.lineTo(1292+64*m,1361+62*l),e.lineTo(1260+64*m,1392+62*l),e.stroke();for(let l=0;l<3;l++)e.strokeStyle=l===1?"#462727":"#f6ad4b",e.lineWidth=l===1?24:4,e.strokeRect(1266+18*l,1336+18*l,756-l*36,704-l*36);for(let l of[1284,2004])for(let m=0;m<14;m++)u(l,1356+m*51,13);n.needsUpdate=!0}h(),document.fonts.load("120px TempleInk",yl.join("")+qa.join("")).then(h);function c(u,d,l,m,x,g,p=0,_=0){let[M,y,E,v]=s.get(u),I=new Ge(_,p,0,"YXZ");for(let[U,b]of[[0,0],[1,0],[1,1],[1,1],[0,1],[0,0]]){let T=Vs((U-.5)*x,(b-.5)*g,0).applyEuler(I);r.push(d+T.x,l+T.y,m+T.z),o.push((M+2+(E-4)*U)/2048,1-(y+2+(v-4)*(1-b))/2048)}}function f(){let u=new jt;u.setAttribute("position",new zt(r,3)),u.setAttribute("uv",new zt(o,2)),i.add(new Jt(u,new ye({map:n,alphaTest:.32})))}return{panel:c,finish:f}}function Bu(i,t,e){let n=ks(1244),{panel:s,finish:r}=Fg(i),o=[];e(({box:p,bar:_,lathe:M,pillar:y,ball:E,bracket:v,polyline:I,canopy:U,lantern:b})=>{function T(D,H,C,A,G=.31){p(D,H,C,A,G,.31,Or);for(let K of vn)p(D,H+K*G*.5,C,A+.02,.043,.354,Ke);for(let K of vn)s("floral",D,H,C+K*.159,A,G*.92,K<0?kn:0)}function F(D,H,C,A,G,K=.425){p(D,H,C,K+.065,A+.1,.104,Pe),p(D,H,C+.04,K,A,.06,2365203);for(let xt of vn)p(D+xt*(K*.5-.02),H,C+.073,.008,A-.035,.01,Ke),p(D,H+xt*(A*.5-.02),C+.073,K-.04,.01,.01,Ke);s(G,D,H,C+.082,K*.91,A*.938)}function q(D,H,C,A){o.push([D,H,C,A])}function Z(D,H,C,A){M(D,H,C,[[.152,0],[.158,.036],[.1,.063],[.034,.17],[.05,.39],[.147,.435],[.151,.473],[0,.473]].map(([G,K])=>[G*A,K*A]),Ke,14),y(D,H+.47*A,C,.057*A,.27*A,15869195),y(D,H+.74*A,C,.009,.03,ji),E(D,H+.82*A,C,.037*A,.085*A,.037*A,16774312),q(D,H+.822*A,C,.462*A)}function Q(D,H,C,A){y(D,H,C,.012,6.32-H,Pe);for(let G=0;G<16;G++){let K=kn*G/8,xt=Math.cos(K),V=Math.sin(K);E(D+.258*xt*A,H-.378*A,C+.258*V*A,.08*A,.36*A,.08*A,16747815),G%2===0&&_(Vs(D+xt*.32*A,H-.11*A,C+V*.32*A),Vs(D+xt*.32*A,H-.66*A,C+V*.32*A),.012,Pe)}for(let[G,K]of[[.18,0],[.31,-.065],[.34,-.105],[.34,-.64],[.31,-.69],[.18,-.76],[.096,-.795]])y(D,H+K*A,C,G*A,.05*A,Pe,G*A,12);y(D,H-1.15*A,C,.04*A,.35*A,Pn,.023*A),E(D,H-.85*A,C,.071,.072,.071,Ke),q(D,H-.372*A,C,1.21*A)}function nt(D,H,C,A){p(D,H+.034,C,.354,.066,.246,Pe),p(D,H+.09,C,.318,.053,.21,Pn),p(D,H+.348,C,.262,.463,.132,Ke),p(D,H+.354,C+.014,.216,.44,.135,Pn),E(D,H+.584,C,.127,.105,.062,Pe),E(D,H+.605,C+.049,.083,.068,.033,Pn),E(D,H+.614,C+.083,.036,.033,.01,Ke);for(let G of vn)E(D+G*.118,H+.541,C,.044,.081,.072,Pe),p(D+G*.105,H+.353,C+.094,.013,.46,.01,Ke);s(qa[A%qa.length],D,H+.36,C+.092,.145,.403)}p(0,6.441,-6.46,10.58,.1,10.4,ji);for(let D of vn)p(D*5.201,3.751,-6.45,.11,5.48,10.31,7021594);p(0,3.69,-11.32,10.49,5.42,.11,6495765);for(let D=-3;D<=3;D++)for(let H=0;H<7;H++){let C=D*1.5,A=-2.01-H*1.48;p(C,6.342,A,1.47,.08,1.45,Or),p(C,6.286,A,1.286,.044,1.28,Ke),s("lotus",C,6.258,A,1.247,1.243,0,kn/2)}for(let D=0;D<5;D++)T(0,6.054,-1.34-2.47*D,10.61);for(let D of vn){let H=D*2.65;p(H,5.95,-6.41,.28,.33,10.29,Or);for(let A of[-3.94,-6.49,-9.19]){y(H,1,A,.354,.17,6443330,.31,16),y(H,1.151,A,.316,.13,Pe,.225,16),y(H,1.28,A,.228,4.54,Pn,.212,20);for(let G of[1.29,1.35,5.14,5.24,5.41])y(H,G,A,.24,.043,Ke,.24,16);v(H,5.417,A,1.33)}for(let[A,G,K]of[[-6.23,D<0?0:1,3.42],[-.977,D<0?2:3,3.42]])F(A<-2?H:D*2.25,3.236,A,K,yl[G]);for(let A of[-3.3,-5.18,-7.9,-10.13])Q(D*3.87,5.5,A,1.25),p(D*5.114,3.58,A,.187,5.27,.21,6496787),s("window",D*5.13,3.69,A+.99,1.71,2.68,-D*kn/2);for(let A of[1,2,3]){let G=D*A*1.5;s("window",G,3.7,-1.56,1.297,2.42,kn),p(G,1.74,-1.557,1.44,1.24,.068,Pn);for(let K of[-1,1])p(G+K*.663,3.54,-1.59,.094,4.94,.106,Pe)}let C=D*3.84;p(C,2.59,-9.15,2.25,3.14,.25,ji);for(let A of vn)y(C+A*1.071,1,-8.99,.068,3.38,Pn);for(let A=0;A<4;A++){let G=1.34+.748*A;p(C,G-.044,-8.87,2.16,.087,.55,6429712),p(C,G-.026,-8.59,2.19,.026,.029,Ke);for(let K=0;K<5;K++)nt(C+(K-2)*.394,G,-8.789,A*5+K+(D>0?5:0))}T(C,4.28,-8.89,2.33,.267);for(let A=0;A<4;A++)Z(D*4.67,1,-4.78-A*.76,1.16);for(let A=D===1?1:0;A<3;A++){let G=D*1.74,K=-3.57-A*.756;y(G,1.045,K,.34,.087,7742745,.368,24),y(G,1.129,K,.378,.028,Pe,.366,24),y(G,1.156,K,.363,.08,14045983,.285,24)}}p(0,1.002,-6.47,10.52,.02,10.42,4006166);for(let D=-6;D<=6;D++)for(let H=0;H<13;H++){let C=.86+n()*.27;p(D*.801,1.022,-1.876-H*.76,.793,.026,.751,new Vt(8676435).multiplyScalar(C))}for(let D=0;D<3;D++)s("carpet",0,1.041,-2.56-D*1.775,2.081,1.775,0,-kn/2);for(let[D,H,C,A,G]of[[1.112,5.17,.19,3.22,ji],[1.249,5.07,.117,3.08,Ke],[1.425,4.92,.3,2.86,Pn],[1.611,5.21,.1,3.18,Pe],[1.69,5.26,.066,3.27,ji]])p(0,D,-9.53,H,C,A,G);s("floral",0,1.42,-8.092,4.9,.26);for(let D of[-4.45,-2.45,-1.84,1.84,2.45,4.45])y(D,1.046,-10.94,.2,5.17,Pe,.16,20);for(let D=0;D<35;D++)p((D-17)*.282,3.63,-11.18,.033,5.1,.084,Pe);for(let D of vn){Q(D*1.826,5.706,-7.651,1.43),Q(D*1.46,5.77,-3.84,.92);for(let[A,G]of[[1.64,-7.43],[1.28,-7.43],[2.02,-7.43]])Z(A*D,1.037,G,A===1.64?2.6:2.15);let H=D*1.155;for(let A of[-5.476,-6.137])p(H,1.428,A,.102,.78,.102,ji),p(H,1.111,A,.16,.1,.154,Pe),p(H,1.62,A,.165,.045,.154,Pe);let C=D*1.133;M(C,1.86,-5.951,[[.127,0],[.135,.05],[.103,.08],[.164,.226],[.126,.33],[.072,.39],[.063,.47],[.098,.51],[.074,.514],[.056,.41]],Ng);for(let A of[.03,.27,.485])y(C,1.86+A,-5.951,A>.33?.087:.151,.028,Ke,A>.33?.09:.146,20);for(let A=-2;A<=2;A++){let G=C+A*.129,K=2.754+n()*.274,xt=-5.95+n()*.21;I([Vs(C,2.321,-5.951),Vs((G+C)*.5,2.611,xt),Vs(G,K,xt)],.009,6310947);for(let V=0;V<6;V++)E(G+.04*Math.sin(V*1.045),K+.046*Math.cos(V*1.045),xt,.04,.04,.035,A%2?16763304:16140344);E(G,K,xt+.024,.017,.016,.026,Ke)}y(.806*D,1.86,-5.55,.198,.066,Pe,.215,20);for(let A=0;A<4;A++)E(.81*D+.098*Math.sin(A*2.09),A===3?2.121:2.008,-5.55+.088*Math.cos(A*2.09),.081,.084,.083,16747289)}p(0,1.752,-5.801,2.7,.125,1.11,Pn),p(0,1.827,-5.801,2.75,.067,1.174,Pe),p(0,1.659,-5.433,2.32,.23,.091,ji),s("floral",0,1.644,-5.379,2.145,.199);for(let[D,H,C,A]of[[5.52,-3.654,"\u4F5B\u5149\u666E\u7167",1],[5.213,-1.81,"\u56DE\u5934\u662F\u5CB8",-1]]){p(0,D,H,2.41,.698,.123,Ke),p(0,D,H+.028*A,2.339,.644,.131,Or),s(C,0,D,H+.102*A,2.186,.561,A<0?kn:0);for(let G of vn)y(G*.888,D+.343,H,.023,6.35-D-.343,Pe)}for(let D of vn)p(D*7.5,1.09,18.73,11.61,2.18,.29,Pn),p(D*7.5,2.256,18.73,11.86,.166,.68,Or),p(D*7.5,2.392,18.73,11.91,.13,.706,15661055),y(D*1.76,0,18.59,.184,3.67,Pn),b(D*1.186,3.116,18.17,1.24),v(D*1.76,3.45,18.59,1.13);T(0,3.34,18.59,4.87),U(0,3.76,18.59,5.94,3.14,1.32,.435);for(let D of vn){let H=-7.88+D*1.131;b(H,2.945,1.423,.72),q(H,2.61,1.425,.62)}for(let D of[-.833,.14,1.135])T(-7.88,2.951,D,3.11,.18)}),r();let a=Su();a.position.set(0,1.726,-9.487),a.scale.setScalar(1.702),i.add(a);let h=Mu();h.scale.setScalar(.288),h.position.set(-1.56,1.038,-2.583),i.add(h);let c=new _e;c.position.set(0,1.862,-5.817),c.scale.setScalar(.247),i.add(c);let f=ml(null,{renderer:t,group:c});Du(i);let u=document.createElement("canvas");u.width=u.height=128;let d=u.getContext("2d"),l=d.createRadialGradient(64,64,0,64,64,64);for(let[p,_]of[[0,"#ffec9ee0"],[.25,"#ff9e4588"],[.56,"#ff89172b"],[1,"#ff590000"]])l.addColorStop(p,_);d.fillStyle=l,d.fillRect(0,0,128,128);let m=new ws({map:new be(u),blending:ki,transparent:!0,depthWrite:!1});for(let[p,_,M,y]of o){let E=new xr(m);E.scale.set(y,y,1),E.position.set(p,_,M+.21*y),i.add(E)}let x=new Rs(16759926,6.6,8,1.54);x.position.set(-1.14,4.47,-4.92),i.add(x);let g=new Rs(16766619,3.4,4,1.8);return g.position.set(-8.79,2.35,1.67),i.add(g),{fish:f}}var zr=new J;function Mn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),h=Math.PI/4;zr.copy(t),zr[n]=0,zr.normalize();let c=.5*o/(o+a),f=1-zr.angleTo(i)/h;return Math.sign(zr[e])===1?f*c:a/(o+a)+c+c*(1-f)}var kr=class i extends De{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let h=new J,c=new J,f=new J(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,l=this.attributes.uv.array,m=u.length/6,x=new J,g=.5/o;for(let p=0,_=0;p<u.length;p+=3,_+=2)switch(h.fromArray(u,p),c.copy(h),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[p+0]=f.x*Math.sign(h.x)+c.x*r,u[p+1]=f.y*Math.sign(h.y)+c.y*r,u[p+2]=f.z*Math.sign(h.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/m)){case 0:x.set(1,0,0),l[_+0]=Mn(x,c,"z","y",r,n),l[_+1]=1-Mn(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),l[_+0]=1-Mn(x,c,"z","y",r,n),l[_+1]=1-Mn(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),l[_+0]=1-Mn(x,c,"x","z",r,t),l[_+1]=Mn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),l[_+0]=1-Mn(x,c,"x","z",r,t),l[_+1]=1-Mn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),l[_+0]=1-Mn(x,c,"x","y",r,t),l[_+1]=1-Mn(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),l[_+0]=Mn(x,c,"x","y",r,t),l[_+1]=1-Mn(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Oe=Math.PI,vl="watcher-tile-name";function Bg(){let i=[];function t(f,u,d=0,l=0,m=0,x=0){let g=f.index?f.toNonIndexed():f.clone();g.deleteAttribute("uv"),g.rotateZ(x).translate(d,l,m);let p=new Vt(u),_=g.attributes.position.count,M=new Float32Array(_*3);for(let y=0;y<_;y++)p.toArray(M,y*3);g.setAttribute("color",new Ee(M,3)),i.push(g)}let e=11828289,n=16043137;t(new kr(.718,.718,.07,2,.016),3691861),t(new kr(.72,.72,.039,1,.01),e);for(let f of[-1,1]){let u=new De(.663,.009,.01);for(let d=0;d<4;d++){let l=d*Oe/2;t(u,n,.33*Math.cos(l),.33*Math.sin(l),f*.035,l+Oe/2)}}let s=new xn(.008,8,5);for(let f of[-.29,.29])for(let u of[-.29,.29])t(new De(.034,.034,.005),e,f,u,.037,Oe/4),t(s,n,f,u,.041);let r=(f,u,d,l)=>t(new Li(f,u,6,56),d,0,0,l);r(.302,.005,e,.037),r(.271,.004,8166289,.036);let o=new xn(.007,7,4);for(let f=0;f<48;f++){let u=Oe*f/24;t(o,f%3===0?n:11322285,.286*Math.cos(u),.286*Math.sin(u),.037)}function a(f,u,d){let l=[],m=[];for(let g=0;g<=12;g++)for(let p=0;p<=8;p++){let _=g/12,M=p/4-1,y=Math.sin(Oe*_)**.67,E=d*y*(1-.85*M*M+.19*Math.exp(-24*M*M));l.push(u*y*M,.039+(f-.039)*_,.035+E);let v=g*9+p;g&&p&&m.push(v-10,v-9,v,v-10,v,v-1)}let x=new jt;return x.setAttribute("position",new zt(l,3)),x.setIndex(m),x.computeVertexNormals(),x}let h=a(.26,.061,.022),c=a(.23,.062,.036);for(let f=0;f<8;f++)t(h,6984840,0,0,0,f*Oe/4+Oe/8),t(c,10796453,0,0,0,f*Oe/4);t(new mn(.054,.064,.037,24).rotateX(Oe/2),e,0,0,.055),r(.057,.006,n,.073);for(let f=0;f<6;f++)t(s,n,.031*Math.cos(f*Oe/3),.031*Math.sin(f*Oe/3),.074);return t(s,n,0,0,.075),new Jt(Wa(i),new Ui({vertexColors:!0,roughness:.68,metalness:.12}))}function Og(i){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),n=e.createRadialGradient(220,142,16,258,258,355);n.addColorStop(0,"#3c5957"),n.addColorStop(1,"#172e32"),e.fillStyle=n,e.fillRect(0,0,512,512);let s=1429,r=()=>(s=s*16807%2147483647)/2147483647;for(let d=0;d<16e3;d++)e.fillStyle=d%2?"#ffffff10":"#08121a20",e.fillRect(r()*512,r()*512,r()*3+1,r()*1.5+1);e.lineWidth=2,e.strokeStyle="#cfb076",e.strokeRect(13,13,486,486);for(let d=0;d<4;d++)e.beginPath(),e.moveTo(13,78),e.lineTo(32,78),e.lineTo(32,32),e.lineTo(78,32),e.lineTo(78,13),e.stroke(),e.translate(512,0),e.rotate(Oe/2);let o='"Songti SC","STSong","Noto Serif CJK SC",serif';e.fillStyle="#bf432d",e.fillRect(391,384,53,68),e.textAlign="center",e.textBaseline="middle",e.fillStyle="#ffe4b3",e.font="bold 25px "+o,e.fillText("\u91CD",417,406),e.fillText("\u7F6E",417,433);let a=document.createElement("canvas");a.width=a.height=512;let h=a.getContext("2d"),c=new be(a);c.colorSpace=ie;let f=new Jt(new Ue(.644,.644),new ye({map:c}));f.position.z=-.0356,f.rotation.x=Oe;function u(d){h.drawImage(t,0,0),h.textAlign="center",h.textBaseline="middle";let l=d||(i?"Your name":"\u5F85\u541B\u9898\u540D"),m=Array.from(l),x=/^[\u3400-\u9fff]+$/.test(l),g=m.length>4?2:1,p=Math.ceil(m.length/g),_=x?Math.min(136,344/p):92;h.font="bold "+_+"px "+o,h.shadowColor="#0d2126",h.shadowBlur=4,h.shadowOffsetY=-4,h.fillStyle=d?"#ffdf92":"#acb7a2",x?m.forEach((M,y)=>{let E=Math.floor(y/p),v=256+((g-1)/2-E)*_*1.32;h.fillText(M,v,260+_*(y%p-(p-1)/2))}):(h.measureText(l).width>406&&(h.font="bold "+Math.floor(_*406/h.measureText(l).width)+"px "+o),h.fillText(l,256,255,410)),c.needsUpdate=!0}return u(""),{plaque:f,paint:u}}var zg=`
#temple-tile{box-sizing:border-box;position:fixed;inset:auto 0 max(16px,env(safe-area-inset-bottom));margin:0 auto;width:min(440px,94vw);max-width:none;max-height:90dvh;overflow:auto;background:#fff8e9;color:#35241b;padding:14px 18px 13px;border:1px solid #efdcb4;border-radius:16px;box-shadow:0 12px 52px #1a0f0866;font:14px/1.45 system-ui,sans-serif;text-align:left;color-scheme:light}
#temple-tile::backdrop{background:linear-gradient(#110b0714 50%,#130c073b)}
#temple-tile *{box-sizing:border-box}
#temple-tile form{display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:9px;align-items:center;margin:0}
#temple-tile strong{grid-column:1/3;font:700 20px/1.3 var(--song,serif);letter-spacing:.04em}
#temple-tile button{font:600 14px/1.2 system-ui,sans-serif;min-height:40px;cursor:pointer;color:#8a3222;background:none;border:0;border-radius:9px;padding:0 8px;white-space:nowrap}
#temple-tile button[data-tile-close]{justify-self:end;min-height:32px;width:38px;color:#634531;font:24px/1 sans-serif}
#temple-tile button[data-tile-save]{background:#a63723;color:#fffbeb;padding:0 17px}
#temple-tile input{width:100%;min-width:0;height:42px;padding:0 11px;border-radius:8px;border:1px solid #d8bf97;background:#fffdf6;color:#35241b;font:16px/1.3 system-ui,sans-serif}
#temple-tile button:disabled{opacity:.46;cursor:default}
#temple-tile :focus-visible{outline:2px solid #97601b;outline-offset:2px}
#temple-tile small{grid-column:1/-1;font-size:12px;color:#70533b}
@media(max-height:560px) and (min-width:461px){#temple-tile{padding:8px 12px;bottom:max(6px,env(safe-area-inset-bottom));width:min(660px,96vw)}#temple-tile form{grid-template-columns:auto minmax(80px,1fr) auto auto auto;gap:6px}#temple-tile strong{grid-column:auto;font-size:16px}#temple-tile button[data-tile-close]{grid-area:1/5}}
@media(max-width:460px){#temple-tile{padding:10px 12px}#temple-tile form{gap:6px}#temple-tile button[data-tile-save]{padding-inline:11px}}
`;function Vr(i){return Array.from(i.replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g,"").trim()).slice(0,12).join("")}function Ou(i,t){let e=document.documentElement.lang==="en",n=(U,b)=>e?b:U,s=new _e,{plaque:r,paint:o}=Og(e);s.name="lotus-tile",s.position.set(1.55,1.04,-3.24),s.rotation.x=-Oe/2,s.add(Bg(),r),i.add(s);let a,h,c,f,u,d="",l=0,m=!1,x=matchMedia("(prefers-reduced-motion: reduce)"),g=n("\u53EA\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\uFF0C\u5176\u4ED6\u8BBF\u5BA2\u770B\u4E0D\u5230\u3002","Only saved in this browser. Other visitors cannot see it.");function p(){let U=Vr(h.value);o(U),c.disabled=!U||U===d,f.disabled=!d&&!U,u.textContent=g}function _(U){try{U?localStorage.setItem(vl,U):localStorage.removeItem(vl)}catch{u.textContent=n("\u6D4F\u89C8\u5668\u4E0D\u5141\u8BB8\u4FDD\u5B58\uFF0C\u8BF7\u68C0\u67E5\u5B58\u50A8\u8BBE\u7F6E\u3002","Storage is blocked. Check your browser settings.");return}d=h.value=U,p(),u.textContent=U?n("\u5DF2\u523B\u597D\uFF0C\u4EC5\u81EA\u5DF1\u53EF\u89C1\u3002","Inscribed in this browser only."):n("\u9898\u540D\u5DF2\u62B9\u53BB\u3002","Inscription cleared.")}function M(){let U=window.visualViewport;if(!U)return;let b=innerHeight-U.height-U.offsetTop;a.style.bottom=b>20?b+6+"px":"",a.style.maxHeight=Math.max(90,U.height-20)+"px"}function y(){let U=new CSSStyleSheet;U.replaceSync(zg),document.adoptedStyleSheets=[...document.adoptedStyleSheets,U],a=document.createElement("dialog"),a.id="temple-tile",a.setAttribute("aria-labelledby","tile-heading");let b=document.createElement("form");a.append(b);let T=(q,Z,Q="")=>{let nt=document.createElement(q);for(let[D,H]of Object.entries(Z))nt.setAttribute(D,H);return nt.textContent=Q,b.append(nt),nt};T("strong",{id:"tile-heading"},n("\u83B2\u7EB9\u7816 \xB7 \u7559\u540D","Lotus tile"));let F=T("button",{type:"button","data-tile-close":"","aria-label":n("\u5173\u95ED","Close"),autofocus:""},"\xD7");h=T("input",{id:"tile-name",type:"text",maxlength:"24",autocomplete:"off",spellcheck:"false",placeholder:n("\u9898\u540D\uFF0C\u6700\u591A 12 \u5B57","Name, up to 12 characters"),"aria-label":n("\u9898\u540D","Your name"),"aria-describedby":"tile-note"}),f=T("button",{type:"button","data-tile-clear":""},n("\u62B9\u53BB","Clear")),c=T("button",{type:"submit","data-tile-save":""},n("\u523B\u4E0B","Inscribe")),u=T("small",{id:"tile-note",role:"status"},g),b.onsubmit=q=>{q.preventDefault(),c.disabled||_(Vr(h.value))},h.oninput=q=>{q.isComposing||(Array.from(h.value).length>12&&(h.value=Vr(h.value)),p())},h.oncompositionend=()=>{h.value=Vr(h.value),p()},f.onclick=()=>_(""),F.onclick=v,a.oncancel=q=>{q.preventDefault(),v()},a.onclose=()=>{a.open||v()},a.onkeydown=a.onkeyup=q=>q.stopPropagation(),a.onclick=q=>{if(q.target!==a)return;let Z=a.getBoundingClientRect();(q.clientX<Z.left||q.clientX>Z.right||q.clientY<Z.top||q.clientY>Z.bottom)&&v()},document.body.append(a)}function E(){if(!m){a||y();try{d=Vr(localStorage.getItem(vl)||"")}catch{d=""}h.value=d,p(),a.showModal(),m=!0,M(),window.visualViewport?.addEventListener("resize",M),window.visualViewport?.addEventListener("scroll",M)}}function v(){m&&(m=!1,window.visualViewport?.removeEventListener("resize",M),window.visualViewport?.removeEventListener("scroll",M),a.open&&a.close(),h.value="",o(d),t.onTileClose?.())}function I(U){if(l===Number(m))return;l=x.matches?Number(m):_i.clamp(l+(m?1:-1)*U/.82,0,1);let b=l*l*(3-2*l);s.position.y=1.04+.38*b+.215*Math.sin(Oe*b),s.rotation.x=-Oe/2-b*(Oe/2+Math.atan2(1,.77))}return{open:E,update:I,close:v}}function zu(i){let t=new _e;t.name="Incense burner",t.position.set(-2.68,.965,2.32),i.add(t);let{sin:e,cos:n,PI:s,max:r,min:o}=Math,a=2*s,h=9827,c=()=>((h=Math.imul(h,1664525)+1013904223|0)>>>0)/4294967296,f=[],u=[],d=[],l=new Vt;function m(D,H,C,A,G=1){f.push(D,H,C),l.set(A).multiplyScalar(G),u.push(l.r,l.g,l.b)}function x(D,H,C,A){d.push(D,H,C,H,A,C)}function g(D){let H=new jt;H.setAttribute("position",new zt(f,3)),H.setAttribute("color",new zt(u,3)),H.setIndex(d),H.computeVertexNormals();let C=new Jt(H,new We({vertexColors:!0,side:me}));return C.name=D,C.receiveShadow=!0,t.add(C),f=[],u=[],d=[],C}let p=(D,H)=>.055-.17*(D*D+H*H)+.004*e(38*D)*n(25*H)+.003*n(24*D+25*H),_=58;for(let D=0;D<=19;D++)for(let H=0;H<_;H++){let C=a*H/_,A=.507*D/19,G=A*e(C),K=A*n(C);if(m(G,p(G,K)+(c()-.5)*o(.005,A*.075),K,13615273,(.74+.33*c())*(1-.54*(D/19)**6)),D){let xt=D*_+H,V=D*_+(H+1)%_;x(xt-_,xt,V-_,V)}}function M(D,H,C,A,G=10){let K=f.length/3;for(let xt=0;xt<A.length;xt++){let[V,z,W]=A[xt];for(let B=0;B<G;B++){let N=a*B/G;if(m(D+V*C+z*e(N),V,H+z*n(N),W),xt){let k=K+xt*G+B,st=K+xt*G+(B+1)%G;x(k-G,st-G,k,st)}}}}for(let D=0;D<113;D++){let H=c()*a,C=.107+.331*c(),A=C*e(H),G=C*n(H),K=p(A,G)+.002,xt=f.length/3,V=.004+c()**2*.021;if(m(A,K,G,7759445),m(A+.004,K+.002,G+.004,5589573),m(A+V*e(H),K+.004,G-V*n(H),10327178),d.push(xt,xt+1,xt+2),D<16){let z=K+.014+c()*.035;M(A,G,.34*(c()-.5),[[K-.016,.004,8662048],[z-.007,.004,12665640],[z,.004,4405043],[z+.001,0,7168597]],6)}}g("Ash bed");let y=[];for(let D=-1;D<=1;D++){let H=.085*D,C=D===0?-.033:.024,A=.071*D,G=[.419,.438,.414][D+1];M(H,C,A,[[-.074,.006,6428433],[.088,.006,13247252],[.089,.008,9510935],[.178,.008,13906708],[.18,.009,16758325],[.195,.009,16767871],[.196,.009,11485219],[.209,.009,10170646],[.211,.009,16761692],[.215,.009,16768663],[.216,.009,11957305],[G-.04,.009,11361573],[G-.024,.009,3875865],[G-.017,.009,8210736],[G-.013,.009,9593670],[G-.011,.009,8154984],[G,.008,12891554],[G+.002,0,15127484]]),y.push([H+G*A,G,C])}let E=g("Three sticks");E.visible=!1;let v={value:0},I=[],U=[],b=[];function T(D,H,C,A){let G=I.length/3;for(let K=0;K<=A;K++){for(let V of[-1,1])I.push(...D),U.push(V,K/A,H,C);let xt=G+2*K;K<A&&b.push(xt,xt+1,xt+2,xt+1,xt+3,xt+2)}}y.forEach((D,H)=>{T(D,0,H*2.19,40),T(D,1,H*2.19,40),T(D,2,H*2.19,1)});let F=new jt;F.setAttribute("position",new zt(I,3)),F.setAttribute("stream",new zt(U,4)),F.setIndex(b),F.boundingSphere=new Nn(new J(0,.81,0),1.02);let q=new on({transparent:!0,depthWrite:!1,side:me,uniforms:{age:v},vertexShader:`
      uniform float age;
      attribute vec4 stream;
      varying vec4 flow;
      varying float alpha;
      void main(){
        float u=stream.x, h=stream.y, kind=stream.z, phase=stream.w;
        flow=stream;
        vec3 origin=position;
        origin.y -= 0.075*smoothstep(0.,29.,age);
        vec4 p=modelViewMatrix*vec4(origin,1.);
        if(kind>1.5){
          float pulse = .86+.07*sin(12.*age+phase)+.07*cos(17.*age+phase);
          float flare = 1.-smoothstep(.2,1.26,age);
          p.xy += vec2(u,2.*h-1.)*(.069+.038*flare)*pulse;
          p.y -= .015;
          p.z += .012;
          alpha = pulse*(1.-smoothstep(27.,29.,age));
        } else {
          float t=age-3.1*h;
          float sway=sin(2.25*t+phase+.88*kind)+.58*cos(4.7*t+phase);
          float eddy=sin(16.*h+phase+kind*1.6-4.*age);
          vec3 drift=vec3(
            .185*h*h + (.081*h+.009)*sway + .072*h*sin(3.*t+.8) + .035*h*eddy,
            .94*h,
            .115*h*cos(2.64*t+phase)+.057*h*eddy
          );
          drift.x*=smoothstep(0.,.12,h);
          p.xyz += mat3(modelViewMatrix)*drift;
          float width=(.009+.103*h+.105*h*h)*(.94+.22*eddy);
          p.x+=u*width*(1.-.52*kind);
          alpha=(.34-.09*kind)*smoothstep(0.,.028,h)*(1.-smoothstep(.06,1.,h));
          alpha*=smoothstep(-.72,.05,t)*(1.-smoothstep(25.,27.,t));
          alpha*=.85+.15*cos(35.*h-7.*age+phase);
        }
        gl_Position=projectionMatrix*p;
      }
    `,fragmentShader:`
      varying vec4 flow;
      varying float alpha;
      void main(){
        if(flow.z>1.5){
          float r=length(vec2(flow.x,2.*flow.y-1.));
          vec3 color=mix(vec3(1.,.082,.003),vec3(1.,.84,.31),1.-smoothstep(.04,.24,r));
          float opacity=.87*exp(-88.*r*r)+.52*exp(-5.*r*r);
          gl_FragColor=vec4(color,alpha*min(1.,opacity));
        }else{
          float softness=1.-flow.x*flow.x;
          gl_FragColor=vec4(.96,.966,1.,alpha*softness*softness);
        }
        #include <colorspace_fragment>
      }
    `});q.forceSinglePass=!0;let Z=new Jt(F,q);Z.visible=!1,Z.name="Embers and incense smoke",t.add(Z);function Q(D){if(!Z.visible)return;let H=v.value=o(30.2,v.value+r(0,D)),C=1-o(1,H/.38),A=o(1,H/29);E.position.y=.109*C**3,E.scale.y=1-.075*A**2*(3-2*A)/.424,Z.position.y=E.position.y,H>=30.2&&(Z.visible=!1)}function nt(){v.value=0,E.visible=Z.visible=!0,Q(0)}return{light:nt,update:Q}}var Hs=_i.clamp,ku={hall:[0,-3.03,0,3.44,-9.46],tile:[1.55,-2.47,1.55,1.42,-3.24],incense:[-2.68,3.61,-2.68,1.19,2.32],tablets:[3.79,-7.12,3.84,2.56,-8.79],subscribe:[-7.88,2.31,-7.88,1.78,-.05],history:[7.88,1.38,7.88,1.54,-.25],gate:[0,12.45,0,3.08,-.88]};function Ya(i,t){return t>=4.33&&t<=12?.59*Math.sin((t-4.33)*Math.PI/7.67)-.021:Math.abs(i)<5.5?Hs((1.34-t)/1.43,0,1):.57*Hs((3.18-t)/.71,0,1)}function Gs(i,t){let e=Math.abs(i),n=Math.abs(e-7.88);return t>4.03?t<=16.27&&e<=(t>12.32?1.82:1.21):t>=1.43&&e<5.57?e>3.05&&t<2.72||(i+2.68)**2+(t-2.32)**2<1.015||(e-2.23)**2+(t-1.48)**2<.23?!1:(e-4.85)**2+(t-4.02)**2>.168:e>=5.57?e>9.38?!1:t>3.42?!0:n>.82||t<.46?!1:i<0?t>1.01:t<1.01||t>1.99||n<.305:t>-.17?e<1.634:t>-.872?e<4.15:t>-2.398?e<.45:t<-7.97||e>4.29||t<-7.06&&e<2.71||t<-5.009&&e<1.637||t<-3.084&&t>-5.584&&Math.abs(e-1.74)<.49||t<-6.437&&Math.abs(e-1.64)<.834||Math.abs(e-2.65)<.515&&(Math.abs(t+3.94)<.444||Math.abs(t+6.42)<.529)?!1:(i+1.56)**2+(t+2.583)**2>.198}function Za(i,t,e,n){let s=Math.ceil(Math.hypot(i-e,t-n)/.043);for(let r=1;r<=s;r++)if(!Gs(i+(e-i)*r/s,t+(n-t)*r/s))return!1;return!0}function kg(i,t,e,n){if(Za(i,t,e,n))return[[e,n]];let s=(d,l)=>Math.round(d*10)+100+201*(Math.round(l*10)+85),r=d=>[(d%201-100)/10,(Math.floor(d/201)-85)/10],o=new Int32Array(50652),a=new Int32Array(o.length),h=s(e,n),c=0;for(let d of[0,-.05,.05])for(let l of[0,.05,-.05]){let m=s(i+d,t+l),[x,g]=r(m);!a[m]&&Gs(x,g)&&Za(i,t,x,g)&&(a[m]=-1,o[c++]=m)}for(let d=0;d<c&&!a[h];d++){let l=o[d];for(let m of[l+1,l-1,l+201,l-201])a[m]||!Gs(...r(m))||(a[m]=l,o[c++]=m)}if(!a[h])return[];let f=[[e,n]];for(let d=h;d>0;d=a[d])f.push(r(d));let u=[];for(;f.length;){let d=f.findIndex(l=>Za(i,t,...l));if(d===-1)return[];[i,t]=f[d],u.push(f[d]),f.length=d}return u}function Vu({scene:i,camera:t,renderer:e,canvas:n,detail:s,app:r,go:o,tap:a,exit:h,resize:c}){let f=it=>r.querySelector(it),u=document.documentElement.lang!=="en",d=f("[data-interact]"),l=f(".walk-stick"),m=f(".walk-message"),x=u?{hall:"\u6572\u6728\u9C7C",tile:"\u7FFB\u7816\u7559\u540D",incense:"\u4E0A\u9999",history:"\u7FFB\u9605\u8BB0\u5F55",subscribe:"\u63A5\u6536\u63D0\u9192",tablets:"\u770B\u7948\u798F\u724C",cat:"\u627E\u732B\u4F4F\u6301"}:{hall:"Tap woodfish",tile:"Sign tile",incense:"Light incense",history:"Read archive",subscribe:"Get alerts",tablets:"Blessings",cat:"Meet the cat"},g=!1,p,_,M,y=!1,E,v,I,U,b,T,F,q,Z=0,Q=0,nt=0,D=0,H="",C=0,A=new Set,G=()=>g&&!y&&!f("dialog").open;function K(){T=null,F=[],A.clear(),b=null,q=null,Z=Q=0,l.firstElementChild.style.transform="",delete r.dataset.going}function xt(){K(),delete r.dataset.arrived}function V(it){m.textContent=it,m.hidden=!1,clearTimeout(m.timeout),m.timeout=setTimeout(()=>m.hidden=!0,1800)}function z(it){if(!G())return;xt();let R=ku[it];if(F=kg(E,v,R[0],R[1]),!F.length){V(u?"\u8BF7\u5148\u5411\u65C1\u8FB9\u8D70\u4E00\u6B65":"Step to the side first");return}T=it,r.dataset.going=it;for(let ot of r.querySelectorAll("[data-walk]"))ot.setAttribute("aria-pressed",String(it===ot.dataset.walk))}function W(it){if(!g){if(!M){let R=new _e;i.add(R),M=Bu(R,e,ot=>R.add(s(ot))),M.root=R,p=Ou(R,r),_=zu(i)}M.root.visible=!0,g=!0,r.classList.add("walking"),E=0,v=12.45,I=0,U=.167,H="",d.hidden=!0,e.shadowMap.needsUpdate=!0,t.clearViewOffset(),c()}it&&z(it)}function B(){g&&(g=!1,xt(),p.close(),y=!1,M.root.visible=!1,e.shadowMap.needsUpdate=!0,r.classList.remove("walking"),delete r.dataset.place,t.rotation.order="XYZ",c())}function N(it,R,ot){let ft=1-Math.exp(-ot*6.8),pt=Math.atan2(Math.sin(it-I),Math.cos(it-I));return I+=Hs(pt*ft,-ot*3.7,ot*3.7),U+=(R-U)*ft,Math.abs(pt)<.022&&Math.abs(R-U)<.018}function k(){if(!(!G()||!H||T))if(K(),H==="hall")a()&&(M.fish.knock(),V(u?"\u529F\u5FB7 +1":"Wish +1"));else if(H==="incense")_.light(),C=30.3,r.dataset.burning="",V(u?"\u4E00\u70B7\u6E05\u9999 \xB7 \u613F\u4F60\u5E73\u5B89":"May you find peace");else if(H==="tile"){if(Math.hypot(E-1.55,v+2.47)>.06){z("tile");return}y=!0,p.open()}else H==="tablets"?V(u?"\u6240\u613F\u7686\u6210 \xB7 \u56DB\u5B63\u5E73\u5B89":"Peace in every season"):o(H)}r.onTileClose=()=>{y=!1},d.onclick=k;for(let it of r.querySelectorAll("[data-walk]"))it.onclick=()=>z(it.dataset.walk);f("[data-overview]").onclick=h,f("[data-stop]").onclick=xt,l.onpointerdown=it=>{G()&&(xt(),q=it.pointerId,l.setPointerCapture(q),l.onpointermove(it))},l.onpointermove=it=>{if(q!==it.pointerId)return;let R=l.getBoundingClientRect(),ot=it.clientX-R.left-R.width/2,ft=R.top+R.height/2-it.clientY,pt=Math.max(Math.hypot(ot,ft),R.width*.32);Z=ot/pt,Q=ft/pt,l.firstElementChild.style.transform="translate("+Z*R.width*.275+"px,"+-Q*R.width*.275+"px)"},l.onlostpointercapture=it=>{it.pointerId===q&&(Z=Q=0,q=null,l.firstElementChild.style.transform="")};let st=["KeyA","KeyW","KeyS","KeyD","ArrowLeft","ArrowRight","ArrowDown","ArrowUp"];window.addEventListener("keydown",it=>{!G()||it.altKey||it.ctrlKey||it.metaKey||(st.includes(it.code)?(it.preventDefault(),T&&xt(),A.add(it.code)):it.code==="KeyE"&&!it.repeat&&k())}),window.addEventListener("keyup",it=>A.delete(it.code)),window.addEventListener("blur",K),document.addEventListener("visibilitychange",()=>{document.hidden&&K()}),n.addEventListener("pointerdown",it=>{!G()||b||it.button!==0||(b={id:it.pointerId,x:it.clientX,y:it.clientY,yaw:I,pitch:U},n.setPointerCapture(it.pointerId))}),n.addEventListener("pointermove",it=>{if(!b||it.pointerId!==b.id)return;let R=it.clientX-b.x,ot=it.clientY-b.y;if(Math.hypot(R,ot)<5&&!b.moved)return;b.moved=!0,T=null,delete r.dataset.going;let ft=it.pointerType==="touch"?.006:.0043;I=b.yaw+R*ft,U=Hs(b.pitch-ot*ft,-1.36,1.29)}),n.addEventListener("lostpointercapture",()=>{b=null}),n.addEventListener("pointerup",it=>{if(!b||it.pointerId!==b.id)return;let R=!b.moved;if(b=null,!R||!G())return;let ot=new zi,ft=n.getBoundingClientRect();ot.setFromCamera({x:2*(it.clientX-ft.left)/ft.width-1,y:1-2*(it.clientY-ft.top)/ft.height},t);let pt={hall:[0,2.23,-5.83,.64,.44,.54],tile:[1.55,1.06,-3.24,.365,.095,.365],incense:[-2.68,.94,2.32,.73,.79,.65],history:[7.88,1.32,.09,.67,.53,.46],subscribe:[-7.88,1.82,-.05,.84,.91,.84],cat:[-1.56,1.45,-2.58,.35,.39,.32]};for(let[tt,[Mt,Ct,bt,P,S,at]]of Object.entries(pt)){let mt=ot.ray.intersectsBox(new He(new J(Mt-P,Ct-S,bt-at),new J(Mt+P,Ct+S,bt+at)));if(mt&&tt===H){k();return}if(mt&&tt!=="cat"&&Math.hypot(E-Mt,v-bt)<5.7){z(tt);return}}if(ot.ray.direction.y>-.09)return;let ht=new J,ct=Ya(E,v);for(let tt=0;tt<3;tt++)ot.ray.at((ct-t.position.y)/ot.ray.direction.y,ht),ct=Ya(ht.x,ht.z);!Gs(ht.x,ht.z)||!Za(E,v,ht.x,ht.z)||(xt(),F=[[ht.x,ht.z]],T="point",r.dataset.going="point")});function dt(){let it=(R,ot)=>Math.hypot(E-R,v-ot);return y||T?"":it(1.55,-3.24)<1.49?"tile":it(-1.56,-2.58)<1.15?"cat":it(-2.68,2.32)<1.84?"incense":it(-7.88,-.05)<2.52?"subscribe":it(7.88,.12)<1.98?"history":it(0,-5.8)<3.53&&Math.abs(E)<1.76?"hall":it(3.79,-7.12)<1.44||it(-3.79,-7.12)<1.44?"tablets":""}function wt(it,R){p.update(it),C>0&&(_.update(it),C-=it,C<=0&&delete r.dataset.burning);let ot=E,ft=v;if(y)I=0,U=Math.atan2(1.42-2.42,.77);else if(T&&G())if(F.length){let[tt,Mt]=F[0],Ct=tt-E,bt=Mt-v,P=Math.hypot(Ct,bt),S=Math.atan2(Ct,-bt),at=v>4.1?.139:v>0?.038:v<-1.46?.159:.013;P>.02&&N(S,at,it);let mt=Hs(1.22+Math.max(0,v+2)*.261,1.66,3.99),Y=P<.02?1:Math.min(1,it*mt*Hs(Math.cos(S-I)+.28,0,1)/P);E+=Ct*Y,v+=bt*Y,Y===1&&F.shift()}else{let tt=ku[T];(!tt||N(Math.atan2(tt[2]-E,v-tt[4]),Math.atan2(tt[3]-Ya(E,v)-1.42,Math.hypot(tt[2]-E,tt[4]-v)),it))&&(r.dataset.arrived=T,T=null,delete r.dataset.going)}else if(G()){let tt=(...mt)=>Number(mt.some(Y=>A.has(Y)));I+=it*1.92*(tt("ArrowRight")-tt("ArrowLeft"));let Mt=Z+tt("KeyD")-tt("KeyA"),Ct=Q+tt("KeyW","ArrowUp")-tt("KeyS","ArrowDown"),bt=(v<.26?1.76:3.06)*it/Math.max(1,Math.hypot(Mt,Ct)),P=Math.ceil(bt/.046),S=(Mt*Math.cos(I)+Ct*Math.sin(I))*bt/P,at=(Mt*Math.sin(I)-Ct*Math.cos(I))*bt/P;if(Mt||Ct)for(let mt=0;mt<P;mt++)Gs(E+S,v)&&(E+=S),Gs(E,v+at)&&(v+=at)}let pt=Math.hypot(E-ot,v-ft);if(pt&&!T&&r.dataset.arrived&&delete r.dataset.arrived,!T&&!r.dataset.arrived)for(let tt of r.querySelectorAll("[data-walk][aria-pressed=true]"))tt.setAttribute("aria-pressed","false");nt+=pt,D+=((pt>0&&!R?1:0)-D)*(1-Math.exp(-it*8));let ht=v>=4.21?"bridge":v<-1.45&&Math.abs(E)<5.6?"hall":v<2.45&&Math.abs(E)>6?E<0?"subscribe":"history":"court";r.dataset.place!==ht&&(r.dataset.place=ht);let ct=dt();ct!==H&&(H=ct,d.hidden=!H,d.textContent=x[H]||"",d.dataset.interact=H),t.position.set(E,1.42+Ya(E,v)+D*.019*Math.sin(nt*9),v),t.rotation.set(U,-I,0,"YXZ"),t.updateMatrixWorld()}return{enter:W,leave:B,update:wt,stop:K,get active(){return g}}}function Hu(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));let s=new be(n);return s.colorSpace=ie,s}function Vg(){return Hu(1024,384,i=>{i.setTransform(32,0,0,-32,512,384);let t=(r,o,a,h,c)=>{i.fillStyle=c,i.fillRect(r-a/2,o,a,h)};t(0,0,32,12,"#daeaf8");let e=(r,o,a,h)=>{i.beginPath(),i.moveTo(r-a,o+.43),i.quadraticCurveTo(r,o-.49,r+a,o+.43),i.quadraticCurveTo(r+a*.78,o+.35,r+a*.42,o+h),i.lineTo(r-a*.42,o+h),i.quadraticCurveTo(r-a*.78,o+.35,r-a,o+.43),i.fillStyle="#dceeff",i.fill(),i.strokeStyle="#b58237",i.lineWidth=.08,i.stroke()},n=391,s=()=>(n=n*16807%2147483647)/2147483647;for(let r of[-1,1])for(let o of[5.1,11.2])for(let a=0;a<100;a++){let h=s()*6.28,c=s(),f=4.3+Math.sin(h)*c*3.6,u=r<0==o<10?["#425768","#9ab7cd"]:["#c5dbe8","#5e727d"];t(o*r+Math.cos(h)*c*2.3,f,.65+s(),.93,u[a%2])}for(let r of[-7.88,0,7.88]){let o=r?2.67:5.25,a=r?3.69:4.31;t(r,.51,o*1.48,a+1,"#973413");for(let h=-2;h<=2;h++){let c=r+h*o*.295;t(c,1,o*.18,a-1,"#56231d"),t(c,a-1.8,o*.13,1.18,"#e09a4b"),t(c+o*.147,.7,.17,a,"#d43913")}e(r,a,o,r?1.43:1.79),e(r,a+(r?1.4:1.83),o*.8,r?1.2:1.89)}t(0,0,23,.62,"#564d3e"),t(0,1,22,.12,"#dfbe87");for(let r=-11;r<=11;r++)t(r,.59,.13,.63,"#d6ad76")})}function Hg(){let i=31902,t=()=>(i=i*16807%2147483647)/2147483647,e=new Uint8Array(256*256*4),n=r=>r*r*(3-2*r);for(let r=0;r<3;r++){let o=new Float32Array(65536);for(let[a,h]of[[8,.48],[16,.3],[32,.15],[64,.07]]){let c=Float32Array.from({length:a*a},t);for(let f=0;f<o.length;f++){let u=f%256*a/256,d=(f>>8)*a/256,l=Math.floor(u),m=Math.floor(d),x=(l+1)%a,g=(m+1)%a,p=n(u-l),_=n(d-m);o[f]+=h*((c[m*a+l]*(1-p)+c[m*a+x]*p)*(1-_)+(c[g*a+l]*(1-p)+c[g*a+x]*p)*_)}}for(let a=0;a<o.length;a++)e[a*4+r]=Math.round(255*o[a]),e[a*4+3]=255}let s=new Qn(e,256,256);return s.wrapS=s.wrapT=pi,s.magFilter=Ve,s.minFilter=On,s.generateMipmaps=!0,s.needsUpdate=!0,s}function Gg(){return Hu(256,384,i=>{function t(e,n,s,r,o){i.beginPath(),i.ellipse(e,n,s,r,0,0,Math.PI*2),i.fillStyle=o,i.fill()}for(let e=0;e<3;e++){i.save(),i.translate(0,64+128*e);for(let o of[-1,1]){i.save(),i.scale(1,o);for(let a of["M65 0 Q41 29 8 37 Q30 8 23 -2 Z","M173 18 Q159 53 125 46 Q119 27 143 15 Z","M116 11 Q103 32 89 25 L93 8 Z"])i.fillStyle=e===2?"#ffaf6b":"#fff1ce",i.fill(new Path2D(a));i.restore()}let n=new Path2D("M42 0 C104 -15 132 -37 199 -27 C250 -19 252 17 199 27 C132 37 104 15 42 0Z"),s=i.createLinearGradient(0,-28,0,28);s.addColorStop(0,"#dbaa78"),s.addColorStop(.46,"#fffdf0"),s.addColorStop(.8,"#fff1d4"),s.addColorStop(1,"#b49875"),i.fillStyle=s,i.fill(n),i.save(),i.clip(n);let r=e===2?"#ff7413":"#fa3911";t(205,-2,22,23,r),t(177,e===1?-18:21,21,19,r),t(139,e===2?5:-8,e===2?32:20,29,r),t(91,6,19,18,e===1?"#3b3840":r),e===1&&t(157,5,12,10,"#443631"),t(146,-2,48,4,"#fff8d944"),i.restore();for(let o of[-1,1])t(215,o*16,4,4,"#452b19");i.restore()}})}var Wg=`
uniform float pondTime;
uniform sampler2D ripples, templeImage, koiImage;
uniform vec4 school[6];
varying vec3 pondPoint;

vec3 paintPond(vec3 light) {
  vec2 p = pondPoint.xz;
  float t = pondTime;
  vec2 uv = p / vec2(6.2, 2.5);
  vec3 slow = texture2D(ripples, uv * .56 + vec2(.012, -.035) * t).rgb - .5;
  vec3 fast = texture2D(ripples, uv * 1.42 + slow.xy * .105 + vec2(-.043, .052) * t).rgb - .5;
  vec2 fine = texture2D(ripples, uv * vec2(1.36,3.65) + fast.xy * .14 + vec2(.022, .084)*t).rg - .5;
  vec3 wave = slow * .76 + fast * .57;
  float lightLevel = clamp(light.r, .36, 1.25);
  float nearBank = 1. - smoothstep(4.3, 7.3, p.y + wave.x * .45);
  float nearBridge = (1. - smoothstep(1.42, 2.2, abs(p.x))) * (1. - smoothstep(11.86, 12.68, p.y));
  vec3 water = mix(vec3(.038,.124,.194), vec3(.165,.316,.365),
                   .63 + slow.b * 1.35 + wave.g * .25);
  water *= 1. - nearBank * .39 - nearBridge * .46;
  vec3 eyeRay = (pondPoint - cameraPosition) / max(cameraPosition.z - pondPoint.z, .01);
  vec2 reflected = vec2(p.x, 0.) + (p.y + .46) *
                   (vec2(eyeRay.x, -eyeRay.y) + wave.xy * vec2(.19, .52));
  vec3 image = texture2D(templeImage, vec2(.5 + reflected.x / 32., reflected.y / 12.)).rgb;
  float farSky = smoothstep(7.8, 11., reflected.y);
  float glaze = .23 - .15 * farSky;
  water = mix(water, image, glaze);
  water += vec3(.026,.036,.029) * smoothstep(.065,.27, fast.r + wave.b*.53);
  float offset = eyeRay.x - .117 + wave.g * .14;
  float path = exp(-25. * offset * offset);
  water += vec3(.094,.134,.145) * path * (.58 + slow.g);
  water *= lightLevel * (1. - .46 * smoothstep(12., 28., p.y));

  if (p.y > 5. && p.y < 17. && abs(p.x) < 8.2) {
    for (int i = 0; i < 6; i++) {
      vec2 delta = p - school[i].xy;
      if (max(abs(delta.x), abs(delta.y)) > 1.02) continue;
      vec2 f = school[i].zw;
      if (i == 0 || i == 3 || i == 5) {
        float phase = fract(.285*t + .33*float(i) + .37);
        float ring = length(delta - f*.48) + fast.x * .05 - (.12 + phase*.71);
        float edge = min(abs(ring),abs(ring+.125));
        water += vec3(.26,.27,.17) * (1. - smoothstep(.002,.039,edge)) *
                 smoothstep(.05,.22,phase) * (1. - smoothstep(.45,1.,phase));
      }
      delta += fast.xy * .048;
      vec2 fish = vec2(dot(delta, f), dot(delta, vec2(-f.y, f.x)));
      float tail = max(0., .45 - fish.x);
      fish.y += sin(4.7*t + float(i)*1.67 + fish.x*6.) * .135 * tail * tail;
      vec2 q = vec2(.5 + fish.x, .5 + 2.*fish.y);
      if (min(q.x,q.y) <= 0. || max(q.x,q.y) >= 1.) continue;
      q.y = (q.y + mod(float(i), 3.)) / 3.;
      vec4 scale = texture2D(koiImage, q);
      water = mix(water, scale.rgb * (.92 + fast.g*.28) + vec3(.02,.024,.025),
                  scale.a * (.89 + .1*wave.r));
    }
  }
  float crest = fine.r + fine.g*.34 + wave.g*.27;
  float glint = smoothstep(.156, .277, crest + path * .062);
  water += vec3(1.,.83,.52) * (.35 + path * .99) * glint * lightLevel;
  return water;
}
`;function Gu(i){let t=Array.from({length:6},()=>new re),e={templeImage:{value:Vg()},ripples:{value:Hg()},koiImage:{value:Gg()},school:{value:t},pondTime:{value:0}},n=new We;n.onBeforeCompile=a=>{Object.assign(a.uniforms,e),a.vertexShader=`varying vec3 pondPoint;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
pondPoint = (modelMatrix * vec4(position,1.)).xyz;`),a.fragmentShader=Wg+a.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight = paintPond(outgoingLight);
#include <opaque_fragment>`)};let s=new Jt(new Ue(68,42),n);s.name="Lotus pond",s.rotation.x=-Math.PI/2,s.position.set(0,-.565,9),s.receiveShadow=!0,i.add(s);let r=[[-4.3,7.89,1.78,.47,.96,.248,1.69],[-5.37,7.29,1.69,.67,3.93,-.21,1.33],[-4.74,10.97,1.73,.61,2.25,.268,1.36],[4.34,6.71,1.63,.57,1.76,.283,1.52],[4.93,8.78,1.93,.74,5.09,.239,1.72],[3.95,12.85,2.13,.88,2.12,-.194,1.62]];function o(a){e.pondTime.value=a,r.forEach(([h,c,f,u,d,l,m],x)=>{let g=d+a*l,p=Math.cos(g),_=Math.sin(g),M=Math.sign(l)/(Math.hypot(f*_,u*p)*m);t[x].set(h+f*p,c+u*_,-f*_*M,u*p*M)})}return o(0),o}var un=(i=0,t=0,e=0)=>new J(i,t,e),vi=Math.PI*2,Vn=i=>un(Math.cos(i),0,Math.sin(i)),ri=new Map;function Ja(i){let t=i|0;return(e=0,n=1)=>(t=Math.imul(1664525,t)+1013904223>>>0,e+(n-e)*(t/4294967296))}function Xg(i){if(ri.has(i))return ri.get(i);let t=i==="pine",e=i==="red",n=Ja(t?102:e?201:309),s=["#204641","#2d5248","#306456","#3e705e","#4d7f6a","#619276"],r=document.createElement("canvas");r.width=r.height=512;let o=r.getContext("2d"),a=(l,m,x,g,p,_)=>{o.beginPath(),o.moveTo(l,m),o.lineTo(x,g),o.strokeStyle=p,o.lineWidth=_,o.stroke()},h=(l,m,x,g)=>{o.beginPath(),o.arc(l,m,x,0,vi),o.fillStyle=g,o.fill()};function c(l,m,x,g){let p=n(22,36);for(let _=-9;_<=9;_++){let M=x+_*.132+n(-.1,.1),y=p*n(.6,1.15);o.fillStyle=s[Math.max(0,Math.min(5,Math.floor(g+n(-1,2))))],o.beginPath(),o.moveTo(l-4*Math.cos(M),m-4*Math.sin(M)),o.lineTo(l+y*Math.sin(M),m-y*Math.cos(M)),o.lineTo(l+4*Math.cos(M),m+4*Math.sin(M)),o.closePath(),o.fill()}}function f(l,m,x){let g=n(0,vi),p=n()<.5?"#ff5b62":"#ce1531";for(let _=0;_<5;_++){let M=g+vi*_/5,y=l+x*.57*Math.cos(M),E=m+x*.57*Math.sin(M);h(y,E,x*.525,p),h(y,E+2,x*.34,"#db1634")}h(l,m,x*.32,"#8f1625");for(let _=0;_<5;_++)h(l+x*.25*Math.cos(_*5),m+x*.25*Math.sin(_*5),x*.095,"#ffdc78")}o.lineCap="round";for(let l=0;l<4;l++){if(o.save(),o.translate(l%2*256+128,(l>>1)*256+213),o.beginPath(),o.rect(-123,-208,246,246),o.clip(),t){o.scale(.93,.93);for(let m=-3;m<=3;m++){let x=m*.455+n(-.14,.14),g=(175-Math.abs(m)*26)*n(.86,1.01),p=Math.sin(x)*g,_=-Math.cos(x)*g;a(0,12,p,_,"#424231",3);for(let M=0;M<7;M++){let y=M/8+.2,E=x+(M===6?0:(M%2?1:-1)*n(.48,1.46));c(p*y,_*y,E,y*3+n(-1.1,2.8))}}}else for(let m=-1;m<=1;m++){let x=0,g=0,p=m*n(53,104),_=n(130,186);for(let M=1;M<5;M++){let y=p*M/4+n(-11,11),E=-_*M/4+n(-8,8);a(x,g,y,E,"#5d3c36",7-M);let v=Math.min(111,Math.max(-111,y+(M%2?1:-1)*n(14,38))),I=Math.max(-192,E-n(13,47));a(y,E,v,I,"#784239",3.5),n()<.54&&a(y,E-3,v,I-3,"#d7eafa",n(4,8)),e&&n()<.44?(f(y,E,n(9,17)),n()<.7&&h(v,I,n(4,7),"#e5243d")):h(v,I,n(3,7),"#f1f5ff"),x=y,g=E}}o.restore()}let u=new be(r);u.colorSpace=ie,u.anisotropy=4;let d=new We({map:u,vertexColors:!0,side:me,alphaTest:.28,emissive:t?399639:e?3932939:1117712});return ri.set(i,d),d}function qg(){if(ri.has("bark"))return ri.get("bark");let i=document.createElement("canvas");i.width=128,i.height=512;let t=i.getContext("2d"),e=Ja(41);t.fillStyle="#f7ebdc",t.fillRect(0,0,128,512),t.lineCap="round";for(let r=0;r<340;r++){let o=e(0,128),a=e(-60,512),h=e(8,78),c=e(-4,4);t.strokeStyle=r%3===0?"rgba(68,39,23,.31)":"rgba(255,250,222,.41)",t.lineWidth=e(.6,3.6),t.beginPath(),t.moveTo(o,a),t.bezierCurveTo(o+c,a+h*.24,o-c,a+h*.7,o,a+h),t.stroke()}let n=new be(i);n.colorSpace=ie;let s=new We({map:n,vertexColors:!0});return ri.set("bark",s),s}function Wu(i="gold",t=1){let e=i==="pine",n=i==="red",s=Ja(Math.imul(t,2135587861)),r=new _e;r.name="Temple tree \xB7 "+i;let o={position:[],color:[],index:[],uv:[]},a={position:[],color:[],index:[],uv:[]},h=new Vt(e?8475972:n?7357241:7952459),c={position:[],color:[],index:[]},f=Ja(t^12415902),u=new Vt(15004671),d=new Vt(10072013),l=new Vt;function m(F,q){c.position.push(F.x,F.y,F.z),l.copy(d).lerp(u,q),c.color.push(l.r,l.g,l.b)}function x(F,q){let Z=un(0,0,1);for(let Q=0;Q<F.length;Q++){let nt=F[Math.min(Q+1,F.length-1)].clone().sub(F[Math.max(Q-1,0)]),D=un(nt.z,0,-nt.x).normalize();Q&&D.dot(Z)<0&&D.negate(),Z=D;let H=q[Q],C=H+f(.029,.084)*(Q===0||Q===F.length-1?.4:1),A=c.position.length/3;for(let G of[-1,0,1]){let K=F[Q].clone().addScaledVector(Z,G*(H+.017));K.y+=G===0?C:H*.36,m(K,G===0?1:.33)}if(Q)for(let G of[A,A+1])c.index.push(G-3,G,G+1,G-3,G+1,G-2)}}function g(F,q,Z,Q){let nt=f(0,vi),D=f(.62,1.12),H=f(-.32,.32),C=c.position.length/3;m(F.clone().add(un(0,Z,0)),1);let A=Array.from({length:Q},()=>f(.84,1.16));for(let K=0;K<3;K++){let xt=[.63,1,.81][K]*q,V=[.79,.22,-.24][K]*Z,z=c.position.length/3;for(let W=0;W<Q;W++){let B=vi*W/Q+nt,N=F.clone().add(un(xt*Math.cos(B),V+Z*(H*Math.cos(B)+f(-.12,.12)),xt*Math.sin(B)*D).multiplyScalar(A[W]));m(N,[1,.81,.12][K]);let k=z+W,st=z+(W+1)%Q;K?c.index.push(k-Q,st-Q,k,st-Q,st,k):c.index.push(C,st,k)}}let G=c.position.length/3;m(F.clone().add(un(0,-Z*.38,0)),0);for(let K=0;K<Q;K++)c.index.push(G,G-Q+K,G-Q+(K+1)%Q)}function p(F,q){let Z=q*(e?1.04:n?.46:.64),Q=Z*(e?f(.31,.53):f(.36,.65)),nt=F.clone();nt.y+=e?.097:.037,g(nt,Z,Q,e?11:7);let D=e?3:2;for(let H=0;H<D;H++){let C=nt.clone().addScaledVector(Vn(H*2.18+f(-.75,.75)),Z*f(.59,.89));C.y+=Q*f(-.28,.14),g(C,Z*f(.36,.62),Q*f(.39,.74),e?6:5)}}function _(F,q,Z){F[0].y>.68&&x(F,q);let Q=un(1,0,0),nt=Array.from({length:Z},()=>s(.7,1.22));F.forEach((D,H)=>{let C=F[Math.min(H+1,F.length-1)].clone().sub(F[Math.max(0,H-1)]).normalize();Math.abs(C.dot(Q))>.99&&(Q=un(0,0,1)),Q.addScaledVector(C,-Q.dot(C)).normalize();let A=un().crossVectors(C,Q),G=o.position.length/3;for(let K=0;K<Z;K++){let xt=vi*K/Z,V=q[H]*(.8+.2*nt[K]),z=D.clone().addScaledVector(Q,Math.cos(xt)*V).addScaledVector(A,Math.sin(xt)*V);o.position.push(z.x,Math.max(0,z.y),z.z),o.uv.push(.5+.49*Math.cos(xt),H/(F.length-1));let W=h.clone().multiplyScalar(nt[K]*s(.88,1.11));if(o.color.push(W.r,W.g,W.b),H){let B=G+K,N=G+(K+1)%Z;o.index.push(B-Z,N-Z,B,N-Z,N,B)}}})}function M(F,q,Z,Q){p(F,q);let nt=s(.84,1.22);for(let D=0;D<Q;D++){let H=s(0,vi),C=s(-.94,1),A=Math.sqrt(s()*(1-C*C)),G=F.clone().addScaledVector(Vn(H),q*A*(e?1:n?.31:.4));G.y+=e?Z*(C-A*A*.35):Z*.07*C;let K=H+Math.PI/2+s(-.96,.96),xt=e?s(.18,1.09):s(.47,1.51),V=q*(e?s(.47,.78):s(.38,.69)),z=Vn(K).multiplyScalar(V),W=Vn(K-Math.PI/2).multiplyScalar(Math.cos(xt));W.y=Math.sin(xt),W.multiplyScalar(V*(e?.69:1.03)),e||G.addScaledVector(W,.69);let B=nt*s(.9,1.15)*(1.12+.35*C+.13*(G.y-2.75)),N=Math.floor(s(0,4)),k=a.position.length/3;for(let[st,dt]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let wt=G.clone().addScaledVector(z,st).addScaledVector(W,dt);a.position.push(wt.x,wt.y,wt.z);let it=B*(1+dt*.11);a.color.push(it,it,it),a.uv.push((N%2+.5+st*.495)/2,(1-(N>>1)+.5+dt*.495)/2)}a.index.push(k,k+1,k+2,k,k+2,k+3)}}let y=s(0,vi),E=Vn(y);function v(F){let q=e?.42*Math.sin(F*9-.7)+.27+F*.24:n?.45*F+.17*Math.sin(F*7):.16*Math.sin(F*6)+.14*F;return un(0,4.55*F,0).addScaledVector(E,q).addScaledVector(Vn(y+Math.PI/2),Math.sin(F*11)*(e?.18:.085))}_([0,.032,.11,.19,.26,.34,.43,.5,.58,.67,.76,.87,1].map(v),[.29,.215,.16,.157,.142,.13,.122,.108,.094,.078,.06,.044,.012].map(F=>F*(e?1.23:1)),11);for(let F=0;F<6;F++){let q=Vn(F*2.4+y);_([v(.068),un(0,.096).addScaledVector(q,.19),un(0,.025).addScaledVector(q,s(.26,.38)),q.multiplyScalar(s(.44,.64))],[.091,.115,.06,.004],6)}let U=e?9:12;for(let F=0;F<U;F++){let q=F/U,Z=v((n?.19:.25)+q*.63),Q=y+F*2.4+s(-.36,.36),nt=Vn(Q),D=Vn(Q+Math.PI/2),H=1.62*(1-Math.pow(q,n?2.7:1.7)*.86)*s(.78,1.03),C=(e?1.77:2.51)+q*(e?2.82:1.94)+s(-.24,.24),A=Z.clone().addScaledVector(nt,H);A.y=C;let G=s(-.21,.21),K=[Z];for(let z of[.21,.45,.68,.85]){let W=Z.clone().lerp(A,z);W.y+=(e?-.18:n?-.14:.11)*Math.sin(z*Math.PI)+s(-.07,.07),K.push(W.addScaledVector(D,G*Math.sin(z*Math.PI)+s(-.08,.08)))}K.push(A);let xt=(1.08-.64*q)*(e?1.34:1);_(K,[.102,.078,.058,.044,.025,.009].map(z=>z*xt),7);let V=s(.52,.72)*(1-.22*q)*(e?1.16-.19*q:1);M(A,V,e?.17:n?.34:.49,e?46:9);for(let z of[-1,1]){let W=K[z<0?2:3],B=Vn(Q+z*s(.58,1.26)),N=W.clone().addScaledVector(B,s(.38,.63));N.y+=e?s(.17,.42):s(.47,.74);let k=W.clone().lerp(N,.49).addScaledVector(nt,-.08);k.y-=e?.11:.04,_([W,k,N.clone().lerp(k,.38).addScaledVector(D,z*.06),N],[.045*xt,.03*xt,.021*xt,.006],5),M(N,V*.88,e?.14:n?.28:.37,e?34:7)}}M(v(1),e?.53:.62,e?.19:.45,e?51:11),ri.has("snow")||ri.set("snow",new We({vertexColors:!0,emissive:1978696,side:me}));for(let F of[o,a,c]){let q=new jt;for(let nt of["position","color","uv"])F[nt]&&q.setAttribute(nt,new zt(F[nt],nt==="uv"?2:3));q.setIndex(F.index),q.computeVertexNormals();let Z=F===o?qg():F===c?ri.get("snow"):Xg(i),Q=new Jt(q,Z);Q.receiveShadow=Q.castShadow=!0,r.add(Q)}let b=new He().setFromObject(r).getSize(un()),T=4.18/Math.max(b.x,b.z);for(let F of r.children)F.geometry.scale(T,5/b.y,T);return r}function Xu(i,t,e){let n=ks(1134),s=i.getContext("2d",{willReadFrequently:!0}),r=Math.round(1200*t/e);i.width=r,i.height=1200;let o=(f,u,d)=>{let l=s.createLinearGradient(0,f,0,u);return d.forEach((m,x)=>l.addColorStop(x/(d.length-1),m)),l};s.fillStyle=o(0,740,["#c1d4e7","#e1e6ef","#f1e7dd","#dee9fa","#c2d6f2"]),s.fillRect(0,0,r,1200);let a=r*(t/e<1?.795:.617),h=s.createRadialGradient(a,207,41,a,207,312);h.addColorStop(0,"#ffffdf"),h.addColorStop(1,"#f8e7da00"),s.fillStyle=h,s.fillRect(0,0,r,724),s.fillStyle="#ffffee",s.beginPath(),s.arc(a,207,67,0,Math.PI*2),s.fill();for(let f=0;f<5;f++){let u=157+f*96,d=Array.from({length:r+1},(x,g)=>u+134+Math.sin(g*.006-f*4.32)*56+Math.sin(g*.016+f*32)*28+Math.cos(g*.027-f)*11+Math.cos(g*.053+f)*6+Math.sin(g*.12)*3+n()*3+112*Math.sin(Math.PI*g/r));for(let x=0;x<6;x++){let g=n()*r,p=55+n()*118;for(let _=0;_<=r;_++)d[_]-=Math.max(0,Math.pow(1-Math.min(1,Math.abs(_-g)/p),1.25))*65}let l=["#afbbce","#9faec1","#8299b2","#667f98","#465b72"][f],m=o(u,u+335,[l,l,"#e0effe"]);s.fillStyle=m,s.beginPath(),s.moveTo(0,1200);for(let x=0;x<r;x++)if(s.lineTo(x,d[x]),n()<.22&&f>=2){let g=n()*f*4;s.lineTo(x+g*.18,d[x]-g),s.lineTo(x+g*.31,d[x])}s.lineTo(r,1200),s.fill();for(let x=0;x<33;x++){let g=n()*r,p=u+172+n()*162,_=s.createRadialGradient(g,p*8,0,g,p*8,260);_.addColorStop(0,"#f0f8ff66"),_.addColorStop(1,"#fff7eb00"),s.save(),s.scale(1,.125),s.fillStyle=_,s.fillRect(g-260,p*8-260,520,520),s.restore()}}s.strokeStyle="#445567";for(let f=0;f<10;f++){let u=r*(t/e<1?.888:.733)+n()*132-66,d=141+n()*100+36*Math.sin(f),l=n()*9+4;s.lineWidth=l/5,s.beginPath(),s.moveTo(u-l,d-l*.37),s.quadraticCurveTo(u-l*.36,d-l*.35,u,d+l*.21),s.quadraticCurveTo(u+l*.25,d-l*.42,u+l,d-l*.57),s.stroke()}let c=s.getImageData(0,0,r,1200);for(let f=0;f<c.data.length;f+=4){let u=n()*10-5;for(let d=f;d<f+3;d++)c.data[d]+=u}s.putImageData(c,0,0)}function yy({canvas:i,sky:t,spots:e,activate:n,app:s,tap:r,exit:o}){let a=new Bs({canvas:i,antialias:!0,alpha:!0,powerPreference:"low-power"});a.shadowMap.enabled=!0,a.shadowMap.type=qo,a.shadowMap.autoUpdate=!1,a.shadowMap.needsUpdate=!0;let h=new Pi,c=new Le(32,1,.3,95),f=new Oi(16774366,2.19);f.position.set(-13,17,8),f.castShadow=!0,f.shadow.mapSize.set(2048,2048),Object.assign(f.shadow.camera,{left:-17,right:17,top:16,bottom:-16,near:1,far:52}),f.shadow.normalBias=.017,f.shadow.bias=-21e-5,h.add(f,new Fi(13033983,11451607,1.63)),h.fog=new mr(14806521,33.5,52);let u=Fu(h),d=ks(2131),l=new _e;h.add(l);let m=[["gold",-6.26,-2.83,1.56],["red",6.36,-2.41,1.41],["pine",-5.41,-16.34,1.46],["pine",3.69,-16.2,1.45],["red",-10.5,-2.98,1.48],["gold",10.44,-2.67,1.51],["pine",-10.81,2.45,.87],["pine",10.5,2.69,.81],["gold",-11.6,5.68,1.09],["red",11.8,5.68,1.21],["pine",-9.85,-8.66,1.38],["gold",9.03,-7.37,1.21],["pine",-5.81,14.86,.85],["gold",5.18,15.86,.75],["pine",-13,-7,1.8],["pine",13,-6.6,1.6]];for(let[ct,tt,Mt,Ct]of m){let bt=Wu(ct,Math.floor(d()*169738));bt.scale.setScalar(Ct),bt.position.set(tt,Mt>5&&Mt<10?-.75:0,Mt),bt.rotation.y=d()*6,bt.traverse(P=>{P.isMesh&&(P.castShadow=P.receiveShadow=!0)}),l.add(bt)}let x=new Jt(new Fn(42,60),new We({color:14280687}));x.rotation.x=-Math.PI/2,x.position.y=-1.31,h.add(x);let g=new Jt(new De(28,1,8),new We({color:14675455}));g.position.set(0,-.5,-10),h.add(g);let p=Gu(h),_=new Ae,M=document.createElement("canvas");M.width=M.height=128;let y=M.getContext("2d"),E=y.createRadialGradient(64,64,0,64,64,64);E.addColorStop(0,"#221713b7"),E.addColorStop(.62,"#28191967"),E.addColorStop(1,"#28191900"),y.fillStyle=E,y.fillRect(0,0,128,128);let v=new Jt(new Ue(1,1),new ye({map:new be(M),transparent:!0,depthWrite:!1}));for(let[ct,tt,Mt,Ct]of[[0,-2.3,15,9],[-7.88,.32,7.8,7.8],[7.88,.32,7.8,7.8],[-2.68,2.32,2.3,1.9],[-4.5,.86,4.2,2.4],[4.5,.86,4.2,2.4],[-2.25,1.5,1.26,1.26],[2.25,1.5,1.26,1.26]]){let bt=v.clone();bt.rotation.x=-Math.PI/2,bt.position.set(ct,.009,tt),bt.scale.set(Mt,Ct,1),h.add(bt)}let I=new ye({side:me,transparent:!0,opacity:.84,depthWrite:!1}),U=new _r(new Fn(1,6),I,1480),b=Array.from({length:U.count},()=>{let ct=d()*36-18,tt=d()*31-10;return[ct,d()*15,tt,.61+d()*.73,.013+.033*d()**2]});h.add(U),U.frustumCulled=!1;let T;function F(){if(!T){let ct=document.createElement("canvas");Xu(ct,4,1);let tt=new be(ct);tt.colorSpace=ie,T=new Jt(new mn(41,41,57,96,1,!0),new ye({side:Ne,map:tt,fog:!1})),T.position.y=5,h.add(T)}T.visible=!0}let q={x:0,y:2.31,z:0,angle:.084,tilt:.341,zoom:1},Z,Q={...q},nt={...q},D={wish:[0,3.51,-.55],subscribe:[-7.88,3.41,1.65],history:[7.88,3.41,1.65],pedal:[-2.68,1.37,2.32]},H=Object.entries(D).map(([ct,tt])=>[ct,new J(...tt),e.querySelector('[data-open="'+ct+'"]')]),C=matchMedia("(prefers-reduced-motion: reduce)"),A,G,K,xt=!0,V=C.matches,z=!0,W,B=0,N,k=0,st=0,dt="",wt=!0,it=s&&Vu({scene:h,camera:c,renderer:a,canvas:i,detail:u,app:s,tap:r,exit:o,go:n,resize:R});function R(){if(A=i.clientWidth,G=i.clientHeight,!A||!G)return;let ct=A/G;K=Math.max(39.6,Math.min(43,53.5/ct)),c.aspect=ct;let tt=Math.max(11.85,ct*25.9);c.fov=ct<1?2*Math.atan(tt/(K*ct))*180/Math.PI:32,ct<1?(q.tilt=.49,q.angle=.03,q.y=4.03):(q.tilt=.223,q.angle=.066,q.y=7.54),Z&&ot(Z),(wt||nt.zoom===1)&&(Object.assign(Q,q),Object.assign(nt,q)),wt=!1,c.near=it?.active?.035:.3,it?.active?(c.fov=ct<.84?84:64,F()):T&&(T.visible=!1),c.updateProjectionMatrix(),a.setPixelRatio(Math.min(devicePixelRatio||1,1.8,1960/A)),a.setSize(A,G,!1),Xu(t,A,G),h.fog.near=it?.active?13:K+1.9,h.fog.far=it?.active?33:K+18.5,z=!0}function ot(ct){if(it?.active){it.stop();return}let tt=D[ct];Z=ct,tt?Object.assign(nt,{x:tt[0]*.92,y:tt[1]-.43,z:tt[2],zoom:A>G?1.83:2.19,tilt:.25,angle:-tt[0]*.032}):Object.assign(nt,q),ct==="subscribe"&&A>=1e3&&Object.assign(nt,{x:-7.88,y:2.42,z:.5,zoom:K/14.5,tilt:.13,angle:.112}),ct==="history"&&A>=1150&&Object.assign(nt,{angle:-.21,x:7.88,y:2.85,z:.6,zoom:K/14.5}),z=!0}function ft(ct){!it?.active&&ct.isPrimary&&ct.button===0&&(W={x:ct.clientX,y:ct.clientY,angle:nt.angle,tilt:nt.tilt},i.setPointerCapture(ct.pointerId))}i.addEventListener("pointerdown",ft),i.addEventListener("pointermove",ct=>{!W||!ct.isPrimary||(nt.angle=Math.max(-.86,Math.min(.86,W.angle-(ct.clientX-W.x)*.0046)),nt.tilt=Math.min(.73,Math.max(.21,W.tilt+(ct.clientY-W.y)*.002)),z=!0)}),i.addEventListener("pointercancel",()=>{W=null}),i.addEventListener("pointerup",ct=>{if(!ct.isPrimary||!W)return;let tt=Math.hypot(ct.clientX-W.x,ct.clientY-W.y)<8;if(W=null,!tt)return;let Mt=new zi,Ct=i.getBoundingClientRect();Mt.setFromCamera({x:(ct.clientX-Ct.left)/A*2-1,y:1-(ct.clientY-Ct.top)/G*2},c);let bt,P=1/0;for(let[S,at]of H){let mt=S==="wish"?[4.35,3.5,3.1]:S==="pedal"?[.87,1.13,.86]:[2.35,3,2.31],Y=at.clone();Y.z-=S==="wish"?2.7:S==="pedal"?0:1.33;let w=Mt.ray.intersectBox(new He().setFromCenterAndSize(Y,new J(...mt).multiplyScalar(2)),new J);w&&w.distanceTo(c.position)<P&&(bt=S,P=w.distanceTo(c.position))}bt?n(bt):ot()});function pt(ct){if(N=requestAnimationFrame(pt),!xt||document.hidden||!G||!z&&(it?.active?ct-B<1e3/59:V||ct-B<1e3/29))return;let tt=Math.min(.1,(ct-B)/1e3);if(B=ct,V||(k+=tt),it?.active)it.update(tt,V),t.style.transform="scale(1.06)",z=!1;else{let bt=!1;for(let rt in Q){let et=nt[rt]-Q[rt];Math.abs(et)<3e-4||C.matches?Q[rt]=nt[rt]:(Q[rt]+=et*(1-Math.exp(-tt*(W?26:7.8))),bt=!0)}z=bt;let{angle:P,tilt:S,x:at,y:mt,z:Y,zoom:w}=Q,O=K/w,X=O*Math.cos(S);c.position.set(at+Math.sin(P)*X,mt+Math.sin(S)*O,Y+Math.cos(P)*X),Z==="subscribe"&&A>=1e3||Z==="history"&&A>=1150?c.setViewOffset(A,G,A*.233,0,A,G):c.view?.enabled&&c.clearViewOffset(),c.lookAt(at,mt,Y),c.updateMatrixWorld();for(let[rt,et,gt]of H){if(!gt)continue;let Et=et.clone().project(c);gt.style.left=(Et.x+1)*50+"%",gt.style.top=(1-Et.y)*50+"%",gt.hidden=Math.abs(Et.x)>.98||Math.abs(Et.y)>.97}t.style.transform="scale(1.06) translateX("+P*3+"%)"}let Mt=it?.active&&s.dataset.place==="hall";l.visible=!Mt||Math.cos(c.rotation.y)<.35,U.visible=l.visible;let Ct=k;p(Ct),st=Math.max(0,st-tt),f.intensity=2.19+Math.min(1,st)*.82,_.quaternion.copy(c.quaternion),U.visible&&b.forEach(([bt,P,S,at,mt],Y)=>{let w=bt+Math.sin(Ct*at+Y)*.57,O=15-(P+Ct*at)%15,X=S+.33*Math.sin(Ct+Y),$=Math.abs(w),rt=$<6.45&&X<-.04&&O<7.34||Math.abs($-7.88)<2.47&&Math.abs(X-.32)<2.46&&O<3.7;_.position.set(w,O,X),_.scale.setScalar(rt?0:mt*(it?.active?Math.min(1,_.position.distanceTo(c.position)*.088):1)),_.updateMatrix(),U.setMatrixAt(Y,_.matrix)}),U.instanceMatrix.needsUpdate=!0,a.render(h,c)}let ht=new ResizeObserver(R);return ht.observe(i),R(),pt(performance.now()),document.fonts.ready.then(()=>{z=!0}),{focus:ot,walker:it,setVisible(ct){xt=ct,z=!0},pause(ct){V=ct,z=!0},flash(ct){V||(st=3,dt=ct)},zoom(ct){nt.zoom=Math.max(.91,Math.min(1.79,nt.zoom+ct)),z=!0},destroy(){it?.leave(),ht.disconnect(),cancelAnimationFrame(N),a.dispose()}}}export{ml as createFish,yy as startWorld};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
