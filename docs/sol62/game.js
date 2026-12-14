var Uh=0,mc=1,Nh=2;var Jr=1,Fh=2,Hn=3,An=0,qt=1,zt=2,Gn=0,Bi=1,xc=2,gc=3,_c=4,Oh=5,yi=100,Bh=101,zh=102,Vh=103,kh=104,Hh=200,Gh=201,Wh=202,Xh=203,Wo=204,Xo=205,qh=206,Yh=207,Zh=208,Kh=209,Jh=210,$h=211,jh=212,Qh=213,eu=214,xa=0,ga=1,_a=2,zi=3,ya=4,va=5,Ma=6,ba=7,yc=0,tu=1,nu=2,ci=0,iu=1,su=2,ru=3,Sa=4,ou=5,au=6,cu=7,sc="attached",lu="detached",vc=300,ts=301,ns=302,Ta=303,wa=304,$r=306,Nn=1e3,fn=1001,Cs=1002,Dt=1003,Ea=1004;var is=1005;var Ut=1006,Xs=1007;var Rn=1008;var Cn=1009,Mc=1010,bc=1011,qs=1012,Aa=1013,Si=1014,_n=1015,ss=1016,Ra=1017,Ca=1018,Ys=1020,Sc=35902,Tc=35899,wc=1021,Ec=1022,hn=1023,Is=1026,Zs=1027,Ia=1028,Pa=1029,La=1030,Da=1031;var Ua=1033,jr=33776,Qr=33777,eo=33778,to=33779,Na=35840,Fa=35841,Oa=35842,Ba=35843,za=36196,Va=37492,ka=37496,Ha=37808,Ga=37809,Wa=37810,Xa=37811,qa=37812,Ya=37813,Za=37814,Ka=37815,Ja=37816,$a=37817,ja=37818,Qa=37819,e0=37820,t0=37821,n0=36492,i0=36494,s0=36495,r0=36283,o0=36284,a0=36285,c0=36286,hu=2200,uu=2201,du=2202,Vi=2300,ki=2301,Go=2302,Fi=2400,Oi=2401,xr=2402,l0=2500,fu=2501,Ac=0,no=1,Ks=2,pu=3200,mu=3201;var Rc=0,xu=1,li="",gt="srgb",Nt="srgb-linear",gr="linear",ut="srgb";var Ni=7680;var rc=519,gu=512,_u=513,yu=514,Cc=515,vu=516,Mu=517,bu=518,Su=519,qo=35044,Ic=35048;var Pc="300 es",En=2e3,_r=2001;function Lc(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ps(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Tu(){let s=Ps("canvas");return s.style.display="block",s}var Zl={},Ls=null;function yr(...s){let e="THREE."+s.shift();Ls?Ls("log",e,...s):console.log(e,...s)}function Ve(...s){let e="THREE."+s.shift();Ls?Ls("warn",e,...s):console.warn(e,...s)}function tt(...s){let e="THREE."+s.shift();Ls?Ls("error",e,...s):console.error(e,...s)}function Ds(...s){let e=s.join(" ");e in Zl||(Zl[e]=!0,Ve(...s))}function wu(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Fn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kl=1234567,dr=Math.PI/180,Hi=180/Math.PI;function pn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ft[s&255]+Ft[s>>8&255]+Ft[s>>16&255]+Ft[s>>24&255]+"-"+Ft[e&255]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[t&63|128]+Ft[t>>8&255]+"-"+Ft[t>>16&255]+Ft[t>>24&255]+Ft[n&255]+Ft[n>>8&255]+Ft[n>>16&255]+Ft[n>>24&255]).toLowerCase()}function Qe(s,e,t){return Math.max(e,Math.min(t,s))}function Dc(s,e){return(s%e+e)%e}function Zd(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Kd(s,e,t){return s!==e?(t-s)/(e-s):0}function fr(s,e,t){return(1-t)*s+t*e}function Jd(s,e,t,n){return fr(s,e,1-Math.exp(-t*n))}function $d(s,e=1){return e-Math.abs(Dc(s,e*2)-e)}function jd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Qd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function ef(s,e){return s+Math.floor(Math.random()*(e-s+1))}function tf(s,e){return s+Math.random()*(e-s)}function nf(s){return s*(.5-Math.random())}function sf(s){s!==void 0&&(Kl=s);let e=Kl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function rf(s){return s*dr}function of(s){return s*Hi}function af(s){return(s&s-1)===0&&s!==0}function cf(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function lf(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function hf(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*u,c*f,a*l);break;case"YZY":s.set(c*f,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*f,a*h,a*l);break;case"XZX":s.set(a*h,c*p,c*d,a*l);break;case"YXY":s.set(c*d,a*h,c*p,a*l);break;case"ZYZ":s.set(c*p,c*d,a*h,a*l);break;default:Ve("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function wn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ht(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Ue={DEG2RAD:dr,RAD2DEG:Hi,generateUUID:pn,clamp:Qe,euclideanModulo:Dc,mapLinear:Zd,inverseLerp:Kd,lerp:fr,damp:Jd,pingpong:$d,smoothstep:jd,smootherstep:Qd,randInt:ef,randFloat:tf,randFloatSpread:nf,seededRandom:sf,degToRad:rf,radToDeg:of,isPowerOfTwo:af,ceilPowerOfTwo:cf,floorPowerOfTwo:lf,setQuaternionFromProperEuler:hf,normalize:ht,denormalize:wn},Me=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ze=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],d=r[o+1],p=r[o+2],g=r[o+3];if(a<=0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a>=1){e[t+0]=f,e[t+1]=d,e[t+2]=p,e[t+3]=g;return}if(u!==g||c!==f||l!==d||h!==p){let m=c*f+l*d+h*p+u*g;m<0&&(f=-f,d=-d,p=-p,g=-g,m=-m);let x=1-a;if(m<.9995){let v=Math.acos(m),_=Math.sin(v);x=Math.sin(x*v)/_,a=Math.sin(a*v)/_,c=c*x+f*a,l=l*x+d*a,h=h*x+p*a,u=u*x+g*a}else{c=c*x+f*a,l=l*x+d*a,h=h*x+p*a,u=u*x+g*a;let v=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=v,l*=v,h*=v,u*=v}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+c*d-l*f,e[t+1]=c*p+h*f+l*u-a*d,e[t+2]=l*p+h*d+a*f-c*u,e[t+3]=h*p-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),f=c(n/2),d=c(i/2),p=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return R0.copy(this).projectOnVector(e),this.sub(R0)}reflect(e){return this.sub(R0.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},R0=new U,Jl=new Ze,je=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],g=i[0],m=i[3],x=i[6],v=i[1],_=i[4],M=i[7],A=i[2],S=i[5],L=i[8];return r[0]=o*g+a*v+c*A,r[3]=o*m+a*_+c*S,r[6]=o*x+a*M+c*L,r[1]=l*g+h*v+u*A,r[4]=l*m+h*_+u*S,r[7]=l*x+h*M+u*L,r[2]=f*g+d*v+p*A,r[5]=f*m+d*_+p*S,r[8]=f*x+d*M+p*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,p=t*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=u*g,e[1]=(i*l-h*n)*g,e[2]=(a*n-i*o)*g,e[3]=f*g,e[4]=(h*t-i*c)*g,e[5]=(i*r-a*t)*g,e[6]=d*g,e[7]=(n*c-l*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(C0.makeScale(e,t)),this}rotate(e){return this.premultiply(C0.makeRotation(-e)),this}translate(e,t){return this.premultiply(C0.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},C0=new je,$l=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jl=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function uf(){let s={enabled:!0,workingColorSpace:Nt,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ut&&(i.r=ei(i.r),i.g=ei(i.g),i.b=ei(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ut&&(i.r=Rs(i.r),i.g=Rs(i.g),i.b=Rs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===li?gr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Ds("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Ds("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Nt]:{primaries:e,whitePoint:n,transfer:gr,toXYZ:$l,fromXYZ:jl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gt},outputColorSpaceConfig:{drawingBufferColorSpace:gt}},[gt]:{primaries:e,whitePoint:n,transfer:ut,toXYZ:$l,fromXYZ:jl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gt}}}),s}var st=uf();function ei(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Rs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ps,Yo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ps===void 0&&(ps=Ps("canvas")),ps.width=e.width,ps.height=e.height;let i=ps.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ps}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ps("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ei(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ei(t[n]/255)*255):t[n]=ei(t[n]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},df=0,Us=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=pn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(I0(i[o].image)):r.push(I0(i[o]))}else r=I0(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function I0(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Yo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}var ff=0,P0=new U,Ct=class s extends Fn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=fn,i=fn,r=Ut,o=Rn,a=hn,c=Cn,l=s.DEFAULT_ANISOTROPY,h=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=pn(),this.name="",this.source=new Us(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(P0).x}get height(){return this.source.getSize(P0).y}get depth(){return this.source.getSize(P0).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Nn:e.x=e.x-Math.floor(e.x);break;case fn:e.x=e.x<0?0:1;break;case Cs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Nn:e.y=e.y-Math.floor(e.y);break;case fn:e.y=e.y<0?0:1;break;case Cs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ct.DEFAULT_IMAGE=null;Ct.DEFAULT_MAPPING=vc;Ct.DEFAULT_ANISOTROPY=1;var ct=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],g=c[2],m=c[6],x=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,M=(d+1)/2,A=(x+1)/2,S=(h+f)/4,L=(u+g)/4,N=(p+m)/4;return _>M&&_>A?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=S/n,r=L/n):M>A?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=S/i,r=N/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=L/r,i=N/r),this.set(n,i,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-g)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zo=class extends Fn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ut,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Ct(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Ut,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Us(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends Zo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},vr=class extends Ct{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ko=class extends Ct{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gt=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,bn):bn.fromBufferAttribute(r,o),bn.applyMatrix4(e.matrixWorld),this.expandByPoint(bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xo.copy(n.boundingBox)),xo.applyMatrix4(e.matrixWorld),this.union(xo)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bn),bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ir),go.subVectors(this.max,ir),ms.subVectors(e.a,ir),xs.subVectors(e.b,ir),gs.subVectors(e.c,ir),di.subVectors(xs,ms),fi.subVectors(gs,xs),Pi.subVectors(ms,gs);let t=[0,-di.z,di.y,0,-fi.z,fi.y,0,-Pi.z,Pi.y,di.z,0,-di.x,fi.z,0,-fi.x,Pi.z,0,-Pi.x,-di.y,di.x,0,-fi.y,fi.x,0,-Pi.y,Pi.x,0];return!L0(t,ms,xs,gs,go)||(t=[1,0,0,0,1,0,0,0,1],!L0(t,ms,xs,gs,go))?!1:(_o.crossVectors(di,fi),t=[_o.x,_o.y,_o.z],L0(t,ms,xs,gs,go))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zn=[new U,new U,new U,new U,new U,new U,new U,new U],bn=new U,xo=new Gt,ms=new U,xs=new U,gs=new U,di=new U,fi=new U,Pi=new U,ir=new U,go=new U,_o=new U,Li=new U;function L0(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Li.fromArray(s,r);let a=i.x*Math.abs(Li.x)+i.y*Math.abs(Li.y)+i.z*Math.abs(Li.z),c=e.dot(Li),l=t.dot(Li),h=n.dot(Li);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var pf=new Gt,sr=new U,D0=new U,Bt=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):pf.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sr.subVectors(e,this.center);let t=sr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(sr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(D0.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sr.copy(e.center).add(D0)),this.expandByPoint(sr.copy(e.center).sub(D0))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Kn=new U,U0=new U,yo=new U,pi=new U,N0=new U,vo=new U,F0=new U,Gi=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Kn.copy(this.origin).addScaledVector(this.direction,t),Kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){U0.copy(e).add(t).multiplyScalar(.5),yo.copy(t).sub(e).normalize(),pi.copy(this.origin).sub(U0);let r=e.distanceTo(t)*.5,o=-this.direction.dot(yo),a=pi.dot(this.direction),c=-pi.dot(yo),l=pi.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*c-a,f=o*a-c,p=r*h,u>=0)if(f>=-p)if(f<=p){let g=1/h;u*=g,f*=g,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(U0).addScaledVector(yo,f),d}intersectSphere(e,t){Kn.subVectors(e.center,this.origin);let n=Kn.dot(this.direction),i=Kn.dot(Kn)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Kn)!==null}intersectTriangle(e,t,n,i,r){N0.subVectors(t,e),vo.subVectors(n,e),F0.crossVectors(N0,vo);let o=this.direction.dot(F0),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;pi.subVectors(this.origin,e);let c=a*this.direction.dot(vo.crossVectors(pi,vo));if(c<0)return null;let l=a*this.direction.dot(N0.cross(pi));if(l<0||c+l>o)return null;let h=-a*pi.dot(F0);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$e=class s{constructor(e,t,n,i,r,o,a,c,l,h,u,f,d,p,g,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,u,f,d,p,g,m)}set(e,t,n,i,r,o,a,c,l,h,u,f,d,p,g,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=i,x[1]=r,x[5]=o,x[9]=a,x[13]=c,x[2]=l,x[6]=h,x[10]=u,x[14]=f,x[3]=d,x[7]=p,x[11]=g,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/_s.setFromMatrixColumn(e,0).length(),r=1/_s.setFromMatrixColumn(e,1).length(),o=1/_s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,p=a*h,g=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+p*l,t[5]=f-g*l,t[9]=-a*c,t[2]=g-f*l,t[6]=p+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,p=l*h,g=l*u;t[0]=f+g*a,t[4]=p*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=g+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,p=l*h,g=l*u;t[0]=f-g*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=g-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,p=a*h,g=a*u;t[0]=c*h,t[4]=p*l-d,t[8]=f*l+g,t[1]=c*u,t[5]=g*l+f,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,p=a*c,g=a*l;t[0]=c*h,t[4]=g-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+p,t[10]=f-g*u}else if(e.order==="XZY"){let f=o*c,d=o*l,p=a*c,g=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+g,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=g*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mf,e,xf)}lookAt(e,t,n){let i=this.elements;return en.subVectors(e,t),en.lengthSq()===0&&(en.z=1),en.normalize(),mi.crossVectors(n,en),mi.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),mi.crossVectors(n,en)),mi.normalize(),Mo.crossVectors(en,mi),i[0]=mi.x,i[4]=Mo.x,i[8]=en.x,i[1]=mi.y,i[5]=Mo.y,i[9]=en.y,i[2]=mi.z,i[6]=Mo.z,i[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],g=n[6],m=n[10],x=n[14],v=n[3],_=n[7],M=n[11],A=n[15],S=i[0],L=i[4],N=i[8],w=i[12],b=i[1],F=i[5],Y=i[9],Q=i[13],J=i[2],se=i[6],ce=i[10],xe=i[14],ie=i[3],k=i[7],C=i[11],D=i[15];return r[0]=o*S+a*b+c*J+l*ie,r[4]=o*L+a*F+c*se+l*k,r[8]=o*N+a*Y+c*ce+l*C,r[12]=o*w+a*Q+c*xe+l*D,r[1]=h*S+u*b+f*J+d*ie,r[5]=h*L+u*F+f*se+d*k,r[9]=h*N+u*Y+f*ce+d*C,r[13]=h*w+u*Q+f*xe+d*D,r[2]=p*S+g*b+m*J+x*ie,r[6]=p*L+g*F+m*se+x*k,r[10]=p*N+g*Y+m*ce+x*C,r[14]=p*w+g*Q+m*xe+x*D,r[3]=v*S+_*b+M*J+A*ie,r[7]=v*L+_*F+M*se+A*k,r[11]=v*N+_*Y+M*ce+A*C,r[15]=v*w+_*Q+M*xe+A*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],g=e[7],m=e[11],x=e[15];return p*(+r*c*u-i*l*u-r*a*f+n*l*f+i*a*d-n*c*d)+g*(+t*c*d-t*l*f+r*o*f-i*o*d+i*l*h-r*c*h)+m*(+t*l*u-t*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+x*(-i*a*h-t*c*u+t*a*f+i*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],g=e[13],m=e[14],x=e[15],v=u*m*l-g*f*l+g*c*d-a*m*d-u*c*x+a*f*x,_=p*f*l-h*m*l-p*c*d+o*m*d+h*c*x-o*f*x,M=h*g*l-p*u*l+p*a*d-o*g*d-h*a*x+o*u*x,A=p*u*c-h*g*c-p*a*f+o*g*f+h*a*m-o*u*m,S=t*v+n*_+i*M+r*A;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/S;return e[0]=v*L,e[1]=(g*f*r-u*m*r-g*i*d+n*m*d+u*i*x-n*f*x)*L,e[2]=(a*m*r-g*c*r+g*i*l-n*m*l-a*i*x+n*c*x)*L,e[3]=(u*c*r-a*f*r-u*i*l+n*f*l+a*i*d-n*c*d)*L,e[4]=_*L,e[5]=(h*m*r-p*f*r+p*i*d-t*m*d-h*i*x+t*f*x)*L,e[6]=(p*c*r-o*m*r-p*i*l+t*m*l+o*i*x-t*c*x)*L,e[7]=(o*f*r-h*c*r+h*i*l-t*f*l-o*i*d+t*c*d)*L,e[8]=M*L,e[9]=(p*u*r-h*g*r-p*n*d+t*g*d+h*n*x-t*u*x)*L,e[10]=(o*g*r-p*a*r+p*n*l-t*g*l-o*n*x+t*a*x)*L,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*d-t*a*d)*L,e[12]=A*L,e[13]=(h*g*i-p*u*i+p*n*f-t*g*f-h*n*m+t*u*m)*L,e[14]=(p*a*i-o*g*i-p*n*c+t*g*c+o*n*m-t*a*m)*L,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*f+t*a*f)*L,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,p=r*u,g=o*h,m=o*u,x=a*u,v=c*l,_=c*h,M=c*u,A=n.x,S=n.y,L=n.z;return i[0]=(1-(g+x))*A,i[1]=(d+M)*A,i[2]=(p-_)*A,i[3]=0,i[4]=(d-M)*S,i[5]=(1-(f+x))*S,i[6]=(m+v)*S,i[7]=0,i[8]=(p+_)*L,i[9]=(m-v)*L,i[10]=(1-(f+g))*L,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=_s.set(i[0],i[1],i[2]).length(),o=_s.set(i[4],i[5],i[6]).length(),a=_s.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Sn.copy(this);let l=1/r,h=1/o,u=1/a;return Sn.elements[0]*=l,Sn.elements[1]*=l,Sn.elements[2]*=l,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=u,Sn.elements[9]*=u,Sn.elements[10]*=u,t.setFromRotationMatrix(Sn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=En,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),p,g;if(c)p=r/(o-r),g=o*r/(o-r);else if(a===En)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===_r)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=En,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),p,g;if(c)p=1/(o-r),g=o/(o-r);else if(a===En)p=-2/(o-r),g=-(o+r)/(o-r);else if(a===_r)p=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},_s=new U,Sn=new $e,mf=new U(0,0,0),xf=new U(1,1,1),mi=new U,Mo=new U,en=new U,Ql=new $e,eh=new Ze,Wt=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ql.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ql,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return eh.setFromEuler(this),this.setFromQuaternion(eh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wt.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},gf=0,th=new U,ys=new Ze,Jn=new $e,bo=new U,rr=new U,_f=new U,yf=new Ze,nh=new U(1,0,0),ih=new U(0,1,0),sh=new U(0,0,1),rh={type:"added"},vf={type:"removed"},vs={type:"childadded",child:null},O0={type:"childremoved",child:null},mt=class s extends Fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=pn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new U,t=new Wt,n=new Ze,i=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new $e},normalMatrix:{value:new je}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.multiply(ys),this}rotateOnWorldAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.premultiply(ys),this}rotateX(e){return this.rotateOnAxis(nh,e)}rotateY(e){return this.rotateOnAxis(ih,e)}rotateZ(e){return this.rotateOnAxis(sh,e)}translateOnAxis(e,t){return th.copy(e).applyQuaternion(this.quaternion),this.position.add(th.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nh,e)}translateY(e){return this.translateOnAxis(ih,e)}translateZ(e){return this.translateOnAxis(sh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?bo.copy(e):bo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(rr,bo,this.up):Jn.lookAt(bo,rr,this.up),this.quaternion.setFromRotationMatrix(Jn),i&&(Jn.extractRotation(i.matrixWorld),ys.setFromRotationMatrix(Jn),this.quaternion.premultiply(ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rh),vs.child=e,this.dispatchEvent(vs),vs.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vf),O0.child=e,this.dispatchEvent(O0),O0.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rh),vs.child=e,this.dispatchEvent(vs),vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,e,_f),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,yf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};mt.DEFAULT_UP=new U(0,1,0);mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tn=new U,$n=new U,B0=new U,jn=new U,Ms=new U,bs=new U,oh=new U,z0=new U,V0=new U,k0=new U,H0=new ct,G0=new ct,W0=new ct,_i=class s{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Tn.subVectors(e,t),i.cross(Tn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Tn.subVectors(i,t),$n.subVectors(n,t),B0.subVectors(e,t);let o=Tn.dot(Tn),a=Tn.dot($n),c=Tn.dot(B0),l=$n.dot($n),h=$n.dot(B0),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,p=(o*h-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,jn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,jn.x),c.addScaledVector(o,jn.y),c.addScaledVector(a,jn.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return H0.setScalar(0),G0.setScalar(0),W0.setScalar(0),H0.fromBufferAttribute(e,t),G0.fromBufferAttribute(e,n),W0.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(H0,r.x),o.addScaledVector(G0,r.y),o.addScaledVector(W0,r.z),o}static isFrontFacing(e,t,n,i){return Tn.subVectors(n,t),$n.subVectors(e,t),Tn.cross($n).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Tn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Tn.cross($n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Ms.subVectors(i,n),bs.subVectors(r,n),z0.subVectors(e,n);let c=Ms.dot(z0),l=bs.dot(z0);if(c<=0&&l<=0)return t.copy(n);V0.subVectors(e,i);let h=Ms.dot(V0),u=bs.dot(V0);if(h>=0&&u<=h)return t.copy(i);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Ms,o);k0.subVectors(e,r);let d=Ms.dot(k0),p=bs.dot(k0);if(p>=0&&d<=p)return t.copy(r);let g=d*l-c*p;if(g<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(bs,a);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return oh.subVectors(r,i),a=(u-h)/(u-h+(d-p)),t.copy(i).addScaledVector(oh,a);let x=1/(m+g+f);return o=g*x,a=f*x,t.copy(n).addScaledVector(Ms,o).addScaledVector(bs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Eu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},So={h:0,s:0,l:0};function X0(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=st.workingColorSpace){if(e=Dc(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=X0(o,r,e+1/3),this.g=X0(o,r,e),this.b=X0(o,r,e-1/3)}return st.colorSpaceToWorking(this,i),this}setStyle(e,t=gt){function n(r){r!==void 0&&parseFloat(r)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){let n=Eu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ei(e.r),this.g=ei(e.g),this.b=ei(e.b),this}copyLinearToSRGB(e){return this.r=Rs(e.r),this.g=Rs(e.g),this.b=Rs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return st.workingToColorSpace(Ot.copy(this),e),Math.round(Qe(Ot.r*255,0,255))*65536+Math.round(Qe(Ot.g*255,0,255))*256+Math.round(Qe(Ot.b*255,0,255))}getHexString(e=gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Ot.copy(this),t);let n=Ot.r,i=Ot.g,r=Ot.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=gt){st.workingToColorSpace(Ot.copy(this),e);let t=Ot.r,n=Ot.g,i=Ot.b;return e!==gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(xi),this.setHSL(xi.h+e,xi.s+t,xi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xi),e.getHSL(So);let n=fr(xi.h,So.h,t),i=fr(xi.s,So.s,t),r=fr(xi.l,So.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ot=new Fe;Fe.NAMES=Eu;var Mf=0,Kt=class extends Fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=pn(),this.name="",this.type="Material",this.blending=Bi,this.side=An,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wo,this.blendDst=Xo,this.blendEquation=yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ni,this.stencilZFail=Ni,this.stencilZPass=Ni,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bi&&(n.blending=this.blending),this.side!==An&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wo&&(n.blendSrc=this.blendSrc),this.blendDst!==Xo&&(n.blendDst=this.blendDst),this.blendEquation!==yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ni&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ni&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ni&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},nn=class extends Kt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wt,this.combine=yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var At=new U,To=new Me,bf=0,Tt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=qo,this.updateRanges=[],this.gpuType=_n,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)To.fromBufferAttribute(this,t),To.applyMatrix3(e),this.setXY(t,To.x,To.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=wn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=wn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=wn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=wn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=wn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),i=ht(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),i=ht(i,this.array),r=ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==qo&&(e.usage=this.usage),e}};var Wi=class extends Tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var br=class extends Tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Xe=class extends Tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Sf=0,dn=new $e,q0=new mt,Ss=new U,tn=new Gt,or=new Gt,Lt=new U,ot=class s extends Fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=pn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Lc(e)?br:Wi)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return dn.makeRotationFromQuaternion(e),this.applyMatrix4(dn),this}rotateX(e){return dn.makeRotationX(e),this.applyMatrix4(dn),this}rotateY(e){return dn.makeRotationY(e),this.applyMatrix4(dn),this}rotateZ(e){return dn.makeRotationZ(e),this.applyMatrix4(dn),this}translate(e,t,n){return dn.makeTranslation(e,t,n),this.applyMatrix4(dn),this}scale(e,t,n){return dn.makeScale(e,t,n),this.applyMatrix4(dn),this}lookAt(e){return q0.lookAt(e),q0.updateMatrix(),this.applyMatrix4(q0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xe(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Lt.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Lt),Lt.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Lt)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];or.setFromBufferAttribute(a),this.morphTargetsRelative?(Lt.addVectors(tn.min,or.min),tn.expandByPoint(Lt),Lt.addVectors(tn.max,or.max),tn.expandByPoint(Lt)):(tn.expandByPoint(or.min),tn.expandByPoint(or.max))}tn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Lt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Lt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Lt.fromBufferAttribute(a,l),c&&(Ss.fromBufferAttribute(e,l),Lt.add(Ss)),i=Math.max(i,n.distanceToSquared(Lt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let N=0;N<n.count;N++)a[N]=new U,c[N]=new U;let l=new U,h=new U,u=new U,f=new Me,d=new Me,p=new Me,g=new U,m=new U;function x(N,w,b){l.fromBufferAttribute(n,N),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,N),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,b),h.sub(l),u.sub(l),d.sub(f),p.sub(f);let F=1/(d.x*p.y-p.x*d.y);isFinite(F)&&(g.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(F),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(F),a[N].add(g),a[w].add(g),a[b].add(g),c[N].add(m),c[w].add(m),c[b].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let N=0,w=v.length;N<w;++N){let b=v[N],F=b.start,Y=b.count;for(let Q=F,J=F+Y;Q<J;Q+=3)x(e.getX(Q+0),e.getX(Q+1),e.getX(Q+2))}let _=new U,M=new U,A=new U,S=new U;function L(N){A.fromBufferAttribute(i,N),S.copy(A);let w=a[N];_.copy(w),_.sub(A.multiplyScalar(A.dot(w))).normalize(),M.crossVectors(S,w);let F=M.dot(c[N])<0?-1:1;o.setXYZW(N,_.x,_.y,_.z,F)}for(let N=0,w=v.length;N<w;++N){let b=v[N],F=b.start,Y=b.count;for(let Q=F,J=F+Y;Q<J;Q+=3)L(e.getX(Q+0)),L(e.getX(Q+1)),L(e.getX(Q+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new U,r=new U,o=new U,a=new U,c=new U,l=new U,h=new U,u=new U;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),g=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Lt.fromBufferAttribute(e,t),Lt.normalize(),e.setXYZ(t,Lt.x,Lt.y,Lt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,p=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?d=c[g]*a.data.stride+a.offset:d=c[g]*h;for(let x=0;x<h;x++)f[p++]=l[d++]}return new Tt(f,h,u)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ah=new $e,Di=new Gi,wo=new Bt,ch=new U,Eo=new U,Ao=new U,Ro=new U,Y0=new U,Co=new U,lh=new U,Io=new U,ke=class extends mt{constructor(e=new ot,t=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Co.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Y0.fromBufferAttribute(u,e),o?Co.addScaledVector(Y0,h):Co.addScaledVector(Y0.sub(t),h))}t.add(Co)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(r),Di.copy(e.ray).recast(e.near),!(wo.containsPoint(Di.origin)===!1&&(Di.intersectSphere(wo,ch)===null||Di.origin.distanceToSquared(ch)>(e.far-e.near)**2))&&(ah.copy(r).invert(),Di.copy(e.ray).applyMatrix4(ah),!(n.boundingBox!==null&&Di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Di)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=f.length;p<g;p++){let m=f[p],x=o[m.materialIndex],v=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,A=_;M<A;M+=3){let S=a.getX(M),L=a.getX(M+1),N=a.getX(M+2);i=Po(this,x,e,n,l,h,u,S,L,N),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let m=p,x=g;m<x;m+=3){let v=a.getX(m),_=a.getX(m+1),M=a.getX(m+2);i=Po(this,o,e,n,l,h,u,v,_,M),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,g=f.length;p<g;p++){let m=f[p],x=o[m.materialIndex],v=Math.max(m.start,d.start),_=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,A=_;M<A;M+=3){let S=M,L=M+1,N=M+2;i=Po(this,x,e,n,l,h,u,S,L,N),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let m=p,x=g;m<x;m+=3){let v=m,_=m+1,M=m+2;i=Po(this,o,e,n,l,h,u,v,_,M),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Tf(s,e,t,n,i,r,o,a){let c;if(e.side===qt?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===An,a),c===null)return null;Io.copy(a),Io.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Io);return l<t.near||l>t.far?null:{distance:l,point:Io.clone(),object:s}}function Po(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Eo),s.getVertexPosition(c,Ao),s.getVertexPosition(l,Ro);let h=Tf(s,e,t,n,Eo,Ao,Ro,lh);if(h){let u=new U;_i.getBarycoord(lh,Eo,Ao,Ro,u),i&&(h.uv=_i.getInterpolatedAttribute(i,a,c,l,u,new Me)),r&&(h.uv1=_i.getInterpolatedAttribute(r,a,c,l,u,new Me)),o&&(h.normal=_i.getInterpolatedAttribute(o,a,c,l,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new U,materialIndex:0};_i.getNormal(Eo,Ao,Ro,f.normal),h.face=f,h.barycoord=u}return h}var vi=class s extends ot{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(u,2));function p(g,m,x,v,_,M,A,S,L,N,w){let b=M/L,F=A/N,Y=M/2,Q=A/2,J=S/2,se=L+1,ce=N+1,xe=0,ie=0,k=new U;for(let C=0;C<ce;C++){let D=C*F-Q;for(let z=0;z<se;z++){let P=z*b-Y;k[g]=P*v,k[m]=D*_,k[x]=J,l.push(k.x,k.y,k.z),k[g]=0,k[m]=0,k[x]=S>0?1:-1,h.push(k.x,k.y,k.z),u.push(z/L),u.push(1-C/N),xe+=1}}for(let C=0;C<N;C++)for(let D=0;D<L;D++){let z=f+D+se*C,P=f+D+se*(C+1),G=f+(D+1)+se*(C+1),V=f+(D+1)+se*C;c.push(z,P,V),c.push(P,G,V),ie+=6}a.addGroup(d,ie,w),d+=ie,f+=xe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function rs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Vt(s){let e={};for(let t=0;t<s.length;t++){let n=rs(s[t]);for(let i in n)e[i]=n[i]}return e}function wf(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Uc(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Au={clone:rs,merge:Vt},Ef=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Af=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends Kt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ef,this.fragmentShader=Af,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rs(e.uniforms),this.uniformsGroups=wf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Sr=class extends mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=En,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gi=new U,hh=new Me,uh=new Me,Rt=class extends Sr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(dr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hi*2*Math.atan(Math.tan(dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gi.x,gi.y).multiplyScalar(-e/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gi.x,gi.y).multiplyScalar(-e/gi.z)}getViewSize(e,t){return this.getViewBounds(e,hh,uh),t.subVectors(uh,hh)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(dr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ts=-90,ws=1,Jo=class extends mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Rt(Ts,ws,e,t);i.layers=this.layers,this.add(i);let r=new Rt(Ts,ws,e,t);r.layers=this.layers,this.add(r);let o=new Rt(Ts,ws,e,t);o.layers=this.layers,this.add(o);let a=new Rt(Ts,ws,e,t);a.layers=this.layers,this.add(a);let c=new Rt(Ts,ws,e,t);c.layers=this.layers,this.add(c);let l=new Rt(Ts,ws,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===En)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===_r)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Tr=class extends Ct{constructor(e=[],t=ts,n,i,r,o,a,c,l,h){super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$o=class extends On{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Tr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new vi(5,5,5),r=new mn({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qt,blending:Gn});r.uniforms.tEquirect.value=t;let o=new ke(i,r),a=t.minFilter;return t.minFilter===Rn&&(t.minFilter=Ut),new Jo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},lt=class extends mt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rf={type:"move"},Ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),x=this._getHandJoint(l,g);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Rf)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var wr=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Fe(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Er=class extends mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wt,this.environmentIntensity=1,this.environmentRotation=new Wt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=qo,this.updateRanges=[],this.version=0,this.uuid=pn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ht=new U,Os=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=wn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=wn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=wn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=wn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=wn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),i=ht(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),i=ht(i,this.array),r=ht(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){yr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){yr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var dh=new U,fh=new ct,ph=new ct,Cf=new U,mh=new $e,Lo=new U,Z0=new Bt,xh=new $e,K0=new Gi,Xi=class extends ke{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=sc,this.bindMatrix=new $e,this.bindMatrixInverse=new $e,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Lo),this.boundingBox.expandByPoint(Lo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Bt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Lo),this.boundingSphere.expandByPoint(Lo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Z0.copy(this.boundingSphere),Z0.applyMatrix4(i),e.ray.intersectsSphere(Z0)!==!1&&(xh.copy(i).invert(),K0.copy(e.ray).applyMatrix4(xh),!(this.boundingBox!==null&&K0.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,K0)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ct,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===sc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===lu?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ve("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;fh.fromBufferAttribute(i.attributes.skinIndex,e),ph.fromBufferAttribute(i.attributes.skinWeight,e),dh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=ph.getComponent(r);if(o!==0){let a=fh.getComponent(r);mh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Cf.copy(dh).applyMatrix4(mh),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},ti=class extends mt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Bs=class extends Ct{constructor(e=null,t=1,n=1,i,r,o,a,c,l=Dt,h=Dt,u,f){super(null,o,a,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gh=new $e,If=new $e,qi=class s{constructor(e=[],t=[]){this.uuid=pn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ve("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new $e)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new $e;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:If;gh.multiplyMatrices(a,t[r]),gh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Bs(t,e,e,hn,_n);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(Ve("Skeleton: No bone found with UUID:",r),o=new ti),this.bones.push(o),this.boneInverses.push(new $e().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Mi=class extends Tt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Es=new $e,_h=new $e,Do=[],yh=new Gt,Pf=new $e,ar=new ke,cr=new Bt,sn=class extends ke{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Mi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Pf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Es),yh.copy(e.boundingBox).applyMatrix4(Es),this.boundingBox.union(yh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Es),cr.copy(e.boundingSphere).applyMatrix4(Es),this.boundingSphere.union(cr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(ar.geometry=this.geometry,ar.material=this.material,ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cr.copy(this.boundingSphere),cr.applyMatrix4(n),e.ray.intersectsSphere(cr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Es),_h.multiplyMatrices(n,Es),ar.matrixWorld=_h,ar.raycast(e,Do);for(let o=0,a=Do.length;o<a;o++){let c=Do[o];c.instanceId=r,c.object=this,t.push(c)}Do.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Mi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bs(new Float32Array(i*this.count),i,this.count,Ia,_n));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},J0=new U,Lf=new U,Df=new je,Ln=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=J0.subVectors(n,t).cross(Lf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(J0),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Df.getNormalMatrix(e),i=this.coplanarPoint(J0).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ui=new Bt,Uf=new Me(.5,.5),Uo=new U,zs=class{constructor(e=new Ln,t=new Ln,n=new Ln,i=new Ln,r=new Ln,o=new Ln){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=En,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],g=r[9],m=r[10],x=r[11],v=r[12],_=r[13],M=r[14],A=r[15];if(i[0].setComponents(l-o,d-h,x-p,A-v).normalize(),i[1].setComponents(l+o,d+h,x+p,A+v).normalize(),i[2].setComponents(l+a,d+u,x+g,A+_).normalize(),i[3].setComponents(l-a,d-u,x-g,A-_).normalize(),n)i[4].setComponents(c,f,m,M).normalize(),i[5].setComponents(l-c,d-f,x-m,A-M).normalize();else if(i[4].setComponents(l-c,d-f,x-m,A-M).normalize(),t===En)i[5].setComponents(l+c,d+f,x+m,A+M).normalize();else if(t===_r)i[5].setComponents(c,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(e){Ui.center.set(0,0,0);let t=Uf.distanceTo(e.center);return Ui.radius=.7071067811865476+t,Ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Uo.x=i.normal.x>0?e.max.x:e.min.x,Uo.y=i.normal.y>0?e.max.y:e.min.y,Uo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Uo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Vs=class extends Kt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},jo=new U,Qo=new U,vh=new $e,lr=new Gi,No=new Bt,$0=new U,Mh=new U,Yi=class extends mt{constructor(e=new ot,t=new Vs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)jo.fromBufferAttribute(t,i-1),Qo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=jo.distanceTo(Qo);e.setAttribute("lineDistance",new Xe(n,1))}else Ve("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(i),No.radius+=r,e.ray.intersectsSphere(No)===!1)return;vh.copy(i).invert(),lr.copy(e.ray).applyMatrix4(vh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=d,m=p-1;g<m;g+=l){let x=h.getX(g),v=h.getX(g+1),_=Fo(this,e,lr,c,x,v,g);_&&t.push(_)}if(this.isLineLoop){let g=h.getX(p-1),m=h.getX(d),x=Fo(this,e,lr,c,g,m,p-1);x&&t.push(x)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let g=d,m=p-1;g<m;g+=l){let x=Fo(this,e,lr,c,g,g+1,g);x&&t.push(x)}if(this.isLineLoop){let g=Fo(this,e,lr,c,p-1,d,p-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Fo(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(jo.fromBufferAttribute(a,i),Qo.fromBufferAttribute(a,r),t.distanceSqToSegment(jo,Qo,$0,Mh)>n)return;$0.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo($0);if(!(l<e.near||l>e.far))return{distance:l,point:Mh.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var bh=new U,Sh=new U,Ar=class extends Yi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)bh.fromBufferAttribute(t,i),Sh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+bh.distanceTo(Sh);e.setAttribute("lineDistance",new Xe(n,1))}else Ve("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Rr=class extends Yi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},bi=class extends Kt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Th=new $e,oc=new Gi,Oo=new Bt,Bo=new U,Zi=class extends mt{constructor(e=new ot,t=new bi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(i),Oo.radius+=r,e.ray.intersectsSphere(Oo)===!1)return;Th.copy(i).invert(),oc.copy(e.ray).applyMatrix4(Th);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,g=d;p<g;p++){let m=l.getX(p);Bo.fromBufferAttribute(u,m),wh(Bo,m,c,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,g=d;p<g;p++)Bo.fromBufferAttribute(u,p),wh(Bo,p,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function wh(s,e,t,n,i,r,o){let a=oc.distanceSqToPoint(s);if(a<t){let c=new U;oc.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var rn=class extends Ct{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Cr=class extends Ct{constructor(e,t,n=Si,i,r,o,a=Dt,c=Dt,l,h=Is,u=1){if(h!==Is&&h!==Zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Us(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ir=class extends Ct{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ki=class s extends ot{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new U,h=new Me;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Xe(o,3)),this.setAttribute("normal",new Xe(a,3)),this.setAttribute("uv",new Xe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Bn=class s extends ot{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,g=[],m=n/2,x=0;v(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(f,3)),this.setAttribute("uv",new Xe(d,2));function v(){let M=new U,A=new U,S=0,L=(t-e)/n;for(let N=0;N<=r;N++){let w=[],b=N/r,F=b*(t-e)+e;for(let Y=0;Y<=i;Y++){let Q=Y/i,J=Q*c+a,se=Math.sin(J),ce=Math.cos(J);A.x=F*se,A.y=-b*n+m,A.z=F*ce,u.push(A.x,A.y,A.z),M.set(se,L,ce).normalize(),f.push(M.x,M.y,M.z),d.push(Q,1-b),w.push(p++)}g.push(w)}for(let N=0;N<i;N++)for(let w=0;w<r;w++){let b=g[w][N],F=g[w+1][N],Y=g[w+1][N+1],Q=g[w][N+1];(e>0||w!==0)&&(h.push(b,F,Q),S+=3),(t>0||w!==r-1)&&(h.push(F,Y,Q),S+=3)}l.addGroup(x,S,0),x+=S}function _(M){let A=p,S=new Me,L=new U,N=0,w=M===!0?e:t,b=M===!0?1:-1;for(let Y=1;Y<=i;Y++)u.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),p++;let F=p;for(let Y=0;Y<=i;Y++){let J=Y/i*c+a,se=Math.cos(J),ce=Math.sin(J);L.x=w*ce,L.y=m*b,L.z=w*se,u.push(L.x,L.y,L.z),f.push(0,b,0),S.x=se*.5+.5,S.y=ce*.5*b+.5,d.push(S.x,S.y),p++}for(let Y=0;Y<i;Y++){let Q=A+Y,J=F+Y;M===!0?h.push(J,J+1,Q):h.push(J+1,J,Q),N+=3}l.addGroup(x,N,M===!0?1:2),x+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ea=class s extends ot{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new Xe(r,3)),this.setAttribute("normal",new Xe(r.slice(),3)),this.setAttribute("uv",new Xe(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let _=new U,M=new U,A=new U;for(let S=0;S<t.length;S+=3)d(t[S+0],_),d(t[S+1],M),d(t[S+2],A),c(_,M,A,v)}function c(v,_,M,A){let S=A+1,L=[];for(let N=0;N<=S;N++){L[N]=[];let w=v.clone().lerp(M,N/S),b=_.clone().lerp(M,N/S),F=S-N;for(let Y=0;Y<=F;Y++)Y===0&&N===S?L[N][Y]=w:L[N][Y]=w.clone().lerp(b,Y/F)}for(let N=0;N<S;N++)for(let w=0;w<2*(S-N)-1;w++){let b=Math.floor(w/2);w%2===0?(f(L[N][b+1]),f(L[N+1][b]),f(L[N][b])):(f(L[N][b+1]),f(L[N+1][b+1]),f(L[N+1][b]))}}function l(v){let _=new U;for(let M=0;M<r.length;M+=3)_.x=r[M+0],_.y=r[M+1],_.z=r[M+2],_.normalize().multiplyScalar(v),r[M+0]=_.x,r[M+1]=_.y,r[M+2]=_.z}function h(){let v=new U;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let M=m(v)/2/Math.PI+.5,A=x(v)/Math.PI+.5;o.push(M,1-A)}p(),u()}function u(){for(let v=0;v<o.length;v+=6){let _=o[v+0],M=o[v+2],A=o[v+4],S=Math.max(_,M,A),L=Math.min(_,M,A);S>.9&&L<.1&&(_<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),A<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,_){let M=v*3;_.x=e[M+0],_.y=e[M+1],_.z=e[M+2]}function p(){let v=new U,_=new U,M=new U,A=new U,S=new Me,L=new Me,N=new Me;for(let w=0,b=0;w<r.length;w+=9,b+=6){v.set(r[w+0],r[w+1],r[w+2]),_.set(r[w+3],r[w+4],r[w+5]),M.set(r[w+6],r[w+7],r[w+8]),S.set(o[b+0],o[b+1]),L.set(o[b+2],o[b+3]),N.set(o[b+4],o[b+5]),A.copy(v).add(_).add(M).divideScalar(3);let F=m(A);g(S,b+0,v,F),g(L,b+2,_,F),g(N,b+4,M,F)}}function g(v,_,M,A){A<0&&v.x===1&&(o[_]=v.x-1),M.x===0&&M.z===0&&(o[_]=A/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function x(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var on=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ve("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new Me:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,i=[],r=[],o=[],a=new U,c=new $e;for(let d=0;d<=e;d++){let p=d/e;i[d]=this.getTangentAt(p,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Qe(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(Qe(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(i[p],d*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ks=class extends on{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Me){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ta=class extends ks{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Nc(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var zo=new U,j0=new Nc,Q0=new Nc,ec=new Nc,Hs=class extends on{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new U){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(zo.subVectors(i[0],i[1]).add(i[0]),l=zo);let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(zo.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=zo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),j0.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,g,m),Q0.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,g,m),ec.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,g,m)}else this.curveType==="catmullrom"&&(j0.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Q0.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),ec.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(j0.calc(c),Q0.calc(c),ec.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new U().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Eh(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function Nf(s,e){let t=1-s;return t*t*e}function Ff(s,e){return 2*(1-s)*s*e}function Of(s,e){return s*s*e}function pr(s,e,t,n){return Nf(s,e)+Ff(s,t)+Of(s,n)}function Bf(s,e){let t=1-s;return t*t*t*e}function zf(s,e){let t=1-s;return 3*t*t*s*e}function Vf(s,e){return 3*(1-s)*s*s*e}function kf(s,e){return s*s*s*e}function mr(s,e,t,n,i){return Bf(s,e)+zf(s,t)+Vf(s,n)+kf(s,i)}var Pr=class extends on{constructor(e=new Me,t=new Me,n=new Me,i=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Me){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(mr(e,i.x,r.x,o.x,a.x),mr(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},na=class extends on{constructor(e=new U,t=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new U){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(mr(e,i.x,r.x,o.x,a.x),mr(e,i.y,r.y,o.y,a.y),mr(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Lr=class extends on{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ia=class extends on{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dr=class extends on{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(pr(e,i.x,r.x,o.x),pr(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ur=class extends on{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(pr(e,i.x,r.x,o.x),pr(e,i.y,r.y,o.y),pr(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nr=class extends on{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Eh(a,c.x,l.x,h.x,u.x),Eh(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Me().fromArray(i))}return this}},sa=Object.freeze({__proto__:null,ArcCurve:ta,CatmullRomCurve3:Hs,CubicBezierCurve:Pr,CubicBezierCurve3:na,EllipseCurve:ks,LineCurve:Lr,LineCurve3:ia,QuadraticBezierCurve:Dr,QuadraticBezierCurve3:Ur,SplineCurve:Nr}),ra=class extends on{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new sa[i.type]().fromJSON(i))}return this}},Ji=class extends ra{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Lr(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Dr(this.currentPoint.clone(),new Me(e,t),new Me(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new Pr(this.currentPoint.clone(),new Me(e,t),new Me(n,i),new Me(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Nr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){let l=new ks(e,t,n,i,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Xt=class extends Ji{constructor(e){super(e),this.uuid=pn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ji().fromJSON(i))}return this}};function Hf(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Ru(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Yf(s,e,r,t)),s.length>80*t){a=s[0],c=s[1];let h=a,u=c;for(let f=t;f<i;f+=t){let d=s[f],p=s[f+1];d<a&&(a=d),p<c&&(c=p),d>h&&(h=d),p>u&&(u=p)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Fr(r,o,t,a,c,l,0),o}function Ru(s,e,t,n,i){let r;if(i===sp(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=Ah(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Ah(o/n|0,s[o],s[o+1],r);return r&&Gs(r,r.next)&&(Br(r),r=r.next),r}function $i(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Gs(t,t.next)||St(t.prev,t,t.next)===0)){if(Br(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Fr(s,e,t,n,i,r,o){if(!s)return;!o&&r&&jf(s,n,i,r);let a=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?Wf(s,n,i,r):Gf(s)){e.push(c.i,s.i,l.i),Br(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=Xf($i(s),e),Fr(s,e,t,n,i,r,2)):o===2&&qf(s,e,t,n,i,r):Fr($i(s),e,t,n,i,r,1);break}}}function Gf(s){let e=s.prev,t=s,n=s.next;if(St(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(i,r,o),u=Math.min(a,c,l),f=Math.max(i,r,o),d=Math.max(a,c,l),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&ur(i,a,r,c,o,l,p.x,p.y)&&St(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Wf(s,e,t,n){let i=s.prev,r=s,o=s.next;if(St(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,f=o.y,d=Math.min(a,c,l),p=Math.min(h,u,f),g=Math.max(a,c,l),m=Math.max(h,u,f),x=ac(d,p,e,t,n),v=ac(g,m,e,t,n),_=s.prevZ,M=s.nextZ;for(;_&&_.z>=x&&M&&M.z<=v;){if(_.x>=d&&_.x<=g&&_.y>=p&&_.y<=m&&_!==i&&_!==o&&ur(a,h,c,u,l,f,_.x,_.y)&&St(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=d&&M.x<=g&&M.y>=p&&M.y<=m&&M!==i&&M!==o&&ur(a,h,c,u,l,f,M.x,M.y)&&St(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=x;){if(_.x>=d&&_.x<=g&&_.y>=p&&_.y<=m&&_!==i&&_!==o&&ur(a,h,c,u,l,f,_.x,_.y)&&St(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=v;){if(M.x>=d&&M.x<=g&&M.y>=p&&M.y<=m&&M!==i&&M!==o&&ur(a,h,c,u,l,f,M.x,M.y)&&St(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Xf(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Gs(n,i)&&Iu(n,t,t.next,i)&&Or(n,i)&&Or(i,n)&&(e.push(n.i,t.i,i.i),Br(t),Br(t.next),t=s=i),t=t.next}while(t!==s);return $i(t)}function qf(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&tp(o,a)){let c=Pu(o,a);o=$i(o,o.next),c=$i(c,c.next),Fr(o,e,t,n,i,r,0),Fr(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Yf(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=Ru(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(ep(l))}i.sort(Zf);for(let r=0;r<i.length;r++)t=Kf(i[r],t);return t}function Zf(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Kf(s,e){let t=Jf(s,e);if(!t)return e;let n=Pu(t,s);return $i(n,n.next),$i(t,t.next)}function Jf(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(Gs(s,t))return t;do{if(Gs(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Cu(i<l?n:r,i,c,l,i<l?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);Or(t,s)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&$f(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function $f(s,e){return St(s.prev,s,e.prev)<0&&St(e.next,s,s.next)<0}function jf(s,e,t,n){let i=s;do i.z===0&&(i.z=ac(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Qf(i)}function Qf(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function ac(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function ep(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Cu(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function ur(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&Cu(s,e,t,n,i,r,o,a)}function tp(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!np(s,e)&&(Or(s,e)&&Or(e,s)&&ip(s,e)&&(St(s.prev,s,e.prev)||St(s,e.prev,e))||Gs(s,e)&&St(s.prev,s,s.next)>0&&St(e.prev,e,e.next)>0)}function St(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Gs(s,e){return s.x===e.x&&s.y===e.y}function Iu(s,e,t,n){let i=ko(St(s,e,t)),r=ko(St(s,e,n)),o=ko(St(t,n,s)),a=ko(St(t,n,e));return!!(i!==r&&o!==a||i===0&&Vo(s,t,e)||r===0&&Vo(s,n,e)||o===0&&Vo(t,s,n)||a===0&&Vo(t,e,n))}function Vo(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function ko(s){return s>0?1:s<0?-1:0}function np(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Iu(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Or(s,e){return St(s.prev,s,s.next)<0?St(s,e,s.next)>=0&&St(s,s.prev,e)>=0:St(s,e,s.prev)<0||St(s,s.next,e)<0}function ip(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Pu(s,e){let t=cc(s.i,s.x,s.y),n=cc(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ah(s,e,t,n){let i=cc(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Br(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function cc(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sp(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var lc=class{static triangulate(e,t,n=2){return Hf(e,t,n)}},Dn=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Rh(e),Ch(n,e);let o=e.length;t.forEach(Rh);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,Ch(n,t[c]);let a=lc.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Rh(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Ch(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var an=class s extends ot{constructor(e=new Xt([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Xe(i,3)),this.setAttribute("uv",new Xe(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:rp,_,M=!1,A,S,L,N;x&&(_=x.getSpacedPoints(h),M=!0,f=!1,A=x.computeFrenetFrames(h,!1),S=new U,L=new U,N=new U),f||(m=0,d=0,p=0,g=0);let w=a.extractPoints(l),b=w.shape,F=w.holes;if(!Dn.isClockWise(b)){b=b.reverse();for(let K=0,E=F.length;K<E;K++){let ae=F[K];Dn.isClockWise(ae)&&(F[K]=ae.reverse())}}function Q(K){let ae=10000000000000001e-36,O=K[0];for(let H=1;H<=K.length;H++){let X=H%K.length,Z=K[X],le=Z.x-O.x,ge=Z.y-O.y,R=le*le+ge*ge,y=Math.max(Math.abs(Z.x),Math.abs(Z.y),Math.abs(O.x),Math.abs(O.y)),W=ae*y*y;if(R<=W){K.splice(X,1),H--;continue}O=Z}}Q(b),F.forEach(Q);let J=F.length,se=b;for(let K=0;K<J;K++){let E=F[K];b=b.concat(E)}function ce(K,E,ae){return E||tt("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(E,ae)}let xe=b.length;function ie(K,E,ae){let O,H,X,Z=K.x-E.x,le=K.y-E.y,ge=ae.x-K.x,R=ae.y-K.y,y=Z*Z+le*le,W=Z*R-le*ge;if(Math.abs(W)>Number.EPSILON){let re=Math.sqrt(y),te=Math.sqrt(ge*ge+R*R),j=E.x-le/re,Te=E.y+Z/re,ve=ae.x-R/te,Pe=ae.y+ge/te,Re=((ve-j)*R-(Pe-Te)*ge)/(Z*R-le*ge);O=j+Z*Re-K.x,H=Te+le*Re-K.y;let _e=O*O+H*H;if(_e<=2)return new Me(O,H);X=Math.sqrt(_e/2)}else{let re=!1;Z>Number.EPSILON?ge>Number.EPSILON&&(re=!0):Z<-Number.EPSILON?ge<-Number.EPSILON&&(re=!0):Math.sign(le)===Math.sign(R)&&(re=!0),re?(O=-le,H=Z,X=Math.sqrt(y)):(O=Z,H=le,X=Math.sqrt(y/2))}return new Me(O/X,H/X)}let k=[];for(let K=0,E=se.length,ae=E-1,O=K+1;K<E;K++,ae++,O++)ae===E&&(ae=0),O===E&&(O=0),k[K]=ie(se[K],se[ae],se[O]);let C=[],D,z=k.concat();for(let K=0,E=J;K<E;K++){let ae=F[K];D=[];for(let O=0,H=ae.length,X=H-1,Z=O+1;O<H;O++,X++,Z++)X===H&&(X=0),Z===H&&(Z=0),D[O]=ie(ae[O],ae[X],ae[Z]);C.push(D),z=z.concat(D)}let P;if(m===0)P=Dn.triangulateShape(se,F);else{let K=[],E=[];for(let ae=0;ae<m;ae++){let O=ae/m,H=d*Math.cos(O*Math.PI/2),X=p*Math.sin(O*Math.PI/2)+g;for(let Z=0,le=se.length;Z<le;Z++){let ge=ce(se[Z],k[Z],X);de(ge.x,ge.y,-H),O===0&&K.push(ge)}for(let Z=0,le=J;Z<le;Z++){let ge=F[Z];D=C[Z];let R=[];for(let y=0,W=ge.length;y<W;y++){let re=ce(ge[y],D[y],X);de(re.x,re.y,-H),O===0&&R.push(re)}O===0&&E.push(R)}}P=Dn.triangulateShape(K,E)}let G=P.length,V=p+g;for(let K=0;K<xe;K++){let E=f?ce(b[K],z[K],V):b[K];M?(L.copy(A.normals[0]).multiplyScalar(E.x),S.copy(A.binormals[0]).multiplyScalar(E.y),N.copy(_[0]).add(L).add(S),de(N.x,N.y,N.z)):de(E.x,E.y,0)}for(let K=1;K<=h;K++)for(let E=0;E<xe;E++){let ae=f?ce(b[E],z[E],V):b[E];M?(L.copy(A.normals[K]).multiplyScalar(ae.x),S.copy(A.binormals[K]).multiplyScalar(ae.y),N.copy(_[K]).add(L).add(S),de(N.x,N.y,N.z)):de(ae.x,ae.y,u/h*K)}for(let K=m-1;K>=0;K--){let E=K/m,ae=d*Math.cos(E*Math.PI/2),O=p*Math.sin(E*Math.PI/2)+g;for(let H=0,X=se.length;H<X;H++){let Z=ce(se[H],k[H],O);de(Z.x,Z.y,u+ae)}for(let H=0,X=F.length;H<X;H++){let Z=F[H];D=C[H];for(let le=0,ge=Z.length;le<ge;le++){let R=ce(Z[le],D[le],O);M?de(R.x,R.y+_[h-1].y,_[h-1].x+ae):de(R.x,R.y,u+ae)}}}T(),B();function T(){let K=i.length/3;if(f){let E=0,ae=xe*E;for(let O=0;O<G;O++){let H=P[O];ue(H[2]+ae,H[1]+ae,H[0]+ae)}E=h+m*2,ae=xe*E;for(let O=0;O<G;O++){let H=P[O];ue(H[0]+ae,H[1]+ae,H[2]+ae)}}else{for(let E=0;E<G;E++){let ae=P[E];ue(ae[2],ae[1],ae[0])}for(let E=0;E<G;E++){let ae=P[E];ue(ae[0]+xe*h,ae[1]+xe*h,ae[2]+xe*h)}}n.addGroup(K,i.length/3-K,0)}function B(){let K=i.length/3,E=0;$(se,E),E+=se.length;for(let ae=0,O=F.length;ae<O;ae++){let H=F[ae];$(H,E),E+=H.length}n.addGroup(K,i.length/3-K,1)}function $(K,E){let ae=K.length;for(;--ae>=0;){let O=ae,H=ae-1;H<0&&(H=K.length-1);for(let X=0,Z=h+m*2;X<Z;X++){let le=xe*X,ge=xe*(X+1),R=E+O+le,y=E+H+le,W=E+H+ge,re=E+O+ge;fe(R,y,W,re)}}}function de(K,E,ae){c.push(K),c.push(E),c.push(ae)}function ue(K,E,ae){oe(K),oe(E),oe(ae);let O=i.length/3,H=v.generateTopUV(n,i,O-3,O-2,O-1);he(H[0]),he(H[1]),he(H[2])}function fe(K,E,ae,O){oe(K),oe(E),oe(O),oe(E),oe(ae),oe(O);let H=i.length/3,X=v.generateSideWallUV(n,i,H-6,H-3,H-2,H-1);he(X[0]),he(X[1]),he(X[3]),he(X[1]),he(X[2]),he(X[3])}function oe(K){i.push(c[K*3+0]),i.push(c[K*3+1]),i.push(c[K*3+2])}function he(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return op(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new sa[i.type]().fromJSON(i)),new s(n,e.options)}},rp={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new Me(r,o),new Me(a,c),new Me(l,h)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[i*3],d=e[i*3+1],p=e[i*3+2],g=e[r*3],m=e[r*3+1],x=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Me(o,1-c),new Me(l,1-u),new Me(f,1-p),new Me(g,1-x)]:[new Me(a,1-c),new Me(h,1-u),new Me(d,1-p),new Me(m,1-x)]}};function op(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ni=class s extends ea{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},zr=class s extends ot{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Qe(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new U,f=new Me,d=new U,p=new U,g=new U,m=0,x=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,x=e[v+1].y-e[v].y,d.x=x*1,d.y=-m,d.z=x*0,g.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(g.x,g.y,g.z);break;default:m=e[v+1].x-e[v].x,x=e[v+1].y-e[v].y,d.x=x*1,d.y=-m,d.z=x*0,p.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),c.push(d.x,d.y,d.z),g.copy(p)}for(let v=0;v<=t;v++){let _=n+v*h*i,M=Math.sin(_),A=Math.cos(_);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*M,u.y=e[S].y,u.z=e[S].x*A,o.push(u.x,u.y,u.z),f.x=v/t,f.y=S/(e.length-1),a.push(f.x,f.y);let L=c[3*S+0]*M,N=c[3*S+1],w=c[3*S+0]*A;l.push(L,N,w)}}for(let v=0;v<t;v++)for(let _=0;_<e.length-1;_++){let M=_+v*e.length,A=M,S=M+e.length,L=M+e.length+1,N=M+1;r.push(A,S,N),r.push(L,N,S)}this.setIndex(r),this.setAttribute("position",new Xe(o,3)),this.setAttribute("uv",new Xe(a,2)),this.setAttribute("normal",new Xe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var cn=class s extends ot{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,f=t/c,d=[],p=[],g=[],m=[];for(let x=0;x<h;x++){let v=x*f-o;for(let _=0;_<l;_++){let M=_*u-r;p.push(M,-v,0),g.push(0,0,1),m.push(_/a),m.push(1-x/c)}}for(let x=0;x<c;x++)for(let v=0;v<a;v++){let _=v+l*x,M=v+l*(x+1),A=v+1+l*(x+1),S=v+1+l*x;d.push(_,M,S),d.push(M,A,S)}this.setIndex(d),this.setAttribute("position",new Xe(p,3)),this.setAttribute("normal",new Xe(g,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var ln=class s extends ot{constructor(e=new Xt([new Me(0,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Xe(i,3)),this.setAttribute("normal",new Xe(r,3)),this.setAttribute("uv",new Xe(o,2));function l(h){let u=i.length/3,f=h.extractPoints(t),d=f.shape,p=f.holes;Dn.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,x=p.length;m<x;m++){let v=p[m];Dn.isClockWise(v)===!0&&(p[m]=v.reverse())}let g=Dn.triangulateShape(d,p);for(let m=0,x=p.length;m<x;m++){let v=p[m];d=d.concat(v)}for(let m=0,x=d.length;m<x;m++){let v=d[m];i.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,x=g.length;m<x;m++){let v=g[m],_=v[0]+u,M=v[1]+u,A=v[2]+u;n.push(_,M,A),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return ap(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let o=t[e.shapes[i]];n.push(o)}return new s(n,e.curveSegments)}};function ap(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var zn=class s extends ot{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new U,f=new U,d=[],p=[],g=[],m=[];for(let x=0;x<=n;x++){let v=[],_=x/n,M=0;x===0&&o===0?M=.5/t:x===n&&c===Math.PI&&(M=-.5/t);for(let A=0;A<=t;A++){let S=A/t;u.x=-e*Math.cos(i+S*r)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(i+S*r)*Math.sin(o+_*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),m.push(S+M,1-_),v.push(l++)}h.push(v)}for(let x=0;x<n;x++)for(let v=0;v<t;v++){let _=h[x][v+1],M=h[x][v],A=h[x+1][v],S=h[x+1][v+1];(x!==0||o>0)&&d.push(_,M,S),(x!==n-1||c<Math.PI)&&d.push(M,A,S)}this.setIndex(d),this.setAttribute("position",new Xe(p,3)),this.setAttribute("normal",new Xe(g,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Vr=class s extends ot{constructor(e=new Ur(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,c=new U,l=new Me,h=new U,u=[],f=[],d=[],p=[];g(),this.setIndex(p),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(f,3)),this.setAttribute("uv",new Xe(d,2));function g(){for(let _=0;_<t;_++)m(_);m(r===!1?t:0),v(),x()}function m(_){h=e.getPointAt(_/t,h);let M=o.normals[_],A=o.binormals[_];for(let S=0;S<=i;S++){let L=S/i*Math.PI*2,N=Math.sin(L),w=-Math.cos(L);c.x=w*M.x+N*A.x,c.y=w*M.y+N*A.y,c.z=w*M.z+N*A.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function x(){for(let _=1;_<=t;_++)for(let M=1;M<=i;M++){let A=(i+1)*(_-1)+(M-1),S=(i+1)*_+(M-1),L=(i+1)*_+M,N=(i+1)*(_-1)+M;p.push(A,S,N),p.push(S,L,N)}}function v(){for(let _=0;_<=t;_++)for(let M=0;M<=i;M++)l.x=_/t,l.y=M/i,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new sa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var vt=class extends Kt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rc,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Jt=class extends vt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var oa=class extends Kt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},aa=class extends Kt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ho(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function cp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function lp(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Ih(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function Lu(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var ii=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ca=class extends ii{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fi,endingEnd:Fi}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Oi:r=e,a=2*t-n;break;case xr:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Oi:o=e,c=2*n-t;break;case xr:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),g=p*p,m=g*p,x=-f*m+2*f*g-f*p,v=(1+f)*m+(-1.5-2*f)*g+(-.5+f)*p+1,_=(-1-d)*m+(1.5+d)*g+.5*p,M=d*m-d*g;for(let A=0;A!==a;++A)r[A]=x*o[h+A]+v*o[l+A]+_*o[c+A]+M*o[u+A];return r}},kr=class extends ii{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},la=class extends ii{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},$t=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ho(t,this.TimeBufferType),this.values=Ho(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ho(e.times,Array),values:Ho(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new la(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new kr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ca(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Vi:t=this.InterpolantFactoryMethodDiscrete;break;case ki:t=this.InterpolantFactoryMethodLinear;break;case Go:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ve("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vi;case this.InterpolantFactoryMethodLinear:return ki;case this.InterpolantFactoryMethodSmooth:return Go}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){tt("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){tt("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&cp(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){tt("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Go,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let g=t[u+p];if(g!==t[f+p]||g!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};$t.prototype.ValueTypeName="";$t.prototype.TimeBufferType=Float32Array;$t.prototype.ValueBufferType=Float32Array;$t.prototype.DefaultInterpolation=ki;var si=class extends $t{constructor(e,t,n){super(e,t,n)}};si.prototype.ValueTypeName="bool";si.prototype.ValueBufferType=Array;si.prototype.DefaultInterpolation=Vi;si.prototype.InterpolantFactoryMethodLinear=void 0;si.prototype.InterpolantFactoryMethodSmooth=void 0;var Hr=class extends $t{constructor(e,t,n,i){super(e,t,n,i)}};Hr.prototype.ValueTypeName="color";var Vn=class extends $t{constructor(e,t,n,i){super(e,t,n,i)}};Vn.prototype.ValueTypeName="number";var ha=class extends ii{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)Ze.slerpFlat(r,0,o,l-a,o,l,c);return r}},xn=class extends $t{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new ha(this.times,this.values,this.getValueSize(),e)}};xn.prototype.ValueTypeName="quaternion";xn.prototype.InterpolantFactoryMethodSmooth=void 0;var ri=class extends $t{constructor(e,t,n){super(e,t,n)}};ri.prototype.ValueTypeName="string";ri.prototype.ValueBufferType=Array;ri.prototype.DefaultInterpolation=Vi;ri.prototype.InterpolantFactoryMethodLinear=void 0;ri.prototype.InterpolantFactoryMethodSmooth=void 0;var gn=class extends $t{constructor(e,t,n,i){super(e,t,n,i)}};gn.prototype.ValueTypeName="vector";var oi=class{constructor(e="",t=-1,n=[],i=l0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=pn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(up(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push($t.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=lp(c);c=Ih(c,1,h),l=Ih(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Vn(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(Ve("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return tt("AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,p,g){if(d.length!==0){let m=[],x=[];Lu(d,m,x,p),m.length!==0&&g.push(new u(f,m,x))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let g=0;g<f[p].morphTargets.length;g++)d[f[p].morphTargets[g]]=-1;for(let g in d){let m=[],x=[];for(let v=0;v!==f[p].morphTargets.length;++v){let _=f[p];m.push(_.time),x.push(_.morphTarget===g?1:0)}i.push(new Vn(".morphTargetInfluence["+g+"]",m,x))}c=d.length*o}else{let d=".bones["+t[u].name+"]";n(gn,d+".position",f,"pos",i),n(xn,d+".quaternion",f,"rot",i),n(gn,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function hp(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Vn;case"vector":case"vector2":case"vector3":case"vector4":return gn;case"color":return Hr;case"quaternion":return xn;case"bool":case"boolean":return si;case"string":return ri}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function up(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=hp(s.type);if(s.times===void 0){let t=[],n=[];Lu(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Un={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},ua=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Du=new ua,kn=class{constructor(e){this.manager=e!==void 0?e:Du,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};kn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qn={},hc=class extends Error{constructor(e,t){super(e),this.response=t}},Ws=class extends kn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Un.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Qn[e]!==void 0){Qn[e].push({onLoad:t,onProgress:n,onError:i});return}Qn[e]=[],Qn[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ve("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Qn[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,g=0,m=new ReadableStream({start(x){v();function v(){u.read().then(({done:_,value:M})=>{if(_)x.close();else{g+=M.byteLength;let A=new ProgressEvent("progress",{lengthComputable:p,loaded:g,total:d});for(let S=0,L=h.length;S<L;S++){let N=h[S];N.onProgress&&N.onProgress(A)}x.enqueue(M),v()}},_=>{x.error(_)})}}});return new Response(m)}else throw new hc(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{Un.add(`file:${e}`,l);let h=Qn[e];delete Qn[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Qn[e];if(h===void 0)throw this.manager.itemError(e),l;delete Qn[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var As=new WeakMap,da=class extends kn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Un.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=As.get(o);u===void 0&&(u=[],As.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=Ps("img");function c(){h(),t&&t(this);let u=As.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}As.delete(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),Un.remove(`image:${e}`);let f=As.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}As.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Un.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Gr=class extends kn{constructor(e){super(e)}load(e,t,n,i){let r=new Ct,o=new da(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},ji=class extends mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Wr=class extends ji{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},tc=new $e,Ph=new U,Lh=new U,Xr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zs,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ph.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ph),Lh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lh),t.updateMatrixWorld(),tc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(tc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},uc=class extends Xr{constructor(){super(new Rt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Hi*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},qr=class extends ji{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new uc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Dh=new $e,hr=new U,nc=new U,dc=class extends Xr{constructor(){super(new Rt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Me(4,2),this._viewportCount=6,this._viewports=[new ct(2,1,1,1),new ct(0,1,1,1),new ct(3,1,1,1),new ct(1,1,1,1),new ct(3,0,1,1),new ct(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),hr.setFromMatrixPosition(e.matrixWorld),n.position.copy(hr),nc.copy(n.position),nc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(nc),n.updateMatrixWorld(),i.makeTranslation(-hr.x,-hr.y,-hr.z),Dh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dh,n.coordinateSystem,n.reversedDepth)}},Yr=class extends ji{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new dc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Qi=class extends Sr{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fc=class extends Xr{constructor(){super(new Qi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},es=class extends ji{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.shadow=new fc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ai=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ic=new WeakMap,Zr=class extends kn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ve("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ve("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Un.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(ic.has(o)===!0)i&&i(ic.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Un.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),ic.set(c,l),Un.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Un.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var fa=class extends Rt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var pa=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){Ze.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let o=this._workIndex*r;Ze.multiplyQuaternionsFlat(e,o,e,t,e,n),Ze.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},Fc="\\[\\]\\.:\\/",dp=new RegExp("["+Fc+"]","g"),Oc="[^"+Fc+"]",fp="[^"+Fc.replace("\\.","")+"]",pp=/((?:WC+[\/:])*)/.source.replace("WC",Oc),mp=/(WCOD+)?/.source.replace("WCOD",fp),xp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oc),gp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oc),_p=new RegExp("^"+pp+mp+xp+gp+"$"),yp=["material","materials","bones","map"],pc=class{constructor(e,t,n){let i=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(dp,"")}static parseTrackName(e){let t=_p.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);yp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=pc;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ma=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:Fi,endingEnd:Fi};for(let l=0;l!==o;++l){let h=r[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=uu,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case fu:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case l0:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,o=n===du;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===hu){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=Oi,i.endingEnd=Oi):(e?i.endingStart=this.zeroSlopeAtStart?Oi:Fi:i.endingStart=xr,t?i.endingEnd=this.zeroSlopeAtEnd?Oi:Fi:i.endingEnd=xr)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}},vp=new Float32Array(1),Kr=class extends Fn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==r;++u){let f=i[u],d=f.name,p=h[d];if(p!==void 0)++p.referenceCount,o[u]=p;else{if(p=o[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,c,d));continue}let g=t&&t._propertyBindings[u].binding.parsedPath;p=new pa(pt.create(n,d,g),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,c,d),o[u]=p}a[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new kr(new Float32Array(2),new Float32Array(2),1,vp),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,o=typeof e=="string"?oi.findByName(i,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=l0),c!==void 0){let u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let h=new ma(this,o,t,n);return this._bindAction(h,l),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?oi.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};function Bc(s,e,t,n){let i=Mp(n);switch(t){case wc:return s*e;case Ia:return s*e/i.components*i.byteLength;case Pa:return s*e/i.components*i.byteLength;case La:return s*e*2/i.components*i.byteLength;case Da:return s*e*2/i.components*i.byteLength;case Ec:return s*e*3/i.components*i.byteLength;case hn:return s*e*4/i.components*i.byteLength;case Ua:return s*e*4/i.components*i.byteLength;case jr:case Qr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case eo:case to:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Fa:case Ba:return Math.max(s,16)*Math.max(e,8)/4;case Na:case Oa:return Math.max(s,8)*Math.max(e,8)/2;case za:case Va:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ka:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ha:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ga:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Wa:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case qa:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ya:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Za:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ka:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ja:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case $a:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case ja:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Qa:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case e0:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case t0:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case n0:case i0:case s0:return Math.ceil(s/4)*Math.ceil(e/4)*16;case r0:case o0:return Math.ceil(s/4)*Math.ceil(e/4)*8;case a0:case c0:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Mp(s){switch(s){case Cn:case Mc:return{byteLength:1,components:1};case qs:case bc:case ss:return{byteLength:2,components:1};case Ra:case Ca:return{byteLength:2,components:4};case Si:case Aa:case _n:return{byteLength:4,components:1};case Sc:case Tc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");function nd(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Sp(s){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],g=u[d];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++f,u[f]=g)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let g=u[d];s.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Tp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wp=`#ifdef USE_ALPHAHASH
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
#endif`,Ep=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ap=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ip=`#ifdef USE_AOMAP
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
#endif`,Pp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lp=`#ifdef USE_BATCHING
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
#endif`,Dp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Up=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Np=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Op=`#ifdef USE_IRIDESCENCE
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
#endif`,Bp=`#ifdef USE_BUMPMAP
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
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Yp=`#define PI 3.141592653589793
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
} // validated`,Zp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Kp=`vec3 transformedNormal = objectNormal;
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
#endif`,Jp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$p=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,e1="gl_FragColor = linearToOutputTexel( gl_FragColor );",t1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,n1=`#ifdef USE_ENVMAP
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
#endif`,i1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,s1=`#ifdef USE_ENVMAP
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
#endif`,r1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,o1=`#ifdef USE_ENVMAP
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
#endif`,a1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,c1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,l1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,h1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,u1=`#ifdef USE_GRADIENTMAP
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
}`,d1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,f1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,p1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,m1=`uniform bool receiveShadow;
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
#endif`,x1=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,g1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M1=`PhysicalMaterial material;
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
#endif`,b1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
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
}`,S1=`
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
#endif`,T1=`#if defined( RE_IndirectDiffuse )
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
#endif`,w1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,A1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,I1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,P1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,L1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,D1=`#if defined( USE_POINTS_UV )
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
#endif`,U1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,N1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,F1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,O1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,B1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z1=`#ifdef USE_MORPHTARGETS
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
#endif`,V1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,H1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,G1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,q1=`#ifdef USE_NORMALMAP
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
#endif`,Y1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Z1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,K1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,J1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,j1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Q1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,em=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,im=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,am=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cm=`float getShadowMask() {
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
}`,lm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hm=`#ifdef USE_SKINNING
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
#endif`,um=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dm=`#ifdef USE_SKINNING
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
#endif`,fm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gm=`#ifdef USE_TRANSMISSION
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
#endif`,_m=`#ifdef USE_TRANSMISSION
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tm=`uniform sampler2D t2D;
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
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Em=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`#include <common>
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
}`,Im=`#if DEPTH_PACKING == 3200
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
}`,Pm=`#define DISTANCE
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
}`,Lm=`#define DISTANCE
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Um=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nm=`uniform float scale;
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
}`,Fm=`uniform vec3 diffuse;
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
}`,Om=`#include <common>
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
}`,Bm=`uniform vec3 diffuse;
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
}`,zm=`#define LAMBERT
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
}`,Vm=`#define LAMBERT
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
}`,km=`#define MATCAP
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
}`,Hm=`#define MATCAP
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
}`,Gm=`#define NORMAL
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
}`,Wm=`#define NORMAL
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
}`,Xm=`#define PHONG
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
}`,qm=`#define PHONG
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
}`,Ym=`#define STANDARD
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
}`,Zm=`#define STANDARD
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
}`,Km=`#define TOON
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
}`,Jm=`#define TOON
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
}`,$m=`uniform float size;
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
}`,jm=`uniform vec3 diffuse;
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
}`,Qm=`#include <common>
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
}`,e3=`uniform vec3 color;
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
}`,t3=`uniform float rotation;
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
}`,n3=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:Tp,alphahash_pars_fragment:wp,alphamap_fragment:Ep,alphamap_pars_fragment:Ap,alphatest_fragment:Rp,alphatest_pars_fragment:Cp,aomap_fragment:Ip,aomap_pars_fragment:Pp,batching_pars_vertex:Lp,batching_vertex:Dp,begin_vertex:Up,beginnormal_vertex:Np,bsdfs:Fp,iridescence_fragment:Op,bumpmap_pars_fragment:Bp,clipping_planes_fragment:zp,clipping_planes_pars_fragment:Vp,clipping_planes_pars_vertex:kp,clipping_planes_vertex:Hp,color_fragment:Gp,color_pars_fragment:Wp,color_pars_vertex:Xp,color_vertex:qp,common:Yp,cube_uv_reflection_fragment:Zp,defaultnormal_vertex:Kp,displacementmap_pars_vertex:Jp,displacementmap_vertex:$p,emissivemap_fragment:jp,emissivemap_pars_fragment:Qp,colorspace_fragment:e1,colorspace_pars_fragment:t1,envmap_fragment:n1,envmap_common_pars_fragment:i1,envmap_pars_fragment:s1,envmap_pars_vertex:r1,envmap_physical_pars_fragment:x1,envmap_vertex:o1,fog_vertex:a1,fog_pars_vertex:c1,fog_fragment:l1,fog_pars_fragment:h1,gradientmap_pars_fragment:u1,lightmap_pars_fragment:d1,lights_lambert_fragment:f1,lights_lambert_pars_fragment:p1,lights_pars_begin:m1,lights_toon_fragment:g1,lights_toon_pars_fragment:_1,lights_phong_fragment:y1,lights_phong_pars_fragment:v1,lights_physical_fragment:M1,lights_physical_pars_fragment:b1,lights_fragment_begin:S1,lights_fragment_maps:T1,lights_fragment_end:w1,logdepthbuf_fragment:E1,logdepthbuf_pars_fragment:A1,logdepthbuf_pars_vertex:R1,logdepthbuf_vertex:C1,map_fragment:I1,map_pars_fragment:P1,map_particle_fragment:L1,map_particle_pars_fragment:D1,metalnessmap_fragment:U1,metalnessmap_pars_fragment:N1,morphinstance_vertex:F1,morphcolor_vertex:O1,morphnormal_vertex:B1,morphtarget_pars_vertex:z1,morphtarget_vertex:V1,normal_fragment_begin:k1,normal_fragment_maps:H1,normal_pars_fragment:G1,normal_pars_vertex:W1,normal_vertex:X1,normalmap_pars_fragment:q1,clearcoat_normal_fragment_begin:Y1,clearcoat_normal_fragment_maps:Z1,clearcoat_pars_fragment:K1,iridescence_pars_fragment:J1,opaque_fragment:$1,packing:j1,premultiplied_alpha_fragment:Q1,project_vertex:em,dithering_fragment:tm,dithering_pars_fragment:nm,roughnessmap_fragment:im,roughnessmap_pars_fragment:sm,shadowmap_pars_fragment:rm,shadowmap_pars_vertex:om,shadowmap_vertex:am,shadowmask_pars_fragment:cm,skinbase_vertex:lm,skinning_pars_vertex:hm,skinning_vertex:um,skinnormal_vertex:dm,specularmap_fragment:fm,specularmap_pars_fragment:pm,tonemapping_fragment:mm,tonemapping_pars_fragment:xm,transmission_fragment:gm,transmission_pars_fragment:_m,uv_pars_fragment:ym,uv_pars_vertex:vm,uv_vertex:Mm,worldpos_vertex:bm,background_vert:Sm,background_frag:Tm,backgroundCube_vert:wm,backgroundCube_frag:Em,cube_vert:Am,cube_frag:Rm,depth_vert:Cm,depth_frag:Im,distanceRGBA_vert:Pm,distanceRGBA_frag:Lm,equirect_vert:Dm,equirect_frag:Um,linedashed_vert:Nm,linedashed_frag:Fm,meshbasic_vert:Om,meshbasic_frag:Bm,meshlambert_vert:zm,meshlambert_frag:Vm,meshmatcap_vert:km,meshmatcap_frag:Hm,meshnormal_vert:Gm,meshnormal_frag:Wm,meshphong_vert:Xm,meshphong_frag:qm,meshphysical_vert:Ym,meshphysical_frag:Zm,meshtoon_vert:Km,meshtoon_frag:Jm,points_vert:$m,points_frag:jm,shadow_vert:Qm,shadow_frag:e3,sprite_vert:t3,sprite_frag:n3},Ce={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Wn={basic:{uniforms:Vt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:Vt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Fe(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:Vt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:Vt([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:Vt([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Fe(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:Vt([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:Vt([Ce.points,Ce.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:Vt([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:Vt([Ce.common,Ce.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:Vt([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:Vt([Ce.sprite,Ce.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:Vt([Ce.common,Ce.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:Vt([Ce.lights,Ce.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Wn.physical={uniforms:Vt([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var h0={r:0,b:0,g:0},os=new Wt,i3=new $e;function s3(s,e,t,n,i,r,o){let a=new Fe(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function p(_){let M=_.isScene===!0?_.background:null;return M&&M.isTexture&&(M=(_.backgroundBlurriness>0?t:e).get(M)),M}function g(_){let M=!1,A=p(_);A===null?x(a,c):A&&A.isColor&&(x(A,1),M=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(_,M){let A=p(M);A&&(A.isCubeTexture||A.mapping===$r)?(h===void 0&&(h=new ke(new vi(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:rs(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,L,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),os.copy(M.backgroundRotation),os.x*=-1,os.y*=-1,os.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(i3.makeRotationFromEuler(os)),h.material.toneMapped=st.getTransfer(A.colorSpace)!==ut,(u!==A||f!==A.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=A,f=A.version,d=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new ke(new cn(2,2),new mn({name:"BackgroundMaterial",uniforms:rs(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=st.getTransfer(A.colorSpace)!==ut,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=A,f=A.version,d=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function x(_,M){_.getRGB(h0,Uc(s)),n.buffers.color.setClear(h0.r,h0.g,h0.b,M,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,M=1){a.set(_),c=M,x(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,x(a,c)},render:g,addToRenderList:m,dispose:v}}function r3(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(b,F,Y,Q,J){let se=!1,ce=u(Q,Y,F);r!==ce&&(r=ce,l(r.object)),se=d(b,Q,Y,J),se&&p(b,Q,Y,J),J!==null&&e.update(J,s.ELEMENT_ARRAY_BUFFER),(se||o)&&(o=!1,M(b,F,Y,Q),J!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function c(){return s.createVertexArray()}function l(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function u(b,F,Y){let Q=Y.wireframe===!0,J=n[b.id];J===void 0&&(J={},n[b.id]=J);let se=J[F.id];se===void 0&&(se={},J[F.id]=se);let ce=se[Q];return ce===void 0&&(ce=f(c()),se[Q]=ce),ce}function f(b){let F=[],Y=[],Q=[];for(let J=0;J<t;J++)F[J]=0,Y[J]=0,Q[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:Y,attributeDivisors:Q,object:b,attributes:{},index:null}}function d(b,F,Y,Q){let J=r.attributes,se=F.attributes,ce=0,xe=Y.getAttributes();for(let ie in xe)if(xe[ie].location>=0){let C=J[ie],D=se[ie];if(D===void 0&&(ie==="instanceMatrix"&&b.instanceMatrix&&(D=b.instanceMatrix),ie==="instanceColor"&&b.instanceColor&&(D=b.instanceColor)),C===void 0||C.attribute!==D||D&&C.data!==D.data)return!0;ce++}return r.attributesNum!==ce||r.index!==Q}function p(b,F,Y,Q){let J={},se=F.attributes,ce=0,xe=Y.getAttributes();for(let ie in xe)if(xe[ie].location>=0){let C=se[ie];C===void 0&&(ie==="instanceMatrix"&&b.instanceMatrix&&(C=b.instanceMatrix),ie==="instanceColor"&&b.instanceColor&&(C=b.instanceColor));let D={};D.attribute=C,C&&C.data&&(D.data=C.data),J[ie]=D,ce++}r.attributes=J,r.attributesNum=ce,r.index=Q}function g(){let b=r.newAttributes;for(let F=0,Y=b.length;F<Y;F++)b[F]=0}function m(b){x(b,0)}function x(b,F){let Y=r.newAttributes,Q=r.enabledAttributes,J=r.attributeDivisors;Y[b]=1,Q[b]===0&&(s.enableVertexAttribArray(b),Q[b]=1),J[b]!==F&&(s.vertexAttribDivisor(b,F),J[b]=F)}function v(){let b=r.newAttributes,F=r.enabledAttributes;for(let Y=0,Q=F.length;Y<Q;Y++)F[Y]!==b[Y]&&(s.disableVertexAttribArray(Y),F[Y]=0)}function _(b,F,Y,Q,J,se,ce){ce===!0?s.vertexAttribIPointer(b,F,Y,J,se):s.vertexAttribPointer(b,F,Y,Q,J,se)}function M(b,F,Y,Q){g();let J=Q.attributes,se=Y.getAttributes(),ce=F.defaultAttributeValues;for(let xe in se){let ie=se[xe];if(ie.location>=0){let k=J[xe];if(k===void 0&&(xe==="instanceMatrix"&&b.instanceMatrix&&(k=b.instanceMatrix),xe==="instanceColor"&&b.instanceColor&&(k=b.instanceColor)),k!==void 0){let C=k.normalized,D=k.itemSize,z=e.get(k);if(z===void 0)continue;let P=z.buffer,G=z.type,V=z.bytesPerElement,T=G===s.INT||G===s.UNSIGNED_INT||k.gpuType===Aa;if(k.isInterleavedBufferAttribute){let B=k.data,$=B.stride,de=k.offset;if(B.isInstancedInterleavedBuffer){for(let ue=0;ue<ie.locationSize;ue++)x(ie.location+ue,B.meshPerAttribute);b.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let ue=0;ue<ie.locationSize;ue++)m(ie.location+ue);s.bindBuffer(s.ARRAY_BUFFER,P);for(let ue=0;ue<ie.locationSize;ue++)_(ie.location+ue,D/ie.locationSize,G,C,$*V,(de+D/ie.locationSize*ue)*V,T)}else{if(k.isInstancedBufferAttribute){for(let B=0;B<ie.locationSize;B++)x(ie.location+B,k.meshPerAttribute);b.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let B=0;B<ie.locationSize;B++)m(ie.location+B);s.bindBuffer(s.ARRAY_BUFFER,P);for(let B=0;B<ie.locationSize;B++)_(ie.location+B,D/ie.locationSize,G,C,D*V,D/ie.locationSize*B*V,T)}}else if(ce!==void 0){let C=ce[xe];if(C!==void 0)switch(C.length){case 2:s.vertexAttrib2fv(ie.location,C);break;case 3:s.vertexAttrib3fv(ie.location,C);break;case 4:s.vertexAttrib4fv(ie.location,C);break;default:s.vertexAttrib1fv(ie.location,C)}}}}v()}function A(){N();for(let b in n){let F=n[b];for(let Y in F){let Q=F[Y];for(let J in Q)h(Q[J].object),delete Q[J];delete F[Y]}delete n[b]}}function S(b){if(n[b.id]===void 0)return;let F=n[b.id];for(let Y in F){let Q=F[Y];for(let J in Q)h(Q[J].object),delete Q[J];delete F[Y]}delete n[b.id]}function L(b){for(let F in n){let Y=n[F];if(Y[b.id]===void 0)continue;let Q=Y[b.id];for(let J in Q)h(Q[J].object),delete Q[J];delete Y[b.id]}}function N(){w(),o=!0,r!==i&&(r=i,l(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:N,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfProgram:L,initAttributes:g,enableAttribute:m,disableUnusedAttributes:v}}function o3(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)o(l[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g]*f[g];t.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function a3(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(L){return!(L!==hn&&n.convert(L)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){let N=L===ss&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==Cn&&n.convert(L)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==_n&&!N)}function c(L){if(L==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Ve("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=p>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:M,vertexTextures:A,maxSamples:S}}function c3(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Ln,a=new je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,x=s.get(u);if(!i||p===null||p.length===0||r&&!m)r?h(null):l();else{let v=r?0:n,_=v*4,M=x.clippingState||null;c.value=M,M=h(p,f,_,d);for(let A=0;A!==_;++A)M[A]=t[A];x.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=c.value,p!==!0||m===null){let x=d+g*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<x)&&(m=new Float32Array(x));for(let _=0,M=d;_!==g;++_,M+=4)o.copy(u[_]).applyMatrix4(v,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function l3(s){let e=new WeakMap;function t(o,a){return a===Ta?o.mapping=ts:a===wa&&(o.mapping=ns),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ta||a===wa)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new $o(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ti=4,Uu=[.125,.215,.35,.446,.526,.582],cs=20,h3=256,io=new Qi,Nu=new Fe,zc=null,Vc=0,kc=0,Hc=!1,u3=new U,d0=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=u3}=r;zc=this._renderer.getRenderTarget(),Vc=this._renderer.getActiveCubeFace(),kc=this._renderer.getActiveMipmapLevel(),Hc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ou(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(zc,Vc,kc),this._renderer.xr.enabled=Hc,e.scissorTest=!1,Js(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ts||e.mapping===ns?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),zc=this._renderer.getRenderTarget(),Vc=this._renderer.getActiveCubeFace(),kc=this._renderer.getActiveMipmapLevel(),Hc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ut,minFilter:Ut,generateMipmaps:!1,type:ss,format:hn,colorSpace:Nt,depthBuffer:!1},i=Fu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fu(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=d3(r)),this._blurMaterial=p3(r,e,t),this._ggxMaterial=f3(r,e,t)}return i}_compileMaterial(e){let t=new ke(new ot,e);this._renderer.compile(t,io)}_sceneToCubeUV(e,t,n,i,r){let c=new Rt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Nu),u.toneMapping=ci,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ke(new vi,new nn({name:"PMREM.Background",side:qt,depthWrite:!1,depthTest:!1})));let g=this._backgroundBox,m=g.material,x=!1,v=e.background;v?v.isColor&&(m.color.copy(v),e.background=null,x=!0):(m.color.copy(Nu),x=!0);for(let _=0;_<6;_++){let M=_%3;M===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[_],r.y,r.z)):M===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[_]));let A=this._cubeSize;Js(i,M*A,_>2?A:0,A,A),u.setRenderTarget(i),x&&u.render(g,c),u.render(e,c)}u.toneMapping=d,u.autoClear=f,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ts||e.mapping===ns;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ou());let r=i?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Js(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,io)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodMeshes.length;for(let r=1;r<i;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let i=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let c=o.uniforms,l=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(l*l-h*h),f=.05+l*.95,d=u*f,{_lodMax:p}=this,g=this._sizeLods[n],m=3*g*(n>p-Ti?n-p+Ti:0),x=4*(this._cubeSize-g);c.envMap.value=e.texture,c.roughness.value=d,c.mipInt.value=p-t,Js(r,m,x,3*g,2*g),i.setRenderTarget(r),i.render(a,io),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=p-n,Js(e,m,x,3*g,2*g),i.setRenderTarget(e),i.render(a,io)}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&tt("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[i];u.material=l;let f=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*cs-1),g=r/p,m=isFinite(r)?1+Math.floor(h*g):cs;m>cs&&Ve(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${cs}`);let x=[],v=0;for(let L=0;L<cs;++L){let N=L/g,w=Math.exp(-N*N/2);x.push(w),L===0?v+=w:L<m&&(v+=2*w)}for(let L=0;L<x.length;L++)x[L]=x[L]/v;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=x,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=p,f.mipInt.value=_-n;let M=this._sizeLods[i],A=3*M*(i>_-Ti?i-_+Ti:0),S=4*(this._cubeSize-M);Js(t,A,S,3*M,2*M),c.setRenderTarget(t),c.render(u,io)}};function d3(s){let e=[],t=[],n=[],i=s,r=s-Ti+1+Uu.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>s-Ti?c=Uu[o-s+Ti-1]:o===0&&(c=0),t.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,g=3,m=2,x=1,v=new Float32Array(g*p*d),_=new Float32Array(m*p*d),M=new Float32Array(x*p*d);for(let S=0;S<d;S++){let L=S%3*2/3-1,N=S>2?0:-1,w=[L,N,0,L+2/3,N,0,L+2/3,N+1,0,L,N,0,L+2/3,N+1,0,L,N+1,0];v.set(w,g*p*S),_.set(f,m*p*S);let b=[S,S,S,S,S,S];M.set(b,x*p*S)}let A=new ot;A.setAttribute("position",new Tt(v,g)),A.setAttribute("uv",new Tt(_,m)),A.setAttribute("faceIndex",new Tt(M,x)),n.push(new ke(A,null)),i>Ti&&i--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Fu(s,e,t){let n=new On(s,e,t);return n.texture.mapping=$r,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Js(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function f3(s,e,t){return new mn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:h3,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:p0(),fragmentShader:`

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

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function p3(s,e,t){let n=new Float32Array(cs),i=new U(0,1,0);return new mn({name:"SphericalGaussianBlur",defines:{n:cs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:p0(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Ou(){return new mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:p0(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Bu(){return new mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:p0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function p0(){return`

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
	`}function m3(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ta||c===wa,h=c===ts||c===ns;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new d0(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new d0(s)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function x3(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ds("WebGLRenderer: "+n+" extension not supported."),i}}}function g3(s,e,t,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],s.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,p=u.attributes.position,g=0;if(d!==null){let v=d.array;g=d.version;for(let _=0,M=v.length;_<M;_+=3){let A=v[_+0],S=v[_+1],L=v[_+2];f.push(A,S,S,L,L,A)}}else if(p!==void 0){let v=p.array;g=p.version;for(let _=0,M=v.length/3-1;_<M;_+=3){let A=_+0,S=_+1,L=_+2;f.push(A,S,S,L,L,A)}}else return;let m=new(Lc(f)?br:Wi)(f,1);m.version=g;let x=r.get(u);x&&e.remove(x),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function _3(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,p){p!==0&&(s.drawElementsInstanced(n,d,r,f*o,p),t.update(d,n,p))}function h(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let m=0;for(let x=0;x<p;x++)m+=d[x];t.update(m,n,1)}function u(f,d,p,g){if(p===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<f.length;x++)l(f[x]/o,d[x],g[x]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,g,0,p);let x=0;for(let v=0;v<p;v++)x+=d[v]*g[v];t.update(x,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function y3(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:tt("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function v3(s,e,t){let n=new WeakMap,i=new ct;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let w=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),g===!0&&(_=3);let M=a.attributes.position.count*_,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let S=new Float32Array(M*A*4*u),L=new vr(S,M,A,u);L.type=_n,L.needsUpdate=!0;let N=_*4;for(let b=0;b<u;b++){let F=m[b],Y=x[b],Q=v[b],J=M*A*4*b;for(let se=0;se<F.count;se++){let ce=se*N;d===!0&&(i.fromBufferAttribute(F,se),S[J+ce+0]=i.x,S[J+ce+1]=i.y,S[J+ce+2]=i.z,S[J+ce+3]=0),p===!0&&(i.fromBufferAttribute(Y,se),S[J+ce+4]=i.x,S[J+ce+5]=i.y,S[J+ce+6]=i.z,S[J+ce+7]=0),g===!0&&(i.fromBufferAttribute(Q,se),S[J+ce+8]=i.x,S[J+ce+9]=i.y,S[J+ce+10]=i.z,S[J+ce+11]=Q.itemSize===4?i.w:1)}}f={count:u,texture:L,size:new Me(M,A)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",p),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function M3(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var id=new Ct,zu=new Cr(1,1),sd=new vr,rd=new Ko,od=new Tr,Vu=[],ku=[],Hu=new Float32Array(16),Gu=new Float32Array(9),Wu=new Float32Array(4);function js(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Vu[i];if(r===void 0&&(r=new Float32Array(i),Vu[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function It(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Pt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function m0(s,e){let t=ku[e];t===void 0&&(t=new Int32Array(e),ku[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function b3(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function S3(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;s.uniform2fv(this.addr,e),Pt(t,e)}}function T3(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;s.uniform3fv(this.addr,e),Pt(t,e)}}function w3(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;s.uniform4fv(this.addr,e),Pt(t,e)}}function E3(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(It(t,n))return;Wu.set(n),s.uniformMatrix2fv(this.addr,!1,Wu),Pt(t,n)}}function A3(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(It(t,n))return;Gu.set(n),s.uniformMatrix3fv(this.addr,!1,Gu),Pt(t,n)}}function R3(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(It(t,n))return;Hu.set(n),s.uniformMatrix4fv(this.addr,!1,Hu),Pt(t,n)}}function C3(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function I3(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;s.uniform2iv(this.addr,e),Pt(t,e)}}function P3(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;s.uniform3iv(this.addr,e),Pt(t,e)}}function L3(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;s.uniform4iv(this.addr,e),Pt(t,e)}}function D3(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function U3(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;s.uniform2uiv(this.addr,e),Pt(t,e)}}function N3(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;s.uniform3uiv(this.addr,e),Pt(t,e)}}function F3(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;s.uniform4uiv(this.addr,e),Pt(t,e)}}function O3(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(zu.compareFunction=Cc,r=zu):r=id,t.setTexture2D(e||r,i)}function B3(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||rd,i)}function z3(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||od,i)}function V3(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||sd,i)}function k3(s){switch(s){case 5126:return b3;case 35664:return S3;case 35665:return T3;case 35666:return w3;case 35674:return E3;case 35675:return A3;case 35676:return R3;case 5124:case 35670:return C3;case 35667:case 35671:return I3;case 35668:case 35672:return P3;case 35669:case 35673:return L3;case 5125:return D3;case 36294:return U3;case 36295:return N3;case 36296:return F3;case 35678:case 36198:case 36298:case 36306:case 35682:return O3;case 35679:case 36299:case 36307:return B3;case 35680:case 36300:case 36308:case 36293:return z3;case 36289:case 36303:case 36311:case 36292:return V3}}function H3(s,e){s.uniform1fv(this.addr,e)}function G3(s,e){let t=js(e,this.size,2);s.uniform2fv(this.addr,t)}function W3(s,e){let t=js(e,this.size,3);s.uniform3fv(this.addr,t)}function X3(s,e){let t=js(e,this.size,4);s.uniform4fv(this.addr,t)}function q3(s,e){let t=js(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Y3(s,e){let t=js(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Z3(s,e){let t=js(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function K3(s,e){s.uniform1iv(this.addr,e)}function J3(s,e){s.uniform2iv(this.addr,e)}function $3(s,e){s.uniform3iv(this.addr,e)}function j3(s,e){s.uniform4iv(this.addr,e)}function Q3(s,e){s.uniform1uiv(this.addr,e)}function e2(s,e){s.uniform2uiv(this.addr,e)}function t2(s,e){s.uniform3uiv(this.addr,e)}function n2(s,e){s.uniform4uiv(this.addr,e)}function i2(s,e,t){let n=this.cache,i=e.length,r=m0(t,i);It(n,r)||(s.uniform1iv(this.addr,r),Pt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||id,r[o])}function s2(s,e,t){let n=this.cache,i=e.length,r=m0(t,i);It(n,r)||(s.uniform1iv(this.addr,r),Pt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||rd,r[o])}function r2(s,e,t){let n=this.cache,i=e.length,r=m0(t,i);It(n,r)||(s.uniform1iv(this.addr,r),Pt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||od,r[o])}function o2(s,e,t){let n=this.cache,i=e.length,r=m0(t,i);It(n,r)||(s.uniform1iv(this.addr,r),Pt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||sd,r[o])}function a2(s){switch(s){case 5126:return H3;case 35664:return G3;case 35665:return W3;case 35666:return X3;case 35674:return q3;case 35675:return Y3;case 35676:return Z3;case 5124:case 35670:return K3;case 35667:case 35671:return J3;case 35668:case 35672:return $3;case 35669:case 35673:return j3;case 5125:return Q3;case 36294:return e2;case 36295:return t2;case 36296:return n2;case 35678:case 36198:case 36298:case 36306:case 35682:return i2;case 35679:case 36299:case 36307:return s2;case 35680:case 36300:case 36308:case 36293:return r2;case 36289:case 36303:case 36311:case 36292:return o2}}var Wc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=k3(t.type)}},Xc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=a2(t.type)}},qc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Gc=/(\w+)(\])?(\[|\.)?/g;function Xu(s,e){s.seq.push(e),s.map[e.id]=e}function c2(s,e,t){let n=s.name,i=n.length;for(Gc.lastIndex=0;;){let r=Gc.exec(n),o=Gc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Xu(t,l===void 0?new Wc(a,s,e):new Xc(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new qc(a),Xu(t,u)),t=u}}}var $s=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);c2(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function qu(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var l2=37297,h2=0;function u2(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Yu=new je;function d2(s){st._getMatrix(Yu,st.workingColorSpace,s);let e=`mat3( ${Yu.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(s)){case gr:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Zu(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+u2(s.getShaderSource(e),a)}else return r}function f2(s,e){let t=d2(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function p2(s,e){let t;switch(e){case iu:t="Linear";break;case su:t="Reinhard";break;case ru:t="Cineon";break;case Sa:t="ACESFilmic";break;case au:t="AgX";break;case cu:t="Neutral";break;case ou:t="Custom";break;default:Ve("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var u0=new U;function m2(){st.getLuminanceCoefficients(u0);let s=u0.x.toFixed(4),e=u0.y.toFixed(4),t=u0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function x2(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(so).join(`
`)}function g2(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function _2(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function so(s){return s!==""}function Ku(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ju(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var y2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yc(s){return s.replace(y2,M2)}var v2=new Map;function M2(s,e){let t=et[e];if(t===void 0){let n=v2.get(e);if(n!==void 0)t=et[n],Ve('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Yc(t)}var b2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $u(s){return s.replace(b2,S2)}function S2(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ju(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function T2(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Jr?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Fh?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Hn&&(e="SHADOWMAP_TYPE_VSM"),e}function w2(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ts:case ns:e="ENVMAP_TYPE_CUBE";break;case $r:e="ENVMAP_TYPE_CUBE_UV";break}return e}function E2(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===ns&&(e="ENVMAP_MODE_REFRACTION"),e}function A2(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case yc:e="ENVMAP_BLENDING_MULTIPLY";break;case tu:e="ENVMAP_BLENDING_MIX";break;case nu:e="ENVMAP_BLENDING_ADD";break}return e}function R2(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function C2(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=T2(t),l=w2(t),h=E2(t),u=A2(t),f=R2(t),d=x2(t),p=g2(r),g=i.createProgram(),m,x,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(so).join(`
`),m.length>0&&(m+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(so).join(`
`),x.length>0&&(x+=`
`)):(m=[ju(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(so).join(`
`),x=[ju(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ci?"#define TONE_MAPPING":"",t.toneMapping!==ci?et.tonemapping_pars_fragment:"",t.toneMapping!==ci?p2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,f2("linearToOutputTexel",t.outputColorSpace),m2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(so).join(`
`)),o=Yc(o),o=Ku(o,t),o=Ju(o,t),a=Yc(a),a=Ku(a,t),a=Ju(a,t),o=$u(o),a=$u(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,x=["#define varying in",t.glslVersion===Pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let _=v+m+o,M=v+x+a,A=qu(i,i.VERTEX_SHADER,_),S=qu(i,i.FRAGMENT_SHADER,M);i.attachShader(g,A),i.attachShader(g,S),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function L(F){if(s.debug.checkShaderErrors){let Y=i.getProgramInfoLog(g)||"",Q=i.getShaderInfoLog(A)||"",J=i.getShaderInfoLog(S)||"",se=Y.trim(),ce=Q.trim(),xe=J.trim(),ie=!0,k=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(ie=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,A,S);else{let C=Zu(i,A,"vertex"),D=Zu(i,S,"fragment");tt("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+se+`
`+C+`
`+D)}else se!==""?Ve("WebGLProgram: Program Info Log:",se):(ce===""||xe==="")&&(k=!1);k&&(F.diagnostics={runnable:ie,programLog:se,vertexShader:{log:ce,prefix:m},fragmentShader:{log:xe,prefix:x}})}i.deleteShader(A),i.deleteShader(S),N=new $s(i,g),w=_2(i,g)}let N;this.getUniforms=function(){return N===void 0&&L(this),N};let w;this.getAttributes=function(){return w===void 0&&L(this),w};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(g,l2)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=h2++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=S,this}var I2=0,Zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Kc(e),t.set(e,n)),n}},Kc=class{constructor(e){this.id=I2++,this.code=e,this.usedTimes=0}};function P2(s,e,t,n,i,r,o){let a=new Mr,c=new Zc,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,b,F,Y,Q){let J=Y.fog,se=Q.geometry,ce=w.isMeshStandardMaterial?Y.environment:null,xe=(w.isMeshStandardMaterial?t:e).get(w.envMap||ce),ie=xe&&xe.mapping===$r?xe.image.height:null,k=p[w.type];w.precision!==null&&(d=i.getMaxPrecision(w.precision),d!==w.precision&&Ve("WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let C=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,D=C!==void 0?C.length:0,z=0;se.morphAttributes.position!==void 0&&(z=1),se.morphAttributes.normal!==void 0&&(z=2),se.morphAttributes.color!==void 0&&(z=3);let P,G,V,T;if(k){let dt=Wn[k];P=dt.vertexShader,G=dt.fragmentShader}else P=w.vertexShader,G=w.fragmentShader,c.update(w),V=c.getVertexShaderID(w),T=c.getFragmentShaderID(w);let B=s.getRenderTarget(),$=s.state.buffers.depth.getReversed(),de=Q.isInstancedMesh===!0,ue=Q.isBatchedMesh===!0,fe=!!w.map,oe=!!w.matcap,he=!!xe,K=!!w.aoMap,E=!!w.lightMap,ae=!!w.bumpMap,O=!!w.normalMap,H=!!w.displacementMap,X=!!w.emissiveMap,Z=!!w.metalnessMap,le=!!w.roughnessMap,ge=w.anisotropy>0,R=w.clearcoat>0,y=w.dispersion>0,W=w.iridescence>0,re=w.sheen>0,te=w.transmission>0,j=ge&&!!w.anisotropyMap,Te=R&&!!w.clearcoatMap,ve=R&&!!w.clearcoatNormalMap,Pe=R&&!!w.clearcoatRoughnessMap,Re=W&&!!w.iridescenceMap,_e=W&&!!w.iridescenceThicknessMap,be=re&&!!w.sheenColorMap,ze=re&&!!w.sheenRoughnessMap,He=!!w.specularMap,De=!!w.specularColorMap,Ke=!!w.specularIntensityMap,q=te&&!!w.transmissionMap,Ie=te&&!!w.thicknessMap,Ee=!!w.gradientMap,Ae=!!w.alphaMap,Se=w.alphaTest>0,ye=!!w.alphaHash,Oe=!!w.extensions,Je=ci;w.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Je=s.toneMapping);let yt={shaderID:k,shaderType:w.type,shaderName:w.name,vertexShader:P,fragmentShader:G,defines:w.defines,customVertexShaderID:V,customFragmentShaderID:T,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:ue,batchingColor:ue&&Q._colorsTexture!==null,instancing:de,instancingColor:de&&Q.instanceColor!==null,instancingMorph:de&&Q.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:B===null?s.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Nt,alphaToCoverage:!!w.alphaToCoverage,map:fe,matcap:oe,envMap:he,envMapMode:he&&xe.mapping,envMapCubeUVHeight:ie,aoMap:K,lightMap:E,bumpMap:ae,normalMap:O,displacementMap:f&&H,emissiveMap:X,normalMapObjectSpace:O&&w.normalMapType===xu,normalMapTangentSpace:O&&w.normalMapType===Rc,metalnessMap:Z,roughnessMap:le,anisotropy:ge,anisotropyMap:j,clearcoat:R,clearcoatMap:Te,clearcoatNormalMap:ve,clearcoatRoughnessMap:Pe,dispersion:y,iridescence:W,iridescenceMap:Re,iridescenceThicknessMap:_e,sheen:re,sheenColorMap:be,sheenRoughnessMap:ze,specularMap:He,specularColorMap:De,specularIntensityMap:Ke,transmission:te,transmissionMap:q,thicknessMap:Ie,gradientMap:Ee,opaque:w.transparent===!1&&w.blending===Bi&&w.alphaToCoverage===!1,alphaMap:Ae,alphaTest:Se,alphaHash:ye,combine:w.combine,mapUv:fe&&g(w.map.channel),aoMapUv:K&&g(w.aoMap.channel),lightMapUv:E&&g(w.lightMap.channel),bumpMapUv:ae&&g(w.bumpMap.channel),normalMapUv:O&&g(w.normalMap.channel),displacementMapUv:H&&g(w.displacementMap.channel),emissiveMapUv:X&&g(w.emissiveMap.channel),metalnessMapUv:Z&&g(w.metalnessMap.channel),roughnessMapUv:le&&g(w.roughnessMap.channel),anisotropyMapUv:j&&g(w.anisotropyMap.channel),clearcoatMapUv:Te&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:ve&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&g(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:be&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:ze&&g(w.sheenRoughnessMap.channel),specularMapUv:He&&g(w.specularMap.channel),specularColorMapUv:De&&g(w.specularColorMap.channel),specularIntensityMapUv:Ke&&g(w.specularIntensityMap.channel),transmissionMapUv:q&&g(w.transmissionMap.channel),thicknessMapUv:Ie&&g(w.thicknessMap.channel),alphaMapUv:Ae&&g(w.alphaMap.channel),vertexTangents:!!se.attributes.tangent&&(O||ge),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,pointsUvs:Q.isPoints===!0&&!!se.attributes.uv&&(fe||Ae),fog:!!J,useFog:w.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:$,skinning:Q.isSkinnedMesh===!0,morphTargets:se.morphAttributes.position!==void 0,morphNormals:se.morphAttributes.normal!==void 0,morphColors:se.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:z,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&F.length>0,shadowMapType:s.shadowMap.type,toneMapping:Je,decodeVideoTexture:fe&&w.map.isVideoTexture===!0&&st.getTransfer(w.map.colorSpace)===ut,decodeVideoTextureEmissive:X&&w.emissiveMap.isVideoTexture===!0&&st.getTransfer(w.emissiveMap.colorSpace)===ut,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===zt,flipSided:w.side===qt,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Oe&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&w.extensions.multiDraw===!0||ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return yt.vertexUv1s=l.has(1),yt.vertexUv2s=l.has(2),yt.vertexUv3s=l.has(3),l.clear(),yt}function x(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let F in w.defines)b.push(F),b.push(w.defines[F]);return w.isRawShaderMaterial===!1&&(v(b,w),_(b,w),b.push(s.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function v(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function _(w,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),w.push(a.mask)}function M(w){let b=p[w.type],F;if(b){let Y=Wn[b];F=Au.clone(Y.uniforms)}else F=w.uniforms;return F}function A(w,b){let F;for(let Y=0,Q=h.length;Y<Q;Y++){let J=h[Y];if(J.cacheKey===b){F=J,++F.usedTimes;break}}return F===void 0&&(F=new C2(s,b,w,r),h.push(F)),F}function S(w){if(--w.usedTimes===0){let b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function L(w){c.remove(w)}function N(){c.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:M,acquireProgram:A,releaseProgram:S,releaseShaderCache:L,programs:h,dispose:N}}function L2(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function D2(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Qu(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function ed(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,d,p,g,m){let x=s[e];return x===void 0?(x={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:g,group:m},s[e]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=d,x.groupOrder=p,x.renderOrder=u.renderOrder,x.z=g,x.group=m),e++,x}function a(u,f,d,p,g,m){let x=o(u,f,d,p,g,m);d.transmission>0?n.push(x):d.transparent===!0?i.push(x):t.push(x)}function c(u,f,d,p,g,m){let x=o(u,f,d,p,g,m);d.transmission>0?n.unshift(x):d.transparent===!0?i.unshift(x):t.unshift(x)}function l(u,f){t.length>1&&t.sort(u||D2),n.length>1&&n.sort(f||Qu),i.length>1&&i.sort(f||Qu)}function h(){for(let u=e,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function U2(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new ed,s.set(n,[o])):i>=r.length?(o=new ed,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function N2(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Fe};break;case"SpotLight":t={position:new U,direction:new U,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new U,halfWidth:new U,halfHeight:new U};break}return s[e.id]=t,t}}}function F2(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var O2=0;function B2(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function z2(s){let e=new N2,t=F2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let i=new U,r=new $e,o=new $e;function a(l){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,p=0,g=0,m=0,x=0,v=0,_=0,M=0,A=0,S=0,L=0;l.sort(B2);for(let w=0,b=l.length;w<b;w++){let F=l[w],Y=F.color,Q=F.intensity,J=F.distance,se=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)h+=Y.r*Q,u+=Y.g*Q,f+=Y.b*Q;else if(F.isLightProbe){for(let ce=0;ce<9;ce++)n.probe[ce].addScaledVector(F.sh.coefficients[ce],Q);L++}else if(F.isDirectionalLight){let ce=e.get(F);if(ce.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let xe=F.shadow,ie=t.get(F);ie.shadowIntensity=xe.intensity,ie.shadowBias=xe.bias,ie.shadowNormalBias=xe.normalBias,ie.shadowRadius=xe.radius,ie.shadowMapSize=xe.mapSize,n.directionalShadow[d]=ie,n.directionalShadowMap[d]=se,n.directionalShadowMatrix[d]=F.shadow.matrix,v++}n.directional[d]=ce,d++}else if(F.isSpotLight){let ce=e.get(F);ce.position.setFromMatrixPosition(F.matrixWorld),ce.color.copy(Y).multiplyScalar(Q),ce.distance=J,ce.coneCos=Math.cos(F.angle),ce.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),ce.decay=F.decay,n.spot[g]=ce;let xe=F.shadow;if(F.map&&(n.spotLightMap[A]=F.map,A++,xe.updateMatrices(F),F.castShadow&&S++),n.spotLightMatrix[g]=xe.matrix,F.castShadow){let ie=t.get(F);ie.shadowIntensity=xe.intensity,ie.shadowBias=xe.bias,ie.shadowNormalBias=xe.normalBias,ie.shadowRadius=xe.radius,ie.shadowMapSize=xe.mapSize,n.spotShadow[g]=ie,n.spotShadowMap[g]=se,M++}g++}else if(F.isRectAreaLight){let ce=e.get(F);ce.color.copy(Y).multiplyScalar(Q),ce.halfWidth.set(F.width*.5,0,0),ce.halfHeight.set(0,F.height*.5,0),n.rectArea[m]=ce,m++}else if(F.isPointLight){let ce=e.get(F);if(ce.color.copy(F.color).multiplyScalar(F.intensity),ce.distance=F.distance,ce.decay=F.decay,F.castShadow){let xe=F.shadow,ie=t.get(F);ie.shadowIntensity=xe.intensity,ie.shadowBias=xe.bias,ie.shadowNormalBias=xe.normalBias,ie.shadowRadius=xe.radius,ie.shadowMapSize=xe.mapSize,ie.shadowCameraNear=xe.camera.near,ie.shadowCameraFar=xe.camera.far,n.pointShadow[p]=ie,n.pointShadowMap[p]=se,n.pointShadowMatrix[p]=F.shadow.matrix,_++}n.point[p]=ce,p++}else if(F.isHemisphereLight){let ce=e.get(F);ce.skyColor.copy(F.color).multiplyScalar(Q),ce.groundColor.copy(F.groundColor).multiplyScalar(Q),n.hemi[x]=ce,x++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let N=n.hash;(N.directionalLength!==d||N.pointLength!==p||N.spotLength!==g||N.rectAreaLength!==m||N.hemiLength!==x||N.numDirectionalShadows!==v||N.numPointShadows!==_||N.numSpotShadows!==M||N.numSpotMaps!==A||N.numLightProbes!==L)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=m,n.point.length=p,n.hemi.length=x,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=M+A-S,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=L,N.directionalLength=d,N.pointLength=p,N.spotLength=g,N.rectAreaLength=m,N.hemiLength=x,N.numDirectionalShadows=v,N.numPointShadows=_,N.numSpotShadows=M,N.numSpotMaps=A,N.numLightProbes=L,n.version=O2++)}function c(l,h){let u=0,f=0,d=0,p=0,g=0,m=h.matrixWorldInverse;for(let x=0,v=l.length;x<v;x++){let _=l[x];if(_.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),u++}else if(_.isSpotLight){let M=n.spot[d];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let M=n.rectArea[p];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let M=n.hemi[g];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:n}}function td(s){let e=new z2(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function V2(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new td(s),e.set(i,[a])):r>=o.length?(a=new td(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var k2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H2=`uniform sampler2D shadow_pass;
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
}`;function G2(s,e,t){let n=new zs,i=new Me,r=new Me,o=new ct,a=new oa({depthPacking:mu}),c=new aa,l={},h=t.maxTextureSize,u={[An]:qt,[qt]:An,[zt]:zt},f=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:k2,fragmentShader:H2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new ot;p.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ke(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jr;let x=this.type;this.render=function(S,L,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let w=s.getRenderTarget(),b=s.getActiveCubeFace(),F=s.getActiveMipmapLevel(),Y=s.state;Y.setBlending(Gn),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let Q=x!==Hn&&this.type===Hn,J=x===Hn&&this.type!==Hn;for(let se=0,ce=S.length;se<ce;se++){let xe=S[se],ie=xe.shadow;if(ie===void 0){Ve("WebGLShadowMap:",xe,"has no shadow.");continue}if(ie.autoUpdate===!1&&ie.needsUpdate===!1)continue;i.copy(ie.mapSize);let k=ie.getFrameExtents();if(i.multiply(k),r.copy(ie.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/k.x),i.x=r.x*k.x,ie.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/k.y),i.y=r.y*k.y,ie.mapSize.y=r.y)),ie.map===null||Q===!0||J===!0){let D=this.type!==Hn?{minFilter:Dt,magFilter:Dt}:{};ie.map!==null&&ie.map.dispose(),ie.map=new On(i.x,i.y,D),ie.map.texture.name=xe.name+".shadowMap",ie.camera.updateProjectionMatrix()}s.setRenderTarget(ie.map),s.clear();let C=ie.getViewportCount();for(let D=0;D<C;D++){let z=ie.getViewport(D);o.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),Y.viewport(o),ie.updateMatrices(xe,D),n=ie.getFrustum(),M(L,N,ie.camera,xe,this.type)}ie.isPointLightShadow!==!0&&this.type===Hn&&v(ie,N),ie.needsUpdate=!1}x=this.type,m.needsUpdate=!1,s.setRenderTarget(w,b,F)};function v(S,L){let N=e.update(g);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new On(i.x,i.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(L,null,N,f,g,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(L,null,N,d,g,null)}function _(S,L,N,w){let b=null,F=N.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(F!==void 0)b=F;else if(b=N.isPointLight===!0?c:a,s.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let Y=b.uuid,Q=L.uuid,J=l[Y];J===void 0&&(J={},l[Y]=J);let se=J[Q];se===void 0&&(se=b.clone(),J[Q]=se,L.addEventListener("dispose",A)),b=se}if(b.visible=L.visible,b.wireframe=L.wireframe,w===Hn?b.side=L.shadowSide!==null?L.shadowSide:L.side:b.side=L.shadowSide!==null?L.shadowSide:u[L.side],b.alphaMap=L.alphaMap,b.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,b.map=L.map,b.clipShadows=L.clipShadows,b.clippingPlanes=L.clippingPlanes,b.clipIntersection=L.clipIntersection,b.displacementMap=L.displacementMap,b.displacementScale=L.displacementScale,b.displacementBias=L.displacementBias,b.wireframeLinewidth=L.wireframeLinewidth,b.linewidth=L.linewidth,N.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let Y=s.properties.get(b);Y.light=N}return b}function M(S,L,N,w,b){if(S.visible===!1)return;if(S.layers.test(L.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===Hn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,S.matrixWorld);let Q=e.update(S),J=S.material;if(Array.isArray(J)){let se=Q.groups;for(let ce=0,xe=se.length;ce<xe;ce++){let ie=se[ce],k=J[ie.materialIndex];if(k&&k.visible){let C=_(S,k,w,b);S.onBeforeShadow(s,S,L,N,Q,C,ie),s.renderBufferDirect(N,null,Q,C,S,ie),S.onAfterShadow(s,S,L,N,Q,C,ie)}}}else if(J.visible){let se=_(S,J,w,b);S.onBeforeShadow(s,S,L,N,Q,se,null),s.renderBufferDirect(N,null,Q,se,S,null),S.onAfterShadow(s,S,L,N,Q,se,null)}}let Y=S.children;for(let Q=0,J=Y.length;Q<J;Q++)M(Y[Q],L,N,w,b)}function A(S){S.target.removeEventListener("dispose",A);for(let N in l){let w=l[N],b=S.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}var W2={[xa]:ga,[_a]:Ma,[ya]:ba,[zi]:va,[ga]:xa,[Ma]:_a,[ba]:ya,[va]:zi};function X2(s,e){function t(){let q=!1,Ie=new ct,Ee=null,Ae=new ct(0,0,0,0);return{setMask:function(Se){Ee!==Se&&!q&&(s.colorMask(Se,Se,Se,Se),Ee=Se)},setLocked:function(Se){q=Se},setClear:function(Se,ye,Oe,Je,yt){yt===!0&&(Se*=Je,ye*=Je,Oe*=Je),Ie.set(Se,ye,Oe,Je),Ae.equals(Ie)===!1&&(s.clearColor(Se,ye,Oe,Je),Ae.copy(Ie))},reset:function(){q=!1,Ee=null,Ae.set(-1,0,0,0)}}}function n(){let q=!1,Ie=!1,Ee=null,Ae=null,Se=null;return{setReversed:function(ye){if(Ie!==ye){let Oe=e.get("EXT_clip_control");ye?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),Ie=ye;let Je=Se;Se=null,this.setClear(Je)}},getReversed:function(){return Ie},setTest:function(ye){ye?B(s.DEPTH_TEST):$(s.DEPTH_TEST)},setMask:function(ye){Ee!==ye&&!q&&(s.depthMask(ye),Ee=ye)},setFunc:function(ye){if(Ie&&(ye=W2[ye]),Ae!==ye){switch(ye){case xa:s.depthFunc(s.NEVER);break;case ga:s.depthFunc(s.ALWAYS);break;case _a:s.depthFunc(s.LESS);break;case zi:s.depthFunc(s.LEQUAL);break;case ya:s.depthFunc(s.EQUAL);break;case va:s.depthFunc(s.GEQUAL);break;case Ma:s.depthFunc(s.GREATER);break;case ba:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ae=ye}},setLocked:function(ye){q=ye},setClear:function(ye){Se!==ye&&(Ie&&(ye=1-ye),s.clearDepth(ye),Se=ye)},reset:function(){q=!1,Ee=null,Ae=null,Se=null,Ie=!1}}}function i(){let q=!1,Ie=null,Ee=null,Ae=null,Se=null,ye=null,Oe=null,Je=null,yt=null;return{setTest:function(dt){q||(dt?B(s.STENCIL_TEST):$(s.STENCIL_TEST))},setMask:function(dt){Ie!==dt&&!q&&(s.stencilMask(dt),Ie=dt)},setFunc:function(dt,Pn,Mn){(Ee!==dt||Ae!==Pn||Se!==Mn)&&(s.stencilFunc(dt,Pn,Mn),Ee=dt,Ae=Pn,Se=Mn)},setOp:function(dt,Pn,Mn){(ye!==dt||Oe!==Pn||Je!==Mn)&&(s.stencilOp(dt,Pn,Mn),ye=dt,Oe=Pn,Je=Mn)},setLocked:function(dt){q=dt},setClear:function(dt){yt!==dt&&(s.clearStencil(dt),yt=dt)},reset:function(){q=!1,Ie=null,Ee=null,Ae=null,Se=null,ye=null,Oe=null,Je=null,yt=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],p=null,g=!1,m=null,x=null,v=null,_=null,M=null,A=null,S=null,L=new Fe(0,0,0),N=0,w=!1,b=null,F=null,Y=null,Q=null,J=null,se=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ce=!1,xe=0,ie=s.getParameter(s.VERSION);ie.indexOf("WebGL")!==-1?(xe=parseFloat(/^WebGL (\d)/.exec(ie)[1]),ce=xe>=1):ie.indexOf("OpenGL ES")!==-1&&(xe=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),ce=xe>=2);let k=null,C={},D=s.getParameter(s.SCISSOR_BOX),z=s.getParameter(s.VIEWPORT),P=new ct().fromArray(D),G=new ct().fromArray(z);function V(q,Ie,Ee,Ae){let Se=new Uint8Array(4),ye=s.createTexture();s.bindTexture(q,ye),s.texParameteri(q,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(q,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Oe=0;Oe<Ee;Oe++)q===s.TEXTURE_3D||q===s.TEXTURE_2D_ARRAY?s.texImage3D(Ie,0,s.RGBA,1,1,Ae,0,s.RGBA,s.UNSIGNED_BYTE,Se):s.texImage2D(Ie+Oe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Se);return ye}let T={};T[s.TEXTURE_2D]=V(s.TEXTURE_2D,s.TEXTURE_2D,1),T[s.TEXTURE_CUBE_MAP]=V(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),T[s.TEXTURE_2D_ARRAY]=V(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),T[s.TEXTURE_3D]=V(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),B(s.DEPTH_TEST),o.setFunc(zi),ae(!1),O(mc),B(s.CULL_FACE),K(Gn);function B(q){h[q]!==!0&&(s.enable(q),h[q]=!0)}function $(q){h[q]!==!1&&(s.disable(q),h[q]=!1)}function de(q,Ie){return u[q]!==Ie?(s.bindFramebuffer(q,Ie),u[q]=Ie,q===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=Ie),q===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=Ie),!0):!1}function ue(q,Ie){let Ee=d,Ae=!1;if(q){Ee=f.get(Ie),Ee===void 0&&(Ee=[],f.set(Ie,Ee));let Se=q.textures;if(Ee.length!==Se.length||Ee[0]!==s.COLOR_ATTACHMENT0){for(let ye=0,Oe=Se.length;ye<Oe;ye++)Ee[ye]=s.COLOR_ATTACHMENT0+ye;Ee.length=Se.length,Ae=!0}}else Ee[0]!==s.BACK&&(Ee[0]=s.BACK,Ae=!0);Ae&&s.drawBuffers(Ee)}function fe(q){return p!==q?(s.useProgram(q),p=q,!0):!1}let oe={[yi]:s.FUNC_ADD,[Bh]:s.FUNC_SUBTRACT,[zh]:s.FUNC_REVERSE_SUBTRACT};oe[Vh]=s.MIN,oe[kh]=s.MAX;let he={[Hh]:s.ZERO,[Gh]:s.ONE,[Wh]:s.SRC_COLOR,[Wo]:s.SRC_ALPHA,[Jh]:s.SRC_ALPHA_SATURATE,[Zh]:s.DST_COLOR,[qh]:s.DST_ALPHA,[Xh]:s.ONE_MINUS_SRC_COLOR,[Xo]:s.ONE_MINUS_SRC_ALPHA,[Kh]:s.ONE_MINUS_DST_COLOR,[Yh]:s.ONE_MINUS_DST_ALPHA,[$h]:s.CONSTANT_COLOR,[jh]:s.ONE_MINUS_CONSTANT_COLOR,[Qh]:s.CONSTANT_ALPHA,[eu]:s.ONE_MINUS_CONSTANT_ALPHA};function K(q,Ie,Ee,Ae,Se,ye,Oe,Je,yt,dt){if(q===Gn){g===!0&&($(s.BLEND),g=!1);return}if(g===!1&&(B(s.BLEND),g=!0),q!==Oh){if(q!==m||dt!==w){if((x!==yi||M!==yi)&&(s.blendEquation(s.FUNC_ADD),x=yi,M=yi),dt)switch(q){case Bi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case xc:s.blendFunc(s.ONE,s.ONE);break;case gc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case _c:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:tt("WebGLState: Invalid blending: ",q);break}else switch(q){case Bi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case xc:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case gc:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _c:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",q);break}v=null,_=null,A=null,S=null,L.set(0,0,0),N=0,m=q,w=dt}return}Se=Se||Ie,ye=ye||Ee,Oe=Oe||Ae,(Ie!==x||Se!==M)&&(s.blendEquationSeparate(oe[Ie],oe[Se]),x=Ie,M=Se),(Ee!==v||Ae!==_||ye!==A||Oe!==S)&&(s.blendFuncSeparate(he[Ee],he[Ae],he[ye],he[Oe]),v=Ee,_=Ae,A=ye,S=Oe),(Je.equals(L)===!1||yt!==N)&&(s.blendColor(Je.r,Je.g,Je.b,yt),L.copy(Je),N=yt),m=q,w=!1}function E(q,Ie){q.side===zt?$(s.CULL_FACE):B(s.CULL_FACE);let Ee=q.side===qt;Ie&&(Ee=!Ee),ae(Ee),q.blending===Bi&&q.transparent===!1?K(Gn):K(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);let Ae=q.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),X(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?B(s.SAMPLE_ALPHA_TO_COVERAGE):$(s.SAMPLE_ALPHA_TO_COVERAGE)}function ae(q){b!==q&&(q?s.frontFace(s.CW):s.frontFace(s.CCW),b=q)}function O(q){q!==Uh?(B(s.CULL_FACE),q!==F&&(q===mc?s.cullFace(s.BACK):q===Nh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):$(s.CULL_FACE),F=q}function H(q){q!==Y&&(ce&&s.lineWidth(q),Y=q)}function X(q,Ie,Ee){q?(B(s.POLYGON_OFFSET_FILL),(Q!==Ie||J!==Ee)&&(s.polygonOffset(Ie,Ee),Q=Ie,J=Ee)):$(s.POLYGON_OFFSET_FILL)}function Z(q){q?B(s.SCISSOR_TEST):$(s.SCISSOR_TEST)}function le(q){q===void 0&&(q=s.TEXTURE0+se-1),k!==q&&(s.activeTexture(q),k=q)}function ge(q,Ie,Ee){Ee===void 0&&(k===null?Ee=s.TEXTURE0+se-1:Ee=k);let Ae=C[Ee];Ae===void 0&&(Ae={type:void 0,texture:void 0},C[Ee]=Ae),(Ae.type!==q||Ae.texture!==Ie)&&(k!==Ee&&(s.activeTexture(Ee),k=Ee),s.bindTexture(q,Ie||T[q]),Ae.type=q,Ae.texture=Ie)}function R(){let q=C[k];q!==void 0&&q.type!==void 0&&(s.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function y(){try{s.compressedTexImage2D(...arguments)}catch(q){q("WebGLState:",q)}}function W(){try{s.compressedTexImage3D(...arguments)}catch(q){q("WebGLState:",q)}}function re(){try{s.texSubImage2D(...arguments)}catch(q){q("WebGLState:",q)}}function te(){try{s.texSubImage3D(...arguments)}catch(q){q("WebGLState:",q)}}function j(){try{s.compressedTexSubImage2D(...arguments)}catch(q){q("WebGLState:",q)}}function Te(){try{s.compressedTexSubImage3D(...arguments)}catch(q){q("WebGLState:",q)}}function ve(){try{s.texStorage2D(...arguments)}catch(q){q("WebGLState:",q)}}function Pe(){try{s.texStorage3D(...arguments)}catch(q){q("WebGLState:",q)}}function Re(){try{s.texImage2D(...arguments)}catch(q){q("WebGLState:",q)}}function _e(){try{s.texImage3D(...arguments)}catch(q){q("WebGLState:",q)}}function be(q){P.equals(q)===!1&&(s.scissor(q.x,q.y,q.z,q.w),P.copy(q))}function ze(q){G.equals(q)===!1&&(s.viewport(q.x,q.y,q.z,q.w),G.copy(q))}function He(q,Ie){let Ee=l.get(Ie);Ee===void 0&&(Ee=new WeakMap,l.set(Ie,Ee));let Ae=Ee.get(q);Ae===void 0&&(Ae=s.getUniformBlockIndex(Ie,q.name),Ee.set(q,Ae))}function De(q,Ie){let Ae=l.get(Ie).get(q);c.get(Ie)!==Ae&&(s.uniformBlockBinding(Ie,Ae,q.__bindingPointIndex),c.set(Ie,Ae))}function Ke(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},k=null,C={},u={},f=new WeakMap,d=[],p=null,g=!1,m=null,x=null,v=null,_=null,M=null,A=null,S=null,L=new Fe(0,0,0),N=0,w=!1,b=null,F=null,Y=null,Q=null,J=null,P.set(0,0,s.canvas.width,s.canvas.height),G.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:B,disable:$,bindFramebuffer:de,drawBuffers:ue,useProgram:fe,setBlending:K,setMaterial:E,setFlipSided:ae,setCullFace:O,setLineWidth:H,setPolygonOffset:X,setScissorTest:Z,activeTexture:le,bindTexture:ge,unbindTexture:R,compressedTexImage2D:y,compressedTexImage3D:W,texImage2D:Re,texImage3D:_e,updateUBOMapping:He,uniformBlockBinding:De,texStorage2D:ve,texStorage3D:Pe,texSubImage2D:re,texSubImage3D:te,compressedTexSubImage2D:j,compressedTexSubImage3D:Te,scissor:be,viewport:ze,reset:Ke}}function q2(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Me,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,y){return d?new OffscreenCanvas(R,y):Ps("canvas")}function g(R,y,W){let re=1,te=ge(R);if((te.width>W||te.height>W)&&(re=W/Math.max(te.width,te.height)),re<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let j=Math.floor(re*te.width),Te=Math.floor(re*te.height);u===void 0&&(u=p(j,Te));let ve=y?p(j,Te):u;return ve.width=j,ve.height=Te,ve.getContext("2d").drawImage(R,0,0,j,Te),Ve("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+j+"x"+Te+")."),ve}else return"data"in R&&Ve("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),R;return R}function m(R){return R.generateMipmaps}function x(R){s.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(R,y,W,re,te=!1){if(R!==null){if(s[R]!==void 0)return s[R];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let j=y;if(y===s.RED&&(W===s.FLOAT&&(j=s.R32F),W===s.HALF_FLOAT&&(j=s.R16F),W===s.UNSIGNED_BYTE&&(j=s.R8)),y===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(j=s.R8UI),W===s.UNSIGNED_SHORT&&(j=s.R16UI),W===s.UNSIGNED_INT&&(j=s.R32UI),W===s.BYTE&&(j=s.R8I),W===s.SHORT&&(j=s.R16I),W===s.INT&&(j=s.R32I)),y===s.RG&&(W===s.FLOAT&&(j=s.RG32F),W===s.HALF_FLOAT&&(j=s.RG16F),W===s.UNSIGNED_BYTE&&(j=s.RG8)),y===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(j=s.RG8UI),W===s.UNSIGNED_SHORT&&(j=s.RG16UI),W===s.UNSIGNED_INT&&(j=s.RG32UI),W===s.BYTE&&(j=s.RG8I),W===s.SHORT&&(j=s.RG16I),W===s.INT&&(j=s.RG32I)),y===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(j=s.RGB8UI),W===s.UNSIGNED_SHORT&&(j=s.RGB16UI),W===s.UNSIGNED_INT&&(j=s.RGB32UI),W===s.BYTE&&(j=s.RGB8I),W===s.SHORT&&(j=s.RGB16I),W===s.INT&&(j=s.RGB32I)),y===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),W===s.UNSIGNED_INT&&(j=s.RGBA32UI),W===s.BYTE&&(j=s.RGBA8I),W===s.SHORT&&(j=s.RGBA16I),W===s.INT&&(j=s.RGBA32I)),y===s.RGB&&(W===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(j=s.R11F_G11F_B10F)),y===s.RGBA){let Te=te?gr:st.getTransfer(re);W===s.FLOAT&&(j=s.RGBA32F),W===s.HALF_FLOAT&&(j=s.RGBA16F),W===s.UNSIGNED_BYTE&&(j=Te===ut?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function M(R,y){let W;return R?y===null||y===Si||y===Ys?W=s.DEPTH24_STENCIL8:y===_n?W=s.DEPTH32F_STENCIL8:y===qs&&(W=s.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Si||y===Ys?W=s.DEPTH_COMPONENT24:y===_n?W=s.DEPTH_COMPONENT32F:y===qs&&(W=s.DEPTH_COMPONENT16),W}function A(R,y){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Dt&&R.minFilter!==Ut?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function S(R){let y=R.target;y.removeEventListener("dispose",S),N(y),y.isVideoTexture&&h.delete(y)}function L(R){let y=R.target;y.removeEventListener("dispose",L),b(y)}function N(R){let y=n.get(R);if(y.__webglInit===void 0)return;let W=R.source,re=f.get(W);if(re){let te=re[y.__cacheKey];te.usedTimes--,te.usedTimes===0&&w(R),Object.keys(re).length===0&&f.delete(W)}n.remove(R)}function w(R){let y=n.get(R);s.deleteTexture(y.__webglTexture);let W=R.source,re=f.get(W);delete re[y.__cacheKey],o.memory.textures--}function b(R){let y=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(y.__webglFramebuffer[re]))for(let te=0;te<y.__webglFramebuffer[re].length;te++)s.deleteFramebuffer(y.__webglFramebuffer[re][te]);else s.deleteFramebuffer(y.__webglFramebuffer[re]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[re])}else{if(Array.isArray(y.__webglFramebuffer))for(let re=0;re<y.__webglFramebuffer.length;re++)s.deleteFramebuffer(y.__webglFramebuffer[re]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let re=0;re<y.__webglColorRenderbuffer.length;re++)y.__webglColorRenderbuffer[re]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[re]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let W=R.textures;for(let re=0,te=W.length;re<te;re++){let j=n.get(W[re]);j.__webglTexture&&(s.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(W[re])}n.remove(R)}let F=0;function Y(){F=0}function Q(){let R=F;return R>=i.maxTextures&&Ve("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),F+=1,R}function J(R){let y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function se(R,y){let W=n.get(R);if(R.isVideoTexture&&Z(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){let re=R.image;if(re===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{T(W,R,y);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+y)}function ce(R,y){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){T(W,R,y);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+y)}function xe(R,y){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){T(W,R,y);return}t.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+y)}function ie(R,y){let W=n.get(R);if(R.version>0&&W.__version!==R.version){B(W,R,y);return}t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+y)}let k={[Nn]:s.REPEAT,[fn]:s.CLAMP_TO_EDGE,[Cs]:s.MIRRORED_REPEAT},C={[Dt]:s.NEAREST,[Ea]:s.NEAREST_MIPMAP_NEAREST,[is]:s.NEAREST_MIPMAP_LINEAR,[Ut]:s.LINEAR,[Xs]:s.LINEAR_MIPMAP_NEAREST,[Rn]:s.LINEAR_MIPMAP_LINEAR},D={[gu]:s.NEVER,[Su]:s.ALWAYS,[_u]:s.LESS,[Cc]:s.LEQUAL,[yu]:s.EQUAL,[bu]:s.GEQUAL,[vu]:s.GREATER,[Mu]:s.NOTEQUAL};function z(R,y){if(y.type===_n&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Ut||y.magFilter===Xs||y.magFilter===is||y.magFilter===Rn||y.minFilter===Ut||y.minFilter===Xs||y.minFilter===is||y.minFilter===Rn)&&Ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,k[y.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,k[y.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,k[y.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,C[y.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,C[y.minFilter]),y.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,D[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Dt||y.minFilter!==is&&y.minFilter!==Rn||y.type===_n&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");s.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function P(R,y){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",S));let re=y.source,te=f.get(re);te===void 0&&(te={},f.set(re,te));let j=J(y);if(j!==R.__cacheKey){te[j]===void 0&&(te[j]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,W=!0),te[j].usedTimes++;let Te=te[R.__cacheKey];Te!==void 0&&(te[R.__cacheKey].usedTimes--,Te.usedTimes===0&&w(y)),R.__cacheKey=j,R.__webglTexture=te[j].texture}return W}function G(R,y,W){return Math.floor(Math.floor(R/W)/y)}function V(R,y,W,re){let j=R.updateRanges;if(j.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,y.width,y.height,W,re,y.data);else{j.sort((_e,be)=>_e.start-be.start);let Te=0;for(let _e=1;_e<j.length;_e++){let be=j[Te],ze=j[_e],He=be.start+be.count,De=G(ze.start,y.width,4),Ke=G(be.start,y.width,4);ze.start<=He+1&&De===Ke&&G(ze.start+ze.count-1,y.width,4)===De?be.count=Math.max(be.count,ze.start+ze.count-be.start):(++Te,j[Te]=ze)}j.length=Te+1;let ve=s.getParameter(s.UNPACK_ROW_LENGTH),Pe=s.getParameter(s.UNPACK_SKIP_PIXELS),Re=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,y.width);for(let _e=0,be=j.length;_e<be;_e++){let ze=j[_e],He=Math.floor(ze.start/4),De=Math.ceil(ze.count/4),Ke=He%y.width,q=Math.floor(He/y.width),Ie=De,Ee=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ke),s.pixelStorei(s.UNPACK_SKIP_ROWS,q),t.texSubImage2D(s.TEXTURE_2D,0,Ke,q,Ie,Ee,W,re,y.data)}R.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ve),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Pe),s.pixelStorei(s.UNPACK_SKIP_ROWS,Re)}}function T(R,y,W){let re=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(re=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(re=s.TEXTURE_3D);let te=P(R,y),j=y.source;t.bindTexture(re,R.__webglTexture,s.TEXTURE0+W);let Te=n.get(j);if(j.version!==Te.__version||te===!0){t.activeTexture(s.TEXTURE0+W);let ve=st.getPrimaries(st.workingColorSpace),Pe=y.colorSpace===li?null:st.getPrimaries(y.colorSpace),Re=y.colorSpace===li||ve===Pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let _e=g(y.image,!1,i.maxTextureSize);_e=le(y,_e);let be=r.convert(y.format,y.colorSpace),ze=r.convert(y.type),He=_(y.internalFormat,be,ze,y.colorSpace,y.isVideoTexture);z(re,y);let De,Ke=y.mipmaps,q=y.isVideoTexture!==!0,Ie=Te.__version===void 0||te===!0,Ee=j.dataReady,Ae=A(y,_e);if(y.isDepthTexture)He=M(y.format===Zs,y.type),Ie&&(q?t.texStorage2D(s.TEXTURE_2D,1,He,_e.width,_e.height):t.texImage2D(s.TEXTURE_2D,0,He,_e.width,_e.height,0,be,ze,null));else if(y.isDataTexture)if(Ke.length>0){q&&Ie&&t.texStorage2D(s.TEXTURE_2D,Ae,He,Ke[0].width,Ke[0].height);for(let Se=0,ye=Ke.length;Se<ye;Se++)De=Ke[Se],q?Ee&&t.texSubImage2D(s.TEXTURE_2D,Se,0,0,De.width,De.height,be,ze,De.data):t.texImage2D(s.TEXTURE_2D,Se,He,De.width,De.height,0,be,ze,De.data);y.generateMipmaps=!1}else q?(Ie&&t.texStorage2D(s.TEXTURE_2D,Ae,He,_e.width,_e.height),Ee&&V(y,_e,be,ze)):t.texImage2D(s.TEXTURE_2D,0,He,_e.width,_e.height,0,be,ze,_e.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){q&&Ie&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ae,He,Ke[0].width,Ke[0].height,_e.depth);for(let Se=0,ye=Ke.length;Se<ye;Se++)if(De=Ke[Se],y.format!==hn)if(be!==null)if(q){if(Ee)if(y.layerUpdates.size>0){let Oe=Bc(De.width,De.height,y.format,y.type);for(let Je of y.layerUpdates){let yt=De.data.subarray(Je*Oe/De.data.BYTES_PER_ELEMENT,(Je+1)*Oe/De.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Se,0,0,Je,De.width,De.height,1,be,yt)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Se,0,0,0,De.width,De.height,_e.depth,be,De.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Se,He,De.width,De.height,_e.depth,0,De.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?Ee&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Se,0,0,0,De.width,De.height,_e.depth,be,ze,De.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Se,He,De.width,De.height,_e.depth,0,be,ze,De.data)}else{q&&Ie&&t.texStorage2D(s.TEXTURE_2D,Ae,He,Ke[0].width,Ke[0].height);for(let Se=0,ye=Ke.length;Se<ye;Se++)De=Ke[Se],y.format!==hn?be!==null?q?Ee&&t.compressedTexSubImage2D(s.TEXTURE_2D,Se,0,0,De.width,De.height,be,De.data):t.compressedTexImage2D(s.TEXTURE_2D,Se,He,De.width,De.height,0,De.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?Ee&&t.texSubImage2D(s.TEXTURE_2D,Se,0,0,De.width,De.height,be,ze,De.data):t.texImage2D(s.TEXTURE_2D,Se,He,De.width,De.height,0,be,ze,De.data)}else if(y.isDataArrayTexture)if(q){if(Ie&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ae,He,_e.width,_e.height,_e.depth),Ee)if(y.layerUpdates.size>0){let Se=Bc(_e.width,_e.height,y.format,y.type);for(let ye of y.layerUpdates){let Oe=_e.data.subarray(ye*Se/_e.data.BYTES_PER_ELEMENT,(ye+1)*Se/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ye,_e.width,_e.height,1,be,ze,Oe)}y.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,be,ze,_e.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,He,_e.width,_e.height,_e.depth,0,be,ze,_e.data);else if(y.isData3DTexture)q?(Ie&&t.texStorage3D(s.TEXTURE_3D,Ae,He,_e.width,_e.height,_e.depth),Ee&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,be,ze,_e.data)):t.texImage3D(s.TEXTURE_3D,0,He,_e.width,_e.height,_e.depth,0,be,ze,_e.data);else if(y.isFramebufferTexture){if(Ie)if(q)t.texStorage2D(s.TEXTURE_2D,Ae,He,_e.width,_e.height);else{let Se=_e.width,ye=_e.height;for(let Oe=0;Oe<Ae;Oe++)t.texImage2D(s.TEXTURE_2D,Oe,He,Se,ye,0,be,ze,null),Se>>=1,ye>>=1}}else if(Ke.length>0){if(q&&Ie){let Se=ge(Ke[0]);t.texStorage2D(s.TEXTURE_2D,Ae,He,Se.width,Se.height)}for(let Se=0,ye=Ke.length;Se<ye;Se++)De=Ke[Se],q?Ee&&t.texSubImage2D(s.TEXTURE_2D,Se,0,0,be,ze,De):t.texImage2D(s.TEXTURE_2D,Se,He,be,ze,De);y.generateMipmaps=!1}else if(q){if(Ie){let Se=ge(_e);t.texStorage2D(s.TEXTURE_2D,Ae,He,Se.width,Se.height)}Ee&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,be,ze,_e)}else t.texImage2D(s.TEXTURE_2D,0,He,be,ze,_e);m(y)&&x(re),Te.__version=j.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function B(R,y,W){if(y.image.length!==6)return;let re=P(R,y),te=y.source;t.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+W);let j=n.get(te);if(te.version!==j.__version||re===!0){t.activeTexture(s.TEXTURE0+W);let Te=st.getPrimaries(st.workingColorSpace),ve=y.colorSpace===li?null:st.getPrimaries(y.colorSpace),Pe=y.colorSpace===li||Te===ve?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let Re=y.isCompressedTexture||y.image[0].isCompressedTexture,_e=y.image[0]&&y.image[0].isDataTexture,be=[];for(let ye=0;ye<6;ye++)!Re&&!_e?be[ye]=g(y.image[ye],!0,i.maxCubemapSize):be[ye]=_e?y.image[ye].image:y.image[ye],be[ye]=le(y,be[ye]);let ze=be[0],He=r.convert(y.format,y.colorSpace),De=r.convert(y.type),Ke=_(y.internalFormat,He,De,y.colorSpace),q=y.isVideoTexture!==!0,Ie=j.__version===void 0||re===!0,Ee=te.dataReady,Ae=A(y,ze);z(s.TEXTURE_CUBE_MAP,y);let Se;if(Re){q&&Ie&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ae,Ke,ze.width,ze.height);for(let ye=0;ye<6;ye++){Se=be[ye].mipmaps;for(let Oe=0;Oe<Se.length;Oe++){let Je=Se[Oe];y.format!==hn?He!==null?q?Ee&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Oe,0,0,Je.width,Je.height,He,Je.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Oe,Ke,Je.width,Je.height,0,Je.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Oe,0,0,Je.width,Je.height,He,De,Je.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Oe,Ke,Je.width,Je.height,0,He,De,Je.data)}}}else{if(Se=y.mipmaps,q&&Ie){Se.length>0&&Ae++;let ye=ge(be[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ae,Ke,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(_e){q?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,be[ye].width,be[ye].height,He,De,be[ye].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Ke,be[ye].width,be[ye].height,0,He,De,be[ye].data);for(let Oe=0;Oe<Se.length;Oe++){let yt=Se[Oe].image[ye].image;q?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Oe+1,0,0,yt.width,yt.height,He,De,yt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Oe+1,Ke,yt.width,yt.height,0,He,De,yt.data)}}else{q?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,He,De,be[ye]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Ke,He,De,be[ye]);for(let Oe=0;Oe<Se.length;Oe++){let Je=Se[Oe];q?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Oe+1,0,0,He,De,Je.image[ye]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Oe+1,Ke,He,De,Je.image[ye])}}}m(y)&&x(s.TEXTURE_CUBE_MAP),j.__version=te.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function $(R,y,W,re,te,j){let Te=r.convert(W.format,W.colorSpace),ve=r.convert(W.type),Pe=_(W.internalFormat,Te,ve,W.colorSpace),Re=n.get(y),_e=n.get(W);if(_e.__renderTarget=y,!Re.__hasExternalTextures){let be=Math.max(1,y.width>>j),ze=Math.max(1,y.height>>j);te===s.TEXTURE_3D||te===s.TEXTURE_2D_ARRAY?t.texImage3D(te,j,Pe,be,ze,y.depth,0,Te,ve,null):t.texImage2D(te,j,Pe,be,ze,0,Te,ve,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),X(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,re,te,_e.__webglTexture,0,H(y)):(te===s.TEXTURE_2D||te>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,re,te,_e.__webglTexture,j),t.bindFramebuffer(s.FRAMEBUFFER,null)}function de(R,y,W){if(s.bindRenderbuffer(s.RENDERBUFFER,R),y.depthBuffer){let re=y.depthTexture,te=re&&re.isDepthTexture?re.type:null,j=M(y.stencilBuffer,te),Te=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=H(y);X(y)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ve,j,y.width,y.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,ve,j,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,j,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Te,s.RENDERBUFFER,R)}else{let re=y.textures;for(let te=0;te<re.length;te++){let j=re[te],Te=r.convert(j.format,j.colorSpace),ve=r.convert(j.type),Pe=_(j.internalFormat,Te,ve,j.colorSpace),Re=H(y);W&&X(y)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Re,Pe,y.width,y.height):X(y)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Re,Pe,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,Pe,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ue(R,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let re=n.get(y.depthTexture);re.__renderTarget=y,(!re.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),se(y.depthTexture,0);let te=re.__webglTexture,j=H(y);if(y.depthTexture.format===Is)X(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,te,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,te,0);else if(y.depthTexture.format===Zs)X(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,te,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function fe(R){let y=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){let re=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),re){let te=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,re.removeEventListener("dispose",te)};re.addEventListener("dispose",te),y.__depthDisposeCallback=te}y.__boundDepthTexture=re}if(R.depthTexture&&!y.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let re=R.texture.mipmaps;re&&re.length>0?ue(y.__webglFramebuffer[0],R):ue(y.__webglFramebuffer,R)}else if(W){y.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[re]),y.__webglDepthbuffer[re]===void 0)y.__webglDepthbuffer[re]=s.createRenderbuffer(),de(y.__webglDepthbuffer[re],R,!1);else{let te=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=y.__webglDepthbuffer[re];s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,j)}}else{let re=R.texture.mipmaps;if(re&&re.length>0?t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),de(y.__webglDepthbuffer,R,!1);else{let te=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,j)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function oe(R,y,W){let re=n.get(R);y!==void 0&&$(re.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&fe(R)}function he(R){let y=R.texture,W=n.get(R),re=n.get(y);R.addEventListener("dispose",L);let te=R.textures,j=R.isWebGLCubeRenderTarget===!0,Te=te.length>1;if(Te||(re.__webglTexture===void 0&&(re.__webglTexture=s.createTexture()),re.__version=y.version,o.memory.textures++),j){W.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(y.mipmaps&&y.mipmaps.length>0){W.__webglFramebuffer[ve]=[];for(let Pe=0;Pe<y.mipmaps.length;Pe++)W.__webglFramebuffer[ve][Pe]=s.createFramebuffer()}else W.__webglFramebuffer[ve]=s.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){W.__webglFramebuffer=[];for(let ve=0;ve<y.mipmaps.length;ve++)W.__webglFramebuffer[ve]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(Te)for(let ve=0,Pe=te.length;ve<Pe;ve++){let Re=n.get(te[ve]);Re.__webglTexture===void 0&&(Re.__webglTexture=s.createTexture(),o.memory.textures++)}if(R.samples>0&&X(R)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ve=0;ve<te.length;ve++){let Pe=te[ve];W.__webglColorRenderbuffer[ve]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[ve]);let Re=r.convert(Pe.format,Pe.colorSpace),_e=r.convert(Pe.type),be=_(Pe.internalFormat,Re,_e,Pe.colorSpace,R.isXRRenderTarget===!0),ze=H(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,ze,be,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.RENDERBUFFER,W.__webglColorRenderbuffer[ve])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),de(W.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(j){t.bindTexture(s.TEXTURE_CUBE_MAP,re.__webglTexture),z(s.TEXTURE_CUBE_MAP,y);for(let ve=0;ve<6;ve++)if(y.mipmaps&&y.mipmaps.length>0)for(let Pe=0;Pe<y.mipmaps.length;Pe++)$(W.__webglFramebuffer[ve][Pe],R,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Pe);else $(W.__webglFramebuffer[ve],R,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);m(y)&&x(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let ve=0,Pe=te.length;ve<Pe;ve++){let Re=te[ve],_e=n.get(Re),be=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(be=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(be,_e.__webglTexture),z(be,Re),$(W.__webglFramebuffer,R,Re,s.COLOR_ATTACHMENT0+ve,be,0),m(Re)&&x(be)}t.unbindTexture()}else{let ve=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ve=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ve,re.__webglTexture),z(ve,y),y.mipmaps&&y.mipmaps.length>0)for(let Pe=0;Pe<y.mipmaps.length;Pe++)$(W.__webglFramebuffer[Pe],R,y,s.COLOR_ATTACHMENT0,ve,Pe);else $(W.__webglFramebuffer,R,y,s.COLOR_ATTACHMENT0,ve,0);m(y)&&x(ve),t.unbindTexture()}R.depthBuffer&&fe(R)}function K(R){let y=R.textures;for(let W=0,re=y.length;W<re;W++){let te=y[W];if(m(te)){let j=v(R),Te=n.get(te).__webglTexture;t.bindTexture(j,Te),x(j),t.unbindTexture()}}}let E=[],ae=[];function O(R){if(R.samples>0){if(X(R)===!1){let y=R.textures,W=R.width,re=R.height,te=s.COLOR_BUFFER_BIT,j=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Te=n.get(R),ve=y.length>1;if(ve)for(let Re=0;Re<y.length;Re++)t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);let Pe=R.texture.mipmaps;Pe&&Pe.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Re=0;Re<y.length;Re++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(te|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(te|=s.STENCIL_BUFFER_BIT)),ve){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Te.__webglColorRenderbuffer[Re]);let _e=n.get(y[Re]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,_e,0)}s.blitFramebuffer(0,0,W,re,0,0,W,re,te,s.NEAREST),c===!0&&(E.length=0,ae.length=0,E.push(s.COLOR_ATTACHMENT0+Re),R.depthBuffer&&R.resolveDepthBuffer===!1&&(E.push(j),ae.push(j),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,ae)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,E))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ve)for(let Re=0;Re<y.length;Re++){t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.RENDERBUFFER,Te.__webglColorRenderbuffer[Re]);let _e=n.get(y[Re]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.TEXTURE_2D,_e,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let y=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function H(R){return Math.min(i.maxSamples,R.samples)}function X(R){let y=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Z(R){let y=o.render.frame;h.get(R)!==y&&(h.set(R,y),R.update())}function le(R,y){let W=R.colorSpace,re=R.format,te=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Nt&&W!==li&&(st.getTransfer(W)===ut?(re!==hn||te!==Cn)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",W)),y}function ge(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=Q,this.resetTextureUnits=Y,this.setTexture2D=se,this.setTexture2DArray=ce,this.setTexture3D=xe,this.setTextureCube=ie,this.rebindTextures=oe,this.setupRenderTarget=he,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=O,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=$,this.useMultisampledRTT=X}function Y2(s,e){function t(n,i=li){let r,o=st.getTransfer(i);if(n===Cn)return s.UNSIGNED_BYTE;if(n===Ra)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ca)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Sc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Tc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mc)return s.BYTE;if(n===bc)return s.SHORT;if(n===qs)return s.UNSIGNED_SHORT;if(n===Aa)return s.INT;if(n===Si)return s.UNSIGNED_INT;if(n===_n)return s.FLOAT;if(n===ss)return s.HALF_FLOAT;if(n===wc)return s.ALPHA;if(n===Ec)return s.RGB;if(n===hn)return s.RGBA;if(n===Is)return s.DEPTH_COMPONENT;if(n===Zs)return s.DEPTH_STENCIL;if(n===Ia)return s.RED;if(n===Pa)return s.RED_INTEGER;if(n===La)return s.RG;if(n===Da)return s.RG_INTEGER;if(n===Ua)return s.RGBA_INTEGER;if(n===jr||n===Qr||n===eo||n===to)if(o===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Na||n===Fa||n===Oa||n===Ba)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Na)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Oa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ba)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===za||n===Va||n===ka)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===za||n===Va)return o===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ka)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ha||n===Ga||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===Ka||n===Ja||n===$a||n===ja||n===Qa||n===e0||n===t0)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ha)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ga)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wa)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xa)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qa)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ya)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Za)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ka)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ja)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$a)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ja)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qa)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===e0)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===t0)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===n0||n===i0||n===s0)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===n0)return o===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===i0)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===s0)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===r0||n===o0||n===a0||n===c0)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===r0)return r.COMPRESSED_RED_RGTC1_EXT;if(n===o0)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===a0)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===c0)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ys?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Z2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,K2=`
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

}`,Jc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ir(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new mn({vertexShader:Z2,fragmentShader:K2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ke(new cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$c=class extends Fn{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null,g=typeof XRWebGLBinding<"u",m=new Jc,x={},v=t.getContextAttributes(),_=null,M=null,A=[],S=[],L=new Me,N=null,w=new Rt;w.viewport=new ct;let b=new Rt;b.viewport=new ct;let F=[w,b],Y=new fa,Q=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(T){let B=A[T];return B===void 0&&(B=new Ns,A[T]=B),B.getTargetRaySpace()},this.getControllerGrip=function(T){let B=A[T];return B===void 0&&(B=new Ns,A[T]=B),B.getGripSpace()},this.getHand=function(T){let B=A[T];return B===void 0&&(B=new Ns,A[T]=B),B.getHandSpace()};function se(T){let B=S.indexOf(T.inputSource);if(B===-1)return;let $=A[B];$!==void 0&&($.update(T.inputSource,T.frame,l||o),$.dispatchEvent({type:T.type,data:T.inputSource}))}function ce(){i.removeEventListener("select",se),i.removeEventListener("selectstart",se),i.removeEventListener("selectend",se),i.removeEventListener("squeeze",se),i.removeEventListener("squeezestart",se),i.removeEventListener("squeezeend",se),i.removeEventListener("end",ce),i.removeEventListener("inputsourceschange",xe);for(let T=0;T<A.length;T++){let B=S[T];B!==null&&(S[T]=null,A[T].disconnect(B))}Q=null,J=null,m.reset();for(let T in x)delete x[T];e.setRenderTarget(_),d=null,f=null,u=null,i=null,M=null,V.stop(),n.isPresenting=!1,e.setPixelRatio(N),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(T){r=T,n.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(T){a=T,n.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(T){l=T},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(T){if(i=T,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",se),i.addEventListener("selectstart",se),i.addEventListener("selectend",se),i.addEventListener("squeeze",se),i.addEventListener("squeezestart",se),i.addEventListener("squeezeend",se),i.addEventListener("end",ce),i.addEventListener("inputsourceschange",xe),v.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(L),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,de=null,ue=null;v.depth&&(ue=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=v.stencil?Zs:Is,de=v.stencil?Ys:Si);let fe={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(fe),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new On(f.textureWidth,f.textureHeight,{format:hn,type:Cn,depthTexture:new Cr(f.textureWidth,f.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let $={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,$),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new On(d.framebufferWidth,d.framebufferHeight,{format:hn,type:Cn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),V.setContext(i),V.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function xe(T){for(let B=0;B<T.removed.length;B++){let $=T.removed[B],de=S.indexOf($);de>=0&&(S[de]=null,A[de].disconnect($))}for(let B=0;B<T.added.length;B++){let $=T.added[B],de=S.indexOf($);if(de===-1){for(let fe=0;fe<A.length;fe++)if(fe>=S.length){S.push($),de=fe;break}else if(S[fe]===null){S[fe]=$,de=fe;break}if(de===-1)break}let ue=A[de];ue&&ue.connect($)}}let ie=new U,k=new U;function C(T,B,$){ie.setFromMatrixPosition(B.matrixWorld),k.setFromMatrixPosition($.matrixWorld);let de=ie.distanceTo(k),ue=B.projectionMatrix.elements,fe=$.projectionMatrix.elements,oe=ue[14]/(ue[10]-1),he=ue[14]/(ue[10]+1),K=(ue[9]+1)/ue[5],E=(ue[9]-1)/ue[5],ae=(ue[8]-1)/ue[0],O=(fe[8]+1)/fe[0],H=oe*ae,X=oe*O,Z=de/(-ae+O),le=Z*-ae;if(B.matrixWorld.decompose(T.position,T.quaternion,T.scale),T.translateX(le),T.translateZ(Z),T.matrixWorld.compose(T.position,T.quaternion,T.scale),T.matrixWorldInverse.copy(T.matrixWorld).invert(),ue[10]===-1)T.projectionMatrix.copy(B.projectionMatrix),T.projectionMatrixInverse.copy(B.projectionMatrixInverse);else{let ge=oe+Z,R=he+Z,y=H-le,W=X+(de-le),re=K*he/R*ge,te=E*he/R*ge;T.projectionMatrix.makePerspective(y,W,re,te,ge,R),T.projectionMatrixInverse.copy(T.projectionMatrix).invert()}}function D(T,B){B===null?T.matrixWorld.copy(T.matrix):T.matrixWorld.multiplyMatrices(B.matrixWorld,T.matrix),T.matrixWorldInverse.copy(T.matrixWorld).invert()}this.updateCamera=function(T){if(i===null)return;let B=T.near,$=T.far;m.texture!==null&&(m.depthNear>0&&(B=m.depthNear),m.depthFar>0&&($=m.depthFar)),Y.near=b.near=w.near=B,Y.far=b.far=w.far=$,(Q!==Y.near||J!==Y.far)&&(i.updateRenderState({depthNear:Y.near,depthFar:Y.far}),Q=Y.near,J=Y.far),Y.layers.mask=T.layers.mask|6,w.layers.mask=Y.layers.mask&3,b.layers.mask=Y.layers.mask&5;let de=T.parent,ue=Y.cameras;D(Y,de);for(let fe=0;fe<ue.length;fe++)D(ue[fe],de);ue.length===2?C(Y,w,b):Y.projectionMatrix.copy(w.projectionMatrix),z(T,Y,de)};function z(T,B,$){$===null?T.matrix.copy(B.matrixWorld):(T.matrix.copy($.matrixWorld),T.matrix.invert(),T.matrix.multiply(B.matrixWorld)),T.matrix.decompose(T.position,T.quaternion,T.scale),T.updateMatrixWorld(!0),T.projectionMatrix.copy(B.projectionMatrix),T.projectionMatrixInverse.copy(B.projectionMatrixInverse),T.isPerspectiveCamera&&(T.fov=Hi*2*Math.atan(1/T.projectionMatrix.elements[5]),T.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(T){c=T,f!==null&&(f.fixedFoveation=T),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=T)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(Y)},this.getCameraTexture=function(T){return x[T]};let P=null;function G(T,B){if(h=B.getViewerPose(l||o),p=B,h!==null){let $=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let de=!1;$.length!==Y.cameras.length&&(Y.cameras.length=0,de=!0);for(let he=0;he<$.length;he++){let K=$[he],E=null;if(d!==null)E=d.getViewport(K);else{let O=u.getViewSubImage(f,K);E=O.viewport,he===0&&(e.setRenderTargetTextures(M,O.colorTexture,O.depthStencilTexture),e.setRenderTarget(M))}let ae=F[he];ae===void 0&&(ae=new Rt,ae.layers.enable(he),ae.viewport=new ct,F[he]=ae),ae.matrix.fromArray(K.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(K.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(E.x,E.y,E.width,E.height),he===0&&(Y.matrix.copy(ae.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),de===!0&&Y.cameras.push(ae)}let ue=i.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let he=u.getDepthInformation($[0]);he&&he.isValid&&he.texture&&m.init(he,i.renderState)}if(ue&&ue.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let he=0;he<$.length;he++){let K=$[he].camera;if(K){let E=x[K];E||(E=new Ir,x[K]=E);let ae=u.getCameraImage(K);E.sourceTexture=ae}}}}for(let $=0;$<A.length;$++){let de=S[$],ue=A[$];de!==null&&ue!==void 0&&ue.update(de,B,l||o)}P&&P(T,B),B.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:B}),p=null}let V=new nd;V.setAnimationLoop(G),this.setAnimationLoop=function(T){P=T},this.dispose=function(){}}},as=new Wt,J2=new $e;function $2(s,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,Uc(s)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function i(m,x,v,_,M){x.isMeshBasicMaterial||x.isMeshLambertMaterial?r(m,x):x.isMeshToonMaterial?(r(m,x),u(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x)):x.isMeshStandardMaterial?(r(m,x),f(m,x),x.isMeshPhysicalMaterial&&d(m,x,M)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),g(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?c(m,x,v,_):x.isSpriteMaterial?l(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===qt&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===qt&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let v=e.get(x),_=v.envMap,M=v.envMapRotation;_&&(m.envMap.value=_,as.copy(M),as.x*=-1,as.y*=-1,as.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),m.envMapRotation.value.setFromMatrix4(J2.makeRotationFromEuler(as)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function c(m,x,v,_){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*v,m.scale.value=_*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function l(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function u(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function f(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function d(m,x,v){m.ior.value=x.ior,x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===qt&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function g(m,x){let v=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function j2(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,_){let M=_.program;n.uniformBlockBinding(v,M)}function l(v,_){let M=i[v.id];M===void 0&&(p(v),M=h(v),i[v.id]=M,v.addEventListener("dispose",m));let A=_.program;n.updateUBOMapping(v,A);let S=e.render.frame;r[v.id]!==S&&(f(v),r[v.id]=S)}function h(v){let _=u();v.__bindingPointIndex=_;let M=s.createBuffer(),A=v.__size,S=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,A,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,M),M}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return tt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let _=i[v.id],M=v.uniforms,A=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let S=0,L=M.length;S<L;S++){let N=Array.isArray(M[S])?M[S]:[M[S]];for(let w=0,b=N.length;w<b;w++){let F=N[w];if(d(F,S,w,A)===!0){let Y=F.__offset,Q=Array.isArray(F.value)?F.value:[F.value],J=0;for(let se=0;se<Q.length;se++){let ce=Q[se],xe=g(ce);typeof ce=="number"||typeof ce=="boolean"?(F.__data[0]=ce,s.bufferSubData(s.UNIFORM_BUFFER,Y+J,F.__data)):ce.isMatrix3?(F.__data[0]=ce.elements[0],F.__data[1]=ce.elements[1],F.__data[2]=ce.elements[2],F.__data[3]=0,F.__data[4]=ce.elements[3],F.__data[5]=ce.elements[4],F.__data[6]=ce.elements[5],F.__data[7]=0,F.__data[8]=ce.elements[6],F.__data[9]=ce.elements[7],F.__data[10]=ce.elements[8],F.__data[11]=0):(ce.toArray(F.__data,J),J+=xe.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,Y,F.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(v,_,M,A){let S=v.value,L=_+"_"+M;if(A[L]===void 0)return typeof S=="number"||typeof S=="boolean"?A[L]=S:A[L]=S.clone(),!0;{let N=A[L];if(typeof S=="number"||typeof S=="boolean"){if(N!==S)return A[L]=S,!0}else if(N.equals(S)===!1)return N.copy(S),!0}return!1}function p(v){let _=v.uniforms,M=0,A=16;for(let L=0,N=_.length;L<N;L++){let w=Array.isArray(_[L])?_[L]:[_[L]];for(let b=0,F=w.length;b<F;b++){let Y=w[b],Q=Array.isArray(Y.value)?Y.value:[Y.value];for(let J=0,se=Q.length;J<se;J++){let ce=Q[J],xe=g(ce),ie=M%A,k=ie%xe.boundary,C=ie+k;M+=k,C!==0&&A-C<xe.storage&&(M+=A-C),Y.__data=new Float32Array(xe.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=M,M+=xe.storage}}}let S=M%A;return S>0&&(M+=A-S),v.__size=M,v.__cache={},this}function g(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ve("WebGLRenderer: Unsupported uniform value type.",v),_}function m(v){let _=v.target;_.removeEventListener("dispose",m);let M=o.indexOf(_.__bindingPointIndex);o.splice(M,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function x(){for(let v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:c,update:l,dispose:x}}var Q2=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),hi=null;function ex(){return hi===null&&(hi=new Bs(Q2,32,32,La,ss),hi.minFilter=Ut,hi.magFilter=Ut,hi.wrapS=fn,hi.wrapT=fn,hi.generateMipmaps=!1,hi.needsUpdate=!0),hi}var f0=class{constructor(e={}){let{canvas:t=Tu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let p=new Set([Ua,Da,Pa]),g=new Set([Cn,Si,qs,Ys,Ra,Ca]),m=new Uint32Array(4),x=new Int32Array(4),v=null,_=null,M=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,L=!1;this._outputColorSpace=gt;let N=0,w=0,b=null,F=-1,Y=null,Q=new ct,J=new ct,se=null,ce=new Fe(0),xe=0,ie=t.width,k=t.height,C=1,D=null,z=null,P=new ct(0,0,ie,k),G=new ct(0,0,ie,k),V=!1,T=new zs,B=!1,$=!1,de=new $e,ue=new U,fe=new ct,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function K(){return b===null?C:1}let E=n;function ae(I,ee){return t.getContext(I,ee)}try{let I={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"181"}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),E===null){let ee="webgl2";if(E=ae(ee,I),E===null)throw ae(ee)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw I("WebGLRenderer: "+I.message),I}let O,H,X,Z,le,ge,R,y,W,re,te,j,Te,ve,Pe,Re,_e,be,ze,He,De,Ke,q,Ie;function Ee(){O=new x3(E),O.init(),Ke=new Y2(E,O),H=new a3(E,O,e,Ke),X=new X2(E,O),H.reversedDepthBuffer&&f&&X.buffers.depth.setReversed(!0),Z=new y3(E),le=new L2,ge=new q2(E,O,X,le,H,Ke,Z),R=new l3(S),y=new m3(S),W=new Sp(E),q=new r3(E,W),re=new g3(E,W,Z,q),te=new M3(E,re,W,Z),ze=new v3(E,H,ge),Re=new c3(le),j=new P2(S,R,y,O,H,q,Re),Te=new $2(S,le),ve=new U2,Pe=new V2(O),be=new s3(S,R,y,X,te,d,c),_e=new G2(S,te,H),Ie=new j2(E,Z,H,X),He=new o3(E,O,Z),De=new _3(E,O,Z),Z.programs=j.programs,S.capabilities=H,S.extensions=O,S.properties=le,S.renderLists=ve,S.shadowMap=_e,S.state=X,S.info=Z}Ee();let Ae=new $c(S,E);this.xr=Ae,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let I=O.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=O.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return C},this.setPixelRatio=function(I){I!==void 0&&(C=I,this.setSize(ie,k,!1))},this.getSize=function(I){return I.set(ie,k)},this.setSize=function(I,ee,pe=!0){if(Ae.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}ie=I,k=ee,t.width=Math.floor(I*C),t.height=Math.floor(ee*C),pe===!0&&(t.style.width=I+"px",t.style.height=ee+"px"),this.setViewport(0,0,I,ee)},this.getDrawingBufferSize=function(I){return I.set(ie*C,k*C).floor()},this.setDrawingBufferSize=function(I,ee,pe){ie=I,k=ee,C=pe,t.width=Math.floor(I*pe),t.height=Math.floor(ee*pe),this.setViewport(0,0,I,ee)},this.getCurrentViewport=function(I){return I.copy(Q)},this.getViewport=function(I){return I.copy(P)},this.setViewport=function(I,ee,pe,me){I.isVector4?P.set(I.x,I.y,I.z,I.w):P.set(I,ee,pe,me),X.viewport(Q.copy(P).multiplyScalar(C).round())},this.getScissor=function(I){return I.copy(G)},this.setScissor=function(I,ee,pe,me){I.isVector4?G.set(I.x,I.y,I.z,I.w):G.set(I,ee,pe,me),X.scissor(J.copy(G).multiplyScalar(C).round())},this.getScissorTest=function(){return V},this.setScissorTest=function(I){X.setScissorTest(V=I)},this.setOpaqueSort=function(I){D=I},this.setTransparentSort=function(I){z=I},this.getClearColor=function(I){return I.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(I=!0,ee=!0,pe=!0){let me=0;if(I){let ne=!1;if(b!==null){let we=b.texture.format;ne=p.has(we)}if(ne){let we=b.texture.type,Le=g.has(we),Be=be.getClearColor(),Ne=be.getClearAlpha(),qe=Be.r,Ye=Be.g,Ge=Be.b;Le?(m[0]=qe,m[1]=Ye,m[2]=Ge,m[3]=Ne,E.clearBufferuiv(E.COLOR,0,m)):(x[0]=qe,x[1]=Ye,x[2]=Ge,x[3]=Ne,E.clearBufferiv(E.COLOR,0,x))}else me|=E.COLOR_BUFFER_BIT}ee&&(me|=E.DEPTH_BUFFER_BIT),pe&&(me|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(me)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),be.dispose(),ve.dispose(),Pe.dispose(),le.dispose(),R.dispose(),y.dispose(),te.dispose(),q.dispose(),Ie.dispose(),j.dispose(),Ae.dispose(),Ae.removeEventListener("sessionstart",kl),Ae.removeEventListener("sessionend",Hl),Ci.stop()};function Se(I){I.preventDefault(),yr("WebGLRenderer: Context Lost."),L=!0}function ye(){yr("WebGLRenderer: Context Restored."),L=!1;let I=Z.autoReset,ee=_e.enabled,pe=_e.autoUpdate,me=_e.needsUpdate,ne=_e.type;Ee(),Z.autoReset=I,_e.enabled=ee,_e.autoUpdate=pe,_e.needsUpdate=me,_e.type=ne}function Oe(I){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Je(I){let ee=I.target;ee.removeEventListener("dispose",Je),yt(ee)}function yt(I){dt(I),le.remove(I)}function dt(I){let ee=le.get(I).programs;ee!==void 0&&(ee.forEach(function(pe){j.releaseProgram(pe)}),I.isShaderMaterial&&j.releaseShaderCache(I))}this.renderBufferDirect=function(I,ee,pe,me,ne,we){ee===null&&(ee=oe);let Le=ne.isMesh&&ne.matrixWorld.determinant()<0,Be=Hd(I,ee,pe,me,ne);X.setMaterial(me,Le);let Ne=pe.index,qe=1;if(me.wireframe===!0){if(Ne=re.getWireframeAttribute(pe),Ne===void 0)return;qe=2}let Ye=pe.drawRange,Ge=pe.attributes.position,it=Ye.start*qe,ft=(Ye.start+Ye.count)*qe;we!==null&&(it=Math.max(it,we.start*qe),ft=Math.min(ft,(we.start+we.count)*qe)),Ne!==null?(it=Math.max(it,0),ft=Math.min(ft,Ne.count)):Ge!=null&&(it=Math.max(it,0),ft=Math.min(ft,Ge.count));let wt=ft-it;if(wt<0||wt===1/0)return;q.setup(ne,me,Be,pe,Ne);let Et,xt=He;if(Ne!==null&&(Et=W.get(Ne),xt=De,xt.setIndex(Et)),ne.isMesh)me.wireframe===!0?(X.setLineWidth(me.wireframeLinewidth*K()),xt.setMode(E.LINES)):xt.setMode(E.TRIANGLES);else if(ne.isLine){let We=me.linewidth;We===void 0&&(We=1),X.setLineWidth(We*K()),ne.isLineSegments?xt.setMode(E.LINES):ne.isLineLoop?xt.setMode(E.LINE_LOOP):xt.setMode(E.LINE_STRIP)}else ne.isPoints?xt.setMode(E.POINTS):ne.isSprite&&xt.setMode(E.TRIANGLES);if(ne.isBatchedMesh)if(ne._multiDrawInstances!==null)Ds("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xt.renderMultiDrawInstances(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount,ne._multiDrawInstances);else if(O.get("WEBGL_multi_draw"))xt.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let We=ne._multiDrawStarts,Mt=ne._multiDrawCounts,at=ne._multiDrawCount,jt=Ne?W.get(Ne).bytesPerElement:1,fs=le.get(me).currentProgram.getUniforms();for(let Qt=0;Qt<at;Qt++)fs.setValue(E,"_gl_DrawID",Qt),xt.render(We[Qt]/jt,Mt[Qt])}else if(ne.isInstancedMesh)xt.renderInstances(it,wt,ne.count);else if(pe.isInstancedBufferGeometry){let We=pe._maxInstanceCount!==void 0?pe._maxInstanceCount:1/0,Mt=Math.min(pe.instanceCount,We);xt.renderInstances(it,wt,Mt)}else xt.render(it,wt)};function Pn(I,ee,pe){I.transparent===!0&&I.side===zt&&I.forceSinglePass===!1?(I.side=qt,I.needsUpdate=!0,mo(I,ee,pe),I.side=An,I.needsUpdate=!0,mo(I,ee,pe),I.side=zt):mo(I,ee,pe)}this.compile=function(I,ee,pe=null){pe===null&&(pe=I),_=Pe.get(pe),_.init(ee),A.push(_),pe.traverseVisible(function(ne){ne.isLight&&ne.layers.test(ee.layers)&&(_.pushLight(ne),ne.castShadow&&_.pushShadow(ne))}),I!==pe&&I.traverseVisible(function(ne){ne.isLight&&ne.layers.test(ee.layers)&&(_.pushLight(ne),ne.castShadow&&_.pushShadow(ne))}),_.setupLights();let me=new Set;return I.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let we=ne.material;if(we)if(Array.isArray(we))for(let Le=0;Le<we.length;Le++){let Be=we[Le];Pn(Be,pe,ne),me.add(Be)}else Pn(we,pe,ne),me.add(we)}),_=A.pop(),me},this.compileAsync=function(I,ee,pe=null){let me=this.compile(I,ee,pe);return new Promise(ne=>{function we(){if(me.forEach(function(Le){le.get(Le).currentProgram.isReady()&&me.delete(Le)}),me.size===0){ne(I);return}setTimeout(we,10)}O.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let Mn=null;function kd(I){Mn&&Mn(I)}function kl(){Ci.stop()}function Hl(){Ci.start()}let Ci=new nd;Ci.setAnimationLoop(kd),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(I){Mn=I,Ae.setAnimationLoop(I),I===null?Ci.stop():Ci.start()},Ae.addEventListener("sessionstart",kl),Ae.addEventListener("sessionend",Hl),this.render=function(I,ee){if(ee!==void 0&&ee.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ee.parent===null&&ee.matrixWorldAutoUpdate===!0&&ee.updateMatrixWorld(),Ae.enabled===!0&&Ae.isPresenting===!0&&(Ae.cameraAutoUpdate===!0&&Ae.updateCamera(ee),ee=Ae.getCamera()),I.isScene===!0&&I.onBeforeRender(S,I,ee,b),_=Pe.get(I,A.length),_.init(ee),A.push(_),de.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),T.setFromProjectionMatrix(de,En,ee.reversedDepth),$=this.localClippingEnabled,B=Re.init(this.clippingPlanes,$),v=ve.get(I,M.length),v.init(),M.push(v),Ae.enabled===!0&&Ae.isPresenting===!0){let we=S.xr.getDepthSensingMesh();we!==null&&E0(we,ee,-1/0,S.sortObjects)}E0(I,ee,0,S.sortObjects),v.finish(),S.sortObjects===!0&&v.sort(D,z),he=Ae.enabled===!1||Ae.isPresenting===!1||Ae.hasDepthSensing()===!1,he&&be.addToRenderList(v,I),this.info.render.frame++,B===!0&&Re.beginShadows();let pe=_.state.shadowsArray;_e.render(pe,I,ee),B===!0&&Re.endShadows(),this.info.autoReset===!0&&this.info.reset();let me=v.opaque,ne=v.transmissive;if(_.setupLights(),ee.isArrayCamera){let we=ee.cameras;if(ne.length>0)for(let Le=0,Be=we.length;Le<Be;Le++){let Ne=we[Le];Wl(me,ne,I,Ne)}he&&be.render(I);for(let Le=0,Be=we.length;Le<Be;Le++){let Ne=we[Le];Gl(v,I,Ne,Ne.viewport)}}else ne.length>0&&Wl(me,ne,I,ee),he&&be.render(I),Gl(v,I,ee);b!==null&&w===0&&(ge.updateMultisampleRenderTarget(b),ge.updateRenderTargetMipmap(b)),I.isScene===!0&&I.onAfterRender(S,I,ee),q.resetDefaultState(),F=-1,Y=null,A.pop(),A.length>0?(_=A[A.length-1],B===!0&&Re.setGlobalState(S.clippingPlanes,_.state.camera)):_=null,M.pop(),M.length>0?v=M[M.length-1]:v=null};function E0(I,ee,pe,me){if(I.visible===!1)return;if(I.layers.test(ee.layers)){if(I.isGroup)pe=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(ee);else if(I.isLight)_.pushLight(I),I.castShadow&&_.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||T.intersectsSprite(I)){me&&fe.setFromMatrixPosition(I.matrixWorld).applyMatrix4(de);let Le=te.update(I),Be=I.material;Be.visible&&v.push(I,Le,Be,pe,fe.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||T.intersectsObject(I))){let Le=te.update(I),Be=I.material;if(me&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),fe.copy(I.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),fe.copy(Le.boundingSphere.center)),fe.applyMatrix4(I.matrixWorld).applyMatrix4(de)),Array.isArray(Be)){let Ne=Le.groups;for(let qe=0,Ye=Ne.length;qe<Ye;qe++){let Ge=Ne[qe],it=Be[Ge.materialIndex];it&&it.visible&&v.push(I,Le,it,pe,fe.z,Ge)}}else Be.visible&&v.push(I,Le,Be,pe,fe.z,null)}}let we=I.children;for(let Le=0,Be=we.length;Le<Be;Le++)E0(we[Le],ee,pe,me)}function Gl(I,ee,pe,me){let{opaque:ne,transmissive:we,transparent:Le}=I;_.setupLightsView(pe),B===!0&&Re.setGlobalState(S.clippingPlanes,pe),me&&X.viewport(Q.copy(me)),ne.length>0&&po(ne,ee,pe),we.length>0&&po(we,ee,pe),Le.length>0&&po(Le,ee,pe),X.buffers.depth.setTest(!0),X.buffers.depth.setMask(!0),X.buffers.color.setMask(!0),X.setPolygonOffset(!1)}function Wl(I,ee,pe,me){if((pe.isScene===!0?pe.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[me.id]===void 0&&(_.state.transmissionRenderTarget[me.id]=new On(1,1,{generateMipmaps:!0,type:O.has("EXT_color_buffer_half_float")||O.has("EXT_color_buffer_float")?ss:Cn,minFilter:Rn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let we=_.state.transmissionRenderTarget[me.id],Le=me.viewport||Q;we.setSize(Le.z*S.transmissionResolutionScale,Le.w*S.transmissionResolutionScale);let Be=S.getRenderTarget(),Ne=S.getActiveCubeFace(),qe=S.getActiveMipmapLevel();S.setRenderTarget(we),S.getClearColor(ce),xe=S.getClearAlpha(),xe<1&&S.setClearColor(16777215,.5),S.clear(),he&&be.render(pe);let Ye=S.toneMapping;S.toneMapping=ci;let Ge=me.viewport;if(me.viewport!==void 0&&(me.viewport=void 0),_.setupLightsView(me),B===!0&&Re.setGlobalState(S.clippingPlanes,me),po(I,pe,me),ge.updateMultisampleRenderTarget(we),ge.updateRenderTargetMipmap(we),O.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let ft=0,wt=ee.length;ft<wt;ft++){let Et=ee[ft],{object:xt,geometry:We,material:Mt,group:at}=Et;if(Mt.side===zt&&xt.layers.test(me.layers)){let jt=Mt.side;Mt.side=qt,Mt.needsUpdate=!0,Xl(xt,pe,me,We,Mt,at),Mt.side=jt,Mt.needsUpdate=!0,it=!0}}it===!0&&(ge.updateMultisampleRenderTarget(we),ge.updateRenderTargetMipmap(we))}S.setRenderTarget(Be,Ne,qe),S.setClearColor(ce,xe),Ge!==void 0&&(me.viewport=Ge),S.toneMapping=Ye}function po(I,ee,pe){let me=ee.isScene===!0?ee.overrideMaterial:null;for(let ne=0,we=I.length;ne<we;ne++){let Le=I[ne],{object:Be,geometry:Ne,group:qe}=Le,Ye=Le.material;Ye.allowOverride===!0&&me!==null&&(Ye=me),Be.layers.test(pe.layers)&&Xl(Be,ee,pe,Ne,Ye,qe)}}function Xl(I,ee,pe,me,ne,we){I.onBeforeRender(S,ee,pe,me,ne,we),I.modelViewMatrix.multiplyMatrices(pe.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),ne.onBeforeRender(S,ee,pe,me,I,we),ne.transparent===!0&&ne.side===zt&&ne.forceSinglePass===!1?(ne.side=qt,ne.needsUpdate=!0,S.renderBufferDirect(pe,ee,me,ne,I,we),ne.side=An,ne.needsUpdate=!0,S.renderBufferDirect(pe,ee,me,ne,I,we),ne.side=zt):S.renderBufferDirect(pe,ee,me,ne,I,we),I.onAfterRender(S,ee,pe,me,ne,we)}function mo(I,ee,pe){ee.isScene!==!0&&(ee=oe);let me=le.get(I),ne=_.state.lights,we=_.state.shadowsArray,Le=ne.state.version,Be=j.getParameters(I,ne.state,we,ee,pe),Ne=j.getProgramCacheKey(Be),qe=me.programs;me.environment=I.isMeshStandardMaterial?ee.environment:null,me.fog=ee.fog,me.envMap=(I.isMeshStandardMaterial?y:R).get(I.envMap||me.environment),me.envMapRotation=me.environment!==null&&I.envMap===null?ee.environmentRotation:I.envMapRotation,qe===void 0&&(I.addEventListener("dispose",Je),qe=new Map,me.programs=qe);let Ye=qe.get(Ne);if(Ye!==void 0){if(me.currentProgram===Ye&&me.lightsStateVersion===Le)return Yl(I,Be),Ye}else Be.uniforms=j.getUniforms(I),I.onBeforeCompile(Be,S),Ye=j.acquireProgram(Be,Ne),qe.set(Ne,Ye),me.uniforms=Be.uniforms;let Ge=me.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ge.clippingPlanes=Re.uniform),Yl(I,Be),me.needsLights=Wd(I),me.lightsStateVersion=Le,me.needsLights&&(Ge.ambientLightColor.value=ne.state.ambient,Ge.lightProbe.value=ne.state.probe,Ge.directionalLights.value=ne.state.directional,Ge.directionalLightShadows.value=ne.state.directionalShadow,Ge.spotLights.value=ne.state.spot,Ge.spotLightShadows.value=ne.state.spotShadow,Ge.rectAreaLights.value=ne.state.rectArea,Ge.ltc_1.value=ne.state.rectAreaLTC1,Ge.ltc_2.value=ne.state.rectAreaLTC2,Ge.pointLights.value=ne.state.point,Ge.pointLightShadows.value=ne.state.pointShadow,Ge.hemisphereLights.value=ne.state.hemi,Ge.directionalShadowMap.value=ne.state.directionalShadowMap,Ge.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Ge.spotShadowMap.value=ne.state.spotShadowMap,Ge.spotLightMatrix.value=ne.state.spotLightMatrix,Ge.spotLightMap.value=ne.state.spotLightMap,Ge.pointShadowMap.value=ne.state.pointShadowMap,Ge.pointShadowMatrix.value=ne.state.pointShadowMatrix),me.currentProgram=Ye,me.uniformsList=null,Ye}function ql(I){if(I.uniformsList===null){let ee=I.currentProgram.getUniforms();I.uniformsList=$s.seqWithValue(ee.seq,I.uniforms)}return I.uniformsList}function Yl(I,ee){let pe=le.get(I);pe.outputColorSpace=ee.outputColorSpace,pe.batching=ee.batching,pe.batchingColor=ee.batchingColor,pe.instancing=ee.instancing,pe.instancingColor=ee.instancingColor,pe.instancingMorph=ee.instancingMorph,pe.skinning=ee.skinning,pe.morphTargets=ee.morphTargets,pe.morphNormals=ee.morphNormals,pe.morphColors=ee.morphColors,pe.morphTargetsCount=ee.morphTargetsCount,pe.numClippingPlanes=ee.numClippingPlanes,pe.numIntersection=ee.numClipIntersection,pe.vertexAlphas=ee.vertexAlphas,pe.vertexTangents=ee.vertexTangents,pe.toneMapping=ee.toneMapping}function Hd(I,ee,pe,me,ne){ee.isScene!==!0&&(ee=oe),ge.resetTextureUnits();let we=ee.fog,Le=me.isMeshStandardMaterial?ee.environment:null,Be=b===null?S.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:Nt,Ne=(me.isMeshStandardMaterial?y:R).get(me.envMap||Le),qe=me.vertexColors===!0&&!!pe.attributes.color&&pe.attributes.color.itemSize===4,Ye=!!pe.attributes.tangent&&(!!me.normalMap||me.anisotropy>0),Ge=!!pe.morphAttributes.position,it=!!pe.morphAttributes.normal,ft=!!pe.morphAttributes.color,wt=ci;me.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(wt=S.toneMapping);let Et=pe.morphAttributes.position||pe.morphAttributes.normal||pe.morphAttributes.color,xt=Et!==void 0?Et.length:0,We=le.get(me),Mt=_.state.lights;if(B===!0&&($===!0||I!==Y)){let kt=I===Y&&me.id===F;Re.setState(me,I,kt)}let at=!1;me.version===We.__version?(We.needsLights&&We.lightsStateVersion!==Mt.state.version||We.outputColorSpace!==Be||ne.isBatchedMesh&&We.batching===!1||!ne.isBatchedMesh&&We.batching===!0||ne.isBatchedMesh&&We.batchingColor===!0&&ne.colorTexture===null||ne.isBatchedMesh&&We.batchingColor===!1&&ne.colorTexture!==null||ne.isInstancedMesh&&We.instancing===!1||!ne.isInstancedMesh&&We.instancing===!0||ne.isSkinnedMesh&&We.skinning===!1||!ne.isSkinnedMesh&&We.skinning===!0||ne.isInstancedMesh&&We.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&We.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&We.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&We.instancingMorph===!1&&ne.morphTexture!==null||We.envMap!==Ne||me.fog===!0&&We.fog!==we||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==Re.numPlanes||We.numIntersection!==Re.numIntersection)||We.vertexAlphas!==qe||We.vertexTangents!==Ye||We.morphTargets!==Ge||We.morphNormals!==it||We.morphColors!==ft||We.toneMapping!==wt||We.morphTargetsCount!==xt)&&(at=!0):(at=!0,We.__version=me.version);let jt=We.currentProgram;at===!0&&(jt=mo(me,ee,ne));let fs=!1,Qt=!1,nr=!1,bt=jt.getUniforms(),Yt=We.uniforms;if(X.useProgram(jt.program)&&(fs=!0,Qt=!0,nr=!0),me.id!==F&&(F=me.id,Qt=!0),fs||Y!==I){X.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),bt.setValue(E,"projectionMatrix",I.projectionMatrix),bt.setValue(E,"viewMatrix",I.matrixWorldInverse);let Zt=bt.map.cameraPosition;Zt!==void 0&&Zt.setValue(E,ue.setFromMatrixPosition(I.matrixWorld)),H.logarithmicDepthBuffer&&bt.setValue(E,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(me.isMeshPhongMaterial||me.isMeshToonMaterial||me.isMeshLambertMaterial||me.isMeshBasicMaterial||me.isMeshStandardMaterial||me.isShaderMaterial)&&bt.setValue(E,"isOrthographic",I.isOrthographicCamera===!0),Y!==I&&(Y=I,Qt=!0,nr=!0)}if(ne.isSkinnedMesh){bt.setOptional(E,ne,"bindMatrix"),bt.setOptional(E,ne,"bindMatrixInverse");let kt=ne.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),bt.setValue(E,"boneTexture",kt.boneTexture,ge))}ne.isBatchedMesh&&(bt.setOptional(E,ne,"batchingTexture"),bt.setValue(E,"batchingTexture",ne._matricesTexture,ge),bt.setOptional(E,ne,"batchingIdTexture"),bt.setValue(E,"batchingIdTexture",ne._indirectTexture,ge),bt.setOptional(E,ne,"batchingColorTexture"),ne._colorsTexture!==null&&bt.setValue(E,"batchingColorTexture",ne._colorsTexture,ge));let un=pe.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&ze.update(ne,pe,jt),(Qt||We.receiveShadow!==ne.receiveShadow)&&(We.receiveShadow=ne.receiveShadow,bt.setValue(E,"receiveShadow",ne.receiveShadow)),me.isMeshGouraudMaterial&&me.envMap!==null&&(Yt.envMap.value=Ne,Yt.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),me.isMeshStandardMaterial&&me.envMap===null&&ee.environment!==null&&(Yt.envMapIntensity.value=ee.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=ex()),Qt&&(bt.setValue(E,"toneMappingExposure",S.toneMappingExposure),We.needsLights&&Gd(Yt,nr),we&&me.fog===!0&&Te.refreshFogUniforms(Yt,we),Te.refreshMaterialUniforms(Yt,me,C,k,_.state.transmissionRenderTarget[I.id]),$s.upload(E,ql(We),Yt,ge)),me.isShaderMaterial&&me.uniformsNeedUpdate===!0&&($s.upload(E,ql(We),Yt,ge),me.uniformsNeedUpdate=!1),me.isSpriteMaterial&&bt.setValue(E,"center",ne.center),bt.setValue(E,"modelViewMatrix",ne.modelViewMatrix),bt.setValue(E,"normalMatrix",ne.normalMatrix),bt.setValue(E,"modelMatrix",ne.matrixWorld),me.isShaderMaterial||me.isRawShaderMaterial){let kt=me.uniformsGroups;for(let Zt=0,A0=kt.length;Zt<A0;Zt++){let Ii=kt[Zt];Ie.update(Ii,jt),Ie.bind(Ii,jt)}}return jt}function Gd(I,ee){I.ambientLightColor.needsUpdate=ee,I.lightProbe.needsUpdate=ee,I.directionalLights.needsUpdate=ee,I.directionalLightShadows.needsUpdate=ee,I.pointLights.needsUpdate=ee,I.pointLightShadows.needsUpdate=ee,I.spotLights.needsUpdate=ee,I.spotLightShadows.needsUpdate=ee,I.rectAreaLights.needsUpdate=ee,I.hemisphereLights.needsUpdate=ee}function Wd(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(I,ee,pe){let me=le.get(I);me.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,me.__autoAllocateDepthBuffer===!1&&(me.__useRenderToTexture=!1),le.get(I.texture).__webglTexture=ee,le.get(I.depthTexture).__webglTexture=me.__autoAllocateDepthBuffer?void 0:pe,me.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,ee){let pe=le.get(I);pe.__webglFramebuffer=ee,pe.__useDefaultFramebuffer=ee===void 0};let Xd=E.createFramebuffer();this.setRenderTarget=function(I,ee=0,pe=0){b=I,N=ee,w=pe;let me=!0,ne=null,we=!1,Le=!1;if(I){let Ne=le.get(I);if(Ne.__useDefaultFramebuffer!==void 0)X.bindFramebuffer(E.FRAMEBUFFER,null),me=!1;else if(Ne.__webglFramebuffer===void 0)ge.setupRenderTarget(I);else if(Ne.__hasExternalTextures)ge.rebindTextures(I,le.get(I.texture).__webglTexture,le.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Ge=I.depthTexture;if(Ne.__boundDepthTexture!==Ge){if(Ge!==null&&le.has(Ge)&&(I.width!==Ge.image.width||I.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ge.setupDepthRenderbuffer(I)}}let qe=I.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Le=!0);let Ye=le.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Ye[ee])?ne=Ye[ee][pe]:ne=Ye[ee],we=!0):I.samples>0&&ge.useMultisampledRTT(I)===!1?ne=le.get(I).__webglMultisampledFramebuffer:Array.isArray(Ye)?ne=Ye[pe]:ne=Ye,Q.copy(I.viewport),J.copy(I.scissor),se=I.scissorTest}else Q.copy(P).multiplyScalar(C).floor(),J.copy(G).multiplyScalar(C).floor(),se=V;if(pe!==0&&(ne=Xd),X.bindFramebuffer(E.FRAMEBUFFER,ne)&&me&&X.drawBuffers(I,ne),X.viewport(Q),X.scissor(J),X.setScissorTest(se),we){let Ne=le.get(I.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ne.__webglTexture,pe)}else if(Le){let Ne=ee;for(let qe=0;qe<I.textures.length;qe++){let Ye=le.get(I.textures[qe]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+qe,Ye.__webglTexture,pe,Ne)}}else if(I!==null&&pe!==0){let Ne=le.get(I.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Ne.__webglTexture,pe)}F=-1},this.readRenderTargetPixels=function(I,ee,pe,me,ne,we,Le,Be=0){if(!(I&&I.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=le.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Le!==void 0&&(Ne=Ne[Le]),Ne){X.bindFramebuffer(E.FRAMEBUFFER,Ne);try{let qe=I.textures[Be],Ye=qe.format,Ge=qe.type;if(!H.textureFormatReadable(Ye)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!H.textureTypeReadable(Ge)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ee>=0&&ee<=I.width-me&&pe>=0&&pe<=I.height-ne&&(I.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Be),E.readPixels(ee,pe,me,ne,Ke.convert(Ye),Ke.convert(Ge),we))}finally{let qe=b!==null?le.get(b).__webglFramebuffer:null;X.bindFramebuffer(E.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(I,ee,pe,me,ne,we,Le,Be=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=le.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Le!==void 0&&(Ne=Ne[Le]),Ne)if(ee>=0&&ee<=I.width-me&&pe>=0&&pe<=I.height-ne){X.bindFramebuffer(E.FRAMEBUFFER,Ne);let qe=I.textures[Be],Ye=qe.format,Ge=qe.type;if(!H.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!H.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,it),E.bufferData(E.PIXEL_PACK_BUFFER,we.byteLength,E.STREAM_READ),I.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Be),E.readPixels(ee,pe,me,ne,Ke.convert(Ye),Ke.convert(Ge),0);let ft=b!==null?le.get(b).__webglFramebuffer:null;X.bindFramebuffer(E.FRAMEBUFFER,ft);let wt=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await wu(E,wt,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,it),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,we),E.deleteBuffer(it),E.deleteSync(wt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,ee=null,pe=0){let me=Math.pow(2,-pe),ne=Math.floor(I.image.width*me),we=Math.floor(I.image.height*me),Le=ee!==null?ee.x:0,Be=ee!==null?ee.y:0;ge.setTexture2D(I,0),E.copyTexSubImage2D(E.TEXTURE_2D,pe,0,0,Le,Be,ne,we),X.unbindTexture()};let qd=E.createFramebuffer(),Yd=E.createFramebuffer();this.copyTextureToTexture=function(I,ee,pe=null,me=null,ne=0,we=null){we===null&&(ne!==0?(Ds("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),we=ne,ne=0):we=0);let Le,Be,Ne,qe,Ye,Ge,it,ft,wt,Et=I.isCompressedTexture?I.mipmaps[we]:I.image;if(pe!==null)Le=pe.max.x-pe.min.x,Be=pe.max.y-pe.min.y,Ne=pe.isBox3?pe.max.z-pe.min.z:1,qe=pe.min.x,Ye=pe.min.y,Ge=pe.isBox3?pe.min.z:0;else{let un=Math.pow(2,-ne);Le=Math.floor(Et.width*un),Be=Math.floor(Et.height*un),I.isDataArrayTexture?Ne=Et.depth:I.isData3DTexture?Ne=Math.floor(Et.depth*un):Ne=1,qe=0,Ye=0,Ge=0}me!==null?(it=me.x,ft=me.y,wt=me.z):(it=0,ft=0,wt=0);let xt=Ke.convert(ee.format),We=Ke.convert(ee.type),Mt;ee.isData3DTexture?(ge.setTexture3D(ee,0),Mt=E.TEXTURE_3D):ee.isDataArrayTexture||ee.isCompressedArrayTexture?(ge.setTexture2DArray(ee,0),Mt=E.TEXTURE_2D_ARRAY):(ge.setTexture2D(ee,0),Mt=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,ee.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,ee.unpackAlignment);let at=E.getParameter(E.UNPACK_ROW_LENGTH),jt=E.getParameter(E.UNPACK_IMAGE_HEIGHT),fs=E.getParameter(E.UNPACK_SKIP_PIXELS),Qt=E.getParameter(E.UNPACK_SKIP_ROWS),nr=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,Et.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Et.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,qe),E.pixelStorei(E.UNPACK_SKIP_ROWS,Ye),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Ge);let bt=I.isDataArrayTexture||I.isData3DTexture,Yt=ee.isDataArrayTexture||ee.isData3DTexture;if(I.isDepthTexture){let un=le.get(I),kt=le.get(ee),Zt=le.get(un.__renderTarget),A0=le.get(kt.__renderTarget);X.bindFramebuffer(E.READ_FRAMEBUFFER,Zt.__webglFramebuffer),X.bindFramebuffer(E.DRAW_FRAMEBUFFER,A0.__webglFramebuffer);for(let Ii=0;Ii<Ne;Ii++)bt&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,le.get(I).__webglTexture,ne,Ge+Ii),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,le.get(ee).__webglTexture,we,wt+Ii)),E.blitFramebuffer(qe,Ye,Le,Be,it,ft,Le,Be,E.DEPTH_BUFFER_BIT,E.NEAREST);X.bindFramebuffer(E.READ_FRAMEBUFFER,null),X.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(ne!==0||I.isRenderTargetTexture||le.has(I)){let un=le.get(I),kt=le.get(ee);X.bindFramebuffer(E.READ_FRAMEBUFFER,qd),X.bindFramebuffer(E.DRAW_FRAMEBUFFER,Yd);for(let Zt=0;Zt<Ne;Zt++)bt?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,un.__webglTexture,ne,Ge+Zt):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,un.__webglTexture,ne),Yt?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,kt.__webglTexture,we,wt+Zt):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,kt.__webglTexture,we),ne!==0?E.blitFramebuffer(qe,Ye,Le,Be,it,ft,Le,Be,E.COLOR_BUFFER_BIT,E.NEAREST):Yt?E.copyTexSubImage3D(Mt,we,it,ft,wt+Zt,qe,Ye,Le,Be):E.copyTexSubImage2D(Mt,we,it,ft,qe,Ye,Le,Be);X.bindFramebuffer(E.READ_FRAMEBUFFER,null),X.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else Yt?I.isDataTexture||I.isData3DTexture?E.texSubImage3D(Mt,we,it,ft,wt,Le,Be,Ne,xt,We,Et.data):ee.isCompressedArrayTexture?E.compressedTexSubImage3D(Mt,we,it,ft,wt,Le,Be,Ne,xt,Et.data):E.texSubImage3D(Mt,we,it,ft,wt,Le,Be,Ne,xt,We,Et):I.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,we,it,ft,Le,Be,xt,We,Et.data):I.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,we,it,ft,Et.width,Et.height,xt,Et.data):E.texSubImage2D(E.TEXTURE_2D,we,it,ft,Le,Be,xt,We,Et);E.pixelStorei(E.UNPACK_ROW_LENGTH,at),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,jt),E.pixelStorei(E.UNPACK_SKIP_PIXELS,fs),E.pixelStorei(E.UNPACK_SKIP_ROWS,Qt),E.pixelStorei(E.UNPACK_SKIP_IMAGES,nr),we===0&&ee.generateMipmaps&&E.generateMipmap(Mt),X.unbindTexture()},this.initRenderTarget=function(I){le.get(I).__webglFramebuffer===void 0&&ge.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?ge.setTextureCube(I,0):I.isData3DTexture?ge.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?ge.setTexture2DArray(I,0):ge.setTexture2D(I,0),X.unbindTexture()},this.resetState=function(){N=0,w=0,b=null,X.reset(),q.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};function x0(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new ot,l=0;for(let h=0;h<s.length;++h){let u=s[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=s[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=ad(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let g=0;g<o[h].length;++g)d.push(o[h][g][f]);let p=ad(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function ad(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Tt(o,t,n),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){let g=h.getComponent(f,p);a.setComponent(f+u,p,g)}}else o.set(h.array,c);c+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function jc(s,e){if(e===Ac)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Ks||e===no){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Ks)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Qc=[-292,-199];function cd(s,e,t,n){let i=s.route.ids.slice(0,2).map(d=>e.find(p=>p.id===d).points),r=[...i[0],...i[1].slice(1)],o=d=>r.slice(0,-1).map(p=>Qc.map((g,m)=>g+(p[m]-g)*d)),a=o(.76),c=o(.8),l=-8.55,h=d=>6.88+.2*Math.sin(d*.18)+.009*d*d,u=(d,p)=>Ue.smoothstep(p,h(d)-1.12,h(d)+.14)*(1-Ue.smoothstep(Math.abs(d-l),1.25,1.9));function f(d,p){let g=n(d,p),[m,x]=t.local(d,p);if(x<4.64||Math.abs(m)>14.2||x>h(m)+.1)return g;let v=.112*Ue.smoothstep(x,4.64,5.75)*(1-Ue.smoothstep(Math.abs(m),13.1,14.2));return g+v*(1-u(m,x))}return{island:a,edge:c,crossingU:l,curbAt:h,sidewalkHeight:f,grade:f,walkable(d,p){let[g,m]=t.local(d,p);return Math.abs(g)<=14.05&&m>=4.5&&m<=12}}}function tx(s,e,t,n){let{block:i,material:r,stone:o}=n,a=new lt;a.position.set(e[0],t,e[1]),a.rotation.y=1.3,s.add(a);let c=o("#a99e7f","#928569",4,7,3.8),l=r("#c2b79a"),h=r("#b5aa8b"),u=r("#c9b894");i(a,0,.115,0,1.85,.23,1.72,c),i(a,0,1.06,0,1.44,1.81,1.35,c),i(a,0,2.02,0,1.62,.17,1.54,"#9b8e71"),i(a,0,2.154,0,1.79,.11,1.63,"#c9bb9a"),i(a,0,2.26,0,1.27,.14,.95,"#b1a589");let f=document.createElement("canvas");f.width=384,f.height=224;let d=f.getContext("2d");d.fillStyle="#ded9c8",d.fillRect(0,0,384,224),d.strokeStyle="#9c927e",d.lineWidth=7,d.strokeRect(8,8,368,208),d.fillStyle="#484134",d.font="34px Georgia",d.textAlign="center",["CALAHORRA","A","QUINTILIANO"].forEach((b,F)=>d.fillText(b,192,60+52*F));let p=new rn(f);p.colorSpace=gt;let g=new ke(new cn(.96,.54),new vt({map:p,roughness:.83}));g.position.set(0,.84,.687),a.add(g);let m=new Xt;m.moveTo(-.21,.25).lineTo(.21,.25).lineTo(.18,-.1).quadraticCurveTo(.12,-.26,0,-.32).quadraticCurveTo(-.12,-.26,-.18,-.1).closePath();let x=new ke(new an(m,{depth:.038,bevelSize:.034,bevelThickness:.023,bevelSegments:2}),u);x.position.set(0,1.48,.69),a.add(x),i(a,0,1.77,.742,.42,.072,.077,"#b7a688");for(let b of[-.135,0,.135])i(a,b,1.82,.741,.066,.081,.078,"#c9b798");let v=[[2.31,.04,.47,.29],[2.43,.04,.5,.29],[2.63,.02,.43,.306],[2.84,-.006,.41,.3],[3.03,-.065,.441,.287],[3.23,-.04,.38,.249],[3.46,-.04,.345,.24],[3.66,-.02,.342,.223],[3.83,-.06,.407,.238],[4,-.05,.43,.22],[4.13,-.055,.33,.204],[4.21,-.061,.193,.16]],_=[],M=[],A=40;for(let[b,F,Y,Q]of v)for(let J=0;J<A;J++){let se=J/A*Math.PI*2,ce=.024*Math.sin(se*10+b*11.3)+.018*Math.sin(se*6-b*7.2);_.push(F+Math.sin(se)*(Y+ce),b,.055*Math.sin(b*4)+(Q+ce)*Math.cos(se))}for(let b=0;b<v.length-1;b++)for(let F=0;F<A;F++){let Y=b*A+F,Q=b*A+(F+1)%A;M.push(Y,Q,Y+A,Q,Q+A,Y+A)}let S=new ot;S.setAttribute("position",new Xe(_,3)),S.setIndex(M),S.computeVertexNormals();let L=new ke(S,l);L.castShadow=L.receiveShadow=!0,a.add(L);function N(b,F,Y,Q,J,se,ce=l,xe=13){let ie=new ke(new zn(1,xe,9),ce);return ie.scale.set(Q,J,se),ie.position.set(b,F,Y),ie.castShadow=!0,a.add(ie),ie}function w(b,F,Y,Q=l){let J=new Hs(b.map(ie=>new U(...ie))),se=new Vr(J,19,1,8,!1),ce=se.attributes.position;for(let ie=0;ie<=19;ie++){let k=ie/19,C=J.getPointAt(k),D=Ue.lerp(F,Y,k);for(let z=0;z<=8;z++){let P=ie*9+z;ce.setXYZ(P,C.x+(ce.getX(P)-C.x)*D,C.y+(ce.getY(P)-C.y)*D,C.z+(ce.getZ(P)-C.z)*D)}}se.computeVertexNormals();let xe=new ke(se,Q);xe.castShadow=!0,a.add(xe)}N(-.18,2.39,.19,.156,.072,.268),N(.235,2.41,.18,.142,.077,.246),N(-.061,4.21,.016,.122,.16,.11),N(-.067,4.43,.022,.184,.236,.156),N(-.062,4.341,.092,.146,.11,.13),N(-.083,4.407,.179,.056,.073,.064);for(let b of[-.147,.007])N(b,4.483,.153,.045,.025,.02,h);N(-.251,4.44,.037,.036,.068,.036),N(.111,4.44,.029,.035,.065,.037);for(let b=0;b<10;b++){let F=b*.628;N(-.066+Math.cos(F)*.143,4.576+.03*Math.sin(b*1.7),.018+Math.sin(F)*.114,.061,.058,.056,h,8)}w([[-.345,3.99,.015],[-.65,3.81,.121],[-.825,3.94,.163],[-.975,4.24,.173]],.148,.069),N(-1.02,4.279,.173,.077,.112,.053).rotation.z=.39;for(let b=0;b<4;b++)N(-1.089+b*.034,4.36+b*.01,.184,.021,.063,.029).rotation.z=.32;w([[.29,3.98,.02],[.45,3.68,.081],[.36,3.61,.262],[.09,3.63,.351]],.124,.068),N(.017,3.65,.344,.098,.064,.065),w([[.4,4.1,.038],[.39,3.73,.283],[.46,3.36,.108],[.37,2.72,.117]],.117,.047,h),w([[-.31,3.85,.226],[.02,3.7,.289],[.31,3.65,.243]],.045,.033,h),w([[.36,3.47,.229],[.14,3.175,.305],[-.16,2.87,.286],[-.38,2.56,.252]],.039,.021,h)}function ld(s,e,t,n,i,r){let{block:o,material:a,stone:c,facade:l,terrain:h,shape:u}=i,{island:f,edge:d,crossingU:p,curbAt:g,sidewalkHeight:m}=t,x=c("#a7a5a0","#888680",5,4,3.2),v=c("#bdb5a8","#a0998e",7,7,3.2),_=c("#6c813d","#708545",1,1,.95),M=c("#54655d","#717267",6,6,3),A=(O,H,X,Z=h.height,le=[])=>h.surface(new ln(u([O,...le])),H,X,Z),S=[-293.9,-195.4],L=e.route.fountain.slice(0,-1),N=h.height(...S),w=O=>L.map(H=>H.map((X,Z)=>S[Z]+(X-S[Z])*O)),b=w(1.13),F=w(.93);A(d,x,.11),A(f,_,.136);function Y(O,H,X,Z,le,ge){for(let R=0;R<O.length;R++){let y=O[R],W=O[(R+1)%O.length],re=Math.hypot(y[0]-W[0],y[1]-W[1]),te=typeof H=="function"?H(...y):H,j=typeof H=="function"?H(...W):H,Te=typeof X=="function"?X(...y):X,ve=typeof X=="function"?X(...W):X,Pe=l(s,y,W,(te+j)/2),Re=(Te+ve-te-j)/2,_e=o(Pe,0,Re*.5,0,re+.036,Re,ge,Z),be=o(Pe,0,Re+.029,0,re+.05,.063,ge+.11,le);_e.rotation.z=be.rotation.z=Math.atan2(ve-Te,re)}}Y(d,(O,H)=>h.height(O,H)-.014,(O,H)=>h.height(O,H)+.137,"#918d83","#b0aaa0",.18),Y(b,N-.57,N+.34,x,"#b3b0a7",.38),Y(F,N+.09,N+.84,M,"#a89470",.31);let Q={value:0};function J(O){let H=new vt({color:O,roughness:.28,metalness:.27});return H.onBeforeCompile=X=>{X.uniforms.waveTime=Q,X.vertexShader=X.vertexShader.replace("#include <common>",`#include <common>
varying vec2 fountainPoint;`).replace("#include <begin_vertex>",`#include <begin_vertex>
fountainPoint = position.xz;`),X.fragmentShader=X.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 fountainPoint; uniform float waveTime;`).replace("#include <color_fragment>",`#include <color_fragment>
float rip=sin(fountainPoint.x*14.0+fountainPoint.y*5.0+waveTime*2.7)*sin(fountainPoint.y*18.0-waveTime*2.4); diffuseColor.rgb *= 1.0+rip*0.14;`)},H}A(b,J("#536e6c"),.245,()=>N),A(F,J("#526b65"),.768,()=>N);let se=l(s,L[9],L[0],N);o(se,0,.535,.068,Math.hypot(L[9][0]-L[0][0],L[9][1]-L[0][1]),.41,.022,new vt({color:"#899d95",transparent:!0,opacity:.43,roughness:.3,depthWrite:!1}));let ce=[],xe=new Bn(.062,.075,.048,9);for(let O=0;O<12;O++){let H=O/11,X=Ue.lerp(-295.6,-284.39,H),Z=Ue.lerp(-192.38,-205,H);ce.push({x:X,z:Z,speed:Math.sqrt(19.62*(.5+2.15*Math.pow(H,1.5))),drift:.1+.14*H});let le=new ke(xe,a("#505850"));le.position.set(X,N+.777,Z),s.add(le)}let ie=34,k=new Float32Array(ce.length*ie*3),C=new ot,D=new Tt(k,3).setUsage(Ic);C.setAttribute("position",D),C.boundingSphere=new Bt(new U(S[0]+5,N+1.9,S[1]-3),15);let z=document.createElement("canvas");z.width=z.height=32;let P=z.getContext("2d"),G=P.createRadialGradient(16,16,1,16,16,16);G.addColorStop(0,"#fff"),G.addColorStop(.33,"#f3ffffbf"),G.addColorStop(1,"#e1faff00"),P.fillStyle=G,P.fillRect(0,0,32,32);let V=new Zi(C,new bi({map:new rn(z),color:"#e4eeeb",size:.105,transparent:!0,opacity:.82,depthWrite:!1}));s.add(V);function T(O,H){if(V.visible=Math.hypot(H.x-S[0],H.z-S[1])<77,!!V.visible){Q.value=O;for(let[X,{x:Z,z:le,speed:ge,drift:R}]of ce.entries())for(let y=0;y<ie;y++){let W=(O*.76+y/ie+X*.24)%1*2*ge/9.81,re=(X*ie+y)*3;k[re]=Z+W*(R+Math.cos(y*2.4)*.26),k[re+1]=N+.779+ge*W-4.905*W*W,k[re+2]=le+W*(.035+Math.sin(y*3.1+X)*.235)}D.needsUpdate=!0}}let B=new ni(1,1),$=new mt,de=new Map;function ue(O,H,X,Z,le,ge,R){$.position.set(O,H,X),$.scale.set(Z,le,ge),$.updateMatrix(),de.has(R)||de.set(R,[]),de.get(R).push($.matrix.clone())}let fe=["#dddcc9","#f1e4ce","#a94c3c","#ad593d"];for(let O=0;O<f.length;O++){let H=f[O],X=f[(O+1)%f.length],Z=Math.hypot(X[0]-H[0],X[1]-H[1]),le=Math.max(2,Math.round(Z/.21));for(let ge=0;ge<le;ge++){let R=(ge+.5)/le,y=Ue.lerp(H[0],X[0],R),W=Ue.lerp(H[1],X[1],R),re=Qc[0]-y,te=Qc[1]-W,j=Math.hypot(re,te)||1,Te=.48+.2*Math.sin((O+2)*(ge+1)*5.17),ve=y+re/j*Te,Pe=W+te/j*Te,Re=h.height(ve,Pe)+.16;ue(ve,Re,Pe,.15,.071,.15,"#596b36"),ue(ve,Re+.083,Pe,.091,.052,.098,fe[(O+Math.floor(ge/3))%4]),O%4===0&&ge===0&&ue(ve+re/j*.47,Re+.14,Pe+te/j*.47,.39,.33,.39,"#4e652e")}}for(let[O,H]of de){let X=new sn(B,a(O),H.length);H.forEach((Z,le)=>X.setMatrixAt(le,Z)),X.receiveShadow=!0,s.add(X)}let oe=[-282.8,-207.7];tx(s,oe,h.height(...oe)+.126,i),r.push([...oe,.96]);let he=[],K=[];for(let O=0;O<=28;O++){let H=-14.2+O*28.4/28,X=g(H);he.push(n.point(H,4.67)),K.push(n.point(H,X))}for(let O=1;O<K.length;O++){let H=he[O-1],X=he[O],Z=K[O],le=K[O-1];A([H,X,Z,le],v,.014,m)}for(let O=1;O<K.length;O++){let H=-14.2+(O-.5)*28.4/28;if(Math.abs(H-p)<1.5)continue;let X=K[O-1],Z=K[O],le=(h.height(...X)+h.height(...Z))*.5,ge=l(s,X,Z,le),R=o(ge,0,.051,0,Math.hypot(Z[0]-X[0],Z[1]-X[1])+.015,.13,.18,"#aaa59a");R.rotation.z=Math.atan2(h.height(...Z)-h.height(...X),Math.hypot(Z[0]-X[0],Z[1]-X[1]))}let E=g(p)+.18;for(let O of[-12,12.4]){let H=g(O)+.2,X=l(s,n.point(O-.22,H),n.point(O+.22,H),h.height(...n.point(O,H)));o(X,0,.002,0,.45,.022,.27,"#494944");for(let Z=0;Z<6;Z++)o(X,(Z-2.5)*.064,.016,0,.029,.01,.2,"#777870")}for(let O=0;O<9;O++){let H=E+O*.53;A([n.point(p-1.42,H),n.point(p+1.42,H),n.point(p+1.42,H+.28),n.point(p-1.42,H+.28)],a("#e1ddd2"),.02)}let ae=[n.point(p-1.32,E-.93),n.point(p+1.32,E-.93),n.point(p+1.32,E-.19),n.point(p-1.32,E-.19)];return A(ae,c("#b1916e","#95846e",8,3,1.3),.022,m),T}function hd(s,e,t,n,i,r){let o=e.point(12.5,12.7),a=new lt;a.position.set(o[0],t(...o)+.015,o[1]),a.rotation.y=e.angle+Math.PI/2+.24,s.add(a);let c="#a34538",l="#282927",h="#373b38";function u(p,g){let m=new ot,x=[],v=[];for(let[A,S,L,N]of p)for(let[b,F]of[[-S+.12,L],[-S,L+.12],[-S,N-.12],[-S+.12,N],[S-.12,N],[S,N-.12],[S,L+.12],[S-.12,L]])x.push(b,F,A);let _=(p.length-1)*8;for(let A=1;A<7;A++)v.push(0,A,A+1,_,_+A+1,_+A);for(let A=8;A<=_;A+=8)for(let S=0;S<8;S++){let L=A-8+S,N=A-8+(S+1)%8;v.push(L,L+8,N,N,L+8,N+8)}m.setAttribute("position",new Xe(x,3)),m.setIndex(v),m.computeVertexNormals();let M=new ke(m,new vt({color:g,metalness:.23,roughness:.43}));M.castShadow=M.receiveShadow=!0,a.add(M)}u([[-1.81,.76,.53,1.02],[-1.61,.83,.44,1.1],[.58,.83,.46,1.1],[1.57,.79,.49,1.06],[1.76,.72,.58,.98]],c),u([[-1.68,.71,1.01,1.56],[-1.49,.73,1.03,1.69],[.45,.72,1.04,1.66],[.82,.75,1.03,1.21]],c);let f=new vt({color:"#435351",side:zt,roughness:.32,metalness:.25});function d(p,g,m,x){let v=new ot;v.setAttribute("position",new Xe([...p,...g,...m,...p,...m,...x],3)),v.computeVertexNormals(),a.add(new ke(v,f))}for(let p of[-1,1]){for(let[m,x,v,_]of[[-1.56,-.56,-.56,-1.47],[-.45,.65,.41,-.45]])d([p*.759,1.12,m],[p*.759,1.12,x],[p*.734,1.56,v],[p*.734,1.56,_]);i(a,p*.83,1.325,.49,.2,.105,.15,h),i(a,p*.827,.93,-.33,.038,.051,.14,h),i(a,p*.64,.845,-1.819,.23,.14,.035,"#984034");for(let m of[-1.12,1.11]){let x=new ke(new Bn(.333,.333,.215,16),n(l));x.rotation.z=Math.PI/2,x.position.set(p*.747,.34,m),x.castShadow=!0,a.add(x);let v=new ke(new Bn(.163,.163,.025,12),n("#90928a"));v.rotation.z=Math.PI/2,v.position.set(p*.86,.34,m),a.add(v)}let g=new ke(new Bn(.122,.122,.085,14),n("#dfd8b8"));g.rotation.x=Math.PI/2,g.position.set(p*.562,.89,1.757),a.add(g)}d([-.65,1.11,.79],[.65,1.11,.79],[.61,1.55,.557],[-.61,1.55,.557]),d([.64,1.11,-1.715],[-.64,1.11,-1.715],[-.59,1.49,-1.695],[.59,1.49,-1.695]),i(a,0,.88,1.775,.8,.19,.046,h);for(let p of[.824,.877,.928])i(a,0,p,1.805,.76,.02,.027,"#72756c");for(let p of[-1.8,1.77])i(a,0,.598,p,1.65,.13,.18,h),i(a,0,.698,p+Math.sign(p)*.095,.36,.076,.022,"#d7d1bd");for(let p of[-1.17,-.55,0,.55,1.17])r.push([o[0]+Math.sin(a.rotation.y)*p,o[1]+Math.cos(a.rotation.y)*p,.8])}function ud(s){let{origin:[e,t],step:[n,i],size:[r,o],values:a,metresAboveSeaLevel:c}=s,l=(m,x)=>Float32Array.from(m,(v,_)=>{let M=x===1?_%r:Math.floor(_/r),A=x===1?r:o,S=L=>m[_+x*(Ue.clamp(M+L,0,A-1)-M)];return(S(-2)+4*S(-1)+6*S(0)+4*S(1)+S(2))/16}),h=l(l(a,1),r);function u(m,x){let v=Ue.clamp((m-e)/n,0,r-1),_=Ue.clamp((x-t)/i,0,o-1),M=Math.min(r-2,Math.floor(v)),A=Math.min(o-2,Math.floor(_)),S=v-M,L=_-A,N=A*r+M;return Ue.lerp(Ue.lerp(h[N],h[N+1],S),Ue.lerp(h[N+r],h[N+r+1],S),L)-c}function f(m,x){let v=new cn(630,555,252,222);v.rotateX(-Math.PI/2),v.translate(-155,-.15,-131);let _=v.attributes.position;for(let A=0;A<_.count;A++)_.setY(A,_.getY(A)+u(_.getX(A),_.getZ(A)));v.computeVertexNormals();let M=new ke(v,new vt({color:x,roughness:1}));M.receiveShadow=!0,m.add(M)}let d=new Map;function p(m,x,v=0,_=u){let M=m.attributes.position,A=m.attributes.uv,S=F=>[M.getX(F),M.getY(F),A.getX(F),A.getY(F)],L=(F,Y)=>F.map((Q,J)=>(Q+Y[J])/2);function N(F,Y,Q){let J=[[F,Y,Q],[Y,Q,F],[Q,F,Y]],se=J.map(([z,P])=>(z[0]-P[0])**2+(z[1]-P[1])**2),ce=Math.max(...se);if(ce>12.25){let[z,P,G]=J[se.indexOf(ce)],V=L(z,P);N(z,V,G),N(V,P,G);return}let xe=Math.floor((F[0]+Y[0]+Q[0])/144),ie=Math.floor((F[1]+Y[1]+Q[1])/144),k=[x.id,xe,ie].join(":");d.has(k)||d.set(k,{mat:x,vertices:[],texCoords:[]});let{vertices:C,texCoords:D}=d.get(k);for(let[z,P,G,V]of[F,Q,Y])C.push(z,_(z,P)+v,P),D.push(G,V)}let w=m.index,b=w?.count??M.count;for(let F=0;F<b;F+=3)N(...[0,1,2].map(Y=>S(w?w.getX(F+Y):F+Y)));m.dispose()}function g(m){for(let{mat:x,vertices:v,texCoords:_}of d.values()){let M=new ot;M.setAttribute("position",new Xe(v,3)),M.setAttribute("uv",new Xe(_,2)),M.computeVertexNormals();let A=new ke(M,x);A.receiveShadow=!0,m.add(A)}d.clear()}return{height:u,base:f,surface:p,finish:g,zero:c}}function ro(s,e,t,n){let i=n[0]-t[0],r=n[1]-t[1],o=Math.hypot(i,r)||1,a=Ue.clamp(((s-t[0])*i+(e-t[1])*r)/(o*o),0,1),c=t[0]+a*i,l=t[1]+a*r;return{distance:Math.hypot(s-c,e-l),side:((e-l)*i-(s-c)*r)/o}}var dd=[-148.47,-91.04],fd=[-113.15,-65.97],Qs=new Set(["4498152","146233005","50220099"]);function el(s,e){if(s.id==="50220099")return{half:5.2,north:2.6,south:2.8,curb:0,park:!0};if(s.id==="146233005"){if(e>=4)return{half:3.9,north:2.4,south:3.1,curb:0,park:!0};let t=(e-1)/2;return{half:3,north:Ue.lerp(3.7,2.9,t),south:Ue.lerp(5,3.1,t),curb:.105,park:!1}}return{half:3,north:2.75,south:2.9,curb:.105,park:!1}}function g0(s,e,t){if(!t)return 0;let n=t*Ue.smoothstep(Math.hypot(s-dd[0],e-dd[1]),5.8,10.8);return n*=Ue.smoothstep(Math.hypot(s-fd[0],e-fd[1]),4.1,8),n}function pd(s,e){let t=s.filter(n=>Qs.has(n.id)).flatMap(n=>n.points.slice(1).map((i,r)=>({a:n.points[r],b:i,...el(n,r+1)})));return(n,i)=>{let r=0,o=1/0;for(let a of t){let c=ro(n,i,a.a,a.b),l=c.side<0?a.north:a.south;if(c.distance>=o||c.distance>a.half+l+.1)continue;o=c.distance;let h=Math.abs(c.side)-a.half;r=Ue.smoothstep(h,-.08,.12)*g0(n,i,a.curb)}return e(n,i)+r}}function md(s,e,t,n,i,r,o){let{block:a,stone:c,material:l,facade:h,arch:u,shape:f,terrain:d,grade:p}=i,{mercadal:g,ids:m}=e.route,x=c("#827e75","#67645d",8,9,2.1),v=c("#b4aea2","#979184",5,8,2.1),_=c("#90867c","#70685e",6,11,2.25),M=c("#a59c8c","#81796a",5,8,2.4),A=[],S=new Map,L=new zn(1,10,7);function N(C,D,z,P=d.height){d.surface(new ln(f([C])),z,D,P)}function w(C,D,z,P,G,V,T){let B=new ke(L,l(T));B.position.set(C,D,z),B.scale.set(P,G,V),B.castShadow=!0,S.has(B.material)||S.set(B.material,[]),B.updateMatrix(),S.get(B.material).push(B.matrix)}function b(C,D,z){let P=new ke(new zn(.53,16,10,0,Math.PI*2,.68,2.23),l("#6d6460")),G=p(C,D);P.position.set(C,G+.49,D),s.add(P),w(C,G+.79,D,.4,.24,.4,"#556940");for(let V=0;V<6;V++){let T=V*Math.PI/3;w(C+Math.cos(T)*.23,G+.99,D+Math.sin(T)*.23,.09,.062,.09,z%2?"#e7d8c3":"#9f4e62")}A.push([C,D,.52])}function F(C,D){let z=p(C,D);N([[C-.66,D-.66],[C+.66,D-.66],[C+.66,D+.66],[C-.66,D+.66]],.012,l("#655749"),p),a(s,C,z+1.3,D,.21,2.55,.22,"#776453");for(let P=0;P<5;P++){let G=P*Math.PI*.4;w(C+Math.sin(G)*.58,z+2.8+P%3*.31,D+Math.cos(G)*.62,1.08,.96,.96,["#566d43","#5c784a","#6a8150"][P%3])}A.push([C,D,.21])}function Y(C,D,z,P){let G=p(C,D),V=new lt;V.position.set(C,G,D),V.rotation.y=Math.atan2(-P,z),s.add(V);let T="#484740";a(V,0,.24,0,.22,.48,.22,T),a(V,0,1.88,0,.11,3.55,.11,T),a(V,0,3.32,0,1.08,.09,.08,T);for(let B of[-1,1]){let $=a(V,B*.35,3.3,0,.68,.069,.069,T);$.rotation.z=B*.19,a(V,B*.62,3.45,0,.23,.32,.23,"#dcd3b5"),a(V,B*.62,3.63,0,.32,.11,.32,T),a(V,B*.62,3.26,0,.17,.07,.17,T)}A.push([C,D,.15])}function Q(C,D){let z=h(s,[C[0]-D[0],C[1]-D[1]],[C[0]+D[0],C[1]+D[1]],p(...C));for(let P of[-.7,.7])a(z,P,.24,0,.12,.48,.51,"#414544"),a(z,P,.61,-.22,.075,.68,.08,"#414544");for(let P=0;P<5;P++)a(z,0,.48,(P-2)*.1,1.94,.06,.085,"#805740");for(let P=0;P<3;P++)a(z,0,.66+P*.095,-.22,1.94,.073,.06,"#805740");A.push([...C,.42])}function J(C,D,z,P,G,V,T=d.height){let B=Math.hypot(D[0]-C[0],D[1]-C[1]);if(B<.1)return;let $=(D[0]-C[0])/B,de=(D[1]-C[1])/B,ue=(fe,oe,he)=>[fe[0]-de*oe+$*he,fe[1]+$*oe+de*he];N([ue(C,z,-.45),ue(D,z,.45),ue(D,P,.45),ue(C,P,-.45)],V,G,T)}let{island:se}=r;N(g,.025,M);for(let C=0;C<14;C++){let D=-238-C*4,z=-269+C*3.8;if(D<-281)break;F(z,D),C%3===0&&Q([z+2.2,D-1],[.68,-.73])}let ce=ld(s,e,r,o,i,A);hd(s,o,p,l,a,A);for(let C of t.filter(D=>Qs.has(D.id))){let D=8,z=0;for(let P=1;P<C.points.length;P++){let G=C.points[P-1],V=C.points[P],T=V[0]-G[0],B=V[1]-G[1],$=Math.hypot(T,B);if($<.1)continue;let de=C.id==="50220099",ue=C.id==="146233005"&&P>=4,{half:fe,north:oe,south:he,curb:K,park:E}=el(C,P);{let ae=(O,H)=>d.height(O,H)+g0(O,H,K);J(G,V,-fe,fe,C.id==="4498152"?M:x,-.006),J(G,V,-fe-oe,-fe,v,.006,ae),J(G,V,fe,fe+he,v,.006,ae);for(let O of de?[-1,1]:[-1]){if(!E)continue;let H=[O*(fe-1.88),O*(fe-.13)].sort((Z,le)=>Z-le);J(G,V,...H,_,.011);let X=O*(fe-1.88);J(G,V,X-.034,X+.034,l("#b4a893"),.015)}for(let O of[-1,1])for(let H=0;H<Math.ceil($/1.85);H++){let X=Math.ceil($/1.85),Z=$/X,le=(H+.5)*Z,ge=G[0]+(T*le-B*fe*O)/$,R=G[1]+(B*le+T*fe*O)/$,y=g0(ge,R,K),W=a(s,ge,d.height(ge,R)+y*.48,R,Z+.009,y+.039,.154,"#a49b8e",Math.atan2(-B,T)),re=ae(ge+T/$,R+B/$)-ae(ge-T/$,R-B/$);W.rotateZ(Math.atan2(re,2))}for(;D<$-1;){let O=ue||z%2?1:-1,H=G[0]+(T*D-B*(fe+1.3)*O)/$,X=G[1]+(B*D+T*(fe+1.3)*O)/$;if(n(H,X)||(z%3===0?b(H,X,z):z%3===1?F(H,X):Q([H,X],[T/$,B/$])),z%4===0){let Z=-O,le=fe+1.57,ge=G[0]+(T*D-B*le*Z)/$,R=G[1]+(B*D+T*le*Z)/$;n(ge,R)||Y(ge,R,T,B)}D+=z++%2?9:13}D=Math.max(2,D-$)}}}let xe=[-143.5,-87.5],ie=[.81,.59],k=[-.59,.81];for(let C=-5;C<=5;C++){let D=C*.51,z=[xe[0]+k[0]*D,xe[1]+k[1]*D],P=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([G,V])=>[z[0]+G*ie[0]*1.24+V*k[0]*.15,z[1]+G*ie[1]*1.24+V*k[1]*.15]);N(P,.023,l("#dfd7c6"))}for(let C of[-1,1]){let D=xe[0]+k[0]*3.22*C,z=xe[1]+k[1]*3.22*C;N([[-1,-1],[1,-1],[1,1],[-1,1]].map(([P,G])=>[D+P*ie[0]*1.24+G*k[0]*.37,z+P*ie[1]*1.24+G*k[1]*.37]),.021,l("#ae8862"),p)}for(let C of e.buildings)if(!C.landmark)for(let[D]of C.polygons)for(let z=1;z<D.length;z++){let P=D[z-1],G=D[z],V=Math.hypot(G[0]-P[0],G[1]-P[1]),T=(P[0]+G[0])/2,B=(P[1]+G[1])/2;if(T<-113||T>-36||V<4)continue;let $=-65.97+(T+113.15)*.661;if($-B<4||$-B>10||Math.abs(G[1]-P[1]-.66*(G[0]-P[0]))>V*.4)continue;let de=P[0]<G[0]?h(s,P,G,p(T,B)):h(s,G,P,p(T,B)),ue=Math.max(1,Math.round(V/3));for(let fe=0;fe<ue;fe++){let oe=V/ue,he=(fe+.5)*oe-V/2;u(de,he,.1,.46,oe*.96,3.05,"#b3a28b"),u(de,he,.11,.57,oe*.74,2.7,"#4c4540"),a(de,he-oe*.48,1.29,.57,.23,2.46,.38,"#a69882"),a(de,he,2.04,.69,.15,.25,.13,"#c1ab80")}}for(let[C,D]of S){let z=new sn(L,C,D.length);D.forEach((P,G)=>z.setMatrixAt(G,P)),z.castShadow=z.receiveShadow=!0,s.add(z)}return{island:se,props:A,animate:ce,routeRoads:t.filter(C=>m.includes(C.id))}}var gd="5442701WM8854S",tl=[-5.92,-2.96,0,2.96,5.92],oo=[-9.62,9.62],_d=[-11.6,-7.55,-4.44,-1.48,1.48,4.44,7.55,11.6],y0=[{front:1.04,top:.138},{front:.733,top:.276},{front:.426,top:.414}],_0=.414,yn=-2.84,ls=11.94;function yd(s,e){let[t,,,n]=s.route.hall,i=Math.hypot(n[0]-t[0],n[1]-t[1]),r=(n[0]-t[0])/i,o=(n[1]-t[1])/i,a=(t[0]+n[0])/2+.445*r-1.1*o,c=(t[1]+n[1])/2+.445*o+1.1*r,l=(d,p)=>[a+d*r-p*o,c+d*o+p*r],h=(d,p)=>[(d-a)*r+(p-c)*o,(p-c)*r-(d-a)*o],u=e(...l(0,1.07))+.023;return{rear:yn,angle:Math.atan2(-o,r),point:l,local:h,level:u,walkable(d,p){let[g,m]=h(d,p);return Math.abs(g)<13.7&&m>yn&&m<6.2},blocks(d,p){let[g,m]=h(d,p),x=Math.abs(g);return m<yn||m>1.09||x>12.05?!1:m>-.56&&m<.35&&_d.some((v,_)=>Math.abs(v-g)<(_===0||_===7?.49:.31))?!0:x>11.32&&m<-.32&&(m>-.62||m<-2.37)},grade(d,p){let g=e(d,p);if(Math.abs(d-a)>18||Math.abs(p-c)>18)return g;let[m,x]=h(d,p),v=Math.abs(m);if(v>13.7||x<yn||x>5.1)return g;if(v<=ls&&x<y0[2].front)return u+_0;if(v<=ls){let _=y0.findLast(M=>x<=M.front);if(_)return u+_.top}return g+(u-g)*(1-Ue.smoothstep(x,1.06,5.1))*(1-Ue.smoothstep(v,ls,13.7))}}}function xd(s,e,t){let n=s.map(r=>t.local(...r)),i=[];for(let r=1;r<n.length;r++){let[o,a]=n[r-1],[c,l]=n[r];if(a<=e&&i.push(t.point(o,a)),a<e!=l<e){let h=(e-a)/(l-a);i.push(t.point(Ue.lerp(o,c,h),e))}}return i.length&&i.push(i[0]),i}function vd(s,e,t){let n=document.createElement("canvas");n.width=s,n.height=e,t(n.getContext("2d"));let i=new rn(n);return i.colorSpace=gt,i.anisotropy=4,i}function nx(){let s=vd(256,256,e=>{e.fillStyle="#eeeae0",e.fillRect(0,0,256,256),e.strokeStyle="#4b4d44",e.lineWidth=6,e.beginPath(),e.arc(128,128,119,0,Math.PI*2),e.stroke(),e.fillStyle="#343631",e.font="22px Georgia",e.textAlign="center",e.textBaseline="middle",["XII","I","II","III","IIII","V","VI","VII","VIII","IX","X","XI"].forEach((t,n)=>{let i=n*Math.PI/6;e.fillText(t,128+91*Math.sin(i),128-91*Math.cos(i))}),e.lineCap="round";for(let[t,n,i]of[[-.94,63,8],[.2,82,5]])e.strokeStyle="#272b28",e.lineWidth=i,e.beginPath(),e.moveTo(128,128),e.lineTo(128+Math.sin(t)*n,128-Math.cos(t)*n),e.stroke()});return new vt({map:s,roughness:.72})}function Md(s,e,t,{block:n,arch:i,stone:r,material:o,terrain:a,shape:c,polygon:l}){let h=new lt;h.position.set(t.point(0,0)[0],t.level,t.point(0,0)[1]),h.rotation.y=t.angle,s.add(h);let u=r("#ae684e","#9a7661",11,30,2.43),f=r("#a67158","#8c7262",9,20,2.2),d=r("#c4b397","#a6967d",4,7,3.8),p=r("#a49584","#82796d",7,8,2.5),g="#cab79a",m="#e6dfd0",x="#332a23",v="#403c30",_=Math.min(...e.polygons[0][0].map(C=>t.grade(...C)))-.4;for(let[C,...D]of e.polygons){let z=xd(C,yn,t);z.length>3&&l(s,[z,...D],t.level+4.04-_,u,"#704f42",_),l(s,[xd(C,-.27,t),...D],3.64,u,"#744e3d",t.level+4.04)}let M=[t.point(-13.7,1.04),t.point(13.7,1.04),t.point(13.7,5.1),t.point(-13.7,5.1)];a.surface(new ln(c([M])),p,.008,t.grade);for(let[C,D]of[[-12.31,-.85],[12.31,-.85]]){let z=[t.point(C-.36,D-2),t.point(C+.36,D-2),t.point(C+.36,1.05),t.point(C-.36,1.05)];a.surface(new ln(c([z])),p,.014,t.grade)}n(h,0,(_0-.78)/2,(yn+.426)/2,ls*2,_0+.78,.426-yn,p);for(let C=0;C<2;C++){let{front:D,top:z}=y0[C],P=y0[C+1].front;n(h,0,(z-.76)/2,(D+P)/2,ls*2,z+.76,D-P,f),n(h,0,z-.021,D-.021,ls*2,.042,.063,g)}n(h,0,_0-.022,.412,ls*2,.044,.058,g);function A(C,D,z,P,G,V,T,B,$,de,ue=0){let fe=G/2,oe=.045,he=new Xt;he.moveTo(-P/2,oe).lineTo(-fe,oe).lineTo(-fe,V),he.absarc(0,V,fe,Math.PI,0,!0),he.lineTo(fe,oe).lineTo(P/2,oe).lineTo(P/2,T).lineTo(-P/2,T).closePath();let K=new an(he,{depth:B,bevelEnabled:!1,curveSegments:13}),E=new ke(K,o($)),ae=new lt;ae.position.set(D,0,z),ae.rotation.y=ue,C.add(ae),E.position.set(0,0,-B/2),E.castShadow=E.receiveShadow=!0,ae.add(E);let O=[];for(let X=0;X<13;X++){let Z=X*Math.PI/13+.012,le=(X+1)*Math.PI/13-.012,ge=new Xt;ge.moveTo(Math.cos(Z)*fe,V+Math.sin(Z)*fe);for(let[y,W]of[[fe+.235,Z],[fe+.235,le],[fe,le]])ge.lineTo(Math.cos(W)*y,V+Math.sin(W)*y);ge.closePath();let R=new an(ge,{depth:.07,bevelEnabled:!1});R.translate(0,0,B/2-.022),O.push(R)}let H=new ke(x0(O),o(de));for(let X of O)X.dispose();H.receiveShadow=!0,ae.add(H)}for(let C of tl)A(h,C,0,2.96,2.3,2.37,4.1,.64,d,"#bfaa89");for(let C of oo)A(h,C,-.036,4.5,2.34,2.4,4.15,.72,u,"#b17b62");for(let C of[-1,1])A(h,C*11.6,-1.55,2.93,1.92,2.23,4.12,.68,u,"#b17b62",C*Math.PI/2),n(h,C*11.61,.39,-2.9,.69,.76,.39,g);for(let[C,D]of _d.entries()){let z=C===0||C===7;n(h,D,.4,.01,z?.96:.61,.8,z?1:.68,g),z||n(h,D,3.88,.355,.18,.52,.11,"#aa987a")}n(h,0,3.98,-1.6,23.7,.2,2.79,d),n(h,0,5.91,-.233,15.1,3.56,.52,u),n(h,0,6.76,.039,15.14,.12,.17,"#aa785f"),n(h,0,7.56,-.11,15.43,.16,.56,"#77513e");for(let C of[...oo,...tl]){i(h,C,.44,yn+.016,1.57,2.72,"#544032"),n(h,C,1.6,yn+.103,1.3,2.19,.1,"#372e28");for(let D of[-.32,.32])n(h,C+D,1.76,yn+.164,.47,1.33,.034,"#50463b"),n(h,C+D,2.13,yn+.186,.37,.45,.022,"#444443");n(h,C,1.54,yn+.199,.058,.11,.053,"#9b7955"),n(h,C+.12,3.61,-1.58,.27,.25,.27,"#ceb88c")}let S=vd(1024,128,C=>{C.fillStyle="#49382b",C.font="68px Georgia",C.textAlign="center",C.textBaseline="middle",C.fillText("C A S A   C O N S I S T O R I A L",512,66,1e3)}),L=new ke(new cn(10.3,.49),new vt({map:S,transparent:!0,alphaTest:.16}));L.position.set(0,3.86,.339),h.add(L);let N=new Map,w=new ni(1,1),b=new mt;function F(C,D,z,P,G,V,T){N.has(C)||N.set(C,[]),b.position.set(D,z,P),b.scale.set(G,V,T),b.updateMatrix(),N.get(C).push(b.matrix.clone())}function Y(C,D,z,P){n(h,C,D,z,P,.16,.28,"#69503a");for(let G=0;G<Math.ceil(P/.31);G++){let V=(G+.5)/Math.ceil(P/.31)-.5,T=.135+G%3*.016;F(["#647038","#758247","#536637"][G%3],C+V*P,D+.125,z+Math.sin(G*2.9)*.082,T,.123,.155)}}function Q(C,D,z,P){n(h,C,4.19,z-P/2,D,.24,P,g),n(h,C,4.32,z-P/2,D+.09,.07,P+.065,"#e2cbab");for(let V of[4.43,5.145])n(h,C,V,z-.045,D,.043,.043,v);let G=Math.ceil(D/.126);for(let V=0;V<=G;V++)n(h,C+(V/G-.5)*D,4.79,z-.045,.021,.72,.027,v);for(let V of[-1,1])for(let T of[4.43,5.145])n(h,C+V*D/2,T,z-P*.55,.033,.039,P,v);for(let V=0;V<Math.floor(D/1.26);V++){let T=Math.floor(D/1.26);Y(C+((V+.5)/T-.5)*D,5.11,z,D/T-.14)}}Q(0,14.95,.78,1.02);for(let C of[-7.34,-4.43,4.43,7.34])n(h,C,4.73,.69,.32,.82,.22,g),n(h,C,5.14,.69,.47,.12,.31,"#cfb793");let J=new zn(.21,9,6,0,Math.PI*2,Math.PI*.51,Math.PI*.43);for(let C of[-7.29,-4.44,-1.48,1.48,4.44,7.29]){let D=new ke(J,o("#614a36"));D.position.set(C,1.86,.55),h.add(D),n(h,C,2.16,.445,.024,.57,.035,v),n(h,C,2.44,.45,.028,.031,.31,v);for(let z=0;z<5;z++){let P=z*2.399,G=C+.143*Math.cos(P),V=1.87+z*.032,T=.57+.146*Math.sin(P);F(z%2?"#627841":"#748942",G,V,T,.144,.144,.137),F(z%2?"#bc7946":"#aa573a",G+.025,V+.112,T+.043,.042,.034,.038)}}for(let C of oo)Q(C,3.55,.61,.9);for(let[C,D]of N){let z=new sn(w,o(C),D.length);D.forEach((P,G)=>z.setMatrixAt(G,P)),z.receiveShadow=!0,h.add(z)}for(let C of[...oo,...tl]){let D=C===0?1.54:1.3;n(h,C,5.56,.07,D+.18,2.13,.21,"#79503a"),n(h,C,5.54,.192,D,1.93,.074,"#674f3e");for(let z=0;z<17;z++)n(h,C,4.64+z*.108,.233,D-.05,.017,.024,"#806653");n(h,C,4.56,.19,D+.12,.11,.23,g)}let se=nx();function ce(C,D,z,P,G,V){let T=Math.max(0,(P-G)*.5),B=P*.5,$=G*.5,de=[],ue=[],fe=[[-B,0,$],[B,0,$],[B,0,-$],[-B,0,-$]],oe=[[-T,V,0],[T,V,0]],he=[[fe[0],fe[1],oe[1],oe[0]],[fe[1],fe[2],oe[1]],[fe[2],fe[3],oe[0],oe[1]],[fe[3],fe[0],oe[0]]];for(let ae of he){let O=new U(...ae[0]),H=new U(...ae[1]).sub(O).normalize(),X=new U(...ae[2]).sub(O);X.addScaledVector(H,-X.dot(H)).normalize();for(let Z=1;Z<ae.length-1;Z++)for(let le of[0,Z,Z+1]){let ge=new U(...ae[le]).sub(O);de.push(...ae[le]),ue.push(ge.dot(H),ge.dot(X))}}let K=new ot;K.setAttribute("position",new Xe(de,3)),K.setAttribute("uv",new Xe(ue,2)),K.computeVertexNormals();let E=new ke(K,xe);E.position.set(C,z,D),E.castShadow=E.receiveShadow=!0,h.add(E)}let xe=r("#9a7354","#624b3e",7,5,1.75);ce(0,-2.81,7.71,15.92,6.2,1.12);for(let C of oo){n(h,C,6.64,-1.93,4.58,5.06,4.22,u),n(h,C,9.22,-1.93,4.7,.66,4.48,m),n(h,C,8.85,-1.93,4.63,.19,4.4,"#a66c50"),ce(C,-1.93,9.57,5.4,5.06,1.36);for(let z of[-1.12,1.12])i(h,C+z,8.16,.237,.45,1,"#514f47");for(let z=0;z<28;z++){let P=z*Math.PI/14,G=n(h,C+Math.sin(P)*.7,7.39+Math.cos(P)*.7,.243,.124,.197,.12,"#ba8565");G.rotation.z=-P}let D=new ke(new Ki(.6,40),se);D.position.set(C,7.39,.317),h.add(D),n(h,C,11.14,-1.93,.059,.84,.061,v),n(h,C,11.44,-1.93,.39,.047,.061,v)}for(let C of[-1,1])for(let D of[-5.35,-8.22,-11.08,-13.95,-16.82,-19.69,-22.56]){let z=C===1?11.84+(D+5.42)*.035:-12.06+(D+4.77)*.029,P=D===-11.08?1.63:1.55,G=new lt;G.position.set(z,0,D),G.rotation.y=C*Math.PI/2,h.add(G);for(let V of[P,5.51])n(G,0,V,.08,.91,1.76,.14,"#916e53"),n(G,0,V,.161,.73,1.56,.07,"#4e4236"),n(G,0,V-.86,.14,1.04,.095,.33,g),n(G,0,V,.209,.041,1.54,.065,"#785d45")}for(let C of[-1.33,1.33]){n(h,C,6.38,.29,.26,3.55,.39,g);for(let D of[4.61,7.12,7.77])n(h,C,D,.33,.43,.2,.51,"#ab9070")}i(h,0,6.32,.25,2.47,2.05,"#bda17c"),i(h,0,6.7,.34,1.89,1.76,"#cfb793");let ie=new Xt;ie.moveTo(-.39,.48).lineTo(.39,.48).lineTo(.32,-.13).quadraticCurveTo(.29,-.39,0,-.52).quadraticCurveTo(-.29,-.39,-.32,-.13).closePath();let k=new ke(new an(ie,{depth:.07,bevelSize:.038,bevelThickness:.033,bevelSegments:2}),o("#ab906b"));k.position.set(0,7.43,.515),h.add(k);for(let[C,D]of[[-1.25,["#ae2633","#d6ae47","#ae2633"]],[0,["#af4144","#ebdfc9","#567140"]],[1.25,["#344980","#344980","#344980"]]]){let z=new lt;z.position.set(C,5.22,.72),z.rotation.x=.25,h.add(z),n(z,0,1.21,0,.043,2.55,.043,"#635541");for(let[P,G]of D.entries())n(z,.32,1.91-P*.28,.016,.68,.285,.025,G)}}var bd="#393833",nl="#644b3c",ao="#c5ad8b",ix="#4e5e65";function wi(s,e,t,n,i,r,o,a,c="glass"){if(a(s,e,t,n,i+.19,r+.18,.15,o),a(s,e,t,n+.09,i,r,.066,c==="shutter"?"#777166":ix),c==="shutter")for(let l=1;l<8;l++)a(s,e,t-r/2+l*r/8,n+.13,i,.021,.022,"#625d52");else a(s,e,t,n+.14,.042,r,.043,nl),a(s,e,t+.24*r,n+.14,i,.043,.043,nl),a(s,e-i*.2,t+.04,n+.127,i*.27,r*.85,.012,"#65757b");a(s,e,t-r/2-.05,n+.09,i+.28,.08,.23,o)}function v0(s,e,t,n,i,r,o=bd){for(let a of[t,t+.57])r(s,e,a,n,i,.049,.043,o);for(let a=-Math.floor(i/.28);a<=Math.floor(i/.28);a++)r(s,e+a*.125,t+.27,n,.025,.56,.035,o);for(let a of[-1,1])r(s,e+a*i*.5,t+.57,n-.26,.045,.045,.55,o)}function hs(s,e,t,n,i,r,o){r(s,e,t-.08,n-.22,i+.15,.15,.65,o),v0(s,e,t+.06,n+.095,i,r);for(let a of[-1,1])r(s,e+a*i*.34,t-.28,n-.25,.12,.26,.42,o)}function M0(s,e,t,n){let i=Math.ceil(e/.92),r=e/i;for(let o=0;o<i;o++){let a=(o+.5)*r-e*.5,c=n(s,a,t(a)+.16,.039,r+.015,.38,.096,"#a2998a");c.rotation.z=Math.atan2(t(a+r*.5)-t(a-r*.5),r)}}function Sd(s,e,t,n,i,r,{block:o,arch:a},c){if(c==="apartment")return sx(s,e,t,i,o);if(c==="raso-white"||c==="raso-red")return rx(s,e,t,i,o,c);let l=Math.max(1,Math.floor(e/(r?2.55:2.9))),h=e/l,u=["#d3c7b1","#bda485","#ddd0b6","#ab9073"][n%4],f=r&&e>4&&n%7!==0;o(s,0,t-.15,.19,e,.25,.32,n%3===0?u:"#765c4b"),o(s,0,t-.42,.08,e,.088,.14,u),M0(s,e,i,o),f&&o(s,0,Math.max(i(0)+2.95,2.7),.12,e,.16,.28,u);for(let d=0;d<l;d++){let p=(d+.5)*h-e/2,g=i(p);if(d===0||!f){let m=Math.min(1.05,h*.58);o(s,p,g+.071,.19,m+.2,.14,.41,"#a89c87"),o(s,p,g+1.075,.12,m+.17,2.12,.15,u),o(s,p,g+1.06,.22,m,1.98,.067,n%4===0?"#545f50":nl);for(let x of[-1,1])o(s,p+x*m*.23,g+1.06,.27,m*.36,1.72,.042,"#755b48");o(s,p+m*.25,g+1.02,.3,.057,.044,.052,"#ab9b6e")}else{let m=Math.min(1.89,h*.78),x=n%3===0?"#58645f":n%3===1?"#594239":"#726c5e";if(o(s,p,g+1.34,.12,m+.22,2.54,.18,u),o(s,p,g+1.31,.24,m,2.28,.07,x),o(s,p,g+1.28,.29,m-.22,1.88,.04,"#3f504f"),o(s,p,g+1.43,.321,.047,1.83,.046,x),o(s,p,g+2.35,.32,m-.18,.2,.08,x),o(s,p-m*.21,g+1.5,.324,m*.35,.87,.012,"#657370"),o(s,p+m*.17,g+.59,.34,m*.26,.48,.022,"#847961"),n%5===0){let v=o(s,p,g+2.58,.5,m+.15,.075,.68,n%2?"#7b554e":"#928474");v.rotation.x=.22}}for(let m=4.25,x=0;m<t-1.11;m+=2.8,x++){let v=(n+x)%5===0,_=r&&(n%3!==2||d===0);wi(s,p,m,.13,_?.86:.98,_?1.79:1.4,u,o,v?"shutter":"glass"),_&&(x===0||n%2===0)&&hs(s,p,m-.87,.66,Math.min(h*.8,1.48),o,u),r&&n%8===0&&d===l-1&&!v&&(o(s,p,m-.49,.47,.86,.21,.24,"#774e3b"),o(s,p,m-.34,.48,.79,.13,.2,"#566647"))}}}function sx(s,e,t,n,i){let r=Math.max(2,Math.round(e/3.5)),o=e/r,a="#ad8f65",c="#444443";M0(s,e,n,i),i(s,0,t-.15,.16,e,.24,.42,a);for(let l=0;l<r;l++){let h=(l+.5)*o-e/2,u=n(h),f=o*.84;i(s,h,u+1.36,.1,f,2.52,.17,"#544f47"),i(s,h,u+1.31,.2,f-.17,2.14,.049,"#404a4b");for(let d of[-1,1])i(s,h+d*f*.17,u+1.35,.24,.04,2.12,.04,"#c4c0ac");i(s,h,u+2.56,.225,f,.22,.11,c),i(s,h-o*.5,3,.22,.24,.42,.3,a);for(let d=4.4,p=0;d<t-1;d+=2.8,p++){let g=o*.64,m=(p+l)%4;if(i(s,h,d,.048,e/r*.78,1.96,.14,a),wi(s,h,d,.14,g,1.45,"#c7c1af",i),m){let v=1.36*(m===1?.4:m===2?.69:.96);i(s,h,d+.66-v*.5,.34,g-.065,v,.034,m===3?"#d7d0bc":"#b0a694");for(let _=.1;_<v;_+=.115)i(s,h,d+.66-_,.363,g-.068,.012,.013,"#968e80")}(l===0||l===r-1)&&(i(s,h,d-.92,.45,o*.93,.13,.78,"#a79a89"),v0(s,h,d-.82,.83,o*.87,i,c))}}}function rx(s,e,t,n,i,r){let o=r==="raso-white",a=o?"#ddd7c8":"#a75e4c",c=o?"#c5bcb0":"#e0cbbb",l=Math.max(1,Math.round(e/(o?2.45:2.55))),h=e/l;i(s,0,t*.5,.027,e,t,.085,a),M0(s,e,n,i);for(let u of[-1,1])i(s,u*(e*.5-.13),t*.52,.089,.21,t*.95,.14,c);for(let u of[2.77,t-.23])i(s,0,u,.19,e,.18,.36,c);for(let u=0;u<l;u++){let f=(u+.5)*h-e/2,d=n(f);i(s,f,d+1.21,.12,h*.85,2.34,.07,c),i(s,f,d+1.14,.19,h*.69,2.12,.07,o?"#4c5450":"#78614f"),o&&i(s,f,d+2.28,.25,h*.74,.21,.15,"#514c40");for(let p=4.12,g=0;p<t-1.15;p+=2.8,g++){let m=Math.min(h*.65,o?1.06:1.55);if(wi(s,f,p,.12,m,1.7,c,i),o)hs(s,f,p-.83,.69,Math.min(h*.87,1.83),i,c);else{for(let x of[.29,.35])for(let v of[-.25,.25])i(s,f+m*v,p,x,.028,1.68,.04,c);for(let x of[-.4,0,.4])i(s,f,p+x,.339,m,.034,.059,c);g===0&&hs(s,f,p-.86,.68,Math.min(h*.9,2),i,c)}}}}function il(s,e,t,{facade:n,grade:i}){let r=Math.atan2(e[1]-t[1],t[0]-e[0]);return n(s,e,t,i((e[0]+t[0])/2+Math.sin(r)*.62,(e[1]+t[1])/2+Math.cos(r)*.62))}function ox(s,e){let{block:t,arch:n,grade:i}=e,r=il(s,[-85.54,-42.23],[-100.28,-51.56],e),o=17.4,a=h=>i(r.position.x+Math.cos(r.rotation.y)*h+Math.sin(r.rotation.y)*.45,r.position.z-Math.sin(r.rotation.y)*h+Math.cos(r.rotation.y)*.45)-r.position.y;M0(r,o,a,t),t(r,0,4,.02,o,8,.06,"#c7ab8e"),t(r,0,8.27,.13,o,.28,.35,"#9b795a");let c=-1.85,l=a(c);n(r,c,l+.05,.18,3.55,3.27,"#a58a69"),n(r,c,l+.1,.275,2.68,2.95,"#4e3e32");for(let h=-4;h<=4;h++){t(r,c+h*.27,l+1.14,.367,.245,2.06,.047,h%3?"#68513e":"#755943");for(let u=0;u<4;u++)t(r,c+h*.27,l+.34+u*.54,.401,.049,.049,.043,bd)}t(r,c,l+.13,.34,4,.22,.57,ao),t(r,c,l+3.26,.31,4.72,.22,.5,ao);for(let h of[-1,1]){for(let u of[1.71,2.05]){let f=c+h*u;t(r,f,l+.53,.31,.32,.96,.35,"#ab8b66"),t(r,f,l+1.72,.3,.23,1.59,.23,ao),t(r,f,l+2.65,.32,.43,.27,.39,"#b39570")}t(r,c+h*1.35,l+2.88,.34,.26,.2,.08,"#66594d")}wi(r,c,4.5,.15,1.41,1.7,ao,t),hs(r,c,3.49,.78,3.58,t,ao);for(let h of[-6.5,2.35,6.35]){t(r,h,a(h)+1.08,.14,1.06,2.08,.13,"#6b5445");for(let u of[4.24,6.82])wi(r,h,u,.11,.95,1.45,"#bc9e7d",t)}}function ax(s,e){let{block:t,arch:n,stone:i}=e,r=il(s,[-221.23,-163.91],[-210.94,-154.8],e),o=i("#a14d37","#9e7561",8,20,2.35),a="#b8996a";t(r,0,5.25,.1,13.7,10.6,.24,o),t(r,0,.37,.247,13.73,.79,.13,"#a39985"),t(r,0,10.55,.25,13.9,.3,.51,o),t(r,0,4.14,.42,13.9,.32,.96,a);for(let c of[-4.75,-1.6,1.6,4.75]){n(r,c,.1,.26,2.13,3.33,"#c4b8a5");for(let l=-1;l<=1;l++)t(r,c+l*.35,2.7+Math.abs(l)*.19,.347,.078,.2,.03,"#464039")}for(let c of[-1,1]){let l=c*4.85;for(let h of[5.55,8.45]){t(r,l,h,.54,3,2.65,.84,"#8e7758"),t(r,l,h+.18,1,2.8,2.31,.087,"#67747a"),t(r,l,h-1.08,1.06,3.1,.19,.28,a);for(let u=-4;u<=4;u++)if(t(r,l+u*.336,h+.15,1.057,.05,2.28,.054,a),u%2===0){let f=t(r,l+u*.336,h+.7,1.1,.035,.59,.025,a);f.rotation.z=u%4===0?.52:-.52}for(let u of[-.64,.52,1.13])t(r,l,h+u,1.063,2.81,.065,.044,a);for(let u of[-1,1])t(r,l+u*1.45,h,.95,.16,2.65,.22,a)}t(r,l,9.98,.66,3.3,.28,1.16,a);for(let h of[-1.23,1.23]){let u=l+h;t(r,u,3.63,.43,.27,.78,.26,a),t(r,u,3.9,.57,.4,.48,.29,a),t(r,u,3.28,.3,.16,.4,.23,a)}}for(let c of[-1.45,1.45]){for(let l of[5.75,8.57])wi(r,c,l,.28,1.04,1.94,a,t);hs(r,c,7.66,.83,1.74,t,a)}v0(r,0,4.32,.93,6.65,t,a)}function cx(s,e){let{block:t,arch:n,stone:i}=e,r=il(s,[-182.45,-129.24],[-169.61,-117.9],e),o="#c8b69b",a=i("#8e5142","#8e6e5f",7,18,2.3);t(r,0,5.3,.09,17.1,10.55,.25,a),t(r,0,2.03,.22,17.21,4.02,.26,"#aaa293"),t(r,0,4.19,.51,17.25,.3,.61,o),t(r,0,10.55,.28,17.56,.25,.65,o),t(r,0,1.81,.44,3.63,3.6,.22,"#363431"),t(r,0,3.55,.61,4.02,.26,.27,o),t(r,0,6.02,.47,4.95,3.06,.68,o);for(let c of[-1.57,0,1.57])wi(r,c,6.03,.83,1.35,2.63,o,t,"shutter");hs(r,0,7.59,1.11,4.9,t,o);for(let c of[-1,1]){let l=c*5.74;t(r,l,7.09,.24,3.46,7.1,.38,o),t(r,l,11.06,-.35,3.6,.95,1.5,"#615653"),n(r,l,7.49,.51,2.32,2.58,"#6f6354"),wi(r,l,6.4,.51,1.66,1.86,o,t,"shutter"),hs(r,l,5.38,.9,2.38,t,o),n(r,l,.12,.38,2.89,3.46,"#74675b"),n(r,l,.17,.48,2.54,3.1,"#47443d");for(let h of[-1,1])t(r,l+h*1.55,7.29,.53,.26,6.7,.44,o)}v0(r,0,10.67,.53,7.1,t,o)}var sl={"5640602WM8854S":{height:8.7,wall:"#c7ab8e",draw:ox},"5642672WM8854S":{height:10.45,wall:"#a64d37",draw:ax},"5642667WM8854S":{height:10.3,wall:"#b5a28d",draw:cx}};var S0=new vi(1,1,1),lx=new ni(1,2),rl=new Map,qn=s=>typeof s!="string"?s:(rl.has(s)||rl.set(s,new vt({color:s,roughness:.89})),rl.get(s));function rt(s,e,t,n,i,r,o,a,c=0){let l=new ke(S0,qn(a));return l.position.set(e,t,n),l.scale.set(i,r,o),l.rotation.y=c,l.castShadow=l.receiveShadow=!0,s.add(l),l}function us(s,e,t,n,i){let r=document.createElement("canvas");r.width=r.height=256;let o=r.getContext("2d");o.fillStyle=e,o.fillRect(0,0,256,256);let a=27,c=()=>(a=Math.imul(a,1664525)+1013904223>>>0,a/4294967296),l=256/t,h=256/n;for(let f=0;f<n;f++)for(let d=-1;d<t;d++)o.fillStyle=s,o.fillRect((d+f%2*.5)*l+1,f*h+1,l-1.6,h-1.6),o.fillStyle=c()<.5?"#462616":"#fff4d8",o.globalAlpha=c()*.22,o.fillRect((d+f%2*.5)*l+1,f*h+1,l-1.6,h-1.6),o.globalAlpha=1;for(let f=0;f<5800;f++)o.fillStyle=c()<.5?"#28190e14":"#fff9e324",o.fillRect(c()*256,c()*256,1+c()*3,1);let u=new rn(r);return u.colorSpace=gt,u.wrapS=u.wrapT=Nn,u.repeat.setScalar(1/i),u.anisotropy=4,new vt({map:u,bumpMap:u,bumpScale:.038,roughness:.91})}function Xn(s,e,t){let n=!1;for(let i=0,r=t.length-1;i<t.length;r=i++){let[o,a]=t[i],[c,l]=t[r];a>e!=l>e&&s<(c-o)*(e-a)/(l-a)+o&&(n=!n)}return n}function ol(s){let[e,...t]=s,n=r=>r.map(([o,a])=>new Me(o,a)),i=new Xt(n(e));return i.holes=t.map(r=>new Ji(n(r))),i}function Td(s,e,t,n,i,r=0){let o=ol(e),a=t?new an(o,{depth:t,bevelEnabled:!1}):new ln(o);a.rotateX(Math.PI/2);let c=new ke(a,t?[qn(i),qn(n)]:new vt({color:i,side:zt}));c.position.y=r+t,c.castShadow=!!t,c.receiveShadow=!0,s.add(c)}function In(s,e,t,n,i,r,o){let a=i/2,c=r-a,l=new Xt;l.moveTo(-a,0),l.lineTo(a,0),l.lineTo(a,c),l.absarc(0,c,a,0,Math.PI,!1),l.lineTo(-a,0);let h=new ke(new an(l,{depth:.07,bevelEnabled:!1,curveSegments:9}),qn(o));h.position.set(e,t,n),s.add(h)}function co(s,e,t,n=0){let i=new lt;return i.position.set((e[0]+t[0])/2,n,(e[1]+t[1])/2),i.rotation.y=Math.atan2(e[1]-t[1],t[0]-e[0]),s.add(i),i}function b0(s,e,t,n,i,r,o){let a=new ke(new Bn(e,t,n,24),qn(r));a.position.set(0,i,o),a.castShadow=!0,s.add(a)}function hx(s,e,t){let n=co(s,[26.59,-14.89],[32.52,9.78],t(29.56,-2.56)),i="#aa8860",r="#c09e71",o="#84694f";rt(n,0,7.05,.14,25.25,14.1,.44,i);for(let p=0;p<5;p++){let g=(p-2)*4.65;In(n,g,.55,.39,3.55,5.25,r),In(n,g,.57,.49,3.05,4.93,"#312a23");for(let m=-5;m<=5;m++)rt(n,g+m*.24,1.98,.6,.033,2.85,.055,"#494239");if(p===2)In(n,g,7.55,.44,2.1,3.6,r),In(n,g,7.7,.54,1.6,3.15,o);else{rt(n,g,9,.48,2.25,3.05,.22,o),rt(n,g,9,.62,1.62,2.55,.12,"#665748"),rt(n,g,10.58,.65,2.45,.25,.49,r);for(let m=-2;m<=2;m++)rt(n,g+m*.29,7.45,.63,.14,.56,.15,r)}}for(let p=0;p<6;p++){let g=(p-2.5)*4.68;rt(n,g,6.8,.47,.74,12.7,.45,e),rt(n,g,12.9,.61,1.13,.45,.64,r)}for(let[p,g]of[[.33,.32],[6.62,.24],[12.15,.23],[13.46,.3],[14.12,.46]])rt(n,0,p,.49,25.5,g,.9,r);let a=new Xt;a.moveTo(-9.3,14.2),a.lineTo(9.3,14.2),a.lineTo(0,18.05),a.closePath();let c=new ke(new an(a,{depth:.65,bevelEnabled:!1}),qn(o));c.position.z=.2,n.add(c);for(let p of[-1,1]){let g=rt(n,p*4.65,16.15,.91,10.05,.35,.55,r);g.rotation.z=-p*.392}let l=document.createElement("canvas");l.width=l.height=128;let h=l.getContext("2d");h.fillStyle="#eee2bd",h.fillRect(0,0,128,128),h.strokeStyle="#3e3326",h.lineWidth=3,h.beginPath(),h.arc(64,64,59,0,7),h.stroke();for(let p=0;p<12;p++){let g=p*Math.PI/6;h.beginPath(),h.moveTo(64+Math.sin(g)*48,64+Math.cos(g)*48),h.lineTo(64+Math.sin(g)*55,64+Math.cos(g)*55),h.stroke()}h.beginPath(),h.moveTo(91,46),h.lineTo(64,64),h.lineTo(48,50),h.stroke();let u=new rn(l);u.colorSpace=gt;let f=new ke(new Ki(.79,32),new vt({map:u}));f.position.set(0,15.95,.94),n.add(f),rt(n,0,16.7,-3.3,6.5,6.1,6.3,e),rt(n,0,19.65,-3.3,7.05,.58,6.9,r),b0(n,2.67,2.67,5.15,22.35,i,-3.3);for(let p=0;p<8;p++){let g=p*Math.PI/4,m=new lt;m.rotation.y=g,m.position.set(Math.sin(g)*2.65,20.65,-3.3+Math.cos(g)*2.65),n.add(m),In(m,0,0,.03,1.08,3.5,o),In(m,0,.1,.13,.83,3.14,"#282421")}b0(n,2.95,2.95,.5,25.04,r,-3.3);let d=new ke(new zr([[2.83,0],[2.65,.85],[2.18,1.82],[1.45,2.55],[.87,2.8]].map(([p,g])=>new Me(p,g)),28),qn(o));d.position.set(0,25.25,-3.3),d.castShadow=!0,n.add(d),b0(n,.82,.95,1.8,28.85,r,-3.3),b0(n,.14,1.02,1.05,30.23,o,-3.3),rt(n,0,31.22,-3.3,.09,1.23,.09,"#504a3b"),rt(n,0,31.44,-3.3,.76,.09,.09,"#504a3b")}function ux(s,e,t){for(let[n,i,r]of[[[-28.82,28.67],[-37.21,32.56],3],[[-38.7,31.67],[-41.66,8.89],8]]){let o=co(s,n,i,t((n[0]+i[0])/2,(n[1]+i[1])/2)),a=Math.hypot(n[0]-i[0],n[1]-i[1]);rt(o,0,3.65,.13,a,7.3,.42,e);for(let c of[.35,3.62,7.2])rt(o,0,c,.36,a,.22,.52,"#a78059");rt(o,0,3.58,.64,a,.19,.9,"#836045");for(let c=0;c<r;c++){let l=a/r,h=(c+.5)*l-a/2;for(let u of[.58,4.24])In(o,h,u,.41,l*.79,2.56,"#9b6749"),In(o,h,u+.08,.51,l*.64,2.35,"#d7cbb4"),In(o,h,u+.19,.61,l*.51,2.06,"#48433c"),rt(o,h,u+1.15,.73,l*.51,.07,.07,"#c7c2ae"),rt(o,h,u+1.13,.73,.067,1.91,.067,"#c7c2ae")}if(r===8){for(let h=0;h<3;h++)rt(o,0,.085+h*.16,.82+(2-h)*.37,5.9,.17,1,"#aaa292");let c=rt(o,-6,.23,1.08,5.1,.18,1.06,"#b1aa9c");c.rotation.z=.09;let l=rt(o,-6,1.02,1.58,5.1,.048,.048,"#9b9e91");l.rotation.z=.09;for(let h=0;h<5;h++)rt(o,-8.4+h*1.16,.65+h*.1,1.58,.045,.58,.045,"#9b9e91")}}}var wd=["#d7c4a4","#c19261","#e0d9c6","#b8694e","#d4aa60","#bdb3a0","#ac8c75"];function dx(s){let e=s.slice(0,-1).filter((n,i)=>!i||Math.hypot(n[0]-s[i-1][0],n[1]-s[i-1][1])>.015),t=0;for(;t<e.length&&e.length>3;){let n=e[(t+e.length-1)%e.length],i=e[t],r=e[(t+1)%e.length];ro(i[0],i[1],n,r).distance<.041?(e.splice(t,1),t=Math.max(0,t-1)):t++}return[...e,e[0]]}function fx(s,e,t,n,i,r,o,a,c,l){for(let h=1;h<e.length;h++){let u=e[h-1],f=e[h],d=f[0]-u[0],p=f[1]-u[1],g=Math.hypot(d,p);if(g<2.8)continue;let m=(u[0]+f[0])/2,x=(u[1]+f[1])/2,v=-p/g,_=d/g,M=N=>!r(m+N*v*.62,x+N*_*.62)&&i(m+N*v*1.35,x+N*_*1.35),A=M(1);if(!A&&!M(-1))continue;let S=A?co(s,u,f,o):co(s,f,u,o);Sd(S,g,t,n,N=>a(m+Math.cos(S.rotation.y)*N+Math.sin(S.rotation.y)*.48,x-Math.sin(S.rotation.y)*N+Math.cos(S.rotation.y)*.48)-o,c(m,x)<8,{block:rt,arch:In},l)}}function px(s){s.updateMatrixWorld(!0);let e=new Map;s.traverse(t=>{if(t.geometry===S0){let n=t.getWorldPosition(new U),i=[t.material.id,Math.floor(n.x/55),Math.floor(n.z/55)].join(":");e.has(i)||e.set(i,{mat:t.material,objects:[]}),e.get(i).objects.push(t)}});for(let{mat:t,objects:n}of e.values()){let i;if(t.map){let r=n.map(a=>{let c=S0.clone(),l=c.attributes.uv,{x:h,y:u,z:f}=a.scale;for(let d=0;d<l.count;d++){let p=Math.floor(d/4);l.setXY(d,l.getX(d)*(p<2?f:h),l.getY(d)*(p===2||p===3?f:u))}return c.applyMatrix4(a.matrixWorld),a.removeFromParent(),c}),o=x0(r);for(let a of r)a.dispose();i=new ke(o,t)}else i=new sn(S0,t,n.length),n.forEach((r,o)=>{i.setMatrixAt(o,r.matrixWorld),r.removeFromParent()});i.castShadow=i.receiveShadow=!0,s.add(i)}}function Ed(s,e,t){let n=new lt;s.add(n);let i=e.streets.find(k=>k.id==="22977517").points,r=e.streets.filter(k=>!k.area).map(k=>({...k,width:k.kind==="tertiary"?7:k.kind==="pedestrian"?3.5:5.4})),o=e.buildings.find(k=>k.ref===gd),a=e.buildings.flatMap(k=>k.polygons.map(C=>({rings:C,hall:k===o}))),c=new Map,l=20;for(let k of a){let C=k.rings[0],D=G=>C.map(V=>Math.floor(V[G]/l)),z=D(0),P=D(1);for(let G=Math.min(...z);G<=Math.max(...z);G++)for(let V=Math.min(...P);V<=Math.max(...P);V++){let T=G+","+V;c.has(T)||c.set(T,[]),c.get(T).push(k)}}let h=ud(t),u=pd(r,h.height),f=yd(e,u),d=cd(e,r,f,f.grade),p=d.grade,g=(k,C)=>(c.get(Math.floor(k/l)+","+Math.floor(C/l))||[]).some(({rings:[D,...z],hall:P})=>!Xn(k,C,D)||z.some(G=>Xn(k,C,G))?!1:!P||f.local(k,C)[1]<=f.rear),m=(k,C,D,z)=>ro(k,C,D,z).distance,x=(k,C,D,z)=>k.points.some((P,G)=>G&&m(C,D,k.points[G-1],P)<k.width/2+z),v=r.filter(k=>e.route.ids.includes(k.id)).flatMap(k=>k.points.slice(1).map((C,D)=>[k.points[D],C])),_=(k,C)=>Math.min(...v.map(([D,z])=>m(k,C,D,z))),M,A=[],S=(k,C,D)=>k.some(([z,P,G])=>(C-z)**2+(D-P)**2<G*G),L=(k,C)=>g(k,C)||f.blocks(k,C)||S(A,k,C)||M&&(Xn(k,C,M.island)||S(M.props,k,C))||!1,N=(k,C)=>f.walkable(k,C)||d.walkable(k,C)||Xn(k,C,i)||Xn(k,C,e.route.mercadal)||r.some(D=>x(D,k,C,Qs.has(D.id)?5.6:2.4))||k<-27&&k>-43&&C>7&&C<32;h.base(n,"#8e8272");let w=us("#696966","#676762",1,1,1.3),b=(k,C,D)=>h.surface(new ln(ol([k])),C,D);for(let k of r)for(let C=1;C<k.points.length;C++){let D=k.points[C-1],z=k.points[C],P=z[0]-D[0],G=z[1]-D[1],V=Math.hypot(P,G);if(V<.1)continue;let T=k.width/2,B=($,de,ue)=>[$[0]+(P*ue-G*de)/V,$[1]+(G*ue+P*de)/V];Qs.has(k.id)||b([B(D,-T,-.26),B(z,-T,.26),B(z,T,.26),B(D,T,-.26)],w,-.045)}let F=us("#a2a19e","#807c76",6,6,3.4);b(i,F,.008);let Y=us("#c6b598","#a99c83",4,7,5.6),Q=(k,C)=>[k*.908+C*.419-6,-k*.419+C*.908+2];for(let k=-39;k<=32;k+=7.1)for(let C=-35;C<40;C+=1.2)for(let D of[0,1]){let z=(G,V)=>D?Q(V,G):Q(G,V),P=[z(k-.22,C),z(k+.22,C),z(k+.22,C+1.201),z(k-.22,C+1.201)];P.every(([G,V])=>Xn(G,V,i))&&b(P,Y,.023+D*.002)}let J=us("#a66a47","#9c795d",8,16,2.4),se=us("#af9069","#91785a",5,9,3.6),ce=wd.map(k=>us(k,k,3,3,4.4));e.buildings.forEach((k,C)=>{if(k===o)return;let D=k.landmark||(k.ref==="5840028WM8854S"?"church":k.ref==="5539343WM8853N"?"market":""),z=sl[k.ref],P=k.floors||3+(C%4===0?1:C%7===0?-1:0),G=z?.height??(D==="church"?11.8:D==="market"?7.05:3.15+Math.max(0,P-1)*2.8+.46);for(let V of k.polygons){let T=V[0],B=T.map(([oe,he])=>p(oe,he)).sort((oe,he)=>oe-he),$=B[Math.floor(B.length/2)],de=B[0]-.45,ue=z?.wall?qn(z.wall):D==="church"?se:D==="market"||C%6===0||P>=6?J:ce[C%wd.length];Td(n,V,G+$-de,ue,C%3?"#875942":"#9e674a",de);let fe=k.ref==="5840001WM8854S"?"raso-red":k.ref==="5640917WM8854S"?"raso-white":P>=6?"apartment":null;!D&&!z&&fx(n,dx(T),G,C,N,g,$,p,_,fe)}});let xe={block:rt,stone:us,material:qn,facade:co,arch:In,shape:ol,terrain:h,grade:p};o&&Md(n,o,f,{...xe,polygon:Td});for(let k of Object.values(sl))k.draw(n,xe);hx(n,se,p),ux(n,J,p),[[-29,3],[-32,17],[-14,-8],[4,-15],[19,-13],[24,-3],[26,5],[19,8],[-11,13],[-18,16]].forEach(([k,C],D)=>{if(L(k,C))return;let z=new lt;if(z.position.set(k,p(k,C),C),n.add(z),D%3===0){A.push([k,C,.15]),rt(z,0,2.65,0,.14,5.3,.14,"#404a49"),rt(z,0,.27,0,.27,.54,.27,"#494b42");for(let P of[-1,1])rt(z,P*.42,4.85,0,.82,.09,.11,"#414847"),rt(z,P*.83,4.82,0,.36,.15,.25,"#d3c9ac")}else{A.push([k,C,.48]),rt(z,0,.19,0,.99,.38,.99,"#8e6e52"),rt(z,0,1.12,0,.17,1.85,.17,"#5e4d37");for(let P=0;P<4;P++){let G=new ke(lx,qn(["#46613a","#526d43","#5c7546","#405d3b"][P]));G.position.set((P-1.5)*.24,2.14+P%2*.34,Math.sin(P)*.34),G.scale.set(.73,.65,.64),G.castShadow=!0,z.add(G)}}});for(let[k,C]of[[-13,6],[-8,4],[12,4]]){let D=p(k,C),z=new lt;z.position.set(k,D,C),z.rotation.y=.42,n.add(z);for(let P of[-1,1])rt(z,P*1.04,.28,0,.3,.56,.63,"#d1cbc1"),rt(z,P*1.04,.66,-.16,.3,.24,.31,"#d1cbc1");rt(z,0,.37,0,1.9,.31,.52,"#c7c0b3");for(let P=-2;P<=2;P++)rt(z,0,.56,P*.082,1.9,.065,.069,"#805747");for(let P of[-.78,-.39,0,.39,.78])A.push([k+Math.cos(.42)*P,C-Math.sin(.42)*P,.33])}return M=md(n,e,r,g,xe,d,f),h.finish(n),px(n),{plaza:i,roads:r,walkable:N,blocks:L,grade:p,animate:M.animate,metresAboveSeaLevel:h.zero,routeRoads:M.routeRoads,island:M.island,streetAt:(k,C)=>Xn(k,C,i)?"Plaza del Raso":Math.hypot(k+292,C+199)<31?"Glorieta de Quintiliano":r.find(D=>D.name&&x(D,k,C,3.8))?.name||"Casco hist\xF3rico"}}var Ad={man:{jacket:5399895,pants:4277322,skin:12816752,hair:4207660,boot:4995890},woman:{jacket:10508098,pants:4019052,skin:13211260,hair:4599331,boot:6308921},mayor:{jacket:5857909,pants:5657680,skin:12952202,hair:8484974,boot:4275509},neighbour:{jacket:9141345,pants:5594448,skin:11436127,hair:6640454,boot:4669496}};function al(s,e="man",t=!1){e=e.replace(/-original$/,"");let n=[],i=[],r=[],o=[],a=[],c=[],l=e.endsWith("-demo");l&&(e=e.slice(0,-5));let h=e==="woman",u=e==="mayor",f=Ad[e]||Ad.man,d={...f,...t?{jacket:h?8408389:4414316}:null},p=new Fe(d.jacket),g=new Fe(d.pants),m=(V,T,B)=>[[s[V],1-B],[s[T],B]],x=(V,T,B)=>Ue.smoothstep(B,V,T);function v(V,T,B,$,de){let ue=new Fe($),fe=.97+.018*Math.sin(V*67+T*91+B*38);n.push(V,T,B),i.push(ue.r*fe,ue.g*fe,ue.b*fe);let oe=de.filter(he=>he[1]>0);for(let he=0;he<4;he++)r.push(oe[he]?.[0]||0),o.push(oe[he]?.[1]||0)}let _=(V,T)=>V.clone().multiplyScalar(T);function M(V,T,B,$,de=20,ue){let fe=n.length/3;for(let oe of V)for(let he=0;he<=de;he++){let K=he/de*Math.PI*2,[E,ae,O]=T==="y"?[oe[0]+Math.cos(K)*oe[3],oe[1],oe[2]+Math.sin(K)*oe[4]]:T==="x"?[oe[0],oe[1]+Math.cos(K)*oe[3],oe[2]+Math.sin(K)*oe[4]]:[oe[0]+Math.cos(K)*oe[3],oe[1]+Math.sin(K)*oe[4],oe[2]];ue&&([E,ae,O]=ue(E,ae,O,K)),v(E,ae,O,typeof B=="function"?B(E,ae,O,K):B,$(E,ae,O))}for(let oe=0;oe<V.length;oe++)c.push([fe+oe*(de+1),fe+oe*(de+1)+de]);for(let oe=0;oe<V.length-1;oe++)for(let he=0;he<de;he++){let K=fe+oe*(de+1)+he,E=K+de+1;T==="y"?a.push(K,E,K+1,E,E+1,K+1):a.push(K,K+1,E,E,K+1,E+1)}}function A(V,T,B,$,de=16,ue=9){let fe=[];for(let oe=0;oe<=ue;oe++){let he=oe/ue*Math.PI;fe.push([V[0],V[1]-Math.cos(he)*T[1],V[2],Math.max(1e-4,Math.sin(he)*T[0]),Math.max(1e-4,Math.sin(he)*T[2])])}M(fe,"y",B,()=>[[s[$],1]],de)}let S=(V,T)=>T<1.15?m("pelvis","spine",x(.92,1.16,T)):m("spine","chest",x(1.18,1.43,T)),L=h?.201:.181,N=h?.148:.179,w=h?.2:.231,b=t?.011:0;M([[0,.875,-.008,L,.117],[0,.916,-.005,L+.003,.124],[0,.968,-.011,L-.005,.119],[0,1.037,-.014,N+.011,.113],[0,1.102,-.017,N,.108],[0,1.165,-.014,N+.012,.117],[0,1.218,-.008,w-.034,.129],[0,1.27,.002,w-.025,h?.145:.137],[0,1.332,-.002,w-.014,.132],[0,1.383,-.008,w,.118],[0,1.431,-.009,w-.009,.102],[0,1.465,-.007,w-.048,.092],[0,1.497,0,.08,.067]].map(([V,T,B,$,de])=>[V,T,B,$+b,de+b]),"y",(V,T,B,$)=>_(p,1+.065*Math.sin(T*61+$*.92)+(T<.93?-.16:0)),S,32),M([[0,.805,-.012,L-.02,.099],[0,.854,-.013,L+.014,.119],[0,.901,-.006,L+.01,.126],[0,.958,-.006,L,.118]],"y",d.pants,()=>[[s.pelvis,1]],28),M([[0,1.47,0,.059,.059],[0,1.54,0,.06,.061],[0,1.58,.006,.065,.064]],"y",d.skin,(V,T)=>m("neck","head",x(1.51,1.57,T)),18);let F=new Fe(d.skin),Y=new Fe(11892320),Q=new Fe(6050120),J=(V,T,B)=>Math.exp(-(((V-T)/B)**2));function se(V,T,B){if(B<.037)return F;let $=J(Math.abs(V),.059,.024)*J(T,1.65,.022),de=J(T,1.594,.036);return F.clone().lerp(Y,$*(h?.31:.21)).lerp(Q,(h?0:u?.1:.17)*de)}M([[0,1.545,.017,.036,.043],[0,1.559,.021,.049,.058],[0,1.575,.017,.061,.069],[0,1.599,.013,.073,.079],[0,1.622,.01,.081,.083],[0,1.645,.004,.087,.088],[0,1.663,0,.089,.089],[0,1.682,0,.09,.089],[0,1.695,0,.087,.088],[0,1.711,-.004,.086,.09],[0,1.748,-.009,.078,.083],[0,1.775,-.012,.061,.069],[0,1.796,-.016,.031,.039],[0,1.801,-.016,.001,.001]],"y",se,()=>[[s.head,1]],36,(V,T,B,$)=>{let de=Math.max(0,Math.sin($))**3,ue=1-(h?.14:.03)*J(T,1.571,.061),fe=1+(h?.045:0)*J(T,1.644,.027);return[V*ue*fe*(h?.95:1),T,B+de*((h?.017:.023)*J(V,0,.019)*J(T,1.665,.036)-.011*J(Math.abs(V),.035,.021)*J(T,1.686,.013)+.005*J(V,0,.033)*J(T,1.624,.012))]});let xe=new Fe(t?5001555:d.hair),ie=[],k=(V,T)=>h&&T<1.58?m("neck","head",x(1.46,1.58,T)):[[s.head,1]];for(let V=0;V<=16;V++){let T=V/16*Math.PI/2,B=1.713+Math.sin(T)*(t?.103:h?.111:.092);ie.push([0,B,-.011,Math.max(.001,Math.cos(T)*(h?.102:.093)),Math.max(.001,Math.cos(T)*(h?.108:.094))])}if(M(ie,"y",(V,T,B,$)=>_(xe,1+.12*Math.sin((h?23:14)*$+T*49)),k,36,(V,T,B,$)=>{let de=x(.03,.78,Math.sin($)),ue=1-x(1.72,1.814,T),fe=h&&!t?(.006*Math.sin($*17+T*84)+.004*Math.sin($*29-T*124))*ue:0;return[V+Math.cos($)*fe,T-ue*(de*(.018+.012*Math.sin($*3))+(1-de)*(h?.079:.057)),B+Math.sin($)*fe]}),h){let T=function($,de,ue,fe,oe,he,K,E){let H=n.length/3;for(let X=0;X<=18;X++){let Z=X/18,le=K+Z*Math.PI*2*fe,ge=.7+.3*Math.sin(Z*Math.PI),R=$+Math.cos(le)*he*ge,y=ue+Math.sin(le)*he*ge,W=de-oe*Z;for(let re=0;re<=7;re++){let te=re/7*Math.PI*2,j=(.009+.004*Math.sin(Z*Math.PI))*(.36+.64*Math.sin(Math.PI*Z)**.24);v(R+Math.cos(le)*Math.cos(te)*j,W+Math.sin(te)*j,y+Math.sin(le)*Math.cos(te)*j,_(V,.89+.18*Math.sin(te+Z*4)+.09*(E%3)),k(R,W))}c.push([H+X*8,H+X*8+7])}for(let X=0;X<18;X++)for(let Z=0;Z<7;Z++){let le=H+X*8+Z,ge=le+7+1;a.push(le,le+1,ge,ge,le+1,ge+1)}},V=new Fe(d.hair),B=t?1:2;for(let $=0;$<B;$++)for(let de=0;de<12;de++){let ue=Math.PI*(.94+de*.102)+$*.13,fe=Math.cos(ue)*(.091+$*.012),oe=-.006+Math.sin(ue)*(.092+$*.009);T(fe,1.725+$*.052,oe,1.7+de%4*.26,.15+$*.037+de%3*.024,.016+de%3*.003,de*.79,$*12+de)}if(!t)for(let $=0;$<8;$++){let de=.27+$*.36;T(Math.cos(de)*.085,1.776+.014*Math.sin(de),Math.sin(de)*.061,1.22,.066+$%3*.013,.014,$*.52,$)}}for(let V of[-1,1])A([V*(h?.081:.087),1.656,-.003],[.013,.026,.016],d.skin,"head",12,7),A([V*(h?.088:.094),1.656,.005],[.006,.014,.01],10777440,"head",10,6),A([V*.034,1.687,.079],[.014,.0046,.007],13945788,"head",12,5),A([V*.034,1.687,.085],[.005,.0046,.003],h?5196856:3818297,"head",10,5),A([V*.035,1.701,.081],[.019,.0031,.005],d.hair,"head",12,4);A([0,1.655,.106],[.013,.012,.011],d.skin,"head",12,7),A([0,1.622,.094],[.023,.003,.005],h?10050643:8673357,"head",14,5);for(let V of[-1,1])A([V*.044,1.483,.052],[.031,.025,.025],6910558,"chest",12,5);if(l){M([[0,1.445,-.005,.096,.073],[0,1.471,-.012,.081,.069],[0,1.497,-.009,.07,.062],[0,1.505,-.008,.067,.06]],"y",(T,B,$,de)=>_(p,.72+.18*Math.cos(de)),S,28);for(let T of[-1,1]){let B=[[T*.149,1.245,-.1,.009,.006],[T*.171,1.3,-.1,.009,.006],[T*.182,1.35,-.091,.008,.006],[T*.162,1.416,-.076,.007,.006]];M(B,"y",_(p,.64),S,8);let $=[[T*.092,.817,-.088,.044,.006],[T*.094,.853,-.112,.053,.005],[T*.096,.889,-.112,.048,.005]];M($,"y",_(g,.82),()=>[[s.pelvis,1]],12)}}let C=[[0,.902,.121],[0,.968,.109],[0,1.037,.101],[0,1.102,.093],[0,1.165,.105],[0,1.218,.123],[0,1.27,h?.149:.141],[0,1.332,.132],[0,1.383,.111],[0,1.431,.096],[0,1.465,.087],[0,1.494,.069]].map(([V,T,B])=>[V,T,B+b,.005,.004]);M(C,"y",t?12696484:9668470,S,8);for(let V of[-1,1]){let T=[[V*.09,.966,.101,.006,.003],[V*.106,.992,.085,.006,.003],[V*.121,1.018,.063,.006,.003],[V*.139,1.047,.048,.005,.003]].map(([B,$,de,ue,fe])=>[B,$,de+b,ue,fe]);M(T,"y",_(p,.72),S,8)}for(let[V,T]of[[-1,"right"],[1,"left"]]){let B=V*.105,$=(he,K)=>K>.84?m(T+"Thigh","pelvis",x(.84,.95,K)):m(T+"Shin",T+"Thigh",x(.4,.56,K));if(M([[B,.085,0,.052,.053],[B,.14,-.005,.054,.058],[B,.19,-.01,.061,.062],[B,.27,-.02,.066,.07],[B,.34,-.015,.068,.071],[B,.4,-.004,.062,.066],[B,.47,.008,.065,.07],[B,.52,.008,.071,.073],[B,.6,.004,.079,.081],[B,.69,-.003,.086,.087],[B,.81,-.009,.094,.093],[B,.91,-.007,.095,.09]].map(([he,K,E,ae,O])=>[he+(h?V*x(.63,.91,K)*.016:0),K,E,ae*(h?.91+.14*x(.49,.84,K):1.02),O*(h?.92:1.04)]),"y",(he,K,E,ae)=>_(g,.97+.09*Math.sin(K*81)*Math.exp(-Math.abs(K-.48)*6)+.06*Math.sin(ae)),$,20),M([[B,.055,-.102,.001,.001],[B,.066,-.077,.073,.058],[B,.067,0,.08,.06],[B,.061,.13,.078,.053],[B,.049,.202,.058,.036],[B,.048,.221,.001,.001]],"z",d.boot,()=>[[s[T+"Foot"],1]],18,l?(he,K,E)=>[B+(he-B)*.86,Math.max(.018,K),E<0?E*.9:E*.96]:void 0),l){M([[B,.035,-.087,.026,.014],[B,.034,-.064,.061,.019],[B,.033,.02,.07,.018],[B,.032,.13,.063,.017],[B,.033,.2,.041,.013],[B,.034,.212,.002,.002]],"z",3618611,()=>[[s[T+"Foot"],1]],20);for(let he=0;he<4;he++){let K=.035+he*.024;A([B,.118-he*.005,K],[.027,.0029,.0038],8484198,T+"Foot",10,5)}}let de=[[V*.152,1.4,-.013,.012,.026]];for(let[he,K,E,ae]of[[.18,.065,.077,1.408],[.209,.083,.086,1.416],[.245,.085,.081,1.425],[.289,.079,.077,1.431],[.34,.073,.07,1.434],[.395,.068,.064,1.435],[.46,.061,.059,1.435],[.515,.056,.055,1.43],[.558,.057,.057,1.428],[.601,.06,.058,1.428],[.653,.057,.054,1.43],[.713,.052,.048,1.43],[.764,.046,.044,1.43],[.813,.041,.039,1.43],[.843,.037,.036,1.43]])de.push([V*he,ae,-.009,(K+b*.6)*(h?.91:1),E+b*.52]);let ue=he=>{let K=Math.abs(he);return K<.27?m("chest",T+"UpperArm",x(.17,.27,K)):K<.66?m(T+"UpperArm",T+"Forearm",x(.48,.63,K)):m(T+"Forearm",T+"Hand",x(.78,.85,K))};V<0&&de.reverse(),M(de,"x",(he,K,E,ae)=>_(p,Math.abs(he)>.801?.77:1+.065*Math.sin(he*73+ae)),ue,22);let fe=t?4802369:d.skin,oe=T+"Hand";A([V*.867,1.43,.001],[.042,.022,.035],fe,oe,14,7);for(let he=0;he<4;he++){let K=[.034,.043,.039,.028][he];A([V*(.889+K*.43),1.422,(he-1.6)*.015],[K*.57,.013,.0085],fe,oe,8,5)}A([V*.865,1.411,.032],[.033,.013,.013],fe,oe,10,5)}let D=new ot;D.setAttribute("position",new Xe(n,3)),D.setAttribute("color",new Xe(i,3)),D.setAttribute("skinIndex",new Wi(r,4)),D.setAttribute("skinWeight",new Xe(o,4)),D.setIndex(a),D.computeVertexNormals();let z=D.attributes.normal,P=new U,G=new U;for(let[V,T]of c)P.fromBufferAttribute(z,V).add(G.fromBufferAttribute(z,T)).normalize(),z.setXYZ(V,P.x,P.y,P.z),z.setXYZ(T,P.x,P.y,P.z);return D.computeBoundingSphere(),D}var Rd=[{name:"idle",duration:1.9666666984558105,times:[0,.032778,.065556,.098333,.131111,.163889,.196667,.229444,.262222,.295,.327778,.360556,.393333,.426111,.458889,.491667,.524444,.557222,.59,.622778,.655556,.688333,.721111,.753889,.786667,.819444,.852222,.885,.917778,.950556,.983333,1.016111,1.048889,1.081667,1.114444,1.147222,1.18,1.212778,1.245556,1.278333,1.311111,1.343889,1.376667,1.409444,1.442222,1.475,1.507778,1.540556,1.573333,1.606111,1.638889,1.671667,1.704444,1.737222,1.77,1.802778,1.835556,1.868333,1.901111,1.933889,1.966667],rotations:{pelvis:[-.03686,-.368208,-.012334,.928931,-.037008,-.368406,-.012396,.928846,-.037137,-.368546,-.012451,.928784,-.037261,-.368545,-.012589,.928778,-.037385,-.36836,-.012755,.928844,-.037563,-.368028,-.01292,.928966,-.03783,-.367646,-.013061,.929104,-.038148,-.367319,-.013187,.929219,-.03842,-.367112,-.013281,.929288,-.038589,-.367044,-.013349,.929307,-.038694,-.367101,-.01341,.929279,-.038832,-.367231,-.013486,.929221,-.039075,-.367323,-.013576,.929173,-.039417,-.367239,-.013668,.929191,-.039796,-.366927,-.013788,.929296,-.040115,-.366527,-.013942,.929438,-.040294,-.36628,-.01412,.929525,-.040322,-.366329,-.014292,.929502,-.040268,-.366601,-.014439,.929394,-.040225,-.366889,-.014562,.92928,-.040233,-.367025,-.014646,.929225,-.040294,-.366977,-.014703,.929241,-.040382,-.366815,-.014746,.9293,-.040463,-.366636,-.014758,.929367,-.040514,-.366516,-.014742,.929412,-.040519,-.366501,-.014708,.929419,-.040472,-.366597,-.014675,.929383,-.040367,-.366758,-.014648,.929325,-.04022,-.366912,-.014627,.929271,-.040062,-.367022,-.014624,.929234,-.039927,-.367094,-.014623,.929211,-.039843,-.367124,-.014606,.929203,-.039826,-.367076,-.01459,.929223,-.039854,-.366927,-.01459,.929281,-.039879,-.366724,-.014611,.92936,-.039835,-.366582,-.014614,.929418,-.039678,-.366608,-.014548,.929415,-.039464,-.366804,-.014441,.929348,-.039282,-.367047,-.014331,.929262,-.039185,-.367173,-.014236,.929218,-.039158,-.367116,-.014153,.929243,-.039149,-.366966,-.014068,.929304,-.039107,-.366891,-.01396,.929337,-.039002,-.367002,-.013825,.929299,-.038861,-.36728,-.013682,.929198,-.038717,-.367609,-.013549,.929075,-.038586,-.367865,-.013443,.928981,-.038457,-.367982,-.013353,.928941,-.038321,-.367966,-.013262,.928955,-.038179,-.367862,-.013164,.929003,-.038038,-.367736,-.013051,.92906,-.037895,-.367666,-.012909,.929096,-.037753,-.367708,-.01276,.929087,-.037634,-.367863,-.012673,.929032,-.037535,-.368076,-.012628,.928952,-.037445,-.368265,-.012588,.928881,-.037354,-.368366,-.012547,.928845,-.037241,-.368357,-.012491,.928854,-.037094,-.368279,-.012419,.928892,-.036933,-.368221,-.012342,.928923,-.036851,-.368222,-.012305,.928926],spine:[.150427,.12189,-.028142,.980674,.150353,.121892,-.028132,.980686,.150198,.121897,-.028097,.98071,.149959,.121834,-.028009,.980757,.149633,.121671,-.027868,.980831,.149234,.121314,-.027627,.980943,.14878,.120935,-.02738,.981066,.148255,.120703,-.027166,.981179,.147646,.120644,-.026985,.981284,.146938,.120717,-.026829,.981385,.146185,.120865,-.026681,.981484,.145464,.121035,-.026525,.981574,.144815,.121156,-.026343,.98166,.144217,.121135,-.026121,.981756,.143619,.120943,-.025856,.981875,.142974,.120716,-.025574,.982004,.14228,.120612,-.025307,.982125,.14157,.12068,-.025088,.982224,.140893,.120836,-.024918,.982307,.140291,.120964,-.024765,.982381,.139756,.120992,-.024611,.982458,.139258,.120933,-.024465,.98254,.138775,.120855,-.024339,.982621,.138316,.120814,-.024237,.982693,.137918,.120819,-.02416,.98275,.13762,.120861,-.024114,.982788,.13747,.120922,-.024115,.982801,.137505,.120983,-.02417,.982787,.137722,.121037,-.02427,.982748,.138054,.121091,-.024393,.982692,.138442,.121144,-.024524,.982627,.13889,.121172,-.02465,.982558,.139439,.121147,-.024764,.98248,.140063,.121073,-.024866,.982398,.140674,.121,-.024969,.982317,.141215,.120983,-.025088,.982238,.141695,.121044,-.025237,.982158,.142164,.121141,-.025405,.982074,.142673,.121203,-.025566,.981988,.143237,.121191,-.025684,.981904,.143805,.121126,-.02577,.981827,.144309,.121064,-.02588,.981758,.144731,.121065,-.026026,.981692,.145109,.121148,-.026202,.981621,.145498,.121293,-.026399,.98154,.145929,.121464,-.026606,.98145,.146388,.121617,-.026802,.981357,.146862,.121711,-.026976,.98127,.147329,.121751,-.027134,.98119,.147778,.121758,-.027275,.981118,.148202,.121756,-.0274,.981051,.148596,.121756,-.027512,.980988,.148957,.121777,-.027607,.980928,.149274,.121837,-.027673,.980871,.149547,.121907,-.02771,.980819,.149788,.121956,-.027747,.980775,.150006,.121964,-.027809,.980739,.150188,.121951,-.027877,.980711,.150333,.12194,-.027937,.980689,.150466,.121935,-.027974,.980668,.150522,.121933,-.027991,.980659],chest:[.100634,.081017,-.018552,.991446,.100584,.081019,-.018541,.991451,.10048,.081022,-.018516,.991462,.10032,.080979,-.018464,.991482,.100102,.080869,-.018383,.991515,.099835,.080628,-.018239,.991564,.099531,.080372,-.018092,.991618,.099181,.080216,-.017968,.991668,.098774,.080174,-.017868,.991714,.098301,.080223,-.017786,.991758,.097798,.08032,-.017712,.991802,.097317,.080434,-.017632,.991841,.096884,.080513,-.017531,.991879,.096485,.080497,-.017401,.991921,.096085,.080367,-.017244,.991973,.095655,.080213,-.017081,.99203,.095191,.080143,-.016932,.992083,.094719,.080188,-.016815,.992127,.094267,.080293,-.016728,.992163,.093867,.080379,-.016648,.992195,.09351,.080397,-.016566,.992229,.093178,.080357,-.016489,.992264,.092856,.080304,-.016426,.9923,.092551,.080276,-.016379,.992332,.092286,.08028,-.016346,.992356,.092088,.080307,-.016331,.992373,.091988,.080348,-.016342,.992379,.092013,.08039,-.016386,.992372,.092159,.080427,-.016456,.992354,.092383,.080463,-.01654,.992329,.092643,.080499,-.016625,.992301,.092943,.080519,-.0167,.99227,.09331,.080501,-.016762,.992236,.093727,.080452,-.016815,.9922,.094135,.080403,-.01687,.992164,.094497,.080393,-.016937,.992129,.094817,.080434,-.017022,.992094,.09513,.080501,-.017116,.992057,.095469,.080543,-.017202,.992019,.095846,.080536,-.017256,.991983,.096224,.080492,-.01729,.991949,.09656,.08045,-.017342,.991919,.09684,.080451,-.01742,.99189,.097092,.080507,-.017518,.991859,.097351,.080605,-.017629,.991824,.097638,.080721,-.017744,.991784,.097944,.080825,-.01785,.991744,.098259,.080889,-.017941,.991706,.09857,.080916,-.018021,.991671,.098869,.080922,-.018092,.99164,.099151,.080921,-.018154,.99161,.099413,.080923,-.018208,.991583,.099653,.080938,-.018253,.991557,.099864,.080979,-.018282,.991532,.100047,.081026,-.018297,.991509,.100208,.081059,-.018314,.99149,.100354,.081065,-.018349,.991474,.100476,.081057,-.018388,.991462,.100572,.08105,-.018421,.991452,.100661,.081047,-.01844,.991443,.100698,.081046,-.018448,.991439],neck:[-.03756,-.011099,.00218,.99923,-.037258,-.011097,.002146,.999242,-.036717,-.011098,.002039,.999262,-.035852,-.011101,.001942,.999294,-.034619,-.011095,.00196,.999337,-.033056,-.011046,.00201,.99939,-.031272,-.010978,.002055,.999449,-.029427,-.010955,.002004,.999505,-.02767,-.010937,.001818,.999556,-.026038,-.010921,.001618,.9996,-.024434,-.01091,.001594,.999641,-.022752,-.010904,.001803,.99968,-.020988,-.010897,.002079,.999718,-.019209,-.010884,.002188,.999754,-.017479,-.010863,.00206,.999786,-.015888,-.010838,.001807,.999813,-.014612,-.010806,.001576,.999834,-.013842,-.010775,.001427,.999845,-.013613,-.010746,.001348,.999849,-.013738,-.010714,.00132,.999847,-.013931,-.010668,.001323,.999845,-.013991,-.010625,.001358,.999845,-.013901,-.0106,.001419,.999846,-.013788,-.010587,.001465,.999848,-.013821,-.01058,.001479,.999847,-.014097,-.010576,.001482,.999844,-.014594,-.010574,.0015,.999836,-.015193,-.010575,.001558,.999827,-.01577,-.010581,.001656,.999818,-.016265,-.010586,.001759,.99981,-.01669,-.010591,.001822,.999803,-.017089,-.010598,.001801,.999796,-.017494,-.010606,.001693,.999789,-.017912,-.010615,.001561,.999782,-.018361,-.010621,.001503,.999774,-.01891,-.010621,.001567,.999764,-.019668,-.010611,.001698,.999749,-.02071,-.010574,.001789,.999728,-.021981,-.010491,.001794,.999702,-.02328,-.010388,.00177,.999673,-.024375,-.010334,.001795,.999648,-.025164,-.010377,.001905,.999628,-.02576,-.010504,.002057,.999611,-.026387,-.010645,.002173,.999593,-.027194,-.010734,.00219,.99957,-.028155,-.010765,.002098,.999543,-.029138,-.010772,.001947,.999515,-.030024,-.010772,.001819,.999489,-.030784,-.010769,.001763,.999467,-.031471,-.010765,.001754,.999445,-.032173,-.010761,.001747,.999423,-.032946,-.01076,.001703,.999398,-.033782,-.010761,.001598,.99937,-.034607,-.01077,.001502,.999342,-.03533,-.010793,.001499,.999316,-.035891,-.010833,.001622,.999296,-.036303,-.010911,.001816,.99928,-.036639,-.011031,.001995,.999266,-.036984,-.011089,.002124,.999252,-.037363,-.011052,.002195,.999238,-.03756,-.011032,.002194,.999231],head:[-.054469,.176923,-.012971,.982631,-.054181,.176731,-.012884,.982682,-.053583,.176508,-.012584,.982759,-.052494,.176346,-.011985,.982854,-.050866,.176333,-.011117,.982953,-.048881,.176475,-.010164,.983038,-.046793,.176647,-.009296,.983117,-.0447,.176636,-.008456,.983224,-.042581,.176334,-.007469,.983381,-.04056,.175941,-.006416,.983544,-.038949,.175833,-.005732,.983632,-.037929,.176139,-.00571,.983618,-.037357,.176557,-.006068,.983562,-.036996,.176717,-.006233,.983547,-.0368,.176562,-.005949,.983583,-.036931,.176322,-.005425,.983625,-.037595,.176207,-.004999,.983622,-.038912,.176245,-.004812,.983565,-.040856,.17637,-.004781,.983464,-.043266,.176548,-.004726,.983329,-.045926,.176765,-.004495,.983171,-.048648,.176956,-.004043,.983007,-.051339,.17703,-.003443,.982859,-.054015,.177013,-.00283,.982721,-.056764,.177018,-.002306,.982567,-.059629,.177164,-.0019,.982371,-.06253,.177444,-.001593,.982141,-.065287,.177726,-.001361,.981911,-.067719,.177883,-.001164,.981718,-.069712,.177872,-946e-6,.981581,-.071197,.177725,-7e-4,.981501,-.072133,.177513,-513e-6,.981471,-.072536,.177323,-495e-6,.981476,-.072499,.177227,-688e-6,.981496,-.072174,.17725,-.001043,.981515,-.07173,.177372,-.001483,.981525,-.071337,.177563,-.001983,.981518,-.071104,.177814,-.002568,.981489,-.070995,.17811,-.003246,.981441,-.070825,.178391,-.003969,.981399,-.070372,.178548,-.004645,.981401,-.069514,.178494,-.005202,.981469,-.068333,.178252,-.005642,.981593,-.067065,.177954,-.006049,.981732,-.065945,.177731,-.00653,.981845,-.065046,.177599,-.007127,.981925,-.064261,.177474,-.007771,.981995,-.063426,.177292,-.008329,.982077,-.062471,.177086,-.008721,.982172,-.061443,.176924,-.009003,.982264,-.060447,.176806,-.009345,.982343,-.059569,.176682,-.009888,.982414,-.058824,.176568,-.010582,.982472,-.058147,.176563,-.011194,.982506,-.057468,.176703,-.011547,.982517,-.056809,.176858,-.011739,.982525,-.05626,.176867,-.01201,.982552,-.055823,.176744,-.012429,.982594,-.055363,.176673,-.012814,.982628,-.054785,.176802,-.012982,.982635,-.054458,.176927,-.013032,.98263],rightThigh:[-.021116,-.123655,-.129024,.983675,-.021028,-.123632,-.129078,.983673,-.020898,-.123588,-.129139,.983673,-.020561,-.12357,-.129102,.983687,-.019991,-.123549,-.129022,.983712,-.01918,-.12356,-.12898,.983732,-.018169,-.123626,-.12902,.983738,-.01702,-.123733,-.12912,.983732,-.015832,-.123834,-.129245,.983723,-.014691,-.123923,-.129372,.983712,-.013646,-.124001,-.129519,.983698,-.012707,-.124069,-.129718,.983676,-.011826,-.124127,-.129975,.983646,-.010903,-.124187,-.130252,.983612,-.009778,-.124282,-.130477,.983582,-.008464,-.1244,-.130597,.983564,-.007148,-.124488,-.130592,.983564,-.006041,-.124506,-.130508,.98358,-.005186,-.124482,-.130426,.983599,-.004468,-.124481,-.130414,.983604,-.003777,-.124534,-.130499,.983589,-.003014,-.124626,-.130631,.983562,-.002165,-.12472,-.13074,.983538,-.001305,-.124777,-.130822,.983522,-538e-6,-.124805,-.130893,.983509,32e-6,-.124831,-.130973,.983495,361e-6,-.124852,-.131048,.983483,472e-6,-.124853,-.131083,.983478,428e-6,-.124836,-.131051,.983484,275e-6,-.124816,-.130955,.9835,-42e-6,-.124791,-.130863,.983515,-565e-6,-.124776,-.13085,.983519,-.001222,-.124803,-.13091,.983507,-.00187,-.124853,-.130963,.983492,-.002389,-.124875,-.130914,.983495,-.002823,-.124834,-.130742,.983522,-.003355,-.124737,-.13051,.983563,-.004094,-.124604,-.13029,.983606,-.005044,-.124467,-.130143,.983639,-.006093,-.124377,-.130103,.98365,-.007091,-.124367,-.130142,.983639,-.007947,-.124391,-.130178,.983625,-.008685,-.124357,-.130132,.983629,-.009423,-.124211,-.129976,.983661,-.010244,-.124002,-.129771,.983706,-.011186,-.123842,-.129616,.983737,-.012224,-.12379,-.129548,.98374,-.013301,-.123808,-.129526,.983726,-.014342,-.123821,-.129479,.983716,-.015263,-.123799,-.129375,.983719,-.016068,-.123768,-.129256,.983726,-.016837,-.123761,-.129205,.98372,-.017611,-.123789,-.129243,.983698,-.018328,-.12383,-.129299,.983673,-.018974,-.123846,-.129345,.983652,-.019514,-.123822,-.12936,.983643,-.019945,-.123774,-.129319,.983646,-.020304,-.123721,-.129244,.983655,-.020629,-.123675,-.129151,.983666,-.020976,-.123627,-.129071,.983675,-.02116,-.123604,-.129029,.98368],rightShin:[.276294,-.075253,-.025752,.957776,.276116,-.075107,-.02564,.957842,.275883,-.075009,-.025523,.95792,.275461,-.075058,-.025463,.958039,.274836,-.07532,-.025448,.958198,.274054,-.075702,-.025443,.958393,.273145,-.076081,-.025443,.958622,.272066,-.076378,-.025421,.958906,.270771,-.076579,-.025352,.959258,.269282,-.076677,-.025236,.959672,.267768,-.076654,-.025091,.960101,.26643,-.076518,-.024959,.960488,.265386,-.076391,-.024902,.960789,.264526,-.076409,-.024923,.961024,.263561,-.076647,-.024943,.961269,.26227,-.07702,-.024883,.961594,.260667,-.077338,-.024737,.962008,.258957,-.077459,-.024546,.962465,.257372,-.077386,-.024337,.962901,.256029,-.07723,-.02412,.963277,.254927,-.077128,-.023917,.963583,.253931,-.077155,-.023776,.963847,.252919,-.077311,-.023743,.964101,.251873,-.077524,-.023795,.964357,.250873,-.077697,-.023872,.964601,.250042,-.07775,-.023908,.964812,.249445,-.077664,-.023871,.964974,.249069,-.077514,-.023794,.965085,.248863,-.077403,-.023728,.965149,.248842,-.07736,-.023701,.965159,.249155,-.077322,-.023694,.965081,.249926,-.07723,-.023671,.96489,.251085,-.077119,-.023623,.964599,.25236,-.077077,-.023575,.964271,.253421,-.077154,-.023567,.963986,.254122,-.077299,-.023623,.963789,.254604,-.077389,-.023726,.963652,.255181,-.077339,-.023851,.9635,.25616,-.077176,-.023979,.96325,.257587,-.077002,-.024088,.962881,.259231,-.076894,-.024168,.962446,.26075,-.076861,-.02426,.962036,.261935,-.076863,-.024436,.961709,.262841,-.076842,-.024717,.961457,.263683,-.076731,-.025024,.961227,.264679,-.076501,-.025218,.960966,.265918,-.076204,-.025239,.960647,.267326,-.075955,-.02516,.960278,.268733,-.075851,-.025108,.959895,.269968,-.0759,-.025144,.959544,.270985,-.076006,-.025237,.959246,.271867,-.07603,-.025315,.958993,.272707,-.075887,-.025337,.958765,.273499,-.075609,-.025329,.958561,.274231,-.075287,-.025332,.958378,.274842,-.075029,-.025366,.958222,.275316,-.074915,-.025455,.958092,.275683,-.074944,-.025558,.957982,.275958,-.075072,-.025653,.95789,.276209,-.0752,-.025727,.957806,.276327,-.075224,-.025763,.957769],rightFoot:[.177442,.007471,-.149938,-.972614,.177248,.007427,-.149795,-.972671,.177027,.007417,-.14968,-.972729,.176748,.007421,-.149647,-.972785,.176411,.007426,-.149718,-.972835,.176053,.007433,-.149879,-.972875,.17568,.00744,-.150071,-.972913,.175253,.007444,-.150257,-.972961,.174718,.007452,-.150416,-.973033,.174074,.007466,-.15054,-.973129,.173389,.007481,-.15065,-.973234,.172762,.007493,-.150783,-.973325,.17226,.0075,-.150991,-.973382,.171856,.007503,-.151278,-.973409,.171444,.007501,-.151582,-.973434,.17091,.007504,-.151812,-.973492,.170217,.007513,-.151919,-.973597,.16943,.007525,-.151916,-.973734,.168663,.007536,-.151855,-.973877,.168015,.007543,-.151801,-.973997,.167507,.007546,-.151805,-.974084,.167093,.007547,-.151906,-.974139,.166709,.007552,-.152105,-.974174,.166315,.007566,-.152365,-.974201,.165933,.007586,-.152619,-.974226,.16561,.007601,-.1528,-.974252,.165379,.007608,-.152873,-.97428,.165232,.007609,-.152865,-.974306,.16515,.007609,-.152815,-.974328,.165153,.007614,-.152751,-.974338,.16531,.007625,-.152688,-.974321,.165683,.007625,-.15262,-.974268,.166246,.007606,-.152536,-.974185,.16687,.007583,-.152443,-.974093,.167392,.007568,-.152345,-.974019,.167724,.007569,-.152233,-.97398,.167917,.007577,-.152092,-.973968,.168129,.007582,-.151931,-.973957,.168522,.007582,-.151783,-.973912,.169153,.00757,-.151688,-.973818,.169931,.007553,-.151645,-.973689,.170686,.007539,-.151624,-.97356,.171279,.007534,-.15161,-.973458,.171706,.007535,-.151585,-.973387,.172069,.007537,-.151525,-.973332,.172493,.007534,-.151386,-.973279,.173039,.007521,-.151145,-.973219,.17367,.007503,-.150863,-.973151,.174301,.007485,-.150617,-.973076,.174852,.007475,-.150446,-.973004,.175299,.007471,-.15033,-.972942,.175671,.007471,-.15023,-.97289,.176011,.007472,-.150129,-.972844,.176336,.007473,-.150032,-.9728,.176619,.007484,-.149986,-.972756,.176875,.007497,-.149976,-.972711,.177077,.0075,-.149967,-.972675,.177224,.007496,-.14996,-.97265,.177327,.007486,-.149955,-.972632,.177402,.007501,-.149946,-.972619,.177435,.007507,-.149942,-.972614],rightUpperArm:[.078315,-.112232,-.176677,.974708,.07816,-.112164,-.176893,.974689,.077982,-.112041,-.177176,.974666,.077976,-.111928,-.177445,.974631,.078197,-.111913,-.177611,.974584,.078687,-.112058,-.177655,.97452,.079427,-.112362,-.177664,.974424,.080387,-.112791,-.177754,.974279,.081549,-.113318,-.177979,.97408,.082849,-.113907,-.178337,.973836,.084138,-.114472,-.178829,.973569,.085239,-.114907,-.179455,.973307,.086049,-.115173,-.180146,.973077,.086592,-.115327,-.180736,.972901,.086999,-.115468,-.181041,.972791,.087447,-.115665,-.181002,.972735,.088059,-.115918,-.180727,.972701,.088813,-.116159,-.180402,.972664,.089557,-.116303,-.180155,.972624,.090139,-.116323,-.180008,.972595,.090541,-.116306,-.179931,.972574,.090874,-.116394,-.17991,.972536,.091264,-.116677,-.17997,.972455,.091737,-.117093,-.180098,.972336,.09221,-.11742,-.180166,.97224,.092574,-.117393,-.179966,.972245,.092731,-.116912,-.179395,.972394,.092695,-.116144,-.178548,.972645,.092585,-.115352,-.177596,.972924,.092498,-.114667,-.176652,.973185,.092413,-.114038,-.175772,.973427,.092236,-.113378,-.174998,.97366,.091931,-.112707,-.174343,.973884,.091577,-.112156,-.173769,.974084,.091299,-.111835,-.173238,.974241,.091141,-.111719,-.172776,.974351,.091009,-.111664,-.172474,.974424,.090755,-.111526,-.172408,.974475,.090296,-.111288,-.172563,.974517,.089667,-.111057,-.172832,.974554,.08897,-.110956,-.173101,.974582,.088302,-.111001,-.173323,.974598,.087707,-.111104,-.173513,.974606,.087173,-.111156,-.173694,.974616,.086645,-.111122,-.173863,.974636,.086046,-.11103,-.174008,.974674,.085321,-.110926,-.174133,.974727,.084496,-.110853,-.174265,.974784,.083681,-.110843,-.174432,.974826,.08299,-.110908,-.174661,.974836,.082442,-.11103,-.17497,.974813,.081944,-.111172,-.175377,.974766,.081388,-.11131,-.175882,.974706,.080753,-.111455,-.176443,.974641,.08012,-.111636,-.176964,.974578,.079587,-.111855,-.177333,.974529,.079176,-.112073,-.177488,.97451,.078837,-.112238,-.177429,.974529,.078532,-.112318,-.177201,.974586,.078329,-.112284,-.176866,.974667,.078267,-.112235,-.176677,.974712],rightForearm:[-.359538,-.029114,.0447,.931604,-.359648,-.028743,.044937,.931562,-.359756,-.028008,.045457,.931518,-.36001,-.026955,.046224,.931413,-.360524,-.025688,.047109,.931205,-.361257,-.024249,.048056,.930911,-.362019,-.022591,.049117,.930602,-.362599,-.020703,.05034,.930354,-.362904,-.018725,.051667,.930204,-.362978,-.016843,.052977,.930138,-.36293,-.015091,.054195,.930117,-.362859,-.013359,.055332,.930104,-.362864,-.011595,.05641,.930061,-.362985,-.009902,.057398,.929973,-.36321,-.008401,.058255,.929846,-.363534,-.007071,.058995,.929684,-.36397,-.005764,.059702,.929477,-.364466,-.004354,.06047,.929241,-.364876,-.002845,.061329,.92903,-.365088,-.001355,.062216,.928891,-.365146,-11e-6,.063027,.928814,-.365192,.001121,.063681,.928751,-.365305,.002048,.064186,.92867,-.365445,.002796,.064577,.928586,-.365512,.00336,.064862,.928538,-.365429,.003731,.065035,.928557,-.365203,.003916,.065114,.928639,-.364939,.003903,.065093,.928745,-.364779,.003659,.064944,.928819,-.364799,.003201,.064666,.928832,-.364967,.002626,.064285,.928795,-.365199,.002034,.063821,.928737,-.365438,.001406,.06326,.928682,-.36565,634e-6,.062586,.928645,-.365781,-33e-5,.061835,.928645,-.365744,-.001371,.0611,.928707,-.365491,-.002307,.060464,.928846,-.365071,-.00308,.059915,.929044,-.364609,-.003847,.059343,.92926,-.364192,-.004851,.058639,.929463,-.363816,-.00619,.057793,.929656,-.363437,-.007732,.056869,.929849,-.363074,-.009254,.055936,.930034,-.362809,-.010635,.055042,.930176,-.362696,-.011924,.054176,.930255,-.362688,-.013228,.05329,.930292,-.362665,-.0146,.052358,.930333,-.362549,-.016011,.05142,.930407,-.362368,-.017408,.05052,.930502,-.362197,-.018736,.049673,.930588,-.362042,-.019956,.048893,.930665,-.36181,-.021056,.048201,.930767,-.361406,-.022072,.047621,.93093,-.36085,-.023081,.047132,.931146,-.360307,-.024147,.046668,.931353,-.359957,-.025268,.046181,.931482,-.359842,-.026358,.045715,.93152,-.359828,-.027346,.045322,.931516,-.359761,-.028189,.045012,.931532,-.359619,-.028841,.04479,.931577,-.359539,-.029105,.044723,.931603],rightHand:[-.101227,.064604,.106654,.987018,-.101073,.064391,.106312,.987085,-.100703,.063908,.105613,.987229,-.10013,.063114,.104527,.987454,-.099413,.062042,.103143,.987739,-.098619,.0608,.10167,.988049,-.097787,.059521,.100312,.988348,-.096955,.058332,.099187,.988615,-.096201,.057311,.098355,.988831,-.095597,.056475,.097904,.988983,-.095116,.055781,.097916,.989067,-.094639,.055136,.098355,.989105,-.094087,.054425,.099046,.989129,-.093503,.053597,.099837,.98915,-.092981,.052698,.100738,.989156,-.092576,.051797,.101872,.989125,-.092288,.050915,.103292,.989051,-.092104,.050033,.104896,.988944,-.091996,.049177,.106533,.988822,-.0919,.048417,.108117,.988697,-.091738,.047773,.109625,.988577,-.091492,.047197,.111018,.988472,-.09123,.046665,.112223,.988385,-.091047,.046227,.113168,.988315,-.090971,.045959,.11385,.988256,-.090946,.045897,.114368,.988202,-.090931,.045998,.114834,.988144,-.090992,.046165,.115265,.988081,-.091273,.046323,.115584,.98801,-.091857,.046477,.115774,.987926,-.09265,.046683,.115931,.987824,-.093445,.046991,.116135,.987711,-.094088,.04739,.11633,.987608,-.094582,.047839,.11638,.987533,-.095036,.048333,.116252,.98748,-.095537,.048935,.116077,.987423,-.096077,.049702,.116019,.987339,-.096599,.050613,.116095,.987233,-.097085,.051573,.116137,.987131,-.097568,.052492,.115956,.987056,-.098079,.053347,.115525,.98701,-.098627,.054183,.114992,.986972,-.099232,.055034,.114516,.98692,-.099928,.055877,.114141,.986845,-.100706,.056683,.113823,.986757,-.101488,.057466,.113512,.986667,-.10219,.058259,.113192,.986585,-.102802,.059058,.112862,.986512,-.103391,.059828,.112534,.986442,-.104007,.060551,.112225,.986368,-.104619,.061255,.111932,.986293,-.105114,.061977,.111619,.986231,-.105339,.062702,.111208,.986207,-.10526,.063368,.110655,.986235,-.104981,.063903,.10999,.986305,-.104595,.064269,.109282,.986401,-.104129,.064487,.108596,.986512,-.10355,.064588,.107958,.986636,-.102786,.064618,.107377,.986777,-.101791,.064609,.106878,.986935,-.101227,.064603,.106654,.987018],leftThigh:[-.221061,.077864,.102258,.966753,-.220738,.077898,.102251,.966826,-.220447,.077929,.102196,.966895,-.220166,.077925,.102151,.966964,-.219882,.077883,.102081,.96704,-.219537,.077909,.101988,.967126,-.219061,.077991,.101866,.96724,-.218433,.078097,.101725,.967388,-.217712,.078214,.101542,.967561,-.216977,.078258,.101308,.967747,-.21629,.078231,.101034,.967931,-.215668,.078195,.100753,.968102,-.215117,.078213,.100483,.968251,-.214609,.078279,.100219,.968386,-.214063,.078358,.099977,.968526,-.213428,.078438,.099772,.96868,-.212714,.078512,.099626,.968846,-.211994,.07858,.09954,.969008,-.211346,.078642,.099488,.969149,-.210803,.078704,.099443,.969267,-.210377,.078778,.099363,.969362,-.210017,.078851,.099244,.969446,-.209666,.078922,.099096,.969532,-.209312,.078994,.098916,.969621,-.208976,.079071,.098739,.969705,-.208706,.079151,.098609,.96977,-.208534,.079255,.098565,.969803,-.208464,.079374,.098603,.969804,-.208486,.079456,.098682,.969785,-.20859,.079462,.098791,.969751,-.208813,.079414,.098915,.969694,-.209191,.079357,.099037,.969605,-.209693,.079335,.099164,.969485,-.210224,.079348,.099304,.969355,-.21065,.079342,.099465,.969246,-.210928,.079298,.099619,.969173,-.211135,.079241,.099737,.969121,-.211381,.079168,.099848,.969062,-.211778,.079064,.09997,.968971,-.212359,.078931,.100089,.968842,-.213049,.078813,.100205,.968689,-.213699,.078715,.100328,.968541,-.214196,.078635,.100458,.968424,-.214538,.078573,.100586,.96834,-.214807,.078519,.100717,.968271,-.215129,.078462,.100865,.968189,-.215575,.078393,.101047,.968076,-.216146,.078313,.101245,.967935,-.216776,.078231,.101418,.967782,-.217369,.078159,.101555,.967641,-.217877,.078105,.101665,.967519,-.21833,.078062,.101735,.967413,-.218769,.078022,.101776,.967313,-.219179,.077983,.101853,.967215,-.219554,.07795,.101955,.967122,-.219875,.077921,.102044,.967042,-.220156,.077897,.102099,.966974,-.220419,.077883,.102134,.966912,-.220672,.077856,.10218,.966851,-.220941,.077827,.10222,.966788,-.221072,.077813,.102226,.966759],leftShin:[.289285,-.11608,-.037128,.949453,.288937,-.116016,-.036995,.949572,.288612,-.115922,-.036839,.949688,.288328,-.115896,-.036687,.949784,.288059,-.116037,-.036612,.949851,.2878,-.116343,-.036674,.94989,.287521,-.116742,-.036852,.949918,.287168,-.117112,-.037046,.949972,.286686,-.117334,-.037136,.950087,.286127,-.117351,-.037056,.950256,.28563,-.11719,-.036842,.950434,.285335,-.116952,-.036615,.950561,.285278,-.116792,-.036513,.950601,.285328,-.116851,-.036593,.950576,.285273,-.117153,-.036787,.950548,.284946,-.117539,-.03694,.950592,.284339,-.117776,-.036918,.950746,.283589,-.117733,-.0367,.950983,.282896,-.117485,-.036394,.951232,.28239,-.117236,-.036148,.951423,.282097,-.117139,-.036055,.951525,.281948,-.11721,-.036106,.951558,.281844,-.117365,-.036225,.951566,.281718,-.117512,-.03634,.95158,.281574,-.117595,-.036432,.951609,.281454,-.117604,-.036509,.951641,.281375,-.117551,-.036579,.951668,.281311,-.11746,-.036636,.951696,.281245,-.117368,-.036658,.951726,.28123,-.117283,-.036649,.951741,.281375,-.117208,-.036644,.951708,.281774,-.117188,-.03668,.951591,.282388,-.11729,-.036786,.951392,.283026,-.117525,-.036941,.951167,.28344,-.117801,-.037085,.951004,.283494,-.117973,-.037126,.950965,.283276,-.117939,-.037021,.951039,.283069,-.117715,-.036828,.951136,.283176,-.117433,-.036651,.951145,.283697,-.117258,-.03658,.951014,.284471,-.117272,-.036654,.950779,.285208,-.117407,-.036832,.950534,.285692,-.117502,-.036996,.950371,.285892,-.117423,-.037032,.950319,.285952,-.117171,-.036923,.950336,.286073,-.116857,-.036759,.950345,.286335,-.116615,-.03664,.9503,.286706,-.116506,-.036602,.950203,.287079,-.116508,-.036603,.950091,.287345,-.116574,-.036626,.950001,.287477,-.116664,-.036689,.949948,.287571,-.116708,-.036774,.94991,.287757,-.11665,-.036836,.949859,.288097,-.116488,-.036866,.949775,.288517,-.116284,-.036882,.949671,.288891,-.11611,-.03689,.949579,.289157,-.116008,-.036882,.949511,.289286,-.116026,-.03691,.949468,.289287,-.116083,-.037005,.949457,.289282,-.116107,-.037087,.949452,.289286,-.116106,-.037087,.949451],leftFoot:[-.042091,.003313,-.06748,.996827,-.041876,.003298,-.067524,.996833,-.041669,.003287,-.067596,.996837,-.0415,.003275,-.067623,.996842,-.041362,.003262,-.06755,.996853,-.041266,.003247,-.067348,.996871,-.041206,.00323,-.067043,.996894,-.041172,.003214,-.066711,.996917,-.041134,.003201,-.066433,.996938,-.041107,.003193,-.066246,.996951,-.041127,.003191,-.066122,.996959,-.041246,.003196,-.065978,.996963,-.041445,.003194,-.065735,.996971,-.041644,.00318,-.065368,.996987,-.041761,.003159,-.064939,.99701,-.041752,.003133,-.064565,.997035,-.041641,.003109,-.064349,.997053,-.041496,.003093,-.064307,.997062,-.041394,.003084,-.064334,.997065,-.04137,.003081,-.06433,.997066,-.041426,.003078,-.064209,.997071,-.041547,.003075,-.063972,.997082,-.041702,.003071,-.063678,.997094,-.041855,.003067,-.063387,.997106,-.041997,.003064,-.063132,.997116,-.042132,.003062,-.062925,.997124,-.042257,.003062,-.062775,.997128,-.042343,.003063,-.062702,.997129,-.04237,.003063,-.062698,.997128,-.04238,.003064,-.062747,.997125,-.042429,.003069,-.062832,.997117,-.042551,.003079,-.062912,.997107,-.042727,.00309,-.062959,.997096,-.042869,.003098,-.062984,.997089,-.042886,.003098,-.063038,.997084,-.042738,.003091,-.06319,.997081,-.042478,.003082,-.063467,.997075,-.04224,.003077,-.063821,.997062,-.042147,.003081,-.064166,.997044,-.042227,.003095,-.064426,.997024,-.042409,.003111,-.064571,.997007,-.042584,.003123,-.064637,.996995,-.042665,.003129,-.06472,.996986,-.042663,.003133,-.064905,.996974,-.042623,.003141,-.065209,.996956,-.042575,.00315,-.065575,.996934,-.042546,.003159,-.065927,.996912,-.042515,.003166,-.066232,.996893,-.042445,.00317,-.066495,.996879,-.042317,.003168,-.066721,.996869,-.042147,.003161,-.066901,.996864,-.041986,.003152,-.067026,.996862,-.04191,.003148,-.067107,.99686,-.041972,.003153,-.067172,.996853,-.042106,.003167,-.06724,.996843,-.042244,.003181,-.067314,.996832,-.042313,.00319,-.067373,.996825,-.042304,.00319,-.067398,.996824,-.042241,.003184,-.067405,.996826,-.042123,.003176,-.067412,.996831,-.042069,.003173,-.067415,.996833],leftUpperArm:[-.101413,.048813,.159774,.980717,-.101433,.048536,.15992,.980704,-.101457,.048346,.160096,.980683,-.101467,.048353,.16033,.980643,-.101304,.048579,.160727,.980584,-.100833,.048984,.161395,.980502,-.100163,.049491,.162342,.980389,-.099425,.050033,.163454,.980252,-.098683,.050587,.164594,.980108,-.097941,.051151,.165676,.979971,-.09721,.051686,.166665,.979848,-.096525,.052127,.167537,.979743,-.095891,.052426,.16829,.979661,-.095261,.052591,.168985,.979594,-.09459,.052691,.169717,.979527,-.093889,.05283,.170542,.979443,-.093222,.053098,.171444,.979335,-.092618,.053505,.172367,.979208,-.092068,.053982,.173259,.979076,-.09156,.054451,.174078,.978953,-.091099,.054876,.174791,.978845,-.0907,.055262,.175382,.978755,-.090354,.055648,.17586,.978679,-.090034,.056053,.176219,.978621,-.089753,.056434,.176383,.978595,-.08959,.056672,.176221,.978626,-.0896,.056659,.175688,.978721,-.089764,.056434,.174913,.978858,-.089991,.056104,.174072,.979006,-.09018,.055678,.173259,.979157,-.090311,.055078,.172498,.979313,-.090463,.054256,.171783,.979471,-.090757,.053294,.171065,.979622,-.091255,.052365,.170252,.979768,-.091906,.051624,.169282,.979914,-.092566,.051128,.16821,.980063,-.093101,.050842,.167185,.980202,-.093492,.050687,.166347,.980316,-.093827,.050562,.16574,.980393,-.094229,.050377,.165312,.980436,-.09472,.050128,.164961,.980461,-.095189,.049925,.164584,.980489,-.095505,.049898,.164142,.980534,-.095626,.050058,.163678,.980591,-.095666,.050231,.163296,.980642,-.095833,.050209,.163082,.980663,-.096276,.049916,.163036,.980642,-.096977,.049465,.163062,.980591,-.097768,.049055,.16303,.980539,-.098455,.048789,.162857,.980512,-.098969,.048685,.162532,.980519,-.099374,.048689,.162102,.980549,-.099732,.048748,.161621,.980589,-.100043,.048841,.161115,.980637,-.100272,.048987,.160602,.98069,-.100411,.049166,.160129,.980744,-.10049,.049315,.159778,.980786,-.100588,.049357,.159607,.980801,-.100803,.049241,.159606,.980785,-.101151,.04897,.159705,.980747,-.101354,.048797,.15977,.980724],leftForearm:[-.404979,-.057869,.01245,.912408,-.405089,-.057841,.012445,.912361,-.405196,-.057719,.012447,.912321,-.40546,-.057567,.012422,.912214,-.405988,-.057521,.01231,.911983,-.406713,-.057672,.012089,.911654,-.407448,-.057995,.011776,.911309,-.408062,-.058383,.011429,.911014,-.408578,-.058786,.011077,.910761,-.409114,-.059249,.010703,.910495,-.409759,-.059836,.01028,.910171,-.410516,-.06054,.009811,.909789,-.411357,-.06127,.009321,.909365,-.412254,-.061935,.008821,.908919,-.413193,-.062512,.008311,.908458,-.414177,-.063019,.007796,.907979,-.415227,-.063482,.007305,.907471,-.416328,-.063923,.006874,.906939,-.417372,-.064367,.006526,.90643,-.418209,-.064813,.006245,.906014,-.418766,-.065227,.006003,.905729,-.419115,-.065576,.00576,.905543,-.419424,-.065835,.005526,.905383,-.419817,-.065984,.005344,.905191,-.420274,-.066033,.005237,.904976,-.420648,-.06603,.005189,.904803,-.420798,-.066013,.005185,.904734,-.420711,-.065964,.005224,.904778,-.420508,-.065849,.005303,.904881,-.420323,-.06568,.0054,.904978,-.420163,-.065529,.005484,.905063,-.419911,-.065458,.00554,.905185,-.419487,-.065435,.005588,.905383,-.418973,-.065351,.005681,.905626,-.418566,-.065135,.005866,.905828,-.418387,-.064835,.006126,.905931,-.418355,-.064547,.006401,.905965,-.418233,-.064295,.00666,.906037,-.417792,-.064016,.006904,.906258,-.416979,-.063651,.007157,.906656,-.415977,-.063207,.007442,.907145,-.415104,-.062764,.007769,.907573,-.414587,-.062414,.008145,.90783,-.414364,-.062198,.008547,.907943,-.414119,-.062077,.008918,.908059,-.413544,-.061944,.009219,.908328,-.412608,-.061695,.009461,.908768,-.411586,-.061282,.00971,.909257,-.41083,-.060756,.010006,.90963,-.410489,-.060207,.010374,.909817,-.410399,-.059714,.010785,.909885,-.410233,-.059326,.011184,.90998,-.409754,-.059057,.011514,.91021,-.408956,-.058878,.011755,.910577,-.408009,-.058724,.011931,.911009,-.407124,-.058538,.012092,.911415,-.406425,-.058319,.01225,.911739,-.405899,-.058103,.01239,.911985,-.405467,-.057927,.012504,.912187,-.405128,-.05783,.012579,.912343,-.404989,-.057806,.012604,.912405],leftHand:[-.014976,-.140071,.162782,.976554,-.014944,-.139915,.162633,.976602,-.014797,-.139782,.162159,.976702,-.014602,-.139616,.161312,.976869,-.014432,-.139391,.160005,.977118,-.014295,-.139126,.15818,.977455,-.014169,-.138874,.155857,.977866,-.014051,-.138682,.153127,.978326,-.01393,-.138536,.150116,.978815,-.013793,-.138407,.146926,.979319,-.013627,-.138285,.14358,.979835,-.01339,-.138166,.140067,.980363,-.013097,-.138049,.136437,.980895,-.012811,-.137853,.132817,.981424,-.012599,-.137532,.129297,.981941,-.01247,-.137118,.125846,.982449,-.012356,-.13669,.122393,.982946,-.012182,-.136346,.118941,.98342,-.011907,-.136161,.115581,.983849,-.011572,-.136133,.112422,.984223,-.011263,-.136165,.109529,.984548,-.01104,-.136144,.106927,.98484,-.010885,-.13604,.104621,.985104,-.010761,-.135886,.102624,.985336,-.010663,-.135726,.10099,.985528,-.0106,-.135614,.099781,.985667,-.010576,-.135577,.099019,.98575,-.010589,-.135615,.09867,.985779,-.010629,-.13566,.098642,.985775,-.010716,-.135659,.098866,.985752,-.010901,-.13564,.099337,.985705,-.011168,-.135637,.100049,.985631,-.011421,-.135654,.100994,.985529,-.011588,-.135691,.102184,.985399,-.011682,-.13575,.103611,.985241,-.01176,-.135821,.105214,.985061,-.011874,-.135897,.106909,.984866,-.012035,-.135975,.108667,.984661,-.012192,-.136065,.110533,.984439,-.012312,-.136174,.112581,.98419,-.012391,-.136307,.114843,.983909,-.012429,-.136485,.117265,.983599,-.01247,-.136744,.119727,.983266,-.012577,-.13709,.122117,.982922,-.012731,-.137473,.124413,.982578,-.012879,-.137813,.126701,.982236,-.012983,-.138052,.129103,.981889,-.013022,-.138184,.131673,.981528,-.013099,-.138241,.134376,.981153,-.013229,-.13828,.137139,.980763,-.013392,-.13838,.139896,.980358,-.013581,-.138586,.142576,.97994,-.013784,-.138877,.145146,.979518,-.013996,-.139178,.147642,.979099,-.014222,-.139429,.150123,.978683,-.01447,-.139613,.152585,.978272,-.014698,-.139724,.154984,.977876,-.014863,-.139812,.157309,.977489,-.014965,-.139907,.159575,.977107,-.015001,-.140007,.161733,.976737,-.015009,-.140056,.16278,.976556]},positions:[0,.872846,0,0,.872931,0,0,.873021,0,0,.873124,0,0,.873244,0,0,.873376,0,0,.873524,0,0,.873705,0,0,.873937,0,0,.874209,0,0,.874483,0,0,.874708,0,0,.874859,0,0,.874964,0,0,.875087,0,0,.875284,0,0,.875565,0,0,.875889,0,0,.876196,0,0,.876446,0,0,.87663,0,0,.876771,0,0,.876901,0,0,.877035,0,0,.877167,0,0,.877279,0,0,.87736,0,0,.877415,0,0,.877452,0,0,.877459,0,0,.877403,0,0,.877255,0,0,.877028,0,0,.87678,0,0,.876587,0,0,.876489,0,0,.876461,0,0,.876424,0,0,.876295,0,0,.87605,0,0,.875735,0,0,.875434,0,0,.87521,0,0,.875066,0,0,.874955,0,0,.874819,0,0,.874631,0,0,.874401,0,0,.874166,0,0,.873964,0,0,.873804,0,0,.873669,0,0,.873531,0,0,.873383,0,0,.873235,0,0,.873107,0,0,.873009,0,0,.872941,0,0,.872897,0,0,.872862,0,0,.872846,0]},{name:"run",duration:.699999988079071,times:[0,.033333,.066667,.1,.133333,.166667,.2,.233333,.266667,.3,.333333,.366667,.4,.433333,.466667,.5,.533333,.566667,.6,.633333,.666667,.7],rotations:{pelvis:[.098852,-.003483,-.051702,.993752,.083151,-.012944,-.018903,.996274,.087662,-.017496,.025361,.995674,.090737,-.011261,.083105,.992337,.094695,.004482,.098535,.990608,.097436,.010484,.075067,.992351,.077994,.010086,.0547,.995401,.067884,.029353,.029411,.996828,.071569,.040947,.023683,.996313,.08822,.038885,.030405,.994877,.09313,.032379,.034942,.994514,.091557,.036987,.008593,.995076,.092976,.046293,-.021003,.99437,.092165,.026641,-.041688,.994514,.090218,.011831,-.056744,.994234,.083217,.014749,-.028625,.996011,.070622,.011334,.025471,.997114,.05953,.004207,.022616,.997961,.057445,-.011032,.002229,.998285,.0642,-.011763,-.029552,.99743,.085824,-.002373,-.05064,.99502,.098848,-.003483,-.051702,.993752],spine:[.105243,.007756,.074898,.991592,.113626,.078858,.035568,.98975,.098802,.122745,-.019542,.987315,.091222,.148895,-.093014,.980233,.074492,.178274,-.114236,.974484,.055632,.197315,-.089457,.974664,.061324,.181487,-.066259,.97924,.061367,.125654,-.035272,.989546,.059321,.068607,-.029955,.995428,.067021,.012642,-.040538,.996848,.07926,-.041255,-.054822,.99449,.087791,-.096553,-.026884,.991084,.093671,-.158698,.008157,.98284,.089187,-.199703,.032773,.975239,.086284,-.244221,.057333,.96417,.074823,-.281584,.025609,.956272,.057416,-.293873,-.041801,.953202,.076184,-.272397,-.043903,.958159,.095603,-.224691,-.016112,.969595,.10588,-.155514,.036911,.981449,.104978,-.081827,.071476,.988522,.105243,.007729,.074897,.991592],chest:[.043507,-529e-6,.001606,.999052,.047042,.02374,-281e-6,.998611,.040759,.037405,-.002722,.998465,.034743,.043395,-.006106,.998435,.027787,.049516,-.009017,.998346,.022334,.052594,-.006298,.998346,.025589,.048116,-.005665,.998498,.027766,.037212,-.008408,.998886,.027498,.025254,-.012108,.999229,.028515,.008867,-.014949,.999442,.030475,-.009111,-.014711,.999386,.032763,-.027506,-.010218,.999032,.034041,-.049246,-.005297,.998192,.03124,-.063564,-.001156,.997488,.027982,-.073077,-76e-5,.996933,.027669,-.076252,-.002421,.996702,.028419,-.078816,-.006094,.996465,.032876,-.076116,-.010867,.996498,.038409,-.065398,-.006323,.9971,.040032,-.049291,-.001526,.997981,.040777,-.028905,-547e-6,.99875,.043506,-537e-6,.001606,.999052],neck:[-.033508,-.003061,-.002324,.999431,-.03007,-.016559,-272e-6,.999411,-.023436,-.02152,-.011519,.999427,-.023351,-.027926,121e-6,.999337,-.018315,-.033132,415e-6,.999283,-.009717,-.032678,-.013317,.99933,-.010996,-.030504,-.008523,.999438,-.01185,-.024251,-.007502,.999608,-.014725,-.016686,-.006232,.999733,-.026317,-.008832,-632e-6,.999614,-.031614,-453e-6,.012553,.999421,-.025105,.010347,.003363,.999626,-.020809,.018139,.017281,.99947,-.022243,.028952,.013138,.999247,-.027835,.040333,-.002098,.998796,-.02178,.043207,.00532,.998815,-.009693,.04168,.022279,.998836,-.010706,.039462,.027595,.998783,-.021972,.03621,.016098,.998973,-.031745,.029047,-756e-6,.999074,-.03304,.015086,-.004783,.999329,-.033508,-.003056,-.002325,.999431],head:[-.140482,.003145,-.028114,.989679,-.130005,-.066855,-.028817,.988837,-.09643,-.118952,.001106,.988206,-.067977,-.154213,.013537,.985603,-.046761,-.200733,.02839,.978117,-.024978,-.223654,.038971,.973569,-.012078,-.203572,.032387,.97845,-.015518,-.163782,.0279,.98598,-.026461,-.115606,.024956,.992629,-.065376,-.061664,.016001,.995825,-.104273,.006562,.011682,.994458,-.108606,.057294,.014598,.992325,-.106964,.124155,-.0048,.986469,-.090994,.187447,-.017126,.977901,-.061969,.238036,-.018677,.969098,-.040614,.269303,-.023901,.961902,-.038392,.277585,-.029689,.959474,-.055398,.26431,-.02608,.962492,-.077432,.229743,-.021017,.969938,-.089162,.167832,-.01683,.981631,-.109981,.091467,-.015334,.989597,-.140473,.003172,-.02811,.98968],rightThigh:[-.317946,-.074486,.087444,.941125,-.176869,-.080635,.055689,.979344,-.035168,-.100486,.009684,.99427,.025563,-.134412,-.056931,.988959,.033465,-.13234,-.089328,.986604,.047393,-.111912,-.052001,.991224,.025748,-.100103,-.0315,.994145,-.042367,-.111949,-.016055,.992681,-.158056,-.102479,-.027699,.981707,-.316112,-.06336,-.057951,.944828,-.46164,-.024043,-.068707,.884076,-.548042,-.034366,-.043244,.834625,-.581401,-.055192,-.010882,.81167,-.577557,-.031677,.029666,.815196,-.536638,-606e-6,.059527,.84171,-.472323,.012978,.042329,.880313,-.43328,-.002187,.007856,.901222,-.362383,-.018077,.019594,.931648,-.353187,-.03154,.06059,.933056,-.380381,-.067379,.078019,.919067,-.380222,-.088377,.083165,.916899,-.317965,-.074491,.087443,.941118],rightShin:[.48031,-.002637,.011331,.877022,.426856,.028623,-.003426,.90386,.297504,.030836,-.033319,.95364,.260217,.026499,-.048456,.963969,.285789,.046394,-.047264,.956001,.354001,.027219,-.067115,.932437,.479111,-.016445,-.09819,.87209,.615885,-.010074,-.088446,.782791,.739633,-.014187,-.070858,.669119,.81901,-.024926,-.052104,.570865,.853397,-.001244,.008722,.521187,.83116,.008912,.026238,.555343,.758178,.030475,.055042,.649005,.629508,.013277,.0279,.776379,.441616,-.005343,.007646,.897156,.27846,-.003544,-369e-6,.960441,.203869,.05137,.002423,.977647,.090689,.011397,-.005673,.995798,.147711,.009273,.008364,.988952,.310699,-.006012,.018602,.950307,.4432,762e-6,.03112,.895882,.480299,-.002636,.011337,.877027],rightFoot:[-.273687,.00449,-.068779,.959346,-.341853,.003049,-.055892,.938085,.301831,-.029009,.027139,-.952534,.128154,-.059718,-.005905,-.989937,-.076547,-.051962,-.099433,-.990734,-.076673,-.006682,-.093031,-.992684,-.098302,-.006209,-.078962,-.992,-.122441,.049285,-.060322,-.989414,-.134161,.055196,-.055489,-.987864,-.153251,-.009717,-.026672,-.98778,-.126202,-.00895,-.011149,-.991902,-.048788,-.006404,.005715,-.998772,.015472,-.007022,.030174,-.9994,.050761,-.0065,367e-6,-.99869,-.045434,.006457,.027489,.998568,-.085695,.004521,.064848,.994198,-.146509,.002066,.106402,.983468,-.072153,.003752,.104805,.991865,-.023698,.008723,-.065657,.997523,.008823,.003652,-.086769,.996183,-.152884,.005697,-.089929,.984127,-.273651,.00449,-.068786,.959356],rightUpperArm:[-.232867,.163152,-.300062,.910559,-.346907,.170086,-.333696,.859868,-.375667,.166551,-.356521,.839064,-.366346,.157964,-.397893,.826147,-.324236,.145169,-.450072,.819287,-.281896,.145524,-.479798,.818017,-.244355,.172619,-.473992,.828145,-.231635,.187966,-.427232,.853515,-.214024,.189339,-.364012,.886476,-.175565,.204176,-.305825,.913214,-.146211,.187875,-.261825,.935293,-.079221,.176497,-.246625,.949605,.038885,.202283,-.260344,.943287,.131048,.247275,-.290924,.914902,.194867,.282978,-.327383,.88021,.232724,.291045,-.341504,.862848,.239939,.290153,-.336197,.863257,.207383,.265789,-.322712,.884424,.142177,.237972,-.311877,.908784,.064804,.201697,-.293743,.932112,-.049033,.17593,-.281657,.941973,-.232814,.163157,-.300058,.910573],rightForearm:[.708781,2e-6,-2e-6,-.705428,.617213,0,0,-.786796,.607671,0,0,-.794189,.636482,0,0,-.771291,.666079,0,0,-.745881,.687066,0,0,-.726595,.701117,0,0,-.713046,.673111,0,0,-.739541,.652333,0,0,-.757933,.635404,0,0,-.77218,.612842,0,0,-.790205,-.643138,0,0,.76575,-.729265,0,0,.684232,-.777561,0,0,.628808,-.806417,0,0,.591348,-.81749,0,0,.575943,-.806732,0,0,.590917,-.784853,0,0,.619682,-.768388,0,0,.639984,.765783,0,0,-.643099,.762451,0,0,-.647046,.708798,4e-6,-4e-6,-.705412],rightHand:[-.105257,.056665,-.104148,.987352,-.163102,.017298,-.166982,.972222,-.20798,.003093,-.164507,.964195,-.168315,-.006115,-.184061,.968377,-.146603,.005213,-.199836,.968786,-.11793,.02033,-.191241,.974221,-.086782,.015978,-.247725,.964804,-.141405,.001722,-.186159,.972289,-.123719,.018947,-.089503,.988091,-.104911,.081815,-.146387,.98024,-.079282,.107758,-.153503,.97905,.045092,-.112656,.011036,-.992549,.002853,.131214,-.011427,.991284,.023393,.12985,-.047264,.99013,.030735,.147541,-.089386,.984529,.032837,.160693,-.111363,.980152,.003887,.173796,-.112776,.978295,-.035887,.169486,-.099605,.979829,-.071707,.158281,-.098357,.979863,-.086789,.138912,-.1119,.980127,-.093415,.105594,-.124746,.982121,-.105254,.05668,-.104154,.98735],leftThigh:[-.468871,.016816,.076575,.87978,-.545302,.020881,.046818,.83667,-.592349,.004341,-.001033,.805669,-.606901,-.028385,-.070548,.791131,-.590677,-.066085,-.103308,.797534,-.54565,-.080243,-.085505,.829769,-.430713,-.059931,-.067,.898001,-.385382,-.039349,-.057872,.9201,-.411717,-.0134,-.077621,.907901,-.427139,.017973,-.064621,.901695,-.382178,.019577,-.060973,.921867,-.273808,.013088,-.034049,.961092,-.1183,.028348,-.001565,.992572,-.00628,.060212,.013252,.998078,.033636,.088319,.048133,.99436,.053263,.100869,.029,.99305,.054146,.117508,-.014085,.991495,-.027504,.125436,-.006941,.991696,-.093117,.124084,.023552,.987612,-.176218,.087212,.051615,.979121,-.322711,.03587,.068361,.943344,-.468829,.016821,.076573,.879803],leftShin:[.896879,.016321,.040223,.440141,.87435,.003633,.010137,.485176,.810543,.007569,.006081,.585599,.705613,.053278,.05524,.704429,.565625,.062079,.062548,.81994,.375606,.063687,.061081,.922569,.146969,-.003193,.022037,.98889,.141062,.002215,.017121,.98985,.279524,-.006858,-.001236,.960114,.432185,.009556,-.026459,.901346,.514688,.011613,-.015793,.857154,.501405,.013094,.012051,.865029,.376152,.046804,.055502,.923709,.278803,.049938,.077055,.955949,.271255,.023192,.055153,.960646,.331995,-.006436,.043482,.942256,.4301,.057107,.077038,.897674,.607868,.046003,.085528,.788077,.725405,.023668,.054997,.685713,.810647,.018427,.037078,.58407,.872494,.024895,.049092,.485514,.896872,.016323,.040225,.440155],leftFoot:[-.032522,-.006218,.019063,-.99927,.026806,-.003688,-.006845,-.99961,.078857,-.002583,.01358,-.99679,.112631,-666e-6,.031529,-.993136,-.152381,.034518,-.037506,.987006,-.140827,.00197,-.079872,.986805,-.106897,.002865,-.115249,.987564,-.111303,-.006216,-.146098,.982969,.033177,-.006291,.037015,.998744,-.091684,-.033896,.065468,.993055,-.238549,-.029301,.051542,.969319,-.334471,-.042262,.025516,.941112,.356471,.103609,.014749,-.928427,.210493,.103531,.027333,-.971713,-.02545,.077621,.072195,-.99404,-.045858,-329e-6,.063483,-.996929,-.051882,-.017476,.071693,-.995923,-.075496,-.036584,.088407,-.992545,-.099992,-.014982,.09777,-.99006,-.098092,-.012289,.091916,-.990847,-.082356,-.009346,.066231,-.994356,-.032537,-.006219,.019077,-.999269],leftUpperArm:[.093127,-.122964,.187958,.969989,.139681,-.122977,.215779,.958543,.212204,-.132449,.244604,.936801,.271724,-.14116,.279363,.910053,.32191,-.166255,.303101,.881398,.358197,-.171902,.307993,.864457,.374379,-.144574,.292309,.868041,.358657,-.116586,.264832,.887489,.292005,-.099465,.244419,.919293,.15055,-.069055,.227799,.959517,-.053208,-.051204,.174526,.98188,-.188071,-.035974,.121571,.973938,-.222619,-.037548,.137543,.964424,-.21308,-.062206,.190552,.956252,-.165652,-.077567,.270871,.945078,-.125628,-.096118,.351976,.922546,-.073383,-.099616,.383685,.915138,-.028108,-.09312,.356381,.929264,.019626,-.093403,.290877,.951988,.059182,-.11546,.216244,.96768,.078148,-.12503,.178424,.972844,.093123,-.122965,.187956,.96999],leftForearm:[-.707014,-1e-6,0,.707199,-.630776,-1e-6,0,.775965,-.601679,-1e-6,0,.798738,-.593771,-1e-6,0,.804634,-.584527,-1e-6,0,.811374,-.590928,-1e-6,0,.806724,-.627011,-1e-6,0,.77901,-.684703,-1e-6,0,.728823,-.729267,-1e-6,0,.684229,-.741746,-1e-6,0,.670681,-.705395,-3e-6,3e-6,.708814,-.672989,-1e-6,0,.739652,.718842,-1e-6,1e-6,-.695174,.777479,1e-6,0,-.628909,.831592,1e-6,0,-.555387,.860875,1e-6,0,-.508816,.881294,1e-6,0,-.472569,.885413,1e-6,0,-.464805,.875212,1e-6,0,-.48374,-.841394,-1e-6,0,.540422,-.780508,-1e-6,0,.625146,-.70713,-1e-6,0,.707083],leftHand:[-.025454,-.031948,.102868,.993856,-.070712,.010778,.065783,.995267,-.075916,.04142,.08915,.992257,-.092109,.045794,.09054,.990566,-.112723,.034361,.114063,.98646,-.121385,.02584,.125002,.984364,-.099473,.009135,.113674,.988484,-.063833,-.001616,.08319,.994486,-.035026,.020311,.042806,.998263,-.020814,.062218,-.00723,.997819,-.018767,.009703,.05903,.998033,.006482,-.00879,.059352,.998177,-.039079,.02935,.050899,.997507,-.014567,.064189,.104044,.992392,.025877,.101938,.162137,.981148,.011981,.111316,.172879,.978559,.025878,.103668,.155496,.982041,.01055,.094159,.122687,.987912,-.014132,.082388,.103616,.991099,.026096,-.052316,-.111235,-.992073,.008601,.004371,.122387,.992436,-.025444,-.031938,.102874,.993856]},positions:[0,.810368,0,0,.817693,0,0,.840191,0,0,.859944,0,0,.878094,0,0,.885967,0,0,.885885,0,0,.87261,0,0,.846361,0,0,.82477,0,0,.805426,0,0,.805993,0,0,.825183,0,0,.853219,0,0,.874092,0,0,.887117,0,0,.891091,0,0,.886061,0,0,.870683,0,0,.844785,0,0,.822157,0,0,.810371,0]},{name:"walk",duration:1.0333333015441895,times:[0,.033333,.066667,.1,.133333,.166667,.2,.233333,.266667,.3,.333333,.366667,.4,.433333,.466667,.5,.533333,.566667,.6,.633333,.666667,.7,.733333,.766667,.8,.833333,.866667,.9,.933333,.966667,1,1.033333],rotations:{pelvis:[.016953,.016868,-.004557,.999704,.022201,.011706,-.00195,.999683,.0278,.006283,-.001062,.999593,.0317,-.003268,-.010554,.999436,.03338,-.016294,-.022199,.999063,.035159,-.026026,-.027542,.998663,.03541,-.031445,-.027005,.998513,.026962,-.029691,-.02033,.998989,.020366,-.024605,-.016627,.999351,.014402,-.019777,-.012909,.999617,.009088,-.015106,-.008575,.999808,.004451,-.009781,-.002849,.999938,556e-6,-.003654,.002048,.999991,-.002606,.003399,.006174,.999972,-.005047,.010967,.009954,.999878,-.00678,.018773,.013228,.999713,-.006635,.026642,.015872,.999497,-.004293,.034101,.01746,.999257,756e-6,.040821,.017948,.999005,.007545,.049718,.024056,.998445,.014977,.058806,.029277,.997728,.023193,.063527,.03117,.997224,.024441,.063979,.02985,.997205,.016532,.058952,.020065,.997922,.013911,.05333,.014896,.998369,.013031,.048196,.009012,.998712,.013579,.043205,.004528,.998964,.014961,.038093,821e-6,.999162,.0166,.032748,-.001775,.999324,.017896,.027295,-.003018,.999463,.01822,.021939,-.003853,.999586,.016954,.01687,-.004557,.999704],spine:[.075242,-.032661,.012588,.996551,.069666,-.018624,.005302,.997382,.064079,-.004646,.001564,.997933,.059124,.013981,.009803,.998105,.053854,.031741,.018514,.997873,.048867,.042443,.019811,.997706,.048541,.052222,.014739,.997346,.052979,.059216,.002322,.996836,.047324,.060693,-.005543,.997019,.042621,.056838,-.0112,.99741,.042968,.053011,-.016725,.997529,.046102,.043696,-.02014,.997777,.051522,.022682,-.018797,.998237,.05732,-.003174,-.016802,.998209,.060674,-.025844,-.017075,.997677,.060433,-.045647,-.018533,.996956,.059353,-.065076,-.018309,.995945,.060069,-.083609,-.016059,.994557,.060199,-.099172,-.012611,.993168,.057731,-.115128,-.016205,.991539,.052124,-.127463,-.019042,.99029,.046297,-.131299,-.016564,.990123,.04795,-.130081,-.011728,.990274,.05598,-.125699,.001441,.990487,.05411,-.12581,.009414,.990533,.051747,-.127935,.016804,.990289,.050501,-.12157,.017591,.991141,.055309,-.102794,.01504,.99305,.061763,-.079889,.013385,.994798,.06549,-.059417,.012803,.996,.069186,-.043512,.012918,.996571,.075241,-.032665,.012588,.996551],chest:[.021317,-.020973,.011259,.999489,.019239,-.015811,.006413,.999669,.017422,-.01058,205e-6,.999792,.016739,-.005486,-.008598,.999808,.016853,382e-6,-.015092,.999744,.016692,.007713,-.016255,.999699,.016982,.014928,-.015168,.999629,.017778,.020147,-.014478,.999534,.016163,.022755,-.012455,.999533,.012733,.021668,-.006404,.999664,.010745,.017431,-.005604,.999775,.010787,.0139,-.005813,.999828,.0128,.009353,-.004569,.999864,.015301,951e-6,-.003147,.999878,.016639,-.009202,-.00197,.999817,.017167,-.018247,.001327,.999685,.017616,-.026864,.005285,.99947,.017692,-.035917,.00966,.999151,.017746,-.044298,.015516,.99874,.018953,-.051456,.023762,.998213,.020093,-.058757,.029351,.997638,.019553,-.065384,.029154,.997243,.019521,-.06899,.028046,.997032,.020165,-.069894,.027719,.996965,.018707,-.068412,.02431,.997185,.017837,-.064431,.025432,.997439,.01743,-.061171,.025055,.997661,.018263,-.056374,.023443,.997967,.020396,-.047408,.021273,.998441,.022172,-.036269,.018015,.998934,.022368,-.026824,.014572,.999284,.021318,-.020975,.01126,.999489],neck:[-.004198,.018571,-.002149,.999816,-.00383,.016446,-.003246,.999852,-.004609,.01354,-.002231,.999895,-.005457,.009693,.0029,.999934,-.005116,.005653,.008354,.999936,-.005045,.002121,.010143,.999934,-.006462,-944e-6,.009187,.999936,-.007153,-.00343,.006721,.999946,-.003972,-.004189,-767e-6,.999983,-.001565,-.002479,-.013728,.999901,-.001603,-387e-6,-.019902,.999801,-618e-6,.002281,-.024371,.9997,-235e-6,.006133,-.027075,.999615,-.001001,.010556,-.02466,.99964,-179e-6,.014882,-.019215,.999705,.002744,.01915,-.015024,.9997,.005444,.02351,-.011428,.999643,.005829,.028077,-.008939,.999549,.004504,.032698,-.009962,.999405,.002868,.037388,-.014827,.999187,.00165,.041676,-.01951,.998939,-304e-6,.044781,-.021203,.998772,-.003088,.046381,-.020024,.998718,-.004756,.046812,-.01635,.998759,-.001868,.045627,-.004661,.998946,-17e-5,.043908,.001376,.999035,599e-6,.040588,.007082,.999151,-767e-6,.035381,.011669,.999305,-.002279,.02954,.011514,.999495,-.002223,.024213,.007401,.999677,-.002286,.020333,.002023,.999789,-.004198,.018571,-.002148,.999816],head:[-.028483,.039054,-.017459,.998678,-.025196,.028525,-.01707,.99913,-.025019,.019653,-.016837,.999352,-.028219,.012607,-.019513,.999332,-.034455,.009695,-.021323,.999132,-.040699,.008934,-.021467,.998901,-.047223,.005093,-.021214,.998646,-.051835,-.003009,-.017073,.998505,-.046532,-.011337,-.007304,.998826,-.034376,-.016294,.005681,.99926,-.026671,-.017709,.017659,.999331,-.028388,-.013432,.021331,.999279,-.035066,154e-6,.013706,.999291,-.037635,.018266,791e-6,.999124,-.032349,.034705,-.0089,.998834,-.023342,.047516,-.013386,.998508,-.015591,.059555,-.016232,.997971,-.012148,.071642,-.019107,.997173,-.01471,.080669,-.020434,.996423,-.022794,.08708,-.019777,.995744,-.031228,.09143,-.019312,.995134,-.035374,.093089,-.019687,.994834,-.039042,.093307,-.020413,.994662,-.045825,.095193,-.025351,.99408,-.047909,.103574,-.037684,.992752,-.042543,.112397,-.046794,.991649,-.036357,.11231,-.044763,.991998,-.036956,.0995,-.037366,.993649,-.039704,.080445,-.02962,.995527,-.03873,.061464,-.02219,.997111,-.034093,.046963,-.017651,.998159,-.028485,.039056,-.017459,.998678],rightThigh:[-.121018,-.062863,.027404,.990279,-.068223,-.06963,.026885,.994874,-.027364,-.083905,.023242,.995827,-.008188,-.099614,.022393,.99474,.012685,-.109724,.021431,.99365,.039386,-.11495,.015969,.992462,.070402,-.118545,.007517,.990421,.113377,-.126117,-.00375,.985508,.159624,-.138668,-.010857,.97733,.154432,-.142438,-.022319,.977427,.099443,-.130428,-.042049,.985561,.019656,-.111299,-.0574,.991933,-.059297,-.093351,-.062656,.991889,-.130076,-.085479,-.064071,.985732,-.192928,-.087345,-.06574,.975104,-.247436,-.087336,-.063087,.962896,-.294397,-.086204,-.061712,.949785,-.334474,-.08587,-.060817,.936512,-.362169,-.079382,-.053878,.927162,-.36364,-.064927,-.047752,.928046,-.340635,-.061916,-.044173,.937114,-.294539,-.069076,-.038503,.952362,-.303046,-.067951,-.03355,.949958,-.320416,-.059571,-.022278,.945139,-.334433,-.06032,-.020434,.940265,-.337982,-.063574,-.017731,.938836,-.329072,-.069881,-.012635,.941631,-.309747,-.071868,-.005713,.948082,-.278205,-.068646,.00263,.958062,-.235115,-.062394,.012487,.969883,-.1821,-.05957,.021427,.98124,-.121037,-.062862,.027402,.990277],rightShin:[.18229,.029324,-.030027,.982349,.127996,.041969,-.034122,.990299,.092739,.059231,-.030336,.993464,.104007,.055816,-.022191,.992761,.121189,.031766,-.019468,.99193,.130952,.015811,-.021845,.991022,.13015,.008204,-.029238,.991029,.123558,.013617,-.04255,.991331,.103295,.028257,-.055899,.992677,.165282,.058149,-.059625,.982724,.284441,.086169,-.037578,.954073,.425357,.044721,-.040287,.903022,.524371,-.01007,-.059322,.849361,.572424,-.027606,-.056661,.817532,.587888,-.012192,-.028868,.808335,.582056,885e-6,-.005362,.813131,.554709,-.001434,.00289,.832038,.506002,-.01056,.002422,.862464,.427354,-.016443,-.007501,.903904,.30749,-.024597,-.03183,.950701,.18033,-.027214,-.045965,.982155,.037511,-.015249,-.043013,.998254,.063226,-.00527,-.037319,.997287,.136227,-.010298,-.033414,.99006,.217019,.002564,-.013163,.976075,.274812,.006129,.006051,.96146,.315401,.009154,.017701,.948749,.330523,.013119,.02243,.94344,.321133,.015743,.01671,.946756,.292251,.016878,144e-6,.956193,.244811,.02067,-.017556,.969191,.182309,.029322,-.030023,.982345],rightFoot:[-.08715,129e-6,.00222,.996193,-.096377,-11e-6,.005717,.995328,-.107487,481e-6,-.001803,.994205,-.131714,.026208,-.00452,.990931,.158364,-.070914,401e-6,-.984831,.191288,-.10033,-.008843,-.976353,.205845,-.116576,-.023034,-.971343,.195076,-.113512,-.037795,-.973464,.140519,-.093672,-.056331,-.984026,.058618,-.044456,-.072599,-.994644,-.093326,.003965,-.101685,-.990421,-.165068,.00485,-.112152,-.979873,-.142692,.003563,-.086439,-.985979,-.101851,.002449,-.066609,-.992564,-.069616,.002389,-.064016,-.995515,-.021454,.00232,-.059258,-.998009,.033224,.002765,-.064119,-.997385,.076982,.003176,-.067403,-.994746,-.076082,-.003152,.061692,.995186,-.060377,-.002889,.061358,.996284,-.067285,-.002787,.06259,.995765,-.032753,-.003114,.071662,.996886,-.01105,-95e-5,.037956,.999218,.035167,-125e-6,.009014,.999341,.048137,779e-6,-.001591,.998839,.034537,199e-6,-.016064,.999274,-.00637,-469e-6,-.028173,.999583,-.044422,-962e-6,-.034359,.998421,-.069634,-978e-6,-.031397,.997078,-.085842,-545e-6,-.019964,.996109,-.091366,-125e-6,-.007276,.995791,-.087151,129e-6,.002217,.996193],rightUpperArm:[-.099256,.26188,-.198098,.939321,-.114249,.27719,-.21463,.929541,-.127076,.289771,-.23802,.918276,-.142153,.29906,-.265629,.905427,-.159473,.312623,-.2935,.889209,-.174292,.326147,-.31836,.872867,-.18331,.327047,-.332987,.865192,-.178762,.318336,-.332066,.869735,-.16005,.312885,-.316626,.881042,-.133476,.310618,-.291866,.894715,-.102419,.303604,-.262876,.910072,-.076791,.298769,-.236411,.921385,-.065199,.301468,-.217527,.926039,-.059717,.292884,-.200792,.932918,-.04651,.268275,-.182546,.944745,-.024401,.245636,-.167067,.954545,199e-6,.228562,-.156764,.960825,.027048,.216245,-.150606,.964274,.052362,.203878,-.145703,.966676,.072853,.190514,-.141492,.968699,.089728,.175786,-.137901,.970583,.10111,.160322,-.134184,.97266,.104188,.150306,-.131382,.974316,.098492,.154025,-.133773,.974002,.084927,.172629,-.143029,.970839,.064695,.197997,-.155912,.965558,.03905,.215275,-.165635,.961612,.008534,.214383,-.169936,.961815,-.024162,.210503,-.173574,.961757,-.054526,.219885,-.179003,.957411,-.079892,.239431,-.186798,.949419,-.099251,.261873,-.198095,.939324],rightForearm:[-.201067,0,0,.979577,-.224942,0,0,.974372,-.261474,0,0,.96521,-.285763,0,0,.9583,-.296143,0,0,.955144,-.297952,0,0,.954581,-.288089,0,0,.957604,-.27247,0,0,.962164,-.250577,0,0,.968097,-.224472,0,0,.974481,-.204866,0,0,.97879,-.187403,0,0,.982283,-.159024,0,0,.987275,-.127257,0,0,.99187,-.105384,0,0,.994432,-.091792,0,0,.995778,-.082612,0,0,.996582,-.083322,0,0,.996523,-.089315,0,0,.996003,-.094264,0,0,.995547,-.096321,0,0,.99535,-.095024,0,0,.995475,-.090821,0,0,.995867,-.083102,0,0,.996541,-.078219,0,0,.996936,-.082528,0,0,.996589,-.095343,0,0,.995444,-.113091,0,0,.993585,-.132321,0,0,.991207,-.151708,0,0,.988425,-.174348,0,0,.984684,-.201059,0,0,.979579],rightHand:[-.008836,-.011519,.051388,.998573,.015513,-.01076,.070614,.997325,.041055,-.004293,.090337,.995055,.041184,.00198,.104153,.993706,.027399,.001467,.098721,.994737,.018788,815e-6,.084837,.996217,.003353,.005808,.065419,.997835,-.016851,.013174,.041947,.998891,-.042425,.019243,.022775,.998655,-.073896,.02765,.01074,.996825,-.095212,.039015,.002869,.994688,-.107397,.0501,.001088,.992952,-.117864,.062726,.005081,.991034,-.119276,.080018,.009671,.989584,-.109923,.089393,.017274,.989761,-.100682,.078815,.035721,.991148,-.095731,.063536,.065634,.991207,-.085543,.057799,.095706,.990041,-.064678,.057868,.117649,.989256,-.0397,.054639,.135378,.988489,-.017035,.049131,.151141,.987144,.007964,.045187,.162819,.985588,.036852,.044884,.175582,.98275,.061901,.045595,.188098,.979137,.083946,.050133,.197198,.975476,.100069,.060587,.205022,.971742,.101945,.060542,.195651,.97348,.093362,.038169,.165829,.980983,.075033,-.003389,.127245,.989023,.048822,-.035976,.093711,.993751,.019794,-.03294,.070438,.996776,-.008827,-.011525,.051394,.998573],leftThigh:[-.254865,.086134,.025784,.962788,-.266839,.084713,.01611,.959876,-.256545,.078138,.00632,.963348,-.277401,.065718,.011312,.958437,-.313459,.049009,.019642,.948133,-.350858,.039635,.024383,.935272,-.355727,.049156,.024734,.932968,-.332612,.053948,.014714,.941405,-.309784,.049422,.002216,.949519,-.31196,.048678,-.002013,.948845,-.334175,.051054,-.001408,.941126,-.328234,.052319,-.005833,.943128,-.30592,.05305,-.013717,.950479,-.268141,.051456,-.023127,.961727,-.22121,.048391,-.032759,.973474,-.169642,.051434,-.039829,.983356,-.113502,.058837,-.045877,.990732,-.059767,.063583,-.049178,.994971,-.012638,.0711,-.043671,.996433,.034544,.086277,-.037832,.994953,.070684,.098599,-.031108,.992126,.11877,.105861,-.026548,.986905,.157783,.116476,-.019427,.980388,.184649,.131884,-.003429,.973909,.174892,.148606,.01324,.973218,.116845,.156871,.03444,.980078,.03539,.14038,.046219,.988385,-.049471,.112914,.044045,.991394,-.125185,.096949,.039547,.986593,-.186191,.094511,.036339,.977282,-.230409,.09322,.031123,.968118,-.254858,.086136,.025785,.962789],leftShin:[.470763,-.033264,-.023117,.881329,.360964,-.012662,-.023749,.932191,.200725,.011415,-.019807,.979381,.103737,.028031,-.006903,.994186,.062772,.032557,.022202,.99725,.070867,.027977,.038404,.996353,.076596,.015678,.029248,.99651,.080434,-.012396,.016282,.99655,.089311,-.031959,.010909,.995431,.149753,-.032052,17e-6,.988204,.267766,-.028105,-.017219,.96292,.325293,-.027207,-.026558,.944849,.350052,-.030521,-.02757,.935827,.345545,-.035513,-.021155,.937491,.322638,-.041696,-.009582,.945555,.291623,-.054282,.002139,.95499,.249178,-.071659,.016094,.965669,.204792,-.086519,.029335,.974533,.164399,-.077116,.037203,.982671,.11982,-.058398,.039361,.990295,.095033,-.031392,.042789,.994059,.040995,-.013625,.049342,.997847,.022465,-.011932,.062422,.997726,.044235,-.027821,.079622,.995454,.122553,-.06938,.081117,.986705,.247333,-.10716,.056611,.961321,.393353,-.111729,.037051,.911821,.505722,-.07838,.033281,.858484,.565119,-.05309,.024229,.822943,.574217,-.048799,.002036,.817245,.542375,-.045712,-.016715,.838725,.470785,-.033267,-.023115,.881317],leftFoot:[-.021303,-697e-6,.015407,-.999654,-.01382,-.00164,.030494,-.999438,.030613,.002232,-.039998,.998728,.025112,.002914,-.055234,.998153,-.019193,.002804,-.061757,.997903,-.084947,.004329,-.049671,.995137,-.073668,.002485,-.048114,.996118,.014889,.001692,-.03134,.999396,.112269,655e-6,.003754,.993671,.151762,815e-6,.015162,.9883,.061054,746e-6,.031492,.997637,-134e-6,153e-6,.041482,.999139,-.045425,-388e-6,.045906,.997912,.07642,575e-6,-.044132,-.996098,.09776,422e-6,-.037523,-.994502,.115504,165e-6,-.0303,-.992845,.127833,-41e-6,-.022005,-.991552,.138473,653e-6,-.013623,-.990272,.15085,.027992,-.005055,-.988147,.156352,.073252,.003119,-.984976,.166443,.122683,.013184,-.9783,.161195,.153385,.028912,-.974502,.16072,.166415,.041334,-.971991,.146696,.154874,.048488,-.975778,.103779,.107092,.032936,-.988269,-.044028,.0642,.00777,-.996935,-.141241,.019019,.038728,-.989035,-.144604,-474e-6,.05107,-.988171,-.095713,118e-6,.03416,-.994823,-.068707,29e-6,.027362,-.997262,-.044225,-192e-6,.018779,-.998845,-.02131,-697e-6,.015408,-.999654],leftUpperArm:[-.021348,-.300985,.1341,.943912,.016795,-.27333,.122246,.953973,.052066,-.244302,.109705,.962066,.083084,-.217461,.096704,.967707,.110634,-.18992,.08619,.971731,.126958,-.165373,.079004,.974829,.126462,-.150922,.077159,.977383,.120226,-.152851,.081925,.977482,.114538,-.164478,.09097,.975476,.106038,-.176338,.102255,.973244,.091655,-.194735,.116998,.96953,.067338,-.212657,.132264,.965789,.031702,-.21373,.142139,.965977,-.00768,-.209707,.148079,.966456,-.040952,-.216602,.155547,.962918,-.06703,-.231151,.16539,.956411,-.090745,-.250542,.17823,.947221,-.109823,-.272212,.195703,.935703,-.124865,-.291248,.217524,.923183,-.140887,-.306702,.242719,.90949,-.154638,-.3212,.270373,.894324,-.164997,-.333652,.297282,.879247,-.171434,-.338711,.315187,.869795,-.169011,-.330741,.314327,.873639,-.153592,-.312574,.294109,.89006,-.129083,-.292209,.263264,.910299,-.107945,-.28589,.234915,.922729,-.098662,-.298316,.214596,.924782,-.093786,-.315152,.195555,.923927,-.08064,-.323342,.174456,.926559,-.056234,-.317257,.153232,.934187,-.021359,-.30099,.134106,.943909],leftForearm:[-.096379,0,0,.995345,-.096209,0,0,.995361,-.095292,0,0,.995449,-.091073,0,0,.995844,-.084046,0,0,.996462,-.06982,0,0,.99756,-.049276,0,0,.998785,-.036433,0,0,.999336,-.037523,0,0,.999296,-.046304,0,0,.998927,-.060047,0,0,.998196,-.07955,0,0,.996831,-.102233,0,0,.99476,-.126865,0,0,.99192,-.157711,0,0,.987485,-.193961,0,0,.981009,-.236984,0,0,.971514,-.295462,-1e-6,0,.955355,-.355648,0,0,.93462,-.405226,0,0,.914217,-.448318,-1e-6,0,.893874,-.478741,-1e-6,0,.877956,-.489381,-1e-6,0,.87207,-.485638,-1e-6,0,.87416,-.468941,-1e-6,0,.88323,-.436941,-1e-6,0,.89949,-.383461,0,0,.923557,-.306849,0,0,.951758,-.222979,0,0,.974823,-.162757,0,0,.986666,-.119969,0,0,.992778,-.096386,0,0,.995344],leftHand:[.033522,-.025542,-.091387,.994923,.023231,-.023042,-.118765,.992383,.008645,-.022716,-.132473,.990889,-.005727,-.016933,-.135402,.990629,-.013386,-.011017,-.140718,.989898,-.01656,-.0153,-.148973,.988584,-.01145,-.033271,-.154889,.987305,.011231,-.058191,-.143328,.987899,.042644,-.081708,-.130375,.987172,.051214,-.087533,-.135383,.985589,.036804,-.071672,-.134363,.987651,.031535,-.047549,-.126292,.990351,.038879,-.033212,-.122412,.991161,.04507,-.03144,-.113894,.991972,.046645,-.035539,-.099962,.993262,.046639,-.044521,-.092593,.993614,.043071,-.046166,-.098525,.99313,.039778,-.036355,-.091512,.994345,.037584,-.033078,-.062491,.996789,.032371,-.035328,-.024588,.998549,.033796,-.028383,.031585,.998526,.027868,-.014581,.094173,.995059,.006873,-.007034,.132366,.991152,-.005789,-.008234,.140751,.989994,-.009514,-.008557,.149429,.98869,-.012463,-.005127,.164686,.986254,-.012997,.011827,.174501,.9845,-.014042,.032039,.148147,.988347,-.010752,.029278,.077328,.996518,.003206,.009678,.005005,.999936,.02086,-.012402,-.052515,.998325,.033518,-.025538,-.091375,.994925]},positions:[0,.917731,0,0,.926158,0,0,.927924,0,0,.920684,0,0,.907329,0,0,.892556,0,0,.881228,0,0,.873397,0,0,.870353,0,0,.86602,0,0,.860073,0,0,.857839,0,0,.860742,0,0,.870075,0,0,.882134,0,0,.893147,0,0,.902934,0,0,.908627,0,0,.909487,0,0,.907493,0,0,.900614,0,0,.89361,0,0,.882239,0,0,.872848,0,0,.865717,0,0,.85995,0,0,.859991,0,0,.864855,0,0,.875069,0,0,.888957,0,0,.904033,0,0,.917727,0]}];var T0=class extends kn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new pl(t)}),this.register(function(t){return new ml(t)}),this.register(function(t){return new Tl(t)}),this.register(function(t){return new wl(t)}),this.register(function(t){return new El(t)}),this.register(function(t){return new gl(t)}),this.register(function(t){return new _l(t)}),this.register(function(t){return new yl(t)}),this.register(function(t){return new vl(t)}),this.register(function(t){return new fl(t)}),this.register(function(t){return new Ml(t)}),this.register(function(t){return new xl(t)}),this.register(function(t){return new Sl(t)}),this.register(function(t){return new bl(t)}),this.register(function(t){return new ul(t)}),this.register(function(t){return new Al(t)}),this.register(function(t){return new Rl(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=ai.extractUrlBase(e);o=ai.resolveURL(l,this.path)}else o=ai.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ws(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Dd){try{o[nt.KHR_BINARY_GLTF]=new Cl(e)}catch(u){i&&i(u);return}r=JSON.parse(o[nt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Fl(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case nt.KHR_MATERIALS_UNLIT:o[u]=new dl;break;case nt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Il(r,this.dracoLoader);break;case nt.KHR_TEXTURE_TRANSFORM:o[u]=new Pl;break;case nt.KHR_MESH_QUANTIZATION:o[u]=new Ll;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function mx(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var nt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ul=class{constructor(e){this.parser=e,this.name=nt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Fe(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Nt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new es(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Yr(h),l.distance=u;break;case"spot":l=new qr(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Yn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},dl=class{constructor(){this.name=nt.KHR_MATERIALS_UNLIT}getMaterialType(){return nn}extendParams(e,t,n){let i=[];e.color=new Fe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Nt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,gt))}return Promise.all(i)}},fl=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},pl=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Me(a,a)}return Promise.all(r)}},ml=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},xl=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},gl=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Fe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Nt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,gt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},_l=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},yl=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Fe().setRGB(a[0],a[1],a[2],Nt),Promise.all(r)}},vl=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Ml=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Fe().setRGB(a[0],a[1],a[2],Nt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,gt)),Promise.all(r)}},bl=class{constructor(e){this.parser=e,this.name=nt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Sl=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Tl=class{constructor(e){this.parser=e,this.name=nt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},wl=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},El=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Al=class{constructor(e){this.name=nt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},Rl=class{constructor(e){this.name=nt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==vn.TRIANGLES&&l.mode!==vn.TRIANGLE_STRIP&&l.mode!==vn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let p of u){let g=new $e,m=new U,x=new Ze,v=new U(1,1,1),_=new sn(p.geometry,p.material,f);for(let M=0;M<f;M++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,M),c.ROTATION&&x.fromBufferAttribute(c.ROTATION,M),c.SCALE&&v.fromBufferAttribute(c.SCALE,M),_.setMatrixAt(M,g.compose(m,x,v));for(let M in c)if(M==="_COLOR_0"){let A=c[M];_.instanceColor=new Mi(A.array,A.itemSize,A.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&p.geometry.setAttribute(M,c[M]);mt.prototype.copy.call(_,p),this.parser.assignFinalMaterial(_),d.push(_)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Dd="glTF",lo=12,Cd={JSON:1313821514,BIN:5130562},Cl=class{constructor(e){this.name=nt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,lo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Dd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-lo,r=new DataView(e,lo),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Cd.JSON){let l=new Uint8Array(e,lo+o,a);this.content=n.decode(l)}else if(c===Cd.BIN){let l=lo+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Il=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=nt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Ul[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Ul[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=er[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let p in d.attributes){let g=d.attributes[p],m=c[p];m!==void 0&&(g.normalized=m)}u(d)},a,l,Nt,f)})})}},Pl=class{constructor(){this.name=nt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Ll=class{constructor(){this.name=nt.KHR_MESH_QUANTIZATION}},w0=class extends ii{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,p=e*l,g=p-l,m=-2*d+3*f,x=d-f,v=1-m,_=x-f+u;for(let M=0;M!==a;M++){let A=o[g+M+a],S=o[g+M+c]*h,L=o[p+M+a],N=o[p+M]*h;r[M]=v*A+_*S+m*L+x*N}return r}},xx=new Ze,Dl=class extends w0{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return xx.fromArray(r).normalize().toArray(r),r}},vn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},er={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Id={9728:Dt,9729:Ut,9984:Ea,9985:Xs,9986:is,9987:Rn},Pd={33071:fn,33648:Cs,10497:Nn},cl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ul={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ei={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},gx={CUBICSPLINE:void 0,LINEAR:ki,STEP:Vi},ll={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function _x(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new vt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:An})),s.DefaultMaterial}function ds(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Yn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function yx(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function vx(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Mx(s){let e,t=s.extensions&&s.extensions[nt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+hl(t.attributes):e=s.indices+":"+hl(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+hl(s.targets[n]);return e}function hl(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Nl(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function bx(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Sx=new $e,Fl=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new mx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Gr(this.options.manager):this.textureLoader=new Zr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ws(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ds(r,a,i),Yn(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[nt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(ai.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=cl[i.type],a=er[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Tt(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=cl[i.type],l=er[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,g,m;if(d&&d!==u){let x=Math.floor(f/d),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+x+":"+i.count,_=t.cache.get(v);_||(g=new l(a,x*d,i.count*d/h),_=new Fs(g,d/h),t.cache.add(v,_)),m=new Os(_,c,f%d/h,p)}else a===null?g=new l(i.count*c):g=new l(a,f,i.count*c),m=new Tt(g,c,p);if(i.sparse!==void 0){let x=cl.SCALAR,v=er[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,A=new v(o[1],_,i.sparse.count*x),S=new l(o[2],M,i.sparse.count*c);a!==null&&(m=new Tt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let L=0,N=A.length;L<N;L++){let w=A[L];if(m.setX(w,S[L*c]),c>=2&&m.setY(w,S[L*c+1]),c>=3&&m.setZ(w,S[L*c+2]),c>=4&&m.setW(w,S[L*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Id[f.magFilter]||Ut,h.minFilter=Id[f.minFilter]||Rn,h.wrapS=Pd[f.wrapS]||Nn,h.wrapT=Pd[f.wrapT]||Nn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Dt&&h.minFilter!==Ut,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let p=f;t.isImageBitmapLoader===!0&&(p=function(g){let m=new Ct(g);m.needsUpdate=!0,f(m)}),t.load(ai.resolveURL(u,r.path),p,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Yn(u,o),u.userData.mimeType=o.mimeType||bx(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[nt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[nt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[nt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new bi,Kt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Vs,Kt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return vt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[nt.KHR_MATERIALS_UNLIT]){let u=i[nt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Fe(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Nt),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,gt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=zt);let h=r.alphaMode||ll.OPAQUE;if(h===ll.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===ll.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==nn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Me(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==nn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==nn){let u=r.emissiveFactor;a.emissive=new Fe().setRGB(u[0],u[1],u[2],Nt)}return r.emissiveTexture!==void 0&&o!==nn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,gt)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Yn(u,r),t.associations.set(u,{materials:e}),r.extensions&&ds(i,u,r),u})}createUniqueName(e){let t=pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[nt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Ld(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=Mx(l),u=i[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[nt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Ld(new ot,l,t),i[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?_x(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,p=h.length;d<p;d++){let g=h[d],m=o[d],x,v=l[d];if(m.mode===vn.TRIANGLES||m.mode===vn.TRIANGLE_STRIP||m.mode===vn.TRIANGLE_FAN||m.mode===void 0)x=r.isSkinnedMesh===!0?new Xi(g,v):new ke(g,v),x.isSkinnedMesh===!0&&x.normalizeSkinWeights(),m.mode===vn.TRIANGLE_STRIP?x.geometry=jc(x.geometry,no):m.mode===vn.TRIANGLE_FAN&&(x.geometry=jc(x.geometry,Ks));else if(m.mode===vn.LINES)x=new Ar(g,v);else if(m.mode===vn.LINE_STRIP)x=new Yi(g,v);else if(m.mode===vn.LINE_LOOP)x=new Rr(g,v);else if(m.mode===vn.POINTS)x=new Zi(g,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(x.geometry.morphAttributes).length>0&&vx(x,r),x.name=t.createUniqueName(r.name||"mesh_"+e),Yn(x,r),m.extensions&&ds(i,x,m),t.assignFinalMaterial(x),u.push(x)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&ds(i,u[0],r),u[0];let f=new lt;r.extensions&&ds(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Rt(Ue.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Qi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Yn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new $e;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new qi(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],p=i.samplers[d.sampler],g=d.target,m=g.node,x=i.parameters!==void 0?i.parameters[p.input]:p.input,v=i.parameters!==void 0?i.parameters[p.output]:p.output;g.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",x)),c.push(this.getDependency("accessor",v)),l.push(p),h.push(g))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],p=u[2],g=u[3],m=u[4],x=[];for(let _=0,M=f.length;_<M;_++){let A=f[_],S=d[_],L=p[_],N=g[_],w=m[_];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let b=n._createAnimationTracks(A,S,L,N,w);if(b)for(let F=0;F<b.length;F++)x.push(b[F])}let v=new oi(r,void 0,x);return Yn(v,i),v})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Sx)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new ti:l.length>1?h=new lt:l.length===1?h=l[0]:h=new mt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Yn(h,r),r.extensions&&ds(n,h,r),r.matrix!==void 0){let u=new $e;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new lt;n.name&&(r.name=i.createUniqueName(n.name)),Yn(r,n),n.extensions&&ds(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof Kt||f instanceof Ct)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];Ei[r.path]===Ei.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(Ei[r.path]){case Ei.weights:l=Vn;break;case Ei.rotation:l=xn;break;case Ei.translation:case Ei.scale:l=gn;break;default:n.itemSize===1?l=Vn:l=gn;break}let h=i.interpolation!==void 0?gx[i.interpolation]:ki,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let p=new l(c[f]+"."+Ei[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Nl(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof xn?Dl:w0;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Tx(s,e,t){let n=e.attributes,i=new Gt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new U(c[0],c[1],c[2]),new U(l[0],l[1],l[2])),a.normalized){let h=Nl(er[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new U,c=new U;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let g=Nl(er[f.componentType]);c.multiplyScalar(g)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Bt;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Ld(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=Ul[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return st.workingColorSpace!==Nt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),Yn(s,e),Tx(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?yx(s,e.targets,t):s})}function Ud(s){let e=new Map,t=new Map,n=s.clone();return Nd(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Nd(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Nd(s.children[n],e.children[n],t)}var ho=new Map,Fd={mayor:{height:1.72},host:{height:1.83},neighbour:{height:1.63}},wx=new U(0,1,0),Od=new U(0,0,1),Ai=Ue.clamp,Bl=[["pelvis","Hips"],["spine","Spine"],["chest","Spine2"],["neck","Neck"],["head","Head"],...["left","right"].flatMap(s=>{let e=s[0].toUpperCase()+s.slice(1);return[["UpperArm","Arm"],["Forearm","ForeArm"],["Hand","Hand"],["Thigh","UpLeg"],["Shin","Leg"],["Foot","Foot"]].map(([t,n])=>[s+t,e+n])})],Ol=new Map;function zl(s){if(ho.has(s))return Promise.resolve(ho.get(s));if(!Ol.has(s)){let t=new T0().loadAsync("./assets/visitors/"+s+".glb");Ol.set(s,t.then(n=>{if(Bl.some(([,i])=>!n.scene.getObjectByName(i)?.isBone))throw new Error("Esqueleto incompleto");return ho.set(s,n.scene),n.scene}).catch(n=>(console.warn("Modelo de visitante "+s,n),null)))}return Ol.get(s)}function Bd(s,e,t,n){let i=new Ze,r=new U,o=new Ze,a=new Ze,c=new U,l=new U,h=new U,u=new U,f=new U,d=new U,p=new U,g=new Ze,m=new U,x=new Ze,v=new Ze,_=new Wt(0,0,0,"YXZ");s.updateMatrixWorld(!0);let M=Bl.map(([D])=>e[D].getWorldQuaternion(new Ze).invert()),A=s.worldToLocal(e.pelvis.getWorldPosition(new U)),S=null,L=!1,N=0,w=new Map;function b(D,z){let P=Ud(D),G=new Gt().setFromObject(P,!0),V=(Fd[z]?.height??1.79)/(G.max.y-G.min.y);P.scale.setScalar(V),P.position.y=-G.min.y*V,P.updateMatrixWorld(!0);let T=Bl.map(([oe,he],K)=>{let E=P.getObjectByName(he),ae=E.getWorldQuaternion(new Ze);return{bone:E,source:e[oe],rest:ae,correction:M[K].clone().multiply(ae)}}),B=["right","left"].map((oe,he)=>{let[K,E,ae]=["Thigh","Shin","Foot"].map(O=>T.find(H=>H.source===e[oe+O]));return{side:oe,sign:he===0?-1:1,upper:K.bone,lower:E.bone,foot:ae.bone,footRest:ae.rest,sole:ae.bone.getWorldPosition(new U).y,thighLength:E.bone.position.length()*V,shinLength:ae.bone.position.length()*V}}),$=["right","left"].map(oe=>{let[he,K,E]=["UpperArm","Forearm","Hand"].map(ae=>T.find(O=>O.source===e[oe+ae]));return{side:oe,upper:he.bone,lower:K.bone,hand:E.bone,correction:E.correction,upperLength:K.bone.position.length()*V,lowerLength:E.bone.position.length()*V}}),de=T[0].bone,ue=de.position.clone(),fe=[];return P.traverse(oe=>{if(oe.layers.mask=s.layers.mask,!oe.isMesh)return;oe.castShadow=!0,oe.receiveShadow=!0,oe.frustumCulled=!1,oe.material=oe.material.clone(),n!==void 0&&oe.material.name==="Outfit"&&oe.material.color.multiply(new Fe(n)),oe.material.name==="Skin"?(oe.material.roughness=.68,oe.material.normalMap&&oe.material.normalScale.multiplyScalar(.75)):oe.material.name==="Hair"?oe.material.roughness=.88:oe.material.name==="Techwear jacket"&&(oe.material.roughness=.79,oe.material.normalMap&&oe.material.normalScale.multiplyScalar(.82));let{transparent:he,opacity:K,depthWrite:E}=oe.material;fe.push({material:oe.material,transparent:he,opacity:K,depthWrite:E})}),s.add(P),{model:P,pairs:T,hip:de,hipPosition:ue,materials:fe,legs:B,arms:$}}function F(D,z){let P=Fd[D]?D:(D.startsWith("woman")?"woman":"man")+(z?"-winter":""),G=++N;function V(T){G!==N||!T||(S&&(S.model.visible=!1),w.has(P)||w.set(P,b(T,P)),S=w.get(P),S.model.visible=!0,t.visible=!1,Y())}D.endsWith("-original")?(S&&(S.model.visible=!1),S=null,t.visible=!0):ho.has(P)?V(ho.get(P)):(t.visible=!S,zl(P).then(V))}function Y(){for(let{material:D,transparent:z,opacity:P,depthWrite:G}of S?.materials??[])D.transparent=L||z,D.opacity=L?P*.25:P,D.depthWrite=!L&&G}function Q(D){D!==L&&(L=D,Y())}function J(D,z,P,G){D.getWorldQuaternion(i),m.copy(z.position).normalize().applyQuaternion(i),u.copy(G).sub(P).normalize(),x.setFromUnitVectors(m,u).multiply(i),D.quaternion.copy(D.parent.getWorldQuaternion(i).invert().multiply(x)),D.updateWorldMatrix(!1,!0)}function se(D,z){let{side:P,sign:G,upper:V,lower:T,foot:B,footRest:$,sole:de,thighLength:ue,shinLength:fe}=D,oe=e[P+"Foot"];if(c.setFromMatrixPosition(V.matrixWorld),oe.getWorldPosition(l),oe.getWorldQuaternion(v),g.copy(a).multiply(v),z.feetOnGround){if(s.worldToLocal(l),l.x=G*Ai(G*l.x,.087,.198),l.y+=de-.1,s.localToWorld(l),_.setFromQuaternion(g),_.y=Ai(_.y,-.105,.105)+G*.075,_.z=Ai(_.z,-.12,.12),_.x=Ai(_.x,-.54,.66),z.ground){let E=(z.cycle+(G===1?.5:0))%1,ae=Ue.smoothstep(E,.015,.09)*(1-Ue.smoothstep(E,.17,Ue.lerp(.34,.26,z.run))),O=Ue.smoothstep(z.movement,0,.4)*ae+(1-z.movement);m.copy(Od).applyQuaternion(o).multiplyScalar(.13);let H=Math.atan2(z.ground(l.x+m.x,l.z+m.z)-z.ground(l.x-m.x,l.z-m.z),.26);_.x=Ue.lerp(_.x,-Ai(H,-.4,.4),O*.72),g.setFromEuler(_).premultiply(o);let X=-1/0;for(let Z of[-.055,.145])p.set(0,-de,Z).applyQuaternion(g).add(l),X=Math.max(X,z.ground(p.x,p.z)+.008-p.y);l.y+=Ai(X,-.1,.19)*(X>0?1:Math.max(ae,1-z.movement))}v.setFromEuler(_).premultiply(o)}d.copy(l).sub(c);let he=Ai(d.length(),.14,ue+fe-.008);d.normalize(),l.copy(c).addScaledVector(d,he),f.copy(Od).applyQuaternion(o),f.addScaledVector(d,-f.dot(d)),f.lengthSq()<.001&&(f.copy(wx).applyQuaternion(o),f.addScaledVector(d,-f.dot(d))),f.normalize();let K=(ue**2-fe**2+he**2)/(2*he);h.copy(c).addScaledVector(d,K).addScaledVector(f,Math.sqrt(Math.max(0,ue**2-K**2))),J(V,T,c,h),J(T,B,h,l),B.quaternion.copy(B.parent.getWorldQuaternion(i).invert().multiply(v).multiply($)),B.updateWorldMatrix(!1,!0)}function ce(D,z){if(!S)return;for(let G=0;G<4;G++)for(let V of S.arms){let T=z[V.side];if(!T)continue;let B=V.upper.getWorldPosition(new U).sub(D.localToWorld(new U(...T))),$=V.upperLength+V.lowerLength-.025,de=B.length();de>$&&(D.position.add(B.multiplyScalar((de-$)/de).applyQuaternion(a)),D.updateMatrixWorld(!0))}let P=D.getWorldQuaternion(new Ze);for(let{side:G,upper:V,lower:T,hand:B,correction:$,upperLength:de,lowerLength:ue}of S.arms){let fe=z[G];if(!fe)continue;let oe=V.getWorldPosition(c),he=T.getWorldPosition(h),K=D.localToWorld(l.fromArray(fe));d.subVectors(K,oe);let E=Ai(d.length(),.1,de+ue-.005);d.normalize(),f.subVectors(he,oe).addScaledVector(d,-f.dot(d)),f.lengthSq()<.001&&(f.set(G==="right"?-.8:.8,-.4,-.2).applyQuaternion(o),f.addScaledVector(d,-f.dot(d))),f.normalize(),K.copy(oe).addScaledVector(d,E);let ae=(de**2-ue**2+E**2)/(2*E);he.copy(oe).addScaledVector(d,ae).addScaledVector(f,Math.sqrt(Math.max(0,de**2-ae**2))),J(V,T,oe,he),J(T,B,he,K),B.quaternion.copy(B.parent.getWorldQuaternion(i).invert().multiply(P).multiply($)),B.updateWorldMatrix(!1,!0)}S.model.updateWorldMatrix(!1,!0)}function xe(D,z){return Object.fromEntries((S?.arms??[]).filter(P=>z[P.side]).map(P=>[P.side,P.hand.getWorldPosition(new U).distanceTo(D.localToWorld(new U(...z[P.side])))]))}function ie(D){if(!S)return;let{hip:z,hipPosition:P,pairs:G,legs:V}=S;s.getWorldQuaternion(o),a.copy(o).invert(),s.worldToLocal(r.setFromMatrixPosition(e.pelvis.matrixWorld)).sub(A),z.parent.getWorldQuaternion(i).invert().multiply(o),z.position.copy(P).addScaledVector(r.applyQuaternion(i),1/S.model.scale.x);for(let{bone:T,source:B,correction:$}of G)T.parent.getWorldQuaternion(i).invert(),B.getWorldQuaternion(T.quaternion).premultiply(i).multiply($),T.updateMatrix(),T.updateWorldMatrix(!1,!1);for(let T of V)se(T,D);S.model.updateWorldMatrix(!1,!0)}function k(){N++;for(let{model:D,materials:z}of w.values()){D.removeFromParent();for(let{material:P}of z)P.dispose()}}function C(D,z){if(!S)return!1;let{foot:P,footRest:G,sole:V}=S.legs[D==="right"?0:1];return P.getWorldQuaternion(i).multiply(x.copy(G).invert()),z.set(0,-V,.05).applyQuaternion(i).add(d.setFromMatrixPosition(P.matrixWorld)),!0}return{appearance:F,fade:Q,update:ie,dispose:k,solePosition:C,gripTool:ce,gripErrors:xe,active:()=>!!S}}var tr=Math.PI*2,zd=s=>Ue.smoothstep(s,3.35,5.25);function Vl(s,e,t){return(s+e*tr/Ue.lerp(2.28,3.2,zd(t)))%tr}function Vd(s={}){let e=new lt,t=[],n={},i={},r=[];function o(O,H,X){let Z=new ti;return Z.name=O,Z.position.set(...X),(H?n[H]:e).add(Z),n[O]=Z,i[O]=new U(...X),t.push(Z),t.length-1}let a=o("pelvis",null,[0,.92,0]),c=o("spine","pelvis",[0,.18,0]),l=o("chest","spine",[0,.22,0]),h=o("neck","chest",[0,.2,0]),u=o("head","neck",[0,.115,0]),f={pelvis:a,spine:c,chest:l,neck:h,head:u};for(let[O,H]of[[-1,"right"],[1,"left"]])f[H+"Thigh"]=o(H+"Thigh","pelvis",[O*.105,-.01,0]),f[H+"Shin"]=o(H+"Shin",H+"Thigh",[0,-.415,0]),f[H+"Foot"]=o(H+"Foot",H+"Shin",[0,-.405,0]),f[H+"UpperArm"]=o(H+"UpperArm","chest",[O*.245,.11,0]),f[H+"Forearm"]=o(H+"Forearm",H+"UpperArm",[0,-.31,0]),f[H+"Hand"]=o(H+"Hand",H+"Forearm",[0,-.3,0]);for(let O of["right","left"])n[O+"UpperArm"].rotation.z=O==="right"?-Math.PI/2:Math.PI/2;let d=Object.fromEntries(t.map((O,H)=>[O.name,H])),p=new vt({vertexColors:!0,roughness:.91}),g=s.look||"man",m=!1,x=al(d,g,m),v=new Xi(x,p);v.name="human-body",v.castShadow=v.receiveShadow=!0,e.add(v),e.updateMatrixWorld(!0);let _=new qi(t);v.bind(_),v.frustumCulled=!1;let M=s.realistic?Bd(e,n,v,s.outfitTint):null;M?.appearance(g,m);let A=new Map([[g+":false",x]]);function S(O=g,H=m){if(g===O&&m===H)return;g=O,m=H;let X=g+":"+m;A.has(X)||A.set(X,al(d,g,m)),v.geometry=x=A.get(X),M?.appearance(g,m)}function L(O){p.transparent=O,p.opacity=O?.25:1,M?.fade(O)}function N(O,H){return M?.solePosition(O,H)||H.set(0,-.099,.05).applyMatrix4(n[O+"Foot"].matrixWorld),H}function w(){M?.dispose();for(let O of A.values())O.dispose();_.dispose(),p.dispose()}let b=t.map(O=>({p:O.position.clone(),q:O.quaternion.clone()})),F=new lt,Y={};for(let O of t){let H=new ti;H.name=O.name,H.position.copy(O.position),H.quaternion.copy(O.quaternion),Y[O.name]=H,(Y[O.parent.name]||F).add(H)}let Q=new Kr(F),J={};for(let O of Rd){let H=Object.entries(O.rotations).map(([Z,le])=>new xn(Z+".quaternion",O.times,le));H.push(new gn("pelvis.position",O.times,O.positions));let X=Q.clipAction(new oi(O.name,O.duration,H));X.play(),J[O.name]=X}let se=0,ce=0,xe={idle:1,walk:0,run:0},ie=null,k=1;J.walk.paused=J.run.paused=!0;let C={right:{anchor:new U,planted:!1},left:{anchor:new U,planted:!1}},D=[[-.07,-.099,-.075],[.07,-.099,-.075],[-.07,-.099,.18],[.07,-.099,.18]];function z(){C.right.planted=C.left.planted=!1}function P(O,H,X=e.rotation.y){z(),ie={kind:H,time:0,duration:H==="mount"?.46:.38,offset:O.clone().sub(e.position),yawOffset:Ue.euclideanModulo(X-e.rotation.y+Math.PI,Math.PI*2)-Math.PI,pose:t.map(Z=>({p:Z.position.clone(),q:Z.quaternion.clone()}))},k=0}function G(){ie=null,k=1,se=0,ce=0,z()}function V(){if(!s.ground)return;e.updateMatrixWorld(!0);let O=0,H=new U;for(let X of["right","left"]){let Z=n[X+"Foot"].matrixWorld,le=1/0;for(let ge of D)H.fromArray(ge).applyMatrix4(Z),le=Math.min(le,H.y);O=Math.max(O,s.ground(Z.elements[12],Z.elements[14])+.008-le)}n.pelvis.position.y+=Ue.clamp(O,0,.22)}let T=new lt;T.name="tool-socket",e.add(T);let B=new U(0,-1,0),$=new U,de=new Ze,ue=0,fe={};function oe(O,H,X){let Z=n[O+"UpperArm"],le=n[O+"Forearm"],ge=n[O+"Hand"],R=Z.getWorldPosition(new U),y=H.clone(),W=y.clone().sub(R),re=Ue.clamp(W.length(),.095,.603);W.normalize(),y.copy(R).addScaledVector(W,re);let te=new U(O==="right"?-.8:.8,-.5,-.25).applyQuaternion(e.getWorldQuaternion(new Ze)),j=te.addScaledVector(W,-te.dot(W)).normalize(),Te=(.31*.31-.3*.3+re*re)/(2*re),ve=Math.sqrt(Math.max(0,.31*.31-Te*Te)),Pe=R.clone().addScaledVector(W,Te).addScaledVector(j,ve),Re=new Ze().setFromUnitVectors(B,Pe.clone().sub(R).normalize());Z.quaternion.copy(Z.parent.getWorldQuaternion(new Ze).invert().multiply(Re)),Z.updateWorldMatrix(!1,!0);let _e=new Ze().setFromUnitVectors(B,y.sub(Pe).normalize());le.quaternion.copy(Re.clone().invert().multiply(_e)),le.updateWorldMatrix(!1,!0),ge.quaternion.copy(_e.invert().multiply(X))}function he(O,H){let X=n[O+"Thigh"],Z=n[O+"Shin"],le=n[O+"Foot"],ge=X.getWorldPosition(new U),R=e.localToWorld(new U(...H)),y=R.clone().sub(ge),W=Ue.clamp(y.length(),.12,.815);y.normalize(),R.copy(ge).addScaledVector(y,W);let re=new U(0,0,1).applyQuaternion(e.getWorldQuaternion(new Ze)),te=re.addScaledVector(y,-re.dot(y)).normalize(),j=(.415*.415-.405*.405+W*W)/(2*W),Te=Math.sqrt(Math.max(0,.415*.415-j*j)),ve=ge.clone().addScaledVector(y,j).addScaledVector(te,Te),Pe=new Ze().setFromUnitVectors(B,ve.clone().sub(ge).normalize());X.quaternion.copy(X.parent.getWorldQuaternion(new Ze).invert().multiply(Pe)),X.updateWorldMatrix(!1,!0);let Re=new Ze().setFromUnitVectors(B,R.sub(ve).normalize());Z.quaternion.copy(Pe.clone().invert().multiply(Re)),Z.updateWorldMatrix(!1,!0),le.quaternion.copy(Re.invert().multiply(e.getWorldQuaternion(new Ze)))}function K(O,H,X){if(!s.ground)return;e.updateMatrixWorld(!0);let Z=e.getWorldQuaternion(new Ze),le=new U(0,0,.12).applyQuaternion(Z);for(let ge of["right","left"]){let R=n[ge+"Foot"],y=R.getWorldPosition(new U),W=C[ge],re=(O+(ge==="left"?.5:0))%1,te=Ue.smoothstep(re,.015,.11)*(1-Ue.smoothstep(re,.17,Ue.lerp(.34,.24,X)))*H;if(te>.02){W.planted||(W.anchor.copy(y),W.planted=!0);let be=W.anchor.x-y.x,ze=W.anchor.z-y.z,He=te*Math.min(1,.17/(Math.hypot(be,ze)||1));y.x+=be*He,y.z+=ze*He}else W.planted=!1;let j=y.y-s.ground(y.x,y.z)-.1,Te=Math.max(te*.83,(1-Ue.smoothstep(j,0,.16))*(1-H*.65));if(Te<.005)continue;let ve=[n[ge+"Thigh"],n[ge+"Shin"],R],Pe=ve.map(be=>be.quaternion.clone());y.y+=Ue.clamp(-j,-.13,.2),he(ge,e.worldToLocal(y.clone()).toArray());let Re=Ue.clamp(Math.atan2(s.ground(y.x+le.x,y.z+le.z)-s.ground(y.x-le.x,y.z-le.z),.24),-.44,.44),_e=Z.clone().multiply(new Ze().setFromAxisAngle(new U(1,0,0),-Re));R.quaternion.copy(R.parent.getWorldQuaternion(new Ze).invert().multiply(_e)),ve.forEach((be,ze)=>be.quaternion.slerp(Pe[ze],1-Te))}e.updateMatrixWorld(!0)}function E(O){let H=Ue.clamp(O.blend,0,1);V(),e.updateMatrixWorld(!0);let X=Object.fromEntries(["right","left"].map(y=>[y,e.worldToLocal(n[y+"Foot"].getWorldPosition(new U))]));n.pelvis.position.y=Ue.lerp(n.pelvis.position.y,O.hip,H),n.pelvis.rotation.x-=H*.045;let Z=new Ze().setFromEuler(new Wt(O.lean||.04,0,0));n.spine.quaternion.slerp(Z,H),n.chest.rotation.x+=Math.sin(ue*1.45)*.006*H,e.updateMatrixWorld(!0);for(let[y,W]of[["right",-1],["left",1]]){let re=new U(W*.112,O.footHeight,O.footForward),te=X[y].lerp(re,H);he(y,te.toArray()),n[y+"Foot"].quaternion.multiply(new Ze().setFromAxisAngle(new U(0,1,0),W*.055*H))}e.updateMatrixWorld(!0);let le=Ue.smoothstep(H,.12,.86),ge=e.getWorldQuaternion(new Ze),R=ge.clone().multiply(new Ze().setFromAxisAngle(new U(1,0,0),-1.38));for(let[y,W]of[["right",-1],["left",1]]){let re=n[y+"Hand"].getWorldPosition(new U),te=new U(W*.145,O.handRest!=="lap"?O.handHeight:O.hip-.025,O.handRest==="counter"?.57:O.handRest==="table"?.48:.26);y==="right"&&O.reach&&te.lerp(new U(O.reach.right,.925,O.reach.forward),O.reach.weight),te.applyMatrix4(e.matrixWorld),re.lerp(te,le);let j=n[y+"Hand"].getWorldQuaternion(new Ze).slerp(R,le);oe(y,re,j)}}function ae(O,H,X,Z={}){let le=Z.mode==="bike",ge=O>0?1-Math.exp(-O*10):1;e.rotation.order="YXZ",e.rotation.x=le&&Z.bikePitch||0,e.rotation.z=le&&Z.bikeLean||0,ue+=O,se=Ue.lerp(se,le||Z.mode==="sit"?0:Math.abs(H),ge);let R=Ue.smoothstep(se,.035,1.25),y=zd(se);xe={idle:1-R,walk:R*(1-y),run:R*y},ce=!le&&Number.isFinite(X)?X:Vl(ce,se*O,se);let W=Ue.euclideanModulo(ce/tr,1);for(let te of["idle","walk","run"])J[te].setEffectiveWeight(xe[te]);J.walk.time=W*J.walk.getClip().duration,J.run.time=W*J.run.getClip().duration,Q.update(O);for(let te of t)te.position.copy(Y[te.name].position),te.quaternion.copy(Y[te.name].quaternion).normalize();if(xe.idle>0){let te=xe.idle*.93;for(let j of t){let Te=new Ze;j.name.endsWith("UpperArm")&&Te.setFromAxisAngle(new U(0,0,1),j.name.startsWith("right")?-.075:.075),j.quaternion.slerp(Te,te)}n.pelvis.position.y=Ue.lerp(n.pelvis.position.y,.925,te),n.chest.rotation.x+=Math.sin(ue*1.8)*.008*xe.idle}if(n.pelvis.position.x+=Math.sin(tr*W)*.02*R,s.ground&&Z.mode!=="sit"&&!le&&Z.grounded!==!1){let j=Math.sin(e.rotation.y)*.28,Te=Math.cos(e.rotation.y)*.28,ve=Math.atan2(s.ground(e.position.x+j,e.position.z+Te)-s.ground(e.position.x-j,e.position.z-Te),2*.28);n.spine.rotation.x+=Ue.clamp(ve,-.4,.42)*R*.32,n.head.rotation.x-=Ue.clamp(ve,-.4,.42)*R*.18}if(n.head.rotation.x-=n.chest.rotation.x*.26*R,Z.mode==="walk"&&!Z.grips&&!Z.greeting){let te=g.startsWith("woman")?.034:.064;n.leftUpperArm.rotation.z+=te*xe.idle,n.rightUpperArm.rotation.z-=te*xe.idle;for(let j of["right","left"])n[j+"Forearm"].rotation.x-=.11*xe.idle}n.spine.rotation.x+=(Z.mode==="hunt"?-.04:0)+(Z.bodyLean||0),n.spine.rotation.z+=Z.bodyRoll||0,n.head.rotation.x+=(Z.aimPitch||0)*.55,n.head.rotation.y+=Z.headYaw||0,le&&(n.pelvis.position.set(0,1.13,-.14),n.pelvis.rotation.set(.25,0,0),n.spine.rotation.set(.72,0,0),n.chest.rotation.set(0,0,0),n.neck.rotation.set(0,0,0),n.head.rotation.set(-.75,0,0)),e.updateMatrixWorld(!0);let re=!le&&Z.mode!=="sit"&&Z.grounded!==!1&&!ie;if(le){for(let[te,j]of[["right",-1],["left",1]])he(te,[j*.15,.515-j*.17*Math.sin(Z.pedalPhase||0),-.04+j*.17*Math.cos(Z.pedalPhase||0)]);e.updateMatrixWorld(!0)}else if(Z.mode==="sit"&&Z.seat)E(Z.seat);else if(Z.mode==="sit"){n.pelvis.position.set(0,.63,0),n.spine.rotation.set(0,0,0),e.updateMatrixWorld(!0);for(let[te,j]of[["right",-1],["left",1]])he(te,[j*.105,.1,.48])}else re&&!M?.active()&&(R<.1&&V(),K(W,R,y));if((le||Z.mode==="sit"||Z.grounded===!1)&&z(),Z.greeting&&(n.rightUpperArm.rotation.set(-2.45,0,-.15),n.rightForearm.rotation.set(-.42,0,0),n.rightHand.rotation.z=Math.sin(ue*11)*.35),Z.grips&&!le){let te=Math.sin(tr*W)*R,j=Math.cos(tr*W*2)*R;T.position.fromArray(Z.toolPosition).add(new U(te*.025,j*.026+Math.sin(ue*2.15)*.006,j*.021)),T.rotation.set(Z.toolRotation[0]+j*.065,Z.toolRotation[1]+te*.055,Z.toolRotation[2]+te*.04),T.updateMatrixWorld(!0);let Te=e.getWorldQuaternion(new Ze).invert();for(let ve=0;ve<4;ve++)for(let Pe of["right","left"])if(Z.grips[Pe]){let Re=n[Pe+"UpperArm"].getWorldPosition(new U),_e=T.localToWorld(new U(...Z.grips[Pe])),be=Re.sub(_e),ze=be.length();ze>.592&&(T.position.add(be.multiplyScalar((ze-.592)/ze).applyQuaternion(Te)),T.updateMatrixWorld(!0))}}if(Z.grips){let te=(le?e:T).getWorldQuaternion(new Ze);for(let j of["right","left"])Z.grips[j]&&oe(j,(le?e:T).localToWorld(new U(...Z.grips[j])),te)}if(ie){let te=ie;te.time+=O,k=Ue.smoothstep(te.time/te.duration,0,1);for(let Te=0;Te<t.length;Te++){let ve=t[Te].quaternion.clone();t[Te].position.lerpVectors(te.pose[Te].p,t[Te].position,k),t[Te].quaternion.copy(te.pose[Te].q).slerp(ve,k)}let j=Math.sin(Math.PI*k);n.rightThigh.rotation.x-=j*.3,n.rightThigh.rotation.z-=j*.22,e.position.addScaledVector(te.offset,1-k),e.position.y+=j*.05,e.rotation.y+=te.yawOffset*(1-k),te.time>=te.duration&&(ie=null,k=1)}if(e.updateMatrixWorld(!0),fe={},Z.grips)for(let te of["right","left"])Z.grips[te]&&(fe[te]=n[te+"Hand"].getWorldPosition(new U).distanceTo((le?e:T).localToWorld(new U(...Z.grips[te]))));v.updateMatrixWorld(!0),M?.update({feetOnGround:re,ground:s.ground,cycle:W,movement:R,run:y}),Z.grips&&!le&&M?.active()&&(M.gripTool(T,Z.grips),fe=M.gripErrors(T,Z.grips))}return{root:e,mesh:v,material:p,skeleton:_,bones:n,tools:T,update:ae,transition:P,resetTransition:G,setAppearance:S,setFade:L,dispose:w,solePosition:N,look:()=>g,state:()=>({look:g,winter:m,realistic:M?.active()??!1,facing:e.rotation.y,gripErrors:{...fe},toolWorld:T.getWorldPosition(new U).toArray(),height:1.8,vertices:x.attributes.position.count,triangles:x.index.count/3,locomotion:{...xe,speed:se},transition:ie?.kind||null,transitionAlpha:k,animationSource:"Three.js Soldier / Mixamo \xB7 retargeted clips",bones:t.length,skinnedMeshes:1,armTargets:["rightHand","leftHand"],hands:{right:n.rightHand.getWorldPosition(new U).toArray(),left:n.leftHand.getWorldPosition(new U).toArray()}})}}var _t=s=>document.getElementById(s),Ri=_t("scene"),uo=matchMedia("(pointer:coarse)").matches,fo={cariatides:{label:"Cari\xE1tides",at:[-220.5,-152.8],toward:[-215.5,-158.8]},pasaje:{label:"Pasaje D\xEDaz",at:[-173.5,-111.5],toward:[-176,-123.5]},baronesa:{label:"Casa de la Baronesa",at:[-90,-52],toward:[-94,-46.8]},ayuntamiento:{label:"Ayuntamiento",at:[-305,-208],toward:[-307.25,-221.54]},escalinata:{label:"Escalinata del Ayuntamiento",at:[-304.1,-218.99],toward:[-306.96,-221.88]},porticos:{label:"Soportal del Ayuntamiento",at:[-308.1,-223],toward:[-303.21,-228]},cavas:{label:"Cruce de Cavas",at:[-148,-90],toward:[-104,-59]},sol:{label:"Cruce del Sol",at:[-112.5,-65.25],toward:[-86,-48]},glorieta:{label:"Glorieta de Quintiliano",at:[-278,-216.9],toward:[-292,-197]},grande:{label:"Calle Grande",at:[-102,-59],toward:[-31,-12]},plaza:{label:"Plaza",at:[-17,5],toward:[29,-2]},santiago:{label:"Santiago",at:[8,2],toward:[30,-2]},abastos:{label:"Abastos",at:[-30,18],toward:[-39,27]}},Ex=["Calle Grande","Calle Coliceo","Calle Mayor","Calle Santiago","Calle Angel Olivan","Calle Toriles","Calle Casa Santa"];function Ax(s){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),n=t.createRadialGradient(32,32,1,32,32,31);n.addColorStop(0,"rgba(24,22,18,.43)"),n.addColorStop(.52,"rgba(24,22,18,.19)"),n.addColorStop(1,"rgba(24,22,18,0)"),t.fillStyle=n,t.fillRect(0,0,64,64);let i=new rn(e),r=new ke(new cn(1,1.15),new nn({map:i,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return r.rotation.order="XYZ",r.rotation.x=-Math.PI/2,s.add(r),r}async function Rx(){async function s(P,G){let V=await fetch("./data/"+P+".json?v=paseo-2");if(!V.ok)throw new Error(G);return V.json()}let e=_t("visitor");try{e.value=localStorage.getItem("calahorra.visitor")==="woman"?"woman":"man"}catch{}zl(e.value);let[t,n]=await Promise.all([s("calahorra","No se pudo cargar el plano."),s("elevation","No se pudieron cargar las cotas del IGN.")]),i=new f0({canvas:Ri,antialias:!uo,powerPreference:"high-performance"});i.shadowMap.enabled=!uo,i.shadowMap.autoUpdate=!1,i.shadowMap.type=Jr,i.toneMapping=Sa,i.toneMappingExposure=1.13;let r=new Er;r.background=new Fe("#adc9dd"),r.fog=new wr("#b9cdd7",86,176),r.add(new Wr("#e4edf7","#9c8565",1.85));let o=new es("#fff0d9",2.45);o.position.set(-49,68,-31),o.castShadow=!0,Object.assign(o.shadow.camera,{left:-67,right:67,top:61,bottom:-61,near:1,far:170}),o.shadow.mapSize.set(2048,2048),o.shadow.normalBias=.05,o.shadow.bias=-2e-4,r.add(o);let a=Ed(r,t,n);r.add(o.target);let c=new Rt(57,1,.12,230),l=Vd({ground:a.grade,look:e.value,realistic:!0});r.add(l.root),e.onchange=()=>{l.setAppearance(e.value);try{localStorage.setItem("calahorra.visitor",e.value)}catch{}};let h=Ax(r),u=new U,f=new U,d=new U,p=new Set,g=new Me,m=0,x=.25,v=5.1,_=0,M=!1,A=null,S=null,L=0,N=!0,w=null;function b(){let P=Ri.clientWidth,G=Ri.clientHeight;i.setPixelRatio(Math.min(devicePixelRatio,uo?1.15:1.55,Math.sqrt((uo?7e5:23e5)/(P*G)))),i.setSize(P,G,!1),c.aspect=P/G,c.updateProjectionMatrix()}function F(P){u.set(P.at[0],a.grade(...P.at),P.at[1]),m=Math.atan2(P.toward[0]-u.x,P.toward[1]-u.z),l.root.rotation.y=m,l.resetTransition(),_=0,l.root.position.copy(u),x=.25,N=!0}let Y=new URLSearchParams(location.search).get("vista");F(Y==="soportal"?fo.porticos:Y==="glorieta"?fo.glorieta:fo.ayuntamiento),b(),addEventListener("resize",b);function Q(P,G){return P<-326||P>78||G<-254||G>82||!a.walkable(P,G)?!1:[[0,0],[.26,0],[-.26,0],[0,.26],[0,-.26]].every(([V,T])=>!a.blocks(P+V,G+T))}let J={centre:[-134,-98],scale:1.55};function se(P,G,V,T){return[P.width/2+(G-T.centre[0])*T.scale,P.height/2+(V-T.centre[1])*T.scale]}function ce(P,G,V){let T=P.getContext("2d");T.fillStyle="#e7e0d1",T.fillRect(0,0,P.width,P.height);let B=ue=>{ue.forEach(([fe,oe],he)=>{let[K,E]=se(P,fe,oe,G);he?T.lineTo(K,E):T.moveTo(K,E)})};T.beginPath(),B(a.plaza),T.fillStyle="#f9edcf",T.fill(),T.lineCap=T.lineJoin="round";for(let ue of a.roads)T.beginPath(),B(ue.points),T.strokeStyle="#fcf8ee",T.lineWidth=ue.width*G.scale,T.stroke();if(T.beginPath(),B(a.island),T.fillStyle="#a5af85",T.fill(),V)for(let ue of a.routeRoads)T.beginPath(),B(ue.points),T.strokeStyle="#ad7452",T.lineWidth=2.8,T.stroke();for(let ue of t.buildings)for(let fe of ue.polygons){T.beginPath();for(let oe of fe)B(oe),T.closePath();T.fillStyle=ue===w?"#ae6242":ue.ref==="5840028WM8854S"||ue.ref==="5539343WM8853N"?"#9e7d5d":"#bcb09d",T.fill("evenodd"),T.strokeStyle="#948671",T.lineWidth=.6,T.stroke()}if(V){T.font="600 12px system-ui",T.fillStyle="#3d3b31",T.strokeStyle="#faf3e6",T.lineWidth=3;for(let ue of a.roads.filter(fe=>Ex.includes(fe.name))){let fe=[...ue.points].sort((E,ae)=>Math.hypot(...E)-Math.hypot(...ae)),oe=fe.find(E=>Math.hypot(...E)>35&&Math.hypot(...E)<79)||fe[0],[he,K]=se(P,...oe,G);T.strokeText(ue.name,he+3,K-3),T.fillText(ue.name,he+3,K-3)}for(let[ue,fe,oe]of[["Ayuntamiento",-320,-230],["Glorieta de Quintiliano",-307,-186],["Calle M\xE1rtires",-234,-153],["Calle Grande",-105,-44],["El Raso",0,1]]){let[he,K]=se(P,fe,oe,G);T.strokeText(ue,he,K),T.fillText(ue,he,K)}T.fillText("N \u2191",P.width-39,23)}let[$,de]=se(P,u.x,u.z,G);T.save(),T.translate($,de),T.rotate(Math.PI-m),T.fillStyle="#264b40",T.strokeStyle="white",T.lineWidth=1.7,T.beginPath(),T.moveTo(0,-9),T.lineTo(6,7),T.lineTo(0,4),T.lineTo(-6,7),T.closePath(),T.fill(),T.stroke(),T.restore()}let xe=_t("map");function ie(){if(_t("mapDialog").open){_t("mapDialog").close();return}_t("mapDialog").showModal(),ce(xe,J,!0)}xe.addEventListener("click",P=>{let G=xe.getBoundingClientRect(),V=(P.clientX-G.left)/G.width*xe.width,T=(P.clientY-G.top)/G.height*xe.height;w=t.buildings.find(B=>B.polygons.some(([$,...de])=>{let ue=(V-xe.width/2)/J.scale+J.centre[0],fe=(T-xe.height/2)/J.scale+J.centre[1];return Xn(ue,fe,$)&&!de.some(oe=>Xn(ue,fe,oe))})),_t("selection").textContent=w?w.ref.startsWith("osm:")?"Huella OpenStreetMap \xB7 "+w.ref.slice(4):"Referencia catastral \xB7 "+w.ref+(w.floorSource?" \xB7 "+w.floors+" plantas seg\xFAn Catastro":""):"Pulsa sobre una huella para ver su referencia catastral.",ce(xe,J,!0)});for(let P of Object.values(fo)){let G=document.createElement("button");G.textContent=P.label,G.onclick=()=>{_t("mapDialog").close(),F(P)},_t("visits").append(G)}for(let P of document.querySelectorAll("[data-view]"))P.onclick=()=>{_t("photosDialog").close(),F(fo[P.dataset.view])};_t("mapButton").onclick=_t("miniButton").onclick=ie,_t("photosButton").onclick=()=>_t("photosDialog").showModal(),_t("start").disabled=!1,_t("start").textContent="Empezar el paseo \u2192",_t("start").onclick=()=>{M=!0,_t("welcome").close()},addEventListener("keydown",P=>{if(P.code==="KeyM"&&!P.repeat&&!_t("photosDialog").open){P.preventDefault(),ie();return}["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(P.code)&&P.preventDefault(),p.add(P.code)}),addEventListener("keyup",P=>p.delete(P.code)),addEventListener("blur",()=>{p.clear(),g.set(0,0)}),Ri.addEventListener("pointerdown",P=>{A={id:P.pointerId,x:P.clientX,y:P.clientY},Ri.setPointerCapture(P.pointerId)}),Ri.addEventListener("pointermove",P=>{A?.id===P.pointerId&&(m-=(P.clientX-A.x)*.0046,x=Ue.clamp(x+(P.clientY-A.y)*.0035,.02,.71),A.x=P.clientX,A.y=P.clientY)}),Ri.addEventListener("lostpointercapture",()=>{A=null}),Ri.addEventListener("wheel",P=>{v=Ue.clamp(v+P.deltaY*.004,2.7,8.7)},{passive:!0});let k=_t("joystick"),C=P=>{let G=k.getBoundingClientRect();g.set((P.clientX-G.left-G.width/2)/33,(P.clientY-G.top-G.height/2)/33).clampLength(0,1),k.firstElementChild.style.transform="translate("+g.x*33+"px,"+g.y*33+"px)"};k.onpointerdown=P=>{S=P.pointerId,k.setPointerCapture(S),C(P)},k.onpointermove=P=>{S===P.pointerId&&C(P)},k.onlostpointercapture=()=>{S=null,g.set(0,0),k.firstElementChild.style.transform=""};let D=new Me(1/0,1/0),z=performance.now();i.setAnimationLoop(P=>{let G=Ue.clamp((P-z)/1e3,0,.045);if(z=P,document.hidden)return;let V=0;if(M&&!_t("mapDialog").open&&!_t("photosDialog").open){let oe=Number(p.has("KeyW")||p.has("ArrowUp"))-Number(p.has("KeyS")||p.has("ArrowDown"))-g.y,he=Number(p.has("KeyD")||p.has("ArrowRight"))-Number(p.has("KeyA")||p.has("ArrowLeft"))+g.x,K=Math.hypot(oe,he);if(K>.06){let E=(p.has("ShiftLeft")||p.has("ShiftRight")?5.55:2.35)*G/Math.max(1,K),ae=(Math.sin(m)*oe-Math.cos(m)*he)*E,O=(Math.cos(m)*oe+Math.sin(m)*he)*E,H=u.x,X=u.z;Q(H+ae,X)&&(u.x+=ae),Q(u.x,X+O)&&(u.z+=O);let Z=Math.hypot(u.x-H,u.z-X);if(V=Z/Math.max(G,.001),Z>.001){let le=Math.atan2(u.x-H,u.z-X),ge=le-l.root.rotation.y;l.root.rotation.y+=Math.atan2(Math.sin(ge),Math.cos(ge))*(1-Math.exp(-14*G)),_=Vl(_,Z,V)}}}u.y=a.grade(u.x,u.z),l.root.position.copy(u),l.update(G,V,_,{mode:"walk",grounded:!0}),h.position.set(u.x,u.y+.041,u.z),h.rotation.z=-l.root.rotation.y;let T=(a.grade(u.x+.14,u.z)-a.grade(u.x-.14,u.z))/.28,B=(a.grade(u.x,u.z+.14)-a.grade(u.x,u.z-.14))/.28;h.rotation.x=-Math.PI/2+Math.atan(B),h.rotation.y=Math.atan(T),f.set(u.x,u.y+1.62,u.z);let $=v;for(let oe=.55;oe<=v;oe+=.3)if(a.blocks(u.x-Math.sin(m)*oe,u.z-Math.cos(m)*oe)){$=Math.max(.4,oe-.35);break}let de=u.x-Math.sin(m)*$,ue=u.z-Math.cos(m)*$;d.set(de,Math.max(u.y+1.61+x*$,a.grade(de,ue)+1.08),ue),N||a.blocks(c.position.x,c.position.z)||Math.hypot(c.position.x-u.x,c.position.z-u.z)>$+.65?(c.position.copy(d),N=!1):(c.position.lerp(d,1-Math.exp(-14*G)),a.blocks(c.position.x,c.position.z)&&c.position.copy(d));let fe=4.5;f.x+=Math.sin(m)*fe,f.z+=Math.cos(m)*fe,f.y+=Math.min(.9,Math.max(-.9,a.grade(f.x,f.z)-u.y))+x*.82,c.lookAt(f),P-L>180&&(L=P,_t("place").textContent=a.streetAt(u.x,u.z)+" \xB7 "+Math.round(u.y+a.metresAboveSeaLevel)+" m",ce(_t("mini"),{centre:[u.x,u.z],scale:2.55},!1)),!uo&&Math.hypot(D.x-u.x,D.y-u.z)>25&&(D.set(u.x,u.z),o.target.position.copy(u),o.position.set(u.x-49,u.y+68,u.z-31),i.shadowMap.needsUpdate=!0),a.animate(P/1e3,u),i.render(r,c)})}Rx().catch(s=>{_t("loadError").textContent=s.message,_t("start").textContent="Paseo no disponible"});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
