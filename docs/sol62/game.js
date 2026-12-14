var Dh=0,pc=1,Uh=2;var Kr=1,Nh=2,Vn=3,bn=0,Xt=1,Jt=2,kn=0,Fi=1,mc=2,xc=3,gc=4,Fh=5,mi=100,Oh=101,Bh=102,zh=103,Vh=104,kh=200,Hh=201,Gh=202,Wh=203,Ho=204,Go=205,Xh=206,qh=207,Yh=208,Zh=209,Kh=210,Jh=211,$h=212,Qh=213,jh=214,ma=0,xa=1,ga=2,Oi=3,_a=4,ya=5,va=6,Ma=7,_c=0,eu=1,tu=2,ri=0,nu=1,iu=2,su=3,ba=4,ru=5,ou=6,au=7,ic="attached",cu="detached",yc=300,ts=301,ns=302,Sa=303,Ta=304,Jr=306,Un=1e3,cn=1001,Cs=1002,Dt=1003,wa=1004;var is=1005;var Ut=1006,Ws=1007;var An=1008;var Rn=1009,vc=1010,Mc=1011,Xs=1012,Ea=1013,vi=1014,fn=1015,ss=1016,Aa=1017,Ra=1018,qs=1020,bc=35902,Sc=35899,Tc=1021,wc=1022,rn=1023,Is=1026,Ys=1027,Ca=1028,Ia=1029,Pa=1030,La=1031;var Da=1033,$r=33776,Qr=33777,jr=33778,eo=33779,Ua=35840,Na=35841,Fa=35842,Oa=35843,Ba=36196,za=37492,Va=37496,ka=37808,Ha=37809,Ga=37810,Wa=37811,Xa=37812,qa=37813,Ya=37814,Za=37815,Ka=37816,Ja=37817,$a=37818,Qa=37819,ja=37820,e0=37821,t0=36492,n0=36494,i0=36495,s0=36283,r0=36284,o0=36285,a0=36286,lu=2200,hu=2201,uu=2202,Bi=2300,zi=2301,ko=2302,Ui=2400,Ni=2401,mr=2402,c0=2500,du=2501,Ec=0,to=1,Zs=2,fu=3200,pu=3201;var Ac=0,mu=1,oi="",yt="srgb",Nt="srgb-linear",xr="linear",ht="srgb";var Di=7680;var sc=519,xu=512,gu=513,_u=514,Rc=515,yu=516,vu=517,Mu=518,bu=519,Wo=35044,Cc=35048;var Ic="300 es",Mn=2e3,gr=2001;function Pc(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ps(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Su(){let s=Ps("canvas");return s.style.display="block",s}var Yl={},Ls=null;function _r(...s){let e="THREE."+s.shift();Ls?Ls("log",e,...s):console.log(e,...s)}function ke(...s){let e="THREE."+s.shift();Ls?Ls("warn",e,...s):console.warn(e,...s)}function tt(...s){let e="THREE."+s.shift();Ls?Ls("error",e,...s):console.error(e,...s)}function Ds(...s){let e=s.join(" ");e in Yl||(Yl[e]=!0,ke(...s))}function Tu(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Nn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zl=1234567,ur=Math.PI/180,Vi=180/Math.PI;function ln(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ft[s&255]+Ft[s>>8&255]+Ft[s>>16&255]+Ft[s>>24&255]+"-"+Ft[e&255]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[t&63|128]+Ft[t>>8&255]+"-"+Ft[t>>16&255]+Ft[t>>24&255]+Ft[n&255]+Ft[n>>8&255]+Ft[n>>16&255]+Ft[n>>24&255]).toLowerCase()}function je(s,e,t){return Math.max(e,Math.min(t,s))}function Lc(s,e){return(s%e+e)%e}function Wd(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Xd(s,e,t){return s!==e?(t-s)/(e-s):0}function dr(s,e,t){return(1-t)*s+t*e}function qd(s,e,t,n){return dr(s,e,1-Math.exp(-t*n))}function Yd(s,e=1){return e-Math.abs(Lc(s,e*2)-e)}function Zd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Kd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Jd(s,e){return s+Math.floor(Math.random()*(e-s+1))}function $d(s,e){return s+Math.random()*(e-s)}function Qd(s){return s*(.5-Math.random())}function jd(s){s!==void 0&&(Zl=s);let e=Zl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ef(s){return s*ur}function tf(s){return s*Vi}function nf(s){return(s&s-1)===0&&s!==0}function sf(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function rf(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function of(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),x=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*u,c*d,a*l);break;case"YZY":s.set(c*d,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*d,a*h,a*l);break;case"XZX":s.set(a*h,c*x,c*f,a*l);break;case"YXY":s.set(c*f,a*h,c*x,a*l);break;case"ZYZ":s.set(c*x,c*f,a*h,a*l);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function vn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function lt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var ze={DEG2RAD:ur,RAD2DEG:Vi,generateUUID:ln,clamp:je,euclideanModulo:Lc,mapLinear:Wd,inverseLerp:Xd,lerp:dr,damp:qd,pingpong:Yd,smoothstep:Zd,smootherstep:Kd,randInt:Jd,randFloat:$d,randFloatSpread:Qd,seededRandom:jd,degToRad:ef,radToDeg:tf,isPowerOfTwo:nf,ceilPowerOfTwo:sf,floorPowerOfTwo:rf,setQuaternionFromProperEuler:of,normalize:lt,denormalize:vn},Se=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ye=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],x=r[o+2],g=r[o+3];if(a<=0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a>=1){e[t+0]=d,e[t+1]=f,e[t+2]=x,e[t+3]=g;return}if(u!==g||c!==d||l!==f||h!==x){let p=c*d+l*f+h*x+u*g;p<0&&(d=-d,f=-f,x=-x,g=-g,p=-p);let m=1-a;if(p<.9995){let v=Math.acos(p),_=Math.sin(v);m=Math.sin(m*v)/_,a=Math.sin(a*v)/_,c=c*m+d*a,l=l*m+f*a,h=h*m+x*a,u=u*m+g*a}else{c=c*m+d*a,l=l*m+f*a,h=h*m+x*a,u=u*m+g*a;let v=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=v,l*=v,h*=v,u*=v}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],x=r[o+3];return e[t]=a*x+h*u+c*f-l*d,e[t+1]=c*x+h*d+l*u-a*f,e[t+2]=l*x+h*f+a*d-c*u,e[t+3]=h*x-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),d=c(n/2),f=c(i/2),x=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u+d*f*x;break;case"YZX":this._x=d*h*u+l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u-d*f*x;break;case"XZY":this._x=d*h*u-l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u+d*f*x;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return A0.copy(this).projectOnVector(e),this.sub(A0)}reflect(e){return this.sub(A0.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},A0=new C,Kl=new Ye,Qe=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],x=n[8],g=i[0],p=i[3],m=i[6],v=i[1],_=i[4],M=i[7],R=i[2],S=i[5],L=i[8];return r[0]=o*g+a*v+c*R,r[3]=o*p+a*_+c*S,r[6]=o*m+a*M+c*L,r[1]=l*g+h*v+u*R,r[4]=l*p+h*_+u*S,r[7]=l*m+h*M+u*L,r[2]=d*g+f*v+x*R,r[5]=d*p+f*_+x*S,r[8]=d*m+f*M+x*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,x=t*u+n*d+i*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return e[0]=u*g,e[1]=(i*l-h*n)*g,e[2]=(a*n-i*o)*g,e[3]=d*g,e[4]=(h*t-i*c)*g,e[5]=(i*r-a*t)*g,e[6]=f*g,e[7]=(n*c-l*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(R0.makeScale(e,t)),this}rotate(e){return this.premultiply(R0.makeRotation(-e)),this}translate(e,t){return this.premultiply(R0.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},R0=new Qe,Jl=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$l=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function af(){let s={enabled:!0,workingColorSpace:Nt,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ht&&(i.r=Qn(i.r),i.g=Qn(i.g),i.b=Qn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ht&&(i.r=Rs(i.r),i.g=Rs(i.g),i.b=Rs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===oi?xr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Ds("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Ds("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Nt]:{primaries:e,whitePoint:n,transfer:xr,toXYZ:Jl,fromXYZ:$l,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:Jl,fromXYZ:$l,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}}),s}var st=af();function Qn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Rs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ps,Xo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ps===void 0&&(ps=Ps("canvas")),ps.width=e.width,ps.height=e.height;let i=ps.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ps}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ps("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Qn(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Qn(t[n]/255)*255):t[n]=Qn(t[n]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cf=0,Us=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=ln(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(C0(i[o].image)):r.push(C0(i[o]))}else r=C0(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function C0(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Xo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var lf=0,I0=new C,Ct=class s extends Nn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=cn,i=cn,r=Ut,o=An,a=rn,c=Rn,l=s.DEFAULT_ANISOTROPY,h=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=ln(),this.name="",this.source=new Us(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(I0).x}get height(){return this.source.getSize(I0).y}get depth(){return this.source.getSize(I0).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Un:e.x=e.x-Math.floor(e.x);break;case cn:e.x=e.x<0?0:1;break;case Cs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Un:e.y=e.y-Math.floor(e.y);break;case cn:e.y=e.y<0?0:1;break;case Cs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ct.DEFAULT_IMAGE=null;Ct.DEFAULT_MAPPING=yc;Ct.DEFAULT_ANISOTROPY=1;var at=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],x=c[9],g=c[2],p=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(x+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,M=(f+1)/2,R=(m+1)/2,S=(h+d)/4,L=(u+g)/4,F=(x+p)/4;return _>M&&_>R?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=S/n,r=L/n):M>R?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=S/i,r=F/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=L/r,i=F/r),this.set(n,i,r,t),this}let v=Math.sqrt((p-x)*(p-x)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-x)/v,this.y=(u-g)/v,this.z=(d-h)/v,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qo=class extends Nn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ut,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Ct(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Ut,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Us(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends qo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},yr=class extends Ct{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yo=class extends Ct{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gt=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,gn):gn.fromBufferAttribute(r,o),gn.applyMatrix4(e.matrixWorld),this.expandByPoint(gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),po.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),po.copy(n.boundingBox)),po.applyMatrix4(e.matrixWorld),this.union(po)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gn),gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(nr),mo.subVectors(this.max,nr),ms.subVectors(e.a,nr),xs.subVectors(e.b,nr),gs.subVectors(e.c,nr),ci.subVectors(xs,ms),li.subVectors(gs,xs),Ci.subVectors(ms,gs);let t=[0,-ci.z,ci.y,0,-li.z,li.y,0,-Ci.z,Ci.y,ci.z,0,-ci.x,li.z,0,-li.x,Ci.z,0,-Ci.x,-ci.y,ci.x,0,-li.y,li.x,0,-Ci.y,Ci.x,0];return!P0(t,ms,xs,gs,mo)||(t=[1,0,0,0,1,0,0,0,1],!P0(t,ms,xs,gs,mo))?!1:(xo.crossVectors(ci,li),t=[xo.x,xo.y,xo.z],P0(t,ms,xs,gs,mo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qn=[new C,new C,new C,new C,new C,new C,new C,new C],gn=new C,po=new Gt,ms=new C,xs=new C,gs=new C,ci=new C,li=new C,Ci=new C,nr=new C,mo=new C,xo=new C,Ii=new C;function P0(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ii.fromArray(s,r);let a=i.x*Math.abs(Ii.x)+i.y*Math.abs(Ii.y)+i.z*Math.abs(Ii.z),c=e.dot(Ii),l=t.dot(Ii),h=n.dot(Ii);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var hf=new Gt,ir=new C,L0=new C,Bt=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):hf.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ir.subVectors(e,this.center);let t=ir.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ir,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(L0.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ir.copy(e.center).add(L0)),this.expandByPoint(ir.copy(e.center).sub(L0))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Yn=new C,D0=new C,go=new C,hi=new C,U0=new C,_o=new C,N0=new C,ki=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Yn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yn.copy(this.origin).addScaledVector(this.direction,t),Yn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){D0.copy(e).add(t).multiplyScalar(.5),go.copy(t).sub(e).normalize(),hi.copy(this.origin).sub(D0);let r=e.distanceTo(t)*.5,o=-this.direction.dot(go),a=hi.dot(this.direction),c=-hi.dot(go),l=hi.lengthSq(),h=Math.abs(1-o*o),u,d,f,x;if(h>0)if(u=o*c-a,d=o*a-c,x=r*h,u>=0)if(d>=-x)if(d<=x){let g=1/h;u*=g,d*=g,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-x?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=x?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(D0).addScaledVector(go,d),f}intersectSphere(e,t){Yn.subVectors(e.center,this.origin);let n=Yn.dot(this.direction),i=Yn.dot(Yn)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Yn)!==null}intersectTriangle(e,t,n,i,r){U0.subVectors(t,e),_o.subVectors(n,e),N0.crossVectors(U0,_o);let o=this.direction.dot(N0),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;hi.subVectors(this.origin,e);let c=a*this.direction.dot(_o.crossVectors(hi,_o));if(c<0)return null;let l=a*this.direction.dot(U0.cross(hi));if(l<0||c+l>o)return null;let h=-a*hi.dot(N0);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$e=class s{constructor(e,t,n,i,r,o,a,c,l,h,u,d,f,x,g,p){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,u,d,f,x,g,p)}set(e,t,n,i,r,o,a,c,l,h,u,d,f,x,g,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=x,m[11]=g,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/_s.setFromMatrixColumn(e,0).length(),r=1/_s.setFromMatrixColumn(e,1).length(),o=1/_s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,x=a*h,g=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+x*l,t[5]=d-g*l,t[9]=-a*c,t[2]=g-d*l,t[6]=x+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,x=l*h,g=l*u;t[0]=d+g*a,t[4]=x*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-x,t[6]=g+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,x=l*h,g=l*u;t[0]=d-g*a,t[4]=-o*u,t[8]=x+f*a,t[1]=f+x*a,t[5]=o*h,t[9]=g-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,x=a*h,g=a*u;t[0]=c*h,t[4]=x*l-f,t[8]=d*l+g,t[1]=c*u,t[5]=g*l+d,t[9]=f*l-x,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,x=a*c,g=a*l;t[0]=c*h,t[4]=g-d*u,t[8]=x*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+x,t[10]=d-g*u}else if(e.order==="XZY"){let d=o*c,f=o*l,x=a*c,g=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+g,t[5]=o*h,t[9]=f*u-x,t[2]=x*u-f,t[6]=a*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(uf,e,df)}lookAt(e,t,n){let i=this.elements;return jt.subVectors(e,t),jt.lengthSq()===0&&(jt.z=1),jt.normalize(),ui.crossVectors(n,jt),ui.lengthSq()===0&&(Math.abs(n.z)===1?jt.x+=1e-4:jt.z+=1e-4,jt.normalize(),ui.crossVectors(n,jt)),ui.normalize(),yo.crossVectors(jt,ui),i[0]=ui.x,i[4]=yo.x,i[8]=jt.x,i[1]=ui.y,i[5]=yo.y,i[9]=jt.y,i[2]=ui.z,i[6]=yo.z,i[10]=jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],x=n[2],g=n[6],p=n[10],m=n[14],v=n[3],_=n[7],M=n[11],R=n[15],S=i[0],L=i[4],F=i[8],w=i[12],T=i[1],U=i[5],J=i[9],ne=i[13],ee=i[2],oe=i[6],ae=i[10],ge=i[14],D=i[3],$=i[7],V=i[11],H=i[15];return r[0]=o*S+a*T+c*ee+l*D,r[4]=o*L+a*U+c*oe+l*$,r[8]=o*F+a*J+c*ae+l*V,r[12]=o*w+a*ne+c*ge+l*H,r[1]=h*S+u*T+d*ee+f*D,r[5]=h*L+u*U+d*oe+f*$,r[9]=h*F+u*J+d*ae+f*V,r[13]=h*w+u*ne+d*ge+f*H,r[2]=x*S+g*T+p*ee+m*D,r[6]=x*L+g*U+p*oe+m*$,r[10]=x*F+g*J+p*ae+m*V,r[14]=x*w+g*ne+p*ge+m*H,r[3]=v*S+_*T+M*ee+R*D,r[7]=v*L+_*U+M*oe+R*$,r[11]=v*F+_*J+M*ae+R*V,r[15]=v*w+_*ne+M*ge+R*H,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],x=e[3],g=e[7],p=e[11],m=e[15];return x*(+r*c*u-i*l*u-r*a*d+n*l*d+i*a*f-n*c*f)+g*(+t*c*f-t*l*d+r*o*d-i*o*f+i*l*h-r*c*h)+p*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+m*(-i*a*h-t*c*u+t*a*d+i*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],x=e[12],g=e[13],p=e[14],m=e[15],v=u*p*l-g*d*l+g*c*f-a*p*f-u*c*m+a*d*m,_=x*d*l-h*p*l-x*c*f+o*p*f+h*c*m-o*d*m,M=h*g*l-x*u*l+x*a*f-o*g*f-h*a*m+o*u*m,R=x*u*c-h*g*c-x*a*d+o*g*d+h*a*p-o*u*p,S=t*v+n*_+i*M+r*R;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/S;return e[0]=v*L,e[1]=(g*d*r-u*p*r-g*i*f+n*p*f+u*i*m-n*d*m)*L,e[2]=(a*p*r-g*c*r+g*i*l-n*p*l-a*i*m+n*c*m)*L,e[3]=(u*c*r-a*d*r-u*i*l+n*d*l+a*i*f-n*c*f)*L,e[4]=_*L,e[5]=(h*p*r-x*d*r+x*i*f-t*p*f-h*i*m+t*d*m)*L,e[6]=(x*c*r-o*p*r-x*i*l+t*p*l+o*i*m-t*c*m)*L,e[7]=(o*d*r-h*c*r+h*i*l-t*d*l-o*i*f+t*c*f)*L,e[8]=M*L,e[9]=(x*u*r-h*g*r-x*n*f+t*g*f+h*n*m-t*u*m)*L,e[10]=(o*g*r-x*a*r+x*n*l-t*g*l-o*n*m+t*a*m)*L,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*L,e[12]=R*L,e[13]=(h*g*i-x*u*i+x*n*d-t*g*d-h*n*p+t*u*p)*L,e[14]=(x*a*i-o*g*i-x*n*c+t*g*c+o*n*p-t*a*p)*L,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*d+t*a*d)*L,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,x=r*u,g=o*h,p=o*u,m=a*u,v=c*l,_=c*h,M=c*u,R=n.x,S=n.y,L=n.z;return i[0]=(1-(g+m))*R,i[1]=(f+M)*R,i[2]=(x-_)*R,i[3]=0,i[4]=(f-M)*S,i[5]=(1-(d+m))*S,i[6]=(p+v)*S,i[7]=0,i[8]=(x+_)*L,i[9]=(p-v)*L,i[10]=(1-(d+g))*L,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=_s.set(i[0],i[1],i[2]).length(),o=_s.set(i[4],i[5],i[6]).length(),a=_s.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],_n.copy(this);let l=1/r,h=1/o,u=1/a;return _n.elements[0]*=l,_n.elements[1]*=l,_n.elements[2]*=l,_n.elements[4]*=h,_n.elements[5]*=h,_n.elements[6]*=h,_n.elements[8]*=u,_n.elements[9]*=u,_n.elements[10]*=u,t.setFromRotationMatrix(_n),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Mn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),x,g;if(c)x=r/(o-r),g=o*r/(o-r);else if(a===Mn)x=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===gr)x=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Mn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),x,g;if(c)x=1/(o-r),g=o/(o-r);else if(a===Mn)x=-2/(o-r),g=-(o+r)/(o-r);else if(a===gr)x=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},_s=new C,_n=new $e,uf=new C(0,0,0),df=new C(1,1,1),ui=new C,yo=new C,jt=new C,Ql=new $e,jl=new Ye,Wt=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ql.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ql,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jl.setFromEuler(this),this.setFromQuaternion(jl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wt.DEFAULT_ORDER="XYZ";var vr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ff=0,eh=new C,ys=new Ye,Zn=new $e,vo=new C,sr=new C,pf=new C,mf=new Ye,th=new C(1,0,0),nh=new C(0,1,0),ih=new C(0,0,1),sh={type:"added"},xf={type:"removed"},vs={type:"childadded",child:null},F0={type:"childremoved",child:null},xt=class s extends Nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=ln(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new C,t=new Wt,n=new Ye,i=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new $e},normalMatrix:{value:new Qe}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.multiply(ys),this}rotateOnWorldAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.premultiply(ys),this}rotateX(e){return this.rotateOnAxis(th,e)}rotateY(e){return this.rotateOnAxis(nh,e)}rotateZ(e){return this.rotateOnAxis(ih,e)}translateOnAxis(e,t){return eh.copy(e).applyQuaternion(this.quaternion),this.position.add(eh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(th,e)}translateY(e){return this.translateOnAxis(nh,e)}translateZ(e){return this.translateOnAxis(ih,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vo.copy(e):vo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(sr,vo,this.up):Zn.lookAt(vo,sr,this.up),this.quaternion.setFromRotationMatrix(Zn),i&&(Zn.extractRotation(i.matrixWorld),ys.setFromRotationMatrix(Zn),this.quaternion.premultiply(ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sh),vs.child=e,this.dispatchEvent(vs),vs.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xf),F0.child=e,this.dispatchEvent(F0),F0.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sh),vs.child=e,this.dispatchEvent(vs),vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,e,pf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,mf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};xt.DEFAULT_UP=new C(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yn=new C,Kn=new C,O0=new C,Jn=new C,Ms=new C,bs=new C,rh=new C,B0=new C,z0=new C,V0=new C,k0=new at,H0=new at,G0=new at,pi=class s{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),yn.subVectors(e,t),i.cross(yn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){yn.subVectors(i,t),Kn.subVectors(n,t),O0.subVectors(e,t);let o=yn.dot(yn),a=yn.dot(Kn),c=yn.dot(O0),l=Kn.dot(Kn),h=Kn.dot(O0),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,x=(o*h-a*c)*d;return r.set(1-f-x,x,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Jn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Jn.x),c.addScaledVector(o,Jn.y),c.addScaledVector(a,Jn.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return k0.setScalar(0),H0.setScalar(0),G0.setScalar(0),k0.fromBufferAttribute(e,t),H0.fromBufferAttribute(e,n),G0.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(k0,r.x),o.addScaledVector(H0,r.y),o.addScaledVector(G0,r.z),o}static isFrontFacing(e,t,n,i){return yn.subVectors(n,t),Kn.subVectors(e,t),yn.cross(Kn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),yn.cross(Kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Ms.subVectors(i,n),bs.subVectors(r,n),B0.subVectors(e,n);let c=Ms.dot(B0),l=bs.dot(B0);if(c<=0&&l<=0)return t.copy(n);z0.subVectors(e,i);let h=Ms.dot(z0),u=bs.dot(z0);if(h>=0&&u<=h)return t.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Ms,o);V0.subVectors(e,r);let f=Ms.dot(V0),x=bs.dot(V0);if(x>=0&&f<=x)return t.copy(r);let g=f*l-c*x;if(g<=0&&l>=0&&x<=0)return a=l/(l-x),t.copy(n).addScaledVector(bs,a);let p=h*x-f*u;if(p<=0&&u-h>=0&&f-x>=0)return rh.subVectors(r,i),a=(u-h)/(u-h+(f-x)),t.copy(i).addScaledVector(rh,a);let m=1/(p+g+d);return o=g*m,a=d*m,t.copy(n).addScaledVector(Ms,o).addScaledVector(bs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Mo={h:0,s:0,l:0};function W0(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=st.workingColorSpace){if(e=Lc(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=W0(o,r,e+1/3),this.g=W0(o,r,e),this.b=W0(o,r,e-1/3)}return st.colorSpaceToWorking(this,i),this}setStyle(e,t=yt){function n(r){r!==void 0&&parseFloat(r)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let n=wu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qn(e.r),this.g=Qn(e.g),this.b=Qn(e.b),this}copyLinearToSRGB(e){return this.r=Rs(e.r),this.g=Rs(e.g),this.b=Rs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return st.workingToColorSpace(Ot.copy(this),e),Math.round(je(Ot.r*255,0,255))*65536+Math.round(je(Ot.g*255,0,255))*256+Math.round(je(Ot.b*255,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Ot.copy(this),t);let n=Ot.r,i=Ot.g,r=Ot.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=yt){st.workingToColorSpace(Ot.copy(this),e);let t=Ot.r,n=Ot.g,i=Ot.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(Mo);let n=dr(di.h,Mo.h,t),i=dr(di.s,Mo.s,t),r=dr(di.l,Mo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ot=new Fe;Fe.NAMES=wu;var gf=0,Zt=class extends Nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=ln(),this.name="",this.type="Material",this.blending=Fi,this.side=bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ho,this.blendDst=Go,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Oi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Di,this.stencilZFail=Di,this.stencilZPass=Di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Fi&&(n.blending=this.blending),this.side!==bn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ho&&(n.blendSrc=this.blendSrc),this.blendDst!==Go&&(n.blendDst=this.blendDst),this.blendEquation!==mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Oi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Di&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Di&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Di&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},tn=class extends Zt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wt,this.combine=_c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var At=new C,bo=new Se,_f=0,St=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_f++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Wo,this.updateRanges=[],this.gpuType=fn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.applyMatrix3(e),this.setXY(t,bo.x,bo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vn(t,this.array)),t}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vn(t,this.array)),t}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vn(t,this.array)),t}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),i=lt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),i=lt(i,this.array),r=lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wo&&(e.usage=this.usage),e}};var Hi=class extends St{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Mr=class extends St{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ze=class extends St{constructor(e,t,n){super(new Float32Array(e),t,n)}},yf=0,an=new $e,X0=new xt,Ss=new C,en=new Gt,rr=new Gt,Lt=new C,ct=class s extends Nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=ln(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pc(e)?Mr:Hi)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return an.makeRotationFromQuaternion(e),this.applyMatrix4(an),this}rotateX(e){return an.makeRotationX(e),this.applyMatrix4(an),this}rotateY(e){return an.makeRotationY(e),this.applyMatrix4(an),this}rotateZ(e){return an.makeRotationZ(e),this.applyMatrix4(an),this}translate(e,t,n){return an.makeTranslation(e,t,n),this.applyMatrix4(an),this}scale(e,t,n){return an.makeScale(e,t,n),this.applyMatrix4(an),this}lookAt(e){return X0.lookAt(e),X0.updateMatrix(),this.applyMatrix4(X0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ze(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Lt.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Lt),Lt.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Lt)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(en.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];rr.setFromBufferAttribute(a),this.morphTargetsRelative?(Lt.addVectors(en.min,rr.min),en.expandByPoint(Lt),Lt.addVectors(en.max,rr.max),en.expandByPoint(Lt)):(en.expandByPoint(rr.min),en.expandByPoint(rr.max))}en.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Lt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Lt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Lt.fromBufferAttribute(a,l),c&&(Ss.fromBufferAttribute(e,l),Lt.add(Ss)),i=Math.max(i,n.distanceToSquared(Lt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new St(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let F=0;F<n.count;F++)a[F]=new C,c[F]=new C;let l=new C,h=new C,u=new C,d=new Se,f=new Se,x=new Se,g=new C,p=new C;function m(F,w,T){l.fromBufferAttribute(n,F),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,T),d.fromBufferAttribute(r,F),f.fromBufferAttribute(r,w),x.fromBufferAttribute(r,T),h.sub(l),u.sub(l),f.sub(d),x.sub(d);let U=1/(f.x*x.y-x.x*f.y);isFinite(U)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(u,-f.y).multiplyScalar(U),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-x.x).multiplyScalar(U),a[F].add(g),a[w].add(g),a[T].add(g),c[F].add(p),c[w].add(p),c[T].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let F=0,w=v.length;F<w;++F){let T=v[F],U=T.start,J=T.count;for(let ne=U,ee=U+J;ne<ee;ne+=3)m(e.getX(ne+0),e.getX(ne+1),e.getX(ne+2))}let _=new C,M=new C,R=new C,S=new C;function L(F){R.fromBufferAttribute(i,F),S.copy(R);let w=a[F];_.copy(w),_.sub(R.multiplyScalar(R.dot(w))).normalize(),M.crossVectors(S,w);let U=M.dot(c[F])<0?-1:1;o.setXYZW(F,_.x,_.y,_.z,U)}for(let F=0,w=v.length;F<w;++F){let T=v[F],U=T.start,J=T.count;for(let ne=U,ee=U+J;ne<ee;ne+=3)L(e.getX(ne+0)),L(e.getX(ne+1)),L(e.getX(ne+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new St(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new C,r=new C,o=new C,a=new C,c=new C,l=new C,h=new C,u=new C;if(e)for(let d=0,f=e.count;d<f;d+=3){let x=e.getX(d+0),g=e.getX(d+1),p=e.getX(d+2);i.fromBufferAttribute(t,x),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Lt.fromBufferAttribute(e,t),Lt.normalize(),e.setXYZ(t,Lt.x,Lt.y,Lt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,x=0;for(let g=0,p=c.length;g<p;g++){a.isInterleavedBufferAttribute?f=c[g]*a.data.stride+a.offset:f=c[g]*h;for(let m=0;m<h;m++)d[x++]=l[f++]}return new St(d,h,u)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},oh=new $e,Pi=new ki,So=new Bt,ah=new C,To=new C,wo=new C,Eo=new C,q0=new C,Ao=new C,ch=new C,Ro=new C,Je=class extends xt{constructor(e=new ct,t=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Ao.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(q0.fromBufferAttribute(u,e),o?Ao.addScaledVector(q0,h):Ao.addScaledVector(q0.sub(t),h))}t.add(Ao)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(r),Pi.copy(e.ray).recast(e.near),!(So.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(So,ah)===null||Pi.origin.distanceToSquared(ah)>(e.far-e.near)**2))&&(oh.copy(r).invert(),Pi.copy(e.ray).applyMatrix4(oh),!(n.boundingBox!==null&&Pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Pi)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=d.length;x<g;x++){let p=d[x],m=o[p.materialIndex],v=Math.max(p.start,f.start),_=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,R=_;M<R;M+=3){let S=a.getX(M),L=a.getX(M+1),F=a.getX(M+2);i=Co(this,m,e,n,l,h,u,S,L,F),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let x=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let p=x,m=g;p<m;p+=3){let v=a.getX(p),_=a.getX(p+1),M=a.getX(p+2);i=Co(this,o,e,n,l,h,u,v,_,M),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,g=d.length;x<g;x++){let p=d[x],m=o[p.materialIndex],v=Math.max(p.start,f.start),_=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,R=_;M<R;M+=3){let S=M,L=M+1,F=M+2;i=Co(this,m,e,n,l,h,u,S,L,F),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let x=Math.max(0,f.start),g=Math.min(c.count,f.start+f.count);for(let p=x,m=g;p<m;p+=3){let v=p,_=p+1,M=p+2;i=Co(this,o,e,n,l,h,u,v,_,M),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function vf(s,e,t,n,i,r,o,a){let c;if(e.side===Xt?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===bn,a),c===null)return null;Ro.copy(a),Ro.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Ro);return l<t.near||l>t.far?null:{distance:l,point:Ro.clone(),object:s}}function Co(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,To),s.getVertexPosition(c,wo),s.getVertexPosition(l,Eo);let h=vf(s,e,t,n,To,wo,Eo,ch);if(h){let u=new C;pi.getBarycoord(ch,To,wo,Eo,u),i&&(h.uv=pi.getInterpolatedAttribute(i,a,c,l,u,new Se)),r&&(h.uv1=pi.getInterpolatedAttribute(r,a,c,l,u,new Se)),o&&(h.normal=pi.getInterpolatedAttribute(o,a,c,l,u,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new C,materialIndex:0};pi.getNormal(To,wo,Eo,d.normal),h.face=d,h.barycoord=u}return h}var xi=class s extends ct{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,i,o,2),x("x","z","y",1,-1,e,n,-t,i,o,3),x("x","y","z",1,-1,e,t,n,i,r,4),x("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Ze(l,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(u,2));function x(g,p,m,v,_,M,R,S,L,F,w){let T=M/L,U=R/F,J=M/2,ne=R/2,ee=S/2,oe=L+1,ae=F+1,ge=0,D=0,$=new C;for(let V=0;V<ae;V++){let H=V*U-ne;for(let P=0;P<oe;P++){let X=P*T-J;$[g]=X*v,$[p]=H*_,$[m]=ee,l.push($.x,$.y,$.z),$[g]=0,$[p]=0,$[m]=S>0?1:-1,h.push($.x,$.y,$.z),u.push(P/L),u.push(1-V/F),ge+=1}}for(let V=0;V<F;V++)for(let H=0;H<L;H++){let P=d+H+oe*V,X=d+H+oe*(V+1),fe=d+(H+1)+oe*(V+1),O=d+(H+1)+oe*V;c.push(P,X,O),c.push(X,fe,O),D+=6}a.addGroup(f,D,w),f+=D,d+=ge}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function rs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Vt(s){let e={};for(let t=0;t<s.length;t++){let n=rs(s[t]);for(let i in n)e[i]=n[i]}return e}function Mf(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Dc(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Eu={clone:rs,merge:Vt},bf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends Zt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bf,this.fragmentShader=Sf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rs(e.uniforms),this.uniformsGroups=Mf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},br=class extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=Mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fi=new C,lh=new Se,hh=new Se,Rt=class extends br{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ur*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vi*2*Math.atan(Math.tan(ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fi.x,fi.y).multiplyScalar(-e/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fi.x,fi.y).multiplyScalar(-e/fi.z)}getViewSize(e,t){return this.getViewBounds(e,lh,hh),t.subVectors(hh,lh)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ur*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ts=-90,ws=1,Zo=class extends xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Rt(Ts,ws,e,t);i.layers=this.layers,this.add(i);let r=new Rt(Ts,ws,e,t);r.layers=this.layers,this.add(r);let o=new Rt(Ts,ws,e,t);o.layers=this.layers,this.add(o);let a=new Rt(Ts,ws,e,t);a.layers=this.layers,this.add(a);let c=new Rt(Ts,ws,e,t);c.layers=this.layers,this.add(c);let l=new Rt(Ts,ws,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Mn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Sr=class extends Ct{constructor(e=[],t=ts,n,i,r,o,a,c,l,h){super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ko=class extends Fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Sr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new xi(5,5,5),r=new hn({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xt,blending:kn});r.uniforms.tEquirect.value=t;let o=new Je(i,r),a=t.minFilter;return t.minFilter===An&&(t.minFilter=Ut),new Zo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},pt=class extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tf={type:"move"},Ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let g of e.hand.values()){let p=t.getJointPose(g,n),m=this._getHandJoint(l,g);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;l.inputState.pinching&&d>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Tf)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new pt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Tr=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Fe(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},wr=class extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wt,this.environmentIntensity=1,this.environmentRotation=new Wt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Wo,this.updateRanges=[],this.version=0,this.uuid=ln()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ht=new C,Os=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=vn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=vn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=vn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=vn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),i=lt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),i=lt(i,this.array),r=lt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){_r("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new St(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){_r("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var uh=new C,dh=new at,fh=new at,wf=new C,ph=new $e,Io=new C,Y0=new Bt,mh=new $e,Z0=new ki,Gi=class extends Je{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ic,this.bindMatrix=new $e,this.bindMatrixInverse=new $e,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Io),this.boundingBox.expandByPoint(Io)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Bt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Io),this.boundingSphere.expandByPoint(Io)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Y0.copy(this.boundingSphere),Y0.applyMatrix4(i),e.ray.intersectsSphere(Y0)!==!1&&(mh.copy(i).invert(),Z0.copy(e.ray).applyMatrix4(mh),!(this.boundingBox!==null&&Z0.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Z0)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new at,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ic?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===cu?this.bindMatrixInverse.copy(this.bindMatrix).invert():ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;dh.fromBufferAttribute(i.attributes.skinIndex,e),fh.fromBufferAttribute(i.attributes.skinWeight,e),uh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=fh.getComponent(r);if(o!==0){let a=dh.getComponent(r);ph.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(wf.copy(uh).applyMatrix4(ph),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},jn=class extends xt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Bs=class extends Ct{constructor(e=null,t=1,n=1,i,r,o,a,c,l=Dt,h=Dt,u,d){super(null,o,a,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xh=new $e,Ef=new $e,Wi=class s{constructor(e=[],t=[]){this.uuid=ln(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new $e)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new $e;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Ef;xh.multiplyMatrices(a,t[r]),xh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Bs(t,e,e,rn,fn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(ke("Skeleton: No bone found with UUID:",r),o=new jn),this.bones.push(o),this.boneInverses.push(new $e().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},gi=class extends St{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Es=new $e,gh=new $e,Po=[],_h=new Gt,Af=new $e,or=new Je,ar=new Bt,Sn=class extends Je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Af)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Es),_h.copy(e.boundingBox).applyMatrix4(Es),this.boundingBox.union(_h)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Es),ar.copy(e.boundingSphere).applyMatrix4(Es),this.boundingSphere.union(ar)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(or.geometry=this.geometry,or.material=this.material,or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ar.copy(this.boundingSphere),ar.applyMatrix4(n),e.ray.intersectsSphere(ar)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Es),gh.multiplyMatrices(n,Es),or.matrixWorld=gh,or.raycast(e,Po);for(let o=0,a=Po.length;o<a;o++){let c=Po[o];c.instanceId=r,c.object=this,t.push(c)}Po.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new gi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bs(new Float32Array(i*this.count),i,this.count,Ca,fn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},K0=new C,Rf=new C,Cf=new Qe,Pn=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=K0.subVectors(n,t).cross(Rf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(K0),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Cf.getNormalMatrix(e),i=this.coplanarPoint(K0).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Li=new Bt,If=new Se(.5,.5),Lo=new C,zs=class{constructor(e=new Pn,t=new Pn,n=new Pn,i=new Pn,r=new Pn,o=new Pn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Mn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],x=r[8],g=r[9],p=r[10],m=r[11],v=r[12],_=r[13],M=r[14],R=r[15];if(i[0].setComponents(l-o,f-h,m-x,R-v).normalize(),i[1].setComponents(l+o,f+h,m+x,R+v).normalize(),i[2].setComponents(l+a,f+u,m+g,R+_).normalize(),i[3].setComponents(l-a,f-u,m-g,R-_).normalize(),n)i[4].setComponents(c,d,p,M).normalize(),i[5].setComponents(l-c,f-d,m-p,R-M).normalize();else if(i[4].setComponents(l-c,f-d,m-p,R-M).normalize(),t===Mn)i[5].setComponents(l+c,f+d,m+p,R+M).normalize();else if(t===gr)i[5].setComponents(c,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(e){Li.center.set(0,0,0);let t=If.distanceTo(e.center);return Li.radius=.7071067811865476+t,Li.applyMatrix4(e.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Lo.x=i.normal.x>0?e.max.x:e.min.x,Lo.y=i.normal.y>0?e.max.y:e.min.y,Lo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Lo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Vs=class extends Zt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Jo=new C,$o=new C,yh=new $e,cr=new ki,Do=new Bt,J0=new C,vh=new C,Xi=class extends xt{constructor(e=new ct,t=new Vs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Jo.fromBufferAttribute(t,i-1),$o.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Jo.distanceTo($o);e.setAttribute("lineDistance",new Ze(n,1))}else ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(i),Do.radius+=r,e.ray.intersectsSphere(Do)===!1)return;yh.copy(i).invert(),cr.copy(e.ray).applyMatrix4(yh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let g=f,p=x-1;g<p;g+=l){let m=h.getX(g),v=h.getX(g+1),_=Uo(this,e,cr,c,m,v,g);_&&t.push(_)}if(this.isLineLoop){let g=h.getX(x-1),p=h.getX(f),m=Uo(this,e,cr,c,g,p,x-1);m&&t.push(m)}}else{let f=Math.max(0,o.start),x=Math.min(d.count,o.start+o.count);for(let g=f,p=x-1;g<p;g+=l){let m=Uo(this,e,cr,c,g,g+1,g);m&&t.push(m)}if(this.isLineLoop){let g=Uo(this,e,cr,c,x-1,f,x-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Uo(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(Jo.fromBufferAttribute(a,i),$o.fromBufferAttribute(a,r),t.distanceSqToSegment(Jo,$o,J0,vh)>n)return;J0.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(J0);if(!(l<e.near||l>e.far))return{distance:l,point:vh.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Mh=new C,bh=new C,Er=class extends Xi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Mh.fromBufferAttribute(t,i),bh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Mh.distanceTo(bh);e.setAttribute("lineDistance",new Ze(n,1))}else ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ar=class extends Xi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},_i=class extends Zt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sh=new $e,rc=new ki,No=new Bt,Fo=new C,qi=class extends xt{constructor(e=new ct,t=new _i){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(i),No.radius+=r,e.ray.intersectsSphere(No)===!1)return;Sh.copy(i).invert(),rc.copy(e.ray).applyMatrix4(Sh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let x=d,g=f;x<g;x++){let p=l.getX(x);Fo.fromBufferAttribute(u,p),Th(Fo,p,c,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let x=d,g=f;x<g;x++)Fo.fromBufferAttribute(u,x),Th(Fo,x,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Th(s,e,t,n,i,r,o){let a=rc.distanceSqToPoint(s);if(a<t){let c=new C;rc.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var On=class extends Ct{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Rr=class extends Ct{constructor(e,t,n=vi,i,r,o,a=Dt,c=Dt,l,h=Is,u=1){if(h!==Is&&h!==Ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Us(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Cr=class extends Ct{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Yi=class s extends ct{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new C,h=new Se;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*i;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ze(o,3)),this.setAttribute("normal",new Ze(a,3)),this.setAttribute("uv",new Ze(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ir=class s extends ct{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],x=0,g=[],p=n/2,m=0;v(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ze(u,3)),this.setAttribute("normal",new Ze(d,3)),this.setAttribute("uv",new Ze(f,2));function v(){let M=new C,R=new C,S=0,L=(t-e)/n;for(let F=0;F<=r;F++){let w=[],T=F/r,U=T*(t-e)+e;for(let J=0;J<=i;J++){let ne=J/i,ee=ne*c+a,oe=Math.sin(ee),ae=Math.cos(ee);R.x=U*oe,R.y=-T*n+p,R.z=U*ae,u.push(R.x,R.y,R.z),M.set(oe,L,ae).normalize(),d.push(M.x,M.y,M.z),f.push(ne,1-T),w.push(x++)}g.push(w)}for(let F=0;F<i;F++)for(let w=0;w<r;w++){let T=g[w][F],U=g[w+1][F],J=g[w+1][F+1],ne=g[w][F+1];(e>0||w!==0)&&(h.push(T,U,ne),S+=3),(t>0||w!==r-1)&&(h.push(U,J,ne),S+=3)}l.addGroup(m,S,0),m+=S}function _(M){let R=x,S=new Se,L=new C,F=0,w=M===!0?e:t,T=M===!0?1:-1;for(let J=1;J<=i;J++)u.push(0,p*T,0),d.push(0,T,0),f.push(.5,.5),x++;let U=x;for(let J=0;J<=i;J++){let ee=J/i*c+a,oe=Math.cos(ee),ae=Math.sin(ee);L.x=w*ae,L.y=p*T,L.z=w*oe,u.push(L.x,L.y,L.z),d.push(0,T,0),S.x=oe*.5+.5,S.y=ae*.5*T+.5,f.push(S.x,S.y),x++}for(let J=0;J<i;J++){let ne=R+J,ee=U+J;M===!0?h.push(ee,ee+1,ne):h.push(ee+1,ee,ne),F+=3}l.addGroup(m,F,M===!0?1:2),m+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Qo=class s extends ct{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new Ze(r,3)),this.setAttribute("normal",new Ze(r.slice(),3)),this.setAttribute("uv",new Ze(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let _=new C,M=new C,R=new C;for(let S=0;S<t.length;S+=3)f(t[S+0],_),f(t[S+1],M),f(t[S+2],R),c(_,M,R,v)}function c(v,_,M,R){let S=R+1,L=[];for(let F=0;F<=S;F++){L[F]=[];let w=v.clone().lerp(M,F/S),T=_.clone().lerp(M,F/S),U=S-F;for(let J=0;J<=U;J++)J===0&&F===S?L[F][J]=w:L[F][J]=w.clone().lerp(T,J/U)}for(let F=0;F<S;F++)for(let w=0;w<2*(S-F)-1;w++){let T=Math.floor(w/2);w%2===0?(d(L[F][T+1]),d(L[F+1][T]),d(L[F][T])):(d(L[F][T+1]),d(L[F+1][T+1]),d(L[F+1][T]))}}function l(v){let _=new C;for(let M=0;M<r.length;M+=3)_.x=r[M+0],_.y=r[M+1],_.z=r[M+2],_.normalize().multiplyScalar(v),r[M+0]=_.x,r[M+1]=_.y,r[M+2]=_.z}function h(){let v=new C;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let M=p(v)/2/Math.PI+.5,R=m(v)/Math.PI+.5;o.push(M,1-R)}x(),u()}function u(){for(let v=0;v<o.length;v+=6){let _=o[v+0],M=o[v+2],R=o[v+4],S=Math.max(_,M,R),L=Math.min(_,M,R);S>.9&&L<.1&&(_<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),R<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,_){let M=v*3;_.x=e[M+0],_.y=e[M+1],_.z=e[M+2]}function x(){let v=new C,_=new C,M=new C,R=new C,S=new Se,L=new Se,F=new Se;for(let w=0,T=0;w<r.length;w+=9,T+=6){v.set(r[w+0],r[w+1],r[w+2]),_.set(r[w+3],r[w+4],r[w+5]),M.set(r[w+6],r[w+7],r[w+8]),S.set(o[T+0],o[T+1]),L.set(o[T+2],o[T+3]),F.set(o[T+4],o[T+5]),R.copy(v).add(_).add(M).divideScalar(3);let U=p(R);g(S,T+0,v,U),g(L,T+2,_,U),g(F,T+4,M,U)}}function g(v,_,M,R){R<0&&v.x===1&&(o[_]=v.x-1),M.x===0&&M.z===0&&(o[_]=R/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new Se:new C);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new C,i=[],r=[],o=[],a=new C,c=new $e;for(let f=0;f<=e;f++){let x=f/e;i[f]=this.getTangentAt(x,new C)}r[0]=new C,o[0]=new C;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(je(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,x))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(je(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let x=1;x<=e;x++)r[x].applyMatrix4(c.makeRotationAxis(i[x],f*x)),o[x].crossVectors(i[x],r[x])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ks=class extends nn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Se){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},jo=class extends ks{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Uc(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Oo=new C,$0=new Uc,Q0=new Uc,j0=new Uc,ea=class extends nn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new C){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(Oo.subVectors(i[0],i[1]).add(i[0]),l=Oo);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Oo.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Oo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),x<1e-4&&(x=g),p<1e-4&&(p=g),$0.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,x,g,p),Q0.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,x,g,p),j0.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,x,g,p)}else this.curveType==="catmullrom"&&($0.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Q0.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),j0.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set($0.calc(c),Q0.calc(c),j0.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new C().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function wh(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function Pf(s,e){let t=1-s;return t*t*e}function Lf(s,e){return 2*(1-s)*s*e}function Df(s,e){return s*s*e}function fr(s,e,t,n){return Pf(s,e)+Lf(s,t)+Df(s,n)}function Uf(s,e){let t=1-s;return t*t*t*e}function Nf(s,e){let t=1-s;return 3*t*t*s*e}function Ff(s,e){return 3*(1-s)*s*s*e}function Of(s,e){return s*s*s*e}function pr(s,e,t,n,i){return Uf(s,e)+Nf(s,t)+Ff(s,n)+Of(s,i)}var Pr=class extends nn{constructor(e=new Se,t=new Se,n=new Se,i=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Se){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(pr(e,i.x,r.x,o.x,a.x),pr(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ta=class extends nn{constructor(e=new C,t=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new C){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(pr(e,i.x,r.x,o.x,a.x),pr(e,i.y,r.y,o.y,a.y),pr(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Lr=class extends nn{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},na=class extends nn{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dr=class extends nn{constructor(e=new Se,t=new Se,n=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Se){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(fr(e,i.x,r.x,o.x),fr(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zi=class extends nn{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(fr(e,i.x,r.x,o.x),fr(e,i.y,r.y,o.y),fr(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ur=class extends nn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(wh(a,c.x,l.x,h.x,u.x),wh(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Se().fromArray(i))}return this}},ia=Object.freeze({__proto__:null,ArcCurve:jo,CatmullRomCurve3:ea,CubicBezierCurve:Pr,CubicBezierCurve3:ta,EllipseCurve:ks,LineCurve:Lr,LineCurve3:na,QuadraticBezierCurve:Dr,QuadraticBezierCurve3:Zi,SplineCurve:Ur}),sa=class extends nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ia[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new ia[i.type]().fromJSON(i))}return this}},Ki=class extends sa{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Lr(this.currentPoint.clone(),new Se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Dr(this.currentPoint.clone(),new Se(e,t),new Se(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new Pr(this.currentPoint.clone(),new Se(e,t),new Se(n,i),new Se(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ur(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){let l=new ks(e,t,n,i,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},sn=class extends Ki{constructor(e){super(e),this.uuid=ln(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ki().fromJSON(i))}return this}};function Bf(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Au(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Gf(s,e,r,t)),s.length>80*t){a=s[0],c=s[1];let h=a,u=c;for(let d=t;d<i;d+=t){let f=s[d],x=s[d+1];f<a&&(a=f),x<c&&(c=x),f>h&&(h=f),x>u&&(u=x)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Nr(r,o,t,a,c,l,0),o}function Au(s,e,t,n,i){let r;if(i===ep(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=Eh(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Eh(o/n|0,s[o],s[o+1],r);return r&&Hs(r,r.next)&&(Or(r),r=r.next),r}function Ji(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Hs(t,t.next)||bt(t.prev,t,t.next)===0)){if(Or(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Nr(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Zf(s,n,i,r);let a=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?Vf(s,n,i,r):zf(s)){e.push(c.i,s.i,l.i),Or(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=kf(Ji(s),e),Nr(s,e,t,n,i,r,2)):o===2&&Hf(s,e,t,n,i,r):Nr(Ji(s),e,t,n,i,r,1);break}}}function zf(s){let e=s.prev,t=s,n=s.next;if(bt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(i,r,o),u=Math.min(a,c,l),d=Math.max(i,r,o),f=Math.max(a,c,l),x=n.next;for(;x!==e;){if(x.x>=h&&x.x<=d&&x.y>=u&&x.y<=f&&hr(i,a,r,c,o,l,x.x,x.y)&&bt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Vf(s,e,t,n){let i=s.prev,r=s,o=s.next;if(bt(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,d=o.y,f=Math.min(a,c,l),x=Math.min(h,u,d),g=Math.max(a,c,l),p=Math.max(h,u,d),m=oc(f,x,e,t,n),v=oc(g,p,e,t,n),_=s.prevZ,M=s.nextZ;for(;_&&_.z>=m&&M&&M.z<=v;){if(_.x>=f&&_.x<=g&&_.y>=x&&_.y<=p&&_!==i&&_!==o&&hr(a,h,c,u,l,d,_.x,_.y)&&bt(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=f&&M.x<=g&&M.y>=x&&M.y<=p&&M!==i&&M!==o&&hr(a,h,c,u,l,d,M.x,M.y)&&bt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=m;){if(_.x>=f&&_.x<=g&&_.y>=x&&_.y<=p&&_!==i&&_!==o&&hr(a,h,c,u,l,d,_.x,_.y)&&bt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=v;){if(M.x>=f&&M.x<=g&&M.y>=x&&M.y<=p&&M!==i&&M!==o&&hr(a,h,c,u,l,d,M.x,M.y)&&bt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function kf(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Hs(n,i)&&Cu(n,t,t.next,i)&&Fr(n,i)&&Fr(i,n)&&(e.push(n.i,t.i,i.i),Or(t),Or(t.next),t=s=i),t=t.next}while(t!==s);return Ji(t)}function Hf(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&$f(o,a)){let c=Iu(o,a);o=Ji(o,o.next),c=Ji(c,c.next),Nr(o,e,t,n,i,r,0),Nr(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Gf(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=Au(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(Jf(l))}i.sort(Wf);for(let r=0;r<i.length;r++)t=Xf(i[r],t);return t}function Wf(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Xf(s,e){let t=qf(s,e);if(!t)return e;let n=Iu(t,s);return Ji(n,n.next),Ji(t,t.next)}function qf(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(Hs(s,t))return t;do{if(Hs(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Ru(i<l?n:r,i,c,l,i<l?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);Fr(t,s)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Yf(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Yf(s,e){return bt(s.prev,s,e.prev)<0&&bt(e.next,s,s.next)<0}function Zf(s,e,t,n){let i=s;do i.z===0&&(i.z=oc(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Kf(i)}function Kf(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function oc(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Jf(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Ru(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function hr(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&Ru(s,e,t,n,i,r,o,a)}function $f(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Qf(s,e)&&(Fr(s,e)&&Fr(e,s)&&jf(s,e)&&(bt(s.prev,s,e.prev)||bt(s,e.prev,e))||Hs(s,e)&&bt(s.prev,s,s.next)>0&&bt(e.prev,e,e.next)>0)}function bt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Hs(s,e){return s.x===e.x&&s.y===e.y}function Cu(s,e,t,n){let i=zo(bt(s,e,t)),r=zo(bt(s,e,n)),o=zo(bt(t,n,s)),a=zo(bt(t,n,e));return!!(i!==r&&o!==a||i===0&&Bo(s,t,e)||r===0&&Bo(s,n,e)||o===0&&Bo(t,s,n)||a===0&&Bo(t,e,n))}function Bo(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function zo(s){return s>0?1:s<0?-1:0}function Qf(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Cu(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Fr(s,e){return bt(s.prev,s,s.next)<0?bt(s,e,s.next)>=0&&bt(s,s.prev,e)>=0:bt(s,e,s.prev)<0||bt(s,s.next,e)<0}function jf(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Iu(s,e){let t=ac(s.i,s.x,s.y),n=ac(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Eh(s,e,t,n){let i=ac(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Or(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ac(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ep(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var cc=class{static triangulate(e,t,n=2){return Bf(e,t,n)}},Ln=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Ah(e),Rh(n,e);let o=e.length;t.forEach(Ah);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,Rh(n,t[c]);let a=cc.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Ah(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Rh(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Tn=class s extends ct{constructor(e=new sn([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Ze(i,3)),this.setAttribute("uv",new Ze(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:f-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:tp,_,M=!1,R,S,L,F;m&&(_=m.getSpacedPoints(h),M=!0,d=!1,R=m.computeFrenetFrames(h,!1),S=new C,L=new C,F=new C),d||(p=0,f=0,x=0,g=0);let w=a.extractPoints(l),T=w.shape,U=w.holes;if(!Ln.isClockWise(T)){T=T.reverse();for(let N=0,b=U.length;N<b;N++){let Z=U[N];Ln.isClockWise(Z)&&(U[N]=Z.reverse())}}function ne(N){let Z=10000000000000001e-36,B=N[0];for(let Y=1;Y<=N.length;Y++){let K=Y%N.length,Q=N[K],he=Q.x-B.x,_e=Q.y-B.y,E=he*he+_e*_e,y=Math.max(Math.abs(Q.x),Math.abs(Q.y),Math.abs(B.x),Math.abs(B.y)),W=Z*y*y;if(E<=W){N.splice(K,1),Y--;continue}B=Q}}ne(T),U.forEach(ne);let ee=U.length,oe=T;for(let N=0;N<ee;N++){let b=U[N];T=T.concat(b)}function ae(N,b,Z){return b||tt("ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(b,Z)}let ge=T.length;function D(N,b,Z){let B,Y,K,Q=N.x-b.x,he=N.y-b.y,_e=Z.x-N.x,E=Z.y-N.y,y=Q*Q+he*he,W=Q*E-he*_e;if(Math.abs(W)>Number.EPSILON){let le=Math.sqrt(y),se=Math.sqrt(_e*_e+E*E),j=b.x-he/le,be=b.y+Q/le,ve=Z.x-E/se,Ce=Z.y+_e/se,Re=((ve-j)*E-(Ce-be)*_e)/(Q*E-he*_e);B=j+Q*Re-N.x,Y=be+he*Re-N.y;let xe=B*B+Y*Y;if(xe<=2)return new Se(B,Y);K=Math.sqrt(xe/2)}else{let le=!1;Q>Number.EPSILON?_e>Number.EPSILON&&(le=!0):Q<-Number.EPSILON?_e<-Number.EPSILON&&(le=!0):Math.sign(he)===Math.sign(E)&&(le=!0),le?(B=-he,Y=Q,K=Math.sqrt(y)):(B=Q,Y=he,K=Math.sqrt(y/2))}return new Se(B/K,Y/K)}let $=[];for(let N=0,b=oe.length,Z=b-1,B=N+1;N<b;N++,Z++,B++)Z===b&&(Z=0),B===b&&(B=0),$[N]=D(oe[N],oe[Z],oe[B]);let V=[],H,P=$.concat();for(let N=0,b=ee;N<b;N++){let Z=U[N];H=[];for(let B=0,Y=Z.length,K=Y-1,Q=B+1;B<Y;B++,K++,Q++)K===Y&&(K=0),Q===Y&&(Q=0),H[B]=D(Z[B],Z[K],Z[Q]);V.push(H),P=P.concat(H)}let X;if(p===0)X=Ln.triangulateShape(oe,U);else{let N=[],b=[];for(let Z=0;Z<p;Z++){let B=Z/p,Y=f*Math.cos(B*Math.PI/2),K=x*Math.sin(B*Math.PI/2)+g;for(let Q=0,he=oe.length;Q<he;Q++){let _e=ae(oe[Q],$[Q],K);ce(_e.x,_e.y,-Y),B===0&&N.push(_e)}for(let Q=0,he=ee;Q<he;Q++){let _e=U[Q];H=V[Q];let E=[];for(let y=0,W=_e.length;y<W;y++){let le=ae(_e[y],H[y],K);ce(le.x,le.y,-Y),B===0&&E.push(le)}B===0&&b.push(E)}}X=Ln.triangulateShape(N,b)}let fe=X.length,O=x+g;for(let N=0;N<ge;N++){let b=d?ae(T[N],P[N],O):T[N];M?(L.copy(R.normals[0]).multiplyScalar(b.x),S.copy(R.binormals[0]).multiplyScalar(b.y),F.copy(_[0]).add(L).add(S),ce(F.x,F.y,F.z)):ce(b.x,b.y,0)}for(let N=1;N<=h;N++)for(let b=0;b<ge;b++){let Z=d?ae(T[b],P[b],O):T[b];M?(L.copy(R.normals[N]).multiplyScalar(Z.x),S.copy(R.binormals[N]).multiplyScalar(Z.y),F.copy(_[N]).add(L).add(S),ce(F.x,F.y,F.z)):ce(Z.x,Z.y,u/h*N)}for(let N=p-1;N>=0;N--){let b=N/p,Z=f*Math.cos(b*Math.PI/2),B=x*Math.sin(b*Math.PI/2)+g;for(let Y=0,K=oe.length;Y<K;Y++){let Q=ae(oe[Y],$[Y],B);ce(Q.x,Q.y,u+Z)}for(let Y=0,K=U.length;Y<K;Y++){let Q=U[Y];H=V[Y];for(let he=0,_e=Q.length;he<_e;he++){let E=ae(Q[he],H[he],B);M?ce(E.x,E.y+_[h-1].y,_[h-1].x+Z):ce(E.x,E.y,u+Z)}}}I(),k();function I(){let N=i.length/3;if(d){let b=0,Z=ge*b;for(let B=0;B<fe;B++){let Y=X[B];me(Y[2]+Z,Y[1]+Z,Y[0]+Z)}b=h+p*2,Z=ge*b;for(let B=0;B<fe;B++){let Y=X[B];me(Y[0]+Z,Y[1]+Z,Y[2]+Z)}}else{for(let b=0;b<fe;b++){let Z=X[b];me(Z[2],Z[1],Z[0])}for(let b=0;b<fe;b++){let Z=X[b];me(Z[0]+ge*h,Z[1]+ge*h,Z[2]+ge*h)}}n.addGroup(N,i.length/3-N,0)}function k(){let N=i.length/3,b=0;re(oe,b),b+=oe.length;for(let Z=0,B=U.length;Z<B;Z++){let Y=U[Z];re(Y,b),b+=Y.length}n.addGroup(N,i.length/3-N,1)}function re(N,b){let Z=N.length;for(;--Z>=0;){let B=Z,Y=Z-1;Y<0&&(Y=N.length-1);for(let K=0,Q=h+p*2;K<Q;K++){let he=ge*K,_e=ge*(K+1),E=b+B+he,y=b+Y+he,W=b+Y+_e,le=b+B+_e;pe(E,y,W,le)}}}function ce(N,b,Z){c.push(N),c.push(b),c.push(Z)}function me(N,b,Z){z(N),z(b),z(Z);let B=i.length/3,Y=v.generateTopUV(n,i,B-3,B-2,B-1);G(Y[0]),G(Y[1]),G(Y[2])}function pe(N,b,Z,B){z(N),z(b),z(B),z(b),z(Z),z(B);let Y=i.length/3,K=v.generateSideWallUV(n,i,Y-6,Y-3,Y-2,Y-1);G(K[0]),G(K[1]),G(K[3]),G(K[1]),G(K[2]),G(K[3])}function z(N){i.push(c[N*3+0]),i.push(c[N*3+1]),i.push(c[N*3+2])}function G(N){r.push(N.x),r.push(N.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return np(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new ia[i.type]().fromJSON(i)),new s(n,e.options)}},tp={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new Se(r,o),new Se(a,c),new Se(l,h)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],x=e[i*3+2],g=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Se(o,1-c),new Se(l,1-u),new Se(d,1-x),new Se(g,1-m)]:[new Se(a,1-c),new Se(h,1-u),new Se(f,1-x),new Se(p,1-m)]}};function np(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var $i=class s extends Qo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Br=class s extends ct{constructor(e=[new Se(0,-.5),new Se(.5,0),new Se(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=je(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new C,d=new Se,f=new C,x=new C,g=new C,p=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(g.x,g.y,g.z);break;default:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),c.push(f.x,f.y,f.z),g.copy(x)}for(let v=0;v<=t;v++){let _=n+v*h*i,M=Math.sin(_),R=Math.cos(_);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*M,u.y=e[S].y,u.z=e[S].x*R,o.push(u.x,u.y,u.z),d.x=v/t,d.y=S/(e.length-1),a.push(d.x,d.y);let L=c[3*S+0]*M,F=c[3*S+1],w=c[3*S+0]*R;l.push(L,F,w)}}for(let v=0;v<t;v++)for(let _=0;_<e.length-1;_++){let M=_+v*e.length,R=M,S=M+e.length,L=M+e.length+1,F=M+1;r.push(R,S,F),r.push(L,F,S)}this.setIndex(r),this.setAttribute("position",new Ze(o,3)),this.setAttribute("uv",new Ze(a,2)),this.setAttribute("normal",new Ze(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var wn=class s extends ct{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,d=t/c,f=[],x=[],g=[],p=[];for(let m=0;m<h;m++){let v=m*d-o;for(let _=0;_<l;_++){let M=_*u-r;x.push(M,-v,0),g.push(0,0,1),p.push(_/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<a;v++){let _=v+l*m,M=v+l*(m+1),R=v+1+l*(m+1),S=v+1+l*m;f.push(_,M,S),f.push(M,R,S)}this.setIndex(f),this.setAttribute("position",new Ze(x,3)),this.setAttribute("normal",new Ze(g,3)),this.setAttribute("uv",new Ze(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var En=class s extends ct{constructor(e=new sn([new Se(0,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ze(i,3)),this.setAttribute("normal",new Ze(r,3)),this.setAttribute("uv",new Ze(o,2));function l(h){let u=i.length/3,d=h.extractPoints(t),f=d.shape,x=d.holes;Ln.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=x.length;p<m;p++){let v=x[p];Ln.isClockWise(v)===!0&&(x[p]=v.reverse())}let g=Ln.triangulateShape(f,x);for(let p=0,m=x.length;p<m;p++){let v=x[p];f=f.concat(v)}for(let p=0,m=f.length;p<m;p++){let v=f[p];i.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let p=0,m=g.length;p<m;p++){let v=g[p],_=v[0]+u,M=v[1]+u,R=v[2]+u;n.push(_,M,R),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return ip(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let o=t[e.shapes[i]];n.push(o)}return new s(n,e.curveSegments)}};function ip(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var yi=class s extends ct{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new C,d=new C,f=[],x=[],g=[],p=[];for(let m=0;m<=n;m++){let v=[],_=m/n,M=0;m===0&&o===0?M=.5/t:m===n&&c===Math.PI&&(M=-.5/t);for(let R=0;R<=t;R++){let S=R/t;u.x=-e*Math.cos(i+S*r)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(i+S*r)*Math.sin(o+_*a),x.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),p.push(S+M,1-_),v.push(l++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let _=h[m][v+1],M=h[m][v],R=h[m+1][v],S=h[m+1][v+1];(m!==0||o>0)&&f.push(_,M,S),(m!==n-1||c<Math.PI)&&f.push(M,R,S)}this.setIndex(f),this.setAttribute("position",new Ze(x,3)),this.setAttribute("normal",new Ze(g,3)),this.setAttribute("uv",new Ze(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var zr=class s extends ct{constructor(e=new Zi(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new C,c=new C,l=new Se,h=new C,u=[],d=[],f=[],x=[];g(),this.setIndex(x),this.setAttribute("position",new Ze(u,3)),this.setAttribute("normal",new Ze(d,3)),this.setAttribute("uv",new Ze(f,2));function g(){for(let _=0;_<t;_++)p(_);p(r===!1?t:0),v(),m()}function p(_){h=e.getPointAt(_/t,h);let M=o.normals[_],R=o.binormals[_];for(let S=0;S<=i;S++){let L=S/i*Math.PI*2,F=Math.sin(L),w=-Math.cos(L);c.x=w*M.x+F*R.x,c.y=w*M.y+F*R.y,c.z=w*M.z+F*R.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let _=1;_<=t;_++)for(let M=1;M<=i;M++){let R=(i+1)*(_-1)+(M-1),S=(i+1)*_+(M-1),L=(i+1)*_+M,F=(i+1)*(_-1)+M;x.push(R,S,F),x.push(S,L,F)}}function v(){for(let _=0;_<=t;_++)for(let M=0;M<=i;M++)l.x=_/t,l.y=M/i,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new ia[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Et=class extends Zt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ac,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zt=class extends Et{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ra=class extends Zt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},oa=class extends Zt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Vo(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function sp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function rp(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Ch(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function Pu(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var ei=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},aa=class extends ei{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ui,endingEnd:Ui}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ni:r=e,a=2*t-n;break;case mr:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ni:o=e,c=2*n-t;break;case mr:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(n-t)/(i-t),g=x*x,p=g*x,m=-d*p+2*d*g-d*x,v=(1+d)*p+(-1.5-2*d)*g+(-.5+d)*x+1,_=(-1-f)*p+(1.5+f)*g+.5*x,M=f*p-f*g;for(let R=0;R!==a;++R)r[R]=m*o[h+R]+v*o[l+R]+_*o[c+R]+M*o[u+R];return r}},Vr=class extends ei{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},ca=class extends ei{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Kt=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vo(t,this.TimeBufferType),this.values=Vo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Vo(e.times,Array),values:Vo(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Vr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new aa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Bi:t=this.InterpolantFactoryMethodDiscrete;break;case zi:t=this.InterpolantFactoryMethodLinear;break;case ko:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bi;case this.InterpolantFactoryMethodLinear:return zi;case this.InterpolantFactoryMethodSmooth:return ko}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){tt("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){tt("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&sp(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){tt("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ko,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let x=0;x!==n;++x){let g=t[u+x];if(g!==t[d+x]||g!==t[f+x]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Kt.prototype.ValueTypeName="";Kt.prototype.TimeBufferType=Float32Array;Kt.prototype.ValueBufferType=Float32Array;Kt.prototype.DefaultInterpolation=zi;var ti=class extends Kt{constructor(e,t,n){super(e,t,n)}};ti.prototype.ValueTypeName="bool";ti.prototype.ValueBufferType=Array;ti.prototype.DefaultInterpolation=Bi;ti.prototype.InterpolantFactoryMethodLinear=void 0;ti.prototype.InterpolantFactoryMethodSmooth=void 0;var kr=class extends Kt{constructor(e,t,n,i){super(e,t,n,i)}};kr.prototype.ValueTypeName="color";var Bn=class extends Kt{constructor(e,t,n,i){super(e,t,n,i)}};Bn.prototype.ValueTypeName="number";var la=class extends ei{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)Ye.slerpFlat(r,0,o,l-a,o,l,c);return r}},un=class extends Kt{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new la(this.times,this.values,this.getValueSize(),e)}};un.prototype.ValueTypeName="quaternion";un.prototype.InterpolantFactoryMethodSmooth=void 0;var ni=class extends Kt{constructor(e,t,n){super(e,t,n)}};ni.prototype.ValueTypeName="string";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=Bi;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var dn=class extends Kt{constructor(e,t,n,i){super(e,t,n,i)}};dn.prototype.ValueTypeName="vector";var ii=class{constructor(e="",t=-1,n=[],i=c0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ln(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(ap(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Kt.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=rp(c);c=Ch(c,1,h),l=Ch(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Bn(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(ke("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return tt("AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,x,g){if(f.length!==0){let p=[],m=[];Pu(f,p,m,x),p.length!==0&&g.push(new u(d,p,m))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},x;for(x=0;x<d.length;x++)if(d[x].morphTargets)for(let g=0;g<d[x].morphTargets.length;g++)f[d[x].morphTargets[g]]=-1;for(let g in f){let p=[],m=[];for(let v=0;v!==d[x].morphTargets.length;++v){let _=d[x];p.push(_.time),m.push(_.morphTarget===g?1:0)}i.push(new Bn(".morphTargetInfluence["+g+"]",p,m))}c=f.length*o}else{let f=".bones["+t[u].name+"]";n(dn,f+".position",d,"pos",i),n(un,f+".quaternion",d,"rot",i),n(dn,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function op(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Bn;case"vector":case"vector2":case"vector3":case"vector4":return dn;case"color":return kr;case"quaternion":return un;case"bool":case"boolean":return ti;case"string":return ni}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function ap(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=op(s.type);if(s.times===void 0){let t=[],n=[];Pu(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Dn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},ha=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],x=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Lu=new ha,zn=class{constructor(e){this.manager=e!==void 0?e:Lu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};zn.DEFAULT_MATERIAL_NAME="__DEFAULT";var $n={},lc=class extends Error{constructor(e,t){super(e),this.response=t}},Gs=class extends zn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Dn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if($n[e]!==void 0){$n[e].push({onLoad:t,onProgress:n,onError:i});return}$n[e]=[],$n[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=$n[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,x=f!==0,g=0,p=new ReadableStream({start(m){v();function v(){u.read().then(({done:_,value:M})=>{if(_)m.close();else{g+=M.byteLength;let R=new ProgressEvent("progress",{lengthComputable:x,loaded:g,total:f});for(let S=0,L=h.length;S<L;S++){let F=h[S];F.onProgress&&F.onProgress(R)}m.enqueue(M),v()}},_=>{m.error(_)})}}});return new Response(p)}else throw new lc(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(x=>f.decode(x))}}}).then(l=>{Dn.add(`file:${e}`,l);let h=$n[e];delete $n[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=$n[e];if(h===void 0)throw this.manager.itemError(e),l;delete $n[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var As=new WeakMap,ua=class extends zn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Dn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=As.get(o);u===void 0&&(u=[],As.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=Ps("img");function c(){h(),t&&t(this);let u=As.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}As.delete(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),Dn.remove(`image:${e}`);let d=As.get(this)||[];for(let f=0;f<d.length;f++){let x=d[f];x.onError&&x.onError(u)}As.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Dn.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Hr=class extends zn{constructor(e){super(e)}load(e,t,n,i){let r=new Ct,o=new ua(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Qi=class extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Gr=class extends Qi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ec=new $e,Ih=new C,Ph=new C,Wr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zs,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ih.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ih),Ph.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ph),t.updateMatrixWorld(),ec.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ec,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ec)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},hc=class extends Wr{constructor(){super(new Rt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Vi*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Xr=class extends Qi{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new hc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Lh=new $e,lr=new C,tc=new C,uc=class extends Wr{constructor(){super(new Rt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Se(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),lr.setFromMatrixPosition(e.matrixWorld),n.position.copy(lr),tc.copy(n.position),tc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(tc),n.updateMatrixWorld(),i.makeTranslation(-lr.x,-lr.y,-lr.z),Lh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lh,n.coordinateSystem,n.reversedDepth)}},qr=class extends Qi{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new uc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ji=class extends br{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},dc=class extends Wr{constructor(){super(new ji(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},es=class extends Qi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new dc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var si=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var nc=new WeakMap,Yr=class extends zn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ke("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ke("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Dn.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(nc.has(o)===!0)i&&i(nc.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Dn.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),nc.set(c,l),Dn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Dn.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var da=class extends Rt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var fa=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){Ye.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let o=this._workIndex*r;Ye.multiplyQuaternionsFlat(e,o,e,t,e,n),Ye.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},Nc="\\[\\]\\.:\\/",cp=new RegExp("["+Nc+"]","g"),Fc="[^"+Nc+"]",lp="[^"+Nc.replace("\\.","")+"]",hp=/((?:WC+[\/:])*)/.source.replace("WC",Fc),up=/(WCOD+)?/.source.replace("WCOD",lp),dp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fc),fp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fc),pp=new RegExp("^"+hp+up+dp+fp+"$"),mp=["material","materials","bones","map"],fc=class{constructor(e,t,n){let i=n||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ft=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(cp,"")}static parseTrackName(e){let t=pp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);mp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ft.Composite=fc;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pa=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:Ui,endingEnd:Ui};for(let l=0;l!==o;++l){let h=r[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=hu,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case du:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case c0:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,o=n===uu;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===lu){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=Ni,i.endingEnd=Ni):(e?i.endingStart=this.zeroSlopeAtStart?Ni:Ui:i.endingStart=mr,t?i.endingEnd=this.zeroSlopeAtEnd?Ni:Ui:i.endingEnd=mr)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}},xp=new Float32Array(1),Zr=class extends Nn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==r;++u){let d=i[u],f=d.name,x=h[f];if(x!==void 0)++x.referenceCount,o[u]=x;else{if(x=o[u],x!==void 0){x._cacheIndex===null&&(++x.referenceCount,this._addInactiveBinding(x,c,f));continue}let g=t&&t._propertyBindings[u].binding.parsedPath;x=new fa(ft.create(n,f,g),d.ValueTypeName,d.getValueSize()),++x.referenceCount,this._addInactiveBinding(x,c,f),o[u]=x}a[u].resultBuffer=x.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Vr(new Float32Array(2),new Float32Array(2),1,xp),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,o=typeof e=="string"?ii.findByName(i,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=c0),c!==void 0){let u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let h=new pa(this,o,t,n);return this._bindAction(h,l),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?ii.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};function Oc(s,e,t,n){let i=gp(n);switch(t){case Tc:return s*e;case Ca:return s*e/i.components*i.byteLength;case Ia:return s*e/i.components*i.byteLength;case Pa:return s*e*2/i.components*i.byteLength;case La:return s*e*2/i.components*i.byteLength;case wc:return s*e*3/i.components*i.byteLength;case rn:return s*e*4/i.components*i.byteLength;case Da:return s*e*4/i.components*i.byteLength;case $r:case Qr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case jr:case eo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Na:case Oa:return Math.max(s,16)*Math.max(e,8)/4;case Ua:case Fa:return Math.max(s,8)*Math.max(e,8)/2;case Ba:case za:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Va:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ka:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ha:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ga:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Wa:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case qa:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ya:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Za:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ka:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case $a:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Qa:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case ja:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case e0:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case t0:case n0:case i0:return Math.ceil(s/4)*Math.ceil(e/4)*16;case s0:case r0:return Math.ceil(s/4)*Math.ceil(e/4)*8;case o0:case a0:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gp(s){switch(s){case Rn:case vc:return{byteLength:1,components:1};case Xs:case Mc:case ss:return{byteLength:2,components:1};case Aa:case Ra:return{byteLength:2,components:4};case vi:case Ea:case fn:return{byteLength:4,components:1};case bc:case Sc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");function td(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function yp(s){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,x)=>f.start-x.start);let d=0;for(let f=1;f<u.length;f++){let x=u[d],g=u[f];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,x=u.length;f<x;f++){let g=u[f];s.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var vp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mp=`#ifdef USE_ALPHAHASH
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
#endif`,bp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ep=`#ifdef USE_AOMAP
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
#endif`,Ap=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rp=`#ifdef USE_BATCHING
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
#endif`,Cp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ip=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dp=`#ifdef USE_IRIDESCENCE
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
#endif`,Up=`#ifdef USE_BUMPMAP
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
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Gp=`#define PI 3.141592653589793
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
} // validated`,Wp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xp=`vec3 transformedNormal = objectNormal;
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
#endif`,qp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jp="gl_FragColor = linearToOutputTexel( gl_FragColor );",$p=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,e1=`#ifdef USE_ENVMAP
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
#endif`,t1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,n1=`#ifdef USE_ENVMAP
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
#endif`,i1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,s1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,r1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,o1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,a1=`#ifdef USE_GRADIENTMAP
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
}`,c1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,l1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,h1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,u1=`uniform bool receiveShadow;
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
#endif`,d1=`#ifdef USE_ENVMAP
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
#endif`,f1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,p1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,m1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,x1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,g1=`PhysicalMaterial material;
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
#endif`,_1=`uniform sampler2D dfgLUT;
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
}`,y1=`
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
#endif`,v1=`#if defined( RE_IndirectDiffuse )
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
#endif`,M1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,b1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,S1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,E1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,A1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,C1=`#if defined( USE_POINTS_UV )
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
#endif`,I1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,P1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,D1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,U1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N1=`#ifdef USE_MORPHTARGETS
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
#endif`,F1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,B1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,H1=`#ifdef USE_NORMALMAP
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
#endif`,G1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,W1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,X1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,q1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Y1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Z1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,K1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,J1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Q1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,j1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,em=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,im=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sm=`float getShadowMask() {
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
}`,rm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,om=`#ifdef USE_SKINNING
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
#endif`,am=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cm=`#ifdef USE_SKINNING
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
#endif`,lm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,um=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fm=`#ifdef USE_TRANSMISSION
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
#endif`,pm=`#ifdef USE_TRANSMISSION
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ym=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vm=`uniform sampler2D t2D;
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
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`#include <common>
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
}`,Em=`#if DEPTH_PACKING == 3200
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
}`,Am=`#define DISTANCE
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
}`,Rm=`#define DISTANCE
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
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Im=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pm=`uniform float scale;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Dm=`#include <common>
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
}`,Um=`uniform vec3 diffuse;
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
}`,Nm=`#define LAMBERT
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
}`,Fm=`#define LAMBERT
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
}`,Om=`#define MATCAP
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
}`,Bm=`#define MATCAP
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
}`,zm=`#define NORMAL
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
}`,Vm=`#define NORMAL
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
}`,km=`#define PHONG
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
}`,Hm=`#define PHONG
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
}`,Gm=`#define STANDARD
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
}`,Wm=`#define STANDARD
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
}`,Xm=`#define TOON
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
}`,qm=`#define TOON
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
}`,Ym=`uniform float size;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,Km=`#include <common>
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
}`,Jm=`uniform vec3 color;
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
}`,$m=`uniform float rotation;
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
}`,Qm=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:vp,alphahash_pars_fragment:Mp,alphamap_fragment:bp,alphamap_pars_fragment:Sp,alphatest_fragment:Tp,alphatest_pars_fragment:wp,aomap_fragment:Ep,aomap_pars_fragment:Ap,batching_pars_vertex:Rp,batching_vertex:Cp,begin_vertex:Ip,beginnormal_vertex:Pp,bsdfs:Lp,iridescence_fragment:Dp,bumpmap_pars_fragment:Up,clipping_planes_fragment:Np,clipping_planes_pars_fragment:Fp,clipping_planes_pars_vertex:Op,clipping_planes_vertex:Bp,color_fragment:zp,color_pars_fragment:Vp,color_pars_vertex:kp,color_vertex:Hp,common:Gp,cube_uv_reflection_fragment:Wp,defaultnormal_vertex:Xp,displacementmap_pars_vertex:qp,displacementmap_vertex:Yp,emissivemap_fragment:Zp,emissivemap_pars_fragment:Kp,colorspace_fragment:Jp,colorspace_pars_fragment:$p,envmap_fragment:Qp,envmap_common_pars_fragment:jp,envmap_pars_fragment:e1,envmap_pars_vertex:t1,envmap_physical_pars_fragment:d1,envmap_vertex:n1,fog_vertex:i1,fog_pars_vertex:s1,fog_fragment:r1,fog_pars_fragment:o1,gradientmap_pars_fragment:a1,lightmap_pars_fragment:c1,lights_lambert_fragment:l1,lights_lambert_pars_fragment:h1,lights_pars_begin:u1,lights_toon_fragment:f1,lights_toon_pars_fragment:p1,lights_phong_fragment:m1,lights_phong_pars_fragment:x1,lights_physical_fragment:g1,lights_physical_pars_fragment:_1,lights_fragment_begin:y1,lights_fragment_maps:v1,lights_fragment_end:M1,logdepthbuf_fragment:b1,logdepthbuf_pars_fragment:S1,logdepthbuf_pars_vertex:T1,logdepthbuf_vertex:w1,map_fragment:E1,map_pars_fragment:A1,map_particle_fragment:R1,map_particle_pars_fragment:C1,metalnessmap_fragment:I1,metalnessmap_pars_fragment:P1,morphinstance_vertex:L1,morphcolor_vertex:D1,morphnormal_vertex:U1,morphtarget_pars_vertex:N1,morphtarget_vertex:F1,normal_fragment_begin:O1,normal_fragment_maps:B1,normal_pars_fragment:z1,normal_pars_vertex:V1,normal_vertex:k1,normalmap_pars_fragment:H1,clearcoat_normal_fragment_begin:G1,clearcoat_normal_fragment_maps:W1,clearcoat_pars_fragment:X1,iridescence_pars_fragment:q1,opaque_fragment:Y1,packing:Z1,premultiplied_alpha_fragment:K1,project_vertex:J1,dithering_fragment:$1,dithering_pars_fragment:Q1,roughnessmap_fragment:j1,roughnessmap_pars_fragment:em,shadowmap_pars_fragment:tm,shadowmap_pars_vertex:nm,shadowmap_vertex:im,shadowmask_pars_fragment:sm,skinbase_vertex:rm,skinning_pars_vertex:om,skinning_vertex:am,skinnormal_vertex:cm,specularmap_fragment:lm,specularmap_pars_fragment:hm,tonemapping_fragment:um,tonemapping_pars_fragment:dm,transmission_fragment:fm,transmission_pars_fragment:pm,uv_pars_fragment:mm,uv_pars_vertex:xm,uv_vertex:gm,worldpos_vertex:_m,background_vert:ym,background_frag:vm,backgroundCube_vert:Mm,backgroundCube_frag:bm,cube_vert:Sm,cube_frag:Tm,depth_vert:wm,depth_frag:Em,distanceRGBA_vert:Am,distanceRGBA_frag:Rm,equirect_vert:Cm,equirect_frag:Im,linedashed_vert:Pm,linedashed_frag:Lm,meshbasic_vert:Dm,meshbasic_frag:Um,meshlambert_vert:Nm,meshlambert_frag:Fm,meshmatcap_vert:Om,meshmatcap_frag:Bm,meshnormal_vert:zm,meshnormal_frag:Vm,meshphong_vert:km,meshphong_frag:Hm,meshphysical_vert:Gm,meshphysical_frag:Wm,meshtoon_vert:Xm,meshtoon_frag:qm,points_vert:Ym,points_frag:Zm,shadow_vert:Km,shadow_frag:Jm,sprite_vert:$m,sprite_frag:Qm},Ie={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Hn={basic:{uniforms:Vt([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:Vt([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Fe(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:Vt([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:Vt([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:Vt([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Fe(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:Vt([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:Vt([Ie.points,Ie.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:Vt([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:Vt([Ie.common,Ie.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:Vt([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:Vt([Ie.sprite,Ie.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:Vt([Ie.common,Ie.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:Vt([Ie.lights,Ie.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Hn.physical={uniforms:Vt([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var l0={r:0,b:0,g:0},os=new Wt,jm=new $e;function e3(s,e,t,n,i,r,o){let a=new Fe(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function x(_){let M=_.isScene===!0?_.background:null;return M&&M.isTexture&&(M=(_.backgroundBlurriness>0?t:e).get(M)),M}function g(_){let M=!1,R=x(_);R===null?m(a,c):R&&R.isColor&&(m(R,1),M=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(_,M){let R=x(M);R&&(R.isCubeTexture||R.mapping===Jr)?(h===void 0&&(h=new Je(new xi(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:rs(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,L,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),os.copy(M.backgroundRotation),os.x*=-1,os.y*=-1,os.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(jm.makeRotationFromEuler(os)),h.material.toneMapped=st.getTransfer(R.colorSpace)!==ht,(u!==R||d!==R.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=R,d=R.version,f=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new Je(new wn(2,2),new hn({name:"BackgroundMaterial",uniforms:rs(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=st.getTransfer(R.colorSpace)!==ht,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||d!==R.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=R,d=R.version,f=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,M){_.getRGB(l0,Dc(s)),n.buffers.color.setClear(l0.r,l0.g,l0.b,M,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,M=1){a.set(_),c=M,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,m(a,c)},render:g,addToRenderList:p,dispose:v}}function t3(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(T,U,J,ne,ee){let oe=!1,ae=u(ne,J,U);r!==ae&&(r=ae,l(r.object)),oe=f(T,ne,J,ee),oe&&x(T,ne,J,ee),ee!==null&&e.update(ee,s.ELEMENT_ARRAY_BUFFER),(oe||o)&&(o=!1,M(T,U,J,ne),ee!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(ee).buffer))}function c(){return s.createVertexArray()}function l(T){return s.bindVertexArray(T)}function h(T){return s.deleteVertexArray(T)}function u(T,U,J){let ne=J.wireframe===!0,ee=n[T.id];ee===void 0&&(ee={},n[T.id]=ee);let oe=ee[U.id];oe===void 0&&(oe={},ee[U.id]=oe);let ae=oe[ne];return ae===void 0&&(ae=d(c()),oe[ne]=ae),ae}function d(T){let U=[],J=[],ne=[];for(let ee=0;ee<t;ee++)U[ee]=0,J[ee]=0,ne[ee]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:J,attributeDivisors:ne,object:T,attributes:{},index:null}}function f(T,U,J,ne){let ee=r.attributes,oe=U.attributes,ae=0,ge=J.getAttributes();for(let D in ge)if(ge[D].location>=0){let V=ee[D],H=oe[D];if(H===void 0&&(D==="instanceMatrix"&&T.instanceMatrix&&(H=T.instanceMatrix),D==="instanceColor"&&T.instanceColor&&(H=T.instanceColor)),V===void 0||V.attribute!==H||H&&V.data!==H.data)return!0;ae++}return r.attributesNum!==ae||r.index!==ne}function x(T,U,J,ne){let ee={},oe=U.attributes,ae=0,ge=J.getAttributes();for(let D in ge)if(ge[D].location>=0){let V=oe[D];V===void 0&&(D==="instanceMatrix"&&T.instanceMatrix&&(V=T.instanceMatrix),D==="instanceColor"&&T.instanceColor&&(V=T.instanceColor));let H={};H.attribute=V,V&&V.data&&(H.data=V.data),ee[D]=H,ae++}r.attributes=ee,r.attributesNum=ae,r.index=ne}function g(){let T=r.newAttributes;for(let U=0,J=T.length;U<J;U++)T[U]=0}function p(T){m(T,0)}function m(T,U){let J=r.newAttributes,ne=r.enabledAttributes,ee=r.attributeDivisors;J[T]=1,ne[T]===0&&(s.enableVertexAttribArray(T),ne[T]=1),ee[T]!==U&&(s.vertexAttribDivisor(T,U),ee[T]=U)}function v(){let T=r.newAttributes,U=r.enabledAttributes;for(let J=0,ne=U.length;J<ne;J++)U[J]!==T[J]&&(s.disableVertexAttribArray(J),U[J]=0)}function _(T,U,J,ne,ee,oe,ae){ae===!0?s.vertexAttribIPointer(T,U,J,ee,oe):s.vertexAttribPointer(T,U,J,ne,ee,oe)}function M(T,U,J,ne){g();let ee=ne.attributes,oe=J.getAttributes(),ae=U.defaultAttributeValues;for(let ge in oe){let D=oe[ge];if(D.location>=0){let $=ee[ge];if($===void 0&&(ge==="instanceMatrix"&&T.instanceMatrix&&($=T.instanceMatrix),ge==="instanceColor"&&T.instanceColor&&($=T.instanceColor)),$!==void 0){let V=$.normalized,H=$.itemSize,P=e.get($);if(P===void 0)continue;let X=P.buffer,fe=P.type,O=P.bytesPerElement,I=fe===s.INT||fe===s.UNSIGNED_INT||$.gpuType===Ea;if($.isInterleavedBufferAttribute){let k=$.data,re=k.stride,ce=$.offset;if(k.isInstancedInterleavedBuffer){for(let me=0;me<D.locationSize;me++)m(D.location+me,k.meshPerAttribute);T.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let me=0;me<D.locationSize;me++)p(D.location+me);s.bindBuffer(s.ARRAY_BUFFER,X);for(let me=0;me<D.locationSize;me++)_(D.location+me,H/D.locationSize,fe,V,re*O,(ce+H/D.locationSize*me)*O,I)}else{if($.isInstancedBufferAttribute){for(let k=0;k<D.locationSize;k++)m(D.location+k,$.meshPerAttribute);T.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let k=0;k<D.locationSize;k++)p(D.location+k);s.bindBuffer(s.ARRAY_BUFFER,X);for(let k=0;k<D.locationSize;k++)_(D.location+k,H/D.locationSize,fe,V,H*O,H/D.locationSize*k*O,I)}}else if(ae!==void 0){let V=ae[ge];if(V!==void 0)switch(V.length){case 2:s.vertexAttrib2fv(D.location,V);break;case 3:s.vertexAttrib3fv(D.location,V);break;case 4:s.vertexAttrib4fv(D.location,V);break;default:s.vertexAttrib1fv(D.location,V)}}}}v()}function R(){F();for(let T in n){let U=n[T];for(let J in U){let ne=U[J];for(let ee in ne)h(ne[ee].object),delete ne[ee];delete U[J]}delete n[T]}}function S(T){if(n[T.id]===void 0)return;let U=n[T.id];for(let J in U){let ne=U[J];for(let ee in ne)h(ne[ee].object),delete ne[ee];delete U[J]}delete n[T.id]}function L(T){for(let U in n){let J=n[U];if(J[T.id]===void 0)continue;let ne=J[T.id];for(let ee in ne)h(ne[ee].object),delete ne[ee];delete J[T.id]}}function F(){w(),o=!0,r!==i&&(r=i,l(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:F,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:S,releaseStatesOfProgram:L,initAttributes:g,enableAttribute:p,disableUnusedAttributes:v}}function n3(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let x=0;x<u;x++)f+=h[x];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<l.length;x++)o(l[x],h[x],d[x]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let x=0;for(let g=0;g<u;g++)x+=h[g]*d[g];t.update(x,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function i3(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(L){return!(L!==rn&&n.convert(L)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){let F=L===ss&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==Rn&&n.convert(L)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==fn&&!F)}function c(L){if(L==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(ke("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=x>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:M,vertexTextures:R,maxSamples:S}}function s3(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Pn,a=new Qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,g=u.clipIntersection,p=u.clipShadows,m=s.get(u);if(!i||x===null||x.length===0||r&&!p)r?h(null):l();else{let v=r?0:n,_=v*4,M=m.clippingState||null;c.value=M,M=h(x,d,_,f);for(let R=0;R!==_;++R)M[R]=t[R];m.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,x){let g=u!==null?u.length:0,p=null;if(g!==0){if(p=c.value,x!==!0||p===null){let m=f+g*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let _=0,M=f;_!==g;++_,M+=4)o.copy(u[_]).applyMatrix4(v,a),o.normal.toArray(p,M),p[M+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}function r3(s){let e=new WeakMap;function t(o,a){return a===Sa?o.mapping=ts:a===Ta&&(o.mapping=ns),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Sa||a===Ta)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ko(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Mi=4,Du=[.125,.215,.35,.446,.526,.582],cs=20,o3=256,no=new ji,Uu=new Fe,Bc=null,zc=0,Vc=0,kc=!1,a3=new C,u0=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=a3}=r;Bc=this._renderer.getRenderTarget(),zc=this._renderer.getActiveCubeFace(),Vc=this._renderer.getActiveMipmapLevel(),kc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ou(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Bc,zc,Vc),this._renderer.xr.enabled=kc,e.scissorTest=!1,Ks(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ts||e.mapping===ns?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Bc=this._renderer.getRenderTarget(),zc=this._renderer.getActiveCubeFace(),Vc=this._renderer.getActiveMipmapLevel(),kc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ut,minFilter:Ut,generateMipmaps:!1,type:ss,format:rn,colorSpace:Nt,depthBuffer:!1},i=Nu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nu(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=c3(r)),this._blurMaterial=h3(r,e,t),this._ggxMaterial=l3(r,e,t)}return i}_compileMaterial(e){let t=new Je(new ct,e);this._renderer.compile(t,no)}_sceneToCubeUV(e,t,n,i,r){let c=new Rt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Uu),u.toneMapping=ri,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Je(new xi,new tn({name:"PMREM.Background",side:Xt,depthWrite:!1,depthTest:!1})));let g=this._backgroundBox,p=g.material,m=!1,v=e.background;v?v.isColor&&(p.color.copy(v),e.background=null,m=!0):(p.color.copy(Uu),m=!0);for(let _=0;_<6;_++){let M=_%3;M===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[_],r.y,r.z)):M===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[_]));let R=this._cubeSize;Ks(i,M*R,_>2?R:0,R,R),u.setRenderTarget(i),m&&u.render(g,c),u.render(e,c)}u.toneMapping=f,u.autoClear=d,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ts||e.mapping===ns;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ou()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fu());let r=i?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Ks(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,no)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodMeshes.length;for(let r=1;r<i;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let i=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let c=o.uniforms,l=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(l*l-h*h),d=.05+l*.95,f=u*d,{_lodMax:x}=this,g=this._sizeLods[n],p=3*g*(n>x-Mi?n-x+Mi:0),m=4*(this._cubeSize-g);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=x-t,Ks(r,p,m,3*g,2*g),i.setRenderTarget(r),i.render(a,no),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=x-n,Ks(e,p,m,3*g,2*g),i.setRenderTarget(e),i.render(a,no)}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&tt("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[i];u.material=l;let d=l.uniforms,f=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*cs-1),g=r/x,p=isFinite(r)?1+Math.floor(h*g):cs;p>cs&&ke(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${cs}`);let m=[],v=0;for(let L=0;L<cs;++L){let F=L/g,w=Math.exp(-F*F/2);m.push(w),L===0?v+=w:L<p&&(v+=2*w)}for(let L=0;L<m.length;L++)m[L]=m[L]/v;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=x,d.mipInt.value=_-n;let M=this._sizeLods[i],R=3*M*(i>_-Mi?i-_+Mi:0),S=4*(this._cubeSize-M);Ks(t,R,S,3*M,2*M),c.setRenderTarget(t),c.render(u,no)}};function c3(s){let e=[],t=[],n=[],i=s,r=s-Mi+1+Du.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>s-Mi?c=Du[o-s+Mi-1]:o===0&&(c=0),t.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,x=6,g=3,p=2,m=1,v=new Float32Array(g*x*f),_=new Float32Array(p*x*f),M=new Float32Array(m*x*f);for(let S=0;S<f;S++){let L=S%3*2/3-1,F=S>2?0:-1,w=[L,F,0,L+2/3,F,0,L+2/3,F+1,0,L,F,0,L+2/3,F+1,0,L,F+1,0];v.set(w,g*x*S),_.set(d,p*x*S);let T=[S,S,S,S,S,S];M.set(T,m*x*S)}let R=new ct;R.setAttribute("position",new St(v,g)),R.setAttribute("uv",new St(_,p)),R.setAttribute("faceIndex",new St(M,m)),n.push(new Je(R,null)),i>Mi&&i--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Nu(s,e,t){let n=new Fn(s,e,t);return n.texture.mapping=Jr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ks(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function l3(s,e,t){return new hn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:o3,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:f0(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function h3(s,e,t){let n=new Float32Array(cs),i=new C(0,1,0);return new hn({name:"SphericalGaussianBlur",defines:{n:cs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:f0(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function Fu(){return new hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:f0(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function Ou(){return new hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:f0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:kn,depthTest:!1,depthWrite:!1})}function f0(){return`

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
	`}function u3(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Sa||c===Ta,h=c===ts||c===ns;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new u0(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new u0(s)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function d3(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ds("WebGLRenderer: "+n+" extension not supported."),i}}}function f3(s,e,t,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],s.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,x=u.attributes.position,g=0;if(f!==null){let v=f.array;g=f.version;for(let _=0,M=v.length;_<M;_+=3){let R=v[_+0],S=v[_+1],L=v[_+2];d.push(R,S,S,L,L,R)}}else if(x!==void 0){let v=x.array;g=x.version;for(let _=0,M=v.length/3-1;_<M;_+=3){let R=_+0,S=_+1,L=_+2;d.push(R,S,S,L,L,R)}}else return;let p=new(Pc(d)?Mr:Hi)(d,1);p.version=g;let m=r.get(u);m&&e.remove(m),r.set(u,p)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function p3(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,x){x!==0&&(s.drawElementsInstanced(n,f,r,d*o,x),t.update(f,n,x))}function h(d,f,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,x);let p=0;for(let m=0;m<x;m++)p+=f[m];t.update(p,n,1)}function u(d,f,x,g){if(x===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)l(d[m]/o,f[m],g[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,g,0,x);let m=0;for(let v=0;v<x;v++)m+=f[v]*g[v];t.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function m3(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:tt("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function x3(s,e,t){let n=new WeakMap,i=new at;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let w=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;f===!0&&(_=1),x===!0&&(_=2),g===!0&&(_=3);let M=a.attributes.position.count*_,R=1;M>e.maxTextureSize&&(R=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let S=new Float32Array(M*R*4*u),L=new yr(S,M,R,u);L.type=fn,L.needsUpdate=!0;let F=_*4;for(let T=0;T<u;T++){let U=p[T],J=m[T],ne=v[T],ee=M*R*4*T;for(let oe=0;oe<U.count;oe++){let ae=oe*F;f===!0&&(i.fromBufferAttribute(U,oe),S[ee+ae+0]=i.x,S[ee+ae+1]=i.y,S[ee+ae+2]=i.z,S[ee+ae+3]=0),x===!0&&(i.fromBufferAttribute(J,oe),S[ee+ae+4]=i.x,S[ee+ae+5]=i.y,S[ee+ae+6]=i.z,S[ee+ae+7]=0),g===!0&&(i.fromBufferAttribute(ne,oe),S[ee+ae+8]=i.x,S[ee+ae+9]=i.y,S[ee+ae+10]=i.z,S[ee+ae+11]=ne.itemSize===4?i.w:1)}}d={count:u,texture:L,size:new Se(M,R)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let g=0;g<l.length;g++)f+=l[g];let x=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",x),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function g3(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var nd=new Ct,Bu=new Rr(1,1),id=new yr,sd=new Yo,rd=new Sr,zu=[],Vu=[],ku=new Float32Array(16),Hu=new Float32Array(9),Gu=new Float32Array(4);function $s(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=zu[i];if(r===void 0&&(r=new Float32Array(i),zu[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function It(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Pt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function p0(s,e){let t=Vu[e];t===void 0&&(t=new Int32Array(e),Vu[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function _3(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function y3(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;s.uniform2fv(this.addr,e),Pt(t,e)}}function v3(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;s.uniform3fv(this.addr,e),Pt(t,e)}}function M3(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;s.uniform4fv(this.addr,e),Pt(t,e)}}function b3(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(It(t,n))return;Gu.set(n),s.uniformMatrix2fv(this.addr,!1,Gu),Pt(t,n)}}function S3(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(It(t,n))return;Hu.set(n),s.uniformMatrix3fv(this.addr,!1,Hu),Pt(t,n)}}function T3(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(It(t,n))return;ku.set(n),s.uniformMatrix4fv(this.addr,!1,ku),Pt(t,n)}}function w3(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function E3(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;s.uniform2iv(this.addr,e),Pt(t,e)}}function A3(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;s.uniform3iv(this.addr,e),Pt(t,e)}}function R3(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;s.uniform4iv(this.addr,e),Pt(t,e)}}function C3(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function I3(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;s.uniform2uiv(this.addr,e),Pt(t,e)}}function P3(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;s.uniform3uiv(this.addr,e),Pt(t,e)}}function L3(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;s.uniform4uiv(this.addr,e),Pt(t,e)}}function D3(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Bu.compareFunction=Rc,r=Bu):r=nd,t.setTexture2D(e||r,i)}function U3(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||sd,i)}function N3(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||rd,i)}function F3(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||id,i)}function O3(s){switch(s){case 5126:return _3;case 35664:return y3;case 35665:return v3;case 35666:return M3;case 35674:return b3;case 35675:return S3;case 35676:return T3;case 5124:case 35670:return w3;case 35667:case 35671:return E3;case 35668:case 35672:return A3;case 35669:case 35673:return R3;case 5125:return C3;case 36294:return I3;case 36295:return P3;case 36296:return L3;case 35678:case 36198:case 36298:case 36306:case 35682:return D3;case 35679:case 36299:case 36307:return U3;case 35680:case 36300:case 36308:case 36293:return N3;case 36289:case 36303:case 36311:case 36292:return F3}}function B3(s,e){s.uniform1fv(this.addr,e)}function z3(s,e){let t=$s(e,this.size,2);s.uniform2fv(this.addr,t)}function V3(s,e){let t=$s(e,this.size,3);s.uniform3fv(this.addr,t)}function k3(s,e){let t=$s(e,this.size,4);s.uniform4fv(this.addr,t)}function H3(s,e){let t=$s(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function G3(s,e){let t=$s(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function W3(s,e){let t=$s(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function X3(s,e){s.uniform1iv(this.addr,e)}function q3(s,e){s.uniform2iv(this.addr,e)}function Y3(s,e){s.uniform3iv(this.addr,e)}function Z3(s,e){s.uniform4iv(this.addr,e)}function K3(s,e){s.uniform1uiv(this.addr,e)}function J3(s,e){s.uniform2uiv(this.addr,e)}function $3(s,e){s.uniform3uiv(this.addr,e)}function Q3(s,e){s.uniform4uiv(this.addr,e)}function j3(s,e,t){let n=this.cache,i=e.length,r=p0(t,i);It(n,r)||(s.uniform1iv(this.addr,r),Pt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||nd,r[o])}function e2(s,e,t){let n=this.cache,i=e.length,r=p0(t,i);It(n,r)||(s.uniform1iv(this.addr,r),Pt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||sd,r[o])}function t2(s,e,t){let n=this.cache,i=e.length,r=p0(t,i);It(n,r)||(s.uniform1iv(this.addr,r),Pt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||rd,r[o])}function n2(s,e,t){let n=this.cache,i=e.length,r=p0(t,i);It(n,r)||(s.uniform1iv(this.addr,r),Pt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||id,r[o])}function i2(s){switch(s){case 5126:return B3;case 35664:return z3;case 35665:return V3;case 35666:return k3;case 35674:return H3;case 35675:return G3;case 35676:return W3;case 5124:case 35670:return X3;case 35667:case 35671:return q3;case 35668:case 35672:return Y3;case 35669:case 35673:return Z3;case 5125:return K3;case 36294:return J3;case 36295:return $3;case 36296:return Q3;case 35678:case 36198:case 36298:case 36306:case 35682:return j3;case 35679:case 36299:case 36307:return e2;case 35680:case 36300:case 36308:case 36293:return t2;case 36289:case 36303:case 36311:case 36292:return n2}}var Gc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=O3(t.type)}},Wc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=i2(t.type)}},Xc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Hc=/(\w+)(\])?(\[|\.)?/g;function Wu(s,e){s.seq.push(e),s.map[e.id]=e}function s2(s,e,t){let n=s.name,i=n.length;for(Hc.lastIndex=0;;){let r=Hc.exec(n),o=Hc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Wu(t,l===void 0?new Gc(a,s,e):new Wc(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new Xc(a),Wu(t,u)),t=u}}}var Js=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);s2(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Xu(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var r2=37297,o2=0;function a2(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var qu=new Qe;function c2(s){st._getMatrix(qu,st.workingColorSpace,s);let e=`mat3( ${qu.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(s)){case xr:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Yu(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+a2(s.getShaderSource(e),a)}else return r}function l2(s,e){let t=c2(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function h2(s,e){let t;switch(e){case nu:t="Linear";break;case iu:t="Reinhard";break;case su:t="Cineon";break;case ba:t="ACESFilmic";break;case ou:t="AgX";break;case au:t="Neutral";break;case ru:t="Custom";break;default:ke("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var h0=new C;function u2(){st.getLuminanceCoefficients(h0);let s=h0.x.toFixed(4),e=h0.y.toFixed(4),t=h0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function d2(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(io).join(`
`)}function f2(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function p2(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function io(s){return s!==""}function Zu(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ku(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var m2=/^[ \t]*#include +<([\w\d./]+)>/gm;function qc(s){return s.replace(m2,g2)}var x2=new Map;function g2(s,e){let t=et[e];if(t===void 0){let n=x2.get(e);if(n!==void 0)t=et[n],ke('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return qc(t)}var _2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ju(s){return s.replace(_2,y2)}function y2(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function $u(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function v2(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Kr?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Nh?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Vn&&(e="SHADOWMAP_TYPE_VSM"),e}function M2(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ts:case ns:e="ENVMAP_TYPE_CUBE";break;case Jr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function b2(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===ns&&(e="ENVMAP_MODE_REFRACTION"),e}function S2(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case _c:e="ENVMAP_BLENDING_MULTIPLY";break;case eu:e="ENVMAP_BLENDING_MIX";break;case tu:e="ENVMAP_BLENDING_ADD";break}return e}function T2(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function w2(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=v2(t),l=M2(t),h=b2(t),u=S2(t),d=T2(t),f=d2(t),x=f2(r),g=i.createProgram(),p,m,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(io).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(io).join(`
`),m.length>0&&(m+=`
`)):(p=[$u(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(io).join(`
`),m=[$u(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ri?"#define TONE_MAPPING":"",t.toneMapping!==ri?et.tonemapping_pars_fragment:"",t.toneMapping!==ri?h2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,l2("linearToOutputTexel",t.outputColorSpace),u2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(io).join(`
`)),o=qc(o),o=Zu(o,t),o=Ku(o,t),a=qc(a),a=Zu(a,t),a=Ku(a,t),o=Ju(o),a=Ju(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=v+p+o,M=v+m+a,R=Xu(i,i.VERTEX_SHADER,_),S=Xu(i,i.FRAGMENT_SHADER,M);i.attachShader(g,R),i.attachShader(g,S),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function L(U){if(s.debug.checkShaderErrors){let J=i.getProgramInfoLog(g)||"",ne=i.getShaderInfoLog(R)||"",ee=i.getShaderInfoLog(S)||"",oe=J.trim(),ae=ne.trim(),ge=ee.trim(),D=!0,$=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(D=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,R,S);else{let V=Yu(i,R,"vertex"),H=Yu(i,S,"fragment");tt("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+oe+`
`+V+`
`+H)}else oe!==""?ke("WebGLProgram: Program Info Log:",oe):(ae===""||ge==="")&&($=!1);$&&(U.diagnostics={runnable:D,programLog:oe,vertexShader:{log:ae,prefix:p},fragmentShader:{log:ge,prefix:m}})}i.deleteShader(R),i.deleteShader(S),F=new Js(i,g),w=p2(i,g)}let F;this.getUniforms=function(){return F===void 0&&L(this),F};let w;this.getAttributes=function(){return w===void 0&&L(this),w};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(g,r2)),T},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=o2++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=R,this.fragmentShader=S,this}var E2=0,Yc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Zc(e),t.set(e,n)),n}},Zc=class{constructor(e){this.id=E2++,this.code=e,this.usedTimes=0}};function A2(s,e,t,n,i,r,o){let a=new vr,c=new Yc,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return l.add(w),w===0?"uv":`uv${w}`}function p(w,T,U,J,ne){let ee=J.fog,oe=ne.geometry,ae=w.isMeshStandardMaterial?J.environment:null,ge=(w.isMeshStandardMaterial?t:e).get(w.envMap||ae),D=ge&&ge.mapping===Jr?ge.image.height:null,$=x[w.type];w.precision!==null&&(f=i.getMaxPrecision(w.precision),f!==w.precision&&ke("WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let V=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,H=V!==void 0?V.length:0,P=0;oe.morphAttributes.position!==void 0&&(P=1),oe.morphAttributes.normal!==void 0&&(P=2),oe.morphAttributes.color!==void 0&&(P=3);let X,fe,O,I;if($){let ut=Hn[$];X=ut.vertexShader,fe=ut.fragmentShader}else X=w.vertexShader,fe=w.fragmentShader,c.update(w),O=c.getVertexShaderID(w),I=c.getFragmentShaderID(w);let k=s.getRenderTarget(),re=s.state.buffers.depth.getReversed(),ce=ne.isInstancedMesh===!0,me=ne.isBatchedMesh===!0,pe=!!w.map,z=!!w.matcap,G=!!ge,N=!!w.aoMap,b=!!w.lightMap,Z=!!w.bumpMap,B=!!w.normalMap,Y=!!w.displacementMap,K=!!w.emissiveMap,Q=!!w.metalnessMap,he=!!w.roughnessMap,_e=w.anisotropy>0,E=w.clearcoat>0,y=w.dispersion>0,W=w.iridescence>0,le=w.sheen>0,se=w.transmission>0,j=_e&&!!w.anisotropyMap,be=E&&!!w.clearcoatMap,ve=E&&!!w.clearcoatNormalMap,Ce=E&&!!w.clearcoatRoughnessMap,Re=W&&!!w.iridescenceMap,xe=W&&!!w.iridescenceThicknessMap,Me=le&&!!w.sheenColorMap,Ue=le&&!!w.sheenRoughnessMap,Ve=!!w.specularMap,Le=!!w.specularColorMap,Xe=!!w.specularIntensityMap,q=se&&!!w.transmissionMap,Pe=se&&!!w.thicknessMap,Ee=!!w.gradientMap,Ae=!!w.alphaMap,Te=w.alphaTest>0,ye=!!w.alphaHash,Oe=!!w.extensions,Ke=ri;w.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Ke=s.toneMapping);let _t={shaderID:$,shaderType:w.type,shaderName:w.name,vertexShader:X,fragmentShader:fe,defines:w.defines,customVertexShaderID:O,customFragmentShaderID:I,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:me,batchingColor:me&&ne._colorsTexture!==null,instancing:ce,instancingColor:ce&&ne.instanceColor!==null,instancingMorph:ce&&ne.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:k===null?s.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Nt,alphaToCoverage:!!w.alphaToCoverage,map:pe,matcap:z,envMap:G,envMapMode:G&&ge.mapping,envMapCubeUVHeight:D,aoMap:N,lightMap:b,bumpMap:Z,normalMap:B,displacementMap:d&&Y,emissiveMap:K,normalMapObjectSpace:B&&w.normalMapType===mu,normalMapTangentSpace:B&&w.normalMapType===Ac,metalnessMap:Q,roughnessMap:he,anisotropy:_e,anisotropyMap:j,clearcoat:E,clearcoatMap:be,clearcoatNormalMap:ve,clearcoatRoughnessMap:Ce,dispersion:y,iridescence:W,iridescenceMap:Re,iridescenceThicknessMap:xe,sheen:le,sheenColorMap:Me,sheenRoughnessMap:Ue,specularMap:Ve,specularColorMap:Le,specularIntensityMap:Xe,transmission:se,transmissionMap:q,thicknessMap:Pe,gradientMap:Ee,opaque:w.transparent===!1&&w.blending===Fi&&w.alphaToCoverage===!1,alphaMap:Ae,alphaTest:Te,alphaHash:ye,combine:w.combine,mapUv:pe&&g(w.map.channel),aoMapUv:N&&g(w.aoMap.channel),lightMapUv:b&&g(w.lightMap.channel),bumpMapUv:Z&&g(w.bumpMap.channel),normalMapUv:B&&g(w.normalMap.channel),displacementMapUv:Y&&g(w.displacementMap.channel),emissiveMapUv:K&&g(w.emissiveMap.channel),metalnessMapUv:Q&&g(w.metalnessMap.channel),roughnessMapUv:he&&g(w.roughnessMap.channel),anisotropyMapUv:j&&g(w.anisotropyMap.channel),clearcoatMapUv:be&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:ve&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&g(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&g(w.sheenRoughnessMap.channel),specularMapUv:Ve&&g(w.specularMap.channel),specularColorMapUv:Le&&g(w.specularColorMap.channel),specularIntensityMapUv:Xe&&g(w.specularIntensityMap.channel),transmissionMapUv:q&&g(w.transmissionMap.channel),thicknessMapUv:Pe&&g(w.thicknessMap.channel),alphaMapUv:Ae&&g(w.alphaMap.channel),vertexTangents:!!oe.attributes.tangent&&(B||_e),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,pointsUvs:ne.isPoints===!0&&!!oe.attributes.uv&&(pe||Ae),fog:!!ee,useFog:w.fog===!0,fogExp2:!!ee&&ee.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:re,skinning:ne.isSkinnedMesh===!0,morphTargets:oe.morphAttributes.position!==void 0,morphNormals:oe.morphAttributes.normal!==void 0,morphColors:oe.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:P,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&U.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ke,decodeVideoTexture:pe&&w.map.isVideoTexture===!0&&st.getTransfer(w.map.colorSpace)===ht,decodeVideoTextureEmissive:K&&w.emissiveMap.isVideoTexture===!0&&st.getTransfer(w.emissiveMap.colorSpace)===ht,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Jt,flipSided:w.side===Xt,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Oe&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&w.extensions.multiDraw===!0||me)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return _t.vertexUv1s=l.has(1),_t.vertexUv2s=l.has(2),_t.vertexUv3s=l.has(3),l.clear(),_t}function m(w){let T=[];if(w.shaderID?T.push(w.shaderID):(T.push(w.customVertexShaderID),T.push(w.customFragmentShaderID)),w.defines!==void 0)for(let U in w.defines)T.push(U),T.push(w.defines[U]);return w.isRawShaderMaterial===!1&&(v(T,w),_(T,w),T.push(s.outputColorSpace)),T.push(w.customProgramCacheKey),T.join()}function v(w,T){w.push(T.precision),w.push(T.outputColorSpace),w.push(T.envMapMode),w.push(T.envMapCubeUVHeight),w.push(T.mapUv),w.push(T.alphaMapUv),w.push(T.lightMapUv),w.push(T.aoMapUv),w.push(T.bumpMapUv),w.push(T.normalMapUv),w.push(T.displacementMapUv),w.push(T.emissiveMapUv),w.push(T.metalnessMapUv),w.push(T.roughnessMapUv),w.push(T.anisotropyMapUv),w.push(T.clearcoatMapUv),w.push(T.clearcoatNormalMapUv),w.push(T.clearcoatRoughnessMapUv),w.push(T.iridescenceMapUv),w.push(T.iridescenceThicknessMapUv),w.push(T.sheenColorMapUv),w.push(T.sheenRoughnessMapUv),w.push(T.specularMapUv),w.push(T.specularColorMapUv),w.push(T.specularIntensityMapUv),w.push(T.transmissionMapUv),w.push(T.thicknessMapUv),w.push(T.combine),w.push(T.fogExp2),w.push(T.sizeAttenuation),w.push(T.morphTargetsCount),w.push(T.morphAttributeCount),w.push(T.numDirLights),w.push(T.numPointLights),w.push(T.numSpotLights),w.push(T.numSpotLightMaps),w.push(T.numHemiLights),w.push(T.numRectAreaLights),w.push(T.numDirLightShadows),w.push(T.numPointLightShadows),w.push(T.numSpotLightShadows),w.push(T.numSpotLightShadowsWithMaps),w.push(T.numLightProbes),w.push(T.shadowMapType),w.push(T.toneMapping),w.push(T.numClippingPlanes),w.push(T.numClipIntersection),w.push(T.depthPacking)}function _(w,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),T.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),w.push(a.mask)}function M(w){let T=x[w.type],U;if(T){let J=Hn[T];U=Eu.clone(J.uniforms)}else U=w.uniforms;return U}function R(w,T){let U;for(let J=0,ne=h.length;J<ne;J++){let ee=h[J];if(ee.cacheKey===T){U=ee,++U.usedTimes;break}}return U===void 0&&(U=new w2(s,T,w,r),h.push(U)),U}function S(w){if(--w.usedTimes===0){let T=h.indexOf(w);h[T]=h[h.length-1],h.pop(),w.destroy()}}function L(w){c.remove(w)}function F(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:M,acquireProgram:R,releaseProgram:S,releaseShaderCache:L,programs:h,dispose:F}}function R2(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function C2(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Qu(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function ju(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,x,g,p){let m=s[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:x,renderOrder:u.renderOrder,z:g,group:p},s[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=x,m.renderOrder=u.renderOrder,m.z=g,m.group=p),e++,m}function a(u,d,f,x,g,p){let m=o(u,d,f,x,g,p);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):t.push(m)}function c(u,d,f,x,g,p){let m=o(u,d,f,x,g,p);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):t.unshift(m)}function l(u,d){t.length>1&&t.sort(u||C2),n.length>1&&n.sort(d||Qu),i.length>1&&i.sort(d||Qu)}function h(){for(let u=e,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function I2(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new ju,s.set(n,[o])):i>=r.length?(o=new ju,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function P2(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Fe};break;case"SpotLight":t={position:new C,direction:new C,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new C,halfWidth:new C,halfHeight:new C};break}return s[e.id]=t,t}}}function L2(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var D2=0;function U2(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function N2(s){let e=new P2,t=L2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new C);let i=new C,r=new $e,o=new $e;function a(l){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,x=0,g=0,p=0,m=0,v=0,_=0,M=0,R=0,S=0,L=0;l.sort(U2);for(let w=0,T=l.length;w<T;w++){let U=l[w],J=U.color,ne=U.intensity,ee=U.distance,oe=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)h+=J.r*ne,u+=J.g*ne,d+=J.b*ne;else if(U.isLightProbe){for(let ae=0;ae<9;ae++)n.probe[ae].addScaledVector(U.sh.coefficients[ae],ne);L++}else if(U.isDirectionalLight){let ae=e.get(U);if(ae.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let ge=U.shadow,D=t.get(U);D.shadowIntensity=ge.intensity,D.shadowBias=ge.bias,D.shadowNormalBias=ge.normalBias,D.shadowRadius=ge.radius,D.shadowMapSize=ge.mapSize,n.directionalShadow[f]=D,n.directionalShadowMap[f]=oe,n.directionalShadowMatrix[f]=U.shadow.matrix,v++}n.directional[f]=ae,f++}else if(U.isSpotLight){let ae=e.get(U);ae.position.setFromMatrixPosition(U.matrixWorld),ae.color.copy(J).multiplyScalar(ne),ae.distance=ee,ae.coneCos=Math.cos(U.angle),ae.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),ae.decay=U.decay,n.spot[g]=ae;let ge=U.shadow;if(U.map&&(n.spotLightMap[R]=U.map,R++,ge.updateMatrices(U),U.castShadow&&S++),n.spotLightMatrix[g]=ge.matrix,U.castShadow){let D=t.get(U);D.shadowIntensity=ge.intensity,D.shadowBias=ge.bias,D.shadowNormalBias=ge.normalBias,D.shadowRadius=ge.radius,D.shadowMapSize=ge.mapSize,n.spotShadow[g]=D,n.spotShadowMap[g]=oe,M++}g++}else if(U.isRectAreaLight){let ae=e.get(U);ae.color.copy(J).multiplyScalar(ne),ae.halfWidth.set(U.width*.5,0,0),ae.halfHeight.set(0,U.height*.5,0),n.rectArea[p]=ae,p++}else if(U.isPointLight){let ae=e.get(U);if(ae.color.copy(U.color).multiplyScalar(U.intensity),ae.distance=U.distance,ae.decay=U.decay,U.castShadow){let ge=U.shadow,D=t.get(U);D.shadowIntensity=ge.intensity,D.shadowBias=ge.bias,D.shadowNormalBias=ge.normalBias,D.shadowRadius=ge.radius,D.shadowMapSize=ge.mapSize,D.shadowCameraNear=ge.camera.near,D.shadowCameraFar=ge.camera.far,n.pointShadow[x]=D,n.pointShadowMap[x]=oe,n.pointShadowMatrix[x]=U.shadow.matrix,_++}n.point[x]=ae,x++}else if(U.isHemisphereLight){let ae=e.get(U);ae.skyColor.copy(U.color).multiplyScalar(ne),ae.groundColor.copy(U.groundColor).multiplyScalar(ne),n.hemi[m]=ae,m++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let F=n.hash;(F.directionalLength!==f||F.pointLength!==x||F.spotLength!==g||F.rectAreaLength!==p||F.hemiLength!==m||F.numDirectionalShadows!==v||F.numPointShadows!==_||F.numSpotShadows!==M||F.numSpotMaps!==R||F.numLightProbes!==L)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=p,n.point.length=x,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=M+R-S,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=L,F.directionalLength=f,F.pointLength=x,F.spotLength=g,F.rectAreaLength=p,F.hemiLength=m,F.numDirectionalShadows=v,F.numPointShadows=_,F.numSpotShadows=M,F.numSpotMaps=R,F.numLightProbes=L,n.version=D2++)}function c(l,h){let u=0,d=0,f=0,x=0,g=0,p=h.matrixWorldInverse;for(let m=0,v=l.length;m<v;m++){let _=l[m];if(_.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(p),u++}else if(_.isSpotLight){let M=n.spot[f];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(p),f++}else if(_.isRectAreaLight){let M=n.rectArea[x];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(p),o.identity(),r.copy(_.matrixWorld),r.premultiply(p),o.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(p),d++}else if(_.isHemisphereLight){let M=n.hemi[g];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(p),g++}}}return{setup:a,setupView:c,state:n}}function ed(s){let e=new N2(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function F2(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new ed(s),e.set(i,[a])):r>=o.length?(a=new ed(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var O2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B2=`uniform sampler2D shadow_pass;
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
}`;function z2(s,e,t){let n=new zs,i=new Se,r=new Se,o=new at,a=new ra({depthPacking:pu}),c=new oa,l={},h=t.maxTextureSize,u={[bn]:Xt,[Xt]:bn,[Jt]:Jt},d=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:O2,fragmentShader:B2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new ct;x.setAttribute("position",new St(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Je(x,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kr;let m=this.type;this.render=function(S,L,F){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;let w=s.getRenderTarget(),T=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),J=s.state;J.setBlending(kn),J.buffers.depth.getReversed()===!0?J.buffers.color.setClear(0,0,0,0):J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let ne=m!==Vn&&this.type===Vn,ee=m===Vn&&this.type!==Vn;for(let oe=0,ae=S.length;oe<ae;oe++){let ge=S[oe],D=ge.shadow;if(D===void 0){ke("WebGLShadowMap:",ge,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;i.copy(D.mapSize);let $=D.getFrameExtents();if(i.multiply($),r.copy(D.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/$.x),i.x=r.x*$.x,D.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/$.y),i.y=r.y*$.y,D.mapSize.y=r.y)),D.map===null||ne===!0||ee===!0){let H=this.type!==Vn?{minFilter:Dt,magFilter:Dt}:{};D.map!==null&&D.map.dispose(),D.map=new Fn(i.x,i.y,H),D.map.texture.name=ge.name+".shadowMap",D.camera.updateProjectionMatrix()}s.setRenderTarget(D.map),s.clear();let V=D.getViewportCount();for(let H=0;H<V;H++){let P=D.getViewport(H);o.set(r.x*P.x,r.y*P.y,r.x*P.z,r.y*P.w),J.viewport(o),D.updateMatrices(ge,H),n=D.getFrustum(),M(L,F,D.camera,ge,this.type)}D.isPointLightShadow!==!0&&this.type===Vn&&v(D,F),D.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(w,T,U)};function v(S,L){let F=e.update(g);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Fn(i.x,i.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(L,null,F,d,g,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(L,null,F,f,g,null)}function _(S,L,F,w){let T=null,U=F.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(U!==void 0)T=U;else if(T=F.isPointLight===!0?c:a,s.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let J=T.uuid,ne=L.uuid,ee=l[J];ee===void 0&&(ee={},l[J]=ee);let oe=ee[ne];oe===void 0&&(oe=T.clone(),ee[ne]=oe,L.addEventListener("dispose",R)),T=oe}if(T.visible=L.visible,T.wireframe=L.wireframe,w===Vn?T.side=L.shadowSide!==null?L.shadowSide:L.side:T.side=L.shadowSide!==null?L.shadowSide:u[L.side],T.alphaMap=L.alphaMap,T.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,T.map=L.map,T.clipShadows=L.clipShadows,T.clippingPlanes=L.clippingPlanes,T.clipIntersection=L.clipIntersection,T.displacementMap=L.displacementMap,T.displacementScale=L.displacementScale,T.displacementBias=L.displacementBias,T.wireframeLinewidth=L.wireframeLinewidth,T.linewidth=L.linewidth,F.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let J=s.properties.get(T);J.light=F}return T}function M(S,L,F,w,T){if(S.visible===!1)return;if(S.layers.test(L.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&T===Vn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,S.matrixWorld);let ne=e.update(S),ee=S.material;if(Array.isArray(ee)){let oe=ne.groups;for(let ae=0,ge=oe.length;ae<ge;ae++){let D=oe[ae],$=ee[D.materialIndex];if($&&$.visible){let V=_(S,$,w,T);S.onBeforeShadow(s,S,L,F,ne,V,D),s.renderBufferDirect(F,null,ne,V,S,D),S.onAfterShadow(s,S,L,F,ne,V,D)}}}else if(ee.visible){let oe=_(S,ee,w,T);S.onBeforeShadow(s,S,L,F,ne,oe,null),s.renderBufferDirect(F,null,ne,oe,S,null),S.onAfterShadow(s,S,L,F,ne,oe,null)}}let J=S.children;for(let ne=0,ee=J.length;ne<ee;ne++)M(J[ne],L,F,w,T)}function R(S){S.target.removeEventListener("dispose",R);for(let F in l){let w=l[F],T=S.target.uuid;T in w&&(w[T].dispose(),delete w[T])}}}var V2={[ma]:xa,[ga]:va,[_a]:Ma,[Oi]:ya,[xa]:ma,[va]:ga,[Ma]:_a,[ya]:Oi};function k2(s,e){function t(){let q=!1,Pe=new at,Ee=null,Ae=new at(0,0,0,0);return{setMask:function(Te){Ee!==Te&&!q&&(s.colorMask(Te,Te,Te,Te),Ee=Te)},setLocked:function(Te){q=Te},setClear:function(Te,ye,Oe,Ke,_t){_t===!0&&(Te*=Ke,ye*=Ke,Oe*=Ke),Pe.set(Te,ye,Oe,Ke),Ae.equals(Pe)===!1&&(s.clearColor(Te,ye,Oe,Ke),Ae.copy(Pe))},reset:function(){q=!1,Ee=null,Ae.set(-1,0,0,0)}}}function n(){let q=!1,Pe=!1,Ee=null,Ae=null,Te=null;return{setReversed:function(ye){if(Pe!==ye){let Oe=e.get("EXT_clip_control");ye?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),Pe=ye;let Ke=Te;Te=null,this.setClear(Ke)}},getReversed:function(){return Pe},setTest:function(ye){ye?k(s.DEPTH_TEST):re(s.DEPTH_TEST)},setMask:function(ye){Ee!==ye&&!q&&(s.depthMask(ye),Ee=ye)},setFunc:function(ye){if(Pe&&(ye=V2[ye]),Ae!==ye){switch(ye){case ma:s.depthFunc(s.NEVER);break;case xa:s.depthFunc(s.ALWAYS);break;case ga:s.depthFunc(s.LESS);break;case Oi:s.depthFunc(s.LEQUAL);break;case _a:s.depthFunc(s.EQUAL);break;case ya:s.depthFunc(s.GEQUAL);break;case va:s.depthFunc(s.GREATER);break;case Ma:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ae=ye}},setLocked:function(ye){q=ye},setClear:function(ye){Te!==ye&&(Pe&&(ye=1-ye),s.clearDepth(ye),Te=ye)},reset:function(){q=!1,Ee=null,Ae=null,Te=null,Pe=!1}}}function i(){let q=!1,Pe=null,Ee=null,Ae=null,Te=null,ye=null,Oe=null,Ke=null,_t=null;return{setTest:function(ut){q||(ut?k(s.STENCIL_TEST):re(s.STENCIL_TEST))},setMask:function(ut){Pe!==ut&&!q&&(s.stencilMask(ut),Pe=ut)},setFunc:function(ut,In,xn){(Ee!==ut||Ae!==In||Te!==xn)&&(s.stencilFunc(ut,In,xn),Ee=ut,Ae=In,Te=xn)},setOp:function(ut,In,xn){(ye!==ut||Oe!==In||Ke!==xn)&&(s.stencilOp(ut,In,xn),ye=ut,Oe=In,Ke=xn)},setLocked:function(ut){q=ut},setClear:function(ut){_t!==ut&&(s.clearStencil(ut),_t=ut)},reset:function(){q=!1,Pe=null,Ee=null,Ae=null,Te=null,ye=null,Oe=null,Ke=null,_t=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],x=null,g=!1,p=null,m=null,v=null,_=null,M=null,R=null,S=null,L=new Fe(0,0,0),F=0,w=!1,T=null,U=null,J=null,ne=null,ee=null,oe=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ae=!1,ge=0,D=s.getParameter(s.VERSION);D.indexOf("WebGL")!==-1?(ge=parseFloat(/^WebGL (\d)/.exec(D)[1]),ae=ge>=1):D.indexOf("OpenGL ES")!==-1&&(ge=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),ae=ge>=2);let $=null,V={},H=s.getParameter(s.SCISSOR_BOX),P=s.getParameter(s.VIEWPORT),X=new at().fromArray(H),fe=new at().fromArray(P);function O(q,Pe,Ee,Ae){let Te=new Uint8Array(4),ye=s.createTexture();s.bindTexture(q,ye),s.texParameteri(q,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(q,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Oe=0;Oe<Ee;Oe++)q===s.TEXTURE_3D||q===s.TEXTURE_2D_ARRAY?s.texImage3D(Pe,0,s.RGBA,1,1,Ae,0,s.RGBA,s.UNSIGNED_BYTE,Te):s.texImage2D(Pe+Oe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Te);return ye}let I={};I[s.TEXTURE_2D]=O(s.TEXTURE_2D,s.TEXTURE_2D,1),I[s.TEXTURE_CUBE_MAP]=O(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),I[s.TEXTURE_2D_ARRAY]=O(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),I[s.TEXTURE_3D]=O(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),k(s.DEPTH_TEST),o.setFunc(Oi),Z(!1),B(pc),k(s.CULL_FACE),N(kn);function k(q){h[q]!==!0&&(s.enable(q),h[q]=!0)}function re(q){h[q]!==!1&&(s.disable(q),h[q]=!1)}function ce(q,Pe){return u[q]!==Pe?(s.bindFramebuffer(q,Pe),u[q]=Pe,q===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=Pe),q===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=Pe),!0):!1}function me(q,Pe){let Ee=f,Ae=!1;if(q){Ee=d.get(Pe),Ee===void 0&&(Ee=[],d.set(Pe,Ee));let Te=q.textures;if(Ee.length!==Te.length||Ee[0]!==s.COLOR_ATTACHMENT0){for(let ye=0,Oe=Te.length;ye<Oe;ye++)Ee[ye]=s.COLOR_ATTACHMENT0+ye;Ee.length=Te.length,Ae=!0}}else Ee[0]!==s.BACK&&(Ee[0]=s.BACK,Ae=!0);Ae&&s.drawBuffers(Ee)}function pe(q){return x!==q?(s.useProgram(q),x=q,!0):!1}let z={[mi]:s.FUNC_ADD,[Oh]:s.FUNC_SUBTRACT,[Bh]:s.FUNC_REVERSE_SUBTRACT};z[zh]=s.MIN,z[Vh]=s.MAX;let G={[kh]:s.ZERO,[Hh]:s.ONE,[Gh]:s.SRC_COLOR,[Ho]:s.SRC_ALPHA,[Kh]:s.SRC_ALPHA_SATURATE,[Yh]:s.DST_COLOR,[Xh]:s.DST_ALPHA,[Wh]:s.ONE_MINUS_SRC_COLOR,[Go]:s.ONE_MINUS_SRC_ALPHA,[Zh]:s.ONE_MINUS_DST_COLOR,[qh]:s.ONE_MINUS_DST_ALPHA,[Jh]:s.CONSTANT_COLOR,[$h]:s.ONE_MINUS_CONSTANT_COLOR,[Qh]:s.CONSTANT_ALPHA,[jh]:s.ONE_MINUS_CONSTANT_ALPHA};function N(q,Pe,Ee,Ae,Te,ye,Oe,Ke,_t,ut){if(q===kn){g===!0&&(re(s.BLEND),g=!1);return}if(g===!1&&(k(s.BLEND),g=!0),q!==Fh){if(q!==p||ut!==w){if((m!==mi||M!==mi)&&(s.blendEquation(s.FUNC_ADD),m=mi,M=mi),ut)switch(q){case Fi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case mc:s.blendFunc(s.ONE,s.ONE);break;case xc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case gc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:tt("WebGLState: Invalid blending: ",q);break}else switch(q){case Fi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case mc:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case xc:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gc:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",q);break}v=null,_=null,R=null,S=null,L.set(0,0,0),F=0,p=q,w=ut}return}Te=Te||Pe,ye=ye||Ee,Oe=Oe||Ae,(Pe!==m||Te!==M)&&(s.blendEquationSeparate(z[Pe],z[Te]),m=Pe,M=Te),(Ee!==v||Ae!==_||ye!==R||Oe!==S)&&(s.blendFuncSeparate(G[Ee],G[Ae],G[ye],G[Oe]),v=Ee,_=Ae,R=ye,S=Oe),(Ke.equals(L)===!1||_t!==F)&&(s.blendColor(Ke.r,Ke.g,Ke.b,_t),L.copy(Ke),F=_t),p=q,w=!1}function b(q,Pe){q.side===Jt?re(s.CULL_FACE):k(s.CULL_FACE);let Ee=q.side===Xt;Pe&&(Ee=!Ee),Z(Ee),q.blending===Fi&&q.transparent===!1?N(kn):N(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);let Ae=q.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),K(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?k(s.SAMPLE_ALPHA_TO_COVERAGE):re(s.SAMPLE_ALPHA_TO_COVERAGE)}function Z(q){T!==q&&(q?s.frontFace(s.CW):s.frontFace(s.CCW),T=q)}function B(q){q!==Dh?(k(s.CULL_FACE),q!==U&&(q===pc?s.cullFace(s.BACK):q===Uh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):re(s.CULL_FACE),U=q}function Y(q){q!==J&&(ae&&s.lineWidth(q),J=q)}function K(q,Pe,Ee){q?(k(s.POLYGON_OFFSET_FILL),(ne!==Pe||ee!==Ee)&&(s.polygonOffset(Pe,Ee),ne=Pe,ee=Ee)):re(s.POLYGON_OFFSET_FILL)}function Q(q){q?k(s.SCISSOR_TEST):re(s.SCISSOR_TEST)}function he(q){q===void 0&&(q=s.TEXTURE0+oe-1),$!==q&&(s.activeTexture(q),$=q)}function _e(q,Pe,Ee){Ee===void 0&&($===null?Ee=s.TEXTURE0+oe-1:Ee=$);let Ae=V[Ee];Ae===void 0&&(Ae={type:void 0,texture:void 0},V[Ee]=Ae),(Ae.type!==q||Ae.texture!==Pe)&&($!==Ee&&(s.activeTexture(Ee),$=Ee),s.bindTexture(q,Pe||I[q]),Ae.type=q,Ae.texture=Pe)}function E(){let q=V[$];q!==void 0&&q.type!==void 0&&(s.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function y(){try{s.compressedTexImage2D(...arguments)}catch(q){q("WebGLState:",q)}}function W(){try{s.compressedTexImage3D(...arguments)}catch(q){q("WebGLState:",q)}}function le(){try{s.texSubImage2D(...arguments)}catch(q){q("WebGLState:",q)}}function se(){try{s.texSubImage3D(...arguments)}catch(q){q("WebGLState:",q)}}function j(){try{s.compressedTexSubImage2D(...arguments)}catch(q){q("WebGLState:",q)}}function be(){try{s.compressedTexSubImage3D(...arguments)}catch(q){q("WebGLState:",q)}}function ve(){try{s.texStorage2D(...arguments)}catch(q){q("WebGLState:",q)}}function Ce(){try{s.texStorage3D(...arguments)}catch(q){q("WebGLState:",q)}}function Re(){try{s.texImage2D(...arguments)}catch(q){q("WebGLState:",q)}}function xe(){try{s.texImage3D(...arguments)}catch(q){q("WebGLState:",q)}}function Me(q){X.equals(q)===!1&&(s.scissor(q.x,q.y,q.z,q.w),X.copy(q))}function Ue(q){fe.equals(q)===!1&&(s.viewport(q.x,q.y,q.z,q.w),fe.copy(q))}function Ve(q,Pe){let Ee=l.get(Pe);Ee===void 0&&(Ee=new WeakMap,l.set(Pe,Ee));let Ae=Ee.get(q);Ae===void 0&&(Ae=s.getUniformBlockIndex(Pe,q.name),Ee.set(q,Ae))}function Le(q,Pe){let Ae=l.get(Pe).get(q);c.get(Pe)!==Ae&&(s.uniformBlockBinding(Pe,Ae,q.__bindingPointIndex),c.set(Pe,Ae))}function Xe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},$=null,V={},u={},d=new WeakMap,f=[],x=null,g=!1,p=null,m=null,v=null,_=null,M=null,R=null,S=null,L=new Fe(0,0,0),F=0,w=!1,T=null,U=null,J=null,ne=null,ee=null,X.set(0,0,s.canvas.width,s.canvas.height),fe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:k,disable:re,bindFramebuffer:ce,drawBuffers:me,useProgram:pe,setBlending:N,setMaterial:b,setFlipSided:Z,setCullFace:B,setLineWidth:Y,setPolygonOffset:K,setScissorTest:Q,activeTexture:he,bindTexture:_e,unbindTexture:E,compressedTexImage2D:y,compressedTexImage3D:W,texImage2D:Re,texImage3D:xe,updateUBOMapping:Ve,uniformBlockBinding:Le,texStorage2D:ve,texStorage3D:Ce,texSubImage2D:le,texSubImage3D:se,compressedTexSubImage2D:j,compressedTexSubImage3D:be,scissor:Me,viewport:Ue,reset:Xe}}function H2(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Se,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(E,y){return f?new OffscreenCanvas(E,y):Ps("canvas")}function g(E,y,W){let le=1,se=_e(E);if((se.width>W||se.height>W)&&(le=W/Math.max(se.width,se.height)),le<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let j=Math.floor(le*se.width),be=Math.floor(le*se.height);u===void 0&&(u=x(j,be));let ve=y?x(j,be):u;return ve.width=j,ve.height=be,ve.getContext("2d").drawImage(E,0,0,j,be),ke("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+j+"x"+be+")."),ve}else return"data"in E&&ke("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),E;return E}function p(E){return E.generateMipmaps}function m(E){s.generateMipmap(E)}function v(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(E,y,W,le,se=!1){if(E!==null){if(s[E]!==void 0)return s[E];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let j=y;if(y===s.RED&&(W===s.FLOAT&&(j=s.R32F),W===s.HALF_FLOAT&&(j=s.R16F),W===s.UNSIGNED_BYTE&&(j=s.R8)),y===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(j=s.R8UI),W===s.UNSIGNED_SHORT&&(j=s.R16UI),W===s.UNSIGNED_INT&&(j=s.R32UI),W===s.BYTE&&(j=s.R8I),W===s.SHORT&&(j=s.R16I),W===s.INT&&(j=s.R32I)),y===s.RG&&(W===s.FLOAT&&(j=s.RG32F),W===s.HALF_FLOAT&&(j=s.RG16F),W===s.UNSIGNED_BYTE&&(j=s.RG8)),y===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(j=s.RG8UI),W===s.UNSIGNED_SHORT&&(j=s.RG16UI),W===s.UNSIGNED_INT&&(j=s.RG32UI),W===s.BYTE&&(j=s.RG8I),W===s.SHORT&&(j=s.RG16I),W===s.INT&&(j=s.RG32I)),y===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(j=s.RGB8UI),W===s.UNSIGNED_SHORT&&(j=s.RGB16UI),W===s.UNSIGNED_INT&&(j=s.RGB32UI),W===s.BYTE&&(j=s.RGB8I),W===s.SHORT&&(j=s.RGB16I),W===s.INT&&(j=s.RGB32I)),y===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),W===s.UNSIGNED_INT&&(j=s.RGBA32UI),W===s.BYTE&&(j=s.RGBA8I),W===s.SHORT&&(j=s.RGBA16I),W===s.INT&&(j=s.RGBA32I)),y===s.RGB&&(W===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(j=s.R11F_G11F_B10F)),y===s.RGBA){let be=se?xr:st.getTransfer(le);W===s.FLOAT&&(j=s.RGBA32F),W===s.HALF_FLOAT&&(j=s.RGBA16F),W===s.UNSIGNED_BYTE&&(j=be===ht?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function M(E,y){let W;return E?y===null||y===vi||y===qs?W=s.DEPTH24_STENCIL8:y===fn?W=s.DEPTH32F_STENCIL8:y===Xs&&(W=s.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===vi||y===qs?W=s.DEPTH_COMPONENT24:y===fn?W=s.DEPTH_COMPONENT32F:y===Xs&&(W=s.DEPTH_COMPONENT16),W}function R(E,y){return p(E)===!0||E.isFramebufferTexture&&E.minFilter!==Dt&&E.minFilter!==Ut?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function S(E){let y=E.target;y.removeEventListener("dispose",S),F(y),y.isVideoTexture&&h.delete(y)}function L(E){let y=E.target;y.removeEventListener("dispose",L),T(y)}function F(E){let y=n.get(E);if(y.__webglInit===void 0)return;let W=E.source,le=d.get(W);if(le){let se=le[y.__cacheKey];se.usedTimes--,se.usedTimes===0&&w(E),Object.keys(le).length===0&&d.delete(W)}n.remove(E)}function w(E){let y=n.get(E);s.deleteTexture(y.__webglTexture);let W=E.source,le=d.get(W);delete le[y.__cacheKey],o.memory.textures--}function T(E){let y=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(y.__webglFramebuffer[le]))for(let se=0;se<y.__webglFramebuffer[le].length;se++)s.deleteFramebuffer(y.__webglFramebuffer[le][se]);else s.deleteFramebuffer(y.__webglFramebuffer[le]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[le])}else{if(Array.isArray(y.__webglFramebuffer))for(let le=0;le<y.__webglFramebuffer.length;le++)s.deleteFramebuffer(y.__webglFramebuffer[le]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let le=0;le<y.__webglColorRenderbuffer.length;le++)y.__webglColorRenderbuffer[le]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[le]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let W=E.textures;for(let le=0,se=W.length;le<se;le++){let j=n.get(W[le]);j.__webglTexture&&(s.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(W[le])}n.remove(E)}let U=0;function J(){U=0}function ne(){let E=U;return E>=i.maxTextures&&ke("WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+i.maxTextures),U+=1,E}function ee(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function oe(E,y){let W=n.get(E);if(E.isVideoTexture&&Q(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&W.__version!==E.version){let le=E.image;if(le===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{I(W,E,y);return}}else E.isExternalTexture&&(W.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+y)}function ae(E,y){let W=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&W.__version!==E.version){I(W,E,y);return}else E.isExternalTexture&&(W.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+y)}function ge(E,y){let W=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&W.__version!==E.version){I(W,E,y);return}t.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+y)}function D(E,y){let W=n.get(E);if(E.version>0&&W.__version!==E.version){k(W,E,y);return}t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+y)}let $={[Un]:s.REPEAT,[cn]:s.CLAMP_TO_EDGE,[Cs]:s.MIRRORED_REPEAT},V={[Dt]:s.NEAREST,[wa]:s.NEAREST_MIPMAP_NEAREST,[is]:s.NEAREST_MIPMAP_LINEAR,[Ut]:s.LINEAR,[Ws]:s.LINEAR_MIPMAP_NEAREST,[An]:s.LINEAR_MIPMAP_LINEAR},H={[xu]:s.NEVER,[bu]:s.ALWAYS,[gu]:s.LESS,[Rc]:s.LEQUAL,[_u]:s.EQUAL,[Mu]:s.GEQUAL,[yu]:s.GREATER,[vu]:s.NOTEQUAL};function P(E,y){if(y.type===fn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Ut||y.magFilter===Ws||y.magFilter===is||y.magFilter===An||y.minFilter===Ut||y.minFilter===Ws||y.minFilter===is||y.minFilter===An)&&ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(E,s.TEXTURE_WRAP_S,$[y.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,$[y.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,$[y.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,V[y.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,V[y.minFilter]),y.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,H[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Dt||y.minFilter!==is&&y.minFilter!==An||y.type===fn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");s.texParameterf(E,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function X(E,y){let W=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",S));let le=y.source,se=d.get(le);se===void 0&&(se={},d.set(le,se));let j=ee(y);if(j!==E.__cacheKey){se[j]===void 0&&(se[j]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,W=!0),se[j].usedTimes++;let be=se[E.__cacheKey];be!==void 0&&(se[E.__cacheKey].usedTimes--,be.usedTimes===0&&w(y)),E.__cacheKey=j,E.__webglTexture=se[j].texture}return W}function fe(E,y,W){return Math.floor(Math.floor(E/W)/y)}function O(E,y,W,le){let j=E.updateRanges;if(j.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,y.width,y.height,W,le,y.data);else{j.sort((xe,Me)=>xe.start-Me.start);let be=0;for(let xe=1;xe<j.length;xe++){let Me=j[be],Ue=j[xe],Ve=Me.start+Me.count,Le=fe(Ue.start,y.width,4),Xe=fe(Me.start,y.width,4);Ue.start<=Ve+1&&Le===Xe&&fe(Ue.start+Ue.count-1,y.width,4)===Le?Me.count=Math.max(Me.count,Ue.start+Ue.count-Me.start):(++be,j[be]=Ue)}j.length=be+1;let ve=s.getParameter(s.UNPACK_ROW_LENGTH),Ce=s.getParameter(s.UNPACK_SKIP_PIXELS),Re=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,y.width);for(let xe=0,Me=j.length;xe<Me;xe++){let Ue=j[xe],Ve=Math.floor(Ue.start/4),Le=Math.ceil(Ue.count/4),Xe=Ve%y.width,q=Math.floor(Ve/y.width),Pe=Le,Ee=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Xe),s.pixelStorei(s.UNPACK_SKIP_ROWS,q),t.texSubImage2D(s.TEXTURE_2D,0,Xe,q,Pe,Ee,W,le,y.data)}E.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ve),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ce),s.pixelStorei(s.UNPACK_SKIP_ROWS,Re)}}function I(E,y,W){let le=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(le=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(le=s.TEXTURE_3D);let se=X(E,y),j=y.source;t.bindTexture(le,E.__webglTexture,s.TEXTURE0+W);let be=n.get(j);if(j.version!==be.__version||se===!0){t.activeTexture(s.TEXTURE0+W);let ve=st.getPrimaries(st.workingColorSpace),Ce=y.colorSpace===oi?null:st.getPrimaries(y.colorSpace),Re=y.colorSpace===oi||ve===Ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let xe=g(y.image,!1,i.maxTextureSize);xe=he(y,xe);let Me=r.convert(y.format,y.colorSpace),Ue=r.convert(y.type),Ve=_(y.internalFormat,Me,Ue,y.colorSpace,y.isVideoTexture);P(le,y);let Le,Xe=y.mipmaps,q=y.isVideoTexture!==!0,Pe=be.__version===void 0||se===!0,Ee=j.dataReady,Ae=R(y,xe);if(y.isDepthTexture)Ve=M(y.format===Ys,y.type),Pe&&(q?t.texStorage2D(s.TEXTURE_2D,1,Ve,xe.width,xe.height):t.texImage2D(s.TEXTURE_2D,0,Ve,xe.width,xe.height,0,Me,Ue,null));else if(y.isDataTexture)if(Xe.length>0){q&&Pe&&t.texStorage2D(s.TEXTURE_2D,Ae,Ve,Xe[0].width,Xe[0].height);for(let Te=0,ye=Xe.length;Te<ye;Te++)Le=Xe[Te],q?Ee&&t.texSubImage2D(s.TEXTURE_2D,Te,0,0,Le.width,Le.height,Me,Ue,Le.data):t.texImage2D(s.TEXTURE_2D,Te,Ve,Le.width,Le.height,0,Me,Ue,Le.data);y.generateMipmaps=!1}else q?(Pe&&t.texStorage2D(s.TEXTURE_2D,Ae,Ve,xe.width,xe.height),Ee&&O(y,xe,Me,Ue)):t.texImage2D(s.TEXTURE_2D,0,Ve,xe.width,xe.height,0,Me,Ue,xe.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){q&&Pe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ae,Ve,Xe[0].width,Xe[0].height,xe.depth);for(let Te=0,ye=Xe.length;Te<ye;Te++)if(Le=Xe[Te],y.format!==rn)if(Me!==null)if(q){if(Ee)if(y.layerUpdates.size>0){let Oe=Oc(Le.width,Le.height,y.format,y.type);for(let Ke of y.layerUpdates){let _t=Le.data.subarray(Ke*Oe/Le.data.BYTES_PER_ELEMENT,(Ke+1)*Oe/Le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Te,0,0,Ke,Le.width,Le.height,1,Me,_t)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Te,0,0,0,Le.width,Le.height,xe.depth,Me,Le.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Te,Ve,Le.width,Le.height,xe.depth,0,Le.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?Ee&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Te,0,0,0,Le.width,Le.height,xe.depth,Me,Ue,Le.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Te,Ve,Le.width,Le.height,xe.depth,0,Me,Ue,Le.data)}else{q&&Pe&&t.texStorage2D(s.TEXTURE_2D,Ae,Ve,Xe[0].width,Xe[0].height);for(let Te=0,ye=Xe.length;Te<ye;Te++)Le=Xe[Te],y.format!==rn?Me!==null?q?Ee&&t.compressedTexSubImage2D(s.TEXTURE_2D,Te,0,0,Le.width,Le.height,Me,Le.data):t.compressedTexImage2D(s.TEXTURE_2D,Te,Ve,Le.width,Le.height,0,Le.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?Ee&&t.texSubImage2D(s.TEXTURE_2D,Te,0,0,Le.width,Le.height,Me,Ue,Le.data):t.texImage2D(s.TEXTURE_2D,Te,Ve,Le.width,Le.height,0,Me,Ue,Le.data)}else if(y.isDataArrayTexture)if(q){if(Pe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ae,Ve,xe.width,xe.height,xe.depth),Ee)if(y.layerUpdates.size>0){let Te=Oc(xe.width,xe.height,y.format,y.type);for(let ye of y.layerUpdates){let Oe=xe.data.subarray(ye*Te/xe.data.BYTES_PER_ELEMENT,(ye+1)*Te/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ye,xe.width,xe.height,1,Me,Ue,Oe)}y.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Me,Ue,xe.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ve,xe.width,xe.height,xe.depth,0,Me,Ue,xe.data);else if(y.isData3DTexture)q?(Pe&&t.texStorage3D(s.TEXTURE_3D,Ae,Ve,xe.width,xe.height,xe.depth),Ee&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Me,Ue,xe.data)):t.texImage3D(s.TEXTURE_3D,0,Ve,xe.width,xe.height,xe.depth,0,Me,Ue,xe.data);else if(y.isFramebufferTexture){if(Pe)if(q)t.texStorage2D(s.TEXTURE_2D,Ae,Ve,xe.width,xe.height);else{let Te=xe.width,ye=xe.height;for(let Oe=0;Oe<Ae;Oe++)t.texImage2D(s.TEXTURE_2D,Oe,Ve,Te,ye,0,Me,Ue,null),Te>>=1,ye>>=1}}else if(Xe.length>0){if(q&&Pe){let Te=_e(Xe[0]);t.texStorage2D(s.TEXTURE_2D,Ae,Ve,Te.width,Te.height)}for(let Te=0,ye=Xe.length;Te<ye;Te++)Le=Xe[Te],q?Ee&&t.texSubImage2D(s.TEXTURE_2D,Te,0,0,Me,Ue,Le):t.texImage2D(s.TEXTURE_2D,Te,Ve,Me,Ue,Le);y.generateMipmaps=!1}else if(q){if(Pe){let Te=_e(xe);t.texStorage2D(s.TEXTURE_2D,Ae,Ve,Te.width,Te.height)}Ee&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Me,Ue,xe)}else t.texImage2D(s.TEXTURE_2D,0,Ve,Me,Ue,xe);p(y)&&m(le),be.__version=j.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function k(E,y,W){if(y.image.length!==6)return;let le=X(E,y),se=y.source;t.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+W);let j=n.get(se);if(se.version!==j.__version||le===!0){t.activeTexture(s.TEXTURE0+W);let be=st.getPrimaries(st.workingColorSpace),ve=y.colorSpace===oi?null:st.getPrimaries(y.colorSpace),Ce=y.colorSpace===oi||be===ve?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let Re=y.isCompressedTexture||y.image[0].isCompressedTexture,xe=y.image[0]&&y.image[0].isDataTexture,Me=[];for(let ye=0;ye<6;ye++)!Re&&!xe?Me[ye]=g(y.image[ye],!0,i.maxCubemapSize):Me[ye]=xe?y.image[ye].image:y.image[ye],Me[ye]=he(y,Me[ye]);let Ue=Me[0],Ve=r.convert(y.format,y.colorSpace),Le=r.convert(y.type),Xe=_(y.internalFormat,Ve,Le,y.colorSpace),q=y.isVideoTexture!==!0,Pe=j.__version===void 0||le===!0,Ee=se.dataReady,Ae=R(y,Ue);P(s.TEXTURE_CUBE_MAP,y);let Te;if(Re){q&&Pe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ae,Xe,Ue.width,Ue.height);for(let ye=0;ye<6;ye++){Te=Me[ye].mipmaps;for(let Oe=0;Oe<Te.length;Oe++){let Ke=Te[Oe];y.format!==rn?Ve!==null?q?Ee&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Oe,0,0,Ke.width,Ke.height,Ve,Ke.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Oe,Xe,Ke.width,Ke.height,0,Ke.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Oe,0,0,Ke.width,Ke.height,Ve,Le,Ke.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Oe,Xe,Ke.width,Ke.height,0,Ve,Le,Ke.data)}}}else{if(Te=y.mipmaps,q&&Pe){Te.length>0&&Ae++;let ye=_e(Me[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ae,Xe,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(xe){q?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,Me[ye].width,Me[ye].height,Ve,Le,Me[ye].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Xe,Me[ye].width,Me[ye].height,0,Ve,Le,Me[ye].data);for(let Oe=0;Oe<Te.length;Oe++){let _t=Te[Oe].image[ye].image;q?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Oe+1,0,0,_t.width,_t.height,Ve,Le,_t.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Oe+1,Xe,_t.width,_t.height,0,Ve,Le,_t.data)}}else{q?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,Ve,Le,Me[ye]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Xe,Ve,Le,Me[ye]);for(let Oe=0;Oe<Te.length;Oe++){let Ke=Te[Oe];q?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Oe+1,0,0,Ve,Le,Ke.image[ye]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Oe+1,Xe,Ve,Le,Ke.image[ye])}}}p(y)&&m(s.TEXTURE_CUBE_MAP),j.__version=se.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function re(E,y,W,le,se,j){let be=r.convert(W.format,W.colorSpace),ve=r.convert(W.type),Ce=_(W.internalFormat,be,ve,W.colorSpace),Re=n.get(y),xe=n.get(W);if(xe.__renderTarget=y,!Re.__hasExternalTextures){let Me=Math.max(1,y.width>>j),Ue=Math.max(1,y.height>>j);se===s.TEXTURE_3D||se===s.TEXTURE_2D_ARRAY?t.texImage3D(se,j,Ce,Me,Ue,y.depth,0,be,ve,null):t.texImage2D(se,j,Ce,Me,Ue,0,be,ve,null)}t.bindFramebuffer(s.FRAMEBUFFER,E),K(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,le,se,xe.__webglTexture,0,Y(y)):(se===s.TEXTURE_2D||se>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,le,se,xe.__webglTexture,j),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ce(E,y,W){if(s.bindRenderbuffer(s.RENDERBUFFER,E),y.depthBuffer){let le=y.depthTexture,se=le&&le.isDepthTexture?le.type:null,j=M(y.stencilBuffer,se),be=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=Y(y);K(y)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ve,j,y.width,y.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,ve,j,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,j,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,be,s.RENDERBUFFER,E)}else{let le=y.textures;for(let se=0;se<le.length;se++){let j=le[se],be=r.convert(j.format,j.colorSpace),ve=r.convert(j.type),Ce=_(j.internalFormat,be,ve,j.colorSpace),Re=Y(y);W&&K(y)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Re,Ce,y.width,y.height):K(y)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Re,Ce,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,Ce,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function me(E,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let le=n.get(y.depthTexture);le.__renderTarget=y,(!le.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),oe(y.depthTexture,0);let se=le.__webglTexture,j=Y(y);if(y.depthTexture.format===Is)K(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0);else if(y.depthTexture.format===Ys)K(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function pe(E){let y=n.get(E),W=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let le=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),le){let se=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,le.removeEventListener("dispose",se)};le.addEventListener("dispose",se),y.__depthDisposeCallback=se}y.__boundDepthTexture=le}if(E.depthTexture&&!y.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let le=E.texture.mipmaps;le&&le.length>0?me(y.__webglFramebuffer[0],E):me(y.__webglFramebuffer,E)}else if(W){y.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[le]),y.__webglDepthbuffer[le]===void 0)y.__webglDepthbuffer[le]=s.createRenderbuffer(),ce(y.__webglDepthbuffer[le],E,!1);else{let se=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=y.__webglDepthbuffer[le];s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,j)}}else{let le=E.texture.mipmaps;if(le&&le.length>0?t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),ce(y.__webglDepthbuffer,E,!1);else{let se=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,j)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function z(E,y,W){let le=n.get(E);y!==void 0&&re(le.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&pe(E)}function G(E){let y=E.texture,W=n.get(E),le=n.get(y);E.addEventListener("dispose",L);let se=E.textures,j=E.isWebGLCubeRenderTarget===!0,be=se.length>1;if(be||(le.__webglTexture===void 0&&(le.__webglTexture=s.createTexture()),le.__version=y.version,o.memory.textures++),j){W.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(y.mipmaps&&y.mipmaps.length>0){W.__webglFramebuffer[ve]=[];for(let Ce=0;Ce<y.mipmaps.length;Ce++)W.__webglFramebuffer[ve][Ce]=s.createFramebuffer()}else W.__webglFramebuffer[ve]=s.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){W.__webglFramebuffer=[];for(let ve=0;ve<y.mipmaps.length;ve++)W.__webglFramebuffer[ve]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(be)for(let ve=0,Ce=se.length;ve<Ce;ve++){let Re=n.get(se[ve]);Re.__webglTexture===void 0&&(Re.__webglTexture=s.createTexture(),o.memory.textures++)}if(E.samples>0&&K(E)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ve=0;ve<se.length;ve++){let Ce=se[ve];W.__webglColorRenderbuffer[ve]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[ve]);let Re=r.convert(Ce.format,Ce.colorSpace),xe=r.convert(Ce.type),Me=_(Ce.internalFormat,Re,xe,Ce.colorSpace,E.isXRRenderTarget===!0),Ue=Y(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ue,Me,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.RENDERBUFFER,W.__webglColorRenderbuffer[ve])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),ce(W.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(j){t.bindTexture(s.TEXTURE_CUBE_MAP,le.__webglTexture),P(s.TEXTURE_CUBE_MAP,y);for(let ve=0;ve<6;ve++)if(y.mipmaps&&y.mipmaps.length>0)for(let Ce=0;Ce<y.mipmaps.length;Ce++)re(W.__webglFramebuffer[ve][Ce],E,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ce);else re(W.__webglFramebuffer[ve],E,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);p(y)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let ve=0,Ce=se.length;ve<Ce;ve++){let Re=se[ve],xe=n.get(Re),Me=s.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Me=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Me,xe.__webglTexture),P(Me,Re),re(W.__webglFramebuffer,E,Re,s.COLOR_ATTACHMENT0+ve,Me,0),p(Re)&&m(Me)}t.unbindTexture()}else{let ve=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ve=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ve,le.__webglTexture),P(ve,y),y.mipmaps&&y.mipmaps.length>0)for(let Ce=0;Ce<y.mipmaps.length;Ce++)re(W.__webglFramebuffer[Ce],E,y,s.COLOR_ATTACHMENT0,ve,Ce);else re(W.__webglFramebuffer,E,y,s.COLOR_ATTACHMENT0,ve,0);p(y)&&m(ve),t.unbindTexture()}E.depthBuffer&&pe(E)}function N(E){let y=E.textures;for(let W=0,le=y.length;W<le;W++){let se=y[W];if(p(se)){let j=v(E),be=n.get(se).__webglTexture;t.bindTexture(j,be),m(j),t.unbindTexture()}}}let b=[],Z=[];function B(E){if(E.samples>0){if(K(E)===!1){let y=E.textures,W=E.width,le=E.height,se=s.COLOR_BUFFER_BIT,j=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=n.get(E),ve=y.length>1;if(ve)for(let Re=0;Re<y.length;Re++)t.bindFramebuffer(s.FRAMEBUFFER,be.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,be.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer);let Ce=E.texture.mipmaps;Ce&&Ce.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Re=0;Re<y.length;Re++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(se|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(se|=s.STENCIL_BUFFER_BIT)),ve){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,be.__webglColorRenderbuffer[Re]);let xe=n.get(y[Re]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,xe,0)}s.blitFramebuffer(0,0,W,le,0,0,W,le,se,s.NEAREST),c===!0&&(b.length=0,Z.length=0,b.push(s.COLOR_ATTACHMENT0+Re),E.depthBuffer&&E.resolveDepthBuffer===!1&&(b.push(j),Z.push(j),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Z)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,b))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ve)for(let Re=0;Re<y.length;Re++){t.bindFramebuffer(s.FRAMEBUFFER,be.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.RENDERBUFFER,be.__webglColorRenderbuffer[Re]);let xe=n.get(y[Re]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,be.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.TEXTURE_2D,xe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let y=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function Y(E){return Math.min(i.maxSamples,E.samples)}function K(E){let y=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Q(E){let y=o.render.frame;h.get(E)!==y&&(h.set(E,y),E.update())}function he(E,y){let W=E.colorSpace,le=E.format,se=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||W!==Nt&&W!==oi&&(st.getTransfer(W)===ht?(le!==rn||se!==Rn)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",W)),y}function _e(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=ne,this.resetTextureUnits=J,this.setTexture2D=oe,this.setTexture2DArray=ae,this.setTexture3D=ge,this.setTextureCube=D,this.rebindTextures=z,this.setupRenderTarget=G,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=B,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=re,this.useMultisampledRTT=K}function G2(s,e){function t(n,i=oi){let r,o=st.getTransfer(i);if(n===Rn)return s.UNSIGNED_BYTE;if(n===Aa)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ra)return s.UNSIGNED_SHORT_5_5_5_1;if(n===bc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Sc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===vc)return s.BYTE;if(n===Mc)return s.SHORT;if(n===Xs)return s.UNSIGNED_SHORT;if(n===Ea)return s.INT;if(n===vi)return s.UNSIGNED_INT;if(n===fn)return s.FLOAT;if(n===ss)return s.HALF_FLOAT;if(n===Tc)return s.ALPHA;if(n===wc)return s.RGB;if(n===rn)return s.RGBA;if(n===Is)return s.DEPTH_COMPONENT;if(n===Ys)return s.DEPTH_STENCIL;if(n===Ca)return s.RED;if(n===Ia)return s.RED_INTEGER;if(n===Pa)return s.RG;if(n===La)return s.RG_INTEGER;if(n===Da)return s.RGBA_INTEGER;if(n===$r||n===Qr||n===jr||n===eo)if(o===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$r)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$r)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ua||n===Na||n===Fa||n===Oa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ua)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Na)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ba||n===za||n===Va)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ba||n===za)return o===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Va)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ka||n===Ha||n===Ga||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===Ka||n===Ja||n===$a||n===Qa||n===ja||n===e0)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ka)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ha)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ga)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wa)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xa)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qa)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ya)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Za)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ka)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ja)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$a)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qa)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ja)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===e0)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===t0||n===n0||n===i0)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===t0)return o===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===n0)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===i0)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===s0||n===r0||n===o0||n===a0)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===s0)return r.COMPRESSED_RED_RGTC1_EXT;if(n===r0)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===o0)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===a0)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var W2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,X2=`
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

}`,Kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Cr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new hn({vertexShader:W2,fragmentShader:X2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jc=class extends Nn{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,x=null,g=typeof XRWebGLBinding<"u",p=new Kc,m={},v=t.getContextAttributes(),_=null,M=null,R=[],S=[],L=new Se,F=null,w=new Rt;w.viewport=new at;let T=new Rt;T.viewport=new at;let U=[w,T],J=new da,ne=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let k=R[I];return k===void 0&&(k=new Ns,R[I]=k),k.getTargetRaySpace()},this.getControllerGrip=function(I){let k=R[I];return k===void 0&&(k=new Ns,R[I]=k),k.getGripSpace()},this.getHand=function(I){let k=R[I];return k===void 0&&(k=new Ns,R[I]=k),k.getHandSpace()};function oe(I){let k=S.indexOf(I.inputSource);if(k===-1)return;let re=R[k];re!==void 0&&(re.update(I.inputSource,I.frame,l||o),re.dispatchEvent({type:I.type,data:I.inputSource}))}function ae(){i.removeEventListener("select",oe),i.removeEventListener("selectstart",oe),i.removeEventListener("selectend",oe),i.removeEventListener("squeeze",oe),i.removeEventListener("squeezestart",oe),i.removeEventListener("squeezeend",oe),i.removeEventListener("end",ae),i.removeEventListener("inputsourceschange",ge);for(let I=0;I<R.length;I++){let k=S[I];k!==null&&(S[I]=null,R[I].disconnect(k))}ne=null,ee=null,p.reset();for(let I in m)delete m[I];e.setRenderTarget(_),f=null,d=null,u=null,i=null,M=null,O.stop(),n.isPresenting=!1,e.setPixelRatio(F),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(I){r=I,n.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){a=I,n.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(I){l=I},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(I){if(i=I,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",oe),i.addEventListener("selectstart",oe),i.addEventListener("selectend",oe),i.addEventListener("squeeze",oe),i.addEventListener("squeezestart",oe),i.addEventListener("squeezeend",oe),i.addEventListener("end",ae),i.addEventListener("inputsourceschange",ge),v.xrCompatible!==!0&&await t.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(L),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,ce=null,me=null;v.depth&&(me=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=v.stencil?Ys:Is,ce=v.stencil?qs:vi);let pe={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(pe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Fn(d.textureWidth,d.textureHeight,{format:rn,type:Rn,depthTexture:new Rr(d.textureWidth,d.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let re={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,re),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Fn(f.framebufferWidth,f.framebufferHeight,{format:rn,type:Rn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),O.setContext(i),O.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ge(I){for(let k=0;k<I.removed.length;k++){let re=I.removed[k],ce=S.indexOf(re);ce>=0&&(S[ce]=null,R[ce].disconnect(re))}for(let k=0;k<I.added.length;k++){let re=I.added[k],ce=S.indexOf(re);if(ce===-1){for(let pe=0;pe<R.length;pe++)if(pe>=S.length){S.push(re),ce=pe;break}else if(S[pe]===null){S[pe]=re,ce=pe;break}if(ce===-1)break}let me=R[ce];me&&me.connect(re)}}let D=new C,$=new C;function V(I,k,re){D.setFromMatrixPosition(k.matrixWorld),$.setFromMatrixPosition(re.matrixWorld);let ce=D.distanceTo($),me=k.projectionMatrix.elements,pe=re.projectionMatrix.elements,z=me[14]/(me[10]-1),G=me[14]/(me[10]+1),N=(me[9]+1)/me[5],b=(me[9]-1)/me[5],Z=(me[8]-1)/me[0],B=(pe[8]+1)/pe[0],Y=z*Z,K=z*B,Q=ce/(-Z+B),he=Q*-Z;if(k.matrixWorld.decompose(I.position,I.quaternion,I.scale),I.translateX(he),I.translateZ(Q),I.matrixWorld.compose(I.position,I.quaternion,I.scale),I.matrixWorldInverse.copy(I.matrixWorld).invert(),me[10]===-1)I.projectionMatrix.copy(k.projectionMatrix),I.projectionMatrixInverse.copy(k.projectionMatrixInverse);else{let _e=z+Q,E=G+Q,y=Y-he,W=K+(ce-he),le=N*G/E*_e,se=b*G/E*_e;I.projectionMatrix.makePerspective(y,W,le,se,_e,E),I.projectionMatrixInverse.copy(I.projectionMatrix).invert()}}function H(I,k){k===null?I.matrixWorld.copy(I.matrix):I.matrixWorld.multiplyMatrices(k.matrixWorld,I.matrix),I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(i===null)return;let k=I.near,re=I.far;p.texture!==null&&(p.depthNear>0&&(k=p.depthNear),p.depthFar>0&&(re=p.depthFar)),J.near=T.near=w.near=k,J.far=T.far=w.far=re,(ne!==J.near||ee!==J.far)&&(i.updateRenderState({depthNear:J.near,depthFar:J.far}),ne=J.near,ee=J.far),J.layers.mask=I.layers.mask|6,w.layers.mask=J.layers.mask&3,T.layers.mask=J.layers.mask&5;let ce=I.parent,me=J.cameras;H(J,ce);for(let pe=0;pe<me.length;pe++)H(me[pe],ce);me.length===2?V(J,w,T):J.projectionMatrix.copy(w.projectionMatrix),P(I,J,ce)};function P(I,k,re){re===null?I.matrix.copy(k.matrixWorld):(I.matrix.copy(re.matrixWorld),I.matrix.invert(),I.matrix.multiply(k.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(k.projectionMatrix),I.projectionMatrixInverse.copy(k.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=Vi*2*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(I){c=I,d!==null&&(d.fixedFoveation=I),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=I)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(J)},this.getCameraTexture=function(I){return m[I]};let X=null;function fe(I,k){if(h=k.getViewerPose(l||o),x=k,h!==null){let re=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let ce=!1;re.length!==J.cameras.length&&(J.cameras.length=0,ce=!0);for(let G=0;G<re.length;G++){let N=re[G],b=null;if(f!==null)b=f.getViewport(N);else{let B=u.getViewSubImage(d,N);b=B.viewport,G===0&&(e.setRenderTargetTextures(M,B.colorTexture,B.depthStencilTexture),e.setRenderTarget(M))}let Z=U[G];Z===void 0&&(Z=new Rt,Z.layers.enable(G),Z.viewport=new at,U[G]=Z),Z.matrix.fromArray(N.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(N.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(b.x,b.y,b.width,b.height),G===0&&(J.matrix.copy(Z.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),ce===!0&&J.cameras.push(Z)}let me=i.enabledFeatures;if(me&&me.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let G=u.getDepthInformation(re[0]);G&&G.isValid&&G.texture&&p.init(G,i.renderState)}if(me&&me.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let G=0;G<re.length;G++){let N=re[G].camera;if(N){let b=m[N];b||(b=new Cr,m[N]=b);let Z=u.getCameraImage(N);b.sourceTexture=Z}}}}for(let re=0;re<R.length;re++){let ce=S[re],me=R[re];ce!==null&&me!==void 0&&me.update(ce,k,l||o)}X&&X(I,k),k.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:k}),x=null}let O=new td;O.setAnimationLoop(fe),this.setAnimationLoop=function(I){X=I},this.dispose=function(){}}},as=new Wt,q2=new $e;function Y2(s,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Dc(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,v,_,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),x(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),g(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,v,_):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Xt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Xt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=e.get(m),_=v.envMap,M=v.envMapRotation;_&&(p.envMap.value=_,as.copy(M),as.x*=-1,as.y*=-1,as.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),p.envMapRotation.value.setFromMatrix4(q2.makeRotationFromEuler(as)),p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,v,_){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=_*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Xt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,m){m.matcap&&(p.matcap.value=m.matcap)}function g(p,m){let v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Z2(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,_){let M=_.program;n.uniformBlockBinding(v,M)}function l(v,_){let M=i[v.id];M===void 0&&(x(v),M=h(v),i[v.id]=M,v.addEventListener("dispose",p));let R=_.program;n.updateUBOMapping(v,R);let S=e.render.frame;r[v.id]!==S&&(d(v),r[v.id]=S)}function h(v){let _=u();v.__bindingPointIndex=_;let M=s.createBuffer(),R=v.__size,S=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,R,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,M),M}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return tt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let _=i[v.id],M=v.uniforms,R=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let S=0,L=M.length;S<L;S++){let F=Array.isArray(M[S])?M[S]:[M[S]];for(let w=0,T=F.length;w<T;w++){let U=F[w];if(f(U,S,w,R)===!0){let J=U.__offset,ne=Array.isArray(U.value)?U.value:[U.value],ee=0;for(let oe=0;oe<ne.length;oe++){let ae=ne[oe],ge=g(ae);typeof ae=="number"||typeof ae=="boolean"?(U.__data[0]=ae,s.bufferSubData(s.UNIFORM_BUFFER,J+ee,U.__data)):ae.isMatrix3?(U.__data[0]=ae.elements[0],U.__data[1]=ae.elements[1],U.__data[2]=ae.elements[2],U.__data[3]=0,U.__data[4]=ae.elements[3],U.__data[5]=ae.elements[4],U.__data[6]=ae.elements[5],U.__data[7]=0,U.__data[8]=ae.elements[6],U.__data[9]=ae.elements[7],U.__data[10]=ae.elements[8],U.__data[11]=0):(ae.toArray(U.__data,ee),ee+=ge.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,J,U.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(v,_,M,R){let S=v.value,L=_+"_"+M;if(R[L]===void 0)return typeof S=="number"||typeof S=="boolean"?R[L]=S:R[L]=S.clone(),!0;{let F=R[L];if(typeof S=="number"||typeof S=="boolean"){if(F!==S)return R[L]=S,!0}else if(F.equals(S)===!1)return F.copy(S),!0}return!1}function x(v){let _=v.uniforms,M=0,R=16;for(let L=0,F=_.length;L<F;L++){let w=Array.isArray(_[L])?_[L]:[_[L]];for(let T=0,U=w.length;T<U;T++){let J=w[T],ne=Array.isArray(J.value)?J.value:[J.value];for(let ee=0,oe=ne.length;ee<oe;ee++){let ae=ne[ee],ge=g(ae),D=M%R,$=D%ge.boundary,V=D+$;M+=$,V!==0&&R-V<ge.storage&&(M+=R-V),J.__data=new Float32Array(ge.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=M,M+=ge.storage}}}let S=M%R;return S>0&&(M+=R-S),v.__size=M,v.__cache={},this}function g(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ke("WebGLRenderer: Unsupported uniform value type.",v),_}function p(v){let _=v.target;_.removeEventListener("dispose",p);let M=o.indexOf(_.__bindingPointIndex);o.splice(M,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function m(){for(let v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:c,update:l,dispose:m}}var K2=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),ai=null;function J2(){return ai===null&&(ai=new Bs(K2,32,32,Pa,ss),ai.minFilter=Ut,ai.magFilter=Ut,ai.wrapS=cn,ai.wrapT=cn,ai.generateMipmaps=!1,ai.needsUpdate=!0),ai}var d0=class{constructor(e={}){let{canvas:t=Su(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let x=new Set([Da,La,Ia]),g=new Set([Rn,vi,Xs,qs,Aa,Ra]),p=new Uint32Array(4),m=new Int32Array(4),v=null,_=null,M=[],R=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,L=!1;this._outputColorSpace=yt;let F=0,w=0,T=null,U=-1,J=null,ne=new at,ee=new at,oe=null,ae=new Fe(0),ge=0,D=t.width,$=t.height,V=1,H=null,P=null,X=new at(0,0,D,$),fe=new at(0,0,D,$),O=!1,I=new zs,k=!1,re=!1,ce=new $e,me=new C,pe=new at,z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},G=!1;function N(){return T===null?V:1}let b=n;function Z(A,te){return t.getContext(A,te)}try{let A={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"181"}`),t.addEventListener("webglcontextlost",Te,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),b===null){let te="webgl2";if(b=Z(te,A),b===null)throw Z(te)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw A("WebGLRenderer: "+A.message),A}let B,Y,K,Q,he,_e,E,y,W,le,se,j,be,ve,Ce,Re,xe,Me,Ue,Ve,Le,Xe,q,Pe;function Ee(){B=new d3(b),B.init(),Xe=new G2(b,B),Y=new i3(b,B,e,Xe),K=new k2(b,B),Y.reversedDepthBuffer&&d&&K.buffers.depth.setReversed(!0),Q=new m3(b),he=new R2,_e=new H2(b,B,K,he,Y,Xe,Q),E=new r3(S),y=new u3(S),W=new yp(b),q=new t3(b,W),le=new f3(b,W,Q,q),se=new g3(b,le,W,Q),Ue=new x3(b,Y,_e),Re=new s3(he),j=new A2(S,E,y,B,Y,q,Re),be=new Y2(S,he),ve=new I2,Ce=new F2(B),Me=new e3(S,E,y,K,se,f,c),xe=new z2(S,se,Y),Pe=new Z2(b,Q,Y,K),Ve=new n3(b,B,Q),Le=new p3(b,B,Q),Q.programs=j.programs,S.capabilities=Y,S.extensions=B,S.properties=he,S.renderLists=ve,S.shadowMap=xe,S.state=K,S.info=Q}Ee();let Ae=new Jc(S,b);this.xr=Ae,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){let A=B.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=B.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(A){A!==void 0&&(V=A,this.setSize(D,$,!1))},this.getSize=function(A){return A.set(D,$)},this.setSize=function(A,te,ue=!0){if(Ae.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}D=A,$=te,t.width=Math.floor(A*V),t.height=Math.floor(te*V),ue===!0&&(t.style.width=A+"px",t.style.height=te+"px"),this.setViewport(0,0,A,te)},this.getDrawingBufferSize=function(A){return A.set(D*V,$*V).floor()},this.setDrawingBufferSize=function(A,te,ue){D=A,$=te,V=ue,t.width=Math.floor(A*ue),t.height=Math.floor(te*ue),this.setViewport(0,0,A,te)},this.getCurrentViewport=function(A){return A.copy(ne)},this.getViewport=function(A){return A.copy(X)},this.setViewport=function(A,te,ue,de){A.isVector4?X.set(A.x,A.y,A.z,A.w):X.set(A,te,ue,de),K.viewport(ne.copy(X).multiplyScalar(V).round())},this.getScissor=function(A){return A.copy(fe)},this.setScissor=function(A,te,ue,de){A.isVector4?fe.set(A.x,A.y,A.z,A.w):fe.set(A,te,ue,de),K.scissor(ee.copy(fe).multiplyScalar(V).round())},this.getScissorTest=function(){return O},this.setScissorTest=function(A){K.setScissorTest(O=A)},this.setOpaqueSort=function(A){H=A},this.setTransparentSort=function(A){P=A},this.getClearColor=function(A){return A.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(A=!0,te=!0,ue=!0){let de=0;if(A){let ie=!1;if(T!==null){let we=T.texture.format;ie=x.has(we)}if(ie){let we=T.texture.type,De=g.has(we),Be=Me.getClearColor(),Ne=Me.getClearAlpha(),We=Be.r,qe=Be.g,He=Be.b;De?(p[0]=We,p[1]=qe,p[2]=He,p[3]=Ne,b.clearBufferuiv(b.COLOR,0,p)):(m[0]=We,m[1]=qe,m[2]=He,m[3]=Ne,b.clearBufferiv(b.COLOR,0,m))}else de|=b.COLOR_BUFFER_BIT}te&&(de|=b.DEPTH_BUFFER_BIT),ue&&(de|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),b.clear(de)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),Me.dispose(),ve.dispose(),Ce.dispose(),he.dispose(),E.dispose(),y.dispose(),se.dispose(),q.dispose(),Pe.dispose(),j.dispose(),Ae.dispose(),Ae.removeEventListener("sessionstart",Vl),Ae.removeEventListener("sessionend",kl),Ai.stop()};function Te(A){A.preventDefault(),_r("WebGLRenderer: Context Lost."),L=!0}function ye(){_r("WebGLRenderer: Context Restored."),L=!1;let A=Q.autoReset,te=xe.enabled,ue=xe.autoUpdate,de=xe.needsUpdate,ie=xe.type;Ee(),Q.autoReset=A,xe.enabled=te,xe.autoUpdate=ue,xe.needsUpdate=de,xe.type=ie}function Oe(A){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ke(A){let te=A.target;te.removeEventListener("dispose",Ke),_t(te)}function _t(A){ut(A),he.remove(A)}function ut(A){let te=he.get(A).programs;te!==void 0&&(te.forEach(function(ue){j.releaseProgram(ue)}),A.isShaderMaterial&&j.releaseShaderCache(A))}this.renderBufferDirect=function(A,te,ue,de,ie,we){te===null&&(te=z);let De=ie.isMesh&&ie.matrixWorld.determinant()<0,Be=Bd(A,te,ue,de,ie);K.setMaterial(de,De);let Ne=ue.index,We=1;if(de.wireframe===!0){if(Ne=le.getWireframeAttribute(ue),Ne===void 0)return;We=2}let qe=ue.drawRange,He=ue.attributes.position,it=qe.start*We,dt=(qe.start+qe.count)*We;we!==null&&(it=Math.max(it,we.start*We),dt=Math.min(dt,(we.start+we.count)*We)),Ne!==null?(it=Math.max(it,0),dt=Math.min(dt,Ne.count)):He!=null&&(it=Math.max(it,0),dt=Math.min(dt,He.count));let Tt=dt-it;if(Tt<0||Tt===1/0)return;q.setup(ie,de,Be,ue,Ne);let wt,mt=Ve;if(Ne!==null&&(wt=W.get(Ne),mt=Le,mt.setIndex(wt)),ie.isMesh)de.wireframe===!0?(K.setLineWidth(de.wireframeLinewidth*N()),mt.setMode(b.LINES)):mt.setMode(b.TRIANGLES);else if(ie.isLine){let Ge=de.linewidth;Ge===void 0&&(Ge=1),K.setLineWidth(Ge*N()),ie.isLineSegments?mt.setMode(b.LINES):ie.isLineLoop?mt.setMode(b.LINE_LOOP):mt.setMode(b.LINE_STRIP)}else ie.isPoints?mt.setMode(b.POINTS):ie.isSprite&&mt.setMode(b.TRIANGLES);if(ie.isBatchedMesh)if(ie._multiDrawInstances!==null)Ds("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),mt.renderMultiDrawInstances(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount,ie._multiDrawInstances);else if(B.get("WEBGL_multi_draw"))mt.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let Ge=ie._multiDrawStarts,vt=ie._multiDrawCounts,ot=ie._multiDrawCount,$t=Ne?W.get(Ne).bytesPerElement:1,fs=he.get(de).currentProgram.getUniforms();for(let Qt=0;Qt<ot;Qt++)fs.setValue(b,"_gl_DrawID",Qt),mt.render(Ge[Qt]/$t,vt[Qt])}else if(ie.isInstancedMesh)mt.renderInstances(it,Tt,ie.count);else if(ue.isInstancedBufferGeometry){let Ge=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,vt=Math.min(ue.instanceCount,Ge);mt.renderInstances(it,Tt,vt)}else mt.render(it,Tt)};function In(A,te,ue){A.transparent===!0&&A.side===Jt&&A.forceSinglePass===!1?(A.side=Xt,A.needsUpdate=!0,fo(A,te,ue),A.side=bn,A.needsUpdate=!0,fo(A,te,ue),A.side=Jt):fo(A,te,ue)}this.compile=function(A,te,ue=null){ue===null&&(ue=A),_=Ce.get(ue),_.init(te),R.push(_),ue.traverseVisible(function(ie){ie.isLight&&ie.layers.test(te.layers)&&(_.pushLight(ie),ie.castShadow&&_.pushShadow(ie))}),A!==ue&&A.traverseVisible(function(ie){ie.isLight&&ie.layers.test(te.layers)&&(_.pushLight(ie),ie.castShadow&&_.pushShadow(ie))}),_.setupLights();let de=new Set;return A.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let we=ie.material;if(we)if(Array.isArray(we))for(let De=0;De<we.length;De++){let Be=we[De];In(Be,ue,ie),de.add(Be)}else In(we,ue,ie),de.add(we)}),_=R.pop(),de},this.compileAsync=function(A,te,ue=null){let de=this.compile(A,te,ue);return new Promise(ie=>{function we(){if(de.forEach(function(De){he.get(De).currentProgram.isReady()&&de.delete(De)}),de.size===0){ie(A);return}setTimeout(we,10)}B.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let xn=null;function Od(A){xn&&xn(A)}function Vl(){Ai.stop()}function kl(){Ai.start()}let Ai=new td;Ai.setAnimationLoop(Od),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(A){xn=A,Ae.setAnimationLoop(A),A===null?Ai.stop():Ai.start()},Ae.addEventListener("sessionstart",Vl),Ae.addEventListener("sessionend",kl),this.render=function(A,te){if(te!==void 0&&te.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),te.parent===null&&te.matrixWorldAutoUpdate===!0&&te.updateMatrixWorld(),Ae.enabled===!0&&Ae.isPresenting===!0&&(Ae.cameraAutoUpdate===!0&&Ae.updateCamera(te),te=Ae.getCamera()),A.isScene===!0&&A.onBeforeRender(S,A,te,T),_=Ce.get(A,R.length),_.init(te),R.push(_),ce.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),I.setFromProjectionMatrix(ce,Mn,te.reversedDepth),re=this.localClippingEnabled,k=Re.init(this.clippingPlanes,re),v=ve.get(A,M.length),v.init(),M.push(v),Ae.enabled===!0&&Ae.isPresenting===!0){let we=S.xr.getDepthSensingMesh();we!==null&&w0(we,te,-1/0,S.sortObjects)}w0(A,te,0,S.sortObjects),v.finish(),S.sortObjects===!0&&v.sort(H,P),G=Ae.enabled===!1||Ae.isPresenting===!1||Ae.hasDepthSensing()===!1,G&&Me.addToRenderList(v,A),this.info.render.frame++,k===!0&&Re.beginShadows();let ue=_.state.shadowsArray;xe.render(ue,A,te),k===!0&&Re.endShadows(),this.info.autoReset===!0&&this.info.reset();let de=v.opaque,ie=v.transmissive;if(_.setupLights(),te.isArrayCamera){let we=te.cameras;if(ie.length>0)for(let De=0,Be=we.length;De<Be;De++){let Ne=we[De];Gl(de,ie,A,Ne)}G&&Me.render(A);for(let De=0,Be=we.length;De<Be;De++){let Ne=we[De];Hl(v,A,Ne,Ne.viewport)}}else ie.length>0&&Gl(de,ie,A,te),G&&Me.render(A),Hl(v,A,te);T!==null&&w===0&&(_e.updateMultisampleRenderTarget(T),_e.updateRenderTargetMipmap(T)),A.isScene===!0&&A.onAfterRender(S,A,te),q.resetDefaultState(),U=-1,J=null,R.pop(),R.length>0?(_=R[R.length-1],k===!0&&Re.setGlobalState(S.clippingPlanes,_.state.camera)):_=null,M.pop(),M.length>0?v=M[M.length-1]:v=null};function w0(A,te,ue,de){if(A.visible===!1)return;if(A.layers.test(te.layers)){if(A.isGroup)ue=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(te);else if(A.isLight)_.pushLight(A),A.castShadow&&_.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||I.intersectsSprite(A)){de&&pe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ce);let De=se.update(A),Be=A.material;Be.visible&&v.push(A,De,Be,ue,pe.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||I.intersectsObject(A))){let De=se.update(A),Be=A.material;if(de&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),pe.copy(A.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),pe.copy(De.boundingSphere.center)),pe.applyMatrix4(A.matrixWorld).applyMatrix4(ce)),Array.isArray(Be)){let Ne=De.groups;for(let We=0,qe=Ne.length;We<qe;We++){let He=Ne[We],it=Be[He.materialIndex];it&&it.visible&&v.push(A,De,it,ue,pe.z,He)}}else Be.visible&&v.push(A,De,Be,ue,pe.z,null)}}let we=A.children;for(let De=0,Be=we.length;De<Be;De++)w0(we[De],te,ue,de)}function Hl(A,te,ue,de){let{opaque:ie,transmissive:we,transparent:De}=A;_.setupLightsView(ue),k===!0&&Re.setGlobalState(S.clippingPlanes,ue),de&&K.viewport(ne.copy(de)),ie.length>0&&uo(ie,te,ue),we.length>0&&uo(we,te,ue),De.length>0&&uo(De,te,ue),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Gl(A,te,ue,de){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[de.id]===void 0&&(_.state.transmissionRenderTarget[de.id]=new Fn(1,1,{generateMipmaps:!0,type:B.has("EXT_color_buffer_half_float")||B.has("EXT_color_buffer_float")?ss:Rn,minFilter:An,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let we=_.state.transmissionRenderTarget[de.id],De=de.viewport||ne;we.setSize(De.z*S.transmissionResolutionScale,De.w*S.transmissionResolutionScale);let Be=S.getRenderTarget(),Ne=S.getActiveCubeFace(),We=S.getActiveMipmapLevel();S.setRenderTarget(we),S.getClearColor(ae),ge=S.getClearAlpha(),ge<1&&S.setClearColor(16777215,.5),S.clear(),G&&Me.render(ue);let qe=S.toneMapping;S.toneMapping=ri;let He=de.viewport;if(de.viewport!==void 0&&(de.viewport=void 0),_.setupLightsView(de),k===!0&&Re.setGlobalState(S.clippingPlanes,de),uo(A,ue,de),_e.updateMultisampleRenderTarget(we),_e.updateRenderTargetMipmap(we),B.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let dt=0,Tt=te.length;dt<Tt;dt++){let wt=te[dt],{object:mt,geometry:Ge,material:vt,group:ot}=wt;if(vt.side===Jt&&mt.layers.test(de.layers)){let $t=vt.side;vt.side=Xt,vt.needsUpdate=!0,Wl(mt,ue,de,Ge,vt,ot),vt.side=$t,vt.needsUpdate=!0,it=!0}}it===!0&&(_e.updateMultisampleRenderTarget(we),_e.updateRenderTargetMipmap(we))}S.setRenderTarget(Be,Ne,We),S.setClearColor(ae,ge),He!==void 0&&(de.viewport=He),S.toneMapping=qe}function uo(A,te,ue){let de=te.isScene===!0?te.overrideMaterial:null;for(let ie=0,we=A.length;ie<we;ie++){let De=A[ie],{object:Be,geometry:Ne,group:We}=De,qe=De.material;qe.allowOverride===!0&&de!==null&&(qe=de),Be.layers.test(ue.layers)&&Wl(Be,te,ue,Ne,qe,We)}}function Wl(A,te,ue,de,ie,we){A.onBeforeRender(S,te,ue,de,ie,we),A.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ie.onBeforeRender(S,te,ue,de,A,we),ie.transparent===!0&&ie.side===Jt&&ie.forceSinglePass===!1?(ie.side=Xt,ie.needsUpdate=!0,S.renderBufferDirect(ue,te,de,ie,A,we),ie.side=bn,ie.needsUpdate=!0,S.renderBufferDirect(ue,te,de,ie,A,we),ie.side=Jt):S.renderBufferDirect(ue,te,de,ie,A,we),A.onAfterRender(S,te,ue,de,ie,we)}function fo(A,te,ue){te.isScene!==!0&&(te=z);let de=he.get(A),ie=_.state.lights,we=_.state.shadowsArray,De=ie.state.version,Be=j.getParameters(A,ie.state,we,te,ue),Ne=j.getProgramCacheKey(Be),We=de.programs;de.environment=A.isMeshStandardMaterial?te.environment:null,de.fog=te.fog,de.envMap=(A.isMeshStandardMaterial?y:E).get(A.envMap||de.environment),de.envMapRotation=de.environment!==null&&A.envMap===null?te.environmentRotation:A.envMapRotation,We===void 0&&(A.addEventListener("dispose",Ke),We=new Map,de.programs=We);let qe=We.get(Ne);if(qe!==void 0){if(de.currentProgram===qe&&de.lightsStateVersion===De)return ql(A,Be),qe}else Be.uniforms=j.getUniforms(A),A.onBeforeCompile(Be,S),qe=j.acquireProgram(Be,Ne),We.set(Ne,qe),de.uniforms=Be.uniforms;let He=de.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(He.clippingPlanes=Re.uniform),ql(A,Be),de.needsLights=Vd(A),de.lightsStateVersion=De,de.needsLights&&(He.ambientLightColor.value=ie.state.ambient,He.lightProbe.value=ie.state.probe,He.directionalLights.value=ie.state.directional,He.directionalLightShadows.value=ie.state.directionalShadow,He.spotLights.value=ie.state.spot,He.spotLightShadows.value=ie.state.spotShadow,He.rectAreaLights.value=ie.state.rectArea,He.ltc_1.value=ie.state.rectAreaLTC1,He.ltc_2.value=ie.state.rectAreaLTC2,He.pointLights.value=ie.state.point,He.pointLightShadows.value=ie.state.pointShadow,He.hemisphereLights.value=ie.state.hemi,He.directionalShadowMap.value=ie.state.directionalShadowMap,He.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,He.spotShadowMap.value=ie.state.spotShadowMap,He.spotLightMatrix.value=ie.state.spotLightMatrix,He.spotLightMap.value=ie.state.spotLightMap,He.pointShadowMap.value=ie.state.pointShadowMap,He.pointShadowMatrix.value=ie.state.pointShadowMatrix),de.currentProgram=qe,de.uniformsList=null,qe}function Xl(A){if(A.uniformsList===null){let te=A.currentProgram.getUniforms();A.uniformsList=Js.seqWithValue(te.seq,A.uniforms)}return A.uniformsList}function ql(A,te){let ue=he.get(A);ue.outputColorSpace=te.outputColorSpace,ue.batching=te.batching,ue.batchingColor=te.batchingColor,ue.instancing=te.instancing,ue.instancingColor=te.instancingColor,ue.instancingMorph=te.instancingMorph,ue.skinning=te.skinning,ue.morphTargets=te.morphTargets,ue.morphNormals=te.morphNormals,ue.morphColors=te.morphColors,ue.morphTargetsCount=te.morphTargetsCount,ue.numClippingPlanes=te.numClippingPlanes,ue.numIntersection=te.numClipIntersection,ue.vertexAlphas=te.vertexAlphas,ue.vertexTangents=te.vertexTangents,ue.toneMapping=te.toneMapping}function Bd(A,te,ue,de,ie){te.isScene!==!0&&(te=z),_e.resetTextureUnits();let we=te.fog,De=de.isMeshStandardMaterial?te.environment:null,Be=T===null?S.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Nt,Ne=(de.isMeshStandardMaterial?y:E).get(de.envMap||De),We=de.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,qe=!!ue.attributes.tangent&&(!!de.normalMap||de.anisotropy>0),He=!!ue.morphAttributes.position,it=!!ue.morphAttributes.normal,dt=!!ue.morphAttributes.color,Tt=ri;de.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Tt=S.toneMapping);let wt=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,mt=wt!==void 0?wt.length:0,Ge=he.get(de),vt=_.state.lights;if(k===!0&&(re===!0||A!==J)){let kt=A===J&&de.id===U;Re.setState(de,A,kt)}let ot=!1;de.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==vt.state.version||Ge.outputColorSpace!==Be||ie.isBatchedMesh&&Ge.batching===!1||!ie.isBatchedMesh&&Ge.batching===!0||ie.isBatchedMesh&&Ge.batchingColor===!0&&ie.colorTexture===null||ie.isBatchedMesh&&Ge.batchingColor===!1&&ie.colorTexture!==null||ie.isInstancedMesh&&Ge.instancing===!1||!ie.isInstancedMesh&&Ge.instancing===!0||ie.isSkinnedMesh&&Ge.skinning===!1||!ie.isSkinnedMesh&&Ge.skinning===!0||ie.isInstancedMesh&&Ge.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&Ge.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&Ge.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&Ge.instancingMorph===!1&&ie.morphTexture!==null||Ge.envMap!==Ne||de.fog===!0&&Ge.fog!==we||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==Re.numPlanes||Ge.numIntersection!==Re.numIntersection)||Ge.vertexAlphas!==We||Ge.vertexTangents!==qe||Ge.morphTargets!==He||Ge.morphNormals!==it||Ge.morphColors!==dt||Ge.toneMapping!==Tt||Ge.morphTargetsCount!==mt)&&(ot=!0):(ot=!0,Ge.__version=de.version);let $t=Ge.currentProgram;ot===!0&&($t=fo(de,te,ie));let fs=!1,Qt=!1,tr=!1,Mt=$t.getUniforms(),qt=Ge.uniforms;if(K.useProgram($t.program)&&(fs=!0,Qt=!0,tr=!0),de.id!==U&&(U=de.id,Qt=!0),fs||J!==A){K.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Mt.setValue(b,"projectionMatrix",A.projectionMatrix),Mt.setValue(b,"viewMatrix",A.matrixWorldInverse);let Yt=Mt.map.cameraPosition;Yt!==void 0&&Yt.setValue(b,me.setFromMatrixPosition(A.matrixWorld)),Y.logarithmicDepthBuffer&&Mt.setValue(b,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(de.isMeshPhongMaterial||de.isMeshToonMaterial||de.isMeshLambertMaterial||de.isMeshBasicMaterial||de.isMeshStandardMaterial||de.isShaderMaterial)&&Mt.setValue(b,"isOrthographic",A.isOrthographicCamera===!0),J!==A&&(J=A,Qt=!0,tr=!0)}if(ie.isSkinnedMesh){Mt.setOptional(b,ie,"bindMatrix"),Mt.setOptional(b,ie,"bindMatrixInverse");let kt=ie.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),Mt.setValue(b,"boneTexture",kt.boneTexture,_e))}ie.isBatchedMesh&&(Mt.setOptional(b,ie,"batchingTexture"),Mt.setValue(b,"batchingTexture",ie._matricesTexture,_e),Mt.setOptional(b,ie,"batchingIdTexture"),Mt.setValue(b,"batchingIdTexture",ie._indirectTexture,_e),Mt.setOptional(b,ie,"batchingColorTexture"),ie._colorsTexture!==null&&Mt.setValue(b,"batchingColorTexture",ie._colorsTexture,_e));let on=ue.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&Ue.update(ie,ue,$t),(Qt||Ge.receiveShadow!==ie.receiveShadow)&&(Ge.receiveShadow=ie.receiveShadow,Mt.setValue(b,"receiveShadow",ie.receiveShadow)),de.isMeshGouraudMaterial&&de.envMap!==null&&(qt.envMap.value=Ne,qt.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),de.isMeshStandardMaterial&&de.envMap===null&&te.environment!==null&&(qt.envMapIntensity.value=te.environmentIntensity),qt.dfgLUT!==void 0&&(qt.dfgLUT.value=J2()),Qt&&(Mt.setValue(b,"toneMappingExposure",S.toneMappingExposure),Ge.needsLights&&zd(qt,tr),we&&de.fog===!0&&be.refreshFogUniforms(qt,we),be.refreshMaterialUniforms(qt,de,V,$,_.state.transmissionRenderTarget[A.id]),Js.upload(b,Xl(Ge),qt,_e)),de.isShaderMaterial&&de.uniformsNeedUpdate===!0&&(Js.upload(b,Xl(Ge),qt,_e),de.uniformsNeedUpdate=!1),de.isSpriteMaterial&&Mt.setValue(b,"center",ie.center),Mt.setValue(b,"modelViewMatrix",ie.modelViewMatrix),Mt.setValue(b,"normalMatrix",ie.normalMatrix),Mt.setValue(b,"modelMatrix",ie.matrixWorld),de.isShaderMaterial||de.isRawShaderMaterial){let kt=de.uniformsGroups;for(let Yt=0,E0=kt.length;Yt<E0;Yt++){let Ri=kt[Yt];Pe.update(Ri,$t),Pe.bind(Ri,$t)}}return $t}function zd(A,te){A.ambientLightColor.needsUpdate=te,A.lightProbe.needsUpdate=te,A.directionalLights.needsUpdate=te,A.directionalLightShadows.needsUpdate=te,A.pointLights.needsUpdate=te,A.pointLightShadows.needsUpdate=te,A.spotLights.needsUpdate=te,A.spotLightShadows.needsUpdate=te,A.rectAreaLights.needsUpdate=te,A.hemisphereLights.needsUpdate=te}function Vd(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(A,te,ue){let de=he.get(A);de.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,de.__autoAllocateDepthBuffer===!1&&(de.__useRenderToTexture=!1),he.get(A.texture).__webglTexture=te,he.get(A.depthTexture).__webglTexture=de.__autoAllocateDepthBuffer?void 0:ue,de.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,te){let ue=he.get(A);ue.__webglFramebuffer=te,ue.__useDefaultFramebuffer=te===void 0};let kd=b.createFramebuffer();this.setRenderTarget=function(A,te=0,ue=0){T=A,F=te,w=ue;let de=!0,ie=null,we=!1,De=!1;if(A){let Ne=he.get(A);if(Ne.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(b.FRAMEBUFFER,null),de=!1;else if(Ne.__webglFramebuffer===void 0)_e.setupRenderTarget(A);else if(Ne.__hasExternalTextures)_e.rebindTextures(A,he.get(A.texture).__webglTexture,he.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let He=A.depthTexture;if(Ne.__boundDepthTexture!==He){if(He!==null&&he.has(He)&&(A.width!==He.image.width||A.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_e.setupDepthRenderbuffer(A)}}let We=A.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(De=!0);let qe=he.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(qe[te])?ie=qe[te][ue]:ie=qe[te],we=!0):A.samples>0&&_e.useMultisampledRTT(A)===!1?ie=he.get(A).__webglMultisampledFramebuffer:Array.isArray(qe)?ie=qe[ue]:ie=qe,ne.copy(A.viewport),ee.copy(A.scissor),oe=A.scissorTest}else ne.copy(X).multiplyScalar(V).floor(),ee.copy(fe).multiplyScalar(V).floor(),oe=O;if(ue!==0&&(ie=kd),K.bindFramebuffer(b.FRAMEBUFFER,ie)&&de&&K.drawBuffers(A,ie),K.viewport(ne),K.scissor(ee),K.setScissorTest(oe),we){let Ne=he.get(A.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ne.__webglTexture,ue)}else if(De){let Ne=te;for(let We=0;We<A.textures.length;We++){let qe=he.get(A.textures[We]);b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0+We,qe.__webglTexture,ue,Ne)}}else if(A!==null&&ue!==0){let Ne=he.get(A.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,Ne.__webglTexture,ue)}U=-1},this.readRenderTargetPixels=function(A,te,ue,de,ie,we,De,Be=0){if(!(A&&A.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=he.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&De!==void 0&&(Ne=Ne[De]),Ne){K.bindFramebuffer(b.FRAMEBUFFER,Ne);try{let We=A.textures[Be],qe=We.format,He=We.type;if(!Y.textureFormatReadable(qe)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Y.textureTypeReadable(He)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}te>=0&&te<=A.width-de&&ue>=0&&ue<=A.height-ie&&(A.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+Be),b.readPixels(te,ue,de,ie,Xe.convert(qe),Xe.convert(He),we))}finally{let We=T!==null?he.get(T).__webglFramebuffer:null;K.bindFramebuffer(b.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(A,te,ue,de,ie,we,De,Be=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=he.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&De!==void 0&&(Ne=Ne[De]),Ne)if(te>=0&&te<=A.width-de&&ue>=0&&ue<=A.height-ie){K.bindFramebuffer(b.FRAMEBUFFER,Ne);let We=A.textures[Be],qe=We.format,He=We.type;if(!Y.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Y.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,it),b.bufferData(b.PIXEL_PACK_BUFFER,we.byteLength,b.STREAM_READ),A.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+Be),b.readPixels(te,ue,de,ie,Xe.convert(qe),Xe.convert(He),0);let dt=T!==null?he.get(T).__webglFramebuffer:null;K.bindFramebuffer(b.FRAMEBUFFER,dt);let Tt=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await Tu(b,Tt,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,it),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,we),b.deleteBuffer(it),b.deleteSync(Tt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,te=null,ue=0){let de=Math.pow(2,-ue),ie=Math.floor(A.image.width*de),we=Math.floor(A.image.height*de),De=te!==null?te.x:0,Be=te!==null?te.y:0;_e.setTexture2D(A,0),b.copyTexSubImage2D(b.TEXTURE_2D,ue,0,0,De,Be,ie,we),K.unbindTexture()};let Hd=b.createFramebuffer(),Gd=b.createFramebuffer();this.copyTextureToTexture=function(A,te,ue=null,de=null,ie=0,we=null){we===null&&(ie!==0?(Ds("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),we=ie,ie=0):we=0);let De,Be,Ne,We,qe,He,it,dt,Tt,wt=A.isCompressedTexture?A.mipmaps[we]:A.image;if(ue!==null)De=ue.max.x-ue.min.x,Be=ue.max.y-ue.min.y,Ne=ue.isBox3?ue.max.z-ue.min.z:1,We=ue.min.x,qe=ue.min.y,He=ue.isBox3?ue.min.z:0;else{let on=Math.pow(2,-ie);De=Math.floor(wt.width*on),Be=Math.floor(wt.height*on),A.isDataArrayTexture?Ne=wt.depth:A.isData3DTexture?Ne=Math.floor(wt.depth*on):Ne=1,We=0,qe=0,He=0}de!==null?(it=de.x,dt=de.y,Tt=de.z):(it=0,dt=0,Tt=0);let mt=Xe.convert(te.format),Ge=Xe.convert(te.type),vt;te.isData3DTexture?(_e.setTexture3D(te,0),vt=b.TEXTURE_3D):te.isDataArrayTexture||te.isCompressedArrayTexture?(_e.setTexture2DArray(te,0),vt=b.TEXTURE_2D_ARRAY):(_e.setTexture2D(te,0),vt=b.TEXTURE_2D),b.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,te.flipY),b.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),b.pixelStorei(b.UNPACK_ALIGNMENT,te.unpackAlignment);let ot=b.getParameter(b.UNPACK_ROW_LENGTH),$t=b.getParameter(b.UNPACK_IMAGE_HEIGHT),fs=b.getParameter(b.UNPACK_SKIP_PIXELS),Qt=b.getParameter(b.UNPACK_SKIP_ROWS),tr=b.getParameter(b.UNPACK_SKIP_IMAGES);b.pixelStorei(b.UNPACK_ROW_LENGTH,wt.width),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,wt.height),b.pixelStorei(b.UNPACK_SKIP_PIXELS,We),b.pixelStorei(b.UNPACK_SKIP_ROWS,qe),b.pixelStorei(b.UNPACK_SKIP_IMAGES,He);let Mt=A.isDataArrayTexture||A.isData3DTexture,qt=te.isDataArrayTexture||te.isData3DTexture;if(A.isDepthTexture){let on=he.get(A),kt=he.get(te),Yt=he.get(on.__renderTarget),E0=he.get(kt.__renderTarget);K.bindFramebuffer(b.READ_FRAMEBUFFER,Yt.__webglFramebuffer),K.bindFramebuffer(b.DRAW_FRAMEBUFFER,E0.__webglFramebuffer);for(let Ri=0;Ri<Ne;Ri++)Mt&&(b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,he.get(A).__webglTexture,ie,He+Ri),b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,he.get(te).__webglTexture,we,Tt+Ri)),b.blitFramebuffer(We,qe,De,Be,it,dt,De,Be,b.DEPTH_BUFFER_BIT,b.NEAREST);K.bindFramebuffer(b.READ_FRAMEBUFFER,null),K.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(ie!==0||A.isRenderTargetTexture||he.has(A)){let on=he.get(A),kt=he.get(te);K.bindFramebuffer(b.READ_FRAMEBUFFER,Hd),K.bindFramebuffer(b.DRAW_FRAMEBUFFER,Gd);for(let Yt=0;Yt<Ne;Yt++)Mt?b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,on.__webglTexture,ie,He+Yt):b.framebufferTexture2D(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,on.__webglTexture,ie),qt?b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,kt.__webglTexture,we,Tt+Yt):b.framebufferTexture2D(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,kt.__webglTexture,we),ie!==0?b.blitFramebuffer(We,qe,De,Be,it,dt,De,Be,b.COLOR_BUFFER_BIT,b.NEAREST):qt?b.copyTexSubImage3D(vt,we,it,dt,Tt+Yt,We,qe,De,Be):b.copyTexSubImage2D(vt,we,it,dt,We,qe,De,Be);K.bindFramebuffer(b.READ_FRAMEBUFFER,null),K.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else qt?A.isDataTexture||A.isData3DTexture?b.texSubImage3D(vt,we,it,dt,Tt,De,Be,Ne,mt,Ge,wt.data):te.isCompressedArrayTexture?b.compressedTexSubImage3D(vt,we,it,dt,Tt,De,Be,Ne,mt,wt.data):b.texSubImage3D(vt,we,it,dt,Tt,De,Be,Ne,mt,Ge,wt):A.isDataTexture?b.texSubImage2D(b.TEXTURE_2D,we,it,dt,De,Be,mt,Ge,wt.data):A.isCompressedTexture?b.compressedTexSubImage2D(b.TEXTURE_2D,we,it,dt,wt.width,wt.height,mt,wt.data):b.texSubImage2D(b.TEXTURE_2D,we,it,dt,De,Be,mt,Ge,wt);b.pixelStorei(b.UNPACK_ROW_LENGTH,ot),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,$t),b.pixelStorei(b.UNPACK_SKIP_PIXELS,fs),b.pixelStorei(b.UNPACK_SKIP_ROWS,Qt),b.pixelStorei(b.UNPACK_SKIP_IMAGES,tr),we===0&&te.generateMipmaps&&b.generateMipmap(vt),K.unbindTexture()},this.initRenderTarget=function(A){he.get(A).__webglFramebuffer===void 0&&_e.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?_e.setTextureCube(A,0):A.isData3DTexture?_e.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?_e.setTexture2DArray(A,0):_e.setTexture2D(A,0),K.unbindTexture()},this.resetState=function(){F=0,w=0,T=null,K.reset(),q.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};function m0(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new ct,l=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let x=0;x<f.count;++x)u.push(f.getX(x)+h);h+=s[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=od(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let g=0;g<o[h].length;++g)f.push(o[h][g][d]);let x=od(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(x)}}return c}function od(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new St(o,t,n),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let x=0;x<t;x++){let g=h.getComponent(d,x);a.setComponent(d+u,x,g)}}else o.set(h.array,c);c+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function $c(s,e){if(e===Ec)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Zs||e===to){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Zs)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function ad(s){let{origin:[e,t],step:[n,i],size:[r,o],values:a,metresAboveSeaLevel:c}=s,l=(p,m)=>Float32Array.from(p,(v,_)=>{let M=m===1?_%r:Math.floor(_/r),R=m===1?r:o,S=L=>p[_+m*(ze.clamp(M+L,0,R-1)-M)];return(S(-2)+4*S(-1)+6*S(0)+4*S(1)+S(2))/16}),h=l(l(a,1),r);function u(p,m){let v=ze.clamp((p-e)/n,0,r-1),_=ze.clamp((m-t)/i,0,o-1),M=Math.min(r-2,Math.floor(v)),R=Math.min(o-2,Math.floor(_)),S=v-M,L=_-R,F=R*r+M;return ze.lerp(ze.lerp(h[F],h[F+1],S),ze.lerp(h[F+r],h[F+r+1],S),L)-c}function d(p,m){let v=new wn(630,555,252,222);v.rotateX(-Math.PI/2),v.translate(-155,-.15,-131);let _=v.attributes.position;for(let R=0;R<_.count;R++)_.setY(R,_.getY(R)+u(_.getX(R),_.getZ(R)));v.computeVertexNormals();let M=new Je(v,new Et({color:m,roughness:1}));M.receiveShadow=!0,p.add(M)}let f=new Map;function x(p,m,v=0,_=u){let M=p.attributes.position,R=p.attributes.uv,S=U=>[M.getX(U),M.getY(U),R.getX(U),R.getY(U)],L=(U,J)=>U.map((ne,ee)=>(ne+J[ee])/2);function F(U,J,ne){let ee=[[U,J,ne],[J,ne,U],[ne,U,J]],oe=ee.map(([P,X])=>(P[0]-X[0])**2+(P[1]-X[1])**2),ae=Math.max(...oe);if(ae>12.25){let[P,X,fe]=ee[oe.indexOf(ae)],O=L(P,X);F(P,O,fe),F(O,X,fe);return}let ge=Math.floor((U[0]+J[0]+ne[0])/144),D=Math.floor((U[1]+J[1]+ne[1])/144),$=[m.id,ge,D].join(":");f.has($)||f.set($,{mat:m,vertices:[],texCoords:[]});let{vertices:V,texCoords:H}=f.get($);for(let[P,X,fe,O]of[U,ne,J])V.push(P,_(P,X)+v,X),H.push(fe,O)}let w=p.index,T=w?.count??M.count;for(let U=0;U<T;U+=3)F(...[0,1,2].map(J=>S(w?w.getX(U+J):U+J)));p.dispose()}function g(p){for(let{mat:m,vertices:v,texCoords:_}of f.values()){let M=new ct;M.setAttribute("position",new Ze(v,3)),M.setAttribute("uv",new Ze(_,2)),M.computeVertexNormals();let R=new Je(M,m);R.receiveShadow=!0,p.add(R)}f.clear()}return{height:u,base:d,surface:x,finish:g,zero:c}}function so(s,e,t,n){let i=n[0]-t[0],r=n[1]-t[1],o=Math.hypot(i,r)||1,a=ze.clamp(((s-t[0])*i+(e-t[1])*r)/(o*o),0,1),c=t[0]+a*i,l=t[1]+a*r;return{distance:Math.hypot(s-c,e-l),side:((e-l)*i-(s-c)*r)/o}}var cd=[-148.47,-91.04],ld=[-113.15,-65.97],Qs=new Set(["4498152","146233005","50220099"]);function Qc(s,e){if(s.id==="50220099")return{half:5.2,north:2.6,south:2.8,curb:0,park:!0};if(s.id==="146233005"){if(e>=4)return{half:3.9,north:2.4,south:3.1,curb:0,park:!0};let t=(e-1)/2;return{half:3,north:ze.lerp(3.7,2.9,t),south:ze.lerp(5,3.1,t),curb:.105,park:!1}}return{half:3,north:2.75,south:2.9,curb:.105,park:!1}}function x0(s,e,t){if(!t)return 0;let n=t*ze.smoothstep(Math.hypot(s-cd[0],e-cd[1]),5.8,10.8);return n*=ze.smoothstep(Math.hypot(s-ld[0],e-ld[1]),4.1,8),n}function hd(s,e){let t=s.filter(n=>Qs.has(n.id)).flatMap(n=>n.points.slice(1).map((i,r)=>({a:n.points[r],b:i,...Qc(n,r+1)})));return(n,i)=>{let r=0,o=1/0;for(let a of t){let c=so(n,i,a.a,a.b),l=c.side<0?a.north:a.south;if(c.distance>=o||c.distance>a.half+l+.1)continue;o=c.distance;let h=Math.abs(c.side)-a.half;r=ze.smoothstep(h,-.08,.12)*x0(n,i,a.curb)}return e(n,i)+r}}function ud(s,e,t,n,i){let{block:r,stone:o,material:a,facade:c,arch:l,shape:h,terrain:u,grade:d}=i,{fountain:f,mercadal:x,ids:g}=e.route,p=o("#827e75","#67645d",8,9,2.1),m=o("#b4aea2","#979184",5,8,2.1),v=o("#90867c","#70685e",6,11,2.25),_=o("#a59c8c","#81796a",5,8,2.4),M="#bc9f74",R=[],S=new Map,L=new yi(1,10,7);function F(z,G,N,b=u.height){u.surface(new En(h([z])),N,G,b)}function w(z,G,N,b,Z,B,Y){let K=new Je(L,a(Y));K.position.set(z,G,N),K.scale.set(b,Z,B),K.castShadow=!0,S.has(K.material)||S.set(K.material,[]),K.updateMatrix(),S.get(K.material).push(K.matrix)}function T(z,G,N){let b=new Je(new yi(.53,16,10,0,Math.PI*2,.68,2.23),a("#6d6460")),Z=d(z,G);b.position.set(z,Z+.49,G),s.add(b),w(z,Z+.79,G,.4,.24,.4,"#556940");for(let B=0;B<6;B++){let Y=B*Math.PI/3;w(z+Math.cos(Y)*.23,Z+.99,G+Math.sin(Y)*.23,.09,.062,.09,N%2?"#e7d8c3":"#9f4e62")}R.push([z,G,.52])}function U(z,G){let N=d(z,G);F([[z-.66,G-.66],[z+.66,G-.66],[z+.66,G+.66],[z-.66,G+.66]],.012,a("#655749"),d),r(s,z,N+1.3,G,.21,2.55,.22,"#776453");for(let b=0;b<5;b++){let Z=b*Math.PI*.4;w(z+Math.sin(Z)*.58,N+2.8+b%3*.31,G+Math.cos(Z)*.62,1.08,.96,.96,["#566d43","#5c784a","#6a8150"][b%3])}R.push([z,G,.21])}function J(z,G,N,b){let Z=d(z,G),B=new pt;B.position.set(z,Z,G),B.rotation.y=Math.atan2(-b,N),s.add(B);let Y="#484740";r(B,0,.24,0,.22,.48,.22,Y),r(B,0,1.88,0,.11,3.55,.11,Y),r(B,0,3.32,0,1.08,.09,.08,Y);for(let K of[-1,1]){let Q=r(B,K*.35,3.3,0,.68,.069,.069,Y);Q.rotation.z=K*.19,r(B,K*.62,3.45,0,.23,.32,.23,"#dcd3b5"),r(B,K*.62,3.63,0,.32,.11,.32,Y),r(B,K*.62,3.26,0,.17,.07,.17,Y)}R.push([z,G,.15])}function ne(z,G){let N=c(s,[z[0]-G[0],z[1]-G[1]],[z[0]+G[0],z[1]+G[1]],d(...z));for(let b of[-.7,.7])r(N,b,.24,0,.12,.48,.51,"#414544"),r(N,b,.61,-.22,.075,.68,.08,"#414544");for(let b=0;b<5;b++)r(N,0,.48,(b-2)*.1,1.94,.06,.085,"#805740");for(let b=0;b<3;b++)r(N,0,.66+b*.095,-.22,1.94,.073,.06,"#805740");R.push([...z,.42])}function ee(z,G,N,b,Z,B,Y=u.height){let K=Math.hypot(G[0]-z[0],G[1]-z[1]);if(K<.1)return;let Q=(G[0]-z[0])/K,he=(G[1]-z[1])/K,_e=(E,y,W)=>[E[0]-he*y+Q*W,E[1]+Q*y+he*W];F([_e(z,N,-.45),_e(G,N,.45),_e(G,b,.45),_e(z,b,-.45)],B,Z,Y)}let oe=[-292,-199],ae=t.filter(z=>g.slice(0,2).includes(z.id)).flatMap(z=>z.points),ge=ae.map(z=>oe.map((G,N)=>G+(z[N]-G)*.76));F(ge,.13,a("#78945a")),F(ae.map(z=>oe.map((G,N)=>G+(z[N]-G)*.81)),.076,m),F(x,.025,_);for(let z=0;z<14;z++){let G=-238-z*4,N=-269+z*3.8;if(G<-281)break;U(N,G),z%3===0&&ne([N+2.2,G-1],[.68,-.73])}let D=[-293.9,-195.4],$=u.height(...D);F(f,.48,new Et({color:"#557b77",roughness:.25,metalness:.16}),()=>$);for(let z=1;z<f.length;z++){let[G,N]=[f[z-1],f[z]],b=c(s,G,N,$);r(b,0,.01,0,Math.hypot(G[0]-N[0],G[1]-N[1])+.11,1.12,.3,"#b4a58c"),r(b,0,.61,0,Math.hypot(G[0]-N[0],G[1]-N[1])+.11,.13,.42,M)}let V=new zt({color:"#c7e9e9",transparent:!0,opacity:.48,roughness:.17,depthWrite:!1}),H=[];for(let z=0;z<12;z++){let G=z*Math.PI/6,N=D[0]+Math.cos(G)*3.65,b=D[1]+Math.sin(G)*3.7,Z=new Zi(new C(N,$+.47,b),new C(N-.2,$+2.9+z%3*.4,b),new C(N-.52,$+.46,b+.42));s.add(new Je(new zr(Z,12,.028,5),V)),H.push({x:N,z:b,velocity:4.65+z%3*.65})}let P=new Float32Array(H.length*13*3),X=new ct,fe=new St(P,3).setUsage(Cc);X.setAttribute("position",fe),X.boundingSphere=new Bt(new C(D[0],$+1.5,D[1]),7);let O=new qi(X,new _i({color:"#e4eeed",size:.062,transparent:!0,opacity:.66,depthWrite:!1}));s.add(O);function I(z,G){if(O.visible=Math.hypot(G.x-D[0],G.z-D[1])<75,!!O.visible){for(let N=0;N<H.length;N++){let{x:b,z:Z,velocity:B}=H[N];for(let Y=0;Y<13;Y++){let K=(z*.85+Y/13+N*.097)%1*2*B/9.81,Q=(N*13+Y)*3;P[Q]=b-K*.28+Math.sin(Y*8.6+N)*.15*K,P[Q+1]=$+.5+B*K-4.905*K*K,P[Q+2]=Z+K*.21+Math.cos(Y*7.9)*.13*K}}fe.needsUpdate=!0}}for(let z=0;z<48;z++){let G=z*Math.PI/24,N=oe[0]+12.7*Math.cos(G),b=oe[1]+12.15*Math.sin(G),Z=u.height(N,b);w(N,Z+.22,b,.83,.3,.74,"#627e4a");for(let B=0;B<3;B++)w(N+(B-1)*.3,Z+.46,b+Math.sin(B+z)*.37,.11,.08,.105,z%2?"#bd4f47":"#ece9d6")}let k=[-282.8,-207.7],re=u.height(...k);r(s,k[0],re+.46,k[1],1.6,.92,1.64,"#988d72"),r(s,k[0],re+1.35,k[1],1.1,1.4,1.13,M),r(s,k[0],re+2.08,k[1],1.36,.18,1.35,"#ad9d7f"),w(k[0],re+2.85,k[1],.38,.75,.32,"#c3b397"),w(k[0]+.12,re+3.54,k[1],.18,.21,.17,"#c3b397");for(let z=0;z<5;z++)w(k[0]-.27+z*.12,re+2.69,k[1]+.2,.09,.48,.18,"#b6a78b");for(let z of t.filter(G=>Qs.has(G.id))){let G=8,N=0;for(let b=1;b<z.points.length;b++){let Z=z.points[b-1],B=z.points[b],Y=B[0]-Z[0],K=B[1]-Z[1],Q=Math.hypot(Y,K);if(Q<.1)continue;let he=z.id==="50220099",_e=z.id==="146233005"&&b>=4,{half:E,north:y,south:W,curb:le,park:se}=Qc(z,b);{let j=(be,ve)=>u.height(be,ve)+x0(be,ve,le);ee(Z,B,-E,E,z.id==="4498152"?_:p,-.006),ee(Z,B,-E-y,-E,m,.006,j),ee(Z,B,E,E+W,m,.006,j);for(let be of he?[-1,1]:[-1]){if(!se)continue;let ve=[be*(E-1.88),be*(E-.13)].sort((Re,xe)=>Re-xe);ee(Z,B,...ve,v,.011);let Ce=be*(E-1.88);ee(Z,B,Ce-.034,Ce+.034,a("#b4a893"),.015)}for(let be of[-1,1])for(let ve=0;ve<Math.ceil(Q/1.85);ve++){let Ce=Math.ceil(Q/1.85),Re=Q/Ce,xe=(ve+.5)*Re,Me=Z[0]+(Y*xe-K*E*be)/Q,Ue=Z[1]+(K*xe+Y*E*be)/Q,Ve=x0(Me,Ue,le),Le=r(s,Me,u.height(Me,Ue)+Ve*.48,Ue,Re+.009,Ve+.039,.154,"#a49b8e",Math.atan2(-K,Y)),Xe=j(Me+Y/Q,Ue+K/Q)-j(Me-Y/Q,Ue-K/Q);Le.rotateZ(Math.atan2(Xe,2))}for(;G<Q-1;){let be=_e||N%2?1:-1,ve=Z[0]+(Y*G-K*(E+1.3)*be)/Q,Ce=Z[1]+(K*G+Y*(E+1.3)*be)/Q;if(n(ve,Ce)||(N%3===0?T(ve,Ce,N):N%3===1?U(ve,Ce):ne([ve,Ce],[Y/Q,K/Q])),N%4===0){let Re=-be,xe=E+1.57,Me=Z[0]+(Y*G-K*xe*Re)/Q,Ue=Z[1]+(K*G+Y*xe*Re)/Q;n(Me,Ue)||J(Me,Ue,Y,K)}G+=N++%2?9:13}G=Math.max(2,G-Q)}}}let ce=[-143.5,-87.5],me=[.81,.59],pe=[-.59,.81];for(let z=-5;z<=5;z++){let G=z*.51,N=[ce[0]+pe[0]*G,ce[1]+pe[1]*G],b=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([Z,B])=>[N[0]+Z*me[0]*1.24+B*pe[0]*.15,N[1]+Z*me[1]*1.24+B*pe[1]*.15]);F(b,.023,a("#dfd7c6"))}for(let z of[-1,1]){let G=ce[0]+pe[0]*3.22*z,N=ce[1]+pe[1]*3.22*z;F([[-1,-1],[1,-1],[1,1],[-1,1]].map(([b,Z])=>[G+b*me[0]*1.24+Z*pe[0]*.37,N+b*me[1]*1.24+Z*pe[1]*.37]),.021,a("#ae8862"),d)}for(let z of e.buildings)if(!z.landmark)for(let[G]of z.polygons)for(let N=1;N<G.length;N++){let b=G[N-1],Z=G[N],B=Math.hypot(Z[0]-b[0],Z[1]-b[1]),Y=(b[0]+Z[0])/2,K=(b[1]+Z[1])/2;if(Y<-113||Y>-36||B<4)continue;let Q=-65.97+(Y+113.15)*.661;if(Q-K<4||Q-K>10||Math.abs(Z[1]-b[1]-.66*(Z[0]-b[0]))>B*.4)continue;let he=b[0]<Z[0]?c(s,b,Z,d(Y,K)):c(s,Z,b,d(Y,K)),_e=Math.max(1,Math.round(B/3));for(let E=0;E<_e;E++){let y=B/_e,W=(E+.5)*y-B/2;l(he,W,.1,.46,y*.96,3.05,"#b3a28b"),l(he,W,.11,.57,y*.74,2.7,"#4c4540"),r(he,W-y*.48,1.29,.57,.23,2.46,.38,"#a69882"),r(he,W,2.04,.69,.15,.25,.13,"#c1ab80")}}for(let[z,G]of S){let N=new Sn(L,z,G.length);G.forEach((b,Z)=>N.setMatrixAt(Z,b)),N.castShadow=N.receiveShadow=!0,s.add(N)}return{island:ge,props:R,animate:I,routeRoads:t.filter(z=>g.includes(z.id))}}var fd="5442701WM8854S",jc=[-5.92,-2.96,0,2.96,5.92],ro=[-9.62,9.62],pd=[-11.6,-7.55,-4.44,-1.48,1.48,4.44,7.55,11.6],_0=[{front:1.04,top:.138},{front:.733,top:.276},{front:.426,top:.414}],g0=.414,pn=-2.84,ls=11.94;function md(s,e){let[t,,,n]=s.route.hall,i=Math.hypot(n[0]-t[0],n[1]-t[1]),r=(n[0]-t[0])/i,o=(n[1]-t[1])/i,a=(t[0]+n[0])/2+.445*r-1.1*o,c=(t[1]+n[1])/2+.445*o+1.1*r,l=(f,x)=>[a+f*r-x*o,c+f*o+x*r],h=(f,x)=>[(f-a)*r+(x-c)*o,(x-c)*r-(f-a)*o],u=e(...l(0,1.07))+.023;return{rear:pn,angle:Math.atan2(-o,r),point:l,local:h,level:u,walkable(f,x){let[g,p]=h(f,x);return Math.abs(g)<13.7&&p>pn&&p<6.2},blocks(f,x){let[g,p]=h(f,x),m=Math.abs(g);return p<pn||p>1.09||m>12.05?!1:p>-.56&&p<.35&&pd.some((v,_)=>Math.abs(v-g)<(_===0||_===7?.49:.31))?!0:m>11.32&&p<-.32&&(p>-.62||p<-2.37)},grade(f,x){let g=e(f,x);if(Math.abs(f-a)>18||Math.abs(x-c)>18)return g;let[p,m]=h(f,x),v=Math.abs(p);if(v>13.7||m<pn||m>5.1)return g;if(v<=ls&&m<_0[2].front)return u+g0;if(v<=ls){let _=_0.findLast(M=>m<=M.front);if(_)return u+_.top}return g+(u-g)*(1-ze.smoothstep(m,1.06,5.1))*(1-ze.smoothstep(v,ls,13.7))}}}function dd(s,e,t){let n=s.map(r=>t.local(...r)),i=[];for(let r=1;r<n.length;r++){let[o,a]=n[r-1],[c,l]=n[r];if(a<=e&&i.push(t.point(o,a)),a<e!=l<e){let h=(e-a)/(l-a);i.push(t.point(ze.lerp(o,c,h),e))}}return i.length&&i.push(i[0]),i}function xd(s,e,t){let n=document.createElement("canvas");n.width=s,n.height=e,t(n.getContext("2d"));let i=new On(n);return i.colorSpace=yt,i.anisotropy=4,i}function $2(){let s=xd(256,256,e=>{e.fillStyle="#eeeae0",e.fillRect(0,0,256,256),e.strokeStyle="#4b4d44",e.lineWidth=6,e.beginPath(),e.arc(128,128,119,0,Math.PI*2),e.stroke(),e.fillStyle="#343631",e.font="22px Georgia",e.textAlign="center",e.textBaseline="middle",["XII","I","II","III","IIII","V","VI","VII","VIII","IX","X","XI"].forEach((t,n)=>{let i=n*Math.PI/6;e.fillText(t,128+91*Math.sin(i),128-91*Math.cos(i))}),e.lineCap="round";for(let[t,n,i]of[[-.94,63,8],[.2,82,5]])e.strokeStyle="#272b28",e.lineWidth=i,e.beginPath(),e.moveTo(128,128),e.lineTo(128+Math.sin(t)*n,128-Math.cos(t)*n),e.stroke()});return new Et({map:s,roughness:.72})}function gd(s,e,t,{block:n,arch:i,stone:r,material:o,terrain:a,shape:c,polygon:l}){let h=new pt;h.position.set(t.point(0,0)[0],t.level,t.point(0,0)[1]),h.rotation.y=t.angle,s.add(h);let u=r("#ae684e","#9a7661",11,30,2.43),d=r("#a67158","#8c7262",9,20,2.2),f=r("#c4b397","#a6967d",4,7,3.8),x=r("#a49584","#82796d",7,8,2.5),g="#cab79a",p="#e6dfd0",m="#332a23",v="#403c30",_=Math.min(...e.polygons[0][0].map(V=>t.grade(...V)))-.4;for(let[V,...H]of e.polygons){let P=dd(V,pn,t);P.length>3&&l(s,[P,...H],t.level+4.04-_,u,"#704f42",_),l(s,[dd(V,-.27,t),...H],3.64,u,"#744e3d",t.level+4.04)}let M=[t.point(-13.7,1.04),t.point(13.7,1.04),t.point(13.7,5.1),t.point(-13.7,5.1)];a.surface(new En(c([M])),x,.008,t.grade);for(let[V,H]of[[-12.31,-.85],[12.31,-.85]]){let P=[t.point(V-.36,H-2),t.point(V+.36,H-2),t.point(V+.36,1.05),t.point(V-.36,1.05)];a.surface(new En(c([P])),x,.014,t.grade)}n(h,0,(g0-.78)/2,(pn+.426)/2,ls*2,g0+.78,.426-pn,x);for(let V=0;V<2;V++){let{front:H,top:P}=_0[V],X=_0[V+1].front;n(h,0,(P-.76)/2,(H+X)/2,ls*2,P+.76,H-X,d),n(h,0,P-.021,H-.021,ls*2,.042,.063,g)}n(h,0,g0-.022,.412,ls*2,.044,.058,g);function R(V,H,P,X,fe,O,I,k,re,ce,me=0){let pe=fe/2,z=.045,G=new sn;G.moveTo(-X/2,z).lineTo(-pe,z).lineTo(-pe,O),G.absarc(0,O,pe,Math.PI,0,!0),G.lineTo(pe,z).lineTo(X/2,z).lineTo(X/2,I).lineTo(-X/2,I).closePath();let N=new Tn(G,{depth:k,bevelEnabled:!1,curveSegments:13}),b=new Je(N,o(re)),Z=new pt;Z.position.set(H,0,P),Z.rotation.y=me,V.add(Z),b.position.set(0,0,-k/2),b.castShadow=b.receiveShadow=!0,Z.add(b);let B=[];for(let K=0;K<13;K++){let Q=K*Math.PI/13+.012,he=(K+1)*Math.PI/13-.012,_e=new sn;_e.moveTo(Math.cos(Q)*pe,O+Math.sin(Q)*pe);for(let[y,W]of[[pe+.235,Q],[pe+.235,he],[pe,he]])_e.lineTo(Math.cos(W)*y,O+Math.sin(W)*y);_e.closePath();let E=new Tn(_e,{depth:.07,bevelEnabled:!1});E.translate(0,0,k/2-.022),B.push(E)}let Y=new Je(m0(B),o(ce));for(let K of B)K.dispose();Y.receiveShadow=!0,Z.add(Y)}for(let V of jc)R(h,V,0,2.96,2.3,2.37,4.1,.64,f,"#bfaa89");for(let V of ro)R(h,V,-.036,4.5,2.34,2.4,4.15,.72,u,"#b17b62");for(let V of[-1,1])R(h,V*11.6,-1.55,2.93,1.92,2.23,4.12,.68,u,"#b17b62",V*Math.PI/2),n(h,V*11.61,.39,-2.9,.69,.76,.39,g);for(let[V,H]of pd.entries()){let P=V===0||V===7;n(h,H,.4,.01,P?.96:.61,.8,P?1:.68,g),P||n(h,H,3.88,.355,.18,.52,.11,"#aa987a")}n(h,0,3.98,-1.6,23.7,.2,2.79,f),n(h,0,5.91,-.233,15.1,3.56,.52,u),n(h,0,6.76,.039,15.14,.12,.17,"#aa785f"),n(h,0,7.56,-.11,15.43,.16,.56,"#77513e");for(let V of[...ro,...jc]){i(h,V,.44,pn+.016,1.57,2.72,"#544032"),n(h,V,1.6,pn+.103,1.3,2.19,.1,"#372e28");for(let H of[-.32,.32])n(h,V+H,1.76,pn+.164,.47,1.33,.034,"#50463b"),n(h,V+H,2.13,pn+.186,.37,.45,.022,"#444443");n(h,V,1.54,pn+.199,.058,.11,.053,"#9b7955"),n(h,V+.12,3.61,-1.58,.27,.25,.27,"#ceb88c")}let S=xd(1024,128,V=>{V.fillStyle="#49382b",V.font="68px Georgia",V.textAlign="center",V.textBaseline="middle",V.fillText("C A S A   C O N S I S T O R I A L",512,66,1e3)}),L=new Je(new wn(10.3,.49),new Et({map:S,transparent:!0,alphaTest:.16}));L.position.set(0,3.86,.339),h.add(L);let F=new Map,w=new $i(1,1),T=new xt;function U(V,H,P,X,fe,O,I){F.has(V)||F.set(V,[]),T.position.set(H,P,X),T.scale.set(fe,O,I),T.updateMatrix(),F.get(V).push(T.matrix.clone())}function J(V,H,P,X){n(h,V,H,P,X,.16,.28,"#69503a");for(let fe=0;fe<Math.ceil(X/.31);fe++){let O=(fe+.5)/Math.ceil(X/.31)-.5,I=.135+fe%3*.016;U(["#647038","#758247","#536637"][fe%3],V+O*X,H+.125,P+Math.sin(fe*2.9)*.082,I,.123,.155)}}function ne(V,H,P,X){n(h,V,4.19,P-X/2,H,.24,X,g),n(h,V,4.32,P-X/2,H+.09,.07,X+.065,"#e2cbab");for(let O of[4.43,5.145])n(h,V,O,P-.045,H,.043,.043,v);let fe=Math.ceil(H/.126);for(let O=0;O<=fe;O++)n(h,V+(O/fe-.5)*H,4.79,P-.045,.021,.72,.027,v);for(let O of[-1,1])for(let I of[4.43,5.145])n(h,V+O*H/2,I,P-X*.55,.033,.039,X,v);for(let O=0;O<Math.floor(H/1.26);O++){let I=Math.floor(H/1.26);J(V+((O+.5)/I-.5)*H,5.11,P,H/I-.14)}}ne(0,14.95,.78,1.02);for(let V of[-7.34,-4.43,4.43,7.34])n(h,V,4.73,.69,.32,.82,.22,g),n(h,V,5.14,.69,.47,.12,.31,"#cfb793");let ee=new yi(.21,9,6,0,Math.PI*2,Math.PI*.51,Math.PI*.43);for(let V of[-7.29,-4.44,-1.48,1.48,4.44,7.29]){let H=new Je(ee,o("#614a36"));H.position.set(V,1.86,.55),h.add(H),n(h,V,2.16,.445,.024,.57,.035,v),n(h,V,2.44,.45,.028,.031,.31,v);for(let P=0;P<5;P++){let X=P*2.399,fe=V+.143*Math.cos(X),O=1.87+P*.032,I=.57+.146*Math.sin(X);U(P%2?"#627841":"#748942",fe,O,I,.144,.144,.137),U(P%2?"#bc7946":"#aa573a",fe+.025,O+.112,I+.043,.042,.034,.038)}}for(let V of ro)ne(V,3.55,.61,.9);for(let[V,H]of F){let P=new Sn(w,o(V),H.length);H.forEach((X,fe)=>P.setMatrixAt(fe,X)),P.receiveShadow=!0,h.add(P)}for(let V of[...ro,...jc]){let H=V===0?1.54:1.3;n(h,V,5.56,.07,H+.18,2.13,.21,"#79503a"),n(h,V,5.54,.192,H,1.93,.074,"#674f3e");for(let P=0;P<17;P++)n(h,V,4.64+P*.108,.233,H-.05,.017,.024,"#806653");n(h,V,4.56,.19,H+.12,.11,.23,g)}let oe=$2();function ae(V,H,P,X,fe,O){let I=Math.max(0,(X-fe)*.5),k=X*.5,re=fe*.5,ce=[],me=[],pe=[[-k,0,re],[k,0,re],[k,0,-re],[-k,0,-re]],z=[[-I,O,0],[I,O,0]],G=[[pe[0],pe[1],z[1],z[0]],[pe[1],pe[2],z[1]],[pe[2],pe[3],z[0],z[1]],[pe[3],pe[0],z[0]]];for(let Z of G){let B=new C(...Z[0]),Y=new C(...Z[1]).sub(B).normalize(),K=new C(...Z[2]).sub(B);K.addScaledVector(Y,-K.dot(Y)).normalize();for(let Q=1;Q<Z.length-1;Q++)for(let he of[0,Q,Q+1]){let _e=new C(...Z[he]).sub(B);ce.push(...Z[he]),me.push(_e.dot(Y),_e.dot(K))}}let N=new ct;N.setAttribute("position",new Ze(ce,3)),N.setAttribute("uv",new Ze(me,2)),N.computeVertexNormals();let b=new Je(N,ge);b.position.set(V,P,H),b.castShadow=b.receiveShadow=!0,h.add(b)}let ge=r("#9a7354","#624b3e",7,5,1.75);ae(0,-2.81,7.71,15.92,6.2,1.12);for(let V of ro){n(h,V,6.64,-1.93,4.58,5.06,4.22,u),n(h,V,9.22,-1.93,4.7,.66,4.48,p),n(h,V,8.85,-1.93,4.63,.19,4.4,"#a66c50"),ae(V,-1.93,9.57,5.4,5.06,1.36);for(let P of[-1.12,1.12])i(h,V+P,8.16,.237,.45,1,"#514f47");for(let P=0;P<28;P++){let X=P*Math.PI/14,fe=n(h,V+Math.sin(X)*.7,7.39+Math.cos(X)*.7,.243,.124,.197,.12,"#ba8565");fe.rotation.z=-X}let H=new Je(new Yi(.6,40),oe);H.position.set(V,7.39,.317),h.add(H),n(h,V,11.14,-1.93,.059,.84,.061,v),n(h,V,11.44,-1.93,.39,.047,.061,v)}for(let V of[-1,1])for(let H of[-5.35,-8.22,-11.08,-13.95,-16.82,-19.69,-22.56]){let P=V===1?11.84+(H+5.42)*.035:-12.06+(H+4.77)*.029,X=H===-11.08?1.63:1.55,fe=new pt;fe.position.set(P,0,H),fe.rotation.y=V*Math.PI/2,h.add(fe);for(let O of[X,5.51])n(fe,0,O,.08,.91,1.76,.14,"#916e53"),n(fe,0,O,.161,.73,1.56,.07,"#4e4236"),n(fe,0,O-.86,.14,1.04,.095,.33,g),n(fe,0,O,.209,.041,1.54,.065,"#785d45")}for(let V of[-1.33,1.33]){n(h,V,6.38,.29,.26,3.55,.39,g);for(let H of[4.61,7.12,7.77])n(h,V,H,.33,.43,.2,.51,"#ab9070")}i(h,0,6.32,.25,2.47,2.05,"#bda17c"),i(h,0,6.7,.34,1.89,1.76,"#cfb793");let D=new sn;D.moveTo(-.39,.48).lineTo(.39,.48).lineTo(.32,-.13).quadraticCurveTo(.29,-.39,0,-.52).quadraticCurveTo(-.29,-.39,-.32,-.13).closePath();let $=new Je(new Tn(D,{depth:.07,bevelSize:.038,bevelThickness:.033,bevelSegments:2}),o("#ab906b"));$.position.set(0,7.43,.515),h.add($);for(let[V,H]of[[-1.25,["#ae2633","#d6ae47","#ae2633"]],[0,["#af4144","#ebdfc9","#567140"]],[1.25,["#344980","#344980","#344980"]]]){let P=new pt;P.position.set(V,5.22,.72),P.rotation.x=.25,h.add(P),n(P,0,1.21,0,.043,2.55,.043,"#635541");for(let[X,fe]of H.entries())n(P,.32,1.91-X*.28,.016,.68,.285,.025,fe)}}var _d="#393833",el="#644b3c",oo="#c5ad8b",Q2="#4e5e65";function Si(s,e,t,n,i,r,o,a,c="glass"){if(a(s,e,t,n,i+.19,r+.18,.15,o),a(s,e,t,n+.09,i,r,.066,c==="shutter"?"#777166":Q2),c==="shutter")for(let l=1;l<8;l++)a(s,e,t-r/2+l*r/8,n+.13,i,.021,.022,"#625d52");else a(s,e,t,n+.14,.042,r,.043,el),a(s,e,t+.24*r,n+.14,i,.043,.043,el),a(s,e-i*.2,t+.04,n+.127,i*.27,r*.85,.012,"#65757b");a(s,e,t-r/2-.05,n+.09,i+.28,.08,.23,o)}function y0(s,e,t,n,i,r,o=_d){for(let a of[t,t+.57])r(s,e,a,n,i,.049,.043,o);for(let a=-Math.floor(i/.28);a<=Math.floor(i/.28);a++)r(s,e+a*.125,t+.27,n,.025,.56,.035,o);for(let a of[-1,1])r(s,e+a*i*.5,t+.57,n-.26,.045,.045,.55,o)}function hs(s,e,t,n,i,r,o){r(s,e,t-.08,n-.22,i+.15,.15,.65,o),y0(s,e,t+.06,n+.095,i,r);for(let a of[-1,1])r(s,e+a*i*.34,t-.28,n-.25,.12,.26,.42,o)}function v0(s,e,t,n){let i=Math.ceil(e/.92),r=e/i;for(let o=0;o<i;o++){let a=(o+.5)*r-e*.5,c=n(s,a,t(a)+.16,.039,r+.015,.38,.096,"#a2998a");c.rotation.z=Math.atan2(t(a+r*.5)-t(a-r*.5),r)}}function yd(s,e,t,n,i,r,{block:o,arch:a},c){if(c==="apartment")return j2(s,e,t,i,o);if(c==="raso-white"||c==="raso-red")return ex(s,e,t,i,o,c);let l=Math.max(1,Math.floor(e/(r?2.55:2.9))),h=e/l,u=["#d3c7b1","#bda485","#ddd0b6","#ab9073"][n%4],d=r&&e>4&&n%7!==0;o(s,0,t-.15,.19,e,.25,.32,n%3===0?u:"#765c4b"),o(s,0,t-.42,.08,e,.088,.14,u),v0(s,e,i,o),d&&o(s,0,Math.max(i(0)+2.95,2.7),.12,e,.16,.28,u);for(let f=0;f<l;f++){let x=(f+.5)*h-e/2,g=i(x);if(f===0||!d){let p=Math.min(1.05,h*.58);o(s,x,g+.071,.19,p+.2,.14,.41,"#a89c87"),o(s,x,g+1.075,.12,p+.17,2.12,.15,u),o(s,x,g+1.06,.22,p,1.98,.067,n%4===0?"#545f50":el);for(let m of[-1,1])o(s,x+m*p*.23,g+1.06,.27,p*.36,1.72,.042,"#755b48");o(s,x+p*.25,g+1.02,.3,.057,.044,.052,"#ab9b6e")}else{let p=Math.min(1.89,h*.78),m=n%3===0?"#58645f":n%3===1?"#594239":"#726c5e";if(o(s,x,g+1.34,.12,p+.22,2.54,.18,u),o(s,x,g+1.31,.24,p,2.28,.07,m),o(s,x,g+1.28,.29,p-.22,1.88,.04,"#3f504f"),o(s,x,g+1.43,.321,.047,1.83,.046,m),o(s,x,g+2.35,.32,p-.18,.2,.08,m),o(s,x-p*.21,g+1.5,.324,p*.35,.87,.012,"#657370"),o(s,x+p*.17,g+.59,.34,p*.26,.48,.022,"#847961"),n%5===0){let v=o(s,x,g+2.58,.5,p+.15,.075,.68,n%2?"#7b554e":"#928474");v.rotation.x=.22}}for(let p=4.25,m=0;p<t-1.11;p+=2.8,m++){let v=(n+m)%5===0,_=r&&(n%3!==2||f===0);Si(s,x,p,.13,_?.86:.98,_?1.79:1.4,u,o,v?"shutter":"glass"),_&&(m===0||n%2===0)&&hs(s,x,p-.87,.66,Math.min(h*.8,1.48),o,u),r&&n%8===0&&f===l-1&&!v&&(o(s,x,p-.49,.47,.86,.21,.24,"#774e3b"),o(s,x,p-.34,.48,.79,.13,.2,"#566647"))}}}function j2(s,e,t,n,i){let r=Math.max(2,Math.round(e/3.5)),o=e/r,a="#ad8f65",c="#444443";v0(s,e,n,i),i(s,0,t-.15,.16,e,.24,.42,a);for(let l=0;l<r;l++){let h=(l+.5)*o-e/2,u=n(h),d=o*.84;i(s,h,u+1.36,.1,d,2.52,.17,"#544f47"),i(s,h,u+1.31,.2,d-.17,2.14,.049,"#404a4b");for(let f of[-1,1])i(s,h+f*d*.17,u+1.35,.24,.04,2.12,.04,"#c4c0ac");i(s,h,u+2.56,.225,d,.22,.11,c),i(s,h-o*.5,3,.22,.24,.42,.3,a);for(let f=4.4,x=0;f<t-1;f+=2.8,x++){let g=o*.64,p=(x+l)%4;if(i(s,h,f,.048,e/r*.78,1.96,.14,a),Si(s,h,f,.14,g,1.45,"#c7c1af",i),p){let v=1.36*(p===1?.4:p===2?.69:.96);i(s,h,f+.66-v*.5,.34,g-.065,v,.034,p===3?"#d7d0bc":"#b0a694");for(let _=.1;_<v;_+=.115)i(s,h,f+.66-_,.363,g-.068,.012,.013,"#968e80")}(l===0||l===r-1)&&(i(s,h,f-.92,.45,o*.93,.13,.78,"#a79a89"),y0(s,h,f-.82,.83,o*.87,i,c))}}}function ex(s,e,t,n,i,r){let o=r==="raso-white",a=o?"#ddd7c8":"#a75e4c",c=o?"#c5bcb0":"#e0cbbb",l=Math.max(1,Math.round(e/(o?2.45:2.55))),h=e/l;i(s,0,t*.5,.027,e,t,.085,a),v0(s,e,n,i);for(let u of[-1,1])i(s,u*(e*.5-.13),t*.52,.089,.21,t*.95,.14,c);for(let u of[2.77,t-.23])i(s,0,u,.19,e,.18,.36,c);for(let u=0;u<l;u++){let d=(u+.5)*h-e/2,f=n(d);i(s,d,f+1.21,.12,h*.85,2.34,.07,c),i(s,d,f+1.14,.19,h*.69,2.12,.07,o?"#4c5450":"#78614f"),o&&i(s,d,f+2.28,.25,h*.74,.21,.15,"#514c40");for(let x=4.12,g=0;x<t-1.15;x+=2.8,g++){let p=Math.min(h*.65,o?1.06:1.55);if(Si(s,d,x,.12,p,1.7,c,i),o)hs(s,d,x-.83,.69,Math.min(h*.87,1.83),i,c);else{for(let m of[.29,.35])for(let v of[-.25,.25])i(s,d+p*v,x,m,.028,1.68,.04,c);for(let m of[-.4,0,.4])i(s,d,x+m,.339,p,.034,.059,c);g===0&&hs(s,d,x-.86,.68,Math.min(h*.9,2),i,c)}}}}function tl(s,e,t,{facade:n,grade:i}){let r=Math.atan2(e[1]-t[1],t[0]-e[0]);return n(s,e,t,i((e[0]+t[0])/2+Math.sin(r)*.62,(e[1]+t[1])/2+Math.cos(r)*.62))}function tx(s,e){let{block:t,arch:n,grade:i}=e,r=tl(s,[-85.54,-42.23],[-100.28,-51.56],e),o=17.4,a=h=>i(r.position.x+Math.cos(r.rotation.y)*h+Math.sin(r.rotation.y)*.45,r.position.z-Math.sin(r.rotation.y)*h+Math.cos(r.rotation.y)*.45)-r.position.y;v0(r,o,a,t),t(r,0,4,.02,o,8,.06,"#c7ab8e"),t(r,0,8.27,.13,o,.28,.35,"#9b795a");let c=-1.85,l=a(c);n(r,c,l+.05,.18,3.55,3.27,"#a58a69"),n(r,c,l+.1,.275,2.68,2.95,"#4e3e32");for(let h=-4;h<=4;h++){t(r,c+h*.27,l+1.14,.367,.245,2.06,.047,h%3?"#68513e":"#755943");for(let u=0;u<4;u++)t(r,c+h*.27,l+.34+u*.54,.401,.049,.049,.043,_d)}t(r,c,l+.13,.34,4,.22,.57,oo),t(r,c,l+3.26,.31,4.72,.22,.5,oo);for(let h of[-1,1]){for(let u of[1.71,2.05]){let d=c+h*u;t(r,d,l+.53,.31,.32,.96,.35,"#ab8b66"),t(r,d,l+1.72,.3,.23,1.59,.23,oo),t(r,d,l+2.65,.32,.43,.27,.39,"#b39570")}t(r,c+h*1.35,l+2.88,.34,.26,.2,.08,"#66594d")}Si(r,c,4.5,.15,1.41,1.7,oo,t),hs(r,c,3.49,.78,3.58,t,oo);for(let h of[-6.5,2.35,6.35]){t(r,h,a(h)+1.08,.14,1.06,2.08,.13,"#6b5445");for(let u of[4.24,6.82])Si(r,h,u,.11,.95,1.45,"#bc9e7d",t)}}function nx(s,e){let{block:t,arch:n,stone:i}=e,r=tl(s,[-221.23,-163.91],[-210.94,-154.8],e),o=i("#a14d37","#9e7561",8,20,2.35),a="#b8996a";t(r,0,5.25,.1,13.7,10.6,.24,o),t(r,0,.37,.247,13.73,.79,.13,"#a39985"),t(r,0,10.55,.25,13.9,.3,.51,o),t(r,0,4.14,.42,13.9,.32,.96,a);for(let c of[-4.75,-1.6,1.6,4.75]){n(r,c,.1,.26,2.13,3.33,"#c4b8a5");for(let l=-1;l<=1;l++)t(r,c+l*.35,2.7+Math.abs(l)*.19,.347,.078,.2,.03,"#464039")}for(let c of[-1,1]){let l=c*4.85;for(let h of[5.55,8.45]){t(r,l,h,.54,3,2.65,.84,"#8e7758"),t(r,l,h+.18,1,2.8,2.31,.087,"#67747a"),t(r,l,h-1.08,1.06,3.1,.19,.28,a);for(let u=-4;u<=4;u++)if(t(r,l+u*.336,h+.15,1.057,.05,2.28,.054,a),u%2===0){let d=t(r,l+u*.336,h+.7,1.1,.035,.59,.025,a);d.rotation.z=u%4===0?.52:-.52}for(let u of[-.64,.52,1.13])t(r,l,h+u,1.063,2.81,.065,.044,a);for(let u of[-1,1])t(r,l+u*1.45,h,.95,.16,2.65,.22,a)}t(r,l,9.98,.66,3.3,.28,1.16,a);for(let h of[-1.23,1.23]){let u=l+h;t(r,u,3.63,.43,.27,.78,.26,a),t(r,u,3.9,.57,.4,.48,.29,a),t(r,u,3.28,.3,.16,.4,.23,a)}}for(let c of[-1.45,1.45]){for(let l of[5.75,8.57])Si(r,c,l,.28,1.04,1.94,a,t);hs(r,c,7.66,.83,1.74,t,a)}y0(r,0,4.32,.93,6.65,t,a)}function ix(s,e){let{block:t,arch:n,stone:i}=e,r=tl(s,[-182.45,-129.24],[-169.61,-117.9],e),o="#c8b69b",a=i("#8e5142","#8e6e5f",7,18,2.3);t(r,0,5.3,.09,17.1,10.55,.25,a),t(r,0,2.03,.22,17.21,4.02,.26,"#aaa293"),t(r,0,4.19,.51,17.25,.3,.61,o),t(r,0,10.55,.28,17.56,.25,.65,o),t(r,0,1.81,.44,3.63,3.6,.22,"#363431"),t(r,0,3.55,.61,4.02,.26,.27,o),t(r,0,6.02,.47,4.95,3.06,.68,o);for(let c of[-1.57,0,1.57])Si(r,c,6.03,.83,1.35,2.63,o,t,"shutter");hs(r,0,7.59,1.11,4.9,t,o);for(let c of[-1,1]){let l=c*5.74;t(r,l,7.09,.24,3.46,7.1,.38,o),t(r,l,11.06,-.35,3.6,.95,1.5,"#615653"),n(r,l,7.49,.51,2.32,2.58,"#6f6354"),Si(r,l,6.4,.51,1.66,1.86,o,t,"shutter"),hs(r,l,5.38,.9,2.38,t,o),n(r,l,.12,.38,2.89,3.46,"#74675b"),n(r,l,.17,.48,2.54,3.1,"#47443d");for(let h of[-1,1])t(r,l+h*1.55,7.29,.53,.26,6.7,.44,o)}y0(r,0,10.67,.53,7.1,t,o)}var nl={"5640602WM8854S":{height:8.7,wall:"#c7ab8e",draw:tx},"5642672WM8854S":{height:10.45,wall:"#a64d37",draw:nx},"5642667WM8854S":{height:10.3,wall:"#b5a28d",draw:ix}};var b0=new xi(1,1,1),sx=new $i(1,2),il=new Map,Wn=s=>typeof s!="string"?s:(il.has(s)||il.set(s,new Et({color:s,roughness:.89})),il.get(s));function rt(s,e,t,n,i,r,o,a,c=0){let l=new Je(b0,Wn(a));return l.position.set(e,t,n),l.scale.set(i,r,o),l.rotation.y=c,l.castShadow=l.receiveShadow=!0,s.add(l),l}function us(s,e,t,n,i){let r=document.createElement("canvas");r.width=r.height=256;let o=r.getContext("2d");o.fillStyle=e,o.fillRect(0,0,256,256);let a=27,c=()=>(a=Math.imul(a,1664525)+1013904223>>>0,a/4294967296),l=256/t,h=256/n;for(let d=0;d<n;d++)for(let f=-1;f<t;f++)o.fillStyle=s,o.fillRect((f+d%2*.5)*l+1,d*h+1,l-1.6,h-1.6),o.fillStyle=c()<.5?"#462616":"#fff4d8",o.globalAlpha=c()*.22,o.fillRect((f+d%2*.5)*l+1,d*h+1,l-1.6,h-1.6),o.globalAlpha=1;for(let d=0;d<5800;d++)o.fillStyle=c()<.5?"#28190e14":"#fff9e324",o.fillRect(c()*256,c()*256,1+c()*3,1);let u=new On(r);return u.colorSpace=yt,u.wrapS=u.wrapT=Un,u.repeat.setScalar(1/i),u.anisotropy=4,new Et({map:u,bumpMap:u,bumpScale:.038,roughness:.91})}function Gn(s,e,t){let n=!1;for(let i=0,r=t.length-1;i<t.length;r=i++){let[o,a]=t[i],[c,l]=t[r];a>e!=l>e&&s<(c-o)*(e-a)/(l-a)+o&&(n=!n)}return n}function sl(s){let[e,...t]=s,n=r=>r.map(([o,a])=>new Se(o,a)),i=new sn(n(e));return i.holes=t.map(r=>new Ki(n(r))),i}function vd(s,e,t,n,i,r=0){let o=sl(e),a=t?new Tn(o,{depth:t,bevelEnabled:!1}):new En(o);a.rotateX(Math.PI/2);let c=new Je(a,t?[Wn(i),Wn(n)]:new Et({color:i,side:Jt}));c.position.y=r+t,c.castShadow=!!t,c.receiveShadow=!0,s.add(c)}function Cn(s,e,t,n,i,r,o){let a=i/2,c=r-a,l=new sn;l.moveTo(-a,0),l.lineTo(a,0),l.lineTo(a,c),l.absarc(0,c,a,0,Math.PI,!1),l.lineTo(-a,0);let h=new Je(new Tn(l,{depth:.07,bevelEnabled:!1,curveSegments:9}),Wn(o));h.position.set(e,t,n),s.add(h)}function ao(s,e,t,n=0){let i=new pt;return i.position.set((e[0]+t[0])/2,n,(e[1]+t[1])/2),i.rotation.y=Math.atan2(e[1]-t[1],t[0]-e[0]),s.add(i),i}function M0(s,e,t,n,i,r,o){let a=new Je(new Ir(e,t,n,24),Wn(r));a.position.set(0,i,o),a.castShadow=!0,s.add(a)}function rx(s,e,t){let n=ao(s,[26.59,-14.89],[32.52,9.78],t(29.56,-2.56)),i="#aa8860",r="#c09e71",o="#84694f";rt(n,0,7.05,.14,25.25,14.1,.44,i);for(let x=0;x<5;x++){let g=(x-2)*4.65;Cn(n,g,.55,.39,3.55,5.25,r),Cn(n,g,.57,.49,3.05,4.93,"#312a23");for(let p=-5;p<=5;p++)rt(n,g+p*.24,1.98,.6,.033,2.85,.055,"#494239");if(x===2)Cn(n,g,7.55,.44,2.1,3.6,r),Cn(n,g,7.7,.54,1.6,3.15,o);else{rt(n,g,9,.48,2.25,3.05,.22,o),rt(n,g,9,.62,1.62,2.55,.12,"#665748"),rt(n,g,10.58,.65,2.45,.25,.49,r);for(let p=-2;p<=2;p++)rt(n,g+p*.29,7.45,.63,.14,.56,.15,r)}}for(let x=0;x<6;x++){let g=(x-2.5)*4.68;rt(n,g,6.8,.47,.74,12.7,.45,e),rt(n,g,12.9,.61,1.13,.45,.64,r)}for(let[x,g]of[[.33,.32],[6.62,.24],[12.15,.23],[13.46,.3],[14.12,.46]])rt(n,0,x,.49,25.5,g,.9,r);let a=new sn;a.moveTo(-9.3,14.2),a.lineTo(9.3,14.2),a.lineTo(0,18.05),a.closePath();let c=new Je(new Tn(a,{depth:.65,bevelEnabled:!1}),Wn(o));c.position.z=.2,n.add(c);for(let x of[-1,1]){let g=rt(n,x*4.65,16.15,.91,10.05,.35,.55,r);g.rotation.z=-x*.392}let l=document.createElement("canvas");l.width=l.height=128;let h=l.getContext("2d");h.fillStyle="#eee2bd",h.fillRect(0,0,128,128),h.strokeStyle="#3e3326",h.lineWidth=3,h.beginPath(),h.arc(64,64,59,0,7),h.stroke();for(let x=0;x<12;x++){let g=x*Math.PI/6;h.beginPath(),h.moveTo(64+Math.sin(g)*48,64+Math.cos(g)*48),h.lineTo(64+Math.sin(g)*55,64+Math.cos(g)*55),h.stroke()}h.beginPath(),h.moveTo(91,46),h.lineTo(64,64),h.lineTo(48,50),h.stroke();let u=new On(l);u.colorSpace=yt;let d=new Je(new Yi(.79,32),new Et({map:u}));d.position.set(0,15.95,.94),n.add(d),rt(n,0,16.7,-3.3,6.5,6.1,6.3,e),rt(n,0,19.65,-3.3,7.05,.58,6.9,r),M0(n,2.67,2.67,5.15,22.35,i,-3.3);for(let x=0;x<8;x++){let g=x*Math.PI/4,p=new pt;p.rotation.y=g,p.position.set(Math.sin(g)*2.65,20.65,-3.3+Math.cos(g)*2.65),n.add(p),Cn(p,0,0,.03,1.08,3.5,o),Cn(p,0,.1,.13,.83,3.14,"#282421")}M0(n,2.95,2.95,.5,25.04,r,-3.3);let f=new Je(new Br([[2.83,0],[2.65,.85],[2.18,1.82],[1.45,2.55],[.87,2.8]].map(([x,g])=>new Se(x,g)),28),Wn(o));f.position.set(0,25.25,-3.3),f.castShadow=!0,n.add(f),M0(n,.82,.95,1.8,28.85,r,-3.3),M0(n,.14,1.02,1.05,30.23,o,-3.3),rt(n,0,31.22,-3.3,.09,1.23,.09,"#504a3b"),rt(n,0,31.44,-3.3,.76,.09,.09,"#504a3b")}function ox(s,e,t){for(let[n,i,r]of[[[-28.82,28.67],[-37.21,32.56],3],[[-38.7,31.67],[-41.66,8.89],8]]){let o=ao(s,n,i,t((n[0]+i[0])/2,(n[1]+i[1])/2)),a=Math.hypot(n[0]-i[0],n[1]-i[1]);rt(o,0,3.65,.13,a,7.3,.42,e);for(let c of[.35,3.62,7.2])rt(o,0,c,.36,a,.22,.52,"#a78059");rt(o,0,3.58,.64,a,.19,.9,"#836045");for(let c=0;c<r;c++){let l=a/r,h=(c+.5)*l-a/2;for(let u of[.58,4.24])Cn(o,h,u,.41,l*.79,2.56,"#9b6749"),Cn(o,h,u+.08,.51,l*.64,2.35,"#d7cbb4"),Cn(o,h,u+.19,.61,l*.51,2.06,"#48433c"),rt(o,h,u+1.15,.73,l*.51,.07,.07,"#c7c2ae"),rt(o,h,u+1.13,.73,.067,1.91,.067,"#c7c2ae")}if(r===8){for(let h=0;h<3;h++)rt(o,0,.085+h*.16,.82+(2-h)*.37,5.9,.17,1,"#aaa292");let c=rt(o,-6,.23,1.08,5.1,.18,1.06,"#b1aa9c");c.rotation.z=.09;let l=rt(o,-6,1.02,1.58,5.1,.048,.048,"#9b9e91");l.rotation.z=.09;for(let h=0;h<5;h++)rt(o,-8.4+h*1.16,.65+h*.1,1.58,.045,.58,.045,"#9b9e91")}}}var Md=["#d7c4a4","#c19261","#e0d9c6","#b8694e","#d4aa60","#bdb3a0","#ac8c75"];function ax(s){let e=s.slice(0,-1).filter((n,i)=>!i||Math.hypot(n[0]-s[i-1][0],n[1]-s[i-1][1])>.015),t=0;for(;t<e.length&&e.length>3;){let n=e[(t+e.length-1)%e.length],i=e[t],r=e[(t+1)%e.length];so(i[0],i[1],n,r).distance<.041?(e.splice(t,1),t=Math.max(0,t-1)):t++}return[...e,e[0]]}function cx(s,e,t,n,i,r,o,a,c,l){for(let h=1;h<e.length;h++){let u=e[h-1],d=e[h],f=d[0]-u[0],x=d[1]-u[1],g=Math.hypot(f,x);if(g<2.8)continue;let p=(u[0]+d[0])/2,m=(u[1]+d[1])/2,v=-x/g,_=f/g,M=F=>!r(p+F*v*.62,m+F*_*.62)&&i(p+F*v*1.35,m+F*_*1.35),R=M(1);if(!R&&!M(-1))continue;let S=R?ao(s,u,d,o):ao(s,d,u,o);yd(S,g,t,n,F=>a(p+Math.cos(S.rotation.y)*F+Math.sin(S.rotation.y)*.48,m-Math.sin(S.rotation.y)*F+Math.cos(S.rotation.y)*.48)-o,c(p,m)<8,{block:rt,arch:Cn},l)}}function lx(s){s.updateMatrixWorld(!0);let e=new Map;s.traverse(t=>{if(t.geometry===b0){let n=t.getWorldPosition(new C),i=[t.material.id,Math.floor(n.x/55),Math.floor(n.z/55)].join(":");e.has(i)||e.set(i,{mat:t.material,objects:[]}),e.get(i).objects.push(t)}});for(let{mat:t,objects:n}of e.values()){let i;if(t.map){let r=n.map(a=>{let c=b0.clone(),l=c.attributes.uv,{x:h,y:u,z:d}=a.scale;for(let f=0;f<l.count;f++){let x=Math.floor(f/4);l.setXY(f,l.getX(f)*(x<2?d:h),l.getY(f)*(x===2||x===3?d:u))}return c.applyMatrix4(a.matrixWorld),a.removeFromParent(),c}),o=m0(r);for(let a of r)a.dispose();i=new Je(o,t)}else i=new Sn(b0,t,n.length),n.forEach((r,o)=>{i.setMatrixAt(o,r.matrixWorld),r.removeFromParent()});i.castShadow=i.receiveShadow=!0,s.add(i)}}function bd(s,e,t){let n=new pt;s.add(n);let i=e.streets.find(D=>D.id==="22977517").points,r=e.streets.filter(D=>!D.area).map(D=>({...D,width:D.kind==="tertiary"?7:D.kind==="pedestrian"?3.5:5.4})),o=e.buildings.find(D=>D.ref===fd),a=e.buildings.flatMap(D=>D.polygons.map($=>({rings:$,hall:D===o}))),c=new Map,l=20;for(let D of a){let $=D.rings[0],V=X=>$.map(fe=>Math.floor(fe[X]/l)),H=V(0),P=V(1);for(let X=Math.min(...H);X<=Math.max(...H);X++)for(let fe=Math.min(...P);fe<=Math.max(...P);fe++){let O=X+","+fe;c.has(O)||c.set(O,[]),c.get(O).push(D)}}let h=ad(t),u=hd(r,h.height),d=md(e,u),f=d.grade,x=(D,$)=>(c.get(Math.floor(D/l)+","+Math.floor($/l))||[]).some(({rings:[V,...H],hall:P})=>!Gn(D,$,V)||H.some(X=>Gn(D,$,X))?!1:!P||d.local(D,$)[1]<=d.rear),g=(D,$,V,H)=>so(D,$,V,H).distance,p=(D,$,V,H)=>D.points.some((P,X)=>X&&g($,V,D.points[X-1],P)<D.width/2+H),m=r.filter(D=>e.route.ids.includes(D.id)).flatMap(D=>D.points.slice(1).map(($,V)=>[D.points[V],$])),v=(D,$)=>Math.min(...m.map(([V,H])=>g(D,$,V,H))),_,M=[],R=(D,$,V)=>D.some(([H,P,X])=>($-H)**2+(V-P)**2<X*X),S=(D,$)=>x(D,$)||d.blocks(D,$)||R(M,D,$)||_&&(Gn(D,$,_.island)||R(_.props,D,$))||!1,L=(D,$)=>d.walkable(D,$)||Gn(D,$,i)||Gn(D,$,e.route.mercadal)||r.some(V=>p(V,D,$,Qs.has(V.id)?5.6:2.4))||D<-27&&D>-43&&$>7&&$<32;h.base(n,"#8e8272");let F=us("#696966","#676762",1,1,1.3),w=(D,$,V)=>h.surface(new En(sl([D])),$,V);for(let D of r)for(let $=1;$<D.points.length;$++){let V=D.points[$-1],H=D.points[$],P=H[0]-V[0],X=H[1]-V[1],fe=Math.hypot(P,X);if(fe<.1)continue;let O=D.width/2,I=(k,re,ce)=>[k[0]+(P*ce-X*re)/fe,k[1]+(X*ce+P*re)/fe];Qs.has(D.id)||w([I(V,-O,-.26),I(H,-O,.26),I(H,O,.26),I(V,O,-.26)],F,-.045)}let T=us("#a2a19e","#807c76",6,6,3.4);w(i,T,.008);let U=us("#c6b598","#a99c83",4,7,5.6),J=(D,$)=>[D*.908+$*.419-6,-D*.419+$*.908+2];for(let D=-39;D<=32;D+=7.1)for(let $=-35;$<40;$+=1.2)for(let V of[0,1]){let H=(X,fe)=>V?J(fe,X):J(X,fe),P=[H(D-.22,$),H(D+.22,$),H(D+.22,$+1.201),H(D-.22,$+1.201)];P.every(([X,fe])=>Gn(X,fe,i))&&w(P,U,.023+V*.002)}let ne=us("#a66a47","#9c795d",8,16,2.4),ee=us("#af9069","#91785a",5,9,3.6),oe=Md.map(D=>us(D,D,3,3,4.4));e.buildings.forEach((D,$)=>{if(D===o)return;let V=D.landmark||(D.ref==="5840028WM8854S"?"church":D.ref==="5539343WM8853N"?"market":""),H=nl[D.ref],P=D.floors||3+($%4===0?1:$%7===0?-1:0),X=H?.height??(V==="church"?11.8:V==="market"?7.05:3.15+Math.max(0,P-1)*2.8+.46);for(let fe of D.polygons){let O=fe[0],I=O.map(([pe,z])=>f(pe,z)).sort((pe,z)=>pe-z),k=I[Math.floor(I.length/2)],re=I[0]-.45,ce=H?.wall?Wn(H.wall):V==="church"?ee:V==="market"||$%6===0||P>=6?ne:oe[$%Md.length];vd(n,fe,X+k-re,ce,$%3?"#875942":"#9e674a",re);let me=D.ref==="5840001WM8854S"?"raso-red":D.ref==="5640917WM8854S"?"raso-white":P>=6?"apartment":null;!V&&!H&&cx(n,ax(O),X,$,L,x,k,f,v,me)}});let ae={block:rt,stone:us,material:Wn,facade:ao,arch:Cn,shape:sl,terrain:h,grade:f};o&&gd(n,o,d,{...ae,polygon:vd});for(let D of Object.values(nl))D.draw(n,ae);rx(n,ee,f),ox(n,ne,f),[[-29,3],[-32,17],[-14,-8],[4,-15],[19,-13],[24,-3],[26,5],[19,8],[-11,13],[-18,16]].forEach(([D,$],V)=>{if(S(D,$))return;let H=new pt;if(H.position.set(D,f(D,$),$),n.add(H),V%3===0){M.push([D,$,.15]),rt(H,0,2.65,0,.14,5.3,.14,"#404a49"),rt(H,0,.27,0,.27,.54,.27,"#494b42");for(let P of[-1,1])rt(H,P*.42,4.85,0,.82,.09,.11,"#414847"),rt(H,P*.83,4.82,0,.36,.15,.25,"#d3c9ac")}else{M.push([D,$,.48]),rt(H,0,.19,0,.99,.38,.99,"#8e6e52"),rt(H,0,1.12,0,.17,1.85,.17,"#5e4d37");for(let P=0;P<4;P++){let X=new Je(sx,Wn(["#46613a","#526d43","#5c7546","#405d3b"][P]));X.position.set((P-1.5)*.24,2.14+P%2*.34,Math.sin(P)*.34),X.scale.set(.73,.65,.64),X.castShadow=!0,H.add(X)}}});for(let[D,$]of[[-13,6],[-8,4],[12,4]]){let V=f(D,$),H=new pt;H.position.set(D,V,$),H.rotation.y=.42,n.add(H);for(let P of[-1,1])rt(H,P*1.04,.28,0,.3,.56,.63,"#d1cbc1"),rt(H,P*1.04,.66,-.16,.3,.24,.31,"#d1cbc1");rt(H,0,.37,0,1.9,.31,.52,"#c7c0b3");for(let P=-2;P<=2;P++)rt(H,0,.56,P*.082,1.9,.065,.069,"#805747");for(let P of[-.78,-.39,0,.39,.78])M.push([D+Math.cos(.42)*P,$-Math.sin(.42)*P,.33])}return _=ud(n,e,r,x,ae),h.finish(n),lx(n),{plaza:i,roads:r,walkable:L,blocks:S,grade:f,animate:_.animate,metresAboveSeaLevel:h.zero,routeRoads:_.routeRoads,island:_.island,streetAt:(D,$)=>Gn(D,$,i)?"Plaza del Raso":Math.hypot(D+292,$+199)<31?"Glorieta de Quintiliano":r.find(V=>V.name&&p(V,D,$,3.8))?.name||"Casco hist\xF3rico"}}var Sd={man:{jacket:5399895,pants:4277322,skin:12816752,hair:4207660,boot:4995890},woman:{jacket:10508098,pants:4019052,skin:13211260,hair:4599331,boot:6308921},mayor:{jacket:5857909,pants:5657680,skin:12952202,hair:8484974,boot:4275509},neighbour:{jacket:9141345,pants:5594448,skin:11436127,hair:6640454,boot:4669496}};function rl(s,e="man",t=!1){e=e.replace(/-original$/,"");let n=[],i=[],r=[],o=[],a=[],c=[],l=e.endsWith("-demo");l&&(e=e.slice(0,-5));let h=e==="woman",u=e==="mayor",d=Sd[e]||Sd.man,f={...d,...t?{jacket:h?8408389:4414316}:null},x=new Fe(f.jacket),g=new Fe(f.pants),p=(O,I,k)=>[[s[O],1-k],[s[I],k]],m=(O,I,k)=>ze.smoothstep(k,O,I);function v(O,I,k,re,ce){let me=new Fe(re),pe=.97+.018*Math.sin(O*67+I*91+k*38);n.push(O,I,k),i.push(me.r*pe,me.g*pe,me.b*pe);let z=ce.filter(G=>G[1]>0);for(let G=0;G<4;G++)r.push(z[G]?.[0]||0),o.push(z[G]?.[1]||0)}let _=(O,I)=>O.clone().multiplyScalar(I);function M(O,I,k,re,ce=20,me){let pe=n.length/3;for(let z of O)for(let G=0;G<=ce;G++){let N=G/ce*Math.PI*2,[b,Z,B]=I==="y"?[z[0]+Math.cos(N)*z[3],z[1],z[2]+Math.sin(N)*z[4]]:I==="x"?[z[0],z[1]+Math.cos(N)*z[3],z[2]+Math.sin(N)*z[4]]:[z[0]+Math.cos(N)*z[3],z[1]+Math.sin(N)*z[4],z[2]];me&&([b,Z,B]=me(b,Z,B,N)),v(b,Z,B,typeof k=="function"?k(b,Z,B,N):k,re(b,Z,B))}for(let z=0;z<O.length;z++)c.push([pe+z*(ce+1),pe+z*(ce+1)+ce]);for(let z=0;z<O.length-1;z++)for(let G=0;G<ce;G++){let N=pe+z*(ce+1)+G,b=N+ce+1;I==="y"?a.push(N,b,N+1,b,b+1,N+1):a.push(N,N+1,b,b,N+1,b+1)}}function R(O,I,k,re,ce=16,me=9){let pe=[];for(let z=0;z<=me;z++){let G=z/me*Math.PI;pe.push([O[0],O[1]-Math.cos(G)*I[1],O[2],Math.max(1e-4,Math.sin(G)*I[0]),Math.max(1e-4,Math.sin(G)*I[2])])}M(pe,"y",k,()=>[[s[re],1]],ce)}let S=(O,I)=>I<1.15?p("pelvis","spine",m(.92,1.16,I)):p("spine","chest",m(1.18,1.43,I)),L=h?.201:.181,F=h?.148:.179,w=h?.2:.231,T=t?.011:0;M([[0,.875,-.008,L,.117],[0,.916,-.005,L+.003,.124],[0,.968,-.011,L-.005,.119],[0,1.037,-.014,F+.011,.113],[0,1.102,-.017,F,.108],[0,1.165,-.014,F+.012,.117],[0,1.218,-.008,w-.034,.129],[0,1.27,.002,w-.025,h?.145:.137],[0,1.332,-.002,w-.014,.132],[0,1.383,-.008,w,.118],[0,1.431,-.009,w-.009,.102],[0,1.465,-.007,w-.048,.092],[0,1.497,0,.08,.067]].map(([O,I,k,re,ce])=>[O,I,k,re+T,ce+T]),"y",(O,I,k,re)=>_(x,1+.065*Math.sin(I*61+re*.92)+(I<.93?-.16:0)),S,32),M([[0,.805,-.012,L-.02,.099],[0,.854,-.013,L+.014,.119],[0,.901,-.006,L+.01,.126],[0,.958,-.006,L,.118]],"y",f.pants,()=>[[s.pelvis,1]],28),M([[0,1.47,0,.059,.059],[0,1.54,0,.06,.061],[0,1.58,.006,.065,.064]],"y",f.skin,(O,I)=>p("neck","head",m(1.51,1.57,I)),18);let U=new Fe(f.skin),J=new Fe(11892320),ne=new Fe(6050120),ee=(O,I,k)=>Math.exp(-(((O-I)/k)**2));function oe(O,I,k){if(k<.037)return U;let re=ee(Math.abs(O),.059,.024)*ee(I,1.65,.022),ce=ee(I,1.594,.036);return U.clone().lerp(J,re*(h?.31:.21)).lerp(ne,(h?0:u?.1:.17)*ce)}M([[0,1.545,.017,.036,.043],[0,1.559,.021,.049,.058],[0,1.575,.017,.061,.069],[0,1.599,.013,.073,.079],[0,1.622,.01,.081,.083],[0,1.645,.004,.087,.088],[0,1.663,0,.089,.089],[0,1.682,0,.09,.089],[0,1.695,0,.087,.088],[0,1.711,-.004,.086,.09],[0,1.748,-.009,.078,.083],[0,1.775,-.012,.061,.069],[0,1.796,-.016,.031,.039],[0,1.801,-.016,.001,.001]],"y",oe,()=>[[s.head,1]],36,(O,I,k,re)=>{let ce=Math.max(0,Math.sin(re))**3,me=1-(h?.14:.03)*ee(I,1.571,.061),pe=1+(h?.045:0)*ee(I,1.644,.027);return[O*me*pe*(h?.95:1),I,k+ce*((h?.017:.023)*ee(O,0,.019)*ee(I,1.665,.036)-.011*ee(Math.abs(O),.035,.021)*ee(I,1.686,.013)+.005*ee(O,0,.033)*ee(I,1.624,.012))]});let ge=new Fe(t?5001555:f.hair),D=[],$=(O,I)=>h&&I<1.58?p("neck","head",m(1.46,1.58,I)):[[s.head,1]];for(let O=0;O<=16;O++){let I=O/16*Math.PI/2,k=1.713+Math.sin(I)*(t?.103:h?.111:.092);D.push([0,k,-.011,Math.max(.001,Math.cos(I)*(h?.102:.093)),Math.max(.001,Math.cos(I)*(h?.108:.094))])}if(M(D,"y",(O,I,k,re)=>_(ge,1+.12*Math.sin((h?23:14)*re+I*49)),$,36,(O,I,k,re)=>{let ce=m(.03,.78,Math.sin(re)),me=1-m(1.72,1.814,I),pe=h&&!t?(.006*Math.sin(re*17+I*84)+.004*Math.sin(re*29-I*124))*me:0;return[O+Math.cos(re)*pe,I-me*(ce*(.018+.012*Math.sin(re*3))+(1-ce)*(h?.079:.057)),k+Math.sin(re)*pe]}),h){let I=function(re,ce,me,pe,z,G,N,b){let Y=n.length/3;for(let K=0;K<=18;K++){let Q=K/18,he=N+Q*Math.PI*2*pe,_e=.7+.3*Math.sin(Q*Math.PI),E=re+Math.cos(he)*G*_e,y=me+Math.sin(he)*G*_e,W=ce-z*Q;for(let le=0;le<=7;le++){let se=le/7*Math.PI*2,j=(.009+.004*Math.sin(Q*Math.PI))*(.36+.64*Math.sin(Math.PI*Q)**.24);v(E+Math.cos(he)*Math.cos(se)*j,W+Math.sin(se)*j,y+Math.sin(he)*Math.cos(se)*j,_(O,.89+.18*Math.sin(se+Q*4)+.09*(b%3)),$(E,W))}c.push([Y+K*8,Y+K*8+7])}for(let K=0;K<18;K++)for(let Q=0;Q<7;Q++){let he=Y+K*8+Q,_e=he+7+1;a.push(he,he+1,_e,_e,he+1,_e+1)}},O=new Fe(f.hair),k=t?1:2;for(let re=0;re<k;re++)for(let ce=0;ce<12;ce++){let me=Math.PI*(.94+ce*.102)+re*.13,pe=Math.cos(me)*(.091+re*.012),z=-.006+Math.sin(me)*(.092+re*.009);I(pe,1.725+re*.052,z,1.7+ce%4*.26,.15+re*.037+ce%3*.024,.016+ce%3*.003,ce*.79,re*12+ce)}if(!t)for(let re=0;re<8;re++){let ce=.27+re*.36;I(Math.cos(ce)*.085,1.776+.014*Math.sin(ce),Math.sin(ce)*.061,1.22,.066+re%3*.013,.014,re*.52,re)}}for(let O of[-1,1])R([O*(h?.081:.087),1.656,-.003],[.013,.026,.016],f.skin,"head",12,7),R([O*(h?.088:.094),1.656,.005],[.006,.014,.01],10777440,"head",10,6),R([O*.034,1.687,.079],[.014,.0046,.007],13945788,"head",12,5),R([O*.034,1.687,.085],[.005,.0046,.003],h?5196856:3818297,"head",10,5),R([O*.035,1.701,.081],[.019,.0031,.005],f.hair,"head",12,4);R([0,1.655,.106],[.013,.012,.011],f.skin,"head",12,7),R([0,1.622,.094],[.023,.003,.005],h?10050643:8673357,"head",14,5);for(let O of[-1,1])R([O*.044,1.483,.052],[.031,.025,.025],6910558,"chest",12,5);if(l){M([[0,1.445,-.005,.096,.073],[0,1.471,-.012,.081,.069],[0,1.497,-.009,.07,.062],[0,1.505,-.008,.067,.06]],"y",(I,k,re,ce)=>_(x,.72+.18*Math.cos(ce)),S,28);for(let I of[-1,1]){let k=[[I*.149,1.245,-.1,.009,.006],[I*.171,1.3,-.1,.009,.006],[I*.182,1.35,-.091,.008,.006],[I*.162,1.416,-.076,.007,.006]];M(k,"y",_(x,.64),S,8);let re=[[I*.092,.817,-.088,.044,.006],[I*.094,.853,-.112,.053,.005],[I*.096,.889,-.112,.048,.005]];M(re,"y",_(g,.82),()=>[[s.pelvis,1]],12)}}let V=[[0,.902,.121],[0,.968,.109],[0,1.037,.101],[0,1.102,.093],[0,1.165,.105],[0,1.218,.123],[0,1.27,h?.149:.141],[0,1.332,.132],[0,1.383,.111],[0,1.431,.096],[0,1.465,.087],[0,1.494,.069]].map(([O,I,k])=>[O,I,k+T,.005,.004]);M(V,"y",t?12696484:9668470,S,8);for(let O of[-1,1]){let I=[[O*.09,.966,.101,.006,.003],[O*.106,.992,.085,.006,.003],[O*.121,1.018,.063,.006,.003],[O*.139,1.047,.048,.005,.003]].map(([k,re,ce,me,pe])=>[k,re,ce+T,me,pe]);M(I,"y",_(x,.72),S,8)}for(let[O,I]of[[-1,"right"],[1,"left"]]){let k=O*.105,re=(G,N)=>N>.84?p(I+"Thigh","pelvis",m(.84,.95,N)):p(I+"Shin",I+"Thigh",m(.4,.56,N));if(M([[k,.085,0,.052,.053],[k,.14,-.005,.054,.058],[k,.19,-.01,.061,.062],[k,.27,-.02,.066,.07],[k,.34,-.015,.068,.071],[k,.4,-.004,.062,.066],[k,.47,.008,.065,.07],[k,.52,.008,.071,.073],[k,.6,.004,.079,.081],[k,.69,-.003,.086,.087],[k,.81,-.009,.094,.093],[k,.91,-.007,.095,.09]].map(([G,N,b,Z,B])=>[G+(h?O*m(.63,.91,N)*.016:0),N,b,Z*(h?.91+.14*m(.49,.84,N):1.02),B*(h?.92:1.04)]),"y",(G,N,b,Z)=>_(g,.97+.09*Math.sin(N*81)*Math.exp(-Math.abs(N-.48)*6)+.06*Math.sin(Z)),re,20),M([[k,.055,-.102,.001,.001],[k,.066,-.077,.073,.058],[k,.067,0,.08,.06],[k,.061,.13,.078,.053],[k,.049,.202,.058,.036],[k,.048,.221,.001,.001]],"z",f.boot,()=>[[s[I+"Foot"],1]],18,l?(G,N,b)=>[k+(G-k)*.86,Math.max(.018,N),b<0?b*.9:b*.96]:void 0),l){M([[k,.035,-.087,.026,.014],[k,.034,-.064,.061,.019],[k,.033,.02,.07,.018],[k,.032,.13,.063,.017],[k,.033,.2,.041,.013],[k,.034,.212,.002,.002]],"z",3618611,()=>[[s[I+"Foot"],1]],20);for(let G=0;G<4;G++){let N=.035+G*.024;R([k,.118-G*.005,N],[.027,.0029,.0038],8484198,I+"Foot",10,5)}}let ce=[[O*.152,1.4,-.013,.012,.026]];for(let[G,N,b,Z]of[[.18,.065,.077,1.408],[.209,.083,.086,1.416],[.245,.085,.081,1.425],[.289,.079,.077,1.431],[.34,.073,.07,1.434],[.395,.068,.064,1.435],[.46,.061,.059,1.435],[.515,.056,.055,1.43],[.558,.057,.057,1.428],[.601,.06,.058,1.428],[.653,.057,.054,1.43],[.713,.052,.048,1.43],[.764,.046,.044,1.43],[.813,.041,.039,1.43],[.843,.037,.036,1.43]])ce.push([O*G,Z,-.009,(N+T*.6)*(h?.91:1),b+T*.52]);let me=G=>{let N=Math.abs(G);return N<.27?p("chest",I+"UpperArm",m(.17,.27,N)):N<.66?p(I+"UpperArm",I+"Forearm",m(.48,.63,N)):p(I+"Forearm",I+"Hand",m(.78,.85,N))};O<0&&ce.reverse(),M(ce,"x",(G,N,b,Z)=>_(x,Math.abs(G)>.801?.77:1+.065*Math.sin(G*73+Z)),me,22);let pe=t?4802369:f.skin,z=I+"Hand";R([O*.867,1.43,.001],[.042,.022,.035],pe,z,14,7);for(let G=0;G<4;G++){let N=[.034,.043,.039,.028][G];R([O*(.889+N*.43),1.422,(G-1.6)*.015],[N*.57,.013,.0085],pe,z,8,5)}R([O*.865,1.411,.032],[.033,.013,.013],pe,z,10,5)}let H=new ct;H.setAttribute("position",new Ze(n,3)),H.setAttribute("color",new Ze(i,3)),H.setAttribute("skinIndex",new Hi(r,4)),H.setAttribute("skinWeight",new Ze(o,4)),H.setIndex(a),H.computeVertexNormals();let P=H.attributes.normal,X=new C,fe=new C;for(let[O,I]of c)X.fromBufferAttribute(P,O).add(fe.fromBufferAttribute(P,I)).normalize(),P.setXYZ(O,X.x,X.y,X.z),P.setXYZ(I,X.x,X.y,X.z);return H.computeBoundingSphere(),H}var Td=[{name:"idle",duration:1.9666666984558105,times:[0,.032778,.065556,.098333,.131111,.163889,.196667,.229444,.262222,.295,.327778,.360556,.393333,.426111,.458889,.491667,.524444,.557222,.59,.622778,.655556,.688333,.721111,.753889,.786667,.819444,.852222,.885,.917778,.950556,.983333,1.016111,1.048889,1.081667,1.114444,1.147222,1.18,1.212778,1.245556,1.278333,1.311111,1.343889,1.376667,1.409444,1.442222,1.475,1.507778,1.540556,1.573333,1.606111,1.638889,1.671667,1.704444,1.737222,1.77,1.802778,1.835556,1.868333,1.901111,1.933889,1.966667],rotations:{pelvis:[-.03686,-.368208,-.012334,.928931,-.037008,-.368406,-.012396,.928846,-.037137,-.368546,-.012451,.928784,-.037261,-.368545,-.012589,.928778,-.037385,-.36836,-.012755,.928844,-.037563,-.368028,-.01292,.928966,-.03783,-.367646,-.013061,.929104,-.038148,-.367319,-.013187,.929219,-.03842,-.367112,-.013281,.929288,-.038589,-.367044,-.013349,.929307,-.038694,-.367101,-.01341,.929279,-.038832,-.367231,-.013486,.929221,-.039075,-.367323,-.013576,.929173,-.039417,-.367239,-.013668,.929191,-.039796,-.366927,-.013788,.929296,-.040115,-.366527,-.013942,.929438,-.040294,-.36628,-.01412,.929525,-.040322,-.366329,-.014292,.929502,-.040268,-.366601,-.014439,.929394,-.040225,-.366889,-.014562,.92928,-.040233,-.367025,-.014646,.929225,-.040294,-.366977,-.014703,.929241,-.040382,-.366815,-.014746,.9293,-.040463,-.366636,-.014758,.929367,-.040514,-.366516,-.014742,.929412,-.040519,-.366501,-.014708,.929419,-.040472,-.366597,-.014675,.929383,-.040367,-.366758,-.014648,.929325,-.04022,-.366912,-.014627,.929271,-.040062,-.367022,-.014624,.929234,-.039927,-.367094,-.014623,.929211,-.039843,-.367124,-.014606,.929203,-.039826,-.367076,-.01459,.929223,-.039854,-.366927,-.01459,.929281,-.039879,-.366724,-.014611,.92936,-.039835,-.366582,-.014614,.929418,-.039678,-.366608,-.014548,.929415,-.039464,-.366804,-.014441,.929348,-.039282,-.367047,-.014331,.929262,-.039185,-.367173,-.014236,.929218,-.039158,-.367116,-.014153,.929243,-.039149,-.366966,-.014068,.929304,-.039107,-.366891,-.01396,.929337,-.039002,-.367002,-.013825,.929299,-.038861,-.36728,-.013682,.929198,-.038717,-.367609,-.013549,.929075,-.038586,-.367865,-.013443,.928981,-.038457,-.367982,-.013353,.928941,-.038321,-.367966,-.013262,.928955,-.038179,-.367862,-.013164,.929003,-.038038,-.367736,-.013051,.92906,-.037895,-.367666,-.012909,.929096,-.037753,-.367708,-.01276,.929087,-.037634,-.367863,-.012673,.929032,-.037535,-.368076,-.012628,.928952,-.037445,-.368265,-.012588,.928881,-.037354,-.368366,-.012547,.928845,-.037241,-.368357,-.012491,.928854,-.037094,-.368279,-.012419,.928892,-.036933,-.368221,-.012342,.928923,-.036851,-.368222,-.012305,.928926],spine:[.150427,.12189,-.028142,.980674,.150353,.121892,-.028132,.980686,.150198,.121897,-.028097,.98071,.149959,.121834,-.028009,.980757,.149633,.121671,-.027868,.980831,.149234,.121314,-.027627,.980943,.14878,.120935,-.02738,.981066,.148255,.120703,-.027166,.981179,.147646,.120644,-.026985,.981284,.146938,.120717,-.026829,.981385,.146185,.120865,-.026681,.981484,.145464,.121035,-.026525,.981574,.144815,.121156,-.026343,.98166,.144217,.121135,-.026121,.981756,.143619,.120943,-.025856,.981875,.142974,.120716,-.025574,.982004,.14228,.120612,-.025307,.982125,.14157,.12068,-.025088,.982224,.140893,.120836,-.024918,.982307,.140291,.120964,-.024765,.982381,.139756,.120992,-.024611,.982458,.139258,.120933,-.024465,.98254,.138775,.120855,-.024339,.982621,.138316,.120814,-.024237,.982693,.137918,.120819,-.02416,.98275,.13762,.120861,-.024114,.982788,.13747,.120922,-.024115,.982801,.137505,.120983,-.02417,.982787,.137722,.121037,-.02427,.982748,.138054,.121091,-.024393,.982692,.138442,.121144,-.024524,.982627,.13889,.121172,-.02465,.982558,.139439,.121147,-.024764,.98248,.140063,.121073,-.024866,.982398,.140674,.121,-.024969,.982317,.141215,.120983,-.025088,.982238,.141695,.121044,-.025237,.982158,.142164,.121141,-.025405,.982074,.142673,.121203,-.025566,.981988,.143237,.121191,-.025684,.981904,.143805,.121126,-.02577,.981827,.144309,.121064,-.02588,.981758,.144731,.121065,-.026026,.981692,.145109,.121148,-.026202,.981621,.145498,.121293,-.026399,.98154,.145929,.121464,-.026606,.98145,.146388,.121617,-.026802,.981357,.146862,.121711,-.026976,.98127,.147329,.121751,-.027134,.98119,.147778,.121758,-.027275,.981118,.148202,.121756,-.0274,.981051,.148596,.121756,-.027512,.980988,.148957,.121777,-.027607,.980928,.149274,.121837,-.027673,.980871,.149547,.121907,-.02771,.980819,.149788,.121956,-.027747,.980775,.150006,.121964,-.027809,.980739,.150188,.121951,-.027877,.980711,.150333,.12194,-.027937,.980689,.150466,.121935,-.027974,.980668,.150522,.121933,-.027991,.980659],chest:[.100634,.081017,-.018552,.991446,.100584,.081019,-.018541,.991451,.10048,.081022,-.018516,.991462,.10032,.080979,-.018464,.991482,.100102,.080869,-.018383,.991515,.099835,.080628,-.018239,.991564,.099531,.080372,-.018092,.991618,.099181,.080216,-.017968,.991668,.098774,.080174,-.017868,.991714,.098301,.080223,-.017786,.991758,.097798,.08032,-.017712,.991802,.097317,.080434,-.017632,.991841,.096884,.080513,-.017531,.991879,.096485,.080497,-.017401,.991921,.096085,.080367,-.017244,.991973,.095655,.080213,-.017081,.99203,.095191,.080143,-.016932,.992083,.094719,.080188,-.016815,.992127,.094267,.080293,-.016728,.992163,.093867,.080379,-.016648,.992195,.09351,.080397,-.016566,.992229,.093178,.080357,-.016489,.992264,.092856,.080304,-.016426,.9923,.092551,.080276,-.016379,.992332,.092286,.08028,-.016346,.992356,.092088,.080307,-.016331,.992373,.091988,.080348,-.016342,.992379,.092013,.08039,-.016386,.992372,.092159,.080427,-.016456,.992354,.092383,.080463,-.01654,.992329,.092643,.080499,-.016625,.992301,.092943,.080519,-.0167,.99227,.09331,.080501,-.016762,.992236,.093727,.080452,-.016815,.9922,.094135,.080403,-.01687,.992164,.094497,.080393,-.016937,.992129,.094817,.080434,-.017022,.992094,.09513,.080501,-.017116,.992057,.095469,.080543,-.017202,.992019,.095846,.080536,-.017256,.991983,.096224,.080492,-.01729,.991949,.09656,.08045,-.017342,.991919,.09684,.080451,-.01742,.99189,.097092,.080507,-.017518,.991859,.097351,.080605,-.017629,.991824,.097638,.080721,-.017744,.991784,.097944,.080825,-.01785,.991744,.098259,.080889,-.017941,.991706,.09857,.080916,-.018021,.991671,.098869,.080922,-.018092,.99164,.099151,.080921,-.018154,.99161,.099413,.080923,-.018208,.991583,.099653,.080938,-.018253,.991557,.099864,.080979,-.018282,.991532,.100047,.081026,-.018297,.991509,.100208,.081059,-.018314,.99149,.100354,.081065,-.018349,.991474,.100476,.081057,-.018388,.991462,.100572,.08105,-.018421,.991452,.100661,.081047,-.01844,.991443,.100698,.081046,-.018448,.991439],neck:[-.03756,-.011099,.00218,.99923,-.037258,-.011097,.002146,.999242,-.036717,-.011098,.002039,.999262,-.035852,-.011101,.001942,.999294,-.034619,-.011095,.00196,.999337,-.033056,-.011046,.00201,.99939,-.031272,-.010978,.002055,.999449,-.029427,-.010955,.002004,.999505,-.02767,-.010937,.001818,.999556,-.026038,-.010921,.001618,.9996,-.024434,-.01091,.001594,.999641,-.022752,-.010904,.001803,.99968,-.020988,-.010897,.002079,.999718,-.019209,-.010884,.002188,.999754,-.017479,-.010863,.00206,.999786,-.015888,-.010838,.001807,.999813,-.014612,-.010806,.001576,.999834,-.013842,-.010775,.001427,.999845,-.013613,-.010746,.001348,.999849,-.013738,-.010714,.00132,.999847,-.013931,-.010668,.001323,.999845,-.013991,-.010625,.001358,.999845,-.013901,-.0106,.001419,.999846,-.013788,-.010587,.001465,.999848,-.013821,-.01058,.001479,.999847,-.014097,-.010576,.001482,.999844,-.014594,-.010574,.0015,.999836,-.015193,-.010575,.001558,.999827,-.01577,-.010581,.001656,.999818,-.016265,-.010586,.001759,.99981,-.01669,-.010591,.001822,.999803,-.017089,-.010598,.001801,.999796,-.017494,-.010606,.001693,.999789,-.017912,-.010615,.001561,.999782,-.018361,-.010621,.001503,.999774,-.01891,-.010621,.001567,.999764,-.019668,-.010611,.001698,.999749,-.02071,-.010574,.001789,.999728,-.021981,-.010491,.001794,.999702,-.02328,-.010388,.00177,.999673,-.024375,-.010334,.001795,.999648,-.025164,-.010377,.001905,.999628,-.02576,-.010504,.002057,.999611,-.026387,-.010645,.002173,.999593,-.027194,-.010734,.00219,.99957,-.028155,-.010765,.002098,.999543,-.029138,-.010772,.001947,.999515,-.030024,-.010772,.001819,.999489,-.030784,-.010769,.001763,.999467,-.031471,-.010765,.001754,.999445,-.032173,-.010761,.001747,.999423,-.032946,-.01076,.001703,.999398,-.033782,-.010761,.001598,.99937,-.034607,-.01077,.001502,.999342,-.03533,-.010793,.001499,.999316,-.035891,-.010833,.001622,.999296,-.036303,-.010911,.001816,.99928,-.036639,-.011031,.001995,.999266,-.036984,-.011089,.002124,.999252,-.037363,-.011052,.002195,.999238,-.03756,-.011032,.002194,.999231],head:[-.054469,.176923,-.012971,.982631,-.054181,.176731,-.012884,.982682,-.053583,.176508,-.012584,.982759,-.052494,.176346,-.011985,.982854,-.050866,.176333,-.011117,.982953,-.048881,.176475,-.010164,.983038,-.046793,.176647,-.009296,.983117,-.0447,.176636,-.008456,.983224,-.042581,.176334,-.007469,.983381,-.04056,.175941,-.006416,.983544,-.038949,.175833,-.005732,.983632,-.037929,.176139,-.00571,.983618,-.037357,.176557,-.006068,.983562,-.036996,.176717,-.006233,.983547,-.0368,.176562,-.005949,.983583,-.036931,.176322,-.005425,.983625,-.037595,.176207,-.004999,.983622,-.038912,.176245,-.004812,.983565,-.040856,.17637,-.004781,.983464,-.043266,.176548,-.004726,.983329,-.045926,.176765,-.004495,.983171,-.048648,.176956,-.004043,.983007,-.051339,.17703,-.003443,.982859,-.054015,.177013,-.00283,.982721,-.056764,.177018,-.002306,.982567,-.059629,.177164,-.0019,.982371,-.06253,.177444,-.001593,.982141,-.065287,.177726,-.001361,.981911,-.067719,.177883,-.001164,.981718,-.069712,.177872,-946e-6,.981581,-.071197,.177725,-7e-4,.981501,-.072133,.177513,-513e-6,.981471,-.072536,.177323,-495e-6,.981476,-.072499,.177227,-688e-6,.981496,-.072174,.17725,-.001043,.981515,-.07173,.177372,-.001483,.981525,-.071337,.177563,-.001983,.981518,-.071104,.177814,-.002568,.981489,-.070995,.17811,-.003246,.981441,-.070825,.178391,-.003969,.981399,-.070372,.178548,-.004645,.981401,-.069514,.178494,-.005202,.981469,-.068333,.178252,-.005642,.981593,-.067065,.177954,-.006049,.981732,-.065945,.177731,-.00653,.981845,-.065046,.177599,-.007127,.981925,-.064261,.177474,-.007771,.981995,-.063426,.177292,-.008329,.982077,-.062471,.177086,-.008721,.982172,-.061443,.176924,-.009003,.982264,-.060447,.176806,-.009345,.982343,-.059569,.176682,-.009888,.982414,-.058824,.176568,-.010582,.982472,-.058147,.176563,-.011194,.982506,-.057468,.176703,-.011547,.982517,-.056809,.176858,-.011739,.982525,-.05626,.176867,-.01201,.982552,-.055823,.176744,-.012429,.982594,-.055363,.176673,-.012814,.982628,-.054785,.176802,-.012982,.982635,-.054458,.176927,-.013032,.98263],rightThigh:[-.021116,-.123655,-.129024,.983675,-.021028,-.123632,-.129078,.983673,-.020898,-.123588,-.129139,.983673,-.020561,-.12357,-.129102,.983687,-.019991,-.123549,-.129022,.983712,-.01918,-.12356,-.12898,.983732,-.018169,-.123626,-.12902,.983738,-.01702,-.123733,-.12912,.983732,-.015832,-.123834,-.129245,.983723,-.014691,-.123923,-.129372,.983712,-.013646,-.124001,-.129519,.983698,-.012707,-.124069,-.129718,.983676,-.011826,-.124127,-.129975,.983646,-.010903,-.124187,-.130252,.983612,-.009778,-.124282,-.130477,.983582,-.008464,-.1244,-.130597,.983564,-.007148,-.124488,-.130592,.983564,-.006041,-.124506,-.130508,.98358,-.005186,-.124482,-.130426,.983599,-.004468,-.124481,-.130414,.983604,-.003777,-.124534,-.130499,.983589,-.003014,-.124626,-.130631,.983562,-.002165,-.12472,-.13074,.983538,-.001305,-.124777,-.130822,.983522,-538e-6,-.124805,-.130893,.983509,32e-6,-.124831,-.130973,.983495,361e-6,-.124852,-.131048,.983483,472e-6,-.124853,-.131083,.983478,428e-6,-.124836,-.131051,.983484,275e-6,-.124816,-.130955,.9835,-42e-6,-.124791,-.130863,.983515,-565e-6,-.124776,-.13085,.983519,-.001222,-.124803,-.13091,.983507,-.00187,-.124853,-.130963,.983492,-.002389,-.124875,-.130914,.983495,-.002823,-.124834,-.130742,.983522,-.003355,-.124737,-.13051,.983563,-.004094,-.124604,-.13029,.983606,-.005044,-.124467,-.130143,.983639,-.006093,-.124377,-.130103,.98365,-.007091,-.124367,-.130142,.983639,-.007947,-.124391,-.130178,.983625,-.008685,-.124357,-.130132,.983629,-.009423,-.124211,-.129976,.983661,-.010244,-.124002,-.129771,.983706,-.011186,-.123842,-.129616,.983737,-.012224,-.12379,-.129548,.98374,-.013301,-.123808,-.129526,.983726,-.014342,-.123821,-.129479,.983716,-.015263,-.123799,-.129375,.983719,-.016068,-.123768,-.129256,.983726,-.016837,-.123761,-.129205,.98372,-.017611,-.123789,-.129243,.983698,-.018328,-.12383,-.129299,.983673,-.018974,-.123846,-.129345,.983652,-.019514,-.123822,-.12936,.983643,-.019945,-.123774,-.129319,.983646,-.020304,-.123721,-.129244,.983655,-.020629,-.123675,-.129151,.983666,-.020976,-.123627,-.129071,.983675,-.02116,-.123604,-.129029,.98368],rightShin:[.276294,-.075253,-.025752,.957776,.276116,-.075107,-.02564,.957842,.275883,-.075009,-.025523,.95792,.275461,-.075058,-.025463,.958039,.274836,-.07532,-.025448,.958198,.274054,-.075702,-.025443,.958393,.273145,-.076081,-.025443,.958622,.272066,-.076378,-.025421,.958906,.270771,-.076579,-.025352,.959258,.269282,-.076677,-.025236,.959672,.267768,-.076654,-.025091,.960101,.26643,-.076518,-.024959,.960488,.265386,-.076391,-.024902,.960789,.264526,-.076409,-.024923,.961024,.263561,-.076647,-.024943,.961269,.26227,-.07702,-.024883,.961594,.260667,-.077338,-.024737,.962008,.258957,-.077459,-.024546,.962465,.257372,-.077386,-.024337,.962901,.256029,-.07723,-.02412,.963277,.254927,-.077128,-.023917,.963583,.253931,-.077155,-.023776,.963847,.252919,-.077311,-.023743,.964101,.251873,-.077524,-.023795,.964357,.250873,-.077697,-.023872,.964601,.250042,-.07775,-.023908,.964812,.249445,-.077664,-.023871,.964974,.249069,-.077514,-.023794,.965085,.248863,-.077403,-.023728,.965149,.248842,-.07736,-.023701,.965159,.249155,-.077322,-.023694,.965081,.249926,-.07723,-.023671,.96489,.251085,-.077119,-.023623,.964599,.25236,-.077077,-.023575,.964271,.253421,-.077154,-.023567,.963986,.254122,-.077299,-.023623,.963789,.254604,-.077389,-.023726,.963652,.255181,-.077339,-.023851,.9635,.25616,-.077176,-.023979,.96325,.257587,-.077002,-.024088,.962881,.259231,-.076894,-.024168,.962446,.26075,-.076861,-.02426,.962036,.261935,-.076863,-.024436,.961709,.262841,-.076842,-.024717,.961457,.263683,-.076731,-.025024,.961227,.264679,-.076501,-.025218,.960966,.265918,-.076204,-.025239,.960647,.267326,-.075955,-.02516,.960278,.268733,-.075851,-.025108,.959895,.269968,-.0759,-.025144,.959544,.270985,-.076006,-.025237,.959246,.271867,-.07603,-.025315,.958993,.272707,-.075887,-.025337,.958765,.273499,-.075609,-.025329,.958561,.274231,-.075287,-.025332,.958378,.274842,-.075029,-.025366,.958222,.275316,-.074915,-.025455,.958092,.275683,-.074944,-.025558,.957982,.275958,-.075072,-.025653,.95789,.276209,-.0752,-.025727,.957806,.276327,-.075224,-.025763,.957769],rightFoot:[.177442,.007471,-.149938,-.972614,.177248,.007427,-.149795,-.972671,.177027,.007417,-.14968,-.972729,.176748,.007421,-.149647,-.972785,.176411,.007426,-.149718,-.972835,.176053,.007433,-.149879,-.972875,.17568,.00744,-.150071,-.972913,.175253,.007444,-.150257,-.972961,.174718,.007452,-.150416,-.973033,.174074,.007466,-.15054,-.973129,.173389,.007481,-.15065,-.973234,.172762,.007493,-.150783,-.973325,.17226,.0075,-.150991,-.973382,.171856,.007503,-.151278,-.973409,.171444,.007501,-.151582,-.973434,.17091,.007504,-.151812,-.973492,.170217,.007513,-.151919,-.973597,.16943,.007525,-.151916,-.973734,.168663,.007536,-.151855,-.973877,.168015,.007543,-.151801,-.973997,.167507,.007546,-.151805,-.974084,.167093,.007547,-.151906,-.974139,.166709,.007552,-.152105,-.974174,.166315,.007566,-.152365,-.974201,.165933,.007586,-.152619,-.974226,.16561,.007601,-.1528,-.974252,.165379,.007608,-.152873,-.97428,.165232,.007609,-.152865,-.974306,.16515,.007609,-.152815,-.974328,.165153,.007614,-.152751,-.974338,.16531,.007625,-.152688,-.974321,.165683,.007625,-.15262,-.974268,.166246,.007606,-.152536,-.974185,.16687,.007583,-.152443,-.974093,.167392,.007568,-.152345,-.974019,.167724,.007569,-.152233,-.97398,.167917,.007577,-.152092,-.973968,.168129,.007582,-.151931,-.973957,.168522,.007582,-.151783,-.973912,.169153,.00757,-.151688,-.973818,.169931,.007553,-.151645,-.973689,.170686,.007539,-.151624,-.97356,.171279,.007534,-.15161,-.973458,.171706,.007535,-.151585,-.973387,.172069,.007537,-.151525,-.973332,.172493,.007534,-.151386,-.973279,.173039,.007521,-.151145,-.973219,.17367,.007503,-.150863,-.973151,.174301,.007485,-.150617,-.973076,.174852,.007475,-.150446,-.973004,.175299,.007471,-.15033,-.972942,.175671,.007471,-.15023,-.97289,.176011,.007472,-.150129,-.972844,.176336,.007473,-.150032,-.9728,.176619,.007484,-.149986,-.972756,.176875,.007497,-.149976,-.972711,.177077,.0075,-.149967,-.972675,.177224,.007496,-.14996,-.97265,.177327,.007486,-.149955,-.972632,.177402,.007501,-.149946,-.972619,.177435,.007507,-.149942,-.972614],rightUpperArm:[.078315,-.112232,-.176677,.974708,.07816,-.112164,-.176893,.974689,.077982,-.112041,-.177176,.974666,.077976,-.111928,-.177445,.974631,.078197,-.111913,-.177611,.974584,.078687,-.112058,-.177655,.97452,.079427,-.112362,-.177664,.974424,.080387,-.112791,-.177754,.974279,.081549,-.113318,-.177979,.97408,.082849,-.113907,-.178337,.973836,.084138,-.114472,-.178829,.973569,.085239,-.114907,-.179455,.973307,.086049,-.115173,-.180146,.973077,.086592,-.115327,-.180736,.972901,.086999,-.115468,-.181041,.972791,.087447,-.115665,-.181002,.972735,.088059,-.115918,-.180727,.972701,.088813,-.116159,-.180402,.972664,.089557,-.116303,-.180155,.972624,.090139,-.116323,-.180008,.972595,.090541,-.116306,-.179931,.972574,.090874,-.116394,-.17991,.972536,.091264,-.116677,-.17997,.972455,.091737,-.117093,-.180098,.972336,.09221,-.11742,-.180166,.97224,.092574,-.117393,-.179966,.972245,.092731,-.116912,-.179395,.972394,.092695,-.116144,-.178548,.972645,.092585,-.115352,-.177596,.972924,.092498,-.114667,-.176652,.973185,.092413,-.114038,-.175772,.973427,.092236,-.113378,-.174998,.97366,.091931,-.112707,-.174343,.973884,.091577,-.112156,-.173769,.974084,.091299,-.111835,-.173238,.974241,.091141,-.111719,-.172776,.974351,.091009,-.111664,-.172474,.974424,.090755,-.111526,-.172408,.974475,.090296,-.111288,-.172563,.974517,.089667,-.111057,-.172832,.974554,.08897,-.110956,-.173101,.974582,.088302,-.111001,-.173323,.974598,.087707,-.111104,-.173513,.974606,.087173,-.111156,-.173694,.974616,.086645,-.111122,-.173863,.974636,.086046,-.11103,-.174008,.974674,.085321,-.110926,-.174133,.974727,.084496,-.110853,-.174265,.974784,.083681,-.110843,-.174432,.974826,.08299,-.110908,-.174661,.974836,.082442,-.11103,-.17497,.974813,.081944,-.111172,-.175377,.974766,.081388,-.11131,-.175882,.974706,.080753,-.111455,-.176443,.974641,.08012,-.111636,-.176964,.974578,.079587,-.111855,-.177333,.974529,.079176,-.112073,-.177488,.97451,.078837,-.112238,-.177429,.974529,.078532,-.112318,-.177201,.974586,.078329,-.112284,-.176866,.974667,.078267,-.112235,-.176677,.974712],rightForearm:[-.359538,-.029114,.0447,.931604,-.359648,-.028743,.044937,.931562,-.359756,-.028008,.045457,.931518,-.36001,-.026955,.046224,.931413,-.360524,-.025688,.047109,.931205,-.361257,-.024249,.048056,.930911,-.362019,-.022591,.049117,.930602,-.362599,-.020703,.05034,.930354,-.362904,-.018725,.051667,.930204,-.362978,-.016843,.052977,.930138,-.36293,-.015091,.054195,.930117,-.362859,-.013359,.055332,.930104,-.362864,-.011595,.05641,.930061,-.362985,-.009902,.057398,.929973,-.36321,-.008401,.058255,.929846,-.363534,-.007071,.058995,.929684,-.36397,-.005764,.059702,.929477,-.364466,-.004354,.06047,.929241,-.364876,-.002845,.061329,.92903,-.365088,-.001355,.062216,.928891,-.365146,-11e-6,.063027,.928814,-.365192,.001121,.063681,.928751,-.365305,.002048,.064186,.92867,-.365445,.002796,.064577,.928586,-.365512,.00336,.064862,.928538,-.365429,.003731,.065035,.928557,-.365203,.003916,.065114,.928639,-.364939,.003903,.065093,.928745,-.364779,.003659,.064944,.928819,-.364799,.003201,.064666,.928832,-.364967,.002626,.064285,.928795,-.365199,.002034,.063821,.928737,-.365438,.001406,.06326,.928682,-.36565,634e-6,.062586,.928645,-.365781,-33e-5,.061835,.928645,-.365744,-.001371,.0611,.928707,-.365491,-.002307,.060464,.928846,-.365071,-.00308,.059915,.929044,-.364609,-.003847,.059343,.92926,-.364192,-.004851,.058639,.929463,-.363816,-.00619,.057793,.929656,-.363437,-.007732,.056869,.929849,-.363074,-.009254,.055936,.930034,-.362809,-.010635,.055042,.930176,-.362696,-.011924,.054176,.930255,-.362688,-.013228,.05329,.930292,-.362665,-.0146,.052358,.930333,-.362549,-.016011,.05142,.930407,-.362368,-.017408,.05052,.930502,-.362197,-.018736,.049673,.930588,-.362042,-.019956,.048893,.930665,-.36181,-.021056,.048201,.930767,-.361406,-.022072,.047621,.93093,-.36085,-.023081,.047132,.931146,-.360307,-.024147,.046668,.931353,-.359957,-.025268,.046181,.931482,-.359842,-.026358,.045715,.93152,-.359828,-.027346,.045322,.931516,-.359761,-.028189,.045012,.931532,-.359619,-.028841,.04479,.931577,-.359539,-.029105,.044723,.931603],rightHand:[-.101227,.064604,.106654,.987018,-.101073,.064391,.106312,.987085,-.100703,.063908,.105613,.987229,-.10013,.063114,.104527,.987454,-.099413,.062042,.103143,.987739,-.098619,.0608,.10167,.988049,-.097787,.059521,.100312,.988348,-.096955,.058332,.099187,.988615,-.096201,.057311,.098355,.988831,-.095597,.056475,.097904,.988983,-.095116,.055781,.097916,.989067,-.094639,.055136,.098355,.989105,-.094087,.054425,.099046,.989129,-.093503,.053597,.099837,.98915,-.092981,.052698,.100738,.989156,-.092576,.051797,.101872,.989125,-.092288,.050915,.103292,.989051,-.092104,.050033,.104896,.988944,-.091996,.049177,.106533,.988822,-.0919,.048417,.108117,.988697,-.091738,.047773,.109625,.988577,-.091492,.047197,.111018,.988472,-.09123,.046665,.112223,.988385,-.091047,.046227,.113168,.988315,-.090971,.045959,.11385,.988256,-.090946,.045897,.114368,.988202,-.090931,.045998,.114834,.988144,-.090992,.046165,.115265,.988081,-.091273,.046323,.115584,.98801,-.091857,.046477,.115774,.987926,-.09265,.046683,.115931,.987824,-.093445,.046991,.116135,.987711,-.094088,.04739,.11633,.987608,-.094582,.047839,.11638,.987533,-.095036,.048333,.116252,.98748,-.095537,.048935,.116077,.987423,-.096077,.049702,.116019,.987339,-.096599,.050613,.116095,.987233,-.097085,.051573,.116137,.987131,-.097568,.052492,.115956,.987056,-.098079,.053347,.115525,.98701,-.098627,.054183,.114992,.986972,-.099232,.055034,.114516,.98692,-.099928,.055877,.114141,.986845,-.100706,.056683,.113823,.986757,-.101488,.057466,.113512,.986667,-.10219,.058259,.113192,.986585,-.102802,.059058,.112862,.986512,-.103391,.059828,.112534,.986442,-.104007,.060551,.112225,.986368,-.104619,.061255,.111932,.986293,-.105114,.061977,.111619,.986231,-.105339,.062702,.111208,.986207,-.10526,.063368,.110655,.986235,-.104981,.063903,.10999,.986305,-.104595,.064269,.109282,.986401,-.104129,.064487,.108596,.986512,-.10355,.064588,.107958,.986636,-.102786,.064618,.107377,.986777,-.101791,.064609,.106878,.986935,-.101227,.064603,.106654,.987018],leftThigh:[-.221061,.077864,.102258,.966753,-.220738,.077898,.102251,.966826,-.220447,.077929,.102196,.966895,-.220166,.077925,.102151,.966964,-.219882,.077883,.102081,.96704,-.219537,.077909,.101988,.967126,-.219061,.077991,.101866,.96724,-.218433,.078097,.101725,.967388,-.217712,.078214,.101542,.967561,-.216977,.078258,.101308,.967747,-.21629,.078231,.101034,.967931,-.215668,.078195,.100753,.968102,-.215117,.078213,.100483,.968251,-.214609,.078279,.100219,.968386,-.214063,.078358,.099977,.968526,-.213428,.078438,.099772,.96868,-.212714,.078512,.099626,.968846,-.211994,.07858,.09954,.969008,-.211346,.078642,.099488,.969149,-.210803,.078704,.099443,.969267,-.210377,.078778,.099363,.969362,-.210017,.078851,.099244,.969446,-.209666,.078922,.099096,.969532,-.209312,.078994,.098916,.969621,-.208976,.079071,.098739,.969705,-.208706,.079151,.098609,.96977,-.208534,.079255,.098565,.969803,-.208464,.079374,.098603,.969804,-.208486,.079456,.098682,.969785,-.20859,.079462,.098791,.969751,-.208813,.079414,.098915,.969694,-.209191,.079357,.099037,.969605,-.209693,.079335,.099164,.969485,-.210224,.079348,.099304,.969355,-.21065,.079342,.099465,.969246,-.210928,.079298,.099619,.969173,-.211135,.079241,.099737,.969121,-.211381,.079168,.099848,.969062,-.211778,.079064,.09997,.968971,-.212359,.078931,.100089,.968842,-.213049,.078813,.100205,.968689,-.213699,.078715,.100328,.968541,-.214196,.078635,.100458,.968424,-.214538,.078573,.100586,.96834,-.214807,.078519,.100717,.968271,-.215129,.078462,.100865,.968189,-.215575,.078393,.101047,.968076,-.216146,.078313,.101245,.967935,-.216776,.078231,.101418,.967782,-.217369,.078159,.101555,.967641,-.217877,.078105,.101665,.967519,-.21833,.078062,.101735,.967413,-.218769,.078022,.101776,.967313,-.219179,.077983,.101853,.967215,-.219554,.07795,.101955,.967122,-.219875,.077921,.102044,.967042,-.220156,.077897,.102099,.966974,-.220419,.077883,.102134,.966912,-.220672,.077856,.10218,.966851,-.220941,.077827,.10222,.966788,-.221072,.077813,.102226,.966759],leftShin:[.289285,-.11608,-.037128,.949453,.288937,-.116016,-.036995,.949572,.288612,-.115922,-.036839,.949688,.288328,-.115896,-.036687,.949784,.288059,-.116037,-.036612,.949851,.2878,-.116343,-.036674,.94989,.287521,-.116742,-.036852,.949918,.287168,-.117112,-.037046,.949972,.286686,-.117334,-.037136,.950087,.286127,-.117351,-.037056,.950256,.28563,-.11719,-.036842,.950434,.285335,-.116952,-.036615,.950561,.285278,-.116792,-.036513,.950601,.285328,-.116851,-.036593,.950576,.285273,-.117153,-.036787,.950548,.284946,-.117539,-.03694,.950592,.284339,-.117776,-.036918,.950746,.283589,-.117733,-.0367,.950983,.282896,-.117485,-.036394,.951232,.28239,-.117236,-.036148,.951423,.282097,-.117139,-.036055,.951525,.281948,-.11721,-.036106,.951558,.281844,-.117365,-.036225,.951566,.281718,-.117512,-.03634,.95158,.281574,-.117595,-.036432,.951609,.281454,-.117604,-.036509,.951641,.281375,-.117551,-.036579,.951668,.281311,-.11746,-.036636,.951696,.281245,-.117368,-.036658,.951726,.28123,-.117283,-.036649,.951741,.281375,-.117208,-.036644,.951708,.281774,-.117188,-.03668,.951591,.282388,-.11729,-.036786,.951392,.283026,-.117525,-.036941,.951167,.28344,-.117801,-.037085,.951004,.283494,-.117973,-.037126,.950965,.283276,-.117939,-.037021,.951039,.283069,-.117715,-.036828,.951136,.283176,-.117433,-.036651,.951145,.283697,-.117258,-.03658,.951014,.284471,-.117272,-.036654,.950779,.285208,-.117407,-.036832,.950534,.285692,-.117502,-.036996,.950371,.285892,-.117423,-.037032,.950319,.285952,-.117171,-.036923,.950336,.286073,-.116857,-.036759,.950345,.286335,-.116615,-.03664,.9503,.286706,-.116506,-.036602,.950203,.287079,-.116508,-.036603,.950091,.287345,-.116574,-.036626,.950001,.287477,-.116664,-.036689,.949948,.287571,-.116708,-.036774,.94991,.287757,-.11665,-.036836,.949859,.288097,-.116488,-.036866,.949775,.288517,-.116284,-.036882,.949671,.288891,-.11611,-.03689,.949579,.289157,-.116008,-.036882,.949511,.289286,-.116026,-.03691,.949468,.289287,-.116083,-.037005,.949457,.289282,-.116107,-.037087,.949452,.289286,-.116106,-.037087,.949451],leftFoot:[-.042091,.003313,-.06748,.996827,-.041876,.003298,-.067524,.996833,-.041669,.003287,-.067596,.996837,-.0415,.003275,-.067623,.996842,-.041362,.003262,-.06755,.996853,-.041266,.003247,-.067348,.996871,-.041206,.00323,-.067043,.996894,-.041172,.003214,-.066711,.996917,-.041134,.003201,-.066433,.996938,-.041107,.003193,-.066246,.996951,-.041127,.003191,-.066122,.996959,-.041246,.003196,-.065978,.996963,-.041445,.003194,-.065735,.996971,-.041644,.00318,-.065368,.996987,-.041761,.003159,-.064939,.99701,-.041752,.003133,-.064565,.997035,-.041641,.003109,-.064349,.997053,-.041496,.003093,-.064307,.997062,-.041394,.003084,-.064334,.997065,-.04137,.003081,-.06433,.997066,-.041426,.003078,-.064209,.997071,-.041547,.003075,-.063972,.997082,-.041702,.003071,-.063678,.997094,-.041855,.003067,-.063387,.997106,-.041997,.003064,-.063132,.997116,-.042132,.003062,-.062925,.997124,-.042257,.003062,-.062775,.997128,-.042343,.003063,-.062702,.997129,-.04237,.003063,-.062698,.997128,-.04238,.003064,-.062747,.997125,-.042429,.003069,-.062832,.997117,-.042551,.003079,-.062912,.997107,-.042727,.00309,-.062959,.997096,-.042869,.003098,-.062984,.997089,-.042886,.003098,-.063038,.997084,-.042738,.003091,-.06319,.997081,-.042478,.003082,-.063467,.997075,-.04224,.003077,-.063821,.997062,-.042147,.003081,-.064166,.997044,-.042227,.003095,-.064426,.997024,-.042409,.003111,-.064571,.997007,-.042584,.003123,-.064637,.996995,-.042665,.003129,-.06472,.996986,-.042663,.003133,-.064905,.996974,-.042623,.003141,-.065209,.996956,-.042575,.00315,-.065575,.996934,-.042546,.003159,-.065927,.996912,-.042515,.003166,-.066232,.996893,-.042445,.00317,-.066495,.996879,-.042317,.003168,-.066721,.996869,-.042147,.003161,-.066901,.996864,-.041986,.003152,-.067026,.996862,-.04191,.003148,-.067107,.99686,-.041972,.003153,-.067172,.996853,-.042106,.003167,-.06724,.996843,-.042244,.003181,-.067314,.996832,-.042313,.00319,-.067373,.996825,-.042304,.00319,-.067398,.996824,-.042241,.003184,-.067405,.996826,-.042123,.003176,-.067412,.996831,-.042069,.003173,-.067415,.996833],leftUpperArm:[-.101413,.048813,.159774,.980717,-.101433,.048536,.15992,.980704,-.101457,.048346,.160096,.980683,-.101467,.048353,.16033,.980643,-.101304,.048579,.160727,.980584,-.100833,.048984,.161395,.980502,-.100163,.049491,.162342,.980389,-.099425,.050033,.163454,.980252,-.098683,.050587,.164594,.980108,-.097941,.051151,.165676,.979971,-.09721,.051686,.166665,.979848,-.096525,.052127,.167537,.979743,-.095891,.052426,.16829,.979661,-.095261,.052591,.168985,.979594,-.09459,.052691,.169717,.979527,-.093889,.05283,.170542,.979443,-.093222,.053098,.171444,.979335,-.092618,.053505,.172367,.979208,-.092068,.053982,.173259,.979076,-.09156,.054451,.174078,.978953,-.091099,.054876,.174791,.978845,-.0907,.055262,.175382,.978755,-.090354,.055648,.17586,.978679,-.090034,.056053,.176219,.978621,-.089753,.056434,.176383,.978595,-.08959,.056672,.176221,.978626,-.0896,.056659,.175688,.978721,-.089764,.056434,.174913,.978858,-.089991,.056104,.174072,.979006,-.09018,.055678,.173259,.979157,-.090311,.055078,.172498,.979313,-.090463,.054256,.171783,.979471,-.090757,.053294,.171065,.979622,-.091255,.052365,.170252,.979768,-.091906,.051624,.169282,.979914,-.092566,.051128,.16821,.980063,-.093101,.050842,.167185,.980202,-.093492,.050687,.166347,.980316,-.093827,.050562,.16574,.980393,-.094229,.050377,.165312,.980436,-.09472,.050128,.164961,.980461,-.095189,.049925,.164584,.980489,-.095505,.049898,.164142,.980534,-.095626,.050058,.163678,.980591,-.095666,.050231,.163296,.980642,-.095833,.050209,.163082,.980663,-.096276,.049916,.163036,.980642,-.096977,.049465,.163062,.980591,-.097768,.049055,.16303,.980539,-.098455,.048789,.162857,.980512,-.098969,.048685,.162532,.980519,-.099374,.048689,.162102,.980549,-.099732,.048748,.161621,.980589,-.100043,.048841,.161115,.980637,-.100272,.048987,.160602,.98069,-.100411,.049166,.160129,.980744,-.10049,.049315,.159778,.980786,-.100588,.049357,.159607,.980801,-.100803,.049241,.159606,.980785,-.101151,.04897,.159705,.980747,-.101354,.048797,.15977,.980724],leftForearm:[-.404979,-.057869,.01245,.912408,-.405089,-.057841,.012445,.912361,-.405196,-.057719,.012447,.912321,-.40546,-.057567,.012422,.912214,-.405988,-.057521,.01231,.911983,-.406713,-.057672,.012089,.911654,-.407448,-.057995,.011776,.911309,-.408062,-.058383,.011429,.911014,-.408578,-.058786,.011077,.910761,-.409114,-.059249,.010703,.910495,-.409759,-.059836,.01028,.910171,-.410516,-.06054,.009811,.909789,-.411357,-.06127,.009321,.909365,-.412254,-.061935,.008821,.908919,-.413193,-.062512,.008311,.908458,-.414177,-.063019,.007796,.907979,-.415227,-.063482,.007305,.907471,-.416328,-.063923,.006874,.906939,-.417372,-.064367,.006526,.90643,-.418209,-.064813,.006245,.906014,-.418766,-.065227,.006003,.905729,-.419115,-.065576,.00576,.905543,-.419424,-.065835,.005526,.905383,-.419817,-.065984,.005344,.905191,-.420274,-.066033,.005237,.904976,-.420648,-.06603,.005189,.904803,-.420798,-.066013,.005185,.904734,-.420711,-.065964,.005224,.904778,-.420508,-.065849,.005303,.904881,-.420323,-.06568,.0054,.904978,-.420163,-.065529,.005484,.905063,-.419911,-.065458,.00554,.905185,-.419487,-.065435,.005588,.905383,-.418973,-.065351,.005681,.905626,-.418566,-.065135,.005866,.905828,-.418387,-.064835,.006126,.905931,-.418355,-.064547,.006401,.905965,-.418233,-.064295,.00666,.906037,-.417792,-.064016,.006904,.906258,-.416979,-.063651,.007157,.906656,-.415977,-.063207,.007442,.907145,-.415104,-.062764,.007769,.907573,-.414587,-.062414,.008145,.90783,-.414364,-.062198,.008547,.907943,-.414119,-.062077,.008918,.908059,-.413544,-.061944,.009219,.908328,-.412608,-.061695,.009461,.908768,-.411586,-.061282,.00971,.909257,-.41083,-.060756,.010006,.90963,-.410489,-.060207,.010374,.909817,-.410399,-.059714,.010785,.909885,-.410233,-.059326,.011184,.90998,-.409754,-.059057,.011514,.91021,-.408956,-.058878,.011755,.910577,-.408009,-.058724,.011931,.911009,-.407124,-.058538,.012092,.911415,-.406425,-.058319,.01225,.911739,-.405899,-.058103,.01239,.911985,-.405467,-.057927,.012504,.912187,-.405128,-.05783,.012579,.912343,-.404989,-.057806,.012604,.912405],leftHand:[-.014976,-.140071,.162782,.976554,-.014944,-.139915,.162633,.976602,-.014797,-.139782,.162159,.976702,-.014602,-.139616,.161312,.976869,-.014432,-.139391,.160005,.977118,-.014295,-.139126,.15818,.977455,-.014169,-.138874,.155857,.977866,-.014051,-.138682,.153127,.978326,-.01393,-.138536,.150116,.978815,-.013793,-.138407,.146926,.979319,-.013627,-.138285,.14358,.979835,-.01339,-.138166,.140067,.980363,-.013097,-.138049,.136437,.980895,-.012811,-.137853,.132817,.981424,-.012599,-.137532,.129297,.981941,-.01247,-.137118,.125846,.982449,-.012356,-.13669,.122393,.982946,-.012182,-.136346,.118941,.98342,-.011907,-.136161,.115581,.983849,-.011572,-.136133,.112422,.984223,-.011263,-.136165,.109529,.984548,-.01104,-.136144,.106927,.98484,-.010885,-.13604,.104621,.985104,-.010761,-.135886,.102624,.985336,-.010663,-.135726,.10099,.985528,-.0106,-.135614,.099781,.985667,-.010576,-.135577,.099019,.98575,-.010589,-.135615,.09867,.985779,-.010629,-.13566,.098642,.985775,-.010716,-.135659,.098866,.985752,-.010901,-.13564,.099337,.985705,-.011168,-.135637,.100049,.985631,-.011421,-.135654,.100994,.985529,-.011588,-.135691,.102184,.985399,-.011682,-.13575,.103611,.985241,-.01176,-.135821,.105214,.985061,-.011874,-.135897,.106909,.984866,-.012035,-.135975,.108667,.984661,-.012192,-.136065,.110533,.984439,-.012312,-.136174,.112581,.98419,-.012391,-.136307,.114843,.983909,-.012429,-.136485,.117265,.983599,-.01247,-.136744,.119727,.983266,-.012577,-.13709,.122117,.982922,-.012731,-.137473,.124413,.982578,-.012879,-.137813,.126701,.982236,-.012983,-.138052,.129103,.981889,-.013022,-.138184,.131673,.981528,-.013099,-.138241,.134376,.981153,-.013229,-.13828,.137139,.980763,-.013392,-.13838,.139896,.980358,-.013581,-.138586,.142576,.97994,-.013784,-.138877,.145146,.979518,-.013996,-.139178,.147642,.979099,-.014222,-.139429,.150123,.978683,-.01447,-.139613,.152585,.978272,-.014698,-.139724,.154984,.977876,-.014863,-.139812,.157309,.977489,-.014965,-.139907,.159575,.977107,-.015001,-.140007,.161733,.976737,-.015009,-.140056,.16278,.976556]},positions:[0,.872846,0,0,.872931,0,0,.873021,0,0,.873124,0,0,.873244,0,0,.873376,0,0,.873524,0,0,.873705,0,0,.873937,0,0,.874209,0,0,.874483,0,0,.874708,0,0,.874859,0,0,.874964,0,0,.875087,0,0,.875284,0,0,.875565,0,0,.875889,0,0,.876196,0,0,.876446,0,0,.87663,0,0,.876771,0,0,.876901,0,0,.877035,0,0,.877167,0,0,.877279,0,0,.87736,0,0,.877415,0,0,.877452,0,0,.877459,0,0,.877403,0,0,.877255,0,0,.877028,0,0,.87678,0,0,.876587,0,0,.876489,0,0,.876461,0,0,.876424,0,0,.876295,0,0,.87605,0,0,.875735,0,0,.875434,0,0,.87521,0,0,.875066,0,0,.874955,0,0,.874819,0,0,.874631,0,0,.874401,0,0,.874166,0,0,.873964,0,0,.873804,0,0,.873669,0,0,.873531,0,0,.873383,0,0,.873235,0,0,.873107,0,0,.873009,0,0,.872941,0,0,.872897,0,0,.872862,0,0,.872846,0]},{name:"run",duration:.699999988079071,times:[0,.033333,.066667,.1,.133333,.166667,.2,.233333,.266667,.3,.333333,.366667,.4,.433333,.466667,.5,.533333,.566667,.6,.633333,.666667,.7],rotations:{pelvis:[.098852,-.003483,-.051702,.993752,.083151,-.012944,-.018903,.996274,.087662,-.017496,.025361,.995674,.090737,-.011261,.083105,.992337,.094695,.004482,.098535,.990608,.097436,.010484,.075067,.992351,.077994,.010086,.0547,.995401,.067884,.029353,.029411,.996828,.071569,.040947,.023683,.996313,.08822,.038885,.030405,.994877,.09313,.032379,.034942,.994514,.091557,.036987,.008593,.995076,.092976,.046293,-.021003,.99437,.092165,.026641,-.041688,.994514,.090218,.011831,-.056744,.994234,.083217,.014749,-.028625,.996011,.070622,.011334,.025471,.997114,.05953,.004207,.022616,.997961,.057445,-.011032,.002229,.998285,.0642,-.011763,-.029552,.99743,.085824,-.002373,-.05064,.99502,.098848,-.003483,-.051702,.993752],spine:[.105243,.007756,.074898,.991592,.113626,.078858,.035568,.98975,.098802,.122745,-.019542,.987315,.091222,.148895,-.093014,.980233,.074492,.178274,-.114236,.974484,.055632,.197315,-.089457,.974664,.061324,.181487,-.066259,.97924,.061367,.125654,-.035272,.989546,.059321,.068607,-.029955,.995428,.067021,.012642,-.040538,.996848,.07926,-.041255,-.054822,.99449,.087791,-.096553,-.026884,.991084,.093671,-.158698,.008157,.98284,.089187,-.199703,.032773,.975239,.086284,-.244221,.057333,.96417,.074823,-.281584,.025609,.956272,.057416,-.293873,-.041801,.953202,.076184,-.272397,-.043903,.958159,.095603,-.224691,-.016112,.969595,.10588,-.155514,.036911,.981449,.104978,-.081827,.071476,.988522,.105243,.007729,.074897,.991592],chest:[.043507,-529e-6,.001606,.999052,.047042,.02374,-281e-6,.998611,.040759,.037405,-.002722,.998465,.034743,.043395,-.006106,.998435,.027787,.049516,-.009017,.998346,.022334,.052594,-.006298,.998346,.025589,.048116,-.005665,.998498,.027766,.037212,-.008408,.998886,.027498,.025254,-.012108,.999229,.028515,.008867,-.014949,.999442,.030475,-.009111,-.014711,.999386,.032763,-.027506,-.010218,.999032,.034041,-.049246,-.005297,.998192,.03124,-.063564,-.001156,.997488,.027982,-.073077,-76e-5,.996933,.027669,-.076252,-.002421,.996702,.028419,-.078816,-.006094,.996465,.032876,-.076116,-.010867,.996498,.038409,-.065398,-.006323,.9971,.040032,-.049291,-.001526,.997981,.040777,-.028905,-547e-6,.99875,.043506,-537e-6,.001606,.999052],neck:[-.033508,-.003061,-.002324,.999431,-.03007,-.016559,-272e-6,.999411,-.023436,-.02152,-.011519,.999427,-.023351,-.027926,121e-6,.999337,-.018315,-.033132,415e-6,.999283,-.009717,-.032678,-.013317,.99933,-.010996,-.030504,-.008523,.999438,-.01185,-.024251,-.007502,.999608,-.014725,-.016686,-.006232,.999733,-.026317,-.008832,-632e-6,.999614,-.031614,-453e-6,.012553,.999421,-.025105,.010347,.003363,.999626,-.020809,.018139,.017281,.99947,-.022243,.028952,.013138,.999247,-.027835,.040333,-.002098,.998796,-.02178,.043207,.00532,.998815,-.009693,.04168,.022279,.998836,-.010706,.039462,.027595,.998783,-.021972,.03621,.016098,.998973,-.031745,.029047,-756e-6,.999074,-.03304,.015086,-.004783,.999329,-.033508,-.003056,-.002325,.999431],head:[-.140482,.003145,-.028114,.989679,-.130005,-.066855,-.028817,.988837,-.09643,-.118952,.001106,.988206,-.067977,-.154213,.013537,.985603,-.046761,-.200733,.02839,.978117,-.024978,-.223654,.038971,.973569,-.012078,-.203572,.032387,.97845,-.015518,-.163782,.0279,.98598,-.026461,-.115606,.024956,.992629,-.065376,-.061664,.016001,.995825,-.104273,.006562,.011682,.994458,-.108606,.057294,.014598,.992325,-.106964,.124155,-.0048,.986469,-.090994,.187447,-.017126,.977901,-.061969,.238036,-.018677,.969098,-.040614,.269303,-.023901,.961902,-.038392,.277585,-.029689,.959474,-.055398,.26431,-.02608,.962492,-.077432,.229743,-.021017,.969938,-.089162,.167832,-.01683,.981631,-.109981,.091467,-.015334,.989597,-.140473,.003172,-.02811,.98968],rightThigh:[-.317946,-.074486,.087444,.941125,-.176869,-.080635,.055689,.979344,-.035168,-.100486,.009684,.99427,.025563,-.134412,-.056931,.988959,.033465,-.13234,-.089328,.986604,.047393,-.111912,-.052001,.991224,.025748,-.100103,-.0315,.994145,-.042367,-.111949,-.016055,.992681,-.158056,-.102479,-.027699,.981707,-.316112,-.06336,-.057951,.944828,-.46164,-.024043,-.068707,.884076,-.548042,-.034366,-.043244,.834625,-.581401,-.055192,-.010882,.81167,-.577557,-.031677,.029666,.815196,-.536638,-606e-6,.059527,.84171,-.472323,.012978,.042329,.880313,-.43328,-.002187,.007856,.901222,-.362383,-.018077,.019594,.931648,-.353187,-.03154,.06059,.933056,-.380381,-.067379,.078019,.919067,-.380222,-.088377,.083165,.916899,-.317965,-.074491,.087443,.941118],rightShin:[.48031,-.002637,.011331,.877022,.426856,.028623,-.003426,.90386,.297504,.030836,-.033319,.95364,.260217,.026499,-.048456,.963969,.285789,.046394,-.047264,.956001,.354001,.027219,-.067115,.932437,.479111,-.016445,-.09819,.87209,.615885,-.010074,-.088446,.782791,.739633,-.014187,-.070858,.669119,.81901,-.024926,-.052104,.570865,.853397,-.001244,.008722,.521187,.83116,.008912,.026238,.555343,.758178,.030475,.055042,.649005,.629508,.013277,.0279,.776379,.441616,-.005343,.007646,.897156,.27846,-.003544,-369e-6,.960441,.203869,.05137,.002423,.977647,.090689,.011397,-.005673,.995798,.147711,.009273,.008364,.988952,.310699,-.006012,.018602,.950307,.4432,762e-6,.03112,.895882,.480299,-.002636,.011337,.877027],rightFoot:[-.273687,.00449,-.068779,.959346,-.341853,.003049,-.055892,.938085,.301831,-.029009,.027139,-.952534,.128154,-.059718,-.005905,-.989937,-.076547,-.051962,-.099433,-.990734,-.076673,-.006682,-.093031,-.992684,-.098302,-.006209,-.078962,-.992,-.122441,.049285,-.060322,-.989414,-.134161,.055196,-.055489,-.987864,-.153251,-.009717,-.026672,-.98778,-.126202,-.00895,-.011149,-.991902,-.048788,-.006404,.005715,-.998772,.015472,-.007022,.030174,-.9994,.050761,-.0065,367e-6,-.99869,-.045434,.006457,.027489,.998568,-.085695,.004521,.064848,.994198,-.146509,.002066,.106402,.983468,-.072153,.003752,.104805,.991865,-.023698,.008723,-.065657,.997523,.008823,.003652,-.086769,.996183,-.152884,.005697,-.089929,.984127,-.273651,.00449,-.068786,.959356],rightUpperArm:[-.232867,.163152,-.300062,.910559,-.346907,.170086,-.333696,.859868,-.375667,.166551,-.356521,.839064,-.366346,.157964,-.397893,.826147,-.324236,.145169,-.450072,.819287,-.281896,.145524,-.479798,.818017,-.244355,.172619,-.473992,.828145,-.231635,.187966,-.427232,.853515,-.214024,.189339,-.364012,.886476,-.175565,.204176,-.305825,.913214,-.146211,.187875,-.261825,.935293,-.079221,.176497,-.246625,.949605,.038885,.202283,-.260344,.943287,.131048,.247275,-.290924,.914902,.194867,.282978,-.327383,.88021,.232724,.291045,-.341504,.862848,.239939,.290153,-.336197,.863257,.207383,.265789,-.322712,.884424,.142177,.237972,-.311877,.908784,.064804,.201697,-.293743,.932112,-.049033,.17593,-.281657,.941973,-.232814,.163157,-.300058,.910573],rightForearm:[.708781,2e-6,-2e-6,-.705428,.617213,0,0,-.786796,.607671,0,0,-.794189,.636482,0,0,-.771291,.666079,0,0,-.745881,.687066,0,0,-.726595,.701117,0,0,-.713046,.673111,0,0,-.739541,.652333,0,0,-.757933,.635404,0,0,-.77218,.612842,0,0,-.790205,-.643138,0,0,.76575,-.729265,0,0,.684232,-.777561,0,0,.628808,-.806417,0,0,.591348,-.81749,0,0,.575943,-.806732,0,0,.590917,-.784853,0,0,.619682,-.768388,0,0,.639984,.765783,0,0,-.643099,.762451,0,0,-.647046,.708798,4e-6,-4e-6,-.705412],rightHand:[-.105257,.056665,-.104148,.987352,-.163102,.017298,-.166982,.972222,-.20798,.003093,-.164507,.964195,-.168315,-.006115,-.184061,.968377,-.146603,.005213,-.199836,.968786,-.11793,.02033,-.191241,.974221,-.086782,.015978,-.247725,.964804,-.141405,.001722,-.186159,.972289,-.123719,.018947,-.089503,.988091,-.104911,.081815,-.146387,.98024,-.079282,.107758,-.153503,.97905,.045092,-.112656,.011036,-.992549,.002853,.131214,-.011427,.991284,.023393,.12985,-.047264,.99013,.030735,.147541,-.089386,.984529,.032837,.160693,-.111363,.980152,.003887,.173796,-.112776,.978295,-.035887,.169486,-.099605,.979829,-.071707,.158281,-.098357,.979863,-.086789,.138912,-.1119,.980127,-.093415,.105594,-.124746,.982121,-.105254,.05668,-.104154,.98735],leftThigh:[-.468871,.016816,.076575,.87978,-.545302,.020881,.046818,.83667,-.592349,.004341,-.001033,.805669,-.606901,-.028385,-.070548,.791131,-.590677,-.066085,-.103308,.797534,-.54565,-.080243,-.085505,.829769,-.430713,-.059931,-.067,.898001,-.385382,-.039349,-.057872,.9201,-.411717,-.0134,-.077621,.907901,-.427139,.017973,-.064621,.901695,-.382178,.019577,-.060973,.921867,-.273808,.013088,-.034049,.961092,-.1183,.028348,-.001565,.992572,-.00628,.060212,.013252,.998078,.033636,.088319,.048133,.99436,.053263,.100869,.029,.99305,.054146,.117508,-.014085,.991495,-.027504,.125436,-.006941,.991696,-.093117,.124084,.023552,.987612,-.176218,.087212,.051615,.979121,-.322711,.03587,.068361,.943344,-.468829,.016821,.076573,.879803],leftShin:[.896879,.016321,.040223,.440141,.87435,.003633,.010137,.485176,.810543,.007569,.006081,.585599,.705613,.053278,.05524,.704429,.565625,.062079,.062548,.81994,.375606,.063687,.061081,.922569,.146969,-.003193,.022037,.98889,.141062,.002215,.017121,.98985,.279524,-.006858,-.001236,.960114,.432185,.009556,-.026459,.901346,.514688,.011613,-.015793,.857154,.501405,.013094,.012051,.865029,.376152,.046804,.055502,.923709,.278803,.049938,.077055,.955949,.271255,.023192,.055153,.960646,.331995,-.006436,.043482,.942256,.4301,.057107,.077038,.897674,.607868,.046003,.085528,.788077,.725405,.023668,.054997,.685713,.810647,.018427,.037078,.58407,.872494,.024895,.049092,.485514,.896872,.016323,.040225,.440155],leftFoot:[-.032522,-.006218,.019063,-.99927,.026806,-.003688,-.006845,-.99961,.078857,-.002583,.01358,-.99679,.112631,-666e-6,.031529,-.993136,-.152381,.034518,-.037506,.987006,-.140827,.00197,-.079872,.986805,-.106897,.002865,-.115249,.987564,-.111303,-.006216,-.146098,.982969,.033177,-.006291,.037015,.998744,-.091684,-.033896,.065468,.993055,-.238549,-.029301,.051542,.969319,-.334471,-.042262,.025516,.941112,.356471,.103609,.014749,-.928427,.210493,.103531,.027333,-.971713,-.02545,.077621,.072195,-.99404,-.045858,-329e-6,.063483,-.996929,-.051882,-.017476,.071693,-.995923,-.075496,-.036584,.088407,-.992545,-.099992,-.014982,.09777,-.99006,-.098092,-.012289,.091916,-.990847,-.082356,-.009346,.066231,-.994356,-.032537,-.006219,.019077,-.999269],leftUpperArm:[.093127,-.122964,.187958,.969989,.139681,-.122977,.215779,.958543,.212204,-.132449,.244604,.936801,.271724,-.14116,.279363,.910053,.32191,-.166255,.303101,.881398,.358197,-.171902,.307993,.864457,.374379,-.144574,.292309,.868041,.358657,-.116586,.264832,.887489,.292005,-.099465,.244419,.919293,.15055,-.069055,.227799,.959517,-.053208,-.051204,.174526,.98188,-.188071,-.035974,.121571,.973938,-.222619,-.037548,.137543,.964424,-.21308,-.062206,.190552,.956252,-.165652,-.077567,.270871,.945078,-.125628,-.096118,.351976,.922546,-.073383,-.099616,.383685,.915138,-.028108,-.09312,.356381,.929264,.019626,-.093403,.290877,.951988,.059182,-.11546,.216244,.96768,.078148,-.12503,.178424,.972844,.093123,-.122965,.187956,.96999],leftForearm:[-.707014,-1e-6,0,.707199,-.630776,-1e-6,0,.775965,-.601679,-1e-6,0,.798738,-.593771,-1e-6,0,.804634,-.584527,-1e-6,0,.811374,-.590928,-1e-6,0,.806724,-.627011,-1e-6,0,.77901,-.684703,-1e-6,0,.728823,-.729267,-1e-6,0,.684229,-.741746,-1e-6,0,.670681,-.705395,-3e-6,3e-6,.708814,-.672989,-1e-6,0,.739652,.718842,-1e-6,1e-6,-.695174,.777479,1e-6,0,-.628909,.831592,1e-6,0,-.555387,.860875,1e-6,0,-.508816,.881294,1e-6,0,-.472569,.885413,1e-6,0,-.464805,.875212,1e-6,0,-.48374,-.841394,-1e-6,0,.540422,-.780508,-1e-6,0,.625146,-.70713,-1e-6,0,.707083],leftHand:[-.025454,-.031948,.102868,.993856,-.070712,.010778,.065783,.995267,-.075916,.04142,.08915,.992257,-.092109,.045794,.09054,.990566,-.112723,.034361,.114063,.98646,-.121385,.02584,.125002,.984364,-.099473,.009135,.113674,.988484,-.063833,-.001616,.08319,.994486,-.035026,.020311,.042806,.998263,-.020814,.062218,-.00723,.997819,-.018767,.009703,.05903,.998033,.006482,-.00879,.059352,.998177,-.039079,.02935,.050899,.997507,-.014567,.064189,.104044,.992392,.025877,.101938,.162137,.981148,.011981,.111316,.172879,.978559,.025878,.103668,.155496,.982041,.01055,.094159,.122687,.987912,-.014132,.082388,.103616,.991099,.026096,-.052316,-.111235,-.992073,.008601,.004371,.122387,.992436,-.025444,-.031938,.102874,.993856]},positions:[0,.810368,0,0,.817693,0,0,.840191,0,0,.859944,0,0,.878094,0,0,.885967,0,0,.885885,0,0,.87261,0,0,.846361,0,0,.82477,0,0,.805426,0,0,.805993,0,0,.825183,0,0,.853219,0,0,.874092,0,0,.887117,0,0,.891091,0,0,.886061,0,0,.870683,0,0,.844785,0,0,.822157,0,0,.810371,0]},{name:"walk",duration:1.0333333015441895,times:[0,.033333,.066667,.1,.133333,.166667,.2,.233333,.266667,.3,.333333,.366667,.4,.433333,.466667,.5,.533333,.566667,.6,.633333,.666667,.7,.733333,.766667,.8,.833333,.866667,.9,.933333,.966667,1,1.033333],rotations:{pelvis:[.016953,.016868,-.004557,.999704,.022201,.011706,-.00195,.999683,.0278,.006283,-.001062,.999593,.0317,-.003268,-.010554,.999436,.03338,-.016294,-.022199,.999063,.035159,-.026026,-.027542,.998663,.03541,-.031445,-.027005,.998513,.026962,-.029691,-.02033,.998989,.020366,-.024605,-.016627,.999351,.014402,-.019777,-.012909,.999617,.009088,-.015106,-.008575,.999808,.004451,-.009781,-.002849,.999938,556e-6,-.003654,.002048,.999991,-.002606,.003399,.006174,.999972,-.005047,.010967,.009954,.999878,-.00678,.018773,.013228,.999713,-.006635,.026642,.015872,.999497,-.004293,.034101,.01746,.999257,756e-6,.040821,.017948,.999005,.007545,.049718,.024056,.998445,.014977,.058806,.029277,.997728,.023193,.063527,.03117,.997224,.024441,.063979,.02985,.997205,.016532,.058952,.020065,.997922,.013911,.05333,.014896,.998369,.013031,.048196,.009012,.998712,.013579,.043205,.004528,.998964,.014961,.038093,821e-6,.999162,.0166,.032748,-.001775,.999324,.017896,.027295,-.003018,.999463,.01822,.021939,-.003853,.999586,.016954,.01687,-.004557,.999704],spine:[.075242,-.032661,.012588,.996551,.069666,-.018624,.005302,.997382,.064079,-.004646,.001564,.997933,.059124,.013981,.009803,.998105,.053854,.031741,.018514,.997873,.048867,.042443,.019811,.997706,.048541,.052222,.014739,.997346,.052979,.059216,.002322,.996836,.047324,.060693,-.005543,.997019,.042621,.056838,-.0112,.99741,.042968,.053011,-.016725,.997529,.046102,.043696,-.02014,.997777,.051522,.022682,-.018797,.998237,.05732,-.003174,-.016802,.998209,.060674,-.025844,-.017075,.997677,.060433,-.045647,-.018533,.996956,.059353,-.065076,-.018309,.995945,.060069,-.083609,-.016059,.994557,.060199,-.099172,-.012611,.993168,.057731,-.115128,-.016205,.991539,.052124,-.127463,-.019042,.99029,.046297,-.131299,-.016564,.990123,.04795,-.130081,-.011728,.990274,.05598,-.125699,.001441,.990487,.05411,-.12581,.009414,.990533,.051747,-.127935,.016804,.990289,.050501,-.12157,.017591,.991141,.055309,-.102794,.01504,.99305,.061763,-.079889,.013385,.994798,.06549,-.059417,.012803,.996,.069186,-.043512,.012918,.996571,.075241,-.032665,.012588,.996551],chest:[.021317,-.020973,.011259,.999489,.019239,-.015811,.006413,.999669,.017422,-.01058,205e-6,.999792,.016739,-.005486,-.008598,.999808,.016853,382e-6,-.015092,.999744,.016692,.007713,-.016255,.999699,.016982,.014928,-.015168,.999629,.017778,.020147,-.014478,.999534,.016163,.022755,-.012455,.999533,.012733,.021668,-.006404,.999664,.010745,.017431,-.005604,.999775,.010787,.0139,-.005813,.999828,.0128,.009353,-.004569,.999864,.015301,951e-6,-.003147,.999878,.016639,-.009202,-.00197,.999817,.017167,-.018247,.001327,.999685,.017616,-.026864,.005285,.99947,.017692,-.035917,.00966,.999151,.017746,-.044298,.015516,.99874,.018953,-.051456,.023762,.998213,.020093,-.058757,.029351,.997638,.019553,-.065384,.029154,.997243,.019521,-.06899,.028046,.997032,.020165,-.069894,.027719,.996965,.018707,-.068412,.02431,.997185,.017837,-.064431,.025432,.997439,.01743,-.061171,.025055,.997661,.018263,-.056374,.023443,.997967,.020396,-.047408,.021273,.998441,.022172,-.036269,.018015,.998934,.022368,-.026824,.014572,.999284,.021318,-.020975,.01126,.999489],neck:[-.004198,.018571,-.002149,.999816,-.00383,.016446,-.003246,.999852,-.004609,.01354,-.002231,.999895,-.005457,.009693,.0029,.999934,-.005116,.005653,.008354,.999936,-.005045,.002121,.010143,.999934,-.006462,-944e-6,.009187,.999936,-.007153,-.00343,.006721,.999946,-.003972,-.004189,-767e-6,.999983,-.001565,-.002479,-.013728,.999901,-.001603,-387e-6,-.019902,.999801,-618e-6,.002281,-.024371,.9997,-235e-6,.006133,-.027075,.999615,-.001001,.010556,-.02466,.99964,-179e-6,.014882,-.019215,.999705,.002744,.01915,-.015024,.9997,.005444,.02351,-.011428,.999643,.005829,.028077,-.008939,.999549,.004504,.032698,-.009962,.999405,.002868,.037388,-.014827,.999187,.00165,.041676,-.01951,.998939,-304e-6,.044781,-.021203,.998772,-.003088,.046381,-.020024,.998718,-.004756,.046812,-.01635,.998759,-.001868,.045627,-.004661,.998946,-17e-5,.043908,.001376,.999035,599e-6,.040588,.007082,.999151,-767e-6,.035381,.011669,.999305,-.002279,.02954,.011514,.999495,-.002223,.024213,.007401,.999677,-.002286,.020333,.002023,.999789,-.004198,.018571,-.002148,.999816],head:[-.028483,.039054,-.017459,.998678,-.025196,.028525,-.01707,.99913,-.025019,.019653,-.016837,.999352,-.028219,.012607,-.019513,.999332,-.034455,.009695,-.021323,.999132,-.040699,.008934,-.021467,.998901,-.047223,.005093,-.021214,.998646,-.051835,-.003009,-.017073,.998505,-.046532,-.011337,-.007304,.998826,-.034376,-.016294,.005681,.99926,-.026671,-.017709,.017659,.999331,-.028388,-.013432,.021331,.999279,-.035066,154e-6,.013706,.999291,-.037635,.018266,791e-6,.999124,-.032349,.034705,-.0089,.998834,-.023342,.047516,-.013386,.998508,-.015591,.059555,-.016232,.997971,-.012148,.071642,-.019107,.997173,-.01471,.080669,-.020434,.996423,-.022794,.08708,-.019777,.995744,-.031228,.09143,-.019312,.995134,-.035374,.093089,-.019687,.994834,-.039042,.093307,-.020413,.994662,-.045825,.095193,-.025351,.99408,-.047909,.103574,-.037684,.992752,-.042543,.112397,-.046794,.991649,-.036357,.11231,-.044763,.991998,-.036956,.0995,-.037366,.993649,-.039704,.080445,-.02962,.995527,-.03873,.061464,-.02219,.997111,-.034093,.046963,-.017651,.998159,-.028485,.039056,-.017459,.998678],rightThigh:[-.121018,-.062863,.027404,.990279,-.068223,-.06963,.026885,.994874,-.027364,-.083905,.023242,.995827,-.008188,-.099614,.022393,.99474,.012685,-.109724,.021431,.99365,.039386,-.11495,.015969,.992462,.070402,-.118545,.007517,.990421,.113377,-.126117,-.00375,.985508,.159624,-.138668,-.010857,.97733,.154432,-.142438,-.022319,.977427,.099443,-.130428,-.042049,.985561,.019656,-.111299,-.0574,.991933,-.059297,-.093351,-.062656,.991889,-.130076,-.085479,-.064071,.985732,-.192928,-.087345,-.06574,.975104,-.247436,-.087336,-.063087,.962896,-.294397,-.086204,-.061712,.949785,-.334474,-.08587,-.060817,.936512,-.362169,-.079382,-.053878,.927162,-.36364,-.064927,-.047752,.928046,-.340635,-.061916,-.044173,.937114,-.294539,-.069076,-.038503,.952362,-.303046,-.067951,-.03355,.949958,-.320416,-.059571,-.022278,.945139,-.334433,-.06032,-.020434,.940265,-.337982,-.063574,-.017731,.938836,-.329072,-.069881,-.012635,.941631,-.309747,-.071868,-.005713,.948082,-.278205,-.068646,.00263,.958062,-.235115,-.062394,.012487,.969883,-.1821,-.05957,.021427,.98124,-.121037,-.062862,.027402,.990277],rightShin:[.18229,.029324,-.030027,.982349,.127996,.041969,-.034122,.990299,.092739,.059231,-.030336,.993464,.104007,.055816,-.022191,.992761,.121189,.031766,-.019468,.99193,.130952,.015811,-.021845,.991022,.13015,.008204,-.029238,.991029,.123558,.013617,-.04255,.991331,.103295,.028257,-.055899,.992677,.165282,.058149,-.059625,.982724,.284441,.086169,-.037578,.954073,.425357,.044721,-.040287,.903022,.524371,-.01007,-.059322,.849361,.572424,-.027606,-.056661,.817532,.587888,-.012192,-.028868,.808335,.582056,885e-6,-.005362,.813131,.554709,-.001434,.00289,.832038,.506002,-.01056,.002422,.862464,.427354,-.016443,-.007501,.903904,.30749,-.024597,-.03183,.950701,.18033,-.027214,-.045965,.982155,.037511,-.015249,-.043013,.998254,.063226,-.00527,-.037319,.997287,.136227,-.010298,-.033414,.99006,.217019,.002564,-.013163,.976075,.274812,.006129,.006051,.96146,.315401,.009154,.017701,.948749,.330523,.013119,.02243,.94344,.321133,.015743,.01671,.946756,.292251,.016878,144e-6,.956193,.244811,.02067,-.017556,.969191,.182309,.029322,-.030023,.982345],rightFoot:[-.08715,129e-6,.00222,.996193,-.096377,-11e-6,.005717,.995328,-.107487,481e-6,-.001803,.994205,-.131714,.026208,-.00452,.990931,.158364,-.070914,401e-6,-.984831,.191288,-.10033,-.008843,-.976353,.205845,-.116576,-.023034,-.971343,.195076,-.113512,-.037795,-.973464,.140519,-.093672,-.056331,-.984026,.058618,-.044456,-.072599,-.994644,-.093326,.003965,-.101685,-.990421,-.165068,.00485,-.112152,-.979873,-.142692,.003563,-.086439,-.985979,-.101851,.002449,-.066609,-.992564,-.069616,.002389,-.064016,-.995515,-.021454,.00232,-.059258,-.998009,.033224,.002765,-.064119,-.997385,.076982,.003176,-.067403,-.994746,-.076082,-.003152,.061692,.995186,-.060377,-.002889,.061358,.996284,-.067285,-.002787,.06259,.995765,-.032753,-.003114,.071662,.996886,-.01105,-95e-5,.037956,.999218,.035167,-125e-6,.009014,.999341,.048137,779e-6,-.001591,.998839,.034537,199e-6,-.016064,.999274,-.00637,-469e-6,-.028173,.999583,-.044422,-962e-6,-.034359,.998421,-.069634,-978e-6,-.031397,.997078,-.085842,-545e-6,-.019964,.996109,-.091366,-125e-6,-.007276,.995791,-.087151,129e-6,.002217,.996193],rightUpperArm:[-.099256,.26188,-.198098,.939321,-.114249,.27719,-.21463,.929541,-.127076,.289771,-.23802,.918276,-.142153,.29906,-.265629,.905427,-.159473,.312623,-.2935,.889209,-.174292,.326147,-.31836,.872867,-.18331,.327047,-.332987,.865192,-.178762,.318336,-.332066,.869735,-.16005,.312885,-.316626,.881042,-.133476,.310618,-.291866,.894715,-.102419,.303604,-.262876,.910072,-.076791,.298769,-.236411,.921385,-.065199,.301468,-.217527,.926039,-.059717,.292884,-.200792,.932918,-.04651,.268275,-.182546,.944745,-.024401,.245636,-.167067,.954545,199e-6,.228562,-.156764,.960825,.027048,.216245,-.150606,.964274,.052362,.203878,-.145703,.966676,.072853,.190514,-.141492,.968699,.089728,.175786,-.137901,.970583,.10111,.160322,-.134184,.97266,.104188,.150306,-.131382,.974316,.098492,.154025,-.133773,.974002,.084927,.172629,-.143029,.970839,.064695,.197997,-.155912,.965558,.03905,.215275,-.165635,.961612,.008534,.214383,-.169936,.961815,-.024162,.210503,-.173574,.961757,-.054526,.219885,-.179003,.957411,-.079892,.239431,-.186798,.949419,-.099251,.261873,-.198095,.939324],rightForearm:[-.201067,0,0,.979577,-.224942,0,0,.974372,-.261474,0,0,.96521,-.285763,0,0,.9583,-.296143,0,0,.955144,-.297952,0,0,.954581,-.288089,0,0,.957604,-.27247,0,0,.962164,-.250577,0,0,.968097,-.224472,0,0,.974481,-.204866,0,0,.97879,-.187403,0,0,.982283,-.159024,0,0,.987275,-.127257,0,0,.99187,-.105384,0,0,.994432,-.091792,0,0,.995778,-.082612,0,0,.996582,-.083322,0,0,.996523,-.089315,0,0,.996003,-.094264,0,0,.995547,-.096321,0,0,.99535,-.095024,0,0,.995475,-.090821,0,0,.995867,-.083102,0,0,.996541,-.078219,0,0,.996936,-.082528,0,0,.996589,-.095343,0,0,.995444,-.113091,0,0,.993585,-.132321,0,0,.991207,-.151708,0,0,.988425,-.174348,0,0,.984684,-.201059,0,0,.979579],rightHand:[-.008836,-.011519,.051388,.998573,.015513,-.01076,.070614,.997325,.041055,-.004293,.090337,.995055,.041184,.00198,.104153,.993706,.027399,.001467,.098721,.994737,.018788,815e-6,.084837,.996217,.003353,.005808,.065419,.997835,-.016851,.013174,.041947,.998891,-.042425,.019243,.022775,.998655,-.073896,.02765,.01074,.996825,-.095212,.039015,.002869,.994688,-.107397,.0501,.001088,.992952,-.117864,.062726,.005081,.991034,-.119276,.080018,.009671,.989584,-.109923,.089393,.017274,.989761,-.100682,.078815,.035721,.991148,-.095731,.063536,.065634,.991207,-.085543,.057799,.095706,.990041,-.064678,.057868,.117649,.989256,-.0397,.054639,.135378,.988489,-.017035,.049131,.151141,.987144,.007964,.045187,.162819,.985588,.036852,.044884,.175582,.98275,.061901,.045595,.188098,.979137,.083946,.050133,.197198,.975476,.100069,.060587,.205022,.971742,.101945,.060542,.195651,.97348,.093362,.038169,.165829,.980983,.075033,-.003389,.127245,.989023,.048822,-.035976,.093711,.993751,.019794,-.03294,.070438,.996776,-.008827,-.011525,.051394,.998573],leftThigh:[-.254865,.086134,.025784,.962788,-.266839,.084713,.01611,.959876,-.256545,.078138,.00632,.963348,-.277401,.065718,.011312,.958437,-.313459,.049009,.019642,.948133,-.350858,.039635,.024383,.935272,-.355727,.049156,.024734,.932968,-.332612,.053948,.014714,.941405,-.309784,.049422,.002216,.949519,-.31196,.048678,-.002013,.948845,-.334175,.051054,-.001408,.941126,-.328234,.052319,-.005833,.943128,-.30592,.05305,-.013717,.950479,-.268141,.051456,-.023127,.961727,-.22121,.048391,-.032759,.973474,-.169642,.051434,-.039829,.983356,-.113502,.058837,-.045877,.990732,-.059767,.063583,-.049178,.994971,-.012638,.0711,-.043671,.996433,.034544,.086277,-.037832,.994953,.070684,.098599,-.031108,.992126,.11877,.105861,-.026548,.986905,.157783,.116476,-.019427,.980388,.184649,.131884,-.003429,.973909,.174892,.148606,.01324,.973218,.116845,.156871,.03444,.980078,.03539,.14038,.046219,.988385,-.049471,.112914,.044045,.991394,-.125185,.096949,.039547,.986593,-.186191,.094511,.036339,.977282,-.230409,.09322,.031123,.968118,-.254858,.086136,.025785,.962789],leftShin:[.470763,-.033264,-.023117,.881329,.360964,-.012662,-.023749,.932191,.200725,.011415,-.019807,.979381,.103737,.028031,-.006903,.994186,.062772,.032557,.022202,.99725,.070867,.027977,.038404,.996353,.076596,.015678,.029248,.99651,.080434,-.012396,.016282,.99655,.089311,-.031959,.010909,.995431,.149753,-.032052,17e-6,.988204,.267766,-.028105,-.017219,.96292,.325293,-.027207,-.026558,.944849,.350052,-.030521,-.02757,.935827,.345545,-.035513,-.021155,.937491,.322638,-.041696,-.009582,.945555,.291623,-.054282,.002139,.95499,.249178,-.071659,.016094,.965669,.204792,-.086519,.029335,.974533,.164399,-.077116,.037203,.982671,.11982,-.058398,.039361,.990295,.095033,-.031392,.042789,.994059,.040995,-.013625,.049342,.997847,.022465,-.011932,.062422,.997726,.044235,-.027821,.079622,.995454,.122553,-.06938,.081117,.986705,.247333,-.10716,.056611,.961321,.393353,-.111729,.037051,.911821,.505722,-.07838,.033281,.858484,.565119,-.05309,.024229,.822943,.574217,-.048799,.002036,.817245,.542375,-.045712,-.016715,.838725,.470785,-.033267,-.023115,.881317],leftFoot:[-.021303,-697e-6,.015407,-.999654,-.01382,-.00164,.030494,-.999438,.030613,.002232,-.039998,.998728,.025112,.002914,-.055234,.998153,-.019193,.002804,-.061757,.997903,-.084947,.004329,-.049671,.995137,-.073668,.002485,-.048114,.996118,.014889,.001692,-.03134,.999396,.112269,655e-6,.003754,.993671,.151762,815e-6,.015162,.9883,.061054,746e-6,.031492,.997637,-134e-6,153e-6,.041482,.999139,-.045425,-388e-6,.045906,.997912,.07642,575e-6,-.044132,-.996098,.09776,422e-6,-.037523,-.994502,.115504,165e-6,-.0303,-.992845,.127833,-41e-6,-.022005,-.991552,.138473,653e-6,-.013623,-.990272,.15085,.027992,-.005055,-.988147,.156352,.073252,.003119,-.984976,.166443,.122683,.013184,-.9783,.161195,.153385,.028912,-.974502,.16072,.166415,.041334,-.971991,.146696,.154874,.048488,-.975778,.103779,.107092,.032936,-.988269,-.044028,.0642,.00777,-.996935,-.141241,.019019,.038728,-.989035,-.144604,-474e-6,.05107,-.988171,-.095713,118e-6,.03416,-.994823,-.068707,29e-6,.027362,-.997262,-.044225,-192e-6,.018779,-.998845,-.02131,-697e-6,.015408,-.999654],leftUpperArm:[-.021348,-.300985,.1341,.943912,.016795,-.27333,.122246,.953973,.052066,-.244302,.109705,.962066,.083084,-.217461,.096704,.967707,.110634,-.18992,.08619,.971731,.126958,-.165373,.079004,.974829,.126462,-.150922,.077159,.977383,.120226,-.152851,.081925,.977482,.114538,-.164478,.09097,.975476,.106038,-.176338,.102255,.973244,.091655,-.194735,.116998,.96953,.067338,-.212657,.132264,.965789,.031702,-.21373,.142139,.965977,-.00768,-.209707,.148079,.966456,-.040952,-.216602,.155547,.962918,-.06703,-.231151,.16539,.956411,-.090745,-.250542,.17823,.947221,-.109823,-.272212,.195703,.935703,-.124865,-.291248,.217524,.923183,-.140887,-.306702,.242719,.90949,-.154638,-.3212,.270373,.894324,-.164997,-.333652,.297282,.879247,-.171434,-.338711,.315187,.869795,-.169011,-.330741,.314327,.873639,-.153592,-.312574,.294109,.89006,-.129083,-.292209,.263264,.910299,-.107945,-.28589,.234915,.922729,-.098662,-.298316,.214596,.924782,-.093786,-.315152,.195555,.923927,-.08064,-.323342,.174456,.926559,-.056234,-.317257,.153232,.934187,-.021359,-.30099,.134106,.943909],leftForearm:[-.096379,0,0,.995345,-.096209,0,0,.995361,-.095292,0,0,.995449,-.091073,0,0,.995844,-.084046,0,0,.996462,-.06982,0,0,.99756,-.049276,0,0,.998785,-.036433,0,0,.999336,-.037523,0,0,.999296,-.046304,0,0,.998927,-.060047,0,0,.998196,-.07955,0,0,.996831,-.102233,0,0,.99476,-.126865,0,0,.99192,-.157711,0,0,.987485,-.193961,0,0,.981009,-.236984,0,0,.971514,-.295462,-1e-6,0,.955355,-.355648,0,0,.93462,-.405226,0,0,.914217,-.448318,-1e-6,0,.893874,-.478741,-1e-6,0,.877956,-.489381,-1e-6,0,.87207,-.485638,-1e-6,0,.87416,-.468941,-1e-6,0,.88323,-.436941,-1e-6,0,.89949,-.383461,0,0,.923557,-.306849,0,0,.951758,-.222979,0,0,.974823,-.162757,0,0,.986666,-.119969,0,0,.992778,-.096386,0,0,.995344],leftHand:[.033522,-.025542,-.091387,.994923,.023231,-.023042,-.118765,.992383,.008645,-.022716,-.132473,.990889,-.005727,-.016933,-.135402,.990629,-.013386,-.011017,-.140718,.989898,-.01656,-.0153,-.148973,.988584,-.01145,-.033271,-.154889,.987305,.011231,-.058191,-.143328,.987899,.042644,-.081708,-.130375,.987172,.051214,-.087533,-.135383,.985589,.036804,-.071672,-.134363,.987651,.031535,-.047549,-.126292,.990351,.038879,-.033212,-.122412,.991161,.04507,-.03144,-.113894,.991972,.046645,-.035539,-.099962,.993262,.046639,-.044521,-.092593,.993614,.043071,-.046166,-.098525,.99313,.039778,-.036355,-.091512,.994345,.037584,-.033078,-.062491,.996789,.032371,-.035328,-.024588,.998549,.033796,-.028383,.031585,.998526,.027868,-.014581,.094173,.995059,.006873,-.007034,.132366,.991152,-.005789,-.008234,.140751,.989994,-.009514,-.008557,.149429,.98869,-.012463,-.005127,.164686,.986254,-.012997,.011827,.174501,.9845,-.014042,.032039,.148147,.988347,-.010752,.029278,.077328,.996518,.003206,.009678,.005005,.999936,.02086,-.012402,-.052515,.998325,.033518,-.025538,-.091375,.994925]},positions:[0,.917731,0,0,.926158,0,0,.927924,0,0,.920684,0,0,.907329,0,0,.892556,0,0,.881228,0,0,.873397,0,0,.870353,0,0,.86602,0,0,.860073,0,0,.857839,0,0,.860742,0,0,.870075,0,0,.882134,0,0,.893147,0,0,.902934,0,0,.908627,0,0,.909487,0,0,.907493,0,0,.900614,0,0,.89361,0,0,.882239,0,0,.872848,0,0,.865717,0,0,.85995,0,0,.859991,0,0,.864855,0,0,.875069,0,0,.888957,0,0,.904033,0,0,.917727,0]}];var S0=class extends zn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new dl(t)}),this.register(function(t){return new fl(t)}),this.register(function(t){return new bl(t)}),this.register(function(t){return new Sl(t)}),this.register(function(t){return new Tl(t)}),this.register(function(t){return new ml(t)}),this.register(function(t){return new xl(t)}),this.register(function(t){return new gl(t)}),this.register(function(t){return new _l(t)}),this.register(function(t){return new ul(t)}),this.register(function(t){return new yl(t)}),this.register(function(t){return new pl(t)}),this.register(function(t){return new Ml(t)}),this.register(function(t){return new vl(t)}),this.register(function(t){return new ll(t)}),this.register(function(t){return new wl(t)}),this.register(function(t){return new El(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=si.extractUrlBase(e);o=si.resolveURL(l,this.path)}else o=si.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Gs(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Cd){try{o[nt.KHR_BINARY_GLTF]=new Al(e)}catch(u){i&&i(u);return}r=JSON.parse(o[nt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Ul(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case nt.KHR_MATERIALS_UNLIT:o[u]=new hl;break;case nt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Rl(r,this.dracoLoader);break;case nt.KHR_TEXTURE_TRANSFORM:o[u]=new Cl;break;case nt.KHR_MESH_QUANTIZATION:o[u]=new Il;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function hx(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var nt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ll=class{constructor(e){this.parser=e,this.name=nt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Fe(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Nt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new es(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new qr(h),l.distance=u;break;case"spot":l=new Xr(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Xn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},hl=class{constructor(){this.name=nt.KHR_MATERIALS_UNLIT}getMaterialType(){return tn}extendParams(e,t,n){let i=[];e.color=new Fe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Nt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,yt))}return Promise.all(i)}},ul=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},dl=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Se(a,a)}return Promise.all(r)}},fl=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},pl=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},ml=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Fe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Nt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,yt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},xl=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},gl=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Fe().setRGB(a[0],a[1],a[2],Nt),Promise.all(r)}},_l=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},yl=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Fe().setRGB(a[0],a[1],a[2],Nt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,yt)),Promise.all(r)}},vl=class{constructor(e){this.parser=e,this.name=nt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Ml=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},bl=class{constructor(e){this.parser=e,this.name=nt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Sl=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Tl=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},wl=class{constructor(e){this.name=nt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},El=class{constructor(e){this.name=nt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==mn.TRIANGLES&&l.mode!==mn.TRIANGLE_STRIP&&l.mode!==mn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let x of u){let g=new $e,p=new C,m=new Ye,v=new C(1,1,1),_=new Sn(x.geometry,x.material,d);for(let M=0;M<d;M++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,M),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,M),c.SCALE&&v.fromBufferAttribute(c.SCALE,M),_.setMatrixAt(M,g.compose(p,m,v));for(let M in c)if(M==="_COLOR_0"){let R=c[M];_.instanceColor=new gi(R.array,R.itemSize,R.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&x.geometry.setAttribute(M,c[M]);xt.prototype.copy.call(_,x),this.parser.assignFinalMaterial(_),f.push(_)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Cd="glTF",co=12,wd={JSON:1313821514,BIN:5130562},Al=class{constructor(e){this.name=nt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,co),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Cd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-co,r=new DataView(e,co),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===wd.JSON){let l=new Uint8Array(e,co+o,a);this.content=n.decode(l)}else if(c===wd.BIN){let l=co+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Rl=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=nt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Ll[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Ll[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=js[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let x in f.attributes){let g=f.attributes[x],p=c[x];p!==void 0&&(g.normalized=p)}u(f)},a,l,Nt,d)})})}},Cl=class{constructor(){this.name=nt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Il=class{constructor(){this.name=nt.KHR_MESH_QUANTIZATION}},T0=class extends ei{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,x=e*l,g=x-l,p=-2*f+3*d,m=f-d,v=1-p,_=m-d+u;for(let M=0;M!==a;M++){let R=o[g+M+a],S=o[g+M+c]*h,L=o[x+M+a],F=o[x+M]*h;r[M]=v*R+_*S+p*L+m*F}return r}},ux=new Ye,Pl=class extends T0{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return ux.fromArray(r).normalize().toArray(r),r}},mn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},js={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ed={9728:Dt,9729:Ut,9984:wa,9985:Ws,9986:is,9987:An},Ad={33071:cn,33648:Cs,10497:Un},ol={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ll={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ti={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},dx={CUBICSPLINE:void 0,LINEAR:zi,STEP:Bi},al={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function fx(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Et({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:bn})),s.DefaultMaterial}function ds(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Xn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function px(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function mx(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function xx(s){let e,t=s.extensions&&s.extensions[nt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+cl(t.attributes):e=s.indices+":"+cl(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+cl(s.targets[n]);return e}function cl(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Dl(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function gx(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var _x=new $e,Ul=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new hx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Hr(this.options.manager):this.textureLoader=new Yr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Gs(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ds(r,a,i),Xn(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[nt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(si.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=ol[i.type],a=js[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new St(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=ol[i.type],l=js[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,x=i.normalized===!0,g,p;if(f&&f!==u){let m=Math.floor(d/f),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,_=t.cache.get(v);_||(g=new l(a,m*f,i.count*f/h),_=new Fs(g,f/h),t.cache.add(v,_)),p=new Os(_,c,d%f/h,x)}else a===null?g=new l(i.count*c):g=new l(a,d,i.count*c),p=new St(g,c,x);if(i.sparse!==void 0){let m=ol.SCALAR,v=js[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,R=new v(o[1],_,i.sparse.count*m),S=new l(o[2],M,i.sparse.count*c);a!==null&&(p=new St(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let L=0,F=R.length;L<F;L++){let w=R[L];if(p.setX(w,S[L*c]),c>=2&&p.setY(w,S[L*c+1]),c>=3&&p.setZ(w,S[L*c+2]),c>=4&&p.setW(w,S[L*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=x}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Ed[d.magFilter]||Ut,h.minFilter=Ed[d.minFilter]||An,h.wrapS=Ad[d.wrapS]||Un,h.wrapT=Ad[d.wrapT]||Un,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Dt&&h.minFilter!==Ut,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let x=d;t.isImageBitmapLoader===!0&&(x=function(g){let p=new Ct(g);p.needsUpdate=!0,d(p)}),t.load(si.resolveURL(u,r.path),x,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Xn(u,o),u.userData.mimeType=o.mimeType||gx(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[nt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[nt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[nt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new _i,Zt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Vs,Zt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Et}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[nt.KHR_MATERIALS_UNLIT]){let u=i[nt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Fe(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Nt),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,yt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Jt);let h=r.alphaMode||al.OPAQUE;if(h===al.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===al.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==tn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Se(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==tn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==tn){let u=r.emissiveFactor;a.emissive=new Fe().setRGB(u[0],u[1],u[2],Nt)}return r.emissiveTexture!==void 0&&o!==tn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,yt)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Xn(u,r),t.associations.set(u,{materials:e}),r.extensions&&ds(i,u,r),u})}createUniqueName(e){let t=ft.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[nt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Rd(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=xx(l),u=i[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[nt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Rd(new ct,l,t),i[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?fx(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,x=h.length;f<x;f++){let g=h[f],p=o[f],m,v=l[f];if(p.mode===mn.TRIANGLES||p.mode===mn.TRIANGLE_STRIP||p.mode===mn.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new Gi(g,v):new Je(g,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===mn.TRIANGLE_STRIP?m.geometry=$c(m.geometry,to):p.mode===mn.TRIANGLE_FAN&&(m.geometry=$c(m.geometry,Zs));else if(p.mode===mn.LINES)m=new Er(g,v);else if(p.mode===mn.LINE_STRIP)m=new Xi(g,v);else if(p.mode===mn.LINE_LOOP)m=new Ar(g,v);else if(p.mode===mn.POINTS)m=new qi(g,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&mx(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Xn(m,r),p.extensions&&ds(i,m,p),t.assignFinalMaterial(m),u.push(m)}for(let f=0,x=u.length;f<x;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&ds(i,u[0],r),u[0];let d=new pt;r.extensions&&ds(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,x=u.length;f<x;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Rt(ze.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ji(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Xn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let d=new $e;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Wi(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],x=i.samplers[f.sampler],g=f.target,p=g.node,m=i.parameters!==void 0?i.parameters[x.input]:x.input,v=i.parameters!==void 0?i.parameters[x.output]:x.output;g.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",v)),l.push(x),h.push(g))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],x=u[2],g=u[3],p=u[4],m=[];for(let _=0,M=d.length;_<M;_++){let R=d[_],S=f[_],L=x[_],F=g[_],w=p[_];if(R===void 0)continue;R.updateMatrix&&R.updateMatrix();let T=n._createAnimationTracks(R,S,L,F,w);if(T)for(let U=0;U<T.length;U++)m.push(T[U])}let v=new ii(r,void 0,m);return Xn(v,i),v})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,_x)});for(let f=0,x=u.length;f<x;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new jn:l.length>1?h=new pt:l.length===1?h=l[0]:h=new xt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Xn(h,r),r.extensions&&ds(n,h,r),r.matrix!==void 0){let u=new $e;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new pt;n.name&&(r.name=i.createUniqueName(n.name)),Xn(r,n),n.extensions&&ds(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof Zt||d instanceof Ct)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];Ti[r.path]===Ti.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(Ti[r.path]){case Ti.weights:l=Bn;break;case Ti.rotation:l=un;break;case Ti.translation:case Ti.scale:l=dn;break;default:n.itemSize===1?l=Bn:l=dn;break}let h=i.interpolation!==void 0?dx[i.interpolation]:zi,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let x=new l(c[d]+"."+Ti[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Dl(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof un?Pl:T0;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function yx(s,e,t){let n=e.attributes,i=new Gt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new C(c[0],c[1],c[2]),new C(l[0],l[1],l[2])),a.normalized){let h=Dl(js[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new C,c=new C;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,x=d.max;if(f!==void 0&&x!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(x[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(x[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(x[2]))),d.normalized){let g=Dl(js[d.componentType]);c.multiplyScalar(g)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Bt;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Rd(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=Ll[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return st.workingColorSpace!==Nt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),Xn(s,e),yx(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?px(s,e.targets,t):s})}function Id(s){let e=new Map,t=new Map,n=s.clone();return Pd(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Pd(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Pd(s.children[n],e.children[n],t)}var lo=new Map,Ld={mayor:{height:1.72},host:{height:1.83},neighbour:{height:1.63}},vx=new C(0,1,0),Dd=new C(0,0,1),wi=ze.clamp,Fl=[["pelvis","Hips"],["spine","Spine"],["chest","Spine2"],["neck","Neck"],["head","Head"],...["left","right"].flatMap(s=>{let e=s[0].toUpperCase()+s.slice(1);return[["UpperArm","Arm"],["Forearm","ForeArm"],["Hand","Hand"],["Thigh","UpLeg"],["Shin","Leg"],["Foot","Foot"]].map(([t,n])=>[s+t,e+n])})],Nl=new Map;function Ol(s){if(lo.has(s))return Promise.resolve(lo.get(s));if(!Nl.has(s)){let t=new S0().loadAsync("./assets/visitors/"+s+".glb");Nl.set(s,t.then(n=>{if(Fl.some(([,i])=>!n.scene.getObjectByName(i)?.isBone))throw new Error("Esqueleto incompleto");return lo.set(s,n.scene),n.scene}).catch(n=>(console.warn("Modelo de visitante "+s,n),null)))}return Nl.get(s)}function Ud(s,e,t,n){let i=new Ye,r=new C,o=new Ye,a=new Ye,c=new C,l=new C,h=new C,u=new C,d=new C,f=new C,x=new C,g=new Ye,p=new C,m=new Ye,v=new Ye,_=new Wt(0,0,0,"YXZ");s.updateMatrixWorld(!0);let M=Fl.map(([H])=>e[H].getWorldQuaternion(new Ye).invert()),R=s.worldToLocal(e.pelvis.getWorldPosition(new C)),S=null,L=!1,F=0,w=new Map;function T(H,P){let X=Id(H),fe=new Gt().setFromObject(X,!0),O=(Ld[P]?.height??1.79)/(fe.max.y-fe.min.y);X.scale.setScalar(O),X.position.y=-fe.min.y*O,X.updateMatrixWorld(!0);let I=Fl.map(([z,G],N)=>{let b=X.getObjectByName(G),Z=b.getWorldQuaternion(new Ye);return{bone:b,source:e[z],rest:Z,correction:M[N].clone().multiply(Z)}}),k=["right","left"].map((z,G)=>{let[N,b,Z]=["Thigh","Shin","Foot"].map(B=>I.find(Y=>Y.source===e[z+B]));return{side:z,sign:G===0?-1:1,upper:N.bone,lower:b.bone,foot:Z.bone,footRest:Z.rest,sole:Z.bone.getWorldPosition(new C).y,thighLength:b.bone.position.length()*O,shinLength:Z.bone.position.length()*O}}),re=["right","left"].map(z=>{let[G,N,b]=["UpperArm","Forearm","Hand"].map(Z=>I.find(B=>B.source===e[z+Z]));return{side:z,upper:G.bone,lower:N.bone,hand:b.bone,correction:b.correction,upperLength:N.bone.position.length()*O,lowerLength:b.bone.position.length()*O}}),ce=I[0].bone,me=ce.position.clone(),pe=[];return X.traverse(z=>{if(z.layers.mask=s.layers.mask,!z.isMesh)return;z.castShadow=!0,z.receiveShadow=!0,z.frustumCulled=!1,z.material=z.material.clone(),n!==void 0&&z.material.name==="Outfit"&&z.material.color.multiply(new Fe(n)),z.material.name==="Skin"?(z.material.roughness=.68,z.material.normalMap&&z.material.normalScale.multiplyScalar(.75)):z.material.name==="Hair"?z.material.roughness=.88:z.material.name==="Techwear jacket"&&(z.material.roughness=.79,z.material.normalMap&&z.material.normalScale.multiplyScalar(.82));let{transparent:G,opacity:N,depthWrite:b}=z.material;pe.push({material:z.material,transparent:G,opacity:N,depthWrite:b})}),s.add(X),{model:X,pairs:I,hip:ce,hipPosition:me,materials:pe,legs:k,arms:re}}function U(H,P){let X=Ld[H]?H:(H.startsWith("woman")?"woman":"man")+(P?"-winter":""),fe=++F;function O(I){fe!==F||!I||(S&&(S.model.visible=!1),w.has(X)||w.set(X,T(I,X)),S=w.get(X),S.model.visible=!0,t.visible=!1,J())}H.endsWith("-original")?(S&&(S.model.visible=!1),S=null,t.visible=!0):lo.has(X)?O(lo.get(X)):(t.visible=!S,Ol(X).then(O))}function J(){for(let{material:H,transparent:P,opacity:X,depthWrite:fe}of S?.materials??[])H.transparent=L||P,H.opacity=L?X*.25:X,H.depthWrite=!L&&fe}function ne(H){H!==L&&(L=H,J())}function ee(H,P,X,fe){H.getWorldQuaternion(i),p.copy(P.position).normalize().applyQuaternion(i),u.copy(fe).sub(X).normalize(),m.setFromUnitVectors(p,u).multiply(i),H.quaternion.copy(H.parent.getWorldQuaternion(i).invert().multiply(m)),H.updateWorldMatrix(!1,!0)}function oe(H,P){let{side:X,sign:fe,upper:O,lower:I,foot:k,footRest:re,sole:ce,thighLength:me,shinLength:pe}=H,z=e[X+"Foot"];if(c.setFromMatrixPosition(O.matrixWorld),z.getWorldPosition(l),z.getWorldQuaternion(v),g.copy(a).multiply(v),P.feetOnGround){if(s.worldToLocal(l),l.x=fe*wi(fe*l.x,.087,.198),l.y+=ce-.1,s.localToWorld(l),_.setFromQuaternion(g),_.y=wi(_.y,-.105,.105)+fe*.075,_.z=wi(_.z,-.12,.12),_.x=wi(_.x,-.54,.66),P.ground){let b=(P.cycle+(fe===1?.5:0))%1,Z=ze.smoothstep(b,.015,.09)*(1-ze.smoothstep(b,.17,ze.lerp(.34,.26,P.run))),B=ze.smoothstep(P.movement,0,.4)*Z+(1-P.movement);p.copy(Dd).applyQuaternion(o).multiplyScalar(.13);let Y=Math.atan2(P.ground(l.x+p.x,l.z+p.z)-P.ground(l.x-p.x,l.z-p.z),.26);_.x=ze.lerp(_.x,-wi(Y,-.4,.4),B*.72),g.setFromEuler(_).premultiply(o);let K=-1/0;for(let Q of[-.055,.145])x.set(0,-ce,Q).applyQuaternion(g).add(l),K=Math.max(K,P.ground(x.x,x.z)+.008-x.y);l.y+=wi(K,-.1,.19)*(K>0?1:Math.max(Z,1-P.movement))}v.setFromEuler(_).premultiply(o)}f.copy(l).sub(c);let G=wi(f.length(),.14,me+pe-.008);f.normalize(),l.copy(c).addScaledVector(f,G),d.copy(Dd).applyQuaternion(o),d.addScaledVector(f,-d.dot(f)),d.lengthSq()<.001&&(d.copy(vx).applyQuaternion(o),d.addScaledVector(f,-d.dot(f))),d.normalize();let N=(me**2-pe**2+G**2)/(2*G);h.copy(c).addScaledVector(f,N).addScaledVector(d,Math.sqrt(Math.max(0,me**2-N**2))),ee(O,I,c,h),ee(I,k,h,l),k.quaternion.copy(k.parent.getWorldQuaternion(i).invert().multiply(v).multiply(re)),k.updateWorldMatrix(!1,!0)}function ae(H,P){if(!S)return;for(let fe=0;fe<4;fe++)for(let O of S.arms){let I=P[O.side];if(!I)continue;let k=O.upper.getWorldPosition(new C).sub(H.localToWorld(new C(...I))),re=O.upperLength+O.lowerLength-.025,ce=k.length();ce>re&&(H.position.add(k.multiplyScalar((ce-re)/ce).applyQuaternion(a)),H.updateMatrixWorld(!0))}let X=H.getWorldQuaternion(new Ye);for(let{side:fe,upper:O,lower:I,hand:k,correction:re,upperLength:ce,lowerLength:me}of S.arms){let pe=P[fe];if(!pe)continue;let z=O.getWorldPosition(c),G=I.getWorldPosition(h),N=H.localToWorld(l.fromArray(pe));f.subVectors(N,z);let b=wi(f.length(),.1,ce+me-.005);f.normalize(),d.subVectors(G,z).addScaledVector(f,-d.dot(f)),d.lengthSq()<.001&&(d.set(fe==="right"?-.8:.8,-.4,-.2).applyQuaternion(o),d.addScaledVector(f,-d.dot(f))),d.normalize(),N.copy(z).addScaledVector(f,b);let Z=(ce**2-me**2+b**2)/(2*b);G.copy(z).addScaledVector(f,Z).addScaledVector(d,Math.sqrt(Math.max(0,ce**2-Z**2))),ee(O,I,z,G),ee(I,k,G,N),k.quaternion.copy(k.parent.getWorldQuaternion(i).invert().multiply(X).multiply(re)),k.updateWorldMatrix(!1,!0)}S.model.updateWorldMatrix(!1,!0)}function ge(H,P){return Object.fromEntries((S?.arms??[]).filter(X=>P[X.side]).map(X=>[X.side,X.hand.getWorldPosition(new C).distanceTo(H.localToWorld(new C(...P[X.side])))]))}function D(H){if(!S)return;let{hip:P,hipPosition:X,pairs:fe,legs:O}=S;s.getWorldQuaternion(o),a.copy(o).invert(),s.worldToLocal(r.setFromMatrixPosition(e.pelvis.matrixWorld)).sub(R),P.parent.getWorldQuaternion(i).invert().multiply(o),P.position.copy(X).addScaledVector(r.applyQuaternion(i),1/S.model.scale.x);for(let{bone:I,source:k,correction:re}of fe)I.parent.getWorldQuaternion(i).invert(),k.getWorldQuaternion(I.quaternion).premultiply(i).multiply(re),I.updateMatrix(),I.updateWorldMatrix(!1,!1);for(let I of O)oe(I,H);S.model.updateWorldMatrix(!1,!0)}function $(){F++;for(let{model:H,materials:P}of w.values()){H.removeFromParent();for(let{material:X}of P)X.dispose()}}function V(H,P){if(!S)return!1;let{foot:X,footRest:fe,sole:O}=S.legs[H==="right"?0:1];return X.getWorldQuaternion(i).multiply(m.copy(fe).invert()),P.set(0,-O,.05).applyQuaternion(i).add(f.setFromMatrixPosition(X.matrixWorld)),!0}return{appearance:U,fade:ne,update:D,dispose:$,solePosition:V,gripTool:ae,gripErrors:ge,active:()=>!!S}}var er=Math.PI*2,Nd=s=>ze.smoothstep(s,3.35,5.25);function Bl(s,e,t){return(s+e*er/ze.lerp(2.28,3.2,Nd(t)))%er}function Fd(s={}){let e=new pt,t=[],n={},i={},r=[];function o(B,Y,K){let Q=new jn;return Q.name=B,Q.position.set(...K),(Y?n[Y]:e).add(Q),n[B]=Q,i[B]=new C(...K),t.push(Q),t.length-1}let a=o("pelvis",null,[0,.92,0]),c=o("spine","pelvis",[0,.18,0]),l=o("chest","spine",[0,.22,0]),h=o("neck","chest",[0,.2,0]),u=o("head","neck",[0,.115,0]),d={pelvis:a,spine:c,chest:l,neck:h,head:u};for(let[B,Y]of[[-1,"right"],[1,"left"]])d[Y+"Thigh"]=o(Y+"Thigh","pelvis",[B*.105,-.01,0]),d[Y+"Shin"]=o(Y+"Shin",Y+"Thigh",[0,-.415,0]),d[Y+"Foot"]=o(Y+"Foot",Y+"Shin",[0,-.405,0]),d[Y+"UpperArm"]=o(Y+"UpperArm","chest",[B*.245,.11,0]),d[Y+"Forearm"]=o(Y+"Forearm",Y+"UpperArm",[0,-.31,0]),d[Y+"Hand"]=o(Y+"Hand",Y+"Forearm",[0,-.3,0]);for(let B of["right","left"])n[B+"UpperArm"].rotation.z=B==="right"?-Math.PI/2:Math.PI/2;let f=Object.fromEntries(t.map((B,Y)=>[B.name,Y])),x=new Et({vertexColors:!0,roughness:.91}),g=s.look||"man",p=!1,m=rl(f,g,p),v=new Gi(m,x);v.name="human-body",v.castShadow=v.receiveShadow=!0,e.add(v),e.updateMatrixWorld(!0);let _=new Wi(t);v.bind(_),v.frustumCulled=!1;let M=s.realistic?Ud(e,n,v,s.outfitTint):null;M?.appearance(g,p);let R=new Map([[g+":false",m]]);function S(B=g,Y=p){if(g===B&&p===Y)return;g=B,p=Y;let K=g+":"+p;R.has(K)||R.set(K,rl(f,g,p)),v.geometry=m=R.get(K),M?.appearance(g,p)}function L(B){x.transparent=B,x.opacity=B?.25:1,M?.fade(B)}function F(B,Y){return M?.solePosition(B,Y)||Y.set(0,-.099,.05).applyMatrix4(n[B+"Foot"].matrixWorld),Y}function w(){M?.dispose();for(let B of R.values())B.dispose();_.dispose(),x.dispose()}let T=t.map(B=>({p:B.position.clone(),q:B.quaternion.clone()})),U=new pt,J={};for(let B of t){let Y=new jn;Y.name=B.name,Y.position.copy(B.position),Y.quaternion.copy(B.quaternion),J[B.name]=Y,(J[B.parent.name]||U).add(Y)}let ne=new Zr(U),ee={};for(let B of Td){let Y=Object.entries(B.rotations).map(([Q,he])=>new un(Q+".quaternion",B.times,he));Y.push(new dn("pelvis.position",B.times,B.positions));let K=ne.clipAction(new ii(B.name,B.duration,Y));K.play(),ee[B.name]=K}let oe=0,ae=0,ge={idle:1,walk:0,run:0},D=null,$=1;ee.walk.paused=ee.run.paused=!0;let V={right:{anchor:new C,planted:!1},left:{anchor:new C,planted:!1}},H=[[-.07,-.099,-.075],[.07,-.099,-.075],[-.07,-.099,.18],[.07,-.099,.18]];function P(){V.right.planted=V.left.planted=!1}function X(B,Y,K=e.rotation.y){P(),D={kind:Y,time:0,duration:Y==="mount"?.46:.38,offset:B.clone().sub(e.position),yawOffset:ze.euclideanModulo(K-e.rotation.y+Math.PI,Math.PI*2)-Math.PI,pose:t.map(Q=>({p:Q.position.clone(),q:Q.quaternion.clone()}))},$=0}function fe(){D=null,$=1,oe=0,ae=0,P()}function O(){if(!s.ground)return;e.updateMatrixWorld(!0);let B=0,Y=new C;for(let K of["right","left"]){let Q=n[K+"Foot"].matrixWorld,he=1/0;for(let _e of H)Y.fromArray(_e).applyMatrix4(Q),he=Math.min(he,Y.y);B=Math.max(B,s.ground(Q.elements[12],Q.elements[14])+.008-he)}n.pelvis.position.y+=ze.clamp(B,0,.22)}let I=new pt;I.name="tool-socket",e.add(I);let k=new C(0,-1,0),re=new C,ce=new Ye,me=0,pe={};function z(B,Y,K){let Q=n[B+"UpperArm"],he=n[B+"Forearm"],_e=n[B+"Hand"],E=Q.getWorldPosition(new C),y=Y.clone(),W=y.clone().sub(E),le=ze.clamp(W.length(),.095,.603);W.normalize(),y.copy(E).addScaledVector(W,le);let se=new C(B==="right"?-.8:.8,-.5,-.25).applyQuaternion(e.getWorldQuaternion(new Ye)),j=se.addScaledVector(W,-se.dot(W)).normalize(),be=(.31*.31-.3*.3+le*le)/(2*le),ve=Math.sqrt(Math.max(0,.31*.31-be*be)),Ce=E.clone().addScaledVector(W,be).addScaledVector(j,ve),Re=new Ye().setFromUnitVectors(k,Ce.clone().sub(E).normalize());Q.quaternion.copy(Q.parent.getWorldQuaternion(new Ye).invert().multiply(Re)),Q.updateWorldMatrix(!1,!0);let xe=new Ye().setFromUnitVectors(k,y.sub(Ce).normalize());he.quaternion.copy(Re.clone().invert().multiply(xe)),he.updateWorldMatrix(!1,!0),_e.quaternion.copy(xe.invert().multiply(K))}function G(B,Y){let K=n[B+"Thigh"],Q=n[B+"Shin"],he=n[B+"Foot"],_e=K.getWorldPosition(new C),E=e.localToWorld(new C(...Y)),y=E.clone().sub(_e),W=ze.clamp(y.length(),.12,.815);y.normalize(),E.copy(_e).addScaledVector(y,W);let le=new C(0,0,1).applyQuaternion(e.getWorldQuaternion(new Ye)),se=le.addScaledVector(y,-le.dot(y)).normalize(),j=(.415*.415-.405*.405+W*W)/(2*W),be=Math.sqrt(Math.max(0,.415*.415-j*j)),ve=_e.clone().addScaledVector(y,j).addScaledVector(se,be),Ce=new Ye().setFromUnitVectors(k,ve.clone().sub(_e).normalize());K.quaternion.copy(K.parent.getWorldQuaternion(new Ye).invert().multiply(Ce)),K.updateWorldMatrix(!1,!0);let Re=new Ye().setFromUnitVectors(k,E.sub(ve).normalize());Q.quaternion.copy(Ce.clone().invert().multiply(Re)),Q.updateWorldMatrix(!1,!0),he.quaternion.copy(Re.invert().multiply(e.getWorldQuaternion(new Ye)))}function N(B,Y,K){if(!s.ground)return;e.updateMatrixWorld(!0);let Q=e.getWorldQuaternion(new Ye),he=new C(0,0,.12).applyQuaternion(Q);for(let _e of["right","left"]){let E=n[_e+"Foot"],y=E.getWorldPosition(new C),W=V[_e],le=(B+(_e==="left"?.5:0))%1,se=ze.smoothstep(le,.015,.11)*(1-ze.smoothstep(le,.17,ze.lerp(.34,.24,K)))*Y;if(se>.02){W.planted||(W.anchor.copy(y),W.planted=!0);let Me=W.anchor.x-y.x,Ue=W.anchor.z-y.z,Ve=se*Math.min(1,.17/(Math.hypot(Me,Ue)||1));y.x+=Me*Ve,y.z+=Ue*Ve}else W.planted=!1;let j=y.y-s.ground(y.x,y.z)-.1,be=Math.max(se*.83,(1-ze.smoothstep(j,0,.16))*(1-Y*.65));if(be<.005)continue;let ve=[n[_e+"Thigh"],n[_e+"Shin"],E],Ce=ve.map(Me=>Me.quaternion.clone());y.y+=ze.clamp(-j,-.13,.2),G(_e,e.worldToLocal(y.clone()).toArray());let Re=ze.clamp(Math.atan2(s.ground(y.x+he.x,y.z+he.z)-s.ground(y.x-he.x,y.z-he.z),.24),-.44,.44),xe=Q.clone().multiply(new Ye().setFromAxisAngle(new C(1,0,0),-Re));E.quaternion.copy(E.parent.getWorldQuaternion(new Ye).invert().multiply(xe)),ve.forEach((Me,Ue)=>Me.quaternion.slerp(Ce[Ue],1-be))}e.updateMatrixWorld(!0)}function b(B){let Y=ze.clamp(B.blend,0,1);O(),e.updateMatrixWorld(!0);let K=Object.fromEntries(["right","left"].map(y=>[y,e.worldToLocal(n[y+"Foot"].getWorldPosition(new C))]));n.pelvis.position.y=ze.lerp(n.pelvis.position.y,B.hip,Y),n.pelvis.rotation.x-=Y*.045;let Q=new Ye().setFromEuler(new Wt(B.lean||.04,0,0));n.spine.quaternion.slerp(Q,Y),n.chest.rotation.x+=Math.sin(me*1.45)*.006*Y,e.updateMatrixWorld(!0);for(let[y,W]of[["right",-1],["left",1]]){let le=new C(W*.112,B.footHeight,B.footForward),se=K[y].lerp(le,Y);G(y,se.toArray()),n[y+"Foot"].quaternion.multiply(new Ye().setFromAxisAngle(new C(0,1,0),W*.055*Y))}e.updateMatrixWorld(!0);let he=ze.smoothstep(Y,.12,.86),_e=e.getWorldQuaternion(new Ye),E=_e.clone().multiply(new Ye().setFromAxisAngle(new C(1,0,0),-1.38));for(let[y,W]of[["right",-1],["left",1]]){let le=n[y+"Hand"].getWorldPosition(new C),se=new C(W*.145,B.handRest!=="lap"?B.handHeight:B.hip-.025,B.handRest==="counter"?.57:B.handRest==="table"?.48:.26);y==="right"&&B.reach&&se.lerp(new C(B.reach.right,.925,B.reach.forward),B.reach.weight),se.applyMatrix4(e.matrixWorld),le.lerp(se,he);let j=n[y+"Hand"].getWorldQuaternion(new Ye).slerp(E,he);z(y,le,j)}}function Z(B,Y,K,Q={}){let he=Q.mode==="bike",_e=B>0?1-Math.exp(-B*10):1;e.rotation.order="YXZ",e.rotation.x=he&&Q.bikePitch||0,e.rotation.z=he&&Q.bikeLean||0,me+=B,oe=ze.lerp(oe,he||Q.mode==="sit"?0:Math.abs(Y),_e);let E=ze.smoothstep(oe,.035,1.25),y=Nd(oe);ge={idle:1-E,walk:E*(1-y),run:E*y},ae=!he&&Number.isFinite(K)?K:Bl(ae,oe*B,oe);let W=ze.euclideanModulo(ae/er,1);for(let se of["idle","walk","run"])ee[se].setEffectiveWeight(ge[se]);ee.walk.time=W*ee.walk.getClip().duration,ee.run.time=W*ee.run.getClip().duration,ne.update(B);for(let se of t)se.position.copy(J[se.name].position),se.quaternion.copy(J[se.name].quaternion).normalize();if(ge.idle>0){let se=ge.idle*.93;for(let j of t){let be=new Ye;j.name.endsWith("UpperArm")&&be.setFromAxisAngle(new C(0,0,1),j.name.startsWith("right")?-.075:.075),j.quaternion.slerp(be,se)}n.pelvis.position.y=ze.lerp(n.pelvis.position.y,.925,se),n.chest.rotation.x+=Math.sin(me*1.8)*.008*ge.idle}if(n.pelvis.position.x+=Math.sin(er*W)*.02*E,s.ground&&Q.mode!=="sit"&&!he&&Q.grounded!==!1){let j=Math.sin(e.rotation.y)*.28,be=Math.cos(e.rotation.y)*.28,ve=Math.atan2(s.ground(e.position.x+j,e.position.z+be)-s.ground(e.position.x-j,e.position.z-be),2*.28);n.spine.rotation.x+=ze.clamp(ve,-.4,.42)*E*.32,n.head.rotation.x-=ze.clamp(ve,-.4,.42)*E*.18}if(n.head.rotation.x-=n.chest.rotation.x*.26*E,Q.mode==="walk"&&!Q.grips&&!Q.greeting){let se=g.startsWith("woman")?.034:.064;n.leftUpperArm.rotation.z+=se*ge.idle,n.rightUpperArm.rotation.z-=se*ge.idle;for(let j of["right","left"])n[j+"Forearm"].rotation.x-=.11*ge.idle}n.spine.rotation.x+=(Q.mode==="hunt"?-.04:0)+(Q.bodyLean||0),n.spine.rotation.z+=Q.bodyRoll||0,n.head.rotation.x+=(Q.aimPitch||0)*.55,n.head.rotation.y+=Q.headYaw||0,he&&(n.pelvis.position.set(0,1.13,-.14),n.pelvis.rotation.set(.25,0,0),n.spine.rotation.set(.72,0,0),n.chest.rotation.set(0,0,0),n.neck.rotation.set(0,0,0),n.head.rotation.set(-.75,0,0)),e.updateMatrixWorld(!0);let le=!he&&Q.mode!=="sit"&&Q.grounded!==!1&&!D;if(he){for(let[se,j]of[["right",-1],["left",1]])G(se,[j*.15,.515-j*.17*Math.sin(Q.pedalPhase||0),-.04+j*.17*Math.cos(Q.pedalPhase||0)]);e.updateMatrixWorld(!0)}else if(Q.mode==="sit"&&Q.seat)b(Q.seat);else if(Q.mode==="sit"){n.pelvis.position.set(0,.63,0),n.spine.rotation.set(0,0,0),e.updateMatrixWorld(!0);for(let[se,j]of[["right",-1],["left",1]])G(se,[j*.105,.1,.48])}else le&&!M?.active()&&(E<.1&&O(),N(W,E,y));if((he||Q.mode==="sit"||Q.grounded===!1)&&P(),Q.greeting&&(n.rightUpperArm.rotation.set(-2.45,0,-.15),n.rightForearm.rotation.set(-.42,0,0),n.rightHand.rotation.z=Math.sin(me*11)*.35),Q.grips&&!he){let se=Math.sin(er*W)*E,j=Math.cos(er*W*2)*E;I.position.fromArray(Q.toolPosition).add(new C(se*.025,j*.026+Math.sin(me*2.15)*.006,j*.021)),I.rotation.set(Q.toolRotation[0]+j*.065,Q.toolRotation[1]+se*.055,Q.toolRotation[2]+se*.04),I.updateMatrixWorld(!0);let be=e.getWorldQuaternion(new Ye).invert();for(let ve=0;ve<4;ve++)for(let Ce of["right","left"])if(Q.grips[Ce]){let Re=n[Ce+"UpperArm"].getWorldPosition(new C),xe=I.localToWorld(new C(...Q.grips[Ce])),Me=Re.sub(xe),Ue=Me.length();Ue>.592&&(I.position.add(Me.multiplyScalar((Ue-.592)/Ue).applyQuaternion(be)),I.updateMatrixWorld(!0))}}if(Q.grips){let se=(he?e:I).getWorldQuaternion(new Ye);for(let j of["right","left"])Q.grips[j]&&z(j,(he?e:I).localToWorld(new C(...Q.grips[j])),se)}if(D){let se=D;se.time+=B,$=ze.smoothstep(se.time/se.duration,0,1);for(let be=0;be<t.length;be++){let ve=t[be].quaternion.clone();t[be].position.lerpVectors(se.pose[be].p,t[be].position,$),t[be].quaternion.copy(se.pose[be].q).slerp(ve,$)}let j=Math.sin(Math.PI*$);n.rightThigh.rotation.x-=j*.3,n.rightThigh.rotation.z-=j*.22,e.position.addScaledVector(se.offset,1-$),e.position.y+=j*.05,e.rotation.y+=se.yawOffset*(1-$),se.time>=se.duration&&(D=null,$=1)}if(e.updateMatrixWorld(!0),pe={},Q.grips)for(let se of["right","left"])Q.grips[se]&&(pe[se]=n[se+"Hand"].getWorldPosition(new C).distanceTo((he?e:I).localToWorld(new C(...Q.grips[se]))));v.updateMatrixWorld(!0),M?.update({feetOnGround:le,ground:s.ground,cycle:W,movement:E,run:y}),Q.grips&&!he&&M?.active()&&(M.gripTool(I,Q.grips),pe=M.gripErrors(I,Q.grips))}return{root:e,mesh:v,material:x,skeleton:_,bones:n,tools:I,update:Z,transition:X,resetTransition:fe,setAppearance:S,setFade:L,dispose:w,solePosition:F,look:()=>g,state:()=>({look:g,winter:p,realistic:M?.active()??!1,facing:e.rotation.y,gripErrors:{...pe},toolWorld:I.getWorldPosition(new C).toArray(),height:1.8,vertices:m.attributes.position.count,triangles:m.index.count/3,locomotion:{...ge,speed:oe},transition:D?.kind||null,transitionAlpha:$,animationSource:"Three.js Soldier / Mixamo \xB7 retargeted clips",bones:t.length,skinnedMeshes:1,armTargets:["rightHand","leftHand"],hands:{right:n.rightHand.getWorldPosition(new C).toArray(),left:n.leftHand.getWorldPosition(new C).toArray()}})}}var gt=s=>document.getElementById(s),Ei=gt("scene"),ho=matchMedia("(pointer:coarse)").matches,zl={cariatides:{label:"Cari\xE1tides",at:[-220.5,-152.8],toward:[-215.5,-158.8]},pasaje:{label:"Pasaje D\xEDaz",at:[-173.5,-111.5],toward:[-176,-123.5]},baronesa:{label:"Casa de la Baronesa",at:[-90,-52],toward:[-94,-46.8]},ayuntamiento:{label:"Ayuntamiento",at:[-305,-208],toward:[-307.25,-221.54]},escalinata:{label:"Escalinata del Ayuntamiento",at:[-304.1,-218.99],toward:[-306.96,-221.88]},porticos:{label:"Soportal del Ayuntamiento",at:[-308.1,-223],toward:[-303.21,-228]},cavas:{label:"Cruce de Cavas",at:[-148,-90],toward:[-104,-59]},sol:{label:"Cruce del Sol",at:[-112.5,-65.25],toward:[-86,-48]},glorieta:{label:"Glorieta",at:[-269,-203],toward:[-295,-201]},grande:{label:"Calle Grande",at:[-102,-59],toward:[-31,-12]},plaza:{label:"Plaza",at:[-17,5],toward:[29,-2]},santiago:{label:"Santiago",at:[8,2],toward:[30,-2]},abastos:{label:"Abastos",at:[-30,18],toward:[-39,27]}},Mx=["Calle Grande","Calle Coliceo","Calle Mayor","Calle Santiago","Calle Angel Olivan","Calle Toriles","Calle Casa Santa"];function bx(s){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),n=t.createRadialGradient(32,32,1,32,32,31);n.addColorStop(0,"rgba(24,22,18,.43)"),n.addColorStop(.52,"rgba(24,22,18,.19)"),n.addColorStop(1,"rgba(24,22,18,0)"),t.fillStyle=n,t.fillRect(0,0,64,64);let i=new On(e),r=new Je(new wn(1,1.15),new tn({map:i,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return r.rotation.order="XYZ",r.rotation.x=-Math.PI/2,s.add(r),r}async function Sx(){async function s(P,X){let fe=await fetch("./data/"+P+".json?v=paseo-2");if(!fe.ok)throw new Error(X);return fe.json()}let e=gt("visitor");try{e.value=localStorage.getItem("calahorra.visitor")==="woman"?"woman":"man"}catch{}Ol(e.value);let[t,n]=await Promise.all([s("calahorra","No se pudo cargar el plano."),s("elevation","No se pudieron cargar las cotas del IGN.")]),i=new d0({canvas:Ei,antialias:!ho,powerPreference:"high-performance"});i.shadowMap.enabled=!ho,i.shadowMap.autoUpdate=!1,i.shadowMap.type=Kr,i.toneMapping=ba,i.toneMappingExposure=1.13;let r=new wr;r.background=new Fe("#adc9dd"),r.fog=new Tr("#b9cdd7",86,176),r.add(new Gr("#e4edf7","#9c8565",1.85));let o=new es("#fff0d9",2.45);o.position.set(-49,68,-31),o.castShadow=!0,Object.assign(o.shadow.camera,{left:-67,right:67,top:61,bottom:-61,near:1,far:170}),o.shadow.mapSize.set(2048,2048),o.shadow.normalBias=.05,o.shadow.bias=-2e-4,r.add(o);let a=bd(r,t,n);r.add(o.target);let c=new Rt(57,1,.12,230),l=Fd({ground:a.grade,look:e.value,realistic:!0});r.add(l.root),e.onchange=()=>{l.setAppearance(e.value);try{localStorage.setItem("calahorra.visitor",e.value)}catch{}};let h=bx(r),u=new C,d=new C,f=new C,x=new Set,g=new Se,p=0,m=.25,v=5.1,_=0,M=!1,R=null,S=null,L=0,F=!0,w=null;function T(){let P=Ei.clientWidth,X=Ei.clientHeight;i.setPixelRatio(Math.min(devicePixelRatio,ho?1.15:1.55,Math.sqrt((ho?7e5:23e5)/(P*X)))),i.setSize(P,X,!1),c.aspect=P/X,c.updateProjectionMatrix()}function U(P){u.set(P.at[0],a.grade(...P.at),P.at[1]),p=Math.atan2(P.toward[0]-u.x,P.toward[1]-u.z),l.root.rotation.y=p,l.resetTransition(),_=0,l.root.position.copy(u),m=.25,F=!0}U(zl[new URLSearchParams(location.search).get("vista")==="soportal"?"porticos":"ayuntamiento"]),T(),addEventListener("resize",T);function J(P,X){return P<-326||P>78||X<-254||X>82||!a.walkable(P,X)?!1:[[0,0],[.26,0],[-.26,0],[0,.26],[0,-.26]].every(([fe,O])=>!a.blocks(P+fe,X+O))}let ne={centre:[-134,-98],scale:1.55};function ee(P,X,fe,O){return[P.width/2+(X-O.centre[0])*O.scale,P.height/2+(fe-O.centre[1])*O.scale]}function oe(P,X,fe){let O=P.getContext("2d");O.fillStyle="#e7e0d1",O.fillRect(0,0,P.width,P.height);let I=ce=>{ce.forEach(([me,pe],z)=>{let[G,N]=ee(P,me,pe,X);z?O.lineTo(G,N):O.moveTo(G,N)})};O.beginPath(),I(a.plaza),O.fillStyle="#f9edcf",O.fill(),O.lineCap=O.lineJoin="round";for(let ce of a.roads)O.beginPath(),I(ce.points),O.strokeStyle="#fcf8ee",O.lineWidth=ce.width*X.scale,O.stroke();if(O.beginPath(),I(a.island),O.fillStyle="#a5af85",O.fill(),fe)for(let ce of a.routeRoads)O.beginPath(),I(ce.points),O.strokeStyle="#ad7452",O.lineWidth=2.8,O.stroke();for(let ce of t.buildings)for(let me of ce.polygons){O.beginPath();for(let pe of me)I(pe),O.closePath();O.fillStyle=ce===w?"#ae6242":ce.ref==="5840028WM8854S"||ce.ref==="5539343WM8853N"?"#9e7d5d":"#bcb09d",O.fill("evenodd"),O.strokeStyle="#948671",O.lineWidth=.6,O.stroke()}if(fe){O.font="600 12px system-ui",O.fillStyle="#3d3b31",O.strokeStyle="#faf3e6",O.lineWidth=3;for(let ce of a.roads.filter(me=>Mx.includes(me.name))){let me=[...ce.points].sort((N,b)=>Math.hypot(...N)-Math.hypot(...b)),pe=me.find(N=>Math.hypot(...N)>35&&Math.hypot(...N)<79)||me[0],[z,G]=ee(P,...pe,X);O.strokeText(ce.name,z+3,G-3),O.fillText(ce.name,z+3,G-3)}for(let[ce,me,pe]of[["Ayuntamiento",-320,-230],["Glorieta de Quintiliano",-307,-186],["Calle M\xE1rtires",-234,-153],["Calle Grande",-105,-44],["El Raso",0,1]]){let[z,G]=ee(P,me,pe,X);O.strokeText(ce,z,G),O.fillText(ce,z,G)}O.fillText("N \u2191",P.width-39,23)}let[k,re]=ee(P,u.x,u.z,X);O.save(),O.translate(k,re),O.rotate(Math.PI-p),O.fillStyle="#264b40",O.strokeStyle="white",O.lineWidth=1.7,O.beginPath(),O.moveTo(0,-9),O.lineTo(6,7),O.lineTo(0,4),O.lineTo(-6,7),O.closePath(),O.fill(),O.stroke(),O.restore()}let ae=gt("map");function ge(){if(gt("mapDialog").open){gt("mapDialog").close();return}gt("mapDialog").showModal(),oe(ae,ne,!0)}ae.addEventListener("click",P=>{let X=ae.getBoundingClientRect(),fe=(P.clientX-X.left)/X.width*ae.width,O=(P.clientY-X.top)/X.height*ae.height;w=t.buildings.find(I=>I.polygons.some(([k,...re])=>{let ce=(fe-ae.width/2)/ne.scale+ne.centre[0],me=(O-ae.height/2)/ne.scale+ne.centre[1];return Gn(ce,me,k)&&!re.some(pe=>Gn(ce,me,pe))})),gt("selection").textContent=w?w.ref.startsWith("osm:")?"Huella OpenStreetMap \xB7 "+w.ref.slice(4):"Referencia catastral \xB7 "+w.ref+(w.floorSource?" \xB7 "+w.floors+" plantas seg\xFAn Catastro":""):"Pulsa sobre una huella para ver su referencia catastral.",oe(ae,ne,!0)});for(let P of Object.values(zl)){let X=document.createElement("button");X.textContent=P.label,X.onclick=()=>{gt("mapDialog").close(),U(P)},gt("visits").append(X)}for(let P of document.querySelectorAll("[data-view]"))P.onclick=()=>{gt("photosDialog").close(),U(zl[P.dataset.view])};gt("mapButton").onclick=gt("miniButton").onclick=ge,gt("photosButton").onclick=()=>gt("photosDialog").showModal(),gt("start").disabled=!1,gt("start").textContent="Empezar el paseo \u2192",gt("start").onclick=()=>{M=!0,gt("welcome").close()},addEventListener("keydown",P=>{if(P.code==="KeyM"&&!P.repeat&&!gt("photosDialog").open){P.preventDefault(),ge();return}["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(P.code)&&P.preventDefault(),x.add(P.code)}),addEventListener("keyup",P=>x.delete(P.code)),addEventListener("blur",()=>{x.clear(),g.set(0,0)}),Ei.addEventListener("pointerdown",P=>{R={id:P.pointerId,x:P.clientX,y:P.clientY},Ei.setPointerCapture(P.pointerId)}),Ei.addEventListener("pointermove",P=>{R?.id===P.pointerId&&(p-=(P.clientX-R.x)*.0046,m=ze.clamp(m+(P.clientY-R.y)*.0035,.02,.71),R.x=P.clientX,R.y=P.clientY)}),Ei.addEventListener("lostpointercapture",()=>{R=null}),Ei.addEventListener("wheel",P=>{v=ze.clamp(v+P.deltaY*.004,2.7,8.7)},{passive:!0});let D=gt("joystick"),$=P=>{let X=D.getBoundingClientRect();g.set((P.clientX-X.left-X.width/2)/33,(P.clientY-X.top-X.height/2)/33).clampLength(0,1),D.firstElementChild.style.transform="translate("+g.x*33+"px,"+g.y*33+"px)"};D.onpointerdown=P=>{S=P.pointerId,D.setPointerCapture(S),$(P)},D.onpointermove=P=>{S===P.pointerId&&$(P)},D.onlostpointercapture=()=>{S=null,g.set(0,0),D.firstElementChild.style.transform=""};let V=new Se(1/0,1/0),H=performance.now();i.setAnimationLoop(P=>{let X=ze.clamp((P-H)/1e3,0,.045);if(H=P,document.hidden)return;let fe=0;if(M&&!gt("mapDialog").open&&!gt("photosDialog").open){let pe=Number(x.has("KeyW")||x.has("ArrowUp"))-Number(x.has("KeyS")||x.has("ArrowDown"))-g.y,z=Number(x.has("KeyD")||x.has("ArrowRight"))-Number(x.has("KeyA")||x.has("ArrowLeft"))+g.x,G=Math.hypot(pe,z);if(G>.06){let N=(x.has("ShiftLeft")||x.has("ShiftRight")?5.55:2.35)*X/Math.max(1,G),b=(Math.sin(p)*pe-Math.cos(p)*z)*N,Z=(Math.cos(p)*pe+Math.sin(p)*z)*N,B=u.x,Y=u.z;J(B+b,Y)&&(u.x+=b),J(u.x,Y+Z)&&(u.z+=Z);let K=Math.hypot(u.x-B,u.z-Y);if(fe=K/Math.max(X,.001),K>.001){let Q=Math.atan2(u.x-B,u.z-Y),he=Q-l.root.rotation.y;l.root.rotation.y+=Math.atan2(Math.sin(he),Math.cos(he))*(1-Math.exp(-14*X)),_=Bl(_,K,fe)}}}u.y=a.grade(u.x,u.z),l.root.position.copy(u),l.update(X,fe,_,{mode:"walk",grounded:!0}),h.position.set(u.x,u.y+.041,u.z),h.rotation.z=-l.root.rotation.y;let O=(a.grade(u.x+.14,u.z)-a.grade(u.x-.14,u.z))/.28,I=(a.grade(u.x,u.z+.14)-a.grade(u.x,u.z-.14))/.28;h.rotation.x=-Math.PI/2+Math.atan(I),h.rotation.y=Math.atan(O),d.set(u.x,u.y+1.62,u.z);let k=v;for(let pe=.55;pe<=v;pe+=.3)if(a.blocks(u.x-Math.sin(p)*pe,u.z-Math.cos(p)*pe)){k=Math.max(.4,pe-.35);break}let re=u.x-Math.sin(p)*k,ce=u.z-Math.cos(p)*k;f.set(re,Math.max(u.y+1.61+m*k,a.grade(re,ce)+1.08),ce),F||a.blocks(c.position.x,c.position.z)||Math.hypot(c.position.x-u.x,c.position.z-u.z)>k+.65?(c.position.copy(f),F=!1):(c.position.lerp(f,1-Math.exp(-14*X)),a.blocks(c.position.x,c.position.z)&&c.position.copy(f));let me=4.5;d.x+=Math.sin(p)*me,d.z+=Math.cos(p)*me,d.y+=Math.min(.9,Math.max(-.9,a.grade(d.x,d.z)-u.y))+m*.82,c.lookAt(d),P-L>180&&(L=P,gt("place").textContent=a.streetAt(u.x,u.z)+" \xB7 "+Math.round(u.y+a.metresAboveSeaLevel)+" m",oe(gt("mini"),{centre:[u.x,u.z],scale:2.55},!1)),!ho&&Math.hypot(V.x-u.x,V.y-u.z)>25&&(V.set(u.x,u.z),o.target.position.copy(u),o.position.set(u.x-49,u.y+68,u.z-31),i.shadowMap.needsUpdate=!0),a.animate(P/1e3,u),i.render(r,c)})}Sx().catch(s=>{gt("loadError").textContent=s.message,gt("start").textContent="Paseo no disponible"});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
