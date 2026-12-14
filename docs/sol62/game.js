var Ah=0,lc=1,Rh=2;var Zr=1,Ch=2,Nn=3,vn=0,Xt=1,Jt=2,Fn=0,Li=1,hc=2,uc=3,dc=4,Ih=5,di=100,Ph=101,Lh=102,Dh=103,Uh=104,Nh=200,Fh=201,Oh=202,Bh=203,ko=204,Vo=205,zh=206,kh=207,Vh=208,Hh=209,Gh=210,Wh=211,Xh=212,qh=213,Yh=214,fa=0,pa=1,ma=2,Di=3,xa=4,ga=5,_a=6,ya=7,fc=0,Zh=1,Kh=2,ni=0,Jh=1,$h=2,Qh=3,va=4,jh=5,eu=6,tu=7,Q0="attached",nu="detached",pc=300,$i=301,Qi=302,Ma=303,ba=304,Kr=306,Cn=1e3,an=1001,ws=1002,Dt=1003,Sa=1004;var ji=1005;var Ut=1006,Hs=1007;var bn=1008;var Sn=1009,mc=1010,xc=1011,Gs=1012,Ta=1013,gi=1014,dn=1015,es=1016,wa=1017,Ea=1018,Ws=1020,gc=35902,_c=35899,yc=1021,vc=1022,sn=1023,Es=1026,Xs=1027,Aa=1028,Ra=1029,Ca=1030,Ia=1031;var Pa=1033,Jr=33776,$r=33777,Qr=33778,jr=33779,La=35840,Da=35841,Ua=35842,Na=35843,Fa=36196,Oa=37492,Ba=37496,za=37808,ka=37809,Va=37810,Ha=37811,Ga=37812,Wa=37813,Xa=37814,qa=37815,Ya=37816,Za=37817,Ka=37818,Ja=37819,$a=37820,Qa=37821,ja=36492,e0=36494,t0=36495,n0=36283,i0=36284,s0=36285,r0=36286,iu=2200,su=2201,ru=2202,Ui=2300,Ni=2301,zo=2302,Ii=2400,Pi=2401,fr=2402,o0=2500,ou=2501,Mc=0,eo=1,qs=2,au=3200,cu=3201;var bc=0,lu=1,ii="",gt="srgb",Nt="srgb-linear",pr="linear",lt="srgb";var Ci=7680;var j0=519,hu=512,uu=513,du=514,Sc=515,fu=516,pu=517,mu=518,xu=519,Ho=35044,Tc=35048;var wc="300 es",yn=2e3,mr=2001;function Ec(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function As(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function gu(){let s=As("canvas");return s.style.display="block",s}var Vl={},Rs=null;function xr(...s){let e="THREE."+s.shift();Rs?Rs("log",e,...s):console.log(e,...s)}function ke(...s){let e="THREE."+s.shift();Rs?Rs("warn",e,...s):console.warn(e,...s)}function et(...s){let e="THREE."+s.shift();Rs?Rs("error",e,...s):console.error(e,...s)}function Cs(...s){let e=s.join(" ");e in Vl||(Vl[e]=!0,ke(...s))}function _u(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var In=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hl=1234567,lr=Math.PI/180,Fi=180/Math.PI;function cn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ft[s&255]+Ft[s>>8&255]+Ft[s>>16&255]+Ft[s>>24&255]+"-"+Ft[e&255]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[t&63|128]+Ft[t>>8&255]+"-"+Ft[t>>16&255]+Ft[t>>24&255]+Ft[n&255]+Ft[n>>8&255]+Ft[n>>16&255]+Ft[n>>24&255]).toLowerCase()}function Qe(s,e,t){return Math.max(e,Math.min(t,s))}function Ac(s,e){return(s%e+e)%e}function Ld(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Dd(s,e,t){return s!==e?(t-s)/(e-s):0}function hr(s,e,t){return(1-t)*s+t*e}function Ud(s,e,t,n){return hr(s,e,1-Math.exp(-t*n))}function Nd(s,e=1){return e-Math.abs(Ac(s,e*2)-e)}function Fd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Od(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Bd(s,e){return s+Math.floor(Math.random()*(e-s+1))}function zd(s,e){return s+Math.random()*(e-s)}function kd(s){return s*(.5-Math.random())}function Vd(s){s!==void 0&&(Hl=s);let e=Hl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Hd(s){return s*lr}function Gd(s){return s*Fi}function Wd(s){return(s&s-1)===0&&s!==0}function Xd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function qd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Yd(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),x=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*u,c*d,a*l);break;case"YZY":s.set(c*d,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*d,a*h,a*l);break;case"XZX":s.set(a*h,c*x,c*f,a*l);break;case"YXY":s.set(c*f,a*h,c*x,a*l);break;case"ZYZ":s.set(c*x,c*f,a*h,a*l);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function _n(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ct(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Ge={DEG2RAD:lr,RAD2DEG:Fi,generateUUID:cn,clamp:Qe,euclideanModulo:Ac,mapLinear:Ld,inverseLerp:Dd,lerp:hr,damp:Ud,pingpong:Nd,smoothstep:Fd,smootherstep:Od,randInt:Bd,randFloat:zd,randFloatSpread:kd,seededRandom:Vd,degToRad:Hd,radToDeg:Gd,isPowerOfTwo:Wd,ceilPowerOfTwo:Xd,floorPowerOfTwo:qd,setQuaternionFromProperEuler:Yd,normalize:ct,denormalize:_n},Me=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ye=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],x=r[o+2],g=r[o+3];if(a<=0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a>=1){e[t+0]=d,e[t+1]=f,e[t+2]=x,e[t+3]=g;return}if(u!==g||c!==d||l!==f||h!==x){let m=c*d+l*f+h*x+u*g;m<0&&(d=-d,f=-f,x=-x,g=-g,m=-m);let p=1-a;if(m<.9995){let M=Math.acos(m),y=Math.sin(M);p=Math.sin(p*M)/y,a=Math.sin(a*M)/y,c=c*p+d*a,l=l*p+f*a,h=h*p+x*a,u=u*p+g*a}else{c=c*p+d*a,l=l*p+f*a,h=h*p+x*a,u=u*p+g*a;let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],x=r[o+3];return e[t]=a*x+h*u+c*f-l*d,e[t+1]=c*x+h*d+l*u-a*f,e[t+2]=l*x+h*f+a*d-c*u,e[t+3]=h*x-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),d=c(n/2),f=c(i/2),x=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u+d*f*x;break;case"YZX":this._x=d*h*u+l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u-d*f*x;break;case"XZY":this._x=d*h*u-l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u+d*f*x;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return b0.copy(this).projectOnVector(e),this.sub(b0)}reflect(e){return this.sub(b0.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},b0=new I,Gl=new Ye,$e=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],x=n[8],g=i[0],m=i[3],p=i[6],M=i[1],y=i[4],v=i[7],R=i[2],b=i[5],P=i[8];return r[0]=o*g+a*M+c*R,r[3]=o*m+a*y+c*b,r[6]=o*p+a*v+c*P,r[1]=l*g+h*M+u*R,r[4]=l*m+h*y+u*b,r[7]=l*p+h*v+u*P,r[2]=d*g+f*M+x*R,r[5]=d*m+f*y+x*b,r[8]=d*p+f*v+x*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,x=t*u+n*d+i*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return e[0]=u*g,e[1]=(i*l-h*n)*g,e[2]=(a*n-i*o)*g,e[3]=d*g,e[4]=(h*t-i*c)*g,e[5]=(i*r-a*t)*g,e[6]=f*g,e[7]=(n*c-l*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(S0.makeScale(e,t)),this}rotate(e){return this.premultiply(S0.makeRotation(-e)),this}translate(e,t){return this.premultiply(S0.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},S0=new $e,Wl=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xl=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zd(){let s={enabled:!0,workingColorSpace:Nt,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===lt&&(i.r=Yn(i.r),i.g=Yn(i.g),i.b=Yn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===lt&&(i.r=Ts(i.r),i.g=Ts(i.g),i.b=Ts(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ii?pr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Cs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Cs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Nt]:{primaries:e,whitePoint:n,transfer:pr,toXYZ:Wl,fromXYZ:Xl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gt},outputColorSpaceConfig:{drawingBufferColorSpace:gt}},[gt]:{primaries:e,whitePoint:n,transfer:lt,toXYZ:Wl,fromXYZ:Xl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gt}}}),s}var st=Zd();function Yn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ts(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var hs,Go=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{hs===void 0&&(hs=As("canvas")),hs.width=e.width,hs.height=e.height;let i=hs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=hs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=As("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Yn(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Yn(t[n]/255)*255):t[n]=Yn(t[n]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Kd=0,Is=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=cn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(T0(i[o].image)):r.push(T0(i[o]))}else r=T0(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function T0(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Go.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var Jd=0,w0=new I,Rt=class s extends In{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=an,i=an,r=Ut,o=bn,a=sn,c=Sn,l=s.DEFAULT_ANISOTROPY,h=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=cn(),this.name="",this.source=new Is(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(w0).x}get height(){return this.source.getSize(w0).y}get depth(){return this.source.getSize(w0).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cn:e.x=e.x-Math.floor(e.x);break;case an:e.x=e.x<0?0:1;break;case ws:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Cn:e.y=e.y-Math.floor(e.y);break;case an:e.y=e.y<0?0:1;break;case ws:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rt.DEFAULT_IMAGE=null;Rt.DEFAULT_MAPPING=pc;Rt.DEFAULT_ANISOTROPY=1;var at=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],x=c[9],g=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(x+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,v=(f+1)/2,R=(p+1)/2,b=(h+d)/4,P=(u+g)/4,F=(x+m)/4;return y>v&&y>R?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=b/n,r=P/n):v>R?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=b/i,r=F/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=P/r,i=F/r),this.set(n,i,r,t),this}let M=Math.sqrt((m-x)*(m-x)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-x)/M,this.y=(u-g)/M,this.z=(d-h)/M,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wo=class extends In{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ut,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Rt(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Ut,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Is(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends Wo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},gr=class extends Rt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xo=class extends Rt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gt=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,mn):mn.fromBufferAttribute(r,o),mn.applyMatrix4(e.matrixWorld),this.expandByPoint(mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),uo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),uo.copy(n.boundingBox)),uo.applyMatrix4(e.matrixWorld),this.union(uo)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mn),mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(er),fo.subVectors(this.max,er),us.subVectors(e.a,er),ds.subVectors(e.b,er),fs.subVectors(e.c,er),ri.subVectors(ds,us),oi.subVectors(fs,ds),wi.subVectors(us,fs);let t=[0,-ri.z,ri.y,0,-oi.z,oi.y,0,-wi.z,wi.y,ri.z,0,-ri.x,oi.z,0,-oi.x,wi.z,0,-wi.x,-ri.y,ri.x,0,-oi.y,oi.x,0,-wi.y,wi.x,0];return!E0(t,us,ds,fs,fo)||(t=[1,0,0,0,1,0,0,0,1],!E0(t,us,ds,fs,fo))?!1:(po.crossVectors(ri,oi),t=[po.x,po.y,po.z],E0(t,us,ds,fs,fo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vn=[new I,new I,new I,new I,new I,new I,new I,new I],mn=new I,uo=new Gt,us=new I,ds=new I,fs=new I,ri=new I,oi=new I,wi=new I,er=new I,fo=new I,po=new I,Ei=new I;function E0(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ei.fromArray(s,r);let a=i.x*Math.abs(Ei.x)+i.y*Math.abs(Ei.y)+i.z*Math.abs(Ei.z),c=e.dot(Ei),l=t.dot(Ei),h=n.dot(Ei);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var $d=new Gt,tr=new I,A0=new I,Bt=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):$d.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;tr.subVectors(e,this.center);let t=tr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(tr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(A0.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(tr.copy(e.center).add(A0)),this.expandByPoint(tr.copy(e.center).sub(A0))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Hn=new I,R0=new I,mo=new I,ai=new I,C0=new I,xo=new I,I0=new I,Oi=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hn.copy(this.origin).addScaledVector(this.direction,t),Hn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){R0.copy(e).add(t).multiplyScalar(.5),mo.copy(t).sub(e).normalize(),ai.copy(this.origin).sub(R0);let r=e.distanceTo(t)*.5,o=-this.direction.dot(mo),a=ai.dot(this.direction),c=-ai.dot(mo),l=ai.lengthSq(),h=Math.abs(1-o*o),u,d,f,x;if(h>0)if(u=o*c-a,d=o*a-c,x=r*h,u>=0)if(d>=-x)if(d<=x){let g=1/h;u*=g,d*=g,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-x?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=x?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(R0).addScaledVector(mo,d),f}intersectSphere(e,t){Hn.subVectors(e.center,this.origin);let n=Hn.dot(this.direction),i=Hn.dot(Hn)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Hn)!==null}intersectTriangle(e,t,n,i,r){C0.subVectors(t,e),xo.subVectors(n,e),I0.crossVectors(C0,xo);let o=this.direction.dot(I0),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ai.subVectors(this.origin,e);let c=a*this.direction.dot(xo.crossVectors(ai,xo));if(c<0)return null;let l=a*this.direction.dot(C0.cross(ai));if(l<0||c+l>o)return null;let h=-a*ai.dot(I0);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class s{constructor(e,t,n,i,r,o,a,c,l,h,u,d,f,x,g,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,u,d,f,x,g,m)}set(e,t,n,i,r,o,a,c,l,h,u,d,f,x,g,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=x,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/ps.setFromMatrixColumn(e,0).length(),r=1/ps.setFromMatrixColumn(e,1).length(),o=1/ps.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,x=a*h,g=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+x*l,t[5]=d-g*l,t[9]=-a*c,t[2]=g-d*l,t[6]=x+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,x=l*h,g=l*u;t[0]=d+g*a,t[4]=x*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-x,t[6]=g+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,x=l*h,g=l*u;t[0]=d-g*a,t[4]=-o*u,t[8]=x+f*a,t[1]=f+x*a,t[5]=o*h,t[9]=g-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,x=a*h,g=a*u;t[0]=c*h,t[4]=x*l-f,t[8]=d*l+g,t[1]=c*u,t[5]=g*l+d,t[9]=f*l-x,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,x=a*c,g=a*l;t[0]=c*h,t[4]=g-d*u,t[8]=x*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+x,t[10]=d-g*u}else if(e.order==="XZY"){let d=o*c,f=o*l,x=a*c,g=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+g,t[5]=o*h,t[9]=f*u-x,t[2]=x*u-f,t[6]=a*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qd,e,jd)}lookAt(e,t,n){let i=this.elements;return jt.subVectors(e,t),jt.lengthSq()===0&&(jt.z=1),jt.normalize(),ci.crossVectors(n,jt),ci.lengthSq()===0&&(Math.abs(n.z)===1?jt.x+=1e-4:jt.z+=1e-4,jt.normalize(),ci.crossVectors(n,jt)),ci.normalize(),go.crossVectors(jt,ci),i[0]=ci.x,i[4]=go.x,i[8]=jt.x,i[1]=ci.y,i[5]=go.y,i[9]=jt.y,i[2]=ci.z,i[6]=go.z,i[10]=jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],x=n[2],g=n[6],m=n[10],p=n[14],M=n[3],y=n[7],v=n[11],R=n[15],b=i[0],P=i[4],F=i[8],w=i[12],S=i[1],D=i[5],Y=i[9],te=i[13],ee=i[2],O=i[6],k=i[10],ie=i[14],X=i[3],re=i[7],de=i[11],ae=i[15];return r[0]=o*b+a*S+c*ee+l*X,r[4]=o*P+a*D+c*O+l*re,r[8]=o*F+a*Y+c*k+l*de,r[12]=o*w+a*te+c*ie+l*ae,r[1]=h*b+u*S+d*ee+f*X,r[5]=h*P+u*D+d*O+f*re,r[9]=h*F+u*Y+d*k+f*de,r[13]=h*w+u*te+d*ie+f*ae,r[2]=x*b+g*S+m*ee+p*X,r[6]=x*P+g*D+m*O+p*re,r[10]=x*F+g*Y+m*k+p*de,r[14]=x*w+g*te+m*ie+p*ae,r[3]=M*b+y*S+v*ee+R*X,r[7]=M*P+y*D+v*O+R*re,r[11]=M*F+y*Y+v*k+R*de,r[15]=M*w+y*te+v*ie+R*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],x=e[3],g=e[7],m=e[11],p=e[15];return x*(+r*c*u-i*l*u-r*a*d+n*l*d+i*a*f-n*c*f)+g*(+t*c*f-t*l*d+r*o*d-i*o*f+i*l*h-r*c*h)+m*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-i*a*h-t*c*u+t*a*d+i*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],x=e[12],g=e[13],m=e[14],p=e[15],M=u*m*l-g*d*l+g*c*f-a*m*f-u*c*p+a*d*p,y=x*d*l-h*m*l-x*c*f+o*m*f+h*c*p-o*d*p,v=h*g*l-x*u*l+x*a*f-o*g*f-h*a*p+o*u*p,R=x*u*c-h*g*c-x*a*d+o*g*d+h*a*m-o*u*m,b=t*M+n*y+i*v+r*R;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/b;return e[0]=M*P,e[1]=(g*d*r-u*m*r-g*i*f+n*m*f+u*i*p-n*d*p)*P,e[2]=(a*m*r-g*c*r+g*i*l-n*m*l-a*i*p+n*c*p)*P,e[3]=(u*c*r-a*d*r-u*i*l+n*d*l+a*i*f-n*c*f)*P,e[4]=y*P,e[5]=(h*m*r-x*d*r+x*i*f-t*m*f-h*i*p+t*d*p)*P,e[6]=(x*c*r-o*m*r-x*i*l+t*m*l+o*i*p-t*c*p)*P,e[7]=(o*d*r-h*c*r+h*i*l-t*d*l-o*i*f+t*c*f)*P,e[8]=v*P,e[9]=(x*u*r-h*g*r-x*n*f+t*g*f+h*n*p-t*u*p)*P,e[10]=(o*g*r-x*a*r+x*n*l-t*g*l-o*n*p+t*a*p)*P,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*P,e[12]=R*P,e[13]=(h*g*i-x*u*i+x*n*d-t*g*d-h*n*m+t*u*m)*P,e[14]=(x*a*i-o*g*i-x*n*c+t*g*c+o*n*m-t*a*m)*P,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*d+t*a*d)*P,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,x=r*u,g=o*h,m=o*u,p=a*u,M=c*l,y=c*h,v=c*u,R=n.x,b=n.y,P=n.z;return i[0]=(1-(g+p))*R,i[1]=(f+v)*R,i[2]=(x-y)*R,i[3]=0,i[4]=(f-v)*b,i[5]=(1-(d+p))*b,i[6]=(m+M)*b,i[7]=0,i[8]=(x+y)*P,i[9]=(m-M)*P,i[10]=(1-(d+g))*P,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=ps.set(i[0],i[1],i[2]).length(),o=ps.set(i[4],i[5],i[6]).length(),a=ps.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],xn.copy(this);let l=1/r,h=1/o,u=1/a;return xn.elements[0]*=l,xn.elements[1]*=l,xn.elements[2]*=l,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=u,xn.elements[9]*=u,xn.elements[10]*=u,t.setFromRotationMatrix(xn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=yn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),x,g;if(c)x=r/(o-r),g=o*r/(o-r);else if(a===yn)x=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===mr)x=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=yn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),x,g;if(c)x=1/(o-r),g=o/(o-r);else if(a===yn)x=-2/(o-r),g=-(o+r)/(o-r);else if(a===mr)x=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ps=new I,xn=new Je,Qd=new I(0,0,0),jd=new I(1,1,1),ci=new I,go=new I,jt=new I,ql=new Je,Yl=new Ye,Wt=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ql.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ql,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yl.setFromEuler(this),this.setFromQuaternion(Yl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wt.DEFAULT_ORDER="XYZ";var _r=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ef=0,Zl=new I,ms=new Ye,Gn=new Je,_o=new I,nr=new I,tf=new I,nf=new Ye,Kl=new I(1,0,0),Jl=new I(0,1,0),$l=new I(0,0,1),Ql={type:"added"},sf={type:"removed"},xs={type:"childadded",child:null},P0={type:"childremoved",child:null},_t=class s extends In{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=cn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new I,t=new Wt,n=new Ye,i=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Je},normalMatrix:{value:new $e}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.multiply(ms),this}rotateOnWorldAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.premultiply(ms),this}rotateX(e){return this.rotateOnAxis(Kl,e)}rotateY(e){return this.rotateOnAxis(Jl,e)}rotateZ(e){return this.rotateOnAxis($l,e)}translateOnAxis(e,t){return Zl.copy(e).applyQuaternion(this.quaternion),this.position.add(Zl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kl,e)}translateY(e){return this.translateOnAxis(Jl,e)}translateZ(e){return this.translateOnAxis($l,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_o.copy(e):_o.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(nr,_o,this.up):Gn.lookAt(_o,nr,this.up),this.quaternion.setFromRotationMatrix(Gn),i&&(Gn.extractRotation(i.matrixWorld),ms.setFromRotationMatrix(Gn),this.quaternion.premultiply(ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ql),xs.child=e,this.dispatchEvent(xs),xs.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sf),P0.child=e,this.dispatchEvent(P0),P0.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ql),xs.child=e,this.dispatchEvent(xs),xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,e,tf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,nf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};_t.DEFAULT_UP=new I(0,1,0);_t.DEFAULT_MATRIX_AUTO_UPDATE=!0;_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gn=new I,Wn=new I,L0=new I,Xn=new I,gs=new I,_s=new I,jl=new I,D0=new I,U0=new I,N0=new I,F0=new at,O0=new at,B0=new at,ui=class s{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),gn.subVectors(e,t),i.cross(gn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){gn.subVectors(i,t),Wn.subVectors(n,t),L0.subVectors(e,t);let o=gn.dot(gn),a=gn.dot(Wn),c=gn.dot(L0),l=Wn.dot(Wn),h=Wn.dot(L0),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,x=(o*h-a*c)*d;return r.set(1-f-x,x,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Xn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Xn.x),c.addScaledVector(o,Xn.y),c.addScaledVector(a,Xn.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return F0.setScalar(0),O0.setScalar(0),B0.setScalar(0),F0.fromBufferAttribute(e,t),O0.fromBufferAttribute(e,n),B0.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(F0,r.x),o.addScaledVector(O0,r.y),o.addScaledVector(B0,r.z),o}static isFrontFacing(e,t,n,i){return gn.subVectors(n,t),Wn.subVectors(e,t),gn.cross(Wn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),gn.cross(Wn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;gs.subVectors(i,n),_s.subVectors(r,n),D0.subVectors(e,n);let c=gs.dot(D0),l=_s.dot(D0);if(c<=0&&l<=0)return t.copy(n);U0.subVectors(e,i);let h=gs.dot(U0),u=_s.dot(U0);if(h>=0&&u<=h)return t.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(gs,o);N0.subVectors(e,r);let f=gs.dot(N0),x=_s.dot(N0);if(x>=0&&f<=x)return t.copy(r);let g=f*l-c*x;if(g<=0&&l>=0&&x<=0)return a=l/(l-x),t.copy(n).addScaledVector(_s,a);let m=h*x-f*u;if(m<=0&&u-h>=0&&f-x>=0)return jl.subVectors(r,i),a=(u-h)/(u-h+(f-x)),t.copy(i).addScaledVector(jl,a);let p=1/(m+g+d);return o=g*p,a=d*p,t.copy(n).addScaledVector(gs,o).addScaledVector(_s,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},yo={h:0,s:0,l:0};function z0(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=st.workingColorSpace){if(e=Ac(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=z0(o,r,e+1/3),this.g=z0(o,r,e),this.b=z0(o,r,e-1/3)}return st.colorSpaceToWorking(this,i),this}setStyle(e,t=gt){function n(r){r!==void 0&&parseFloat(r)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){let n=yu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yn(e.r),this.g=Yn(e.g),this.b=Yn(e.b),this}copyLinearToSRGB(e){return this.r=Ts(e.r),this.g=Ts(e.g),this.b=Ts(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return st.workingToColorSpace(Ot.copy(this),e),Math.round(Qe(Ot.r*255,0,255))*65536+Math.round(Qe(Ot.g*255,0,255))*256+Math.round(Qe(Ot.b*255,0,255))}getHexString(e=gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Ot.copy(this),t);let n=Ot.r,i=Ot.g,r=Ot.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=gt){st.workingToColorSpace(Ot.copy(this),e);let t=Ot.r,n=Ot.g,i=Ot.b;return e!==gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(li),this.setHSL(li.h+e,li.s+t,li.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(li),e.getHSL(yo);let n=hr(li.h,yo.h,t),i=hr(li.s,yo.s,t),r=hr(li.l,yo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ot=new Fe;Fe.NAMES=yu;var rf=0,Zt=class extends In{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=cn(),this.name="",this.type="Material",this.blending=Li,this.side=vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ko,this.blendDst=Vo,this.blendEquation=di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Di,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=j0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ci,this.stencilZFail=Ci,this.stencilZPass=Ci,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Li&&(n.blending=this.blending),this.side!==vn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ko&&(n.blendSrc=this.blendSrc),this.blendDst!==Vo&&(n.blendDst=this.blendDst),this.blendEquation!==di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Di&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==j0&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ci&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ci&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ci&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},tn=class extends Zt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wt,this.combine=fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Et=new I,vo=new Me,of=0,St=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:of++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ho,this.updateRanges=[],this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)vo.fromBufferAttribute(this,t),vo.applyMatrix3(e),this.setXY(t,vo.x,vo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=_n(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=_n(t,this.array)),t}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=_n(t,this.array)),t}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=_n(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=_n(t,this.array)),t}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array),r=ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ho&&(e.usage=this.usage),e}};var Bi=class extends St{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var yr=class extends St{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ke=class extends St{constructor(e,t,n){super(new Float32Array(e),t,n)}},af=0,on=new Je,k0=new _t,ys=new I,en=new Gt,ir=new Gt,Lt=new I,ht=class s extends In{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=cn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ec(e)?yr:Bi)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return on.makeRotationFromQuaternion(e),this.applyMatrix4(on),this}rotateX(e){return on.makeRotationX(e),this.applyMatrix4(on),this}rotateY(e){return on.makeRotationY(e),this.applyMatrix4(on),this}rotateZ(e){return on.makeRotationZ(e),this.applyMatrix4(on),this}translate(e,t,n){return on.makeTranslation(e,t,n),this.applyMatrix4(on),this}scale(e,t,n){return on.makeScale(e,t,n),this.applyMatrix4(on),this}lookAt(e){return k0.lookAt(e),k0.updateMatrix(),this.applyMatrix4(k0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ke(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Lt.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Lt),Lt.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Lt)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(en.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ir.setFromBufferAttribute(a),this.morphTargetsRelative?(Lt.addVectors(en.min,ir.min),en.expandByPoint(Lt),Lt.addVectors(en.max,ir.max),en.expandByPoint(Lt)):(en.expandByPoint(ir.min),en.expandByPoint(ir.max))}en.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Lt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Lt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Lt.fromBufferAttribute(a,l),c&&(ys.fromBufferAttribute(e,l),Lt.add(ys)),i=Math.max(i,n.distanceToSquared(Lt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new St(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let F=0;F<n.count;F++)a[F]=new I,c[F]=new I;let l=new I,h=new I,u=new I,d=new Me,f=new Me,x=new Me,g=new I,m=new I;function p(F,w,S){l.fromBufferAttribute(n,F),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,F),f.fromBufferAttribute(r,w),x.fromBufferAttribute(r,S),h.sub(l),u.sub(l),f.sub(d),x.sub(d);let D=1/(f.x*x.y-x.x*f.y);isFinite(D)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(u,-f.y).multiplyScalar(D),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-x.x).multiplyScalar(D),a[F].add(g),a[w].add(g),a[S].add(g),c[F].add(m),c[w].add(m),c[S].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let F=0,w=M.length;F<w;++F){let S=M[F],D=S.start,Y=S.count;for(let te=D,ee=D+Y;te<ee;te+=3)p(e.getX(te+0),e.getX(te+1),e.getX(te+2))}let y=new I,v=new I,R=new I,b=new I;function P(F){R.fromBufferAttribute(i,F),b.copy(R);let w=a[F];y.copy(w),y.sub(R.multiplyScalar(R.dot(w))).normalize(),v.crossVectors(b,w);let D=v.dot(c[F])<0?-1:1;o.setXYZW(F,y.x,y.y,y.z,D)}for(let F=0,w=M.length;F<w;++F){let S=M[F],D=S.start,Y=S.count;for(let te=D,ee=D+Y;te<ee;te+=3)P(e.getX(te+0)),P(e.getX(te+1)),P(e.getX(te+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new St(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new I,r=new I,o=new I,a=new I,c=new I,l=new I,h=new I,u=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){let x=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,x),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Lt.fromBufferAttribute(e,t),Lt.normalize(),e.setXYZ(t,Lt.x,Lt.y,Lt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,x=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?f=c[g]*a.data.stride+a.offset:f=c[g]*h;for(let p=0;p<h;p++)d[x++]=l[f++]}return new St(d,h,u)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},eh=new Je,Ai=new Oi,Mo=new Bt,th=new I,bo=new I,So=new I,To=new I,V0=new I,wo=new I,nh=new I,Eo=new I,tt=class extends _t{constructor(e=new ht,t=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){wo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(V0.fromBufferAttribute(u,e),o?wo.addScaledVector(V0,h):wo.addScaledVector(V0.sub(t),h))}t.add(wo)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(r),Ai.copy(e.ray).recast(e.near),!(Mo.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(Mo,th)===null||Ai.origin.distanceToSquared(th)>(e.far-e.near)**2))&&(eh.copy(r).invert(),Ai.copy(e.ray).applyMatrix4(eh),!(n.boundingBox!==null&&Ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ai)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=d.length;x<g;x++){let m=d[x],p=o[m.materialIndex],M=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,R=y;v<R;v+=3){let b=a.getX(v),P=a.getX(v+1),F=a.getX(v+2);i=Ao(this,p,e,n,l,h,u,b,P,F),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let x=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=x,p=g;m<p;m+=3){let M=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);i=Ao(this,o,e,n,l,h,u,M,y,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,g=d.length;x<g;x++){let m=d[x],p=o[m.materialIndex],M=Math.max(m.start,f.start),y=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,R=y;v<R;v+=3){let b=v,P=v+1,F=v+2;i=Ao(this,p,e,n,l,h,u,b,P,F),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let x=Math.max(0,f.start),g=Math.min(c.count,f.start+f.count);for(let m=x,p=g;m<p;m+=3){let M=m,y=m+1,v=m+2;i=Ao(this,o,e,n,l,h,u,M,y,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function cf(s,e,t,n,i,r,o,a){let c;if(e.side===Xt?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===vn,a),c===null)return null;Eo.copy(a),Eo.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Eo);return l<t.near||l>t.far?null:{distance:l,point:Eo.clone(),object:s}}function Ao(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,bo),s.getVertexPosition(c,So),s.getVertexPosition(l,To);let h=cf(s,e,t,n,bo,So,To,nh);if(h){let u=new I;ui.getBarycoord(nh,bo,So,To,u),i&&(h.uv=ui.getInterpolatedAttribute(i,a,c,l,u,new Me)),r&&(h.uv1=ui.getInterpolatedAttribute(r,a,c,l,u,new Me)),o&&(h.normal=ui.getInterpolatedAttribute(o,a,c,l,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new I,materialIndex:0};ui.getNormal(bo,So,To,d.normal),h.face=d,h.barycoord=u}return h}var fi=class s extends ht{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,i,o,2),x("x","z","y",1,-1,e,n,-t,i,o,3),x("x","y","z",1,-1,e,t,n,i,r,4),x("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(u,2));function x(g,m,p,M,y,v,R,b,P,F,w){let S=v/P,D=R/F,Y=v/2,te=R/2,ee=b/2,O=P+1,k=F+1,ie=0,X=0,re=new I;for(let de=0;de<k;de++){let ae=de*D-te;for(let J=0;J<O;J++){let oe=J*S-Y;re[g]=oe*M,re[m]=ae*y,re[p]=ee,l.push(re.x,re.y,re.z),re[g]=0,re[m]=0,re[p]=b>0?1:-1,h.push(re.x,re.y,re.z),u.push(J/P),u.push(1-de/F),ie+=1}}for(let de=0;de<F;de++)for(let ae=0;ae<P;ae++){let J=d+ae+O*de,oe=d+ae+O*(de+1),Se=d+(ae+1)+O*(de+1),W=d+(ae+1)+O*de;c.push(J,oe,W),c.push(oe,Se,W),X+=6}a.addGroup(f,X,w),f+=X,d+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ts(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function kt(s){let e={};for(let t=0;t<s.length;t++){let n=ts(s[t]);for(let i in n)e[i]=n[i]}return e}function lf(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Rc(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var vu={clone:ts,merge:kt},hf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends Zt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hf,this.fragmentShader=uf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ts(e.uniforms),this.uniformsGroups=lf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},vr=class extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hi=new I,ih=new Me,sh=new Me,At=class extends vr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(lr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fi*2*Math.atan(Math.tan(lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hi.x,hi.y).multiplyScalar(-e/hi.z),hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hi.x,hi.y).multiplyScalar(-e/hi.z)}getViewSize(e,t){return this.getViewBounds(e,ih,sh),t.subVectors(sh,ih)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(lr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vs=-90,Ms=1,qo=class extends _t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new At(vs,Ms,e,t);i.layers=this.layers,this.add(i);let r=new At(vs,Ms,e,t);r.layers=this.layers,this.add(r);let o=new At(vs,Ms,e,t);o.layers=this.layers,this.add(o);let a=new At(vs,Ms,e,t);a.layers=this.layers,this.add(a);let c=new At(vs,Ms,e,t);c.layers=this.layers,this.add(c);let l=new At(vs,Ms,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===yn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Mr=class extends Rt{constructor(e=[],t=$i,n,i,r,o,a,c,l,h){super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Yo=class extends Pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Mr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new fi(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xt,blending:Fn});r.uniforms.tEquirect.value=t;let o=new tt(i,r),a=t.minFilter;return t.minFilter===bn&&(t.minFilter=Ut),new qo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},bt=class extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}},df={type:"move"},Ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),p=this._getHandJoint(l,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;l.inputState.pinching&&d>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(df)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var br=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Fe(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Sr=class extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wt,this.environmentIntensity=1,this.environmentRotation=new Wt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ls=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ho,this.updateRanges=[],this.version=0,this.uuid=cn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=cn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=cn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ht=new I,Ds=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=_n(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=_n(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=_n(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=_n(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=_n(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array),r=ct(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){xr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new St(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){xr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var rh=new I,oh=new at,ah=new at,ff=new I,ch=new Je,Ro=new I,H0=new Bt,lh=new Je,G0=new Oi,zi=class extends tt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Q0,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ro),this.boundingBox.expandByPoint(Ro)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Bt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ro),this.boundingSphere.expandByPoint(Ro)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),H0.copy(this.boundingSphere),H0.applyMatrix4(i),e.ray.intersectsSphere(H0)!==!1&&(lh.copy(i).invert(),G0.copy(e.ray).applyMatrix4(lh),!(this.boundingBox!==null&&G0.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,G0)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new at,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Q0?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===nu?this.bindMatrixInverse.copy(this.bindMatrix).invert():ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;oh.fromBufferAttribute(i.attributes.skinIndex,e),ah.fromBufferAttribute(i.attributes.skinWeight,e),rh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=ah.getComponent(r);if(o!==0){let a=oh.getComponent(r);ch.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(ff.copy(rh).applyMatrix4(ch),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Zn=class extends _t{constructor(){super(),this.isBone=!0,this.type="Bone"}},Us=class extends Rt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=Dt,h=Dt,u,d){super(null,o,a,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hh=new Je,pf=new Je,ki=class s{constructor(e=[],t=[]){this.uuid=cn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:pf;hh.multiplyMatrices(a,t[r]),hh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Us(t,e,e,sn,dn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(ke("Skeleton: No bone found with UUID:",r),o=new Zn),this.bones.push(o),this.boneInverses.push(new Je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},pi=class extends St{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},bs=new Je,uh=new Je,Co=[],dh=new Gt,mf=new Je,sr=new tt,rr=new Bt,Kn=class extends tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new pi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,mf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),dh.copy(e.boundingBox).applyMatrix4(bs),this.boundingBox.union(dh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),rr.copy(e.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(rr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(sr.geometry=this.geometry,sr.material=this.material,sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rr.copy(this.boundingSphere),rr.applyMatrix4(n),e.ray.intersectsSphere(rr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,bs),uh.multiplyMatrices(n,bs),sr.matrixWorld=uh,sr.raycast(e,Co);for(let o=0,a=Co.length;o<a;o++){let c=Co[o];c.instanceId=r,c.object=this,t.push(c)}Co.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new pi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Us(new Float32Array(i*this.count),i,this.count,Aa,dn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},W0=new I,xf=new I,gf=new $e,En=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=W0.subVectors(n,t).cross(xf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(W0),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||gf.getNormalMatrix(e),i=this.coplanarPoint(W0).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ri=new Bt,_f=new Me(.5,.5),Io=new I,Ns=class{constructor(e=new En,t=new En,n=new En,i=new En,r=new En,o=new En){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],x=r[8],g=r[9],m=r[10],p=r[11],M=r[12],y=r[13],v=r[14],R=r[15];if(i[0].setComponents(l-o,f-h,p-x,R-M).normalize(),i[1].setComponents(l+o,f+h,p+x,R+M).normalize(),i[2].setComponents(l+a,f+u,p+g,R+y).normalize(),i[3].setComponents(l-a,f-u,p-g,R-y).normalize(),n)i[4].setComponents(c,d,m,v).normalize(),i[5].setComponents(l-c,f-d,p-m,R-v).normalize();else if(i[4].setComponents(l-c,f-d,p-m,R-v).normalize(),t===yn)i[5].setComponents(l+c,f+d,p+m,R+v).normalize();else if(t===mr)i[5].setComponents(c,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(e){Ri.center.set(0,0,0);let t=_f.distanceTo(e.center);return Ri.radius=.7071067811865476+t,Ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Io.x=i.normal.x>0?e.max.x:e.min.x,Io.y=i.normal.y>0?e.max.y:e.min.y,Io.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Io)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Fs=class extends Zt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Zo=new I,Ko=new I,fh=new Je,or=new Oi,Po=new Bt,X0=new I,ph=new I,Vi=class extends _t{constructor(e=new ht,t=new Fs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Zo.fromBufferAttribute(t,i-1),Ko.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Zo.distanceTo(Ko);e.setAttribute("lineDistance",new Ke(n,1))}else ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(i),Po.radius+=r,e.ray.intersectsSphere(Po)===!1)return;fh.copy(i).invert(),or.copy(e.ray).applyMatrix4(fh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let g=f,m=x-1;g<m;g+=l){let p=h.getX(g),M=h.getX(g+1),y=Lo(this,e,or,c,p,M,g);y&&t.push(y)}if(this.isLineLoop){let g=h.getX(x-1),m=h.getX(f),p=Lo(this,e,or,c,g,m,x-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),x=Math.min(d.count,o.start+o.count);for(let g=f,m=x-1;g<m;g+=l){let p=Lo(this,e,or,c,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){let g=Lo(this,e,or,c,x-1,f,x-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Lo(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(Zo.fromBufferAttribute(a,i),Ko.fromBufferAttribute(a,r),t.distanceSqToSegment(Zo,Ko,X0,ph)>n)return;X0.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(X0);if(!(l<e.near||l>e.far))return{distance:l,point:ph.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var mh=new I,xh=new I,Tr=class extends Vi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)mh.fromBufferAttribute(t,i),xh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+mh.distanceTo(xh);e.setAttribute("lineDistance",new Ke(n,1))}else ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},wr=class extends Vi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},mi=class extends Zt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gh=new Je,ec=new Oi,Do=new Bt,Uo=new I,Hi=class extends _t{constructor(e=new ht,t=new mi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(i),Do.radius+=r,e.ray.intersectsSphere(Do)===!1)return;gh.copy(i).invert(),ec.copy(e.ray).applyMatrix4(gh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let x=d,g=f;x<g;x++){let m=l.getX(x);Uo.fromBufferAttribute(u,m),_h(Uo,m,c,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let x=d,g=f;x<g;x++)Uo.fromBufferAttribute(u,x),_h(Uo,x,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function _h(s,e,t,n,i,r,o){let a=ec.distanceSqToPoint(s);if(a<t){let c=new I;ec.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ln=class extends Rt{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Er=class extends Rt{constructor(e,t,n=gi,i,r,o,a=Dt,c=Dt,l,h=Es,u=1){if(h!==Es&&h!==Xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Is(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ar=class extends Rt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Gi=class s extends ht{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new I,h=new Me;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*i;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(a,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Os=class s extends ht{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],x=0,g=[],m=n/2,p=0;M(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(d,3)),this.setAttribute("uv",new Ke(f,2));function M(){let v=new I,R=new I,b=0,P=(t-e)/n;for(let F=0;F<=r;F++){let w=[],S=F/r,D=S*(t-e)+e;for(let Y=0;Y<=i;Y++){let te=Y/i,ee=te*c+a,O=Math.sin(ee),k=Math.cos(ee);R.x=D*O,R.y=-S*n+m,R.z=D*k,u.push(R.x,R.y,R.z),v.set(O,P,k).normalize(),d.push(v.x,v.y,v.z),f.push(te,1-S),w.push(x++)}g.push(w)}for(let F=0;F<i;F++)for(let w=0;w<r;w++){let S=g[w][F],D=g[w+1][F],Y=g[w+1][F+1],te=g[w][F+1];(e>0||w!==0)&&(h.push(S,D,te),b+=3),(t>0||w!==r-1)&&(h.push(D,Y,te),b+=3)}l.addGroup(p,b,0),p+=b}function y(v){let R=x,b=new Me,P=new I,F=0,w=v===!0?e:t,S=v===!0?1:-1;for(let Y=1;Y<=i;Y++)u.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),x++;let D=x;for(let Y=0;Y<=i;Y++){let ee=Y/i*c+a,O=Math.cos(ee),k=Math.sin(ee);P.x=w*k,P.y=m*S,P.z=w*O,u.push(P.x,P.y,P.z),d.push(0,S,0),b.x=O*.5+.5,b.y=k*.5*S+.5,f.push(b.x,b.y),x++}for(let Y=0;Y<i;Y++){let te=R+Y,ee=D+Y;v===!0?h.push(ee,ee+1,te):h.push(ee+1,ee,te),F+=3}l.addGroup(p,F,v===!0?1:2),p+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Rr=class s extends Os{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Jo=class s extends ht{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(r.slice(),3)),this.setAttribute("uv",new Ke(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let y=new I,v=new I,R=new I;for(let b=0;b<t.length;b+=3)f(t[b+0],y),f(t[b+1],v),f(t[b+2],R),c(y,v,R,M)}function c(M,y,v,R){let b=R+1,P=[];for(let F=0;F<=b;F++){P[F]=[];let w=M.clone().lerp(v,F/b),S=y.clone().lerp(v,F/b),D=b-F;for(let Y=0;Y<=D;Y++)Y===0&&F===b?P[F][Y]=w:P[F][Y]=w.clone().lerp(S,Y/D)}for(let F=0;F<b;F++)for(let w=0;w<2*(b-F)-1;w++){let S=Math.floor(w/2);w%2===0?(d(P[F][S+1]),d(P[F+1][S]),d(P[F][S])):(d(P[F][S+1]),d(P[F+1][S+1]),d(P[F+1][S]))}}function l(M){let y=new I;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(M),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let M=new I;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];let v=m(M)/2/Math.PI+.5,R=p(M)/Math.PI+.5;o.push(v,1-R)}x(),u()}function u(){for(let M=0;M<o.length;M+=6){let y=o[M+0],v=o[M+2],R=o[M+4],b=Math.max(y,v,R),P=Math.min(y,v,R);b>.9&&P<.1&&(y<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),R<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,y){let v=M*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function x(){let M=new I,y=new I,v=new I,R=new I,b=new Me,P=new Me,F=new Me;for(let w=0,S=0;w<r.length;w+=9,S+=6){M.set(r[w+0],r[w+1],r[w+2]),y.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),b.set(o[S+0],o[S+1]),P.set(o[S+2],o[S+3]),F.set(o[S+4],o[S+5]),R.copy(M).add(y).add(v).divideScalar(3);let D=m(R);g(b,S+0,M,D),g(P,S+2,y,D),g(F,S+4,v,D)}}function g(M,y,v,R){R<0&&M.x===1&&(o[y]=M.x-1),v.x===0&&v.z===0&&(o[y]=R/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new Me:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,i=[],r=[],o=[],a=new I,c=new Je;for(let f=0;f<=e;f++){let x=f/e;i[f]=this.getTangentAt(x,new I)}r[0]=new I,o[0]=new I;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Qe(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,x))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Qe(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let x=1;x<=e;x++)r[x].applyMatrix4(c.makeRotationAxis(i[x],f*x)),o[x].crossVectors(i[x],r[x])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Bs=class extends nn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Me){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},$o=class extends Bs{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Cc(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var No=new I,q0=new Cc,Y0=new Cc,Z0=new Cc,Qo=class extends nn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new I){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(No.subVectors(i[0],i[1]).add(i[0]),l=No);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(No.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=No),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),x<1e-4&&(x=g),m<1e-4&&(m=g),q0.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,x,g,m),Y0.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,x,g,m),Z0.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,x,g,m)}else this.curveType==="catmullrom"&&(q0.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Y0.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Z0.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(q0.calc(c),Y0.calc(c),Z0.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new I().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function yh(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function yf(s,e){let t=1-s;return t*t*e}function vf(s,e){return 2*(1-s)*s*e}function Mf(s,e){return s*s*e}function ur(s,e,t,n){return yf(s,e)+vf(s,t)+Mf(s,n)}function bf(s,e){let t=1-s;return t*t*t*e}function Sf(s,e){let t=1-s;return 3*t*t*s*e}function Tf(s,e){return 3*(1-s)*s*s*e}function wf(s,e){return s*s*s*e}function dr(s,e,t,n,i){return bf(s,e)+Sf(s,t)+Tf(s,n)+wf(s,i)}var Cr=class extends nn{constructor(e=new Me,t=new Me,n=new Me,i=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Me){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(dr(e,i.x,r.x,o.x,a.x),dr(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jo=class extends nn{constructor(e=new I,t=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new I){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(dr(e,i.x,r.x,o.x,a.x),dr(e,i.y,r.y,o.y,a.y),dr(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ir=class extends nn{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ea=class extends nn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pr=class extends nn{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(ur(e,i.x,r.x,o.x),ur(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wi=class extends nn{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(ur(e,i.x,r.x,o.x),ur(e,i.y,r.y,o.y),ur(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lr=class extends nn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(yh(a,c.x,l.x,h.x,u.x),yh(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Me().fromArray(i))}return this}},ta=Object.freeze({__proto__:null,ArcCurve:$o,CatmullRomCurve3:Qo,CubicBezierCurve:Cr,CubicBezierCurve3:jo,EllipseCurve:Bs,LineCurve:Ir,LineCurve3:ea,QuadraticBezierCurve:Pr,QuadraticBezierCurve3:Wi,SplineCurve:Lr}),na=class extends nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ta[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new ta[i.type]().fromJSON(i))}return this}},Xi=class extends na{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ir(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Pr(this.currentPoint.clone(),new Me(e,t),new Me(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new Cr(this.currentPoint.clone(),new Me(e,t),new Me(n,i),new Me(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Lr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){let l=new Bs(e,t,n,i,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Jn=class extends Xi{constructor(e){super(e),this.uuid=cn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Xi().fromJSON(i))}return this}};function Ef(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Mu(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Pf(s,e,r,t)),s.length>80*t){a=s[0],c=s[1];let h=a,u=c;for(let d=t;d<i;d+=t){let f=s[d],x=s[d+1];f<a&&(a=f),x<c&&(c=x),f>h&&(h=f),x>u&&(u=x)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Dr(r,o,t,a,c,l,0),o}function Mu(s,e,t,n,i){let r;if(i===Hf(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=vh(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=vh(o/n|0,s[o],s[o+1],r);return r&&zs(r,r.next)&&(Nr(r),r=r.next),r}function qi(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(zs(t,t.next)||Mt(t.prev,t,t.next)===0)){if(Nr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Dr(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Ff(s,n,i,r);let a=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?Rf(s,n,i,r):Af(s)){e.push(c.i,s.i,l.i),Nr(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=Cf(qi(s),e),Dr(s,e,t,n,i,r,2)):o===2&&If(s,e,t,n,i,r):Dr(qi(s),e,t,n,i,r,1);break}}}function Af(s){let e=s.prev,t=s,n=s.next;if(Mt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(i,r,o),u=Math.min(a,c,l),d=Math.max(i,r,o),f=Math.max(a,c,l),x=n.next;for(;x!==e;){if(x.x>=h&&x.x<=d&&x.y>=u&&x.y<=f&&cr(i,a,r,c,o,l,x.x,x.y)&&Mt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Rf(s,e,t,n){let i=s.prev,r=s,o=s.next;if(Mt(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,d=o.y,f=Math.min(a,c,l),x=Math.min(h,u,d),g=Math.max(a,c,l),m=Math.max(h,u,d),p=tc(f,x,e,t,n),M=tc(g,m,e,t,n),y=s.prevZ,v=s.nextZ;for(;y&&y.z>=p&&v&&v.z<=M;){if(y.x>=f&&y.x<=g&&y.y>=x&&y.y<=m&&y!==i&&y!==o&&cr(a,h,c,u,l,d,y.x,y.y)&&Mt(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=f&&v.x<=g&&v.y>=x&&v.y<=m&&v!==i&&v!==o&&cr(a,h,c,u,l,d,v.x,v.y)&&Mt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=g&&y.y>=x&&y.y<=m&&y!==i&&y!==o&&cr(a,h,c,u,l,d,y.x,y.y)&&Mt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=M;){if(v.x>=f&&v.x<=g&&v.y>=x&&v.y<=m&&v!==i&&v!==o&&cr(a,h,c,u,l,d,v.x,v.y)&&Mt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Cf(s,e){let t=s;do{let n=t.prev,i=t.next.next;!zs(n,i)&&Su(n,t,t.next,i)&&Ur(n,i)&&Ur(i,n)&&(e.push(n.i,t.i,i.i),Nr(t),Nr(t.next),t=s=i),t=t.next}while(t!==s);return qi(t)}function If(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&zf(o,a)){let c=Tu(o,a);o=qi(o,o.next),c=qi(c,c.next),Dr(o,e,t,n,i,r,0),Dr(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Pf(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=Mu(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(Bf(l))}i.sort(Lf);for(let r=0;r<i.length;r++)t=Df(i[r],t);return t}function Lf(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Df(s,e){let t=Uf(s,e);if(!t)return e;let n=Tu(t,s);return qi(n,n.next),qi(t,t.next)}function Uf(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(zs(s,t))return t;do{if(zs(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&bu(i<l?n:r,i,c,l,i<l?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);Ur(t,s)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Nf(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Nf(s,e){return Mt(s.prev,s,e.prev)<0&&Mt(e.next,s,s.next)<0}function Ff(s,e,t,n){let i=s;do i.z===0&&(i.z=tc(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Of(i)}function Of(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function tc(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Bf(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function bu(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function cr(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&bu(s,e,t,n,i,r,o,a)}function zf(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!kf(s,e)&&(Ur(s,e)&&Ur(e,s)&&Vf(s,e)&&(Mt(s.prev,s,e.prev)||Mt(s,e.prev,e))||zs(s,e)&&Mt(s.prev,s,s.next)>0&&Mt(e.prev,e,e.next)>0)}function Mt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function zs(s,e){return s.x===e.x&&s.y===e.y}function Su(s,e,t,n){let i=Oo(Mt(s,e,t)),r=Oo(Mt(s,e,n)),o=Oo(Mt(t,n,s)),a=Oo(Mt(t,n,e));return!!(i!==r&&o!==a||i===0&&Fo(s,t,e)||r===0&&Fo(s,n,e)||o===0&&Fo(t,s,n)||a===0&&Fo(t,e,n))}function Fo(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Oo(s){return s>0?1:s<0?-1:0}function kf(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Su(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Ur(s,e){return Mt(s.prev,s,s.next)<0?Mt(s,e,s.next)>=0&&Mt(s,s.prev,e)>=0:Mt(s,e,s.prev)<0||Mt(s,s.next,e)<0}function Vf(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Tu(s,e){let t=nc(s.i,s.x,s.y),n=nc(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function vh(s,e,t,n){let i=nc(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Nr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function nc(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Hf(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var ic=class{static triangulate(e,t,n=2){return Ef(e,t,n)}},An=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Mh(e),bh(n,e);let o=e.length;t.forEach(Mh);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,bh(n,t[c]);let a=ic.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Mh(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function bh(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Yi=class s extends ht{constructor(e=new Jn([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Ke(i,3)),this.setAttribute("uv",new Ke(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:f-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Gf,y,v=!1,R,b,P,F;p&&(y=p.getSpacedPoints(h),v=!0,d=!1,R=p.computeFrenetFrames(h,!1),b=new I,P=new I,F=new I),d||(m=0,f=0,x=0,g=0);let w=a.extractPoints(l),S=w.shape,D=w.holes;if(!An.isClockWise(S)){S=S.reverse();for(let K=0,E=D.length;K<E;K++){let U=D[K];An.isClockWise(U)&&(D[K]=U.reverse())}}function te(K){let U=10000000000000001e-36,C=K[0];for(let N=1;N<=K.length;N++){let z=N%K.length,H=K[z],$=H.x-C.x,he=H.y-C.y,T=$*$+he*he,_=Math.max(Math.abs(H.x),Math.abs(H.y),Math.abs(C.x),Math.abs(C.y)),V=U*_*_;if(T<=V){K.splice(z,1),N--;continue}C=H}}te(S),D.forEach(te);let ee=D.length,O=S;for(let K=0;K<ee;K++){let E=D[K];S=S.concat(E)}function k(K,E,U){return E||et("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(E,U)}let ie=S.length;function X(K,E,U){let C,N,z,H=K.x-E.x,$=K.y-E.y,he=U.x-K.x,T=U.y-K.y,_=H*H+$*$,V=H*T-$*he;if(Math.abs(V)>Number.EPSILON){let ne=Math.sqrt(_),q=Math.sqrt(he*he+T*T),Z=E.x-$/ne,ve=E.y+H/ne,be=U.x-T/q,De=U.y+he/q,Ie=((be-Z)*T-(De-ve)*he)/(H*T-$*he);C=Z+H*Ie-K.x,N=ve+$*Ie-K.y;let ge=C*C+N*N;if(ge<=2)return new Me(C,N);z=Math.sqrt(ge/2)}else{let ne=!1;H>Number.EPSILON?he>Number.EPSILON&&(ne=!0):H<-Number.EPSILON?he<-Number.EPSILON&&(ne=!0):Math.sign($)===Math.sign(T)&&(ne=!0),ne?(C=-$,N=H,z=Math.sqrt(_)):(C=H,N=$,z=Math.sqrt(_/2))}return new Me(C/z,N/z)}let re=[];for(let K=0,E=O.length,U=E-1,C=K+1;K<E;K++,U++,C++)U===E&&(U=0),C===E&&(C=0),re[K]=X(O[K],O[U],O[C]);let de=[],ae,J=re.concat();for(let K=0,E=ee;K<E;K++){let U=D[K];ae=[];for(let C=0,N=U.length,z=N-1,H=C+1;C<N;C++,z++,H++)z===N&&(z=0),H===N&&(H=0),ae[C]=X(U[C],U[z],U[H]);de.push(ae),J=J.concat(ae)}let oe;if(m===0)oe=An.triangulateShape(O,D);else{let K=[],E=[];for(let U=0;U<m;U++){let C=U/m,N=f*Math.cos(C*Math.PI/2),z=x*Math.sin(C*Math.PI/2)+g;for(let H=0,$=O.length;H<$;H++){let he=k(O[H],re[H],z);se(he.x,he.y,-N),C===0&&K.push(he)}for(let H=0,$=ee;H<$;H++){let he=D[H];ae=de[H];let T=[];for(let _=0,V=he.length;_<V;_++){let ne=k(he[_],ae[_],z);se(ne.x,ne.y,-N),C===0&&T.push(ne)}C===0&&E.push(T)}}oe=An.triangulateShape(K,E)}let Se=oe.length,W=x+g;for(let K=0;K<ie;K++){let E=d?k(S[K],J[K],W):S[K];v?(P.copy(R.normals[0]).multiplyScalar(E.x),b.copy(R.binormals[0]).multiplyScalar(E.y),F.copy(y[0]).add(P).add(b),se(F.x,F.y,F.z)):se(E.x,E.y,0)}for(let K=1;K<=h;K++)for(let E=0;E<ie;E++){let U=d?k(S[E],J[E],W):S[E];v?(P.copy(R.normals[K]).multiplyScalar(U.x),b.copy(R.binormals[K]).multiplyScalar(U.y),F.copy(y[K]).add(P).add(b),se(F.x,F.y,F.z)):se(U.x,U.y,u/h*K)}for(let K=m-1;K>=0;K--){let E=K/m,U=f*Math.cos(E*Math.PI/2),C=x*Math.sin(E*Math.PI/2)+g;for(let N=0,z=O.length;N<z;N++){let H=k(O[N],re[N],C);se(H.x,H.y,u+U)}for(let N=0,z=D.length;N<z;N++){let H=D[N];ae=de[N];for(let $=0,he=H.length;$<he;$++){let T=k(H[$],ae[$],C);v?se(T.x,T.y+y[h-1].y,y[h-1].x+U):se(T.x,T.y,u+U)}}}L(),G();function L(){let K=i.length/3;if(d){let E=0,U=ie*E;for(let C=0;C<Se;C++){let N=oe[C];xe(N[2]+U,N[1]+U,N[0]+U)}E=h+m*2,U=ie*E;for(let C=0;C<Se;C++){let N=oe[C];xe(N[0]+U,N[1]+U,N[2]+U)}}else{for(let E=0;E<Se;E++){let U=oe[E];xe(U[2],U[1],U[0])}for(let E=0;E<Se;E++){let U=oe[E];xe(U[0]+ie*h,U[1]+ie*h,U[2]+ie*h)}}n.addGroup(K,i.length/3-K,0)}function G(){let K=i.length/3,E=0;le(O,E),E+=O.length;for(let U=0,C=D.length;U<C;U++){let N=D[U];le(N,E),E+=N.length}n.addGroup(K,i.length/3-K,1)}function le(K,E){let U=K.length;for(;--U>=0;){let C=U,N=U-1;N<0&&(N=K.length-1);for(let z=0,H=h+m*2;z<H;z++){let $=ie*z,he=ie*(z+1),T=E+C+$,_=E+N+$,V=E+N+he,ne=E+C+he;fe(T,_,V,ne)}}}function se(K,E,U){c.push(K),c.push(E),c.push(U)}function xe(K,E,U){me(K),me(E),me(U);let C=i.length/3,N=M.generateTopUV(n,i,C-3,C-2,C-1);pe(N[0]),pe(N[1]),pe(N[2])}function fe(K,E,U,C){me(K),me(E),me(C),me(E),me(U),me(C);let N=i.length/3,z=M.generateSideWallUV(n,i,N-6,N-3,N-2,N-1);pe(z[0]),pe(z[1]),pe(z[3]),pe(z[1]),pe(z[2]),pe(z[3])}function me(K){i.push(c[K*3+0]),i.push(c[K*3+1]),i.push(c[K*3+2])}function pe(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Wf(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new ta[i.type]().fromJSON(i)),new s(n,e.options)}},Gf={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new Me(r,o),new Me(a,c),new Me(l,h)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],x=e[i*3+2],g=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Me(o,1-c),new Me(l,1-u),new Me(d,1-x),new Me(g,1-p)]:[new Me(a,1-c),new Me(h,1-u),new Me(f,1-x),new Me(m,1-p)]}};function Wf(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Fr=class s extends Jo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Or=class s extends ht{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Qe(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new I,d=new Me,f=new I,x=new I,g=new I,m=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(g.x,g.y,g.z);break;default:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),c.push(f.x,f.y,f.z),g.copy(x)}for(let M=0;M<=t;M++){let y=n+M*h*i,v=Math.sin(y),R=Math.cos(y);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*v,u.y=e[b].y,u.z=e[b].x*R,o.push(u.x,u.y,u.z),d.x=M/t,d.y=b/(e.length-1),a.push(d.x,d.y);let P=c[3*b+0]*v,F=c[3*b+1],w=c[3*b+0]*R;l.push(P,F,w)}}for(let M=0;M<t;M++)for(let y=0;y<e.length-1;y++){let v=y+M*e.length,R=v,b=v+e.length,P=v+e.length+1,F=v+1;r.push(R,b,F),r.push(P,F,b)}this.setIndex(r),this.setAttribute("position",new Ke(o,3)),this.setAttribute("uv",new Ke(a,2)),this.setAttribute("normal",new Ke(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var Mn=class s extends ht{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,d=t/c,f=[],x=[],g=[],m=[];for(let p=0;p<h;p++){let M=p*d-o;for(let y=0;y<l;y++){let v=y*u-r;x.push(v,-M,0),g.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let y=M+l*p,v=M+l*(p+1),R=M+1+l*(p+1),b=M+1+l*p;f.push(y,v,b),f.push(v,R,b)}this.setIndex(f),this.setAttribute("position",new Ke(x,3)),this.setAttribute("normal",new Ke(g,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var xi=class s extends ht{constructor(e=new Jn([new Me(0,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ke(i,3)),this.setAttribute("normal",new Ke(r,3)),this.setAttribute("uv",new Ke(o,2));function l(h){let u=i.length/3,d=h.extractPoints(t),f=d.shape,x=d.holes;An.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=x.length;m<p;m++){let M=x[m];An.isClockWise(M)===!0&&(x[m]=M.reverse())}let g=An.triangulateShape(f,x);for(let m=0,p=x.length;m<p;m++){let M=x[m];f=f.concat(M)}for(let m=0,p=f.length;m<p;m++){let M=f[m];i.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,p=g.length;m<p;m++){let M=g[m],y=M[0]+u,v=M[1]+u,R=M[2]+u;n.push(y,v,R),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Xf(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let o=t[e.shapes[i]];n.push(o)}return new s(n,e.curveSegments)}};function Xf(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var ks=class s extends ht{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new I,d=new I,f=[],x=[],g=[],m=[];for(let p=0;p<=n;p++){let M=[],y=p/n,v=0;p===0&&o===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let R=0;R<=t;R++){let b=R/t;u.x=-e*Math.cos(i+b*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(i+b*r)*Math.sin(o+y*a),x.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(b+v,1-y),M.push(l++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let y=h[p][M+1],v=h[p][M],R=h[p+1][M],b=h[p+1][M+1];(p!==0||o>0)&&f.push(y,v,b),(p!==n-1||c<Math.PI)&&f.push(v,R,b)}this.setIndex(f),this.setAttribute("position",new Ke(x,3)),this.setAttribute("normal",new Ke(g,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Br=class s extends ht{constructor(e=new Wi(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,c=new I,l=new Me,h=new I,u=[],d=[],f=[],x=[];g(),this.setIndex(x),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(d,3)),this.setAttribute("uv",new Ke(f,2));function g(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),M(),p()}function m(y){h=e.getPointAt(y/t,h);let v=o.normals[y],R=o.binormals[y];for(let b=0;b<=i;b++){let P=b/i*Math.PI*2,F=Math.sin(P),w=-Math.cos(P);c.x=w*v.x+F*R.x,c.y=w*v.y+F*R.y,c.z=w*v.z+F*R.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let v=1;v<=i;v++){let R=(i+1)*(y-1)+(v-1),b=(i+1)*y+(v-1),P=(i+1)*y+v,F=(i+1)*(y-1)+v;x.push(R,b,F),x.push(b,P,F)}}function M(){for(let y=0;y<=t;y++)for(let v=0;v<=i;v++)l.x=y/t,l.y=v/i,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new ta[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ct=class extends Zt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bc,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zt=class extends Ct{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ia=class extends Zt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=au,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sa=class extends Zt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Bo(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function qf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Yf(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Sh(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function wu(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var $n=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ra=class extends $n{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ii,endingEnd:Ii}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Pi:r=e,a=2*t-n;break;case fr:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Pi:o=e,c=2*n-t;break;case fr:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(n-t)/(i-t),g=x*x,m=g*x,p=-d*m+2*d*g-d*x,M=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*x+1,y=(-1-f)*m+(1.5+f)*g+.5*x,v=f*m-f*g;for(let R=0;R!==a;++R)r[R]=p*o[h+R]+M*o[l+R]+y*o[c+R]+v*o[u+R];return r}},zr=class extends $n{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},oa=class extends $n{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Kt=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Bo(t,this.TimeBufferType),this.values=Bo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Bo(e.times,Array),values:Bo(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ra(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ui:t=this.InterpolantFactoryMethodDiscrete;break;case Ni:t=this.InterpolantFactoryMethodLinear;break;case zo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ui;case this.InterpolantFactoryMethodLinear:return Ni;case this.InterpolantFactoryMethodSmooth:return zo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(et("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(et("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){et("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){et("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&qf(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){et("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===zo,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let x=0;x!==n;++x){let g=t[u+x];if(g!==t[d+x]||g!==t[f+x]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Kt.prototype.ValueTypeName="";Kt.prototype.TimeBufferType=Float32Array;Kt.prototype.ValueBufferType=Float32Array;Kt.prototype.DefaultInterpolation=Ni;var Qn=class extends Kt{constructor(e,t,n){super(e,t,n)}};Qn.prototype.ValueTypeName="bool";Qn.prototype.ValueBufferType=Array;Qn.prototype.DefaultInterpolation=Ui;Qn.prototype.InterpolantFactoryMethodLinear=void 0;Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var kr=class extends Kt{constructor(e,t,n,i){super(e,t,n,i)}};kr.prototype.ValueTypeName="color";var Dn=class extends Kt{constructor(e,t,n,i){super(e,t,n,i)}};Dn.prototype.ValueTypeName="number";var aa=class extends $n{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)Ye.slerpFlat(r,0,o,l-a,o,l,c);return r}},hn=class extends Kt{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new aa(this.times,this.values,this.getValueSize(),e)}};hn.prototype.ValueTypeName="quaternion";hn.prototype.InterpolantFactoryMethodSmooth=void 0;var jn=class extends Kt{constructor(e,t,n){super(e,t,n)}};jn.prototype.ValueTypeName="string";jn.prototype.ValueBufferType=Array;jn.prototype.DefaultInterpolation=Ui;jn.prototype.InterpolantFactoryMethodLinear=void 0;jn.prototype.InterpolantFactoryMethodSmooth=void 0;var un=class extends Kt{constructor(e,t,n,i){super(e,t,n,i)}};un.prototype.ValueTypeName="vector";var ei=class{constructor(e="",t=-1,n=[],i=o0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=cn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Kf(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Kt.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=Yf(c);c=Sh(c,1,h),l=Sh(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Dn(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(ke("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return et("AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,x,g){if(f.length!==0){let m=[],p=[];wu(f,m,p,x),m.length!==0&&g.push(new u(d,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},x;for(x=0;x<d.length;x++)if(d[x].morphTargets)for(let g=0;g<d[x].morphTargets.length;g++)f[d[x].morphTargets[g]]=-1;for(let g in f){let m=[],p=[];for(let M=0;M!==d[x].morphTargets.length;++M){let y=d[x];m.push(y.time),p.push(y.morphTarget===g?1:0)}i.push(new Dn(".morphTargetInfluence["+g+"]",m,p))}c=f.length*o}else{let f=".bones["+t[u].name+"]";n(un,f+".position",d,"pos",i),n(hn,f+".quaternion",d,"rot",i),n(un,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Zf(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Dn;case"vector":case"vector2":case"vector3":case"vector4":return un;case"color":return kr;case"quaternion":return hn;case"bool":case"boolean":return Qn;case"string":return jn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Kf(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Zf(s.type);if(s.times===void 0){let t=[],n=[];wu(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Rn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},ca=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],x=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Eu=new ca,Un=class{constructor(e){this.manager=e!==void 0?e:Eu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Un.DEFAULT_MATERIAL_NAME="__DEFAULT";var qn={},sc=class extends Error{constructor(e,t){super(e),this.response=t}},Vs=class extends Un{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Rn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(qn[e]!==void 0){qn[e].push({onLoad:t,onProgress:n,onError:i});return}qn[e]=[],qn[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=qn[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,x=f!==0,g=0,m=new ReadableStream({start(p){M();function M(){u.read().then(({done:y,value:v})=>{if(y)p.close();else{g+=v.byteLength;let R=new ProgressEvent("progress",{lengthComputable:x,loaded:g,total:f});for(let b=0,P=h.length;b<P;b++){let F=h[b];F.onProgress&&F.onProgress(R)}p.enqueue(v),M()}},y=>{p.error(y)})}}});return new Response(m)}else throw new sc(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(x=>f.decode(x))}}}).then(l=>{Rn.add(`file:${e}`,l);let h=qn[e];delete qn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=qn[e];if(h===void 0)throw this.manager.itemError(e),l;delete qn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ss=new WeakMap,la=class extends Un{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Rn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Ss.get(o);u===void 0&&(u=[],Ss.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=As("img");function c(){h(),t&&t(this);let u=Ss.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Ss.delete(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),Rn.remove(`image:${e}`);let d=Ss.get(this)||[];for(let f=0;f<d.length;f++){let x=d[f];x.onError&&x.onError(u)}Ss.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Rn.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Vr=class extends Un{constructor(e){super(e)}load(e,t,n,i){let r=new Rt,o=new la(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Zi=class extends _t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Hr=class extends Zi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},K0=new Je,Th=new I,wh=new I,Gr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ns,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Th.setFromMatrixPosition(e.matrixWorld),t.position.copy(Th),wh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wh),t.updateMatrixWorld(),K0.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(K0,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(K0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},rc=class extends Gr{constructor(){super(new At(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Fi*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Wr=class extends Zi{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new rc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Eh=new Je,ar=new I,J0=new I,oc=class extends Gr{constructor(){super(new At(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Me(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ar.setFromMatrixPosition(e.matrixWorld),n.position.copy(ar),J0.copy(n.position),J0.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(J0),n.updateMatrixWorld(),i.makeTranslation(-ar.x,-ar.y,-ar.z),Eh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eh,n.coordinateSystem,n.reversedDepth)}},Xr=class extends Zi{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new oc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ki=class extends vr{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ac=class extends Gr{constructor(){super(new Ki(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ji=class extends Zi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.shadow=new ac}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ti=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var $0=new WeakMap,qr=class extends Un{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ke("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ke("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Rn.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if($0.has(o)===!0)i&&i($0.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Rn.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),$0.set(c,l),Rn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Rn.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ha=class extends At{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var ua=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){Ye.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let o=this._workIndex*r;Ye.multiplyQuaternionsFlat(e,o,e,t,e,n),Ye.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},Ic="\\[\\]\\.:\\/",Jf=new RegExp("["+Ic+"]","g"),Pc="[^"+Ic+"]",$f="[^"+Ic.replace("\\.","")+"]",Qf=/((?:WC+[\/:])*)/.source.replace("WC",Pc),jf=/(WCOD+)?/.source.replace("WCOD",$f),ep=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pc),tp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pc),np=new RegExp("^"+Qf+jf+ep+tp+"$"),ip=["material","materials","bones","map"],cc=class{constructor(e,t,n){let i=n||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ft=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jf,"")}static parseTrackName(e){let t=np.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);ip.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;et("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ft.Composite=cc;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var da=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:Ii,endingEnd:Ii};for(let l=0;l!==o;++l){let h=r[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=su,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case ou:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case o0:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,o=n===ru;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===iu){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=Pi,i.endingEnd=Pi):(e?i.endingStart=this.zeroSlopeAtStart?Pi:Ii:i.endingStart=fr,t?i.endingEnd=this.zeroSlopeAtEnd?Pi:Ii:i.endingEnd=fr)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}},sp=new Float32Array(1),Yr=class extends In{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==r;++u){let d=i[u],f=d.name,x=h[f];if(x!==void 0)++x.referenceCount,o[u]=x;else{if(x=o[u],x!==void 0){x._cacheIndex===null&&(++x.referenceCount,this._addInactiveBinding(x,c,f));continue}let g=t&&t._propertyBindings[u].binding.parsedPath;x=new ua(ft.create(n,f,g),d.ValueTypeName,d.getValueSize()),++x.referenceCount,this._addInactiveBinding(x,c,f),o[u]=x}a[u].resultBuffer=x.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new zr(new Float32Array(2),new Float32Array(2),1,sp),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,o=typeof e=="string"?ei.findByName(i,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=o0),c!==void 0){let u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let h=new da(this,o,t,n);return this._bindAction(h,l),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?ei.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};function Lc(s,e,t,n){let i=rp(n);switch(t){case yc:return s*e;case Aa:return s*e/i.components*i.byteLength;case Ra:return s*e/i.components*i.byteLength;case Ca:return s*e*2/i.components*i.byteLength;case Ia:return s*e*2/i.components*i.byteLength;case vc:return s*e*3/i.components*i.byteLength;case sn:return s*e*4/i.components*i.byteLength;case Pa:return s*e*4/i.components*i.byteLength;case Jr:case $r:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Qr:case jr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Da:case Na:return Math.max(s,16)*Math.max(e,8)/4;case La:case Ua:return Math.max(s,8)*Math.max(e,8)/2;case Fa:case Oa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ba:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case za:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ka:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Va:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ha:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Ga:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Wa:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case qa:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ya:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Za:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ka:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ja:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case $a:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Qa:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case ja:case e0:case t0:return Math.ceil(s/4)*Math.ceil(e/4)*16;case n0:case i0:return Math.ceil(s/4)*Math.ceil(e/4)*8;case s0:case r0:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function rp(s){switch(s){case Sn:case mc:return{byteLength:1,components:1};case Gs:case xc:case es:return{byteLength:2,components:1};case wa:case Ea:return{byteLength:2,components:4};case gi:case Ta:case dn:return{byteLength:4,components:1};case gc:case _c:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");function Ku(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function ap(s){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,x)=>f.start-x.start);let d=0;for(let f=1;f<u.length;f++){let x=u[d],g=u[f];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,x=u.length;f<x;f++){let g=u[f];s.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var cp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lp=`#ifdef USE_ALPHAHASH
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
#endif`,hp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,up=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pp=`#ifdef USE_AOMAP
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
#endif`,mp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xp=`#ifdef USE_BATCHING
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
#endif`,gp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_p=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mp=`#ifdef USE_IRIDESCENCE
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
#endif`,bp=`#ifdef USE_BUMPMAP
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
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ap=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Cp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ip=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Pp=`#define PI 3.141592653589793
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
} // validated`,Lp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Dp=`vec3 transformedNormal = objectNormal;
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
#endif`,Up=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Np=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Op=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bp="gl_FragColor = linearToOutputTexel( gl_FragColor );",zp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kp=`#ifdef USE_ENVMAP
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
#endif`,Vp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Hp=`#ifdef USE_ENVMAP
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
#endif`,Gp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wp=`#ifdef USE_ENVMAP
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
#endif`,Xp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kp=`#ifdef USE_GRADIENTMAP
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
}`,Jp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$p=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jp=`uniform bool receiveShadow;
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
#endif`,e1=`#ifdef USE_ENVMAP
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
#endif`,t1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,n1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,i1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,s1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,r1=`PhysicalMaterial material;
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
#endif`,o1=`uniform sampler2D dfgLUT;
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
}`,a1=`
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
#endif`,c1=`#if defined( RE_IndirectDiffuse )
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
#endif`,l1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,u1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,p1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,m1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,g1=`#if defined( USE_POINTS_UV )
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
#endif`,_1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,y1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,v1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,M1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,b1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S1=`#ifdef USE_MORPHTARGETS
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
#endif`,T1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,E1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,A1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,I1=`#ifdef USE_NORMALMAP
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
#endif`,P1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,L1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,D1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,U1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,N1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,F1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,O1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,q1=`float getShadowMask() {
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
}`,Y1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Z1=`#ifdef USE_SKINNING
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
#endif`,K1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,J1=`#ifdef USE_SKINNING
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
#endif`,$1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Q1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,j1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,em=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tm=`#ifdef USE_TRANSMISSION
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
#endif`,nm=`#ifdef USE_TRANSMISSION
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
#endif`,im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,om=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,am=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cm=`uniform sampler2D t2D;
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
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fm=`#include <common>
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
}`,pm=`#if DEPTH_PACKING == 3200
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
}`,mm=`#define DISTANCE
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
}`,xm=`#define DISTANCE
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_m=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ym=`uniform float scale;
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
}`,vm=`uniform vec3 diffuse;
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
}`,Mm=`#include <common>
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
}`,bm=`uniform vec3 diffuse;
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
}`,Sm=`#define LAMBERT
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
}`,Tm=`#define LAMBERT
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
}`,wm=`#define MATCAP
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
}`,Em=`#define MATCAP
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
}`,Am=`#define NORMAL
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
}`,Rm=`#define NORMAL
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
}`,Cm=`#define PHONG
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
}`,Im=`#define PHONG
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
}`,Pm=`#define STANDARD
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
}`,Lm=`#define STANDARD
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
}`,Dm=`#define TOON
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
}`,Um=`#define TOON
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
}`,Nm=`uniform float size;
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
}`,Fm=`uniform vec3 diffuse;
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
}`,Om=`#include <common>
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
}`,Bm=`uniform vec3 color;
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
}`,zm=`uniform float rotation;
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
}`,km=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:cp,alphahash_pars_fragment:lp,alphamap_fragment:hp,alphamap_pars_fragment:up,alphatest_fragment:dp,alphatest_pars_fragment:fp,aomap_fragment:pp,aomap_pars_fragment:mp,batching_pars_vertex:xp,batching_vertex:gp,begin_vertex:_p,beginnormal_vertex:yp,bsdfs:vp,iridescence_fragment:Mp,bumpmap_pars_fragment:bp,clipping_planes_fragment:Sp,clipping_planes_pars_fragment:Tp,clipping_planes_pars_vertex:wp,clipping_planes_vertex:Ep,color_fragment:Ap,color_pars_fragment:Rp,color_pars_vertex:Cp,color_vertex:Ip,common:Pp,cube_uv_reflection_fragment:Lp,defaultnormal_vertex:Dp,displacementmap_pars_vertex:Up,displacementmap_vertex:Np,emissivemap_fragment:Fp,emissivemap_pars_fragment:Op,colorspace_fragment:Bp,colorspace_pars_fragment:zp,envmap_fragment:kp,envmap_common_pars_fragment:Vp,envmap_pars_fragment:Hp,envmap_pars_vertex:Gp,envmap_physical_pars_fragment:e1,envmap_vertex:Wp,fog_vertex:Xp,fog_pars_vertex:qp,fog_fragment:Yp,fog_pars_fragment:Zp,gradientmap_pars_fragment:Kp,lightmap_pars_fragment:Jp,lights_lambert_fragment:$p,lights_lambert_pars_fragment:Qp,lights_pars_begin:jp,lights_toon_fragment:t1,lights_toon_pars_fragment:n1,lights_phong_fragment:i1,lights_phong_pars_fragment:s1,lights_physical_fragment:r1,lights_physical_pars_fragment:o1,lights_fragment_begin:a1,lights_fragment_maps:c1,lights_fragment_end:l1,logdepthbuf_fragment:h1,logdepthbuf_pars_fragment:u1,logdepthbuf_pars_vertex:d1,logdepthbuf_vertex:f1,map_fragment:p1,map_pars_fragment:m1,map_particle_fragment:x1,map_particle_pars_fragment:g1,metalnessmap_fragment:_1,metalnessmap_pars_fragment:y1,morphinstance_vertex:v1,morphcolor_vertex:M1,morphnormal_vertex:b1,morphtarget_pars_vertex:S1,morphtarget_vertex:T1,normal_fragment_begin:w1,normal_fragment_maps:E1,normal_pars_fragment:A1,normal_pars_vertex:R1,normal_vertex:C1,normalmap_pars_fragment:I1,clearcoat_normal_fragment_begin:P1,clearcoat_normal_fragment_maps:L1,clearcoat_pars_fragment:D1,iridescence_pars_fragment:U1,opaque_fragment:N1,packing:F1,premultiplied_alpha_fragment:O1,project_vertex:B1,dithering_fragment:z1,dithering_pars_fragment:k1,roughnessmap_fragment:V1,roughnessmap_pars_fragment:H1,shadowmap_pars_fragment:G1,shadowmap_pars_vertex:W1,shadowmap_vertex:X1,shadowmask_pars_fragment:q1,skinbase_vertex:Y1,skinning_pars_vertex:Z1,skinning_vertex:K1,skinnormal_vertex:J1,specularmap_fragment:$1,specularmap_pars_fragment:Q1,tonemapping_fragment:j1,tonemapping_pars_fragment:em,transmission_fragment:tm,transmission_pars_fragment:nm,uv_pars_fragment:im,uv_pars_vertex:sm,uv_vertex:rm,worldpos_vertex:om,background_vert:am,background_frag:cm,backgroundCube_vert:lm,backgroundCube_frag:hm,cube_vert:um,cube_frag:dm,depth_vert:fm,depth_frag:pm,distanceRGBA_vert:mm,distanceRGBA_frag:xm,equirect_vert:gm,equirect_frag:_m,linedashed_vert:ym,linedashed_frag:vm,meshbasic_vert:Mm,meshbasic_frag:bm,meshlambert_vert:Sm,meshlambert_frag:Tm,meshmatcap_vert:wm,meshmatcap_frag:Em,meshnormal_vert:Am,meshnormal_frag:Rm,meshphong_vert:Cm,meshphong_frag:Im,meshphysical_vert:Pm,meshphysical_frag:Lm,meshtoon_vert:Dm,meshtoon_frag:Um,points_vert:Nm,points_frag:Fm,shadow_vert:Om,shadow_frag:Bm,sprite_vert:zm,sprite_frag:km},Pe={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},On={basic:{uniforms:kt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:kt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Fe(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:kt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:kt([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:kt([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Fe(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:kt([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:kt([Pe.points,Pe.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:kt([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:kt([Pe.common,Pe.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:kt([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:kt([Pe.sprite,Pe.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:kt([Pe.common,Pe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:kt([Pe.lights,Pe.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};On.physical={uniforms:kt([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var a0={r:0,b:0,g:0},ns=new Wt,Vm=new Je;function Hm(s,e,t,n,i,r,o){let a=new Fe(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function x(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function g(y){let v=!1,R=x(y);R===null?p(a,c):R&&R.isColor&&(p(R,1),v=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(y,v){let R=x(v);R&&(R.isCubeTexture||R.mapping===Kr)?(h===void 0&&(h=new tt(new fi(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:ts(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,P,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ns.copy(v.backgroundRotation),ns.x*=-1,ns.y*=-1,ns.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Vm.makeRotationFromEuler(ns)),h.material.toneMapped=st.getTransfer(R.colorSpace)!==lt,(u!==R||d!==R.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=R,d=R.version,f=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new tt(new Mn(2,2),new ln({name:"BackgroundMaterial",uniforms:ts(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=st.getTransfer(R.colorSpace)!==lt,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||d!==R.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=R,d=R.version,f=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,v){y.getRGB(a0,Rc(s)),n.buffers.color.setClear(a0.r,a0.g,a0.b,v,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:g,addToRenderList:m,dispose:M}}function Gm(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(S,D,Y,te,ee){let O=!1,k=u(te,Y,D);r!==k&&(r=k,l(r.object)),O=f(S,te,Y,ee),O&&x(S,te,Y,ee),ee!==null&&e.update(ee,s.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,v(S,D,Y,te),ee!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(ee).buffer))}function c(){return s.createVertexArray()}function l(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function u(S,D,Y){let te=Y.wireframe===!0,ee=n[S.id];ee===void 0&&(ee={},n[S.id]=ee);let O=ee[D.id];O===void 0&&(O={},ee[D.id]=O);let k=O[te];return k===void 0&&(k=d(c()),O[te]=k),k}function d(S){let D=[],Y=[],te=[];for(let ee=0;ee<t;ee++)D[ee]=0,Y[ee]=0,te[ee]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:Y,attributeDivisors:te,object:S,attributes:{},index:null}}function f(S,D,Y,te){let ee=r.attributes,O=D.attributes,k=0,ie=Y.getAttributes();for(let X in ie)if(ie[X].location>=0){let de=ee[X],ae=O[X];if(ae===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(ae=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(ae=S.instanceColor)),de===void 0||de.attribute!==ae||ae&&de.data!==ae.data)return!0;k++}return r.attributesNum!==k||r.index!==te}function x(S,D,Y,te){let ee={},O=D.attributes,k=0,ie=Y.getAttributes();for(let X in ie)if(ie[X].location>=0){let de=O[X];de===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(de=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(de=S.instanceColor));let ae={};ae.attribute=de,de&&de.data&&(ae.data=de.data),ee[X]=ae,k++}r.attributes=ee,r.attributesNum=k,r.index=te}function g(){let S=r.newAttributes;for(let D=0,Y=S.length;D<Y;D++)S[D]=0}function m(S){p(S,0)}function p(S,D){let Y=r.newAttributes,te=r.enabledAttributes,ee=r.attributeDivisors;Y[S]=1,te[S]===0&&(s.enableVertexAttribArray(S),te[S]=1),ee[S]!==D&&(s.vertexAttribDivisor(S,D),ee[S]=D)}function M(){let S=r.newAttributes,D=r.enabledAttributes;for(let Y=0,te=D.length;Y<te;Y++)D[Y]!==S[Y]&&(s.disableVertexAttribArray(Y),D[Y]=0)}function y(S,D,Y,te,ee,O,k){k===!0?s.vertexAttribIPointer(S,D,Y,ee,O):s.vertexAttribPointer(S,D,Y,te,ee,O)}function v(S,D,Y,te){g();let ee=te.attributes,O=Y.getAttributes(),k=D.defaultAttributeValues;for(let ie in O){let X=O[ie];if(X.location>=0){let re=ee[ie];if(re===void 0&&(ie==="instanceMatrix"&&S.instanceMatrix&&(re=S.instanceMatrix),ie==="instanceColor"&&S.instanceColor&&(re=S.instanceColor)),re!==void 0){let de=re.normalized,ae=re.itemSize,J=e.get(re);if(J===void 0)continue;let oe=J.buffer,Se=J.type,W=J.bytesPerElement,L=Se===s.INT||Se===s.UNSIGNED_INT||re.gpuType===Ta;if(re.isInterleavedBufferAttribute){let G=re.data,le=G.stride,se=re.offset;if(G.isInstancedInterleavedBuffer){for(let xe=0;xe<X.locationSize;xe++)p(X.location+xe,G.meshPerAttribute);S.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let xe=0;xe<X.locationSize;xe++)m(X.location+xe);s.bindBuffer(s.ARRAY_BUFFER,oe);for(let xe=0;xe<X.locationSize;xe++)y(X.location+xe,ae/X.locationSize,Se,de,le*W,(se+ae/X.locationSize*xe)*W,L)}else{if(re.isInstancedBufferAttribute){for(let G=0;G<X.locationSize;G++)p(X.location+G,re.meshPerAttribute);S.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let G=0;G<X.locationSize;G++)m(X.location+G);s.bindBuffer(s.ARRAY_BUFFER,oe);for(let G=0;G<X.locationSize;G++)y(X.location+G,ae/X.locationSize,Se,de,ae*W,ae/X.locationSize*G*W,L)}}else if(k!==void 0){let de=k[ie];if(de!==void 0)switch(de.length){case 2:s.vertexAttrib2fv(X.location,de);break;case 3:s.vertexAttrib3fv(X.location,de);break;case 4:s.vertexAttrib4fv(X.location,de);break;default:s.vertexAttrib1fv(X.location,de)}}}}M()}function R(){F();for(let S in n){let D=n[S];for(let Y in D){let te=D[Y];for(let ee in te)h(te[ee].object),delete te[ee];delete D[Y]}delete n[S]}}function b(S){if(n[S.id]===void 0)return;let D=n[S.id];for(let Y in D){let te=D[Y];for(let ee in te)h(te[ee].object),delete te[ee];delete D[Y]}delete n[S.id]}function P(S){for(let D in n){let Y=n[D];if(Y[S.id]===void 0)continue;let te=Y[S.id];for(let ee in te)h(te[ee].object),delete te[ee];delete Y[S.id]}}function F(){w(),o=!0,r!==i&&(r=i,l(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:F,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfProgram:P,initAttributes:g,enableAttribute:m,disableUnusedAttributes:M}}function Wm(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let x=0;x<u;x++)f+=h[x];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<l.length;x++)o(l[x],h[x],d[x]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let x=0;for(let g=0;g<u;g++)x+=h[g]*d[g];t.update(x,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Xm(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(P){return!(P!==sn&&n.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let F=P===es&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Sn&&n.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==dn&&!F)}function c(P){if(P==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(ke("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=x>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:R,maxSamples:b}}function qm(s){let e=this,t=null,n=0,i=!1,r=!1,o=new En,a=new $e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||x===null||x.length===0||r&&!m)r?h(null):l();else{let M=r?0:n,y=M*4,v=p.clippingState||null;c.value=v,v=h(x,d,y,f);for(let R=0;R!==y;++R)v[R]=t[R];p.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,x){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=c.value,x!==!0||m===null){let p=f+g*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,v=f;y!==g;++y,v+=4)o.copy(u[y]).applyMatrix4(M,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function Ym(s){let e=new WeakMap;function t(o,a){return a===Ma?o.mapping=$i:a===ba&&(o.mapping=Qi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ma||a===ba)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Yo(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var _i=4,Au=[.125,.215,.35,.446,.526,.582],ss=20,Zm=256,to=new Ki,Ru=new Fe,Dc=null,Uc=0,Nc=0,Fc=!1,Km=new I,l0=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=Km}=r;Dc=this._renderer.getRenderTarget(),Uc=this._renderer.getActiveCubeFace(),Nc=this._renderer.getActiveMipmapLevel(),Fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Iu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Dc,Uc,Nc),this._renderer.xr.enabled=Fc,e.scissorTest=!1,Ys(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$i||e.mapping===Qi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Dc=this._renderer.getRenderTarget(),Uc=this._renderer.getActiveCubeFace(),Nc=this._renderer.getActiveMipmapLevel(),Fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ut,minFilter:Ut,generateMipmaps:!1,type:es,format:sn,colorSpace:Nt,depthBuffer:!1},i=Cu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cu(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Jm(r)),this._blurMaterial=Qm(r,e,t),this._ggxMaterial=$m(r,e,t)}return i}_compileMaterial(e){let t=new tt(new ht,e);this._renderer.compile(t,to)}_sceneToCubeUV(e,t,n,i,r){let c=new At(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Ru),u.toneMapping=ni,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new tt(new fi,new tn({name:"PMREM.Background",side:Xt,depthWrite:!1,depthTest:!1})));let g=this._backgroundBox,m=g.material,p=!1,M=e.background;M?M.isColor&&(m.color.copy(M),e.background=null,p=!0):(m.color.copy(Ru),p=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):v===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));let R=this._cubeSize;Ys(i,v*R,y>2?R:0,R,R),u.setRenderTarget(i),p&&u.render(g,c),u.render(e,c)}u.toneMapping=f,u.autoClear=d,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===$i||e.mapping===Qi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Iu());let r=i?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Ys(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,to)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodMeshes.length;for(let r=1;r<i;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let i=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let c=o.uniforms,l=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(l*l-h*h),d=.05+l*.95,f=u*d,{_lodMax:x}=this,g=this._sizeLods[n],m=3*g*(n>x-_i?n-x+_i:0),p=4*(this._cubeSize-g);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=x-t,Ys(r,m,p,3*g,2*g),i.setRenderTarget(r),i.render(a,to),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=x-n,Ys(e,m,p,3*g,2*g),i.setRenderTarget(e),i.render(a,to)}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&et("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[i];u.material=l;let d=l.uniforms,f=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ss-1),g=r/x,m=isFinite(r)?1+Math.floor(h*g):ss;m>ss&&ke(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ss}`);let p=[],M=0;for(let P=0;P<ss;++P){let F=P/g,w=Math.exp(-F*F/2);p.push(w),P===0?M+=w:P<m&&(M+=2*w)}for(let P=0;P<p.length;P++)p[P]=p[P]/M;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=x,d.mipInt.value=y-n;let v=this._sizeLods[i],R=3*v*(i>y-_i?i-y+_i:0),b=4*(this._cubeSize-v);Ys(t,R,b,3*v,2*v),c.setRenderTarget(t),c.render(u,to)}};function Jm(s){let e=[],t=[],n=[],i=s,r=s-_i+1+Au.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>s-_i?c=Au[o-s+_i-1]:o===0&&(c=0),t.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,x=6,g=3,m=2,p=1,M=new Float32Array(g*x*f),y=new Float32Array(m*x*f),v=new Float32Array(p*x*f);for(let b=0;b<f;b++){let P=b%3*2/3-1,F=b>2?0:-1,w=[P,F,0,P+2/3,F,0,P+2/3,F+1,0,P,F,0,P+2/3,F+1,0,P,F+1,0];M.set(w,g*x*b),y.set(d,m*x*b);let S=[b,b,b,b,b,b];v.set(S,p*x*b)}let R=new ht;R.setAttribute("position",new St(M,g)),R.setAttribute("uv",new St(y,m)),R.setAttribute("faceIndex",new St(v,p)),n.push(new tt(R,null)),i>_i&&i--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Cu(s,e,t){let n=new Pn(s,e,t);return n.texture.mapping=Kr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ys(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function $m(s,e,t){return new ln({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Zm,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:u0(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Qm(s,e,t){let n=new Float32Array(ss),i=new I(0,1,0);return new ln({name:"SphericalGaussianBlur",defines:{n:ss,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:u0(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Iu(){return new ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:u0(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Pu(){return new ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:u0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function u0(){return`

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
	`}function jm(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ma||c===ba,h=c===$i||c===Qi;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new l0(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new l0(s)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function e3(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Cs("WebGLRenderer: "+n+" extension not supported."),i}}}function t3(s,e,t,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],s.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,x=u.attributes.position,g=0;if(f!==null){let M=f.array;g=f.version;for(let y=0,v=M.length;y<v;y+=3){let R=M[y+0],b=M[y+1],P=M[y+2];d.push(R,b,b,P,P,R)}}else if(x!==void 0){let M=x.array;g=x.version;for(let y=0,v=M.length/3-1;y<v;y+=3){let R=y+0,b=y+1,P=y+2;d.push(R,b,b,P,P,R)}}else return;let m=new(Ec(d)?yr:Bi)(d,1);m.version=g;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function n3(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,x){x!==0&&(s.drawElementsInstanced(n,f,r,d*o,x),t.update(f,n,x))}function h(d,f,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,x);let m=0;for(let p=0;p<x;p++)m+=f[p];t.update(m,n,1)}function u(d,f,x,g){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,g,0,x);let p=0;for(let M=0;M<x;M++)p+=f[M]*g[M];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function i3(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:et("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function s3(s,e,t){let n=new WeakMap,i=new at;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let w=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],y=0;f===!0&&(y=1),x===!0&&(y=2),g===!0&&(y=3);let v=a.attributes.position.count*y,R=1;v>e.maxTextureSize&&(R=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let b=new Float32Array(v*R*4*u),P=new gr(b,v,R,u);P.type=dn,P.needsUpdate=!0;let F=y*4;for(let S=0;S<u;S++){let D=m[S],Y=p[S],te=M[S],ee=v*R*4*S;for(let O=0;O<D.count;O++){let k=O*F;f===!0&&(i.fromBufferAttribute(D,O),b[ee+k+0]=i.x,b[ee+k+1]=i.y,b[ee+k+2]=i.z,b[ee+k+3]=0),x===!0&&(i.fromBufferAttribute(Y,O),b[ee+k+4]=i.x,b[ee+k+5]=i.y,b[ee+k+6]=i.z,b[ee+k+7]=0),g===!0&&(i.fromBufferAttribute(te,O),b[ee+k+8]=i.x,b[ee+k+9]=i.y,b[ee+k+10]=i.z,b[ee+k+11]=te.itemSize===4?i.w:1)}}d={count:u,texture:P,size:new Me(v,R)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let g=0;g<l.length;g++)f+=l[g];let x=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",x),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function r3(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Ju=new Rt,Lu=new Er(1,1),$u=new gr,Qu=new Xo,ju=new Mr,Du=[],Uu=[],Nu=new Float32Array(16),Fu=new Float32Array(9),Ou=new Float32Array(4);function Ks(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Du[i];if(r===void 0&&(r=new Float32Array(i),Du[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function It(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Pt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function d0(s,e){let t=Uu[e];t===void 0&&(t=new Int32Array(e),Uu[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function o3(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function a3(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;s.uniform2fv(this.addr,e),Pt(t,e)}}function c3(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;s.uniform3fv(this.addr,e),Pt(t,e)}}function l3(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;s.uniform4fv(this.addr,e),Pt(t,e)}}function h3(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(It(t,n))return;Ou.set(n),s.uniformMatrix2fv(this.addr,!1,Ou),Pt(t,n)}}function u3(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(It(t,n))return;Fu.set(n),s.uniformMatrix3fv(this.addr,!1,Fu),Pt(t,n)}}function d3(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(It(t,n))return;Nu.set(n),s.uniformMatrix4fv(this.addr,!1,Nu),Pt(t,n)}}function f3(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function p3(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;s.uniform2iv(this.addr,e),Pt(t,e)}}function m3(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;s.uniform3iv(this.addr,e),Pt(t,e)}}function x3(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;s.uniform4iv(this.addr,e),Pt(t,e)}}function g3(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function _3(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;s.uniform2uiv(this.addr,e),Pt(t,e)}}function y3(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;s.uniform3uiv(this.addr,e),Pt(t,e)}}function v3(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;s.uniform4uiv(this.addr,e),Pt(t,e)}}function M3(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Lu.compareFunction=Sc,r=Lu):r=Ju,t.setTexture2D(e||r,i)}function b3(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Qu,i)}function S3(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||ju,i)}function T3(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||$u,i)}function w3(s){switch(s){case 5126:return o3;case 35664:return a3;case 35665:return c3;case 35666:return l3;case 35674:return h3;case 35675:return u3;case 35676:return d3;case 5124:case 35670:return f3;case 35667:case 35671:return p3;case 35668:case 35672:return m3;case 35669:case 35673:return x3;case 5125:return g3;case 36294:return _3;case 36295:return y3;case 36296:return v3;case 35678:case 36198:case 36298:case 36306:case 35682:return M3;case 35679:case 36299:case 36307:return b3;case 35680:case 36300:case 36308:case 36293:return S3;case 36289:case 36303:case 36311:case 36292:return T3}}function E3(s,e){s.uniform1fv(this.addr,e)}function A3(s,e){let t=Ks(e,this.size,2);s.uniform2fv(this.addr,t)}function R3(s,e){let t=Ks(e,this.size,3);s.uniform3fv(this.addr,t)}function C3(s,e){let t=Ks(e,this.size,4);s.uniform4fv(this.addr,t)}function I3(s,e){let t=Ks(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function P3(s,e){let t=Ks(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function L3(s,e){let t=Ks(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function D3(s,e){s.uniform1iv(this.addr,e)}function U3(s,e){s.uniform2iv(this.addr,e)}function N3(s,e){s.uniform3iv(this.addr,e)}function F3(s,e){s.uniform4iv(this.addr,e)}function O3(s,e){s.uniform1uiv(this.addr,e)}function B3(s,e){s.uniform2uiv(this.addr,e)}function z3(s,e){s.uniform3uiv(this.addr,e)}function k3(s,e){s.uniform4uiv(this.addr,e)}function V3(s,e,t){let n=this.cache,i=e.length,r=d0(t,i);It(n,r)||(s.uniform1iv(this.addr,r),Pt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Ju,r[o])}function H3(s,e,t){let n=this.cache,i=e.length,r=d0(t,i);It(n,r)||(s.uniform1iv(this.addr,r),Pt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Qu,r[o])}function G3(s,e,t){let n=this.cache,i=e.length,r=d0(t,i);It(n,r)||(s.uniform1iv(this.addr,r),Pt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||ju,r[o])}function W3(s,e,t){let n=this.cache,i=e.length,r=d0(t,i);It(n,r)||(s.uniform1iv(this.addr,r),Pt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||$u,r[o])}function X3(s){switch(s){case 5126:return E3;case 35664:return A3;case 35665:return R3;case 35666:return C3;case 35674:return I3;case 35675:return P3;case 35676:return L3;case 5124:case 35670:return D3;case 35667:case 35671:return U3;case 35668:case 35672:return N3;case 35669:case 35673:return F3;case 5125:return O3;case 36294:return B3;case 36295:return z3;case 36296:return k3;case 35678:case 36198:case 36298:case 36306:case 35682:return V3;case 35679:case 36299:case 36307:return H3;case 35680:case 36300:case 36308:case 36293:return G3;case 36289:case 36303:case 36311:case 36292:return W3}}var Bc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=w3(t.type)}},zc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=X3(t.type)}},kc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Oc=/(\w+)(\])?(\[|\.)?/g;function Bu(s,e){s.seq.push(e),s.map[e.id]=e}function q3(s,e,t){let n=s.name,i=n.length;for(Oc.lastIndex=0;;){let r=Oc.exec(n),o=Oc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Bu(t,l===void 0?new Bc(a,s,e):new zc(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new kc(a),Bu(t,u)),t=u}}}var Zs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);q3(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function zu(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Y3=37297,Z3=0;function K3(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var ku=new $e;function J3(s){st._getMatrix(ku,st.workingColorSpace,s);let e=`mat3( ${ku.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(s)){case pr:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Vu(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+K3(s.getShaderSource(e),a)}else return r}function $3(s,e){let t=J3(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Q3(s,e){let t;switch(e){case Jh:t="Linear";break;case $h:t="Reinhard";break;case Qh:t="Cineon";break;case va:t="ACESFilmic";break;case eu:t="AgX";break;case tu:t="Neutral";break;case jh:t="Custom";break;default:ke("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var c0=new I;function j3(){st.getLuminanceCoefficients(c0);let s=c0.x.toFixed(4),e=c0.y.toFixed(4),t=c0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e2(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(no).join(`
`)}function t2(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function n2(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function no(s){return s!==""}function Hu(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Gu(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var i2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vc(s){return s.replace(i2,r2)}var s2=new Map;function r2(s,e){let t=je[e];if(t===void 0){let n=s2.get(e);if(n!==void 0)t=je[n],ke('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Vc(t)}var o2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wu(s){return s.replace(o2,a2)}function a2(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Xu(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function c2(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Zr?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Ch?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Nn&&(e="SHADOWMAP_TYPE_VSM"),e}function l2(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case $i:case Qi:e="ENVMAP_TYPE_CUBE";break;case Kr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function h2(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Qi&&(e="ENVMAP_MODE_REFRACTION"),e}function u2(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case fc:e="ENVMAP_BLENDING_MULTIPLY";break;case Zh:e="ENVMAP_BLENDING_MIX";break;case Kh:e="ENVMAP_BLENDING_ADD";break}return e}function d2(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function f2(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=c2(t),l=l2(t),h=h2(t),u=u2(t),d=d2(t),f=e2(t),x=t2(r),g=i.createProgram(),m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(no).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(no).join(`
`),p.length>0&&(p+=`
`)):(m=[Xu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(no).join(`
`),p=[Xu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ni?"#define TONE_MAPPING":"",t.toneMapping!==ni?je.tonemapping_pars_fragment:"",t.toneMapping!==ni?Q3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,$3("linearToOutputTexel",t.outputColorSpace),j3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(no).join(`
`)),o=Vc(o),o=Hu(o,t),o=Gu(o,t),a=Vc(a),a=Hu(a,t),a=Gu(a,t),o=Wu(o),a=Wu(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===wc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=M+m+o,v=M+p+a,R=zu(i,i.VERTEX_SHADER,y),b=zu(i,i.FRAGMENT_SHADER,v);i.attachShader(g,R),i.attachShader(g,b),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function P(D){if(s.debug.checkShaderErrors){let Y=i.getProgramInfoLog(g)||"",te=i.getShaderInfoLog(R)||"",ee=i.getShaderInfoLog(b)||"",O=Y.trim(),k=te.trim(),ie=ee.trim(),X=!0,re=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(X=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,R,b);else{let de=Vu(i,R,"vertex"),ae=Vu(i,b,"fragment");et("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+O+`
`+de+`
`+ae)}else O!==""?ke("WebGLProgram: Program Info Log:",O):(k===""||ie==="")&&(re=!1);re&&(D.diagnostics={runnable:X,programLog:O,vertexShader:{log:k,prefix:m},fragmentShader:{log:ie,prefix:p}})}i.deleteShader(R),i.deleteShader(b),F=new Zs(i,g),w=n2(i,g)}let F;this.getUniforms=function(){return F===void 0&&P(this),F};let w;this.getAttributes=function(){return w===void 0&&P(this),w};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(g,Y3)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Z3++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=R,this.fragmentShader=b,this}var p2=0,Hc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gc(e),t.set(e,n)),n}},Gc=class{constructor(e){this.id=p2++,this.code=e,this.usedTimes=0}};function m2(s,e,t,n,i,r,o){let a=new _r,c=new Hc,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,S,D,Y,te){let ee=Y.fog,O=te.geometry,k=w.isMeshStandardMaterial?Y.environment:null,ie=(w.isMeshStandardMaterial?t:e).get(w.envMap||k),X=ie&&ie.mapping===Kr?ie.image.height:null,re=x[w.type];w.precision!==null&&(f=i.getMaxPrecision(w.precision),f!==w.precision&&ke("WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let de=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ae=de!==void 0?de.length:0,J=0;O.morphAttributes.position!==void 0&&(J=1),O.morphAttributes.normal!==void 0&&(J=2),O.morphAttributes.color!==void 0&&(J=3);let oe,Se,W,L;if(re){let ut=On[re];oe=ut.vertexShader,Se=ut.fragmentShader}else oe=w.vertexShader,Se=w.fragmentShader,c.update(w),W=c.getVertexShaderID(w),L=c.getFragmentShaderID(w);let G=s.getRenderTarget(),le=s.state.buffers.depth.getReversed(),se=te.isInstancedMesh===!0,xe=te.isBatchedMesh===!0,fe=!!w.map,me=!!w.matcap,pe=!!ie,K=!!w.aoMap,E=!!w.lightMap,U=!!w.bumpMap,C=!!w.normalMap,N=!!w.displacementMap,z=!!w.emissiveMap,H=!!w.metalnessMap,$=!!w.roughnessMap,he=w.anisotropy>0,T=w.clearcoat>0,_=w.dispersion>0,V=w.iridescence>0,ne=w.sheen>0,q=w.transmission>0,Z=he&&!!w.anisotropyMap,ve=T&&!!w.clearcoatMap,be=T&&!!w.clearcoatNormalMap,De=T&&!!w.clearcoatRoughnessMap,Ie=V&&!!w.iridescenceMap,ge=V&&!!w.iridescenceThicknessMap,ye=ne&&!!w.sheenColorMap,Ue=ne&&!!w.sheenRoughnessMap,Oe=!!w.specularMap,Ce=!!w.specularColorMap,Ve=!!w.specularIntensityMap,B=q&&!!w.transmissionMap,Re=q&&!!w.thicknessMap,Ee=!!w.gradientMap,Ae=!!w.alphaMap,Te=w.alphaTest>0,_e=!!w.alphaHash,Be=!!w.extensions,Ze=ni;w.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Ze=s.toneMapping);let xt={shaderID:re,shaderType:w.type,shaderName:w.name,vertexShader:oe,fragmentShader:Se,defines:w.defines,customVertexShaderID:W,customFragmentShaderID:L,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:xe,batchingColor:xe&&te._colorsTexture!==null,instancing:se,instancingColor:se&&te.instanceColor!==null,instancingMorph:se&&te.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:G===null?s.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Nt,alphaToCoverage:!!w.alphaToCoverage,map:fe,matcap:me,envMap:pe,envMapMode:pe&&ie.mapping,envMapCubeUVHeight:X,aoMap:K,lightMap:E,bumpMap:U,normalMap:C,displacementMap:d&&N,emissiveMap:z,normalMapObjectSpace:C&&w.normalMapType===lu,normalMapTangentSpace:C&&w.normalMapType===bc,metalnessMap:H,roughnessMap:$,anisotropy:he,anisotropyMap:Z,clearcoat:T,clearcoatMap:ve,clearcoatNormalMap:be,clearcoatRoughnessMap:De,dispersion:_,iridescence:V,iridescenceMap:Ie,iridescenceThicknessMap:ge,sheen:ne,sheenColorMap:ye,sheenRoughnessMap:Ue,specularMap:Oe,specularColorMap:Ce,specularIntensityMap:Ve,transmission:q,transmissionMap:B,thicknessMap:Re,gradientMap:Ee,opaque:w.transparent===!1&&w.blending===Li&&w.alphaToCoverage===!1,alphaMap:Ae,alphaTest:Te,alphaHash:_e,combine:w.combine,mapUv:fe&&g(w.map.channel),aoMapUv:K&&g(w.aoMap.channel),lightMapUv:E&&g(w.lightMap.channel),bumpMapUv:U&&g(w.bumpMap.channel),normalMapUv:C&&g(w.normalMap.channel),displacementMapUv:N&&g(w.displacementMap.channel),emissiveMapUv:z&&g(w.emissiveMap.channel),metalnessMapUv:H&&g(w.metalnessMap.channel),roughnessMapUv:$&&g(w.roughnessMap.channel),anisotropyMapUv:Z&&g(w.anisotropyMap.channel),clearcoatMapUv:ve&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:be&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&g(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&g(w.sheenRoughnessMap.channel),specularMapUv:Oe&&g(w.specularMap.channel),specularColorMapUv:Ce&&g(w.specularColorMap.channel),specularIntensityMapUv:Ve&&g(w.specularIntensityMap.channel),transmissionMapUv:B&&g(w.transmissionMap.channel),thicknessMapUv:Re&&g(w.thicknessMap.channel),alphaMapUv:Ae&&g(w.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(C||he),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:te.isPoints===!0&&!!O.attributes.uv&&(fe||Ae),fog:!!ee,useFog:w.fog===!0,fogExp2:!!ee&&ee.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:le,skinning:te.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:J,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ze,decodeVideoTexture:fe&&w.map.isVideoTexture===!0&&st.getTransfer(w.map.colorSpace)===lt,decodeVideoTextureEmissive:z&&w.emissiveMap.isVideoTexture===!0&&st.getTransfer(w.emissiveMap.colorSpace)===lt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Jt,flipSided:w.side===Xt,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Be&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&w.extensions.multiDraw===!0||xe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return xt.vertexUv1s=l.has(1),xt.vertexUv2s=l.has(2),xt.vertexUv3s=l.has(3),l.clear(),xt}function p(w){let S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(let D in w.defines)S.push(D),S.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(M(S,w),y(S,w),S.push(s.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function M(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function y(w,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){let S=x[w.type],D;if(S){let Y=On[S];D=vu.clone(Y.uniforms)}else D=w.uniforms;return D}function R(w,S){let D;for(let Y=0,te=h.length;Y<te;Y++){let ee=h[Y];if(ee.cacheKey===S){D=ee,++D.usedTimes;break}}return D===void 0&&(D=new f2(s,S,w,r),h.push(D)),D}function b(w){if(--w.usedTimes===0){let S=h.indexOf(w);h[S]=h[h.length-1],h.pop(),w.destroy()}}function P(w){c.remove(w)}function F(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:R,releaseProgram:b,releaseShaderCache:P,programs:h,dispose:F}}function x2(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function g2(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function qu(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Yu(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,x,g,m){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=x,p.renderOrder=u.renderOrder,p.z=g,p.group=m),e++,p}function a(u,d,f,x,g,m){let p=o(u,d,f,x,g,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function c(u,d,f,x,g,m){let p=o(u,d,f,x,g,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||g2),n.length>1&&n.sort(d||qu),i.length>1&&i.sort(d||qu)}function h(){for(let u=e,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function _2(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Yu,s.set(n,[o])):i>=r.length?(o=new Yu,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function y2(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Fe};break;case"SpotLight":t={position:new I,direction:new I,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new I,halfWidth:new I,halfHeight:new I};break}return s[e.id]=t,t}}}function v2(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var M2=0;function b2(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function S2(s){let e=new y2,t=v2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);let i=new I,r=new Je,o=new Je;function a(l){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,x=0,g=0,m=0,p=0,M=0,y=0,v=0,R=0,b=0,P=0;l.sort(b2);for(let w=0,S=l.length;w<S;w++){let D=l[w],Y=D.color,te=D.intensity,ee=D.distance,O=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=Y.r*te,u+=Y.g*te,d+=Y.b*te;else if(D.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(D.sh.coefficients[k],te);P++}else if(D.isDirectionalLight){let k=e.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ie=D.shadow,X=t.get(D);X.shadowIntensity=ie.intensity,X.shadowBias=ie.bias,X.shadowNormalBias=ie.normalBias,X.shadowRadius=ie.radius,X.shadowMapSize=ie.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=O,n.directionalShadowMatrix[f]=D.shadow.matrix,M++}n.directional[f]=k,f++}else if(D.isSpotLight){let k=e.get(D);k.position.setFromMatrixPosition(D.matrixWorld),k.color.copy(Y).multiplyScalar(te),k.distance=ee,k.coneCos=Math.cos(D.angle),k.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),k.decay=D.decay,n.spot[g]=k;let ie=D.shadow;if(D.map&&(n.spotLightMap[R]=D.map,R++,ie.updateMatrices(D),D.castShadow&&b++),n.spotLightMatrix[g]=ie.matrix,D.castShadow){let X=t.get(D);X.shadowIntensity=ie.intensity,X.shadowBias=ie.bias,X.shadowNormalBias=ie.normalBias,X.shadowRadius=ie.radius,X.shadowMapSize=ie.mapSize,n.spotShadow[g]=X,n.spotShadowMap[g]=O,v++}g++}else if(D.isRectAreaLight){let k=e.get(D);k.color.copy(Y).multiplyScalar(te),k.halfWidth.set(D.width*.5,0,0),k.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=k,m++}else if(D.isPointLight){let k=e.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),k.distance=D.distance,k.decay=D.decay,D.castShadow){let ie=D.shadow,X=t.get(D);X.shadowIntensity=ie.intensity,X.shadowBias=ie.bias,X.shadowNormalBias=ie.normalBias,X.shadowRadius=ie.radius,X.shadowMapSize=ie.mapSize,X.shadowCameraNear=ie.camera.near,X.shadowCameraFar=ie.camera.far,n.pointShadow[x]=X,n.pointShadowMap[x]=O,n.pointShadowMatrix[x]=D.shadow.matrix,y++}n.point[x]=k,x++}else if(D.isHemisphereLight){let k=e.get(D);k.skyColor.copy(D.color).multiplyScalar(te),k.groundColor.copy(D.groundColor).multiplyScalar(te),n.hemi[p]=k,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let F=n.hash;(F.directionalLength!==f||F.pointLength!==x||F.spotLength!==g||F.rectAreaLength!==m||F.hemiLength!==p||F.numDirectionalShadows!==M||F.numPointShadows!==y||F.numSpotShadows!==v||F.numSpotMaps!==R||F.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=m,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+R-b,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=P,F.directionalLength=f,F.pointLength=x,F.spotLength=g,F.rectAreaLength=m,F.hemiLength=p,F.numDirectionalShadows=M,F.numPointShadows=y,F.numSpotShadows=v,F.numSpotMaps=R,F.numLightProbes=P,n.version=M2++)}function c(l,h){let u=0,d=0,f=0,x=0,g=0,m=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){let y=l[p];if(y.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(y.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let v=n.rectArea[x];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let v=n.hemi[g];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:n}}function Zu(s){let e=new S2(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function T2(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Zu(s),e.set(i,[a])):r>=o.length?(a=new Zu(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var w2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E2=`uniform sampler2D shadow_pass;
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
}`;function A2(s,e,t){let n=new Ns,i=new Me,r=new Me,o=new at,a=new ia({depthPacking:cu}),c=new sa,l={},h=t.maxTextureSize,u={[vn]:Xt,[Xt]:vn,[Jt]:Jt},d=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:w2,fragmentShader:E2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new ht;x.setAttribute("position",new St(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new tt(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zr;let p=this.type;this.render=function(b,P,F){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let w=s.getRenderTarget(),S=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),Y=s.state;Y.setBlending(Fn),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let te=p!==Nn&&this.type===Nn,ee=p===Nn&&this.type!==Nn;for(let O=0,k=b.length;O<k;O++){let ie=b[O],X=ie.shadow;if(X===void 0){ke("WebGLShadowMap:",ie,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);let re=X.getFrameExtents();if(i.multiply(re),r.copy(X.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/re.x),i.x=r.x*re.x,X.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/re.y),i.y=r.y*re.y,X.mapSize.y=r.y)),X.map===null||te===!0||ee===!0){let ae=this.type!==Nn?{minFilter:Dt,magFilter:Dt}:{};X.map!==null&&X.map.dispose(),X.map=new Pn(i.x,i.y,ae),X.map.texture.name=ie.name+".shadowMap",X.camera.updateProjectionMatrix()}s.setRenderTarget(X.map),s.clear();let de=X.getViewportCount();for(let ae=0;ae<de;ae++){let J=X.getViewport(ae);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),Y.viewport(o),X.updateMatrices(ie,ae),n=X.getFrustum(),v(P,F,X.camera,ie,this.type)}X.isPointLightShadow!==!0&&this.type===Nn&&M(X,F),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(w,S,D)};function M(b,P){let F=e.update(g);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Pn(i.x,i.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(P,null,F,d,g,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(P,null,F,f,g,null)}function y(b,P,F,w){let S=null,D=F.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)S=D;else if(S=F.isPointLight===!0?c:a,s.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let Y=S.uuid,te=P.uuid,ee=l[Y];ee===void 0&&(ee={},l[Y]=ee);let O=ee[te];O===void 0&&(O=S.clone(),ee[te]=O,P.addEventListener("dispose",R)),S=O}if(S.visible=P.visible,S.wireframe=P.wireframe,w===Nn?S.side=P.shadowSide!==null?P.shadowSide:P.side:S.side=P.shadowSide!==null?P.shadowSide:u[P.side],S.alphaMap=P.alphaMap,S.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,S.map=P.map,S.clipShadows=P.clipShadows,S.clippingPlanes=P.clippingPlanes,S.clipIntersection=P.clipIntersection,S.displacementMap=P.displacementMap,S.displacementScale=P.displacementScale,S.displacementBias=P.displacementBias,S.wireframeLinewidth=P.wireframeLinewidth,S.linewidth=P.linewidth,F.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let Y=s.properties.get(S);Y.light=F}return S}function v(b,P,F,w,S){if(b.visible===!1)return;if(b.layers.test(P.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===Nn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,b.matrixWorld);let te=e.update(b),ee=b.material;if(Array.isArray(ee)){let O=te.groups;for(let k=0,ie=O.length;k<ie;k++){let X=O[k],re=ee[X.materialIndex];if(re&&re.visible){let de=y(b,re,w,S);b.onBeforeShadow(s,b,P,F,te,de,X),s.renderBufferDirect(F,null,te,de,b,X),b.onAfterShadow(s,b,P,F,te,de,X)}}}else if(ee.visible){let O=y(b,ee,w,S);b.onBeforeShadow(s,b,P,F,te,O,null),s.renderBufferDirect(F,null,te,O,b,null),b.onAfterShadow(s,b,P,F,te,O,null)}}let Y=b.children;for(let te=0,ee=Y.length;te<ee;te++)v(Y[te],P,F,w,S)}function R(b){b.target.removeEventListener("dispose",R);for(let F in l){let w=l[F],S=b.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}var R2={[fa]:pa,[ma]:_a,[xa]:ya,[Di]:ga,[pa]:fa,[_a]:ma,[ya]:xa,[ga]:Di};function C2(s,e){function t(){let B=!1,Re=new at,Ee=null,Ae=new at(0,0,0,0);return{setMask:function(Te){Ee!==Te&&!B&&(s.colorMask(Te,Te,Te,Te),Ee=Te)},setLocked:function(Te){B=Te},setClear:function(Te,_e,Be,Ze,xt){xt===!0&&(Te*=Ze,_e*=Ze,Be*=Ze),Re.set(Te,_e,Be,Ze),Ae.equals(Re)===!1&&(s.clearColor(Te,_e,Be,Ze),Ae.copy(Re))},reset:function(){B=!1,Ee=null,Ae.set(-1,0,0,0)}}}function n(){let B=!1,Re=!1,Ee=null,Ae=null,Te=null;return{setReversed:function(_e){if(Re!==_e){let Be=e.get("EXT_clip_control");_e?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),Re=_e;let Ze=Te;Te=null,this.setClear(Ze)}},getReversed:function(){return Re},setTest:function(_e){_e?G(s.DEPTH_TEST):le(s.DEPTH_TEST)},setMask:function(_e){Ee!==_e&&!B&&(s.depthMask(_e),Ee=_e)},setFunc:function(_e){if(Re&&(_e=R2[_e]),Ae!==_e){switch(_e){case fa:s.depthFunc(s.NEVER);break;case pa:s.depthFunc(s.ALWAYS);break;case ma:s.depthFunc(s.LESS);break;case Di:s.depthFunc(s.LEQUAL);break;case xa:s.depthFunc(s.EQUAL);break;case ga:s.depthFunc(s.GEQUAL);break;case _a:s.depthFunc(s.GREATER);break;case ya:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ae=_e}},setLocked:function(_e){B=_e},setClear:function(_e){Te!==_e&&(Re&&(_e=1-_e),s.clearDepth(_e),Te=_e)},reset:function(){B=!1,Ee=null,Ae=null,Te=null,Re=!1}}}function i(){let B=!1,Re=null,Ee=null,Ae=null,Te=null,_e=null,Be=null,Ze=null,xt=null;return{setTest:function(ut){B||(ut?G(s.STENCIL_TEST):le(s.STENCIL_TEST))},setMask:function(ut){Re!==ut&&!B&&(s.stencilMask(ut),Re=ut)},setFunc:function(ut,wn,pn){(Ee!==ut||Ae!==wn||Te!==pn)&&(s.stencilFunc(ut,wn,pn),Ee=ut,Ae=wn,Te=pn)},setOp:function(ut,wn,pn){(_e!==ut||Be!==wn||Ze!==pn)&&(s.stencilOp(ut,wn,pn),_e=ut,Be=wn,Ze=pn)},setLocked:function(ut){B=ut},setClear:function(ut){xt!==ut&&(s.clearStencil(ut),xt=ut)},reset:function(){B=!1,Re=null,Ee=null,Ae=null,Te=null,_e=null,Be=null,Ze=null,xt=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],x=null,g=!1,m=null,p=null,M=null,y=null,v=null,R=null,b=null,P=new Fe(0,0,0),F=0,w=!1,S=null,D=null,Y=null,te=null,ee=null,O=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,ie=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(X)[1]),k=ie>=1):X.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),k=ie>=2);let re=null,de={},ae=s.getParameter(s.SCISSOR_BOX),J=s.getParameter(s.VIEWPORT),oe=new at().fromArray(ae),Se=new at().fromArray(J);function W(B,Re,Ee,Ae){let Te=new Uint8Array(4),_e=s.createTexture();s.bindTexture(B,_e),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Be=0;Be<Ee;Be++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(Re,0,s.RGBA,1,1,Ae,0,s.RGBA,s.UNSIGNED_BYTE,Te):s.texImage2D(Re+Be,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Te);return _e}let L={};L[s.TEXTURE_2D]=W(s.TEXTURE_2D,s.TEXTURE_2D,1),L[s.TEXTURE_CUBE_MAP]=W(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),L[s.TEXTURE_2D_ARRAY]=W(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),L[s.TEXTURE_3D]=W(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),G(s.DEPTH_TEST),o.setFunc(Di),U(!1),C(lc),G(s.CULL_FACE),K(Fn);function G(B){h[B]!==!0&&(s.enable(B),h[B]=!0)}function le(B){h[B]!==!1&&(s.disable(B),h[B]=!1)}function se(B,Re){return u[B]!==Re?(s.bindFramebuffer(B,Re),u[B]=Re,B===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=Re),B===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=Re),!0):!1}function xe(B,Re){let Ee=f,Ae=!1;if(B){Ee=d.get(Re),Ee===void 0&&(Ee=[],d.set(Re,Ee));let Te=B.textures;if(Ee.length!==Te.length||Ee[0]!==s.COLOR_ATTACHMENT0){for(let _e=0,Be=Te.length;_e<Be;_e++)Ee[_e]=s.COLOR_ATTACHMENT0+_e;Ee.length=Te.length,Ae=!0}}else Ee[0]!==s.BACK&&(Ee[0]=s.BACK,Ae=!0);Ae&&s.drawBuffers(Ee)}function fe(B){return x!==B?(s.useProgram(B),x=B,!0):!1}let me={[di]:s.FUNC_ADD,[Ph]:s.FUNC_SUBTRACT,[Lh]:s.FUNC_REVERSE_SUBTRACT};me[Dh]=s.MIN,me[Uh]=s.MAX;let pe={[Nh]:s.ZERO,[Fh]:s.ONE,[Oh]:s.SRC_COLOR,[ko]:s.SRC_ALPHA,[Gh]:s.SRC_ALPHA_SATURATE,[Vh]:s.DST_COLOR,[zh]:s.DST_ALPHA,[Bh]:s.ONE_MINUS_SRC_COLOR,[Vo]:s.ONE_MINUS_SRC_ALPHA,[Hh]:s.ONE_MINUS_DST_COLOR,[kh]:s.ONE_MINUS_DST_ALPHA,[Wh]:s.CONSTANT_COLOR,[Xh]:s.ONE_MINUS_CONSTANT_COLOR,[qh]:s.CONSTANT_ALPHA,[Yh]:s.ONE_MINUS_CONSTANT_ALPHA};function K(B,Re,Ee,Ae,Te,_e,Be,Ze,xt,ut){if(B===Fn){g===!0&&(le(s.BLEND),g=!1);return}if(g===!1&&(G(s.BLEND),g=!0),B!==Ih){if(B!==m||ut!==w){if((p!==di||v!==di)&&(s.blendEquation(s.FUNC_ADD),p=di,v=di),ut)switch(B){case Li:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case hc:s.blendFunc(s.ONE,s.ONE);break;case uc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case dc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:et("WebGLState: Invalid blending: ",B);break}else switch(B){case Li:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case hc:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case uc:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dc:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",B);break}M=null,y=null,R=null,b=null,P.set(0,0,0),F=0,m=B,w=ut}return}Te=Te||Re,_e=_e||Ee,Be=Be||Ae,(Re!==p||Te!==v)&&(s.blendEquationSeparate(me[Re],me[Te]),p=Re,v=Te),(Ee!==M||Ae!==y||_e!==R||Be!==b)&&(s.blendFuncSeparate(pe[Ee],pe[Ae],pe[_e],pe[Be]),M=Ee,y=Ae,R=_e,b=Be),(Ze.equals(P)===!1||xt!==F)&&(s.blendColor(Ze.r,Ze.g,Ze.b,xt),P.copy(Ze),F=xt),m=B,w=!1}function E(B,Re){B.side===Jt?le(s.CULL_FACE):G(s.CULL_FACE);let Ee=B.side===Xt;Re&&(Ee=!Ee),U(Ee),B.blending===Li&&B.transparent===!1?K(Fn):K(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Ae=B.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),z(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?G(s.SAMPLE_ALPHA_TO_COVERAGE):le(s.SAMPLE_ALPHA_TO_COVERAGE)}function U(B){S!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),S=B)}function C(B){B!==Ah?(G(s.CULL_FACE),B!==D&&(B===lc?s.cullFace(s.BACK):B===Rh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):le(s.CULL_FACE),D=B}function N(B){B!==Y&&(k&&s.lineWidth(B),Y=B)}function z(B,Re,Ee){B?(G(s.POLYGON_OFFSET_FILL),(te!==Re||ee!==Ee)&&(s.polygonOffset(Re,Ee),te=Re,ee=Ee)):le(s.POLYGON_OFFSET_FILL)}function H(B){B?G(s.SCISSOR_TEST):le(s.SCISSOR_TEST)}function $(B){B===void 0&&(B=s.TEXTURE0+O-1),re!==B&&(s.activeTexture(B),re=B)}function he(B,Re,Ee){Ee===void 0&&(re===null?Ee=s.TEXTURE0+O-1:Ee=re);let Ae=de[Ee];Ae===void 0&&(Ae={type:void 0,texture:void 0},de[Ee]=Ae),(Ae.type!==B||Ae.texture!==Re)&&(re!==Ee&&(s.activeTexture(Ee),re=Ee),s.bindTexture(B,Re||L[B]),Ae.type=B,Ae.texture=Re)}function T(){let B=de[re];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function _(){try{s.compressedTexImage2D(...arguments)}catch(B){B("WebGLState:",B)}}function V(){try{s.compressedTexImage3D(...arguments)}catch(B){B("WebGLState:",B)}}function ne(){try{s.texSubImage2D(...arguments)}catch(B){B("WebGLState:",B)}}function q(){try{s.texSubImage3D(...arguments)}catch(B){B("WebGLState:",B)}}function Z(){try{s.compressedTexSubImage2D(...arguments)}catch(B){B("WebGLState:",B)}}function ve(){try{s.compressedTexSubImage3D(...arguments)}catch(B){B("WebGLState:",B)}}function be(){try{s.texStorage2D(...arguments)}catch(B){B("WebGLState:",B)}}function De(){try{s.texStorage3D(...arguments)}catch(B){B("WebGLState:",B)}}function Ie(){try{s.texImage2D(...arguments)}catch(B){B("WebGLState:",B)}}function ge(){try{s.texImage3D(...arguments)}catch(B){B("WebGLState:",B)}}function ye(B){oe.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),oe.copy(B))}function Ue(B){Se.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),Se.copy(B))}function Oe(B,Re){let Ee=l.get(Re);Ee===void 0&&(Ee=new WeakMap,l.set(Re,Ee));let Ae=Ee.get(B);Ae===void 0&&(Ae=s.getUniformBlockIndex(Re,B.name),Ee.set(B,Ae))}function Ce(B,Re){let Ae=l.get(Re).get(B);c.get(Re)!==Ae&&(s.uniformBlockBinding(Re,Ae,B.__bindingPointIndex),c.set(Re,Ae))}function Ve(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},re=null,de={},u={},d=new WeakMap,f=[],x=null,g=!1,m=null,p=null,M=null,y=null,v=null,R=null,b=null,P=new Fe(0,0,0),F=0,w=!1,S=null,D=null,Y=null,te=null,ee=null,oe.set(0,0,s.canvas.width,s.canvas.height),Se.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:G,disable:le,bindFramebuffer:se,drawBuffers:xe,useProgram:fe,setBlending:K,setMaterial:E,setFlipSided:U,setCullFace:C,setLineWidth:N,setPolygonOffset:z,setScissorTest:H,activeTexture:$,bindTexture:he,unbindTexture:T,compressedTexImage2D:_,compressedTexImage3D:V,texImage2D:Ie,texImage3D:ge,updateUBOMapping:Oe,uniformBlockBinding:Ce,texStorage2D:be,texStorage3D:De,texSubImage2D:ne,texSubImage3D:q,compressedTexSubImage2D:Z,compressedTexSubImage3D:ve,scissor:ye,viewport:Ue,reset:Ve}}function I2(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Me,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(T,_){return f?new OffscreenCanvas(T,_):As("canvas")}function g(T,_,V){let ne=1,q=he(T);if((q.width>V||q.height>V)&&(ne=V/Math.max(q.width,q.height)),ne<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let Z=Math.floor(ne*q.width),ve=Math.floor(ne*q.height);u===void 0&&(u=x(Z,ve));let be=_?x(Z,ve):u;return be.width=Z,be.height=ve,be.getContext("2d").drawImage(T,0,0,Z,ve),ke("WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+Z+"x"+ve+")."),be}else return"data"in T&&ke("WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){s.generateMipmap(T)}function M(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(T,_,V,ne,q=!1){if(T!==null){if(s[T]!==void 0)return s[T];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Z=_;if(_===s.RED&&(V===s.FLOAT&&(Z=s.R32F),V===s.HALF_FLOAT&&(Z=s.R16F),V===s.UNSIGNED_BYTE&&(Z=s.R8)),_===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(Z=s.R8UI),V===s.UNSIGNED_SHORT&&(Z=s.R16UI),V===s.UNSIGNED_INT&&(Z=s.R32UI),V===s.BYTE&&(Z=s.R8I),V===s.SHORT&&(Z=s.R16I),V===s.INT&&(Z=s.R32I)),_===s.RG&&(V===s.FLOAT&&(Z=s.RG32F),V===s.HALF_FLOAT&&(Z=s.RG16F),V===s.UNSIGNED_BYTE&&(Z=s.RG8)),_===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(Z=s.RG8UI),V===s.UNSIGNED_SHORT&&(Z=s.RG16UI),V===s.UNSIGNED_INT&&(Z=s.RG32UI),V===s.BYTE&&(Z=s.RG8I),V===s.SHORT&&(Z=s.RG16I),V===s.INT&&(Z=s.RG32I)),_===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),V===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),V===s.UNSIGNED_INT&&(Z=s.RGB32UI),V===s.BYTE&&(Z=s.RGB8I),V===s.SHORT&&(Z=s.RGB16I),V===s.INT&&(Z=s.RGB32I)),_===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),V===s.UNSIGNED_INT&&(Z=s.RGBA32UI),V===s.BYTE&&(Z=s.RGBA8I),V===s.SHORT&&(Z=s.RGBA16I),V===s.INT&&(Z=s.RGBA32I)),_===s.RGB&&(V===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),V===s.UNSIGNED_INT_10F_11F_11F_REV&&(Z=s.R11F_G11F_B10F)),_===s.RGBA){let ve=q?pr:st.getTransfer(ne);V===s.FLOAT&&(Z=s.RGBA32F),V===s.HALF_FLOAT&&(Z=s.RGBA16F),V===s.UNSIGNED_BYTE&&(Z=ve===lt?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function v(T,_){let V;return T?_===null||_===gi||_===Ws?V=s.DEPTH24_STENCIL8:_===dn?V=s.DEPTH32F_STENCIL8:_===Gs&&(V=s.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===gi||_===Ws?V=s.DEPTH_COMPONENT24:_===dn?V=s.DEPTH_COMPONENT32F:_===Gs&&(V=s.DEPTH_COMPONENT16),V}function R(T,_){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Dt&&T.minFilter!==Ut?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function b(T){let _=T.target;_.removeEventListener("dispose",b),F(_),_.isVideoTexture&&h.delete(_)}function P(T){let _=T.target;_.removeEventListener("dispose",P),S(_)}function F(T){let _=n.get(T);if(_.__webglInit===void 0)return;let V=T.source,ne=d.get(V);if(ne){let q=ne[_.__cacheKey];q.usedTimes--,q.usedTimes===0&&w(T),Object.keys(ne).length===0&&d.delete(V)}n.remove(T)}function w(T){let _=n.get(T);s.deleteTexture(_.__webglTexture);let V=T.source,ne=d.get(V);delete ne[_.__cacheKey],o.memory.textures--}function S(T){let _=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(_.__webglFramebuffer[ne]))for(let q=0;q<_.__webglFramebuffer[ne].length;q++)s.deleteFramebuffer(_.__webglFramebuffer[ne][q]);else s.deleteFramebuffer(_.__webglFramebuffer[ne]);_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer[ne])}else{if(Array.isArray(_.__webglFramebuffer))for(let ne=0;ne<_.__webglFramebuffer.length;ne++)s.deleteFramebuffer(_.__webglFramebuffer[ne]);else s.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&s.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let ne=0;ne<_.__webglColorRenderbuffer.length;ne++)_.__webglColorRenderbuffer[ne]&&s.deleteRenderbuffer(_.__webglColorRenderbuffer[ne]);_.__webglDepthRenderbuffer&&s.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let V=T.textures;for(let ne=0,q=V.length;ne<q;ne++){let Z=n.get(V[ne]);Z.__webglTexture&&(s.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(V[ne])}n.remove(T)}let D=0;function Y(){D=0}function te(){let T=D;return T>=i.maxTextures&&ke("WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+i.maxTextures),D+=1,T}function ee(T){let _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function O(T,_){let V=n.get(T);if(T.isVideoTexture&&H(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&V.__version!==T.version){let ne=T.image;if(ne===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{L(V,T,_);return}}else T.isExternalTexture&&(V.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+_)}function k(T,_){let V=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&V.__version!==T.version){L(V,T,_);return}else T.isExternalTexture&&(V.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+_)}function ie(T,_){let V=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&V.__version!==T.version){L(V,T,_);return}t.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+_)}function X(T,_){let V=n.get(T);if(T.version>0&&V.__version!==T.version){G(V,T,_);return}t.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+_)}let re={[Cn]:s.REPEAT,[an]:s.CLAMP_TO_EDGE,[ws]:s.MIRRORED_REPEAT},de={[Dt]:s.NEAREST,[Sa]:s.NEAREST_MIPMAP_NEAREST,[ji]:s.NEAREST_MIPMAP_LINEAR,[Ut]:s.LINEAR,[Hs]:s.LINEAR_MIPMAP_NEAREST,[bn]:s.LINEAR_MIPMAP_LINEAR},ae={[hu]:s.NEVER,[xu]:s.ALWAYS,[uu]:s.LESS,[Sc]:s.LEQUAL,[du]:s.EQUAL,[mu]:s.GEQUAL,[fu]:s.GREATER,[pu]:s.NOTEQUAL};function J(T,_){if(_.type===dn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Ut||_.magFilter===Hs||_.magFilter===ji||_.magFilter===bn||_.minFilter===Ut||_.minFilter===Hs||_.minFilter===ji||_.minFilter===bn)&&ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,re[_.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,re[_.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,re[_.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,de[_.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,de[_.minFilter]),_.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,ae[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Dt||_.minFilter!==ji&&_.minFilter!==bn||_.type===dn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");s.texParameterf(T,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,i.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function oe(T,_){let V=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",b));let ne=_.source,q=d.get(ne);q===void 0&&(q={},d.set(ne,q));let Z=ee(_);if(Z!==T.__cacheKey){q[Z]===void 0&&(q[Z]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,V=!0),q[Z].usedTimes++;let ve=q[T.__cacheKey];ve!==void 0&&(q[T.__cacheKey].usedTimes--,ve.usedTimes===0&&w(_)),T.__cacheKey=Z,T.__webglTexture=q[Z].texture}return V}function Se(T,_,V){return Math.floor(Math.floor(T/V)/_)}function W(T,_,V,ne){let Z=T.updateRanges;if(Z.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,_.width,_.height,V,ne,_.data);else{Z.sort((ge,ye)=>ge.start-ye.start);let ve=0;for(let ge=1;ge<Z.length;ge++){let ye=Z[ve],Ue=Z[ge],Oe=ye.start+ye.count,Ce=Se(Ue.start,_.width,4),Ve=Se(ye.start,_.width,4);Ue.start<=Oe+1&&Ce===Ve&&Se(Ue.start+Ue.count-1,_.width,4)===Ce?ye.count=Math.max(ye.count,Ue.start+Ue.count-ye.start):(++ve,Z[ve]=Ue)}Z.length=ve+1;let be=s.getParameter(s.UNPACK_ROW_LENGTH),De=s.getParameter(s.UNPACK_SKIP_PIXELS),Ie=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,_.width);for(let ge=0,ye=Z.length;ge<ye;ge++){let Ue=Z[ge],Oe=Math.floor(Ue.start/4),Ce=Math.ceil(Ue.count/4),Ve=Oe%_.width,B=Math.floor(Oe/_.width),Re=Ce,Ee=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ve),s.pixelStorei(s.UNPACK_SKIP_ROWS,B),t.texSubImage2D(s.TEXTURE_2D,0,Ve,B,Re,Ee,V,ne,_.data)}T.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,be),s.pixelStorei(s.UNPACK_SKIP_PIXELS,De),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ie)}}function L(T,_,V){let ne=s.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ne=s.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ne=s.TEXTURE_3D);let q=oe(T,_),Z=_.source;t.bindTexture(ne,T.__webglTexture,s.TEXTURE0+V);let ve=n.get(Z);if(Z.version!==ve.__version||q===!0){t.activeTexture(s.TEXTURE0+V);let be=st.getPrimaries(st.workingColorSpace),De=_.colorSpace===ii?null:st.getPrimaries(_.colorSpace),Ie=_.colorSpace===ii||be===De?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let ge=g(_.image,!1,i.maxTextureSize);ge=$(_,ge);let ye=r.convert(_.format,_.colorSpace),Ue=r.convert(_.type),Oe=y(_.internalFormat,ye,Ue,_.colorSpace,_.isVideoTexture);J(ne,_);let Ce,Ve=_.mipmaps,B=_.isVideoTexture!==!0,Re=ve.__version===void 0||q===!0,Ee=Z.dataReady,Ae=R(_,ge);if(_.isDepthTexture)Oe=v(_.format===Xs,_.type),Re&&(B?t.texStorage2D(s.TEXTURE_2D,1,Oe,ge.width,ge.height):t.texImage2D(s.TEXTURE_2D,0,Oe,ge.width,ge.height,0,ye,Ue,null));else if(_.isDataTexture)if(Ve.length>0){B&&Re&&t.texStorage2D(s.TEXTURE_2D,Ae,Oe,Ve[0].width,Ve[0].height);for(let Te=0,_e=Ve.length;Te<_e;Te++)Ce=Ve[Te],B?Ee&&t.texSubImage2D(s.TEXTURE_2D,Te,0,0,Ce.width,Ce.height,ye,Ue,Ce.data):t.texImage2D(s.TEXTURE_2D,Te,Oe,Ce.width,Ce.height,0,ye,Ue,Ce.data);_.generateMipmaps=!1}else B?(Re&&t.texStorage2D(s.TEXTURE_2D,Ae,Oe,ge.width,ge.height),Ee&&W(_,ge,ye,Ue)):t.texImage2D(s.TEXTURE_2D,0,Oe,ge.width,ge.height,0,ye,Ue,ge.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){B&&Re&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ae,Oe,Ve[0].width,Ve[0].height,ge.depth);for(let Te=0,_e=Ve.length;Te<_e;Te++)if(Ce=Ve[Te],_.format!==sn)if(ye!==null)if(B){if(Ee)if(_.layerUpdates.size>0){let Be=Lc(Ce.width,Ce.height,_.format,_.type);for(let Ze of _.layerUpdates){let xt=Ce.data.subarray(Ze*Be/Ce.data.BYTES_PER_ELEMENT,(Ze+1)*Be/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Te,0,0,Ze,Ce.width,Ce.height,1,ye,xt)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Te,0,0,0,Ce.width,Ce.height,ge.depth,ye,Ce.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Te,Oe,Ce.width,Ce.height,ge.depth,0,Ce.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?Ee&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Te,0,0,0,Ce.width,Ce.height,ge.depth,ye,Ue,Ce.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Te,Oe,Ce.width,Ce.height,ge.depth,0,ye,Ue,Ce.data)}else{B&&Re&&t.texStorage2D(s.TEXTURE_2D,Ae,Oe,Ve[0].width,Ve[0].height);for(let Te=0,_e=Ve.length;Te<_e;Te++)Ce=Ve[Te],_.format!==sn?ye!==null?B?Ee&&t.compressedTexSubImage2D(s.TEXTURE_2D,Te,0,0,Ce.width,Ce.height,ye,Ce.data):t.compressedTexImage2D(s.TEXTURE_2D,Te,Oe,Ce.width,Ce.height,0,Ce.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?Ee&&t.texSubImage2D(s.TEXTURE_2D,Te,0,0,Ce.width,Ce.height,ye,Ue,Ce.data):t.texImage2D(s.TEXTURE_2D,Te,Oe,Ce.width,Ce.height,0,ye,Ue,Ce.data)}else if(_.isDataArrayTexture)if(B){if(Re&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ae,Oe,ge.width,ge.height,ge.depth),Ee)if(_.layerUpdates.size>0){let Te=Lc(ge.width,ge.height,_.format,_.type);for(let _e of _.layerUpdates){let Be=ge.data.subarray(_e*Te/ge.data.BYTES_PER_ELEMENT,(_e+1)*Te/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,_e,ge.width,ge.height,1,ye,Ue,Be)}_.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,ye,Ue,ge.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Oe,ge.width,ge.height,ge.depth,0,ye,Ue,ge.data);else if(_.isData3DTexture)B?(Re&&t.texStorage3D(s.TEXTURE_3D,Ae,Oe,ge.width,ge.height,ge.depth),Ee&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,ye,Ue,ge.data)):t.texImage3D(s.TEXTURE_3D,0,Oe,ge.width,ge.height,ge.depth,0,ye,Ue,ge.data);else if(_.isFramebufferTexture){if(Re)if(B)t.texStorage2D(s.TEXTURE_2D,Ae,Oe,ge.width,ge.height);else{let Te=ge.width,_e=ge.height;for(let Be=0;Be<Ae;Be++)t.texImage2D(s.TEXTURE_2D,Be,Oe,Te,_e,0,ye,Ue,null),Te>>=1,_e>>=1}}else if(Ve.length>0){if(B&&Re){let Te=he(Ve[0]);t.texStorage2D(s.TEXTURE_2D,Ae,Oe,Te.width,Te.height)}for(let Te=0,_e=Ve.length;Te<_e;Te++)Ce=Ve[Te],B?Ee&&t.texSubImage2D(s.TEXTURE_2D,Te,0,0,ye,Ue,Ce):t.texImage2D(s.TEXTURE_2D,Te,Oe,ye,Ue,Ce);_.generateMipmaps=!1}else if(B){if(Re){let Te=he(ge);t.texStorage2D(s.TEXTURE_2D,Ae,Oe,Te.width,Te.height)}Ee&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ye,Ue,ge)}else t.texImage2D(s.TEXTURE_2D,0,Oe,ye,Ue,ge);m(_)&&p(ne),ve.__version=Z.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function G(T,_,V){if(_.image.length!==6)return;let ne=oe(T,_),q=_.source;t.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+V);let Z=n.get(q);if(q.version!==Z.__version||ne===!0){t.activeTexture(s.TEXTURE0+V);let ve=st.getPrimaries(st.workingColorSpace),be=_.colorSpace===ii?null:st.getPrimaries(_.colorSpace),De=_.colorSpace===ii||ve===be?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let Ie=_.isCompressedTexture||_.image[0].isCompressedTexture,ge=_.image[0]&&_.image[0].isDataTexture,ye=[];for(let _e=0;_e<6;_e++)!Ie&&!ge?ye[_e]=g(_.image[_e],!0,i.maxCubemapSize):ye[_e]=ge?_.image[_e].image:_.image[_e],ye[_e]=$(_,ye[_e]);let Ue=ye[0],Oe=r.convert(_.format,_.colorSpace),Ce=r.convert(_.type),Ve=y(_.internalFormat,Oe,Ce,_.colorSpace),B=_.isVideoTexture!==!0,Re=Z.__version===void 0||ne===!0,Ee=q.dataReady,Ae=R(_,Ue);J(s.TEXTURE_CUBE_MAP,_);let Te;if(Ie){B&&Re&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ae,Ve,Ue.width,Ue.height);for(let _e=0;_e<6;_e++){Te=ye[_e].mipmaps;for(let Be=0;Be<Te.length;Be++){let Ze=Te[Be];_.format!==sn?Oe!==null?B?Ee&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Be,0,0,Ze.width,Ze.height,Oe,Ze.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Be,Ve,Ze.width,Ze.height,0,Ze.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Be,0,0,Ze.width,Ze.height,Oe,Ce,Ze.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Be,Ve,Ze.width,Ze.height,0,Oe,Ce,Ze.data)}}}else{if(Te=_.mipmaps,B&&Re){Te.length>0&&Ae++;let _e=he(ye[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ae,Ve,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(ge){B?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ye[_e].width,ye[_e].height,Oe,Ce,ye[_e].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Ve,ye[_e].width,ye[_e].height,0,Oe,Ce,ye[_e].data);for(let Be=0;Be<Te.length;Be++){let xt=Te[Be].image[_e].image;B?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Be+1,0,0,xt.width,xt.height,Oe,Ce,xt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Be+1,Ve,xt.width,xt.height,0,Oe,Ce,xt.data)}}else{B?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Oe,Ce,ye[_e]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Ve,Oe,Ce,ye[_e]);for(let Be=0;Be<Te.length;Be++){let Ze=Te[Be];B?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Be+1,0,0,Oe,Ce,Ze.image[_e]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Be+1,Ve,Oe,Ce,Ze.image[_e])}}}m(_)&&p(s.TEXTURE_CUBE_MAP),Z.__version=q.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function le(T,_,V,ne,q,Z){let ve=r.convert(V.format,V.colorSpace),be=r.convert(V.type),De=y(V.internalFormat,ve,be,V.colorSpace),Ie=n.get(_),ge=n.get(V);if(ge.__renderTarget=_,!Ie.__hasExternalTextures){let ye=Math.max(1,_.width>>Z),Ue=Math.max(1,_.height>>Z);q===s.TEXTURE_3D||q===s.TEXTURE_2D_ARRAY?t.texImage3D(q,Z,De,ye,Ue,_.depth,0,ve,be,null):t.texImage2D(q,Z,De,ye,Ue,0,ve,be,null)}t.bindFramebuffer(s.FRAMEBUFFER,T),z(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ne,q,ge.__webglTexture,0,N(_)):(q===s.TEXTURE_2D||q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ne,q,ge.__webglTexture,Z),t.bindFramebuffer(s.FRAMEBUFFER,null)}function se(T,_,V){if(s.bindRenderbuffer(s.RENDERBUFFER,T),_.depthBuffer){let ne=_.depthTexture,q=ne&&ne.isDepthTexture?ne.type:null,Z=v(_.stencilBuffer,q),ve=_.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=N(_);z(_)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,be,Z,_.width,_.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,be,Z,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,Z,_.width,_.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ve,s.RENDERBUFFER,T)}else{let ne=_.textures;for(let q=0;q<ne.length;q++){let Z=ne[q],ve=r.convert(Z.format,Z.colorSpace),be=r.convert(Z.type),De=y(Z.internalFormat,ve,be,Z.colorSpace),Ie=N(_);V&&z(_)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ie,De,_.width,_.height):z(_)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ie,De,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,De,_.width,_.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function xe(T,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=n.get(_.depthTexture);ne.__renderTarget=_,(!ne.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),O(_.depthTexture,0);let q=ne.__webglTexture,Z=N(_);if(_.depthTexture.format===Es)z(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,q,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,q,0);else if(_.depthTexture.format===Xs)z(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,q,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,q,0);else throw new Error("Unknown depthTexture format")}function fe(T){let _=n.get(T),V=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){let ne=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ne){let q=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ne.removeEventListener("dispose",q)};ne.addEventListener("dispose",q),_.__depthDisposeCallback=q}_.__boundDepthTexture=ne}if(T.depthTexture&&!_.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let ne=T.texture.mipmaps;ne&&ne.length>0?xe(_.__webglFramebuffer[0],T):xe(_.__webglFramebuffer,T)}else if(V){_.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[ne]),_.__webglDepthbuffer[ne]===void 0)_.__webglDepthbuffer[ne]=s.createRenderbuffer(),se(_.__webglDepthbuffer[ne],T,!1);else{let q=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=_.__webglDepthbuffer[ne];s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,q,s.RENDERBUFFER,Z)}}else{let ne=T.texture.mipmaps;if(ne&&ne.length>0?t.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=s.createRenderbuffer(),se(_.__webglDepthbuffer,T,!1);else{let q=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=_.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,q,s.RENDERBUFFER,Z)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function me(T,_,V){let ne=n.get(T);_!==void 0&&le(ne.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&fe(T)}function pe(T){let _=T.texture,V=n.get(T),ne=n.get(_);T.addEventListener("dispose",P);let q=T.textures,Z=T.isWebGLCubeRenderTarget===!0,ve=q.length>1;if(ve||(ne.__webglTexture===void 0&&(ne.__webglTexture=s.createTexture()),ne.__version=_.version,o.memory.textures++),Z){V.__webglFramebuffer=[];for(let be=0;be<6;be++)if(_.mipmaps&&_.mipmaps.length>0){V.__webglFramebuffer[be]=[];for(let De=0;De<_.mipmaps.length;De++)V.__webglFramebuffer[be][De]=s.createFramebuffer()}else V.__webglFramebuffer[be]=s.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){V.__webglFramebuffer=[];for(let be=0;be<_.mipmaps.length;be++)V.__webglFramebuffer[be]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(ve)for(let be=0,De=q.length;be<De;be++){let Ie=n.get(q[be]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=s.createTexture(),o.memory.textures++)}if(T.samples>0&&z(T)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let be=0;be<q.length;be++){let De=q[be];V.__webglColorRenderbuffer[be]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[be]);let Ie=r.convert(De.format,De.colorSpace),ge=r.convert(De.type),ye=y(De.internalFormat,Ie,ge,De.colorSpace,T.isXRRenderTarget===!0),Ue=N(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ue,ye,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.RENDERBUFFER,V.__webglColorRenderbuffer[be])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),se(V.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Z){t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture),J(s.TEXTURE_CUBE_MAP,_);for(let be=0;be<6;be++)if(_.mipmaps&&_.mipmaps.length>0)for(let De=0;De<_.mipmaps.length;De++)le(V.__webglFramebuffer[be][De],T,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+be,De);else le(V.__webglFramebuffer[be],T,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);m(_)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let be=0,De=q.length;be<De;be++){let Ie=q[be],ge=n.get(Ie),ye=s.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ye=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ye,ge.__webglTexture),J(ye,Ie),le(V.__webglFramebuffer,T,Ie,s.COLOR_ATTACHMENT0+be,ye,0),m(Ie)&&p(ye)}t.unbindTexture()}else{let be=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(be=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(be,ne.__webglTexture),J(be,_),_.mipmaps&&_.mipmaps.length>0)for(let De=0;De<_.mipmaps.length;De++)le(V.__webglFramebuffer[De],T,_,s.COLOR_ATTACHMENT0,be,De);else le(V.__webglFramebuffer,T,_,s.COLOR_ATTACHMENT0,be,0);m(_)&&p(be),t.unbindTexture()}T.depthBuffer&&fe(T)}function K(T){let _=T.textures;for(let V=0,ne=_.length;V<ne;V++){let q=_[V];if(m(q)){let Z=M(T),ve=n.get(q).__webglTexture;t.bindTexture(Z,ve),p(Z),t.unbindTexture()}}}let E=[],U=[];function C(T){if(T.samples>0){if(z(T)===!1){let _=T.textures,V=T.width,ne=T.height,q=s.COLOR_BUFFER_BIT,Z=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=n.get(T),be=_.length>1;if(be)for(let Ie=0;Ie<_.length;Ie++)t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer);let De=T.texture.mipmaps;De&&De.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Ie=0;Ie<_.length;Ie++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(q|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(q|=s.STENCIL_BUFFER_BIT)),be){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ve.__webglColorRenderbuffer[Ie]);let ge=n.get(_[Ie]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ge,0)}s.blitFramebuffer(0,0,V,ne,0,0,V,ne,q,s.NEAREST),c===!0&&(E.length=0,U.length=0,E.push(s.COLOR_ATTACHMENT0+Ie),T.depthBuffer&&T.resolveDepthBuffer===!1&&(E.push(Z),U.push(Z),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,U)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,E))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),be)for(let Ie=0;Ie<_.length;Ie++){t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.RENDERBUFFER,ve.__webglColorRenderbuffer[Ie]);let ge=n.get(_[Ie]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.TEXTURE_2D,ge,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){let _=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[_])}}}function N(T){return Math.min(i.maxSamples,T.samples)}function z(T){let _=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function H(T){let _=o.render.frame;h.get(T)!==_&&(h.set(T,_),T.update())}function $(T,_){let V=T.colorSpace,ne=T.format,q=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||V!==Nt&&V!==ii&&(st.getTransfer(V)===lt?(ne!==sn||q!==Sn)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",V)),_}function he(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=te,this.resetTextureUnits=Y,this.setTexture2D=O,this.setTexture2DArray=k,this.setTexture3D=ie,this.setTextureCube=X,this.rebindTextures=me,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=C,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=le,this.useMultisampledRTT=z}function P2(s,e){function t(n,i=ii){let r,o=st.getTransfer(i);if(n===Sn)return s.UNSIGNED_BYTE;if(n===wa)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ea)return s.UNSIGNED_SHORT_5_5_5_1;if(n===gc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===_c)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===mc)return s.BYTE;if(n===xc)return s.SHORT;if(n===Gs)return s.UNSIGNED_SHORT;if(n===Ta)return s.INT;if(n===gi)return s.UNSIGNED_INT;if(n===dn)return s.FLOAT;if(n===es)return s.HALF_FLOAT;if(n===yc)return s.ALPHA;if(n===vc)return s.RGB;if(n===sn)return s.RGBA;if(n===Es)return s.DEPTH_COMPONENT;if(n===Xs)return s.DEPTH_STENCIL;if(n===Aa)return s.RED;if(n===Ra)return s.RED_INTEGER;if(n===Ca)return s.RG;if(n===Ia)return s.RG_INTEGER;if(n===Pa)return s.RGBA_INTEGER;if(n===Jr||n===$r||n===Qr||n===jr)if(o===lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===La||n===Da||n===Ua||n===Na)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===La)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Da)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ua)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Na)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fa||n===Oa||n===Ba)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fa||n===Oa)return o===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ba)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===za||n===ka||n===Va||n===Ha||n===Ga||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===Ka||n===Ja||n===$a||n===Qa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===za)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ka)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Va)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ha)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ga)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wa)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xa)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qa)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ya)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Za)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ka)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ja)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$a)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qa)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ja||n===e0||n===t0)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ja)return o===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===e0)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===t0)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===n0||n===i0||n===s0||n===r0)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===n0)return r.COMPRESSED_RED_RGTC1_EXT;if(n===i0)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===s0)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===r0)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ws?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var L2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D2=`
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

}`,Wc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ar(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ln({vertexShader:L2,fragmentShader:D2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new Mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xc=class extends In{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,x=null,g=typeof XRWebGLBinding<"u",m=new Wc,p={},M=t.getContextAttributes(),y=null,v=null,R=[],b=[],P=new Me,F=null,w=new At;w.viewport=new at;let S=new At;S.viewport=new at;let D=[w,S],Y=new ha,te=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let G=R[L];return G===void 0&&(G=new Ps,R[L]=G),G.getTargetRaySpace()},this.getControllerGrip=function(L){let G=R[L];return G===void 0&&(G=new Ps,R[L]=G),G.getGripSpace()},this.getHand=function(L){let G=R[L];return G===void 0&&(G=new Ps,R[L]=G),G.getHandSpace()};function O(L){let G=b.indexOf(L.inputSource);if(G===-1)return;let le=R[G];le!==void 0&&(le.update(L.inputSource,L.frame,l||o),le.dispatchEvent({type:L.type,data:L.inputSource}))}function k(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",ie);for(let L=0;L<R.length;L++){let G=b[L];G!==null&&(b[L]=null,R[L].disconnect(G))}te=null,ee=null,m.reset();for(let L in p)delete p[L];e.setRenderTarget(y),f=null,d=null,u=null,i=null,v=null,W.stop(),n.isPresenting=!1,e.setPixelRatio(F),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){r=L,n.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){a=L,n.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(L){l=L},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(L){if(i=L,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",k),i.addEventListener("inputsourceschange",ie),M.xrCompatible!==!0&&await t.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(P),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,se=null,xe=null;M.depth&&(xe=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=M.stencil?Xs:Es,se=M.stencil?Ws:gi);let fe={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(fe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Pn(d.textureWidth,d.textureHeight,{format:sn,type:Sn,depthTexture:new Er(d.textureWidth,d.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let le={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,le),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Pn(f.framebufferWidth,f.framebufferHeight,{format:sn,type:Sn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),W.setContext(i),W.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ie(L){for(let G=0;G<L.removed.length;G++){let le=L.removed[G],se=b.indexOf(le);se>=0&&(b[se]=null,R[se].disconnect(le))}for(let G=0;G<L.added.length;G++){let le=L.added[G],se=b.indexOf(le);if(se===-1){for(let fe=0;fe<R.length;fe++)if(fe>=b.length){b.push(le),se=fe;break}else if(b[fe]===null){b[fe]=le,se=fe;break}if(se===-1)break}let xe=R[se];xe&&xe.connect(le)}}let X=new I,re=new I;function de(L,G,le){X.setFromMatrixPosition(G.matrixWorld),re.setFromMatrixPosition(le.matrixWorld);let se=X.distanceTo(re),xe=G.projectionMatrix.elements,fe=le.projectionMatrix.elements,me=xe[14]/(xe[10]-1),pe=xe[14]/(xe[10]+1),K=(xe[9]+1)/xe[5],E=(xe[9]-1)/xe[5],U=(xe[8]-1)/xe[0],C=(fe[8]+1)/fe[0],N=me*U,z=me*C,H=se/(-U+C),$=H*-U;if(G.matrixWorld.decompose(L.position,L.quaternion,L.scale),L.translateX($),L.translateZ(H),L.matrixWorld.compose(L.position,L.quaternion,L.scale),L.matrixWorldInverse.copy(L.matrixWorld).invert(),xe[10]===-1)L.projectionMatrix.copy(G.projectionMatrix),L.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{let he=me+H,T=pe+H,_=N-$,V=z+(se-$),ne=K*pe/T*he,q=E*pe/T*he;L.projectionMatrix.makePerspective(_,V,ne,q,he,T),L.projectionMatrixInverse.copy(L.projectionMatrix).invert()}}function ae(L,G){G===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(G.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(i===null)return;let G=L.near,le=L.far;m.texture!==null&&(m.depthNear>0&&(G=m.depthNear),m.depthFar>0&&(le=m.depthFar)),Y.near=S.near=w.near=G,Y.far=S.far=w.far=le,(te!==Y.near||ee!==Y.far)&&(i.updateRenderState({depthNear:Y.near,depthFar:Y.far}),te=Y.near,ee=Y.far),Y.layers.mask=L.layers.mask|6,w.layers.mask=Y.layers.mask&3,S.layers.mask=Y.layers.mask&5;let se=L.parent,xe=Y.cameras;ae(Y,se);for(let fe=0;fe<xe.length;fe++)ae(xe[fe],se);xe.length===2?de(Y,w,S):Y.projectionMatrix.copy(w.projectionMatrix),J(L,Y,se)};function J(L,G,le){le===null?L.matrix.copy(G.matrixWorld):(L.matrix.copy(le.matrixWorld),L.matrix.invert(),L.matrix.multiply(G.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(G.projectionMatrix),L.projectionMatrixInverse.copy(G.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=Fi*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(L){c=L,d!==null&&(d.fixedFoveation=L),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=L)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(Y)},this.getCameraTexture=function(L){return p[L]};let oe=null;function Se(L,G){if(h=G.getViewerPose(l||o),x=G,h!==null){let le=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let se=!1;le.length!==Y.cameras.length&&(Y.cameras.length=0,se=!0);for(let pe=0;pe<le.length;pe++){let K=le[pe],E=null;if(f!==null)E=f.getViewport(K);else{let C=u.getViewSubImage(d,K);E=C.viewport,pe===0&&(e.setRenderTargetTextures(v,C.colorTexture,C.depthStencilTexture),e.setRenderTarget(v))}let U=D[pe];U===void 0&&(U=new At,U.layers.enable(pe),U.viewport=new at,D[pe]=U),U.matrix.fromArray(K.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.projectionMatrix.fromArray(K.projectionMatrix),U.projectionMatrixInverse.copy(U.projectionMatrix).invert(),U.viewport.set(E.x,E.y,E.width,E.height),pe===0&&(Y.matrix.copy(U.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),se===!0&&Y.cameras.push(U)}let xe=i.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let pe=u.getDepthInformation(le[0]);pe&&pe.isValid&&pe.texture&&m.init(pe,i.renderState)}if(xe&&xe.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let pe=0;pe<le.length;pe++){let K=le[pe].camera;if(K){let E=p[K];E||(E=new Ar,p[K]=E);let U=u.getCameraImage(K);E.sourceTexture=U}}}}for(let le=0;le<R.length;le++){let se=b[le],xe=R[le];se!==null&&xe!==void 0&&xe.update(se,G,l||o)}oe&&oe(L,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),x=null}let W=new Ku;W.setAnimationLoop(Se),this.setAnimationLoop=function(L){oe=L},this.dispose=function(){}}},is=new Wt,U2=new Je;function N2(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Rc(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,M,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,M,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Xt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Xt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),y=M.envMap,v=M.envMapRotation;y&&(m.envMap.value=y,is.copy(v),is.x*=-1,is.y*=-1,is.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),m.envMapRotation.value.setFromMatrix4(U2.makeRotationFromEuler(is)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function F2(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,y){let v=y.program;n.uniformBlockBinding(M,v)}function l(M,y){let v=i[M.id];v===void 0&&(x(M),v=h(M),i[M.id]=v,M.addEventListener("dispose",m));let R=y.program;n.updateUBOMapping(M,R);let b=e.render.frame;r[M.id]!==b&&(d(M),r[M.id]=b)}function h(M){let y=u();M.__bindingPointIndex=y;let v=s.createBuffer(),R=M.__size,b=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,R,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,v),v}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return et("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let y=i[M.id],v=M.uniforms,R=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let b=0,P=v.length;b<P;b++){let F=Array.isArray(v[b])?v[b]:[v[b]];for(let w=0,S=F.length;w<S;w++){let D=F[w];if(f(D,b,w,R)===!0){let Y=D.__offset,te=Array.isArray(D.value)?D.value:[D.value],ee=0;for(let O=0;O<te.length;O++){let k=te[O],ie=g(k);typeof k=="number"||typeof k=="boolean"?(D.__data[0]=k,s.bufferSubData(s.UNIFORM_BUFFER,Y+ee,D.__data)):k.isMatrix3?(D.__data[0]=k.elements[0],D.__data[1]=k.elements[1],D.__data[2]=k.elements[2],D.__data[3]=0,D.__data[4]=k.elements[3],D.__data[5]=k.elements[4],D.__data[6]=k.elements[5],D.__data[7]=0,D.__data[8]=k.elements[6],D.__data[9]=k.elements[7],D.__data[10]=k.elements[8],D.__data[11]=0):(k.toArray(D.__data,ee),ee+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,Y,D.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(M,y,v,R){let b=M.value,P=y+"_"+v;if(R[P]===void 0)return typeof b=="number"||typeof b=="boolean"?R[P]=b:R[P]=b.clone(),!0;{let F=R[P];if(typeof b=="number"||typeof b=="boolean"){if(F!==b)return R[P]=b,!0}else if(F.equals(b)===!1)return F.copy(b),!0}return!1}function x(M){let y=M.uniforms,v=0,R=16;for(let P=0,F=y.length;P<F;P++){let w=Array.isArray(y[P])?y[P]:[y[P]];for(let S=0,D=w.length;S<D;S++){let Y=w[S],te=Array.isArray(Y.value)?Y.value:[Y.value];for(let ee=0,O=te.length;ee<O;ee++){let k=te[ee],ie=g(k),X=v%R,re=X%ie.boundary,de=X+re;v+=re,de!==0&&R-de<ie.storage&&(v+=R-de),Y.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=v,v+=ie.storage}}}let b=v%R;return b>0&&(v+=R-b),M.__size=v,M.__cache={},this}function g(M){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ke("WebGLRenderer: Unsupported uniform value type.",M),y}function m(M){let y=M.target;y.removeEventListener("dispose",m);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function p(){for(let M in i)s.deleteBuffer(i[M]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var O2=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),si=null;function B2(){return si===null&&(si=new Us(O2,32,32,Ca,es),si.minFilter=Ut,si.magFilter=Ut,si.wrapS=an,si.wrapT=an,si.generateMipmaps=!1,si.needsUpdate=!0),si}var h0=class{constructor(e={}){let{canvas:t=gu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let x=new Set([Pa,Ia,Ra]),g=new Set([Sn,gi,Gs,Ws,wa,Ea]),m=new Uint32Array(4),p=new Int32Array(4),M=null,y=null,v=[],R=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,P=!1;this._outputColorSpace=gt;let F=0,w=0,S=null,D=-1,Y=null,te=new at,ee=new at,O=null,k=new Fe(0),ie=0,X=t.width,re=t.height,de=1,ae=null,J=null,oe=new at(0,0,X,re),Se=new at(0,0,X,re),W=!1,L=new Ns,G=!1,le=!1,se=new Je,xe=new I,fe=new at,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function K(){return S===null?de:1}let E=n;function U(A,Q){return t.getContext(A,Q)}try{let A={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"181"}`),t.addEventListener("webglcontextlost",Te,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",Be,!1),E===null){let Q="webgl2";if(E=U(Q,A),E===null)throw U(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw A("WebGLRenderer: "+A.message),A}let C,N,z,H,$,he,T,_,V,ne,q,Z,ve,be,De,Ie,ge,ye,Ue,Oe,Ce,Ve,B,Re;function Ee(){C=new e3(E),C.init(),Ve=new P2(E,C),N=new Xm(E,C,e,Ve),z=new C2(E,C),N.reversedDepthBuffer&&d&&z.buffers.depth.setReversed(!0),H=new i3(E),$=new x2,he=new I2(E,C,z,$,N,Ve,H),T=new Ym(b),_=new jm(b),V=new ap(E),B=new Gm(E,V),ne=new t3(E,V,H,B),q=new r3(E,ne,V,H),Ue=new s3(E,N,he),Ie=new qm($),Z=new m2(b,T,_,C,N,B,Ie),ve=new N2(b,$),be=new _2,De=new T2(C),ye=new Hm(b,T,_,z,q,f,c),ge=new A2(b,q,N),Re=new F2(E,H,N,z),Oe=new Wm(E,C,H),Ce=new n3(E,C,H),H.programs=Z.programs,b.capabilities=N,b.extensions=C,b.properties=$,b.renderLists=be,b.shadowMap=ge,b.state=z,b.info=H}Ee();let Ae=new Xc(b,E);this.xr=Ae,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let A=C.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=C.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(A){A!==void 0&&(de=A,this.setSize(X,re,!1))},this.getSize=function(A){return A.set(X,re)},this.setSize=function(A,Q,ce=!0){if(Ae.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}X=A,re=Q,t.width=Math.floor(A*de),t.height=Math.floor(Q*de),ce===!0&&(t.style.width=A+"px",t.style.height=Q+"px"),this.setViewport(0,0,A,Q)},this.getDrawingBufferSize=function(A){return A.set(X*de,re*de).floor()},this.setDrawingBufferSize=function(A,Q,ce){X=A,re=Q,de=ce,t.width=Math.floor(A*ce),t.height=Math.floor(Q*ce),this.setViewport(0,0,A,Q)},this.getCurrentViewport=function(A){return A.copy(te)},this.getViewport=function(A){return A.copy(oe)},this.setViewport=function(A,Q,ce,ue){A.isVector4?oe.set(A.x,A.y,A.z,A.w):oe.set(A,Q,ce,ue),z.viewport(te.copy(oe).multiplyScalar(de).round())},this.getScissor=function(A){return A.copy(Se)},this.setScissor=function(A,Q,ce,ue){A.isVector4?Se.set(A.x,A.y,A.z,A.w):Se.set(A,Q,ce,ue),z.scissor(ee.copy(Se).multiplyScalar(de).round())},this.getScissorTest=function(){return W},this.setScissorTest=function(A){z.setScissorTest(W=A)},this.setOpaqueSort=function(A){ae=A},this.setTransparentSort=function(A){J=A},this.getClearColor=function(A){return A.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(A=!0,Q=!0,ce=!0){let ue=0;if(A){let j=!1;if(S!==null){let we=S.texture.format;j=x.has(we)}if(j){let we=S.texture.type,Le=g.has(we),ze=ye.getClearColor(),Ne=ye.getClearAlpha(),Xe=ze.r,qe=ze.g,He=ze.b;Le?(m[0]=Xe,m[1]=qe,m[2]=He,m[3]=Ne,E.clearBufferuiv(E.COLOR,0,m)):(p[0]=Xe,p[1]=qe,p[2]=He,p[3]=Ne,E.clearBufferiv(E.COLOR,0,p))}else ue|=E.COLOR_BUFFER_BIT}Q&&(ue|=E.DEPTH_BUFFER_BIT),ce&&(ue|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),ye.dispose(),be.dispose(),De.dispose(),$.dispose(),T.dispose(),_.dispose(),q.dispose(),B.dispose(),Re.dispose(),Z.dispose(),Ae.dispose(),Ae.removeEventListener("sessionstart",Ul),Ae.removeEventListener("sessionend",Nl),Si.stop()};function Te(A){A.preventDefault(),xr("WebGLRenderer: Context Lost."),P=!0}function _e(){xr("WebGLRenderer: Context Restored."),P=!1;let A=H.autoReset,Q=ge.enabled,ce=ge.autoUpdate,ue=ge.needsUpdate,j=ge.type;Ee(),H.autoReset=A,ge.enabled=Q,ge.autoUpdate=ce,ge.needsUpdate=ue,ge.type=j}function Be(A){et("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ze(A){let Q=A.target;Q.removeEventListener("dispose",Ze),xt(Q)}function xt(A){ut(A),$.remove(A)}function ut(A){let Q=$.get(A).programs;Q!==void 0&&(Q.forEach(function(ce){Z.releaseProgram(ce)}),A.isShaderMaterial&&Z.releaseShaderCache(A))}this.renderBufferDirect=function(A,Q,ce,ue,j,we){Q===null&&(Q=me);let Le=j.isMesh&&j.matrixWorld.determinant()<0,ze=Ed(A,Q,ce,ue,j);z.setMaterial(ue,Le);let Ne=ce.index,Xe=1;if(ue.wireframe===!0){if(Ne=ne.getWireframeAttribute(ce),Ne===void 0)return;Xe=2}let qe=ce.drawRange,He=ce.attributes.position,it=qe.start*Xe,dt=(qe.start+qe.count)*Xe;we!==null&&(it=Math.max(it,we.start*Xe),dt=Math.min(dt,(we.start+we.count)*Xe)),Ne!==null?(it=Math.max(it,0),dt=Math.min(dt,Ne.count)):He!=null&&(it=Math.max(it,0),dt=Math.min(dt,He.count));let Tt=dt-it;if(Tt<0||Tt===1/0)return;B.setup(j,ue,ze,ce,Ne);let wt,pt=Oe;if(Ne!==null&&(wt=V.get(Ne),pt=Ce,pt.setIndex(wt)),j.isMesh)ue.wireframe===!0?(z.setLineWidth(ue.wireframeLinewidth*K()),pt.setMode(E.LINES)):pt.setMode(E.TRIANGLES);else if(j.isLine){let We=ue.linewidth;We===void 0&&(We=1),z.setLineWidth(We*K()),j.isLineSegments?pt.setMode(E.LINES):j.isLineLoop?pt.setMode(E.LINE_LOOP):pt.setMode(E.LINE_STRIP)}else j.isPoints?pt.setMode(E.POINTS):j.isSprite&&pt.setMode(E.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Cs("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pt.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(C.get("WEBGL_multi_draw"))pt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let We=j._multiDrawStarts,yt=j._multiDrawCounts,ot=j._multiDrawCount,$t=Ne?V.get(Ne).bytesPerElement:1,ls=$.get(ue).currentProgram.getUniforms();for(let Qt=0;Qt<ot;Qt++)ls.setValue(E,"_gl_DrawID",Qt),pt.render(We[Qt]/$t,yt[Qt])}else if(j.isInstancedMesh)pt.renderInstances(it,Tt,j.count);else if(ce.isInstancedBufferGeometry){let We=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,yt=Math.min(ce.instanceCount,We);pt.renderInstances(it,Tt,yt)}else pt.render(it,Tt)};function wn(A,Q,ce){A.transparent===!0&&A.side===Jt&&A.forceSinglePass===!1?(A.side=Xt,A.needsUpdate=!0,ho(A,Q,ce),A.side=vn,A.needsUpdate=!0,ho(A,Q,ce),A.side=Jt):ho(A,Q,ce)}this.compile=function(A,Q,ce=null){ce===null&&(ce=A),y=De.get(ce),y.init(Q),R.push(y),ce.traverseVisible(function(j){j.isLight&&j.layers.test(Q.layers)&&(y.pushLight(j),j.castShadow&&y.pushShadow(j))}),A!==ce&&A.traverseVisible(function(j){j.isLight&&j.layers.test(Q.layers)&&(y.pushLight(j),j.castShadow&&y.pushShadow(j))}),y.setupLights();let ue=new Set;return A.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let we=j.material;if(we)if(Array.isArray(we))for(let Le=0;Le<we.length;Le++){let ze=we[Le];wn(ze,ce,j),ue.add(ze)}else wn(we,ce,j),ue.add(we)}),y=R.pop(),ue},this.compileAsync=function(A,Q,ce=null){let ue=this.compile(A,Q,ce);return new Promise(j=>{function we(){if(ue.forEach(function(Le){$.get(Le).currentProgram.isReady()&&ue.delete(Le)}),ue.size===0){j(A);return}setTimeout(we,10)}C.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let pn=null;function wd(A){pn&&pn(A)}function Ul(){Si.stop()}function Nl(){Si.start()}let Si=new Ku;Si.setAnimationLoop(wd),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(A){pn=A,Ae.setAnimationLoop(A),A===null?Si.stop():Si.start()},Ae.addEventListener("sessionstart",Ul),Ae.addEventListener("sessionend",Nl),this.render=function(A,Q){if(Q!==void 0&&Q.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),Ae.enabled===!0&&Ae.isPresenting===!0&&(Ae.cameraAutoUpdate===!0&&Ae.updateCamera(Q),Q=Ae.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,Q,S),y=De.get(A,R.length),y.init(Q),R.push(y),se.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),L.setFromProjectionMatrix(se,yn,Q.reversedDepth),le=this.localClippingEnabled,G=Ie.init(this.clippingPlanes,le),M=be.get(A,v.length),M.init(),v.push(M),Ae.enabled===!0&&Ae.isPresenting===!0){let we=b.xr.getDepthSensingMesh();we!==null&&v0(we,Q,-1/0,b.sortObjects)}v0(A,Q,0,b.sortObjects),M.finish(),b.sortObjects===!0&&M.sort(ae,J),pe=Ae.enabled===!1||Ae.isPresenting===!1||Ae.hasDepthSensing()===!1,pe&&ye.addToRenderList(M,A),this.info.render.frame++,G===!0&&Ie.beginShadows();let ce=y.state.shadowsArray;ge.render(ce,A,Q),G===!0&&Ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let ue=M.opaque,j=M.transmissive;if(y.setupLights(),Q.isArrayCamera){let we=Q.cameras;if(j.length>0)for(let Le=0,ze=we.length;Le<ze;Le++){let Ne=we[Le];Ol(ue,j,A,Ne)}pe&&ye.render(A);for(let Le=0,ze=we.length;Le<ze;Le++){let Ne=we[Le];Fl(M,A,Ne,Ne.viewport)}}else j.length>0&&Ol(ue,j,A,Q),pe&&ye.render(A),Fl(M,A,Q);S!==null&&w===0&&(he.updateMultisampleRenderTarget(S),he.updateRenderTargetMipmap(S)),A.isScene===!0&&A.onAfterRender(b,A,Q),B.resetDefaultState(),D=-1,Y=null,R.pop(),R.length>0?(y=R[R.length-1],G===!0&&Ie.setGlobalState(b.clippingPlanes,y.state.camera)):y=null,v.pop(),v.length>0?M=v[v.length-1]:M=null};function v0(A,Q,ce,ue){if(A.visible===!1)return;if(A.layers.test(Q.layers)){if(A.isGroup)ce=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(Q);else if(A.isLight)y.pushLight(A),A.castShadow&&y.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||L.intersectsSprite(A)){ue&&fe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(se);let Le=q.update(A),ze=A.material;ze.visible&&M.push(A,Le,ze,ce,fe.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||L.intersectsObject(A))){let Le=q.update(A),ze=A.material;if(ue&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),fe.copy(A.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),fe.copy(Le.boundingSphere.center)),fe.applyMatrix4(A.matrixWorld).applyMatrix4(se)),Array.isArray(ze)){let Ne=Le.groups;for(let Xe=0,qe=Ne.length;Xe<qe;Xe++){let He=Ne[Xe],it=ze[He.materialIndex];it&&it.visible&&M.push(A,Le,it,ce,fe.z,He)}}else ze.visible&&M.push(A,Le,ze,ce,fe.z,null)}}let we=A.children;for(let Le=0,ze=we.length;Le<ze;Le++)v0(we[Le],Q,ce,ue)}function Fl(A,Q,ce,ue){let{opaque:j,transmissive:we,transparent:Le}=A;y.setupLightsView(ce),G===!0&&Ie.setGlobalState(b.clippingPlanes,ce),ue&&z.viewport(te.copy(ue)),j.length>0&&lo(j,Q,ce),we.length>0&&lo(we,Q,ce),Le.length>0&&lo(Le,Q,ce),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function Ol(A,Q,ce,ue){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[ue.id]===void 0&&(y.state.transmissionRenderTarget[ue.id]=new Pn(1,1,{generateMipmaps:!0,type:C.has("EXT_color_buffer_half_float")||C.has("EXT_color_buffer_float")?es:Sn,minFilter:bn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let we=y.state.transmissionRenderTarget[ue.id],Le=ue.viewport||te;we.setSize(Le.z*b.transmissionResolutionScale,Le.w*b.transmissionResolutionScale);let ze=b.getRenderTarget(),Ne=b.getActiveCubeFace(),Xe=b.getActiveMipmapLevel();b.setRenderTarget(we),b.getClearColor(k),ie=b.getClearAlpha(),ie<1&&b.setClearColor(16777215,.5),b.clear(),pe&&ye.render(ce);let qe=b.toneMapping;b.toneMapping=ni;let He=ue.viewport;if(ue.viewport!==void 0&&(ue.viewport=void 0),y.setupLightsView(ue),G===!0&&Ie.setGlobalState(b.clippingPlanes,ue),lo(A,ce,ue),he.updateMultisampleRenderTarget(we),he.updateRenderTargetMipmap(we),C.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let dt=0,Tt=Q.length;dt<Tt;dt++){let wt=Q[dt],{object:pt,geometry:We,material:yt,group:ot}=wt;if(yt.side===Jt&&pt.layers.test(ue.layers)){let $t=yt.side;yt.side=Xt,yt.needsUpdate=!0,Bl(pt,ce,ue,We,yt,ot),yt.side=$t,yt.needsUpdate=!0,it=!0}}it===!0&&(he.updateMultisampleRenderTarget(we),he.updateRenderTargetMipmap(we))}b.setRenderTarget(ze,Ne,Xe),b.setClearColor(k,ie),He!==void 0&&(ue.viewport=He),b.toneMapping=qe}function lo(A,Q,ce){let ue=Q.isScene===!0?Q.overrideMaterial:null;for(let j=0,we=A.length;j<we;j++){let Le=A[j],{object:ze,geometry:Ne,group:Xe}=Le,qe=Le.material;qe.allowOverride===!0&&ue!==null&&(qe=ue),ze.layers.test(ce.layers)&&Bl(ze,Q,ce,Ne,qe,Xe)}}function Bl(A,Q,ce,ue,j,we){A.onBeforeRender(b,Q,ce,ue,j,we),A.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),j.onBeforeRender(b,Q,ce,ue,A,we),j.transparent===!0&&j.side===Jt&&j.forceSinglePass===!1?(j.side=Xt,j.needsUpdate=!0,b.renderBufferDirect(ce,Q,ue,j,A,we),j.side=vn,j.needsUpdate=!0,b.renderBufferDirect(ce,Q,ue,j,A,we),j.side=Jt):b.renderBufferDirect(ce,Q,ue,j,A,we),A.onAfterRender(b,Q,ce,ue,j,we)}function ho(A,Q,ce){Q.isScene!==!0&&(Q=me);let ue=$.get(A),j=y.state.lights,we=y.state.shadowsArray,Le=j.state.version,ze=Z.getParameters(A,j.state,we,Q,ce),Ne=Z.getProgramCacheKey(ze),Xe=ue.programs;ue.environment=A.isMeshStandardMaterial?Q.environment:null,ue.fog=Q.fog,ue.envMap=(A.isMeshStandardMaterial?_:T).get(A.envMap||ue.environment),ue.envMapRotation=ue.environment!==null&&A.envMap===null?Q.environmentRotation:A.envMapRotation,Xe===void 0&&(A.addEventListener("dispose",Ze),Xe=new Map,ue.programs=Xe);let qe=Xe.get(Ne);if(qe!==void 0){if(ue.currentProgram===qe&&ue.lightsStateVersion===Le)return kl(A,ze),qe}else ze.uniforms=Z.getUniforms(A),A.onBeforeCompile(ze,b),qe=Z.acquireProgram(ze,Ne),Xe.set(Ne,qe),ue.uniforms=ze.uniforms;let He=ue.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(He.clippingPlanes=Ie.uniform),kl(A,ze),ue.needsLights=Rd(A),ue.lightsStateVersion=Le,ue.needsLights&&(He.ambientLightColor.value=j.state.ambient,He.lightProbe.value=j.state.probe,He.directionalLights.value=j.state.directional,He.directionalLightShadows.value=j.state.directionalShadow,He.spotLights.value=j.state.spot,He.spotLightShadows.value=j.state.spotShadow,He.rectAreaLights.value=j.state.rectArea,He.ltc_1.value=j.state.rectAreaLTC1,He.ltc_2.value=j.state.rectAreaLTC2,He.pointLights.value=j.state.point,He.pointLightShadows.value=j.state.pointShadow,He.hemisphereLights.value=j.state.hemi,He.directionalShadowMap.value=j.state.directionalShadowMap,He.directionalShadowMatrix.value=j.state.directionalShadowMatrix,He.spotShadowMap.value=j.state.spotShadowMap,He.spotLightMatrix.value=j.state.spotLightMatrix,He.spotLightMap.value=j.state.spotLightMap,He.pointShadowMap.value=j.state.pointShadowMap,He.pointShadowMatrix.value=j.state.pointShadowMatrix),ue.currentProgram=qe,ue.uniformsList=null,qe}function zl(A){if(A.uniformsList===null){let Q=A.currentProgram.getUniforms();A.uniformsList=Zs.seqWithValue(Q.seq,A.uniforms)}return A.uniformsList}function kl(A,Q){let ce=$.get(A);ce.outputColorSpace=Q.outputColorSpace,ce.batching=Q.batching,ce.batchingColor=Q.batchingColor,ce.instancing=Q.instancing,ce.instancingColor=Q.instancingColor,ce.instancingMorph=Q.instancingMorph,ce.skinning=Q.skinning,ce.morphTargets=Q.morphTargets,ce.morphNormals=Q.morphNormals,ce.morphColors=Q.morphColors,ce.morphTargetsCount=Q.morphTargetsCount,ce.numClippingPlanes=Q.numClippingPlanes,ce.numIntersection=Q.numClipIntersection,ce.vertexAlphas=Q.vertexAlphas,ce.vertexTangents=Q.vertexTangents,ce.toneMapping=Q.toneMapping}function Ed(A,Q,ce,ue,j){Q.isScene!==!0&&(Q=me),he.resetTextureUnits();let we=Q.fog,Le=ue.isMeshStandardMaterial?Q.environment:null,ze=S===null?b.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Nt,Ne=(ue.isMeshStandardMaterial?_:T).get(ue.envMap||Le),Xe=ue.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,qe=!!ce.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),He=!!ce.morphAttributes.position,it=!!ce.morphAttributes.normal,dt=!!ce.morphAttributes.color,Tt=ni;ue.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Tt=b.toneMapping);let wt=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,pt=wt!==void 0?wt.length:0,We=$.get(ue),yt=y.state.lights;if(G===!0&&(le===!0||A!==Y)){let Vt=A===Y&&ue.id===D;Ie.setState(ue,A,Vt)}let ot=!1;ue.version===We.__version?(We.needsLights&&We.lightsStateVersion!==yt.state.version||We.outputColorSpace!==ze||j.isBatchedMesh&&We.batching===!1||!j.isBatchedMesh&&We.batching===!0||j.isBatchedMesh&&We.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&We.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&We.instancing===!1||!j.isInstancedMesh&&We.instancing===!0||j.isSkinnedMesh&&We.skinning===!1||!j.isSkinnedMesh&&We.skinning===!0||j.isInstancedMesh&&We.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&We.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&We.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&We.instancingMorph===!1&&j.morphTexture!==null||We.envMap!==Ne||ue.fog===!0&&We.fog!==we||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==Ie.numPlanes||We.numIntersection!==Ie.numIntersection)||We.vertexAlphas!==Xe||We.vertexTangents!==qe||We.morphTargets!==He||We.morphNormals!==it||We.morphColors!==dt||We.toneMapping!==Tt||We.morphTargetsCount!==pt)&&(ot=!0):(ot=!0,We.__version=ue.version);let $t=We.currentProgram;ot===!0&&($t=ho(ue,Q,j));let ls=!1,Qt=!1,js=!1,vt=$t.getUniforms(),qt=We.uniforms;if(z.useProgram($t.program)&&(ls=!0,Qt=!0,js=!0),ue.id!==D&&(D=ue.id,Qt=!0),ls||Y!==A){z.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),vt.setValue(E,"projectionMatrix",A.projectionMatrix),vt.setValue(E,"viewMatrix",A.matrixWorldInverse);let Yt=vt.map.cameraPosition;Yt!==void 0&&Yt.setValue(E,xe.setFromMatrixPosition(A.matrixWorld)),N.logarithmicDepthBuffer&&vt.setValue(E,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&vt.setValue(E,"isOrthographic",A.isOrthographicCamera===!0),Y!==A&&(Y=A,Qt=!0,js=!0)}if(j.isSkinnedMesh){vt.setOptional(E,j,"bindMatrix"),vt.setOptional(E,j,"bindMatrixInverse");let Vt=j.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),vt.setValue(E,"boneTexture",Vt.boneTexture,he))}j.isBatchedMesh&&(vt.setOptional(E,j,"batchingTexture"),vt.setValue(E,"batchingTexture",j._matricesTexture,he),vt.setOptional(E,j,"batchingIdTexture"),vt.setValue(E,"batchingIdTexture",j._indirectTexture,he),vt.setOptional(E,j,"batchingColorTexture"),j._colorsTexture!==null&&vt.setValue(E,"batchingColorTexture",j._colorsTexture,he));let rn=ce.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&Ue.update(j,ce,$t),(Qt||We.receiveShadow!==j.receiveShadow)&&(We.receiveShadow=j.receiveShadow,vt.setValue(E,"receiveShadow",j.receiveShadow)),ue.isMeshGouraudMaterial&&ue.envMap!==null&&(qt.envMap.value=Ne,qt.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),ue.isMeshStandardMaterial&&ue.envMap===null&&Q.environment!==null&&(qt.envMapIntensity.value=Q.environmentIntensity),qt.dfgLUT!==void 0&&(qt.dfgLUT.value=B2()),Qt&&(vt.setValue(E,"toneMappingExposure",b.toneMappingExposure),We.needsLights&&Ad(qt,js),we&&ue.fog===!0&&ve.refreshFogUniforms(qt,we),ve.refreshMaterialUniforms(qt,ue,de,re,y.state.transmissionRenderTarget[A.id]),Zs.upload(E,zl(We),qt,he)),ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(Zs.upload(E,zl(We),qt,he),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&vt.setValue(E,"center",j.center),vt.setValue(E,"modelViewMatrix",j.modelViewMatrix),vt.setValue(E,"normalMatrix",j.normalMatrix),vt.setValue(E,"modelMatrix",j.matrixWorld),ue.isShaderMaterial||ue.isRawShaderMaterial){let Vt=ue.uniformsGroups;for(let Yt=0,M0=Vt.length;Yt<M0;Yt++){let Ti=Vt[Yt];Re.update(Ti,$t),Re.bind(Ti,$t)}}return $t}function Ad(A,Q){A.ambientLightColor.needsUpdate=Q,A.lightProbe.needsUpdate=Q,A.directionalLights.needsUpdate=Q,A.directionalLightShadows.needsUpdate=Q,A.pointLights.needsUpdate=Q,A.pointLightShadows.needsUpdate=Q,A.spotLights.needsUpdate=Q,A.spotLightShadows.needsUpdate=Q,A.rectAreaLights.needsUpdate=Q,A.hemisphereLights.needsUpdate=Q}function Rd(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(A,Q,ce){let ue=$.get(A);ue.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ue.__autoAllocateDepthBuffer===!1&&(ue.__useRenderToTexture=!1),$.get(A.texture).__webglTexture=Q,$.get(A.depthTexture).__webglTexture=ue.__autoAllocateDepthBuffer?void 0:ce,ue.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,Q){let ce=$.get(A);ce.__webglFramebuffer=Q,ce.__useDefaultFramebuffer=Q===void 0};let Cd=E.createFramebuffer();this.setRenderTarget=function(A,Q=0,ce=0){S=A,F=Q,w=ce;let ue=!0,j=null,we=!1,Le=!1;if(A){let Ne=$.get(A);if(Ne.__useDefaultFramebuffer!==void 0)z.bindFramebuffer(E.FRAMEBUFFER,null),ue=!1;else if(Ne.__webglFramebuffer===void 0)he.setupRenderTarget(A);else if(Ne.__hasExternalTextures)he.rebindTextures(A,$.get(A.texture).__webglTexture,$.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let He=A.depthTexture;if(Ne.__boundDepthTexture!==He){if(He!==null&&$.has(He)&&(A.width!==He.image.width||A.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(A)}}let Xe=A.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Le=!0);let qe=$.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(qe[Q])?j=qe[Q][ce]:j=qe[Q],we=!0):A.samples>0&&he.useMultisampledRTT(A)===!1?j=$.get(A).__webglMultisampledFramebuffer:Array.isArray(qe)?j=qe[ce]:j=qe,te.copy(A.viewport),ee.copy(A.scissor),O=A.scissorTest}else te.copy(oe).multiplyScalar(de).floor(),ee.copy(Se).multiplyScalar(de).floor(),O=W;if(ce!==0&&(j=Cd),z.bindFramebuffer(E.FRAMEBUFFER,j)&&ue&&z.drawBuffers(A,j),z.viewport(te),z.scissor(ee),z.setScissorTest(O),we){let Ne=$.get(A.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ne.__webglTexture,ce)}else if(Le){let Ne=Q;for(let Xe=0;Xe<A.textures.length;Xe++){let qe=$.get(A.textures[Xe]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+Xe,qe.__webglTexture,ce,Ne)}}else if(A!==null&&ce!==0){let Ne=$.get(A.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Ne.__webglTexture,ce)}D=-1},this.readRenderTargetPixels=function(A,Q,ce,ue,j,we,Le,ze=0){if(!(A&&A.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=$.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Le!==void 0&&(Ne=Ne[Le]),Ne){z.bindFramebuffer(E.FRAMEBUFFER,Ne);try{let Xe=A.textures[ze],qe=Xe.format,He=Xe.type;if(!N.textureFormatReadable(qe)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!N.textureTypeReadable(He)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=A.width-ue&&ce>=0&&ce<=A.height-j&&(A.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+ze),E.readPixels(Q,ce,ue,j,Ve.convert(qe),Ve.convert(He),we))}finally{let Xe=S!==null?$.get(S).__webglFramebuffer:null;z.bindFramebuffer(E.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(A,Q,ce,ue,j,we,Le,ze=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=$.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Le!==void 0&&(Ne=Ne[Le]),Ne)if(Q>=0&&Q<=A.width-ue&&ce>=0&&ce<=A.height-j){z.bindFramebuffer(E.FRAMEBUFFER,Ne);let Xe=A.textures[ze],qe=Xe.format,He=Xe.type;if(!N.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!N.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,it),E.bufferData(E.PIXEL_PACK_BUFFER,we.byteLength,E.STREAM_READ),A.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+ze),E.readPixels(Q,ce,ue,j,Ve.convert(qe),Ve.convert(He),0);let dt=S!==null?$.get(S).__webglFramebuffer:null;z.bindFramebuffer(E.FRAMEBUFFER,dt);let Tt=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await _u(E,Tt,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,it),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,we),E.deleteBuffer(it),E.deleteSync(Tt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,Q=null,ce=0){let ue=Math.pow(2,-ce),j=Math.floor(A.image.width*ue),we=Math.floor(A.image.height*ue),Le=Q!==null?Q.x:0,ze=Q!==null?Q.y:0;he.setTexture2D(A,0),E.copyTexSubImage2D(E.TEXTURE_2D,ce,0,0,Le,ze,j,we),z.unbindTexture()};let Id=E.createFramebuffer(),Pd=E.createFramebuffer();this.copyTextureToTexture=function(A,Q,ce=null,ue=null,j=0,we=null){we===null&&(j!==0?(Cs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),we=j,j=0):we=0);let Le,ze,Ne,Xe,qe,He,it,dt,Tt,wt=A.isCompressedTexture?A.mipmaps[we]:A.image;if(ce!==null)Le=ce.max.x-ce.min.x,ze=ce.max.y-ce.min.y,Ne=ce.isBox3?ce.max.z-ce.min.z:1,Xe=ce.min.x,qe=ce.min.y,He=ce.isBox3?ce.min.z:0;else{let rn=Math.pow(2,-j);Le=Math.floor(wt.width*rn),ze=Math.floor(wt.height*rn),A.isDataArrayTexture?Ne=wt.depth:A.isData3DTexture?Ne=Math.floor(wt.depth*rn):Ne=1,Xe=0,qe=0,He=0}ue!==null?(it=ue.x,dt=ue.y,Tt=ue.z):(it=0,dt=0,Tt=0);let pt=Ve.convert(Q.format),We=Ve.convert(Q.type),yt;Q.isData3DTexture?(he.setTexture3D(Q,0),yt=E.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(he.setTexture2DArray(Q,0),yt=E.TEXTURE_2D_ARRAY):(he.setTexture2D(Q,0),yt=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,Q.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,Q.unpackAlignment);let ot=E.getParameter(E.UNPACK_ROW_LENGTH),$t=E.getParameter(E.UNPACK_IMAGE_HEIGHT),ls=E.getParameter(E.UNPACK_SKIP_PIXELS),Qt=E.getParameter(E.UNPACK_SKIP_ROWS),js=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,wt.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,wt.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Xe),E.pixelStorei(E.UNPACK_SKIP_ROWS,qe),E.pixelStorei(E.UNPACK_SKIP_IMAGES,He);let vt=A.isDataArrayTexture||A.isData3DTexture,qt=Q.isDataArrayTexture||Q.isData3DTexture;if(A.isDepthTexture){let rn=$.get(A),Vt=$.get(Q),Yt=$.get(rn.__renderTarget),M0=$.get(Vt.__renderTarget);z.bindFramebuffer(E.READ_FRAMEBUFFER,Yt.__webglFramebuffer),z.bindFramebuffer(E.DRAW_FRAMEBUFFER,M0.__webglFramebuffer);for(let Ti=0;Ti<Ne;Ti++)vt&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,$.get(A).__webglTexture,j,He+Ti),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,$.get(Q).__webglTexture,we,Tt+Ti)),E.blitFramebuffer(Xe,qe,Le,ze,it,dt,Le,ze,E.DEPTH_BUFFER_BIT,E.NEAREST);z.bindFramebuffer(E.READ_FRAMEBUFFER,null),z.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(j!==0||A.isRenderTargetTexture||$.has(A)){let rn=$.get(A),Vt=$.get(Q);z.bindFramebuffer(E.READ_FRAMEBUFFER,Id),z.bindFramebuffer(E.DRAW_FRAMEBUFFER,Pd);for(let Yt=0;Yt<Ne;Yt++)vt?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,rn.__webglTexture,j,He+Yt):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,rn.__webglTexture,j),qt?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Vt.__webglTexture,we,Tt+Yt):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Vt.__webglTexture,we),j!==0?E.blitFramebuffer(Xe,qe,Le,ze,it,dt,Le,ze,E.COLOR_BUFFER_BIT,E.NEAREST):qt?E.copyTexSubImage3D(yt,we,it,dt,Tt+Yt,Xe,qe,Le,ze):E.copyTexSubImage2D(yt,we,it,dt,Xe,qe,Le,ze);z.bindFramebuffer(E.READ_FRAMEBUFFER,null),z.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else qt?A.isDataTexture||A.isData3DTexture?E.texSubImage3D(yt,we,it,dt,Tt,Le,ze,Ne,pt,We,wt.data):Q.isCompressedArrayTexture?E.compressedTexSubImage3D(yt,we,it,dt,Tt,Le,ze,Ne,pt,wt.data):E.texSubImage3D(yt,we,it,dt,Tt,Le,ze,Ne,pt,We,wt):A.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,we,it,dt,Le,ze,pt,We,wt.data):A.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,we,it,dt,wt.width,wt.height,pt,wt.data):E.texSubImage2D(E.TEXTURE_2D,we,it,dt,Le,ze,pt,We,wt);E.pixelStorei(E.UNPACK_ROW_LENGTH,ot),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,$t),E.pixelStorei(E.UNPACK_SKIP_PIXELS,ls),E.pixelStorei(E.UNPACK_SKIP_ROWS,Qt),E.pixelStorei(E.UNPACK_SKIP_IMAGES,js),we===0&&Q.generateMipmaps&&E.generateMipmap(yt),z.unbindTexture()},this.initRenderTarget=function(A){$.get(A).__webglFramebuffer===void 0&&he.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?he.setTextureCube(A,0):A.isData3DTexture?he.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?he.setTexture2DArray(A,0):he.setTexture2D(A,0),z.unbindTexture()},this.resetState=function(){F=0,w=0,S=null,z.reset(),B.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};function td(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new ht,l=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let x=0;x<f.count;++x)u.push(f.getX(x)+h);h+=s[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=ed(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let g=0;g<o[h].length;++g)f.push(o[h][g][d]);let x=ed(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(x)}}return c}function ed(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new St(o,t,n),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let x=0;x<t;x++){let g=h.getComponent(d,x);a.setComponent(d+u,x,g)}}else o.set(h.array,c);c+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function qc(s,e){if(e===Mc)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===qs||e===eo){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===qs)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function nd(s){let{origin:[e,t],step:[n,i],size:[r,o],values:a,metresAboveSeaLevel:c}=s,l=(m,p)=>Float32Array.from(m,(M,y)=>{let v=p===1?y%r:Math.floor(y/r),R=p===1?r:o,b=P=>m[y+p*(Ge.clamp(v+P,0,R-1)-v)];return(b(-2)+4*b(-1)+6*b(0)+4*b(1)+b(2))/16}),h=l(l(a,1),r);function u(m,p){let M=Ge.clamp((m-e)/n,0,r-1),y=Ge.clamp((p-t)/i,0,o-1),v=Math.min(r-2,Math.floor(M)),R=Math.min(o-2,Math.floor(y)),b=M-v,P=y-R,F=R*r+v;return Ge.lerp(Ge.lerp(h[F],h[F+1],b),Ge.lerp(h[F+r],h[F+r+1],b),P)-c}function d(m,p){let M=new Mn(630,555,252,222);M.rotateX(-Math.PI/2),M.translate(-155,-.15,-131);let y=M.attributes.position;for(let R=0;R<y.count;R++)y.setY(R,y.getY(R)+u(y.getX(R),y.getZ(R)));M.computeVertexNormals();let v=new tt(M,new Ct({color:p,roughness:1}));v.receiveShadow=!0,m.add(v)}let f=new Map;function x(m,p,M=0,y=u){let v=m.attributes.position,R=m.attributes.uv,b=D=>[v.getX(D),v.getY(D),R.getX(D),R.getY(D)],P=(D,Y)=>D.map((te,ee)=>(te+Y[ee])/2);function F(D,Y,te){let ee=[[D,Y,te],[Y,te,D],[te,D,Y]],O=ee.map(([J,oe])=>(J[0]-oe[0])**2+(J[1]-oe[1])**2),k=Math.max(...O);if(k>12.25){let[J,oe,Se]=ee[O.indexOf(k)],W=P(J,oe);F(J,W,Se),F(W,oe,Se);return}let ie=Math.floor((D[0]+Y[0]+te[0])/144),X=Math.floor((D[1]+Y[1]+te[1])/144),re=[p.id,ie,X].join(":");f.has(re)||f.set(re,{mat:p,vertices:[],texCoords:[]});let{vertices:de,texCoords:ae}=f.get(re);for(let[J,oe,Se,W]of[D,te,Y])de.push(J,y(J,oe)+M,oe),ae.push(Se,W)}let w=m.index,S=w?.count??v.count;for(let D=0;D<S;D+=3)F(...[0,1,2].map(Y=>b(w?w.getX(D+Y):D+Y)));m.dispose()}function g(m){for(let{mat:p,vertices:M,texCoords:y}of f.values()){let v=new ht;v.setAttribute("position",new Ke(M,3)),v.setAttribute("uv",new Ke(y,2)),v.computeVertexNormals();let R=new tt(v,p);R.receiveShadow=!0,m.add(R)}f.clear()}return{height:u,base:d,surface:x,finish:g,zero:c}}function io(s,e,t,n){let i=n[0]-t[0],r=n[1]-t[1],o=Math.hypot(i,r)||1,a=Ge.clamp(((s-t[0])*i+(e-t[1])*r)/(o*o),0,1),c=t[0]+a*i,l=t[1]+a*r;return{distance:Math.hypot(s-c,e-l),side:((e-l)*i-(s-c)*r)/o}}var id=[-148.47,-91.04],sd=[-113.15,-65.97],Js=new Set(["4498152","146233005","50220099"]);function Yc(s,e){if(s.id==="50220099")return{half:5.2,north:2.6,south:2.8,curb:0,park:!0};if(s.id==="146233005"){if(e>=4)return{half:3.9,north:2.4,south:3.1,curb:0,park:!0};let t=(e-1)/2;return{half:3,north:Ge.lerp(3.7,2.9,t),south:Ge.lerp(5,3.1,t),curb:.105,park:!1}}return{half:3,north:2.75,south:2.9,curb:.105,park:!1}}function f0(s,e,t){if(!t)return 0;let n=t*Ge.smoothstep(Math.hypot(s-id[0],e-id[1]),5.8,10.8);return n*=Ge.smoothstep(Math.hypot(s-sd[0],e-sd[1]),4.1,8),n}function rd(s,e){let t=s.filter(n=>Js.has(n.id)).flatMap(n=>n.points.slice(1).map((i,r)=>({a:n.points[r],b:i,...Yc(n,r+1)})));return(n,i)=>{let r=0,o=1/0;for(let a of t){let c=io(n,i,a.a,a.b),l=c.side<0?a.north:a.south;if(c.distance>=o||c.distance>a.half+l+.1)continue;o=c.distance;let h=Math.abs(c.side)-a.half;r=Ge.smoothstep(h,-.08,.12)*f0(n,i,a.curb)}return e(n,i)+r}}function od(s,e,t,n,i){let{block:r,stone:o,material:a,facade:c,arch:l,shape:h,terrain:u,grade:d}=i,{fountain:f,mercadal:x,ids:g}=e.route,m=o("#827e75","#67645d",8,9,2.1),p=o("#b4aea2","#979184",5,8,2.1),M=o("#90867c","#70685e",6,11,2.25),y=o("#a59c8c","#81796a",5,8,2.4),v=o("#a45942","#ac806a",9,20,2.6),R="#bc9f74",b=[],P=new Map,F=new ks(1,10,7);function w(U,C,N,z,H,$,he,T,_,V="Georgia"){let ne=document.createElement("canvas");ne.width=1024,ne.height=128;let q=ne.getContext("2d");T&&(q.fillStyle=T,q.fillRect(0,0,ne.width,ne.height)),q.fillStyle=_,q.font="600 74px "+V,q.textAlign="center",q.textBaseline="middle",q.fillText(C,512,66,1e3);let Z=new Ln(ne);Z.colorSpace=gt;let ve=new tt(new Mn($,he),new Ct({map:Z,transparent:!T,alphaTest:.14,roughness:.88}));ve.position.set(N,z,H),U.add(ve)}function S(U,C,N,z=u.height){u.surface(new xi(h([U])),N,C,z)}function D(U,C,N,z,H,$,he){let T=new tt(F,a(he));T.position.set(U,C,N),T.scale.set(z,H,$),T.castShadow=!0,P.has(T.material)||P.set(T.material,[]),T.updateMatrix(),P.get(T.material).push(T.matrix)}function Y(U,C,N){let z=new tt(new ks(.53,16,10,0,Math.PI*2,.68,2.23),a("#6d6460")),H=d(U,C);z.position.set(U,H+.49,C),s.add(z),D(U,H+.79,C,.4,.24,.4,"#556940");for(let $=0;$<6;$++){let he=$*Math.PI/3;D(U+Math.cos(he)*.23,H+.99,C+Math.sin(he)*.23,.09,.062,.09,N%2?"#e7d8c3":"#9f4e62")}b.push([U,C,.52])}function te(U,C){let N=d(U,C);S([[U-.66,C-.66],[U+.66,C-.66],[U+.66,C+.66],[U-.66,C+.66]],.012,a("#655749"),d),r(s,U,N+1.3,C,.21,2.55,.22,"#776453");for(let z=0;z<5;z++){let H=z*Math.PI*.4;D(U+Math.sin(H)*.58,N+2.8+z%3*.31,C+Math.cos(H)*.62,1.08,.96,.96,["#566d43","#5c784a","#6a8150"][z%3])}b.push([U,C,.21])}function ee(U,C,N,z){let H=d(U,C),$=new bt;$.position.set(U,H,C),$.rotation.y=Math.atan2(-z,N),s.add($);let he="#484740";r($,0,.24,0,.22,.48,.22,he),r($,0,1.88,0,.11,3.55,.11,he),r($,0,3.32,0,1.08,.09,.08,he);for(let T of[-1,1]){let _=r($,T*.35,3.3,0,.68,.069,.069,he);_.rotation.z=T*.19,r($,T*.62,3.45,0,.23,.32,.23,"#dcd3b5"),r($,T*.62,3.63,0,.32,.11,.32,he),r($,T*.62,3.26,0,.17,.07,.17,he)}b.push([U,C,.15])}function O(U,C){let N=c(s,[U[0]-C[0],U[1]-C[1]],[U[0]+C[0],U[1]+C[1]],d(...U));for(let z of[-.7,.7])r(N,z,.24,0,.12,.48,.51,"#414544"),r(N,z,.61,-.22,.075,.68,.08,"#414544");for(let z=0;z<5;z++)r(N,0,.48,(z-2)*.1,1.94,.06,.085,"#805740");for(let z=0;z<3;z++)r(N,0,.66+z*.095,-.22,1.94,.073,.06,"#805740");b.push([...U,.42])}function k(U,C,N,z,H,$,he=u.height){let T=Math.hypot(C[0]-U[0],C[1]-U[1]);if(T<.1)return;let _=(C[0]-U[0])/T,V=(C[1]-U[1])/T,ne=(q,Z,ve)=>[q[0]-V*Z+_*ve,q[1]+_*Z+V*ve];S([ne(U,N,-.45),ne(C,N,.45),ne(C,z,.45),ne(U,z,-.45)],$,H,he)}let ie=[-292,-199],X=t.filter(U=>g.slice(0,2).includes(U.id)).flatMap(U=>U.points),re=X.map(U=>ie.map((C,N)=>C+(U[N]-C)*.76));S(re,.13,a("#78945a")),S(X.map(U=>ie.map((C,N)=>C+(U[N]-C)*.81)),.076,p),S(x,.025,y),S([[-318,-212.7],[-298.5,-231.2],[-295.7,-227.7],[-313.6,-209.6]],.043,p);for(let U=0;U<14;U++){let C=-238-U*4,N=-269+U*3.8;if(C<-281)break;te(N,C),U%3===0&&O([N+2.2,C-1],[.68,-.73])}let de=[-293.9,-195.4],ae=u.height(...de);S(f,.48,new Ct({color:"#557b77",roughness:.25,metalness:.16}),()=>ae);for(let U=1;U<f.length;U++){let[C,N]=[f[U-1],f[U]],z=c(s,C,N,ae);r(z,0,.01,0,Math.hypot(C[0]-N[0],C[1]-N[1])+.11,1.12,.3,"#b4a58c"),r(z,0,.61,0,Math.hypot(C[0]-N[0],C[1]-N[1])+.11,.13,.42,R)}let J=new zt({color:"#c7e9e9",transparent:!0,opacity:.48,roughness:.17,depthWrite:!1}),oe=[];for(let U=0;U<12;U++){let C=U*Math.PI/6,N=de[0]+Math.cos(C)*3.65,z=de[1]+Math.sin(C)*3.7,H=new Wi(new I(N,ae+.47,z),new I(N-.2,ae+2.9+U%3*.4,z),new I(N-.52,ae+.46,z+.42));s.add(new tt(new Br(H,12,.028,5),J)),oe.push({x:N,z,velocity:4.65+U%3*.65})}let Se=new Float32Array(oe.length*13*3),W=new ht,L=new St(Se,3).setUsage(Tc);W.setAttribute("position",L),W.boundingSphere=new Bt(new I(de[0],ae+1.5,de[1]),7);let G=new Hi(W,new mi({color:"#e4eeed",size:.062,transparent:!0,opacity:.66,depthWrite:!1}));s.add(G);function le(U,C){if(G.visible=Math.hypot(C.x-de[0],C.z-de[1])<75,!!G.visible){for(let N=0;N<oe.length;N++){let{x:z,z:H,velocity:$}=oe[N];for(let he=0;he<13;he++){let T=(U*.85+he/13+N*.097)%1*2*$/9.81,_=(N*13+he)*3;Se[_]=z-T*.28+Math.sin(he*8.6+N)*.15*T,Se[_+1]=ae+.5+$*T-4.905*T*T,Se[_+2]=H+T*.21+Math.cos(he*7.9)*.13*T}}L.needsUpdate=!0}}for(let U=0;U<48;U++){let C=U*Math.PI/24,N=ie[0]+12.7*Math.cos(C),z=ie[1]+12.15*Math.sin(C),H=u.height(N,z);D(N,H+.22,z,.83,.3,.74,"#627e4a");for(let $=0;$<3;$++)D(N+($-1)*.3,H+.46,z+Math.sin($+U)*.37,.11,.08,.105,U%2?"#bd4f47":"#ece9d6")}let se=[-282.8,-207.7],xe=u.height(...se);r(s,se[0],xe+.46,se[1],1.6,.92,1.64,"#988d72"),r(s,se[0],xe+1.35,se[1],1.1,1.4,1.13,R),r(s,se[0],xe+2.08,se[1],1.36,.18,1.35,"#ad9d7f"),D(se[0],xe+2.85,se[1],.38,.75,.32,"#c3b397"),D(se[0]+.12,xe+3.54,se[1],.18,.21,.17,"#c3b397");for(let U=0;U<5;U++)D(se[0]-.27+U*.12,xe+2.69,se[1]+.2,.09,.48,.18,"#b6a78b");let fe=c(s,[-316.89,-213.28],[-299.22,-231.38],d(-307.3,-221.2)),me=25.3;r(fe,0,.2,.63,18.05,.39,1.08,"#a88e72"),r(fe,0,.085,1.05,18.12,.16,.66,"#b3a38e"),r(fe,0,4.25,.04,me,8.5,.36,v),r(fe,0,4.75,.34,17.4,.51,.8,R),r(fe,0,4.35,.39,17.4,.3,.67,"#9b7955");for(let U=-2;U<=2;U++){let C=U*3.18;l(fe,C,.36,.24,3.02,3.62,R),l(fe,C,.39,.36,2.62,3.04,"#3c2b26"),r(fe,C,5.95,.265,1.62,2.12,.21,R),r(fe,C,5.93,.4,1.26,1.71,.12,"#69423a"),r(fe,C,5.02,.52,1.95,.26,.45,"#655b45");for(let N=0;N<5;N++)D(fe.position.x+Math.cos(fe.rotation.y)*(C+(N-2)*.31)+Math.sin(fe.rotation.y)*.57,5.19,fe.position.z-Math.sin(fe.rotation.y)*(C+(N-2)*.31)+Math.cos(fe.rotation.y)*.57,.14,.12,.14,N%2?"#a14643":"#5f743d")}r(fe,0,3.98,.342,17.2,.35,.27,R),w(fe,"C A S A   C O N S I S T O R I A L",0,3.99,.485,12.1,.51,null,"#4c3525");for(let U=-38;U<=38;U++)r(fe,U*.22,5.12,.63,.036,.71,.04,"#40352a");r(fe,0,5.49,.65,17.1,.053,.08,"#40352a"),r(fe,0,7.23,.4,2.1,2.6,.34,R);for(let U of[-1,1]){let C=U*10.4;r(fe,C,5.35,-1.7,5.1,10.7,4.15,v),r(fe,C,10.69,-1.7,5.43,.3,4.57,R);let N=new tt(new Rr(3.84,1.65,4),a("#80543d"));N.rotation.y=Math.PI/4,N.position.set(C,11.62,-1.7),N.castShadow=!0,fe.add(N);let z=new tt(new Gi(.54,32),a("#eae4d7"));z.position.set(C,9.1,.394),fe.add(z);for(let H=0;H<12;H++){let $=H*Math.PI/6,he=r(fe,C+Math.sin($)*.45,9.1+Math.cos($)*.45,.405,.027,.077,.022,"#3e3a32");he.rotation.z=-$}r(fe,C+.12,9.1,.42,.29,.034,.03,"#3e3a32"),r(fe,C,9.26,.42,.032,.33,.03,"#3e3a32"),l(fe,C,5.12,.4,2.1,2.75,"#72463b");for(let H=-1;H<=1;H++)l(fe,C+H*1.08,9.89,.38,.42,.48,"#654838")}for(let[U,C]of[["-1",["#c89838","#b13d3e"]],[0,["#f2ce4f","#ad3132"]],[1,["#354b86","#d4b351"]]]){let N=Number(U)*.83;r(fe,N,6.45,.8,.045,2.55,.045,"#c8b487"),r(fe,N+.32,7.12,.8,.67,.68,.04,C[0]);for(let z of[-.27,.27])r(fe,N+.32,7.12+z,.828,.67,.14,.024,C[1])}for(let U of t.filter(C=>Js.has(C.id))){let C=8,N=0;for(let z=1;z<U.points.length;z++){let H=U.points[z-1],$=U.points[z],he=$[0]-H[0],T=$[1]-H[1],_=Math.hypot(he,T);if(_<.1)continue;let V=U.id==="50220099",ne=U.id==="146233005"&&z>=4,{half:q,north:Z,south:ve,curb:be,park:De}=Yc(U,z);{let Ie=(ge,ye)=>u.height(ge,ye)+f0(ge,ye,be);k(H,$,-q,q,U.id==="4498152"?y:m,-.006),k(H,$,-q-Z,-q,p,.006,Ie),k(H,$,q,q+ve,p,.006,Ie);for(let ge of V?[-1,1]:[-1]){if(!De)continue;let ye=[ge*(q-1.88),ge*(q-.13)].sort((Oe,Ce)=>Oe-Ce);k(H,$,...ye,M,.011);let Ue=ge*(q-1.88);k(H,$,Ue-.034,Ue+.034,a("#b4a893"),.015)}for(let ge of[-1,1])for(let ye=0;ye<Math.ceil(_/1.85);ye++){let Ue=Math.ceil(_/1.85),Oe=_/Ue,Ce=(ye+.5)*Oe,Ve=H[0]+(he*Ce-T*q*ge)/_,B=H[1]+(T*Ce+he*q*ge)/_,Re=f0(Ve,B,be),Ee=r(s,Ve,u.height(Ve,B)+Re*.48,B,Oe+.009,Re+.039,.154,"#a49b8e",Math.atan2(-T,he)),Ae=Ie(Ve+he/_,B+T/_)-Ie(Ve-he/_,B-T/_);Ee.rotateZ(Math.atan2(Ae,2))}for(;C<_-1;){let ge=ne||N%2?1:-1,ye=H[0]+(he*C-T*(q+1.3)*ge)/_,Ue=H[1]+(T*C+he*(q+1.3)*ge)/_;if(n(ye,Ue)||(N%3===0?Y(ye,Ue,N):N%3===1?te(ye,Ue):O([ye,Ue],[he/_,T/_])),N%4===0){let Oe=-ge,Ce=q+1.57,Ve=H[0]+(he*C-T*Ce*Oe)/_,B=H[1]+(T*C+he*Ce*Oe)/_;n(Ve,B)||ee(Ve,B,he,T)}C+=N++%2?9:13}C=Math.max(2,C-_)}}}let pe=[-143.5,-87.5],K=[.81,.59],E=[-.59,.81];for(let U=-5;U<=5;U++){let C=U*.51,N=[pe[0]+E[0]*C,pe[1]+E[1]*C],z=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([H,$])=>[N[0]+H*K[0]*1.24+$*E[0]*.15,N[1]+H*K[1]*1.24+$*E[1]*.15]);S(z,.023,a("#dfd7c6"))}for(let U of[-1,1]){let C=pe[0]+E[0]*3.22*U,N=pe[1]+E[1]*3.22*U;S([[-1,-1],[1,-1],[1,1],[-1,1]].map(([z,H])=>[C+z*K[0]*1.24+H*E[0]*.37,N+z*K[1]*1.24+H*E[1]*.37]),.021,a("#ae8862"),d)}for(let U of e.buildings)if(!U.landmark)for(let[C]of U.polygons)for(let N=1;N<C.length;N++){let z=C[N-1],H=C[N],$=Math.hypot(H[0]-z[0],H[1]-z[1]),he=(z[0]+H[0])/2,T=(z[1]+H[1])/2;if(he<-113||he>-36||$<4)continue;let _=-65.97+(he+113.15)*.661;if(_-T<4||_-T>10||Math.abs(H[1]-z[1]-.66*(H[0]-z[0]))>$*.4)continue;let V=z[0]<H[0]?c(s,z,H,d(he,T)):c(s,H,z,d(he,T)),ne=Math.max(1,Math.round($/3));for(let q=0;q<ne;q++){let Z=$/ne,ve=(q+.5)*Z-$/2;l(V,ve,.1,.46,Z*.96,3.05,"#b3a28b"),l(V,ve,.11,.57,Z*.74,2.7,"#4c4540"),r(V,ve-Z*.48,1.29,.57,.23,2.46,.38,"#a69882"),r(V,ve,2.04,.69,.15,.25,.13,"#c1ab80")}}for(let[U,C]of P){let N=new Kn(F,U,C.length);C.forEach((z,H)=>N.setMatrixAt(H,z)),N.castShadow=N.receiveShadow=!0,s.add(N)}return{island:re,props:b,animate:le,routeRoads:t.filter(U=>g.includes(U.id))}}var ad="#393833",Zc="#644b3c",so="#c5ad8b",z2="#4e5e65";function yi(s,e,t,n,i,r,o,a,c="glass"){if(a(s,e,t,n,i+.19,r+.18,.15,o),a(s,e,t,n+.09,i,r,.066,c==="shutter"?"#777166":z2),c==="shutter")for(let l=1;l<8;l++)a(s,e,t-r/2+l*r/8,n+.13,i,.021,.022,"#625d52");else a(s,e,t,n+.14,.042,r,.043,Zc),a(s,e,t+.24*r,n+.14,i,.043,.043,Zc),a(s,e-i*.2,t+.04,n+.127,i*.27,r*.85,.012,"#65757b");a(s,e,t-r/2-.05,n+.09,i+.28,.08,.23,o)}function p0(s,e,t,n,i,r,o=ad){for(let a of[t,t+.57])r(s,e,a,n,i,.049,.043,o);for(let a=-Math.floor(i/.28);a<=Math.floor(i/.28);a++)r(s,e+a*.125,t+.27,n,.025,.56,.035,o);for(let a of[-1,1])r(s,e+a*i*.5,t+.57,n-.26,.045,.045,.55,o)}function os(s,e,t,n,i,r,o){r(s,e,t-.08,n-.22,i+.15,.15,.65,o),p0(s,e,t+.06,n+.095,i,r);for(let a of[-1,1])r(s,e+a*i*.34,t-.28,n-.25,.12,.26,.42,o)}function m0(s,e,t,n){let i=Math.ceil(e/.92),r=e/i;for(let o=0;o<i;o++){let a=(o+.5)*r-e*.5,c=n(s,a,t(a)+.16,.039,r+.015,.38,.096,"#a2998a");c.rotation.z=Math.atan2(t(a+r*.5)-t(a-r*.5),r)}}function cd(s,e,t,n,i,r,{block:o,arch:a},c){if(c==="apartment")return k2(s,e,t,i,o);if(c==="raso-white"||c==="raso-red")return V2(s,e,t,i,o,c);let l=Math.max(1,Math.floor(e/(r?2.55:2.9))),h=e/l,u=["#d3c7b1","#bda485","#ddd0b6","#ab9073"][n%4],d=r&&e>4&&n%7!==0;o(s,0,t-.15,.19,e,.25,.32,n%3===0?u:"#765c4b"),o(s,0,t-.42,.08,e,.088,.14,u),m0(s,e,i,o),d&&o(s,0,Math.max(i(0)+2.95,2.7),.12,e,.16,.28,u);for(let f=0;f<l;f++){let x=(f+.5)*h-e/2,g=i(x);if(f===0||!d){let m=Math.min(1.05,h*.58);o(s,x,g+.071,.19,m+.2,.14,.41,"#a89c87"),o(s,x,g+1.075,.12,m+.17,2.12,.15,u),o(s,x,g+1.06,.22,m,1.98,.067,n%4===0?"#545f50":Zc);for(let p of[-1,1])o(s,x+p*m*.23,g+1.06,.27,m*.36,1.72,.042,"#755b48");o(s,x+m*.25,g+1.02,.3,.057,.044,.052,"#ab9b6e")}else{let m=Math.min(1.89,h*.78),p=n%3===0?"#58645f":n%3===1?"#594239":"#726c5e";if(o(s,x,g+1.34,.12,m+.22,2.54,.18,u),o(s,x,g+1.31,.24,m,2.28,.07,p),o(s,x,g+1.28,.29,m-.22,1.88,.04,"#3f504f"),o(s,x,g+1.43,.321,.047,1.83,.046,p),o(s,x,g+2.35,.32,m-.18,.2,.08,p),o(s,x-m*.21,g+1.5,.324,m*.35,.87,.012,"#657370"),o(s,x+m*.17,g+.59,.34,m*.26,.48,.022,"#847961"),n%5===0){let M=o(s,x,g+2.58,.5,m+.15,.075,.68,n%2?"#7b554e":"#928474");M.rotation.x=.22}}for(let m=4.25,p=0;m<t-1.11;m+=2.8,p++){let M=(n+p)%5===0,y=r&&(n%3!==2||f===0);yi(s,x,m,.13,y?.86:.98,y?1.79:1.4,u,o,M?"shutter":"glass"),y&&(p===0||n%2===0)&&os(s,x,m-.87,.66,Math.min(h*.8,1.48),o,u),r&&n%8===0&&f===l-1&&!M&&(o(s,x,m-.49,.47,.86,.21,.24,"#774e3b"),o(s,x,m-.34,.48,.79,.13,.2,"#566647"))}}}function k2(s,e,t,n,i){let r=Math.max(2,Math.round(e/3.5)),o=e/r,a="#ad8f65",c="#444443";m0(s,e,n,i),i(s,0,t-.15,.16,e,.24,.42,a);for(let l=0;l<r;l++){let h=(l+.5)*o-e/2,u=n(h),d=o*.84;i(s,h,u+1.36,.1,d,2.52,.17,"#544f47"),i(s,h,u+1.31,.2,d-.17,2.14,.049,"#404a4b");for(let f of[-1,1])i(s,h+f*d*.17,u+1.35,.24,.04,2.12,.04,"#c4c0ac");i(s,h,u+2.56,.225,d,.22,.11,c),i(s,h-o*.5,3,.22,.24,.42,.3,a);for(let f=4.4,x=0;f<t-1;f+=2.8,x++){let g=o*.64,m=(x+l)%4;if(i(s,h,f,.048,e/r*.78,1.96,.14,a),yi(s,h,f,.14,g,1.45,"#c7c1af",i),m){let M=1.36*(m===1?.4:m===2?.69:.96);i(s,h,f+.66-M*.5,.34,g-.065,M,.034,m===3?"#d7d0bc":"#b0a694");for(let y=.1;y<M;y+=.115)i(s,h,f+.66-y,.363,g-.068,.012,.013,"#968e80")}(l===0||l===r-1)&&(i(s,h,f-.92,.45,o*.93,.13,.78,"#a79a89"),p0(s,h,f-.82,.83,o*.87,i,c))}}}function V2(s,e,t,n,i,r){let o=r==="raso-white",a=o?"#ddd7c8":"#a75e4c",c=o?"#c5bcb0":"#e0cbbb",l=Math.max(1,Math.round(e/(o?2.45:2.55))),h=e/l;i(s,0,t*.5,.027,e,t,.085,a),m0(s,e,n,i);for(let u of[-1,1])i(s,u*(e*.5-.13),t*.52,.089,.21,t*.95,.14,c);for(let u of[2.77,t-.23])i(s,0,u,.19,e,.18,.36,c);for(let u=0;u<l;u++){let d=(u+.5)*h-e/2,f=n(d);i(s,d,f+1.21,.12,h*.85,2.34,.07,c),i(s,d,f+1.14,.19,h*.69,2.12,.07,o?"#4c5450":"#78614f"),o&&i(s,d,f+2.28,.25,h*.74,.21,.15,"#514c40");for(let x=4.12,g=0;x<t-1.15;x+=2.8,g++){let m=Math.min(h*.65,o?1.06:1.55);if(yi(s,d,x,.12,m,1.7,c,i),o)os(s,d,x-.83,.69,Math.min(h*.87,1.83),i,c);else{for(let p of[.29,.35])for(let M of[-.25,.25])i(s,d+m*M,x,p,.028,1.68,.04,c);for(let p of[-.4,0,.4])i(s,d,x+p,.339,m,.034,.059,c);g===0&&os(s,d,x-.86,.68,Math.min(h*.9,2),i,c)}}}}function Kc(s,e,t,{facade:n,grade:i}){let r=Math.atan2(e[1]-t[1],t[0]-e[0]);return n(s,e,t,i((e[0]+t[0])/2+Math.sin(r)*.62,(e[1]+t[1])/2+Math.cos(r)*.62))}function H2(s,e){let{block:t,arch:n,grade:i}=e,r=Kc(s,[-85.54,-42.23],[-100.28,-51.56],e),o=17.4,a=h=>i(r.position.x+Math.cos(r.rotation.y)*h+Math.sin(r.rotation.y)*.45,r.position.z-Math.sin(r.rotation.y)*h+Math.cos(r.rotation.y)*.45)-r.position.y;m0(r,o,a,t),t(r,0,4,.02,o,8,.06,"#c7ab8e"),t(r,0,8.27,.13,o,.28,.35,"#9b795a");let c=-1.85,l=a(c);n(r,c,l+.05,.18,3.55,3.27,"#a58a69"),n(r,c,l+.1,.275,2.68,2.95,"#4e3e32");for(let h=-4;h<=4;h++){t(r,c+h*.27,l+1.14,.367,.245,2.06,.047,h%3?"#68513e":"#755943");for(let u=0;u<4;u++)t(r,c+h*.27,l+.34+u*.54,.401,.049,.049,.043,ad)}t(r,c,l+.13,.34,4,.22,.57,so),t(r,c,l+3.26,.31,4.72,.22,.5,so);for(let h of[-1,1]){for(let u of[1.71,2.05]){let d=c+h*u;t(r,d,l+.53,.31,.32,.96,.35,"#ab8b66"),t(r,d,l+1.72,.3,.23,1.59,.23,so),t(r,d,l+2.65,.32,.43,.27,.39,"#b39570")}t(r,c+h*1.35,l+2.88,.34,.26,.2,.08,"#66594d")}yi(r,c,4.5,.15,1.41,1.7,so,t),os(r,c,3.49,.78,3.58,t,so);for(let h of[-6.5,2.35,6.35]){t(r,h,a(h)+1.08,.14,1.06,2.08,.13,"#6b5445");for(let u of[4.24,6.82])yi(r,h,u,.11,.95,1.45,"#bc9e7d",t)}}function G2(s,e){let{block:t,arch:n,stone:i}=e,r=Kc(s,[-221.23,-163.91],[-210.94,-154.8],e),o=i("#a14d37","#9e7561",8,20,2.35),a="#b8996a";t(r,0,5.25,.1,13.7,10.6,.24,o),t(r,0,.37,.247,13.73,.79,.13,"#a39985"),t(r,0,10.55,.25,13.9,.3,.51,o),t(r,0,4.14,.42,13.9,.32,.96,a);for(let c of[-4.75,-1.6,1.6,4.75]){n(r,c,.1,.26,2.13,3.33,"#c4b8a5");for(let l=-1;l<=1;l++)t(r,c+l*.35,2.7+Math.abs(l)*.19,.347,.078,.2,.03,"#464039")}for(let c of[-1,1]){let l=c*4.85;for(let h of[5.55,8.45]){t(r,l,h,.54,3,2.65,.84,"#8e7758"),t(r,l,h+.18,1,2.8,2.31,.087,"#67747a"),t(r,l,h-1.08,1.06,3.1,.19,.28,a);for(let u=-4;u<=4;u++)if(t(r,l+u*.336,h+.15,1.057,.05,2.28,.054,a),u%2===0){let d=t(r,l+u*.336,h+.7,1.1,.035,.59,.025,a);d.rotation.z=u%4===0?.52:-.52}for(let u of[-.64,.52,1.13])t(r,l,h+u,1.063,2.81,.065,.044,a);for(let u of[-1,1])t(r,l+u*1.45,h,.95,.16,2.65,.22,a)}t(r,l,9.98,.66,3.3,.28,1.16,a);for(let h of[-1.23,1.23]){let u=l+h;t(r,u,3.63,.43,.27,.78,.26,a),t(r,u,3.9,.57,.4,.48,.29,a),t(r,u,3.28,.3,.16,.4,.23,a)}}for(let c of[-1.45,1.45]){for(let l of[5.75,8.57])yi(r,c,l,.28,1.04,1.94,a,t);os(r,c,7.66,.83,1.74,t,a)}p0(r,0,4.32,.93,6.65,t,a)}function W2(s,e){let{block:t,arch:n,stone:i}=e,r=Kc(s,[-182.45,-129.24],[-169.61,-117.9],e),o="#c8b69b",a=i("#8e5142","#8e6e5f",7,18,2.3);t(r,0,5.3,.09,17.1,10.55,.25,a),t(r,0,2.03,.22,17.21,4.02,.26,"#aaa293"),t(r,0,4.19,.51,17.25,.3,.61,o),t(r,0,10.55,.28,17.56,.25,.65,o),t(r,0,1.81,.44,3.63,3.6,.22,"#363431"),t(r,0,3.55,.61,4.02,.26,.27,o),t(r,0,6.02,.47,4.95,3.06,.68,o);for(let c of[-1.57,0,1.57])yi(r,c,6.03,.83,1.35,2.63,o,t,"shutter");os(r,0,7.59,1.11,4.9,t,o);for(let c of[-1,1]){let l=c*5.74;t(r,l,7.09,.24,3.46,7.1,.38,o),t(r,l,11.06,-.35,3.6,.95,1.5,"#615653"),n(r,l,7.49,.51,2.32,2.58,"#6f6354"),yi(r,l,6.4,.51,1.66,1.86,o,t,"shutter"),os(r,l,5.38,.9,2.38,t,o),n(r,l,.12,.38,2.89,3.46,"#74675b"),n(r,l,.17,.48,2.54,3.1,"#47443d");for(let h of[-1,1])t(r,l+h*1.55,7.29,.53,.26,6.7,.44,o)}p0(r,0,10.67,.53,7.1,t,o)}var Jc={"5640602WM8854S":{height:8.7,wall:"#c7ab8e",draw:H2},"5642672WM8854S":{height:10.45,wall:"#a64d37",draw:G2},"5642667WM8854S":{height:10.3,wall:"#b5a28d",draw:W2}};var g0=new fi(1,1,1),X2=new Fr(1,2),$c=new Map,zn=s=>typeof s!="string"?s:($c.has(s)||$c.set(s,new Ct({color:s,roughness:.89})),$c.get(s));function rt(s,e,t,n,i,r,o,a,c=0){let l=new tt(g0,zn(a));return l.position.set(e,t,n),l.scale.set(i,r,o),l.rotation.y=c,l.castShadow=l.receiveShadow=!0,s.add(l),l}function as(s,e,t,n,i){let r=document.createElement("canvas");r.width=r.height=256;let o=r.getContext("2d");o.fillStyle=e,o.fillRect(0,0,256,256);let a=27,c=()=>(a=Math.imul(a,1664525)+1013904223>>>0,a/4294967296),l=256/t,h=256/n;for(let d=0;d<n;d++)for(let f=-1;f<t;f++)o.fillStyle=s,o.fillRect((f+d%2*.5)*l+1,d*h+1,l-1.6,h-1.6),o.fillStyle=c()<.5?"#462616":"#fff4d8",o.globalAlpha=c()*.22,o.fillRect((f+d%2*.5)*l+1,d*h+1,l-1.6,h-1.6),o.globalAlpha=1;for(let d=0;d<5800;d++)o.fillStyle=c()<.5?"#28190e14":"#fff9e324",o.fillRect(c()*256,c()*256,1+c()*3,1);let u=new Ln(r);return u.colorSpace=gt,u.wrapS=u.wrapT=Cn,u.repeat.setScalar(1/i),u.anisotropy=4,new Ct({map:u,bumpMap:u,bumpScale:.038,roughness:.91})}function Bn(s,e,t){let n=!1;for(let i=0,r=t.length-1;i<t.length;r=i++){let[o,a]=t[i],[c,l]=t[r];a>e!=l>e&&s<(c-o)*(e-a)/(l-a)+o&&(n=!n)}return n}function Qc(s){let[e,...t]=s,n=r=>r.map(([o,a])=>new Me(o,a)),i=new Jn(n(e));return i.holes=t.map(r=>new Xi(n(r))),i}function q2(s,e,t,n,i,r=0){let o=Qc(e),a=t?new Yi(o,{depth:t,bevelEnabled:!1}):new xi(o);a.rotateX(Math.PI/2);let c=new tt(a,t?[zn(i),zn(n)]:new Ct({color:i,side:Jt}));c.position.y=r+t,c.castShadow=!!t,c.receiveShadow=!0,s.add(c)}function Tn(s,e,t,n,i,r,o){let a=i/2,c=r-a,l=new Jn;l.moveTo(-a,0),l.lineTo(a,0),l.lineTo(a,c),l.absarc(0,c,a,0,Math.PI,!1),l.lineTo(-a,0);let h=new tt(new Yi(l,{depth:.07,bevelEnabled:!1,curveSegments:9}),zn(o));h.position.set(e,t,n),s.add(h)}function ro(s,e,t,n=0){let i=new bt;return i.position.set((e[0]+t[0])/2,n,(e[1]+t[1])/2),i.rotation.y=Math.atan2(e[1]-t[1],t[0]-e[0]),s.add(i),i}function x0(s,e,t,n,i,r,o){let a=new tt(new Os(e,t,n,24),zn(r));a.position.set(0,i,o),a.castShadow=!0,s.add(a)}function Y2(s,e,t){let n=ro(s,[26.59,-14.89],[32.52,9.78],t(29.56,-2.56)),i="#aa8860",r="#c09e71",o="#84694f";rt(n,0,7.05,.14,25.25,14.1,.44,i);for(let x=0;x<5;x++){let g=(x-2)*4.65;Tn(n,g,.55,.39,3.55,5.25,r),Tn(n,g,.57,.49,3.05,4.93,"#312a23");for(let m=-5;m<=5;m++)rt(n,g+m*.24,1.98,.6,.033,2.85,.055,"#494239");if(x===2)Tn(n,g,7.55,.44,2.1,3.6,r),Tn(n,g,7.7,.54,1.6,3.15,o);else{rt(n,g,9,.48,2.25,3.05,.22,o),rt(n,g,9,.62,1.62,2.55,.12,"#665748"),rt(n,g,10.58,.65,2.45,.25,.49,r);for(let m=-2;m<=2;m++)rt(n,g+m*.29,7.45,.63,.14,.56,.15,r)}}for(let x=0;x<6;x++){let g=(x-2.5)*4.68;rt(n,g,6.8,.47,.74,12.7,.45,e),rt(n,g,12.9,.61,1.13,.45,.64,r)}for(let[x,g]of[[.33,.32],[6.62,.24],[12.15,.23],[13.46,.3],[14.12,.46]])rt(n,0,x,.49,25.5,g,.9,r);let a=new Jn;a.moveTo(-9.3,14.2),a.lineTo(9.3,14.2),a.lineTo(0,18.05),a.closePath();let c=new tt(new Yi(a,{depth:.65,bevelEnabled:!1}),zn(o));c.position.z=.2,n.add(c);for(let x of[-1,1]){let g=rt(n,x*4.65,16.15,.91,10.05,.35,.55,r);g.rotation.z=-x*.392}let l=document.createElement("canvas");l.width=l.height=128;let h=l.getContext("2d");h.fillStyle="#eee2bd",h.fillRect(0,0,128,128),h.strokeStyle="#3e3326",h.lineWidth=3,h.beginPath(),h.arc(64,64,59,0,7),h.stroke();for(let x=0;x<12;x++){let g=x*Math.PI/6;h.beginPath(),h.moveTo(64+Math.sin(g)*48,64+Math.cos(g)*48),h.lineTo(64+Math.sin(g)*55,64+Math.cos(g)*55),h.stroke()}h.beginPath(),h.moveTo(91,46),h.lineTo(64,64),h.lineTo(48,50),h.stroke();let u=new Ln(l);u.colorSpace=gt;let d=new tt(new Gi(.79,32),new Ct({map:u}));d.position.set(0,15.95,.94),n.add(d),rt(n,0,16.7,-3.3,6.5,6.1,6.3,e),rt(n,0,19.65,-3.3,7.05,.58,6.9,r),x0(n,2.67,2.67,5.15,22.35,i,-3.3);for(let x=0;x<8;x++){let g=x*Math.PI/4,m=new bt;m.rotation.y=g,m.position.set(Math.sin(g)*2.65,20.65,-3.3+Math.cos(g)*2.65),n.add(m),Tn(m,0,0,.03,1.08,3.5,o),Tn(m,0,.1,.13,.83,3.14,"#282421")}x0(n,2.95,2.95,.5,25.04,r,-3.3);let f=new tt(new Or([[2.83,0],[2.65,.85],[2.18,1.82],[1.45,2.55],[.87,2.8]].map(([x,g])=>new Me(x,g)),28),zn(o));f.position.set(0,25.25,-3.3),f.castShadow=!0,n.add(f),x0(n,.82,.95,1.8,28.85,r,-3.3),x0(n,.14,1.02,1.05,30.23,o,-3.3),rt(n,0,31.22,-3.3,.09,1.23,.09,"#504a3b"),rt(n,0,31.44,-3.3,.76,.09,.09,"#504a3b")}function Z2(s,e,t){for(let[n,i,r]of[[[-28.82,28.67],[-37.21,32.56],3],[[-38.7,31.67],[-41.66,8.89],8]]){let o=ro(s,n,i,t((n[0]+i[0])/2,(n[1]+i[1])/2)),a=Math.hypot(n[0]-i[0],n[1]-i[1]);rt(o,0,3.65,.13,a,7.3,.42,e);for(let c of[.35,3.62,7.2])rt(o,0,c,.36,a,.22,.52,"#a78059");rt(o,0,3.58,.64,a,.19,.9,"#836045");for(let c=0;c<r;c++){let l=a/r,h=(c+.5)*l-a/2;for(let u of[.58,4.24])Tn(o,h,u,.41,l*.79,2.56,"#9b6749"),Tn(o,h,u+.08,.51,l*.64,2.35,"#d7cbb4"),Tn(o,h,u+.19,.61,l*.51,2.06,"#48433c"),rt(o,h,u+1.15,.73,l*.51,.07,.07,"#c7c2ae"),rt(o,h,u+1.13,.73,.067,1.91,.067,"#c7c2ae")}if(r===8){for(let h=0;h<3;h++)rt(o,0,.085+h*.16,.82+(2-h)*.37,5.9,.17,1,"#aaa292");let c=rt(o,-6,.23,1.08,5.1,.18,1.06,"#b1aa9c");c.rotation.z=.09;let l=rt(o,-6,1.02,1.58,5.1,.048,.048,"#9b9e91");l.rotation.z=.09;for(let h=0;h<5;h++)rt(o,-8.4+h*1.16,.65+h*.1,1.58,.045,.58,.045,"#9b9e91")}}}var ld=["#d7c4a4","#c19261","#e0d9c6","#b8694e","#d4aa60","#bdb3a0","#ac8c75"];function K2(s){let e=s.slice(0,-1).filter((n,i)=>!i||Math.hypot(n[0]-s[i-1][0],n[1]-s[i-1][1])>.015),t=0;for(;t<e.length&&e.length>3;){let n=e[(t+e.length-1)%e.length],i=e[t],r=e[(t+1)%e.length];io(i[0],i[1],n,r).distance<.041?(e.splice(t,1),t=Math.max(0,t-1)):t++}return[...e,e[0]]}function J2(s,e,t,n,i,r,o,a,c,l){for(let h=1;h<e.length;h++){let u=e[h-1],d=e[h],f=d[0]-u[0],x=d[1]-u[1],g=Math.hypot(f,x);if(g<2.8)continue;let m=(u[0]+d[0])/2,p=(u[1]+d[1])/2,M=-x/g,y=f/g,v=F=>!r(m+F*M*.62,p+F*y*.62)&&i(m+F*M*1.35,p+F*y*1.35),R=v(1);if(!R&&!v(-1))continue;let b=R?ro(s,u,d,o):ro(s,d,u,o);cd(b,g,t,n,F=>a(m+Math.cos(b.rotation.y)*F+Math.sin(b.rotation.y)*.48,p-Math.sin(b.rotation.y)*F+Math.cos(b.rotation.y)*.48)-o,c(m,p)<8,{block:rt,arch:Tn},l)}}function $2(s){s.updateMatrixWorld(!0);let e=new Map;s.traverse(t=>{if(t.geometry===g0){let n=t.getWorldPosition(new I),i=[t.material.id,Math.floor(n.x/55),Math.floor(n.z/55)].join(":");e.has(i)||e.set(i,{mat:t.material,objects:[]}),e.get(i).objects.push(t)}});for(let{mat:t,objects:n}of e.values()){let i;if(t.map){let r=n.map(a=>{let c=g0.clone(),l=c.attributes.uv,{x:h,y:u,z:d}=a.scale;for(let f=0;f<l.count;f++){let x=Math.floor(f/4);l.setXY(f,l.getX(f)*(x<2?d:h),l.getY(f)*(x===2||x===3?d:u))}return c.applyMatrix4(a.matrixWorld),a.removeFromParent(),c}),o=td(r);for(let a of r)a.dispose();i=new tt(o,t)}else i=new Kn(g0,t,n.length),n.forEach((r,o)=>{i.setMatrixAt(o,r.matrixWorld),r.removeFromParent()});i.castShadow=i.receiveShadow=!0,s.add(i)}}function hd(s,e,t){let n=new bt;s.add(n);let i=e.streets.find(O=>O.id==="22977517").points,r=e.streets.filter(O=>!O.area).map(O=>({...O,width:O.kind==="tertiary"?7:O.kind==="pedestrian"?3.5:5.4})),o=e.buildings.flatMap(O=>O.polygons),a=new Map,c=20;for(let O of o){let k=O[0],ie=de=>k.map(ae=>Math.floor(ae[de]/c)),X=ie(0),re=ie(1);for(let de=Math.min(...X);de<=Math.max(...X);de++)for(let ae=Math.min(...re);ae<=Math.max(...re);ae++){let J=de+","+ae;a.has(J)||a.set(J,[]),a.get(J).push(O)}}let l=(O,k)=>(a.get(Math.floor(O/c)+","+Math.floor(k/c))||[]).some(([ie,...X])=>Bn(O,k,ie)&&!X.some(re=>Bn(O,k,re))),h=nd(t),u=rd(r,h.height),d=(O,k,ie,X)=>io(O,k,ie,X).distance,f=(O,k,ie,X)=>O.points.some((re,de)=>de&&d(k,ie,O.points[de-1],re)<O.width/2+X),x=r.filter(O=>e.route.ids.includes(O.id)).flatMap(O=>O.points.slice(1).map((k,ie)=>[O.points[ie],k])),g=(O,k)=>Math.min(...x.map(([ie,X])=>d(O,k,ie,X))),m,p=[],M=(O,k,ie)=>O.some(([X,re,de])=>(k-X)**2+(ie-re)**2<de*de),y=(O,k)=>l(O,k)||M(p,O,k)||m&&(Bn(O,k,m.island)||M(m.props,O,k))||!1,v=(O,k)=>Bn(O,k,i)||Bn(O,k,e.route.mercadal)||r.some(ie=>f(ie,O,k,Js.has(ie.id)?5.6:2.4))||O<-27&&O>-43&&k>7&&k<32;h.base(n,"#8e8272");let R=as("#696966","#676762",1,1,1.3),b=(O,k,ie)=>h.surface(new xi(Qc([O])),k,ie);for(let O of r)for(let k=1;k<O.points.length;k++){let ie=O.points[k-1],X=O.points[k],re=X[0]-ie[0],de=X[1]-ie[1],ae=Math.hypot(re,de);if(ae<.1)continue;let J=O.width/2,oe=(Se,W,L)=>[Se[0]+(re*L-de*W)/ae,Se[1]+(de*L+re*W)/ae];Js.has(O.id)||b([oe(ie,-J,-.26),oe(X,-J,.26),oe(X,J,.26),oe(ie,J,-.26)],R,-.045)}let P=as("#a2a19e","#807c76",6,6,3.4);b(i,P,.008);let F=as("#c6b598","#a99c83",4,7,5.6),w=(O,k)=>[O*.908+k*.419-6,-O*.419+k*.908+2];for(let O=-39;O<=32;O+=7.1)for(let k=-35;k<40;k+=1.2)for(let ie of[0,1]){let X=(de,ae)=>ie?w(ae,de):w(de,ae),re=[X(O-.22,k),X(O+.22,k),X(O+.22,k+1.201),X(O-.22,k+1.201)];re.every(([de,ae])=>Bn(de,ae,i))&&b(re,F,.023+ie*.002)}let S=as("#a66a47","#9c795d",8,16,2.4),D=as("#af9069","#91785a",5,9,3.6),Y=ld.map(O=>as(O,O,3,3,4.4));e.buildings.forEach((O,k)=>{let ie=O.landmark||(O.ref==="5840028WM8854S"?"church":O.ref==="5539343WM8853N"?"market":""),X=Jc[O.ref],re=O.floors||3+(k%4===0?1:k%7===0?-1:0),de=X?.height??(ie==="hall"?8.1:ie==="church"?11.8:ie==="market"?7.05:3.15+Math.max(0,re-1)*2.8+.46);for(let ae of O.polygons){let J=ae[0],oe=J.map(([le,se])=>u(le,se)).sort((le,se)=>le-se),Se=oe[Math.floor(oe.length/2)],W=oe[0]-.45,L=X?.wall?zn(X.wall):ie==="church"?D:ie==="market"||ie==="hall"||k%6===0||re>=6?S:Y[k%ld.length];q2(n,ae,de+Se-W,L,k%3?"#875942":"#9e674a",W);let G=O.ref==="5840001WM8854S"?"raso-red":O.ref==="5640917WM8854S"?"raso-white":re>=6?"apartment":null;!ie&&!X&&J2(n,K2(J),de,k,v,l,Se,u,g,G)}});let te={block:rt,stone:as,material:zn,facade:ro,arch:Tn,shape:Qc,terrain:h,grade:u};for(let O of Object.values(Jc))O.draw(n,te);Y2(n,D,u),Z2(n,S,u),[[-29,3],[-32,17],[-14,-8],[4,-15],[19,-13],[24,-3],[26,5],[19,8],[-11,13],[-18,16]].forEach(([O,k],ie)=>{if(y(O,k))return;let X=new bt;if(X.position.set(O,u(O,k),k),n.add(X),ie%3===0){p.push([O,k,.15]),rt(X,0,2.65,0,.14,5.3,.14,"#404a49"),rt(X,0,.27,0,.27,.54,.27,"#494b42");for(let re of[-1,1])rt(X,re*.42,4.85,0,.82,.09,.11,"#414847"),rt(X,re*.83,4.82,0,.36,.15,.25,"#d3c9ac")}else{p.push([O,k,.48]),rt(X,0,.19,0,.99,.38,.99,"#8e6e52"),rt(X,0,1.12,0,.17,1.85,.17,"#5e4d37");for(let re=0;re<4;re++){let de=new tt(X2,zn(["#46613a","#526d43","#5c7546","#405d3b"][re]));de.position.set((re-1.5)*.24,2.14+re%2*.34,Math.sin(re)*.34),de.scale.set(.73,.65,.64),de.castShadow=!0,X.add(de)}}});for(let[O,k]of[[-13,6],[-8,4],[12,4]]){let ie=u(O,k),X=new bt;X.position.set(O,ie,k),X.rotation.y=.42,n.add(X);for(let re of[-1,1])rt(X,re*1.04,.28,0,.3,.56,.63,"#d1cbc1"),rt(X,re*1.04,.66,-.16,.3,.24,.31,"#d1cbc1");rt(X,0,.37,0,1.9,.31,.52,"#c7c0b3");for(let re=-2;re<=2;re++)rt(X,0,.56,re*.082,1.9,.065,.069,"#805747");for(let re of[-.78,-.39,0,.39,.78])p.push([O+Math.cos(.42)*re,k-Math.sin(.42)*re,.33])}return m=od(n,e,r,l,te),h.finish(n),$2(n),{plaza:i,roads:r,walkable:v,blocks:y,grade:u,animate:m.animate,metresAboveSeaLevel:h.zero,routeRoads:m.routeRoads,island:m.island,streetAt:(O,k)=>Bn(O,k,i)?"Plaza del Raso":Math.hypot(O+292,k+199)<31?"Glorieta de Quintiliano":r.find(ie=>ie.name&&f(ie,O,k,3.8))?.name||"Casco hist\xF3rico"}}var ud={man:{jacket:5399895,pants:4277322,skin:12816752,hair:4207660,boot:4995890},woman:{jacket:10508098,pants:4019052,skin:13211260,hair:4599331,boot:6308921},mayor:{jacket:5857909,pants:5657680,skin:12952202,hair:8484974,boot:4275509},neighbour:{jacket:9141345,pants:5594448,skin:11436127,hair:6640454,boot:4669496}};function jc(s,e="man",t=!1){e=e.replace(/-original$/,"");let n=[],i=[],r=[],o=[],a=[],c=[],l=e.endsWith("-demo");l&&(e=e.slice(0,-5));let h=e==="woman",u=e==="mayor",d=ud[e]||ud.man,f={...d,...t?{jacket:h?8408389:4414316}:null},x=new Fe(f.jacket),g=new Fe(f.pants),m=(W,L,G)=>[[s[W],1-G],[s[L],G]],p=(W,L,G)=>Ge.smoothstep(G,W,L);function M(W,L,G,le,se){let xe=new Fe(le),fe=.97+.018*Math.sin(W*67+L*91+G*38);n.push(W,L,G),i.push(xe.r*fe,xe.g*fe,xe.b*fe);let me=se.filter(pe=>pe[1]>0);for(let pe=0;pe<4;pe++)r.push(me[pe]?.[0]||0),o.push(me[pe]?.[1]||0)}let y=(W,L)=>W.clone().multiplyScalar(L);function v(W,L,G,le,se=20,xe){let fe=n.length/3;for(let me of W)for(let pe=0;pe<=se;pe++){let K=pe/se*Math.PI*2,[E,U,C]=L==="y"?[me[0]+Math.cos(K)*me[3],me[1],me[2]+Math.sin(K)*me[4]]:L==="x"?[me[0],me[1]+Math.cos(K)*me[3],me[2]+Math.sin(K)*me[4]]:[me[0]+Math.cos(K)*me[3],me[1]+Math.sin(K)*me[4],me[2]];xe&&([E,U,C]=xe(E,U,C,K)),M(E,U,C,typeof G=="function"?G(E,U,C,K):G,le(E,U,C))}for(let me=0;me<W.length;me++)c.push([fe+me*(se+1),fe+me*(se+1)+se]);for(let me=0;me<W.length-1;me++)for(let pe=0;pe<se;pe++){let K=fe+me*(se+1)+pe,E=K+se+1;L==="y"?a.push(K,E,K+1,E,E+1,K+1):a.push(K,K+1,E,E,K+1,E+1)}}function R(W,L,G,le,se=16,xe=9){let fe=[];for(let me=0;me<=xe;me++){let pe=me/xe*Math.PI;fe.push([W[0],W[1]-Math.cos(pe)*L[1],W[2],Math.max(1e-4,Math.sin(pe)*L[0]),Math.max(1e-4,Math.sin(pe)*L[2])])}v(fe,"y",G,()=>[[s[le],1]],se)}let b=(W,L)=>L<1.15?m("pelvis","spine",p(.92,1.16,L)):m("spine","chest",p(1.18,1.43,L)),P=h?.201:.181,F=h?.148:.179,w=h?.2:.231,S=t?.011:0;v([[0,.875,-.008,P,.117],[0,.916,-.005,P+.003,.124],[0,.968,-.011,P-.005,.119],[0,1.037,-.014,F+.011,.113],[0,1.102,-.017,F,.108],[0,1.165,-.014,F+.012,.117],[0,1.218,-.008,w-.034,.129],[0,1.27,.002,w-.025,h?.145:.137],[0,1.332,-.002,w-.014,.132],[0,1.383,-.008,w,.118],[0,1.431,-.009,w-.009,.102],[0,1.465,-.007,w-.048,.092],[0,1.497,0,.08,.067]].map(([W,L,G,le,se])=>[W,L,G,le+S,se+S]),"y",(W,L,G,le)=>y(x,1+.065*Math.sin(L*61+le*.92)+(L<.93?-.16:0)),b,32),v([[0,.805,-.012,P-.02,.099],[0,.854,-.013,P+.014,.119],[0,.901,-.006,P+.01,.126],[0,.958,-.006,P,.118]],"y",f.pants,()=>[[s.pelvis,1]],28),v([[0,1.47,0,.059,.059],[0,1.54,0,.06,.061],[0,1.58,.006,.065,.064]],"y",f.skin,(W,L)=>m("neck","head",p(1.51,1.57,L)),18);let D=new Fe(f.skin),Y=new Fe(11892320),te=new Fe(6050120),ee=(W,L,G)=>Math.exp(-(((W-L)/G)**2));function O(W,L,G){if(G<.037)return D;let le=ee(Math.abs(W),.059,.024)*ee(L,1.65,.022),se=ee(L,1.594,.036);return D.clone().lerp(Y,le*(h?.31:.21)).lerp(te,(h?0:u?.1:.17)*se)}v([[0,1.545,.017,.036,.043],[0,1.559,.021,.049,.058],[0,1.575,.017,.061,.069],[0,1.599,.013,.073,.079],[0,1.622,.01,.081,.083],[0,1.645,.004,.087,.088],[0,1.663,0,.089,.089],[0,1.682,0,.09,.089],[0,1.695,0,.087,.088],[0,1.711,-.004,.086,.09],[0,1.748,-.009,.078,.083],[0,1.775,-.012,.061,.069],[0,1.796,-.016,.031,.039],[0,1.801,-.016,.001,.001]],"y",O,()=>[[s.head,1]],36,(W,L,G,le)=>{let se=Math.max(0,Math.sin(le))**3,xe=1-(h?.14:.03)*ee(L,1.571,.061),fe=1+(h?.045:0)*ee(L,1.644,.027);return[W*xe*fe*(h?.95:1),L,G+se*((h?.017:.023)*ee(W,0,.019)*ee(L,1.665,.036)-.011*ee(Math.abs(W),.035,.021)*ee(L,1.686,.013)+.005*ee(W,0,.033)*ee(L,1.624,.012))]});let ie=new Fe(t?5001555:f.hair),X=[],re=(W,L)=>h&&L<1.58?m("neck","head",p(1.46,1.58,L)):[[s.head,1]];for(let W=0;W<=16;W++){let L=W/16*Math.PI/2,G=1.713+Math.sin(L)*(t?.103:h?.111:.092);X.push([0,G,-.011,Math.max(.001,Math.cos(L)*(h?.102:.093)),Math.max(.001,Math.cos(L)*(h?.108:.094))])}if(v(X,"y",(W,L,G,le)=>y(ie,1+.12*Math.sin((h?23:14)*le+L*49)),re,36,(W,L,G,le)=>{let se=p(.03,.78,Math.sin(le)),xe=1-p(1.72,1.814,L),fe=h&&!t?(.006*Math.sin(le*17+L*84)+.004*Math.sin(le*29-L*124))*xe:0;return[W+Math.cos(le)*fe,L-xe*(se*(.018+.012*Math.sin(le*3))+(1-se)*(h?.079:.057)),G+Math.sin(le)*fe]}),h){let L=function(le,se,xe,fe,me,pe,K,E){let N=n.length/3;for(let z=0;z<=18;z++){let H=z/18,$=K+H*Math.PI*2*fe,he=.7+.3*Math.sin(H*Math.PI),T=le+Math.cos($)*pe*he,_=xe+Math.sin($)*pe*he,V=se-me*H;for(let ne=0;ne<=7;ne++){let q=ne/7*Math.PI*2,Z=(.009+.004*Math.sin(H*Math.PI))*(.36+.64*Math.sin(Math.PI*H)**.24);M(T+Math.cos($)*Math.cos(q)*Z,V+Math.sin(q)*Z,_+Math.sin($)*Math.cos(q)*Z,y(W,.89+.18*Math.sin(q+H*4)+.09*(E%3)),re(T,V))}c.push([N+z*8,N+z*8+7])}for(let z=0;z<18;z++)for(let H=0;H<7;H++){let $=N+z*8+H,he=$+7+1;a.push($,$+1,he,he,$+1,he+1)}},W=new Fe(f.hair),G=t?1:2;for(let le=0;le<G;le++)for(let se=0;se<12;se++){let xe=Math.PI*(.94+se*.102)+le*.13,fe=Math.cos(xe)*(.091+le*.012),me=-.006+Math.sin(xe)*(.092+le*.009);L(fe,1.725+le*.052,me,1.7+se%4*.26,.15+le*.037+se%3*.024,.016+se%3*.003,se*.79,le*12+se)}if(!t)for(let le=0;le<8;le++){let se=.27+le*.36;L(Math.cos(se)*.085,1.776+.014*Math.sin(se),Math.sin(se)*.061,1.22,.066+le%3*.013,.014,le*.52,le)}}for(let W of[-1,1])R([W*(h?.081:.087),1.656,-.003],[.013,.026,.016],f.skin,"head",12,7),R([W*(h?.088:.094),1.656,.005],[.006,.014,.01],10777440,"head",10,6),R([W*.034,1.687,.079],[.014,.0046,.007],13945788,"head",12,5),R([W*.034,1.687,.085],[.005,.0046,.003],h?5196856:3818297,"head",10,5),R([W*.035,1.701,.081],[.019,.0031,.005],f.hair,"head",12,4);R([0,1.655,.106],[.013,.012,.011],f.skin,"head",12,7),R([0,1.622,.094],[.023,.003,.005],h?10050643:8673357,"head",14,5);for(let W of[-1,1])R([W*.044,1.483,.052],[.031,.025,.025],6910558,"chest",12,5);if(l){v([[0,1.445,-.005,.096,.073],[0,1.471,-.012,.081,.069],[0,1.497,-.009,.07,.062],[0,1.505,-.008,.067,.06]],"y",(L,G,le,se)=>y(x,.72+.18*Math.cos(se)),b,28);for(let L of[-1,1]){let G=[[L*.149,1.245,-.1,.009,.006],[L*.171,1.3,-.1,.009,.006],[L*.182,1.35,-.091,.008,.006],[L*.162,1.416,-.076,.007,.006]];v(G,"y",y(x,.64),b,8);let le=[[L*.092,.817,-.088,.044,.006],[L*.094,.853,-.112,.053,.005],[L*.096,.889,-.112,.048,.005]];v(le,"y",y(g,.82),()=>[[s.pelvis,1]],12)}}let de=[[0,.902,.121],[0,.968,.109],[0,1.037,.101],[0,1.102,.093],[0,1.165,.105],[0,1.218,.123],[0,1.27,h?.149:.141],[0,1.332,.132],[0,1.383,.111],[0,1.431,.096],[0,1.465,.087],[0,1.494,.069]].map(([W,L,G])=>[W,L,G+S,.005,.004]);v(de,"y",t?12696484:9668470,b,8);for(let W of[-1,1]){let L=[[W*.09,.966,.101,.006,.003],[W*.106,.992,.085,.006,.003],[W*.121,1.018,.063,.006,.003],[W*.139,1.047,.048,.005,.003]].map(([G,le,se,xe,fe])=>[G,le,se+S,xe,fe]);v(L,"y",y(x,.72),b,8)}for(let[W,L]of[[-1,"right"],[1,"left"]]){let G=W*.105,le=(pe,K)=>K>.84?m(L+"Thigh","pelvis",p(.84,.95,K)):m(L+"Shin",L+"Thigh",p(.4,.56,K));if(v([[G,.085,0,.052,.053],[G,.14,-.005,.054,.058],[G,.19,-.01,.061,.062],[G,.27,-.02,.066,.07],[G,.34,-.015,.068,.071],[G,.4,-.004,.062,.066],[G,.47,.008,.065,.07],[G,.52,.008,.071,.073],[G,.6,.004,.079,.081],[G,.69,-.003,.086,.087],[G,.81,-.009,.094,.093],[G,.91,-.007,.095,.09]].map(([pe,K,E,U,C])=>[pe+(h?W*p(.63,.91,K)*.016:0),K,E,U*(h?.91+.14*p(.49,.84,K):1.02),C*(h?.92:1.04)]),"y",(pe,K,E,U)=>y(g,.97+.09*Math.sin(K*81)*Math.exp(-Math.abs(K-.48)*6)+.06*Math.sin(U)),le,20),v([[G,.055,-.102,.001,.001],[G,.066,-.077,.073,.058],[G,.067,0,.08,.06],[G,.061,.13,.078,.053],[G,.049,.202,.058,.036],[G,.048,.221,.001,.001]],"z",f.boot,()=>[[s[L+"Foot"],1]],18,l?(pe,K,E)=>[G+(pe-G)*.86,Math.max(.018,K),E<0?E*.9:E*.96]:void 0),l){v([[G,.035,-.087,.026,.014],[G,.034,-.064,.061,.019],[G,.033,.02,.07,.018],[G,.032,.13,.063,.017],[G,.033,.2,.041,.013],[G,.034,.212,.002,.002]],"z",3618611,()=>[[s[L+"Foot"],1]],20);for(let pe=0;pe<4;pe++){let K=.035+pe*.024;R([G,.118-pe*.005,K],[.027,.0029,.0038],8484198,L+"Foot",10,5)}}let se=[[W*.152,1.4,-.013,.012,.026]];for(let[pe,K,E,U]of[[.18,.065,.077,1.408],[.209,.083,.086,1.416],[.245,.085,.081,1.425],[.289,.079,.077,1.431],[.34,.073,.07,1.434],[.395,.068,.064,1.435],[.46,.061,.059,1.435],[.515,.056,.055,1.43],[.558,.057,.057,1.428],[.601,.06,.058,1.428],[.653,.057,.054,1.43],[.713,.052,.048,1.43],[.764,.046,.044,1.43],[.813,.041,.039,1.43],[.843,.037,.036,1.43]])se.push([W*pe,U,-.009,(K+S*.6)*(h?.91:1),E+S*.52]);let xe=pe=>{let K=Math.abs(pe);return K<.27?m("chest",L+"UpperArm",p(.17,.27,K)):K<.66?m(L+"UpperArm",L+"Forearm",p(.48,.63,K)):m(L+"Forearm",L+"Hand",p(.78,.85,K))};W<0&&se.reverse(),v(se,"x",(pe,K,E,U)=>y(x,Math.abs(pe)>.801?.77:1+.065*Math.sin(pe*73+U)),xe,22);let fe=t?4802369:f.skin,me=L+"Hand";R([W*.867,1.43,.001],[.042,.022,.035],fe,me,14,7);for(let pe=0;pe<4;pe++){let K=[.034,.043,.039,.028][pe];R([W*(.889+K*.43),1.422,(pe-1.6)*.015],[K*.57,.013,.0085],fe,me,8,5)}R([W*.865,1.411,.032],[.033,.013,.013],fe,me,10,5)}let ae=new ht;ae.setAttribute("position",new Ke(n,3)),ae.setAttribute("color",new Ke(i,3)),ae.setAttribute("skinIndex",new Bi(r,4)),ae.setAttribute("skinWeight",new Ke(o,4)),ae.setIndex(a),ae.computeVertexNormals();let J=ae.attributes.normal,oe=new I,Se=new I;for(let[W,L]of c)oe.fromBufferAttribute(J,W).add(Se.fromBufferAttribute(J,L)).normalize(),J.setXYZ(W,oe.x,oe.y,oe.z),J.setXYZ(L,oe.x,oe.y,oe.z);return ae.computeBoundingSphere(),ae}var dd=[{name:"idle",duration:1.9666666984558105,times:[0,.032778,.065556,.098333,.131111,.163889,.196667,.229444,.262222,.295,.327778,.360556,.393333,.426111,.458889,.491667,.524444,.557222,.59,.622778,.655556,.688333,.721111,.753889,.786667,.819444,.852222,.885,.917778,.950556,.983333,1.016111,1.048889,1.081667,1.114444,1.147222,1.18,1.212778,1.245556,1.278333,1.311111,1.343889,1.376667,1.409444,1.442222,1.475,1.507778,1.540556,1.573333,1.606111,1.638889,1.671667,1.704444,1.737222,1.77,1.802778,1.835556,1.868333,1.901111,1.933889,1.966667],rotations:{pelvis:[-.03686,-.368208,-.012334,.928931,-.037008,-.368406,-.012396,.928846,-.037137,-.368546,-.012451,.928784,-.037261,-.368545,-.012589,.928778,-.037385,-.36836,-.012755,.928844,-.037563,-.368028,-.01292,.928966,-.03783,-.367646,-.013061,.929104,-.038148,-.367319,-.013187,.929219,-.03842,-.367112,-.013281,.929288,-.038589,-.367044,-.013349,.929307,-.038694,-.367101,-.01341,.929279,-.038832,-.367231,-.013486,.929221,-.039075,-.367323,-.013576,.929173,-.039417,-.367239,-.013668,.929191,-.039796,-.366927,-.013788,.929296,-.040115,-.366527,-.013942,.929438,-.040294,-.36628,-.01412,.929525,-.040322,-.366329,-.014292,.929502,-.040268,-.366601,-.014439,.929394,-.040225,-.366889,-.014562,.92928,-.040233,-.367025,-.014646,.929225,-.040294,-.366977,-.014703,.929241,-.040382,-.366815,-.014746,.9293,-.040463,-.366636,-.014758,.929367,-.040514,-.366516,-.014742,.929412,-.040519,-.366501,-.014708,.929419,-.040472,-.366597,-.014675,.929383,-.040367,-.366758,-.014648,.929325,-.04022,-.366912,-.014627,.929271,-.040062,-.367022,-.014624,.929234,-.039927,-.367094,-.014623,.929211,-.039843,-.367124,-.014606,.929203,-.039826,-.367076,-.01459,.929223,-.039854,-.366927,-.01459,.929281,-.039879,-.366724,-.014611,.92936,-.039835,-.366582,-.014614,.929418,-.039678,-.366608,-.014548,.929415,-.039464,-.366804,-.014441,.929348,-.039282,-.367047,-.014331,.929262,-.039185,-.367173,-.014236,.929218,-.039158,-.367116,-.014153,.929243,-.039149,-.366966,-.014068,.929304,-.039107,-.366891,-.01396,.929337,-.039002,-.367002,-.013825,.929299,-.038861,-.36728,-.013682,.929198,-.038717,-.367609,-.013549,.929075,-.038586,-.367865,-.013443,.928981,-.038457,-.367982,-.013353,.928941,-.038321,-.367966,-.013262,.928955,-.038179,-.367862,-.013164,.929003,-.038038,-.367736,-.013051,.92906,-.037895,-.367666,-.012909,.929096,-.037753,-.367708,-.01276,.929087,-.037634,-.367863,-.012673,.929032,-.037535,-.368076,-.012628,.928952,-.037445,-.368265,-.012588,.928881,-.037354,-.368366,-.012547,.928845,-.037241,-.368357,-.012491,.928854,-.037094,-.368279,-.012419,.928892,-.036933,-.368221,-.012342,.928923,-.036851,-.368222,-.012305,.928926],spine:[.150427,.12189,-.028142,.980674,.150353,.121892,-.028132,.980686,.150198,.121897,-.028097,.98071,.149959,.121834,-.028009,.980757,.149633,.121671,-.027868,.980831,.149234,.121314,-.027627,.980943,.14878,.120935,-.02738,.981066,.148255,.120703,-.027166,.981179,.147646,.120644,-.026985,.981284,.146938,.120717,-.026829,.981385,.146185,.120865,-.026681,.981484,.145464,.121035,-.026525,.981574,.144815,.121156,-.026343,.98166,.144217,.121135,-.026121,.981756,.143619,.120943,-.025856,.981875,.142974,.120716,-.025574,.982004,.14228,.120612,-.025307,.982125,.14157,.12068,-.025088,.982224,.140893,.120836,-.024918,.982307,.140291,.120964,-.024765,.982381,.139756,.120992,-.024611,.982458,.139258,.120933,-.024465,.98254,.138775,.120855,-.024339,.982621,.138316,.120814,-.024237,.982693,.137918,.120819,-.02416,.98275,.13762,.120861,-.024114,.982788,.13747,.120922,-.024115,.982801,.137505,.120983,-.02417,.982787,.137722,.121037,-.02427,.982748,.138054,.121091,-.024393,.982692,.138442,.121144,-.024524,.982627,.13889,.121172,-.02465,.982558,.139439,.121147,-.024764,.98248,.140063,.121073,-.024866,.982398,.140674,.121,-.024969,.982317,.141215,.120983,-.025088,.982238,.141695,.121044,-.025237,.982158,.142164,.121141,-.025405,.982074,.142673,.121203,-.025566,.981988,.143237,.121191,-.025684,.981904,.143805,.121126,-.02577,.981827,.144309,.121064,-.02588,.981758,.144731,.121065,-.026026,.981692,.145109,.121148,-.026202,.981621,.145498,.121293,-.026399,.98154,.145929,.121464,-.026606,.98145,.146388,.121617,-.026802,.981357,.146862,.121711,-.026976,.98127,.147329,.121751,-.027134,.98119,.147778,.121758,-.027275,.981118,.148202,.121756,-.0274,.981051,.148596,.121756,-.027512,.980988,.148957,.121777,-.027607,.980928,.149274,.121837,-.027673,.980871,.149547,.121907,-.02771,.980819,.149788,.121956,-.027747,.980775,.150006,.121964,-.027809,.980739,.150188,.121951,-.027877,.980711,.150333,.12194,-.027937,.980689,.150466,.121935,-.027974,.980668,.150522,.121933,-.027991,.980659],chest:[.100634,.081017,-.018552,.991446,.100584,.081019,-.018541,.991451,.10048,.081022,-.018516,.991462,.10032,.080979,-.018464,.991482,.100102,.080869,-.018383,.991515,.099835,.080628,-.018239,.991564,.099531,.080372,-.018092,.991618,.099181,.080216,-.017968,.991668,.098774,.080174,-.017868,.991714,.098301,.080223,-.017786,.991758,.097798,.08032,-.017712,.991802,.097317,.080434,-.017632,.991841,.096884,.080513,-.017531,.991879,.096485,.080497,-.017401,.991921,.096085,.080367,-.017244,.991973,.095655,.080213,-.017081,.99203,.095191,.080143,-.016932,.992083,.094719,.080188,-.016815,.992127,.094267,.080293,-.016728,.992163,.093867,.080379,-.016648,.992195,.09351,.080397,-.016566,.992229,.093178,.080357,-.016489,.992264,.092856,.080304,-.016426,.9923,.092551,.080276,-.016379,.992332,.092286,.08028,-.016346,.992356,.092088,.080307,-.016331,.992373,.091988,.080348,-.016342,.992379,.092013,.08039,-.016386,.992372,.092159,.080427,-.016456,.992354,.092383,.080463,-.01654,.992329,.092643,.080499,-.016625,.992301,.092943,.080519,-.0167,.99227,.09331,.080501,-.016762,.992236,.093727,.080452,-.016815,.9922,.094135,.080403,-.01687,.992164,.094497,.080393,-.016937,.992129,.094817,.080434,-.017022,.992094,.09513,.080501,-.017116,.992057,.095469,.080543,-.017202,.992019,.095846,.080536,-.017256,.991983,.096224,.080492,-.01729,.991949,.09656,.08045,-.017342,.991919,.09684,.080451,-.01742,.99189,.097092,.080507,-.017518,.991859,.097351,.080605,-.017629,.991824,.097638,.080721,-.017744,.991784,.097944,.080825,-.01785,.991744,.098259,.080889,-.017941,.991706,.09857,.080916,-.018021,.991671,.098869,.080922,-.018092,.99164,.099151,.080921,-.018154,.99161,.099413,.080923,-.018208,.991583,.099653,.080938,-.018253,.991557,.099864,.080979,-.018282,.991532,.100047,.081026,-.018297,.991509,.100208,.081059,-.018314,.99149,.100354,.081065,-.018349,.991474,.100476,.081057,-.018388,.991462,.100572,.08105,-.018421,.991452,.100661,.081047,-.01844,.991443,.100698,.081046,-.018448,.991439],neck:[-.03756,-.011099,.00218,.99923,-.037258,-.011097,.002146,.999242,-.036717,-.011098,.002039,.999262,-.035852,-.011101,.001942,.999294,-.034619,-.011095,.00196,.999337,-.033056,-.011046,.00201,.99939,-.031272,-.010978,.002055,.999449,-.029427,-.010955,.002004,.999505,-.02767,-.010937,.001818,.999556,-.026038,-.010921,.001618,.9996,-.024434,-.01091,.001594,.999641,-.022752,-.010904,.001803,.99968,-.020988,-.010897,.002079,.999718,-.019209,-.010884,.002188,.999754,-.017479,-.010863,.00206,.999786,-.015888,-.010838,.001807,.999813,-.014612,-.010806,.001576,.999834,-.013842,-.010775,.001427,.999845,-.013613,-.010746,.001348,.999849,-.013738,-.010714,.00132,.999847,-.013931,-.010668,.001323,.999845,-.013991,-.010625,.001358,.999845,-.013901,-.0106,.001419,.999846,-.013788,-.010587,.001465,.999848,-.013821,-.01058,.001479,.999847,-.014097,-.010576,.001482,.999844,-.014594,-.010574,.0015,.999836,-.015193,-.010575,.001558,.999827,-.01577,-.010581,.001656,.999818,-.016265,-.010586,.001759,.99981,-.01669,-.010591,.001822,.999803,-.017089,-.010598,.001801,.999796,-.017494,-.010606,.001693,.999789,-.017912,-.010615,.001561,.999782,-.018361,-.010621,.001503,.999774,-.01891,-.010621,.001567,.999764,-.019668,-.010611,.001698,.999749,-.02071,-.010574,.001789,.999728,-.021981,-.010491,.001794,.999702,-.02328,-.010388,.00177,.999673,-.024375,-.010334,.001795,.999648,-.025164,-.010377,.001905,.999628,-.02576,-.010504,.002057,.999611,-.026387,-.010645,.002173,.999593,-.027194,-.010734,.00219,.99957,-.028155,-.010765,.002098,.999543,-.029138,-.010772,.001947,.999515,-.030024,-.010772,.001819,.999489,-.030784,-.010769,.001763,.999467,-.031471,-.010765,.001754,.999445,-.032173,-.010761,.001747,.999423,-.032946,-.01076,.001703,.999398,-.033782,-.010761,.001598,.99937,-.034607,-.01077,.001502,.999342,-.03533,-.010793,.001499,.999316,-.035891,-.010833,.001622,.999296,-.036303,-.010911,.001816,.99928,-.036639,-.011031,.001995,.999266,-.036984,-.011089,.002124,.999252,-.037363,-.011052,.002195,.999238,-.03756,-.011032,.002194,.999231],head:[-.054469,.176923,-.012971,.982631,-.054181,.176731,-.012884,.982682,-.053583,.176508,-.012584,.982759,-.052494,.176346,-.011985,.982854,-.050866,.176333,-.011117,.982953,-.048881,.176475,-.010164,.983038,-.046793,.176647,-.009296,.983117,-.0447,.176636,-.008456,.983224,-.042581,.176334,-.007469,.983381,-.04056,.175941,-.006416,.983544,-.038949,.175833,-.005732,.983632,-.037929,.176139,-.00571,.983618,-.037357,.176557,-.006068,.983562,-.036996,.176717,-.006233,.983547,-.0368,.176562,-.005949,.983583,-.036931,.176322,-.005425,.983625,-.037595,.176207,-.004999,.983622,-.038912,.176245,-.004812,.983565,-.040856,.17637,-.004781,.983464,-.043266,.176548,-.004726,.983329,-.045926,.176765,-.004495,.983171,-.048648,.176956,-.004043,.983007,-.051339,.17703,-.003443,.982859,-.054015,.177013,-.00283,.982721,-.056764,.177018,-.002306,.982567,-.059629,.177164,-.0019,.982371,-.06253,.177444,-.001593,.982141,-.065287,.177726,-.001361,.981911,-.067719,.177883,-.001164,.981718,-.069712,.177872,-946e-6,.981581,-.071197,.177725,-7e-4,.981501,-.072133,.177513,-513e-6,.981471,-.072536,.177323,-495e-6,.981476,-.072499,.177227,-688e-6,.981496,-.072174,.17725,-.001043,.981515,-.07173,.177372,-.001483,.981525,-.071337,.177563,-.001983,.981518,-.071104,.177814,-.002568,.981489,-.070995,.17811,-.003246,.981441,-.070825,.178391,-.003969,.981399,-.070372,.178548,-.004645,.981401,-.069514,.178494,-.005202,.981469,-.068333,.178252,-.005642,.981593,-.067065,.177954,-.006049,.981732,-.065945,.177731,-.00653,.981845,-.065046,.177599,-.007127,.981925,-.064261,.177474,-.007771,.981995,-.063426,.177292,-.008329,.982077,-.062471,.177086,-.008721,.982172,-.061443,.176924,-.009003,.982264,-.060447,.176806,-.009345,.982343,-.059569,.176682,-.009888,.982414,-.058824,.176568,-.010582,.982472,-.058147,.176563,-.011194,.982506,-.057468,.176703,-.011547,.982517,-.056809,.176858,-.011739,.982525,-.05626,.176867,-.01201,.982552,-.055823,.176744,-.012429,.982594,-.055363,.176673,-.012814,.982628,-.054785,.176802,-.012982,.982635,-.054458,.176927,-.013032,.98263],rightThigh:[-.021116,-.123655,-.129024,.983675,-.021028,-.123632,-.129078,.983673,-.020898,-.123588,-.129139,.983673,-.020561,-.12357,-.129102,.983687,-.019991,-.123549,-.129022,.983712,-.01918,-.12356,-.12898,.983732,-.018169,-.123626,-.12902,.983738,-.01702,-.123733,-.12912,.983732,-.015832,-.123834,-.129245,.983723,-.014691,-.123923,-.129372,.983712,-.013646,-.124001,-.129519,.983698,-.012707,-.124069,-.129718,.983676,-.011826,-.124127,-.129975,.983646,-.010903,-.124187,-.130252,.983612,-.009778,-.124282,-.130477,.983582,-.008464,-.1244,-.130597,.983564,-.007148,-.124488,-.130592,.983564,-.006041,-.124506,-.130508,.98358,-.005186,-.124482,-.130426,.983599,-.004468,-.124481,-.130414,.983604,-.003777,-.124534,-.130499,.983589,-.003014,-.124626,-.130631,.983562,-.002165,-.12472,-.13074,.983538,-.001305,-.124777,-.130822,.983522,-538e-6,-.124805,-.130893,.983509,32e-6,-.124831,-.130973,.983495,361e-6,-.124852,-.131048,.983483,472e-6,-.124853,-.131083,.983478,428e-6,-.124836,-.131051,.983484,275e-6,-.124816,-.130955,.9835,-42e-6,-.124791,-.130863,.983515,-565e-6,-.124776,-.13085,.983519,-.001222,-.124803,-.13091,.983507,-.00187,-.124853,-.130963,.983492,-.002389,-.124875,-.130914,.983495,-.002823,-.124834,-.130742,.983522,-.003355,-.124737,-.13051,.983563,-.004094,-.124604,-.13029,.983606,-.005044,-.124467,-.130143,.983639,-.006093,-.124377,-.130103,.98365,-.007091,-.124367,-.130142,.983639,-.007947,-.124391,-.130178,.983625,-.008685,-.124357,-.130132,.983629,-.009423,-.124211,-.129976,.983661,-.010244,-.124002,-.129771,.983706,-.011186,-.123842,-.129616,.983737,-.012224,-.12379,-.129548,.98374,-.013301,-.123808,-.129526,.983726,-.014342,-.123821,-.129479,.983716,-.015263,-.123799,-.129375,.983719,-.016068,-.123768,-.129256,.983726,-.016837,-.123761,-.129205,.98372,-.017611,-.123789,-.129243,.983698,-.018328,-.12383,-.129299,.983673,-.018974,-.123846,-.129345,.983652,-.019514,-.123822,-.12936,.983643,-.019945,-.123774,-.129319,.983646,-.020304,-.123721,-.129244,.983655,-.020629,-.123675,-.129151,.983666,-.020976,-.123627,-.129071,.983675,-.02116,-.123604,-.129029,.98368],rightShin:[.276294,-.075253,-.025752,.957776,.276116,-.075107,-.02564,.957842,.275883,-.075009,-.025523,.95792,.275461,-.075058,-.025463,.958039,.274836,-.07532,-.025448,.958198,.274054,-.075702,-.025443,.958393,.273145,-.076081,-.025443,.958622,.272066,-.076378,-.025421,.958906,.270771,-.076579,-.025352,.959258,.269282,-.076677,-.025236,.959672,.267768,-.076654,-.025091,.960101,.26643,-.076518,-.024959,.960488,.265386,-.076391,-.024902,.960789,.264526,-.076409,-.024923,.961024,.263561,-.076647,-.024943,.961269,.26227,-.07702,-.024883,.961594,.260667,-.077338,-.024737,.962008,.258957,-.077459,-.024546,.962465,.257372,-.077386,-.024337,.962901,.256029,-.07723,-.02412,.963277,.254927,-.077128,-.023917,.963583,.253931,-.077155,-.023776,.963847,.252919,-.077311,-.023743,.964101,.251873,-.077524,-.023795,.964357,.250873,-.077697,-.023872,.964601,.250042,-.07775,-.023908,.964812,.249445,-.077664,-.023871,.964974,.249069,-.077514,-.023794,.965085,.248863,-.077403,-.023728,.965149,.248842,-.07736,-.023701,.965159,.249155,-.077322,-.023694,.965081,.249926,-.07723,-.023671,.96489,.251085,-.077119,-.023623,.964599,.25236,-.077077,-.023575,.964271,.253421,-.077154,-.023567,.963986,.254122,-.077299,-.023623,.963789,.254604,-.077389,-.023726,.963652,.255181,-.077339,-.023851,.9635,.25616,-.077176,-.023979,.96325,.257587,-.077002,-.024088,.962881,.259231,-.076894,-.024168,.962446,.26075,-.076861,-.02426,.962036,.261935,-.076863,-.024436,.961709,.262841,-.076842,-.024717,.961457,.263683,-.076731,-.025024,.961227,.264679,-.076501,-.025218,.960966,.265918,-.076204,-.025239,.960647,.267326,-.075955,-.02516,.960278,.268733,-.075851,-.025108,.959895,.269968,-.0759,-.025144,.959544,.270985,-.076006,-.025237,.959246,.271867,-.07603,-.025315,.958993,.272707,-.075887,-.025337,.958765,.273499,-.075609,-.025329,.958561,.274231,-.075287,-.025332,.958378,.274842,-.075029,-.025366,.958222,.275316,-.074915,-.025455,.958092,.275683,-.074944,-.025558,.957982,.275958,-.075072,-.025653,.95789,.276209,-.0752,-.025727,.957806,.276327,-.075224,-.025763,.957769],rightFoot:[.177442,.007471,-.149938,-.972614,.177248,.007427,-.149795,-.972671,.177027,.007417,-.14968,-.972729,.176748,.007421,-.149647,-.972785,.176411,.007426,-.149718,-.972835,.176053,.007433,-.149879,-.972875,.17568,.00744,-.150071,-.972913,.175253,.007444,-.150257,-.972961,.174718,.007452,-.150416,-.973033,.174074,.007466,-.15054,-.973129,.173389,.007481,-.15065,-.973234,.172762,.007493,-.150783,-.973325,.17226,.0075,-.150991,-.973382,.171856,.007503,-.151278,-.973409,.171444,.007501,-.151582,-.973434,.17091,.007504,-.151812,-.973492,.170217,.007513,-.151919,-.973597,.16943,.007525,-.151916,-.973734,.168663,.007536,-.151855,-.973877,.168015,.007543,-.151801,-.973997,.167507,.007546,-.151805,-.974084,.167093,.007547,-.151906,-.974139,.166709,.007552,-.152105,-.974174,.166315,.007566,-.152365,-.974201,.165933,.007586,-.152619,-.974226,.16561,.007601,-.1528,-.974252,.165379,.007608,-.152873,-.97428,.165232,.007609,-.152865,-.974306,.16515,.007609,-.152815,-.974328,.165153,.007614,-.152751,-.974338,.16531,.007625,-.152688,-.974321,.165683,.007625,-.15262,-.974268,.166246,.007606,-.152536,-.974185,.16687,.007583,-.152443,-.974093,.167392,.007568,-.152345,-.974019,.167724,.007569,-.152233,-.97398,.167917,.007577,-.152092,-.973968,.168129,.007582,-.151931,-.973957,.168522,.007582,-.151783,-.973912,.169153,.00757,-.151688,-.973818,.169931,.007553,-.151645,-.973689,.170686,.007539,-.151624,-.97356,.171279,.007534,-.15161,-.973458,.171706,.007535,-.151585,-.973387,.172069,.007537,-.151525,-.973332,.172493,.007534,-.151386,-.973279,.173039,.007521,-.151145,-.973219,.17367,.007503,-.150863,-.973151,.174301,.007485,-.150617,-.973076,.174852,.007475,-.150446,-.973004,.175299,.007471,-.15033,-.972942,.175671,.007471,-.15023,-.97289,.176011,.007472,-.150129,-.972844,.176336,.007473,-.150032,-.9728,.176619,.007484,-.149986,-.972756,.176875,.007497,-.149976,-.972711,.177077,.0075,-.149967,-.972675,.177224,.007496,-.14996,-.97265,.177327,.007486,-.149955,-.972632,.177402,.007501,-.149946,-.972619,.177435,.007507,-.149942,-.972614],rightUpperArm:[.078315,-.112232,-.176677,.974708,.07816,-.112164,-.176893,.974689,.077982,-.112041,-.177176,.974666,.077976,-.111928,-.177445,.974631,.078197,-.111913,-.177611,.974584,.078687,-.112058,-.177655,.97452,.079427,-.112362,-.177664,.974424,.080387,-.112791,-.177754,.974279,.081549,-.113318,-.177979,.97408,.082849,-.113907,-.178337,.973836,.084138,-.114472,-.178829,.973569,.085239,-.114907,-.179455,.973307,.086049,-.115173,-.180146,.973077,.086592,-.115327,-.180736,.972901,.086999,-.115468,-.181041,.972791,.087447,-.115665,-.181002,.972735,.088059,-.115918,-.180727,.972701,.088813,-.116159,-.180402,.972664,.089557,-.116303,-.180155,.972624,.090139,-.116323,-.180008,.972595,.090541,-.116306,-.179931,.972574,.090874,-.116394,-.17991,.972536,.091264,-.116677,-.17997,.972455,.091737,-.117093,-.180098,.972336,.09221,-.11742,-.180166,.97224,.092574,-.117393,-.179966,.972245,.092731,-.116912,-.179395,.972394,.092695,-.116144,-.178548,.972645,.092585,-.115352,-.177596,.972924,.092498,-.114667,-.176652,.973185,.092413,-.114038,-.175772,.973427,.092236,-.113378,-.174998,.97366,.091931,-.112707,-.174343,.973884,.091577,-.112156,-.173769,.974084,.091299,-.111835,-.173238,.974241,.091141,-.111719,-.172776,.974351,.091009,-.111664,-.172474,.974424,.090755,-.111526,-.172408,.974475,.090296,-.111288,-.172563,.974517,.089667,-.111057,-.172832,.974554,.08897,-.110956,-.173101,.974582,.088302,-.111001,-.173323,.974598,.087707,-.111104,-.173513,.974606,.087173,-.111156,-.173694,.974616,.086645,-.111122,-.173863,.974636,.086046,-.11103,-.174008,.974674,.085321,-.110926,-.174133,.974727,.084496,-.110853,-.174265,.974784,.083681,-.110843,-.174432,.974826,.08299,-.110908,-.174661,.974836,.082442,-.11103,-.17497,.974813,.081944,-.111172,-.175377,.974766,.081388,-.11131,-.175882,.974706,.080753,-.111455,-.176443,.974641,.08012,-.111636,-.176964,.974578,.079587,-.111855,-.177333,.974529,.079176,-.112073,-.177488,.97451,.078837,-.112238,-.177429,.974529,.078532,-.112318,-.177201,.974586,.078329,-.112284,-.176866,.974667,.078267,-.112235,-.176677,.974712],rightForearm:[-.359538,-.029114,.0447,.931604,-.359648,-.028743,.044937,.931562,-.359756,-.028008,.045457,.931518,-.36001,-.026955,.046224,.931413,-.360524,-.025688,.047109,.931205,-.361257,-.024249,.048056,.930911,-.362019,-.022591,.049117,.930602,-.362599,-.020703,.05034,.930354,-.362904,-.018725,.051667,.930204,-.362978,-.016843,.052977,.930138,-.36293,-.015091,.054195,.930117,-.362859,-.013359,.055332,.930104,-.362864,-.011595,.05641,.930061,-.362985,-.009902,.057398,.929973,-.36321,-.008401,.058255,.929846,-.363534,-.007071,.058995,.929684,-.36397,-.005764,.059702,.929477,-.364466,-.004354,.06047,.929241,-.364876,-.002845,.061329,.92903,-.365088,-.001355,.062216,.928891,-.365146,-11e-6,.063027,.928814,-.365192,.001121,.063681,.928751,-.365305,.002048,.064186,.92867,-.365445,.002796,.064577,.928586,-.365512,.00336,.064862,.928538,-.365429,.003731,.065035,.928557,-.365203,.003916,.065114,.928639,-.364939,.003903,.065093,.928745,-.364779,.003659,.064944,.928819,-.364799,.003201,.064666,.928832,-.364967,.002626,.064285,.928795,-.365199,.002034,.063821,.928737,-.365438,.001406,.06326,.928682,-.36565,634e-6,.062586,.928645,-.365781,-33e-5,.061835,.928645,-.365744,-.001371,.0611,.928707,-.365491,-.002307,.060464,.928846,-.365071,-.00308,.059915,.929044,-.364609,-.003847,.059343,.92926,-.364192,-.004851,.058639,.929463,-.363816,-.00619,.057793,.929656,-.363437,-.007732,.056869,.929849,-.363074,-.009254,.055936,.930034,-.362809,-.010635,.055042,.930176,-.362696,-.011924,.054176,.930255,-.362688,-.013228,.05329,.930292,-.362665,-.0146,.052358,.930333,-.362549,-.016011,.05142,.930407,-.362368,-.017408,.05052,.930502,-.362197,-.018736,.049673,.930588,-.362042,-.019956,.048893,.930665,-.36181,-.021056,.048201,.930767,-.361406,-.022072,.047621,.93093,-.36085,-.023081,.047132,.931146,-.360307,-.024147,.046668,.931353,-.359957,-.025268,.046181,.931482,-.359842,-.026358,.045715,.93152,-.359828,-.027346,.045322,.931516,-.359761,-.028189,.045012,.931532,-.359619,-.028841,.04479,.931577,-.359539,-.029105,.044723,.931603],rightHand:[-.101227,.064604,.106654,.987018,-.101073,.064391,.106312,.987085,-.100703,.063908,.105613,.987229,-.10013,.063114,.104527,.987454,-.099413,.062042,.103143,.987739,-.098619,.0608,.10167,.988049,-.097787,.059521,.100312,.988348,-.096955,.058332,.099187,.988615,-.096201,.057311,.098355,.988831,-.095597,.056475,.097904,.988983,-.095116,.055781,.097916,.989067,-.094639,.055136,.098355,.989105,-.094087,.054425,.099046,.989129,-.093503,.053597,.099837,.98915,-.092981,.052698,.100738,.989156,-.092576,.051797,.101872,.989125,-.092288,.050915,.103292,.989051,-.092104,.050033,.104896,.988944,-.091996,.049177,.106533,.988822,-.0919,.048417,.108117,.988697,-.091738,.047773,.109625,.988577,-.091492,.047197,.111018,.988472,-.09123,.046665,.112223,.988385,-.091047,.046227,.113168,.988315,-.090971,.045959,.11385,.988256,-.090946,.045897,.114368,.988202,-.090931,.045998,.114834,.988144,-.090992,.046165,.115265,.988081,-.091273,.046323,.115584,.98801,-.091857,.046477,.115774,.987926,-.09265,.046683,.115931,.987824,-.093445,.046991,.116135,.987711,-.094088,.04739,.11633,.987608,-.094582,.047839,.11638,.987533,-.095036,.048333,.116252,.98748,-.095537,.048935,.116077,.987423,-.096077,.049702,.116019,.987339,-.096599,.050613,.116095,.987233,-.097085,.051573,.116137,.987131,-.097568,.052492,.115956,.987056,-.098079,.053347,.115525,.98701,-.098627,.054183,.114992,.986972,-.099232,.055034,.114516,.98692,-.099928,.055877,.114141,.986845,-.100706,.056683,.113823,.986757,-.101488,.057466,.113512,.986667,-.10219,.058259,.113192,.986585,-.102802,.059058,.112862,.986512,-.103391,.059828,.112534,.986442,-.104007,.060551,.112225,.986368,-.104619,.061255,.111932,.986293,-.105114,.061977,.111619,.986231,-.105339,.062702,.111208,.986207,-.10526,.063368,.110655,.986235,-.104981,.063903,.10999,.986305,-.104595,.064269,.109282,.986401,-.104129,.064487,.108596,.986512,-.10355,.064588,.107958,.986636,-.102786,.064618,.107377,.986777,-.101791,.064609,.106878,.986935,-.101227,.064603,.106654,.987018],leftThigh:[-.221061,.077864,.102258,.966753,-.220738,.077898,.102251,.966826,-.220447,.077929,.102196,.966895,-.220166,.077925,.102151,.966964,-.219882,.077883,.102081,.96704,-.219537,.077909,.101988,.967126,-.219061,.077991,.101866,.96724,-.218433,.078097,.101725,.967388,-.217712,.078214,.101542,.967561,-.216977,.078258,.101308,.967747,-.21629,.078231,.101034,.967931,-.215668,.078195,.100753,.968102,-.215117,.078213,.100483,.968251,-.214609,.078279,.100219,.968386,-.214063,.078358,.099977,.968526,-.213428,.078438,.099772,.96868,-.212714,.078512,.099626,.968846,-.211994,.07858,.09954,.969008,-.211346,.078642,.099488,.969149,-.210803,.078704,.099443,.969267,-.210377,.078778,.099363,.969362,-.210017,.078851,.099244,.969446,-.209666,.078922,.099096,.969532,-.209312,.078994,.098916,.969621,-.208976,.079071,.098739,.969705,-.208706,.079151,.098609,.96977,-.208534,.079255,.098565,.969803,-.208464,.079374,.098603,.969804,-.208486,.079456,.098682,.969785,-.20859,.079462,.098791,.969751,-.208813,.079414,.098915,.969694,-.209191,.079357,.099037,.969605,-.209693,.079335,.099164,.969485,-.210224,.079348,.099304,.969355,-.21065,.079342,.099465,.969246,-.210928,.079298,.099619,.969173,-.211135,.079241,.099737,.969121,-.211381,.079168,.099848,.969062,-.211778,.079064,.09997,.968971,-.212359,.078931,.100089,.968842,-.213049,.078813,.100205,.968689,-.213699,.078715,.100328,.968541,-.214196,.078635,.100458,.968424,-.214538,.078573,.100586,.96834,-.214807,.078519,.100717,.968271,-.215129,.078462,.100865,.968189,-.215575,.078393,.101047,.968076,-.216146,.078313,.101245,.967935,-.216776,.078231,.101418,.967782,-.217369,.078159,.101555,.967641,-.217877,.078105,.101665,.967519,-.21833,.078062,.101735,.967413,-.218769,.078022,.101776,.967313,-.219179,.077983,.101853,.967215,-.219554,.07795,.101955,.967122,-.219875,.077921,.102044,.967042,-.220156,.077897,.102099,.966974,-.220419,.077883,.102134,.966912,-.220672,.077856,.10218,.966851,-.220941,.077827,.10222,.966788,-.221072,.077813,.102226,.966759],leftShin:[.289285,-.11608,-.037128,.949453,.288937,-.116016,-.036995,.949572,.288612,-.115922,-.036839,.949688,.288328,-.115896,-.036687,.949784,.288059,-.116037,-.036612,.949851,.2878,-.116343,-.036674,.94989,.287521,-.116742,-.036852,.949918,.287168,-.117112,-.037046,.949972,.286686,-.117334,-.037136,.950087,.286127,-.117351,-.037056,.950256,.28563,-.11719,-.036842,.950434,.285335,-.116952,-.036615,.950561,.285278,-.116792,-.036513,.950601,.285328,-.116851,-.036593,.950576,.285273,-.117153,-.036787,.950548,.284946,-.117539,-.03694,.950592,.284339,-.117776,-.036918,.950746,.283589,-.117733,-.0367,.950983,.282896,-.117485,-.036394,.951232,.28239,-.117236,-.036148,.951423,.282097,-.117139,-.036055,.951525,.281948,-.11721,-.036106,.951558,.281844,-.117365,-.036225,.951566,.281718,-.117512,-.03634,.95158,.281574,-.117595,-.036432,.951609,.281454,-.117604,-.036509,.951641,.281375,-.117551,-.036579,.951668,.281311,-.11746,-.036636,.951696,.281245,-.117368,-.036658,.951726,.28123,-.117283,-.036649,.951741,.281375,-.117208,-.036644,.951708,.281774,-.117188,-.03668,.951591,.282388,-.11729,-.036786,.951392,.283026,-.117525,-.036941,.951167,.28344,-.117801,-.037085,.951004,.283494,-.117973,-.037126,.950965,.283276,-.117939,-.037021,.951039,.283069,-.117715,-.036828,.951136,.283176,-.117433,-.036651,.951145,.283697,-.117258,-.03658,.951014,.284471,-.117272,-.036654,.950779,.285208,-.117407,-.036832,.950534,.285692,-.117502,-.036996,.950371,.285892,-.117423,-.037032,.950319,.285952,-.117171,-.036923,.950336,.286073,-.116857,-.036759,.950345,.286335,-.116615,-.03664,.9503,.286706,-.116506,-.036602,.950203,.287079,-.116508,-.036603,.950091,.287345,-.116574,-.036626,.950001,.287477,-.116664,-.036689,.949948,.287571,-.116708,-.036774,.94991,.287757,-.11665,-.036836,.949859,.288097,-.116488,-.036866,.949775,.288517,-.116284,-.036882,.949671,.288891,-.11611,-.03689,.949579,.289157,-.116008,-.036882,.949511,.289286,-.116026,-.03691,.949468,.289287,-.116083,-.037005,.949457,.289282,-.116107,-.037087,.949452,.289286,-.116106,-.037087,.949451],leftFoot:[-.042091,.003313,-.06748,.996827,-.041876,.003298,-.067524,.996833,-.041669,.003287,-.067596,.996837,-.0415,.003275,-.067623,.996842,-.041362,.003262,-.06755,.996853,-.041266,.003247,-.067348,.996871,-.041206,.00323,-.067043,.996894,-.041172,.003214,-.066711,.996917,-.041134,.003201,-.066433,.996938,-.041107,.003193,-.066246,.996951,-.041127,.003191,-.066122,.996959,-.041246,.003196,-.065978,.996963,-.041445,.003194,-.065735,.996971,-.041644,.00318,-.065368,.996987,-.041761,.003159,-.064939,.99701,-.041752,.003133,-.064565,.997035,-.041641,.003109,-.064349,.997053,-.041496,.003093,-.064307,.997062,-.041394,.003084,-.064334,.997065,-.04137,.003081,-.06433,.997066,-.041426,.003078,-.064209,.997071,-.041547,.003075,-.063972,.997082,-.041702,.003071,-.063678,.997094,-.041855,.003067,-.063387,.997106,-.041997,.003064,-.063132,.997116,-.042132,.003062,-.062925,.997124,-.042257,.003062,-.062775,.997128,-.042343,.003063,-.062702,.997129,-.04237,.003063,-.062698,.997128,-.04238,.003064,-.062747,.997125,-.042429,.003069,-.062832,.997117,-.042551,.003079,-.062912,.997107,-.042727,.00309,-.062959,.997096,-.042869,.003098,-.062984,.997089,-.042886,.003098,-.063038,.997084,-.042738,.003091,-.06319,.997081,-.042478,.003082,-.063467,.997075,-.04224,.003077,-.063821,.997062,-.042147,.003081,-.064166,.997044,-.042227,.003095,-.064426,.997024,-.042409,.003111,-.064571,.997007,-.042584,.003123,-.064637,.996995,-.042665,.003129,-.06472,.996986,-.042663,.003133,-.064905,.996974,-.042623,.003141,-.065209,.996956,-.042575,.00315,-.065575,.996934,-.042546,.003159,-.065927,.996912,-.042515,.003166,-.066232,.996893,-.042445,.00317,-.066495,.996879,-.042317,.003168,-.066721,.996869,-.042147,.003161,-.066901,.996864,-.041986,.003152,-.067026,.996862,-.04191,.003148,-.067107,.99686,-.041972,.003153,-.067172,.996853,-.042106,.003167,-.06724,.996843,-.042244,.003181,-.067314,.996832,-.042313,.00319,-.067373,.996825,-.042304,.00319,-.067398,.996824,-.042241,.003184,-.067405,.996826,-.042123,.003176,-.067412,.996831,-.042069,.003173,-.067415,.996833],leftUpperArm:[-.101413,.048813,.159774,.980717,-.101433,.048536,.15992,.980704,-.101457,.048346,.160096,.980683,-.101467,.048353,.16033,.980643,-.101304,.048579,.160727,.980584,-.100833,.048984,.161395,.980502,-.100163,.049491,.162342,.980389,-.099425,.050033,.163454,.980252,-.098683,.050587,.164594,.980108,-.097941,.051151,.165676,.979971,-.09721,.051686,.166665,.979848,-.096525,.052127,.167537,.979743,-.095891,.052426,.16829,.979661,-.095261,.052591,.168985,.979594,-.09459,.052691,.169717,.979527,-.093889,.05283,.170542,.979443,-.093222,.053098,.171444,.979335,-.092618,.053505,.172367,.979208,-.092068,.053982,.173259,.979076,-.09156,.054451,.174078,.978953,-.091099,.054876,.174791,.978845,-.0907,.055262,.175382,.978755,-.090354,.055648,.17586,.978679,-.090034,.056053,.176219,.978621,-.089753,.056434,.176383,.978595,-.08959,.056672,.176221,.978626,-.0896,.056659,.175688,.978721,-.089764,.056434,.174913,.978858,-.089991,.056104,.174072,.979006,-.09018,.055678,.173259,.979157,-.090311,.055078,.172498,.979313,-.090463,.054256,.171783,.979471,-.090757,.053294,.171065,.979622,-.091255,.052365,.170252,.979768,-.091906,.051624,.169282,.979914,-.092566,.051128,.16821,.980063,-.093101,.050842,.167185,.980202,-.093492,.050687,.166347,.980316,-.093827,.050562,.16574,.980393,-.094229,.050377,.165312,.980436,-.09472,.050128,.164961,.980461,-.095189,.049925,.164584,.980489,-.095505,.049898,.164142,.980534,-.095626,.050058,.163678,.980591,-.095666,.050231,.163296,.980642,-.095833,.050209,.163082,.980663,-.096276,.049916,.163036,.980642,-.096977,.049465,.163062,.980591,-.097768,.049055,.16303,.980539,-.098455,.048789,.162857,.980512,-.098969,.048685,.162532,.980519,-.099374,.048689,.162102,.980549,-.099732,.048748,.161621,.980589,-.100043,.048841,.161115,.980637,-.100272,.048987,.160602,.98069,-.100411,.049166,.160129,.980744,-.10049,.049315,.159778,.980786,-.100588,.049357,.159607,.980801,-.100803,.049241,.159606,.980785,-.101151,.04897,.159705,.980747,-.101354,.048797,.15977,.980724],leftForearm:[-.404979,-.057869,.01245,.912408,-.405089,-.057841,.012445,.912361,-.405196,-.057719,.012447,.912321,-.40546,-.057567,.012422,.912214,-.405988,-.057521,.01231,.911983,-.406713,-.057672,.012089,.911654,-.407448,-.057995,.011776,.911309,-.408062,-.058383,.011429,.911014,-.408578,-.058786,.011077,.910761,-.409114,-.059249,.010703,.910495,-.409759,-.059836,.01028,.910171,-.410516,-.06054,.009811,.909789,-.411357,-.06127,.009321,.909365,-.412254,-.061935,.008821,.908919,-.413193,-.062512,.008311,.908458,-.414177,-.063019,.007796,.907979,-.415227,-.063482,.007305,.907471,-.416328,-.063923,.006874,.906939,-.417372,-.064367,.006526,.90643,-.418209,-.064813,.006245,.906014,-.418766,-.065227,.006003,.905729,-.419115,-.065576,.00576,.905543,-.419424,-.065835,.005526,.905383,-.419817,-.065984,.005344,.905191,-.420274,-.066033,.005237,.904976,-.420648,-.06603,.005189,.904803,-.420798,-.066013,.005185,.904734,-.420711,-.065964,.005224,.904778,-.420508,-.065849,.005303,.904881,-.420323,-.06568,.0054,.904978,-.420163,-.065529,.005484,.905063,-.419911,-.065458,.00554,.905185,-.419487,-.065435,.005588,.905383,-.418973,-.065351,.005681,.905626,-.418566,-.065135,.005866,.905828,-.418387,-.064835,.006126,.905931,-.418355,-.064547,.006401,.905965,-.418233,-.064295,.00666,.906037,-.417792,-.064016,.006904,.906258,-.416979,-.063651,.007157,.906656,-.415977,-.063207,.007442,.907145,-.415104,-.062764,.007769,.907573,-.414587,-.062414,.008145,.90783,-.414364,-.062198,.008547,.907943,-.414119,-.062077,.008918,.908059,-.413544,-.061944,.009219,.908328,-.412608,-.061695,.009461,.908768,-.411586,-.061282,.00971,.909257,-.41083,-.060756,.010006,.90963,-.410489,-.060207,.010374,.909817,-.410399,-.059714,.010785,.909885,-.410233,-.059326,.011184,.90998,-.409754,-.059057,.011514,.91021,-.408956,-.058878,.011755,.910577,-.408009,-.058724,.011931,.911009,-.407124,-.058538,.012092,.911415,-.406425,-.058319,.01225,.911739,-.405899,-.058103,.01239,.911985,-.405467,-.057927,.012504,.912187,-.405128,-.05783,.012579,.912343,-.404989,-.057806,.012604,.912405],leftHand:[-.014976,-.140071,.162782,.976554,-.014944,-.139915,.162633,.976602,-.014797,-.139782,.162159,.976702,-.014602,-.139616,.161312,.976869,-.014432,-.139391,.160005,.977118,-.014295,-.139126,.15818,.977455,-.014169,-.138874,.155857,.977866,-.014051,-.138682,.153127,.978326,-.01393,-.138536,.150116,.978815,-.013793,-.138407,.146926,.979319,-.013627,-.138285,.14358,.979835,-.01339,-.138166,.140067,.980363,-.013097,-.138049,.136437,.980895,-.012811,-.137853,.132817,.981424,-.012599,-.137532,.129297,.981941,-.01247,-.137118,.125846,.982449,-.012356,-.13669,.122393,.982946,-.012182,-.136346,.118941,.98342,-.011907,-.136161,.115581,.983849,-.011572,-.136133,.112422,.984223,-.011263,-.136165,.109529,.984548,-.01104,-.136144,.106927,.98484,-.010885,-.13604,.104621,.985104,-.010761,-.135886,.102624,.985336,-.010663,-.135726,.10099,.985528,-.0106,-.135614,.099781,.985667,-.010576,-.135577,.099019,.98575,-.010589,-.135615,.09867,.985779,-.010629,-.13566,.098642,.985775,-.010716,-.135659,.098866,.985752,-.010901,-.13564,.099337,.985705,-.011168,-.135637,.100049,.985631,-.011421,-.135654,.100994,.985529,-.011588,-.135691,.102184,.985399,-.011682,-.13575,.103611,.985241,-.01176,-.135821,.105214,.985061,-.011874,-.135897,.106909,.984866,-.012035,-.135975,.108667,.984661,-.012192,-.136065,.110533,.984439,-.012312,-.136174,.112581,.98419,-.012391,-.136307,.114843,.983909,-.012429,-.136485,.117265,.983599,-.01247,-.136744,.119727,.983266,-.012577,-.13709,.122117,.982922,-.012731,-.137473,.124413,.982578,-.012879,-.137813,.126701,.982236,-.012983,-.138052,.129103,.981889,-.013022,-.138184,.131673,.981528,-.013099,-.138241,.134376,.981153,-.013229,-.13828,.137139,.980763,-.013392,-.13838,.139896,.980358,-.013581,-.138586,.142576,.97994,-.013784,-.138877,.145146,.979518,-.013996,-.139178,.147642,.979099,-.014222,-.139429,.150123,.978683,-.01447,-.139613,.152585,.978272,-.014698,-.139724,.154984,.977876,-.014863,-.139812,.157309,.977489,-.014965,-.139907,.159575,.977107,-.015001,-.140007,.161733,.976737,-.015009,-.140056,.16278,.976556]},positions:[0,.872846,0,0,.872931,0,0,.873021,0,0,.873124,0,0,.873244,0,0,.873376,0,0,.873524,0,0,.873705,0,0,.873937,0,0,.874209,0,0,.874483,0,0,.874708,0,0,.874859,0,0,.874964,0,0,.875087,0,0,.875284,0,0,.875565,0,0,.875889,0,0,.876196,0,0,.876446,0,0,.87663,0,0,.876771,0,0,.876901,0,0,.877035,0,0,.877167,0,0,.877279,0,0,.87736,0,0,.877415,0,0,.877452,0,0,.877459,0,0,.877403,0,0,.877255,0,0,.877028,0,0,.87678,0,0,.876587,0,0,.876489,0,0,.876461,0,0,.876424,0,0,.876295,0,0,.87605,0,0,.875735,0,0,.875434,0,0,.87521,0,0,.875066,0,0,.874955,0,0,.874819,0,0,.874631,0,0,.874401,0,0,.874166,0,0,.873964,0,0,.873804,0,0,.873669,0,0,.873531,0,0,.873383,0,0,.873235,0,0,.873107,0,0,.873009,0,0,.872941,0,0,.872897,0,0,.872862,0,0,.872846,0]},{name:"run",duration:.699999988079071,times:[0,.033333,.066667,.1,.133333,.166667,.2,.233333,.266667,.3,.333333,.366667,.4,.433333,.466667,.5,.533333,.566667,.6,.633333,.666667,.7],rotations:{pelvis:[.098852,-.003483,-.051702,.993752,.083151,-.012944,-.018903,.996274,.087662,-.017496,.025361,.995674,.090737,-.011261,.083105,.992337,.094695,.004482,.098535,.990608,.097436,.010484,.075067,.992351,.077994,.010086,.0547,.995401,.067884,.029353,.029411,.996828,.071569,.040947,.023683,.996313,.08822,.038885,.030405,.994877,.09313,.032379,.034942,.994514,.091557,.036987,.008593,.995076,.092976,.046293,-.021003,.99437,.092165,.026641,-.041688,.994514,.090218,.011831,-.056744,.994234,.083217,.014749,-.028625,.996011,.070622,.011334,.025471,.997114,.05953,.004207,.022616,.997961,.057445,-.011032,.002229,.998285,.0642,-.011763,-.029552,.99743,.085824,-.002373,-.05064,.99502,.098848,-.003483,-.051702,.993752],spine:[.105243,.007756,.074898,.991592,.113626,.078858,.035568,.98975,.098802,.122745,-.019542,.987315,.091222,.148895,-.093014,.980233,.074492,.178274,-.114236,.974484,.055632,.197315,-.089457,.974664,.061324,.181487,-.066259,.97924,.061367,.125654,-.035272,.989546,.059321,.068607,-.029955,.995428,.067021,.012642,-.040538,.996848,.07926,-.041255,-.054822,.99449,.087791,-.096553,-.026884,.991084,.093671,-.158698,.008157,.98284,.089187,-.199703,.032773,.975239,.086284,-.244221,.057333,.96417,.074823,-.281584,.025609,.956272,.057416,-.293873,-.041801,.953202,.076184,-.272397,-.043903,.958159,.095603,-.224691,-.016112,.969595,.10588,-.155514,.036911,.981449,.104978,-.081827,.071476,.988522,.105243,.007729,.074897,.991592],chest:[.043507,-529e-6,.001606,.999052,.047042,.02374,-281e-6,.998611,.040759,.037405,-.002722,.998465,.034743,.043395,-.006106,.998435,.027787,.049516,-.009017,.998346,.022334,.052594,-.006298,.998346,.025589,.048116,-.005665,.998498,.027766,.037212,-.008408,.998886,.027498,.025254,-.012108,.999229,.028515,.008867,-.014949,.999442,.030475,-.009111,-.014711,.999386,.032763,-.027506,-.010218,.999032,.034041,-.049246,-.005297,.998192,.03124,-.063564,-.001156,.997488,.027982,-.073077,-76e-5,.996933,.027669,-.076252,-.002421,.996702,.028419,-.078816,-.006094,.996465,.032876,-.076116,-.010867,.996498,.038409,-.065398,-.006323,.9971,.040032,-.049291,-.001526,.997981,.040777,-.028905,-547e-6,.99875,.043506,-537e-6,.001606,.999052],neck:[-.033508,-.003061,-.002324,.999431,-.03007,-.016559,-272e-6,.999411,-.023436,-.02152,-.011519,.999427,-.023351,-.027926,121e-6,.999337,-.018315,-.033132,415e-6,.999283,-.009717,-.032678,-.013317,.99933,-.010996,-.030504,-.008523,.999438,-.01185,-.024251,-.007502,.999608,-.014725,-.016686,-.006232,.999733,-.026317,-.008832,-632e-6,.999614,-.031614,-453e-6,.012553,.999421,-.025105,.010347,.003363,.999626,-.020809,.018139,.017281,.99947,-.022243,.028952,.013138,.999247,-.027835,.040333,-.002098,.998796,-.02178,.043207,.00532,.998815,-.009693,.04168,.022279,.998836,-.010706,.039462,.027595,.998783,-.021972,.03621,.016098,.998973,-.031745,.029047,-756e-6,.999074,-.03304,.015086,-.004783,.999329,-.033508,-.003056,-.002325,.999431],head:[-.140482,.003145,-.028114,.989679,-.130005,-.066855,-.028817,.988837,-.09643,-.118952,.001106,.988206,-.067977,-.154213,.013537,.985603,-.046761,-.200733,.02839,.978117,-.024978,-.223654,.038971,.973569,-.012078,-.203572,.032387,.97845,-.015518,-.163782,.0279,.98598,-.026461,-.115606,.024956,.992629,-.065376,-.061664,.016001,.995825,-.104273,.006562,.011682,.994458,-.108606,.057294,.014598,.992325,-.106964,.124155,-.0048,.986469,-.090994,.187447,-.017126,.977901,-.061969,.238036,-.018677,.969098,-.040614,.269303,-.023901,.961902,-.038392,.277585,-.029689,.959474,-.055398,.26431,-.02608,.962492,-.077432,.229743,-.021017,.969938,-.089162,.167832,-.01683,.981631,-.109981,.091467,-.015334,.989597,-.140473,.003172,-.02811,.98968],rightThigh:[-.317946,-.074486,.087444,.941125,-.176869,-.080635,.055689,.979344,-.035168,-.100486,.009684,.99427,.025563,-.134412,-.056931,.988959,.033465,-.13234,-.089328,.986604,.047393,-.111912,-.052001,.991224,.025748,-.100103,-.0315,.994145,-.042367,-.111949,-.016055,.992681,-.158056,-.102479,-.027699,.981707,-.316112,-.06336,-.057951,.944828,-.46164,-.024043,-.068707,.884076,-.548042,-.034366,-.043244,.834625,-.581401,-.055192,-.010882,.81167,-.577557,-.031677,.029666,.815196,-.536638,-606e-6,.059527,.84171,-.472323,.012978,.042329,.880313,-.43328,-.002187,.007856,.901222,-.362383,-.018077,.019594,.931648,-.353187,-.03154,.06059,.933056,-.380381,-.067379,.078019,.919067,-.380222,-.088377,.083165,.916899,-.317965,-.074491,.087443,.941118],rightShin:[.48031,-.002637,.011331,.877022,.426856,.028623,-.003426,.90386,.297504,.030836,-.033319,.95364,.260217,.026499,-.048456,.963969,.285789,.046394,-.047264,.956001,.354001,.027219,-.067115,.932437,.479111,-.016445,-.09819,.87209,.615885,-.010074,-.088446,.782791,.739633,-.014187,-.070858,.669119,.81901,-.024926,-.052104,.570865,.853397,-.001244,.008722,.521187,.83116,.008912,.026238,.555343,.758178,.030475,.055042,.649005,.629508,.013277,.0279,.776379,.441616,-.005343,.007646,.897156,.27846,-.003544,-369e-6,.960441,.203869,.05137,.002423,.977647,.090689,.011397,-.005673,.995798,.147711,.009273,.008364,.988952,.310699,-.006012,.018602,.950307,.4432,762e-6,.03112,.895882,.480299,-.002636,.011337,.877027],rightFoot:[-.273687,.00449,-.068779,.959346,-.341853,.003049,-.055892,.938085,.301831,-.029009,.027139,-.952534,.128154,-.059718,-.005905,-.989937,-.076547,-.051962,-.099433,-.990734,-.076673,-.006682,-.093031,-.992684,-.098302,-.006209,-.078962,-.992,-.122441,.049285,-.060322,-.989414,-.134161,.055196,-.055489,-.987864,-.153251,-.009717,-.026672,-.98778,-.126202,-.00895,-.011149,-.991902,-.048788,-.006404,.005715,-.998772,.015472,-.007022,.030174,-.9994,.050761,-.0065,367e-6,-.99869,-.045434,.006457,.027489,.998568,-.085695,.004521,.064848,.994198,-.146509,.002066,.106402,.983468,-.072153,.003752,.104805,.991865,-.023698,.008723,-.065657,.997523,.008823,.003652,-.086769,.996183,-.152884,.005697,-.089929,.984127,-.273651,.00449,-.068786,.959356],rightUpperArm:[-.232867,.163152,-.300062,.910559,-.346907,.170086,-.333696,.859868,-.375667,.166551,-.356521,.839064,-.366346,.157964,-.397893,.826147,-.324236,.145169,-.450072,.819287,-.281896,.145524,-.479798,.818017,-.244355,.172619,-.473992,.828145,-.231635,.187966,-.427232,.853515,-.214024,.189339,-.364012,.886476,-.175565,.204176,-.305825,.913214,-.146211,.187875,-.261825,.935293,-.079221,.176497,-.246625,.949605,.038885,.202283,-.260344,.943287,.131048,.247275,-.290924,.914902,.194867,.282978,-.327383,.88021,.232724,.291045,-.341504,.862848,.239939,.290153,-.336197,.863257,.207383,.265789,-.322712,.884424,.142177,.237972,-.311877,.908784,.064804,.201697,-.293743,.932112,-.049033,.17593,-.281657,.941973,-.232814,.163157,-.300058,.910573],rightForearm:[.708781,2e-6,-2e-6,-.705428,.617213,0,0,-.786796,.607671,0,0,-.794189,.636482,0,0,-.771291,.666079,0,0,-.745881,.687066,0,0,-.726595,.701117,0,0,-.713046,.673111,0,0,-.739541,.652333,0,0,-.757933,.635404,0,0,-.77218,.612842,0,0,-.790205,-.643138,0,0,.76575,-.729265,0,0,.684232,-.777561,0,0,.628808,-.806417,0,0,.591348,-.81749,0,0,.575943,-.806732,0,0,.590917,-.784853,0,0,.619682,-.768388,0,0,.639984,.765783,0,0,-.643099,.762451,0,0,-.647046,.708798,4e-6,-4e-6,-.705412],rightHand:[-.105257,.056665,-.104148,.987352,-.163102,.017298,-.166982,.972222,-.20798,.003093,-.164507,.964195,-.168315,-.006115,-.184061,.968377,-.146603,.005213,-.199836,.968786,-.11793,.02033,-.191241,.974221,-.086782,.015978,-.247725,.964804,-.141405,.001722,-.186159,.972289,-.123719,.018947,-.089503,.988091,-.104911,.081815,-.146387,.98024,-.079282,.107758,-.153503,.97905,.045092,-.112656,.011036,-.992549,.002853,.131214,-.011427,.991284,.023393,.12985,-.047264,.99013,.030735,.147541,-.089386,.984529,.032837,.160693,-.111363,.980152,.003887,.173796,-.112776,.978295,-.035887,.169486,-.099605,.979829,-.071707,.158281,-.098357,.979863,-.086789,.138912,-.1119,.980127,-.093415,.105594,-.124746,.982121,-.105254,.05668,-.104154,.98735],leftThigh:[-.468871,.016816,.076575,.87978,-.545302,.020881,.046818,.83667,-.592349,.004341,-.001033,.805669,-.606901,-.028385,-.070548,.791131,-.590677,-.066085,-.103308,.797534,-.54565,-.080243,-.085505,.829769,-.430713,-.059931,-.067,.898001,-.385382,-.039349,-.057872,.9201,-.411717,-.0134,-.077621,.907901,-.427139,.017973,-.064621,.901695,-.382178,.019577,-.060973,.921867,-.273808,.013088,-.034049,.961092,-.1183,.028348,-.001565,.992572,-.00628,.060212,.013252,.998078,.033636,.088319,.048133,.99436,.053263,.100869,.029,.99305,.054146,.117508,-.014085,.991495,-.027504,.125436,-.006941,.991696,-.093117,.124084,.023552,.987612,-.176218,.087212,.051615,.979121,-.322711,.03587,.068361,.943344,-.468829,.016821,.076573,.879803],leftShin:[.896879,.016321,.040223,.440141,.87435,.003633,.010137,.485176,.810543,.007569,.006081,.585599,.705613,.053278,.05524,.704429,.565625,.062079,.062548,.81994,.375606,.063687,.061081,.922569,.146969,-.003193,.022037,.98889,.141062,.002215,.017121,.98985,.279524,-.006858,-.001236,.960114,.432185,.009556,-.026459,.901346,.514688,.011613,-.015793,.857154,.501405,.013094,.012051,.865029,.376152,.046804,.055502,.923709,.278803,.049938,.077055,.955949,.271255,.023192,.055153,.960646,.331995,-.006436,.043482,.942256,.4301,.057107,.077038,.897674,.607868,.046003,.085528,.788077,.725405,.023668,.054997,.685713,.810647,.018427,.037078,.58407,.872494,.024895,.049092,.485514,.896872,.016323,.040225,.440155],leftFoot:[-.032522,-.006218,.019063,-.99927,.026806,-.003688,-.006845,-.99961,.078857,-.002583,.01358,-.99679,.112631,-666e-6,.031529,-.993136,-.152381,.034518,-.037506,.987006,-.140827,.00197,-.079872,.986805,-.106897,.002865,-.115249,.987564,-.111303,-.006216,-.146098,.982969,.033177,-.006291,.037015,.998744,-.091684,-.033896,.065468,.993055,-.238549,-.029301,.051542,.969319,-.334471,-.042262,.025516,.941112,.356471,.103609,.014749,-.928427,.210493,.103531,.027333,-.971713,-.02545,.077621,.072195,-.99404,-.045858,-329e-6,.063483,-.996929,-.051882,-.017476,.071693,-.995923,-.075496,-.036584,.088407,-.992545,-.099992,-.014982,.09777,-.99006,-.098092,-.012289,.091916,-.990847,-.082356,-.009346,.066231,-.994356,-.032537,-.006219,.019077,-.999269],leftUpperArm:[.093127,-.122964,.187958,.969989,.139681,-.122977,.215779,.958543,.212204,-.132449,.244604,.936801,.271724,-.14116,.279363,.910053,.32191,-.166255,.303101,.881398,.358197,-.171902,.307993,.864457,.374379,-.144574,.292309,.868041,.358657,-.116586,.264832,.887489,.292005,-.099465,.244419,.919293,.15055,-.069055,.227799,.959517,-.053208,-.051204,.174526,.98188,-.188071,-.035974,.121571,.973938,-.222619,-.037548,.137543,.964424,-.21308,-.062206,.190552,.956252,-.165652,-.077567,.270871,.945078,-.125628,-.096118,.351976,.922546,-.073383,-.099616,.383685,.915138,-.028108,-.09312,.356381,.929264,.019626,-.093403,.290877,.951988,.059182,-.11546,.216244,.96768,.078148,-.12503,.178424,.972844,.093123,-.122965,.187956,.96999],leftForearm:[-.707014,-1e-6,0,.707199,-.630776,-1e-6,0,.775965,-.601679,-1e-6,0,.798738,-.593771,-1e-6,0,.804634,-.584527,-1e-6,0,.811374,-.590928,-1e-6,0,.806724,-.627011,-1e-6,0,.77901,-.684703,-1e-6,0,.728823,-.729267,-1e-6,0,.684229,-.741746,-1e-6,0,.670681,-.705395,-3e-6,3e-6,.708814,-.672989,-1e-6,0,.739652,.718842,-1e-6,1e-6,-.695174,.777479,1e-6,0,-.628909,.831592,1e-6,0,-.555387,.860875,1e-6,0,-.508816,.881294,1e-6,0,-.472569,.885413,1e-6,0,-.464805,.875212,1e-6,0,-.48374,-.841394,-1e-6,0,.540422,-.780508,-1e-6,0,.625146,-.70713,-1e-6,0,.707083],leftHand:[-.025454,-.031948,.102868,.993856,-.070712,.010778,.065783,.995267,-.075916,.04142,.08915,.992257,-.092109,.045794,.09054,.990566,-.112723,.034361,.114063,.98646,-.121385,.02584,.125002,.984364,-.099473,.009135,.113674,.988484,-.063833,-.001616,.08319,.994486,-.035026,.020311,.042806,.998263,-.020814,.062218,-.00723,.997819,-.018767,.009703,.05903,.998033,.006482,-.00879,.059352,.998177,-.039079,.02935,.050899,.997507,-.014567,.064189,.104044,.992392,.025877,.101938,.162137,.981148,.011981,.111316,.172879,.978559,.025878,.103668,.155496,.982041,.01055,.094159,.122687,.987912,-.014132,.082388,.103616,.991099,.026096,-.052316,-.111235,-.992073,.008601,.004371,.122387,.992436,-.025444,-.031938,.102874,.993856]},positions:[0,.810368,0,0,.817693,0,0,.840191,0,0,.859944,0,0,.878094,0,0,.885967,0,0,.885885,0,0,.87261,0,0,.846361,0,0,.82477,0,0,.805426,0,0,.805993,0,0,.825183,0,0,.853219,0,0,.874092,0,0,.887117,0,0,.891091,0,0,.886061,0,0,.870683,0,0,.844785,0,0,.822157,0,0,.810371,0]},{name:"walk",duration:1.0333333015441895,times:[0,.033333,.066667,.1,.133333,.166667,.2,.233333,.266667,.3,.333333,.366667,.4,.433333,.466667,.5,.533333,.566667,.6,.633333,.666667,.7,.733333,.766667,.8,.833333,.866667,.9,.933333,.966667,1,1.033333],rotations:{pelvis:[.016953,.016868,-.004557,.999704,.022201,.011706,-.00195,.999683,.0278,.006283,-.001062,.999593,.0317,-.003268,-.010554,.999436,.03338,-.016294,-.022199,.999063,.035159,-.026026,-.027542,.998663,.03541,-.031445,-.027005,.998513,.026962,-.029691,-.02033,.998989,.020366,-.024605,-.016627,.999351,.014402,-.019777,-.012909,.999617,.009088,-.015106,-.008575,.999808,.004451,-.009781,-.002849,.999938,556e-6,-.003654,.002048,.999991,-.002606,.003399,.006174,.999972,-.005047,.010967,.009954,.999878,-.00678,.018773,.013228,.999713,-.006635,.026642,.015872,.999497,-.004293,.034101,.01746,.999257,756e-6,.040821,.017948,.999005,.007545,.049718,.024056,.998445,.014977,.058806,.029277,.997728,.023193,.063527,.03117,.997224,.024441,.063979,.02985,.997205,.016532,.058952,.020065,.997922,.013911,.05333,.014896,.998369,.013031,.048196,.009012,.998712,.013579,.043205,.004528,.998964,.014961,.038093,821e-6,.999162,.0166,.032748,-.001775,.999324,.017896,.027295,-.003018,.999463,.01822,.021939,-.003853,.999586,.016954,.01687,-.004557,.999704],spine:[.075242,-.032661,.012588,.996551,.069666,-.018624,.005302,.997382,.064079,-.004646,.001564,.997933,.059124,.013981,.009803,.998105,.053854,.031741,.018514,.997873,.048867,.042443,.019811,.997706,.048541,.052222,.014739,.997346,.052979,.059216,.002322,.996836,.047324,.060693,-.005543,.997019,.042621,.056838,-.0112,.99741,.042968,.053011,-.016725,.997529,.046102,.043696,-.02014,.997777,.051522,.022682,-.018797,.998237,.05732,-.003174,-.016802,.998209,.060674,-.025844,-.017075,.997677,.060433,-.045647,-.018533,.996956,.059353,-.065076,-.018309,.995945,.060069,-.083609,-.016059,.994557,.060199,-.099172,-.012611,.993168,.057731,-.115128,-.016205,.991539,.052124,-.127463,-.019042,.99029,.046297,-.131299,-.016564,.990123,.04795,-.130081,-.011728,.990274,.05598,-.125699,.001441,.990487,.05411,-.12581,.009414,.990533,.051747,-.127935,.016804,.990289,.050501,-.12157,.017591,.991141,.055309,-.102794,.01504,.99305,.061763,-.079889,.013385,.994798,.06549,-.059417,.012803,.996,.069186,-.043512,.012918,.996571,.075241,-.032665,.012588,.996551],chest:[.021317,-.020973,.011259,.999489,.019239,-.015811,.006413,.999669,.017422,-.01058,205e-6,.999792,.016739,-.005486,-.008598,.999808,.016853,382e-6,-.015092,.999744,.016692,.007713,-.016255,.999699,.016982,.014928,-.015168,.999629,.017778,.020147,-.014478,.999534,.016163,.022755,-.012455,.999533,.012733,.021668,-.006404,.999664,.010745,.017431,-.005604,.999775,.010787,.0139,-.005813,.999828,.0128,.009353,-.004569,.999864,.015301,951e-6,-.003147,.999878,.016639,-.009202,-.00197,.999817,.017167,-.018247,.001327,.999685,.017616,-.026864,.005285,.99947,.017692,-.035917,.00966,.999151,.017746,-.044298,.015516,.99874,.018953,-.051456,.023762,.998213,.020093,-.058757,.029351,.997638,.019553,-.065384,.029154,.997243,.019521,-.06899,.028046,.997032,.020165,-.069894,.027719,.996965,.018707,-.068412,.02431,.997185,.017837,-.064431,.025432,.997439,.01743,-.061171,.025055,.997661,.018263,-.056374,.023443,.997967,.020396,-.047408,.021273,.998441,.022172,-.036269,.018015,.998934,.022368,-.026824,.014572,.999284,.021318,-.020975,.01126,.999489],neck:[-.004198,.018571,-.002149,.999816,-.00383,.016446,-.003246,.999852,-.004609,.01354,-.002231,.999895,-.005457,.009693,.0029,.999934,-.005116,.005653,.008354,.999936,-.005045,.002121,.010143,.999934,-.006462,-944e-6,.009187,.999936,-.007153,-.00343,.006721,.999946,-.003972,-.004189,-767e-6,.999983,-.001565,-.002479,-.013728,.999901,-.001603,-387e-6,-.019902,.999801,-618e-6,.002281,-.024371,.9997,-235e-6,.006133,-.027075,.999615,-.001001,.010556,-.02466,.99964,-179e-6,.014882,-.019215,.999705,.002744,.01915,-.015024,.9997,.005444,.02351,-.011428,.999643,.005829,.028077,-.008939,.999549,.004504,.032698,-.009962,.999405,.002868,.037388,-.014827,.999187,.00165,.041676,-.01951,.998939,-304e-6,.044781,-.021203,.998772,-.003088,.046381,-.020024,.998718,-.004756,.046812,-.01635,.998759,-.001868,.045627,-.004661,.998946,-17e-5,.043908,.001376,.999035,599e-6,.040588,.007082,.999151,-767e-6,.035381,.011669,.999305,-.002279,.02954,.011514,.999495,-.002223,.024213,.007401,.999677,-.002286,.020333,.002023,.999789,-.004198,.018571,-.002148,.999816],head:[-.028483,.039054,-.017459,.998678,-.025196,.028525,-.01707,.99913,-.025019,.019653,-.016837,.999352,-.028219,.012607,-.019513,.999332,-.034455,.009695,-.021323,.999132,-.040699,.008934,-.021467,.998901,-.047223,.005093,-.021214,.998646,-.051835,-.003009,-.017073,.998505,-.046532,-.011337,-.007304,.998826,-.034376,-.016294,.005681,.99926,-.026671,-.017709,.017659,.999331,-.028388,-.013432,.021331,.999279,-.035066,154e-6,.013706,.999291,-.037635,.018266,791e-6,.999124,-.032349,.034705,-.0089,.998834,-.023342,.047516,-.013386,.998508,-.015591,.059555,-.016232,.997971,-.012148,.071642,-.019107,.997173,-.01471,.080669,-.020434,.996423,-.022794,.08708,-.019777,.995744,-.031228,.09143,-.019312,.995134,-.035374,.093089,-.019687,.994834,-.039042,.093307,-.020413,.994662,-.045825,.095193,-.025351,.99408,-.047909,.103574,-.037684,.992752,-.042543,.112397,-.046794,.991649,-.036357,.11231,-.044763,.991998,-.036956,.0995,-.037366,.993649,-.039704,.080445,-.02962,.995527,-.03873,.061464,-.02219,.997111,-.034093,.046963,-.017651,.998159,-.028485,.039056,-.017459,.998678],rightThigh:[-.121018,-.062863,.027404,.990279,-.068223,-.06963,.026885,.994874,-.027364,-.083905,.023242,.995827,-.008188,-.099614,.022393,.99474,.012685,-.109724,.021431,.99365,.039386,-.11495,.015969,.992462,.070402,-.118545,.007517,.990421,.113377,-.126117,-.00375,.985508,.159624,-.138668,-.010857,.97733,.154432,-.142438,-.022319,.977427,.099443,-.130428,-.042049,.985561,.019656,-.111299,-.0574,.991933,-.059297,-.093351,-.062656,.991889,-.130076,-.085479,-.064071,.985732,-.192928,-.087345,-.06574,.975104,-.247436,-.087336,-.063087,.962896,-.294397,-.086204,-.061712,.949785,-.334474,-.08587,-.060817,.936512,-.362169,-.079382,-.053878,.927162,-.36364,-.064927,-.047752,.928046,-.340635,-.061916,-.044173,.937114,-.294539,-.069076,-.038503,.952362,-.303046,-.067951,-.03355,.949958,-.320416,-.059571,-.022278,.945139,-.334433,-.06032,-.020434,.940265,-.337982,-.063574,-.017731,.938836,-.329072,-.069881,-.012635,.941631,-.309747,-.071868,-.005713,.948082,-.278205,-.068646,.00263,.958062,-.235115,-.062394,.012487,.969883,-.1821,-.05957,.021427,.98124,-.121037,-.062862,.027402,.990277],rightShin:[.18229,.029324,-.030027,.982349,.127996,.041969,-.034122,.990299,.092739,.059231,-.030336,.993464,.104007,.055816,-.022191,.992761,.121189,.031766,-.019468,.99193,.130952,.015811,-.021845,.991022,.13015,.008204,-.029238,.991029,.123558,.013617,-.04255,.991331,.103295,.028257,-.055899,.992677,.165282,.058149,-.059625,.982724,.284441,.086169,-.037578,.954073,.425357,.044721,-.040287,.903022,.524371,-.01007,-.059322,.849361,.572424,-.027606,-.056661,.817532,.587888,-.012192,-.028868,.808335,.582056,885e-6,-.005362,.813131,.554709,-.001434,.00289,.832038,.506002,-.01056,.002422,.862464,.427354,-.016443,-.007501,.903904,.30749,-.024597,-.03183,.950701,.18033,-.027214,-.045965,.982155,.037511,-.015249,-.043013,.998254,.063226,-.00527,-.037319,.997287,.136227,-.010298,-.033414,.99006,.217019,.002564,-.013163,.976075,.274812,.006129,.006051,.96146,.315401,.009154,.017701,.948749,.330523,.013119,.02243,.94344,.321133,.015743,.01671,.946756,.292251,.016878,144e-6,.956193,.244811,.02067,-.017556,.969191,.182309,.029322,-.030023,.982345],rightFoot:[-.08715,129e-6,.00222,.996193,-.096377,-11e-6,.005717,.995328,-.107487,481e-6,-.001803,.994205,-.131714,.026208,-.00452,.990931,.158364,-.070914,401e-6,-.984831,.191288,-.10033,-.008843,-.976353,.205845,-.116576,-.023034,-.971343,.195076,-.113512,-.037795,-.973464,.140519,-.093672,-.056331,-.984026,.058618,-.044456,-.072599,-.994644,-.093326,.003965,-.101685,-.990421,-.165068,.00485,-.112152,-.979873,-.142692,.003563,-.086439,-.985979,-.101851,.002449,-.066609,-.992564,-.069616,.002389,-.064016,-.995515,-.021454,.00232,-.059258,-.998009,.033224,.002765,-.064119,-.997385,.076982,.003176,-.067403,-.994746,-.076082,-.003152,.061692,.995186,-.060377,-.002889,.061358,.996284,-.067285,-.002787,.06259,.995765,-.032753,-.003114,.071662,.996886,-.01105,-95e-5,.037956,.999218,.035167,-125e-6,.009014,.999341,.048137,779e-6,-.001591,.998839,.034537,199e-6,-.016064,.999274,-.00637,-469e-6,-.028173,.999583,-.044422,-962e-6,-.034359,.998421,-.069634,-978e-6,-.031397,.997078,-.085842,-545e-6,-.019964,.996109,-.091366,-125e-6,-.007276,.995791,-.087151,129e-6,.002217,.996193],rightUpperArm:[-.099256,.26188,-.198098,.939321,-.114249,.27719,-.21463,.929541,-.127076,.289771,-.23802,.918276,-.142153,.29906,-.265629,.905427,-.159473,.312623,-.2935,.889209,-.174292,.326147,-.31836,.872867,-.18331,.327047,-.332987,.865192,-.178762,.318336,-.332066,.869735,-.16005,.312885,-.316626,.881042,-.133476,.310618,-.291866,.894715,-.102419,.303604,-.262876,.910072,-.076791,.298769,-.236411,.921385,-.065199,.301468,-.217527,.926039,-.059717,.292884,-.200792,.932918,-.04651,.268275,-.182546,.944745,-.024401,.245636,-.167067,.954545,199e-6,.228562,-.156764,.960825,.027048,.216245,-.150606,.964274,.052362,.203878,-.145703,.966676,.072853,.190514,-.141492,.968699,.089728,.175786,-.137901,.970583,.10111,.160322,-.134184,.97266,.104188,.150306,-.131382,.974316,.098492,.154025,-.133773,.974002,.084927,.172629,-.143029,.970839,.064695,.197997,-.155912,.965558,.03905,.215275,-.165635,.961612,.008534,.214383,-.169936,.961815,-.024162,.210503,-.173574,.961757,-.054526,.219885,-.179003,.957411,-.079892,.239431,-.186798,.949419,-.099251,.261873,-.198095,.939324],rightForearm:[-.201067,0,0,.979577,-.224942,0,0,.974372,-.261474,0,0,.96521,-.285763,0,0,.9583,-.296143,0,0,.955144,-.297952,0,0,.954581,-.288089,0,0,.957604,-.27247,0,0,.962164,-.250577,0,0,.968097,-.224472,0,0,.974481,-.204866,0,0,.97879,-.187403,0,0,.982283,-.159024,0,0,.987275,-.127257,0,0,.99187,-.105384,0,0,.994432,-.091792,0,0,.995778,-.082612,0,0,.996582,-.083322,0,0,.996523,-.089315,0,0,.996003,-.094264,0,0,.995547,-.096321,0,0,.99535,-.095024,0,0,.995475,-.090821,0,0,.995867,-.083102,0,0,.996541,-.078219,0,0,.996936,-.082528,0,0,.996589,-.095343,0,0,.995444,-.113091,0,0,.993585,-.132321,0,0,.991207,-.151708,0,0,.988425,-.174348,0,0,.984684,-.201059,0,0,.979579],rightHand:[-.008836,-.011519,.051388,.998573,.015513,-.01076,.070614,.997325,.041055,-.004293,.090337,.995055,.041184,.00198,.104153,.993706,.027399,.001467,.098721,.994737,.018788,815e-6,.084837,.996217,.003353,.005808,.065419,.997835,-.016851,.013174,.041947,.998891,-.042425,.019243,.022775,.998655,-.073896,.02765,.01074,.996825,-.095212,.039015,.002869,.994688,-.107397,.0501,.001088,.992952,-.117864,.062726,.005081,.991034,-.119276,.080018,.009671,.989584,-.109923,.089393,.017274,.989761,-.100682,.078815,.035721,.991148,-.095731,.063536,.065634,.991207,-.085543,.057799,.095706,.990041,-.064678,.057868,.117649,.989256,-.0397,.054639,.135378,.988489,-.017035,.049131,.151141,.987144,.007964,.045187,.162819,.985588,.036852,.044884,.175582,.98275,.061901,.045595,.188098,.979137,.083946,.050133,.197198,.975476,.100069,.060587,.205022,.971742,.101945,.060542,.195651,.97348,.093362,.038169,.165829,.980983,.075033,-.003389,.127245,.989023,.048822,-.035976,.093711,.993751,.019794,-.03294,.070438,.996776,-.008827,-.011525,.051394,.998573],leftThigh:[-.254865,.086134,.025784,.962788,-.266839,.084713,.01611,.959876,-.256545,.078138,.00632,.963348,-.277401,.065718,.011312,.958437,-.313459,.049009,.019642,.948133,-.350858,.039635,.024383,.935272,-.355727,.049156,.024734,.932968,-.332612,.053948,.014714,.941405,-.309784,.049422,.002216,.949519,-.31196,.048678,-.002013,.948845,-.334175,.051054,-.001408,.941126,-.328234,.052319,-.005833,.943128,-.30592,.05305,-.013717,.950479,-.268141,.051456,-.023127,.961727,-.22121,.048391,-.032759,.973474,-.169642,.051434,-.039829,.983356,-.113502,.058837,-.045877,.990732,-.059767,.063583,-.049178,.994971,-.012638,.0711,-.043671,.996433,.034544,.086277,-.037832,.994953,.070684,.098599,-.031108,.992126,.11877,.105861,-.026548,.986905,.157783,.116476,-.019427,.980388,.184649,.131884,-.003429,.973909,.174892,.148606,.01324,.973218,.116845,.156871,.03444,.980078,.03539,.14038,.046219,.988385,-.049471,.112914,.044045,.991394,-.125185,.096949,.039547,.986593,-.186191,.094511,.036339,.977282,-.230409,.09322,.031123,.968118,-.254858,.086136,.025785,.962789],leftShin:[.470763,-.033264,-.023117,.881329,.360964,-.012662,-.023749,.932191,.200725,.011415,-.019807,.979381,.103737,.028031,-.006903,.994186,.062772,.032557,.022202,.99725,.070867,.027977,.038404,.996353,.076596,.015678,.029248,.99651,.080434,-.012396,.016282,.99655,.089311,-.031959,.010909,.995431,.149753,-.032052,17e-6,.988204,.267766,-.028105,-.017219,.96292,.325293,-.027207,-.026558,.944849,.350052,-.030521,-.02757,.935827,.345545,-.035513,-.021155,.937491,.322638,-.041696,-.009582,.945555,.291623,-.054282,.002139,.95499,.249178,-.071659,.016094,.965669,.204792,-.086519,.029335,.974533,.164399,-.077116,.037203,.982671,.11982,-.058398,.039361,.990295,.095033,-.031392,.042789,.994059,.040995,-.013625,.049342,.997847,.022465,-.011932,.062422,.997726,.044235,-.027821,.079622,.995454,.122553,-.06938,.081117,.986705,.247333,-.10716,.056611,.961321,.393353,-.111729,.037051,.911821,.505722,-.07838,.033281,.858484,.565119,-.05309,.024229,.822943,.574217,-.048799,.002036,.817245,.542375,-.045712,-.016715,.838725,.470785,-.033267,-.023115,.881317],leftFoot:[-.021303,-697e-6,.015407,-.999654,-.01382,-.00164,.030494,-.999438,.030613,.002232,-.039998,.998728,.025112,.002914,-.055234,.998153,-.019193,.002804,-.061757,.997903,-.084947,.004329,-.049671,.995137,-.073668,.002485,-.048114,.996118,.014889,.001692,-.03134,.999396,.112269,655e-6,.003754,.993671,.151762,815e-6,.015162,.9883,.061054,746e-6,.031492,.997637,-134e-6,153e-6,.041482,.999139,-.045425,-388e-6,.045906,.997912,.07642,575e-6,-.044132,-.996098,.09776,422e-6,-.037523,-.994502,.115504,165e-6,-.0303,-.992845,.127833,-41e-6,-.022005,-.991552,.138473,653e-6,-.013623,-.990272,.15085,.027992,-.005055,-.988147,.156352,.073252,.003119,-.984976,.166443,.122683,.013184,-.9783,.161195,.153385,.028912,-.974502,.16072,.166415,.041334,-.971991,.146696,.154874,.048488,-.975778,.103779,.107092,.032936,-.988269,-.044028,.0642,.00777,-.996935,-.141241,.019019,.038728,-.989035,-.144604,-474e-6,.05107,-.988171,-.095713,118e-6,.03416,-.994823,-.068707,29e-6,.027362,-.997262,-.044225,-192e-6,.018779,-.998845,-.02131,-697e-6,.015408,-.999654],leftUpperArm:[-.021348,-.300985,.1341,.943912,.016795,-.27333,.122246,.953973,.052066,-.244302,.109705,.962066,.083084,-.217461,.096704,.967707,.110634,-.18992,.08619,.971731,.126958,-.165373,.079004,.974829,.126462,-.150922,.077159,.977383,.120226,-.152851,.081925,.977482,.114538,-.164478,.09097,.975476,.106038,-.176338,.102255,.973244,.091655,-.194735,.116998,.96953,.067338,-.212657,.132264,.965789,.031702,-.21373,.142139,.965977,-.00768,-.209707,.148079,.966456,-.040952,-.216602,.155547,.962918,-.06703,-.231151,.16539,.956411,-.090745,-.250542,.17823,.947221,-.109823,-.272212,.195703,.935703,-.124865,-.291248,.217524,.923183,-.140887,-.306702,.242719,.90949,-.154638,-.3212,.270373,.894324,-.164997,-.333652,.297282,.879247,-.171434,-.338711,.315187,.869795,-.169011,-.330741,.314327,.873639,-.153592,-.312574,.294109,.89006,-.129083,-.292209,.263264,.910299,-.107945,-.28589,.234915,.922729,-.098662,-.298316,.214596,.924782,-.093786,-.315152,.195555,.923927,-.08064,-.323342,.174456,.926559,-.056234,-.317257,.153232,.934187,-.021359,-.30099,.134106,.943909],leftForearm:[-.096379,0,0,.995345,-.096209,0,0,.995361,-.095292,0,0,.995449,-.091073,0,0,.995844,-.084046,0,0,.996462,-.06982,0,0,.99756,-.049276,0,0,.998785,-.036433,0,0,.999336,-.037523,0,0,.999296,-.046304,0,0,.998927,-.060047,0,0,.998196,-.07955,0,0,.996831,-.102233,0,0,.99476,-.126865,0,0,.99192,-.157711,0,0,.987485,-.193961,0,0,.981009,-.236984,0,0,.971514,-.295462,-1e-6,0,.955355,-.355648,0,0,.93462,-.405226,0,0,.914217,-.448318,-1e-6,0,.893874,-.478741,-1e-6,0,.877956,-.489381,-1e-6,0,.87207,-.485638,-1e-6,0,.87416,-.468941,-1e-6,0,.88323,-.436941,-1e-6,0,.89949,-.383461,0,0,.923557,-.306849,0,0,.951758,-.222979,0,0,.974823,-.162757,0,0,.986666,-.119969,0,0,.992778,-.096386,0,0,.995344],leftHand:[.033522,-.025542,-.091387,.994923,.023231,-.023042,-.118765,.992383,.008645,-.022716,-.132473,.990889,-.005727,-.016933,-.135402,.990629,-.013386,-.011017,-.140718,.989898,-.01656,-.0153,-.148973,.988584,-.01145,-.033271,-.154889,.987305,.011231,-.058191,-.143328,.987899,.042644,-.081708,-.130375,.987172,.051214,-.087533,-.135383,.985589,.036804,-.071672,-.134363,.987651,.031535,-.047549,-.126292,.990351,.038879,-.033212,-.122412,.991161,.04507,-.03144,-.113894,.991972,.046645,-.035539,-.099962,.993262,.046639,-.044521,-.092593,.993614,.043071,-.046166,-.098525,.99313,.039778,-.036355,-.091512,.994345,.037584,-.033078,-.062491,.996789,.032371,-.035328,-.024588,.998549,.033796,-.028383,.031585,.998526,.027868,-.014581,.094173,.995059,.006873,-.007034,.132366,.991152,-.005789,-.008234,.140751,.989994,-.009514,-.008557,.149429,.98869,-.012463,-.005127,.164686,.986254,-.012997,.011827,.174501,.9845,-.014042,.032039,.148147,.988347,-.010752,.029278,.077328,.996518,.003206,.009678,.005005,.999936,.02086,-.012402,-.052515,.998325,.033518,-.025538,-.091375,.994925]},positions:[0,.917731,0,0,.926158,0,0,.927924,0,0,.920684,0,0,.907329,0,0,.892556,0,0,.881228,0,0,.873397,0,0,.870353,0,0,.86602,0,0,.860073,0,0,.857839,0,0,.860742,0,0,.870075,0,0,.882134,0,0,.893147,0,0,.902934,0,0,.908627,0,0,.909487,0,0,.907493,0,0,.900614,0,0,.89361,0,0,.882239,0,0,.872848,0,0,.865717,0,0,.85995,0,0,.859991,0,0,.864855,0,0,.875069,0,0,.888957,0,0,.904033,0,0,.917727,0]}];var _0=class extends Un{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ol(t)}),this.register(function(t){return new al(t)}),this.register(function(t){return new xl(t)}),this.register(function(t){return new gl(t)}),this.register(function(t){return new _l(t)}),this.register(function(t){return new ll(t)}),this.register(function(t){return new hl(t)}),this.register(function(t){return new ul(t)}),this.register(function(t){return new dl(t)}),this.register(function(t){return new rl(t)}),this.register(function(t){return new fl(t)}),this.register(function(t){return new cl(t)}),this.register(function(t){return new ml(t)}),this.register(function(t){return new pl(t)}),this.register(function(t){return new il(t)}),this.register(function(t){return new yl(t)}),this.register(function(t){return new vl(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=ti.extractUrlBase(e);o=ti.resolveURL(l,this.path)}else o=ti.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Vs(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===gd){try{o[nt.KHR_BINARY_GLTF]=new Ml(e)}catch(u){i&&i(u);return}r=JSON.parse(o[nt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Rl(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case nt.KHR_MATERIALS_UNLIT:o[u]=new sl;break;case nt.KHR_DRACO_MESH_COMPRESSION:o[u]=new bl(r,this.dracoLoader);break;case nt.KHR_TEXTURE_TRANSFORM:o[u]=new Sl;break;case nt.KHR_MESH_QUANTIZATION:o[u]=new Tl;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Q2(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var nt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},il=class{constructor(e){this.parser=e,this.name=nt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Fe(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Nt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ji(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Xr(h),l.distance=u;break;case"spot":l=new Wr(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),kn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},sl=class{constructor(){this.name=nt.KHR_MATERIALS_UNLIT}getMaterialType(){return tn}extendParams(e,t,n){let i=[];e.color=new Fe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Nt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,gt))}return Promise.all(i)}},rl=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},ol=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Me(a,a)}return Promise.all(r)}},al=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},cl=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},ll=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Fe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Nt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,gt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},hl=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},ul=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Fe().setRGB(a[0],a[1],a[2],Nt),Promise.all(r)}},dl=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},fl=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Fe().setRGB(a[0],a[1],a[2],Nt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,gt)),Promise.all(r)}},pl=class{constructor(e){this.parser=e,this.name=nt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},ml=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},xl=class{constructor(e){this.parser=e,this.name=nt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},gl=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},_l=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},yl=class{constructor(e){this.name=nt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},vl=class{constructor(e){this.name=nt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==fn.TRIANGLES&&l.mode!==fn.TRIANGLE_STRIP&&l.mode!==fn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let x of u){let g=new Je,m=new I,p=new Ye,M=new I(1,1,1),y=new Kn(x.geometry,x.material,d);for(let v=0;v<d;v++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,v),c.SCALE&&M.fromBufferAttribute(c.SCALE,v),y.setMatrixAt(v,g.compose(m,p,M));for(let v in c)if(v==="_COLOR_0"){let R=c[v];y.instanceColor=new pi(R.array,R.itemSize,R.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&x.geometry.setAttribute(v,c[v]);_t.prototype.copy.call(y,x),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},gd="glTF",oo=12,fd={JSON:1313821514,BIN:5130562},Ml=class{constructor(e){this.name=nt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,oo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==gd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-oo,r=new DataView(e,oo),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===fd.JSON){let l=new Uint8Array(e,oo+o,a);this.content=n.decode(l)}else if(c===fd.BIN){let l=oo+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},bl=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=nt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=El[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=El[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=$s[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let x in f.attributes){let g=f.attributes[x],m=c[x];m!==void 0&&(g.normalized=m)}u(f)},a,l,Nt,d)})})}},Sl=class{constructor(){this.name=nt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Tl=class{constructor(){this.name=nt.KHR_MESH_QUANTIZATION}},y0=class extends $n{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,x=e*l,g=x-l,m=-2*f+3*d,p=f-d,M=1-m,y=p-d+u;for(let v=0;v!==a;v++){let R=o[g+v+a],b=o[g+v+c]*h,P=o[x+v+a],F=o[x+v]*h;r[v]=M*R+y*b+m*P+p*F}return r}},j2=new Ye,wl=class extends y0{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return j2.fromArray(r).normalize().toArray(r),r}},fn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},$s={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},pd={9728:Dt,9729:Ut,9984:Sa,9985:Hs,9986:ji,9987:bn},md={33071:an,33648:ws,10497:Cn},el={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},El={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},vi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ex={CUBICSPLINE:void 0,LINEAR:Ni,STEP:Ui},tl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function tx(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Ct({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:vn})),s.DefaultMaterial}function cs(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function kn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function nx(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function ix(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function sx(s){let e,t=s.extensions&&s.extensions[nt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+nl(t.attributes):e=s.indices+":"+nl(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+nl(s.targets[n]);return e}function nl(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Al(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function rx(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var ox=new Je,Rl=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Q2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Vr(this.options.manager):this.textureLoader=new qr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Vs(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return cs(r,a,i),kn(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[nt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(ti.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=el[i.type],a=$s[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new St(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=el[i.type],l=$s[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,x=i.normalized===!0,g,m;if(f&&f!==u){let p=Math.floor(d/f),M="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,y=t.cache.get(M);y||(g=new l(a,p*f,i.count*f/h),y=new Ls(g,f/h),t.cache.add(M,y)),m=new Ds(y,c,d%f/h,x)}else a===null?g=new l(i.count*c):g=new l(a,d,i.count*c),m=new St(g,c,x);if(i.sparse!==void 0){let p=el.SCALAR,M=$s[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,R=new M(o[1],y,i.sparse.count*p),b=new l(o[2],v,i.sparse.count*c);a!==null&&(m=new St(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let P=0,F=R.length;P<F;P++){let w=R[P];if(m.setX(w,b[P*c]),c>=2&&m.setY(w,b[P*c+1]),c>=3&&m.setZ(w,b[P*c+2]),c>=4&&m.setW(w,b[P*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=x}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=pd[d.magFilter]||Ut,h.minFilter=pd[d.minFilter]||bn,h.wrapS=md[d.wrapS]||Cn,h.wrapT=md[d.wrapT]||Cn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Dt&&h.minFilter!==Ut,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let x=d;t.isImageBitmapLoader===!0&&(x=function(g){let m=new Rt(g);m.needsUpdate=!0,d(m)}),t.load(ti.resolveURL(u,r.path),x,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),kn(u,o),u.userData.mimeType=o.mimeType||rx(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[nt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[nt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[nt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new mi,Zt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Fs,Zt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Ct}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[nt.KHR_MATERIALS_UNLIT]){let u=i[nt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Fe(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Nt),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,gt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Jt);let h=r.alphaMode||tl.OPAQUE;if(h===tl.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===tl.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==tn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Me(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==tn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==tn){let u=r.emissiveFactor;a.emissive=new Fe().setRGB(u[0],u[1],u[2],Nt)}return r.emissiveTexture!==void 0&&o!==tn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,gt)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),kn(u,r),t.associations.set(u,{materials:e}),r.extensions&&cs(i,u,r),u})}createUniqueName(e){let t=ft.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[nt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return xd(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=sx(l),u=i[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[nt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=xd(new ht,l,t),i[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?tx(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,x=h.length;f<x;f++){let g=h[f],m=o[f],p,M=l[f];if(m.mode===fn.TRIANGLES||m.mode===fn.TRIANGLE_STRIP||m.mode===fn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new zi(g,M):new tt(g,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===fn.TRIANGLE_STRIP?p.geometry=qc(p.geometry,eo):m.mode===fn.TRIANGLE_FAN&&(p.geometry=qc(p.geometry,qs));else if(m.mode===fn.LINES)p=new Tr(g,M);else if(m.mode===fn.LINE_STRIP)p=new Vi(g,M);else if(m.mode===fn.LINE_LOOP)p=new wr(g,M);else if(m.mode===fn.POINTS)p=new Hi(g,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&ix(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),kn(p,r),m.extensions&&cs(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,x=u.length;f<x;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&cs(i,u[0],r),u[0];let d=new bt;r.extensions&&cs(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,x=u.length;f<x;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new At(Ge.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ki(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),kn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let d=new Je;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ki(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],x=i.samplers[f.sampler],g=f.target,m=g.node,p=i.parameters!==void 0?i.parameters[x.input]:x.input,M=i.parameters!==void 0?i.parameters[x.output]:x.output;g.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",M)),l.push(x),h.push(g))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],x=u[2],g=u[3],m=u[4],p=[];for(let y=0,v=d.length;y<v;y++){let R=d[y],b=f[y],P=x[y],F=g[y],w=m[y];if(R===void 0)continue;R.updateMatrix&&R.updateMatrix();let S=n._createAnimationTracks(R,b,P,F,w);if(S)for(let D=0;D<S.length;D++)p.push(S[D])}let M=new ei(r,void 0,p);return kn(M,i),M})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,ox)});for(let f=0,x=u.length;f<x;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Zn:l.length>1?h=new bt:l.length===1?h=l[0]:h=new _t,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),kn(h,r),r.extensions&&cs(n,h,r),r.matrix!==void 0){let u=new Je;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new bt;n.name&&(r.name=i.createUniqueName(n.name)),kn(r,n),n.extensions&&cs(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof Zt||d instanceof Rt)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];vi[r.path]===vi.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(vi[r.path]){case vi.weights:l=Dn;break;case vi.rotation:l=hn;break;case vi.translation:case vi.scale:l=un;break;default:n.itemSize===1?l=Dn:l=un;break}let h=i.interpolation!==void 0?ex[i.interpolation]:Ni,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let x=new l(c[d]+"."+vi[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Al(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof hn?wl:y0;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function ax(s,e,t){let n=e.attributes,i=new Gt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),a.normalized){let h=Al($s[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new I,c=new I;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,x=d.max;if(f!==void 0&&x!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(x[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(x[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(x[2]))),d.normalized){let g=Al($s[d.componentType]);c.multiplyScalar(g)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Bt;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function xd(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=El[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return st.workingColorSpace!==Nt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),kn(s,e),ax(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?nx(s,e.targets,t):s})}function _d(s){let e=new Map,t=new Map,n=s.clone();return yd(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function yd(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)yd(s.children[n],e.children[n],t)}var ao=new Map,vd={mayor:{height:1.72},host:{height:1.83},neighbour:{height:1.63}},cx=new I(0,1,0),Md=new I(0,0,1),Mi=Ge.clamp,Il=[["pelvis","Hips"],["spine","Spine"],["chest","Spine2"],["neck","Neck"],["head","Head"],...["left","right"].flatMap(s=>{let e=s[0].toUpperCase()+s.slice(1);return[["UpperArm","Arm"],["Forearm","ForeArm"],["Hand","Hand"],["Thigh","UpLeg"],["Shin","Leg"],["Foot","Foot"]].map(([t,n])=>[s+t,e+n])})],Cl=new Map;function Pl(s){if(ao.has(s))return Promise.resolve(ao.get(s));if(!Cl.has(s)){let t=new _0().loadAsync("./assets/visitors/"+s+".glb");Cl.set(s,t.then(n=>{if(Il.some(([,i])=>!n.scene.getObjectByName(i)?.isBone))throw new Error("Esqueleto incompleto");return ao.set(s,n.scene),n.scene}).catch(n=>(console.warn("Modelo de visitante "+s,n),null)))}return Cl.get(s)}function bd(s,e,t,n){let i=new Ye,r=new I,o=new Ye,a=new Ye,c=new I,l=new I,h=new I,u=new I,d=new I,f=new I,x=new I,g=new Ye,m=new I,p=new Ye,M=new Ye,y=new Wt(0,0,0,"YXZ");s.updateMatrixWorld(!0);let v=Il.map(([ae])=>e[ae].getWorldQuaternion(new Ye).invert()),R=s.worldToLocal(e.pelvis.getWorldPosition(new I)),b=null,P=!1,F=0,w=new Map;function S(ae,J){let oe=_d(ae),Se=new Gt().setFromObject(oe,!0),W=(vd[J]?.height??1.79)/(Se.max.y-Se.min.y);oe.scale.setScalar(W),oe.position.y=-Se.min.y*W,oe.updateMatrixWorld(!0);let L=Il.map(([me,pe],K)=>{let E=oe.getObjectByName(pe),U=E.getWorldQuaternion(new Ye);return{bone:E,source:e[me],rest:U,correction:v[K].clone().multiply(U)}}),G=["right","left"].map((me,pe)=>{let[K,E,U]=["Thigh","Shin","Foot"].map(C=>L.find(N=>N.source===e[me+C]));return{side:me,sign:pe===0?-1:1,upper:K.bone,lower:E.bone,foot:U.bone,footRest:U.rest,sole:U.bone.getWorldPosition(new I).y,thighLength:E.bone.position.length()*W,shinLength:U.bone.position.length()*W}}),le=["right","left"].map(me=>{let[pe,K,E]=["UpperArm","Forearm","Hand"].map(U=>L.find(C=>C.source===e[me+U]));return{side:me,upper:pe.bone,lower:K.bone,hand:E.bone,correction:E.correction,upperLength:K.bone.position.length()*W,lowerLength:E.bone.position.length()*W}}),se=L[0].bone,xe=se.position.clone(),fe=[];return oe.traverse(me=>{if(me.layers.mask=s.layers.mask,!me.isMesh)return;me.castShadow=!0,me.receiveShadow=!0,me.frustumCulled=!1,me.material=me.material.clone(),n!==void 0&&me.material.name==="Outfit"&&me.material.color.multiply(new Fe(n)),me.material.name==="Skin"?(me.material.roughness=.68,me.material.normalMap&&me.material.normalScale.multiplyScalar(.75)):me.material.name==="Hair"?me.material.roughness=.88:me.material.name==="Techwear jacket"&&(me.material.roughness=.79,me.material.normalMap&&me.material.normalScale.multiplyScalar(.82));let{transparent:pe,opacity:K,depthWrite:E}=me.material;fe.push({material:me.material,transparent:pe,opacity:K,depthWrite:E})}),s.add(oe),{model:oe,pairs:L,hip:se,hipPosition:xe,materials:fe,legs:G,arms:le}}function D(ae,J){let oe=vd[ae]?ae:(ae.startsWith("woman")?"woman":"man")+(J?"-winter":""),Se=++F;function W(L){Se!==F||!L||(b&&(b.model.visible=!1),w.has(oe)||w.set(oe,S(L,oe)),b=w.get(oe),b.model.visible=!0,t.visible=!1,Y())}ae.endsWith("-original")?(b&&(b.model.visible=!1),b=null,t.visible=!0):ao.has(oe)?W(ao.get(oe)):(t.visible=!b,Pl(oe).then(W))}function Y(){for(let{material:ae,transparent:J,opacity:oe,depthWrite:Se}of b?.materials??[])ae.transparent=P||J,ae.opacity=P?oe*.25:oe,ae.depthWrite=!P&&Se}function te(ae){ae!==P&&(P=ae,Y())}function ee(ae,J,oe,Se){ae.getWorldQuaternion(i),m.copy(J.position).normalize().applyQuaternion(i),u.copy(Se).sub(oe).normalize(),p.setFromUnitVectors(m,u).multiply(i),ae.quaternion.copy(ae.parent.getWorldQuaternion(i).invert().multiply(p)),ae.updateWorldMatrix(!1,!0)}function O(ae,J){let{side:oe,sign:Se,upper:W,lower:L,foot:G,footRest:le,sole:se,thighLength:xe,shinLength:fe}=ae,me=e[oe+"Foot"];if(c.setFromMatrixPosition(W.matrixWorld),me.getWorldPosition(l),me.getWorldQuaternion(M),g.copy(a).multiply(M),J.feetOnGround){if(s.worldToLocal(l),l.x=Se*Mi(Se*l.x,.087,.198),l.y+=se-.1,s.localToWorld(l),y.setFromQuaternion(g),y.y=Mi(y.y,-.105,.105)+Se*.075,y.z=Mi(y.z,-.12,.12),y.x=Mi(y.x,-.54,.66),J.ground){let E=(J.cycle+(Se===1?.5:0))%1,U=Ge.smoothstep(E,.015,.09)*(1-Ge.smoothstep(E,.17,Ge.lerp(.34,.26,J.run))),C=Ge.smoothstep(J.movement,0,.4)*U+(1-J.movement);m.copy(Md).applyQuaternion(o).multiplyScalar(.13);let N=Math.atan2(J.ground(l.x+m.x,l.z+m.z)-J.ground(l.x-m.x,l.z-m.z),.26);y.x=Ge.lerp(y.x,-Mi(N,-.4,.4),C*.72),g.setFromEuler(y).premultiply(o);let z=-1/0;for(let H of[-.055,.145])x.set(0,-se,H).applyQuaternion(g).add(l),z=Math.max(z,J.ground(x.x,x.z)+.008-x.y);l.y+=Mi(z,-.1,.19)*(z>0?1:Math.max(U,1-J.movement))}M.setFromEuler(y).premultiply(o)}f.copy(l).sub(c);let pe=Mi(f.length(),.14,xe+fe-.008);f.normalize(),l.copy(c).addScaledVector(f,pe),d.copy(Md).applyQuaternion(o),d.addScaledVector(f,-d.dot(f)),d.lengthSq()<.001&&(d.copy(cx).applyQuaternion(o),d.addScaledVector(f,-d.dot(f))),d.normalize();let K=(xe**2-fe**2+pe**2)/(2*pe);h.copy(c).addScaledVector(f,K).addScaledVector(d,Math.sqrt(Math.max(0,xe**2-K**2))),ee(W,L,c,h),ee(L,G,h,l),G.quaternion.copy(G.parent.getWorldQuaternion(i).invert().multiply(M).multiply(le)),G.updateWorldMatrix(!1,!0)}function k(ae,J){if(!b)return;for(let Se=0;Se<4;Se++)for(let W of b.arms){let L=J[W.side];if(!L)continue;let G=W.upper.getWorldPosition(new I).sub(ae.localToWorld(new I(...L))),le=W.upperLength+W.lowerLength-.025,se=G.length();se>le&&(ae.position.add(G.multiplyScalar((se-le)/se).applyQuaternion(a)),ae.updateMatrixWorld(!0))}let oe=ae.getWorldQuaternion(new Ye);for(let{side:Se,upper:W,lower:L,hand:G,correction:le,upperLength:se,lowerLength:xe}of b.arms){let fe=J[Se];if(!fe)continue;let me=W.getWorldPosition(c),pe=L.getWorldPosition(h),K=ae.localToWorld(l.fromArray(fe));f.subVectors(K,me);let E=Mi(f.length(),.1,se+xe-.005);f.normalize(),d.subVectors(pe,me).addScaledVector(f,-d.dot(f)),d.lengthSq()<.001&&(d.set(Se==="right"?-.8:.8,-.4,-.2).applyQuaternion(o),d.addScaledVector(f,-d.dot(f))),d.normalize(),K.copy(me).addScaledVector(f,E);let U=(se**2-xe**2+E**2)/(2*E);pe.copy(me).addScaledVector(f,U).addScaledVector(d,Math.sqrt(Math.max(0,se**2-U**2))),ee(W,L,me,pe),ee(L,G,pe,K),G.quaternion.copy(G.parent.getWorldQuaternion(i).invert().multiply(oe).multiply(le)),G.updateWorldMatrix(!1,!0)}b.model.updateWorldMatrix(!1,!0)}function ie(ae,J){return Object.fromEntries((b?.arms??[]).filter(oe=>J[oe.side]).map(oe=>[oe.side,oe.hand.getWorldPosition(new I).distanceTo(ae.localToWorld(new I(...J[oe.side])))]))}function X(ae){if(!b)return;let{hip:J,hipPosition:oe,pairs:Se,legs:W}=b;s.getWorldQuaternion(o),a.copy(o).invert(),s.worldToLocal(r.setFromMatrixPosition(e.pelvis.matrixWorld)).sub(R),J.parent.getWorldQuaternion(i).invert().multiply(o),J.position.copy(oe).addScaledVector(r.applyQuaternion(i),1/b.model.scale.x);for(let{bone:L,source:G,correction:le}of Se)L.parent.getWorldQuaternion(i).invert(),G.getWorldQuaternion(L.quaternion).premultiply(i).multiply(le),L.updateMatrix(),L.updateWorldMatrix(!1,!1);for(let L of W)O(L,ae);b.model.updateWorldMatrix(!1,!0)}function re(){F++;for(let{model:ae,materials:J}of w.values()){ae.removeFromParent();for(let{material:oe}of J)oe.dispose()}}function de(ae,J){if(!b)return!1;let{foot:oe,footRest:Se,sole:W}=b.legs[ae==="right"?0:1];return oe.getWorldQuaternion(i).multiply(p.copy(Se).invert()),J.set(0,-W,.05).applyQuaternion(i).add(f.setFromMatrixPosition(oe.matrixWorld)),!0}return{appearance:D,fade:te,update:X,dispose:re,solePosition:de,gripTool:k,gripErrors:ie,active:()=>!!b}}var Qs=Math.PI*2,Sd=s=>Ge.smoothstep(s,3.35,5.25);function Ll(s,e,t){return(s+e*Qs/Ge.lerp(2.28,3.2,Sd(t)))%Qs}function Td(s={}){let e=new bt,t=[],n={},i={},r=[];function o(C,N,z){let H=new Zn;return H.name=C,H.position.set(...z),(N?n[N]:e).add(H),n[C]=H,i[C]=new I(...z),t.push(H),t.length-1}let a=o("pelvis",null,[0,.92,0]),c=o("spine","pelvis",[0,.18,0]),l=o("chest","spine",[0,.22,0]),h=o("neck","chest",[0,.2,0]),u=o("head","neck",[0,.115,0]),d={pelvis:a,spine:c,chest:l,neck:h,head:u};for(let[C,N]of[[-1,"right"],[1,"left"]])d[N+"Thigh"]=o(N+"Thigh","pelvis",[C*.105,-.01,0]),d[N+"Shin"]=o(N+"Shin",N+"Thigh",[0,-.415,0]),d[N+"Foot"]=o(N+"Foot",N+"Shin",[0,-.405,0]),d[N+"UpperArm"]=o(N+"UpperArm","chest",[C*.245,.11,0]),d[N+"Forearm"]=o(N+"Forearm",N+"UpperArm",[0,-.31,0]),d[N+"Hand"]=o(N+"Hand",N+"Forearm",[0,-.3,0]);for(let C of["right","left"])n[C+"UpperArm"].rotation.z=C==="right"?-Math.PI/2:Math.PI/2;let f=Object.fromEntries(t.map((C,N)=>[C.name,N])),x=new Ct({vertexColors:!0,roughness:.91}),g=s.look||"man",m=!1,p=jc(f,g,m),M=new zi(p,x);M.name="human-body",M.castShadow=M.receiveShadow=!0,e.add(M),e.updateMatrixWorld(!0);let y=new ki(t);M.bind(y),M.frustumCulled=!1;let v=s.realistic?bd(e,n,M,s.outfitTint):null;v?.appearance(g,m);let R=new Map([[g+":false",p]]);function b(C=g,N=m){if(g===C&&m===N)return;g=C,m=N;let z=g+":"+m;R.has(z)||R.set(z,jc(f,g,m)),M.geometry=p=R.get(z),v?.appearance(g,m)}function P(C){x.transparent=C,x.opacity=C?.25:1,v?.fade(C)}function F(C,N){return v?.solePosition(C,N)||N.set(0,-.099,.05).applyMatrix4(n[C+"Foot"].matrixWorld),N}function w(){v?.dispose();for(let C of R.values())C.dispose();y.dispose(),x.dispose()}let S=t.map(C=>({p:C.position.clone(),q:C.quaternion.clone()})),D=new bt,Y={};for(let C of t){let N=new Zn;N.name=C.name,N.position.copy(C.position),N.quaternion.copy(C.quaternion),Y[C.name]=N,(Y[C.parent.name]||D).add(N)}let te=new Yr(D),ee={};for(let C of dd){let N=Object.entries(C.rotations).map(([H,$])=>new hn(H+".quaternion",C.times,$));N.push(new un("pelvis.position",C.times,C.positions));let z=te.clipAction(new ei(C.name,C.duration,N));z.play(),ee[C.name]=z}let O=0,k=0,ie={idle:1,walk:0,run:0},X=null,re=1;ee.walk.paused=ee.run.paused=!0;let de={right:{anchor:new I,planted:!1},left:{anchor:new I,planted:!1}},ae=[[-.07,-.099,-.075],[.07,-.099,-.075],[-.07,-.099,.18],[.07,-.099,.18]];function J(){de.right.planted=de.left.planted=!1}function oe(C,N,z=e.rotation.y){J(),X={kind:N,time:0,duration:N==="mount"?.46:.38,offset:C.clone().sub(e.position),yawOffset:Ge.euclideanModulo(z-e.rotation.y+Math.PI,Math.PI*2)-Math.PI,pose:t.map(H=>({p:H.position.clone(),q:H.quaternion.clone()}))},re=0}function Se(){X=null,re=1,O=0,k=0,J()}function W(){if(!s.ground)return;e.updateMatrixWorld(!0);let C=0,N=new I;for(let z of["right","left"]){let H=n[z+"Foot"].matrixWorld,$=1/0;for(let he of ae)N.fromArray(he).applyMatrix4(H),$=Math.min($,N.y);C=Math.max(C,s.ground(H.elements[12],H.elements[14])+.008-$)}n.pelvis.position.y+=Ge.clamp(C,0,.22)}let L=new bt;L.name="tool-socket",e.add(L);let G=new I(0,-1,0),le=new I,se=new Ye,xe=0,fe={};function me(C,N,z){let H=n[C+"UpperArm"],$=n[C+"Forearm"],he=n[C+"Hand"],T=H.getWorldPosition(new I),_=N.clone(),V=_.clone().sub(T),ne=Ge.clamp(V.length(),.095,.603);V.normalize(),_.copy(T).addScaledVector(V,ne);let q=new I(C==="right"?-.8:.8,-.5,-.25).applyQuaternion(e.getWorldQuaternion(new Ye)),Z=q.addScaledVector(V,-q.dot(V)).normalize(),ve=(.31*.31-.3*.3+ne*ne)/(2*ne),be=Math.sqrt(Math.max(0,.31*.31-ve*ve)),De=T.clone().addScaledVector(V,ve).addScaledVector(Z,be),Ie=new Ye().setFromUnitVectors(G,De.clone().sub(T).normalize());H.quaternion.copy(H.parent.getWorldQuaternion(new Ye).invert().multiply(Ie)),H.updateWorldMatrix(!1,!0);let ge=new Ye().setFromUnitVectors(G,_.sub(De).normalize());$.quaternion.copy(Ie.clone().invert().multiply(ge)),$.updateWorldMatrix(!1,!0),he.quaternion.copy(ge.invert().multiply(z))}function pe(C,N){let z=n[C+"Thigh"],H=n[C+"Shin"],$=n[C+"Foot"],he=z.getWorldPosition(new I),T=e.localToWorld(new I(...N)),_=T.clone().sub(he),V=Ge.clamp(_.length(),.12,.815);_.normalize(),T.copy(he).addScaledVector(_,V);let ne=new I(0,0,1).applyQuaternion(e.getWorldQuaternion(new Ye)),q=ne.addScaledVector(_,-ne.dot(_)).normalize(),Z=(.415*.415-.405*.405+V*V)/(2*V),ve=Math.sqrt(Math.max(0,.415*.415-Z*Z)),be=he.clone().addScaledVector(_,Z).addScaledVector(q,ve),De=new Ye().setFromUnitVectors(G,be.clone().sub(he).normalize());z.quaternion.copy(z.parent.getWorldQuaternion(new Ye).invert().multiply(De)),z.updateWorldMatrix(!1,!0);let Ie=new Ye().setFromUnitVectors(G,T.sub(be).normalize());H.quaternion.copy(De.clone().invert().multiply(Ie)),H.updateWorldMatrix(!1,!0),$.quaternion.copy(Ie.invert().multiply(e.getWorldQuaternion(new Ye)))}function K(C,N,z){if(!s.ground)return;e.updateMatrixWorld(!0);let H=e.getWorldQuaternion(new Ye),$=new I(0,0,.12).applyQuaternion(H);for(let he of["right","left"]){let T=n[he+"Foot"],_=T.getWorldPosition(new I),V=de[he],ne=(C+(he==="left"?.5:0))%1,q=Ge.smoothstep(ne,.015,.11)*(1-Ge.smoothstep(ne,.17,Ge.lerp(.34,.24,z)))*N;if(q>.02){V.planted||(V.anchor.copy(_),V.planted=!0);let ye=V.anchor.x-_.x,Ue=V.anchor.z-_.z,Oe=q*Math.min(1,.17/(Math.hypot(ye,Ue)||1));_.x+=ye*Oe,_.z+=Ue*Oe}else V.planted=!1;let Z=_.y-s.ground(_.x,_.z)-.1,ve=Math.max(q*.83,(1-Ge.smoothstep(Z,0,.16))*(1-N*.65));if(ve<.005)continue;let be=[n[he+"Thigh"],n[he+"Shin"],T],De=be.map(ye=>ye.quaternion.clone());_.y+=Ge.clamp(-Z,-.13,.2),pe(he,e.worldToLocal(_.clone()).toArray());let Ie=Ge.clamp(Math.atan2(s.ground(_.x+$.x,_.z+$.z)-s.ground(_.x-$.x,_.z-$.z),.24),-.44,.44),ge=H.clone().multiply(new Ye().setFromAxisAngle(new I(1,0,0),-Ie));T.quaternion.copy(T.parent.getWorldQuaternion(new Ye).invert().multiply(ge)),be.forEach((ye,Ue)=>ye.quaternion.slerp(De[Ue],1-ve))}e.updateMatrixWorld(!0)}function E(C){let N=Ge.clamp(C.blend,0,1);W(),e.updateMatrixWorld(!0);let z=Object.fromEntries(["right","left"].map(_=>[_,e.worldToLocal(n[_+"Foot"].getWorldPosition(new I))]));n.pelvis.position.y=Ge.lerp(n.pelvis.position.y,C.hip,N),n.pelvis.rotation.x-=N*.045;let H=new Ye().setFromEuler(new Wt(C.lean||.04,0,0));n.spine.quaternion.slerp(H,N),n.chest.rotation.x+=Math.sin(xe*1.45)*.006*N,e.updateMatrixWorld(!0);for(let[_,V]of[["right",-1],["left",1]]){let ne=new I(V*.112,C.footHeight,C.footForward),q=z[_].lerp(ne,N);pe(_,q.toArray()),n[_+"Foot"].quaternion.multiply(new Ye().setFromAxisAngle(new I(0,1,0),V*.055*N))}e.updateMatrixWorld(!0);let $=Ge.smoothstep(N,.12,.86),he=e.getWorldQuaternion(new Ye),T=he.clone().multiply(new Ye().setFromAxisAngle(new I(1,0,0),-1.38));for(let[_,V]of[["right",-1],["left",1]]){let ne=n[_+"Hand"].getWorldPosition(new I),q=new I(V*.145,C.handRest!=="lap"?C.handHeight:C.hip-.025,C.handRest==="counter"?.57:C.handRest==="table"?.48:.26);_==="right"&&C.reach&&q.lerp(new I(C.reach.right,.925,C.reach.forward),C.reach.weight),q.applyMatrix4(e.matrixWorld),ne.lerp(q,$);let Z=n[_+"Hand"].getWorldQuaternion(new Ye).slerp(T,$);me(_,ne,Z)}}function U(C,N,z,H={}){let $=H.mode==="bike",he=C>0?1-Math.exp(-C*10):1;e.rotation.order="YXZ",e.rotation.x=$&&H.bikePitch||0,e.rotation.z=$&&H.bikeLean||0,xe+=C,O=Ge.lerp(O,$||H.mode==="sit"?0:Math.abs(N),he);let T=Ge.smoothstep(O,.035,1.25),_=Sd(O);ie={idle:1-T,walk:T*(1-_),run:T*_},k=!$&&Number.isFinite(z)?z:Ll(k,O*C,O);let V=Ge.euclideanModulo(k/Qs,1);for(let q of["idle","walk","run"])ee[q].setEffectiveWeight(ie[q]);ee.walk.time=V*ee.walk.getClip().duration,ee.run.time=V*ee.run.getClip().duration,te.update(C);for(let q of t)q.position.copy(Y[q.name].position),q.quaternion.copy(Y[q.name].quaternion).normalize();if(ie.idle>0){let q=ie.idle*.93;for(let Z of t){let ve=new Ye;Z.name.endsWith("UpperArm")&&ve.setFromAxisAngle(new I(0,0,1),Z.name.startsWith("right")?-.075:.075),Z.quaternion.slerp(ve,q)}n.pelvis.position.y=Ge.lerp(n.pelvis.position.y,.925,q),n.chest.rotation.x+=Math.sin(xe*1.8)*.008*ie.idle}if(n.pelvis.position.x+=Math.sin(Qs*V)*.02*T,s.ground&&H.mode!=="sit"&&!$&&H.grounded!==!1){let Z=Math.sin(e.rotation.y)*.28,ve=Math.cos(e.rotation.y)*.28,be=Math.atan2(s.ground(e.position.x+Z,e.position.z+ve)-s.ground(e.position.x-Z,e.position.z-ve),2*.28);n.spine.rotation.x+=Ge.clamp(be,-.4,.42)*T*.32,n.head.rotation.x-=Ge.clamp(be,-.4,.42)*T*.18}if(n.head.rotation.x-=n.chest.rotation.x*.26*T,H.mode==="walk"&&!H.grips&&!H.greeting){let q=g.startsWith("woman")?.034:.064;n.leftUpperArm.rotation.z+=q*ie.idle,n.rightUpperArm.rotation.z-=q*ie.idle;for(let Z of["right","left"])n[Z+"Forearm"].rotation.x-=.11*ie.idle}n.spine.rotation.x+=(H.mode==="hunt"?-.04:0)+(H.bodyLean||0),n.spine.rotation.z+=H.bodyRoll||0,n.head.rotation.x+=(H.aimPitch||0)*.55,n.head.rotation.y+=H.headYaw||0,$&&(n.pelvis.position.set(0,1.13,-.14),n.pelvis.rotation.set(.25,0,0),n.spine.rotation.set(.72,0,0),n.chest.rotation.set(0,0,0),n.neck.rotation.set(0,0,0),n.head.rotation.set(-.75,0,0)),e.updateMatrixWorld(!0);let ne=!$&&H.mode!=="sit"&&H.grounded!==!1&&!X;if($){for(let[q,Z]of[["right",-1],["left",1]])pe(q,[Z*.15,.515-Z*.17*Math.sin(H.pedalPhase||0),-.04+Z*.17*Math.cos(H.pedalPhase||0)]);e.updateMatrixWorld(!0)}else if(H.mode==="sit"&&H.seat)E(H.seat);else if(H.mode==="sit"){n.pelvis.position.set(0,.63,0),n.spine.rotation.set(0,0,0),e.updateMatrixWorld(!0);for(let[q,Z]of[["right",-1],["left",1]])pe(q,[Z*.105,.1,.48])}else ne&&!v?.active()&&(T<.1&&W(),K(V,T,_));if(($||H.mode==="sit"||H.grounded===!1)&&J(),H.greeting&&(n.rightUpperArm.rotation.set(-2.45,0,-.15),n.rightForearm.rotation.set(-.42,0,0),n.rightHand.rotation.z=Math.sin(xe*11)*.35),H.grips&&!$){let q=Math.sin(Qs*V)*T,Z=Math.cos(Qs*V*2)*T;L.position.fromArray(H.toolPosition).add(new I(q*.025,Z*.026+Math.sin(xe*2.15)*.006,Z*.021)),L.rotation.set(H.toolRotation[0]+Z*.065,H.toolRotation[1]+q*.055,H.toolRotation[2]+q*.04),L.updateMatrixWorld(!0);let ve=e.getWorldQuaternion(new Ye).invert();for(let be=0;be<4;be++)for(let De of["right","left"])if(H.grips[De]){let Ie=n[De+"UpperArm"].getWorldPosition(new I),ge=L.localToWorld(new I(...H.grips[De])),ye=Ie.sub(ge),Ue=ye.length();Ue>.592&&(L.position.add(ye.multiplyScalar((Ue-.592)/Ue).applyQuaternion(ve)),L.updateMatrixWorld(!0))}}if(H.grips){let q=($?e:L).getWorldQuaternion(new Ye);for(let Z of["right","left"])H.grips[Z]&&me(Z,($?e:L).localToWorld(new I(...H.grips[Z])),q)}if(X){let q=X;q.time+=C,re=Ge.smoothstep(q.time/q.duration,0,1);for(let ve=0;ve<t.length;ve++){let be=t[ve].quaternion.clone();t[ve].position.lerpVectors(q.pose[ve].p,t[ve].position,re),t[ve].quaternion.copy(q.pose[ve].q).slerp(be,re)}let Z=Math.sin(Math.PI*re);n.rightThigh.rotation.x-=Z*.3,n.rightThigh.rotation.z-=Z*.22,e.position.addScaledVector(q.offset,1-re),e.position.y+=Z*.05,e.rotation.y+=q.yawOffset*(1-re),q.time>=q.duration&&(X=null,re=1)}if(e.updateMatrixWorld(!0),fe={},H.grips)for(let q of["right","left"])H.grips[q]&&(fe[q]=n[q+"Hand"].getWorldPosition(new I).distanceTo(($?e:L).localToWorld(new I(...H.grips[q]))));M.updateMatrixWorld(!0),v?.update({feetOnGround:ne,ground:s.ground,cycle:V,movement:T,run:_}),H.grips&&!$&&v?.active()&&(v.gripTool(L,H.grips),fe=v.gripErrors(L,H.grips))}return{root:e,mesh:M,material:x,skeleton:y,bones:n,tools:L,update:U,transition:oe,resetTransition:Se,setAppearance:b,setFade:P,dispose:w,solePosition:F,look:()=>g,state:()=>({look:g,winter:m,realistic:v?.active()??!1,facing:e.rotation.y,gripErrors:{...fe},toolWorld:L.getWorldPosition(new I).toArray(),height:1.8,vertices:p.attributes.position.count,triangles:p.index.count/3,locomotion:{...ie,speed:O},transition:X?.kind||null,transitionAlpha:re,animationSource:"Three.js Soldier / Mixamo \xB7 retargeted clips",bones:t.length,skinnedMeshes:1,armTargets:["rightHand","leftHand"],hands:{right:n.rightHand.getWorldPosition(new I).toArray(),left:n.leftHand.getWorldPosition(new I).toArray()}})}}var mt=s=>document.getElementById(s),bi=mt("scene"),co=matchMedia("(pointer:coarse)").matches,Dl={cariatides:{label:"Cari\xE1tides",at:[-220.5,-152.8],toward:[-215.5,-158.8]},pasaje:{label:"Pasaje D\xEDaz",at:[-173.5,-111.5],toward:[-176,-123.5]},baronesa:{label:"Casa de la Baronesa",at:[-90,-52],toward:[-94,-46.8]},ayuntamiento:{label:"Ayuntamiento",at:[-305,-208],toward:[-312,-220]},cavas:{label:"Cruce de Cavas",at:[-148,-90],toward:[-104,-59]},sol:{label:"Cruce del Sol",at:[-112.5,-65.25],toward:[-86,-48]},glorieta:{label:"Glorieta",at:[-269,-203],toward:[-295,-201]},grande:{label:"Calle Grande",at:[-102,-59],toward:[-31,-12]},plaza:{label:"Plaza",at:[-17,5],toward:[29,-2]},santiago:{label:"Santiago",at:[8,2],toward:[30,-2]},abastos:{label:"Abastos",at:[-30,18],toward:[-39,27]}},lx=["Calle Grande","Calle Coliceo","Calle Mayor","Calle Santiago","Calle Angel Olivan","Calle Toriles","Calle Casa Santa"];function hx(s){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),n=t.createRadialGradient(32,32,1,32,32,31);n.addColorStop(0,"rgba(24,22,18,.43)"),n.addColorStop(.52,"rgba(24,22,18,.19)"),n.addColorStop(1,"rgba(24,22,18,0)"),t.fillStyle=n,t.fillRect(0,0,64,64);let i=new Ln(e),r=new tt(new Mn(1,1.15),new tn({map:i,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return r.rotation.order="XYZ",r.rotation.x=-Math.PI/2,s.add(r),r}async function ux(){async function s(J,oe){let Se=await fetch("./data/"+J+".json?v=paseo-2");if(!Se.ok)throw new Error(oe);return Se.json()}let e=mt("visitor");try{e.value=localStorage.getItem("calahorra.visitor")==="woman"?"woman":"man"}catch{}Pl(e.value);let[t,n]=await Promise.all([s("calahorra","No se pudo cargar el plano."),s("elevation","No se pudieron cargar las cotas del IGN.")]),i=new h0({canvas:bi,antialias:!co,powerPreference:"high-performance"});i.shadowMap.enabled=!co,i.shadowMap.autoUpdate=!1,i.shadowMap.type=Zr,i.toneMapping=va,i.toneMappingExposure=1.13;let r=new Sr;r.background=new Fe("#adc9dd"),r.fog=new br("#b9cdd7",86,176),r.add(new Hr("#e4edf7","#9c8565",1.85));let o=new Ji("#fff0d9",2.45);o.position.set(-49,68,-31),o.castShadow=!0,Object.assign(o.shadow.camera,{left:-67,right:67,top:61,bottom:-61,near:1,far:170}),o.shadow.mapSize.set(2048,2048),o.shadow.normalBias=.05,o.shadow.bias=-2e-4,r.add(o);let a=hd(r,t,n);r.add(o.target);let c=new At(57,1,.12,230),l=Td({ground:a.grade,look:e.value,realistic:!0});r.add(l.root),e.onchange=()=>{l.setAppearance(e.value);try{localStorage.setItem("calahorra.visitor",e.value)}catch{}};let h=hx(r),u=new I,d=new I,f=new I,x=new Set,g=new Me,m=0,p=.25,M=5.1,y=0,v=!1,R=null,b=null,P=0,F=!0,w=null;function S(){let J=bi.clientWidth,oe=bi.clientHeight;i.setPixelRatio(Math.min(devicePixelRatio,co?1.15:1.55,Math.sqrt((co?7e5:23e5)/(J*oe)))),i.setSize(J,oe,!1),c.aspect=J/oe,c.updateProjectionMatrix()}function D(J){u.set(J.at[0],a.grade(...J.at),J.at[1]),m=Math.atan2(J.toward[0]-u.x,J.toward[1]-u.z),l.root.rotation.y=m,l.resetTransition(),y=0,l.root.position.copy(u),p=.25,F=!0}D(Dl.ayuntamiento),S(),addEventListener("resize",S);function Y(J,oe){return J<-326||J>78||oe<-254||oe>82||!a.walkable(J,oe)?!1:[[0,0],[.26,0],[-.26,0],[0,.26],[0,-.26]].every(([Se,W])=>!a.blocks(J+Se,oe+W))}let te={centre:[-134,-98],scale:1.55};function ee(J,oe,Se,W){return[J.width/2+(oe-W.centre[0])*W.scale,J.height/2+(Se-W.centre[1])*W.scale]}function O(J,oe,Se){let W=J.getContext("2d");W.fillStyle="#e7e0d1",W.fillRect(0,0,J.width,J.height);let L=se=>{se.forEach(([xe,fe],me)=>{let[pe,K]=ee(J,xe,fe,oe);me?W.lineTo(pe,K):W.moveTo(pe,K)})};W.beginPath(),L(a.plaza),W.fillStyle="#f9edcf",W.fill(),W.lineCap=W.lineJoin="round";for(let se of a.roads)W.beginPath(),L(se.points),W.strokeStyle="#fcf8ee",W.lineWidth=se.width*oe.scale,W.stroke();if(W.beginPath(),L(a.island),W.fillStyle="#a5af85",W.fill(),Se)for(let se of a.routeRoads)W.beginPath(),L(se.points),W.strokeStyle="#ad7452",W.lineWidth=2.8,W.stroke();for(let se of t.buildings)for(let xe of se.polygons){W.beginPath();for(let fe of xe)L(fe),W.closePath();W.fillStyle=se===w?"#ae6242":se.ref==="5840028WM8854S"||se.ref==="5539343WM8853N"?"#9e7d5d":"#bcb09d",W.fill("evenodd"),W.strokeStyle="#948671",W.lineWidth=.6,W.stroke()}if(Se){W.font="600 12px system-ui",W.fillStyle="#3d3b31",W.strokeStyle="#faf3e6",W.lineWidth=3;for(let se of a.roads.filter(xe=>lx.includes(xe.name))){let xe=[...se.points].sort((K,E)=>Math.hypot(...K)-Math.hypot(...E)),fe=xe.find(K=>Math.hypot(...K)>35&&Math.hypot(...K)<79)||xe[0],[me,pe]=ee(J,...fe,oe);W.strokeText(se.name,me+3,pe-3),W.fillText(se.name,me+3,pe-3)}for(let[se,xe,fe]of[["Ayuntamiento",-320,-230],["Glorieta de Quintiliano",-307,-186],["Calle M\xE1rtires",-234,-153],["Calle Grande",-105,-44],["El Raso",0,1]]){let[me,pe]=ee(J,xe,fe,oe);W.strokeText(se,me,pe),W.fillText(se,me,pe)}W.fillText("N \u2191",J.width-39,23)}let[G,le]=ee(J,u.x,u.z,oe);W.save(),W.translate(G,le),W.rotate(Math.PI-m),W.fillStyle="#264b40",W.strokeStyle="white",W.lineWidth=1.7,W.beginPath(),W.moveTo(0,-9),W.lineTo(6,7),W.lineTo(0,4),W.lineTo(-6,7),W.closePath(),W.fill(),W.stroke(),W.restore()}let k=mt("map");function ie(){if(mt("mapDialog").open){mt("mapDialog").close();return}mt("mapDialog").showModal(),O(k,te,!0)}k.addEventListener("click",J=>{let oe=k.getBoundingClientRect(),Se=(J.clientX-oe.left)/oe.width*k.width,W=(J.clientY-oe.top)/oe.height*k.height;w=t.buildings.find(L=>L.polygons.some(([G,...le])=>{let se=(Se-k.width/2)/te.scale+te.centre[0],xe=(W-k.height/2)/te.scale+te.centre[1];return Bn(se,xe,G)&&!le.some(fe=>Bn(se,xe,fe))})),mt("selection").textContent=w?w.ref.startsWith("osm:")?"Huella OpenStreetMap \xB7 "+w.ref.slice(4):"Referencia catastral \xB7 "+w.ref+(w.floorSource?" \xB7 "+w.floors+" plantas seg\xFAn Catastro":""):"Pulsa sobre una huella para ver su referencia catastral.",O(k,te,!0)});for(let J of Object.values(Dl)){let oe=document.createElement("button");oe.textContent=J.label,oe.onclick=()=>{mt("mapDialog").close(),D(J)},mt("visits").append(oe)}for(let J of document.querySelectorAll("[data-view]"))J.onclick=()=>{mt("photosDialog").close(),D(Dl[J.dataset.view])};mt("mapButton").onclick=mt("miniButton").onclick=ie,mt("photosButton").onclick=()=>mt("photosDialog").showModal(),mt("start").disabled=!1,mt("start").textContent="Empezar el paseo \u2192",mt("start").onclick=()=>{v=!0,mt("welcome").close()},addEventListener("keydown",J=>{if(J.code==="KeyM"&&!J.repeat&&!mt("photosDialog").open){J.preventDefault(),ie();return}["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(J.code)&&J.preventDefault(),x.add(J.code)}),addEventListener("keyup",J=>x.delete(J.code)),addEventListener("blur",()=>{x.clear(),g.set(0,0)}),bi.addEventListener("pointerdown",J=>{R={id:J.pointerId,x:J.clientX,y:J.clientY},bi.setPointerCapture(J.pointerId)}),bi.addEventListener("pointermove",J=>{R?.id===J.pointerId&&(m-=(J.clientX-R.x)*.0046,p=Ge.clamp(p+(J.clientY-R.y)*.0035,.02,.71),R.x=J.clientX,R.y=J.clientY)}),bi.addEventListener("lostpointercapture",()=>{R=null}),bi.addEventListener("wheel",J=>{M=Ge.clamp(M+J.deltaY*.004,2.7,8.7)},{passive:!0});let X=mt("joystick"),re=J=>{let oe=X.getBoundingClientRect();g.set((J.clientX-oe.left-oe.width/2)/33,(J.clientY-oe.top-oe.height/2)/33).clampLength(0,1),X.firstElementChild.style.transform="translate("+g.x*33+"px,"+g.y*33+"px)"};X.onpointerdown=J=>{b=J.pointerId,X.setPointerCapture(b),re(J)},X.onpointermove=J=>{b===J.pointerId&&re(J)},X.onlostpointercapture=()=>{b=null,g.set(0,0),X.firstElementChild.style.transform=""};let de=new Me(1/0,1/0),ae=performance.now();i.setAnimationLoop(J=>{let oe=Ge.clamp((J-ae)/1e3,0,.045);if(ae=J,document.hidden)return;let Se=0;if(v&&!mt("mapDialog").open&&!mt("photosDialog").open){let fe=Number(x.has("KeyW")||x.has("ArrowUp"))-Number(x.has("KeyS")||x.has("ArrowDown"))-g.y,me=Number(x.has("KeyD")||x.has("ArrowRight"))-Number(x.has("KeyA")||x.has("ArrowLeft"))+g.x,pe=Math.hypot(fe,me);if(pe>.06){let K=(x.has("ShiftLeft")||x.has("ShiftRight")?5.55:2.35)*oe/Math.max(1,pe),E=(Math.sin(m)*fe-Math.cos(m)*me)*K,U=(Math.cos(m)*fe+Math.sin(m)*me)*K,C=u.x,N=u.z;Y(C+E,N)&&(u.x+=E),Y(u.x,N+U)&&(u.z+=U);let z=Math.hypot(u.x-C,u.z-N);if(Se=z/Math.max(oe,.001),z>.001){let H=Math.atan2(u.x-C,u.z-N),$=H-l.root.rotation.y;l.root.rotation.y+=Math.atan2(Math.sin($),Math.cos($))*(1-Math.exp(-14*oe)),y=Ll(y,z,Se)}}}u.y=a.grade(u.x,u.z),l.root.position.copy(u),l.update(oe,Se,y,{mode:"walk",grounded:!0}),h.position.set(u.x,u.y+.041,u.z),h.rotation.z=-l.root.rotation.y;let W=(a.grade(u.x+.14,u.z)-a.grade(u.x-.14,u.z))/.28,L=(a.grade(u.x,u.z+.14)-a.grade(u.x,u.z-.14))/.28;h.rotation.x=-Math.PI/2+Math.atan(L),h.rotation.y=Math.atan(W),d.set(u.x,u.y+1.62,u.z);let G=M;for(let fe=.55;fe<=M;fe+=.3)if(a.blocks(u.x-Math.sin(m)*fe,u.z-Math.cos(m)*fe)){G=Math.max(.4,fe-.35);break}let le=u.x-Math.sin(m)*G,se=u.z-Math.cos(m)*G;f.set(le,Math.max(u.y+1.61+p*G,a.grade(le,se)+1.08),se),F||a.blocks(c.position.x,c.position.z)||Math.hypot(c.position.x-u.x,c.position.z-u.z)>G+.65?(c.position.copy(f),F=!1):(c.position.lerp(f,1-Math.exp(-14*oe)),a.blocks(c.position.x,c.position.z)&&c.position.copy(f));let xe=4.5;d.x+=Math.sin(m)*xe,d.z+=Math.cos(m)*xe,d.y+=Math.min(.9,Math.max(-.9,a.grade(d.x,d.z)-u.y))+p*.82,c.lookAt(d),J-P>180&&(P=J,mt("place").textContent=a.streetAt(u.x,u.z)+" \xB7 "+Math.round(u.y+a.metresAboveSeaLevel)+" m",O(mt("mini"),{centre:[u.x,u.z],scale:2.55},!1)),!co&&Math.hypot(de.x-u.x,de.y-u.z)>25&&(de.set(u.x,u.z),o.target.position.copy(u),o.position.set(u.x-49,u.y+68,u.z-31),i.shadowMap.needsUpdate=!0),a.animate(J/1e3,u),i.render(r,c)})}ux().catch(s=>{mt("loadError").textContent=s.message,mt("start").textContent="Paseo no disponible"});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
