var _u=0,Ll=1,yu=2;var Dl=1,Ra=2,jn=3,hi=0,Ge=1,ue=2,di=0,Wi=1,rs=2,Ul=3,Nl=4,vu=5,Ai=100,Mu=101,bu=102,Su=103,Tu=104,wu=200,Eu=201,Au=202,Cu=203,ta=204,ea=205,Ru=206,Iu=207,Pu=208,Lu=209,Du=210,Uu=211,Nu=212,Fu=213,Bu=214,Ia=0,Pa=1,La=2,Xi=3,Da=4,Ua=5,Na=6,Fa=7,Ba=0,Ou=1,zu=2,pi=0,ku=1,Vu=2,Hu=3,Gu=4,Wu=5,Xu=6,qu=7,vl="attached",Yu="detached",Fl=300,os=301,as=302,Oa=303,za=304,oo=306,Ci=1e3,Ei=1001,na=1002,un=1003,Zu=1004;var ao=1005;var Be=1006,ka=1007;var Qn=1008;var qn=1009,Bl=1010,Ol=1011,tr=1012,Va=1013,Li=1014,Nn=1015,er=1016,Ha=1017,Ga=1018,nr=1020,zl=35902,kl=35899,Vl=1021,Hl=1022,Sn=1023,Os=1026,ir=1027,Wa=1028,Xa=1029,Gl=1030,qa=1031;var Ya=1033,co=33776,lo=33777,ho=33778,uo=33779,Za=35840,Ja=35841,$a=35842,Ka=35843,ja=36196,Qa=37492,tc=37496,ec=37808,nc=37809,ic=37810,sc=37811,rc=37812,oc=37813,ac=37814,cc=37815,lc=37816,hc=37817,uc=37818,fc=37819,dc=37820,pc=37821,mc=36492,gc=36494,xc=36495,_c=36283,yc=36284,vc=36285,Mc=36286;var Lr=2300,ia=2301,Qo=2302,Ml=2400,bl=2401,Sl=2402;var Ju=3200,$u=3201;var fo=0,Ku=1,mi="",ne="srgb",qi="srgb-linear",Dr="linear",he="srgb";var Hi=7680;var Tl=519,ju=512,Qu=513,tf=514,Wl=515,ef=516,nf=517,sf=518,rf=519,sa=35044;var Xl="300 es",Gn=2e3,Ur=2001;var ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nh=1234567,Cr=Math.PI/180,zs=180/Math.PI;function Wn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function Qt(i,t,e){return Math.max(t,Math.min(e,i))}function ql(i,t){return(i%t+t)%t}function Nd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Fd(i,t,e){return i!==t?(e-i)/(t-i):0}function Rr(i,t,e){return(1-e)*i+e*t}function Bd(i,t,e,n){return Rr(i,t,1-Math.exp(-e*n))}function Od(i,t=1){return t-Math.abs(ql(i,t*2)-t)}function zd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function kd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Vd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Hd(i,t){return i+Math.random()*(t-i)}function Gd(i){return i*(.5-Math.random())}function Wd(i){i!==void 0&&(Nh=i);let t=Nh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Xd(i){return i*Cr}function qd(i){return i*zs}function Yd(i){return(i&i-1)===0&&i!==0}function Zd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Jd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function $d(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),f=r((t-n)/2),d=o((t-n)/2),h=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*f,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*f,a*c);break;case"ZXZ":i.set(l*f,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*m,l*h,a*c);break;case"YXY":i.set(l*h,a*u,l*m,a*c);break;case"ZYZ":i.set(l*m,l*h,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function le(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var dn={DEG2RAD:Cr,RAD2DEG:zs,generateUUID:Wn,clamp:Qt,euclideanModulo:ql,mapLinear:Nd,inverseLerp:Fd,lerp:Rr,damp:Bd,pingpong:Od,smoothstep:zd,smootherstep:kd,randInt:Vd,randFloat:Hd,randFloatSpread:Gd,seededRandom:Wd,degToRad:Xd,radToDeg:qd,isPowerOfTwo:Yd,ceilPowerOfTwo:Zd,floorPowerOfTwo:Jd,setQuaternionFromProperEuler:$d,normalize:le,denormalize:Hn},Lt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$e=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],d=r[o+0],h=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=h,t[e+2]=m,t[e+3]=x;return}if(f!==x||l!==d||c!==h||u!==m){let g=1-a,p=l*d+c*h+u*m+f*x,y=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let R=Math.sqrt(w),M=Math.atan2(R,p*y);g=Math.sin(g*M)/R,a=Math.sin(a*M)/R}let _=a*y;if(l=l*g+d*_,c=c*g+h*_,u=u*g+m*_,f=f*g+x*_,g===1-a){let R=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=R,c*=R,u*=R,f*=R}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[o],d=r[o+1],h=r[o+2],m=r[o+3];return t[e]=a*m+u*f+l*h-c*d,t[e+1]=l*m+u*d+c*f-a*h,t[e+2]=c*m+u*h+a*d-l*f,t[e+3]=u*m-a*f-l*d-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),d=l(n/2),h=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*u*f+c*h*m,this._y=c*h*f-d*u*m,this._z=c*u*m+d*h*f,this._w=c*u*f-d*h*m;break;case"YXZ":this._x=d*u*f+c*h*m,this._y=c*h*f-d*u*m,this._z=c*u*m-d*h*f,this._w=c*u*f+d*h*m;break;case"ZXY":this._x=d*u*f-c*h*m,this._y=c*h*f+d*u*m,this._z=c*u*m+d*h*f,this._w=c*u*f-d*h*m;break;case"ZYX":this._x=d*u*f-c*h*m,this._y=c*h*f+d*u*m,this._z=c*u*m-d*h*f,this._w=c*u*f+d*h*m;break;case"YZX":this._x=d*u*f+c*h*m,this._y=c*h*f+d*u*m,this._z=c*u*m-d*h*f,this._w=c*u*f-d*h*m;break;case"XZY":this._x=d*u*f-c*h*m,this._y=c*h*f-d*u*m,this._z=c*u*m+d*h*f,this._w=c*u*f+d*h*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],d=n+a+f;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(r-c)*h,this._z=(o-s)*h}else if(n>a&&n>f){let h=2*Math.sqrt(1+n-a-f);this._w=(u-l)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+c)/h}else if(a>f){let h=2*Math.sqrt(1+a-n-f);this._w=(r-c)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+f-n-a);this._w=(o-s)/h,this._x=(r+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let h=1-e;return this._w=h*o+e*this._w,this._x=h*n+e*this._x,this._y=h*s+e*this._y,this._z=h*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xc.copy(this).projectOnVector(t),this.sub(Xc)}reflect(t){return this.sub(Xc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xc=new j,Fh=new $e,Yt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],h=n[5],m=n[8],x=s[0],g=s[3],p=s[6],y=s[1],w=s[4],_=s[7],R=s[2],M=s[5],C=s[8];return r[0]=o*x+a*y+l*R,r[3]=o*g+a*w+l*M,r[6]=o*p+a*_+l*C,r[1]=c*x+u*y+f*R,r[4]=c*g+u*w+f*M,r[7]=c*p+u*_+f*C,r[2]=d*x+h*y+m*R,r[5]=d*g+h*w+m*M,r[8]=d*p+h*_+m*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*o-a*c,d=a*l-u*r,h=c*r-o*l,m=e*f+n*d+s*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=f*x,t[1]=(s*c-u*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=h*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(qc.makeScale(t,e)),this}rotate(t){return this.premultiply(qc.makeRotation(-t)),this}translate(t,e){return this.premultiply(qc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},qc=new Yt;function Yl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function of(){let i=Nr("canvas");return i.style.display="block",i}var Bh={};function ks(i){i in Bh||(Bh[i]=!0,console.warn(i))}function af(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Oh=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zh=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kd(){let i={enabled:!0,workingColorSpace:qi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===he&&(s.r=li(s.r),s.g=li(s.g),s.b=li(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===he&&(s.r=Bs(s.r),s.g=Bs(s.g),s.b=Bs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===mi?Dr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ks("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ks("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qi]:{primaries:t,whitePoint:n,transfer:Dr,toXYZ:Oh,fromXYZ:zh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ne},outputColorSpaceConfig:{drawingBufferColorSpace:ne}},[ne]:{primaries:t,whitePoint:n,transfer:he,toXYZ:Oh,fromXYZ:zh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ne}}}),i}var re=Kd();function li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vs,ra=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{vs===void 0&&(vs=Nr("canvas")),vs.width=t.width,vs.height=t.height;let s=vs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=vs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Nr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=li(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(li(e[n]/255)*255):e[n]=li(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},jd=0,Vs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Wn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Yc(s[o].image)):r.push(Yc(s[o]))}else r=Yc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Yc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ra.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Qd=0,Zc=new j,sn=class i extends ui{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ei,s=Ei,r=Be,o=Qn,a=Sn,l=qn,c=i.DEFAULT_ANISOTROPY,u=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Wn(),this.name="",this.source=new Vs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Zc).x}get height(){return this.source.getSize(Zc).y}get depth(){return this.source.getSize(Zc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ci:t.x=t.x-Math.floor(t.x);break;case Ei:t.x=t.x<0?0:1;break;case na:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ci:t.y=t.y-Math.floor(t.y);break;case Ei:t.y=t.y<0?0:1;break;case na:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Fl;sn.DEFAULT_ANISOTROPY=1;var se=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],d=l[1],h=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,_=(h+1)/2,R=(p+1)/2,M=(u+d)/4,C=(f+x)/4,U=(m+g)/4;return w>_&&w>R?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=M/n,r=C/n):_>R?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=M/s,r=U/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=C/r,s=U/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(f-x)*(f-x)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(f-x)/y,this.z=(d-u)/y,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oa=class extends ui{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Be,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new sn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Be,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vs(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},$n=class extends oa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Fr=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var aa=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Le=class{constructor(t=new j(1/0,1/0,1/0),e=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,zn):zn.fromBufferAttribute(r,o),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ao.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ao.copy(n.boundingBox)),Ao.applyMatrix4(t.matrixWorld),this.union(Ao)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xr),Co.subVectors(this.max,xr),Ms.subVectors(t.a,xr),bs.subVectors(t.b,xr),Ss.subVectors(t.c,xr),vi.subVectors(bs,Ms),Mi.subVectors(Ss,bs),Oi.subVectors(Ms,Ss);let e=[0,-vi.z,vi.y,0,-Mi.z,Mi.y,0,-Oi.z,Oi.y,vi.z,0,-vi.x,Mi.z,0,-Mi.x,Oi.z,0,-Oi.x,-vi.y,vi.x,0,-Mi.y,Mi.x,0,-Oi.y,Oi.x,0];return!Jc(e,Ms,bs,Ss,Co)||(e=[1,0,0,0,1,0,0,0,1],!Jc(e,Ms,bs,Ss,Co))?!1:(Ro.crossVectors(vi,Mi),e=[Ro.x,Ro.y,Ro.z],Jc(e,Ms,bs,Ss,Co))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ii=[new j,new j,new j,new j,new j,new j,new j,new j],zn=new j,Ao=new Le,Ms=new j,bs=new j,Ss=new j,vi=new j,Mi=new j,Oi=new j,xr=new j,Co=new j,Ro=new j,zi=new j;function Jc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){zi.fromArray(i,r);let a=s.x*Math.abs(zi.x)+s.y*Math.abs(zi.y)+s.z*Math.abs(zi.z),l=t.dot(zi),c=e.dot(zi),u=n.dot(zi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var tp=new Le,_r=new j,$c=new j,fn=class{constructor(t=new j,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):tp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_r.subVectors(t,this.center);let e=_r.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(_r,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($c.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_r.copy(t.center).add($c)),this.expandByPoint(_r.copy(t.center).sub($c))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},si=new j,Kc=new j,Io=new j,bi=new j,jc=new j,Po=new j,Qc=new j,Ri=class{constructor(t=new j,e=new j(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(si.copy(this.origin).addScaledVector(this.direction,e),si.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Kc.copy(t).add(e).multiplyScalar(.5),Io.copy(e).sub(t).normalize(),bi.copy(this.origin).sub(Kc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Io),a=bi.dot(this.direction),l=-bi.dot(Io),c=bi.lengthSq(),u=Math.abs(1-o*o),f,d,h,m;if(u>0)if(f=o*l-a,d=o*a-l,m=r*u,f>=0)if(d>=-m)if(d<=m){let x=1/u;f*=x,d*=x,h=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d<=-m?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),h=-f*f+d*(d+2*l)+c):d<=m?(f=0,d=Math.min(Math.max(-r,-l),r),h=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),h=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Kc).addScaledVector(Io,d),h}intersectSphere(t,e){si.subVectors(t.center,this.origin);let n=si.dot(this.direction),s=si.dot(si)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,si)!==null}intersectTriangle(t,e,n,s,r){jc.subVectors(e,t),Po.subVectors(n,t),Qc.crossVectors(jc,Po);let o=this.direction.dot(Qc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;bi.subVectors(this.origin,t);let l=a*this.direction.dot(Po.crossVectors(bi,Po));if(l<0)return null;let c=a*this.direction.dot(jc.cross(bi));if(c<0||l+c>o)return null;let u=-a*bi.dot(Qc);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jt=class i{constructor(t,e,n,s,r,o,a,l,c,u,f,d,h,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,f,d,h,m,x,g)}set(t,e,n,s,r,o,a,l,c,u,f,d,h,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=d,p[3]=h,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ts.setFromMatrixColumn(t,0).length(),r=1/Ts.setFromMatrixColumn(t,1).length(),o=1/Ts.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*u,h=o*f,m=a*u,x=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=h+m*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=m+h*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,h=l*f,m=c*u,x=c*f;e[0]=d+x*a,e[4]=m*a-h,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=h*a-m,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,h=l*f,m=c*u,x=c*f;e[0]=d-x*a,e[4]=-o*f,e[8]=m+h*a,e[1]=h+m*a,e[5]=o*u,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,h=o*f,m=a*u,x=a*f;e[0]=l*u,e[4]=m*c-h,e[8]=d*c+x,e[1]=l*f,e[5]=x*c+d,e[9]=h*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,h=o*c,m=a*l,x=a*c;e[0]=l*u,e[4]=x-d*f,e[8]=m*f+h,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=h*f+m,e[10]=d-x*f}else if(t.order==="XZY"){let d=o*l,h=o*c,m=a*l,x=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=d*f+x,e[5]=o*u,e[9]=h*f-m,e[2]=m*f-h,e[6]=a*u,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ep,t,np)}lookAt(t,e,n){let s=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Si.crossVectors(n,_n),Si.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Si.crossVectors(n,_n)),Si.normalize(),Lo.crossVectors(_n,Si),s[0]=Si.x,s[4]=Lo.x,s[8]=_n.x,s[1]=Si.y,s[5]=Lo.y,s[9]=_n.y,s[2]=Si.z,s[6]=Lo.z,s[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],h=n[13],m=n[2],x=n[6],g=n[10],p=n[14],y=n[3],w=n[7],_=n[11],R=n[15],M=s[0],C=s[4],U=s[8],T=s[12],v=s[1],P=s[5],q=s[9],Y=s[13],tt=s[2],et=s[6],L=s[10],W=s[14],S=s[3],N=s[7],J=s[11],G=s[15];return r[0]=o*M+a*v+l*tt+c*S,r[4]=o*C+a*P+l*et+c*N,r[8]=o*U+a*q+l*L+c*J,r[12]=o*T+a*Y+l*W+c*G,r[1]=u*M+f*v+d*tt+h*S,r[5]=u*C+f*P+d*et+h*N,r[9]=u*U+f*q+d*L+h*J,r[13]=u*T+f*Y+d*W+h*G,r[2]=m*M+x*v+g*tt+p*S,r[6]=m*C+x*P+g*et+p*N,r[10]=m*U+x*q+g*L+p*J,r[14]=m*T+x*Y+g*W+p*G,r[3]=y*M+w*v+_*tt+R*S,r[7]=y*C+w*P+_*et+R*N,r[11]=y*U+w*q+_*L+R*J,r[15]=y*T+w*Y+_*W+R*G,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],d=t[10],h=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*f-s*c*f-r*a*d+n*c*d+s*a*h-n*l*h)+x*(+e*l*h-e*c*d+r*o*d-s*o*h+s*c*u-r*l*u)+g*(+e*c*f-e*a*h-r*o*f+n*o*h+r*a*u-n*c*u)+p*(-s*a*u-e*l*f+e*a*d+s*o*f-n*o*d+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],d=t[10],h=t[11],m=t[12],x=t[13],g=t[14],p=t[15],y=f*g*c-x*d*c+x*l*h-a*g*h-f*l*p+a*d*p,w=m*d*c-u*g*c-m*l*h+o*g*h+u*l*p-o*d*p,_=u*x*c-m*f*c+m*a*h-o*x*h-u*a*p+o*f*p,R=m*f*l-u*x*l-m*a*d+o*x*d+u*a*g-o*f*g,M=e*y+n*w+s*_+r*R;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/M;return t[0]=y*C,t[1]=(x*d*r-f*g*r-x*s*h+n*g*h+f*s*p-n*d*p)*C,t[2]=(a*g*r-x*l*r+x*s*c-n*g*c-a*s*p+n*l*p)*C,t[3]=(f*l*r-a*d*r-f*s*c+n*d*c+a*s*h-n*l*h)*C,t[4]=w*C,t[5]=(u*g*r-m*d*r+m*s*h-e*g*h-u*s*p+e*d*p)*C,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*C,t[7]=(o*d*r-u*l*r+u*s*c-e*d*c-o*s*h+e*l*h)*C,t[8]=_*C,t[9]=(m*f*r-u*x*r-m*n*h+e*x*h+u*n*p-e*f*p)*C,t[10]=(o*x*r-m*a*r+m*n*c-e*x*c-o*n*p+e*a*p)*C,t[11]=(u*a*r-o*f*r-u*n*c+e*f*c+o*n*h-e*a*h)*C,t[12]=R*C,t[13]=(u*x*s-m*f*s+m*n*d-e*x*d-u*n*g+e*f*g)*C,t[14]=(m*a*s-o*x*s-m*n*l+e*x*l+o*n*g-e*a*g)*C,t[15]=(o*f*s-u*a*s+u*n*l-e*f*l-o*n*d+e*a*d)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,f=a+a,d=r*c,h=r*u,m=r*f,x=o*u,g=o*f,p=a*f,y=l*c,w=l*u,_=l*f,R=n.x,M=n.y,C=n.z;return s[0]=(1-(x+p))*R,s[1]=(h+_)*R,s[2]=(m-w)*R,s[3]=0,s[4]=(h-_)*M,s[5]=(1-(d+p))*M,s[6]=(g+y)*M,s[7]=0,s[8]=(m+w)*C,s[9]=(g-y)*C,s[10]=(1-(d+x))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ts.set(s[0],s[1],s[2]).length(),o=Ts.set(s[4],s[5],s[6]).length(),a=Ts.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],kn.copy(this);let c=1/r,u=1/o,f=1/a;return kn.elements[0]*=c,kn.elements[1]*=c,kn.elements[2]*=c,kn.elements[4]*=u,kn.elements[5]*=u,kn.elements[6]*=u,kn.elements[8]*=f,kn.elements[9]*=f,kn.elements[10]*=f,e.setFromRotationMatrix(kn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Gn,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),h=(n+s)/(n-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===Gn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ur)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Gn,l=!1){let c=this.elements,u=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),h=-(n+s)/(n-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===Gn)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ur)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ts=new j,kn=new Jt,ep=new j(0,0,0),np=new j(1,1,1),Si=new j,Lo=new j,_n=new j,kh=new Jt,Vh=new $e,Ke=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],d=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return kh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vh.setFromEuler(this),this.setFromQuaternion(Vh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ke.DEFAULT_ORDER="XYZ";var Hs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ip=0,Hh=new j,ws=new $e,ri=new Jt,Do=new j,yr=new j,sp=new j,rp=new $e,Gh=new j(1,0,0),Wh=new j(0,1,0),Xh=new j(0,0,1),qh={type:"added"},op={type:"removed"},Es={type:"childadded",child:null},tl={type:"childremoved",child:null},Ae=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=Wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new j,e=new Ke,n=new $e,s=new j(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Yt}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.multiply(ws),this}rotateOnWorldAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.premultiply(ws),this}rotateX(t){return this.rotateOnAxis(Gh,t)}rotateY(t){return this.rotateOnAxis(Wh,t)}rotateZ(t){return this.rotateOnAxis(Xh,t)}translateOnAxis(t,e){return Hh.copy(t).applyQuaternion(this.quaternion),this.position.add(Hh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gh,t)}translateY(t){return this.translateOnAxis(Wh,t)}translateZ(t){return this.translateOnAxis(Xh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Do.copy(t):Do.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(yr,Do,this.up):ri.lookAt(Do,yr,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),ws.setFromRotationMatrix(ri),this.quaternion.premultiply(ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qh),Es.child=t,this.dispatchEvent(Es),Es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(op),tl.child=t,this.dispatchEvent(tl),tl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qh),Es.child=t,this.dispatchEvent(Es),Es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,t,sp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,rp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),d=o(t.skeletons),h=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ae.DEFAULT_UP=new j(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vn=new j,oi=new j,el=new j,ai=new j,As=new j,Cs=new j,Yh=new j,nl=new j,il=new j,sl=new j,rl=new se,ol=new se,al=new se,ci=class i{constructor(t=new j,e=new j,n=new j){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Vn.subVectors(t,e),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Vn.subVectors(s,e),oi.subVectors(n,e),el.subVectors(t,e);let o=Vn.dot(Vn),a=Vn.dot(oi),l=Vn.dot(el),c=oi.dot(oi),u=oi.dot(el),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,h=(c*l-a*u)*d,m=(o*u-a*l)*d;return r.set(1-h-m,m,h)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ai.x),l.addScaledVector(o,ai.y),l.addScaledVector(a,ai.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return rl.setScalar(0),ol.setScalar(0),al.setScalar(0),rl.fromBufferAttribute(t,e),ol.fromBufferAttribute(t,n),al.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(rl,r.x),o.addScaledVector(ol,r.y),o.addScaledVector(al,r.z),o}static isFrontFacing(t,e,n,s){return Vn.subVectors(n,e),oi.subVectors(t,e),Vn.cross(oi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Vn.cross(oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;As.subVectors(s,n),Cs.subVectors(r,n),nl.subVectors(t,n);let l=As.dot(nl),c=Cs.dot(nl);if(l<=0&&c<=0)return e.copy(n);il.subVectors(t,s);let u=As.dot(il),f=Cs.dot(il);if(u>=0&&f<=u)return e.copy(s);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(As,o);sl.subVectors(t,r);let h=As.dot(sl),m=Cs.dot(sl);if(m>=0&&h<=m)return e.copy(r);let x=h*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Cs,a);let g=u*m-h*f;if(g<=0&&f-u>=0&&h-m>=0)return Yh.subVectors(r,s),a=(f-u)/(f-u+(h-m)),e.copy(s).addScaledVector(Yh,a);let p=1/(g+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(As,o).addScaledVector(Cs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},Uo={h:0,s:0,l:0};function cl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=re.workingColorSpace){if(t=ql(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=cl(o,r,t+1/3),this.g=cl(o,r,t),this.b=cl(o,r,t-1/3)}return re.colorSpaceToWorking(this,s),this}setStyle(t,e=ne){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ne){let n=cf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=li(t.r),this.g=li(t.g),this.b=li(t.b),this}copyLinearToSRGB(t){return this.r=Bs(t.r),this.g=Bs(t.g),this.b=Bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ne){return re.workingToColorSpace(Je.copy(this),t),Math.round(Qt(Je.r*255,0,255))*65536+Math.round(Qt(Je.g*255,0,255))*256+Math.round(Qt(Je.b*255,0,255))}getHexString(t=ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(Je.copy(this),e);let n=Je.r,s=Je.g,r=Je.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=ne){re.workingToColorSpace(Je.copy(this),t);let e=Je.r,n=Je.g,s=Je.b;return t!==ne?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ti),this.setHSL(Ti.h+t,Ti.s+e,Ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ti),t.getHSL(Uo);let n=Rr(Ti.h,Uo.h,e),s=Rr(Ti.s,Uo.s,e),r=Rr(Ti.l,Uo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Je=new kt;kt.NAMES=cf;var ap=0,Xn=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=Wn(),this.name="",this.type="Material",this.blending=Wi,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ta,this.blendDst=ea,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=Xi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hi,this.stencilZFail=Hi,this.stencilZPass=Hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Wi&&(n.blending=this.blending),this.side!==hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ta&&(n.blendSrc=this.blendSrc),this.blendDst!==ea&&(n.blendDst=this.blendDst),this.blendEquation!==Ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ve=class extends Xn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.combine=Ba,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ee=new j,No=new Lt,cp=0,Pe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=sa,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)No.fromBufferAttribute(this,e),No.applyMatrix3(t),this.setXY(e,No.x,No.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Hn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=le(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Hn(e,this.array)),e}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Hn(e,this.array)),e}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Hn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Hn(e,this.array)),e}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array),s=le(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array),s=le(s,this.array),r=le(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==sa&&(t.usage=this.usage),t}};var Yi=class extends Pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Br=class extends Pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Bt=class extends Pe{constructor(t,e,n){super(new Float32Array(t),e,n)}},lp=0,Pn=new Jt,ll=new Ae,Rs=new j,yn=new Le,vr=new Le,Fe=new j,$t=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yl(t)?Br:Yi)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,n){return Pn.makeTranslation(t,e,n),this.applyMatrix4(Pn),this}scale(t,e,n){return Pn.makeScale(t,e,n),this.applyMatrix4(Pn),this}lookAt(t){return ll.lookAt(t),ll.updateMatrix(),this.applyMatrix4(ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Bt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Le);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(t){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];vr.setFromBufferAttribute(a),this.morphTargetsRelative?(Fe.addVectors(yn.min,vr.min),yn.expandByPoint(Fe),Fe.addVectors(yn.max,vr.max),yn.expandByPoint(Fe)):(yn.expandByPoint(vr.min),yn.expandByPoint(vr.max))}yn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Fe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Fe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Fe.fromBufferAttribute(a,c),l&&(Rs.fromBufferAttribute(t,c),Fe.add(Rs)),s=Math.max(s,n.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let U=0;U<n.count;U++)a[U]=new j,l[U]=new j;let c=new j,u=new j,f=new j,d=new Lt,h=new Lt,m=new Lt,x=new j,g=new j;function p(U,T,v){c.fromBufferAttribute(n,U),u.fromBufferAttribute(n,T),f.fromBufferAttribute(n,v),d.fromBufferAttribute(r,U),h.fromBufferAttribute(r,T),m.fromBufferAttribute(r,v),u.sub(c),f.sub(c),h.sub(d),m.sub(d);let P=1/(h.x*m.y-m.x*h.y);isFinite(P)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(f,-h.y).multiplyScalar(P),g.copy(f).multiplyScalar(h.x).addScaledVector(u,-m.x).multiplyScalar(P),a[U].add(x),a[T].add(x),a[v].add(x),l[U].add(g),l[T].add(g),l[v].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let U=0,T=y.length;U<T;++U){let v=y[U],P=v.start,q=v.count;for(let Y=P,tt=P+q;Y<tt;Y+=3)p(t.getX(Y+0),t.getX(Y+1),t.getX(Y+2))}let w=new j,_=new j,R=new j,M=new j;function C(U){R.fromBufferAttribute(s,U),M.copy(R);let T=a[U];w.copy(T),w.sub(R.multiplyScalar(R.dot(T))).normalize(),_.crossVectors(M,T);let P=_.dot(l[U])<0?-1:1;o.setXYZW(U,w.x,w.y,w.z,P)}for(let U=0,T=y.length;U<T;++U){let v=y[U],P=v.start,q=v.count;for(let Y=P,tt=P+q;Y<tt;Y+=3)C(t.getX(Y+0)),C(t.getX(Y+1)),C(t.getX(Y+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let s=new j,r=new j,o=new j,a=new j,l=new j,c=new j,u=new j,f=new j;if(t)for(let d=0,h=t.count;d<h;d+=3){let m=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,h=e.count;d<h;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u),h=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?h=l[x]*a.data.stride+a.offset:h=l[x]*u;for(let p=0;p<u;p++)d[m++]=c[h++]}return new Pe(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let d=c[u],h=t(d,n);l.push(h)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let h=c[f];u.push(h.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zh=new Jt,ki=new Ri,Fo=new fn,Jh=new j,Bo=new j,Oo=new j,zo=new j,hl=new j,ko=new j,$h=new j,Vo=new j,Zt=class extends Ae{constructor(t=new $t,e=new ve){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ko.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],f=r[l];u!==0&&(hl.fromBufferAttribute(f,t),o?ko.addScaledVector(hl,u):ko.addScaledVector(hl.sub(e),u))}e.add(ko)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(r),ki.copy(t.ray).recast(t.near),!(Fo.containsPoint(ki.origin)===!1&&(ki.intersectSphere(Fo,Jh)===null||ki.origin.distanceToSquared(Jh)>(t.far-t.near)**2))&&(Zh.copy(r).invert(),ki.copy(t.ray).applyMatrix4(Zh),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ki)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],y=Math.max(g.start,h.start),w=Math.min(a.count,Math.min(g.start+g.count,h.start+h.count));for(let _=y,R=w;_<R;_+=3){let M=a.getX(_),C=a.getX(_+1),U=a.getX(_+2);s=Ho(this,p,t,n,c,u,f,M,C,U),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,h.start),x=Math.min(a.count,h.start+h.count);for(let g=m,p=x;g<p;g+=3){let y=a.getX(g),w=a.getX(g+1),_=a.getX(g+2);s=Ho(this,o,t,n,c,u,f,y,w,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],y=Math.max(g.start,h.start),w=Math.min(l.count,Math.min(g.start+g.count,h.start+h.count));for(let _=y,R=w;_<R;_+=3){let M=_,C=_+1,U=_+2;s=Ho(this,p,t,n,c,u,f,M,C,U),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,h.start),x=Math.min(l.count,h.start+h.count);for(let g=m,p=x;g<p;g+=3){let y=g,w=g+1,_=g+2;s=Ho(this,o,t,n,c,u,f,y,w,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function hp(i,t,e,n,s,r,o,a){let l;if(t.side===Ge?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===hi,a),l===null)return null;Vo.copy(a),Vo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Vo);return c<e.near||c>e.far?null:{distance:c,point:Vo.clone(),object:i}}function Ho(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Bo),i.getVertexPosition(l,Oo),i.getVertexPosition(c,zo);let u=hp(i,t,e,n,Bo,Oo,zo,$h);if(u){let f=new j;ci.getBarycoord($h,Bo,Oo,zo,f),s&&(u.uv=ci.getInterpolatedAttribute(s,a,l,c,f,new Lt)),r&&(u.uv1=ci.getInterpolatedAttribute(r,a,l,c,f,new Lt)),o&&(u.normal=ci.getInterpolatedAttribute(o,a,l,c,f,new j),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new j,materialIndex:0};ci.getNormal(Bo,Oo,zo,d.normal),u.face=d,u.barycoord=f}return u}var He=class i extends $t{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],d=0,h=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(u,3)),this.setAttribute("uv",new Bt(f,2));function m(x,g,p,y,w,_,R,M,C,U,T){let v=_/C,P=R/U,q=_/2,Y=R/2,tt=M/2,et=C+1,L=U+1,W=0,S=0,N=new j;for(let J=0;J<L;J++){let G=J*P-Y;for(let ft=0;ft<et;ft++){let St=ft*v-q;N[x]=St*y,N[g]=G*w,N[p]=tt,c.push(N.x,N.y,N.z),N[x]=0,N[g]=0,N[p]=M>0?1:-1,u.push(N.x,N.y,N.z),f.push(ft/C),f.push(1-J/U),W+=1}}for(let J=0;J<U;J++)for(let G=0;G<C;G++){let ft=d+G+et*J,St=d+G+et*(J+1),mt=d+(G+1)+et*(J+1),O=d+(G+1)+et*J;l.push(ft,St,O),l.push(St,mt,O),S+=6}a.addGroup(h,S,T),h+=S,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function cs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function je(i){let t={};for(let e=0;e<i.length;e++){let n=cs(i[e]);for(let s in n)t[s]=n[s]}return t}function up(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Zl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var lf={clone:cs,merge:je},fp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vn=class extends Xn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fp,this.fragmentShader=dp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cs(t.uniforms),this.uniformsGroups=up(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Or=class extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},wi=new j,Kh=new Lt,jh=new Lt,Ve=class extends Or{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=zs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Cr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zs*2*Math.atan(Math.tan(Cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wi.x,wi.y).multiplyScalar(-t/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-t/wi.z)}getViewSize(t,e){return this.getViewBounds(t,Kh,jh),e.subVectors(jh,Kh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Cr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Is=-90,Ps=1,ca=class extends Ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ve(Is,Ps,t,e);s.layers=this.layers,this.add(s);let r=new Ve(Is,Ps,t,e);r.layers=this.layers,this.add(r);let o=new Ve(Is,Ps,t,e);o.layers=this.layers,this.add(o);let a=new Ve(Is,Ps,t,e);a.layers=this.layers,this.add(a);let l=new Ve(Is,Ps,t,e);l.layers=this.layers,this.add(l);let c=new Ve(Is,Ps,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(f,d,h),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},zr=class extends sn{constructor(t=[],e=os,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},la=class extends $n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new zr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new He(5,5,5),r=new vn({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:di});r.uniforms.tEquirect.value=e;let o=new Zt(s,r),a=e.minFilter;return e.minFilter===Qn&&(e.minFilter=Be),new ca(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ge=class extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}},pp={type:"move"},Gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,m=.005;c.inputState.pinching&&d>h+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=h-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(pp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ge;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var kr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new kt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Zi=class extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ke,this.environmentIntensity=1,this.environmentRotation=new Ke,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Vr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=sa,this.updateRanges=[],this.version=0,this.uuid=Wn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},nn=new j,Ws=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Hn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=le(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Hn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Hn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Hn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Hn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array),s=le(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array),s=le(s,this.array),r=le(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Pe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Xs=class extends Xn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ls,Mr=new j,Ds=new j,Us=new j,Ns=new Lt,br=new Lt,hf=new Jt,Go=new j,Sr=new j,Wo=new j,Qh=new Lt,ul=new Lt,tu=new Lt,Hr=class extends Ae{constructor(t=new Xs){if(super(),this.isSprite=!0,this.type="Sprite",Ls===void 0){Ls=new $t;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Vr(e,5);Ls.setIndex([0,1,2,0,2,3]),Ls.setAttribute("position",new Ws(n,3,0,!1)),Ls.setAttribute("uv",new Ws(n,2,3,!1))}this.geometry=Ls,this.material=t,this.center=new Lt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ds.setFromMatrixScale(this.matrixWorld),hf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Us.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ds.multiplyScalar(-Us.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Xo(Go.set(-.5,-.5,0),Us,o,Ds,s,r),Xo(Sr.set(.5,-.5,0),Us,o,Ds,s,r),Xo(Wo.set(.5,.5,0),Us,o,Ds,s,r),Qh.set(0,0),ul.set(1,0),tu.set(1,1);let a=t.ray.intersectTriangle(Go,Sr,Wo,!1,Mr);if(a===null&&(Xo(Sr.set(-.5,.5,0),Us,o,Ds,s,r),ul.set(0,1),a=t.ray.intersectTriangle(Go,Wo,Sr,!1,Mr),a===null))return;let l=t.ray.origin.distanceTo(Mr);l<t.near||l>t.far||e.push({distance:l,point:Mr.clone(),uv:ci.getInterpolation(Mr,Go,Sr,Wo,Qh,ul,tu,new Lt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Xo(i,t,e,n,s,r){Ns.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(br.x=r*Ns.x-s*Ns.y,br.y=s*Ns.x+r*Ns.y):br.copy(Ns),i.copy(t),i.x+=br.x,i.y+=br.y,i.applyMatrix4(hf)}var eu=new j,nu=new se,iu=new se,mp=new j,su=new Jt,qo=new j,fl=new fn,ru=new Jt,dl=new Ri,Gr=class extends Zt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vl,this.bindMatrix=new Jt,this.bindMatrixInverse=new Jt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Le),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,qo),this.boundingBox.expandByPoint(qo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,qo),this.boundingSphere.expandByPoint(qo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fl.copy(this.boundingSphere),fl.applyMatrix4(s),t.ray.intersectsSphere(fl)!==!1&&(ru.copy(s).invert(),dl.copy(t.ray).applyMatrix4(ru),!(this.boundingBox!==null&&dl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,dl)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new se,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===vl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Yu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;nu.fromBufferAttribute(s.attributes.skinIndex,t),iu.fromBufferAttribute(s.attributes.skinWeight,t),eu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=iu.getComponent(r);if(o!==0){let a=nu.getComponent(r);su.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(mp.copy(eu).applyMatrix4(su),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},qs=class extends Ae{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ln=class extends sn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=un,u=un,f,d){super(null,o,a,l,c,u,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ou=new Jt,gp=new Jt,Wr=class i{constructor(t=[],e=[]){this.uuid=Wn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Jt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Jt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:gp;ou.multiplyMatrices(a,e[r]),ou.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Ln(e,t,t,Sn,Nn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new qs),this.bones.push(o),this.boneInverses.push(new Jt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},Ys=class extends Pe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Fs=new Jt,au=new Jt,Yo=[],cu=new Le,xp=new Jt,Tr=new Zt,wr=new fn,Xr=class extends Zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ys(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Le),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fs),cu.copy(t.boundingBox).applyMatrix4(Fs),this.boundingBox.union(cu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fs),wr.copy(t.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Tr.geometry=this.geometry,Tr.material=this.material,Tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wr.copy(this.boundingSphere),wr.applyMatrix4(n),t.ray.intersectsSphere(wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fs),au.multiplyMatrices(n,Fs),Tr.matrixWorld=au,Tr.raycast(t,Yo);for(let o=0,a=Yo.length;o<a;o++){let l=Yo[o];l.instanceId=r,l.object=this,e.push(l)}Yo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ys(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ln(new Float32Array(s*this.count),s,this.count,Wa,Nn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},pl=new j,_p=new j,yp=new Yt,Jn=class{constructor(t=new j(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=pl.subVectors(n,e).cross(_p.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(pl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||yp.getNormalMatrix(t),s=this.coplanarPoint(pl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vi=new fn,vp=new Lt(.5,.5),Zo=new j,Zs=class{constructor(t=new Jn,e=new Jn,n=new Jn,s=new Jn,r=new Jn,o=new Jn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Gn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],d=r[6],h=r[7],m=r[8],x=r[9],g=r[10],p=r[11],y=r[12],w=r[13],_=r[14],R=r[15];if(s[0].setComponents(c-o,h-u,p-m,R-y).normalize(),s[1].setComponents(c+o,h+u,p+m,R+y).normalize(),s[2].setComponents(c+a,h+f,p+x,R+w).normalize(),s[3].setComponents(c-a,h-f,p-x,R-w).normalize(),n)s[4].setComponents(l,d,g,_).normalize(),s[5].setComponents(c-l,h-d,p-g,R-_).normalize();else if(s[4].setComponents(c-l,h-d,p-g,R-_).normalize(),e===Gn)s[5].setComponents(c+l,h+d,p+g,R+_).normalize();else if(e===Ur)s[5].setComponents(l,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(t){Vi.center.set(0,0,0);let e=vp.distanceTo(t.center);return Vi.radius=.7071067811865476+e,Vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Zo.x=s.normal.x>0?t.max.x:t.min.x,Zo.y=s.normal.y>0?t.max.y:t.min.y,Zo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Zo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Me=class extends sn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},qr=class extends sn{constructor(t,e,n=Li,s,r,o,a=un,l=un,c,u=Os,f=1){if(u!==Os&&u!==ir)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Yr=class extends sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Kn=class i extends $t{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new j,u=new Lt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let h=n+f/e*s;c.x=t*Math.cos(h),c.y=t*Math.sin(h),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Bt(o,3)),this.setAttribute("normal",new Bt(a,3)),this.setAttribute("uv",new Bt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Dn=class i extends $t{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],h=[],m=0,x=[],g=n/2,p=0;y(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new Bt(f,3)),this.setAttribute("normal",new Bt(d,3)),this.setAttribute("uv",new Bt(h,2));function y(){let _=new j,R=new j,M=0,C=(e-t)/n;for(let U=0;U<=r;U++){let T=[],v=U/r,P=v*(e-t)+t;for(let q=0;q<=s;q++){let Y=q/s,tt=Y*l+a,et=Math.sin(tt),L=Math.cos(tt);R.x=P*et,R.y=-v*n+g,R.z=P*L,f.push(R.x,R.y,R.z),_.set(et,C,L).normalize(),d.push(_.x,_.y,_.z),h.push(Y,1-v),T.push(m++)}x.push(T)}for(let U=0;U<s;U++)for(let T=0;T<r;T++){let v=x[T][U],P=x[T+1][U],q=x[T+1][U+1],Y=x[T][U+1];(t>0||T!==0)&&(u.push(v,P,Y),M+=3),(e>0||T!==r-1)&&(u.push(P,q,Y),M+=3)}c.addGroup(p,M,0),p+=M}function w(_){let R=m,M=new Lt,C=new j,U=0,T=_===!0?t:e,v=_===!0?1:-1;for(let q=1;q<=s;q++)f.push(0,g*v,0),d.push(0,v,0),h.push(.5,.5),m++;let P=m;for(let q=0;q<=s;q++){let tt=q/s*l+a,et=Math.cos(tt),L=Math.sin(tt);C.x=T*L,C.y=g*v,C.z=T*et,f.push(C.x,C.y,C.z),d.push(0,v,0),M.x=et*.5+.5,M.y=L*.5*v+.5,h.push(M.x,M.y),m++}for(let q=0;q<s;q++){let Y=R+q,tt=P+q;_===!0?u.push(tt,tt+1,Y):u.push(tt+1,tt,Y),U+=3}c.addGroup(p,U,_===!0?1:2),p+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ha=class i extends $t{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new Bt(r,3)),this.setAttribute("normal",new Bt(r.slice(),3)),this.setAttribute("uv",new Bt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let w=new j,_=new j,R=new j;for(let M=0;M<e.length;M+=3)h(e[M+0],w),h(e[M+1],_),h(e[M+2],R),l(w,_,R,y)}function l(y,w,_,R){let M=R+1,C=[];for(let U=0;U<=M;U++){C[U]=[];let T=y.clone().lerp(_,U/M),v=w.clone().lerp(_,U/M),P=M-U;for(let q=0;q<=P;q++)q===0&&U===M?C[U][q]=T:C[U][q]=T.clone().lerp(v,q/P)}for(let U=0;U<M;U++)for(let T=0;T<2*(M-U)-1;T++){let v=Math.floor(T/2);T%2===0?(d(C[U][v+1]),d(C[U+1][v]),d(C[U][v])):(d(C[U][v+1]),d(C[U+1][v+1]),d(C[U+1][v]))}}function c(y){let w=new j;for(let _=0;_<r.length;_+=3)w.x=r[_+0],w.y=r[_+1],w.z=r[_+2],w.normalize().multiplyScalar(y),r[_+0]=w.x,r[_+1]=w.y,r[_+2]=w.z}function u(){let y=new j;for(let w=0;w<r.length;w+=3){y.x=r[w+0],y.y=r[w+1],y.z=r[w+2];let _=g(y)/2/Math.PI+.5,R=p(y)/Math.PI+.5;o.push(_,1-R)}m(),f()}function f(){for(let y=0;y<o.length;y+=6){let w=o[y+0],_=o[y+2],R=o[y+4],M=Math.max(w,_,R),C=Math.min(w,_,R);M>.9&&C<.1&&(w<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),R<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function h(y,w){let _=y*3;w.x=t[_+0],w.y=t[_+1],w.z=t[_+2]}function m(){let y=new j,w=new j,_=new j,R=new j,M=new Lt,C=new Lt,U=new Lt;for(let T=0,v=0;T<r.length;T+=9,v+=6){y.set(r[T+0],r[T+1],r[T+2]),w.set(r[T+3],r[T+4],r[T+5]),_.set(r[T+6],r[T+7],r[T+8]),M.set(o[v+0],o[v+1]),C.set(o[v+2],o[v+3]),U.set(o[v+4],o[v+5]),R.copy(y).add(w).add(_).divideScalar(3);let P=g(R);x(M,v+0,y,P),x(C,v+2,w,P),x(U,v+4,_,P)}}function x(y,w,_,R){R<0&&y.x===1&&(o[w]=y.x-1),_.x===0&&_.z===0&&(o[w]=R/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Zr=class i extends ha{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,h=(o-u)/d;return(s+h)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Lt:new j);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new j,s=[],r=[],o=[],a=new j,l=new Jt;for(let h=0;h<=t;h++){let m=h/t;s[h]=this.getTangentAt(m,new j)}r[0]=new j,o[0]=new j;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Qt(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(a,m))}o[h].crossVectors(s[h],r[h])}if(e===!0){let h=Math.acos(Qt(r[0].dot(r[t]),-1,1));h/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(h=-h);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],h*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Js=class extends Mn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Lt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,h=c-this.aY;l=d*u-h*f+this.aX,c=d*f+h*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ua=class extends Js{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Jl(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,f){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,h=(a-o)/u-(l-o)/(u+f)+(l-a)/f;d*=u,h*=u,s(o,a,d,h)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Jo=new j,ml=new Jl,gl=new Jl,xl=new Jl,rn=class extends Mn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new j){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Jo.subVectors(s[0],s[1]).add(s[0]),c=Jo);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Jo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Jo),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),h),x=Math.pow(f.distanceToSquared(d),h),g=Math.pow(d.distanceToSquared(u),h);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),ml.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,m,x,g),gl.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,m,x,g),xl.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,m,x,g)}else this.curveType==="catmullrom"&&(ml.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),gl.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),xl.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return n.set(ml.calc(l),gl.calc(l),xl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new j().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function lu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Mp(i,t){let e=1-i;return e*e*t}function bp(i,t){return 2*(1-i)*i*t}function Sp(i,t){return i*i*t}function Ir(i,t,e,n){return Mp(i,t)+bp(i,e)+Sp(i,n)}function Tp(i,t){let e=1-i;return e*e*e*t}function wp(i,t){let e=1-i;return 3*e*e*i*t}function Ep(i,t){return 3*(1-i)*i*i*t}function Ap(i,t){return i*i*i*t}function Pr(i,t,e,n,s){return Tp(i,t)+wp(i,e)+Ep(i,n)+Ap(i,s)}var Jr=class extends Mn{constructor(t=new Lt,e=new Lt,n=new Lt,s=new Lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Lt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Pr(t,s.x,r.x,o.x,a.x),Pr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fa=class extends Mn{constructor(t=new j,e=new j,n=new j,s=new j){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new j){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Pr(t,s.x,r.x,o.x,a.x),Pr(t,s.y,r.y,o.y,a.y),Pr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$r=class extends Mn{constructor(t=new Lt,e=new Lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Lt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},da=class extends Mn{constructor(t=new j,e=new j){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new j){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new j){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kr=class extends Mn{constructor(t=new Lt,e=new Lt,n=new Lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Lt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ir(t,s.x,r.x,o.x),Ir(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jr=class extends Mn{constructor(t=new j,e=new j,n=new j){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new j){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ir(t,s.x,r.x,o.x),Ir(t,s.y,r.y,o.y),Ir(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qr=class extends Mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Lt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(lu(a,l.x,c.x,u.x,f.x),lu(a,l.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Lt().fromArray(s))}return this}},pa=Object.freeze({__proto__:null,ArcCurve:ua,CatmullRomCurve3:rn,CubicBezierCurve:Jr,CubicBezierCurve3:fa,EllipseCurve:Js,LineCurve:$r,LineCurve3:da,QuadraticBezierCurve:Kr,QuadraticBezierCurve3:jr,SplineCurve:Qr}),ma=class extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new pa[s.type]().fromJSON(s))}return this}},to=class extends ma{constructor(t){super(),this.type="Path",this.currentPoint=new Lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new $r(this.currentPoint.clone(),new Lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Kr(this.currentPoint.clone(),new Lt(t,e),new Lt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Jr(this.currentPoint.clone(),new Lt(t,e),new Lt(n,s),new Lt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Qr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Js(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ji=class extends to{constructor(t){super(t),this.uuid=Wn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new to().fromJSON(s))}return this}};function Cp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=uf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Dp(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let u=-1/0,f=-1/0;for(let d=e;d<s;d+=e){let h=i[d],m=i[d+1];h<a&&(a=h),m<l&&(l=m),h>u&&(u=h),m>f&&(f=m)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return eo(r,o,e,a,l,c,0),o}function uf(i,t,e,n,s){let r;if(s===Wp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=hu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=hu(o/n|0,i[o],i[o+1],r);return r&&$s(r,r.next)&&(io(r),r=r.next),r}function $i(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&($s(e,e.next)||Te(e.prev,e,e.next)===0)){if(io(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function eo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Op(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Ip(i,n,s,r):Rp(i)){t.push(l.i,i.i,c.i),io(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Pp($i(i),t),eo(i,t,e,n,s,r,2)):o===2&&Lp(i,t,e,n,s,r):eo($i(i),t,e,n,s,r,1);break}}}function Rp(i){let t=i.prev,e=i,n=i.next;if(Te(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(s,r,o),f=Math.min(a,l,c),d=Math.max(s,r,o),h=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=u&&m.x<=d&&m.y>=f&&m.y<=h&&Ar(s,a,r,l,o,c,m.x,m.y)&&Te(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ip(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Te(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,f=r.y,d=o.y,h=Math.min(a,l,c),m=Math.min(u,f,d),x=Math.max(a,l,c),g=Math.max(u,f,d),p=wl(h,m,t,e,n),y=wl(x,g,t,e,n),w=i.prevZ,_=i.nextZ;for(;w&&w.z>=p&&_&&_.z<=y;){if(w.x>=h&&w.x<=x&&w.y>=m&&w.y<=g&&w!==s&&w!==o&&Ar(a,u,l,f,c,d,w.x,w.y)&&Te(w.prev,w,w.next)>=0||(w=w.prevZ,_.x>=h&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Ar(a,u,l,f,c,d,_.x,_.y)&&Te(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;w&&w.z>=p;){if(w.x>=h&&w.x<=x&&w.y>=m&&w.y<=g&&w!==s&&w!==o&&Ar(a,u,l,f,c,d,w.x,w.y)&&Te(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;_&&_.z<=y;){if(_.x>=h&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Ar(a,u,l,f,c,d,_.x,_.y)&&Te(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Pp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!$s(n,s)&&df(n,e,e.next,s)&&no(n,s)&&no(s,n)&&(t.push(n.i,e.i,s.i),io(e),io(e.next),e=i=s),e=e.next}while(e!==i);return $i(e)}function Lp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Vp(o,a)){let l=pf(o,a);o=$i(o,o.next),l=$i(l,l.next),eo(o,t,e,n,s,r,0),eo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Dp(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=uf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(kp(c))}s.sort(Up);for(let r=0;r<s.length;r++)e=Np(s[r],e);return e}function Up(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Np(i,t){let e=Fp(i,t);if(!e)return t;let n=pf(e,i);return $i(n,n.next),$i(e,e.next)}function Fp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if($s(i,e))return e;do{if($s(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&ff(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);no(e,i)&&(f<u||f===u&&(e.x>o.x||e.x===o.x&&Bp(o,e)))&&(o=e,u=f)}e=e.next}while(e!==a);return o}function Bp(i,t){return Te(i.prev,i,t.prev)<0&&Te(t.next,i,i.next)<0}function Op(i,t,e,n){let s=i;do s.z===0&&(s.z=wl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,zp(s)}function zp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function wl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function kp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ff(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Ar(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&ff(i,t,e,n,s,r,o,a)}function Vp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Hp(i,t)&&(no(i,t)&&no(t,i)&&Gp(i,t)&&(Te(i.prev,i,t.prev)||Te(i,t.prev,t))||$s(i,t)&&Te(i.prev,i,i.next)>0&&Te(t.prev,t,t.next)>0)}function Te(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function $s(i,t){return i.x===t.x&&i.y===t.y}function df(i,t,e,n){let s=Ko(Te(i,t,e)),r=Ko(Te(i,t,n)),o=Ko(Te(e,n,i)),a=Ko(Te(e,n,t));return!!(s!==r&&o!==a||s===0&&$o(i,e,t)||r===0&&$o(i,n,t)||o===0&&$o(e,i,n)||a===0&&$o(e,t,n))}function $o(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ko(i){return i>0?1:i<0?-1:0}function Hp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&df(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function no(i,t){return Te(i.prev,i,i.next)<0?Te(i,t,i.next)>=0&&Te(i,i.prev,t)>=0:Te(i,t,i.prev)<0||Te(i,i.next,t)<0}function Gp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function pf(i,t){let e=El(i.i,i.x,i.y),n=El(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function hu(i,t,e,n){let s=El(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function io(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function El(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Al=class{static triangulate(t,e,n=2){return Cp(t,e,n)}},Gi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];uu(t),fu(n,t);let o=t.length;e.forEach(uu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,fu(n,e[l]);let a=Al.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function uu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function fu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ks=class i extends $t{constructor(t=new Ji([new Lt(.5,.5),new Lt(-.5,.5),new Lt(-.5,-.5),new Lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Bt(s,3)),this.setAttribute("uv",new Bt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,h=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:h-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Xp,w,_=!1,R,M,C,U;p&&(w=p.getSpacedPoints(u),_=!0,d=!1,R=p.computeFrenetFrames(u,!1),M=new j,C=new j,U=new j),d||(g=0,h=0,m=0,x=0);let T=a.extractPoints(c),v=T.shape,P=T.holes;if(!Gi.isClockWise(v)){v=v.reverse();for(let K=0,Q=P.length;K<Q;K++){let it=P[K];Gi.isClockWise(it)&&(P[K]=it.reverse())}}function Y(K){let it=10000000000000001e-36,ut=K[0];for(let dt=1;dt<=K.length;dt++){let ct=dt%K.length,at=K[ct],ht=at.x-ut.x,pt=at.y-ut.y,A=ht*ht+pt*pt,b=Math.max(Math.abs(at.x),Math.abs(at.y),Math.abs(ut.x),Math.abs(ut.y)),F=it*b*b;if(A<=F){K.splice(ct,1),dt--;continue}ut=at}}Y(v),P.forEach(Y);let tt=P.length,et=v;for(let K=0;K<tt;K++){let Q=P[K];v=v.concat(Q)}function L(K,Q,it){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(Q,it)}let W=v.length;function S(K,Q,it){let ut,dt,ct,at=K.x-Q.x,ht=K.y-Q.y,pt=it.x-K.x,A=it.y-K.y,b=at*at+ht*ht,F=at*A-ht*pt;if(Math.abs(F)>Number.EPSILON){let rt=Math.sqrt(b),k=Math.sqrt(pt*pt+A*A),E=Q.x-ht/rt,H=Q.y+at/rt,Z=it.x-A/k,X=it.y+pt/k,lt=((Z-E)*A-(X-H)*pt)/(at*A-ht*pt);ut=E+at*lt-K.x,dt=H+ht*lt-K.y;let nt=ut*ut+dt*dt;if(nt<=2)return new Lt(ut,dt);ct=Math.sqrt(nt/2)}else{let rt=!1;at>Number.EPSILON?pt>Number.EPSILON&&(rt=!0):at<-Number.EPSILON?pt<-Number.EPSILON&&(rt=!0):Math.sign(ht)===Math.sign(A)&&(rt=!0),rt?(ut=-ht,dt=at,ct=Math.sqrt(b)):(ut=at,dt=ht,ct=Math.sqrt(b/2))}return new Lt(ut/ct,dt/ct)}let N=[];for(let K=0,Q=et.length,it=Q-1,ut=K+1;K<Q;K++,it++,ut++)it===Q&&(it=0),ut===Q&&(ut=0),N[K]=S(et[K],et[it],et[ut]);let J=[],G,ft=N.concat();for(let K=0,Q=tt;K<Q;K++){let it=P[K];G=[];for(let ut=0,dt=it.length,ct=dt-1,at=ut+1;ut<dt;ut++,ct++,at++)ct===dt&&(ct=0),at===dt&&(at=0),G[ut]=S(it[ut],it[ct],it[at]);J.push(G),ft=ft.concat(G)}let St;if(g===0)St=Gi.triangulateShape(et,P);else{let K=[],Q=[];for(let it=0;it<g;it++){let ut=it/g,dt=h*Math.cos(ut*Math.PI/2),ct=m*Math.sin(ut*Math.PI/2)+x;for(let at=0,ht=et.length;at<ht;at++){let pt=L(et[at],N[at],ct);$(pt.x,pt.y,-dt),ut===0&&K.push(pt)}for(let at=0,ht=tt;at<ht;at++){let pt=P[at];G=J[at];let A=[];for(let b=0,F=pt.length;b<F;b++){let rt=L(pt[b],G[b],ct);$(rt.x,rt.y,-dt),ut===0&&A.push(rt)}ut===0&&Q.push(A)}}St=Gi.triangulateShape(K,Q)}let mt=St.length,O=m+x;for(let K=0;K<W;K++){let Q=d?L(v[K],ft[K],O):v[K];_?(C.copy(R.normals[0]).multiplyScalar(Q.x),M.copy(R.binormals[0]).multiplyScalar(Q.y),U.copy(w[0]).add(C).add(M),$(U.x,U.y,U.z)):$(Q.x,Q.y,0)}for(let K=1;K<=u;K++)for(let Q=0;Q<W;Q++){let it=d?L(v[Q],ft[Q],O):v[Q];_?(C.copy(R.normals[K]).multiplyScalar(it.x),M.copy(R.binormals[K]).multiplyScalar(it.y),U.copy(w[K]).add(C).add(M),$(U.x,U.y,U.z)):$(it.x,it.y,f/u*K)}for(let K=g-1;K>=0;K--){let Q=K/g,it=h*Math.cos(Q*Math.PI/2),ut=m*Math.sin(Q*Math.PI/2)+x;for(let dt=0,ct=et.length;dt<ct;dt++){let at=L(et[dt],N[dt],ut);$(at.x,at.y,f+it)}for(let dt=0,ct=P.length;dt<ct;dt++){let at=P[dt];G=J[dt];for(let ht=0,pt=at.length;ht<pt;ht++){let A=L(at[ht],G[ht],ut);_?$(A.x,A.y+w[u-1].y,w[u-1].x+it):$(A.x,A.y,f+it)}}}D(),I();function D(){let K=s.length/3;if(d){let Q=0,it=W*Q;for(let ut=0;ut<mt;ut++){let dt=St[ut];st(dt[2]+it,dt[1]+it,dt[0]+it)}Q=u+g*2,it=W*Q;for(let ut=0;ut<mt;ut++){let dt=St[ut];st(dt[0]+it,dt[1]+it,dt[2]+it)}}else{for(let Q=0;Q<mt;Q++){let it=St[Q];st(it[2],it[1],it[0])}for(let Q=0;Q<mt;Q++){let it=St[Q];st(it[0]+W*u,it[1]+W*u,it[2]+W*u)}}n.addGroup(K,s.length/3-K,0)}function I(){let K=s.length/3,Q=0;V(et,Q),Q+=et.length;for(let it=0,ut=P.length;it<ut;it++){let dt=P[it];V(dt,Q),Q+=dt.length}n.addGroup(K,s.length/3-K,1)}function V(K,Q){let it=K.length;for(;--it>=0;){let ut=it,dt=it-1;dt<0&&(dt=K.length-1);for(let ct=0,at=u+g*2;ct<at;ct++){let ht=W*ct,pt=W*(ct+1),A=Q+ut+ht,b=Q+dt+ht,F=Q+dt+pt,rt=Q+ut+pt;_t(A,b,F,rt)}}}function $(K,Q,it){l.push(K),l.push(Q),l.push(it)}function st(K,Q,it){vt(K),vt(Q),vt(it);let ut=s.length/3,dt=y.generateTopUV(n,s,ut-3,ut-2,ut-1);B(dt[0]),B(dt[1]),B(dt[2])}function _t(K,Q,it,ut){vt(K),vt(Q),vt(ut),vt(Q),vt(it),vt(ut);let dt=s.length/3,ct=y.generateSideWallUV(n,s,dt-6,dt-3,dt-2,dt-1);B(ct[0]),B(ct[1]),B(ct[3]),B(ct[1]),B(ct[2]),B(ct[3])}function vt(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function B(K){r.push(K.x),r.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return qp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new pa[s.type]().fromJSON(s)),new i(n,t.options)}},Xp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new Lt(r,o),new Lt(a,l),new Lt(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],f=t[n*3+2],d=t[s*3],h=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Lt(o,1-l),new Lt(c,1-f),new Lt(d,1-m),new Lt(x,1-p)]:[new Lt(a,1-l),new Lt(u,1-f),new Lt(h,1-m),new Lt(g,1-p)]}};function qp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var fi=class i extends $t{constructor(t=[new Lt(0,-.5),new Lt(.5,0),new Lt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Qt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,f=new j,d=new Lt,h=new j,m=new j,x=new j,g=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,h.x=p*1,h.y=-g,h.z=p*0,x.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,h.x=p*1,h.y=-g,h.z=p*0,m.copy(h),h.x+=x.x,h.y+=x.y,h.z+=x.z,h.normalize(),l.push(h.x,h.y,h.z),x.copy(m)}for(let y=0;y<=e;y++){let w=n+y*u*s,_=Math.sin(w),R=Math.cos(w);for(let M=0;M<=t.length-1;M++){f.x=t[M].x*_,f.y=t[M].y,f.z=t[M].x*R,o.push(f.x,f.y,f.z),d.x=y/e,d.y=M/(t.length-1),a.push(d.x,d.y);let C=l[3*M+0]*_,U=l[3*M+1],T=l[3*M+0]*R;c.push(C,U,T)}}for(let y=0;y<e;y++)for(let w=0;w<t.length-1;w++){let _=w+y*t.length,R=_,M=_+t.length,C=_+t.length+1,U=_+1;r.push(R,M,U),r.push(C,U,M)}this.setIndex(r),this.setAttribute("position",new Bt(o,3)),this.setAttribute("uv",new Bt(a,2)),this.setAttribute("normal",new Bt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var De=class i extends $t{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,f=t/a,d=e/l,h=[],m=[],x=[],g=[];for(let p=0;p<u;p++){let y=p*d-o;for(let w=0;w<c;w++){let _=w*f-r;m.push(_,-y,0),x.push(0,0,1),g.push(w/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let w=y+c*p,_=y+c*(p+1),R=y+1+c*(p+1),M=y+1+c*p;h.push(w,_,M),h.push(_,R,M)}this.setIndex(h),this.setAttribute("position",new Bt(m,3)),this.setAttribute("normal",new Bt(x,3)),this.setAttribute("uv",new Bt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Un=class i extends $t{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new j,d=new j,h=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let y=[],w=p/n,_=0;p===0&&o===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let R=0;R<=e;R++){let M=R/e;f.x=-t*Math.cos(s+M*r)*Math.sin(o+w*a),f.y=t*Math.cos(o+w*a),f.z=t*Math.sin(s+M*r)*Math.sin(o+w*a),m.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),g.push(M+_,1-w),y.push(c++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let w=u[p][y+1],_=u[p][y],R=u[p+1][y],M=u[p+1][y+1];(p!==0||o>0)&&h.push(w,_,M),(p!==n-1||l<Math.PI)&&h.push(_,R,M)}this.setIndex(h),this.setAttribute("position",new Bt(m,3)),this.setAttribute("normal",new Bt(x,3)),this.setAttribute("uv",new Bt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ki=class i extends $t{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new j,f=new j,d=new j;for(let h=0;h<=n;h++)for(let m=0;m<=s;m++){let x=m/s*r,g=h/n*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(x),f.y=(t+e*Math.cos(g))*Math.sin(x),f.z=e*Math.sin(g),a.push(f.x,f.y,f.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),d.subVectors(f,u).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(h/n)}for(let h=1;h<=n;h++)for(let m=1;m<=s;m++){let x=(s+1)*h+m-1,g=(s+1)*(h-1)+m-1,p=(s+1)*(h-1)+m,y=(s+1)*h+m;o.push(x,g,y),o.push(g,p,y)}this.setIndex(o),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(l,3)),this.setAttribute("uv",new Bt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ji=class i extends $t{constructor(t=new jr(new j(-1,-1,0),new j(-1,1,0),new j(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new j,l=new j,c=new Lt,u=new j,f=[],d=[],h=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Bt(f,3)),this.setAttribute("normal",new Bt(d,3)),this.setAttribute("uv",new Bt(h,2));function x(){for(let w=0;w<e;w++)g(w);g(r===!1?e:0),y(),p()}function g(w){u=t.getPointAt(w/e,u);let _=o.normals[w],R=o.binormals[w];for(let M=0;M<=s;M++){let C=M/s*Math.PI*2,U=Math.sin(C),T=-Math.cos(C);l.x=T*_.x+U*R.x,l.y=T*_.y+U*R.y,l.z=T*_.z+U*R.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function p(){for(let w=1;w<=e;w++)for(let _=1;_<=s;_++){let R=(s+1)*(w-1)+(_-1),M=(s+1)*w+(_-1),C=(s+1)*w+_,U=(s+1)*(w-1)+_;m.push(R,M,U),m.push(M,C,U)}}function y(){for(let w=0;w<=e;w++)for(let _=0;_<=s;_++)c.x=w/e,c.y=_/s,h.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new pa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Qi=class extends Xn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fo,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ce=class extends Xn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fo,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.combine=Ba,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ga=class extends Xn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ju,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},xa=class extends Xn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},so=class extends Xn{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new kt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fo,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}};function jo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Yp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ts=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_a=class extends ts{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ml,endingEnd:Ml}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case bl:r=t,a=2*e-n;break;case Sl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case bl:o=t,l=2*n-e;break;case Sl:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,h=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,y=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,w=(-1-h)*g+(1.5+h)*x+.5*m,_=h*g-h*x;for(let R=0;R!==a;++R)r[R]=p*o[u+R]+y*o[c+R]+w*o[l+R]+_*o[f+R];return r}},ya=class extends ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),f=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*u;return r}},va=class extends ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},bn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=jo(e,this.TimeBufferType),this.values=jo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:jo(t.times,Array),values:jo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new va(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _a(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Lr:e=this.InterpolantFactoryMethodDiscrete;break;case ia:e=this.InterpolantFactoryMethodLinear;break;case Qo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lr;case this.InterpolantFactoryMethodLinear:return ia;case this.InterpolantFactoryMethodSmooth:return Qo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Yp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Qo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,d=f-n,h=f+n;for(let m=0;m!==n;++m){let x=e[f+m];if(x!==e[d+m]||x!==e[h+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let h=0;h!==n;++h)e[d+h]=e[f+h]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=ia;var Ii=class extends bn{constructor(t,e,n){super(t,e,n)}};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=Lr;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Ma=class extends bn{constructor(t,e,n,s){super(t,e,n,s)}};Ma.prototype.ValueTypeName="color";var ba=class extends bn{constructor(t,e,n,s){super(t,e,n,s)}};ba.prototype.ValueTypeName="number";var Sa=class extends ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)$e.slerpFlat(r,0,o,c-a,o,c,l);return r}},ro=class extends bn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Sa(this.times,this.values,this.getValueSize(),t)}};ro.prototype.ValueTypeName="quaternion";ro.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends bn{constructor(t,e,n){super(t,e,n)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=Lr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ta=class extends bn{constructor(t,e,n,s){super(t,e,n,s)}};Ta.prototype.ValueTypeName="vector";var wa=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let h=c[f],m=c[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},mf=new wa,Ea=class{constructor(t){this.manager=t!==void 0?t:mf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ea.DEFAULT_MATERIAL_NAME="__DEFAULT";var js=class extends Ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},es=class extends js{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},_l=new Jt,du=new j,pu=new j,Aa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Lt(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zs,this._frameExtents=new Lt(1,1),this._viewportCount=1,this._viewports=[new se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;du.setFromMatrixPosition(t.matrixWorld),e.position.copy(du),pu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pu),e.updateMatrixWorld(),_l.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_l,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_l)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var mu=new Jt,Er=new j,yl=new j,Cl=class extends Aa{constructor(){super(new Ve(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Lt(4,2),this._viewportCount=6,this._viewports=[new se(2,1,1,1),new se(0,1,1,1),new se(3,1,1,1),new se(1,1,1,1),new se(3,0,1,1),new se(1,0,1,1)],this._cubeDirections=[new j(1,0,0),new j(-1,0,0),new j(0,0,1),new j(0,0,-1),new j(0,1,0),new j(0,-1,0)],this._cubeUps=[new j(0,1,0),new j(0,1,0),new j(0,1,0),new j(0,1,0),new j(0,0,1),new j(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Er.setFromMatrixPosition(t.matrixWorld),n.position.copy(Er),yl.copy(n.position),yl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(yl),n.updateMatrixWorld(),s.makeTranslation(-Er.x,-Er.y,-Er.z),mu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mu,n.coordinateSystem,n.reversedDepth)}},Qs=class extends js{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Cl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ns=class extends Or{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Rl=class extends Aa{constructor(){super(new ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},is=class extends js{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new Rl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ca=class extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var $l="\\[\\]\\.:\\/",Zp=new RegExp("["+$l+"]","g"),Kl="[^"+$l+"]",Jp="[^"+$l.replace("\\.","")+"]",$p=/((?:WC+[\/:])*)/.source.replace("WC",Kl),Kp=/(WCOD+)?/.source.replace("WCOD",Jp),jp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kl),Qp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kl),tm=new RegExp("^"+$p+Kp+jp+Qp+"$"),em=["material","materials","bones","map"],Il=class{constructor(t,e,n){let s=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Zp,"")}static parseTrackName(t){let e=tm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);em.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=Il;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var r_=new Float32Array(1);var gu=new Jt,ss=class{constructor(t,e,n=0,s=1/0){this.ray=new Ri(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Hs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return gu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gu),this}intersectObject(t,e=!0,n=[]){return Pl(t,this,n,e),n.sort(xu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Pl(t[s],this,n,e);return n.sort(xu),n}};function xu(i,t){return i.distance-t.distance}function Pl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Pl(r[o],t,e,!0)}}function jl(i,t,e,n){let s=nm(n);switch(e){case Vl:return i*t;case Wa:return i*t/s.components*s.byteLength;case Xa:return i*t/s.components*s.byteLength;case Gl:return i*t*2/s.components*s.byteLength;case qa:return i*t*2/s.components*s.byteLength;case Hl:return i*t*3/s.components*s.byteLength;case Sn:return i*t*4/s.components*s.byteLength;case Ya:return i*t*4/s.components*s.byteLength;case co:case lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ho:case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ja:case Ka:return Math.max(i,16)*Math.max(t,8)/4;case Za:case $a:return Math.max(i,8)*Math.max(t,8)/2;case ja:case Qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ic:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case sc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case rc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case oc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ac:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case cc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case lc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case hc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case uc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case fc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case dc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case pc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case mc:case gc:case xc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case _c:case yc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case vc:case Mc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function nm(i){switch(i){case qn:case Bl:return{byteLength:1,components:1};case tr:case Ol:case er:return{byteLength:2,components:1};case Ha:case Ga:return{byteLength:2,components:4};case Li:case Va:case Nn:return{byteLength:4,components:1};case zl:case kl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function zf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function am(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=i.SHORT;else if(c instanceof Uint32Array)h=i.UNSIGNED_INT;else if(c instanceof Int32Array)h=i.INT;else if(c instanceof Int8Array)h=i.BYTE;else if(c instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,u);else{f.sort((h,m)=>h.start-m.start);let d=0;for(let h=1;h<f.length;h++){let m=f[d],x=f[h];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,f[d]=x)}f.length=d+1;for(let h=0,m=f.length;h<m;h++){let x=f[h];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var cm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lm=`#ifdef USE_ALPHAHASH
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
#endif`,hm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,um=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pm=`#ifdef USE_AOMAP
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
#endif`,mm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gm=`#ifdef USE_BATCHING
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
#endif`,xm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_m=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ym=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mm=`#ifdef USE_IRIDESCENCE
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
#endif`,bm=`#ifdef USE_BUMPMAP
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
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Am=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Im=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Pm=`#define PI 3.141592653589793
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
} // validated`,Lm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Dm=`vec3 transformedNormal = objectNormal;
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
#endif`,Um=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Om="gl_FragColor = linearToOutputTexel( gl_FragColor );",zm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,km=`#ifdef USE_ENVMAP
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
#endif`,Vm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ym=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jm=`#ifdef USE_GRADIENTMAP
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
}`,$m=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Km=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qm=`uniform bool receiveShadow;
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
#endif`,t0=`#ifdef USE_ENVMAP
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
#endif`,e0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,i0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,r0=`PhysicalMaterial material;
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
#endif`,o0=`struct PhysicalMaterial {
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
}`,a0=`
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
#endif`,c0=`#if defined( RE_IndirectDiffuse )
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
#endif`,l0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,u0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,p0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,m0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,g0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,x0=`#if defined( USE_POINTS_UV )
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
#endif`,_0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,y0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,v0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,M0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,b0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S0=`#ifdef USE_MORPHTARGETS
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
#endif`,T0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,E0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,A0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,I0=`#ifdef USE_NORMALMAP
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
#endif`,P0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,L0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,D0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,U0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,N0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,F0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,B0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,O0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,q0=`float getShadowMask() {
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
}`,Y0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Z0=`#ifdef USE_SKINNING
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
#endif`,J0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$0=`#ifdef USE_SKINNING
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
#endif`,K0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,j0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Q0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,e1=`#ifdef USE_TRANSMISSION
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
#endif`,n1=`#ifdef USE_TRANSMISSION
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
#endif`,i1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,a1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,c1=`uniform sampler2D t2D;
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
}`,l1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d1=`#include <common>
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
}`,p1=`#if DEPTH_PACKING == 3200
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
}`,m1=`#define DISTANCE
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
}`,g1=`#define DISTANCE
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
}`,x1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y1=`uniform float scale;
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
}`,v1=`uniform vec3 diffuse;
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
}`,M1=`#include <common>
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
}`,b1=`uniform vec3 diffuse;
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
}`,S1=`#define LAMBERT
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
}`,T1=`#define LAMBERT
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
}`,w1=`#define MATCAP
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
}`,E1=`#define MATCAP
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
}`,A1=`#define NORMAL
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
}`,C1=`#define NORMAL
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
}`,R1=`#define PHONG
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
}`,I1=`#define PHONG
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
}`,P1=`#define STANDARD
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
}`,L1=`#define STANDARD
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
}`,D1=`#define TOON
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
}`,U1=`#define TOON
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
}`,N1=`uniform float size;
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
}`,F1=`uniform vec3 diffuse;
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
}`,B1=`#include <common>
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
}`,O1=`uniform vec3 color;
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
}`,z1=`uniform float rotation;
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
}`,k1=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:cm,alphahash_pars_fragment:lm,alphamap_fragment:hm,alphamap_pars_fragment:um,alphatest_fragment:fm,alphatest_pars_fragment:dm,aomap_fragment:pm,aomap_pars_fragment:mm,batching_pars_vertex:gm,batching_vertex:xm,begin_vertex:_m,beginnormal_vertex:ym,bsdfs:vm,iridescence_fragment:Mm,bumpmap_pars_fragment:bm,clipping_planes_fragment:Sm,clipping_planes_pars_fragment:Tm,clipping_planes_pars_vertex:wm,clipping_planes_vertex:Em,color_fragment:Am,color_pars_fragment:Cm,color_pars_vertex:Rm,color_vertex:Im,common:Pm,cube_uv_reflection_fragment:Lm,defaultnormal_vertex:Dm,displacementmap_pars_vertex:Um,displacementmap_vertex:Nm,emissivemap_fragment:Fm,emissivemap_pars_fragment:Bm,colorspace_fragment:Om,colorspace_pars_fragment:zm,envmap_fragment:km,envmap_common_pars_fragment:Vm,envmap_pars_fragment:Hm,envmap_pars_vertex:Gm,envmap_physical_pars_fragment:t0,envmap_vertex:Wm,fog_vertex:Xm,fog_pars_vertex:qm,fog_fragment:Ym,fog_pars_fragment:Zm,gradientmap_pars_fragment:Jm,lightmap_pars_fragment:$m,lights_lambert_fragment:Km,lights_lambert_pars_fragment:jm,lights_pars_begin:Qm,lights_toon_fragment:e0,lights_toon_pars_fragment:n0,lights_phong_fragment:i0,lights_phong_pars_fragment:s0,lights_physical_fragment:r0,lights_physical_pars_fragment:o0,lights_fragment_begin:a0,lights_fragment_maps:c0,lights_fragment_end:l0,logdepthbuf_fragment:h0,logdepthbuf_pars_fragment:u0,logdepthbuf_pars_vertex:f0,logdepthbuf_vertex:d0,map_fragment:p0,map_pars_fragment:m0,map_particle_fragment:g0,map_particle_pars_fragment:x0,metalnessmap_fragment:_0,metalnessmap_pars_fragment:y0,morphinstance_vertex:v0,morphcolor_vertex:M0,morphnormal_vertex:b0,morphtarget_pars_vertex:S0,morphtarget_vertex:T0,normal_fragment_begin:w0,normal_fragment_maps:E0,normal_pars_fragment:A0,normal_pars_vertex:C0,normal_vertex:R0,normalmap_pars_fragment:I0,clearcoat_normal_fragment_begin:P0,clearcoat_normal_fragment_maps:L0,clearcoat_pars_fragment:D0,iridescence_pars_fragment:U0,opaque_fragment:N0,packing:F0,premultiplied_alpha_fragment:B0,project_vertex:O0,dithering_fragment:z0,dithering_pars_fragment:k0,roughnessmap_fragment:V0,roughnessmap_pars_fragment:H0,shadowmap_pars_fragment:G0,shadowmap_pars_vertex:W0,shadowmap_vertex:X0,shadowmask_pars_fragment:q0,skinbase_vertex:Y0,skinning_pars_vertex:Z0,skinning_vertex:J0,skinnormal_vertex:$0,specularmap_fragment:K0,specularmap_pars_fragment:j0,tonemapping_fragment:Q0,tonemapping_pars_fragment:t1,transmission_fragment:e1,transmission_pars_fragment:n1,uv_pars_fragment:i1,uv_pars_vertex:s1,uv_vertex:r1,worldpos_vertex:o1,background_vert:a1,background_frag:c1,backgroundCube_vert:l1,backgroundCube_frag:h1,cube_vert:u1,cube_frag:f1,depth_vert:d1,depth_frag:p1,distanceRGBA_vert:m1,distanceRGBA_frag:g1,equirect_vert:x1,equirect_frag:_1,linedashed_vert:y1,linedashed_frag:v1,meshbasic_vert:M1,meshbasic_frag:b1,meshlambert_vert:S1,meshlambert_frag:T1,meshmatcap_vert:w1,meshmatcap_frag:E1,meshnormal_vert:A1,meshnormal_frag:C1,meshphong_vert:R1,meshphong_frag:I1,meshphysical_vert:P1,meshphysical_frag:L1,meshtoon_vert:D1,meshtoon_frag:U1,points_vert:N1,points_frag:F1,shadow_vert:B1,shadow_frag:O1,sprite_vert:z1,sprite_frag:k1},Nt={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},ti={basic:{uniforms:je([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:je([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new kt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:je([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:je([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:je([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new kt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:je([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:je([Nt.points,Nt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:je([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:je([Nt.common,Nt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:je([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:je([Nt.sprite,Nt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:je([Nt.common,Nt.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:je([Nt.lights,Nt.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};ti.physical={uniforms:je([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var bc={r:0,b:0,g:0},ls=new Ke,V1=new Jt;function H1(i,t,e,n,s,r,o){let a=new kt(0),l=r===!0?0:1,c,u,f=null,d=0,h=null;function m(w){let _=w.isScene===!0?w.background:null;return _&&_.isTexture&&(_=(w.backgroundBlurriness>0?e:t).get(_)),_}function x(w){let _=!1,R=m(w);R===null?p(a,l):R&&R.isColor&&(p(R,1),_=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(w,_){let R=m(_);R&&(R.isCubeTexture||R.mapping===oo)?(u===void 0&&(u=new Zt(new He(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:cs(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(M,C,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ls.copy(_.backgroundRotation),ls.x*=-1,ls.y*=-1,ls.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(V1.makeRotationFromEuler(ls)),u.material.toneMapped=re.getTransfer(R.colorSpace)!==he,(f!==R||d!==R.version||h!==i.toneMapping)&&(u.material.needsUpdate=!0,f=R,d=R.version,h=i.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new Zt(new De(2,2),new vn({name:"BackgroundMaterial",uniforms:cs(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=re.getTransfer(R.colorSpace)!==he,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(f!==R||d!==R.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,f=R,d=R.version,h=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,_){w.getRGB(bc,Zl(i)),n.buffers.color.setClear(bc.r,bc.g,bc.b,_,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,_=1){a.set(w),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(a,l)},render:x,addToRenderList:g,dispose:y}}function G1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(v,P,q,Y,tt){let et=!1,L=f(Y,q,P);r!==L&&(r=L,c(r.object)),et=h(v,Y,q,tt),et&&m(v,Y,q,tt),tt!==null&&t.update(tt,i.ELEMENT_ARRAY_BUFFER),(et||o)&&(o=!1,_(v,P,q,Y),tt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(tt).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function u(v){return i.deleteVertexArray(v)}function f(v,P,q){let Y=q.wireframe===!0,tt=n[v.id];tt===void 0&&(tt={},n[v.id]=tt);let et=tt[P.id];et===void 0&&(et={},tt[P.id]=et);let L=et[Y];return L===void 0&&(L=d(l()),et[Y]=L),L}function d(v){let P=[],q=[],Y=[];for(let tt=0;tt<e;tt++)P[tt]=0,q[tt]=0,Y[tt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:q,attributeDivisors:Y,object:v,attributes:{},index:null}}function h(v,P,q,Y){let tt=r.attributes,et=P.attributes,L=0,W=q.getAttributes();for(let S in W)if(W[S].location>=0){let J=tt[S],G=et[S];if(G===void 0&&(S==="instanceMatrix"&&v.instanceMatrix&&(G=v.instanceMatrix),S==="instanceColor"&&v.instanceColor&&(G=v.instanceColor)),J===void 0||J.attribute!==G||G&&J.data!==G.data)return!0;L++}return r.attributesNum!==L||r.index!==Y}function m(v,P,q,Y){let tt={},et=P.attributes,L=0,W=q.getAttributes();for(let S in W)if(W[S].location>=0){let J=et[S];J===void 0&&(S==="instanceMatrix"&&v.instanceMatrix&&(J=v.instanceMatrix),S==="instanceColor"&&v.instanceColor&&(J=v.instanceColor));let G={};G.attribute=J,J&&J.data&&(G.data=J.data),tt[S]=G,L++}r.attributes=tt,r.attributesNum=L,r.index=Y}function x(){let v=r.newAttributes;for(let P=0,q=v.length;P<q;P++)v[P]=0}function g(v){p(v,0)}function p(v,P){let q=r.newAttributes,Y=r.enabledAttributes,tt=r.attributeDivisors;q[v]=1,Y[v]===0&&(i.enableVertexAttribArray(v),Y[v]=1),tt[v]!==P&&(i.vertexAttribDivisor(v,P),tt[v]=P)}function y(){let v=r.newAttributes,P=r.enabledAttributes;for(let q=0,Y=P.length;q<Y;q++)P[q]!==v[q]&&(i.disableVertexAttribArray(q),P[q]=0)}function w(v,P,q,Y,tt,et,L){L===!0?i.vertexAttribIPointer(v,P,q,tt,et):i.vertexAttribPointer(v,P,q,Y,tt,et)}function _(v,P,q,Y){x();let tt=Y.attributes,et=q.getAttributes(),L=P.defaultAttributeValues;for(let W in et){let S=et[W];if(S.location>=0){let N=tt[W];if(N===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(N=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(N=v.instanceColor)),N!==void 0){let J=N.normalized,G=N.itemSize,ft=t.get(N);if(ft===void 0)continue;let St=ft.buffer,mt=ft.type,O=ft.bytesPerElement,D=mt===i.INT||mt===i.UNSIGNED_INT||N.gpuType===Va;if(N.isInterleavedBufferAttribute){let I=N.data,V=I.stride,$=N.offset;if(I.isInstancedInterleavedBuffer){for(let st=0;st<S.locationSize;st++)p(S.location+st,I.meshPerAttribute);v.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let st=0;st<S.locationSize;st++)g(S.location+st);i.bindBuffer(i.ARRAY_BUFFER,St);for(let st=0;st<S.locationSize;st++)w(S.location+st,G/S.locationSize,mt,J,V*O,($+G/S.locationSize*st)*O,D)}else{if(N.isInstancedBufferAttribute){for(let I=0;I<S.locationSize;I++)p(S.location+I,N.meshPerAttribute);v.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let I=0;I<S.locationSize;I++)g(S.location+I);i.bindBuffer(i.ARRAY_BUFFER,St);for(let I=0;I<S.locationSize;I++)w(S.location+I,G/S.locationSize,mt,J,G*O,G/S.locationSize*I*O,D)}}else if(L!==void 0){let J=L[W];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(S.location,J);break;case 3:i.vertexAttrib3fv(S.location,J);break;case 4:i.vertexAttrib4fv(S.location,J);break;default:i.vertexAttrib1fv(S.location,J)}}}}y()}function R(){U();for(let v in n){let P=n[v];for(let q in P){let Y=P[q];for(let tt in Y)u(Y[tt].object),delete Y[tt];delete P[q]}delete n[v]}}function M(v){if(n[v.id]===void 0)return;let P=n[v.id];for(let q in P){let Y=P[q];for(let tt in Y)u(Y[tt].object),delete Y[tt];delete P[q]}delete n[v.id]}function C(v){for(let P in n){let q=n[P];if(q[v.id]===void 0)continue;let Y=q[v.id];for(let tt in Y)u(Y[tt].object),delete Y[tt];delete q[v.id]}}function U(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:T,dispose:R,releaseStatesOfGeometry:M,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function W1(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),e.update(u,n,f))}function a(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let h=0;for(let m=0;m<f;m++)h+=u[m];e.update(h,n,1)}function l(c,u,f,d){if(f===0)return;let h=t.get("WEBGL_multi_draw");if(h===null)for(let m=0;m<c.length;m++)o(c[m],u[m],d[m]);else{h.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,f);let m=0;for(let x=0;x<f;x++)m+=u[x]*d[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function X1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==Sn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let U=C===er&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==qn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Nn&&!U)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:_,vertexTextures:R,maxSamples:M}}function q1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Jn,a=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let h=f.length!==0||d||n!==0||s;return s=d,n=f.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,h){let m=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let y=r?0:n,w=y*4,_=p.clippingState||null;l.value=_,_=u(m,d,w,h);for(let R=0;R!==w;++R)_[R]=e[R];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,d,h,m){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=h+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let w=0,_=h;w!==x;++w,_+=4)o.copy(f[w]).applyMatrix4(y,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Y1(i){let t=new WeakMap;function e(o,a){return a===Oa?o.mapping=os:a===za&&(o.mapping=as),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Oa||a===za)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new la(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var rr=4,gf=[.125,.215,.35,.446,.526,.582],fs=20,Ql=new ns,xf=new kt,th=null,eh=0,nh=0,ih=!1,us=(1+Math.sqrt(5))/2,sr=1/us,_f=[new j(-us,sr,0),new j(us,sr,0),new j(-sr,0,us),new j(sr,0,us),new j(0,us,-sr),new j(0,us,sr),new j(-1,1,-1),new j(1,1,-1),new j(-1,1,1),new j(1,1,1)],Z1=new j,wc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Z1}=r;th=this._renderer.getRenderTarget(),eh=this._renderer.getActiveCubeFace(),nh=this._renderer.getActiveMipmapLevel(),ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(th,eh,nh),this._renderer.xr.enabled=ih,t.scissorTest=!1,Sc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===os||t.mapping===as?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),th=this._renderer.getRenderTarget(),eh=this._renderer.getActiveCubeFace(),nh=this._renderer.getActiveMipmapLevel(),ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Be,minFilter:Be,generateMipmaps:!1,type:er,format:Sn,colorSpace:qi,depthBuffer:!1},s=yf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=J1(r)),this._blurMaterial=$1(r,t,e)}return s}_compileMaterial(t){let e=new Zt(this._lodPlanes[0],t);this._renderer.compile(e,Ql)}_sceneToCubeUV(t,e,n,s,r){let l=new Ve(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,h=f.toneMapping;f.getClearColor(xf),f.toneMapping=pi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let x=new ve({name:"PMREM.Background",side:Ge,depthWrite:!1,depthTest:!1}),g=new Zt(new He,x),p=!1,y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,p=!0):(x.color.copy(xf),p=!0);for(let w=0;w<6;w++){let _=w%3;_===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[w],r.y,r.z)):_===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[w]));let R=this._cubeSize;Sc(s,_*R,w>2?R:0,R,R),f.setRenderTarget(s),p&&f.render(g,l),f.render(t,l)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=h,f.autoClear=d,t.background=y}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===os||t.mapping===as;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Zt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Sc(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ql)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=_f[(s-r-1)%_f.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Zt(this._lodPlanes[s],c),d=c.uniforms,h=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*fs-1),x=r/m,g=isFinite(r)?1+Math.floor(u*x):fs;g>fs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${fs}`);let p=[],y=0;for(let C=0;C<fs;++C){let U=C/x,T=Math.exp(-U*U/2);p.push(T),C===0?y+=T:C<g&&(y+=2*T)}for(let C=0;C<p.length;C++)p[C]=p[C]/y;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:w}=this;d.dTheta.value=m,d.mipInt.value=w-n;let _=this._sizeLods[s],R=3*_*(s>w-rr?s-w+rr:0),M=4*(this._cubeSize-_);Sc(e,R,M,3*_,2*_),l.setRenderTarget(e),l.render(f,Ql)}};function J1(i){let t=[],e=[],n=[],s=i,r=i-rr+1+gf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-rr?l=gf[o-i+rr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*h),w=new Float32Array(g*m*h),_=new Float32Array(p*m*h);for(let M=0;M<h;M++){let C=M%3*2/3-1,U=M>2?0:-1,T=[C,U,0,C+2/3,U,0,C+2/3,U+1,0,C,U,0,C+2/3,U+1,0,C,U+1,0];y.set(T,x*m*M),w.set(d,g*m*M);let v=[M,M,M,M,M,M];_.set(v,p*m*M)}let R=new $t;R.setAttribute("position",new Pe(y,x)),R.setAttribute("uv",new Pe(w,g)),R.setAttribute("faceIndex",new Pe(_,p)),t.push(R),s>rr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function yf(i,t,e){let n=new $n(i,t,e);return n.texture.mapping=oo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Sc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function $1(i,t,e){let n=new Float32Array(fs),s=new j(0,1,0);return new vn({name:"SphericalGaussianBlur",defines:{n:fs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:dh(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function vf(){return new vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dh(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function Mf(){return new vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function dh(){return`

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
	`}function K1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Oa||l===za,u=l===os||l===as;if(c||u){let f=t.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new wc(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let h=a.image;return c&&h&&h.height>0||u&&h&&s(h)?(e===null&&(e=new wc(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function j1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ks("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Q1(i,t,e,n){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let h=r.get(d);h&&(t.remove(h),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(f){let d=f.attributes;for(let h in d)t.update(d[h],i.ARRAY_BUFFER)}function c(f){let d=[],h=f.index,m=f.attributes.position,x=0;if(h!==null){let y=h.array;x=h.version;for(let w=0,_=y.length;w<_;w+=3){let R=y[w+0],M=y[w+1],C=y[w+2];d.push(R,M,M,C,C,R)}}else if(m!==void 0){let y=m.array;x=m.version;for(let w=0,_=y.length/3-1;w<_;w+=3){let R=w+0,M=w+1,C=w+2;d.push(R,M,M,C,C,R)}}else return;let g=new(Yl(d)?Br:Yi)(d,1);g.version=x;let p=r.get(f);p&&t.remove(p),r.set(f,g)}function u(f){let d=r.get(f);if(d){let h=f.index;h!==null&&d.version<h.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function tg(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*o),e.update(h,n,1)}function c(d,h,m){m!==0&&(i.drawElementsInstanced(n,h,r,d*o,m),e.update(h,n,m))}function u(d,h,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=h[p];e.update(g,n,1)}function f(d,h,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,h[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,h,0,r,d,0,x,0,m);let p=0;for(let y=0;y<m;y++)p+=h[y]*x[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function eg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ng(i,t,e){let n=new WeakMap,s=new se;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==f){let T=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let h=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],w=0;h===!0&&(w=1),m===!0&&(w=2),x===!0&&(w=3);let _=a.attributes.position.count*w,R=1;_>t.maxTextureSize&&(R=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let M=new Float32Array(_*R*4*f),C=new Fr(M,_,R,f);C.type=Nn,C.needsUpdate=!0;let U=w*4;for(let v=0;v<f;v++){let P=g[v],q=p[v],Y=y[v],tt=_*R*4*v;for(let et=0;et<P.count;et++){let L=et*U;h===!0&&(s.fromBufferAttribute(P,et),M[tt+L+0]=s.x,M[tt+L+1]=s.y,M[tt+L+2]=s.z,M[tt+L+3]=0),m===!0&&(s.fromBufferAttribute(q,et),M[tt+L+4]=s.x,M[tt+L+5]=s.y,M[tt+L+6]=s.z,M[tt+L+7]=0),x===!0&&(s.fromBufferAttribute(Y,et),M[tt+L+8]=s.x,M[tt+L+9]=s.y,M[tt+L+10]=s.z,M[tt+L+11]=Y.itemSize===4?s.w:1)}}d={count:f,texture:C,size:new Lt(_,R)},n.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let h=0;for(let x=0;x<c.length;x++)h+=c[x];let m=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function ig(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,f=t.get(l,u);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var kf=new sn,bf=new qr(1,1),Vf=new Fr,Hf=new aa,Gf=new zr,Sf=[],Tf=[],wf=new Float32Array(16),Ef=new Float32Array(9),Af=new Float32Array(4);function cr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Sf[s];if(r===void 0&&(r=new Float32Array(s),Sf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ue(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ne(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ec(i,t){let e=Tf[t];e===void 0&&(e=new Int32Array(t),Tf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function sg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2fv(this.addr,t),Ne(e,t)}}function og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;i.uniform3fv(this.addr,t),Ne(e,t)}}function ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4fv(this.addr,t),Ne(e,t)}}function cg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;Af.set(n),i.uniformMatrix2fv(this.addr,!1,Af),Ne(e,n)}}function lg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;Ef.set(n),i.uniformMatrix3fv(this.addr,!1,Ef),Ne(e,n)}}function hg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;wf.set(n),i.uniformMatrix4fv(this.addr,!1,wf),Ne(e,n)}}function ug(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2iv(this.addr,t),Ne(e,t)}}function dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3iv(this.addr,t),Ne(e,t)}}function pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4iv(this.addr,t),Ne(e,t)}}function mg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2uiv(this.addr,t),Ne(e,t)}}function xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3uiv(this.addr,t),Ne(e,t)}}function _g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4uiv(this.addr,t),Ne(e,t)}}function yg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(bf.compareFunction=Wl,r=bf):r=kf,e.setTexture2D(t||r,s)}function vg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Hf,s)}function Mg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Gf,s)}function bg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Vf,s)}function Sg(i){switch(i){case 5126:return sg;case 35664:return rg;case 35665:return og;case 35666:return ag;case 35674:return cg;case 35675:return lg;case 35676:return hg;case 5124:case 35670:return ug;case 35667:case 35671:return fg;case 35668:case 35672:return dg;case 35669:case 35673:return pg;case 5125:return mg;case 36294:return gg;case 36295:return xg;case 36296:return _g;case 35678:case 36198:case 36298:case 36306:case 35682:return yg;case 35679:case 36299:case 36307:return vg;case 35680:case 36300:case 36308:case 36293:return Mg;case 36289:case 36303:case 36311:case 36292:return bg}}function Tg(i,t){i.uniform1fv(this.addr,t)}function wg(i,t){let e=cr(t,this.size,2);i.uniform2fv(this.addr,e)}function Eg(i,t){let e=cr(t,this.size,3);i.uniform3fv(this.addr,e)}function Ag(i,t){let e=cr(t,this.size,4);i.uniform4fv(this.addr,e)}function Cg(i,t){let e=cr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Rg(i,t){let e=cr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ig(i,t){let e=cr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Pg(i,t){i.uniform1iv(this.addr,t)}function Lg(i,t){i.uniform2iv(this.addr,t)}function Dg(i,t){i.uniform3iv(this.addr,t)}function Ug(i,t){i.uniform4iv(this.addr,t)}function Ng(i,t){i.uniform1uiv(this.addr,t)}function Fg(i,t){i.uniform2uiv(this.addr,t)}function Bg(i,t){i.uniform3uiv(this.addr,t)}function Og(i,t){i.uniform4uiv(this.addr,t)}function zg(i,t,e){let n=this.cache,s=t.length,r=Ec(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||kf,r[o])}function kg(i,t,e){let n=this.cache,s=t.length,r=Ec(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Hf,r[o])}function Vg(i,t,e){let n=this.cache,s=t.length,r=Ec(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Gf,r[o])}function Hg(i,t,e){let n=this.cache,s=t.length,r=Ec(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Vf,r[o])}function Gg(i){switch(i){case 5126:return Tg;case 35664:return wg;case 35665:return Eg;case 35666:return Ag;case 35674:return Cg;case 35675:return Rg;case 35676:return Ig;case 5124:case 35670:return Pg;case 35667:case 35671:return Lg;case 35668:case 35672:return Dg;case 35669:case 35673:return Ug;case 5125:return Ng;case 36294:return Fg;case 36295:return Bg;case 36296:return Og;case 35678:case 36198:case 36298:case 36306:case 35682:return zg;case 35679:case 36299:case 36307:return kg;case 35680:case 36300:case 36308:case 36293:return Vg;case 36289:case 36303:case 36311:case 36292:return Hg}}var rh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Sg(e.type)}},oh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Gg(e.type)}},ah=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},sh=/(\w+)(\])?(\[|\.)?/g;function Cf(i,t){i.seq.push(t),i.map[t.id]=t}function Wg(i,t,e){let n=i.name,s=n.length;for(sh.lastIndex=0;;){let r=sh.exec(n),o=sh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Cf(e,c===void 0?new rh(a,i,t):new oh(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new ah(a),Cf(e,f)),e=f}}}var or=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Wg(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Rf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Xg=37297,qg=0;function Yg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var If=new Yt;function Zg(i){re._getMatrix(If,re.workingColorSpace,i);let t=`mat3( ${If.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(i)){case Dr:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Pf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Yg(i.getShaderSource(t),a)}else return r}function Jg(i,t){let e=Zg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function $g(i,t){let e;switch(t){case ku:e="Linear";break;case Vu:e="Reinhard";break;case Hu:e="Cineon";break;case Gu:e="ACESFilmic";break;case Xu:e="AgX";break;case qu:e="Neutral";break;case Wu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Tc=new j;function Kg(){re.getLuminanceCoefficients(Tc);let i=Tc.x.toFixed(4),t=Tc.y.toFixed(4),e=Tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(po).join(`
`)}function Qg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function tx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function po(i){return i!==""}function Lf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Df(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ex=/^[ \t]*#include +<([\w\d./]+)>/gm;function ch(i){return i.replace(ex,ix)}var nx=new Map;function ix(i,t){let e=jt[t];if(e===void 0){let n=nx.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ch(e)}var sx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uf(i){return i.replace(sx,rx)}function rx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function ox(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Dl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ra?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===jn&&(t="SHADOWMAP_TYPE_VSM"),t}function ax(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case os:case as:t="ENVMAP_TYPE_CUBE";break;case oo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function cx(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===as&&(t="ENVMAP_MODE_REFRACTION"),t}function lx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ba:t="ENVMAP_BLENDING_MULTIPLY";break;case Ou:t="ENVMAP_BLENDING_MIX";break;case zu:t="ENVMAP_BLENDING_ADD";break}return t}function hx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ux(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=ox(e),c=ax(e),u=cx(e),f=lx(e),d=hx(e),h=jg(e),m=Qg(r),x=s.createProgram(),g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(po).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(po).join(`
`),p.length>0&&(p+=`
`)):(g=[Nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(po).join(`
`),p=[Nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?jt.tonemapping_pars_fragment:"",e.toneMapping!==pi?$g("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Jg("linearToOutputTexel",e.outputColorSpace),Kg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(po).join(`
`)),o=ch(o),o=Lf(o,e),o=Df(o,e),a=ch(a),a=Lf(a,e),a=Df(a,e),o=Uf(o),a=Uf(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Xl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=y+g+o,_=y+p+a,R=Rf(s,s.VERTEX_SHADER,w),M=Rf(s,s.FRAGMENT_SHADER,_);s.attachShader(x,R),s.attachShader(x,M),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(P){if(i.debug.checkShaderErrors){let q=s.getProgramInfoLog(x)||"",Y=s.getShaderInfoLog(R)||"",tt=s.getShaderInfoLog(M)||"",et=q.trim(),L=Y.trim(),W=tt.trim(),S=!0,N=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(S=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,R,M);else{let J=Pf(s,R,"vertex"),G=Pf(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+et+`
`+J+`
`+G)}else et!==""?console.warn("THREE.WebGLProgram: Program Info Log:",et):(L===""||W==="")&&(N=!1);N&&(P.diagnostics={runnable:S,programLog:et,vertexShader:{log:L,prefix:g},fragmentShader:{log:W,prefix:p}})}s.deleteShader(R),s.deleteShader(M),U=new or(s,x),T=tx(s,x)}let U;this.getUniforms=function(){return U===void 0&&C(this),U};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,Xg)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=M,this}var fx=0,lh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new hh(t),e.set(t,n)),n}},hh=class{constructor(t){this.id=fx++,this.code=t,this.usedTimes=0}};function dx(i,t,e,n,s,r,o){let a=new Hs,l=new lh,c=new Set,u=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,h=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return c.add(T),T===0?"uv":`uv${T}`}function g(T,v,P,q,Y){let tt=q.fog,et=Y.geometry,L=T.isMeshStandardMaterial?q.environment:null,W=(T.isMeshStandardMaterial?e:t).get(T.envMap||L),S=W&&W.mapping===oo?W.image.height:null,N=m[T.type];T.precision!==null&&(h=s.getMaxPrecision(T.precision),h!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",h,"instead."));let J=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,G=J!==void 0?J.length:0,ft=0;et.morphAttributes.position!==void 0&&(ft=1),et.morphAttributes.normal!==void 0&&(ft=2),et.morphAttributes.color!==void 0&&(ft=3);let St,mt,O,D;if(N){let te=ti[N];St=te.vertexShader,mt=te.fragmentShader}else St=T.vertexShader,mt=T.fragmentShader,l.update(T),O=l.getVertexShaderID(T),D=l.getFragmentShaderID(T);let I=i.getRenderTarget(),V=i.state.buffers.depth.getReversed(),$=Y.isInstancedMesh===!0,st=Y.isBatchedMesh===!0,_t=!!T.map,vt=!!T.matcap,B=!!W,K=!!T.aoMap,Q=!!T.lightMap,it=!!T.bumpMap,ut=!!T.normalMap,dt=!!T.displacementMap,ct=!!T.emissiveMap,at=!!T.metalnessMap,ht=!!T.roughnessMap,pt=T.anisotropy>0,A=T.clearcoat>0,b=T.dispersion>0,F=T.iridescence>0,rt=T.sheen>0,k=T.transmission>0,E=pt&&!!T.anisotropyMap,H=A&&!!T.clearcoatMap,Z=A&&!!T.clearcoatNormalMap,X=A&&!!T.clearcoatRoughnessMap,lt=F&&!!T.iridescenceMap,nt=F&&!!T.iridescenceThicknessMap,Mt=rt&&!!T.sheenColorMap,Et=rt&&!!T.sheenRoughnessMap,bt=!!T.specularMap,yt=!!T.specularColorMap,Pt=!!T.specularIntensityMap,ot=k&&!!T.transmissionMap,At=k&&!!T.thicknessMap,It=!!T.gradientMap,Ut=!!T.alphaMap,Rt=T.alphaTest>0,Ct=!!T.alphaHash,Ot=!!T.extensions,Wt=pi;T.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Wt=i.toneMapping);let ce={shaderID:N,shaderType:T.type,shaderName:T.name,vertexShader:St,fragmentShader:mt,defines:T.defines,customVertexShaderID:O,customFragmentShaderID:D,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:h,batching:st,batchingColor:st&&Y._colorsTexture!==null,instancing:$,instancingColor:$&&Y.instanceColor!==null,instancingMorph:$&&Y.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:I===null?i.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:qi,alphaToCoverage:!!T.alphaToCoverage,map:_t,matcap:vt,envMap:B,envMapMode:B&&W.mapping,envMapCubeUVHeight:S,aoMap:K,lightMap:Q,bumpMap:it,normalMap:ut,displacementMap:d&&dt,emissiveMap:ct,normalMapObjectSpace:ut&&T.normalMapType===Ku,normalMapTangentSpace:ut&&T.normalMapType===fo,metalnessMap:at,roughnessMap:ht,anisotropy:pt,anisotropyMap:E,clearcoat:A,clearcoatMap:H,clearcoatNormalMap:Z,clearcoatRoughnessMap:X,dispersion:b,iridescence:F,iridescenceMap:lt,iridescenceThicknessMap:nt,sheen:rt,sheenColorMap:Mt,sheenRoughnessMap:Et,specularMap:bt,specularColorMap:yt,specularIntensityMap:Pt,transmission:k,transmissionMap:ot,thicknessMap:At,gradientMap:It,opaque:T.transparent===!1&&T.blending===Wi&&T.alphaToCoverage===!1,alphaMap:Ut,alphaTest:Rt,alphaHash:Ct,combine:T.combine,mapUv:_t&&x(T.map.channel),aoMapUv:K&&x(T.aoMap.channel),lightMapUv:Q&&x(T.lightMap.channel),bumpMapUv:it&&x(T.bumpMap.channel),normalMapUv:ut&&x(T.normalMap.channel),displacementMapUv:dt&&x(T.displacementMap.channel),emissiveMapUv:ct&&x(T.emissiveMap.channel),metalnessMapUv:at&&x(T.metalnessMap.channel),roughnessMapUv:ht&&x(T.roughnessMap.channel),anisotropyMapUv:E&&x(T.anisotropyMap.channel),clearcoatMapUv:H&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:Z&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:lt&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:Et&&x(T.sheenRoughnessMap.channel),specularMapUv:bt&&x(T.specularMap.channel),specularColorMapUv:yt&&x(T.specularColorMap.channel),specularIntensityMapUv:Pt&&x(T.specularIntensityMap.channel),transmissionMapUv:ot&&x(T.transmissionMap.channel),thicknessMapUv:At&&x(T.thicknessMap.channel),alphaMapUv:Ut&&x(T.alphaMap.channel),vertexTangents:!!et.attributes.tangent&&(ut||pt),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!et.attributes.uv&&(_t||Ut),fog:!!tt,useFog:T.fog===!0,fogExp2:!!tt&&tt.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:V,skinning:Y.isSkinnedMesh===!0,morphTargets:et.morphAttributes.position!==void 0,morphNormals:et.morphAttributes.normal!==void 0,morphColors:et.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:ft,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Wt,decodeVideoTexture:_t&&T.map.isVideoTexture===!0&&re.getTransfer(T.map.colorSpace)===he,decodeVideoTextureEmissive:ct&&T.emissiveMap.isVideoTexture===!0&&re.getTransfer(T.emissiveMap.colorSpace)===he,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===ue,flipSided:T.side===Ge,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ot&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&T.extensions.multiDraw===!0||st)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return ce.vertexUv1s=c.has(1),ce.vertexUv2s=c.has(2),ce.vertexUv3s=c.has(3),c.clear(),ce}function p(T){let v=[];if(T.shaderID?v.push(T.shaderID):(v.push(T.customVertexShaderID),v.push(T.customFragmentShaderID)),T.defines!==void 0)for(let P in T.defines)v.push(P),v.push(T.defines[P]);return T.isRawShaderMaterial===!1&&(y(v,T),w(v,T),v.push(i.outputColorSpace)),v.push(T.customProgramCacheKey),v.join()}function y(T,v){T.push(v.precision),T.push(v.outputColorSpace),T.push(v.envMapMode),T.push(v.envMapCubeUVHeight),T.push(v.mapUv),T.push(v.alphaMapUv),T.push(v.lightMapUv),T.push(v.aoMapUv),T.push(v.bumpMapUv),T.push(v.normalMapUv),T.push(v.displacementMapUv),T.push(v.emissiveMapUv),T.push(v.metalnessMapUv),T.push(v.roughnessMapUv),T.push(v.anisotropyMapUv),T.push(v.clearcoatMapUv),T.push(v.clearcoatNormalMapUv),T.push(v.clearcoatRoughnessMapUv),T.push(v.iridescenceMapUv),T.push(v.iridescenceThicknessMapUv),T.push(v.sheenColorMapUv),T.push(v.sheenRoughnessMapUv),T.push(v.specularMapUv),T.push(v.specularColorMapUv),T.push(v.specularIntensityMapUv),T.push(v.transmissionMapUv),T.push(v.thicknessMapUv),T.push(v.combine),T.push(v.fogExp2),T.push(v.sizeAttenuation),T.push(v.morphTargetsCount),T.push(v.morphAttributeCount),T.push(v.numDirLights),T.push(v.numPointLights),T.push(v.numSpotLights),T.push(v.numSpotLightMaps),T.push(v.numHemiLights),T.push(v.numRectAreaLights),T.push(v.numDirLightShadows),T.push(v.numPointLightShadows),T.push(v.numSpotLightShadows),T.push(v.numSpotLightShadowsWithMaps),T.push(v.numLightProbes),T.push(v.shadowMapType),T.push(v.toneMapping),T.push(v.numClippingPlanes),T.push(v.numClipIntersection),T.push(v.depthPacking)}function w(T,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),T.push(a.mask)}function _(T){let v=m[T.type],P;if(v){let q=ti[v];P=lf.clone(q.uniforms)}else P=T.uniforms;return P}function R(T,v){let P;for(let q=0,Y=u.length;q<Y;q++){let tt=u[q];if(tt.cacheKey===v){P=tt,++P.usedTimes;break}}return P===void 0&&(P=new ux(i,v,T,r),u.push(P)),P}function M(T){if(--T.usedTimes===0){let v=u.indexOf(T);u[v]=u[u.length-1],u.pop(),T.destroy()}}function C(T){l.remove(T)}function U(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:R,releaseProgram:M,releaseShaderCache:C,programs:u,dispose:U}}function px(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function mx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ff(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,d,h,m,x,g){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:d,material:h,groupOrder:m,renderOrder:f.renderOrder,z:x,group:g},i[t]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=h,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=x,p.group=g),t++,p}function a(f,d,h,m,x,g){let p=o(f,d,h,m,x,g);h.transmission>0?n.push(p):h.transparent===!0?s.push(p):e.push(p)}function l(f,d,h,m,x,g){let p=o(f,d,h,m,x,g);h.transmission>0?n.unshift(p):h.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,d){e.length>1&&e.sort(f||mx),n.length>1&&n.sort(d||Ff),s.length>1&&s.sort(d||Ff)}function u(){for(let f=t,d=i.length;f<d;f++){let h=i[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function gx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Bf,i.set(n,[o])):s>=r.length?(o=new Bf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function xx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new j,color:new kt};break;case"SpotLight":e={position:new j,direction:new j,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new j,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new j,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new j,halfWidth:new j,halfHeight:new j};break}return i[t.id]=e,e}}}function _x(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var yx=0;function vx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Mx(i){let t=new xx,e=_x(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new j);let s=new j,r=new Jt,o=new Jt;function a(c){let u=0,f=0,d=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let h=0,m=0,x=0,g=0,p=0,y=0,w=0,_=0,R=0,M=0,C=0;c.sort(vx);for(let T=0,v=c.length;T<v;T++){let P=c[T],q=P.color,Y=P.intensity,tt=P.distance,et=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=q.r*Y,f+=q.g*Y,d+=q.b*Y;else if(P.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(P.sh.coefficients[L],Y);C++}else if(P.isDirectionalLight){let L=t.get(P);if(L.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,S=e.get(P);S.shadowIntensity=W.intensity,S.shadowBias=W.bias,S.shadowNormalBias=W.normalBias,S.shadowRadius=W.radius,S.shadowMapSize=W.mapSize,n.directionalShadow[h]=S,n.directionalShadowMap[h]=et,n.directionalShadowMatrix[h]=P.shadow.matrix,y++}n.directional[h]=L,h++}else if(P.isSpotLight){let L=t.get(P);L.position.setFromMatrixPosition(P.matrixWorld),L.color.copy(q).multiplyScalar(Y),L.distance=tt,L.coneCos=Math.cos(P.angle),L.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),L.decay=P.decay,n.spot[x]=L;let W=P.shadow;if(P.map&&(n.spotLightMap[R]=P.map,R++,W.updateMatrices(P),P.castShadow&&M++),n.spotLightMatrix[x]=W.matrix,P.castShadow){let S=e.get(P);S.shadowIntensity=W.intensity,S.shadowBias=W.bias,S.shadowNormalBias=W.normalBias,S.shadowRadius=W.radius,S.shadowMapSize=W.mapSize,n.spotShadow[x]=S,n.spotShadowMap[x]=et,_++}x++}else if(P.isRectAreaLight){let L=t.get(P);L.color.copy(q).multiplyScalar(Y),L.halfWidth.set(P.width*.5,0,0),L.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=L,g++}else if(P.isPointLight){let L=t.get(P);if(L.color.copy(P.color).multiplyScalar(P.intensity),L.distance=P.distance,L.decay=P.decay,P.castShadow){let W=P.shadow,S=e.get(P);S.shadowIntensity=W.intensity,S.shadowBias=W.bias,S.shadowNormalBias=W.normalBias,S.shadowRadius=W.radius,S.shadowMapSize=W.mapSize,S.shadowCameraNear=W.camera.near,S.shadowCameraFar=W.camera.far,n.pointShadow[m]=S,n.pointShadowMap[m]=et,n.pointShadowMatrix[m]=P.shadow.matrix,w++}n.point[m]=L,m++}else if(P.isHemisphereLight){let L=t.get(P);L.skyColor.copy(P.color).multiplyScalar(Y),L.groundColor.copy(P.groundColor).multiplyScalar(Y),n.hemi[p]=L,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let U=n.hash;(U.directionalLength!==h||U.pointLength!==m||U.spotLength!==x||U.rectAreaLength!==g||U.hemiLength!==p||U.numDirectionalShadows!==y||U.numPointShadows!==w||U.numSpotShadows!==_||U.numSpotMaps!==R||U.numLightProbes!==C)&&(n.directional.length=h,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=_+R-M,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=C,U.directionalLength=h,U.pointLength=m,U.spotLength=x,U.rectAreaLength=g,U.hemiLength=p,U.numDirectionalShadows=y,U.numPointShadows=w,U.numSpotShadows=_,U.numSpotMaps=R,U.numLightProbes=C,n.version=yx++)}function l(c,u){let f=0,d=0,h=0,m=0,x=0,g=u.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let w=c[p];if(w.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),f++}else if(w.isSpotLight){let _=n.spot[h];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),h++}else if(w.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(w.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(w.width*.5,0,0),_.halfHeight.set(0,w.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(w.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(g),d++}else if(w.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(w.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function Of(i){let t=new Mx(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function bx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Of(i),t.set(s,[a])):r>=o.length?(a=new Of(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Sx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tx=`uniform sampler2D shadow_pass;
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
}`;function wx(i,t,e){let n=new Zs,s=new Lt,r=new Lt,o=new se,a=new ga({depthPacking:$u}),l=new xa,c={},u=e.maxTextureSize,f={[hi]:Ge,[Ge]:hi,[ue]:ue},d=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:Sx,fragmentShader:Tx}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let m=new $t;m.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Zt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dl;let p=this.type;this.render=function(M,C,U){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;let T=i.getRenderTarget(),v=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),q=i.state;q.setBlending(di),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let Y=p!==jn&&this.type===jn,tt=p===jn&&this.type!==jn;for(let et=0,L=M.length;et<L;et++){let W=M[et],S=W.shadow;if(S===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(S.autoUpdate===!1&&S.needsUpdate===!1)continue;s.copy(S.mapSize);let N=S.getFrameExtents();if(s.multiply(N),r.copy(S.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/N.x),s.x=r.x*N.x,S.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/N.y),s.y=r.y*N.y,S.mapSize.y=r.y)),S.map===null||Y===!0||tt===!0){let G=this.type!==jn?{minFilter:un,magFilter:un}:{};S.map!==null&&S.map.dispose(),S.map=new $n(s.x,s.y,G),S.map.texture.name=W.name+".shadowMap",S.camera.updateProjectionMatrix()}i.setRenderTarget(S.map),i.clear();let J=S.getViewportCount();for(let G=0;G<J;G++){let ft=S.getViewport(G);o.set(r.x*ft.x,r.y*ft.y,r.x*ft.z,r.y*ft.w),q.viewport(o),S.updateMatrices(W,G),n=S.getFrustum(),_(C,U,S.camera,W,this.type)}S.isPointLightShadow!==!0&&this.type===jn&&y(S,U),S.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(T,v,P)};function y(M,C){let U=t.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,h.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new $n(s.x,s.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(C,null,U,d,x,null),h.uniforms.shadow_pass.value=M.mapPass.texture,h.uniforms.resolution.value=M.mapSize,h.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(C,null,U,h,x,null)}function w(M,C,U,T){let v=null,P=U.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)v=P;else if(v=U.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let q=v.uuid,Y=C.uuid,tt=c[q];tt===void 0&&(tt={},c[q]=tt);let et=tt[Y];et===void 0&&(et=v.clone(),tt[Y]=et,C.addEventListener("dispose",R)),v=et}if(v.visible=C.visible,v.wireframe=C.wireframe,T===jn?v.side=C.shadowSide!==null?C.shadowSide:C.side:v.side=C.shadowSide!==null?C.shadowSide:f[C.side],v.alphaMap=C.alphaMap,v.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,v.map=C.map,v.clipShadows=C.clipShadows,v.clippingPlanes=C.clippingPlanes,v.clipIntersection=C.clipIntersection,v.displacementMap=C.displacementMap,v.displacementScale=C.displacementScale,v.displacementBias=C.displacementBias,v.wireframeLinewidth=C.wireframeLinewidth,v.linewidth=C.linewidth,U.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let q=i.properties.get(v);q.light=U}return v}function _(M,C,U,T,v){if(M.visible===!1)return;if(M.layers.test(C.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&v===jn)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,M.matrixWorld);let Y=t.update(M),tt=M.material;if(Array.isArray(tt)){let et=Y.groups;for(let L=0,W=et.length;L<W;L++){let S=et[L],N=tt[S.materialIndex];if(N&&N.visible){let J=w(M,N,T,v);M.onBeforeShadow(i,M,C,U,Y,J,S),i.renderBufferDirect(U,null,Y,J,M,S),M.onAfterShadow(i,M,C,U,Y,J,S)}}}else if(tt.visible){let et=w(M,tt,T,v);M.onBeforeShadow(i,M,C,U,Y,et,null),i.renderBufferDirect(U,null,Y,et,M,null),M.onAfterShadow(i,M,C,U,Y,et,null)}}let q=M.children;for(let Y=0,tt=q.length;Y<tt;Y++)_(q[Y],C,U,T,v)}function R(M){M.target.removeEventListener("dispose",R);for(let U in c){let T=c[U],v=M.target.uuid;v in T&&(T[v].dispose(),delete T[v])}}}var Ex={[Ia]:Pa,[La]:Na,[Da]:Fa,[Xi]:Ua,[Pa]:Ia,[Na]:La,[Fa]:Da,[Ua]:Xi};function Ax(i,t){function e(){let ot=!1,At=new se,It=null,Ut=new se(0,0,0,0);return{setMask:function(Rt){It!==Rt&&!ot&&(i.colorMask(Rt,Rt,Rt,Rt),It=Rt)},setLocked:function(Rt){ot=Rt},setClear:function(Rt,Ct,Ot,Wt,ce){ce===!0&&(Rt*=Wt,Ct*=Wt,Ot*=Wt),At.set(Rt,Ct,Ot,Wt),Ut.equals(At)===!1&&(i.clearColor(Rt,Ct,Ot,Wt),Ut.copy(At))},reset:function(){ot=!1,It=null,Ut.set(-1,0,0,0)}}}function n(){let ot=!1,At=!1,It=null,Ut=null,Rt=null;return{setReversed:function(Ct){if(At!==Ct){let Ot=t.get("EXT_clip_control");Ct?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),At=Ct;let Wt=Rt;Rt=null,this.setClear(Wt)}},getReversed:function(){return At},setTest:function(Ct){Ct?I(i.DEPTH_TEST):V(i.DEPTH_TEST)},setMask:function(Ct){It!==Ct&&!ot&&(i.depthMask(Ct),It=Ct)},setFunc:function(Ct){if(At&&(Ct=Ex[Ct]),Ut!==Ct){switch(Ct){case Ia:i.depthFunc(i.NEVER);break;case Pa:i.depthFunc(i.ALWAYS);break;case La:i.depthFunc(i.LESS);break;case Xi:i.depthFunc(i.LEQUAL);break;case Da:i.depthFunc(i.EQUAL);break;case Ua:i.depthFunc(i.GEQUAL);break;case Na:i.depthFunc(i.GREATER);break;case Fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ut=Ct}},setLocked:function(Ct){ot=Ct},setClear:function(Ct){Rt!==Ct&&(At&&(Ct=1-Ct),i.clearDepth(Ct),Rt=Ct)},reset:function(){ot=!1,It=null,Ut=null,Rt=null,At=!1}}}function s(){let ot=!1,At=null,It=null,Ut=null,Rt=null,Ct=null,Ot=null,Wt=null,ce=null;return{setTest:function(te){ot||(te?I(i.STENCIL_TEST):V(i.STENCIL_TEST))},setMask:function(te){At!==te&&!ot&&(i.stencilMask(te),At=te)},setFunc:function(te,Ye,ke){(It!==te||Ut!==Ye||Rt!==ke)&&(i.stencilFunc(te,Ye,ke),It=te,Ut=Ye,Rt=ke)},setOp:function(te,Ye,ke){(Ct!==te||Ot!==Ye||Wt!==ke)&&(i.stencilOp(te,Ye,ke),Ct=te,Ot=Ye,Wt=ke)},setLocked:function(te){ot=te},setClear:function(te){ce!==te&&(i.clearStencil(te),ce=te)},reset:function(){ot=!1,At=null,It=null,Ut=null,Rt=null,Ct=null,Ot=null,Wt=null,ce=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},f={},d=new WeakMap,h=[],m=null,x=!1,g=null,p=null,y=null,w=null,_=null,R=null,M=null,C=new kt(0,0,0),U=0,T=!1,v=null,P=null,q=null,Y=null,tt=null,et=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,W=0,S=i.getParameter(i.VERSION);S.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(S)[1]),L=W>=1):S.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(S)[1]),L=W>=2);let N=null,J={},G=i.getParameter(i.SCISSOR_BOX),ft=i.getParameter(i.VIEWPORT),St=new se().fromArray(G),mt=new se().fromArray(ft);function O(ot,At,It,Ut){let Rt=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(ot,Ct),i.texParameteri(ot,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(ot,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<It;Ot++)ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,Ut,0,i.RGBA,i.UNSIGNED_BYTE,Rt):i.texImage2D(At+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Rt);return Ct}let D={};D[i.TEXTURE_2D]=O(i.TEXTURE_2D,i.TEXTURE_2D,1),D[i.TEXTURE_CUBE_MAP]=O(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),D[i.TEXTURE_2D_ARRAY]=O(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),D[i.TEXTURE_3D]=O(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),I(i.DEPTH_TEST),o.setFunc(Xi),it(!1),ut(Ll),I(i.CULL_FACE),K(di);function I(ot){u[ot]!==!0&&(i.enable(ot),u[ot]=!0)}function V(ot){u[ot]!==!1&&(i.disable(ot),u[ot]=!1)}function $(ot,At){return f[ot]!==At?(i.bindFramebuffer(ot,At),f[ot]=At,ot===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=At),ot===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=At),!0):!1}function st(ot,At){let It=h,Ut=!1;if(ot){It=d.get(At),It===void 0&&(It=[],d.set(At,It));let Rt=ot.textures;if(It.length!==Rt.length||It[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,Ot=Rt.length;Ct<Ot;Ct++)It[Ct]=i.COLOR_ATTACHMENT0+Ct;It.length=Rt.length,Ut=!0}}else It[0]!==i.BACK&&(It[0]=i.BACK,Ut=!0);Ut&&i.drawBuffers(It)}function _t(ot){return m!==ot?(i.useProgram(ot),m=ot,!0):!1}let vt={[Ai]:i.FUNC_ADD,[Mu]:i.FUNC_SUBTRACT,[bu]:i.FUNC_REVERSE_SUBTRACT};vt[Su]=i.MIN,vt[Tu]=i.MAX;let B={[wu]:i.ZERO,[Eu]:i.ONE,[Au]:i.SRC_COLOR,[ta]:i.SRC_ALPHA,[Du]:i.SRC_ALPHA_SATURATE,[Pu]:i.DST_COLOR,[Ru]:i.DST_ALPHA,[Cu]:i.ONE_MINUS_SRC_COLOR,[ea]:i.ONE_MINUS_SRC_ALPHA,[Lu]:i.ONE_MINUS_DST_COLOR,[Iu]:i.ONE_MINUS_DST_ALPHA,[Uu]:i.CONSTANT_COLOR,[Nu]:i.ONE_MINUS_CONSTANT_COLOR,[Fu]:i.CONSTANT_ALPHA,[Bu]:i.ONE_MINUS_CONSTANT_ALPHA};function K(ot,At,It,Ut,Rt,Ct,Ot,Wt,ce,te){if(ot===di){x===!0&&(V(i.BLEND),x=!1);return}if(x===!1&&(I(i.BLEND),x=!0),ot!==vu){if(ot!==g||te!==T){if((p!==Ai||_!==Ai)&&(i.blendEquation(i.FUNC_ADD),p=Ai,_=Ai),te)switch(ot){case Wi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rs:i.blendFunc(i.ONE,i.ONE);break;case Ul:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",ot);break}else switch(ot){case Wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ul:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",ot);break}y=null,w=null,R=null,M=null,C.set(0,0,0),U=0,g=ot,T=te}return}Rt=Rt||At,Ct=Ct||It,Ot=Ot||Ut,(At!==p||Rt!==_)&&(i.blendEquationSeparate(vt[At],vt[Rt]),p=At,_=Rt),(It!==y||Ut!==w||Ct!==R||Ot!==M)&&(i.blendFuncSeparate(B[It],B[Ut],B[Ct],B[Ot]),y=It,w=Ut,R=Ct,M=Ot),(Wt.equals(C)===!1||ce!==U)&&(i.blendColor(Wt.r,Wt.g,Wt.b,ce),C.copy(Wt),U=ce),g=ot,T=!1}function Q(ot,At){ot.side===ue?V(i.CULL_FACE):I(i.CULL_FACE);let It=ot.side===Ge;At&&(It=!It),it(It),ot.blending===Wi&&ot.transparent===!1?K(di):K(ot.blending,ot.blendEquation,ot.blendSrc,ot.blendDst,ot.blendEquationAlpha,ot.blendSrcAlpha,ot.blendDstAlpha,ot.blendColor,ot.blendAlpha,ot.premultipliedAlpha),o.setFunc(ot.depthFunc),o.setTest(ot.depthTest),o.setMask(ot.depthWrite),r.setMask(ot.colorWrite);let Ut=ot.stencilWrite;a.setTest(Ut),Ut&&(a.setMask(ot.stencilWriteMask),a.setFunc(ot.stencilFunc,ot.stencilRef,ot.stencilFuncMask),a.setOp(ot.stencilFail,ot.stencilZFail,ot.stencilZPass)),ct(ot.polygonOffset,ot.polygonOffsetFactor,ot.polygonOffsetUnits),ot.alphaToCoverage===!0?I(i.SAMPLE_ALPHA_TO_COVERAGE):V(i.SAMPLE_ALPHA_TO_COVERAGE)}function it(ot){v!==ot&&(ot?i.frontFace(i.CW):i.frontFace(i.CCW),v=ot)}function ut(ot){ot!==_u?(I(i.CULL_FACE),ot!==P&&(ot===Ll?i.cullFace(i.BACK):ot===yu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):V(i.CULL_FACE),P=ot}function dt(ot){ot!==q&&(L&&i.lineWidth(ot),q=ot)}function ct(ot,At,It){ot?(I(i.POLYGON_OFFSET_FILL),(Y!==At||tt!==It)&&(i.polygonOffset(At,It),Y=At,tt=It)):V(i.POLYGON_OFFSET_FILL)}function at(ot){ot?I(i.SCISSOR_TEST):V(i.SCISSOR_TEST)}function ht(ot){ot===void 0&&(ot=i.TEXTURE0+et-1),N!==ot&&(i.activeTexture(ot),N=ot)}function pt(ot,At,It){It===void 0&&(N===null?It=i.TEXTURE0+et-1:It=N);let Ut=J[It];Ut===void 0&&(Ut={type:void 0,texture:void 0},J[It]=Ut),(Ut.type!==ot||Ut.texture!==At)&&(N!==It&&(i.activeTexture(It),N=It),i.bindTexture(ot,At||D[ot]),Ut.type=ot,Ut.texture=At)}function A(){let ot=J[N];ot!==void 0&&ot.type!==void 0&&(i.bindTexture(ot.type,null),ot.type=void 0,ot.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function F(){try{i.compressedTexImage3D(...arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function rt(){try{i.texSubImage2D(...arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function k(){try{i.texSubImage3D(...arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function E(){try{i.compressedTexSubImage2D(...arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function H(){try{i.compressedTexSubImage3D(...arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function Z(){try{i.texStorage2D(...arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function X(){try{i.texStorage3D(...arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function lt(){try{i.texImage2D(...arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function nt(){try{i.texImage3D(...arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function Mt(ot){St.equals(ot)===!1&&(i.scissor(ot.x,ot.y,ot.z,ot.w),St.copy(ot))}function Et(ot){mt.equals(ot)===!1&&(i.viewport(ot.x,ot.y,ot.z,ot.w),mt.copy(ot))}function bt(ot,At){let It=c.get(At);It===void 0&&(It=new WeakMap,c.set(At,It));let Ut=It.get(ot);Ut===void 0&&(Ut=i.getUniformBlockIndex(At,ot.name),It.set(ot,Ut))}function yt(ot,At){let Ut=c.get(At).get(ot);l.get(At)!==Ut&&(i.uniformBlockBinding(At,Ut,ot.__bindingPointIndex),l.set(At,Ut))}function Pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},N=null,J={},f={},d=new WeakMap,h=[],m=null,x=!1,g=null,p=null,y=null,w=null,_=null,R=null,M=null,C=new kt(0,0,0),U=0,T=!1,v=null,P=null,q=null,Y=null,tt=null,St.set(0,0,i.canvas.width,i.canvas.height),mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:I,disable:V,bindFramebuffer:$,drawBuffers:st,useProgram:_t,setBlending:K,setMaterial:Q,setFlipSided:it,setCullFace:ut,setLineWidth:dt,setPolygonOffset:ct,setScissorTest:at,activeTexture:ht,bindTexture:pt,unbindTexture:A,compressedTexImage2D:b,compressedTexImage3D:F,texImage2D:lt,texImage3D:nt,updateUBOMapping:bt,uniformBlockBinding:yt,texStorage2D:Z,texStorage3D:X,texSubImage2D:rt,texSubImage3D:k,compressedTexSubImage2D:E,compressedTexSubImage3D:H,scissor:Mt,viewport:Et,reset:Pt}}function Cx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Lt,u=new WeakMap,f,d=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,b){return h?new OffscreenCanvas(A,b):Nr("canvas")}function x(A,b,F){let rt=1,k=pt(A);if((k.width>F||k.height>F)&&(rt=F/Math.max(k.width,k.height)),rt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let E=Math.floor(rt*k.width),H=Math.floor(rt*k.height);f===void 0&&(f=m(E,H));let Z=b?m(E,H):f;return Z.width=E,Z.height=H,Z.getContext("2d").drawImage(A,0,0,E,H),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+E+"x"+H+")."),Z}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+")."),A;return A}function g(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(A,b,F,rt,k=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let E=b;if(b===i.RED&&(F===i.FLOAT&&(E=i.R32F),F===i.HALF_FLOAT&&(E=i.R16F),F===i.UNSIGNED_BYTE&&(E=i.R8)),b===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(E=i.R8UI),F===i.UNSIGNED_SHORT&&(E=i.R16UI),F===i.UNSIGNED_INT&&(E=i.R32UI),F===i.BYTE&&(E=i.R8I),F===i.SHORT&&(E=i.R16I),F===i.INT&&(E=i.R32I)),b===i.RG&&(F===i.FLOAT&&(E=i.RG32F),F===i.HALF_FLOAT&&(E=i.RG16F),F===i.UNSIGNED_BYTE&&(E=i.RG8)),b===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(E=i.RG8UI),F===i.UNSIGNED_SHORT&&(E=i.RG16UI),F===i.UNSIGNED_INT&&(E=i.RG32UI),F===i.BYTE&&(E=i.RG8I),F===i.SHORT&&(E=i.RG16I),F===i.INT&&(E=i.RG32I)),b===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(E=i.RGB8UI),F===i.UNSIGNED_SHORT&&(E=i.RGB16UI),F===i.UNSIGNED_INT&&(E=i.RGB32UI),F===i.BYTE&&(E=i.RGB8I),F===i.SHORT&&(E=i.RGB16I),F===i.INT&&(E=i.RGB32I)),b===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(E=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(E=i.RGBA16UI),F===i.UNSIGNED_INT&&(E=i.RGBA32UI),F===i.BYTE&&(E=i.RGBA8I),F===i.SHORT&&(E=i.RGBA16I),F===i.INT&&(E=i.RGBA32I)),b===i.RGB&&(F===i.UNSIGNED_INT_5_9_9_9_REV&&(E=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(E=i.R11F_G11F_B10F)),b===i.RGBA){let H=k?Dr:re.getTransfer(rt);F===i.FLOAT&&(E=i.RGBA32F),F===i.HALF_FLOAT&&(E=i.RGBA16F),F===i.UNSIGNED_BYTE&&(E=H===he?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(E=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(E=i.RGB5_A1)}return(E===i.R16F||E===i.R32F||E===i.RG16F||E===i.RG32F||E===i.RGBA16F||E===i.RGBA32F)&&t.get("EXT_color_buffer_float"),E}function _(A,b){let F;return A?b===null||b===Li||b===nr?F=i.DEPTH24_STENCIL8:b===Nn?F=i.DEPTH32F_STENCIL8:b===tr&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Li||b===nr?F=i.DEPTH_COMPONENT24:b===Nn?F=i.DEPTH_COMPONENT32F:b===tr&&(F=i.DEPTH_COMPONENT16),F}function R(A,b){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==un&&A.minFilter!==Be?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function M(A){let b=A.target;b.removeEventListener("dispose",M),U(b),b.isVideoTexture&&u.delete(b)}function C(A){let b=A.target;b.removeEventListener("dispose",C),v(b)}function U(A){let b=n.get(A);if(b.__webglInit===void 0)return;let F=A.source,rt=d.get(F);if(rt){let k=rt[b.__cacheKey];k.usedTimes--,k.usedTimes===0&&T(A),Object.keys(rt).length===0&&d.delete(F)}n.remove(A)}function T(A){let b=n.get(A);i.deleteTexture(b.__webglTexture);let F=A.source,rt=d.get(F);delete rt[b.__cacheKey],o.memory.textures--}function v(A){let b=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(b.__webglFramebuffer[rt]))for(let k=0;k<b.__webglFramebuffer[rt].length;k++)i.deleteFramebuffer(b.__webglFramebuffer[rt][k]);else i.deleteFramebuffer(b.__webglFramebuffer[rt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[rt])}else{if(Array.isArray(b.__webglFramebuffer))for(let rt=0;rt<b.__webglFramebuffer.length;rt++)i.deleteFramebuffer(b.__webglFramebuffer[rt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let rt=0;rt<b.__webglColorRenderbuffer.length;rt++)b.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[rt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let F=A.textures;for(let rt=0,k=F.length;rt<k;rt++){let E=n.get(F[rt]);E.__webglTexture&&(i.deleteTexture(E.__webglTexture),o.memory.textures--),n.remove(F[rt])}n.remove(A)}let P=0;function q(){P=0}function Y(){let A=P;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),P+=1,A}function tt(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function et(A,b){let F=n.get(A);if(A.isVideoTexture&&at(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&F.__version!==A.version){let rt=A.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{D(F,A,b);return}}else A.isExternalTexture&&(F.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+b)}function L(A,b){let F=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){D(F,A,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+b)}function W(A,b){let F=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){D(F,A,b);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+b)}function S(A,b){let F=n.get(A);if(A.version>0&&F.__version!==A.version){I(F,A,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+b)}let N={[Ci]:i.REPEAT,[Ei]:i.CLAMP_TO_EDGE,[na]:i.MIRRORED_REPEAT},J={[un]:i.NEAREST,[Zu]:i.NEAREST_MIPMAP_NEAREST,[ao]:i.NEAREST_MIPMAP_LINEAR,[Be]:i.LINEAR,[ka]:i.LINEAR_MIPMAP_NEAREST,[Qn]:i.LINEAR_MIPMAP_LINEAR},G={[ju]:i.NEVER,[rf]:i.ALWAYS,[Qu]:i.LESS,[Wl]:i.LEQUAL,[tf]:i.EQUAL,[sf]:i.GEQUAL,[ef]:i.GREATER,[nf]:i.NOTEQUAL};function ft(A,b){if(b.type===Nn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Be||b.magFilter===ka||b.magFilter===ao||b.magFilter===Qn||b.minFilter===Be||b.minFilter===ka||b.minFilter===ao||b.minFilter===Qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,N[b.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,N[b.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,N[b.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,J[b.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,J[b.minFilter]),b.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,G[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===un||b.minFilter!==ao&&b.minFilter!==Qn||b.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function St(A,b){let F=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",M));let rt=b.source,k=d.get(rt);k===void 0&&(k={},d.set(rt,k));let E=tt(b);if(E!==A.__cacheKey){k[E]===void 0&&(k[E]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,F=!0),k[E].usedTimes++;let H=k[A.__cacheKey];H!==void 0&&(k[A.__cacheKey].usedTimes--,H.usedTimes===0&&T(b)),A.__cacheKey=E,A.__webglTexture=k[E].texture}return F}function mt(A,b,F){return Math.floor(Math.floor(A/F)/b)}function O(A,b,F,rt){let E=A.updateRanges;if(E.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,F,rt,b.data);else{E.sort((nt,Mt)=>nt.start-Mt.start);let H=0;for(let nt=1;nt<E.length;nt++){let Mt=E[H],Et=E[nt],bt=Mt.start+Mt.count,yt=mt(Et.start,b.width,4),Pt=mt(Mt.start,b.width,4);Et.start<=bt+1&&yt===Pt&&mt(Et.start+Et.count-1,b.width,4)===yt?Mt.count=Math.max(Mt.count,Et.start+Et.count-Mt.start):(++H,E[H]=Et)}E.length=H+1;let Z=i.getParameter(i.UNPACK_ROW_LENGTH),X=i.getParameter(i.UNPACK_SKIP_PIXELS),lt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let nt=0,Mt=E.length;nt<Mt;nt++){let Et=E[nt],bt=Math.floor(Et.start/4),yt=Math.ceil(Et.count/4),Pt=bt%b.width,ot=Math.floor(bt/b.width),At=yt,It=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Pt),i.pixelStorei(i.UNPACK_SKIP_ROWS,ot),e.texSubImage2D(i.TEXTURE_2D,0,Pt,ot,At,It,F,rt,b.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Z),i.pixelStorei(i.UNPACK_SKIP_PIXELS,X),i.pixelStorei(i.UNPACK_SKIP_ROWS,lt)}}function D(A,b,F){let rt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(rt=i.TEXTURE_3D);let k=St(A,b),E=b.source;e.bindTexture(rt,A.__webglTexture,i.TEXTURE0+F);let H=n.get(E);if(E.version!==H.__version||k===!0){e.activeTexture(i.TEXTURE0+F);let Z=re.getPrimaries(re.workingColorSpace),X=b.colorSpace===mi?null:re.getPrimaries(b.colorSpace),lt=b.colorSpace===mi||Z===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let nt=x(b.image,!1,s.maxTextureSize);nt=ht(b,nt);let Mt=r.convert(b.format,b.colorSpace),Et=r.convert(b.type),bt=w(b.internalFormat,Mt,Et,b.colorSpace,b.isVideoTexture);ft(rt,b);let yt,Pt=b.mipmaps,ot=b.isVideoTexture!==!0,At=H.__version===void 0||k===!0,It=E.dataReady,Ut=R(b,nt);if(b.isDepthTexture)bt=_(b.format===ir,b.type),At&&(ot?e.texStorage2D(i.TEXTURE_2D,1,bt,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,bt,nt.width,nt.height,0,Mt,Et,null));else if(b.isDataTexture)if(Pt.length>0){ot&&At&&e.texStorage2D(i.TEXTURE_2D,Ut,bt,Pt[0].width,Pt[0].height);for(let Rt=0,Ct=Pt.length;Rt<Ct;Rt++)yt=Pt[Rt],ot?It&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,yt.width,yt.height,Mt,Et,yt.data):e.texImage2D(i.TEXTURE_2D,Rt,bt,yt.width,yt.height,0,Mt,Et,yt.data);b.generateMipmaps=!1}else ot?(At&&e.texStorage2D(i.TEXTURE_2D,Ut,bt,nt.width,nt.height),It&&O(b,nt,Mt,Et)):e.texImage2D(i.TEXTURE_2D,0,bt,nt.width,nt.height,0,Mt,Et,nt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ot&&At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,bt,Pt[0].width,Pt[0].height,nt.depth);for(let Rt=0,Ct=Pt.length;Rt<Ct;Rt++)if(yt=Pt[Rt],b.format!==Sn)if(Mt!==null)if(ot){if(It)if(b.layerUpdates.size>0){let Ot=jl(yt.width,yt.height,b.format,b.type);for(let Wt of b.layerUpdates){let ce=yt.data.subarray(Wt*Ot/yt.data.BYTES_PER_ELEMENT,(Wt+1)*Ot/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,Wt,yt.width,yt.height,1,Mt,ce)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,0,yt.width,yt.height,nt.depth,Mt,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Rt,bt,yt.width,yt.height,nt.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?It&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,0,yt.width,yt.height,nt.depth,Mt,Et,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Rt,bt,yt.width,yt.height,nt.depth,0,Mt,Et,yt.data)}else{ot&&At&&e.texStorage2D(i.TEXTURE_2D,Ut,bt,Pt[0].width,Pt[0].height);for(let Rt=0,Ct=Pt.length;Rt<Ct;Rt++)yt=Pt[Rt],b.format!==Sn?Mt!==null?ot?It&&e.compressedTexSubImage2D(i.TEXTURE_2D,Rt,0,0,yt.width,yt.height,Mt,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,Rt,bt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?It&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,yt.width,yt.height,Mt,Et,yt.data):e.texImage2D(i.TEXTURE_2D,Rt,bt,yt.width,yt.height,0,Mt,Et,yt.data)}else if(b.isDataArrayTexture)if(ot){if(At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,bt,nt.width,nt.height,nt.depth),It)if(b.layerUpdates.size>0){let Rt=jl(nt.width,nt.height,b.format,b.type);for(let Ct of b.layerUpdates){let Ot=nt.data.subarray(Ct*Rt/nt.data.BYTES_PER_ELEMENT,(Ct+1)*Rt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ct,nt.width,nt.height,1,Mt,Et,Ot)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,Mt,Et,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,bt,nt.width,nt.height,nt.depth,0,Mt,Et,nt.data);else if(b.isData3DTexture)ot?(At&&e.texStorage3D(i.TEXTURE_3D,Ut,bt,nt.width,nt.height,nt.depth),It&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,Mt,Et,nt.data)):e.texImage3D(i.TEXTURE_3D,0,bt,nt.width,nt.height,nt.depth,0,Mt,Et,nt.data);else if(b.isFramebufferTexture){if(At)if(ot)e.texStorage2D(i.TEXTURE_2D,Ut,bt,nt.width,nt.height);else{let Rt=nt.width,Ct=nt.height;for(let Ot=0;Ot<Ut;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,bt,Rt,Ct,0,Mt,Et,null),Rt>>=1,Ct>>=1}}else if(Pt.length>0){if(ot&&At){let Rt=pt(Pt[0]);e.texStorage2D(i.TEXTURE_2D,Ut,bt,Rt.width,Rt.height)}for(let Rt=0,Ct=Pt.length;Rt<Ct;Rt++)yt=Pt[Rt],ot?It&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,Mt,Et,yt):e.texImage2D(i.TEXTURE_2D,Rt,bt,Mt,Et,yt);b.generateMipmaps=!1}else if(ot){if(At){let Rt=pt(nt);e.texStorage2D(i.TEXTURE_2D,Ut,bt,Rt.width,Rt.height)}It&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,Et,nt)}else e.texImage2D(i.TEXTURE_2D,0,bt,Mt,Et,nt);g(b)&&p(rt),H.__version=E.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function I(A,b,F){if(b.image.length!==6)return;let rt=St(A,b),k=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+F);let E=n.get(k);if(k.version!==E.__version||rt===!0){e.activeTexture(i.TEXTURE0+F);let H=re.getPrimaries(re.workingColorSpace),Z=b.colorSpace===mi?null:re.getPrimaries(b.colorSpace),X=b.colorSpace===mi||H===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);let lt=b.isCompressedTexture||b.image[0].isCompressedTexture,nt=b.image[0]&&b.image[0].isDataTexture,Mt=[];for(let Ct=0;Ct<6;Ct++)!lt&&!nt?Mt[Ct]=x(b.image[Ct],!0,s.maxCubemapSize):Mt[Ct]=nt?b.image[Ct].image:b.image[Ct],Mt[Ct]=ht(b,Mt[Ct]);let Et=Mt[0],bt=r.convert(b.format,b.colorSpace),yt=r.convert(b.type),Pt=w(b.internalFormat,bt,yt,b.colorSpace),ot=b.isVideoTexture!==!0,At=E.__version===void 0||rt===!0,It=k.dataReady,Ut=R(b,Et);ft(i.TEXTURE_CUBE_MAP,b);let Rt;if(lt){ot&&At&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,Pt,Et.width,Et.height);for(let Ct=0;Ct<6;Ct++){Rt=Mt[Ct].mipmaps;for(let Ot=0;Ot<Rt.length;Ot++){let Wt=Rt[Ot];b.format!==Sn?bt!==null?ot?It&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ot,0,0,Wt.width,Wt.height,bt,Wt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ot,Pt,Wt.width,Wt.height,0,Wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ot?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ot,0,0,Wt.width,Wt.height,bt,yt,Wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ot,Pt,Wt.width,Wt.height,0,bt,yt,Wt.data)}}}else{if(Rt=b.mipmaps,ot&&At){Rt.length>0&&Ut++;let Ct=pt(Mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,Pt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(nt){ot?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,Mt[Ct].width,Mt[Ct].height,bt,yt,Mt[Ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Pt,Mt[Ct].width,Mt[Ct].height,0,bt,yt,Mt[Ct].data);for(let Ot=0;Ot<Rt.length;Ot++){let ce=Rt[Ot].image[Ct].image;ot?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ot+1,0,0,ce.width,ce.height,bt,yt,ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ot+1,Pt,ce.width,ce.height,0,bt,yt,ce.data)}}else{ot?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,bt,yt,Mt[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Pt,bt,yt,Mt[Ct]);for(let Ot=0;Ot<Rt.length;Ot++){let Wt=Rt[Ot];ot?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ot+1,0,0,bt,yt,Wt.image[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ot+1,Pt,bt,yt,Wt.image[Ct])}}}g(b)&&p(i.TEXTURE_CUBE_MAP),E.__version=k.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function V(A,b,F,rt,k,E){let H=r.convert(F.format,F.colorSpace),Z=r.convert(F.type),X=w(F.internalFormat,H,Z,F.colorSpace),lt=n.get(b),nt=n.get(F);if(nt.__renderTarget=b,!lt.__hasExternalTextures){let Mt=Math.max(1,b.width>>E),Et=Math.max(1,b.height>>E);k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?e.texImage3D(k,E,X,Mt,Et,b.depth,0,H,Z,null):e.texImage2D(k,E,X,Mt,Et,0,H,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),ct(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,k,nt.__webglTexture,0,dt(b)):(k===i.TEXTURE_2D||k>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,k,nt.__webglTexture,E),e.bindFramebuffer(i.FRAMEBUFFER,null)}function $(A,b,F){if(i.bindRenderbuffer(i.RENDERBUFFER,A),b.depthBuffer){let rt=b.depthTexture,k=rt&&rt.isDepthTexture?rt.type:null,E=_(b.stencilBuffer,k),H=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=dt(b);ct(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Z,E,b.width,b.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,E,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,E,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,A)}else{let rt=b.textures;for(let k=0;k<rt.length;k++){let E=rt[k],H=r.convert(E.format,E.colorSpace),Z=r.convert(E.type),X=w(E.internalFormat,H,Z,E.colorSpace),lt=dt(b);F&&ct(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,X,b.width,b.height):ct(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,X,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,X,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function st(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let rt=n.get(b.depthTexture);rt.__renderTarget=b,(!rt.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),et(b.depthTexture,0);let k=rt.__webglTexture,E=dt(b);if(b.depthTexture.format===Os)ct(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,k,0,E):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,k,0);else if(b.depthTexture.format===ir)ct(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,k,0,E):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,k,0);else throw new Error("Unknown depthTexture format")}function _t(A){let b=n.get(A),F=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let rt=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),rt){let k=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,rt.removeEventListener("dispose",k)};rt.addEventListener("dispose",k),b.__depthDisposeCallback=k}b.__boundDepthTexture=rt}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");let rt=A.texture.mipmaps;rt&&rt.length>0?st(b.__webglFramebuffer[0],A):st(b.__webglFramebuffer,A)}else if(F){b.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[rt]),b.__webglDepthbuffer[rt]===void 0)b.__webglDepthbuffer[rt]=i.createRenderbuffer(),$(b.__webglDepthbuffer[rt],A,!1);else{let k=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,E=b.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,E),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,E)}}else{let rt=A.texture.mipmaps;if(rt&&rt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),$(b.__webglDepthbuffer,A,!1);else{let k=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,E=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,E),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,E)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(A,b,F){let rt=n.get(A);b!==void 0&&V(rt.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&_t(A)}function B(A){let b=A.texture,F=n.get(A),rt=n.get(b);A.addEventListener("dispose",C);let k=A.textures,E=A.isWebGLCubeRenderTarget===!0,H=k.length>1;if(H||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=b.version,o.memory.textures++),E){F.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(b.mipmaps&&b.mipmaps.length>0){F.__webglFramebuffer[Z]=[];for(let X=0;X<b.mipmaps.length;X++)F.__webglFramebuffer[Z][X]=i.createFramebuffer()}else F.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){F.__webglFramebuffer=[];for(let Z=0;Z<b.mipmaps.length;Z++)F.__webglFramebuffer[Z]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(H)for(let Z=0,X=k.length;Z<X;Z++){let lt=n.get(k[Z]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&ct(A)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let Z=0;Z<k.length;Z++){let X=k[Z];F.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[Z]);let lt=r.convert(X.format,X.colorSpace),nt=r.convert(X.type),Mt=w(X.internalFormat,lt,nt,X.colorSpace,A.isXRRenderTarget===!0),Et=dt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,Mt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,F.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),$(F.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(E){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),ft(i.TEXTURE_CUBE_MAP,b);for(let Z=0;Z<6;Z++)if(b.mipmaps&&b.mipmaps.length>0)for(let X=0;X<b.mipmaps.length;X++)V(F.__webglFramebuffer[Z][X],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,X);else V(F.__webglFramebuffer[Z],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);g(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(H){for(let Z=0,X=k.length;Z<X;Z++){let lt=k[Z],nt=n.get(lt),Mt=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Mt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,nt.__webglTexture),ft(Mt,lt),V(F.__webglFramebuffer,A,lt,i.COLOR_ATTACHMENT0+Z,Mt,0),g(lt)&&p(Mt)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Z=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,rt.__webglTexture),ft(Z,b),b.mipmaps&&b.mipmaps.length>0)for(let X=0;X<b.mipmaps.length;X++)V(F.__webglFramebuffer[X],A,b,i.COLOR_ATTACHMENT0,Z,X);else V(F.__webglFramebuffer,A,b,i.COLOR_ATTACHMENT0,Z,0);g(b)&&p(Z),e.unbindTexture()}A.depthBuffer&&_t(A)}function K(A){let b=A.textures;for(let F=0,rt=b.length;F<rt;F++){let k=b[F];if(g(k)){let E=y(A),H=n.get(k).__webglTexture;e.bindTexture(E,H),p(E),e.unbindTexture()}}}let Q=[],it=[];function ut(A){if(A.samples>0){if(ct(A)===!1){let b=A.textures,F=A.width,rt=A.height,k=i.COLOR_BUFFER_BIT,E=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=n.get(A),Z=b.length>1;if(Z)for(let lt=0;lt<b.length;lt++)e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,H.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,H.__webglMultisampledFramebuffer);let X=A.texture.mipmaps;X&&X.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,H.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,H.__webglFramebuffer);for(let lt=0;lt<b.length;lt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(k|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(k|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,H.__webglColorRenderbuffer[lt]);let nt=n.get(b[lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,nt,0)}i.blitFramebuffer(0,0,F,rt,0,0,F,rt,k,i.NEAREST),l===!0&&(Q.length=0,it.length=0,Q.push(i.COLOR_ATTACHMENT0+lt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Q.push(E),it.push(E),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,it)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let lt=0;lt<b.length;lt++){e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,H.__webglColorRenderbuffer[lt]);let nt=n.get(b[lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,H.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,H.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let b=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function dt(A){return Math.min(s.maxSamples,A.samples)}function ct(A){let b=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function at(A){let b=o.render.frame;u.get(A)!==b&&(u.set(A,b),A.update())}function ht(A,b){let F=A.colorSpace,rt=A.format,k=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||F!==qi&&F!==mi&&(re.getTransfer(F)===he?(rt!==Sn||k!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),b}function pt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=q,this.setTexture2D=et,this.setTexture2DArray=L,this.setTexture3D=W,this.setTextureCube=S,this.rebindTextures=vt,this.setupRenderTarget=B,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=V,this.useMultisampledRTT=ct}function Rx(i,t){function e(n,s=mi){let r,o=re.getTransfer(s);if(n===qn)return i.UNSIGNED_BYTE;if(n===Ha)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ga)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bl)return i.BYTE;if(n===Ol)return i.SHORT;if(n===tr)return i.UNSIGNED_SHORT;if(n===Va)return i.INT;if(n===Li)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===er)return i.HALF_FLOAT;if(n===Vl)return i.ALPHA;if(n===Hl)return i.RGB;if(n===Sn)return i.RGBA;if(n===Os)return i.DEPTH_COMPONENT;if(n===ir)return i.DEPTH_STENCIL;if(n===Wa)return i.RED;if(n===Xa)return i.RED_INTEGER;if(n===Gl)return i.RG;if(n===qa)return i.RG_INTEGER;if(n===Ya)return i.RGBA_INTEGER;if(n===co||n===lo||n===ho||n===uo)if(o===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Za||n===Ja||n===$a||n===Ka)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Za)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ja)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$a)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ja||n===Qa||n===tc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ja||n===Qa)return o===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===tc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===cc||n===lc||n===hc||n===uc||n===fc||n===dc||n===pc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ec)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ic)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ac)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mc||n===gc||n===xc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===mc)return o===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_c||n===yc||n===vc||n===Mc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===_c)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===nr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ix=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Px=`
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

}`,uh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Yr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new vn({vertexShader:Ix,fragmentShader:Px,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new De(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fh=class extends ui{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,h=null,m=null,x=typeof XRWebGLBinding<"u",g=new uh,p={},y=e.getContextAttributes(),w=null,_=null,R=[],M=[],C=new Lt,U=null,T=new Ve;T.viewport=new se;let v=new Ve;v.viewport=new se;let P=[T,v],q=new Ca,Y=null,tt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let I=R[D];return I===void 0&&(I=new Gs,R[D]=I),I.getTargetRaySpace()},this.getControllerGrip=function(D){let I=R[D];return I===void 0&&(I=new Gs,R[D]=I),I.getGripSpace()},this.getHand=function(D){let I=R[D];return I===void 0&&(I=new Gs,R[D]=I),I.getHandSpace()};function et(D){let I=M.indexOf(D.inputSource);if(I===-1)return;let V=R[I];V!==void 0&&(V.update(D.inputSource,D.frame,c||o),V.dispatchEvent({type:D.type,data:D.inputSource}))}function L(){s.removeEventListener("select",et),s.removeEventListener("selectstart",et),s.removeEventListener("selectend",et),s.removeEventListener("squeeze",et),s.removeEventListener("squeezestart",et),s.removeEventListener("squeezeend",et),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",W);for(let D=0;D<R.length;D++){let I=M[D];I!==null&&(M[D]=null,R[D].disconnect(I))}Y=null,tt=null,g.reset();for(let D in p)delete p[D];t.setRenderTarget(w),h=null,d=null,f=null,s=null,_=null,O.stop(),n.isPresenting=!1,t.setPixelRatio(U),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){r=D,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){a=D,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(D){c=D},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(D){if(s=D,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",et),s.addEventListener("selectstart",et),s.addEventListener("selectend",et),s.addEventListener("squeeze",et),s.addEventListener("squeezestart",et),s.addEventListener("squeezeend",et),s.addEventListener("end",L),s.addEventListener("inputsourceschange",W),y.xrCompatible!==!0&&await e.makeXRCompatible(),U=t.getPixelRatio(),t.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let V=null,$=null,st=null;y.depth&&(st=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,V=y.stencil?ir:Os,$=y.stencil?nr:Li);let _t={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(_t),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new $n(d.textureWidth,d.textureHeight,{format:Sn,type:qn,depthTexture:new qr(d.textureWidth,d.textureHeight,$,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let V={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,V),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),_=new $n(h.framebufferWidth,h.framebufferHeight,{format:Sn,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),O.setContext(s),O.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W(D){for(let I=0;I<D.removed.length;I++){let V=D.removed[I],$=M.indexOf(V);$>=0&&(M[$]=null,R[$].disconnect(V))}for(let I=0;I<D.added.length;I++){let V=D.added[I],$=M.indexOf(V);if($===-1){for(let _t=0;_t<R.length;_t++)if(_t>=M.length){M.push(V),$=_t;break}else if(M[_t]===null){M[_t]=V,$=_t;break}if($===-1)break}let st=R[$];st&&st.connect(V)}}let S=new j,N=new j;function J(D,I,V){S.setFromMatrixPosition(I.matrixWorld),N.setFromMatrixPosition(V.matrixWorld);let $=S.distanceTo(N),st=I.projectionMatrix.elements,_t=V.projectionMatrix.elements,vt=st[14]/(st[10]-1),B=st[14]/(st[10]+1),K=(st[9]+1)/st[5],Q=(st[9]-1)/st[5],it=(st[8]-1)/st[0],ut=(_t[8]+1)/_t[0],dt=vt*it,ct=vt*ut,at=$/(-it+ut),ht=at*-it;if(I.matrixWorld.decompose(D.position,D.quaternion,D.scale),D.translateX(ht),D.translateZ(at),D.matrixWorld.compose(D.position,D.quaternion,D.scale),D.matrixWorldInverse.copy(D.matrixWorld).invert(),st[10]===-1)D.projectionMatrix.copy(I.projectionMatrix),D.projectionMatrixInverse.copy(I.projectionMatrixInverse);else{let pt=vt+at,A=B+at,b=dt-ht,F=ct+($-ht),rt=K*B/A*pt,k=Q*B/A*pt;D.projectionMatrix.makePerspective(b,F,rt,k,pt,A),D.projectionMatrixInverse.copy(D.projectionMatrix).invert()}}function G(D,I){I===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(I.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(s===null)return;let I=D.near,V=D.far;g.texture!==null&&(g.depthNear>0&&(I=g.depthNear),g.depthFar>0&&(V=g.depthFar)),q.near=v.near=T.near=I,q.far=v.far=T.far=V,(Y!==q.near||tt!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),Y=q.near,tt=q.far),q.layers.mask=D.layers.mask|6,T.layers.mask=q.layers.mask&3,v.layers.mask=q.layers.mask&5;let $=D.parent,st=q.cameras;G(q,$);for(let _t=0;_t<st.length;_t++)G(st[_t],$);st.length===2?J(q,T,v):q.projectionMatrix.copy(T.projectionMatrix),ft(D,q,$)};function ft(D,I,V){V===null?D.matrix.copy(I.matrixWorld):(D.matrix.copy(V.matrixWorld),D.matrix.invert(),D.matrix.multiply(I.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(I.projectionMatrix),D.projectionMatrixInverse.copy(I.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=zs*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(D){l=D,d!==null&&(d.fixedFoveation=D),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=D)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(q)},this.getCameraTexture=function(D){return p[D]};let St=null;function mt(D,I){if(u=I.getViewerPose(c||o),m=I,u!==null){let V=u.views;h!==null&&(t.setRenderTargetFramebuffer(_,h.framebuffer),t.setRenderTarget(_));let $=!1;V.length!==q.cameras.length&&(q.cameras.length=0,$=!0);for(let B=0;B<V.length;B++){let K=V[B],Q=null;if(h!==null)Q=h.getViewport(K);else{let ut=f.getViewSubImage(d,K);Q=ut.viewport,B===0&&(t.setRenderTargetTextures(_,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(_))}let it=P[B];it===void 0&&(it=new Ve,it.layers.enable(B),it.viewport=new se,P[B]=it),it.matrix.fromArray(K.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(K.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(Q.x,Q.y,Q.width,Q.height),B===0&&(q.matrix.copy(it.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),$===!0&&q.cameras.push(it)}let st=s.enabledFeatures;if(st&&st.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let B=f.getDepthInformation(V[0]);B&&B.isValid&&B.texture&&g.init(B,s.renderState)}if(st&&st.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let B=0;B<V.length;B++){let K=V[B].camera;if(K){let Q=p[K];Q||(Q=new Yr,p[K]=Q);let it=f.getCameraImage(K);Q.sourceTexture=it}}}}for(let V=0;V<R.length;V++){let $=M[V],st=R[V];$!==null&&st!==void 0&&st.update($,I,c||o)}St&&St(D,I),I.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:I}),m=null}let O=new zf;O.setAnimationLoop(mt),this.setAnimationLoop=function(D){St=D},this.dispose=function(){}}},hs=new Ke,Lx=new Jt;function Dx(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Zl(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,w,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&h(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,y,w):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ge&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ge&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p),w=y.envMap,_=y.envMapRotation;w&&(g.envMap.value=w,hs.copy(_),hs.x*=-1,hs.y*=-1,hs.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),g.envMapRotation.value.setFromMatrix4(Lx.makeRotationFromEuler(hs)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,w){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=w*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function h(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ge&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ux(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,w){let _=w.program;n.uniformBlockBinding(y,_)}function c(y,w){let _=s[y.id];_===void 0&&(m(y),_=u(y),s[y.id]=_,y.addEventListener("dispose",g));let R=w.program;n.updateUBOMapping(y,R);let M=t.render.frame;r[y.id]!==M&&(d(y),r[y.id]=M)}function u(y){let w=f();y.__bindingPointIndex=w;let _=i.createBuffer(),R=y.__size,M=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,R,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,_),_}function f(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let w=s[y.id],_=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let M=0,C=_.length;M<C;M++){let U=Array.isArray(_[M])?_[M]:[_[M]];for(let T=0,v=U.length;T<v;T++){let P=U[T];if(h(P,M,T,R)===!0){let q=P.__offset,Y=Array.isArray(P.value)?P.value:[P.value],tt=0;for(let et=0;et<Y.length;et++){let L=Y[et],W=x(L);typeof L=="number"||typeof L=="boolean"?(P.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,q+tt,P.__data)):L.isMatrix3?(P.__data[0]=L.elements[0],P.__data[1]=L.elements[1],P.__data[2]=L.elements[2],P.__data[3]=0,P.__data[4]=L.elements[3],P.__data[5]=L.elements[4],P.__data[6]=L.elements[5],P.__data[7]=0,P.__data[8]=L.elements[6],P.__data[9]=L.elements[7],P.__data[10]=L.elements[8],P.__data[11]=0):(L.toArray(P.__data,tt),tt+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,q,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,w,_,R){let M=y.value,C=w+"_"+_;if(R[C]===void 0)return typeof M=="number"||typeof M=="boolean"?R[C]=M:R[C]=M.clone(),!0;{let U=R[C];if(typeof M=="number"||typeof M=="boolean"){if(U!==M)return R[C]=M,!0}else if(U.equals(M)===!1)return U.copy(M),!0}return!1}function m(y){let w=y.uniforms,_=0,R=16;for(let C=0,U=w.length;C<U;C++){let T=Array.isArray(w[C])?w[C]:[w[C]];for(let v=0,P=T.length;v<P;v++){let q=T[v],Y=Array.isArray(q.value)?q.value:[q.value];for(let tt=0,et=Y.length;tt<et;tt++){let L=Y[tt],W=x(L),S=_%R,N=S%W.boundary,J=S+N;_+=N,J!==0&&R-J<W.storage&&(_+=R-J),q.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=_,_+=W.storage}}}let M=_%R;return M>0&&(_+=R-M),y.__size=_,y.__cache={},this}function x(y){let w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=48,w.storage=48):y.isMatrix4?(w.boundary=64,w.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),w}function g(y){let w=y.target;w.removeEventListener("dispose",g);let _=o.indexOf(w.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var ar=class{constructor(t={}){let{canvas:e=of(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,y=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,R=!1;this._outputColorSpace=ne;let M=0,C=0,U=null,T=-1,v=null,P=new se,q=new se,Y=null,tt=new kt(0),et=0,L=e.width,W=e.height,S=1,N=null,J=null,G=new se(0,0,L,W),ft=new se(0,0,L,W),St=!1,mt=new Zs,O=!1,D=!1,I=new Jt,V=new j,$=new se,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_t=!1;function vt(){return U===null?S:1}let B=n;function K(z,gt){return e.getContext(z,gt)}try{let z={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",It,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),B===null){let gt="webgl2";if(B=K(gt,z),B===null)throw K(gt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(z){throw console.error("THREE.WebGLRenderer: "+z.message),z}let Q,it,ut,dt,ct,at,ht,pt,A,b,F,rt,k,E,H,Z,X,lt,nt,Mt,Et,bt,yt,Pt;function ot(){Q=new j1(B),Q.init(),bt=new Rx(B,Q),it=new X1(B,Q,t,bt),ut=new Ax(B,Q),it.reversedDepthBuffer&&d&&ut.buffers.depth.setReversed(!0),dt=new eg(B),ct=new px,at=new Cx(B,Q,ut,ct,it,bt,dt),ht=new Y1(_),pt=new K1(_),A=new am(B),yt=new G1(B,A),b=new Q1(B,A,dt,yt),F=new ig(B,b,A,dt),nt=new ng(B,it,at),Z=new q1(ct),rt=new dx(_,ht,pt,Q,it,yt,Z),k=new Dx(_,ct),E=new gx,H=new bx(Q),lt=new H1(_,ht,pt,ut,F,h,l),X=new wx(_,F,it),Pt=new Ux(B,dt,it,ut),Mt=new W1(B,Q,dt),Et=new tg(B,Q,dt),dt.programs=rt.programs,_.capabilities=it,_.extensions=Q,_.properties=ct,_.renderLists=E,_.shadowMap=X,_.state=ut,_.info=dt}ot();let At=new fh(_,B);this.xr=At,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let z=Q.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=Q.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return S},this.setPixelRatio=function(z){z!==void 0&&(S=z,this.setSize(L,W,!1))},this.getSize=function(z){return z.set(L,W)},this.setSize=function(z,gt,Tt=!0){if(At.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=z,W=gt,e.width=Math.floor(z*S),e.height=Math.floor(gt*S),Tt===!0&&(e.style.width=z+"px",e.style.height=gt+"px"),this.setViewport(0,0,z,gt)},this.getDrawingBufferSize=function(z){return z.set(L*S,W*S).floor()},this.setDrawingBufferSize=function(z,gt,Tt){L=z,W=gt,S=Tt,e.width=Math.floor(z*Tt),e.height=Math.floor(gt*Tt),this.setViewport(0,0,z,gt)},this.getCurrentViewport=function(z){return z.copy(P)},this.getViewport=function(z){return z.copy(G)},this.setViewport=function(z,gt,Tt,wt){z.isVector4?G.set(z.x,z.y,z.z,z.w):G.set(z,gt,Tt,wt),ut.viewport(P.copy(G).multiplyScalar(S).round())},this.getScissor=function(z){return z.copy(ft)},this.setScissor=function(z,gt,Tt,wt){z.isVector4?ft.set(z.x,z.y,z.z,z.w):ft.set(z,gt,Tt,wt),ut.scissor(q.copy(ft).multiplyScalar(S).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(z){ut.setScissorTest(St=z)},this.setOpaqueSort=function(z){N=z},this.setTransparentSort=function(z){J=z},this.getClearColor=function(z){return z.copy(lt.getClearColor())},this.setClearColor=function(){lt.setClearColor(...arguments)},this.getClearAlpha=function(){return lt.getClearAlpha()},this.setClearAlpha=function(){lt.setClearAlpha(...arguments)},this.clear=function(z=!0,gt=!0,Tt=!0){let wt=0;if(z){let xt=!1;if(U!==null){let Dt=U.texture.format;xt=Dt===Ya||Dt===qa||Dt===Xa}if(xt){let Dt=U.texture.type,Ft=Dt===qn||Dt===Li||Dt===tr||Dt===nr||Dt===Ha||Dt===Ga,Vt=lt.getClearColor(),zt=lt.getClearAlpha(),Xt=Vt.r,qt=Vt.g,Ht=Vt.b;Ft?(m[0]=Xt,m[1]=qt,m[2]=Ht,m[3]=zt,B.clearBufferuiv(B.COLOR,0,m)):(x[0]=Xt,x[1]=qt,x[2]=Ht,x[3]=zt,B.clearBufferiv(B.COLOR,0,x))}else wt|=B.COLOR_BUFFER_BIT}gt&&(wt|=B.DEPTH_BUFFER_BIT),Tt&&(wt|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(wt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),lt.dispose(),E.dispose(),H.dispose(),ct.dispose(),ht.dispose(),pt.dispose(),F.dispose(),yt.dispose(),Pt.dispose(),rt.dispose(),At.dispose(),At.removeEventListener("sessionstart",ke),At.removeEventListener("sessionend",Fi),Zn.stop()};function It(z){z.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Ut(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let z=dt.autoReset,gt=X.enabled,Tt=X.autoUpdate,wt=X.needsUpdate,xt=X.type;ot(),dt.autoReset=z,X.enabled=gt,X.autoUpdate=Tt,X.needsUpdate=wt,X.type=xt}function Rt(z){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function Ct(z){let gt=z.target;gt.removeEventListener("dispose",Ct),Ot(gt)}function Ot(z){Wt(z),ct.remove(z)}function Wt(z){let gt=ct.get(z).programs;gt!==void 0&&(gt.forEach(function(Tt){rt.releaseProgram(Tt)}),z.isShaderMaterial&&rt.releaseShaderCache(z))}this.renderBufferDirect=function(z,gt,Tt,wt,xt,Dt){gt===null&&(gt=st);let Ft=xt.isMesh&&xt.matrixWorld.determinant()<0,Vt=Rd(z,gt,Tt,wt,xt);ut.setMaterial(wt,Ft);let zt=Tt.index,Xt=1;if(wt.wireframe===!0){if(zt=b.getWireframeAttribute(Tt),zt===void 0)return;Xt=2}let qt=Tt.drawRange,Ht=Tt.attributes.position,ee=qt.start*Xt,de=(qt.start+qt.count)*Xt;Dt!==null&&(ee=Math.max(ee,Dt.start*Xt),de=Math.min(de,(Dt.start+Dt.count)*Xt)),zt!==null?(ee=Math.max(ee,0),de=Math.min(de,zt.count)):Ht!=null&&(ee=Math.max(ee,0),de=Math.min(de,Ht.count));let we=de-ee;if(we<0||we===1/0)return;yt.setup(xt,wt,Vt,Tt,zt);let _e,me=Mt;if(zt!==null&&(_e=A.get(zt),me=Et,me.setIndex(_e)),xt.isMesh)wt.wireframe===!0?(ut.setLineWidth(wt.wireframeLinewidth*vt()),me.setMode(B.LINES)):me.setMode(B.TRIANGLES);else if(xt.isLine){let Gt=wt.linewidth;Gt===void 0&&(Gt=1),ut.setLineWidth(Gt*vt()),xt.isLineSegments?me.setMode(B.LINES):xt.isLineLoop?me.setMode(B.LINE_LOOP):me.setMode(B.LINE_STRIP)}else xt.isPoints?me.setMode(B.POINTS):xt.isSprite&&me.setMode(B.TRIANGLES);if(xt.isBatchedMesh)if(xt._multiDrawInstances!==null)ks("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),me.renderMultiDrawInstances(xt._multiDrawStarts,xt._multiDrawCounts,xt._multiDrawCount,xt._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))me.renderMultiDraw(xt._multiDrawStarts,xt._multiDrawCounts,xt._multiDrawCount);else{let Gt=xt._multiDrawStarts,be=xt._multiDrawCounts,oe=xt._multiDrawCount,gn=zt?A.get(zt).bytesPerElement:1,ys=ct.get(wt).currentProgram.getUniforms();for(let xn=0;xn<oe;xn++)ys.setValue(B,"_gl_DrawID",xn),me.render(Gt[xn]/gn,be[xn])}else if(xt.isInstancedMesh)me.renderInstances(ee,we,xt.count);else if(Tt.isInstancedBufferGeometry){let Gt=Tt._maxInstanceCount!==void 0?Tt._maxInstanceCount:1/0,be=Math.min(Tt.instanceCount,Gt);me.renderInstances(ee,we,be)}else me.render(ee,we)};function ce(z,gt,Tt){z.transparent===!0&&z.side===ue&&z.forceSinglePass===!1?(z.side=Ge,z.needsUpdate=!0,Eo(z,gt,Tt),z.side=hi,z.needsUpdate=!0,Eo(z,gt,Tt),z.side=ue):Eo(z,gt,Tt)}this.compile=function(z,gt,Tt=null){Tt===null&&(Tt=z),p=H.get(Tt),p.init(gt),w.push(p),Tt.traverseVisible(function(xt){xt.isLight&&xt.layers.test(gt.layers)&&(p.pushLight(xt),xt.castShadow&&p.pushShadow(xt))}),z!==Tt&&z.traverseVisible(function(xt){xt.isLight&&xt.layers.test(gt.layers)&&(p.pushLight(xt),xt.castShadow&&p.pushShadow(xt))}),p.setupLights();let wt=new Set;return z.traverse(function(xt){if(!(xt.isMesh||xt.isPoints||xt.isLine||xt.isSprite))return;let Dt=xt.material;if(Dt)if(Array.isArray(Dt))for(let Ft=0;Ft<Dt.length;Ft++){let Vt=Dt[Ft];ce(Vt,Tt,xt),wt.add(Vt)}else ce(Dt,Tt,xt),wt.add(Dt)}),p=w.pop(),wt},this.compileAsync=function(z,gt,Tt=null){let wt=this.compile(z,gt,Tt);return new Promise(xt=>{function Dt(){if(wt.forEach(function(Ft){ct.get(Ft).currentProgram.isReady()&&wt.delete(Ft)}),wt.size===0){xt(z);return}setTimeout(Dt,10)}Q.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let te=null;function Ye(z){te&&te(z)}function ke(){Zn.stop()}function Fi(){Zn.start()}let Zn=new zf;Zn.setAnimationLoop(Ye),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(z){te=z,At.setAnimationLoop(z),z===null?Zn.stop():Zn.start()},At.addEventListener("sessionstart",ke),At.addEventListener("sessionend",Fi),this.render=function(z,gt){if(gt!==void 0&&gt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),gt.parent===null&&gt.matrixWorldAutoUpdate===!0&&gt.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(At.cameraAutoUpdate===!0&&At.updateCamera(gt),gt=At.getCamera()),z.isScene===!0&&z.onBeforeRender(_,z,gt,U),p=H.get(z,w.length),p.init(gt),w.push(p),I.multiplyMatrices(gt.projectionMatrix,gt.matrixWorldInverse),mt.setFromProjectionMatrix(I,Gn,gt.reversedDepth),D=this.localClippingEnabled,O=Z.init(this.clippingPlanes,D),g=E.get(z,y.length),g.init(),y.push(g),At.enabled===!0&&At.isPresenting===!0){let Dt=_.xr.getDepthSensingMesh();Dt!==null&&Gc(Dt,gt,-1/0,_.sortObjects)}Gc(z,gt,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(N,J),_t=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,_t&&lt.addToRenderList(g,z),this.info.render.frame++,O===!0&&Z.beginShadows();let Tt=p.state.shadowsArray;X.render(Tt,z,gt),O===!0&&Z.endShadows(),this.info.autoReset===!0&&this.info.reset();let wt=g.opaque,xt=g.transmissive;if(p.setupLights(),gt.isArrayCamera){let Dt=gt.cameras;if(xt.length>0)for(let Ft=0,Vt=Dt.length;Ft<Vt;Ft++){let zt=Dt[Ft];Ph(wt,xt,z,zt)}_t&&lt.render(z);for(let Ft=0,Vt=Dt.length;Ft<Vt;Ft++){let zt=Dt[Ft];Ih(g,z,zt,zt.viewport)}}else xt.length>0&&Ph(wt,xt,z,gt),_t&&lt.render(z),Ih(g,z,gt);U!==null&&C===0&&(at.updateMultisampleRenderTarget(U),at.updateRenderTargetMipmap(U)),z.isScene===!0&&z.onAfterRender(_,z,gt),yt.resetDefaultState(),T=-1,v=null,w.pop(),w.length>0?(p=w[w.length-1],O===!0&&Z.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Gc(z,gt,Tt,wt){if(z.visible===!1)return;if(z.layers.test(gt.layers)){if(z.isGroup)Tt=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(gt);else if(z.isLight)p.pushLight(z),z.castShadow&&p.pushShadow(z);else if(z.isSprite){if(!z.frustumCulled||mt.intersectsSprite(z)){wt&&$.setFromMatrixPosition(z.matrixWorld).applyMatrix4(I);let Ft=F.update(z),Vt=z.material;Vt.visible&&g.push(z,Ft,Vt,Tt,$.z,null)}}else if((z.isMesh||z.isLine||z.isPoints)&&(!z.frustumCulled||mt.intersectsObject(z))){let Ft=F.update(z),Vt=z.material;if(wt&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),$.copy(z.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),$.copy(Ft.boundingSphere.center)),$.applyMatrix4(z.matrixWorld).applyMatrix4(I)),Array.isArray(Vt)){let zt=Ft.groups;for(let Xt=0,qt=zt.length;Xt<qt;Xt++){let Ht=zt[Xt],ee=Vt[Ht.materialIndex];ee&&ee.visible&&g.push(z,Ft,ee,Tt,$.z,Ht)}}else Vt.visible&&g.push(z,Ft,Vt,Tt,$.z,null)}}let Dt=z.children;for(let Ft=0,Vt=Dt.length;Ft<Vt;Ft++)Gc(Dt[Ft],gt,Tt,wt)}function Ih(z,gt,Tt,wt){let xt=z.opaque,Dt=z.transmissive,Ft=z.transparent;p.setupLightsView(Tt),O===!0&&Z.setGlobalState(_.clippingPlanes,Tt),wt&&ut.viewport(P.copy(wt)),xt.length>0&&wo(xt,gt,Tt),Dt.length>0&&wo(Dt,gt,Tt),Ft.length>0&&wo(Ft,gt,Tt),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Ph(z,gt,Tt,wt){if((Tt.isScene===!0?Tt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[wt.id]===void 0&&(p.state.transmissionRenderTarget[wt.id]=new $n(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?er:qn,minFilter:Qn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));let Dt=p.state.transmissionRenderTarget[wt.id],Ft=wt.viewport||P;Dt.setSize(Ft.z*_.transmissionResolutionScale,Ft.w*_.transmissionResolutionScale);let Vt=_.getRenderTarget(),zt=_.getActiveCubeFace(),Xt=_.getActiveMipmapLevel();_.setRenderTarget(Dt),_.getClearColor(tt),et=_.getClearAlpha(),et<1&&_.setClearColor(16777215,.5),_.clear(),_t&&lt.render(Tt);let qt=_.toneMapping;_.toneMapping=pi;let Ht=wt.viewport;if(wt.viewport!==void 0&&(wt.viewport=void 0),p.setupLightsView(wt),O===!0&&Z.setGlobalState(_.clippingPlanes,wt),wo(z,Tt,wt),at.updateMultisampleRenderTarget(Dt),at.updateRenderTargetMipmap(Dt),Q.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let de=0,we=gt.length;de<we;de++){let _e=gt[de],me=_e.object,Gt=_e.geometry,be=_e.material,oe=_e.group;if(be.side===ue&&me.layers.test(wt.layers)){let gn=be.side;be.side=Ge,be.needsUpdate=!0,Lh(me,Tt,wt,Gt,be,oe),be.side=gn,be.needsUpdate=!0,ee=!0}}ee===!0&&(at.updateMultisampleRenderTarget(Dt),at.updateRenderTargetMipmap(Dt))}_.setRenderTarget(Vt,zt,Xt),_.setClearColor(tt,et),Ht!==void 0&&(wt.viewport=Ht),_.toneMapping=qt}function wo(z,gt,Tt){let wt=gt.isScene===!0?gt.overrideMaterial:null;for(let xt=0,Dt=z.length;xt<Dt;xt++){let Ft=z[xt],Vt=Ft.object,zt=Ft.geometry,Xt=Ft.group,qt=Ft.material;qt.allowOverride===!0&&wt!==null&&(qt=wt),Vt.layers.test(Tt.layers)&&Lh(Vt,gt,Tt,zt,qt,Xt)}}function Lh(z,gt,Tt,wt,xt,Dt){z.onBeforeRender(_,gt,Tt,wt,xt,Dt),z.modelViewMatrix.multiplyMatrices(Tt.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),xt.onBeforeRender(_,gt,Tt,wt,z,Dt),xt.transparent===!0&&xt.side===ue&&xt.forceSinglePass===!1?(xt.side=Ge,xt.needsUpdate=!0,_.renderBufferDirect(Tt,gt,wt,xt,z,Dt),xt.side=hi,xt.needsUpdate=!0,_.renderBufferDirect(Tt,gt,wt,xt,z,Dt),xt.side=ue):_.renderBufferDirect(Tt,gt,wt,xt,z,Dt),z.onAfterRender(_,gt,Tt,wt,xt,Dt)}function Eo(z,gt,Tt){gt.isScene!==!0&&(gt=st);let wt=ct.get(z),xt=p.state.lights,Dt=p.state.shadowsArray,Ft=xt.state.version,Vt=rt.getParameters(z,xt.state,Dt,gt,Tt),zt=rt.getProgramCacheKey(Vt),Xt=wt.programs;wt.environment=z.isMeshStandardMaterial?gt.environment:null,wt.fog=gt.fog,wt.envMap=(z.isMeshStandardMaterial?pt:ht).get(z.envMap||wt.environment),wt.envMapRotation=wt.environment!==null&&z.envMap===null?gt.environmentRotation:z.envMapRotation,Xt===void 0&&(z.addEventListener("dispose",Ct),Xt=new Map,wt.programs=Xt);let qt=Xt.get(zt);if(qt!==void 0){if(wt.currentProgram===qt&&wt.lightsStateVersion===Ft)return Uh(z,Vt),qt}else Vt.uniforms=rt.getUniforms(z),z.onBeforeCompile(Vt,_),qt=rt.acquireProgram(Vt,zt),Xt.set(zt,qt),wt.uniforms=Vt.uniforms;let Ht=wt.uniforms;return(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)&&(Ht.clippingPlanes=Z.uniform),Uh(z,Vt),wt.needsLights=Pd(z),wt.lightsStateVersion=Ft,wt.needsLights&&(Ht.ambientLightColor.value=xt.state.ambient,Ht.lightProbe.value=xt.state.probe,Ht.directionalLights.value=xt.state.directional,Ht.directionalLightShadows.value=xt.state.directionalShadow,Ht.spotLights.value=xt.state.spot,Ht.spotLightShadows.value=xt.state.spotShadow,Ht.rectAreaLights.value=xt.state.rectArea,Ht.ltc_1.value=xt.state.rectAreaLTC1,Ht.ltc_2.value=xt.state.rectAreaLTC2,Ht.pointLights.value=xt.state.point,Ht.pointLightShadows.value=xt.state.pointShadow,Ht.hemisphereLights.value=xt.state.hemi,Ht.directionalShadowMap.value=xt.state.directionalShadowMap,Ht.directionalShadowMatrix.value=xt.state.directionalShadowMatrix,Ht.spotShadowMap.value=xt.state.spotShadowMap,Ht.spotLightMatrix.value=xt.state.spotLightMatrix,Ht.spotLightMap.value=xt.state.spotLightMap,Ht.pointShadowMap.value=xt.state.pointShadowMap,Ht.pointShadowMatrix.value=xt.state.pointShadowMatrix),wt.currentProgram=qt,wt.uniformsList=null,qt}function Dh(z){if(z.uniformsList===null){let gt=z.currentProgram.getUniforms();z.uniformsList=or.seqWithValue(gt.seq,z.uniforms)}return z.uniformsList}function Uh(z,gt){let Tt=ct.get(z);Tt.outputColorSpace=gt.outputColorSpace,Tt.batching=gt.batching,Tt.batchingColor=gt.batchingColor,Tt.instancing=gt.instancing,Tt.instancingColor=gt.instancingColor,Tt.instancingMorph=gt.instancingMorph,Tt.skinning=gt.skinning,Tt.morphTargets=gt.morphTargets,Tt.morphNormals=gt.morphNormals,Tt.morphColors=gt.morphColors,Tt.morphTargetsCount=gt.morphTargetsCount,Tt.numClippingPlanes=gt.numClippingPlanes,Tt.numIntersection=gt.numClipIntersection,Tt.vertexAlphas=gt.vertexAlphas,Tt.vertexTangents=gt.vertexTangents,Tt.toneMapping=gt.toneMapping}function Rd(z,gt,Tt,wt,xt){gt.isScene!==!0&&(gt=st),at.resetTextureUnits();let Dt=gt.fog,Ft=wt.isMeshStandardMaterial?gt.environment:null,Vt=U===null?_.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:qi,zt=(wt.isMeshStandardMaterial?pt:ht).get(wt.envMap||Ft),Xt=wt.vertexColors===!0&&!!Tt.attributes.color&&Tt.attributes.color.itemSize===4,qt=!!Tt.attributes.tangent&&(!!wt.normalMap||wt.anisotropy>0),Ht=!!Tt.morphAttributes.position,ee=!!Tt.morphAttributes.normal,de=!!Tt.morphAttributes.color,we=pi;wt.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(we=_.toneMapping);let _e=Tt.morphAttributes.position||Tt.morphAttributes.normal||Tt.morphAttributes.color,me=_e!==void 0?_e.length:0,Gt=ct.get(wt),be=p.state.lights;if(O===!0&&(D===!0||z!==v)){let en=z===v&&wt.id===T;Z.setState(wt,z,en)}let oe=!1;wt.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==be.state.version||Gt.outputColorSpace!==Vt||xt.isBatchedMesh&&Gt.batching===!1||!xt.isBatchedMesh&&Gt.batching===!0||xt.isBatchedMesh&&Gt.batchingColor===!0&&xt.colorTexture===null||xt.isBatchedMesh&&Gt.batchingColor===!1&&xt.colorTexture!==null||xt.isInstancedMesh&&Gt.instancing===!1||!xt.isInstancedMesh&&Gt.instancing===!0||xt.isSkinnedMesh&&Gt.skinning===!1||!xt.isSkinnedMesh&&Gt.skinning===!0||xt.isInstancedMesh&&Gt.instancingColor===!0&&xt.instanceColor===null||xt.isInstancedMesh&&Gt.instancingColor===!1&&xt.instanceColor!==null||xt.isInstancedMesh&&Gt.instancingMorph===!0&&xt.morphTexture===null||xt.isInstancedMesh&&Gt.instancingMorph===!1&&xt.morphTexture!==null||Gt.envMap!==zt||wt.fog===!0&&Gt.fog!==Dt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==Z.numPlanes||Gt.numIntersection!==Z.numIntersection)||Gt.vertexAlphas!==Xt||Gt.vertexTangents!==qt||Gt.morphTargets!==Ht||Gt.morphNormals!==ee||Gt.morphColors!==de||Gt.toneMapping!==we||Gt.morphTargetsCount!==me)&&(oe=!0):(oe=!0,Gt.__version=wt.version);let gn=Gt.currentProgram;oe===!0&&(gn=Eo(wt,gt,xt));let ys=!1,xn=!1,gr=!1,Se=gn.getUniforms(),Rn=Gt.uniforms;if(ut.useProgram(gn.program)&&(ys=!0,xn=!0,gr=!0),wt.id!==T&&(T=wt.id,xn=!0),ys||v!==z){ut.buffers.depth.getReversed()&&z.reversedDepth!==!0&&(z._reversedDepth=!0,z.updateProjectionMatrix()),Se.setValue(B,"projectionMatrix",z.projectionMatrix),Se.setValue(B,"viewMatrix",z.matrixWorldInverse);let hn=Se.map.cameraPosition;hn!==void 0&&hn.setValue(B,V.setFromMatrixPosition(z.matrixWorld)),it.logarithmicDepthBuffer&&Se.setValue(B,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2)),(wt.isMeshPhongMaterial||wt.isMeshToonMaterial||wt.isMeshLambertMaterial||wt.isMeshBasicMaterial||wt.isMeshStandardMaterial||wt.isShaderMaterial)&&Se.setValue(B,"isOrthographic",z.isOrthographicCamera===!0),v!==z&&(v=z,xn=!0,gr=!0)}if(xt.isSkinnedMesh){Se.setOptional(B,xt,"bindMatrix"),Se.setOptional(B,xt,"bindMatrixInverse");let en=xt.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),Se.setValue(B,"boneTexture",en.boneTexture,at))}xt.isBatchedMesh&&(Se.setOptional(B,xt,"batchingTexture"),Se.setValue(B,"batchingTexture",xt._matricesTexture,at),Se.setOptional(B,xt,"batchingIdTexture"),Se.setValue(B,"batchingIdTexture",xt._indirectTexture,at),Se.setOptional(B,xt,"batchingColorTexture"),xt._colorsTexture!==null&&Se.setValue(B,"batchingColorTexture",xt._colorsTexture,at));let In=Tt.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&nt.update(xt,Tt,gn),(xn||Gt.receiveShadow!==xt.receiveShadow)&&(Gt.receiveShadow=xt.receiveShadow,Se.setValue(B,"receiveShadow",xt.receiveShadow)),wt.isMeshGouraudMaterial&&wt.envMap!==null&&(Rn.envMap.value=zt,Rn.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),wt.isMeshStandardMaterial&&wt.envMap===null&&gt.environment!==null&&(Rn.envMapIntensity.value=gt.environmentIntensity),xn&&(Se.setValue(B,"toneMappingExposure",_.toneMappingExposure),Gt.needsLights&&Id(Rn,gr),Dt&&wt.fog===!0&&k.refreshFogUniforms(Rn,Dt),k.refreshMaterialUniforms(Rn,wt,S,W,p.state.transmissionRenderTarget[z.id]),or.upload(B,Dh(Gt),Rn,at)),wt.isShaderMaterial&&wt.uniformsNeedUpdate===!0&&(or.upload(B,Dh(Gt),Rn,at),wt.uniformsNeedUpdate=!1),wt.isSpriteMaterial&&Se.setValue(B,"center",xt.center),Se.setValue(B,"modelViewMatrix",xt.modelViewMatrix),Se.setValue(B,"normalMatrix",xt.normalMatrix),Se.setValue(B,"modelMatrix",xt.matrixWorld),wt.isShaderMaterial||wt.isRawShaderMaterial){let en=wt.uniformsGroups;for(let hn=0,Wc=en.length;hn<Wc;hn++){let Bi=en[hn];Pt.update(Bi,gn),Pt.bind(Bi,gn)}}return gn}function Id(z,gt){z.ambientLightColor.needsUpdate=gt,z.lightProbe.needsUpdate=gt,z.directionalLights.needsUpdate=gt,z.directionalLightShadows.needsUpdate=gt,z.pointLights.needsUpdate=gt,z.pointLightShadows.needsUpdate=gt,z.spotLights.needsUpdate=gt,z.spotLightShadows.needsUpdate=gt,z.rectAreaLights.needsUpdate=gt,z.hemisphereLights.needsUpdate=gt}function Pd(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(z,gt,Tt){let wt=ct.get(z);wt.__autoAllocateDepthBuffer=z.resolveDepthBuffer===!1,wt.__autoAllocateDepthBuffer===!1&&(wt.__useRenderToTexture=!1),ct.get(z.texture).__webglTexture=gt,ct.get(z.depthTexture).__webglTexture=wt.__autoAllocateDepthBuffer?void 0:Tt,wt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(z,gt){let Tt=ct.get(z);Tt.__webglFramebuffer=gt,Tt.__useDefaultFramebuffer=gt===void 0};let Ld=B.createFramebuffer();this.setRenderTarget=function(z,gt=0,Tt=0){U=z,M=gt,C=Tt;let wt=!0,xt=null,Dt=!1,Ft=!1;if(z){let zt=ct.get(z);if(zt.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(B.FRAMEBUFFER,null),wt=!1;else if(zt.__webglFramebuffer===void 0)at.setupRenderTarget(z);else if(zt.__hasExternalTextures)at.rebindTextures(z,ct.get(z.texture).__webglTexture,ct.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let Ht=z.depthTexture;if(zt.__boundDepthTexture!==Ht){if(Ht!==null&&ct.has(Ht)&&(z.width!==Ht.image.width||z.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");at.setupDepthRenderbuffer(z)}}let Xt=z.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(Ft=!0);let qt=ct.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Array.isArray(qt[gt])?xt=qt[gt][Tt]:xt=qt[gt],Dt=!0):z.samples>0&&at.useMultisampledRTT(z)===!1?xt=ct.get(z).__webglMultisampledFramebuffer:Array.isArray(qt)?xt=qt[Tt]:xt=qt,P.copy(z.viewport),q.copy(z.scissor),Y=z.scissorTest}else P.copy(G).multiplyScalar(S).floor(),q.copy(ft).multiplyScalar(S).floor(),Y=St;if(Tt!==0&&(xt=Ld),ut.bindFramebuffer(B.FRAMEBUFFER,xt)&&wt&&ut.drawBuffers(z,xt),ut.viewport(P),ut.scissor(q),ut.setScissorTest(Y),Dt){let zt=ct.get(z.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+gt,zt.__webglTexture,Tt)}else if(Ft){let zt=gt;for(let Xt=0;Xt<z.textures.length;Xt++){let qt=ct.get(z.textures[Xt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Xt,qt.__webglTexture,Tt,zt)}}else if(z!==null&&Tt!==0){let zt=ct.get(z.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,zt.__webglTexture,Tt)}T=-1},this.readRenderTargetPixels=function(z,gt,Tt,wt,xt,Dt,Ft,Vt=0){if(!(z&&z.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=ct.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Ft!==void 0&&(zt=zt[Ft]),zt){ut.bindFramebuffer(B.FRAMEBUFFER,zt);try{let Xt=z.textures[Vt],qt=Xt.format,Ht=Xt.type;if(!it.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}gt>=0&&gt<=z.width-wt&&Tt>=0&&Tt<=z.height-xt&&(z.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Vt),B.readPixels(gt,Tt,wt,xt,bt.convert(qt),bt.convert(Ht),Dt))}finally{let Xt=U!==null?ct.get(U).__webglFramebuffer:null;ut.bindFramebuffer(B.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(z,gt,Tt,wt,xt,Dt,Ft,Vt=0){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=ct.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Ft!==void 0&&(zt=zt[Ft]),zt)if(gt>=0&&gt<=z.width-wt&&Tt>=0&&Tt<=z.height-xt){ut.bindFramebuffer(B.FRAMEBUFFER,zt);let Xt=z.textures[Vt],qt=Xt.format,Ht=Xt.type;if(!it.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ee=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ee),B.bufferData(B.PIXEL_PACK_BUFFER,Dt.byteLength,B.STREAM_READ),z.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Vt),B.readPixels(gt,Tt,wt,xt,bt.convert(qt),bt.convert(Ht),0);let de=U!==null?ct.get(U).__webglFramebuffer:null;ut.bindFramebuffer(B.FRAMEBUFFER,de);let we=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await af(B,we,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ee),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Dt),B.deleteBuffer(ee),B.deleteSync(we),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(z,gt=null,Tt=0){let wt=Math.pow(2,-Tt),xt=Math.floor(z.image.width*wt),Dt=Math.floor(z.image.height*wt),Ft=gt!==null?gt.x:0,Vt=gt!==null?gt.y:0;at.setTexture2D(z,0),B.copyTexSubImage2D(B.TEXTURE_2D,Tt,0,0,Ft,Vt,xt,Dt),ut.unbindTexture()};let Dd=B.createFramebuffer(),Ud=B.createFramebuffer();this.copyTextureToTexture=function(z,gt,Tt=null,wt=null,xt=0,Dt=null){Dt===null&&(xt!==0?(ks("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Dt=xt,xt=0):Dt=0);let Ft,Vt,zt,Xt,qt,Ht,ee,de,we,_e=z.isCompressedTexture?z.mipmaps[Dt]:z.image;if(Tt!==null)Ft=Tt.max.x-Tt.min.x,Vt=Tt.max.y-Tt.min.y,zt=Tt.isBox3?Tt.max.z-Tt.min.z:1,Xt=Tt.min.x,qt=Tt.min.y,Ht=Tt.isBox3?Tt.min.z:0;else{let In=Math.pow(2,-xt);Ft=Math.floor(_e.width*In),Vt=Math.floor(_e.height*In),z.isDataArrayTexture?zt=_e.depth:z.isData3DTexture?zt=Math.floor(_e.depth*In):zt=1,Xt=0,qt=0,Ht=0}wt!==null?(ee=wt.x,de=wt.y,we=wt.z):(ee=0,de=0,we=0);let me=bt.convert(gt.format),Gt=bt.convert(gt.type),be;gt.isData3DTexture?(at.setTexture3D(gt,0),be=B.TEXTURE_3D):gt.isDataArrayTexture||gt.isCompressedArrayTexture?(at.setTexture2DArray(gt,0),be=B.TEXTURE_2D_ARRAY):(at.setTexture2D(gt,0),be=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,gt.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,gt.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,gt.unpackAlignment);let oe=B.getParameter(B.UNPACK_ROW_LENGTH),gn=B.getParameter(B.UNPACK_IMAGE_HEIGHT),ys=B.getParameter(B.UNPACK_SKIP_PIXELS),xn=B.getParameter(B.UNPACK_SKIP_ROWS),gr=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,_e.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,_e.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Xt),B.pixelStorei(B.UNPACK_SKIP_ROWS,qt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ht);let Se=z.isDataArrayTexture||z.isData3DTexture,Rn=gt.isDataArrayTexture||gt.isData3DTexture;if(z.isDepthTexture){let In=ct.get(z),en=ct.get(gt),hn=ct.get(In.__renderTarget),Wc=ct.get(en.__renderTarget);ut.bindFramebuffer(B.READ_FRAMEBUFFER,hn.__webglFramebuffer),ut.bindFramebuffer(B.DRAW_FRAMEBUFFER,Wc.__webglFramebuffer);for(let Bi=0;Bi<zt;Bi++)Se&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ct.get(z).__webglTexture,xt,Ht+Bi),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ct.get(gt).__webglTexture,Dt,we+Bi)),B.blitFramebuffer(Xt,qt,Ft,Vt,ee,de,Ft,Vt,B.DEPTH_BUFFER_BIT,B.NEAREST);ut.bindFramebuffer(B.READ_FRAMEBUFFER,null),ut.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(xt!==0||z.isRenderTargetTexture||ct.has(z)){let In=ct.get(z),en=ct.get(gt);ut.bindFramebuffer(B.READ_FRAMEBUFFER,Dd),ut.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ud);for(let hn=0;hn<zt;hn++)Se?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,In.__webglTexture,xt,Ht+hn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,In.__webglTexture,xt),Rn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,en.__webglTexture,Dt,we+hn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,en.__webglTexture,Dt),xt!==0?B.blitFramebuffer(Xt,qt,Ft,Vt,ee,de,Ft,Vt,B.COLOR_BUFFER_BIT,B.NEAREST):Rn?B.copyTexSubImage3D(be,Dt,ee,de,we+hn,Xt,qt,Ft,Vt):B.copyTexSubImage2D(be,Dt,ee,de,Xt,qt,Ft,Vt);ut.bindFramebuffer(B.READ_FRAMEBUFFER,null),ut.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Rn?z.isDataTexture||z.isData3DTexture?B.texSubImage3D(be,Dt,ee,de,we,Ft,Vt,zt,me,Gt,_e.data):gt.isCompressedArrayTexture?B.compressedTexSubImage3D(be,Dt,ee,de,we,Ft,Vt,zt,me,_e.data):B.texSubImage3D(be,Dt,ee,de,we,Ft,Vt,zt,me,Gt,_e):z.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Dt,ee,de,Ft,Vt,me,Gt,_e.data):z.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Dt,ee,de,_e.width,_e.height,me,_e.data):B.texSubImage2D(B.TEXTURE_2D,Dt,ee,de,Ft,Vt,me,Gt,_e);B.pixelStorei(B.UNPACK_ROW_LENGTH,oe),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,gn),B.pixelStorei(B.UNPACK_SKIP_PIXELS,ys),B.pixelStorei(B.UNPACK_SKIP_ROWS,xn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,gr),Dt===0&&gt.generateMipmaps&&B.generateMipmap(be),ut.unbindTexture()},this.initRenderTarget=function(z){ct.get(z).__webglFramebuffer===void 0&&at.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?at.setTextureCube(z,0):z.isData3DTexture?at.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?at.setTexture2DArray(z,0):at.setTexture2D(z,0),ut.unbindTexture()},this.resetState=function(){M=0,C=0,U=null,ut.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}};var{clamp:ph,damp:Ac,smoothstep:mh}=dn,Xf=[];function on(i,t,e,n){Xf.push(new Le(new j(i-e/2-.096,-2,t-n/2-.096),new j(i+e/2+.096,9,t+n/2+.096)))}for(let i of[-1,1]){on(i*2.946,-1.39,4.782,.44),on(i*.683,-1.837,.133,.76),on(i*5.19,-6.36,.25,10.2),on(i*2.65,-3.94,.5,.5),on(i*2.65,-6.42,.54,.64),on(i*3.84,-8.91,2.13,.69),on(7.88+i*1.505,.32,.25,3.06),on(7.88+i*.977,1.73,1.246,.424),on(7.88+i*.453,1.38,.097,.532);for(let t of[-1.19,1.83])on(-7.88+i*1.52,t,.28,.28)}on(0,-9.51,5.25,3.46);on(0,-5.88,2.75,1.29);on(7.88,-1.13,3.1,.25);on(-7.88,-.05,1.48,1.54);on(-2.68,2.32,1.02,1.02);var Cc=new Ri,Wf=new j;function gh(i,t,e,n){Cc.origin.set(i,1,t),Cc.direction.set(e,0,n).normalize();let s=Math.hypot(e,n);for(let r of Xf)Cc.intersectBox(r,Wf)&&(s=Math.min(s,Wf.distanceTo(Cc.origin)));return Math.max(.035,s-.024)}function qf(i){let t=0,e=0,n=0,s=0,r=()=>{t=s=e=n=0};function o(a,l,c,u,f,d,h){let m=i.aspect<.84,x=Math.abs(a-7.88)<1.29&&l<2.6,g=Math.abs(a)<5.28&&l<-.5,p=mh(l,5.3,12.45),y=x&&l<1.37&&Math.cos(u)>.885,w=g&&Math.abs(a)<.55&&l>-2.59,_=h==="tablets"||h==="incense"||h==="subscribe"||h==="history",R=1-mh(l,-4.3,-.49),M=(m?3.13:3.55)+p*.36,C=y?Math.max(.5,1.54-l):_?2.34:M-(M-2.35)*(g?R:0);e=Ac(e,y?m?.217:.36:h==="hall"?.44:h==="history"?.146:_?.33:0,5.5,d);let T=Math.cos(u),v=Math.sin(u),P=-v*C+T*e,q=T*C+v*e,Y=gh(a,l,P,q),tt=Math.hypot(P,q);t=t?Math.min(Y,Ac(t,Y,4.85,d)):Y;let et=y?0:1-mh(t,.45,1.97),W=(y?1.31:x?1.23:g&&!w?1.52:1.69+p*(m?.09:.246))-.38*et,S=y?-.36:h==="hall"?.006:x?-.147:_?-.244:g?-.125:-.077+p*(m?.064:.137),N=ph(S+f,-1.09,.53),J=ph(-Math.tan(N)*t,-.91,2.82),G=c+Math.max(1.12,W+J)+et*(x?.88:1.48);n=s?Ac(n,G,15,d):G,s=s?Ac(s,c+W,18,d):c+W;let ft=a+P*t/tt,St=l+q*t/tt,mt=ft>6.05&&ft<9.67&&St<2.64,O=y?2.254:mt?St>1.05?2.144:2.72:1/0,D=Math.abs(ft)<5.54&&St<.23?1.35:.89;i.position.set(ft,ph(n,D,O),St),i.rotation.order="YXZ",i.lookAt(a+T*e*t/tt,s,l+v*e*t/tt),i.updateMatrixWorld()}return{reset:r,update:o}}var{PI:Oe,sin:Kt,cos:ae,sqrt:Nx,abs:lr,min:Pc,max:hr,pow:Fx}=Math,an=2*Oe,pn=(i,t,e)=>new j(i,t,e),mo=(i,t,e)=>hr(0,Pc(1,(i-t)/(e-t))),xh=(i,t)=>Array.from({length:i},(e,n)=>t(n/(i-1))),Yf=(i,t)=>Math.sign(i)*Fx(lr(i),t),Rc=[-1,1],Bx=[[2582645,12639190,8988209],[4733795,15716520,12085588],[9454386,15184976,2372432],[3232066,13876611,9589034],[15126444,7951167,3236982],[3626112,10601941,7551040],[10771568,16768464,3818085],[8999716,15448138,1461066]],cn=16171353,_h=16773327,Ox=2234139,Ic=2004611,yh=14360857,zx=new Ce({vertexColors:!0,side:ue}),ds;function kx(){if(!ds){let t=new Uint8Array(4096);for(let n=0;n<1024;n++){let s=((n%32-15.5)**2+(Math.floor(n/32)-15.5)**2)/256;t.set([255,255,255,Math.round(140*hr(0,1-s)**2)],n*4)}let e=new Ln(t,32,32);e.magFilter=e.minFilter=Be,e.needsUpdate=!0,ds=new Zt(new De(.71,.54),new ve({color:3677739,map:e,transparent:!0,depthWrite:!1})),ds.rotation.x=-Oe/2,ds.position.y=.007,ds.name="Foot shadow"}let i=ds.clone();return i.material=ds.material.clone(),i}function Lc(i,t=0){let e=i==="player",n=i==="monk",s=i==="keeper",r=lr(Math.trunc(t)),o=r%6,a=e||!n&&!s&&(o===0||o===4),l=s||!n&&!e&&o===2,c=!n&&!e&&!s&&(o===1||o===5),[u,f,d]=e?[13836315,_h,9377055]:n?[r%2?13394970:15181365,16106080,9971732]:s?[r%2?3561025:2506323,14983750,7682605]:Bx[(r*3+Math.floor(r/6))%8],h=[2431259,2892841,3942434,3547171,2170923][r%5],m=e?16765614:[15116923,16568754,14193e3,16434068][r%4],x=e?2107715:n?7287837:2631476,g=e?4464674:n?4994864:3877159,p=new ge;p.name=i+" "+r,p.add(kx());let y=[],w=[],_=[],R=[],M=[],C=[],U=new kt,T=.607,v=.332,P=.057,q=1.005;function Y(at,ht,pt,A,b){let F=new qs;return F.name=ht,F.userData.index=y.length,F.userData.rest=pn(pt,A,b),F.position.copy(F.userData.rest),at&&(F.position.sub(at.userData.rest),at.add(F)),y.push(F),F}let tt=Y(null,"Pelvis",0,0,0),et=Y(tt,"Torso",0,T,0),L=Y(et,"Head",0,1.103,0),W=Y(et,"Scarf",.08,1.023,.123),S=Y(et,"Coat hem",0,.834,.068),N=Rc.map(at=>{let ht=Y(tt,"Thigh",at*.082,T,0),pt=Y(ht,"Shin",at*.082,v,0),A=Y(pt,"Foot",at*.082,P,0),b=Y(et,"Shoulder",at*.163,q,0),F=Y(b,"Elbow",at*.163,.806,0),rt=Y(F,"Wrist",at*.163,.612,0);return{s:at,thigh:ht,shin:pt,foot:A,upper:b,elbow:F,hand:rt}}),J=Y(tt,"Broom",0,0,0),G=Y(tt,"Mallet",0,0,0);function ft(at,ht,pt,A,b,F,rt=!0){let k=w.length/3,E=rt?pt:pt+1;U.set(ht);for(let H=0;H<=A;H++)for(let Z=0;Z<E;Z++){let X=Z/pt,lt=H/A,nt=b(X,lt,H),Mt=F?F(X,lt,nt):1,Et=k+H*E+Z,bt=k+H*E+(Z+1)%E;w.push(...nt),_.push(U.r*Mt,U.g*Mt,U.b*Mt);let yt=typeof at=="function"?at(X,lt,nt):at;if(Array.isArray(yt)){let[Pt,ot,At]=yt;R.push(Pt.userData.index,ot.userData.index,0,0),M.push(1-At,At,0,0)}else R.push(yt.userData.index,0,0,0),M.push(1,0,0,0);Z<pt&&H<A&&C.push(Et,bt,Et+E,bt,bt+E,Et+E)}}let St=(at,ht)=>.68+.32*ht;function mt(at,ht,pt,A=e?18:10,b=St){ft(at,ht,A,pt.length-1,(F,rt,k)=>{let[E,H,Z=H,X=0,lt=0,nt=1]=pt[k];return[lt+H*Yf(Kt(an*F),nt),E,X+Z*Yf(ae(an*F),nt)]},b)}function O(at,ht,[pt,A,b],F,rt=F,k=F,E=e?10:7,H=4){ft(at,ht,E,H,(Z,X)=>{let lt=an*Z,nt=Oe*(X-.5);return[pt+F*Kt(lt)*ae(nt),A+rt*Kt(nt),b+k*ae(lt)*ae(nt)]},St)}function D(at,ht,pt,A,b=5){let F=pt.map((rt,k)=>{let E=pt[hr(k-1,0)],H=pt[Pc(k+1,pt.length-1)],Z=pn(H[0]-E[0],H[1]-E[1],H[2]-E[2]).normalize(),X=pn().crossVectors(Z,lr(Z.z)>.94?pn(0,1,0):pn(0,0,1)).normalize();return[X,pn().crossVectors(Z,X)]});ft(at,ht,b,pt.length-1,(rt,k,E)=>{let[H,Z]=F[E],X=typeof A=="function"?A(k):A;return pn(...pt[E]).addScaledVector(H,X*Kt(an*rt)).addScaledVector(Z,X*ae(an*rt)).toArray()})}for(let{s:at,foot:ht,thigh:pt,shin:A,upper:b,elbow:F,hand:rt}of N){let k=at*.082,E=at*.163,H=n?12097908:e?3160139:x;mt(ht,2366492,[[0,.044,.09,-.026,k,.7],[.018,.05,.094,-.026,k,.7]],8),mt(ht,g,[[.017,.05,.094,-.026,k,.68],[.049,.049,.093,-.026,k,.75],[.071,.047,.059,-.003,k],[.102,.044,.045,0,k]],10),mt(A,g,[[.057,.044,.046,0,k],[.133,.047,.05,0,k],[.209,.056,.055,0,k]],8),mt(A,n?f:9855557,[[.18,.058,.06,0,k],[.212,.061,.062,0,k]],8),mt((nt,Mt,Et)=>[A,pt,mo(Et[1],.291,.376)],H,[[.188,.052,.052,0,k],[.235,.061,.061,0,k],[.31,.063,.066,0,k],[.344,.068,.071,-.003,k],[.465,.078,.086,0,k],[.615,.075,.091,0,k]],9);let Z=e?3228760:n?u:s?6636083:u,X=n?.086:.064;mt((nt,Mt,Et)=>[F,b,mo(Et[1],.769,.839)],Z,[[.604,.041,.043,0,E],[.64,X,X,0,E],[.697,X+.004,X+.006,0,E],[.785,X,X+.005,0,E],[.823,X+.001,X+.01,0,E],[.945,.071,.074,0,E],[1.008,.062,.06,0,E],[1.047,.015,.012,0,E]],9),mt(F,n?d:f,[[.612,.052,.051,0,E],[.643,X+.001,X+.002,0,E]],9),(e||n)&&mt(F,cn,[[.652,X+.002,X+.003,0,E],[.66,X+.003,X+.004,0,E]],9);let lt=n||s?m:e?5713444:5650477;mt(rt,lt,[[.512,.007,.016,0,E],[.526,.021,.032,0,E],[.563,.026,.043,0,E],[.605,.025,.03,0,E],[.629,.024,.023,0,E]],8),O(rt,lt,[E-at*.012,.572,-.036],.016,.028,.016,6,3)}mt(et,e?2832457:u,[[.566,.129,.098],[.66,.134,.109],[.74,.142,.11],[.87,.152,.121],[.986,.176,.107],[1.035,.151,.088],[1.07,.066,.06],[1.078,.002,.002]]),mt(et,m,[[1.008,.053],[1.16,.057]],9);let I=n?.183:e?.381:s?.446:[.365,.47,.339,.546][r%4],V=(at,ht)=>{let pt=an*at,A=Kt(7*pt+.65*ht)*.009*(1-ht),b=(1-ht)**1.3;return[(.154+.064*b+A)*Kt(pt),I+(.782-I)*ht+.011*ae(pt*4)*(1-ht),(.119+.075*b+A)*ae(pt)]},$=(at,ht,pt)=>pt[1]>.61?[et,tt,mo(.785-pt[1],0,.155)]:[tt,N[pt[0]<0?0:1].thigh,.88*mo(lr(pt[0]),0,.06)];if(ft($,e?3229275:n?15703336:u,e?27:19,5,V,(at,ht)=>.72+.18*ht+.1*Kt(7*at*an+.65*ht)),ft($,e?f:d,e?27:19,1,(at,ht)=>{let[pt,A,b]=V(at,.02+.052*ht);return[pt*1.015,A,b*1.015]}),mt(et,n?d:g,[[.727,.172,.139],[.797,.17,.136]]),!n){D(et,f,[[.077,1.039,-.081],[.046,.969,-.109],[-.113,.82,-.087]],.012);for(let at=0;at<3;at++)O(et,e?cn:f,[0,.831+at*.057,-.123],.011,.01,.008,5,3)}if(n){ft(et,d,16,4,(ht,pt)=>{let A=(ht-.5)*an;return[(.157+.013*pt)*Kt(A),.756+.167*pt-.108*pt*Kt(A),(.129+.004*pt)*ae(A)]},(ht,pt)=>.7+.16*Kt(ht*6*Oe+2*pt)+.19*pt);let at=xh(17,ht=>[.137*ae(Oe*ht),1.048-.187*Kt(Oe*ht),-.091-.07*Kt(Oe*ht)]);D(et,4332562,at,.007,4),at.forEach((ht,pt)=>O(et,pt===8?cn:5251096,ht,.017,.017,.017,5,3))}else mt(et,e?16772817:f,[[1.015,.145,.119],[1.041,.167,.138],[1.089,.15,.126],[1.128,.094,.085],[1.113,.054,.051]],e?21:13);mt(L,m,[[1.092,.017,.027,-.035],[1.111,.061,.065,-.027],[1.151,.091,.088,-.018],[1.203,.104,.106,-.006],[1.253,.105,.11,0],[1.303,.086,.096,.003],[1.329,.05,.054,.005],[1.343,.001,.001,.006]],e?22:14);for(let at of Rc)O(L,m,[at*.103,1.182,0],.017,.027,.017),O(L,Ox,[at*.041,1.194,-.103],.008,.012,.006,6,4),D(L,h,[[at*.019,1.218,-.111],[at*.044,1.224,-.104],[at*.069,1.219,-.086]],.004,4),e&&O(L,cn,[at*.11,1.149,.004],.007,.013,.007);if(O(L,m,[0,1.165,-.105],.009,.012,.012),D(L,10440254,[[-.022,1.144,-.098],[0,1.14,-.102],[.022,1.144,-.098]],.003,4),!n){ft(L,h,e?24:15,7,(at,ht)=>{let pt=at*an,A=hr(0,-ae(pt)),b=1.125+.123*A**.43+.015*Kt(3*pt)*A,F=Math.asin((b-1.222)/.146),rt=F+ht*(Oe*.5-F),k=(ae(rt)+.112*(1-ht)**2)*(l?.922:1);return[.119*Kt(pt)*k,1.222+(l?.093:c?.118:.146)*Kt(rt),.005+.128*ae(pt)*k]},St);for(let at of Rc)D(L,h,[[at*.078,1.279,-.063],[at*.096,1.218,-.051],[at*.1,1.177,-.047],[at*.088,1.12,-.062]],ht=>.016*(1-ht)+.002)}if(a){if(O(L,h,[0,1.337,.059],.076,.072,.073,13,7),D(L,d,[[-.071,1.321,.113],[0,1.314,.135],[.071,1.327,.111]],.012),D(L,cn,[[-.109,1.357,.1],[.11,1.322,.12]],.005),O(L,Ic,[.106,1.322,.12],.014),e){D(L,cn,[[.094,1.329,.119],[.103,1.246,.116]],.0028),O(L,yh,[.103,1.241,.116],.009,.014,.009);for(let at=-3;at<=3;at++)D(L,3942696,xh(8,ht=>{let pt=1.248-1.65*ht,A=at*(.14+.104*ht),b=ae(pt)+.08*ht*ht;return[.121*Kt(A)*b,1.222+.146*Kt(pt),.005+.131*ae(A)*b]}),ht=>.0041*Kt(Oe*ht)**.46)}}else c?(mt(L,f,[[1.247,.136,.148],[1.294,.133,.143],[1.345,.096,.108],[1.378,.04,.042],[1.38,0]]),mt(L,d,[[1.221,.141,.15],[1.274,.141,.154]]),O(L,f,[0,1.379,.007],.033)):l&&(mt(L,12948564,[[1.237,.214],[1.258,.214],[1.358,.061],[1.372,.021],[1.373,0]],16),mt(L,d,[[1.234,.219],[1.252,.217]],16));if(e){let at=(A,b,F=0)=>{let rt=(A-.5)*5.94,k=.021*Kt(b*Oe)+F;return[(.236-.083*b+k)*Kt(rt),.903+.142*b+.027*ae(2*rt)*(1-b),.012+(.164-.044*b+k)*ae(rt)]};ft(et,12722203,35,5,(A,b)=>at(A,b),St,!1),ft(et,cn,35,1,(A,b)=>at(A,.028+.052*b,.003),null,!1),D(et,cn,[[-.059,1.028,-.139],[0,1.002,-.156],[.059,1.028,-.139]],.006),O(et,cn,[0,1.001,-.156],.025,.025,.01),O(et,Ic,[0,1.001,-.164],.016,.016,.008);let ht=(A,b,F=0)=>{let rt=(A-.5)*(3.87+.75*b),k=1-b,E=(.018*ae(8*rt-.51*b)+.007*Kt(14*rt))*k;return[(.16+.128*k**.74+E+F)*Kt(rt),.464+.592*b+.095*k*lr(A*2-1)**2+.013*k*ae(8*rt),.025+(.099+.103*k+E+F)*ae(rt)+.079*k]},pt=(A,b,F)=>[et,S,mo(.911-F[1],0,.25)];ft(pt,u,44,12,(A,b)=>ht(A,b),(A,b)=>.77+.15*ae(8*(A-.5)*(3.87+.75*b)-.51*b)+.12*b,!1);for(let[A,b,F]of[[0,.037,d],[.037,.012,cn],[.095,.006,cn]])ft(pt,F,44,2,(rt,k)=>ht(rt,A+k*b,.003),null,!1);for(let A of[0,1])D(pt,d,xh(10,b=>ht(A,b)),.009);for(let A=0;A<20;A++){let b=ht((A+.5)/20,.067,.006);O(S,cn,b,.007,.011,.006,5,3)}D(pt,g,[[.144,1.019,-.029],[.072,.95,-.105],[-.092,.824,-.104],[-.186,.706,.018],[-.197,.686,.157],[-.183,.732,.259],[-.053,.825,.229],[.039,.94,.187],[.084,.985,.151],[.111,1.053,.106]],.019,7),mt(S,8402206,[[.568,.073,.031,.292,-.183,.55],[.58,.09,.043,.277,-.183,.5],[.709,.094,.044,.245,-.183,.5],[.727,.086,.037,.244,-.183,.5],[.737,0,0,.236,-.183]],16),mt(S,11822898,[[.646,.091,.046,.272,-.183,.43],[.713,.097,.049,.257,-.183,.43],[.738,.087,.028,.241,-.183,.55]],16),O(S,cn,[-.183,.646,.319],.021,.023,.007),O(S,Ic,[-.183,.646,.325],.012,.014,.004),D(S,cn,[[-.249,.686,.282],[-.25,.604,.326],[-.26,.562,.321]],.003),O(S,yh,[-.26,.566,.324],.011,.024,.011);for(let[A,b,F]of[[.53,.39,1],[.612,.296,.66],[.47,.258,.51]]){for(let rt=0;rt<5;rt++)ft(pt,16233286,5,4,(k,E)=>{let H=rt*an/5+.29,Z=(k-.5)*.026*F*Kt(E*Oe)**.53;return ht(A+.033*F*E*Kt(H)+Z*ae(H),b+.064*F*E*ae(H)-Z*1.55*Kt(H),.006)},null,!1);O(S,_h,ht(A,b,.012),.009*F,.009*F,.006,6,3)}for(let A=0;A<18;A++){let b=an*A/18;O(et,_h,[.147*Kt(b),1.051+.009*Kt(4*b),.122*ae(b)],.049,.045,.046,9,5)}for(let A of Rc)ft(W,A<0?d:yh,5,12,(b,F)=>[.08+.068*F+.043*Kt(F*4)+A*F*.039+(b-.5)*.061,1.07-F*(A>0?.34:.261)+.034*Kt(b*Oe)*F,.12+.145*F+.026*Kt(Oe*F)+.012*ae(an*b)+A*.012],St,!1);O(et,cn,[.077,1.056,.161],.031,.031,.015),O(et,Ic,[.077,1.056,.173],.021,.021,.01)}mt(J,10314290,[[.16,.014],[1.26,.013]],6),mt(J,12028242,[[0,.13,.048],[.11,.103,.041],[.24,.034,.029]],9),mt(J,d,[[.184,.069,.037],[.219,.053,.035]],8),mt(G,8671282,[[0,.013],[.36,.011]],6),O(G,13795894,[0,.352,0],.042,.044,.059,8);let st=new $t;st.setAttribute("position",new Bt(w,3)),st.setAttribute("color",new Bt(_,3)),st.setAttribute("skinIndex",new Yi(R,4)),st.setAttribute("skinWeight",new Bt(M,4)),st.setIndex(C),st.computeVertexNormals();let _t=new Gr(st,zx.clone());_t.add(tt),_t.bind(new Wr(y)),_t.boundingSphere=new fn(pn(0,.69,0),1.35),p.add(_t);let vt=pn(0,-1,0),B=pn(),K=pn(),Q=pn(0,1,0),it=pn(),ut=pn(),dt=new $e;function ct(at=0,ht=0,pt=0,A="idle"){let b=A==="pray"||A==="bow",F=A==="sweep",rt=A==="strike",k=A==="talk",E=at+r*1.731,H=A==="bow"?.42+.18*ae(at*2.75):0,Z=Kt(ht)*pt,X=ae(ht)*pt,lt=.004*Kt(E*2.47),nt=-.006-.061*X**2-.006*pt+.002*lr(Z)+lt;tt.position.y=nt,et.rotation.set(-.034*pt-H-(F?.13:0),.112*X,-.047*Z),L.rotation.set((b?-.13:0)+.025*Kt(E*2.46)+(k?.081*ae(E*5):0),(e?.033:.133)*Kt(E*1.72)-.057*X,.033*Kt(E*2)),W.rotation.set(-.05-.16*pt+.088*Kt(E*3),.14*Kt(E*2.1),.14*X),S.rotation.set(-.08*pt-.03*Kt(E*2.54),.113*X,.046*Z),J.scale.setScalar(F?1:0),G.scale.setScalar(rt?1:0);let Mt=-.285+.256*Kt(at*2.56);F&&(J.position.set(Mt,-nt+.021,-.4),J.quaternion.setFromUnitVectors(Q,ut.set(.094-Mt,.916,.19).normalize()));for(let{s:Et,thigh:bt,shin:yt,foot:Pt,upper:ot,elbow:At,hand:It}of N){let Ut=((ht+(Et>0?Oe:0))%an+an)%an/Oe,Rt=Ut<=1?2*Ut-1:ae((Ut-1)*Oe),Ct=Ut<=1?0:-Kt(Oe*Ut)*pt,Ot=.232*pt*Rt,Wt=T-P+nt-.123*Ct,ce=Math.acos(Pc(1,Math.hypot(Ot,Wt)/.55));bt.rotation.x=Math.atan2(-Ot,Wt)+ce,yt.rotation.x=-2*ce,Pt.rotation.x=-bt.rotation.x-yt.rotation.x-.21*Ct;let te=Et*(.216+pt*.071*hr(0,Rt)),Ye=.656+.045*pt,ke=-.078+Ot*.59;b?(te=Et*.022,Ye=.919,ke=-.241):k&&Et>0?(te=.257+.067*Kt(E*2.23),Ye=.845+.07*Kt(at*4),ke=-.265):F?(it.set(0,(Et===1?.928:.741)/(1-2*J.quaternion.z**2-2*J.quaternion.x**2),0).applyQuaternion(J.quaternion).add(J.position),it.y-=T,it.applyQuaternion(dt.copy(et.quaternion).invert()),te=it.x,Ye=it.y+T,ke=it.z):rt&&Et>0&&(te=.124,Ye=.854+.103*ae(at*6),ke=-.279),K.set(te-Et*.163,Ye-q,ke);let Fi=Pc(.392,K.length());K.normalize(),B.set(Et*.61,-.97,.7).addScaledVector(K,-K.dot(B)).normalize();let Zn=(Fi*Fi+.199**2-.194**2)/(2*Fi);B.multiplyScalar(Nx(hr(0,.199**2-Zn**2))).addScaledVector(K,Zn),K.multiplyScalar(Fi).sub(B),ot.quaternion.setFromUnitVectors(vt,B.normalize()),At.quaternion.setFromUnitVectors(vt,K.normalize()),It.quaternion.copy(At.quaternion).invert(),At.quaternion.premultiply(dt.copy(ot.quaternion).invert()),b?It.quaternion.multiply(dt.setFromAxisAngle(ut.set(1,0,0),Oe-.145)):It.quaternion.multiply(dt.setFromAxisAngle(ut.set(1,0,0),k||F||rt?1.37:.42)),rt&&Et===1&&(G.position.set(te,Ye-T,ke).applyQuaternion(et.quaternion),G.position.y+=T,G.rotation.x=-1.274+.56*ae(6*at))}}return ct(),{root:p,animate:ct}}var{clamp:Mh,damp:vh,smoothstep:Zf}=dn,Dc=Math.PI;function go(i,t){if(t>=4.33&&t<=12)return .59*Math.sin((t-4.33)*Dc/7.67)-.016;if(Math.abs(i)>5.59)return .57*Mh((3.18-t)/.71,0,1);let e=Mh((1.34-t)/1.43,0,1);return(Math.abs(i)<1.99||t<-.09?e:0)+(t<-1.46?.042:0)}var Vx={gate:["\u77E5\u5BA2\u50E7 \xB7 \u660E\u5DDD","Greeter \xB7 Mingchuan","\u96EA\u521A\u505C\u4E86\u4E00\u9635\u3002\u6CBF\u6865\u76F4\u8D70\uFF0C\u7A7F\u8FC7\u90A3\u4E24\u6247\u6731\u95E8\uFF0C\u5C31\u80FD\u542C\u89C1\u6728\u9C7C\u58F0\u3002","Cross the bridge and walk through the red doors to find the wooden fish.","hall","\u5E26\u6211\u5165\u6BBF","Take me inside"],incense:["\u9999\u706F\u5E08 \xB7 \u51C0\u8FDC","Lamp keeper \xB7 Jingyuan","\u4E09\u652F\u9999\u540C\u71C3\uFF0C\u62B5\u5341\u58F0\u6728\u9C7C\u3002\u613F\u4F60\u4ECA\u5929\u5199\u7684\u4EE3\u7801\uFF0C\u4E00\u6B21\u5C31\u8FC7\u3002","One offering is worth ten wooden fish taps. May your code pass on the first try.","incense","\u53BB\u4E0A\u9999","Offer incense"],bell:["\u5B88\u949F\u4EBA \xB7 \u677E\u5E74","Bell keeper \xB7 Songnian","\u5DE6\u8FB9\u949F\u697C\u91CC\u80FD\u8BA2\u91CD\u7F6E\u63D0\u9192\u3002\u767B\u8BB0\u597D\uFF0C\u51FA\u4E86\u5C71\u95E8\u4E5F\u80FD\u6536\u5230\u6D88\u606F\u3002","Set up reset alerts in the bell tower to hear the news even after you leave.","subscribe","\u53BB\u949F\u697C","See the bell"],tile:["\u4E66\u751F \xB7 \u6C88\u781A","Scholar \xB7 Shen Yan","\u5927\u6BBF\u53F3\u624B\u6709\u5757\u83B2\u82B1\u7816\u3002\u628A\u540D\u5B57\u5199\u5728\u80CC\u9762\uFF0C\u4E0B\u6B21\u7528\u540C\u4E00\u4E2A\u6D4F\u89C8\u5668\u6765\uFF0C\u8FD8\u80FD\u7FFB\u51FA\u6765\u770B\u3002","There\u2019s a lotus tile on the right. Your inscription stays in this browser.","tile","\u627E\u83B2\u82B1\u7816","Find the tile"],book:["\u5178\u7C4D\u5E08 \xB7 \u4E86\u95FB","Archivist \xB7 Liaowen","\u4E0A\u4E00\u6B21\u662F\u4EC0\u4E48\u65F6\u5019\u91CD\u7F6E\u7684\uFF1F\u4E1C\u8FB9\u7684\u85CF\u7ECF\u9601\u91CC\uFF0C\u5377\u9996\u8BB0\u7740\u6BCF\u6B21\u516C\u544A\u7684\u51FA\u5904\u3002","The eastern archive holds past reset announcements and their sources.","history","\u53BB\u770B\u8BB0\u5F55","Browse records"],tablets:["\u9999\u5BA2 \xB7 \u963F\u6674","Pilgrim \xB7 Qing","\u6211\u6BCF\u5E74\u90FD\u6765\u627E\u300C\u56DB\u5B63\u5E73\u5B89\u300D\u90A3\u4E00\u5757\u3002\u4F60\u60F3\u9009\u54EA\u56DB\u4E2A\u5B57\uFF1F","I look for the blessing of peace in all seasons every winter. Which would you choose?","tablets","\u53BB\u770B\u7948\u798F\u724C","Find blessings"],wish:["\u5C0F\u5E08\u7236 \xB7 \u89C9\u5B89","Novice \xB7 Juean","\u6728\u9C7C\u6572\u4E00\u58F0\uFF0C\u8BB0\u4E00\u613F\u3002\u91CD\u7F6E\u5361\u4E00\u5F20\u4E5F\u4E0D\u4F1A\u5C11\u3002","The wooden fish counts wishes. It never uses your reset credits.","hall","\u53BB\u6572\u6728\u9C7C","Tap the woodfish"],bridge:["\u770B\u96EA\u4EBA \xB7 \u963F\u68E0","Snow watcher \xB7 Tang","\u8D70\u5230\u6865\u5934\u518D\u8F6C\u8EAB\u770B\u3002\u96EA\u628A\u4E09\u5C42\u5C4B\u6A90\u90FD\u63CF\u767D\u4E86\uFF0C\u7EA2\u6885\u6B63\u5F00\u5462\u3002","Look up from the bridge. The snow outlines all three roofs above the plum blossoms.","gate","\u53BB\u6865\u5934","See the bridge"]};function Hx(i,t,e,n){return i+Math.atan2(Math.sin(t-i),Math.cos(t-i))*(1-Math.exp(-n*e))}function Jf(i,t){let e=[],n=document.documentElement.lang!=="en",s=new ge;s.name="Winter pilgrims",i.add(s);let r=0,o=null,a=null;function l(_,R,M,C,U,T,v=[]){let P=e.length,q=Lc(_,P+1),Y=.829+P*137%17*.013;q.root.scale.setScalar(Y),q.root.name=_+" "+(P+1);let tt=[];q.root.traverse(et=>{if(!et.isMesh)return;let L=et.material;tt.push([L,L.opacity,L.transparent,L.depthWrite])}),s.add(q.root),e.push({actor:q,x:R,z:M,px:R,pz:M,face:C,yaw:C,gesture:U,story:T,scale:Y,route:[[R,M],...v],to:1,speed:.56+P%5*.074,wait:P%3*.24,phase:P*2.339,step:0,pace:0,paints:tt,alpha:1})}l("monk",1.09,11.16,-2.38,"bow","gate"),l("visitor",-.94,9.82,0,"idle","bridge",[[-.94,6.52],[-.95,10.98]]),l("visitor",.846,6.35,Dc,"idle","book",[[.85,9.74],[.87,5.19]]),l("visitor",-1.13,5.47,-Dc/2,"idle","bridge"),l("keeper",-1.29,13.51,.83,"sweep","gate"),l("visitor",1.29,14.73,-.21,"idle","bridge",[[1.34,16.38]]),l("visitor",-1.05,16.37,.1,"idle","tablets",[[-1.06,14.48]]),l("monk",-3.73,2.79,1.82,"pray","incense"),l("visitor",-1.67,2.71,-1.15,"pray","incense"),l("visitor",-3.61,3.82,.41,"pray","tablets"),l("visitor",-5.62,3.7,Dc/2,"idle","bell",[[-4.24,3.57],[-6.15,3.58]]),l("monk",-6.88,2.22,2.39,"talk","bell"),l("keeper",-8.96,2.07,1.14,"idle","bell"),l("visitor",-8.65,3.61,-.19,"bow","bell"),l("visitor",-9.48,3.72,.57,"idle","bridge"),l("visitor",1.45,3.08,1.51,"idle","book",[[4.18,3.27],[2,3.36]]),l("visitor",3.81,3.86,-.91,"talk","tile"),l("monk",3.08,2.79,-.97,"sweep","gate"),l("visitor",5.27,3.48,1.48,"idle","book",[[7.17,3.62]]),l("keeper",6.79,2.18,2.49,"talk","book"),l("visitor",8.85,2.22,-2.32,"idle","book"),l("visitor",9.05,3.69,-.36,"bow","book"),l("visitor",1.19,.98,0,"idle","wish",[[1.19,-.53],[1.18,1.58]]),l("visitor",-1.31,.27,0,"pray","tablets"),l("monk",-1.52,-.769,2.59,"bow","wish"),l("visitor",2.78,-.79,-1.4,"talk","tile"),l("visitor",3.49,-.74,-1.71,"idle","bridge"),l("visitor",-3.64,-.73,1.73,"idle","gate",[[-2.47,-.68]]);let c=e.length;l("monk",-1.72,-4.41,.23,"pray","wish"),l("visitor",-1.72,-3.48,.36,"pray","tablets"),l("visitor",1.735,-4.25,-.36,"pray","tile"),l("monk",1.72,-5.06,-.38,"bow","wish"),l("keeper",3.62,-3.52,-1.03,"idle","tile",[[3.68,-5.97]]),l("visitor",4.14,-6.74,-.19,"pray","tablets"),l("visitor",-3.43,-7.54,.17,"pray","tablets"),l("visitor",-4.12,-6.83,.23,"bow","tablets"),l("monk",-3.38,-5.16,.37,"idle","wish",[[-3.35,-3.02]]),l("visitor",7.04,.82,.94,"idle","book"),l("monk",-8.97,.45,1.65,"pray","bell");function u(_,R){let M=_.x-R.position.x,C=_.z-R.position.z;return gh(R.position.x,R.position.z,M,C)>=Math.hypot(M,C)-.12}let f=t?.querySelector("[data-greet]"),d=t?.querySelector(".pilgrim-chat");t&&(t.dataset.pilgrims=String(e.length));let h=new j,m=new j,x=new j;function g(){o=null,d&&(d.hidden=!0)}function p(_=a){if(!_||!t)return;o=_;let R=Vx[_.story];d.querySelector("strong").textContent=R[n?0:1],d.querySelector("p").textContent=R[n?2:3];let M=d.querySelector("[data-lead]");M.textContent=R[n?5:6]+"\u3000\u203A",M.onclick=()=>{g(),t.querySelector('[data-walk="'+R[4]+'"]').click()},f.hidden=!0,d.hidden=!1}t&&(d.querySelector("[data-bye]").onclick=g);function y(_,R,M,C){r+=_,a=null;let U=1/0;M&&x.subVectors(R.position,M).normalize();for(let T=0;T<e.length;T++){let v=e[T],{actor:P,route:q}=v;if(T>=c&&!C){P.root.visible=!1;continue}let Y=o===v,tt=v.x,et=v.z,L=v.face;if(q.length>1&&!Y){v.wait-=_;let[I,V]=q[v.to],$=I-v.px,st=V-v.pz,_t=Math.hypot($,st);if(L=Math.atan2($,-st),v.wait<=0){let vt=Math.min(_*v.speed/Math.max(1e-4,_t),1)*Math.max(0,Math.cos(v.yaw-L));v.px+=$*vt,v.pz+=st*vt,_t<.021&&(v.to=(v.to+1)%q.length,v.wait=1.55+T%4)}}let W=v.px,S=v.pz,N=M?M.x-W:0,J=M?M.z-S:0,G=Math.hypot(N,J);if(M&&G<.86&&!Y){let I=(.86-G)*.86;W-=N/Math.max(G,.01)*I,S-=J/Math.max(G,.01)*I*.42,S>4.27&&S<12&&(W=Mh(W,-1.21,1.21))}v.x=vh(v.x,W,9,_),v.z=vh(v.z,S,9,_);let ft=Math.hypot(v.x-tt,v.z-et);Y&&(L=Math.atan2(M.x-v.x,v.z-M.z)),v.yaw=Hx(v.yaw,L,5.7,_),v.step+=ft*6.47,v.pace=vh(v.pace,_?Math.min(1,ft/_/.57):0,10,_);let St=go(v.x,v.z);T>=c&&Math.abs(v.x)<2&&(St=1.236),Math.abs(v.x)<1.75&&v.z>-.11&&v.z<1.37&&(St=Math.max(St,(6-Math.floor((v.z+.215)/.25))/6)),P.root.position.set(v.x,St,v.z),P.root.rotation.y=-v.yaw;let mt=1;if(M){m.set(v.x,St+.84,v.z).sub(M);let I=m.dot(x),V=m.length();if(I>0&&I<R.position.distanceTo(M)+.3){let $=m.addScaledVector(x,-I).length();mt=Zf($,.27,.75)}mt=Math.min(mt,Zf(V,.28,.61)),(v.z<-1.39&&M.z>-.3||v.z>-1.39&&M.z<-2.32&&Math.cos(R.rotation.y)>.48)&&(mt=0)}if(v.alpha!==mt){v.alpha=mt;for(let[I,V,$,st]of v.paints)I.opacity=V*mt,I.transparent=$||mt<1,I.depthWrite=st&&mt===1}if(P.root.visible=mt>.025,!P.root.visible||(P.animate(r+v.phase,v.step,v.pace,Y?"talk":v.gesture),!M||o||G>2.88||G<.49||mt<.93||Math.abs(M.y-St-.9)>.81)||M.z<-1.39!=v.z<-1.39)continue;let O=h.set(v.x,St+1.56*v.scale,v.z).project(R),D=G+Math.abs(O.x)*.66;D<U&&Math.abs(O.x)<.815&&O.y<.596&&O.y>-.34&&O.z<1&&O.z>0&&u(v,R)&&(U=D,a=v,f.style.left=(O.x+1)*50+"%",f.style.top=(1-O.y)*50+"%")}f&&(f.hidden=!a)}function w(_,R){for(let M of e){if(M.alpha<.81||!M.actor.root.visible)continue;let C=M.actor.root.position;if(C.distanceTo(R)>3.21||C.z<-1.4!=R.z<-1.4)continue;if(_.distanceToPoint(m.set(C.x,C.y+.94*M.scale,C.z))<.33&&u(M,{position:_.origin}))return M}}return{update:y,talk:p,pick:w,dismiss:g,get speaking(){return!!o},get near(){return a}}}function Gx(i,t){let n=new Uint8Array(65536);for(let r=0;r<128;r++)for(let o=0;o<128;o++){let a=2*(o+.5)/128-1,l=2*(r+.5)/128-1,c=Math.min(1,Math.hypot(a,l)),u=(w,_,R,M)=>Math.exp(-(((a-w)/R)**2+((l-_)/M)**2)),f=4*(o+r*128),d=.72+.25*l-.085*a-.17*c*c+.22*u(-.32,.2,.52,.53),h=.4*u(-.35,.45,.225,.18)+.47*u(-.41,.47,.106,.099)+.35*u(.77,.15,.105,.43)+.44*u(.24,.86,.49,.063),m=.32*u(.13,-.78,.7,.11)+.15*u(-.85,-.03,.1,.44),x=.54*Math.pow(c,14),g=d+(i?h+m+x:(h+x+m)*.27),p=.77+.16*l-.08*a-.16*c*c+.15*u(-.3,.25,.67,.47)+.5*h+.38*m+.29*x,y=t?[56+233*p,3+224*p,-49+176*p+90*h]:i?[51+228*g,-22+234*g,-74+190*g+90*h]:[43+211*g,22+221*g,16+224*g];for(let w=0;w<3;w++)n[f+w]=Math.max(0,Math.min(255,y[w]));n[f+3]=255}let s=new Ln(n,128,128);return s.colorSpace=ne,s.minFilter=s.magFilter=Be,s.needsUpdate=!0,new so({matcap:s,vertexColors:!0,side:ue})}function $f(){return jf(!0)}function Kf(){return jf(!1)}function jf(i){let t=new ge;t.name=i?"Cat abbot":"Sakyamuni";let{PI:e,sin:n,cos:s,sqrt:r,pow:o,abs:a,max:l}=Math,c=2*e,u=[-1,1],f=(I,V,$)=>new j(I,V,$),d=(I,V)=>Math.sign(I)*o(a(I),V),h=(I,V)=>Array.from({length:I},($,st)=>V(st/(I-1))),m=(I,V,$)=>I+(V-I)*$,x=16775121,g=15905876,p=11889454,y=16777212,w=13974562,_=9052185,R=3478803,M=1406315,C=0,U=1,T=2,v=3,P=(i?[0,1,2]:[0,1,2,3]).map(()=>({p:[],c:[],ix:[]})),q=new kt;function Y(I,V,$,st,_t,vt){let{p:B,c:K,ix:Q}=P[I],it=B.length/3;q.set(V);for(let ut=0;ut<=st;ut++)for(let dt=0;dt<=$;dt++){let ct=dt/$,at=ut/st,ht=it+ut*($+1)+dt,pt=ht+$+1,A=_t(ct,at),b=vt?vt(ct,at,A):1;B.push(A[0],A[1],A[2]),K.push(q.r*b,q.g*b,q.b*b),dt<$&&ut<st&&Q.push(ht,ht+1,pt,pt,ht+1,pt+1)}}function tt(I,V,$,st,_t=st,vt=st,B=10){Y(I,V,B,Math.ceil(B*.62),(K,Q)=>{let it=c*K,ut=e*(Q-.5);return[$[0]+st*n(it)*s(ut),$[1]+_t*n(ut),$[2]+vt*s(it)*s(ut)]})}function et(I,V,$,st,_t=16,vt=6,B=1){let K=new rn($.map(ut=>f(...ut))),Q=K.computeFrenetFrames(_t,!1),it=K.getSpacedPoints(_t);Y(I,V,vt,_t,(ut,dt)=>{let ct=Math.round(dt*_t),at=typeof st=="function"?st(dt):st;return it[ct].clone().addScaledVector(Q.normals[ct],at*s(c*ut)).addScaledVector(Q.binormals[ct],at*B*n(c*ut)).toArray()})}function L(I,V,$,st,_t,vt,B=1){Y(I,V,48,6,(K,Q)=>{let it=$+vt*s(Q*c);return[it*n(K*c),st+vt*n(Q*c),_t+B*it*s(K*c)]})}function W(I,V,$,st=.72){Y(I,V,48,$.length-1,(_t,vt)=>{let[B,K]=$[Math.round(vt*($.length-1))];return[B*n(_t*c),K,B*st*s(_t*c)]})}W(C,g,[[0,0],[.748,0],[.797,.02],[.8,.042],[.773,.075],[.69,.099],[.63,.172],[.74,.258],[.725,.39],[0,.39]]),W(U,M,[[.77,.059],[.761,.093],[.72,.123],[.725,.148]]),L(C,x,.777,.06,0,.018,.72),L(C,y,.727,.126,0,.013,.72);for(let I=0;I<44;I++)tt(C,y,[.754*n(I*c/44),.091,.548*s(I*c/44)],.016,.017,.015,5);for(let I of[0,1]){let V=I?14:16;for(let $=0;$<V;$++){let st=c*($+(I?0:.5))/V,_t=(vt,B,K=0)=>{let Q=2*vt-1,it=I?B:1-B,ut=Math.sin(e*it),dt=st+Q*(.088*(1-it)+.198*o(ut,.8)+.005),ct=(I?.68:.694)+.168*it+.115*ut-.118*Q*Q*ut+.034*o(1-a(Q),5)*ut+K,at=(I?.232:.273)+(I?.247:-.146)*it+.008*ut*(1-Q*Q);return[ct*n(dt),at,.72*ct*s(dt)]};if(Y(C,I?x:g,8,8,_t,(vt,B)=>.6+.4*(I?B:1-B)-.19*o(a(2*vt-1),4)),I)for(let vt of[.06,.94])et(C,y,h(7,B=>_t(vt,.15+.84*B,.007)),.006,7,4)}}if(W(U,_,[[.695,.353],[.735,.405],[.708,.443],[.59,.464],[0,.464]]),L(C,x,.71,.424,0,.017,.72),i)N();else{let I=P.map(V=>V.p.length);S(),P.forEach(({p:V},$)=>{for(let st=I[$]+1;st<V.length;st+=3)V[st]=.43+.925*(V[st]-.43)})}function S(){let{exp:I,min:V}=Math,$=E=>I(-E*E),st=E=>V(1,l(0,E)),_t=E=>H=>{let Z=E.length-1,X=0;for(;X<Z-1&&H>E[X+1][0];)X++;let[lt,nt,Mt,Et]=[E[l(0,X-1)],E[X],E[X+1],E[V(Z,X+2)]],bt=Mt[0]-nt[0],yt=st((H-nt[0])/bt);return nt.slice(1).map((Pt,ot)=>{let At=ot+1,It=(Mt[At]-lt[At])*bt/(Mt[0]-lt[0]),Ut=(Et[At]-nt[At])*bt/(Et[0]-nt[0]);return m(nt[At],Mt[At],yt*yt*(3-2*yt))+yt*(1-yt)*((1-yt)*It-yt*Ut)})},vt=_t([[1.668,.001,.096,.098],[1.681,.076,.027,.181],[1.711,.132,-.08,.217],[1.755,.172,-.157,.231],[1.826,.21,-.195,.246],[1.91,.229,-.211,.25],[2.009,.231,-.22,.252],[2.096,.223,-.216,.251],[2.174,.204,-.196,.219],[2.24,.148,-.128,.152],[2.287,0,.004,.008]]),B=E=>1.952+.011*E-.016*n(E*e),K=E=>2.016+.025*n(e*E*.98)-.012*E,Q=E=>1.791+.006*$((E-.32)/.25)+.012*E*E,it=(E,H)=>{let Z=a(E),X=(Et,bt,yt,Pt)=>$((Z-Et)/yt)*$((H-bt)/Pt),lt=(Z-.036)/.126,nt=B(lt),Mt=Q(Z/.075);return .02*X(.121,1.876,.075,.062)+.011*X(.026,1.804,.093,.05)+.016*X(.01,1.731,.065,.033)-.005*X(.03,1.754,.051,.009)-.025*X(.098,1.971,.068,.041)+.013*X(.09,nt+.016,.051,.02)-.006*X(.096,nt,.051,.005)+.014*X(.092,K((Z-.019)/.173),.075,.028)+.042*X(0,1.929,.032,.09)+.047*X(0,1.876,.031,.032)+.032*X(.036,1.867,.019,.018)-.007*X(.027,1.851,.012,.006)+.006*X(.013,1.829,.007,.016)+.014*X(.02,Mt+.011,.042,.01)+.015*X(.014,Mt-.011,.042,.012)-.008*X(.064,1.803,.014,.014)},ut=(E,H,Z=0)=>{let[X,lt,nt]=vt(H),Mt=r(l(0,1-(E/l(.001,X))**2)),Et=m(lt,nt,.5+.5*Mt)+Mt*it(E,H)+Z;return[E,H-.085*Et,Et+.085*(H-1.915)]};for(let E of[!0,!1])Y(v,x,E?76:18,E?78:23,(H,Z)=>{let X=1.668+Z*.619,lt=(H-.5)*e,[nt,Mt,Et]=vt(X),bt=n(lt)*nt;if(E)return ut(bt,X);let yt=m(Mt,Et,.5-.5*s(lt));return[bt,X-.085*yt,yt+.085*(X-1.915)]},(H,Z,X)=>.94+.06*n(Z*e)-.24*$((Z-.01)/.074));let dt=3152663,ct=2306375;for(let E of u){let H=(X,lt,nt,Mt=U)=>{et(Mt,X,h(18,Et=>ut(...nt(Et))),Et=>lt*n(Et*e)**.54,20,6)};H(dt,.0055,X=>[E*(.033+X*.131),B(X),.003]),H(10311454,.0025,X=>[E*(.043+X*.114),B(X)+.016*n(X*e),.002]),H(4991774,.0059,X=>[E*(.016+.173*X),K(X),.003]),H(7945494,.0033,X=>[E*(.016+X*.026),1.852+.004*n(e*X),.003]);let Z=(X,lt)=>{let nt=o(n(lt*e),.34),Mt=(.029+.021*lt-.008*n(c*lt))*nt,Et=.213+.044*lt+Mt*n(X)+.007*n(e*lt),bt=.022+.037*nt*s(X)-.073*(lt-.5)-.021*$((lt-.68)/.18)*l(0,s(X))**4;return[E*Et,1.674+.342*lt,bt]};Y(v,x,18,17,(X,lt)=>Z((X-.5)*c,lt)),et(C,x,h(15,X=>Z(-.2+1.31*n(X*e),.37+.59*X)),X=>.009*n(X*e)**.35,18,6),et(v,g,h(14,X=>Z(-.41+.87*n(X*e),.26+.59*X)),X=>.006*n(X*e)**.44,15,6)}for(let E of u)Y(U,E>0?10042147:13065529,32,5,(H,Z)=>{let X=a(H*2-1),lt=E*Z*(E>0?.014:.017)*o(n(e*H),.75);return ut((H-.5)*.141,Q(X)+lt,.0024)});et(U,6760220,h(18,E=>ut((E-.5)*.15,Q(a(E*2-1)),.004)),E=>.0028*n(e*E),18,5),tt(C,y,ut(0,2.038,.004),.015,.015,.01,14),tt(U,11215892,ut(0,2.038,.012),.009,.009,.005,10);let at=(E,H)=>{let Z=l(0,s(E)),X=V(0,s(E)),lt=1.981+.123*Z**.51+.127*X+.017*n(e*Z)**2,nt=H*1.57;return[.246*s(nt)*(.997+.033*n(e*H))*n(E),m(lt,2.319,n(nt)),.008+.008*H+.279*s(nt)*s(E)]};Y(U,ct,44,14,(E,H)=>at((E-.5)*c,H));for(let E=0;E<6;E++){let H=[23,22,21,19,15,11][E];for(let Z=0;Z<H;Z++){let X=(Z+.5*(E%2))*c/H,lt=E*.145,nt=at(X,lt);tt(U,E%2===0?3424861:3030614,nt,.037,.035+.008*(1-s(X)),.037,6)}}tt(U,ct,[0,2.303,.025],.14,.102,.148,18);for(let E=0;E<3;E++){let H=[14,11,7][E],Z=[.128,.106,.062][E];for(let X=0;X<H;X++){let lt=(X+E*.5)*c/H;tt(U,3294045,[Z*n(lt),2.323+E*.039,.027+Z*s(lt)],.032,.032,.032,6)}}tt(C,x,[0,2.416,.03],.054,.033,.055,14),tt(U,10690833,[0,2.438,.03],.037,.026,.037,14);let ht=_t([[.56,.421,.268],[.8,.379,.251],[1,.339,.247],[1.174,.349,.239],[1.343,.393,.248],[1.452,.409,.217],[1.514,.371,.184],[1.542,.264,.174],[1.575,.17,.161],[1.62,.152,.157],[1.691,.149,.157],[1.788,.173,.164]]),pt=(E,H,Z=0)=>{let[X,lt]=ht(H),nt=s(E),Mt=H+.025*nt,Et=.0045*($((Mt-1.591)/.009)+$((Mt-1.627)/.009)+$((Mt-1.662)/.009));return[(X+Z-Et)*n(E),H,-.021+(lt+Z-Et)*nt+l(0,nt)*(.022*$((H-1.393)/.083)*$((a(E)-.445)/.51)+.01*$((H-1.482-.064*a(E))/.029)-.011*$(E/.123)*$((H-1.51)/.05))]};Y(v,x,40,42,(E,H)=>pt((E-.5)*c,1.14+.635*H**.65),(E,H,Z)=>.88+.115*H-.6*st((Z[1]-1.574)*7));let A=(E,H,Z=0)=>{let X=l(0,s(E)),lt=1.541-.228*X**2.36+.153*n(E)*X-.012*(1-X),nt=m(.64,lt,H),Mt=(1-H)*5.28+.04*n(7*E)+.18*(1-H)*n(E*2),Et=.019*n(Mt*c)+.005*n(Mt*c*2+.5);return pt(E,nt,.042+Z+Et*(.35+X*.65)+.013*n(9*E+.94*H))};Y(C,16767890,48,47,(E,H)=>A((E-.5)*c,H),(E,H)=>.81+.19*n((1-H)*5.28*c));let b=(E,H=g,Z=30,X=.061)=>{Y(C,H,Z,5,(nt,Mt)=>E(nt,X*Mt,.006+.008*n(Mt*e)));let lt=(nt,Mt)=>E(nt,X*Mt,.017);Y(U,10236187,Z,2,(nt,Mt)=>lt(nt,.156+.598*Mt)),Y(C,16768384,Z*2,2,(nt,Mt)=>{let Et=.47+.158*s(e*Z*nt);return E(nt,X*(Et+.069*(Mt-.5)),.019)});for(let nt of[0,.125,.878]){let Mt=nt===.125;et(Mt?U:C,Mt?_:y,h(Z,Et=>E(Et,X*nt,.012)),Mt?.003:.006,Z,5)}};b((E,H,Z)=>A((E-.5)*3.5,1-H,Z),16766852,40,.072);for(let E of u){let H=(Z,X,lt=0)=>{let nt=1-X,Mt=E>0,Et=E*(m(Mt?-.87:.2,1.62,nt**1.55)+Z*(.87-.38*X)),bt=m(1.499,.69,X)-.065*Z*X+.047*n(e*X)*Z,yt=.08+.017*(Mt?1:0)+.041*n(e*Z)**.7+.018*n(c*(Z*2.55+.25*X))*n(e*Z)**.6;return pt(Et,bt,(yt+lt)*(.42+.58*n(e*X)**.55)*st(12*X))};Y(C,E>0?16770994:16766346,19,30,(Z,X)=>H(Z,X),(Z,X)=>.73+.27*n(Z*e)),b((Z,X,lt)=>H(X,Z,lt),16764023,30,.135)}Y(C,16769184,60,17,(E,H)=>{let Z=(E-.5)*c,X=e*(H-.5),lt=d(n(X),.83),nt=o(l(0,s(X)),.61),Mt=n(Z),Et=.013*s(Z*12-lt*2)+.012*n(Z*19+lt)+.021*s(e*lt*2.8+Mt*6);return[(.756*nt+Et*nt)*Mt,.603+.186*lt+.023*s(2*Z),(.47+Et)*nt*s(Z)]},(E,H)=>.66+.33*H);for(let E of u){Y(C,16771505,22,30,(X,lt)=>{let nt=(X-.5)*c,Mt=n(lt*e)**.61,Et=.726*s(lt*2.02),bt=.058+.405*n(lt*e*.625),yt=lt+.05*s(nt)-.046*n(nt),Pt=Mt*(.189+.021*s(yt*c*5.1)-.032*lt+.008*s(5*nt+3*lt));return[E*(Et+.108*Mt*s(nt)),.583+.063*lt+Pt*n(nt)+.041*n(e*lt),bt+Pt*s(nt)]},(X,lt)=>.83+.13*n(X*c)),Y(v,x,18,18,(X,lt)=>{let nt=(X-.5)*c,Mt=(.071+.011*n(e*lt*3))*n(e*lt)**.55;return[E*(.154+.366*lt),.744+.025*n(e*lt)+.051*lt+Mt*n(nt),.367-.095*lt+1.25*Mt*s(nt)]});for(let X=0;X<5;X++){let lt=X/4,nt=.021-.006*lt;tt(v,x,[E*(.482-.051*lt),.811-.041*lt,.244+.136*lt],.045-.008*lt,nt,nt,8)}}let F=(E,H,Z=0)=>{let X=E*2-1,lt=n(e*H),nt=(.027*n(5.7*e*X+.34*H)+.009*s(11.4*e*X+.74*H))*(1-.43*H);return[(.418-.24*H)*X,.442+.426*H+.029*a(X)+.024*s(4*X)*H-.019*nt,.573+.089*lt-.16*H**6-.13*X*X*(1-.48*H)+nt+Z]};Y(C,16768916,54,16,F,(E,H)=>.797+.172*n(5.7*e*(2*E-1)+.34*H)),b(F,16765553,54,.112);for(let E of u){let H=E===-1,Z=new rn([f(E*.274,1.487,-.019),f(E*.401,1.377,.006),f(E*.475,1.146,.065),f(E*.487,.944,.163),...H?[f(-.461,.912,.272),f(-.392,.998,.386),f(-.343,1.144,.419)]:[f(.462,.879,.277),f(.365,.878,.372),f(.239,.89,.433)]]),X=(lt,nt,Mt=0)=>{let Et=(lt-.5)*c,bt=(.109+.067*n(e*nt)**.63+.021*nt+.015*s(6*Et+2*nt)+.007*n(10*Et+nt)+.008*n(18*nt+2*Et))*V(1,r(nt*7)),yt=Z.getPoint(nt),Pt=Z.getTangent(nt),ot=f().crossVectors(Pt,f(0,0,1)).normalize(),At=f().crossVectors(ot,Pt),It=.117*$((nt-.59)/.216)+.03*nt;return yt.addScaledVector(ot,(bt+Mt)*n(Et)).addScaledVector(At,(bt+Mt)*s(Et)).add(f(0,-It*(1-.39*s(Et)),0)).toArray()};Y(C,16768669,28,32,(lt,nt)=>X(lt,nt),(lt,nt)=>.799+.19*s(6*(lt-.5)*c+2*nt)),Y(C,10638883,36,5,(lt,nt)=>X(lt,1,-.183*nt)),b((lt,nt,Mt)=>X(lt,1-nt,Mt),16761705,40,.079)}let rt=(E,H,Z,X,lt=0)=>{Y(v,x,20,12,(nt,Mt)=>{let Et=(nt-.5)*c,bt=(Mt-.5)*e,yt=H*d(s(bt)*n(Et),.7),Pt=Z*d(n(bt),.81);return[E[0]+yt*s(lt)-Pt*n(lt),E[1]+Pt*s(lt)+yt*n(lt),E[2]+X*d(s(bt)*s(Et),.74)]})},k=(E,H=.021)=>{et(v,x,E,Z=>H*(1-.24*Z+.068*s(4*e*Z)),13,8),tt(v,x,E.at(-1),H*.78,H*.78,H*.78,8)};et(v,x,[[-.364,.978,.401],[-.342,1.107,.426],[-.332,1.216,.435]],E=>.084-.029*E,12,16),rt([-.334,1.272,.445],.087,.113,.043,-.021);for(let E=0;E<4;E++){let H=-.394+E*.039,Z=[1.473,1.514,1.534,1.514][E];k([[H,1.321,.442],[H-.004,1.393,.444],[H+.002,Z-.042,.456],[H+.011,Z,.473]],.0205+6e-4*E)}k([[-.291,1.234,.453],[-.25,1.286,.467],[-.222,1.339,.487],[-.222,1.376,.502]],.029),et(v,x,[[.349,.886,.367],[.238,.884,.441],[.111,.9,.469]],E=>.077-.021*E,12,16),rt([.077,.896,.487],.113,.043,.082,.027);for(let E=0;E<4;E++){let H=.436+.037*E,Z=[-.156,-.179,-.164,-.133][E];k([[.015,.892,H],[-.047,.893,H+.007],[Z+.044,.909,H+.014],[Z,.932,H+.009]],.0195)}k([[.134,.897,.531],[.079,.92,.563],[.032,.954,.576],[-.001,.973,.576]],.026)}function N(){let V=new rn([f(.38,.56,-.12),f(.68,.555,-.01),f(.846,.647,.055),f(.936,.85,.08),f(.902,1.009,.089),f(.801,1.03,.102),f(.77,.942,.131)]).getPoints(42).map(K=>K.toArray());et(C,x,V,K=>.089-.023*K,40,14),tt(C,x,V.at(-1),.067);for(let K of[13,22,31])et(C,g,V.slice(K,K+3),.092-K*54e-5,3,12);Y(U,w,54,18,(K,Q)=>{let it=K*c,ut=e*(Q-.5),dt=o(l(0,s(ut)),.67),ct=.032*s(11*it+2*ut)+.016*s(18*it+n(ut*3));return[.705*dt*n(it),.618+.202*d(n(ut),.76)-.038*s(2*it)*dt,.03+(.478+ct)*dt*s(it)]},(K,Q)=>.56+.44*Q+.12*s(11*c*K+Q*5));for(let K of u){let Q=(ut,dt,ct)=>[K*ut,dt,ct],it=[Q(.685,.603,.122),Q(.61,.55,.273),Q(.43,.509,.414),Q(.253,.487,.498),Q(0,.478,.528)];et(C,x,it,.021),et(C,g,it.map(([ut,dt,ct])=>[ut,dt+.045,ct+.013]),.008),Y(C,x,24,12,(ut,dt)=>{let ct=ut*c,at=(dt-.5)*e,ht=.139*d(n(ct)*s(at),.86);return[K*(.389+ht),.695+.084*n(at)+.17*ht,.456+.079*s(ct)*s(at)-.42*ht]});for(let ut=0;ut<2;ut++)et(C,p,h(5,dt=>Q(.35+.067*ut+.016*dt,.711-.067*dt+ut*.008,.547-.026*ut)),.005,5,5)}let $=(K,Q,it=0)=>{let ut=1-.47*Q*Q+.032*n(12*K+3.1*Q)*n(e*Q);return[(.51*ut+it)*n(K),.624+.85*Q,(.372*ut+it)*s(K)+.008]};Y(U,w,42,18,(K,Q)=>$((K-.5)*c,Q),(K,Q)=>.84-.28*o(Q,6)+.11*n(12*c*K+3.1*Q));for(let K of u){let Q=(it,ut)=>$(K*(1.12-1.78*it+ut),.963-.841*it,.024+(K>0?.018:0));Y(U,K<0?14975014:11151644,6,24,(it,ut)=>Q(ut,(it-.5)*.49));for(let it of[-1,1])et(C,x,h(20,ut=>Q(ut,it*.242)),.014,25)}for(let K of u){let Q=new rn([f(K*.21,1.31,.014),f(K*.408,1.15,.121),f(K*.485,.933,.213),f(K*.42,.81,.343),f(K*.26,.871,.404),f(K*.19,.943,.442)]),it=(dt,ct,at=0)=>{let ht=c*dt,pt=.155+.066*n(e*ct)-.014*ct+.016*n(6*ht+3*ct)*n(e*ct)+at,A=Q.getPoint(ct),b=f(K*s(ct*e-.32),n(ct*e-.32),0),F=Q.getTangent(ct);b.addScaledVector(F,-b.dot(F)).normalize();let rt=f().crossVectors(F,b);return A.addScaledVector(b,pt*s(ht)).addScaledVector(rt,pt*n(ht)).toArray()};Y(U,w,26,22,(dt,ct)=>it(dt,ct),(dt,ct)=>.81+.16*n(c*6*dt+3*ct)),Y(C,x,32,6,(dt,ct)=>it(dt,.905+ct*.095,.007+.005*n(ct*e))),Y(U,_,32,3,(dt,ct)=>it(dt,.999,-ct*.135));for(let dt of[.86,.973])et(C,y,h(25,ct=>it(ct,dt,.012)),.009,32,5);et(C,x,[[K*.243,.828,.413],[K*.188,.945,.451],[K*.106,1.074,.519]],.074,9,10);let ut=(dt,ct)=>{let at=.103*o(l(0,n(ct*e)),.44);return[K*(.082+.114*o(1-ct,3)+at*n(dt)),.892+.389*ct,.445+.078*n(e*ct*.7)+at*s(dt)]};Y(C,x,22,15,(dt,ct)=>ut(c*dt,ct),(dt,ct)=>.83+.17*ct);for(let dt of[-1,1])et(C,p,h(7,ct=>ut(dt*.357,.985-ct*.21)),ct=>.006*n(e*ct),8,5)}let st=new rn([f(-.285,1.354,.19),f(-.383,1.235,.331),f(-.402,1.042,.468),f(-.343,.86,.562),f(0,.676,.582),f(.343,.86,.562),f(.402,1.042,.468),f(.383,1.235,.331),f(.285,1.354,.19)]);et(U,R,st.getPoints(30).map(K=>K.toArray()),.015,38,5);let _t=st.getSpacedPoints(22);_t.forEach((K,Q)=>{let it=Q===11?.061:.043;tt(Q===11?C:U,Q===11?y:Q%6===2?M:5710103,K.toArray(),it,it,it,10),Q<22&&tt(C,y,K.clone().lerp(_t[Q+1],.5).toArray(),.016,.016,.016,6)}),tt(U,M,[0,.676,.634],.034,.034,.016);for(let K=-3;K<=3;K++)et(U,K%3===0?_:w,[[0,.628,.583],[K*.012,.562,.584],[K*.017,.477,.564]],.011,6,4);tt(C,x,[0,.598,.582],.046,.021,.043);let vt=(K,Q)=>{let it=(Q-1.755)/.444,ut=.597*(1-.1*it+.04*Math.exp(-10*(it+.28)**2)),dt=o(l(0,1-o(a(it),2.34)-o(a(K/ut),2.25)),1/2.25),ct=(at,ht,pt,A)=>Math.exp(-(((a(K)-at)/pt)**2+((Q-ht)/A)**2));return .03+dt*(.458+.05*ct(.085,1.622,.122,.077)+.041*ct(.29,1.655,.155,.103)+.023*ct(0,1.72,.088,.114))};Y(C,x,68,36,(K,Q)=>{let it=(K-.5)*c,ut=d(n((Q-.5)*e),2/2.34),ct=.597*(1-.1*ut+.04*Math.exp(-10*(ut+.28)**2))*d(n(it),2/2.25)*o(l(0,1-o(a(ut),2.34)),1/2.25),at=1.755+.444*ut;return[ct,at,s(it)>=0?vt(ct,at):.06-vt(ct,at)]},(K,Q)=>.74+.26*Math.min(1,Q*2.5));function B(K,Q,it,ut=U){let dt=K.map(([ct,at])=>[ct,at,vt(ct,at)+.004]);et(ut,Q,dt,ct=>it*o(l(0,n(e*ct)),.39),16,7)}for(let K of u){let Q=(dt,ct)=>{let at=dt*c,ht=.227*o(1-ct,.72)+.002,pt=.367+.132*ct+ht*n(at),A=.017+.051*ct+(.149*o(1-ct,.59)+.004)*s(at);return[K*pt,1.924+.407*ct+.065*n(at)*(1-ct),A]};Y(C,x,22,15,Q);let it=(dt,ct)=>{let at=n(e*ct)**.56,ht=(dt-.5)*2.03*at,pt=.213+.652*ct,[A,b,F]=Q(ht/c,pt);return[A,b,F+.009+.009*(2*dt-1)**2]};Y(U,13851712,16,18,it,(dt,ct)=>.6+.37*ct+.15*(dt-.5));for(let dt of[0,1])et(C,y,h(12,ct=>it(dt,ct)),ct=>.013*o(n(ct*e),.5),16,5);let ut=(dt,ct,at,ht)=>B(dt.map(([pt,A])=>[K*pt,A]),ct,at,ht);ut([[.097,1.814],[.151,1.782],[.246,1.77],[.332,1.788],[.373,1.819]],R,.022),ut([[.141,1.881],[.208,1.911],[.3,1.89]],g,.013,C),ut([[0,1.658],[.009,1.614],[.06,1.582],[.122,1.589],[.166,1.628]],R,.014);for(let dt=0;dt<3;dt++){let ct=1.636+(dt-1)*.046;ut([[.306,ct],[.405,ct+(dt-1)*.013],[.527,ct+(dt-1)*.043]],9191707,.009)}ut([[.184,2.153],[.143,2.07],[.117,2.018]],g,.027,C)}B([[0,2.19],[0,2.105],[0,1.993]],g,.032,C),Y(U,6758680,24,12,(K,Q)=>{let it=.07*o(l(0,n(e*Q)),.44)*(.54+.78*Q);return[it*n(c*K),1.63+.075*Q,.536+it*.55*s(c*K)]}),tt(C,y,[-.019,1.684,.568],.012,.005,.007,8)}let J=1.493,G=(I,V,$)=>[V*n(I),J+V*s(I),$];function ft(I,V,$,st=-.536,_t=C){Y(_t,$,84,6,(vt,B)=>G(c*vt,I+V*s(c*B),st+V*n(c*B)))}if(!i){let I=(V,$,st)=>[$*n(V),1.878+$*s(V),st];for(let V of[.513,.547])Y(C,x,72,6,($,st)=>I($*c,V+.009*n(st*c),-.481+.009*s(c*st)));for(let V=0;V<72;V++){let $=V*c/72;Y(T,V%3===0?16767609:15115589,1,1,(st,_t)=>I($+(st-.5)*.015,.392+_t*(V%3===0?.204:.157),-.478))}}ft(.742,.025,g),ft(.781,.009,16770713,-.514,T),ft(.961,.022,x),ft(.992,.007,16768417,-.535,T);for(let I=0;I<40;I++){let V=I*c/40,$=(vt,B)=>{let K=2*vt-1,Q=n(B*e);return G(V+.053*B+.078*K*Q**.74,.776+.188*B,-.533+.048*Q*(1-a(K)))};Y(C,I%2===0?x:g,4,7,$,(vt,B)=>.63+.37*(1-a(2*vt-1))),et(T,16772522,h(7,vt=>$(.5,vt)),.0045,6,3);let st=I%5===0?.123:I%2===0?.08:.053;Y(C,x,3,4,(vt,B)=>G(V+.008*B+(vt-.5)*.054*o(1-B,.85),.958+st*B,-.528+.018*n(e*vt))),tt(T,16771494,G(V,.963+st,-.52),.01,.01,.01,5),tt(C,y,G(V,.739,-.51),.019,.019,.019,5)}for(let[I,V]of P.entries()){let $=new $t;$.setAttribute("position",new Bt(V.p,3)),$.setAttribute("color",new Bt(V.c,3)),$.setIndex(V.ix),$.computeVertexNormals();let st=I===T?new ve({vertexColors:!0,side:ue}):Gx(I===C,I===v),_t=new Zt($,st);_t.name=["Carved gilt","Vermilion and jade","Halo inlay","Brushed gold"][I],t.add(_t)}let St=new Kn(1.07,80),mt=new Uint8Array(9216*4);for(let I=0;I<9216;I++){let V=Math.hypot(I%96-47.5,Math.floor(I/96)-47.5)/48,$=Math.min(1,.32*(1-V*V)+.62*Math.exp(-(((V-.76)/.17)**2)));mt.set([255,145,33,Math.round(255*l(0,$)*Math.min(1,l(0,1-V)*10))],4*I)}let O=new Ln(mt,96,96);O.minFilter=O.magFilter=Be,O.colorSpace=ne,O.needsUpdate=!0;let D=new Zt(St,new ve({map:O,transparent:!0,opacity:.56,depthWrite:!1,blending:rs}));return D.position.set(0,J,-.595),D.name="Halo bloom",t.add(D),t}function Uc(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new $t,c=0;for(let u=0;u<i.length;++u){let f=i[u],d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in f.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;r[h]===void 0&&(r[h]=[]),r[h].push(f.attributes[h]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in f.morphAttributes){if(!s.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[h]===void 0&&(o[h]=[]),o[h].push(f.morphAttributes[h])}if(t){let h;if(e)h=f.index.count;else if(f.attributes.position!==void 0)h=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,h,u),c+=h}}if(e){let u=0,f=[];for(let d=0;d<i.length;++d){let h=i[d].index;for(let m=0;m<h.count;++m)f.push(h.getX(m)+u);u+=i[d].attributes.position.count}l.setIndex(f)}for(let u in r){let f=Qf(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<f;++d){let h=[];for(let x=0;x<o[u].length;++x)h.push(o[u][x][d]);let m=Qf(h);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}return l}function Qf(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new Pe(o,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let f=l/e;for(let d=0,h=u.count;d<h;d++)for(let m=0;m<e;m++){let x=u.getComponent(d,m);a.setComponent(d+f,m,x)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}function bh(i,t){let e=t?.renderer??new ar({canvas:i,alpha:!0,antialias:!0});t||e.setClearColor(0,0);let n=t?.group??new Zi,s=new ns(-3,3,2,-2,.1,30),r=(k,E,H)=>new j(k,E,H),{sin:o,cos:a,PI:l,abs:c,sqrt:u,pow:f}=Math,d=2*l,h=(k=n)=>{let E=new ge;return k.add(E),E},m=h(),x=h(),g=h(),p=h(g),y=(k,E=.42,H=0)=>new Qi({color:k,roughness:E,metalness:H}),w=y(16168013,.26,.45),_=y(16765834,.29,.3),R=y(13510178),M=y(9243934),C=y(10493972,.26),U=y(3543560),T=y(7286284,.49),v=new ve({color:2624774}),P=y(11954480,.32),q=y(11228960,.33),Y=y(15178568,.4),tt=y(16771003,.85);function et(k,E,H,Z=0,X=0,lt=0){let nt=new Zt(E,H);return nt.position.set(Z,X,lt),k.add(nt),nt}function L(k,E,H,Z,X=Z,lt=Z){let nt=et(k,new Un(1,24,16),E,...H);return nt.scale.set(Z,X,lt),nt}function W(k,E,H,Z,X=!1,lt=18){let nt=new rn(H.map(Mt=>r(...Mt)),X);return et(k,new ji(nt,lt,Z,6,X),E)}function S(k,E,H,Z,X){let lt=[],nt=[],Mt=[];for(let bt=0;bt<=Z;bt++)for(let yt=0;yt<=H;yt++){let Pt=yt/H,ot=bt/Z;if(lt.push(...X(Pt,ot)),nt.push(Pt,ot),yt<H&&bt<Z){let At=bt*(H+1)+yt,It=At+H+1;Mt.push(At,It,At+1,At+1,It,It+1)}}let Et=new $t;return Et.setAttribute("position",new Bt(lt,3)),Et.setAttribute("uv",new Bt(nt,2)),Et.setIndex(Mt),Et.computeVertexNormals(),E.side=ue,et(k,Et,E)}function N(k,E,H){let Z=document.createElement("canvas");Z.width=k,Z.height=E,H(Z.getContext("2d"));let X=new Me(Z);return X.colorSpace=ne,X.anisotropy=Math.min(4,e.capabilities.getMaxAnisotropy()),X}let J={value:.13},G=k=>{k.uniforms.occlusion=J,k.vertexShader=`varying vec3 timber;
`+k.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 timber=position;`),k.fragmentShader=`uniform float occlusion; varying vec3 timber;
`+k.fragmentShader.replace("#include <color_fragment>",`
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
    `)};P.onBeforeCompile=q.onBeforeCompile=G;let ft=y(16777215,.49,.1);ft.map=N(1024,512,k=>{k.fillStyle="#bd1420",k.fillRect(0,0,1024,512);for(let E=0;E<2;E++){k.save(),k.translate(E*512,0);let H=k.createLinearGradient(0,0,512,0);for(let[Z,X]of[[0,"#730918"],[.12,E?"#df261c":"#a81020"],[.55,E?"#ee3320":"#c11522"],[.93,E?"#c51220":"#961025"],[1,"#720b18"]])H.addColorStop(Z,X);k.fillStyle=H,k.fillRect(0,0,512,512),k.strokeStyle="#ffa849",k.lineWidth=5,k.strokeRect(8,-10,496,540);for(let[Z,X,lt]of[[256,271,1],[73,116,.48],[439,116,.48],[75,431,.48],[437,431,.48]]){k.save(),k.translate(Z,X),k.scale(lt,lt),k.fillStyle=E?"#ffbd4c":"#e6933b",k.strokeStyle=k.fillStyle,k.lineWidth=7;for(let nt=0;nt<8;nt++)k.rotate(l/4),k.beginPath(),k.moveTo(0,-42),k.bezierCurveTo(-66,-82,-3,-119,0,-149),k.bezierCurveTo(3,-119,66,-82,0,-42),k.fill(),k.beginPath(),k.moveTo(57,-107),k.bezierCurveTo(17,-168,104,-204,126,-151),k.bezierCurveTo(135,-117,84,-120,100,-146),k.stroke(),k.beginPath(),k.arc(21,-174,9,0,d),k.fill();k.beginPath(),k.arc(0,0,28,0,d),k.fill(),k.restore()}k.restore()}for(let E=0;E<512;E+=4)k.fillStyle="#ffcc6930",k.fillRect(0,E,1024,1)}),ft.map.wrapS=ft.map.wrapT=Ci,ft.map.repeat.set(5,3),ft.map.offset.y=.12;let mt=S(m,ft,160,36,(k,E)=>{let H=k*d-.5*l,Z=E*d-l,X=f(.5+.5*a(10*k*d),6),lt=1.17+(.616-.035*X)*a(Z);return[lt*a(H),.375+(.365-.025*X)*o(Z),lt*o(H)]}),O=mt.geometry.attributes.position,D=[];for(let k=0;k<O.count;k++){let E=O.getX(k),H=O.getY(k),Z=O.getZ(k),X=Math.hypot(E+.08,Z-.05),lt=dn.smoothstep(X,.7,1.45)*.77+.23,nt=dn.smoothstep(H,0,.4)*.5+.5;D.push(lt*nt,lt*nt,lt*nt)}mt.geometry.setAttribute("color",new Bt(D,3)),ft.vertexColors=!0;let I=(k,E)=>Array.from({length:64},(H,Z)=>[k*a(Z*d/64),E,k*o(Z*d/64)]);W(m,w,I(1.771,.348),.021,!0,128),W(m,_,I(1.769,.387),.012,!0,128),W(m,M,I(1.768,.315),.017,!0,128),L(m,y(5179408,.85),[0,.358,0],1.05,.311,1.05);for(let k of[-1,1]){let E=k*1.395,H=1.14;W(m,w,[[E*.91,.45,H*.97],[E,.374,H],[E*1.043,.37,H+.05]],.034),L(m,M,[E,.34,H],.108),L(m,w,[E,.37,H+.012],.111,.055,.111);for(let Z=0;Z<15;Z++){let X=Z/14-.5;W(m,Z%4===0?w:R,[[E+X*.13,.317,H],[E+X*.18+k*.063,.167,H+.08],[E+X*.28+k*.125,.06,H+.17],[E+X*.37+k*.19,.048,H+.25+.035*a(Z*2.7)]],.024,!1,8)}}let V=(k,E,H=1)=>[H*1.115*a(E)*o(k),1.52+H*1.008*o(E),H*(-1.094*a(E)*a(k)+.1*(1-o(E)))];for(let k of[-1,1]){let E=function(H){let Z=c((H-.5)*d),X=Math.max(0,(Z-1.425)/.19),lt=Math.min(1,Z/1.61),nt=(.065+.032*lt+.092*f(lt,5))*u(Math.max(0,1-X*X));return .239-.262*lt*lt+k*nt};var F=E;S(x,P,192,52,(H,Z)=>V((H-.5)*d,E(H)*(1-Z)+k*l*.5*Z)),S(x,q,192,5,(H,Z)=>V((H-.5)*d,E(H)-k*.022*o(Z*1.57),1-.028*(1-a(Z*1.57)))),S(x,v,192,3,(H,Z)=>V((H-.5)*d,E(H)-k*(.022-.006*Z),.972-.155*Z))}L(x,y(1640710,1),[0,1.52,.1],.919,.87,.903);let $=[0,1.14,1.56];for(let k of[-1,1]){let E=bt=>bt.map(([yt,Pt,ot])=>[k*yt,Pt,ot]),H=(bt,yt,Pt)=>W(x,bt,E(yt),Pt),Z=(bt,yt,Pt,ot,At)=>L(x,bt,E([yt])[0],Pt,ot,At),X=new rn(E([[.38,2.332,.38],[.535,2.147,.635],[.673,1.893,.82],[.71,1.586,1.035],[.61,1.32,1.266],[.445,1.154,1.44],[.254,1.08,1.505],[.088,1.07,1.51]]).map(bt=>r(...bt))),lt=X.computeFrenetFrames(48,!1);S(x,q,48,24,(bt,yt,Pt=0)=>{let ot=Math.round(bt*48),At=d*yt,It=.189+.044*a(9*bt)-.185*f(1-bt,12)+.049*bt;return X.getPointAt(bt).addScaledVector(lt.normals[ot],(It+Pt)*a(At)).addScaledVector(lt.binormals[ot],(.79*It+Pt)*o(At)).toArray()}),H(Y,[[.33,2.373,.365],[.525,2.261,.604],[.734,1.963,.919],[.814,1.65,1.157],[.73,1.396,1.366],[.53,1.249,1.52]],.034),H(T,[[.33,2.357,.366],[.485,2.265,.602],[.673,1.975,.961],[.74,1.662,1.178],[.674,1.399,1.413],[.501,1.272,1.526]],.022);let Mt=(bt,yt,Pt)=>V(k*(l-bt),yt,Pt),Et=(bt,yt,Pt)=>Mt(.78+.284*bt+.33*yt,.674-.303*bt+.109*yt,Pt);S(x,q,40,10,(bt,yt)=>{let Pt=bt*d,ot=1-yt;return Et(ot*a(Pt),ot*o(Pt),1.032+.048*yt)});for(let[bt,yt]of[[1.032,Y],[1.015,T]])W(x,yt,Array.from({length:40},(Pt,ot)=>Et(a(ot*d/40),o(ot*d/40),bt)),.017,!0,56);for(let bt=-3;bt<=3;bt++)for(let yt=-2;yt<=2;yt++){let Pt=bt*.213,ot=(yt+.5*(bt%2))*.367;if(Pt*Pt+ot*ot>.6)continue;let At=It=>Array.from({length:9},(Ut,Rt)=>{let Ct=Rt*l/8,Ot=Pt+.137*o(Ct),Wt=ot+.184*a(Ct);return Et(Ot,Wt,1.036+.048*(1-Math.hypot(Ot,Wt))+It)});W(x,T,At(0),.015,!1,8),W(x,Y,At(.011),.008,!1,8)}Z(q,[.348,1.189,1.505],.275,.177,.171),Z(T,[.383,1.293,1.61],.096,.069,.067),Z(w,[.383,1.312,1.634],.076,.06,.05),Z(U,[.375,1.334,1.66],.037,.031,.036),H(Y,[[.18,1.265,1.625],[.34,1.382,1.586],[.464,1.377,1.538],[.568,1.425,1.455]],.032),H(T,[[.14,1.131,1.643],[.279,1.12,1.661],[.512,1.151,1.616],[.58,1.217,1.557]],.017);for(let bt=0;bt<3;bt++){let yt=bt*.057;H(T,[[.558+yt,1.263+yt,1.537-yt],[.641+yt,1.229+yt,1.455-yt],[.69+yt,1.272+yt,1.376-yt]],.017)}}L(x,w,$,.134),x.rotation.y=1.182,x.position.set(-.125,-.142,-.1);function st(k,E){let H=new fi(k.map(([Z,X])=>new Lt(X,Z)),40);return H.rotateZ(-l/2),et(p,H,E)}st([[-2.61,0],[-2.603,.103],[-2.58,.181],[-2.542,.231],[-2.476,.258],[-2.37,.271],[-2.285,.261],[-2.265,.24],[-2.255,.18],[-2.255,0]],tt),st([[-2.304,0],[-2.269,.201],[-2.223,.21],[-2.171,.176],[-2.135,.133],[-2.109,.097],[-2.056,.076],[-.59,.072],[-.55,.093],[-.51,.107],[.06,.107],[.107,.092],[.135,.061],[.143,0]],y(11159326,.29)),st([[-.511,.098],[-.497,.113],[-.455,.119],[-.08,.124],[.014,.114],[.04,.099]],C);for(let[k,E,H]of[[-2.255,.027,.215],[-2.138,.028,.141],[-2.063,.038,.084],[-1.99,.016,.08],[-.559,.031,.109],[-.48,.018,.12],[-.415,.012,.124],[-.055,.038,.127],[.037,.028,.114]])st([[k-E*.5,H*.86],[k-E*.38,H],[k+E*.38,H],[k+E*.5,H*.86]],w);g.rotation.y=.245,g.position.set(2.052,2.965,-.597);function _t(k,E,H,Z,X,lt,nt){let Mt=N(128,128,bt=>{let yt=bt.createRadialGradient(64,64,0,64,64,64);for(let[Pt,ot]of[[0,1],[.5,.87],[.76,.42],[1,0]])yt.addColorStop(Pt,"rgba(53,15,4,"+ot+")");bt.fillStyle=yt,bt.fillRect(0,0,128,128)}),Et=et(k,new De(X,lt),new ve({map:Mt,transparent:!0,opacity:nt,depthWrite:!1}),E,H,Z);return Et.rotation.x=-l/2,Et}if(_t(n,0,.008,.068,4.48,4.28,.37),_t(n,0,.015,.04,3.67,3.69,.52),!t){let k=function(E,H,Z,X,lt){let nt=new is(E,H);nt.position.set(Z,X,lt),n.add(nt)};var rt=k;n.add(new es(16773338,16759186,1.35)),k(16773597,2.03,-4,6,3),k(16767642,1.78,1,3,-4),k(13755903,.8,4,2,3)}for(let k of[m,x,p]){let E=new Map;for(let H of[...k.children]){H.updateMatrix(),H.geometry.applyMatrix4(H.matrix);let Z=H.material;E.has(Z)||E.set(Z,[]),E.get(Z).push(H.geometry),k.remove(H)}for(let[H,Z]of E)Z.length===1?et(k,Z[0],H):(et(k,Uc(Z),H),Z.forEach(X=>X.dispose()))}let vt=0,B=!1,K=0,Q=0,it=0,ut=-.05,dt=.136;p.rotation.z=ut;function ct(){!B&&!t&&e.render(n,s)}function at(){if(B)return;let k=i.clientWidth,E=i.clientHeight;if(!k||!E)return;e.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),e.setSize(k,E,!1);let H=k/E,Z=Math.max(2.045,2.45/H);s.left=-Z*H,s.right=Z*H,s.top=Z,s.bottom=-Z,s.position.set(.1,5.79,9),s.lookAt(.1,1.39,0),s.updateProjectionMatrix(),ct()}let ht=t?null:new ResizeObserver(at);ht&&(ht.observe(i),at());function pt(k){let E=Math.max(0,k-K);if(E<65)p.rotation.z=Q+(dt-Q)*f(E/65,1.45),it=0;else{let H=(E-65)/250;p.rotation.z=H>=1?ut:ut+(dt-ut)*f(1-H,2)*a(4.1*H),it=H>=1?0:o(22*H)*f(1-H,3)}x.rotation.z=it*.016,x.position.y=-.142-.025*it,J.value=.09+.48*Math.max(0,1-(dt-p.rotation.z)*5),ct(),vt=E<315?requestAnimationFrame(pt):0}function A(){B||(vt&&cancelAnimationFrame(vt),Q=p.rotation.z,K=performance.now(),vt=requestAnimationFrame(pt))}function b(){if(B)return;B=!0,ht?.disconnect(),cancelAnimationFrame(vt);let k=new Set;if(n.traverse(H=>{H.isMesh&&(H.geometry.dispose(),k.add(H.material))}),k.forEach(H=>{H.map?.dispose(),H.dispose()}),t)return;let E=e.getContext();E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,!1),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.dispose()}return{knock:A,destroy:b}}var Xe=Math.PI,Re=[-1,1],pe=6959136,We=10308651,Di=3152153,ps=10367008,Tn=16236644,mn=12814918,Nc=2515547,Sh=1849410,xo=[2032,993,8,8],ie=[512,896,384,128],td=[896,896,512,128],ed=[0,0,512,1024],nd=[512,0,896,896],id=[1408,0,640,358],ms=[1408,358,640,196],Th=[1408,554,256,470],sd=[1664,554,384,200],rd=[1664,754,192,192],od=[1856,754,192,192],ad=[1664,946,192,78];function Wx(i){let t=document.createElement("canvas");t.width=2048,t.height=1024;let e=t.getContext("2d");e.fillStyle="white",e.fillRect(0,0,2048,1024);function n([f,d,h,m],x,g){e.save(),e.translate(f,d),e.beginPath(),e.rect(0,0,h,m),e.clip(),e.fillStyle=x,e.fillRect(0,0,h,m),g(h,m),e.restore()}function s(f,d,h,m,x,g=1){e.beginPath(),e.moveTo(f,d),e.lineTo(h,m),e.lineWidth=g,e.strokeStyle=x,e.stroke()}function r(f,d,h,m,x){let g=e.createRadialGradient(f,d,0,f,d,h);g.addColorStop(0,m),g.addColorStop(1,x),e.fillStyle=g,e.fillRect(f-h,d-h,h*2,h*2)}function o(f,d,h,m,x="#34221c"){e.fillStyle=x,e.textAlign="center",e.textBaseline="middle",e.font="bold "+m+'px STKaiti, KaiTi, "Songti SC", serif',Array.from(f).forEach((g,p)=>e.fillText(g,d,h+p*m*1.08))}function a(f,d){e.fillStyle="#ae3220",e.fillRect(f-16,d-16,32,32),o("\u91CD\u7F6E",f+7,d-7,12,"#ffeac3"),o("\u5BFA\u5370",f-7,d-7,12,"#ffeac3")}function l(f,d){e.save(),e.scale(f/512,d/1024),e.fillStyle="#d95d3d",e.beginPath(),e.arc(184,331,80,0,2*Xe),e.fill();for(let h=0;h<100;h++){let m=i()*512,x=i()*280+240;s(m,x,m+i()*118,x,"#fff4d459",i()*2)}for(let h=0;h<5;h++){let m=390+h*130,x=h%2?1:-1,g=["#8d9890","#668581","#416768","#304f50","#1c353b"][h],p=e.createLinearGradient(0,m-50,0,m+188);p.addColorStop(0,g),p.addColorStop(1,"#f4e5bf"),e.beginPath(),e.moveTo(-1,m+220);for(let y=-1;y<=513;y+=2){let w=y*.013+h*3.22,_=m+x*(y-254)*.38+67*Math.cos(w)+20*Math.sin(w*4)+9*Math.cos(w*9)+i()*11;if(e.lineTo(y,_),h>1&&i()<.18){e.fillStyle=g;let R=i()*(h*6);for(let M=0;M<6;M++)e.fillRect(y-M,_-R+R*M/6,2*M+1,R*.25)}}e.lineTo(514,m+220),e.fillStyle=p,e.fill();for(let y=0;y<36;y++){let w=i()*512,_=m+i()*102+91;s(w,_,w+25+i()*97,_,"#ffedc65e",1+i()*3)}}e.fillStyle="#fff9e1c7";for(let h=0;h<608;h++){let m=1+i()*2;e.fillRect(i()*512,370+i()*620,m,m)}for(let h=0;h<6;h++){let m=189+h*21,x=441-h*10+i()*22;s(m-9,x-3,m,x+1,"#394b49",2),s(m,x+1,m+7,x-6,"#394b49",2)}e.restore()}n(ed,"#f3dfb4",(f,d)=>{l(f,d),o("\u5C71\u975C\u96EA\u6DF1",410,85,54),a(399,336);for(let h=0;h<3800;h++)e.fillStyle="#412f1718",e.fillRect(i()*f,i()*d,1,1);for(let h of[0,d])r(f/2,h,f*.72,"#66310b4d","#66310b00")}),n(id,"#fceac1",(f,d)=>{e.save(),e.beginPath(),e.rect(0,0,285,d),e.clip(),l(245,d),e.restore();let h=e.createLinearGradient(186,0,251,0);h.addColorStop(0,"#fceac100"),h.addColorStop(1,"#fceac1"),e.fillStyle=h,e.fillRect(186,0,65,d),e.strokeStyle="#ae6d42",e.lineWidth=2,e.strokeRect(30,24,f-60,d-48),e.lineWidth=1,e.strokeRect(35,29,f-70,d-58);for(let m=0;m<8;m++)s(247+m*30,29,247+m*30,329,"#af603052");o("\u91CD\u7F6E\u7D00\u4E8B",526,80,59),o("\u85CF\u7D93\u95A3",444,65,23),a(444,170),o("\u6642\u6709\u66F4\u8FED",383,66,21),o("\u5377\u6709\u59CB\u7D42",352,103,21),o("\u5C55\u5377\u53EF\u95B1",292,185,21);for(let m of[0,f])r(m,d/2,210,"#ae66123b","#99571900")}),n(ms,"#1a4c49",(f,d)=>{for(let h of[6,17,d-6,d-17])s(0,h,f,h,"#e8b062",h===6?7:3);e.translate(f/2,d/2);for(let h of Re){e.save(),e.scale(h,1),e.strokeStyle="#daa254",e.lineWidth=5;for(let m=0;m<3;m++)e.beginPath(),e.moveTo(55+m*84,27),e.bezierCurveTo(104+m*84,28,147+m*84,-48,102+m*84,-48),e.bezierCurveTo(66+m*84,-48,72+m*84,6,100+m*84,-14),e.stroke(),e.beginPath(),e.ellipse(102+m*84,38,27,10,-.45,0,2*Xe),e.fillStyle="#90ae78",e.fill();e.restore()}for(let h=0;h<8;h++)e.rotate(Xe/4),e.beginPath(),e.ellipse(0,26,14,32,0,0,2*Xe),e.fillStyle="#a94228",e.fill(),e.strokeStyle="#ffd388",e.lineWidth=3,e.stroke();e.fillStyle="#ffd98b",e.beginPath(),e.arc(0,0,15,0,2*Xe),e.fill()}),n(Th,"#ffa855",(f,d)=>{r(f*.4,d*.32,d*.7,"#fffce0","#ffed9200");for(let h=0;h<22;h++){let m=i()*f,x=i()*d;s(m-90,x+60,m,x,"#b05c2344",3);for(let g=0;g<6;g++)e.beginPath(),e.ellipse(m+g*6-30,x+g*2,24,4,i()*2-1,0,2*Xe),e.fillStyle="#9e551f43",e.fill()}}),n(sd,"#fff",(f,d)=>{for(let h=0;h<850;h++)s(i()*f,i()*d,f,i()*d,"#2f1a140a",.9);for(let h of[6,14,d-6,d-14])s(0,h,f,h,"#26130faa",5);for(let h of[27,38,f-27,f-38])s(h,0,h,d,"#53220f80",5)}),n(rd,"#ffe6aa",(f,d)=>{e.translate(f/2,d/2),e.beginPath();for(let h=0;h<490;h++)e.lineTo(h*.2*Math.cos(h/8),h*.2*Math.sin(h/8));e.strokeStyle="#a85a2b",e.lineWidth=4,e.stroke()}),n(od,"#ff9637",(f,d)=>{let h=e.createLinearGradient(0,0,0,d);for(let[m,x]of[[0,"#c94a1b"],[.16,"#ffad40"],[.38,"#ffe28b"],[.53,"#fff4ba"],[.8,"#ffc559"],[1,"#d6641c"]])h.addColorStop(m,x);e.fillStyle=h,e.fillRect(0,0,f,d);for(let m=0;m<d;m+=5)s(0,m,f,m,"#c3633028")}),n(ad,"#f2d9a5",(f,d)=>{e.strokeStyle="#5f3e25",e.lineWidth=2,e.strokeRect(7,7,f-14,d-14),e.font="bold 34px STKaiti, KaiTi, serif",e.fillStyle="#4c2b1a",e.fillText("\u85CF\u7D93\u95A3\u8A18",26,50)});function c(f,d){for(let h=0;h<d*2;h++){let m=i()*f,x=i()*d;e.beginPath(),e.moveTo(m-330,x),e.bezierCurveTo(m-130,x+i()*5,m-10,x-4,m+300,x+i()*5),e.lineWidth=i()*1.5,e.strokeStyle=i()<.5?"#31120a22":"#ffdaa41a",e.stroke()}}n(ie,"#ffefe3",c),n(td,"#a85830",(f,d)=>{c(f,d),r(385,24,136,"#ffd7855a","#ffd78500");for(let[h,m,x]of[[50,79,81],[455,30,45],[449,94,49],[153,86,95],[271,79,90],[340,78,74]])r(h,m,x,"#240c05ee","#220d0200");e.strokeStyle="#502211a6",e.lineWidth=1.5,e.strokeRect(6,4,f-12,d-8),e.strokeStyle="#eba150a6",e.strokeRect(8,5,f-16,d-10)}),n(nd,"#351915",(f,d)=>{for(let h=0;h<19;h++){e.fillStyle=["#ac5831","#9d502e","#a15532","#b06438"][Math.floor(i()*4)],e.fillRect(0,h*48+2,f,46),s(0,h*48+3,f,h*48+3,"#d38754",1.5);for(let m=i()*410;m<f;m+=404)s(m,h*48,m,h*48+48,"#502118",2)}c(f,d),e.fillStyle="#481712",e.fillRect(149,153,598,602),e.fillStyle="#8f2f22",e.fillRect(153,157,590,593),e.save(),e.translate(448,454);for(let h=0;h<4;h++){e.rotate(Xe/2),s(-290,-289,290,-289,"#dda654",3),s(-261,-261,261,-261,"#dda654",2),s(-254,-254,254,-254,"#daa052",1);for(let m=-282;m<280;m+=27)e.strokeStyle="#daa75b",e.lineWidth=3,e.strokeRect(m,-282,21,15),s(m+11,-281,m+11,-274,"#daa75b",3)}e.restore(),r(f/2,d*.38,345,"#170a08de","#160c0b00");for(let h of[0,f])r(h,d*.4,338,"#210e0be8","#210e0b00");for(let h of[242,651])for(let m of[265,407])r(h,m,76,"#160907ee","#16090700");e.transform(1,0,-.56,1,0,0),e.fillStyle="#ffd47830";for(let h=0;h<5;h++)for(let m=0;m<4;m++)e.fillRect(629+h*92,573+m*86,80,71)});let u=new Me(t);return u.colorSpace=ne,u.anisotropy=4,u}function cd(i){let t=725,e=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,n=[],s=[],r=[],o=[],a=new He,l=new De,c=new Dn(1,1,1,12),u=new Kn(1,14),f=new Un(1,12,8),d=new j,h=new j,m=new kt,x=new Jt,g=new Yt,p=new Ke,y=new Jt,w=!1;function _(S,N,J,G,ft,St=0,mt=0){let O=y;y=O.clone().multiply(new Jt().makeRotationFromEuler(p.set(St,G,mt,"YXZ")).setPosition(S,N,J)),ft(),y=O}function R(S,N,J,G,ft,St,mt,O,D=xo,I=!1){x.makeScale(ft,St,mt).setPosition(N,J,G).premultiply(y),g.getNormalMatrix(x),m.set(O);let V=n.length/3,$=S.attributes,[st,_t,vt,B]=D;for(let K=0;K<$.position.count;K++){d.fromBufferAttribute($.position,K).applyMatrix4(x),h.fromBufferAttribute($.normal,K).applyNormalMatrix(g),n.push(d.x,d.y,d.z);let Q=.74-Math.abs(d.x),it=1.68-d.y,ut=.05-d.z,dt=.175/(.13+Q*Q+it*it+ut*ut),ct=.72+.23*h.y+.18*h.z-.11*h.x,at=1;if(w){let pt=Math.min(1.42-Math.abs(d.x),d.z+.727),A=(d.y-.339)%.302;at=Math.min(1,.16+pt*2.92),d.y>.34&&d.y<1.849&&(at*=1-Math.max(0,A-.172)*3.8)}let ht=I?1:at*ct*(.52+dt+.24*Math.min(1,d.y)+.14*d.z);s.push(m.r*ht,m.g*ht*(I?1:.96-.125*dt),m.b*ht*(I?1:.97-.207*dt)),r.push((st+2+$.uv.getX(K)*(vt-4))/2048,1-(_t+2+(1-$.uv.getY(K))*(B-4))/1024)}for(let K of S.index.array)o.push(V+K)}let M=(S,N,J,G,ft,St,mt,O)=>R(a,S,N,J,G,ft,St,mt,O),C=(S,N,J,G,ft,St,mt=16777215,O=!1)=>R(l,S,N,J,G,ft,1,mt,St,O),U=(S,N,J,G,ft,St)=>R(c,S,N,J,G,ft,G,St),T=(S,N,J,G,ft,St,mt,O=!1)=>R(f,S,N,J,G,ft,St,mt,xo,O),v=(S,N,J,G,ft,St,mt=16777215)=>_(S,N,J,0,()=>C(0,0,0,G,ft,St,mt,!0),-Xe/2),P=(S,N,J,G,ft,St)=>R(new Ki(G,ft,5,24),S,N,J,1,1,1,St);v(0,0,.42,2.89,2.82,nd),M(0,1.04,-.706,2.84,2.08,.045,pe,ie);for(let S=-2;S<=2;S++)M(S*.18,1,-.674,.166,2,.03,We,ie);M(0,1.257,-.632,.768,1.53,.031,Sh),C(0,1.257,-.613,.746,1.49,ie,6718070),C(0,1.257,-.61,.639,1.276,xo,Tn),C(0,1.257,-.607,.624,1.256,ed,16772298,!0);for(let S of Re)C(0,1.257+S*.693,-.608,.725,.097,ms),_(0,1.257+S*.76,-.608,0,()=>{U(0,0,0,.024,.849,Di);for(let N of Re)U(0,N*.396,0,.026,.034,Tn)},0,Xe/2);let q=[4753526,9846319,3167864,7692632];function Y(S,N,J,G,ft,St){for(let mt=0;mt<ft;mt++){let O=.033+e()*.009;_(S+(e()-.5)*.017,N+O*.5,J+e()*.014,(e()-.5)*.062,()=>{M(0,0,0,G,O,.189,16767392);let D=q[St];for(let I of Re)M(0,I*(O/2-.002),0,G+.006,.006,.196,D);if(M(0,0,.099,G,O,.008,D,sd),mt===ft-1){v(-G*.16,O*.5+.002,.027,G*.46,.046,ad);for(let I=0;I<4;I++)M(G*(I*.239-.35),O*.5+.001,-.088,.005,.002,.019,15121012)}C(-G*.21,0,.104,G*.31,O*.57,xo,16770466);for(let I=0;I<4;I++)C(G*(.055+.107*I),0,.104,.005,O*.8,xo,15186293)}),N+=O+.001}}function tt(S,N,J){for(let G=0;G<3;G++)for(let ft=0;ft<3-G;ft++){let mt=S+(ft-1+G/2)*.087,O=N+.043+G*.076,D=J+e()*.025;_(mt,O,D,0,()=>{U(0,0,0,.043,.207,15317352),U(0,.061,0,.043+.001,.024,ps),U(0,.114,0,.012,.031,Di)},Xe/2),R(u,mt,O,D+.104,.043,.043,1,16777215,rd)}}function et(S,N){w=!0,M(0,.96,.03,S,1.89,.06,Di,ie);for(let J of Re)M(J*(S/2-.023),.98,.167,.046,1.96,.33,pe,ie),M(J*(S/2-.022),1,.334,.009,1.87,.005,mn);for(let J=0;J<=5;J++){let G=.34+J*.302;if(M(0,G,.167,S-.08,.037,.31,We,ie),M(0,G-.018,.31,S-.082,.016,.034,pe),J===5)break;for(let ft of Re){let St=ft*(S-.08)*.25;(J+N*2+(ft===1?2:0))%5===0?tt(St,G+.02,.18):Y(St,G+.02,.18,.265+e()*.035,3+Math.floor(e()*4),(N+J+(ft===1?1:0))%4)}}M(0,.16,.16,S-.09,.32,.277,pe);for(let J of Re){let G=J*(S-.085)/4,ft=(S-.109)/2;M(G,.19,.303,ft,.23,.039,We,ie),M(G,.19,.324,ft-.036,.189,.011,pe,ie),R(u,G,.201,.332,.052,.052,1,mn),T(G,.201,.342,.017,.017,.018,Tn),P(G,.174,.348,.03,.005,Tn)}M(0,.044,.17,S+.022,.077,.342,We,ie),M(0,1.929,.174,S,.126,.319,We,ie),C(0,1.929,.336,S-.04,.111,ms),M(0,2.014,.176,S+.042,.05,.355,pe,ie),M(0,1.991,.344,S+.017,.011,.014,Tn),w=!1}for(let S of Re)_(.823*S,0,-.727,0,()=>et(.797,S===1?1:2)),_(S*1.42,0,.015,-S*Xe/2,()=>et(.867,S===1?3:0)),_(S*.936,0,1.518,Xe,()=>{M(0,1,.02,.84,2,.04,pe,ie),C(0,1.273,.042,.71,1.16,Th,16440749,!0);for(let N of Re)M(N*.38,1,.043,.055,2,.066,We,ie),M(0,1.273+N*.59,.051,.72,.041,.052,We,ie);for(let N=-3;N<=3;N++)M(N*.097,1.273,.055,.017,1.16,.026,pe);for(let N=-1;N<=1;N++)M(0,1.273+.311*N,.059,.72,.026,.028,pe);M(0,.345,.058,.67,.546,.017,We,ie),M(0,.345,.071,.611,.485,.016,pe,ie),C(0,.345,.083,.546,.155,ms)}),_(S*1.42,0,.987,-S*Xe/2,()=>{M(0,1.015,.022,1.075,2.03,.044,pe,ie),C(0,1.271,.048,.922,1.312,Th,16777215,!0);for(let N of Re){M(N*.461,1,.079,.062,2,.068,We,ie),M(N*.399,1.271,.075,.02,1.32,.039,pe),M(0,1.271+N*.658,.081,.924,.062,.069,We,ie),M(0,1.271+N*.58,.075,.839,.018,.036,pe);for(let J of Re){let G=J*.292,ft=1.271+N*.47;M(G,ft,.082,.239,.02,.036,pe),M(J*.177,1.271+N*.531,.082,.02,.14,.036,pe),M(G,1.271+N*.444,.083,.02,.298,.036,pe)}}for(let N=-3;N<=3;N++)M(N*.097,1.271,.077,.016,1.166,.032,pe);for(let N=-1;N<=1;N++)M(0,1.271+.31*N,.078,.823,.017,.035,pe);M(0,.311,.074,.856,.453,.044,We,ie),M(0,.311,.099,.794,.389,.012,pe,ie),C(0,.312,.109,.732,.218,ms)});for(let S of Re){for(let N of Re){let J=S*.655,G=.07+N*.222;M(J,.285,G,.09,.57,.091,We,ie),M(J,.297,G,.067,.497,.099,pe,ie);for(let ft of[.05,.487])M(J,ft,G,.119,.077,.117,pe,ie),M(J,ft+.028,G,.123,.012,.121,mn);M(J-S*.046,.443,G,.099,.092,.084,We,ie),M(J-S*.091,.469,G,.087,.084,.081,We,ie)}M(S*.655,.144,.07,.063,.06,.48,pe,ie),M(S*.674,.498,.07,.057,.139,.486,We,ie),M(S*.656,.293,.344,.009,.346,.004,mn)}M(0,.51,.285,1.28,.091,.099,pe,ie);for(let S of Re)C(S*.293,.515,.336,.578,.069,ms);M(0,.558,.07,1.462,.037,.541,mn),M(0,.593,.07,1.519,.061,.58,We,ie),v(0,.624,.07,1.436,.527,td);for(let S of Re)M(S*.713,.593,.361,.075,.045,.005,mn),T(S*.714,.592,.364,.008,.009,.004,Tn);_(0,.737,.09,0,()=>{M(0,-.022,0,.735,.036,.409,pe,ie),M(0,0,0,.708,.013,.391,14131273),v(0,.008,0,.677,.382,id);for(let S of Re)_(S*.351,.017,0,0,()=>{U(0,0,0,.041,.383,16767383),U(0,0,0,.022,.468,Di);for(let N of Re)U(0,N*.203,0,.024,.018,Tn)},Xe/2),M(S*.246,-.088,-.117,.047,.12,.053,pe)},.415),Y(-.553,.625,.134,.257,3,2),_(.552,.625,-.067,.15,()=>{U(0,.086,0,.073,.171,Nc);for(let S of[.016,.157])U(0,S,0,.074,.013,mn);U(0,.172,0,.062,.006,Di);for(let S=-2;S<3;S++)_(S*.013,.104,e()*.046-.025,0,()=>{let N=.195+e()*.125;U(0,N/2,0,.008,N,We),U(0,N-.01,0,.009,.042,Di),U(0,N+.01,0,.009,.009,Tn),T(0,N+.037,0,.011,.027,.011,4663074)},e()*.23-.09,-S*.13)}),T(.544,.654,.18,.104,.036,.078,3289651),T(.55,.678,.18,.079,.013,.06,1644313),M(.586,.69,.206,.023,.013,.091,Di);for(let S of Re)_(S*.748,1.68,.05,0,()=>{U(0,.431,0,.009,.49,mn);for(let G of[.262,.303,.345])T(0,G,0,.018,.023,.018,Tn);let N=[[.061,-.196],[.109,-.164],[.127,-.114],[.135,0],[.127,.114],[.109,.164],[.061,.196]],J=new fi(N.map(G=>new Lt(...G)),24);R(J,0,0,0,1,1,1,16777215,od,!0);for(let G=0;G<8;G++)_(0,0,0,G*Xe/4,()=>{for(let ft=1;ft<N.length;ft++){let[St,mt]=N[ft-1],[O,D]=N[ft];_(0,(mt+D)/2,(St+O)/2+.007,0,()=>U(0,0,0,.004,Math.hypot(O-St,D-mt)+.002,mn),Math.atan2(O-St,D-mt))}});for(let G of Re)U(0,G*.197,0,.102,.025,pe),U(0,G*.183,0,.104,.013,Tn),U(0,G*.218,0,.065,.022,mn),T(0,G*.231,0,.042,.031,.042,Di);U(0,-.296,0,.007,.099,ps),T(0,-.3,0,.024,.031,.024,Tn),U(0,-.388,0,.022,.128,ps),U(0,-.336,0,.024,.016,mn)});M(0,2.47,.39,2.91,.043,2.43,Sh,ie);for(let S=0;S<4;S++)_(0,0,.393,S*Xe/2,()=>{M(0,2.229,-1.041,2.154,.294,.146,ps,ie);for(let N of Re)C(.523*N,2.221,-.966,.944,.171,ms),M(0,2.22+N*.102,-1.013,2.109,.021,.147,mn),M(N*1.045,2.333,0,.075,.148,2.23,pe,ie);for(let N of[-.967,0,.967]){for(let J=0;J<3;J++)M(N,2.064+J*.131,-.967,.135+.094*J,.067,.175,J===1?ps:Nc),M(N,2.101+J*.131,-.942,.117+.094*J,.011,.145,mn);M(N,2.182,-.95,.073,.239,.163,pe)}});for(let S=0;S<8;S++)_(0,0,.393,S*Xe/4,()=>{for(let N=0;N<4;N++){let J=.932-.157*N;M(0,2.235+N*.06,-J,J*.831,.074,.167,[Nc,ps,Sh,Nc][N]),M(0,2.192+N*.06,-J,J*.828,.018,.025,Tn)}T(0,2.373,.21,.096,.055,.189,mn),T(0,2.341,.21,.061,.039,.122,ps)});T(0,2.314,.393,.132,.074,.132,Tn);let L=new $t;L.setAttribute("position",new Bt(n,3)),L.setAttribute("color",new Bt(s,3)),L.setAttribute("uv",new Bt(r,2)),L.setIndex(o);let W=new Zt(L,new ve({map:Wx(e),vertexColors:!0}));return W.name="\u85CF\u7ECF\u9601",W.position.set(7.88,.58,0),i.add(W),W}function ld(i){let{width:t,depth:e,rise:n,shape:s,upturn:r=Math.min(.85,n*.1),segmentsX:o=Math.max(18,Math.round(t*.55)),segmentsZ:a=Math.max(14,Math.round(e*.55)),uvUnit:l=3.2}=i,c=t/2,u=e/2,f=s==="pyramid"?0:s==="xieshan"?Math.max(c*.65,c-u*.62):Math.max(s==="flatHip"?0:c*.08,c-u),d=u-(c-f),h=(_,R)=>{let M=Math.min(1,Math.abs(_)/c),C=Math.min(1,Math.abs(R)/u),U=s==="xieshan"?Math.abs(_)>f+1e-6?(d+Math.abs(_)-f)/u:0:(Math.abs(_)-f)/(c-f),T=s==="gable"?C:Math.min(1,Math.max(C,U)),v=s==="flatHip"?1.34:1.55,P=(M*C)**3.7;return n*(1-T)**v+r*(.13*T**3+1.79*P)},m=[],x=[],g=[],p=Array.from({length:o+1},(_,R)=>-c+R/o*t);if(s==="xieshan"){for(let _ of[-1,1])p.push(_*f,_*(f+1e-4));p.sort((_,R)=>_-R)}let y=p.length;for(let _=0;_<=a;_+=1){let R=-u+_/a*e;for(let M of p){let C=h(M,R);m.push(M,C,R),x.push(M/l,(R+u)/l)}}for(let _=0;_<a;_+=1)for(let R=0;R<y-1;R+=1){let M=_*y+R,C=M+1,U=M+y,T=U+1;g.push(M,U,C,C,U,T)}let w=new $t;return w.setAttribute("position",new Bt(m,3)),w.setAttribute("uv",new Bt(x,2)),w.setIndex(g),w.computeVertexNormals(),w.computeBoundingSphere(),{geometry:w,halfWidth:c,halfDepth:u,ridgeHalf:f,rise:n,upturn:r,heightAt:h}}var xi=Math.PI,wn=[-1,1],xe=(i,t,e)=>new j(i,t,e),gi=2506316,hd=1518130,ur=11351586,ud=1797218,_o=13469504,Fn=16761954,gs=15201023,wh=6629666,yo=9788203,fd=[0,0,1024,1024],Fc=[1024,0,1024,228],dd=[1024,228,1024,172],Ah=[1024,400,256,256],pd=[1280,400,768,256],md=[1024,656,1024,352],Eh=[1032,1010,32,12];function Xx(){let i=document.createElement("canvas");i.width=2048,i.height=1024;let t=i.getContext("2d"),e=361,n=()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296,s=(c,u,f,d,h)=>{t.fillStyle=c,t.fillRect(u,f,d,h)},r=(c,u,f,d)=>{t.fillStyle=d,t.beginPath(),t.arc(c,u,f,0,2*xi),t.fill()};function o([c,u,f,d],h){t.save(),t.translate(c,u),t.beginPath(),t.rect(0,0,f,d),t.clip(),h(f,d),t.restore()}function a(c,u,f){t.save(),t.translate(c,u),t.scale(f,f);for(let d=0;d<8;d++)t.rotate(xi/4),t.beginPath(),t.moveTo(0,.05),t.quadraticCurveTo(.42,.52,0,.94),t.quadraticCurveTo(-.42,.52,0,.05),t.fillStyle=d%2?"#ec722e":"#bf3624",t.fill(),t.lineWidth=.045,t.strokeStyle="#ffe5a2",t.stroke();r(0,0,.25,"#ffe99e"),r(0,0,.14,"#e29636"),t.restore()}o(fd,(c,u)=>{s("#355465",0,0,c,u);for(let d=0;d<16;d++){let h=t.createLinearGradient(0,d*64,0,d*64+64);h.addColorStop(0,"#142735"),h.addColorStop(.25,"#294357"),h.addColorStop(.94,"#42677a"),h.addColorStop(1,"#8eacbb"),s(h,0,d*64,c,64)}for(let d=0;d<16;d++){let h=t.createLinearGradient(d*64,0,d*64+64,0);for(let[m,x]of[[0,"#15253096"],[.37,"#547a8f62"],[.52,"#b7cbd58a"],[.7,"#28435938"],[1,"#182e4389"]])h.addColorStop(m,x);s(h,d*64,0,64,u)}let f=Array.from({length:16},()=>n()*72);for(let[d,h]of[[18,"#172f43a9"],[9,"#99b7ce"],[0,"#e6f4ff"]]){t.beginPath(),t.moveTo(0,0);for(let m=0;m<=c;m+=2){let x=2*xi*m/c,g=f[Math.min(15,m>>6)];t.lineTo(m,u-95+d+49*Math.sin(x)+27*Math.cos(3*x)+12*Math.sin(8*x)-g*(1-Math.cos(16*x))*.5+6*Math.sin(83*x))}t.lineTo(c,0),t.closePath(),t.fillStyle=h,t.fill()}for(let d=0;d<16;d++){let h=t.createLinearGradient(d*64,0,d*64+64,0);for(let[m,x]of[[0,"#6188b328"],[.44,"#ffffff62"],[.61,"#cbe2fb45"],[1,"#6188b328"]])h.addColorStop(m,x);s(h,d*64,0,64,u)}for(let d=0;d<138;d++){let h=n()*c,m=n()*790,x=12+n()*116,g=t.createRadialGradient(h,m,0,h,m,x);g.addColorStop(0,d%3?"#ffffff51":"#6384a227"),g.addColorStop(1,"#ffffff00"),s(g,h-x,m-x,2*x,2*x)}for(let d=0;d<2600;d++)r(n()*c,n()*u,n()*1.8,"#ffffff38")}),o(Fc,(c,u)=>{s("#092e39",0,0,c,u),s("#286e67",5,5,c-10,u-10),s("#0f4752",20,21,c-40,u-42);for(let f of[7,18,u-22,u-11])s("#ffd080",0,f,c,4);t.translate(c/2,u/2);for(let f of wn){t.save(),t.scale(f,1),t.lineWidth=8,t.strokeStyle="#f4b85d";for(let d=0;d<3;d++)t.beginPath(),t.moveTo(85+117*d,43),t.bezierCurveTo(142+117*d,29,228+117*d,-75,152+117*d,-68),t.bezierCurveTo(108+117*d,-62,117+117*d,-14,150+117*d,-25),t.stroke(),t.fillStyle="#7ab58d",t.beginPath(),t.ellipse(165+117*d,42,42,13,-.48,0,2*xi),t.fill();t.restore()}r(0,0,93,"#e9b458"),r(0,0,88,"#1a413f"),a(0,0,83)}),o(Ah,()=>{for(let[c,u]of[[125,"#101e2a"],[118,"#7294a3"],[112,"#294455"],[99,"#dda35c"],[93,"#183641"]])r(128,128,c,u);a(128,128,91)}),o(dd,(c,u)=>{for(let f=0;f<=8;f++)t.save(),t.translate(f*c/8,0),t.fillStyle="#253c47",t.strokeStyle="#658b9b",t.lineWidth=5,t.beginPath(),t.moveTo(-55,35),t.lineTo(55,35),t.quadraticCurveTo(53,127,0,158),t.quadraticCurveTo(-53,127,-55,35),t.fill(),t.stroke(),t.lineWidth=4,t.strokeStyle="#e4bc76",t.beginPath(),t.moveTo(-33,86),t.lineTo(0,136),t.lineTo(33,86),t.stroke(),r(0,95,9,"#dcb15d"),t.restore()}),o(pd,(c,u)=>{s("#851b18",0,0,c,u);for(let[f,d,h]of[[0,36,"#362421"],[34,15,"#f4bb5b"],[53,41,"#1b7368"],[120,105,"#254654"],[225,15,"#fab858"]])s(h,0,f,c,d);for(let f=0;f<8;f++){let d=96*f+48;s("#912b20",d-40,113,80,108),s("#e2be75",d-35,121,70,92),s("#335c5a",d-30,126,60,82),a(d,168,31)}}),o(md,(c,u)=>{s("#62231e",0,0,c,u);for(let f=0;f<8;f++){let d=f*128;s("#a04028",d+7,0,110,u),s("#d08243",d+12,0,7,u),s("#7d2a1b",d+32,0,68,u)}for(let f of[62,u-60])s("#da9944",0,f,c,5)}),s("#ffffff",1024,1008,1024,16);let l=new Me(i);return l.colorSpace=ne,l.anisotropy=4,l}function gd({add:i,box:t,pillar:e,lathe:n,polyline:s,ball:r}){let o=new Ce({map:Xx(),vertexColors:!0,alphaTest:.36,side:ue}),a=[],l=[],c=[],u=[],f=new kt;function d(R,M,C,U,T=16777215){a.push(R.x,R.y,R.z),l.push((M[0]+2+C*(M[2]-4))/2048,1-(M[1]+2+U*(M[3]-4))/1024),f.set(T),c.push(f.r,f.g,f.b)}function h(R,M,C,U,T,v,P=0,q=1){let Y=a.length/3;d(R,T,P,0,v),d(M,T,q,0,v),d(C,T,P,1,v),d(U,T,q,1,v),u.push(Y,Y+2,Y+1,Y+1,Y+2,Y+3)}function m(){if(!u.length)return;let R=new $t;R.setAttribute("position",new Bt(a,3)),R.setAttribute("color",new Bt(c,3)),R.setAttribute("uv",new Bt(l,2)),R.setIndex(u),R.computeVertexNormals(),a=[],l=[],c=[],u=[];let M=new Zt(R,o);return M.name="\u7409\u7483\u74E6\u4E0E\u5F69\u6881",M.castShadow=M.receiveShadow=!0,M}function x(R,M,C,U,T,v){let P=U>5?1:.79;for(let q of[!0,!1])for(let Y of wn){let tt=q?U:T,et=q?v:U>9?4:3,L=(q?T:U)/2,W=tt/et,S=(J,G,ft)=>q?xe(R+J,M+G,C+Y*(L+ft)):xe(R+Y*(L+ft),M+G,C+J),N=(J,G,ft,St,mt,O,D)=>{let I=S(J,G*P,ft*P);t(I.x,I.y,I.z,(q?St:O)*P,mt*P,(q?O:St)*P,D)};for(let J=0;J<=et;J++){let G=J*W-tt/2;if(J<et){let St=G+.045,mt=G+W-.045;h(S(St,-.096,.161),S(mt,-.096,.161),S(St,-.367,.161),S(mt,-.367,.161),Fc)}if(!q&&(J===0||J===et))continue;N(G,-.292,.217,.205,.11,.225,_o),N(G,-.197,.281,.433,.092,.238,ur),N(G,-.111,.33,.172,.091,.526,ud),N(G,-.041,.435,.728,.093,.212,ur);for(let St of wn)N(G+St*.172*P,-.112,.299,.113,.092,.226,Fn),N(G+St*.311*P,.024,.44,.112,.086,.206,ud);let ft=.068*P;h(S(G-ft,-.044*P,.605*P),S(G+ft,-.044*P,.605*P),S(G-ft,-.178*P,.605*P),S(G+ft,-.178*P,.605*P),Ah)}}}let g,p;function y(R,M,C,U){if(!p){let T=new Ji;T.moveTo(-.132,0),T.lineTo(.092,0),T.lineTo(.082,.098),T.lineTo(.147,.14),T.lineTo(.085,.171),T.lineTo(.038,.239),T.lineTo(-.023,.205),T.lineTo(-.01,.107),T.quadraticCurveTo(-.106,.086,-.167,.176),T.quadraticCurveTo(-.181,.082,-.112,.048),T.closePath(),p=new Ks(T,{depth:.112,bevelEnabled:!1,curveSegments:3}),p.translate(0,0,-.056)}i(p,_o,R.x,R.y,R.z,xe(U,U,U),new $e().setFromAxisAngle(xe(0,1,0),Math.atan2(-C,M)))}function w(R,M,C,U,T){if(!g){let P=new Ji;P.moveTo(-.35,0),P.lineTo(.26,0),P.bezierCurveTo(.4,.13,.315,.35,.39,.46),P.quadraticCurveTo(.66,.86,.36,1.02),P.quadraticCurveTo(.46,.76,.23,.68),P.quadraticCurveTo(.04,.58,-.08,.75),P.quadraticCurveTo(-.06,.48,.09,.43),P.lineTo(-.21,.38),P.lineTo(-.32,.29),P.lineTo(-.24,.22),P.lineTo(-.09,.16),P.lineTo(-.34,.11),P.closePath(),g=new Ks(P,{depth:.235,bevelSegments:1,steps:1,curveSegments:5,bevelSize:.025,bevelThickness:.026}),g.translate(0,0,-.1175)}i(g,_o,R,M,C,xe(T,T,T),new $e().setFromAxisAngle(xe(0,1,0),U<0?xi:0));let v=(P,q,Y)=>xe(R+U*P*T,M+q*T,C+Y*T);for(let P of wn){let q=(tt,et)=>v(tt,et,P*.167);s([q(-.23,.29),q(.025,.34),q(.209,.283),q(.248,.45),q(.086,.566)],.026*T,Fn,8),s([q(.28,.196),q(.331,.377),q(.314,.512),q(.186,.622)],.024*T,yo,8);let Y=q(-.092,.255);r(Y.x,Y.y,Y.z,.067*T,.067*T,.026*T,hd),r(Y.x,Y.y,Y.z+P*.02*T,.031*T,.031*T,.011*T,Fn)}s([v(-.019,.647,0),v(.158,.522,0),v(.379,.606,0),v(.433,.779,0)],.046*T,yo,7),s([v(.15,.63,0),v(.32,.68,0),v(.404,.79,0),v(.356,1.012,0)],.038*T,gs,6)}function _(R,M,C,U,T,v,P,q=!1,Y=1,tt=!1){let et=!q&&!tt,L=U/2,W=T/2,S=Y?Math.min(1,U/7.3):.48,{geometry:N,heightAt:J,ridgeHalf:G}=ld({width:U,depth:T,rise:v,shape:et?"xieshan":q?"pyramid":"flatHip",upturn:P,segmentsX:Y?30:12,segmentsZ:Y?24:12}),ft=(mt,O,D=0)=>xe(R+mt,M+J(mt,O)+D,C+O);i(N,Y?wh:gs,R,M,C);let St=W-L+G;if(q&&Y&&U<5)for(let mt of wn)for(let O=-1;O<=1;O++){let D=R+O*.77;h(xe(D-.38,M-.06,C+mt*1.314),xe(D+.38,M-.06,C+mt*1.314),xe(D-.38,M-.218,C+mt*1.314),xe(D+.38,M-.218,C+mt*1.314),Fc),t(D,M-.366,C+mt*1.174,.62,.258,.023,wh);for(let I=-2;I<=2;I++)t(D+I*.108,M-.373,C+mt*1.193,.064,.187,.017,16426824)}for(let mt of wn)for(let O of[!0,!1]){let D=O?L:W,I=O?W:L,V=(dt,ct,at=0)=>O?ft(dt,mt*ct,at):ft(mt*ct,dt,at),$=(dt,ct,at)=>{let ht=V(dt,I,at);return O?ht.z+=mt*ct:ht.x+=mt*ct,ht};if(!Y){let dt=Array.from({length:15},(ct,at)=>$(D*(at/7-1),0,-.065));s(dt,.072,gi,14,5),s(dt.map(ct=>ct.add(xe(0,.086,0))),.042,gs,14,4);continue}let st=Math.ceil(2*D/(.222*S)),_t=2*D/st,vt=O?mt>0:R*mt<0,B=dt=>{let ct=Math.abs(dt);if(et)return O?ct<=G?0:St+ct-G:Math.max(G+3e-4,L-W+ct);let at=O?W*Math.max(0,(ct-G)/(L-G)):G+(L-G)*ct/W;return tt?Math.max(I-2.23,at):at},K=et?14:tt?5:7,Q=vt?4:2,it=K+1;for(let dt=0;dt<st;dt+=16){let ct=Math.min(st-dt,16);for(let at=0;at<=ct*Q;at++){let ht=-D+_t*(dt+at/Q),pt=B(ht),A=(1-Math.cos(2*xi*at/Q))*.5,b=.016*Math.sin(3*ht)+.012*Math.cos(7*ht+C);for(let F=0;F<=K;F++){let rt=F/K,k=pt+(I-pt)*rt,E=.093+b+.023*Math.sin(5*k+ht)+.019*Math.cos(k*3-ht*2.3),H=Math.min(1,Math.max(0,(.99-rt)*6)),Z=E*H*S+A*(.305-.206*H)*_t,X=a.length/3;d(V(ht,k,Z+.013*S),fd,at/Q/16,rt),at&&F&&u.push(X-it-1,X-it,X,X-it-1,X,X-1)}}}let ut=Math.min(1.36,Math.min(L,W)*.49);for(let dt=0;dt<st;dt++){let ct=-D+_t*dt,at=ct+_t,ht=ct+_t*.5,pt=(E,H)=>$(ct,E*S,H*S),A=(E,H)=>$(at,E*S,H*S),b=dt%8/8,F=b+.125;h(pt(0,.025),A(0,.025),pt(0,-.29),A(0,-.29),pd,16777215,b,F),h(pt(.026,.071),A(.026,.071),pt(.026,-.151),A(.026,-.151),dd,16777215,b,F);let rt=.417*_t;h($(ht-rt,.049*S,.005+rt),$(ht+rt,.049*S,.005+rt),$(ht-rt,.049*S,.005-rt),$(ht+rt,.049*S,.005-rt),Ah);let k=(E,H)=>V(E*(1-ut/D),I-ut,H*S);if(h(pt(-.014,-.179),A(-.014,-.179),k(ct,-.174),k(at,-.174),md,16777215,b,F),vt){let E=(lt,nt)=>$(ht+.934*rt*Math.cos(lt*xi/4),nt*S,.005+.934*rt*Math.sin(lt*xi/4));for(let lt=0;lt<8;lt++)h(E(lt,0),E(lt+1,0),E(lt,.048),E(lt+1,.048),Eh,gi);let H=(lt,nt)=>$(ht+lt,-.063*S,nt*S),Z=(lt,nt)=>k(ht+lt,nt),X=.18*_t;h(H(-X,-.238),H(X,-.238),Z(-X,-.232),Z(X,-.232),Eh,ur);for(let lt of wn){let nt=lt*X;h(H(nt,-.135),Z(nt,-.123),H(nt,-.238),Z(nt,-.232),Eh,lt===1?wh:_o)}}}}if(et){t(R,M+v+.133*S,C,2*G+.075*S,.284*S,.257*S,gi),t(R,M+v+.21*S,C,2*G+.17*S,.058*S,.289*S,Fn),t(R,M+v+.307*S,C,2*G+.213*S,.139*S,.305*S,hd);let mt=Math.max(3,Math.round(2*G/.85)),O=2*G/mt;for(let I of wn)for(let V=0;V<mt;V++){let $=R-G+V*O,st=$+O,_t=C+I*.132*S;h(xe($,M+v+.174*S,_t),xe(st,M+v+.174*S,_t),xe($,M+v+.018*S,_t),xe(st,M+v+.018*S,_t),Fc)}let D=Array.from({length:21},(I,V)=>xe(R+G*(V/10-1),M+v+(.378+.017*Math.sin(V*1.53))*S,C));s(D,.088*S,gs,20,6);for(let I of wn){w(R+I*G,M+v+.071*S,C,I,S);let V=ft(I*(G+.001),0,.04),$=2*St;t(V.x,V.y,C,.27*S,.145*S,$,gi),t(V.x,V.y+.082*S,C,.247*S,.041*S,$,Fn);for(let st=-5;st<=5;st++){let _t=St*st/6,vt=ft(I*G,_t);t(V.x+I*.056*S,(vt.y+V.y)*.5,C+_t,.069*S,Math.max(.02,vt.y-V.y),.073*S,st===0?Fn:ur)}for(let st of wn){let _t=Array.from({length:13},(vt,B)=>ft(I*G,st*St*B/12,.1*S));s(_t,.118*S,gi,12,6),s(_t.map(vt=>vt.clone().add(xe(I*.107*S,-.097*S,0))),.043*S,Fn,12),s(_t.map(vt=>vt.clone().add(xe(0,.099*S,0))),.058*S,gs,12)}}}else if(tt)for(let mt of wn){let O=ft(0,mt*(W-1.99),.106);t(R,O.y,O.z,U-3.82,.133,.139,gi),t(R,O.y+.068,O.z,U-3.86,.056,.131,gs);let D=ft(mt*(L-1.94),0,.084);t(D.x,D.y,C,.14,.146,T-3.9,gi)}else{let mt=Y?S:.45;n(R,M+v,C,[[.261,0],[.201,.132],[.104,.187],[.114,.247],[.223,.306],[.172,.372],[.095,.413],[.037,.968],[0,1.18]].map(([O,D])=>[O*mt,D*mt]),yo,10);for(let O=0;O<4;O++)e(R,M+v+(.454+.095*O)*mt,C,(.149-O*.022)*mt,.042*mt,Fn);r(R,M+v+.889*mt,C,.094*mt,.146*mt,.094*mt,Fn)}for(let mt of wn)for(let O of wn){let D=et?St:tt?W-2.05:0,I=Array.from({length:13},(Q,it)=>{let ut=D+(W-D)*it/12;return ft(mt*(et?L-W+ut:G+(L-G)*ut/W),O*ut,.091*S)}),V=I.at(-1);if(I.push(V.clone().add(xe(mt*.125*S,.229*S,O*.125*S))),I.push(V.clone().add(xe(mt*.156*S,.387*S,O*.156*S))),s(I,.125*S,gi,16,6),s(I.slice(0,14).map(Q=>Q.clone().add(xe(0,.113*S,0))),.062*S,gs,16,5),!Y)continue;for(let Q=0;Q<(q?2:3);Q++){let it=I[11-2*Q].clone();it.y+=.135*S,y(it,mt,O,(1.07-.17*Q)*S)}let $=I.slice(5,14).map(Q=>Q.clone().add(xe(0,-.298*S,0)));s($,.101*S,ur,9,6),s($.map(Q=>Q.clone().add(xe(0,-.074*S,0))),.043*S,Fn,9);let st=I.at(-1),_t=st.clone().add(xe(-mt*.09*S,.186*S,-O*.09*S));s([st.clone().add(xe(-mt*.208*S,-.269*S,-O*.208*S)),st,_t],.062*S,Fn,6),r(st.x,st.y,st.z,.121*S,.102*S,.12*S,gi),r(_t.x,_t.y,_t.z,.058*S,.059*S,.058*S,_o);let vt=V.x-mt*.081*S,B=V.z-O*.081*S,K=V.y-.29*S;e(vt,K-.218*S,B,.015*S,.23*S,yo),n(vt,K-.435*S,B,[[.109,0],[.086,.026],[.066,.134],[.03,.164],[0,.169]].map(([Q,it])=>[Q*S,it*S]),Fn,8),e(vt,K-.567*S,B,.012*S,.181*S,yo),t(vt,K-.627*S,B,.073*S,.14*S,.023*S,ur,xi/4)}}return{canopy:_,brackets:x,takeBatch:m}}var fe=(...i)=>new j(...i),En=15923711,xd=13229808,Bc=Math.PI,Ie=[-1,1],_i=11087646,fr=8397336,An=5252125;var tn=16104023,Ui=11893560,vo=1663067,_d=1914945,qx=3231841,Oc=15916204,xs=12498340;function dr(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}function yd(i){let t=dr(739),e=[],n=[],s=[],r=[],o=new He,a=new Dn(1,1,1,8),l=new Un(1,10,7),c=new $e,u=new Jt,f=new Yt,d=fe(),h=fe(),m=new kt,x=fe(0,1,0),g=fe(1,1,1);function p(O,D,I,V,$,st=g,_t=null,vt=0){let B=e.length/3;u.compose(d.set(I,V,$),_t||c.identity(),st),f.getNormalMatrix(u),m.set(D);let K=O.attributes.position,Q=O.attributes.normal;for(let it=0;it<K.count;it++){d.fromBufferAttribute(K,it).applyMatrix4(u),h.fromBufferAttribute(Q,it).applyNormalMatrix(f),e.push(d.x,d.y,d.z),n.push(h.x,h.y,h.z);let ut=vt?1-vt*(.5-K.getY(it)):1;s.push(m.r*ut,m.g*ut,m.b*ut)}if(O.index)for(let it of O.index.array)r.push(B+it);else for(let it=0;it<K.count;it++)r.push(B+it)}let y=(O,D,I,V,$,st,_t,vt=0)=>p(o,_t,O,D,I,fe(V,$,st),vt?c.setFromAxisAngle(x,vt):null,.14),w=(O,D,I,V,$,st,_t)=>p(l,_t,O,D,I,fe(V,$,st));function _(O,D,I,V,$,st,_t=V,vt=8){let B=V===_t&&vt===8?a:new Dn(_t/V,1,1,vt);p(B,st,O,D+$/2,I,fe(V,$,V),null,.25)}function R(O,D,I,V,$=0){let st=fe().subVectors(D,O),_t=st.length(),vt=O.clone().lerp(D,.5);p($?o:a,V,vt.x,vt.y,vt.z,fe(I,_t+.006,$||I),c.setFromUnitVectors(x,st.normalize()))}let M=(O,D,I,V=12,$=5)=>{let st=new rn(O);p(new ji(st,V,D,$,!1),I,0,0,0)},C=(O,D=.14)=>new kt(O).multiplyScalar(1+(t()-.5)*D);function U(O,D,I,V,$,st=20){p(new fi(V.map(([_t,vt])=>new Lt(_t,vt)),st),$,O,D,I)}let T=[];function v(O,D,I,V,$,st){y(O,D,I,V+.07,$+.07,.125,An),y(O,D,I+.07,V,$,.035,tn),y(O,D,I+.096,V-.07,$-.07,.035,1519159),T.push({x:O,y:D,z:I+.118,w:V-.1,h:$-.1,words:st})}let{canopy:P,brackets:q,takeBatch:Y}=gd({add:p,box:y,pillar:_,lathe:U,polyline:M,ball:w});function tt(O,D,I,V=1){_(O,D-.23*V,I,.019,.36*V,An),w(O,D-.44*V,I,.23*V,.29*V,.23*V,16664348);for(let $=-1;$<=1;$+=2)_(O,D-(.46-$*.246)*V,I,.165*V,.045*V,tn),_(O,D-(.46-$*.202)*V,I,.181*V,.014*V,16759893);_(O,D-.89*V,I,.036*V,.2*V,15873813,.02*V),w(O,D-.772*V,I,.042*V,.052*V,.042*V,tn)}function et(O,D,I,V){for(let $=0;$<3;$++){y(O,D+$*.124*V,I,V*(.28+.24*$),.129*V,V*(.24+.26*$),[tn,vo,Ui][$]);for(let st of Ie)y(O+st*V*(.1+.109*$),D+(.075+$*.124)*V,I,.118*V,.135*V,(.27+.27*$)*V,$===2?vo:_i)}}function L(O,D,I,V,$,st,_t=!1){let vt=_t?fr:14142644,B=(K,Q,it)=>y(O+($?0:K),D+Q,I+($?K:0),$?it[1]:it[0],it[2],$?it[0]:it[1],it[3]);B(0,.614,[V,.078,.139,En]),B(0,.52,[V,.125,.092,vt]),B(0,.16,[V,.083,.116,vt]);for(let K=0;K<=st;K++){let Q=V*(K/st-.5);if(B(Q,.31,[.137,.137,.68,vt]),B(Q,.646,[.176,.176,.069,_t?tn:Oc]),B(Q,.706,[.097,.097,.075,_t?Ui:xs]),w(O+($?0:Q),D+.77,I+($?Q:0),.122,.068,.122,En),K<st)for(let it=1;it<4;it++)B(Q+V*it/(4*st),.32,[.058,.057,.32,vt])}}function W(O,D,I,V,$,st=0){for(let _t=0;_t<$;_t++){let vt=st+V*(1-_t/$);y(O,(vt+st)/2,D+_t*.25,I,vt-st,.26,C(xs)),y(O,vt-.03,D+_t*.25,I+.05,.068,.31,13358040);for(let B of Ie)w(O+B*(I*.5-.18),vt+.012,D+_t*.25,I*(.06+.023*Math.sin(_t)),.054,.15,En)}for(let _t of Ie){let vt=O+_t*I*.5;R(fe(vt,st+V+.1,D-.17),fe(vt,st+.09,D+$*.25),.21,13090217,.18),y(vt,st+.16,D+$*.25,.29,.38,.27,Oc)}}function S(O,D,I,V,$){y(O,(I-.06)/2,D,V,I-.06,$,12036242),y(O,I-.1,D,V+.24,.19,$+.24,15259054),y(O,I-.235,D,V+.1,.086,$+.1,8420208),y(O,.068,D,V+.21,.13,$+.21,xs)}function N(O,D,I,V,$,st,_t,vt=!1){q(O,I+st,D,V,$,_t);for(let B of Ie){let K=D+B*$/2;y(O,I+st-.24,K,V+.51,.26,.26,vo),y(O,I+st-.39,K,V+.46,.075,.28,tn),y(O,I+st-.05,K,V+.42,.11,.27,_i);for(let Q=0;Q<=_t;Q++){let it=O+(Q/_t-.5)*V,ut=V>5?.18:.106;_(it,I,K,ut*1.29,.21,xs),_(it,I+.17,K,ut,st-.36,_i);for(let ct of[.232,st-.53,st-.445])_(it,I+ct,K,ut*1.08,.045,tn);if(Q===_t)continue;let dt=V/_t;if(!vt){let ct=it+dt/2,at=K-B*.22;if(Q===(_t-1)/2&&B===1){for(let ht of Ie){let pt=ct+ht*(dt/2-.045);y(pt,I+st*.42,at-dt*.235,.075,st*.84,dt*.47,An);for(let A=0;A<3;A++)for(let b=0;b<7;b++)w(pt-ht*.044,I+.23+b*st*.11,at-dt*(.09+A*.135),.022,.028,.028,tn);for(let A=0;A<4;A++)y(pt,I+.08+A*st*.258,at-dt*.235,.09,.065,dt*.47,Ui)}y(ct,I+.024,at,dt,.048,.235,Ui),y(ct,I+st-.505,at,dt,.19,.24,An);continue}y(ct,I+(st-.33)/2,at,dt,st-.33,.17,An);for(let ht of Ie){let pt=ct+ht*dt*.23,A=dt*.43;y(pt,I+st*.39,at+.16,A,st*.78,.09,fr),y(pt,I+st*.512,at+.21,A*.86,st*.43,.028,16166481);for(let b=-2;b<=2;b++)y(pt+b*A*.15,I+st*.512,at+.236,.023,st*.45,.022,An);for(let b=-1;b<=1;b++)y(pt,I+st*(.51+b*.107),at+.237,A*.94,.038,.025,An);y(pt,I+st*.171,at+.214,A*.73,st*.155,.037,_i)}}}}for(let B of Ie){let K=O+B*V*.5;vt||y(K,I+st*.44,D,.17,st*.88,$,fr),y(K,I+st-.21,D,.26,.36,$+.4,vo);for(let Q=1;Q<=(V>9?3:2);Q++){let it=D+$*(Q/(V>9?4:3)-.5);_(K,I,it,.11,st,_i)}}y(O,I+st+.15,D,V+.84,.22,$+.72,An)}S(0,-6.41,1,11.58,12.47),W(0,-.09,3.85,1,6),N(0,-6.45,1,10.5,10.4,5.45,7),P(0,6.53,-6.45,13.18,13.04,1.83,.57,!1,1,!0);for(let[O,D,I,V]of[[7.03,9.36,8.92,1.87],[8.61,8.22,7.43,2.4]]){N(0,-6.45,O,D,I,1.44,7,!0),y(0,O+.69,-6.45,D,1.34,I,fr);for(let $=-3;$<=3;$++){let st=$*D/7;y(st,O+.54,-6.45+I/2,D/9,.65,.04,An);for(let _t=-3;_t<=3;_t++)y(st+_t*D/76,O+.54,-6.41+I/2,D/113,.51,.044,16758103)}P(0,O+1.5,-6.45,D+2.5,I+2.02,V,.55,!1,1,O<8)}v(0,5.48,-.86,2.96,1.07,"\u91CD\u7F6E\u5BFA");for(let O of Ie){for(let vt of[1.59,3.15,4.66])tt(O*vt,5.26,-.93,vt===1.59?1.78:1.24);L(O*3.98,1,-.32,3.55,!1,5),L(O*5.63,1,-5.84,10.87,!0,12);let D=O*7.88,I=.32;if(S(D,I,.57,4.13,4.16),W(D,2.51,2.1,.57,3),N(D,I,.57,3.04,3.02,2.53,O<0?1:3,O<0),O<0){U(D,.94,-.05,[[.84,0],[.85,.095],[.77,.19],[.67,.52],[.63,1.45],[.52,1.63],[.31,1.76],[0,1.79]],12289849);for(let[B,K]of[[1.05,.86],[1.27,.755],[1.39,.73],[2.18,.67],[2.27,.67],[2.48,.605]])_(D,B,-.05,K,.046,tn,K,24);for(let B=0;B<14;B++){let K=B*Bc/7;w(D+.667*Math.sin(K),1.82,-.05+.667*Math.cos(K),.053,.06,.053,tn)}for(let B of Ie)for(let K=0;K<6;K++){let Q=K*Math.PI/3,it=Array.from({length:9},(ut,dt)=>{let ct=Q+dt*Math.PI/24;return fe(D+.693*Math.sin(ct),1.81+B*(.12+.135*Math.sin(dt*Math.PI/8)),-.05+.693*Math.cos(ct))});M(it,.016,tn,10)}_(D,2.7,-.05,.114,.57,An),R(fe(D-.95,1.36,-.05-.91),fe(D+.95,1.36,-.05-.91),.138,An);for(let B of[-.67,.67])_(D+B,1.37,-.05-.91,.014,1.84,Ui),R(fe(D+B,1.36,-.05-.91),fe(D+B+.08,1.36,-.05-.91),.145,tn)}P(D,3.19,I,5.28,5.15,1.3,.33,!0),y(D,4.13,I,2.33,.87,2.33,fr),y(D,4.35,I,2.62,.18,2.62,vo),P(D,4.49,I,4.13,3.99,1.26,.31,!0);for(let vt of Ie)tt(D+vt*1.54,3.04,I+1.75,1.04);v(D,O<0?2.65:2.47,I+1.87,O<0?1.02:1.28,O<0?.4:.45,O<0?"\u949F\u697C":"\u85CF\u7ECF\u9601"),L(O*6.47,.015,4.28,9.45,!1,10),L(O*11.13,.015,-1.8,12.14,!0,13);let V=5.35,$=12.2,st=$-V,_t=O*(V+$)/2;y(_t,2.24,-6.56,st,.14,.78,En),y(_t,1,-6.56,st-.05,2,.35,_i),y(_t,2.02,-6.56,st,.22,.67,_d);for(let vt=0;vt<27;vt++)y(O*(V+(vt+.5)*st/27),2.15,-6.56,.072,.065,.74,qx)}for(let O=0;O<5;O++){let D=3.25-O*.39,I=6.8,V=-14;y(I,O*1.52+.8,V,D,1.76,D,fr);for(let $ of[-1,0,1])y(I+$*D*.32,O*1.52+.84,V+D/2,.29,.5,.07,An),y(I+$*D*.32,O*1.52+.81,V+D/2+.04,.16,.37,.02,16761449);P(I,O*1.52+1.21,V,D+1.63,D+1.63,1.11,.31,!0,0)}let J=new Zr(1,0);y(0,-.6,-2,22.6,1.18,13.1,7965860);for(let O=-10;O<=10;O++)for(let D=-7;D<5;D++){let I=Math.abs(O)<=1?12568273:13360106;y(O*1.067,-.055,(D-.47)*.99,1.052,.11,.97,C(I,.14))}for(let O of Ie){y(O*1.68,.006,1.96,.12,.04,5.14,En);for(let D=0;D<46;D++){let I=O*(2.08+t()*10),V=4.57+t()*.66;p(J,C(7829096,.6),I,-.64,V,fe(.68*t()+.11,.25+t()*.4,.55),c.setFromAxisAngle(x,D))}for(let D=0;D<50;D++){let I=O*(11.07+t()*3.2),V=t()*16.8-11.55;p(J,C(5527890,.45),I,-.47,V,fe(1+t(),t()*2.02+.66,1.15),c.setFromAxisAngle(x,D)),D%3&&w(I,.8,V,.85,.75,.84,C(xd,.57))}for(let[D,I,V]of[[4.56,.88,1.3],[9.15,-3.9,1.64],[10.28,3.35,.77],[3.32,1.85,.6]])for(let $=0;$<8;$++){let st=t()*.42+.17;p(J,C($<5?15004671:9351618,.7),O*D+(t()-.5)*1.72,.089,I+(t()-.5)*.81,fe(st*V,st*.85*V,st*V))}for(let D=0;D<42;D++){let I=O*(t()*9.15+1.9);w(I,.02,4.26-t()*.26,t()*.54+.28,t()*.11+.04,t()*.34+.16,En),w(I,.022,t()*.87+.34,t()*.68+.3,t()*.19+.11,t()*.39+.35,En)}}function G(O,D){w(O,1.19,D,.32,.15,.32,En);for(let[I,V,$,st,_t]of[[0,.28,.15,xs,.205],[.14,.14,.46,Oc,.1],[.6,.15,.14,xs,.27],[.73,.24,.31,16760143,.19],[1.04,.34,.23,_d,.06],[1.25,.09,.16,Ui,.018]])_(O,I,D,V,$,st,_t,6);for(let I of Ie)_(O+.136*I,.723,D+.156,.021,.34,An)}for(let O of Ie){G(2.23*O,1.48),G(4.85*O,4.02);for(let D=0;D<11;D++){let I=4.38*O+(t()-.5)*2.58,V=2.23+t()*1.2,$=.99+t()*.95;_(I,V,$,.01,.76,tn),y(I,V-.18,$,.156,.4,.031,D%2?_i:14561818),y(I,V-.145,$+.022,.041,.181,.011,Oc)}}_(-2.68,0,2.32,.69,.144,xs,.67,16);for(let O of Ie)for(let D of Ie)_(-2.68+.25*O,.13,2.32+.25*D,.061,.35,Ui,.085);U(-2.68,.33,2.32,[[0,0],[.42,.09],[.59,.25],[.58,.42],[.5,.55],[.62,.59],[.62,.67],[.5,.68],[.49,.59],[0,.6]],5464394),_(-2.68,.91,2.32,.64,.053,tn,.64,20);for(let O of Ie)M([fe(-2.68+.54*O,.57,2.32),fe(-2.68+.78*O,.79,2.32),fe(-2.68+.76*O,1.04,2.32),fe(-2.68+.54*O,.96,2.32)],.049,Ui);for(let O=0;O<20;O++){let D=O*Bc/10;w(-2.68+.568*Math.sin(D),.62,2.32+.568*Math.cos(D),.06,.061,.061,tn)}let ft=O=>fe(0,.59*Math.sin(O*Bc)-.025,4.33+O*7.67);for(let O=0;O<24;O++){let D=ft((O+.5)/24);for(let I of Ie)w(1.47*I,D.y,D.z,.23+t()*.29,.045+t()*.086,.34,En);p(o,C(9726056),0,D.y-.077,D.z,fe(3.29,.166,.321),c.setFromAxisAngle(fe(1,0,0),-.242*Math.cos(Bc*O/24)))}for(let O of Ie){for(let D=0;D<=8;D++){let I=ft(D/8);_(1.51*O,I.y-.32,I.z,.084,1.21,_i),w(O*1.51,I.y+1,I.z,.133,.077,.13,En),w(O*1.51,I.y+.89,I.z,.102,.14,.102,tn)}for(let D of[-.185,.31,.75]){let I=Array.from({length:11},(V,$)=>ft($/10).add(fe(O*1.51,D,0)));M(I,D<0?.18:.073,_i,25),D>.5&&M(I.map(V=>V.clone().add(fe(0,.079,0))),.063,En,24)}}for(let O of Ie)for(let D=0;D<62;D++){let I=O*(2.8+t()*11),V=D%2?11.91:4.56;w(I,-.534,V,.28+t()*.92,.157+t()*.31,.54+t()*.9,C(En))}y(0,-.4,18.43,34,.71,12.88,xd);for(let O=-2;O<=2;O++)for(let D=0;D<13;D++)y(O*.87,-.04,12.48+D*.97,.85,.08,.948,C(12833250,.34));for(let O of Ie){G(2.22*O,12.51),L(2.15*O,0,14.85,3.67,!0,5);for(let D=0;D<42;D++){let I=O*(1.98+t()*11),V=12.02+t()*1.26;p(J,C(D%3?En:8620439,.59),I,-.21,V,fe(.32+t()*.52,t()*.81+.13,.6),c.setFromAxisAngle(x,D))}}function St(){let O=new $t;O.setAttribute("position",new Bt(e,3)),O.setAttribute("normal",new Bt(n,3)),O.setAttribute("color",new Bt(s,3)),O.setIndex(r);let D=new Zt(O,new Ce({vertexColors:!0,side:ue})),I=Y();return I&&D.add(I),D.castShadow=D.receiveShadow=!0,i.add(D),e=[],n=[],s=[],r=[],D}St();for(let{x:O,y:D,z:I,w:V,h:$,words:st}of T){let K=function(){vt.clearRect(0,0,512,186),vt.font="146px TempleBrush, KaiTi, serif",vt.textAlign="center",vt.textBaseline="middle",vt.fillStyle="#ffda82",vt.fillText(st,256,100,490),B.needsUpdate=!0};var mt=K;let _t=document.createElement("canvas");_t.width=512,_t.height=186;let vt=_t.getContext("2d"),B=new Me(_t);B.colorSpace=ne,K(),document.fonts.load("146px TempleBrush",st).then(K);let Q=new Zt(new De(V,$),new ve({map:B,transparent:!0}));Q.position.set(O,D,I),i.add(Q)}return function(D){return D({box:y,ball:w,pillar:_,bar:R,polyline:M,lathe:U,lantern:tt,bracket:et,canopy:P,add:p}),St()}}var ei=Math.PI,Bn=[-1,1],pr=(...i)=>new j(...i),Yx=1537138,_s=3282455,Yn=10624530,ln=16235859,ze=11760674,Mo=472892,zc=["\u56DB\u5B63\u5E73\u5B89","\u798F\u6167\u53CC\u589E","\u9616\u5BB6\u5409\u7965","\u6240\u613F\u7686\u6210","\u8BF8\u4E8B\u987A\u9042","\u5E7F\u7ED3\u5584\u7F18","\u98CE\u8C03\u96E8\u987A","\u56FD\u6CF0\u6C11\u5B89","\u91D1\u699C\u9898\u540D"],Ch=["\u6708\u5370\u7985\u6C60\u4E07\u5FF5\u7A7A","\u83B2\u5F00\u51C0\u571F\u5C18\u5FC3\u9759","\u534A\u76CF\u660E\u706F\u7167\u5BA2\u5FC3","\u4E00\u58F0\u6E05\u78EC\u9192\u5343\u68A6"];function Zx(i){let t=document.createElement("canvas"),e=t.getContext("2d");t.width=t.height=2048;let n=new Me(t);n.colorSpace=ne,n.anisotropy=4;let s=new Map,r=[],o=[],a=(f,d,h,m,x)=>s.set(f,[d,h,m,x]);Ch.forEach((f,d)=>a(f,d*144,0,140,1080)),zc.forEach((f,d)=>a(f,600+102*d,0,96,500)),a("\u4F5B\u5149\u666E\u7167",600,520,1152,304),a("\u56DE\u5934\u662F\u5CB8",600,840,1024,240),a("floral",0,1100,1536,220),a("lotus",0,1330,716,716),a("window",734,1330,512,716),a("carpet",1260,1330,768,716);function l(){e.clearRect(0,0,2048,2048);for(let[h,[m,x,g,p]]of s){if(/^[a-z]/.test(h))continue;let y=p>g;e.textAlign="center",e.textBaseline="middle",e.font=Math.floor(Math.min(g,p)*.91)+"px TempleInk,KaiTi,serif";for(let[w,_]of[...h].entries()){let R=m+g*(y?.5:(w+.5)/h.length),M=x+p*(y?(w+.52)/h.length:.55);e.fillStyle="#712509",e.fillText(_,R+1,M+4),e.fillStyle="#ffdf84",e.fillText(_,R,M)}}function f(h,m,x){e.save(),e.translate(h,m);for(let g=0;g<3;g++){let p=x*(1-g*.27);e.rotate(ei/12),e.fillStyle=["#379888","#aa361b","#f18d3f"][g],e.strokeStyle="#ffcd79",e.lineWidth=x*.016;for(let y=0;y<12;y++)e.rotate(ei/6),e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(-p*.25,-p*.49,-p*.15,-p*.78,0,-p),e.bezierCurveTo(p*.15,-p*.78,p*.25,-p*.49,0,0),e.fill(),e.stroke()}e.fillStyle="#fed882",e.beginPath(),e.arc(0,0,.14*x,0,2*ei),e.fill(),e.restore()}e.fillStyle="#0c4348",e.fillRect(0,1100,1536,220);for(let h=0;h<6;h++){let m=128+256*h;f(m,1210,89);for(let x of Bn)e.strokeStyle="#ebb571",e.lineWidth=4,e.beginPath(),e.moveTo(m,1210+x*96),e.bezierCurveTo(m+145*x,1210+101*x,m+152*x,1210-66*x,m+98*x,1210-24*x),e.stroke()}e.fillStyle="#0b4246",e.fillRect(0,1330,716,716),f(358,1688,346);let d=e.createLinearGradient(0,1330,0,2046);d.addColorStop(0,"#7a331c"),d.addColorStop(.28,"#d59053"),d.addColorStop(.69,"#ffe795"),d.addColorStop(1,"#bc6131"),e.fillStyle=d,e.fillRect(734,1330,512,716),e.strokeStyle="#59281a",e.lineWidth=12;for(let h=0;h<=4;h++)for(let m=0;m<=5;m++){let x=734+h*128,g=1330+m*143;e.beginPath(),e.moveTo(x-51,g),e.lineTo(x-51,g+57),e.lineTo(x+51,g+57),e.lineTo(x+51,g-57),e.lineTo(x-51,g-57),e.closePath(),e.stroke()}e.fillStyle="#892319",e.fillRect(1260,1330,768,716);for(let h=0;h<12;h++)for(let m=0;m<13;m++)e.strokeStyle="#ae4430",e.lineWidth=1.7,e.beginPath(),e.moveTo(1260+64*m,1330+62*h),e.lineTo(1292+64*m,1361+62*h),e.lineTo(1260+64*m,1392+62*h),e.stroke();for(let h=0;h<3;h++)e.strokeStyle=h===1?"#462727":"#f6ad4b",e.lineWidth=h===1?24:4,e.strokeRect(1266+18*h,1336+18*h,756-h*36,704-h*36);for(let h of[1284,2004])for(let m=0;m<14;m++)f(h,1356+m*51,13);n.needsUpdate=!0}l(),document.fonts.load("120px TempleInk",Ch.join("")+zc.join("")).then(l);function c(f,d,h,m,x,g,p=0,y=0){let[w,_,R,M]=s.get(f),C=new Ke(y,p,0,"YXZ");for(let[U,T]of[[0,0],[1,0],[1,1],[1,1],[0,1],[0,0]]){let v=pr((U-.5)*x,(T-.5)*g,0).applyEuler(C);r.push(d+v.x,h+v.y,m+v.z),o.push((w+2+(R-4)*U)/2048,1-(_+2+(M-4)*(1-T))/2048)}}function u(){let f=new $t;f.setAttribute("position",new Bt(r,3)),f.setAttribute("uv",new Bt(o,2)),i.add(new Zt(f,new ve({map:n,alphaTest:.32})))}return{panel:c,finish:u}}function vd(i,t,e){let n=dr(1244),{panel:s,finish:r}=Zx(i),o=[];e(({box:p,bar:y,lathe:w,pillar:_,ball:R,bracket:M,polyline:C,canopy:U,lantern:T})=>{function v(L,W,S,N,J=.31){p(L,W,S,N,J,.31,Mo);for(let G of Bn)p(L,W+G*J*.5,S,N+.02,.043,.354,ln);for(let G of Bn)s("floral",L,W,S+G*.159,N,J*.92,G<0?ei:0)}function P(L,W,S,N,J,G=.425){p(L,W,S,G+.065,N+.1,.104,ze),p(L,W,S+.04,G,N,.06,2365203);for(let ft of Bn)p(L+ft*(G*.5-.02),W,S+.073,.008,N-.035,.01,ln),p(L,W+ft*(N*.5-.02),S+.073,G-.04,.01,.01,ln);s(J,L,W,S+.082,G*.91,N*.938)}function q(L,W,S,N){o.push([L,W,S,N])}function Y(L,W,S,N){w(L,W,S,[[.152,0],[.158,.036],[.1,.063],[.034,.17],[.05,.39],[.147,.435],[.151,.473],[0,.473]].map(([J,G])=>[J*N,G*N]),ln,14),_(L,W+.47*N,S,.057*N,.27*N,15869195),_(L,W+.74*N,S,.009,.03,_s),R(L,W+.82*N,S,.037*N,.085*N,.037*N,16774312),q(L,W+.822*N,S,.462*N)}function tt(L,W,S,N){_(L,W,S,.012,6.32-W,ze);for(let J=0;J<16;J++){let G=ei*J/8,ft=Math.cos(G),St=Math.sin(G);R(L+.258*ft*N,W-.378*N,S+.258*St*N,.08*N,.36*N,.08*N,16747815),J%2===0&&y(pr(L+ft*.32*N,W-.11*N,S+St*.32*N),pr(L+ft*.32*N,W-.66*N,S+St*.32*N),.012,ze)}for(let[J,G]of[[.18,0],[.31,-.065],[.34,-.105],[.34,-.64],[.31,-.69],[.18,-.76],[.096,-.795]])_(L,W+G*N,S,J*N,.05*N,ze,J*N,12);_(L,W-1.15*N,S,.04*N,.35*N,Yn,.023*N),R(L,W-.85*N,S,.071,.072,.071,ln),q(L,W-.372*N,S,1.21*N)}function et(L,W,S,N){p(L,W+.034,S,.354,.066,.246,ze),p(L,W+.09,S,.318,.053,.21,Yn),p(L,W+.348,S,.262,.463,.132,ln),p(L,W+.354,S+.014,.216,.44,.135,Yn),R(L,W+.584,S,.127,.105,.062,ze),R(L,W+.605,S+.049,.083,.068,.033,Yn),R(L,W+.614,S+.083,.036,.033,.01,ln);for(let J of Bn)R(L+J*.118,W+.541,S,.044,.081,.072,ze),p(L+J*.105,W+.353,S+.094,.013,.46,.01,ln);s(zc[N%zc.length],L,W+.36,S+.092,.145,.403)}p(0,6.441,-6.46,10.58,.1,10.4,_s);for(let L of Bn)p(L*5.201,3.751,-6.45,.11,5.48,10.31,7021594);p(0,3.69,-11.32,10.49,5.42,.11,6495765);for(let L=-3;L<=3;L++)for(let W=0;W<7;W++){let S=L*1.5,N=-2.01-W*1.48;p(S,6.342,N,1.47,.08,1.45,Mo),p(S,6.286,N,1.286,.044,1.28,ln),s("lotus",S,6.258,N,1.247,1.243,0,ei/2)}for(let L=0;L<5;L++)v(0,6.054,-1.34-2.47*L,10.61);for(let L of Bn){let W=L*2.65;p(W,5.95,-6.41,.28,.33,10.29,Mo);for(let N of[-3.94,-6.49,-9.19]){_(W,1,N,.354,.17,6443330,.31,16),_(W,1.151,N,.316,.13,ze,.225,16),_(W,1.28,N,.228,4.54,Yn,.212,20);for(let J of[1.29,1.35,5.14,5.24,5.41])_(W,J,N,.24,.043,ln,.24,16);M(W,5.417,N,1.33)}for(let[N,J,G]of[[-6.23,L<0?0:1,3.42],[-.977,L<0?2:3,3.42]])P(N<-2?W:L*2.25,3.236,N,G,Ch[J]);for(let N of[-3.3,-5.18,-7.9,-10.13])tt(L*3.87,5.5,N,1.25),p(L*5.114,3.58,N,.187,5.27,.21,6496787),s("window",L*5.13,3.69,N+.99,1.71,2.68,-L*ei/2);for(let N of[1,2,3]){let J=L*N*1.5;s("window",J,3.7,-1.56,1.297,2.42,ei),p(J,1.74,-1.557,1.44,1.24,.068,Yn);for(let G of[-1,1])p(J+G*.663,3.54,-1.59,.094,4.94,.106,ze)}let S=L*3.84;p(S,2.59,-9.15,2.25,3.14,.25,_s);for(let N of Bn)_(S+N*1.071,1,-8.99,.068,3.38,Yn);for(let N=0;N<4;N++){let J=1.34+.748*N;p(S,J-.044,-8.87,2.16,.087,.55,6429712),p(S,J-.026,-8.59,2.19,.026,.029,ln);for(let G=0;G<5;G++)et(S+(G-2)*.394,J,-8.789,N*5+G+(L>0?5:0))}v(S,4.28,-8.89,2.33,.267);for(let N=0;N<4;N++)Y(L*4.67,1,-4.78-N*.76,1.16);for(let N=L===1?1:0;N<3;N++){let J=L*1.74,G=-3.57-N*.756;_(J,1.045,G,.34,.087,7742745,.368,24),_(J,1.129,G,.378,.028,ze,.366,24),_(J,1.156,G,.363,.08,14045983,.285,24)}}p(0,1.002,-6.47,10.52,.02,10.42,4006166);for(let L=-6;L<=6;L++)for(let W=0;W<13;W++){let S=.86+n()*.27;p(L*.801,1.022,-1.876-W*.76,.793,.026,.751,new kt(8676435).multiplyScalar(S))}for(let L=0;L<3;L++)s("carpet",0,1.041,-2.56-L*1.775,2.081,1.775,0,-ei/2);for(let[L,W,S,N,J]of[[1.112,5.17,.19,3.22,_s],[1.249,5.07,.117,3.08,ln],[1.425,4.92,.3,2.86,Yn],[1.611,5.21,.1,3.18,ze],[1.69,5.26,.066,3.27,_s]])p(0,L,-9.53,W,S,N,J);s("floral",0,1.42,-8.092,4.9,.26);for(let L of[-4.45,-2.45,-1.84,1.84,2.45,4.45])_(L,1.046,-10.94,.2,5.17,ze,.16,20);for(let L=0;L<35;L++)p((L-17)*.282,3.63,-11.18,.033,5.1,.084,ze);for(let L of Bn){tt(L*1.826,5.706,-7.651,1.43),tt(L*1.46,5.77,-3.84,.92);for(let[N,J]of[[1.64,-7.43],[1.28,-7.43],[2.02,-7.43]])Y(N*L,1.037,J,N===1.64?2.6:2.15);let W=L*1.155;for(let N of[-5.476,-6.137])p(W,1.428,N,.102,.78,.102,_s),p(W,1.111,N,.16,.1,.154,ze),p(W,1.62,N,.165,.045,.154,ze);let S=L*1.133;w(S,1.86,-5.951,[[.127,0],[.135,.05],[.103,.08],[.164,.226],[.126,.33],[.072,.39],[.063,.47],[.098,.51],[.074,.514],[.056,.41]],Yx);for(let N of[.03,.27,.485])_(S,1.86+N,-5.951,N>.33?.087:.151,.028,ln,N>.33?.09:.146,20);for(let N=-2;N<=2;N++){let J=S+N*.129,G=2.754+n()*.274,ft=-5.95+n()*.21;C([pr(S,2.321,-5.951),pr((J+S)*.5,2.611,ft),pr(J,G,ft)],.009,6310947);for(let St=0;St<6;St++)R(J+.04*Math.sin(St*1.045),G+.046*Math.cos(St*1.045),ft,.04,.04,.035,N%2?16763304:16140344);R(J,G,ft+.024,.017,.016,.026,ln)}_(.806*L,1.86,-5.55,.198,.066,ze,.215,20);for(let N=0;N<4;N++)R(.81*L+.098*Math.sin(N*2.09),N===3?2.121:2.008,-5.55+.088*Math.cos(N*2.09),.081,.084,.083,16747289)}p(0,1.752,-5.801,2.7,.125,1.11,Yn),p(0,1.827,-5.801,2.75,.067,1.174,ze),p(0,1.659,-5.433,2.32,.23,.091,_s),s("floral",0,1.644,-5.379,2.145,.199);for(let[L,W,S,N]of[[5.52,-3.654,"\u4F5B\u5149\u666E\u7167",1],[5.213,-1.81,"\u56DE\u5934\u662F\u5CB8",-1]]){p(0,L,W,2.41,.698,.123,ln),p(0,L,W+.028*N,2.339,.644,.131,Mo),s(S,0,L,W+.102*N,2.186,.561,N<0?ei:0);for(let J of Bn)_(J*.888,L+.343,W,.023,6.35-L-.343,ze)}for(let L of Bn)p(L*7.5,1.09,18.73,11.61,2.18,.29,Yn),p(L*7.5,2.256,18.73,11.86,.166,.68,Mo),p(L*7.5,2.392,18.73,11.91,.13,.706,15661055),_(L*1.76,0,18.59,.184,3.67,Yn),T(L*1.186,3.116,18.17,1.24),M(L*1.76,3.45,18.59,1.13);v(0,3.34,18.59,4.87),U(0,3.76,18.59,5.94,3.14,1.32,.435);for(let L of Bn){let W=-7.88+L*1.131;T(W,2.945,1.423,.72),q(W,2.61,1.425,.62)}for(let L of[-.833,.14,1.135])v(-7.88,2.951,L,3.11,.18)}),r();let a=Kf();a.position.set(0,1.726,-9.487),a.scale.setScalar(1.702),i.add(a);let l=$f();l.scale.setScalar(.288),l.position.set(-1.56,1.038,-2.583),i.add(l);let c=new ge;c.position.set(0,1.862,-5.817),c.scale.setScalar(.247),i.add(c);let u=bh(null,{renderer:t,group:c});cd(i);let f=document.createElement("canvas");f.width=f.height=128;let d=f.getContext("2d"),h=d.createRadialGradient(64,64,0,64,64,64);for(let[p,y]of[[0,"#ffec9ee0"],[.25,"#ff9e4588"],[.56,"#ff89172b"],[1,"#ff590000"]])h.addColorStop(p,y);d.fillStyle=h,d.fillRect(0,0,128,128);let m=new Xs({map:new Me(f),blending:rs,transparent:!0,depthWrite:!1});for(let[p,y,w,_]of o){let R=new Hr(m);R.scale.set(_,_,1),R.position.set(p,y,w+.21*_),i.add(R)}let x=new Qs(16759926,6.6,8,1.54);x.position.set(-1.14,4.47,-4.92),i.add(x);let g=new Qs(16766619,3.4,4,1.8);return g.position.set(-8.79,2.35,1.67),i.add(g),{fish:u}}var bo=new j;function On(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;bo.copy(t),bo[n]=0,bo.normalize();let c=.5*o/(o+a),u=1-bo.angleTo(i)/l;return Math.sign(bo[e])===1?u*c:a/(o+a)+c+c*(1-u)}var So=class i extends He{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new j,c=new j,u=new j(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,m=f.length/6,x=new j,g=.5/o;for(let p=0,y=0;p<f.length;p+=3,y+=2)switch(l.fromArray(f,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),f[p+0]=u.x*Math.sign(l.x)+c.x*r,f[p+1]=u.y*Math.sign(l.y)+c.y*r,f[p+2]=u.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/m)){case 0:x.set(1,0,0),h[y+0]=On(x,c,"z","y",r,n),h[y+1]=1-On(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),h[y+0]=1-On(x,c,"z","y",r,n),h[y+1]=1-On(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),h[y+0]=1-On(x,c,"x","z",r,t),h[y+1]=On(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),h[y+0]=1-On(x,c,"x","z",r,t),h[y+1]=1-On(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),h[y+0]=1-On(x,c,"x","y",r,t),h[y+1]=1-On(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),h[y+0]=On(x,c,"x","y",r,t),h[y+1]=1-On(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var qe=Math.PI,Rh="watcher-tile-name";function Jx(){let i=[];function t(u,f,d=0,h=0,m=0,x=0){let g=u.index?u.toNonIndexed():u.clone();g.deleteAttribute("uv"),g.rotateZ(x).translate(d,h,m);let p=new kt(f),y=g.attributes.position.count,w=new Float32Array(y*3);for(let _=0;_<y;_++)p.toArray(w,_*3);g.setAttribute("color",new Pe(w,3)),i.push(g)}let e=11828289,n=16043137;t(new So(.718,.718,.07,2,.016),3691861),t(new So(.72,.72,.039,1,.01),e);for(let u of[-1,1]){let f=new He(.663,.009,.01);for(let d=0;d<4;d++){let h=d*qe/2;t(f,n,.33*Math.cos(h),.33*Math.sin(h),u*.035,h+qe/2)}}let s=new Un(.008,8,5);for(let u of[-.29,.29])for(let f of[-.29,.29])t(new He(.034,.034,.005),e,u,f,.037,qe/4),t(s,n,u,f,.041);let r=(u,f,d,h)=>t(new Ki(u,f,6,56),d,0,0,h);r(.302,.005,e,.037),r(.271,.004,8166289,.036);let o=new Un(.007,7,4);for(let u=0;u<48;u++){let f=qe*u/24;t(o,u%3===0?n:11322285,.286*Math.cos(f),.286*Math.sin(f),.037)}function a(u,f,d){let h=[],m=[];for(let g=0;g<=12;g++)for(let p=0;p<=8;p++){let y=g/12,w=p/4-1,_=Math.sin(qe*y)**.67,R=d*_*(1-.85*w*w+.19*Math.exp(-24*w*w));h.push(f*_*w,.039+(u-.039)*y,.035+R);let M=g*9+p;g&&p&&m.push(M-10,M-9,M,M-10,M,M-1)}let x=new $t;return x.setAttribute("position",new Bt(h,3)),x.setIndex(m),x.computeVertexNormals(),x}let l=a(.26,.061,.022),c=a(.23,.062,.036);for(let u=0;u<8;u++)t(l,6984840,0,0,0,u*qe/4+qe/8),t(c,10796453,0,0,0,u*qe/4);t(new Dn(.054,.064,.037,24).rotateX(qe/2),e,0,0,.055),r(.057,.006,n,.073);for(let u=0;u<6;u++)t(s,n,.031*Math.cos(u*qe/3),.031*Math.sin(u*qe/3),.074);return t(s,n,0,0,.075),new Zt(Uc(i),new Qi({vertexColors:!0,roughness:.68,metalness:.12}))}function $x(i){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),n=e.createRadialGradient(220,142,16,258,258,355);n.addColorStop(0,"#3c5957"),n.addColorStop(1,"#172e32"),e.fillStyle=n,e.fillRect(0,0,512,512);let s=1429,r=()=>(s=s*16807%2147483647)/2147483647;for(let d=0;d<16e3;d++)e.fillStyle=d%2?"#ffffff10":"#08121a20",e.fillRect(r()*512,r()*512,r()*3+1,r()*1.5+1);e.lineWidth=2,e.strokeStyle="#cfb076",e.strokeRect(13,13,486,486);for(let d=0;d<4;d++)e.beginPath(),e.moveTo(13,78),e.lineTo(32,78),e.lineTo(32,32),e.lineTo(78,32),e.lineTo(78,13),e.stroke(),e.translate(512,0),e.rotate(qe/2);let o='"Songti SC","STSong","Noto Serif CJK SC",serif';e.fillStyle="#bf432d",e.fillRect(391,384,53,68),e.textAlign="center",e.textBaseline="middle",e.fillStyle="#ffe4b3",e.font="bold 25px "+o,e.fillText("\u91CD",417,406),e.fillText("\u7F6E",417,433);let a=document.createElement("canvas");a.width=a.height=512;let l=a.getContext("2d"),c=new Me(a);c.colorSpace=ne;let u=new Zt(new De(.644,.644),new ve({map:c}));u.position.z=-.0356,u.rotation.x=qe;function f(d){l.drawImage(t,0,0),l.textAlign="center",l.textBaseline="middle";let h=d||(i?"Your name":"\u5F85\u541B\u9898\u540D"),m=Array.from(h),x=/^[\u3400-\u9fff]+$/.test(h),g=m.length>4?2:1,p=Math.ceil(m.length/g),y=x?Math.min(136,344/p):92;l.font="bold "+y+"px "+o,l.shadowColor="#0d2126",l.shadowBlur=4,l.shadowOffsetY=-4,l.fillStyle=d?"#ffdf92":"#acb7a2",x?m.forEach((w,_)=>{let R=Math.floor(_/p),M=256+((g-1)/2-R)*y*1.32;l.fillText(w,M,260+y*(_%p-(p-1)/2))}):(l.measureText(h).width>406&&(l.font="bold "+Math.floor(y*406/l.measureText(h).width)+"px "+o),l.fillText(h,256,255,410)),c.needsUpdate=!0}return f(""),{plaque:u,paint:f}}var Kx=`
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
`;function To(i){return Array.from(i.replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g,"").trim()).slice(0,12).join("")}function Md(i,t){let e=document.documentElement.lang==="en",n=(U,T)=>e?T:U,s=new ge,{plaque:r,paint:o}=$x(e);s.name="lotus-tile",s.position.set(1.55,1.04,-3.24),s.rotation.x=-qe/2,s.add(Jx(),r),i.add(s);let a,l,c,u,f,d="",h=0,m=!1,x=matchMedia("(prefers-reduced-motion: reduce)"),g=n("\u53EA\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\uFF0C\u5176\u4ED6\u8BBF\u5BA2\u770B\u4E0D\u5230\u3002","Only saved in this browser. Other visitors cannot see it.");function p(){let U=To(l.value);o(U),c.disabled=!U||U===d,u.disabled=!d&&!U,f.textContent=g}function y(U){try{U?localStorage.setItem(Rh,U):localStorage.removeItem(Rh)}catch{f.textContent=n("\u6D4F\u89C8\u5668\u4E0D\u5141\u8BB8\u4FDD\u5B58\uFF0C\u8BF7\u68C0\u67E5\u5B58\u50A8\u8BBE\u7F6E\u3002","Storage is blocked. Check your browser settings.");return}d=l.value=U,p(),f.textContent=U?n("\u5DF2\u523B\u597D\uFF0C\u4EC5\u81EA\u5DF1\u53EF\u89C1\u3002","Inscribed in this browser only."):n("\u9898\u540D\u5DF2\u62B9\u53BB\u3002","Inscription cleared.")}function w(){let U=window.visualViewport;if(!U)return;let T=innerHeight-U.height-U.offsetTop;a.style.bottom=T>20?T+6+"px":"",a.style.maxHeight=Math.max(90,U.height-20)+"px"}function _(){let U=new CSSStyleSheet;U.replaceSync(Kx),document.adoptedStyleSheets=[...document.adoptedStyleSheets,U],a=document.createElement("dialog"),a.id="temple-tile",a.setAttribute("aria-labelledby","tile-heading");let T=document.createElement("form");a.append(T);let v=(q,Y,tt="")=>{let et=document.createElement(q);for(let[L,W]of Object.entries(Y))et.setAttribute(L,W);return et.textContent=tt,T.append(et),et};v("strong",{id:"tile-heading"},n("\u83B2\u7EB9\u7816 \xB7 \u7559\u540D","Lotus tile"));let P=v("button",{type:"button","data-tile-close":"","aria-label":n("\u5173\u95ED","Close"),autofocus:""},"\xD7");l=v("input",{id:"tile-name",type:"text",maxlength:"24",autocomplete:"off",spellcheck:"false",placeholder:n("\u9898\u540D\uFF0C\u6700\u591A 12 \u5B57","Name, up to 12 characters"),"aria-label":n("\u9898\u540D","Your name"),"aria-describedby":"tile-note"}),u=v("button",{type:"button","data-tile-clear":""},n("\u62B9\u53BB","Clear")),c=v("button",{type:"submit","data-tile-save":""},n("\u523B\u4E0B","Inscribe")),f=v("small",{id:"tile-note",role:"status"},g),T.onsubmit=q=>{q.preventDefault(),c.disabled||y(To(l.value))},l.oninput=q=>{q.isComposing||(Array.from(l.value).length>12&&(l.value=To(l.value)),p())},l.oncompositionend=()=>{l.value=To(l.value),p()},u.onclick=()=>y(""),P.onclick=M,a.oncancel=q=>{q.preventDefault(),M()},a.onclose=()=>{a.open||M()},a.onkeydown=a.onkeyup=q=>q.stopPropagation(),a.onclick=q=>{if(q.target!==a)return;let Y=a.getBoundingClientRect();(q.clientX<Y.left||q.clientX>Y.right||q.clientY<Y.top||q.clientY>Y.bottom)&&M()},document.body.append(a)}function R(){if(!m){a||_();try{d=To(localStorage.getItem(Rh)||"")}catch{d=""}l.value=d,p(),a.showModal(),m=!0,w(),window.visualViewport?.addEventListener("resize",w),window.visualViewport?.addEventListener("scroll",w)}}function M(){m&&(m=!1,window.visualViewport?.removeEventListener("resize",w),window.visualViewport?.removeEventListener("scroll",w),a.open&&a.close(),l.value="",o(d),t.onTileClose?.())}function C(U){if(h===Number(m))return;h=x.matches?Number(m):dn.clamp(h+(m?1:-1)*U/.82,0,1);let T=h*h*(3-2*h);s.position.y=1.04+.38*T+.215*Math.sin(qe*T),s.rotation.x=-qe/2-T*(qe/2+Math.atan2(1,.77))}return{open:R,update:C,close:M}}function bd(i){let t=new ge;t.name="Incense burner",t.position.set(-2.68,.965,2.32),i.add(t);let{sin:e,cos:n,PI:s,max:r,min:o}=Math,a=2*s,l=9827,c=()=>((l=Math.imul(l,1664525)+1013904223|0)>>>0)/4294967296,u=[],f=[],d=[],h=new kt;function m(L,W,S,N,J=1){u.push(L,W,S),h.set(N).multiplyScalar(J),f.push(h.r,h.g,h.b)}function x(L,W,S,N){d.push(L,W,S,W,N,S)}function g(L){let W=new $t;W.setAttribute("position",new Bt(u,3)),W.setAttribute("color",new Bt(f,3)),W.setIndex(d),W.computeVertexNormals();let S=new Zt(W,new Ce({vertexColors:!0,side:ue}));return S.name=L,S.receiveShadow=!0,t.add(S),u=[],f=[],d=[],S}let p=(L,W)=>.055-.17*(L*L+W*W)+.004*e(38*L)*n(25*W)+.003*n(24*L+25*W),y=58;for(let L=0;L<=19;L++)for(let W=0;W<y;W++){let S=a*W/y,N=.507*L/19,J=N*e(S),G=N*n(S);if(m(J,p(J,G)+(c()-.5)*o(.005,N*.075),G,13615273,(.74+.33*c())*(1-.54*(L/19)**6)),L){let ft=L*y+W,St=L*y+(W+1)%y;x(ft-y,ft,St-y,St)}}function w(L,W,S,N,J=10){let G=u.length/3;for(let ft=0;ft<N.length;ft++){let[St,mt,O]=N[ft];for(let D=0;D<J;D++){let I=a*D/J;if(m(L+St*S+mt*e(I),St,W+mt*n(I),O),ft){let V=G+ft*J+D,$=G+ft*J+(D+1)%J;x(V-J,$-J,V,$)}}}}for(let L=0;L<113;L++){let W=c()*a,S=.107+.331*c(),N=S*e(W),J=S*n(W),G=p(N,J)+.002,ft=u.length/3,St=.004+c()**2*.021;if(m(N,G,J,7759445),m(N+.004,G+.002,J+.004,5589573),m(N+St*e(W),G+.004,J-St*n(W),10327178),d.push(ft,ft+1,ft+2),L<16){let mt=G+.014+c()*.035;w(N,J,.34*(c()-.5),[[G-.016,.004,8662048],[mt-.007,.004,12665640],[mt,.004,4405043],[mt+.001,0,7168597]],6)}}g("Ash bed");let _=[];for(let L=-1;L<=1;L++){let W=.085*L,S=L===0?-.033:.024,N=.071*L,J=[.419,.438,.414][L+1];w(W,S,N,[[-.074,.006,6428433],[.088,.006,13247252],[.089,.008,9510935],[.178,.008,13906708],[.18,.009,16758325],[.195,.009,16767871],[.196,.009,11485219],[.209,.009,10170646],[.211,.009,16761692],[.215,.009,16768663],[.216,.009,11957305],[J-.04,.009,11361573],[J-.024,.009,3875865],[J-.017,.009,8210736],[J-.013,.009,9593670],[J-.011,.009,8154984],[J,.008,12891554],[J+.002,0,15127484]]),_.push([W+J*N,J,S])}let R=g("Three sticks");R.visible=!1;let M={value:0},C=[],U=[],T=[];function v(L,W,S,N){let J=C.length/3;for(let G=0;G<=N;G++){for(let St of[-1,1])C.push(...L),U.push(St,G/N,W,S);let ft=J+2*G;G<N&&T.push(ft,ft+1,ft+2,ft+1,ft+3,ft+2)}}_.forEach((L,W)=>{v(L,0,W*2.19,40),v(L,1,W*2.19,40),v(L,2,W*2.19,1)});let P=new $t;P.setAttribute("position",new Bt(C,3)),P.setAttribute("stream",new Bt(U,4)),P.setIndex(T),P.boundingSphere=new fn(new j(0,.81,0),1.02);let q=new vn({transparent:!0,depthWrite:!1,side:ue,uniforms:{age:M},vertexShader:`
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
    `});q.forceSinglePass=!0;let Y=new Zt(P,q);Y.visible=!1,Y.name="Embers and incense smoke",t.add(Y);function tt(L){if(!Y.visible)return;let W=M.value=o(30.2,M.value+r(0,L)),S=1-o(1,W/.38),N=o(1,W/29);R.position.y=.109*S**3,R.scale.y=1-.075*N**2*(3-2*N)/.424,Y.position.y=R.position.y,W>=30.2&&(Y.visible=!1)}function et(){M.value=0,R.visible=Y.visible=!0,tt(0)}return{light:et,update:tt}}var kc=dn.clamp,Sd={hall:[-.414,-4.63,-.414,2.46,-9.46],tile:[1.01,-2.62,1.55,1.42,-3.24],incense:[-3.046,3.57,-3.046,1.42,2.32],tablets:[3.465,-7.12,3.465,2.46,-8.79],subscribe:[-8.17,2.31,-8.17,1.99,-.05],history:[7.58,.732,7.58,1.99,-.25],gate:[0,12.45,0,1.42,-.88]};function mr(i,t){let e=Math.abs(i),n=Math.abs(e-7.88);return t>4.03?t<=16.27&&e<=(t>12.32?1.82:1.21):t>=1.43&&e<5.57?e>3.05&&t<2.72||(i+2.68)**2+(t-2.32)**2<1.015||(e-2.23)**2+(t-1.48)**2<.23?!1:(e-4.85)**2+(t-4.02)**2>.168:e>=5.57?e>9.38?!1:t>3.42?!0:n>.82||t<.46?!1:i<0?t>1.01:t<1.01||t>1.99||n<.305:t>-.17?e<1.634:t>-.872?e<4.15:t>-2.398?e<.45:t<-7.97||e>4.29||t<-7.06&&e<2.71||t<-5.009&&e<1.637||t<-3.084&&t>-5.584&&Math.abs(e-1.74)<.49||t<-6.437&&Math.abs(e-1.64)<.834||Math.abs(e-2.65)<.515&&(Math.abs(t+3.94)<.444||Math.abs(t+6.42)<.529)?!1:(i+1.56)**2+(t+2.583)**2>.198}function Vc(i,t,e,n){let s=Math.ceil(Math.hypot(i-e,t-n)/.043);for(let r=1;r<=s;r++)if(!mr(i+(e-i)*r/s,t+(n-t)*r/s))return!1;return!0}function jx(i,t,e,n){if(Vc(i,t,e,n))return[[e,n]];let s=(d,h)=>Math.round(d*10)+100+201*(Math.round(h*10)+85),r=d=>[(d%201-100)/10,(Math.floor(d/201)-85)/10],o=new Int32Array(50652),a=new Int32Array(o.length),l=s(e,n),c=0;for(let d of[0,-.05,.05])for(let h of[0,.05,-.05]){let m=s(i+d,t+h),[x,g]=r(m);!a[m]&&mr(x,g)&&Vc(i,t,x,g)&&(a[m]=-1,o[c++]=m)}for(let d=0;d<c&&!a[l];d++){let h=o[d];for(let m of[h+1,h-1,h+201,h-201])a[m]||!mr(...r(m))||(a[m]=h,o[c++]=m)}if(!a[l])return[];let u=[[e,n]];for(let d=l;d>0;d=a[d])u.push(r(d));let f=[];for(;u.length;){let d=u.findIndex(h=>Vc(i,t,...h));if(d===-1)return[];[i,t]=u[d],f.push(u[d]),u.length=d}return f}function Td({scene:i,crowd:t,offerIncense:e,camera:n,renderer:s,canvas:r,detail:o,app:a,go:l,tap:c,exit:u,resize:f}){let d=F=>a.querySelector(F),h=document.documentElement.lang!=="en",m=d("[data-interact]"),x=d(".walk-stick"),g=d(".walk-message"),p=h?{hall:"\u6572\u6728\u9C7C",tile:"\u7FFB\u7816\u7559\u540D",incense:"\u4E0A\u9999 +10",history:"\u7FFB\u9605\u8BB0\u5F55",subscribe:"\u63A5\u6536\u63D0\u9192",tablets:"\u770B\u7948\u798F\u724C",cat:"\u627E\u732B\u4F4F\u6301"}:{hall:"Tap woodfish",tile:"Sign tile",incense:"Incense +10",history:"Read archive",subscribe:"Get alerts",tablets:"Blessings",cat:"Meet the cat"},y=!1,w,_,R,M=!1,C,U,T,v,P,q,Y,tt,et=0,L=0,W=0,S=0,N="",J=0,G=new Set,ft=qf(n),St=Lc("player",0),mt=new j;St.root.visible=!1,i.add(St.root);let O=0,D=0,I=0,V=!1,$=!1;function st(F){B(),t.talk(F)}d("[data-greet]").onclick=()=>st();function _t(){return N==="incense"&&V?h?"\u8BB0\u613F\u4E2D\u2026":"Counting\u2026":N==="incense"&&$?h?"\u91CD\u8BD5\u8BB0\u613F":"Retry offering":p[N]||""}let vt=()=>y&&!M&&!d("dialog").open;function B(){q=null,Y=[],G.clear(),P=null,tt=null,et=L=0,x.firstElementChild.style.transform="",delete a.dataset.going}function K(){B(),t.dismiss(),delete a.dataset.arrived}function Q(F){g.textContent=F,g.hidden=!1,clearTimeout(g.timeout),g.timeout=setTimeout(()=>g.hidden=!0,1800)}function it(F){if(!vt())return;K();let rt=Sd[F];if(Y=jx(C,U,rt[0],rt[1]),!Y.length){Q(h?"\u8BF7\u5148\u5411\u65C1\u8FB9\u8D70\u4E00\u6B65":"Step to the side first");return}q=F,a.dataset.going=F;for(let k of a.querySelectorAll("[data-walk]"))k.setAttribute("aria-pressed",String(F===k.dataset.walk))}function ut(F){if(!y){if(!R){let rt=new ge;i.add(rt),R=vd(rt,s,k=>rt.add(o(k))),R.root=rt,w=Md(rt,a),_=bd(i)}R.root.visible=!0,y=!0,a.classList.add("walking"),C=0,U=12.45,T=v=O=0,N="",m.hidden=!0,a.dataset.view="third-person",ft.reset(),St.root.visible=!0,s.shadowMap.needsUpdate=!0,n.clearViewOffset(),f()}F&&it(F)}function dt(){y&&(y=!1,K(),w.close(),M=!1,R.root.visible=!1,s.shadowMap.needsUpdate=!0,St.root.visible=!1,delete a.dataset.view,a.classList.remove("walking"),delete a.dataset.place,n.rotation.order="XYZ",f())}function ct(F,rt,k){let E=1-Math.exp(-k*6.8),H=Math.atan2(Math.sin(F-T),Math.cos(F-T));return T+=kc(H*E,-k*3.7,k*3.7),v+=(rt-v)*E,Math.abs(H)<.022&&Math.abs(rt-v)<.018}async function at(){if(!V){if($||(_.light(),J=30.3,a.dataset.burning="",I=2.4),!e){Q(h?"\u5FEB\u7167\u4EC5\u4F9B\u4F53\u9A8C\uFF0C\u5FC3\u613F\u672A\u8BA1\u5165":"Preview only \xB7 not counted");return}V=!0,m.disabled=!0,m.textContent=_t();try{await e(),$=!1,y&&Q(h?"\u4E00\u70B7\u6E05\u9999 \xB7 \u529F\u5FB7 +10":"Incense offered \xB7 +10 wishes")}catch{$=!0,y&&Q(h?"\u8BB0\u613F\u672A\u786E\u8BA4\uFF0C\u8BF7\u91CD\u8BD5":"Unconfirmed \xB7 retry")}finally{V=!1,m.disabled=!1,m.textContent=_t()}}}function ht(){if(!(!vt()||!N||q||t.speaking))if(B(),t.dismiss(),N==="hall")c()&&(I=.69,R.fish.knock(),Q(h?"\u529F\u5FB7 +1":"Wish +1"));else if(N==="incense")at();else if(N==="tile"){if(Math.hypot(C-1.01,U+2.62)>.06){it("tile");return}M=!0,w.open()}else N==="tablets"?Q(h?"\u6240\u613F\u7686\u6210 \xB7 \u56DB\u5B63\u5E73\u5B89":"Peace in every season"):l(N)}a.onTileClose=()=>{M=!1,ft.reset()},m.onclick=ht;for(let F of a.querySelectorAll("[data-walk]"))F.onclick=()=>it(F.dataset.walk);d("[data-overview]").onclick=u,d("[data-stop]").onclick=K,x.onpointerdown=F=>{vt()&&(K(),tt=F.pointerId,x.setPointerCapture(tt),x.onpointermove(F))},x.onpointermove=F=>{if(tt!==F.pointerId)return;let rt=x.getBoundingClientRect(),k=F.clientX-rt.left-rt.width/2,E=rt.top+rt.height/2-F.clientY,H=Math.max(Math.hypot(k,E),rt.width*.32);et=k/H,L=E/H,x.firstElementChild.style.transform="translate("+et*rt.width*.275+"px,"+-L*rt.width*.275+"px)"},x.onlostpointercapture=F=>{F.pointerId===tt&&(et=L=0,tt=null,x.firstElementChild.style.transform="")};let pt=["KeyA","KeyW","KeyS","KeyD","ArrowLeft","ArrowRight","ArrowDown","ArrowUp"];window.addEventListener("keydown",F=>{if(!(!vt()||F.altKey||F.ctrlKey||F.metaKey)){if(F.code==="KeyF"&&!F.repeat&&t.near){st();return}pt.includes(F.code)?(t.dismiss(),F.preventDefault(),q&&K(),G.add(F.code)):F.code==="KeyE"&&!F.repeat&&ht()}}),window.addEventListener("keyup",F=>G.delete(F.code)),window.addEventListener("blur",B),document.addEventListener("visibilitychange",()=>{document.hidden&&B()}),r.addEventListener("pointerdown",F=>{!vt()||P||F.button!==0||(P={id:F.pointerId,x:F.clientX,y:F.clientY,yaw:T,pitch:v},r.setPointerCapture(F.pointerId))}),r.addEventListener("pointermove",F=>{if(!P||F.pointerId!==P.id)return;let rt=F.clientX-P.x,k=F.clientY-P.y;if(Math.hypot(rt,k)<5&&!P.moved)return;P.moved=!0,q=null,t.dismiss(),delete a.dataset.going;let E=F.pointerType==="touch"?.006:.0043;T=P.yaw+rt*E,v=kc(P.pitch-k*E,-.84,.48)}),r.addEventListener("lostpointercapture",()=>{P=null}),r.addEventListener("pointerup",F=>{if(!P||F.pointerId!==P.id)return;let rt=!P.moved;if(P=null,!rt||!vt())return;if(t.speaking){t.dismiss();return}let k=new ss,E=r.getBoundingClientRect();k.setFromCamera({x:2*(F.clientX-E.left)/E.width-1,y:1-2*(F.clientY-E.top)/E.height},n);let H={hall:[0,2.23,-5.83,.64,.44,.54],tile:[1.55,1.06,-3.24,.365,.095,.365],incense:[-2.68,.94,2.32,.73,.79,.65],history:[7.88,1.32,.09,.67,.53,.46],subscribe:[-7.88,1.82,-.05,.84,.91,.84],cat:[-1.56,1.45,-2.58,.35,.39,.32]};for(let[nt,[Mt,Et,bt,yt,Pt,ot]]of Object.entries(H)){let At=k.ray.intersectsBox(new Le(new j(Mt-yt,Et-Pt,bt-ot),new j(Mt+yt,Et+Pt,bt+ot)));if(At&&nt===N){ht();return}if(At&&nt!=="cat"&&Math.hypot(C-Mt,U-bt)<5.7){it(nt);return}}let Z=t.pick(k.ray,mt);if(Z){st(Z);return}if(k.ray.direction.y>-.09)return;let X=new j,lt=go(C,U);for(let nt=0;nt<3;nt++)k.ray.at((lt-n.position.y)/k.ray.direction.y,X),lt=go(X.x,X.z);!mr(X.x,X.z)||!Vc(C,U,X.x,X.z)||(K(),Y=[[X.x,X.z]],q="point",a.dataset.going="point")});function A(){let F=(rt,k)=>Math.hypot(C-rt,U-k);return M||q?"":F(1.55,-3.24)<1.49?"tile":F(-1.56,-2.58)<1.15?"cat":F(-2.68,2.32)<1.84?"incense":F(-7.88,-.05)<2.52?"subscribe":F(7.88,.12)<1.98?"history":F(0,-5.8)<3.53&&Math.abs(C)<1.76?"hall":F(3.79,-7.12)<1.44||F(-3.79,-7.12)<1.44?"tablets":""}function b(F,rt){w.update(F),J>0&&(_.update(F),J-=F,J<=0&&delete a.dataset.burning);let k=C,E=U;if(M)T=0,v=0;else if(q&&vt())if(Y.length){let[bt,yt]=Y[0],Pt=bt-C,ot=yt-U,At=Math.hypot(Pt,ot),It=Math.atan2(Pt,-ot);At>.02&&ct(It,0,F);let Rt=kc(1.38+Math.max(0,U+2)*.18,1.59,2.96),Ct=At<.02?1:Math.min(1,F*Rt*kc(Math.cos(It-T)+.28,0,1)/At);C+=Pt*Ct,U+=ot*Ct,Ct===1&&Y.shift()}else{let bt=Sd[q];(!bt||ct(Math.atan2(bt[2]-C,U-bt[4]),0,F))&&(a.dataset.arrived=q,q=null,delete a.dataset.going)}else if(vt()){let bt=(...Rt)=>Number(Rt.some(Ct=>G.has(Ct)));T+=F*1.92*(bt("ArrowRight")-bt("ArrowLeft"));let yt=et+bt("KeyD")-bt("KeyA"),Pt=L+bt("KeyW","ArrowUp")-bt("KeyS","ArrowDown"),ot=(U<.26?1.76:3.06)*F/Math.max(1,Math.hypot(yt,Pt)),At=Math.ceil(ot/.046),It=(yt*Math.cos(T)+Pt*Math.sin(T))*ot/At,Ut=(yt*Math.sin(T)-Pt*Math.cos(T))*ot/At;if(yt||Pt)for(let Rt=0;Rt<At;Rt++)mr(C+It,U)&&(C+=It),mr(C,U+Ut)&&(U+=Ut)}let H=Math.hypot(C-k,U-E);if(H&&!q&&a.dataset.arrived&&delete a.dataset.arrived,!q&&!a.dataset.arrived)for(let bt of a.querySelectorAll("[data-walk][aria-pressed=true]"))bt.setAttribute("aria-pressed","false");W+=H,D+=rt&&H===0?0:F,S+=((H>0&&!rt?1:0)-S)*(1-Math.exp(-F*8));let Z=U>=4.21?"bridge":U<-1.45&&Math.abs(C)<5.6?"hall":U<2.45&&Math.abs(C)>6?C<0?"subscribe":"history":"court";a.dataset.place!==Z&&(a.dataset.place=Z);let X=A();X!==N&&(N=X,m.hidden=!N,m.disabled=N==="incense"&&V,m.textContent=_t(),m.dataset.interact=N);let lt=go(C,U),nt=Math.abs(C)<1.81&&U>-.16&&U<1.32?(6-Math.floor((U+.164)/.25))/6:lt;mt.set(C,lt+.9,U);let Et=(H>1e-5?Math.atan2(C-k,E-U):q||!P&&a.dataset.arrived&&Math.abs(T-O)<.55?T:O)-O;O+=Math.atan2(Math.sin(Et),Math.cos(Et))*(1-Math.exp(-F*14)),St.root.visible=!M,St.root.position.set(C,nt,U),St.root.rotation.y=-O,I=Math.max(0,I-F),St.animate(D,W*6.48,S,I>0?N==="hall"?"strike":"pray":t.speaking?"talk":"idle"),M?(n.position.set(1.55,2.42,-2.47),n.lookAt(1.55,1.42,-3.24),n.updateMatrixWorld()):ft.update(C,U,lt,T,v,F,a.dataset.arrived),t.update(rt?0:F,n,mt,!0)}return{enter:ut,leave:dt,update:b,stop:B,dismiss:()=>t.speaking?(t.dismiss(),!0):!1,get active(){return y}}}function wd(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));let s=new Me(n);return s.colorSpace=ne,s}function Qx(){return wd(1024,384,i=>{i.setTransform(32,0,0,-32,512,384);let t=(r,o,a,l,c)=>{i.fillStyle=c,i.fillRect(r-a/2,o,a,l)};t(0,0,32,12,"#daeaf8");let e=(r,o,a,l)=>{i.beginPath(),i.moveTo(r-a,o+.43),i.quadraticCurveTo(r,o-.49,r+a,o+.43),i.quadraticCurveTo(r+a*.78,o+.35,r+a*.42,o+l),i.lineTo(r-a*.42,o+l),i.quadraticCurveTo(r-a*.78,o+.35,r-a,o+.43),i.fillStyle="#dceeff",i.fill(),i.strokeStyle="#b58237",i.lineWidth=.08,i.stroke()},n=391,s=()=>(n=n*16807%2147483647)/2147483647;for(let r of[-1,1])for(let o of[5.1,11.2])for(let a=0;a<100;a++){let l=s()*6.28,c=s(),u=4.3+Math.sin(l)*c*3.6,f=r<0==o<10?["#425768","#9ab7cd"]:["#c5dbe8","#5e727d"];t(o*r+Math.cos(l)*c*2.3,u,.65+s(),.93,f[a%2])}for(let r of[-7.88,0,7.88]){let o=r?2.67:5.25,a=r?3.69:4.31;t(r,.51,o*1.48,a+1,"#973413");for(let l=-2;l<=2;l++){let c=r+l*o*.295;t(c,1,o*.18,a-1,"#56231d"),t(c,a-1.8,o*.13,1.18,"#e09a4b"),t(c+o*.147,.7,.17,a,"#d43913")}e(r,a,o,r?1.43:1.79),e(r,a+(r?1.4:1.83),o*.8,r?1.2:1.89)}t(0,0,23,.62,"#564d3e"),t(0,1,22,.12,"#dfbe87");for(let r=-11;r<=11;r++)t(r,.59,.13,.63,"#d6ad76")})}function t_(){let i=31902,t=()=>(i=i*16807%2147483647)/2147483647,e=new Uint8Array(256*256*4),n=r=>r*r*(3-2*r);for(let r=0;r<3;r++){let o=new Float32Array(65536);for(let[a,l]of[[8,.48],[16,.3],[32,.15],[64,.07]]){let c=Float32Array.from({length:a*a},t);for(let u=0;u<o.length;u++){let f=u%256*a/256,d=(u>>8)*a/256,h=Math.floor(f),m=Math.floor(d),x=(h+1)%a,g=(m+1)%a,p=n(f-h),y=n(d-m);o[u]+=l*((c[m*a+h]*(1-p)+c[m*a+x]*p)*(1-y)+(c[g*a+h]*(1-p)+c[g*a+x]*p)*y)}}for(let a=0;a<o.length;a++)e[a*4+r]=Math.round(255*o[a]),e[a*4+3]=255}let s=new Ln(e,256,256);return s.wrapS=s.wrapT=Ci,s.magFilter=Be,s.minFilter=Qn,s.generateMipmaps=!0,s.needsUpdate=!0,s}function e_(){return wd(256,384,i=>{function t(e,n,s,r,o){i.beginPath(),i.ellipse(e,n,s,r,0,0,Math.PI*2),i.fillStyle=o,i.fill()}for(let e=0;e<3;e++){i.save(),i.translate(0,64+128*e);for(let o of[-1,1]){i.save(),i.scale(1,o);for(let a of["M65 0 Q41 29 8 37 Q30 8 23 -2 Z","M173 18 Q159 53 125 46 Q119 27 143 15 Z","M116 11 Q103 32 89 25 L93 8 Z"])i.fillStyle=e===2?"#ffaf6b":"#fff1ce",i.fill(new Path2D(a));i.restore()}let n=new Path2D("M42 0 C104 -15 132 -37 199 -27 C250 -19 252 17 199 27 C132 37 104 15 42 0Z"),s=i.createLinearGradient(0,-28,0,28);s.addColorStop(0,"#dbaa78"),s.addColorStop(.46,"#fffdf0"),s.addColorStop(.8,"#fff1d4"),s.addColorStop(1,"#b49875"),i.fillStyle=s,i.fill(n),i.save(),i.clip(n);let r=e===2?"#ff7413":"#fa3911";t(205,-2,22,23,r),t(177,e===1?-18:21,21,19,r),t(139,e===2?5:-8,e===2?32:20,29,r),t(91,6,19,18,e===1?"#3b3840":r),e===1&&t(157,5,12,10,"#443631"),t(146,-2,48,4,"#fff8d944"),i.restore();for(let o of[-1,1])t(215,o*16,4,4,"#452b19");i.restore()}})}var n_=`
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
`;function Ed(i){let t=Array.from({length:6},()=>new se),e={templeImage:{value:Qx()},ripples:{value:t_()},koiImage:{value:e_()},school:{value:t},pondTime:{value:0}},n=new Ce;n.onBeforeCompile=a=>{Object.assign(a.uniforms,e),a.vertexShader=`varying vec3 pondPoint;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
pondPoint = (modelMatrix * vec4(position,1.)).xyz;`),a.fragmentShader=n_+a.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight = paintPond(outgoingLight);
#include <opaque_fragment>`)};let s=new Zt(new De(68,42),n);s.name="Lotus pond",s.rotation.x=-Math.PI/2,s.position.set(0,-.565,9),s.receiveShadow=!0,i.add(s);let r=[[-4.3,7.89,1.78,.47,.96,.248,1.69],[-5.37,7.29,1.69,.67,3.93,-.21,1.33],[-4.74,10.97,1.73,.61,2.25,.268,1.36],[4.34,6.71,1.63,.57,1.76,.283,1.52],[4.93,8.78,1.93,.74,5.09,.239,1.72],[3.95,12.85,2.13,.88,2.12,-.194,1.62]];function o(a){e.pondTime.value=a,r.forEach(([l,c,u,f,d,h,m],x)=>{let g=d+a*h,p=Math.cos(g),y=Math.sin(g),w=Math.sign(h)/(Math.hypot(u*y,f*p)*m);t[x].set(l+u*p,c+f*y,-u*y*w,f*p*w)})}return o(0),o}var Cn=(i=0,t=0,e=0)=>new j(i,t,e),Ni=Math.PI*2,ni=i=>Cn(Math.cos(i),0,Math.sin(i)),yi=new Map;function Hc(i){let t=i|0;return(e=0,n=1)=>(t=Math.imul(1664525,t)+1013904223>>>0,e+(n-e)*(t/4294967296))}function i_(i){if(yi.has(i))return yi.get(i);let t=i==="pine",e=i==="red",n=Hc(t?102:e?201:309),s=["#204641","#2d5248","#306456","#3e705e","#4d7f6a","#619276"],r=document.createElement("canvas");r.width=r.height=512;let o=r.getContext("2d"),a=(h,m,x,g,p,y)=>{o.beginPath(),o.moveTo(h,m),o.lineTo(x,g),o.strokeStyle=p,o.lineWidth=y,o.stroke()},l=(h,m,x,g)=>{o.beginPath(),o.arc(h,m,x,0,Ni),o.fillStyle=g,o.fill()};function c(h,m,x,g){let p=n(22,36);for(let y=-9;y<=9;y++){let w=x+y*.132+n(-.1,.1),_=p*n(.6,1.15);o.fillStyle=s[Math.max(0,Math.min(5,Math.floor(g+n(-1,2))))],o.beginPath(),o.moveTo(h-4*Math.cos(w),m-4*Math.sin(w)),o.lineTo(h+_*Math.sin(w),m-_*Math.cos(w)),o.lineTo(h+4*Math.cos(w),m+4*Math.sin(w)),o.closePath(),o.fill()}}function u(h,m,x){let g=n(0,Ni),p=n()<.5?"#ff5b62":"#ce1531";for(let y=0;y<5;y++){let w=g+Ni*y/5,_=h+x*.57*Math.cos(w),R=m+x*.57*Math.sin(w);l(_,R,x*.525,p),l(_,R+2,x*.34,"#db1634")}l(h,m,x*.32,"#8f1625");for(let y=0;y<5;y++)l(h+x*.25*Math.cos(y*5),m+x*.25*Math.sin(y*5),x*.095,"#ffdc78")}o.lineCap="round";for(let h=0;h<4;h++){if(o.save(),o.translate(h%2*256+128,(h>>1)*256+213),o.beginPath(),o.rect(-123,-208,246,246),o.clip(),t){o.scale(.93,.93);for(let m=-3;m<=3;m++){let x=m*.455+n(-.14,.14),g=(175-Math.abs(m)*26)*n(.86,1.01),p=Math.sin(x)*g,y=-Math.cos(x)*g;a(0,12,p,y,"#424231",3);for(let w=0;w<7;w++){let _=w/8+.2,R=x+(w===6?0:(w%2?1:-1)*n(.48,1.46));c(p*_,y*_,R,_*3+n(-1.1,2.8))}}}else for(let m=-1;m<=1;m++){let x=0,g=0,p=m*n(53,104),y=n(130,186);for(let w=1;w<5;w++){let _=p*w/4+n(-11,11),R=-y*w/4+n(-8,8);a(x,g,_,R,"#5d3c36",7-w);let M=Math.min(111,Math.max(-111,_+(w%2?1:-1)*n(14,38))),C=Math.max(-192,R-n(13,47));a(_,R,M,C,"#784239",3.5),n()<.54&&a(_,R-3,M,C-3,"#d7eafa",n(4,8)),e&&n()<.44?(u(_,R,n(9,17)),n()<.7&&l(M,C,n(4,7),"#e5243d")):l(M,C,n(3,7),"#f1f5ff"),x=_,g=R}}o.restore()}let f=new Me(r);f.colorSpace=ne,f.anisotropy=4;let d=new Ce({map:f,vertexColors:!0,side:ue,alphaTest:.28,emissive:t?399639:e?3932939:1117712});return yi.set(i,d),d}function s_(){if(yi.has("bark"))return yi.get("bark");let i=document.createElement("canvas");i.width=128,i.height=512;let t=i.getContext("2d"),e=Hc(41);t.fillStyle="#f7ebdc",t.fillRect(0,0,128,512),t.lineCap="round";for(let r=0;r<340;r++){let o=e(0,128),a=e(-60,512),l=e(8,78),c=e(-4,4);t.strokeStyle=r%3===0?"rgba(68,39,23,.31)":"rgba(255,250,222,.41)",t.lineWidth=e(.6,3.6),t.beginPath(),t.moveTo(o,a),t.bezierCurveTo(o+c,a+l*.24,o-c,a+l*.7,o,a+l),t.stroke()}let n=new Me(i);n.colorSpace=ne;let s=new Ce({map:n,vertexColors:!0});return yi.set("bark",s),s}function Ad(i="gold",t=1){let e=i==="pine",n=i==="red",s=Hc(Math.imul(t,2135587861)),r=new ge;r.name="Temple tree \xB7 "+i;let o={position:[],color:[],index:[],uv:[]},a={position:[],color:[],index:[],uv:[]},l=new kt(e?8475972:n?7357241:7952459),c={position:[],color:[],index:[]},u=Hc(t^12415902),f=new kt(15004671),d=new kt(10072013),h=new kt;function m(P,q){c.position.push(P.x,P.y,P.z),h.copy(d).lerp(f,q),c.color.push(h.r,h.g,h.b)}function x(P,q){let Y=Cn(0,0,1);for(let tt=0;tt<P.length;tt++){let et=P[Math.min(tt+1,P.length-1)].clone().sub(P[Math.max(tt-1,0)]),L=Cn(et.z,0,-et.x).normalize();tt&&L.dot(Y)<0&&L.negate(),Y=L;let W=q[tt],S=W+u(.029,.084)*(tt===0||tt===P.length-1?.4:1),N=c.position.length/3;for(let J of[-1,0,1]){let G=P[tt].clone().addScaledVector(Y,J*(W+.017));G.y+=J===0?S:W*.36,m(G,J===0?1:.33)}if(tt)for(let J of[N,N+1])c.index.push(J-3,J,J+1,J-3,J+1,J-2)}}function g(P,q,Y,tt){let et=u(0,Ni),L=u(.62,1.12),W=u(-.32,.32),S=c.position.length/3;m(P.clone().add(Cn(0,Y,0)),1);let N=Array.from({length:tt},()=>u(.84,1.16));for(let G=0;G<3;G++){let ft=[.63,1,.81][G]*q,St=[.79,.22,-.24][G]*Y,mt=c.position.length/3;for(let O=0;O<tt;O++){let D=Ni*O/tt+et,I=P.clone().add(Cn(ft*Math.cos(D),St+Y*(W*Math.cos(D)+u(-.12,.12)),ft*Math.sin(D)*L).multiplyScalar(N[O]));m(I,[1,.81,.12][G]);let V=mt+O,$=mt+(O+1)%tt;G?c.index.push(V-tt,$-tt,V,$-tt,$,V):c.index.push(S,$,V)}}let J=c.position.length/3;m(P.clone().add(Cn(0,-Y*.38,0)),0);for(let G=0;G<tt;G++)c.index.push(J,J-tt+G,J-tt+(G+1)%tt)}function p(P,q){let Y=q*(e?1.04:n?.46:.64),tt=Y*(e?u(.31,.53):u(.36,.65)),et=P.clone();et.y+=e?.097:.037,g(et,Y,tt,e?11:7);let L=e?3:2;for(let W=0;W<L;W++){let S=et.clone().addScaledVector(ni(W*2.18+u(-.75,.75)),Y*u(.59,.89));S.y+=tt*u(-.28,.14),g(S,Y*u(.36,.62),tt*u(.39,.74),e?6:5)}}function y(P,q,Y){P[0].y>.68&&x(P,q);let tt=Cn(1,0,0),et=Array.from({length:Y},()=>s(.7,1.22));P.forEach((L,W)=>{let S=P[Math.min(W+1,P.length-1)].clone().sub(P[Math.max(0,W-1)]).normalize();Math.abs(S.dot(tt))>.99&&(tt=Cn(0,0,1)),tt.addScaledVector(S,-tt.dot(S)).normalize();let N=Cn().crossVectors(S,tt),J=o.position.length/3;for(let G=0;G<Y;G++){let ft=Ni*G/Y,St=q[W]*(.8+.2*et[G]),mt=L.clone().addScaledVector(tt,Math.cos(ft)*St).addScaledVector(N,Math.sin(ft)*St);o.position.push(mt.x,Math.max(0,mt.y),mt.z),o.uv.push(.5+.49*Math.cos(ft),W/(P.length-1));let O=l.clone().multiplyScalar(et[G]*s(.88,1.11));if(o.color.push(O.r,O.g,O.b),W){let D=J+G,I=J+(G+1)%Y;o.index.push(D-Y,I-Y,D,I-Y,I,D)}}})}function w(P,q,Y,tt){p(P,q);let et=s(.84,1.22);for(let L=0;L<tt;L++){let W=s(0,Ni),S=s(-.94,1),N=Math.sqrt(s()*(1-S*S)),J=P.clone().addScaledVector(ni(W),q*N*(e?1:n?.31:.4));J.y+=e?Y*(S-N*N*.35):Y*.07*S;let G=W+Math.PI/2+s(-.96,.96),ft=e?s(.18,1.09):s(.47,1.51),St=q*(e?s(.47,.78):s(.38,.69)),mt=ni(G).multiplyScalar(St),O=ni(G-Math.PI/2).multiplyScalar(Math.cos(ft));O.y=Math.sin(ft),O.multiplyScalar(St*(e?.69:1.03)),e||J.addScaledVector(O,.69);let D=et*s(.9,1.15)*(1.12+.35*S+.13*(J.y-2.75)),I=Math.floor(s(0,4)),V=a.position.length/3;for(let[$,st]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let _t=J.clone().addScaledVector(mt,$).addScaledVector(O,st);a.position.push(_t.x,_t.y,_t.z);let vt=D*(1+st*.11);a.color.push(vt,vt,vt),a.uv.push((I%2+.5+$*.495)/2,(1-(I>>1)+.5+st*.495)/2)}a.index.push(V,V+1,V+2,V,V+2,V+3)}}let _=s(0,Ni),R=ni(_);function M(P){let q=e?.42*Math.sin(P*9-.7)+.27+P*.24:n?.45*P+.17*Math.sin(P*7):.16*Math.sin(P*6)+.14*P;return Cn(0,4.55*P,0).addScaledVector(R,q).addScaledVector(ni(_+Math.PI/2),Math.sin(P*11)*(e?.18:.085))}y([0,.032,.11,.19,.26,.34,.43,.5,.58,.67,.76,.87,1].map(M),[.29,.215,.16,.157,.142,.13,.122,.108,.094,.078,.06,.044,.012].map(P=>P*(e?1.23:1)),11);for(let P=0;P<6;P++){let q=ni(P*2.4+_);y([M(.068),Cn(0,.096).addScaledVector(q,.19),Cn(0,.025).addScaledVector(q,s(.26,.38)),q.multiplyScalar(s(.44,.64))],[.091,.115,.06,.004],6)}let U=e?9:12;for(let P=0;P<U;P++){let q=P/U,Y=M((n?.19:.25)+q*.63),tt=_+P*2.4+s(-.36,.36),et=ni(tt),L=ni(tt+Math.PI/2),W=1.62*(1-Math.pow(q,n?2.7:1.7)*.86)*s(.78,1.03),S=(e?1.77:2.51)+q*(e?2.82:1.94)+s(-.24,.24),N=Y.clone().addScaledVector(et,W);N.y=S;let J=s(-.21,.21),G=[Y];for(let mt of[.21,.45,.68,.85]){let O=Y.clone().lerp(N,mt);O.y+=(e?-.18:n?-.14:.11)*Math.sin(mt*Math.PI)+s(-.07,.07),G.push(O.addScaledVector(L,J*Math.sin(mt*Math.PI)+s(-.08,.08)))}G.push(N);let ft=(1.08-.64*q)*(e?1.34:1);y(G,[.102,.078,.058,.044,.025,.009].map(mt=>mt*ft),7);let St=s(.52,.72)*(1-.22*q)*(e?1.16-.19*q:1);w(N,St,e?.17:n?.34:.49,e?46:9);for(let mt of[-1,1]){let O=G[mt<0?2:3],D=ni(tt+mt*s(.58,1.26)),I=O.clone().addScaledVector(D,s(.38,.63));I.y+=e?s(.17,.42):s(.47,.74);let V=O.clone().lerp(I,.49).addScaledVector(et,-.08);V.y-=e?.11:.04,y([O,V,I.clone().lerp(V,.38).addScaledVector(L,mt*.06),I],[.045*ft,.03*ft,.021*ft,.006],5),w(I,St*.88,e?.14:n?.28:.37,e?34:7)}}w(M(1),e?.53:.62,e?.19:.45,e?51:11),yi.has("snow")||yi.set("snow",new Ce({vertexColors:!0,emissive:1978696,side:ue}));for(let P of[o,a,c]){let q=new $t;for(let et of["position","color","uv"])P[et]&&q.setAttribute(et,new Bt(P[et],et==="uv"?2:3));q.setIndex(P.index),q.computeVertexNormals();let Y=P===o?s_():P===c?yi.get("snow"):i_(i),tt=new Zt(q,Y);tt.receiveShadow=tt.castShadow=!0,r.add(tt)}let T=new Le().setFromObject(r).getSize(Cn()),v=4.18/Math.max(T.x,T.z);for(let P of r.children)P.geometry.scale(v,5/T.y,v);return r}function Cd(i,t,e){let n=dr(1134),s=i.getContext("2d",{willReadFrequently:!0}),r=Math.round(1200*t/e);i.width=r,i.height=1200;let o=(u,f,d)=>{let h=s.createLinearGradient(0,u,0,f);return d.forEach((m,x)=>h.addColorStop(x/(d.length-1),m)),h};s.fillStyle=o(0,740,["#c1d4e7","#e1e6ef","#f1e7dd","#dee9fa","#c2d6f2"]),s.fillRect(0,0,r,1200);let a=r*(t/e<1?.795:.617),l=s.createRadialGradient(a,207,41,a,207,312);l.addColorStop(0,"#ffffdf"),l.addColorStop(1,"#f8e7da00"),s.fillStyle=l,s.fillRect(0,0,r,724),s.fillStyle="#ffffee",s.beginPath(),s.arc(a,207,67,0,Math.PI*2),s.fill();for(let u=0;u<5;u++){let f=157+u*96,d=Array.from({length:r+1},(x,g)=>f+134+Math.sin(g*.006-u*4.32)*56+Math.sin(g*.016+u*32)*28+Math.cos(g*.027-u)*11+Math.cos(g*.053+u)*6+Math.sin(g*.12)*3+n()*3+112*Math.sin(Math.PI*g/r));for(let x=0;x<6;x++){let g=n()*r,p=55+n()*118;for(let y=0;y<=r;y++)d[y]-=Math.max(0,Math.pow(1-Math.min(1,Math.abs(y-g)/p),1.25))*65}let h=["#afbbce","#9faec1","#8299b2","#667f98","#465b72"][u],m=o(f,f+335,[h,h,"#e0effe"]);s.fillStyle=m,s.beginPath(),s.moveTo(0,1200);for(let x=0;x<r;x++)if(s.lineTo(x,d[x]),n()<.22&&u>=2){let g=n()*u*4;s.lineTo(x+g*.18,d[x]-g),s.lineTo(x+g*.31,d[x])}s.lineTo(r,1200),s.fill();for(let x=0;x<33;x++){let g=n()*r,p=f+172+n()*162,y=s.createRadialGradient(g,p*8,0,g,p*8,260);y.addColorStop(0,"#f0f8ff66"),y.addColorStop(1,"#fff7eb00"),s.save(),s.scale(1,.125),s.fillStyle=y,s.fillRect(g-260,p*8-260,520,520),s.restore()}}s.strokeStyle="#445567";for(let u=0;u<10;u++){let f=r*(t/e<1?.888:.733)+n()*132-66,d=141+n()*100+36*Math.sin(u),h=n()*9+4;s.lineWidth=h/5,s.beginPath(),s.moveTo(f-h,d-h*.37),s.quadraticCurveTo(f-h*.36,d-h*.35,f,d+h*.21),s.quadraticCurveTo(f+h*.25,d-h*.42,f+h,d-h*.57),s.stroke()}let c=s.getImageData(0,0,r,1200);for(let u=0;u<c.data.length;u+=4){let f=n()*10-5;for(let d=u;d<u+3;d++)c.data[d]+=f}s.putImageData(c,0,0)}function L2({canvas:i,sky:t,spots:e,activate:n,app:s,tap:r,offerIncense:o,exit:a}){let l=new ar({canvas:i,antialias:!0,alpha:!0,powerPreference:"low-power"});l.shadowMap.enabled=!0,l.shadowMap.type=Ra,l.shadowMap.autoUpdate=!1,l.shadowMap.needsUpdate=!0;let c=new Zi,u=new Ve(32,1,.3,95),f=new is(16774366,2.19);f.position.set(-13,17,8),f.castShadow=!0,f.shadow.mapSize.set(2048,2048),Object.assign(f.shadow.camera,{left:-17,right:17,top:16,bottom:-16,near:1,far:52}),f.shadow.normalBias=.017,f.shadow.bias=-21e-5,c.add(f,new es(13033983,11451607,1.63)),c.fog=new kr(14806521,33.5,52);let d=yd(c),h=dr(2131),m=new ge;c.add(m);let x=[],g=[["gold",-6.26,-2.83,1.56],["red",6.36,-2.41,1.41],["pine",-5.41,-16.34,1.46],["pine",3.69,-16.2,1.45],["red",-10.5,-2.98,1.48],["gold",10.44,-2.67,1.51],["pine",-10.81,2.45,.87],["pine",10.5,2.69,.81],["gold",-11.6,5.68,1.09],["red",11.8,5.68,1.21],["pine",-9.85,-8.66,1.38],["gold",9.03,-7.37,1.21],["pine",-5.81,14.86,.85],["gold",5.18,15.86,.75],["pine",-13,-7,1.8],["pine",13,-6.6,1.6]];for(let[ht,pt,A,b]of g){let F=Ad(ht,Math.floor(h()*169738));F.scale.setScalar(b),F.position.set(pt,A>5&&A<10?-.75:0,A),F.rotation.y=h()*6,F.traverse(rt=>{rt.isMesh&&(rt.castShadow=rt.receiveShadow=!0)}),Math.abs(pt)<7&&A<0&&A>-5&&x.push(F),m.add(F)}let p=new Zt(new Kn(42,60),new Ce({color:14280687}));p.rotation.x=-Math.PI/2,p.position.y=-1.31,c.add(p);let y=new Zt(new He(28,1,8),new Ce({color:14675455}));y.position.set(0,-.5,-10),c.add(y);let w=Ed(c),_=new Ae,R=document.createElement("canvas");R.width=R.height=128;let M=R.getContext("2d"),C=M.createRadialGradient(64,64,0,64,64,64);C.addColorStop(0,"#221713b7"),C.addColorStop(.62,"#28191967"),C.addColorStop(1,"#28191900"),M.fillStyle=C,M.fillRect(0,0,128,128);let U=new Zt(new De(1,1),new ve({map:new Me(R),transparent:!0,depthWrite:!1}));for(let[ht,pt,A,b]of[[0,-2.3,15,9],[-7.88,.32,7.8,7.8],[7.88,.32,7.8,7.8],[-2.68,2.32,2.3,1.9],[-4.5,.86,4.2,2.4],[4.5,.86,4.2,2.4],[-2.25,1.5,1.26,1.26],[2.25,1.5,1.26,1.26]]){let F=U.clone();F.rotation.x=-Math.PI/2,F.position.set(ht,.009,pt),F.scale.set(A,b,1),c.add(F)}let T=new ve({side:ue,transparent:!0,opacity:.84,depthWrite:!1}),v=new Xr(new Kn(1,6),T,1480),P=Array.from({length:v.count},()=>{let ht=h()*36-18,pt=h()*31-10;return[ht,h()*15,pt,.61+h()*.73,.013+.033*h()**2]});c.add(v),v.frustumCulled=!1;let q;function Y(){if(!q){let ht=document.createElement("canvas");Cd(ht,4,1);let pt=new Me(ht);pt.colorSpace=ne,q=new Zt(new Dn(41,41,57,96,1,!0),new ve({side:Ge,map:pt,fog:!1})),q.position.y=5,c.add(q)}q.visible=!0}let tt={x:0,y:2.31,z:0,angle:.084,tilt:.341,zoom:1},et,L={...tt},W={...tt},S={wish:[0,3.51,-.55],subscribe:[-7.88,3.41,1.65],history:[7.88,3.41,1.65],pedal:[-2.68,1.37,2.32]},N=Object.entries(S).map(([ht,pt])=>[ht,new j(...pt),e.querySelector('[data-open="'+ht+'"]')]),J=matchMedia("(prefers-reduced-motion: reduce)"),G,ft,St,mt=!0,O=J.matches,D=!0,I,V=0,$,st=0,_t=0,vt="",B=!0,K=Jf(c,s),Q=s&&Td({scene:c,crowd:K,offerIncense:o,camera:u,renderer:l,canvas:i,detail:d,app:s,tap:r,exit:a,go:n,resize:it});function it(){if(G=i.clientWidth,ft=i.clientHeight,!G||!ft)return;let ht=G/ft;St=Math.max(39.6,Math.min(43,53.5/ht)),u.aspect=ht;let pt=Math.max(11.85,ht*25.9);u.fov=ht<1?2*Math.atan(pt/(St*ht))*180/Math.PI:32,ht<1?(tt.tilt=.49,tt.angle=.03,tt.y=4.03):(tt.tilt=.223,tt.angle=.066,tt.y=7.54),et&&ut(et),(B||W.zoom===1)&&(Object.assign(L,tt),Object.assign(W,tt)),B=!1,u.near=Q?.active?.035:.3,Q?.active?(u.fov=ht<.84?78:68,Y()):q&&(q.visible=!1),u.updateProjectionMatrix(),l.setPixelRatio(Math.min(devicePixelRatio||1,1.8,1960/G)),l.setSize(G,ft,!1),Cd(t,G,ft),c.fog.near=Q?.active?13:St+1.9,c.fog.far=Q?.active?33:St+18.5,D=!0}function ut(ht){if(Q?.active){Q.stop();return}let pt=S[ht];if(et=ht,pt?Object.assign(W,{x:pt[0]*.92,y:pt[1]-.43,z:pt[2],zoom:G>ft?1.83:2.19,tilt:.25,angle:-pt[0]*.032}):Object.assign(W,tt),ht==="roof"){let A=G>=ft?Math.max(18.8,29.2/u.aspect):Math.max(20,16.9/(2*u.aspect*Math.tan(dn.degToRad(u.fov/2))));Object.assign(W,{x:0,y:8.99,z:-6.45,angle:.538,tilt:.264,zoom:St/A})}ht==="subscribe"&&G>=1e3&&Object.assign(W,{x:-7.88,y:2.42,z:.5,zoom:St/14.5,tilt:.13,angle:.112}),ht==="history"&&G>=1150&&Object.assign(W,{angle:-.21,x:7.88,y:2.85,z:.6,zoom:St/14.5}),D=!0}function dt(ht){!Q?.active&&ht.isPrimary&&ht.button===0&&(I={x:ht.clientX,y:ht.clientY,angle:W.angle,tilt:W.tilt},i.setPointerCapture(ht.pointerId))}i.addEventListener("pointerdown",dt),i.addEventListener("pointermove",ht=>{!I||!ht.isPrimary||(W.angle=Math.max(-.86,Math.min(.86,I.angle-(ht.clientX-I.x)*.0046)),W.tilt=Math.min(.73,Math.max(.21,I.tilt+(ht.clientY-I.y)*.002)),D=!0)}),i.addEventListener("pointercancel",()=>{I=null}),i.addEventListener("pointerup",ht=>{if(!ht.isPrimary||!I)return;let pt=Math.hypot(ht.clientX-I.x,ht.clientY-I.y)<8;if(I=null,!pt||et==="roof")return;let A=new ss,b=i.getBoundingClientRect();A.setFromCamera({x:(ht.clientX-b.left)/G*2-1,y:1-(ht.clientY-b.top)/ft*2},u);let F,rt=1/0;for(let[k,E]of N){let H=k==="wish"?[4.35,3.5,3.1]:k==="pedal"?[.87,1.13,.86]:[2.35,3,2.31],Z=E.clone();Z.z-=k==="wish"?2.7:k==="pedal"?0:1.33;let X=A.ray.intersectBox(new Le().setFromCenterAndSize(Z,new j(...H).multiplyScalar(2)),new j);X&&X.distanceTo(u.position)<rt&&(F=k,rt=X.distanceTo(u.position))}F?n(F):ut()});function ct(ht){if($=requestAnimationFrame(ct),!mt||document.hidden||!ft||!D&&(Q?.active?ht-V<1e3/59:O||ht-V<1e3/29))return;let pt=Math.min(.1,(ht-V)/1e3);if(V=ht,O||(st+=pt),Q?.active)Q.update(pt,O),t.style.transform="scale(1.06)",D=!1;else{let F=!1;for(let Et in L){let bt=W[Et]-L[Et];Math.abs(bt)<3e-4||J.matches?L[Et]=W[Et]:(L[Et]+=bt*(1-Math.exp(-pt*(I?26:7.8))),F=!0)}D=F;let{angle:rt,tilt:k,x:E,y:H,z:Z,zoom:X}=L,lt=St/X,nt=lt*Math.cos(k);u.position.set(E+Math.sin(rt)*nt,H+Math.sin(k)*lt,Z+Math.cos(rt)*nt),et==="subscribe"&&G>=1e3||et==="history"&&G>=1150?u.setViewOffset(G,ft,G*.233,0,G,ft):u.view?.enabled&&u.clearViewOffset(),u.lookAt(E,H,Z),u.updateMatrixWorld(),K.update(O?0:pt,u,null,!1);for(let[Et,bt,yt]of N){if(!yt)continue;let Pt=bt.clone().project(u);yt.style.left=(Pt.x+1)*50+"%",yt.style.top=(1-Pt.y)*50+"%",yt.hidden=Math.abs(Pt.x)>.98||Math.abs(Pt.y)>.97}t.style.transform="scale(1.06) translateX("+rt*3+"%)"}let A=Q?.active&&s.dataset.place==="hall";m.visible=!A||Math.cos(u.rotation.y)<.35;for(let F of x)F.visible=!A;v.visible=m.visible;let b=st;w(b),_t=Math.max(0,_t-pt),f.intensity=2.19+Math.min(1,_t)*.82,_.quaternion.copy(u.quaternion),v.visible&&P.forEach(([F,rt,k,E,H],Z)=>{let X=F+Math.sin(b*E+Z)*.57,lt=15-(rt+b*E)%15,nt=k+.33*Math.sin(b+Z),Mt=Math.abs(X),Et=Mt<6.45&&nt<-.04&&lt<7.34||Math.abs(Mt-7.88)<2.47&&Math.abs(nt-.32)<2.46&&lt<3.7;_.position.set(X,lt,nt),_.scale.setScalar(Et?0:H*(Q?.active?Math.min(1,_.position.distanceTo(u.position)*.088):1)),_.updateMatrix(),v.setMatrixAt(Z,_.matrix)}),v.instanceMatrix.needsUpdate=!0,l.render(c,u)}let at=new ResizeObserver(it);return at.observe(i),it(),ct(performance.now()),document.fonts.ready.then(()=>{D=!0}),{focus:ut,walker:Q,setVisible(ht){mt=ht,D=!0},pause(ht){O=ht,D=!0},flash(ht){O||(_t=3,vt=ht)},zoom(ht){W.zoom=et==="roof"?Math.max(1,Math.min(4.3,W.zoom+2.3*ht)):Math.max(.91,Math.min(1.79,W.zoom+ht)),D=!0},destroy(){Q?.leave(),at.disconnect(),cancelAnimationFrame($),l.dispose()}}}export{bh as createFish,L2 as startWorld};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
