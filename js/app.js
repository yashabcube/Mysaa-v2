(()=>{var Zv=Object.defineProperty;var jv=(s,e,t)=>e in s?Zv(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var qe=(s,e,t)=>jv(s,typeof e!="symbol"?e+"":e,t);var Mn={"celestial-glow":{tpl:"pump",H:149.7,R:17.25,web:"#e3b24c",frost:.42,glass_tint:[1,.98,.94]},"floral-harmony":{tpl:"pump",H:149.7,R:17.25,web:"#a8a29a",frost:.5,glass_tint:[.8,.79,.77]},"twilight-whispers":{tpl:"pump",H:149.7,R:17.25,web:"#a8a29a",frost:.5,glass_tint:[.8,.79,.77]},"body-essence":{tpl:"pump",H:149.7,R:17.25,web:"#e8c46a",frost:0,glass_tint:[1,1,1]},"triphase-essence":{tpl:"pump",H:149.7,R:17.25,web:"#7a2a0a",frost:0,grad:["#5a1c08","#c4631c","#f1d9b0","#fbf6ee"],glass_tint:[1,1,1]},"radiance-elixir":{tpl:"dropper",H:72.3,R:18.1,web:"#c4600e",ink:"light"},"ageless-oasis":{tpl:"dropper",H:70.8,R:20.8,web:"#a29414",ink:"light"},"lifting-serum":{tpl:"dropper",H:73.8,R:19.5,web:"#8fcfcd"},"longevity-serum":{tpl:"dropper",H:73.8,R:19.5,web:"#f0c93a"},"aurora-bloom":{tpl:"jar",H:42.82,R:26,web:"#e9c6cb"},"eye-creme":{tpl:"jar",H:42.82,R:26,web:"#f3e4c0"},"serene-flora":{tpl:"jar",H:49.12,R:28,web:"#f6f3ec"},"gel-mask":{tpl:"jar",H:52.12,R:37,web:"#ee8a14"},mud:{tpl:"jar",H:52.12,R:37,web:"#74442b"}};var kg=0,Xf=1,zg=2;var tc=1,Hg=2,Ua=3,As=0,Tn=1,Cn=2,hr=0,zr=1,Rs=2,qf=3,Yf=4,nc=5;var dr=100,Gg=101,Vg=102,Wg=103,Xg=104,qg=200,Ba=201,Yg=202,$g=203,$f=204,ic=205,Kg=206,Zg=207,jg=208,Jg=209,Qg=210,e_=211,t_=212,n_=213,i_=214,Uu=0,Bu=1,ku=2,ya=3,zu=4,Hu=5,Gu=6,Vu=7,Kf=0,s_=1,r_=2,Bs=0,Zf=1,jf=2,Jf=3,sc=4,Qf=5,ep=6,tp=7,Lf="attached",o_="detached",np=300,Ao=301,ka=302,lh=303,ch=304,Ns=1e3,Di=1001,ba=1002,wn=1003,uh=1004;var Ro=1005;var rn=1006,za=1007;var Fi=1008;var oi=1009,ip=1010,sp=1011,Ha=1012,hh=1013,Cs=1014,qi=1015,bi=1016,dh=1017,fh=1018,Co=1020,rp=35902,op=35899,ap=1021,lp=1022,os=1023,rr=1026,fr=1027,ph=1028,mh=1029,Hr=1030,gh=1031;var _h=1033,rc=33776,oc=33777,ac=33778,lc=33779,xh=35840,vh=35841,yh=35842,bh=35843,Sh=36196,Mh=37492,wh=37496,Th=37488,Eh=37489,cc=37490,Ah=37491,Rh=37808,Ch=37809,Ph=37810,Ih=37811,Lh=37812,Dh=37813,Nh=37814,Oh=37815,Fh=37816,Uh=37817,Bh=37818,kh=37819,zh=37820,Hh=37821,Gh=36492,Vh=36494,Wh=36495,Xh=36283,qh=36284,uc=36285,Yh=36286;var mo=2300,go=2301,Ou=2302,Df=2303,Nf=2400,Of=2401,Ff=2402,a_=2500;var cp=0,hc=1,Ga=2,l_=3200;var $h=0,c_=1,pr="",Xt="srgb",_i="srgb-linear",Dl="linear",Ht="srgb";var Fu=7680;var u_=519,h_=512,d_=513,f_=514,up=515,p_=516,m_=517,hp=518,dp=519,fp=35044,Kh=35048;var pp="300 es",ns=2e3,Sa=2001;function Qv(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function ey(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ma(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function g_(){let s=Ma("canvas");return s.style.display="block",s}var Km={},wa=null;function Nl(...s){let e="THREE."+s.shift();wa?wa("log",e,...s):console.log(e,...s)}function __(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Qe(...s){s=__(s);let e="THREE."+s.shift();if(wa)wa("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function rt(...s){s=__(s);let e="THREE."+s.shift();if(wa)wa("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function po(...s){let e=s.join(" ");e in Km||(Km[e]=!0,Qe(...s))}function x_(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var v_={[Uu]:Uu,[ku]:Gu,[zu]:zu,[ya]:Hu,[Bu]:Bu,[Gu]:ku,[Vu]:Vu,[Hu]:ya},Os=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},ei=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zm=1234567,Il=Math.PI/180,_o=180/Math.PI;function ks(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ei[s&255]+ei[s>>8&255]+ei[s>>16&255]+ei[s>>24&255]+"-"+ei[e&255]+ei[e>>8&255]+"-"+ei[e>>16&15|64]+ei[e>>24&255]+"-"+ei[t&63|128]+ei[t>>8&255]+"-"+ei[t>>16&255]+ei[t>>24&255]+ei[n&255]+ei[n>>8&255]+ei[n>>16&255]+ei[n>>24&255]).toLowerCase()}function It(s,e,t){return Math.max(e,Math.min(t,s))}function mp(s,e){return(s%e+e)%e}function ty(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function ny(s,e,t){return s!==e?(t-s)/(e-s):0}function Ll(s,e,t){return(1-t)*s+t*e}function iy(s,e,t,n){return Ll(s,e,1-Math.exp(-t*n))}function sy(s,e=1){return e-Math.abs(mp(s,e*2)-e)}function ry(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function oy(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function ay(s,e){return s+Math.floor(Math.random()*(e-s+1))}function ly(s,e){return s+Math.random()*(e-s)}function cy(s){return s*(.5-Math.random())}function uy(s){s!==void 0&&(Zm=s);let e=Zm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function hy(s){return s*Il}function dy(s){return s*_o}function fy(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function py(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function gp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function my(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),f=r((e-n)/2),h=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":s.set(a*u,l*f,l*h,a*c);break;case"YZY":s.set(l*h,a*u,l*f,a*c);break;case"ZXZ":s.set(l*f,l*h,a*u,a*c);break;case"XZX":s.set(a*u,l*p,l*d,a*c);break;case"YXY":s.set(l*d,a*u,l*p,a*c);break;case"ZYZ":s.set(l*p,l*d,a*u,a*c);break;default:Qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Zh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _p(s,e){if(e.constructor===Float32Array)return s;let t=Zh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function xp(s,e){if(e.constructor===Float32Array)return s;let t=Zh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var Po={DEG2RAD:Il,RAD2DEG:_o,generateUUID:ks,clamp:It,euclideanModulo:mp,mapLinear:ty,inverseLerp:ny,lerp:Ll,damp:iy,pingpong:sy,smoothstep:ry,smootherstep:oy,randInt:ay,randFloat:ly,randFloatSpread:cy,seededRandom:uy,degToRad:hy,radToDeg:dy,isPowerOfTwo:fy,ceilPowerOfTwo:py,floorPowerOfTwo:gp,setQuaternionFromProperEuler:my,normalize:xp,denormalize:_p},Mp=class Mp{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Mp.prototype.isVector2=!0;var Ge=Mp,xi=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],f=n[i+3],h=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(f!==_||l!==h||c!==d||u!==p){let m=l*h+c*d+u*p+f*_;m<0&&(h=-h,d=-d,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){let v=Math.acos(m),S=Math.sin(v);g=Math.sin(g*v)/S,a=Math.sin(a*v)/S,l=l*g+h*a,c=c*g+d*a,u=u*g+p*a,f=f*g+_*a}else{l=l*g+h*a,c=c*g+d*a,u=u*g+p*a,f=f*g+_*a;let v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],f=r[o],h=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*f+l*d-c*h,e[t+1]=l*p+u*h+c*f-a*d,e[t+2]=c*p+u*d+a*h-l*f,e[t+3]=u*p-a*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),f=a(r/2),h=l(n/2),d=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(It(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},wp=class wp{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=i+l*f+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return af.copy(this).projectOnVector(e),this.sub(af)}reflect(e){return this.sub(af.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};wp.prototype.isVector3=!0;var U=wp,af=new U,jm=new xi,Tp=class Tp{constructor(e,t,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],p=n[8],_=i[0],m=i[3],g=i[6],v=i[1],S=i[4],y=i[7],w=i[2],M=i[5],x=i[8];return r[0]=o*_+a*v+l*w,r[3]=o*m+a*S+l*M,r[6]=o*g+a*y+l*x,r[1]=c*_+u*v+f*w,r[4]=c*m+u*S+f*M,r[7]=c*g+u*y+f*x,r[2]=h*_+d*v+p*w,r[5]=h*m+d*S+p*M,r[8]=h*g+d*y+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*r,d=c*r-o*l,p=t*f+n*h+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=f*_,e[1]=(i*c-u*n)*_,e[2]=(a*n-i*o)*_,e[3]=h*_,e[4]=(u*t-i*l)*_,e[5]=(i*r-a*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return po("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lf.makeScale(e,t)),this}rotate(e){return po("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lf.makeRotation(-e)),this}translate(e,t){return po("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Tp.prototype.isMatrix3=!0;var at=Tp,lf=new at,Jm=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qm=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gy(){let s={enabled:!0,workingColorSpace:_i,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ht&&(i.r=sr(i.r),i.g=sr(i.g),i.b=sr(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ht&&(i.r=va(i.r),i.g=va(i.g),i.b=va(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===pr?Dl:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[_i]:{primaries:e,whitePoint:n,transfer:Dl,toXYZ:Jm,fromXYZ:Qm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:n,transfer:Ht,toXYZ:Jm,fromXYZ:Qm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),s}var Et=gy();function sr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function va(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ta,Wu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ta===void 0&&(ta=Ma("canvas")),ta.width=e.width,ta.height=e.height;let i=ta.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ta}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Ma("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=sr(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(sr(t[n]/255)*255):t[n]=sr(t[n]);return{data:t,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_y=0,Ta=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_y++}),this.uuid=ks(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(cf(i[o].image)):r.push(cf(i[o]))}else r=cf(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function cf(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?Wu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Qe("Texture: Unable to serialize Texture."),{})}var xy=0,uf=new U,Dn=class s extends Os{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Di,i=Di,r=rn,o=Fi,a=os,l=oi,c=s.DEFAULT_ANISOTROPY,u=pr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xy++}),this.uuid=ks(),this.name="",this.source=new Ta(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(uf).x}get height(){return this.source.getSize(uf).y}get depth(){return this.source.getSize(uf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Qe(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==np)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ns:e.x=e.x-Math.floor(e.x);break;case Di:e.x=e.x<0?0:1;break;case ba:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ns:e.y=e.y-Math.floor(e.y);break;case Di:e.y=e.y<0?0:1;break;case ba:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=np;Dn.DEFAULT_ANISOTROPY=1;var Ep=class Ep{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,y=(d+1)/2,w=(g+1)/2,M=(u+h)/4,x=(f+_)/4,b=(p+m)/4;return S>y&&S>w?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=M/n,r=x/n):y>w?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=M/i,r=b/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=x/r,i=b/r),this.set(n,i,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(f-_)*(f-_)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(f-_)/v,this.z=(h-u)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this.w=It(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this.w=It(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ep.prototype.isVector4=!0;var vt=Ep,Xu=class extends Os{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Dn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ta(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yn=class extends Xu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ol=class extends Dn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=wn,this.minFilter=wn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var qu=class extends Dn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=wn,this.minFilter=wn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ah=class ah{constructor(e,t,n,i,r,o,a,l,c,u,f,h,d,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,f,h,d,p,_,m)}set(e,t,n,i,r,o,a,l,c,u,f,h,d,p,_,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=h,g[3]=d,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ah().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/na.setFromMatrixColumn(e,0).length(),r=1/na.setFromMatrixColumn(e,1).length(),o=1/na.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=o*u,d=o*f,p=a*u,_=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=h-_*c,t[9]=-a*l,t[2]=_-h*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,p=c*u,_=c*f;t[0]=h+_*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=_+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,p=c*u,_=c*f;t[0]=h-_*a,t[4]=-o*f,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=_-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,d=o*f,p=a*u,_=a*f;t[0]=l*u,t[4]=p*c-d,t[8]=h*c+_,t[1]=l*f,t[5]=_*c+h,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,d=o*c,p=a*l,_=a*c;t[0]=l*u,t[4]=_-h*f,t[8]=p*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*f+p,t[10]=h-_*f}else if(e.order==="XZY"){let h=o*l,d=o*c,p=a*l,_=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+_,t[5]=o*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=a*u,t[10]=_*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vy,e,yy)}lookAt(e,t,n){let i=this.elements;return Wi.subVectors(e,t),Wi.lengthSq()===0&&(Wi.z=1),Wi.normalize(),Ar.crossVectors(n,Wi),Ar.lengthSq()===0&&(Math.abs(n.z)===1?Wi.x+=1e-4:Wi.z+=1e-4,Wi.normalize(),Ar.crossVectors(n,Wi)),Ar.normalize(),au.crossVectors(Wi,Ar),i[0]=Ar.x,i[4]=au.x,i[8]=Wi.x,i[1]=Ar.y,i[5]=au.y,i[9]=Wi.y,i[2]=Ar.z,i[6]=au.z,i[10]=Wi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],p=n[2],_=n[6],m=n[10],g=n[14],v=n[3],S=n[7],y=n[11],w=n[15],M=i[0],x=i[4],b=i[8],R=i[12],A=i[1],D=i[5],L=i[9],O=i[13],P=i[2],F=i[6],z=i[10],H=i[14],j=i[3],G=i[7],I=i[11],Q=i[15];return r[0]=o*M+a*A+l*P+c*j,r[4]=o*x+a*D+l*F+c*G,r[8]=o*b+a*L+l*z+c*I,r[12]=o*R+a*O+l*H+c*Q,r[1]=u*M+f*A+h*P+d*j,r[5]=u*x+f*D+h*F+d*G,r[9]=u*b+f*L+h*z+d*I,r[13]=u*R+f*O+h*H+d*Q,r[2]=p*M+_*A+m*P+g*j,r[6]=p*x+_*D+m*F+g*G,r[10]=p*b+_*L+m*z+g*I,r[14]=p*R+_*O+m*H+g*Q,r[3]=v*M+S*A+y*P+w*j,r[7]=v*x+S*D+y*F+w*G,r[11]=v*b+S*L+y*z+w*I,r[15]=v*R+S*O+y*H+w*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],p=e[3],_=e[7],m=e[11],g=e[15],v=l*d-c*h,S=a*d-c*f,y=a*h-l*f,w=o*d-c*u,M=o*h-l*u,x=o*f-a*u;return t*(_*v-m*S+g*y)-n*(p*v-m*w+g*M)+i*(p*S-_*w+g*x)-r*(p*y-_*M+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+i*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],_=e[13],m=e[14],g=e[15],v=t*a-n*o,S=t*l-i*o,y=t*c-r*o,w=n*l-i*a,M=n*c-r*a,x=i*c-r*l,b=u*_-f*p,R=u*m-h*p,A=u*g-d*p,D=f*m-h*_,L=f*g-d*_,O=h*g-d*m,P=v*O-S*L+y*D+w*A-M*R+x*b;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/P;return e[0]=(a*O-l*L+c*D)*F,e[1]=(i*L-n*O-r*D)*F,e[2]=(_*x-m*M+g*w)*F,e[3]=(h*M-f*x-d*w)*F,e[4]=(l*A-o*O-c*R)*F,e[5]=(t*O-i*A+r*R)*F,e[6]=(m*y-p*x-g*S)*F,e[7]=(u*x-h*y+d*S)*F,e[8]=(o*L-a*A+c*b)*F,e[9]=(n*A-t*L-r*b)*F,e[10]=(p*M-_*y+g*v)*F,e[11]=(f*y-u*M-d*v)*F,e[12]=(a*R-o*D-l*b)*F,e[13]=(t*D-n*R+i*b)*F,e[14]=(_*S-p*w-m*v)*F,e[15]=(u*w-f*S+h*v)*F,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,f=a+a,h=r*c,d=r*u,p=r*f,_=o*u,m=o*f,g=a*f,v=l*c,S=l*u,y=l*f,w=n.x,M=n.y,x=n.z;return i[0]=(1-(_+g))*w,i[1]=(d+y)*w,i[2]=(p-S)*w,i[3]=0,i[4]=(d-y)*M,i[5]=(1-(h+g))*M,i[6]=(m+v)*M,i[7]=0,i[8]=(p+S)*x,i[9]=(m-v)*x,i[10]=(1-(h+_))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=na.set(i[0],i[1],i[2]).length(),a=na.set(i[4],i[5],i[6]).length(),l=na.set(i[8],i[9],i[10]).length();r<0&&(o=-o),bs.copy(this);let c=1/o,u=1/a,f=1/l;return bs.elements[0]*=c,bs.elements[1]*=c,bs.elements[2]*=c,bs.elements[4]*=u,bs.elements[5]*=u,bs.elements[6]*=u,bs.elements[8]*=f,bs.elements[9]*=f,bs.elements[10]*=f,t.setFromRotationMatrix(bs),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,r,o,a=ns,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-i),h=(t+e)/(t-e),d=(n+i)/(n-i),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===ns)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Sa)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=ns,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-i),h=-(t+e)/(t-e),d=-(n+i)/(n-i),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===ns)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===Sa)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ah.prototype.isMatrix4=!0;var st=ah,na=new U,bs=new st,vy=new U(0,0,0),yy=new U(1,1,1),Ar=new U,au=new U,Wi=new U,eg=new st,tg=new xi,is=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],f=i[2],h=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(It(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-It(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(It(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-It(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(It(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-It(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return eg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(eg,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return tg.setFromEuler(this),this.setFromQuaternion(tg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};is.DEFAULT_ORDER="XYZ";var Ea=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},by=0,ng=new U,ia=new xi,js=new st,lu=new U,vl=new U,Sy=new U,My=new xi,ig=new U(1,0,0),sg=new U(0,1,0),rg=new U(0,0,1),og={type:"added"},wy={type:"removed"},sa={type:"childadded",child:null},hf={type:"childremoved",child:null},nn=class s extends Os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:by++}),this.uuid=ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new U,t=new is,n=new xi,i=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new st},normalMatrix:{value:new at}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ia.setFromAxisAngle(e,t),this.quaternion.multiply(ia),this}rotateOnWorldAxis(e,t){return ia.setFromAxisAngle(e,t),this.quaternion.premultiply(ia),this}rotateX(e){return this.rotateOnAxis(ig,e)}rotateY(e){return this.rotateOnAxis(sg,e)}rotateZ(e){return this.rotateOnAxis(rg,e)}translateOnAxis(e,t){return ng.copy(e).applyQuaternion(this.quaternion),this.position.add(ng.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ig,e)}translateY(e){return this.translateOnAxis(sg,e)}translateZ(e){return this.translateOnAxis(rg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(js.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?lu.copy(e):lu.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),vl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?js.lookAt(vl,lu,this.up):js.lookAt(lu,vl,this.up),this.quaternion.setFromRotationMatrix(js),i&&(js.extractRotation(i.matrixWorld),ia.setFromRotationMatrix(js),this.quaternion.premultiply(ia.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(og),sa.child=e,this.dispatchEvent(sa),sa.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wy),hf.child=e,this.dispatchEvent(hf),hf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),js.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),js.multiply(e.parent.matrixWorld)),e.applyMatrix4(js),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(og),sa.child=e,this.dispatchEvent(sa),sa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vl,e,Sy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vl,My,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};nn.DEFAULT_UP=new U(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ii=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ty={type:"move"},Aa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ty)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ii;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},y_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rr={h:0,s:0,l:0},cu={h:0,s:0,l:0};function df(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ee=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Et.workingColorSpace){return this.r=e,this.g=t,this.b=n,Et.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Et.workingColorSpace){if(e=mp(e,1),t=It(t,0,1),n=It(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=df(o,r,e+1/3),this.g=df(o,r,e),this.b=df(o,r,e-1/3)}return Et.colorSpaceToWorking(this,i),this}setStyle(e,t=Xt){function n(r){r!==void 0&&parseFloat(r)<1&&Qe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Qe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){let n=y_[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}copyLinearToSRGB(e){return this.r=va(e.r),this.g=va(e.g),this.b=va(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return Et.workingToColorSpace(ti.copy(this),e),Math.round(It(ti.r*255,0,255))*65536+Math.round(It(ti.g*255,0,255))*256+Math.round(It(ti.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.workingToColorSpace(ti.copy(this),t);let n=ti.r,i=ti.g,r=ti.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Et.workingColorSpace){return Et.workingToColorSpace(ti.copy(this),t),e.r=ti.r,e.g=ti.g,e.b=ti.b,e}getStyle(e=Xt){Et.workingToColorSpace(ti.copy(this),e);let t=ti.r,n=ti.g,i=ti.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Rr),this.setHSL(Rr.h+e,Rr.s+t,Rr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Rr),e.getHSL(cu);let n=Ll(Rr.h,cu.h,t),i=Ll(Rr.s,cu.s,t),r=Ll(Rr.l,cu.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ti=new Ee;Ee.NAMES=y_;var Fl=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ee(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var si=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new is,this.environmentIntensity=1,this.environmentRotation=new is,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ss=new U,Js=new U,ff=new U,Qs=new U,ra=new U,oa=new U,ag=new U,pf=new U,mf=new U,gf=new U,_f=new vt,xf=new vt,vf=new vt,ir=class s{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ss.subVectors(e,t),i.cross(Ss);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Ss.subVectors(i,t),Js.subVectors(n,t),ff.subVectors(e,t);let o=Ss.dot(Ss),a=Ss.dot(Js),l=Ss.dot(ff),c=Js.dot(Js),u=Js.dot(ff),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-a*u)*h,p=(o*u-a*l)*h;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Qs)===null?!1:Qs.x>=0&&Qs.y>=0&&Qs.x+Qs.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Qs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qs.x),l.addScaledVector(o,Qs.y),l.addScaledVector(a,Qs.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return _f.setScalar(0),xf.setScalar(0),vf.setScalar(0),_f.fromBufferAttribute(e,t),xf.fromBufferAttribute(e,n),vf.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(_f,r.x),o.addScaledVector(xf,r.y),o.addScaledVector(vf,r.z),o}static isFrontFacing(e,t,n,i){return Ss.subVectors(n,t),Js.subVectors(e,t),Ss.cross(Js).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ss.subVectors(this.c,this.b),Js.subVectors(this.a,this.b),Ss.cross(Js).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;ra.subVectors(i,n),oa.subVectors(r,n),pf.subVectors(e,n);let l=ra.dot(pf),c=oa.dot(pf);if(l<=0&&c<=0)return t.copy(n);mf.subVectors(e,i);let u=ra.dot(mf),f=oa.dot(mf);if(u>=0&&f<=u)return t.copy(i);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(ra,o);gf.subVectors(e,r);let d=ra.dot(gf),p=oa.dot(gf);if(p>=0&&d<=p)return t.copy(r);let _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(oa,a);let m=u*p-d*f;if(m<=0&&f-u>=0&&d-p>=0)return ag.subVectors(r,i),a=(f-u)/(f-u+(d-p)),t.copy(i).addScaledVector(ag,a);let g=1/(m+_+h);return o=_*g,a=h*g,t.copy(n).addScaledVector(ra,o).addScaledVector(oa,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vi=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ms.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ms.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ms.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ms):Ms.fromBufferAttribute(r,o),Ms.applyMatrix4(e.matrixWorld),this.expandByPoint(Ms);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),uu.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),uu.copy(n.boundingBox)),uu.applyMatrix4(e.matrixWorld),this.union(uu)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ms),Ms.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(yl),hu.subVectors(this.max,yl),aa.subVectors(e.a,yl),la.subVectors(e.b,yl),ca.subVectors(e.c,yl),Cr.subVectors(la,aa),Pr.subVectors(ca,la),co.subVectors(aa,ca);let t=[0,-Cr.z,Cr.y,0,-Pr.z,Pr.y,0,-co.z,co.y,Cr.z,0,-Cr.x,Pr.z,0,-Pr.x,co.z,0,-co.x,-Cr.y,Cr.x,0,-Pr.y,Pr.x,0,-co.y,co.x,0];return!yf(t,aa,la,ca,hu)||(t=[1,0,0,0,1,0,0,0,1],!yf(t,aa,la,ca,hu))?!1:(du.crossVectors(Cr,Pr),t=[du.x,du.y,du.z],yf(t,aa,la,ca,hu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ms).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ms).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(er),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},er=[new U,new U,new U,new U,new U,new U,new U,new U],Ms=new U,uu=new vi,aa=new U,la=new U,ca=new U,Cr=new U,Pr=new U,co=new U,yl=new U,hu=new U,du=new U,uo=new U;function yf(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){uo.fromArray(s,r);let a=i.x*Math.abs(uo.x)+i.y*Math.abs(uo.y)+i.z*Math.abs(uo.z),l=e.dot(uo),c=t.dot(uo),u=n.dot(uo);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Rn=new U,fu=new Ge,Ey=0,tn=class extends Os{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ey++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=fp,this.updateRanges=[],this.gpuType=qi,this.version=0,this._normalizationScale=e!==void 0?Zh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fu.fromBufferAttribute(this,t),fu.applyMatrix3(e),this.setXY(t,fu.x,fu.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix3(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):_p(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):xp(e,this.array)}};var Ul=class extends tn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Bl=class extends tn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Zt=class extends tn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ay=new vi,bl=new U,bf=new U,Ni=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ay.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bl.subVectors(e,this.center);let t=bl.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(bl,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bl.copy(e.center).add(bf)),this.expandByPoint(bl.copy(e.center).sub(bf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ry=0,ts=new st,Sf=new nn,ua=new U,Xi=new vi,Sl=new vi,Hn=new U,gn=class s extends Os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ry++}),this.uuid=ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qv(e)?Bl:Ul)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new at().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ts.makeRotationFromQuaternion(e),this.applyMatrix4(ts),this}rotateX(e){return ts.makeRotationX(e),this.applyMatrix4(ts),this}rotateY(e){return ts.makeRotationY(e),this.applyMatrix4(ts),this}rotateZ(e){return ts.makeRotationZ(e),this.applyMatrix4(ts),this}translate(e,t,n){return ts.makeTranslation(e,t,n),this.applyMatrix4(ts),this}scale(e,t,n){return ts.makeScale(e,t,n),this.applyMatrix4(ts),this}lookAt(e){return Sf.lookAt(e),Sf.updateMatrix(),this.applyMatrix4(Sf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ua).negate(),this.translate(ua.x,ua.y,ua.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Xi.setFromBufferAttribute(r),this.morphTargetsRelative?(Hn.addVectors(this.boundingBox.min,Xi.min),this.boundingBox.expandByPoint(Hn),Hn.addVectors(this.boundingBox.max,Xi.max),this.boundingBox.expandByPoint(Hn)):(this.boundingBox.expandByPoint(Xi.min),this.boundingBox.expandByPoint(Xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Xi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Sl.setFromBufferAttribute(a),this.morphTargetsRelative?(Hn.addVectors(Xi.min,Sl.min),Xi.expandByPoint(Hn),Hn.addVectors(Xi.max,Sl.max),Xi.expandByPoint(Hn)):(Xi.expandByPoint(Sl.min),Xi.expandByPoint(Sl.max))}Xi.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Hn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Hn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Hn.fromBufferAttribute(a,c),l&&(ua.fromBufferAttribute(e,c),Hn.add(ua)),i=Math.max(i,n.distanceToSquared(Hn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new U,l[R]=new U;let u=new U,f=new U,h=new U,d=new Ge,p=new Ge,_=new Ge,m=new U,g=new U;function v(R,A,D){c[R]=c[A]=c[D]=1,u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,A),h.fromBufferAttribute(n,D),d.fromBufferAttribute(r,R),p.fromBufferAttribute(r,A),_.fromBufferAttribute(r,D),f.sub(u),h.sub(u),p.sub(d),_.sub(d);let L=1/(p.x*_.y-_.x*p.y);isFinite(L)&&(m.copy(f).multiplyScalar(_.y).addScaledVector(h,-p.y).multiplyScalar(L),g.copy(h).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(L),a[R].add(m),a[A].add(m),a[D].add(m),l[R].add(g),l[A].add(g),l[D].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let R=0,A=S.length;R<A;++R){let D=S[R],L=D.start,O=D.count;for(let P=L,F=L+O;P<F;P+=3)v(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let y=new U,w=new U,M=new U,x=new U;function b(R){M.fromBufferAttribute(i,R),x.copy(M);let A=a[R];y.copy(A),y.sub(M.multiplyScalar(M.dot(A))).normalize(),w.crossVectors(x,A);let L=w.dot(l[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,L)}for(let R=0,A=n.count;R<A;++R)c[R]&&b(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new tn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let i=new U,r=new U,o=new U,a=new U,l=new U,c=new U,u=new U,f=new U;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)i.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Hn.fromBufferAttribute(e,t),Hn.normalize(),e.setXYZ(t,Hn.x,Hn.y,Hn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),d=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*u;for(let g=0;g<u;g++)h[p++]=c[d++]}return new tn(h,u,f)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},xo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=fp,this.updateRanges=[],this.version=0,this.uuid=ks()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=lg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=lg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function lg(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=ks()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var gi=new U,Dr=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Zh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)gi.fromBufferAttribute(this,t),gi.applyMatrix4(e),this.setXYZ(t,gi.x,gi.y,gi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gi.fromBufferAttribute(this,t),gi.applyNormalMatrix(e),this.setXYZ(t,gi.x,gi.y,gi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gi.fromBufferAttribute(this,t),gi.transformDirection(e),this.setXYZ(t,gi.x,gi.y,gi.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Nl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new tn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Nl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):_p(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):xp(e,this.data.array)}},Mf=new U,Cy=new U,Py=new at,ni=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Mf.subVectors(n,t).cross(Cy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Mf),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Py.getNormalMatrix(e),i=this.coplanarPoint(Mf).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Iy=0,yi=class extends Os{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Iy++}),this.uuid=ks(),this.name="",this.type="Material",this.blending=zr,this.side=As,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$f,this.blendDst=ic,this.blendEquation=dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=ya,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=u_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fu,this.stencilZFail=Fu,this.stencilZPass=Fu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Qe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ee().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ni().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ge().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ra=class extends yi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ha,Ml=new U,da=new U,fa=new U,pa=new Ge,wl=new Ge,b_=new st,pu=new U,Tl=new U,mu=new U,cg=new Ge,wf=new Ge,ug=new Ge,kl=class extends nn{constructor(e=new Ra){if(super(),this.isSprite=!0,this.type="Sprite",ha===void 0){ha=new gn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xo(t,5);ha.setIndex([0,1,2,0,2,3]),ha.setAttribute("position",new Dr(n,3,0,!1)),ha.setAttribute("uv",new Dr(n,2,3,!1))}this.geometry=ha,this.material=e,this.center=new Ge(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&rt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),da.setFromMatrixScale(this.matrixWorld),b_.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),fa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&da.multiplyScalar(-fa.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;gu(pu.set(-.5,-.5,0),fa,o,da,i,r),gu(Tl.set(.5,-.5,0),fa,o,da,i,r),gu(mu.set(.5,.5,0),fa,o,da,i,r),cg.set(0,0),wf.set(1,0),ug.set(1,1);let a=e.ray.intersectTriangle(pu,Tl,mu,!1,Ml);if(a===null&&(gu(Tl.set(-.5,.5,0),fa,o,da,i,r),wf.set(0,1),a=e.ray.intersectTriangle(pu,mu,Tl,!1,Ml),a===null))return;let l=e.ray.origin.distanceTo(Ml);l<e.near||l>e.far||t.push({distance:l,point:Ml.clone(),uv:ir.getInterpolation(Ml,pu,Tl,mu,cg,wf,ug,new Ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function gu(s,e,t,n,i,r){pa.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(wl.x=r*pa.x-i*pa.y,wl.y=i*pa.x+r*pa.y):wl.copy(pa),s.copy(e),s.x+=wl.x,s.y+=wl.y,s.applyMatrix4(b_)}var tr=new U,Tf=new U,_u=new U,xu=new U,Nr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,tr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=tr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(tr.copy(this.origin).addScaledVector(this.direction,t),tr.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Tf.copy(e).add(t).multiplyScalar(.5),_u.copy(t).sub(e).normalize(),xu.copy(this.origin).sub(Tf);let r=e.distanceTo(t)*.5,o=-this.direction.dot(_u),a=xu.dot(this.direction),l=-xu.dot(_u),c=xu.lengthSq(),u=Math.abs(1-o*o),f,h,d,p;if(u>0)if(f=o*l-a,h=o*a-l,p=r*u,f>=0)if(h>=-p)if(h<=p){let _=1/u;f*=_,h*=_,d=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h<=-p?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=p?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Tf).addScaledVector(_u,h),d}intersectSphere(e,t){if(e.radius<0)return null;tr.subVectors(e.center,this.origin);let n=tr.dot(this.direction),i=tr.dot(tr)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,i=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,i=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,tr)!==null}intersectTriangle(e,t,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-o.x,h=e.y-o.y,d=e.z-o.z,p=t.x-o.x,_=t.y-o.y,m=t.z-o.z,g=n.x-o.x,v=n.y-o.y,S=n.z-o.z,y=Math.abs(l),w=Math.abs(c),M=Math.abs(u),x,b,R,A,D,L,O,P,F,z,H,j;if(y>=w&&y>=M?(R=l,L=f,F=p,j=g,l>=0?(x=c,b=u,A=h,D=d,O=_,P=m,z=v,H=S):(x=u,b=c,A=d,D=h,O=m,P=_,z=S,H=v)):w>=M?(R=c,L=h,F=_,j=v,c>=0?(x=u,b=l,A=d,D=f,O=m,P=p,z=S,H=g):(x=l,b=u,A=f,D=d,O=p,P=m,z=g,H=S)):(R=u,L=d,F=m,j=S,u>=0?(x=l,b=c,A=f,D=h,O=p,P=_,z=g,H=v):(x=c,b=l,A=h,D=f,O=_,P=p,z=v,H=g)),R===0)return null;let G=x/R,I=b/R,Q=1/R,_e=A-G*L,Be=D-I*L,$=O-G*F,he=P-I*F,Se=z-G*j,Ae=H-I*j,me=Se*he-Ae*$,ke=_e*Ae-Be*Se,Dt=$*Be-he*_e;if(i){if(me<0||ke<0||Dt<0)return null}else if((me<0||ke<0||Dt<0)&&(me>0||ke>0||Dt>0))return null;let Le=me+ke+Dt;if(Le===0)return null;let et=Q*(me*L+ke*F+Dt*j);return(Le>0?et<0:et>0)?null:this.at(et/Le,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nn=class extends yi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.combine=Kf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hg=new st,ho=new Nr,vu=new Ni,dg=new U,yu=new U,bu=new U,Su=new U,Ef=new U,Mu=new U,fg=new U,wu=new U,ut=class extends nn{constructor(e=new gn,t=new Nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Mu.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],f=r[l];u!==0&&(Ef.fromBufferAttribute(f,e),o?Mu.addScaledVector(Ef,u):Mu.addScaledVector(Ef.sub(t),u))}t.add(Mu)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vu.copy(n.boundingSphere),vu.applyMatrix4(r),ho.copy(e.ray).recast(e.near),!(vu.containsPoint(ho.origin)===!1&&(ho.intersectSphere(vu,dg)===null||ho.origin.distanceToSquared(dg)>(e.far-e.near)**2))&&(hg.copy(r).invert(),ho.copy(e.ray).applyMatrix4(hg),!(n.boundingBox!==null&&ho.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ho)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){let m=h[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,w=S;y<w;y+=3){let M=a.getX(y),x=a.getX(y+1),b=a.getX(y+2);i=Tu(this,g,e,n,c,u,f,M,x,b),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let v=a.getX(m),S=a.getX(m+1),y=a.getX(m+2);i=Tu(this,o,e,n,c,u,f,v,S,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){let m=h[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,w=S;y<w;y+=3){let M=y,x=y+1,b=y+2;i=Tu(this,g,e,n,c,u,f,M,x,b),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let v=m,S=m+1,y=m+2;i=Tu(this,o,e,n,c,u,f,v,S,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Ly(s,e,t,n,i,r,o,a){let l;if(e.side===Tn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===As,a),l===null)return null;wu.copy(a),wu.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(wu);return c<t.near||c>t.far?null:{distance:c,point:wu.clone(),object:s}}function Tu(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,yu),s.getVertexPosition(l,bu),s.getVertexPosition(c,Su);let u=Ly(s,e,t,n,yu,bu,Su,fg);if(u){let f=new U;ir.getBarycoord(fg,yu,bu,Su,f),i&&(u.uv=ir.getInterpolatedAttribute(i,a,l,c,f,new Ge)),r&&(u.uv1=ir.getInterpolatedAttribute(r,a,l,c,f,new Ge)),o&&(u.normal=ir.getInterpolatedAttribute(o,a,l,c,f,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new U,materialIndex:0};ir.getNormal(yu,bu,Su,h.normal),u.face=h,u.barycoord=f}return u}var El=new vt,pg=new vt,mg=new vt,Dy=new vt,gg=new st,Eu=new U,Af=new Ni,_g=new st,Rf=new Nr,zl=class extends ut{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Lf,this.bindMatrix=new st,this.bindMatrixInverse=new st,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new vi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Eu),this.boundingBox.expandByPoint(Eu)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ni),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Eu),this.boundingSphere.expandByPoint(Eu)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Af.copy(this.boundingSphere),Af.applyMatrix4(i),e.ray.intersectsSphere(Af)!==!1&&(_g.copy(i).invert(),Rf.copy(e.ray).applyMatrix4(_g),!(this.boundingBox!==null&&Rf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Rf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new vt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Lf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===o_?this.bindMatrixInverse.copy(this.bindMatrix).invert():Qe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;pg.fromBufferAttribute(i.attributes.skinIndex,e),mg.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(El.copy(t),t.set(0,0,0,0)):(El.set(t.x,t.y,t.z,1),t.set(0,0,0)),El.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=mg.getComponent(r);if(o!==0){let a=pg.getComponent(r);gg.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Dy.copy(El).applyMatrix4(gg),o)}}return t.isVector4&&(t.w=El.w),t.applyMatrix4(this.bindMatrixInverse)}},Ca=class extends nn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Or=class extends Dn{constructor(e=null,t=1,n=1,i,r,o,a,l,c=wn,u=wn,f,h){super(null,o,a,l,c,u,i,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xg=new st,Ny=new st,Hl=class s{constructor(e=[],t=[]){this.uuid=ks(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Qe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new st)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new st;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Ny;xg.multiplyMatrices(a,t[r]),xg.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Or(t,e,e,os,qi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(Qe("Skeleton: No bone found with UUID:",r),o=new Ca),this.bones.push(o),this.boneInverses.push(new st().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Gn=class extends tn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ma=new st,vg=new st,Au=[],yg=new vi,Oy=new st,Al=new ut,Rl=new Ni,vo=class extends ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Gn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Oy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ma),yg.copy(e.boundingBox).applyMatrix4(ma),this.boundingBox.union(yg)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ma),Rl.copy(e.boundingSphere).applyMatrix4(ma),this.boundingSphere.union(Rl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Al.geometry=this.geometry,Al.material=this.material,Al.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rl.copy(this.boundingSphere),Rl.applyMatrix4(n),e.ray.intersectsSphere(Rl)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ma),vg.multiplyMatrices(n,ma),Al.matrixWorld=vg,Al.raycast(e,Au);for(let o=0,a=Au.length;o<a;o++){let l=Au[o];l.instanceId=r,l.object=this,t.push(l)}Au.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Gn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Or(new Float32Array(i*this.count),i,this.count,ph,qi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},fo=new Ni,Fy=new Ge(.5,.5),Ru=new U,Fr=class{constructor(e=new ni,t=new ni,n=new ni,i=new ni,r=new ni,o=new ni){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ns,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],p=r[8],_=r[9],m=r[10],g=r[11],v=r[12],S=r[13],y=r[14],w=r[15];if(i[0].setComponents(c-o,d-u,g-p,w-v).normalize(),i[1].setComponents(c+o,d+u,g+p,w+v).normalize(),i[2].setComponents(c+a,d+f,g+_,w+S).normalize(),i[3].setComponents(c-a,d-f,g-_,w-S).normalize(),n)i[4].setComponents(l,h,m,y).normalize(),i[5].setComponents(c-l,d-h,g-m,w-y).normalize();else if(i[4].setComponents(c-l,d-h,g-m,w-y).normalize(),t===ns)i[5].setComponents(c+l,d+h,g+m,w+y).normalize();else if(t===Sa)i[5].setComponents(l,h,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fo)}intersectsSprite(e){fo.center.set(0,0,0);let t=Fy.distanceTo(e.center);return fo.radius=.7071067811865476+t,fo.applyMatrix4(e.matrixWorld),this.intersectsSphere(fo)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ru.x=i.normal.x>0?e.max.x:e.min.x,Ru.y=i.normal.y>0?e.max.y:e.min.y,Ru.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ru)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bg=new st,Yu=class s{constructor(){this.coordinateSystem=ns,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];bg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Fr),n[i].setFromProjectionMatrix(bg,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Fr),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Pa=class extends yi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},$u=new U,Ku=new U,Sg=new st,Cl=new Nr,Cu=new Ni,Cf=new U,Mg=new U,yo=class extends nn{constructor(e=new gn,t=new Pa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)$u.fromBufferAttribute(t,i-1),Ku.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=$u.distanceTo(Ku);e.setAttribute("lineDistance",new Zt(n,1))}else Qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cu.copy(n.boundingSphere),Cu.applyMatrix4(i),Cu.radius+=r,e.ray.intersectsSphere(Cu)===!1)return;Sg.copy(i).invert(),Cl.copy(e.ray).applyMatrix4(Sg);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let _=d,m=p-1;_<m;_+=c){let g=u.getX(_),v=u.getX(_+1),S=Pu(this,e,Cl,l,g,v,_);S&&t.push(S)}if(this.isLineLoop){let _=u.getX(p-1),m=u.getX(d),g=Pu(this,e,Cl,l,_,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=d,m=p-1;_<m;_+=c){let g=Pu(this,e,Cl,l,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){let _=Pu(this,e,Cl,l,p-1,d,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Pu(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if($u.fromBufferAttribute(a,i),Ku.fromBufferAttribute(a,r),t.distanceSqToSegment($u,Ku,Cf,Mg)>n)return;Cf.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Cf);if(!(c<e.near||c>e.far))return{distance:c,point:Mg.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var wg=new U,Tg=new U,Gl=class extends yo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)wg.fromBufferAttribute(t,i),Tg.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+wg.distanceTo(Tg);e.setAttribute("lineDistance",new Zt(n,1))}else Qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Vl=class extends yo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ia=class extends yi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Eg=new st,Uf=new Nr,Iu=new Ni,Lu=new U,bo=class extends nn{constructor(e=new gn,t=new Ia){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Iu.copy(n.boundingSphere),Iu.applyMatrix4(i),Iu.radius+=r,e.ray.intersectsSphere(Iu)===!1)return;Eg.copy(i).invert(),Uf.copy(e.ray).applyMatrix4(Eg);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=h,_=d;p<_;p++){let m=c.getX(p);Lu.fromBufferAttribute(f,m),Ag(Lu,m,l,i,e,t,this)}}else{let h=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=h,_=d;p<_;p++)Lu.fromBufferAttribute(f,p),Ag(Lu,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ag(s,e,t,n,i,r,o){let a=Uf.distanceSqToPoint(s);if(a<t){let l=new U;Uf.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Wl=class extends Dn{constructor(e=[],t=Ao,n,i,r,o,a,l,c,u){super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ws=class extends Dn{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ts=class extends Dn{constructor(e,t,n=Cs,i,r,o,a=wn,l=wn,c,u=rr,f=1){if(u!==rr&&u!==fr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ta(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Xl=class extends Ts{constructor(e,t=Cs,n=Ao,i,r,o=wn,a=wn,l,c=rr){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,i,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ql=class extends Dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ss=class s extends gn{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(f,2));function p(_,m,g,v,S,y,w,M,x,b,R){let A=y/x,D=w/b,L=y/2,O=w/2,P=M/2,F=x+1,z=b+1,H=0,j=0,G=new U;for(let I=0;I<z;I++){let Q=I*D-O;for(let _e=0;_e<F;_e++){let Be=_e*A-L;G[_]=Be*v,G[m]=Q*S,G[g]=P,c.push(G.x,G.y,G.z),G[_]=0,G[m]=0,G[g]=M>0?1:-1,u.push(G.x,G.y,G.z),f.push(_e/x),f.push(1-I/b),H+=1}}for(let I=0;I<b;I++)for(let Q=0;Q<x;Q++){let _e=h+Q+F*I,Be=h+Q+F*(I+1),$=h+(Q+1)+F*(I+1),he=h+(Q+1)+F*I;l.push(_e,Be,he),l.push(Be,$,he),j+=6}a.addGroup(d,j,R),d+=j,h+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var So=class s extends gn{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],f=[],h=[],d=[],p=0,_=[],m=n/2,g=0;v(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Zt(f,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(d,2));function v(){let y=new U,w=new U,M=0,x=(t-e)/n;for(let b=0;b<=r;b++){let R=[],A=b/r,D=A*(t-e)+e;for(let L=0;L<=i;L++){let O=L/i,P=O*l+a,F=Math.sin(P),z=Math.cos(P);w.x=D*F,w.y=-A*n+m,w.z=D*z,f.push(w.x,w.y,w.z),y.set(F,x,z).normalize(),h.push(y.x,y.y,y.z),d.push(O,1-A),R.push(p++)}_.push(R)}for(let b=0;b<i;b++)for(let R=0;R<r;R++){let A=_[R][b],D=_[R+1][b],L=_[R+1][b+1],O=_[R][b+1];(e>0||R!==0)&&(u.push(A,D,O),M+=3),(t>0||R!==r-1)&&(u.push(D,L,O),M+=3)}c.addGroup(g,M,0),g+=M}function S(y){let w=p,M=new Ge,x=new U,b=0,R=y===!0?e:t,A=y===!0?1:-1;for(let L=1;L<=i;L++)f.push(0,m*A,0),h.push(0,A,0),d.push(.5,.5),p++;let D=p;for(let L=0;L<=i;L++){let P=L/i*l+a,F=Math.cos(P),z=Math.sin(P);x.x=R*z,x.y=m*A,x.z=R*F,f.push(x.x,x.y,x.z),h.push(0,A,0),M.x=F*.5+.5,M.y=z*.5*A+.5,d.push(M.x,M.y),p++}for(let L=0;L<i;L++){let O=w+L,P=D+L;y===!0?u.push(P,P+1,O):u.push(P+1,P,O),b+=3}c.addGroup(g,b,y===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Zu=class s extends gn{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),c(n),u(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let S=new U,y=new U,w=new U;for(let M=0;M<t.length;M+=3)d(t[M+0],S),d(t[M+1],y),d(t[M+2],w),l(S,y,w,v)}function l(v,S,y,w){let M=w+1,x=[];for(let b=0;b<=M;b++){x[b]=[];let R=v.clone().lerp(y,b/M),A=S.clone().lerp(y,b/M),D=M-b;for(let L=0;L<=D;L++)L===0&&b===M?x[b][L]=R:x[b][L]=R.clone().lerp(A,L/D)}for(let b=0;b<M;b++)for(let R=0;R<2*(M-b)-1;R++){let A=Math.floor(R/2);R%2===0?(h(x[b][A+1]),h(x[b+1][A]),h(x[b][A])):(h(x[b][A+1]),h(x[b+1][A+1]),h(x[b+1][A]))}}function c(v){let S=new U;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(v),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function u(){let v=new U;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let y=m(v)/2/Math.PI+.5,w=g(v)/Math.PI+.5;o.push(y,1-w)}p(),f()}function f(){for(let v=0;v<o.length;v+=6){let S=o[v+0],y=o[v+2],w=o[v+4],M=Math.max(S,y,w),x=Math.min(S,y,w);M>.9&&x<.1&&(S<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),w<.2&&(o[v+4]+=1))}}function h(v){r.push(v.x,v.y,v.z)}function d(v,S){let y=v*3;S.x=e[y+0],S.y=e[y+1],S.z=e[y+2]}function p(){let v=new U,S=new U,y=new U,w=new U,M=new Ge,x=new Ge,b=new Ge;for(let R=0,A=0;R<r.length;R+=9,A+=6){v.set(r[R+0],r[R+1],r[R+2]),S.set(r[R+3],r[R+4],r[R+5]),y.set(r[R+6],r[R+7],r[R+8]),M.set(o[A+0],o[A+1]),x.set(o[A+2],o[A+3]),b.set(o[A+4],o[A+5]),w.copy(v).add(S).add(y).divideScalar(3);let D=m(w);_(M,A+0,v,D),_(x,A+2,S,D),_(b,A+4,y,D)}}function _(v,S,y,w){w<0&&v.x===1&&(o[S]=v.x-1),y.x===0&&y.z===0&&(o[S]=w/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}};var Yl=class s extends Zu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},La=class s extends gn{constructor(e=[new Ge(0,-.5),new Ge(.5,0),new Ge(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=It(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,f=new U,h=new Ge,d=new U,p=new U,_=new U,m=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,d.x=g*1,d.y=-m,d.z=g*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(p)}for(let v=0;v<=t;v++){let S=n+v*u*i,y=Math.sin(S),w=Math.cos(S);for(let M=0;M<=e.length-1;M++){f.x=e[M].x*y,f.y=e[M].y,f.z=e[M].x*w,o.push(f.x,f.y,f.z),h.x=v/t,h.y=M/(e.length-1),a.push(h.x,h.y);let x=l[3*M+0]*y,b=l[3*M+1],R=l[3*M+0]*w;c.push(x,b,R)}}for(let v=0;v<t;v++)for(let S=0;S<e.length-1;S++){let y=S+v*e.length,w=y,M=y+e.length,x=y+e.length+1,b=y+1;r.push(w,M,b),r.push(x,b,M)}this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("uv",new Zt(a,2)),this.setAttribute("normal",new Zt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var on=class s extends gn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,f=e/a,h=t/l,d=[],p=[],_=[],m=[];for(let g=0;g<u;g++){let v=g*h-o;for(let S=0;S<c;S++){let y=S*f-r;p.push(y,-v,0),_.push(0,0,1),m.push(S/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let S=v+c*g,y=v+c*(g+1),w=v+1+c*(g+1),M=v+1+c*g;d.push(S,y,M),d.push(y,w,M)}this.setIndex(d),this.setAttribute("position",new Zt(p,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var $l=class s extends gn{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new U,h=new U,d=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let v=[],S=g/n,y=o+S*a,w=e*Math.cos(y),M=Math.sqrt(e*e-w*w),x=0;g===0&&o===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let R=b/t,A=i+R*r;f.x=-M*Math.cos(A),f.y=w,f.z=M*Math.sin(A),p.push(f.x,f.y,f.z),h.copy(f).normalize(),_.push(h.x,h.y,h.z),m.push(R+x,1-S),v.push(c++)}u.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let S=u[g][v+1],y=u[g][v],w=u[g+1][v],M=u[g+1][v+1];(g!==0||o>0)&&d.push(S,y,M),(g!==n-1||l<Math.PI)&&d.push(y,w,M)}this.setIndex(d),this.setAttribute("position",new Zt(p,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Io(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Rg(i))i.isRenderTargetTexture?(Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Rg(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function ai(s){let e={};for(let t=0;t<s.length;t++){let n=Io(s[t]);for(let i in n)e[i]=n[i]}return e}function Rg(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Uy(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function vp(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}var jh={clone:Io,merge:ai},By=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ky=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends yi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=By,this.fragmentShader=ky,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Io(e.uniforms),this.uniformsGroups=Uy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ee().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ge().fromArray(i.value);break;case"v3":this.uniforms[n].value=new U().fromArray(i.value);break;case"v4":this.uniforms[n].value=new vt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new at().fromArray(i.value);break;case"m4":this.uniforms[n].value=new st().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ju=class extends sn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ri=class extends yi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$h,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},un=class extends ri{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ge(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return It(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return po('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){po('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ju=class extends yi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=l_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qu=class extends yi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Lr(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Pl(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function zy(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Cg(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function Hy(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Fs=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},eh=class extends Fs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nf,endingEnd:Nf}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Of:r=e,a=2*t-n;break;case Ff:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Of:o=e,l=2*n-t;break;case Ff:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),_=p*p,m=_*p,g=-h*m+2*h*_-h*p,v=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*p+1,S=(-1-d)*m+(1.5+d)*_+.5*p,y=d*m-d*_;for(let w=0;w!==a;++w)r[w]=g*o[u+w]+v*o[c+w]+S*o[l+w]+y*o[f+w];return r}},th=class extends Fs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*f+o[l+h]*u;return r}},nh=class extends Fs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},ih=class extends Fs{interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-t)/(i-t),_=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*p;return r}let h=a*2,d=e-1;for(let p=0;p!==a;++p){let _=o[c+p],m=o[l+p],g=d*h+p*2,v=f[g],S=f[g+1],y=e*h+p*2,w=u[y],M=u[y+1],x=Vy(n,t,v,w,i);r[p]=S_(x,_,S,M,m)}return r}};function S_(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function Gy(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function Vy(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){let a=S_(r,e,t,n,i)-s;if(Math.abs(a)<1e-10)break;let l=Gy(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Oi=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Lr(t,this.TimeBufferType),this.values=Lr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Lr(e.times,Array),values:Lr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Pl(e.settings)&&(n.settings={inTangents:Lr(e.settings.inTangents,Array),outTangents:Lr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new nh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new th(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new eh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ih(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case mo:t=this.InterpolantFactoryMethodDiscrete;break;case go:t=this.InterpolantFactoryMethodLinear;break;case Ou:t=this.InterpolantFactoryMethodSmooth;break;case Df:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mo;case this.InterpolantFactoryMethodLinear:return go;case this.InterpolantFactoryMethodSmooth:return Ou;case this.InterpolantFactoryMethodBezier:return Df}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Pl(this.settings)&&(Pg(this.settings.inTangents,e),Pg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Pl(this.settings)&&(Ig(this.settings.inTangents,e),Ig(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){rt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){rt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&ey(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){rt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ou,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let f=a*n,h=f-n,d=f+n;for(let p=0;p!==n;++p){let _=t[f+p];if(_!==t[h+p]||_!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,h=o*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Pl(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Pg(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Ig(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Oi.prototype.ValueTypeName="";Oi.prototype.TimeBufferType=Float32Array;Oi.prototype.ValueBufferType=Float32Array;Oi.prototype.DefaultInterpolation=go;var or=class extends Oi{constructor(e,t,n){super(e,t,n)}};or.prototype.ValueTypeName="bool";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=mo;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;var Kl=class extends Oi{constructor(e,t,n,i){super(e,t,n,i)}};Kl.prototype.ValueTypeName="color";var ar=class extends Oi{constructor(e,t,n,i){super(e,t,n,i)}};ar.prototype.ValueTypeName="number";var sh=class extends Fs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)xi.slerpFlat(r,0,o,c-a,o,c,l);return r}},lr=class extends Oi{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new sh(this.times,this.values,this.getValueSize(),e)}};lr.prototype.ValueTypeName="quaternion";lr.prototype.InterpolantFactoryMethodSmooth=void 0;var cr=class extends Oi{constructor(e,t,n){super(e,t,n)}};cr.prototype.ValueTypeName="string";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=mo;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ur=class extends Oi{constructor(e,t,n,i){super(e,t,n,i)}};Ur.prototype.ValueTypeName="vector";var Zl=class{constructor(e="",t=-1,n=[],i=a_){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ks(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Xy(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Oi.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=zy(l);l=Cg(l,1,u),c=Cg(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ar(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let f=u[1],h=i[f];h||(i[f]=h=[]),h.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Wy(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ar;case"vector":case"vector2":case"vector3":case"vector4":return Ur;case"color":return Kl;case"quaternion":return lr;case"bool":case"boolean":return or;case"string":return cr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Xy(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Wy(s.type);if(s.times===void 0){let n=[],i=[];Hy(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),Pl(s.settings)&&(t.settings={inTangents:Lr(s.settings.inTangents,Float32Array),outTangents:Lr(s.settings.outTangents,Float32Array)}),t}var Ds={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Lg(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Lg(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Lg(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Da=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},M_=new Da,Us=class{constructor(e){this.manager=e!==void 0?e:M_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Us.DEFAULT_MATERIAL_NAME="__DEFAULT";var nr={},Bf=class extends Error{constructor(e,t){super(e),this.response=t}},Na=class extends Us{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ds.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(nr[e]!==void 0){nr[e].push({onLoad:t,onProgress:n,onError:i});return}nr[e]=[],nr[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Qe("FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||c.body===void 0||c.body.getReader===void 0)return c;let u=nr[e],f=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=h?parseInt(h):0,p=d!==0,_=0,m=new ReadableStream({start(g){v();function v(){f.read().then(({done:S,value:y})=>{if(S)g.close();else{_+=y.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:d});for(let M=0,x=u.length;M<x;M++){let b=u[M];b.onProgress&&b.onProgress(w)}g.enqueue(y),v()}},S=>{g.error(S)})}}});return new Response(m)}else throw new Bf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),h=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(h);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Ds.add(`file:${e}`,c);let u=nr[e];delete nr[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=nr[e];if(u===void 0)throw this.manager.itemError(e),c;delete nr[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ga=new WeakMap,rh=class extends Us{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ds.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=ga.get(o);f===void 0&&(f=[],ga.set(o,f)),f.push({onLoad:t,onError:i})}return o}let a=Ma("img");function l(){u(),t&&t(this);let f=ga.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}ga.delete(this),r.manager.itemEnd(e)}function c(f){u(),i&&i(f),Ds.remove(`image:${e}`);let h=ga.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onError&&p.onError(f)}ga.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ds.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Es=class extends Us{constructor(e){super(e)}load(e,t,n,i){let r=new Dn,o=new rh(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Mo=class extends nn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},jl=class extends Mo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Pf=new st,Dg=new U,Ng=new U,Oa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fr,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Dg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dg),Ng.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ng),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Pf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Pf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===Sa||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Pf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Du=new U,Nu=new xi,Ls=new U,Jl=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=ns,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Du,Nu,Ls),Ls.x===1&&Ls.y===1&&Ls.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Du,Nu,Ls.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Du,Nu,Ls),Ls.x===1&&Ls.y===1&&Ls.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Du,Nu,Ls.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ir=new U,Og=new Ge,Fg=new Ge,cn=class extends Jl{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_o*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Il*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _o*2*Math.atan(Math.tan(Il*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ir.x,Ir.y).multiplyScalar(-e/Ir.z),Ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ir.x,Ir.y).multiplyScalar(-e/Ir.z)}getViewSize(e,t){return this.getViewBounds(e,Og,Fg),t.subVectors(Fg,Og)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Il*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},kf=class extends Oa{constructor(){super(new cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=_o*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ql=class extends Mo{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new kf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},zf=class extends Oa{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0}},wo=class extends Mo{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new zf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},rs=class extends Jl{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Hf=class extends Oa{constructor(){super(new rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Br=class extends Mo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new Hf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ur=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},To=class extends gn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var If=new WeakMap,ec=class extends Us{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&Qe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&Qe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ds.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{If.has(o)===!0?(i&&i(If.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ds.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),If.set(l,c),Ds.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ds.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var _a=-90,xa=1,Fa=class extends nn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new cn(_a,xa,e,t);i.layers=this.layers,this.add(i);let r=new cn(_a,xa,e,t);r.layers=this.layers,this.add(r);let o=new cn(_a,xa,e,t);o.layers=this.layers,this.add(o);let a=new cn(_a,xa,e,t);a.layers=this.layers,this.add(a);let l=new cn(_a,xa,e,t);l.layers=this.layers,this.add(l);let c=new cn(_a,xa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ns)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Sa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},oh=class extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var yp="\\[\\]\\.:\\/",qy=new RegExp("["+yp+"]","g"),bp="[^"+yp+"]",Yy="[^"+yp.replace("\\.","")+"]",$y=/((?:WC+[\/:])*)/.source.replace("WC",bp),Ky=/(WCOD+)?/.source.replace("WCOD",Yy),Zy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bp),jy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bp),Jy=new RegExp("^"+$y+Ky+Zy+jy+"$"),Qy=["material","materials","bones","map"],Gf=class{constructor(e,t,n){let i=n||Kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Kt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qy,"")}static parseTrackName(e){let t=Jy.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Qy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Kt.Composite=Gf;Kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Kt.prototype.GetterByBindingType=[Kt.prototype._getValue_direct,Kt.prototype._getValue_array,Kt.prototype._getValue_arrayElement,Kt.prototype._getValue_toArray];Kt.prototype.SetterByBindingTypeAndVersioning=[[Kt.prototype._setValue_direct,Kt.prototype._setValue_direct_setNeedsUpdate,Kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_array,Kt.prototype._setValue_array_setNeedsUpdate,Kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_arrayElement,Kt.prototype._setValue_arrayElement_setNeedsUpdate,Kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_fromArray,Kt.prototype._setValue_fromArray_setNeedsUpdate,Kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var YA=new Float32Array(1);var Ug=new st,kr=class{constructor(e,t,n=0,i=1/0){this.ray=new Nr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ea,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):rt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ug.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ug),this}intersectObject(e,t=!0,n=[]){return Vf(e,this,n,t),n.sort(Bg),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Vf(e[i],this,n,t);return n.sort(Bg),n}};function Bg(s,e){return s.distance-e.distance}function Vf(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Vf(r[o],e,t,!0)}}var Eo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Qe("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var Ap=class Ap{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};Ap.prototype.isMatrix2=!0;var Wf=Ap;function Sp(s,e,t,n){let i=eb(n);switch(t){case ap:return s*e;case ph:return s*e/i.components*i.byteLength;case mh:return s*e/i.components*i.byteLength;case Hr:return s*e*2/i.components*i.byteLength;case gh:return s*e*2/i.components*i.byteLength;case lp:return s*e*3/i.components*i.byteLength;case os:return s*e*4/i.components*i.byteLength;case _h:return s*e*4/i.components*i.byteLength;case rc:case oc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ac:case lc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case vh:case bh:return Math.max(s,16)*Math.max(e,8)/4;case xh:case yh:return Math.max(s,8)*Math.max(e,8)/2;case Sh:case Mh:case Th:case Eh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case wh:case cc:case Ah:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Rh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ch:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ph:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ih:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Lh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Dh:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Nh:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Oh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Fh:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Uh:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Bh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case kh:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case zh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Hh:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Gh:case Vh:case Wh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Xh:case qh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case uc:case Yh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function eb(s){switch(s){case oi:case ip:return{byteLength:1,components:1};case Ha:case sp:case bi:return{byteLength:2,components:1};case dh:case fh:return{byteLength:2,components:4};case Cs:case hh:case qi:return{byteLength:4,components:1};case rp:case op:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?Qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function X_(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function nb(s){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,f=c.byteLength,h=s.createBuffer();s.bindBuffer(l,h),s.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let u=l.array,f=l.updateRanges;if(s.bindBuffer(c,a),f.length===0)s.bufferSubData(c,0,u);else{f.sort((d,p)=>d.start-p.start);let h=0;for(let d=1;d<f.length;d++){let p=f[h],_=f[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++h,f[h]=_)}f.length=h+1;for(let d=0,p=f.length;d<p;d++){let _=f[d];s.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var ib=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sb=`#ifdef USE_ALPHAHASH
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
#endif`,rb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ob=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ab=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cb=`#ifdef USE_AOMAP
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
#endif`,ub=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hb=`#ifdef USE_BATCHING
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
#endif`,db=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gb=`#ifdef USE_IRIDESCENCE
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
#endif`,_b=`#ifdef USE_BUMPMAP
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
#endif`,xb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Mb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Tb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Eb=`#define PI 3.141592653589793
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
} // validated`,Ab=`vec3 transformedNormal = objectNormal;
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
#endif`,Rb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ib=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Db=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nb=`#ifdef USE_ENVMAP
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
#endif`,Ob=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Fb=`#ifdef USE_ENVMAP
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
#endif`,Ub=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bb=`#ifdef USE_ENVMAP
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
#endif`,kb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vb=`#ifdef USE_GRADIENTMAP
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
}`,Wb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$b=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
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
				#ifdef ENVMAP_TYPE_PMREM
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
#endif`,Kb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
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
#endif`,eS=`uniform sampler2D dfgLUT;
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,tS=`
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,nS=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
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
#endif`,iS=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sS=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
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
#endif`,rS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,oS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,aS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,uS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dS=`#if defined( USE_POINTS_UV )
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
#endif`,fS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gS=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_S=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xS=`#ifdef USE_MORPHTARGETS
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
#endif`,vS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,SS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,MS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,TS=`#ifdef USE_NORMALMAP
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
#endif`,ES=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,AS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,RS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,CS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,PS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,IS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,LS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,DS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,NS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,OS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,FS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,US=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,BS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
#endif`,kS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,HS=`float getShadowMask() {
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
}`,GS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,VS=`#ifdef USE_SKINNING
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
#endif`,WS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,XS=`#ifdef USE_SKINNING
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
#endif`,qS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,YS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$S=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,KS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ZS=`#ifdef USE_TRANSMISSION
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
#endif`,jS=`#ifdef USE_TRANSMISSION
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
#endif`,JS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,QS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,eM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,tM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iM=`uniform sampler2D t2D;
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
}`,sM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rM=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,aM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lM=`#include <common>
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
}`,cM=`#if DEPTH_PACKING == 3200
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
}`,uM=`#define DISTANCE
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
}`,hM=`#define DISTANCE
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
}`,dM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pM=`uniform float scale;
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
}`,mM=`uniform vec3 diffuse;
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
}`,gM=`#include <common>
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
}`,_M=`uniform vec3 diffuse;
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
}`,xM=`#define LAMBERT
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
}`,vM=`#define LAMBERT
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
}`,yM=`#define MATCAP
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
}`,bM=`#define MATCAP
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
}`,SM=`#define NORMAL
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
}`,MM=`#define NORMAL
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
}`,wM=`#define PHONG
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
}`,TM=`#define PHONG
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
}`,EM=`#define STANDARD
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
}`,AM=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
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
}`,RM=`#define TOON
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
}`,CM=`#define TOON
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
}`,PM=`uniform float size;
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
}`,IM=`uniform vec3 diffuse;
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
}`,LM=`#include <common>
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
}`,DM=`uniform vec3 color;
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
}`,NM=`uniform float rotation;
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
}`,OM=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:ib,alphahash_pars_fragment:sb,alphamap_fragment:rb,alphamap_pars_fragment:ob,alphatest_fragment:ab,alphatest_pars_fragment:lb,aomap_fragment:cb,aomap_pars_fragment:ub,batching_pars_vertex:hb,batching_vertex:db,begin_vertex:fb,beginnormal_vertex:pb,bsdfs:mb,iridescence_fragment:gb,bumpmap_pars_fragment:_b,clipping_planes_fragment:xb,clipping_planes_pars_fragment:vb,clipping_planes_pars_vertex:yb,clipping_planes_vertex:bb,color_fragment:Sb,color_pars_fragment:Mb,color_pars_vertex:wb,color_vertex:Tb,common:Eb,defaultnormal_vertex:Ab,displacementmap_pars_vertex:Rb,displacementmap_vertex:Cb,emissivemap_fragment:Pb,emissivemap_pars_fragment:Ib,colorspace_fragment:Lb,colorspace_pars_fragment:Db,envmap_fragment:Nb,envmap_common_pars_fragment:Ob,envmap_pars_fragment:Fb,envmap_pars_vertex:Ub,envmap_physical_pars_fragment:$b,envmap_vertex:Bb,fog_vertex:kb,fog_pars_vertex:zb,fog_fragment:Hb,fog_pars_fragment:Gb,gradientmap_pars_fragment:Vb,lightmap_pars_fragment:Wb,lights_lambert_fragment:Xb,lights_lambert_pars_fragment:qb,lights_pars_begin:Yb,lights_toon_fragment:Kb,lights_toon_pars_fragment:Zb,lights_phong_fragment:jb,lights_phong_pars_fragment:Jb,lights_physical_fragment:Qb,lights_physical_pars_fragment:eS,lights_fragment_begin:tS,lights_fragment_maps:nS,lights_fragment_end:iS,lightprobes_pars_fragment:sS,logdepthbuf_fragment:rS,logdepthbuf_pars_fragment:oS,logdepthbuf_pars_vertex:aS,logdepthbuf_vertex:lS,map_fragment:cS,map_pars_fragment:uS,map_particle_fragment:hS,map_particle_pars_fragment:dS,metalnessmap_fragment:fS,metalnessmap_pars_fragment:pS,morphinstance_vertex:mS,morphcolor_vertex:gS,morphnormal_vertex:_S,morphtarget_pars_vertex:xS,morphtarget_vertex:vS,normal_fragment_begin:yS,normal_fragment_maps:bS,normal_pars_fragment:SS,normal_pars_vertex:MS,normal_vertex:wS,normalmap_pars_fragment:TS,clearcoat_normal_fragment_begin:ES,clearcoat_normal_fragment_maps:AS,clearcoat_pars_fragment:RS,iridescence_pars_fragment:CS,opaque_fragment:PS,packing:IS,premultiplied_alpha_fragment:LS,project_vertex:DS,dithering_fragment:NS,dithering_pars_fragment:OS,roughnessmap_fragment:FS,roughnessmap_pars_fragment:US,shadowmap_pars_fragment:BS,shadowmap_pars_vertex:kS,shadowmap_vertex:zS,shadowmask_pars_fragment:HS,skinbase_vertex:GS,skinning_pars_vertex:VS,skinning_vertex:WS,skinnormal_vertex:XS,specularmap_fragment:qS,specularmap_pars_fragment:YS,tonemapping_fragment:$S,tonemapping_pars_fragment:KS,transmission_fragment:ZS,transmission_pars_fragment:jS,uv_pars_fragment:JS,uv_pars_vertex:QS,uv_vertex:eM,worldpos_vertex:tM,background_vert:nM,background_frag:iM,backgroundCube_vert:sM,backgroundCube_frag:rM,cube_vert:oM,cube_frag:aM,depth_vert:lM,depth_frag:cM,distance_vert:uM,distance_frag:hM,equirect_vert:dM,equirect_frag:fM,linedashed_vert:pM,linedashed_frag:mM,meshbasic_vert:gM,meshbasic_frag:_M,meshlambert_vert:xM,meshlambert_frag:vM,meshmatcap_vert:yM,meshmatcap_frag:bM,meshnormal_vert:SM,meshnormal_frag:MM,meshphong_vert:wM,meshphong_frag:TM,meshphysical_vert:EM,meshphysical_frag:AM,meshtoon_vert:RM,meshtoon_frag:CM,points_vert:PM,points_frag:IM,shadow_vert:LM,shadow_frag:DM,sprite_vert:NM,sprite_frag:OM},Ne={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Hs={basic:{uniforms:ai([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:ai([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ee(0)},envMapIntensity:{value:1}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:ai([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:ai([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:ai([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Ee(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:ai([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:ai([Ne.points,Ne.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:ai([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:ai([Ne.common,Ne.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:ai([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:ai([Ne.sprite,Ne.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distance:{uniforms:ai([Ne.common,Ne.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distance_vert,fragmentShader:St.distance_frag},shadow:{uniforms:ai([Ne.lights,Ne.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};Hs.physical={uniforms:ai([Hs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};var Jh={r:0,b:0,g:0},FM=new st,q_=new at;q_.set(-1,0,0,0,1,0,0,0,1);function UM(s,e,t,n,i,r){let o=new Ee(0),a=i===!0?0:1,l,c,u=null,f=0,h=null;function d(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){let y=v.backgroundBlurriness>0;S=e.get(S,y)}return S}function p(v){let S=!1,y=d(v);y===null?m(o,a):y&&y.isColor&&(m(y,1),S=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(v,S){let y=d(S);y&&y.isCubeTexture?(c===void 0&&(c=new ut(new ss(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:Io(Hs.backgroundCube.uniforms),vertexShader:Hs.backgroundCube.vertexShader,fragmentShader:Hs.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,M,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(FM.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(q_),c.material.toneMapped=Et.getTransfer(y.colorSpace)!==Ht,(u!==y||f!==y.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,h=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ut(new on(2,2),new sn({name:"BackgroundMaterial",uniforms:Io(Hs.background.uniforms),vertexShader:Hs.background.vertexShader,fragmentShader:Hs.background.fragmentShader,side:As,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Et.getTransfer(y.colorSpace)!==Ht,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,h=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,S){v.getRGB(Jh,vp(s)),t.buffers.color.setClear(Jh.r,Jh.g,Jh.b,S,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,S=1){o.set(v),a=S,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,m(o,a)},render:p,addToRenderList:_,dispose:g}}function BM(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,o=!1;function a(D,L,O,P,F){let z=!1,H=f(D,P,O,L);r!==H&&(r=H,c(r.object)),z=d(D,P,O,F),z&&p(D,P,O,F),F!==null&&e.update(F,s.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,y(D,L,O,P),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return s.createVertexArray()}function c(D){return s.bindVertexArray(D)}function u(D){return s.deleteVertexArray(D)}function f(D,L,O,P){let F=P.wireframe===!0,z=n[L.id];z===void 0&&(z={},n[L.id]=z);let H=D.isInstancedMesh===!0?D.id:0,j=z[H];j===void 0&&(j={},z[H]=j);let G=j[O.id];G===void 0&&(G={},j[O.id]=G);let I=G[F];return I===void 0&&(I=h(l()),G[F]=I),I}function h(D){let L=[],O=[],P=[];for(let F=0;F<t;F++)L[F]=0,O[F]=0,P[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:P,object:D,attributes:{},index:null}}function d(D,L,O,P){let F=r.attributes,z=L.attributes,H=0,j=O.getAttributes();for(let G in j)if(j[G].location>=0){let Q=F[G],_e=z[G];if(_e===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(_e=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(_e=D.instanceColor)),Q===void 0||Q.attribute!==_e||_e&&Q.data!==_e.data)return!0;H++}return r.attributesNum!==H||r.index!==P}function p(D,L,O,P){let F={},z=L.attributes,H=0,j=O.getAttributes();for(let G in j)if(j[G].location>=0){let Q=z[G];Q===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(Q=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(Q=D.instanceColor));let _e={};_e.attribute=Q,Q&&Q.data&&(_e.data=Q.data),F[G]=_e,H++}r.attributes=F,r.attributesNum=H,r.index=P}function _(){let D=r.newAttributes;for(let L=0,O=D.length;L<O;L++)D[L]=0}function m(D){g(D,0)}function g(D,L){let O=r.newAttributes,P=r.enabledAttributes,F=r.attributeDivisors;O[D]=1,P[D]===0&&(s.enableVertexAttribArray(D),P[D]=1),F[D]!==L&&(s.vertexAttribDivisor(D,L),F[D]=L)}function v(){let D=r.newAttributes,L=r.enabledAttributes;for(let O=0,P=L.length;O<P;O++)L[O]!==D[O]&&(s.disableVertexAttribArray(O),L[O]=0)}function S(D,L,O,P,F,z,H){H===!0?s.vertexAttribIPointer(D,L,O,F,z):s.vertexAttribPointer(D,L,O,P,F,z)}function y(D,L,O,P){_();let F=P.attributes,z=O.getAttributes(),H=L.defaultAttributeValues;for(let j in z){let G=z[j];if(G.location>=0){let I=F[j];if(I===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(I=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(I=D.instanceColor)),I!==void 0){let Q=I.normalized,_e=I.itemSize,Be=e.get(I);if(Be===void 0)continue;let $=Be.buffer,he=Be.type,Se=Be.bytesPerElement,Ae=he===s.INT||he===s.UNSIGNED_INT||I.gpuType===hh;if(I.isInterleavedBufferAttribute){let me=I.data,ke=me.isInterleavedBuffer===!0?me.stride:me.itemSize,Dt=I.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let Le=0;Le<G.locationSize;Le++)g(G.location+Le,me.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Le=0;Le<G.locationSize;Le++)m(G.location+Le);s.bindBuffer(s.ARRAY_BUFFER,$);for(let Le=0;Le<G.locationSize;Le++)S(G.location+Le,_e/G.locationSize,he,Q,ke*Se,(Dt+_e/G.locationSize*Le)*Se,Ae)}else{if(I.isInstancedBufferAttribute){for(let me=0;me<G.locationSize;me++)g(G.location+me,I.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let me=0;me<G.locationSize;me++)m(G.location+me);s.bindBuffer(s.ARRAY_BUFFER,$);for(let me=0;me<G.locationSize;me++)S(G.location+me,_e/G.locationSize,he,Q,_e*Se,_e/G.locationSize*me*Se,Ae)}}else if(H!==void 0){let Q=H[j];if(Q!==void 0)switch(Q.length){case 2:s.vertexAttrib2fv(G.location,Q);break;case 3:s.vertexAttrib3fv(G.location,Q);break;case 4:s.vertexAttrib4fv(G.location,Q);break;default:s.vertexAttrib1fv(G.location,Q)}}}}v()}function w(){R();for(let D in n){let L=n[D];for(let O in L){let P=L[O];for(let F in P){let z=P[F];for(let H in z)u(z[H].object),delete z[H];delete P[F]}}delete n[D]}}function M(D){if(n[D.id]===void 0)return;let L=n[D.id];for(let O in L){let P=L[O];for(let F in P){let z=P[F];for(let H in z)u(z[H].object),delete z[H];delete P[F]}}delete n[D.id]}function x(D){for(let L in n){let O=n[L];for(let P in O){let F=O[P];if(F[D.id]===void 0)continue;let z=F[D.id];for(let H in z)u(z[H].object),delete z[H];delete F[D.id]}}}function b(D){for(let L in n){let O=n[L],P=D.isInstancedMesh===!0?D.id:0,F=O[P];if(F!==void 0){for(let z in F){let H=F[z];for(let j in H)u(H[j].object),delete H[j];delete F[z]}delete O[P],Object.keys(O).length===0&&delete n[L]}}}function R(){A(),o=!0,r!==i&&(r=i,c(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function kM(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function zM(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(x){return!(x!==os&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let b=x===bi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==oi&&x!==qi&&!b&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Qe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),M=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:y,maxSamples:w,samples:M}}function HM(s){let e=this,t=null,n=0,i=!1,r=!1,o=new ni,a=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||i;return i=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,g=s.get(f);if(!i||p===null||p.length===0||r&&!m)r?u(null):c();else{let v=r?0:n,S=v*4,y=g.clippingState||null;l.value=y,y=u(p,h,S,d);for(let w=0;w!==S;++w)y[w]=t[w];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,p){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=d+_*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,y=d;S!==_;++S,y+=4)o.copy(f[S]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var pc=class extends Yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Wl(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ss(5,5,5),r=new sn({name:"CubemapFromEquirect",uniforms:Io(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:hr});r.uniforms.tEquirect.value=t;let o=new ut(i,r),a=t.minFilter;return t.minFilter===Fi&&(t.minFilter=rn),new Fa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},w_=256,GM=3,VM=20,Y_=256,$_=16,WM=3,XM=new U,qM=new Ee,Gr=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Fa(1,10,null),this._boxMesh=new ut(new ss(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=XM}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(qM));let m=new Fa(n,i,u);return m.position.copy(a),m.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=A_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=E_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(w_,gp(e))}_fromTexture(e,t){e.mapping===Ao||e.mapping===ka?this._setSize(e.image.length===0?w_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=T_(e,!1,!1),n=Math.log2(e)-GM;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=T_(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ao||e.mapping===ka?(this._cubemapMaterial===null&&(this._cubemapMaterial=A_()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=E_()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=YM(),this._integrationMaterial=$M());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/$_);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-WM)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Y_*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=KM());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}};function T_(s,e,t){return new pc(s,{minFilter:Fi,generateMipmaps:e,type:bi,colorSpace:_i,depthBuffer:t})}function mc(s,e,t){return new sn({name:s,uniforms:e,vertexShader:St.cube_vert,fragmentShader:t,side:Tn,blending:hr,depthTest:!1,depthWrite:!1})}function YM(){return mc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Y_}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function $M(){return mc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$_}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function KM(){return mc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${VM}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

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

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function E_(){return mc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function A_(){return mc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ZM(s){let e=new WeakMap,t=new WeakMap,n=null;function i(h,d=!1){return h==null?null:d?o(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===lh||d===ch)if(e.has(h)){let p=e.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let _=new pc(p.height);return _.fromEquirectangularTexture(s,h),e.set(h,_),h.addEventListener("dispose",c),a(_.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===lh||d===ch,_=d===Ao||d===ka;if(p||_){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Gr(s)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let v=h.image;return p&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new Gr(s)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,d){return d===lh?h.mapping=Ao:d===ch&&(h.mapping=ka),h}function l(h){let d=0,p=6;for(let _=0;_<p;_++)h[_]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function jM(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&po("WebGLRenderer: "+n+" extension not supported."),i}}}function JM(s,e,t,n){let i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return i[_.id]!==void 0||(_.addEventListener("dispose",a),i[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(p){let _=p.attributes;for(let m in _)e.update(_[m],s.ARRAY_BUFFER)}function f(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=_!==null?_.array.length:m.array.length/3-1,S=m.count>=65535?Bl:Ul,y=new S(Math.ceil(v/3)*6,1),w=y.array;if(_!==null){let x=_.array;g=_.version;for(let b=0,R=0;b<v;b+=3){let A=x[b+0],D=x[b+1],L=x[b+2];w[R++]=A,w[R++]=D,w[R++]=D,w[R++]=L,w[R++]=L,w[R++]=A}}else{g=m.version;for(let x=0,b=0;x<v;x+=3){let R=x+0,A=x+1,D=x+2;w[b++]=R,w[b++]=A,w[b++]=A,w[b++]=D,w[b++]=D,w[b++]=R}}y.version=g;let M=r.get(p);M&&e.remove(M),r.set(p,y)}function h(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in i){let _=i[p].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function QM(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,h){s.drawElements(n,h,r,f*o),t.update(h,n,1)}function c(f,h,d){d!==0&&(s.drawElementsInstanced(n,h,r,f*o,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let _=0;for(let m=0;m<d;m++)_+=h[m];t.update(_,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function ew(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:rt("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function tw(s,e,t){let n=new WeakMap,i=new vt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let R=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),_===!0&&(S=3);let y=a.attributes.position.count*S,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*w*4*f),x=new Ol(M,y,w,f);x.type=qi,x.needsUpdate=!0;let b=S*4;for(let A=0;A<f;A++){let D=m[A],L=g[A],O=v[A],P=y*w*4*A;for(let F=0;F<D.count;F++){let z=F*b;d===!0&&(i.fromBufferAttribute(D,F),M[P+z+0]=i.x,M[P+z+1]=i.y,M[P+z+2]=i.z,M[P+z+3]=0),p===!0&&(i.fromBufferAttribute(L,F),M[P+z+4]=i.x,M[P+z+5]=i.y,M[P+z+6]=i.z,M[P+z+7]=0),_===!0&&(i.fromBufferAttribute(O,F),M[P+z+8]=i.x,M[P+z+9]=i.y,M[P+z+10]=i.z,M[P+z+11]=O.itemSize===4?i.w:1)}}h={count:f,texture:x,size:new Ge(y,w)},n.set(a,h),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function nw(s,e,t,n,i){let r=new WeakMap;function o(c){let u=i.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var iw={[Zf]:"LINEAR_TONE_MAPPING",[jf]:"REINHARD_TONE_MAPPING",[Jf]:"CINEON_TONE_MAPPING",[sc]:"ACES_FILMIC_TONE_MAPPING",[ep]:"AGX_TONE_MAPPING",[tp]:"NEUTRAL_TONE_MAPPING",[Qf]:"CUSTOM_TONE_MAPPING"};function sw(s,e,t,n,i,r){let o=new Yn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new gn;u.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Zt([0,2,0,0,2,0],2));let f=new ju({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ut(u,f),d=new rs(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,v=null,S=[],y=!1;this.setSize=function(w,M){o.setSize(w,M),a!==null&&a.setSize(w,M),l!==null&&l.setSize(w,M);for(let x=0;x<S.length;x++){let b=S[x];b.setSize&&b.setSize(w,M)}},this.setEffects=function(w){S=w,y=S.length>0&&S[0].isRenderPass===!0;let M=o.width,x=o.height;S.length>0&&a===null&&(a=new Yn(M,x,{type:bi,depthBuffer:!1,stencilBuffer:!1}),l=new Yn(M,x,{type:bi,depthBuffer:!1,stencilBuffer:!1}));let b=i===!0&&S.some(R=>R.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new Ts(M,x),r===!0&&(c.format=fr,c.type=Co)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let R=0;R<S.length;R++){let A=S[R];A.setSize&&A.setSize(M,x),b&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(w,M){if(m||w.toneMapping===Bs&&S.length===0)return!1;if(v=M,M!==null){let x=M.width,b=M.height;(o.width!==x||o.height!==b)&&this.setSize(x,b)}return y===!1&&w.setRenderTarget(o),g=w.toneMapping,w.toneMapping=Bs,!0},this.hasRenderPass=function(){return y},this.end=function(w,M){w.toneMapping=g,m=!0;let x=o,b=a;for(let R=0;R<S.length;R++){let A=S[R];A.enabled!==!1&&(A.render(w,b,x,M),A.needsSwap!==!1&&(x=b,b=b===a?l:a))}if(p!==w.outputColorSpace||_!==w.toneMapping){p=w.outputColorSpace,_=w.toneMapping,f.defines={},Et.getTransfer(p)===Ht&&(f.defines.SRGB_TRANSFER="");let R=iw[_];R&&(f.defines[R]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,w.setRenderTarget(v),w.render(h,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var K_=new Dn,Z_=new Ts(1,1),j_=new Xl(1),J_=new Ol,Q_=new qu,e1=new Wl,R_=[],C_=[],P_=new Float32Array(16),I_=new Float32Array(9),L_=new Float32Array(4);function Wa(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=R_[i];if(r===void 0&&(r=new Float32Array(i),R_[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function On(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Fn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ed(s,e){let t=C_[e];t===void 0&&(t=new Int32Array(e),C_[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function rw(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function ow(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(On(t,e))return;s.uniform2fv(this.addr,e),Fn(t,e)}}function aw(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(On(t,e))return;s.uniform3fv(this.addr,e),Fn(t,e)}}function lw(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(On(t,e))return;s.uniform4fv(this.addr,e),Fn(t,e)}}function cw(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(On(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Fn(t,e)}else{if(On(t,n))return;L_.set(n),s.uniformMatrix2fv(this.addr,!1,L_),Fn(t,n)}}function uw(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(On(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Fn(t,e)}else{if(On(t,n))return;I_.set(n),s.uniformMatrix3fv(this.addr,!1,I_),Fn(t,n)}}function hw(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(On(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Fn(t,e)}else{if(On(t,n))return;P_.set(n),s.uniformMatrix4fv(this.addr,!1,P_),Fn(t,n)}}function dw(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function fw(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(On(t,e))return;s.uniform2iv(this.addr,e),Fn(t,e)}}function pw(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(On(t,e))return;s.uniform3iv(this.addr,e),Fn(t,e)}}function mw(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(On(t,e))return;s.uniform4iv(this.addr,e),Fn(t,e)}}function gw(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function _w(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(On(t,e))return;s.uniform2uiv(this.addr,e),Fn(t,e)}}function xw(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(On(t,e))return;s.uniform3uiv(this.addr,e),Fn(t,e)}}function vw(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(On(t,e))return;s.uniform4uiv(this.addr,e),Fn(t,e)}}function td(s){return s.version===0&&(s.compareFunction=dp,s.needsUpdate=!0),s}function yw(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=td(Z_):r=K_,t.setTexture2D(e||r,i)}function bw(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Q_,i)}function Sw(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=td(j_):r=e1,t.setTextureCube(e||r,i)}function Mw(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||J_,i)}function ww(s){switch(s){case 5126:return rw;case 35664:return ow;case 35665:return aw;case 35666:return lw;case 35674:return cw;case 35675:return uw;case 35676:return hw;case 5124:case 35670:return dw;case 35667:case 35671:return fw;case 35668:case 35672:return pw;case 35669:case 35673:return mw;case 5125:return gw;case 36294:return _w;case 36295:return xw;case 36296:return vw;case 35678:case 36198:case 36298:case 36306:case 35682:return yw;case 35679:case 36299:case 36307:return bw;case 35680:case 36300:case 36308:case 36293:return Sw;case 36289:case 36303:case 36311:case 36292:return Mw}}function Tw(s,e){s.uniform1fv(this.addr,e)}function Ew(s,e){let t=Wa(e,this.size,2);s.uniform2fv(this.addr,t)}function Aw(s,e){let t=Wa(e,this.size,3);s.uniform3fv(this.addr,t)}function Rw(s,e){let t=Wa(e,this.size,4);s.uniform4fv(this.addr,t)}function Cw(s,e){let t=Wa(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Pw(s,e){let t=Wa(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Iw(s,e){let t=Wa(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Lw(s,e){s.uniform1iv(this.addr,e)}function Dw(s,e){s.uniform2iv(this.addr,e)}function Nw(s,e){s.uniform3iv(this.addr,e)}function Ow(s,e){s.uniform4iv(this.addr,e)}function Fw(s,e){s.uniform1uiv(this.addr,e)}function Uw(s,e){s.uniform2uiv(this.addr,e)}function Bw(s,e){s.uniform3uiv(this.addr,e)}function kw(s,e){s.uniform4uiv(this.addr,e)}function zw(s,e,t){let n=this.cache,i=e.length,r=ed(t,i);On(n,r)||(s.uniform1iv(this.addr,r),Fn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=td(Z_):o=K_;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,r[a])}function Hw(s,e,t){let n=this.cache,i=e.length,r=ed(t,i);On(n,r)||(s.uniform1iv(this.addr,r),Fn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Q_,r[o])}function Gw(s,e,t){let n=this.cache,i=e.length,r=ed(t,i);On(n,r)||(s.uniform1iv(this.addr,r),Fn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=td(j_):o=e1;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,r[a])}function Vw(s,e,t){let n=this.cache,i=e.length,r=ed(t,i);On(n,r)||(s.uniform1iv(this.addr,r),Fn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||J_,r[o])}function Ww(s){switch(s){case 5126:return Tw;case 35664:return Ew;case 35665:return Aw;case 35666:return Rw;case 35674:return Cw;case 35675:return Pw;case 35676:return Iw;case 5124:case 35670:return Lw;case 35667:case 35671:return Dw;case 35668:case 35672:return Nw;case 35669:case 35673:return Ow;case 5125:return Fw;case 36294:return Uw;case 36295:return Bw;case 36296:return kw;case 35678:case 36198:case 36298:case 36306:case 35682:return zw;case 35679:case 36299:case 36307:return Hw;case 35680:case 36300:case 36308:case 36293:return Gw;case 36289:case 36303:case 36311:case 36292:return Vw}}var Pp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ww(t.type)}},Ip=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ww(t.type)}},Lp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Rp=/(\w+)(\])?(\[|\.)?/g;function D_(s,e){s.seq.push(e),s.map[e.id]=e}function Xw(s,e,t){let n=s.name,i=n.length;for(Rp.lastIndex=0;;){let r=Rp.exec(n),o=Rp.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){D_(t,c===void 0?new Pp(a,s,e):new Ip(a,s,e));break}else{let f=t.map[a];f===void 0&&(f=new Lp(a),D_(t,f)),t=f}}}var Va=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Xw(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function N_(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var qw=37297,Yw=0;function $w(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var O_=new at;function Kw(s){Et._getMatrix(O_,Et.workingColorSpace,s);let e=`mat3( ${O_.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(s)){case Dl:return[e,"LinearTransferOETF"];case Ht:return[e,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function F_(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+$w(s.getShaderSource(e),a)}else return r}function Zw(s,e){let t=Kw(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var jw={[Zf]:"Linear",[jf]:"Reinhard",[Jf]:"Cineon",[sc]:"ACESFilmic",[ep]:"AgX",[tp]:"Neutral",[Qf]:"Custom"};function Jw(s,e){let t=jw[e];return t===void 0?(Qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Qh=new U;function Qw(){Et.getLuminanceCoefficients(Qh);let s=Qh.x.toFixed(4),e=Qh.y.toFixed(4),t=Qh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e2(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fc).join(`
`)}function t2(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function n2(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function fc(s){return s!==""}function U_(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function B_(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var i2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dp(s){return s.replace(i2,s2)}function s2(s,e){let t=St[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Dp(t)}var r2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function k_(s){return s.replace(r2,o2)}function o2(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function z_(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var a2={[tc]:"SHADOWMAP_TYPE_PCF",[Ua]:"SHADOWMAP_TYPE_VSM"};function l2(s){return a2[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var c2={[ka]:"ENVMAP_MODE_REFRACTION"};function u2(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":c2[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var h2={[Kf]:"ENVMAP_BLENDING_MULTIPLY",[s_]:"ENVMAP_BLENDING_MIX",[r_]:"ENVMAP_BLENDING_ADD"};function d2(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":h2[s.combine]||"ENVMAP_BLENDING_NONE"}function f2(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=l2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=u2(t),f=d2(t),h=e2(t),d=t2(r),p=i.createProgram(),_,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(fc).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(fc).join(`
`),m.length>0&&(m+=`
`)):(_=[z_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fc).join(`
`),m=[z_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bs?"#define TONE_MAPPING":"",t.toneMapping!==Bs?St.tonemapping_pars_fragment:"",t.toneMapping!==Bs?Jw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,Zw("linearToOutputTexel",t.outputColorSpace),Qw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fc).join(`
`)),o=Dp(o),o=U_(o,t),o=B_(o,t),a=Dp(a),a=U_(a,t),a=B_(a,t),o=k_(o),a=k_(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===pp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+_+o,S=g+m+a,y=N_(i,i.VERTEX_SHADER,v),w=N_(i,i.FRAGMENT_SHADER,S);i.attachShader(p,y),i.attachShader(p,w),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function M(A){if(s.debug.checkShaderErrors){let D=i.getProgramInfoLog(p)||"",L=i.getShaderInfoLog(y)||"",O=i.getShaderInfoLog(w)||"",P=D.trim(),F=L.trim(),z=O.trim(),H=!0,j=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,y,w);else{let G=F_(i,y,"vertex"),I=F_(i,w,"fragment");rt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+P+`
`+G+`
`+I)}else P!==""?Qe("WebGLProgram: Program Info Log:",P):(F===""||z==="")&&(j=!1);j&&(A.diagnostics={runnable:H,programLog:P,vertexShader:{log:F,prefix:_},fragmentShader:{log:z,prefix:m}})}i.deleteShader(y),i.deleteShader(w),x=new Va(i,p),b=n2(i,p)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(p,qw)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Yw++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=w,this}var p2=0,Np=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Op(e),t.set(e,n)),n}},Op=class{constructor(e){this.id=p2++,this.code=e,this.usedTimes=0}};function m2(s){return s===Hr||s===cc||s===uc}function g2(s,e,t,n,i,r){let o=new Ea,a=new Np,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,b,R,A,D,L){let O=A.fog,P=D.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=e.get(x.envMap||F,z),j=h[x.type],G=n.precision;x.precision!==null&&(G=n.getMaxPrecision(x.precision),G!==x.precision&&Qe("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let I=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,Q=I!==void 0?I.length:0,_e=0;P.morphAttributes.position!==void 0&&(_e=1),P.morphAttributes.normal!==void 0&&(_e=2),P.morphAttributes.color!==void 0&&(_e=3);let Be,$,he,Se;if(j){let ie=Hs[j];Be=ie.vertexShader,$=ie.fragmentShader}else{Be=x.vertexShader,$=x.fragmentShader;let ie=a.getVertexShaderStage(x),De=a.getFragmentShaderStage(x);a.update(x,ie,De),he=ie.id,Se=De.id}let Ae=s.getRenderTarget(),me=s.state.buffers.depth.getReversed(),ke=D.isInstancedMesh===!0,Dt=D.isBatchedMesh===!0,Le=!!x.map,et=!!x.matcap,Fe=!!H,We=Fe&&H.isPMREMTexture===!0,yt=!!x.aoMap,pt=!!x.lightMap,Z=!!x.bumpMap&&x.wireframe===!1,q=!!x.normalMap,fe=!!x.displacementMap,nt=!!x.emissiveMap,tt=!!x.metalnessMap,bt=!!x.roughnessMap,wt=x.anisotropy>0,B=x.clearcoat>0,xt=x.diffuseRoughness>0,mt=x.dispersion>0,ze=x.retroreflectivity>0,ae=x.iridescence>0,Tt=x.sheen>0,Xe=x.transmission>0,it=wt&&!!x.anisotropyMap,C=B&&!!x.clearcoatMap,E=B&&!!x.clearcoatNormalMap,W=B&&!!x.clearcoatRoughnessMap,le=xt&&!!x.diffuseRoughnessMap,se=ae&&!!x.iridescenceMap,xe=ae&&!!x.iridescenceThicknessMap,ve=Tt&&!!x.sheenColorMap,X=Tt&&!!x.sheenRoughnessMap,te=!!x.specularMap,ge=!!x.specularColorMap,N=!!x.specularIntensityMap,ee=Xe&&!!x.transmissionMap,J=Xe&&!!x.thicknessMap,be=!!x.gradientMap,de=!!x.alphaMap,pe=x.alphaTest>0,ce=!!x.alphaHash,Me=!!x.extensions,re=Bs;x.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(re=s.toneMapping);let ne=We?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Te={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:Be,fragmentShader:$,defines:x.defines,customVertexShaderID:he,customFragmentShaderID:Se,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:Dt,batchingColor:Dt&&D._colorsTexture!==null,instancing:ke,instancingColor:ke&&D.instanceColor!==null,instancingMorph:ke&&D.morphTexture!==null,outputColorSpace:Ae===null?s.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:Et.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Le,matcap:et,envMap:Fe,envMapMode:Fe&&H.mapping,envMapPMREM:We,envMapMaxLod:We?ne.length-1:null,envMapSize:We?ne[0].width:null,aoMap:yt,lightMap:pt,bumpMap:Z,normalMap:q,displacementMap:fe,emissiveMap:nt,normalMapObjectSpace:q&&x.normalMapType===c_,normalMapTangentSpace:q&&x.normalMapType===$h,packedNormalMap:q&&x.normalMapType===$h&&m2(x.normalMap.format),metalnessMap:tt,roughnessMap:bt,anisotropy:wt,anisotropyMap:it,clearcoat:B,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:W,diffuseRoughness:xt,diffuseRoughnessMap:le,dispersion:mt,retroreflection:ze,iridescence:ae,iridescenceMap:se,iridescenceThicknessMap:xe,sheen:Tt,sheenColorMap:ve,sheenRoughnessMap:X,specularMap:te,specularColorMap:ge,specularIntensityMap:N,transmission:Xe,transmissionMap:ee,thicknessMap:J,gradientMap:be,opaque:x.transparent===!1&&x.blending===zr&&x.alphaToCoverage===!1,alphaMap:de,alphaTest:pe,alphaHash:ce,combine:x.combine,mapUv:Le&&d(x.map.channel),aoMapUv:yt&&d(x.aoMap.channel),lightMapUv:pt&&d(x.lightMap.channel),bumpMapUv:Z&&d(x.bumpMap.channel),normalMapUv:q&&d(x.normalMap.channel),displacementMapUv:fe&&d(x.displacementMap.channel),emissiveMapUv:nt&&d(x.emissiveMap.channel),metalnessMapUv:tt&&d(x.metalnessMap.channel),roughnessMapUv:bt&&d(x.roughnessMap.channel),anisotropyMapUv:it&&d(x.anisotropyMap.channel),clearcoatMapUv:C&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:se&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:X&&d(x.sheenRoughnessMap.channel),specularMapUv:te&&d(x.specularMap.channel),specularColorMapUv:ge&&d(x.specularColorMap.channel),specularIntensityMapUv:N&&d(x.specularIntensityMap.channel),transmissionMapUv:ee&&d(x.transmissionMap.channel),thicknessMapUv:J&&d(x.thicknessMap.channel),alphaMapUv:de&&d(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(q||wt),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!P.attributes.uv&&(Le||de),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&q===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:me,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:_e,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:L.filter(ie=>ie.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:re,decodeVideoTexture:Le&&x.map.isVideoTexture===!0&&Et.getTransfer(x.map.colorSpace)===Ht,decodeVideoTextureEmissive:nt&&x.emissiveMap.isVideoTexture===!0&&Et.getTransfer(x.emissiveMap.colorSpace)===Ht,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Cn,flipSided:x.side===Tn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Me&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&x.extensions.multiDraw===!0||Dt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)b.push(R),b.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(m(b,x),g(b,x),b.push(s.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function m(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function g(x,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let b=h[x.type],R;if(b){let A=Hs[b];R=jh.clone(A.uniforms)}else R=x.uniforms;return R}function S(x,b){let R=u.get(b);return R!==void 0?++R.usedTimes:(R=new f2(s,b,x,i),c.push(R),u.set(b,R)),R}function y(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function w(x){a.remove(x)}function M(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:S,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:M}}function _2(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function x2(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function H_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function G_(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,p,_,m,g){let v=s[e];return v===void 0?(v={id:h.id,object:h,geometry:d,material:p,materialVariant:o(h),groupOrder:_,renderOrder:h.renderOrder,z:m,group:g},s[e]=v):(v.id=h.id,v.object=h,v.geometry=d,v.material=p,v.materialVariant=o(h),v.groupOrder=_,v.renderOrder=h.renderOrder,v.z=m,v.group=g),e++,v}function l(h,d,p,_,m,g,v){v.reversedDepth===!0&&(m=-m);let S=a(h,d,p,_,m,g);p.transmission>0?n.push(S):p.transparent===!0?i.push(S):t.push(S)}function c(h,d,p,_,m,g){let v=a(h,d,p,_,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):t.unshift(v)}function u(h,d){t.length>1&&t.sort(h||x2),n.length>1&&n.sort(d||H_),i.length>1&&i.sort(d||H_)}function f(){for(let h=e,d=s.length;h<d;h++){let p=s[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:f,sort:u}}function v2(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new G_,s.set(n,[o])):i>=r.length?(o=new G_,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function y2(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Ee};break;case"SpotLight":t={position:new U,direction:new U,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new U,halfWidth:new U,halfHeight:new U};break}return s[e.id]=t,t}}}function b2(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var S2=0;function M2(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function w2(s){let e=new y2,t=b2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let i=new U,r=new st,o=new st;function a(c){let u=0,f=0,h=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let d=0,p=0,_=0,m=0,g=0,v=0,S=0,y=0,w=0,M=0,x=0,b=0,R=0,A=0;c.sort(M2);for(let L=0,O=c.length;L<O;L++){let P=c[L],F=P.color,z=P.intensity,H=P.distance,j=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Hr?j=P.shadow.map.texture:j=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=F.r*z,f+=F.g*z,h+=F.b*z;else if(P.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(P.sh.coefficients[G],z);A++}else if(P.isSunLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let I=P.shadow,Q=t.get(P);Q.shadowIntensity=I.intensity,Q.shadowBias=I.bias,Q.shadowNormalBias=I.normalBias,Q.shadowRadius=I.radius,Q.shadowMapSize.copy(I.mapSize).multiply(I.getFrameExtents()),n.sunShadow[p]=Q,n.sunShadowMap[p]=j;let _e=I.getViewportCount();for(let Be=0;Be<_e;Be++)n.sunShadowMatrix[_+Be]=I.getMatrix(Be),n.sunShadowCascade[_+Be]=I._cascadeData[Be];_+=_e,p++}n.sun[d]=G,d++}else if(P.isDirectionalLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let I=P.shadow,Q=t.get(P);Q.shadowIntensity=I.intensity,Q.shadowBias=I.bias,Q.shadowNormalBias=I.normalBias,Q.shadowRadius=I.radius,Q.shadowMapSize=I.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=j,n.directionalShadowMatrix[m]=P.shadow.matrix,w++}n.directional[m]=G,m++}else if(P.isSpotLight){let G=e.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(F).multiplyScalar(z),G.distance=H,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,n.spot[v]=G;let I=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,I.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[v]=I.matrix,P.castShadow){let Q=t.get(P);Q.shadowIntensity=I.intensity,Q.shadowBias=I.bias,Q.shadowNormalBias=I.normalBias,Q.shadowRadius=I.radius,Q.shadowMapSize=I.mapSize,n.spotShadow[v]=Q,n.spotShadowMap[v]=j,x++}v++}else if(P.isRectAreaLight){let G=e.get(P);G.color.copy(F).multiplyScalar(z),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),n.rectArea[S]=G,S++}else if(P.isPointLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){let I=P.shadow,Q=t.get(P);Q.shadowIntensity=I.intensity,Q.shadowBias=I.bias,Q.shadowNormalBias=I.normalBias,Q.shadowRadius=I.radius,Q.shadowMapSize=I.mapSize,Q.shadowCameraNear=I.camera.near,Q.shadowCameraFar=I.camera.far,n.pointShadow[g]=Q,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=P.shadow.matrix,M++}n.point[g]=G,g++}else if(P.isHemisphereLight){let G=e.get(P);G.skyColor.copy(P.color).multiplyScalar(z),G.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[y]=G,y++}}S>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let D=n.hash;(D.sunLength!==d||D.directionalLength!==m||D.pointLength!==g||D.spotLength!==v||D.rectAreaLength!==S||D.hemiLength!==y||D.numSunShadows!==p||D.numDirectionalShadows!==w||D.numPointShadows!==M||D.numSpotShadows!==x||D.numSpotMaps!==b||D.numLightProbes!==A)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=S,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-R,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=A,D.sunLength=d,D.directionalLength=m,D.pointLength=g,D.spotLength=v,D.rectAreaLength=S,D.hemiLength=y,D.numSunShadows=p,D.numDirectionalShadows=w,D.numPointShadows=M,D.numSpotShadows=x,D.numSpotMaps=b,D.numLightProbes=A,n.version=S2++)}function l(c,u){let f=0,h=0,d=0,p=0,_=0,m=0,g=u.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let y=c[v];if(y.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),f++}else if(y.isDirectionalLight){let w=n.directional[h];w.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),h++}else if(y.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function V_(s){let e=new w2(s),t=[],n=[],i=[];function r(f){u.camera=f,t.length=0,n.length=0,i.length=0}function o(f){f.isLightProbeGrid?i.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),i.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function T2(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new V_(s),e.set(i,[a])):r>=o.length?(a=new V_(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var E2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A2=`uniform sampler2D shadow_pass;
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
}`,R2=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],C2=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],W_=new st,dc=new U,Cp=new U;function P2(s,e,t){let n=new Fr,i=new Ge,r=new Ge,o=new vt,a=new Ju,l=new Qu,c={},u=t.maxTextureSize,f={[As]:Tn,[Tn]:As,[Cn]:Cn},h=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:E2,fragmentShader:A2}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new gn;p.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ut(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tc;let g=this.type;this.render=function(M,x,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Hg&&(Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=tc);let R=s.getRenderTarget(),A=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),L=s.state;L.setBlending(hr),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let O=g!==this.type;O&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(F=>F.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,F=M.length;P<F;P++){let z=M[P],H=z.shadow;if(H===void 0){Qe("WebGLShadowMap:",z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let j=H.getFrameExtents();i.multiply(j),r.copy(H.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/j.x),i.x=r.x*j.x,H.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/j.y),i.y=r.y*j.y,H.mapSize.y=r.y));let G=s.state.buffers.depth.getReversed();if(H.camera._reversedDepth=G,H.map===null||O===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Ua){if(z.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Yn(i.x,i.y,{format:Hr,type:bi,minFilter:rn,magFilter:rn,generateMipmaps:!1}),H.map.texture.name=z.name+".shadowMap",H.map.depthTexture=new Ts(i.x,i.y,qi),H.map.depthTexture.name=z.name+".shadowMapDepth",H.map.depthTexture.format=rr,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=wn,H.map.depthTexture.magFilter=wn}else z.isPointLight?(H.map=new pc(i.x),H.map.depthTexture=new Xl(i.x,Cs)):(H.map=new Yn(i.x,i.y),H.map.depthTexture=new Ts(i.x,i.y,Cs)),H.map.depthTexture.name=z.name+".shadowMap",H.map.depthTexture.format=rr,this.type===tc?(H.map.depthTexture.compareFunction=G?hp:up,H.map.depthTexture.minFilter=rn,H.map.depthTexture.magFilter=rn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=wn,H.map.depthTexture.magFilter=wn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==i.x||H.map.height!==i.y)&&H.map.setSize(i.x,i.y);let I=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();z.isPointLight!==!0&&H.updateMatrices(z,b);let Q=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let _e=0;_e<I;_e++){let Be=H.getCamera(_e);if(z.isPointLight){let $=H.camera,he=H.matrix,Se=z.distance||$.far;Se!==$.far&&($.far=Se,$.updateProjectionMatrix()),dc.setFromMatrixPosition(z.matrixWorld),$.position.copy(dc),Cp.copy($.position),Cp.add(R2[_e]),$.up.copy(C2[_e]),$.lookAt(Cp),$.updateMatrixWorld(),he.makeTranslation(-dc.x,-dc.y,-dc.z),W_.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),H._frustum.setFromProjectionMatrix(W_,$.coordinateSystem,$.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)s.setRenderTarget(H.map,_e),s.clear();else{_e===0&&(s.setRenderTarget(H.map),s.clear());let $=H.getViewport(_e);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),L.viewport(o)}n=H.getFrustum(_e),y(x,b,Be,z,Q,this.type)}H.isPointLightShadow!==!0&&this.type===Ua&&v(H,b),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(R,A,D)};function v(M,x){let b=e.update(_);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Yn(i.x,i.y,{format:Hr,type:bi}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(x,null,b,h,_,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(x,null,b,d,_,null)}function S(M,x,b,R){let A=null,D=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)A=D;else if(A=b.isPointLight===!0?l:a,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let L=A.uuid,O=x.uuid,P=c[L];P===void 0&&(P={},c[L]=P);let F=P[O];F===void 0&&(F=A.clone(),P[O]=F,x.addEventListener("dispose",w)),A=F}if(A.visible=x.visible,A.wireframe=x.wireframe,R===Ua?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:f[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let L=s.properties.get(A);L.light=b}return A}function y(M,x,b,R,A,D){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&D===Ua)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let P=e.update(M),F=M.material;if(Array.isArray(F)){let z=P.groups;for(let H=0,j=z.length;H<j;H++){let G=z[H],I=F[G.materialIndex];if(I&&I.visible){let Q=S(M,I,R,D);M.onBeforeShadow(s,M,x,b,P,Q,G),s.renderBufferDirect(b,null,P,Q,M,G),M.onAfterShadow(s,M,x,b,P,Q,G)}}}else if(F.visible){let z=S(M,F,R,D);M.onBeforeShadow(s,M,x,b,P,z,null),s.renderBufferDirect(b,null,P,z,M,null),M.onAfterShadow(s,M,x,b,P,z,null)}}let O=M.children;for(let P=0,F=O.length;P<F;P++)y(O[P],x,b,R,A,D)}function w(M){M.target.removeEventListener("dispose",w);for(let b in c){let R=c[b],A=M.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function I2(s,e){function t(){let N=!1,ee=new vt,J=null,be=new vt(0,0,0,0);return{setMask:function(de){J!==de&&!N&&(s.colorMask(de,de,de,de),J=de)},setLocked:function(de){N=de},setClear:function(de,pe,ce,Me,re){re===!0&&(de*=Me,pe*=Me,ce*=Me),ee.set(de,pe,ce,Me),be.equals(ee)===!1&&(s.clearColor(de,pe,ce,Me),be.copy(ee))},reset:function(){N=!1,J=null,be.set(-1,0,0,0)}}}function n(){let N=!1,ee=!1,J=null,be=null,de=null;return{setReversed:function(pe){if(ee!==pe){let ce=e.get("EXT_clip_control");pe?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT),ee=pe;let Me=de;de=null,this.setClear(Me)}},getReversed:function(){return ee},setTest:function(pe){pe?me(s.DEPTH_TEST):ke(s.DEPTH_TEST)},setMask:function(pe){J!==pe&&!N&&(s.depthMask(pe),J=pe)},setFunc:function(pe){if(ee&&(pe=v_[pe]),be!==pe){switch(pe){case Uu:s.depthFunc(s.NEVER);break;case Bu:s.depthFunc(s.ALWAYS);break;case ku:s.depthFunc(s.LESS);break;case ya:s.depthFunc(s.LEQUAL);break;case zu:s.depthFunc(s.EQUAL);break;case Hu:s.depthFunc(s.GEQUAL);break;case Gu:s.depthFunc(s.GREATER);break;case Vu:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}be=pe}},setLocked:function(pe){N=pe},setClear:function(pe){de!==pe&&(de=pe,ee&&(pe=1-pe),s.clearDepth(pe))},reset:function(){N=!1,J=null,be=null,de=null,ee=!1}}}function i(){let N=!1,ee=null,J=null,be=null,de=null,pe=null,ce=null,Me=null,re=null;return{setTest:function(ne){N||(ne?me(s.STENCIL_TEST):ke(s.STENCIL_TEST))},setMask:function(ne){ee!==ne&&!N&&(s.stencilMask(ne),ee=ne)},setFunc:function(ne,Te,ie){(J!==ne||be!==Te||de!==ie)&&(s.stencilFunc(ne,Te,ie),J=ne,be=Te,de=ie)},setOp:function(ne,Te,ie){(pe!==ne||ce!==Te||Me!==ie)&&(s.stencilOp(ne,Te,ie),pe=ne,ce=Te,Me=ie)},setLocked:function(ne){N=ne},setClear:function(ne){re!==ne&&(s.clearStencil(ne),re=ne)},reset:function(){N=!1,ee=null,J=null,be=null,de=null,pe=null,ce=null,Me=null,re=null}}}let r=new t,o=new n,a=new i,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],_=null,m=!1,g=null,v=null,S=null,y=null,w=null,M=null,x=null,b=new Ee(0,0,0),R=0,A=!1,D=null,L=null,O=null,P=null,F=null,z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,j=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(G)[1]),H=j>=1):G.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),H=j>=2);let I=null,Q={},_e=s.getParameter(s.SCISSOR_BOX),Be=s.getParameter(s.VIEWPORT),$=new vt().fromArray(_e),he=new vt().fromArray(Be);function Se(N,ee,J,be){let de=new Uint8Array(4),pe=s.createTexture();s.bindTexture(N,pe),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ce=0;ce<J;ce++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(ee,0,s.RGBA,1,1,be,0,s.RGBA,s.UNSIGNED_BYTE,de):s.texImage2D(ee+ce,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,de);return pe}let Ae={};Ae[s.TEXTURE_2D]=Se(s.TEXTURE_2D,s.TEXTURE_2D,1),Ae[s.TEXTURE_CUBE_MAP]=Se(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[s.TEXTURE_2D_ARRAY]=Se(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ae[s.TEXTURE_3D]=Se(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),me(s.DEPTH_TEST),o.setFunc(ya),Z(!1),q(Xf),me(s.CULL_FACE),yt(hr);function me(N){u[N]!==!0&&(s.enable(N),u[N]=!0)}function ke(N){u[N]!==!1&&(s.disable(N),u[N]=!1)}function Dt(N,ee){return h[N]!==ee?(s.bindFramebuffer(N,ee),h[N]=ee,N===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=ee),N===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=ee),!0):!1}function Le(N,ee){let J=p,be=!1;if(N){J=d.get(ee),J===void 0&&(J=[],d.set(ee,J));let de=N.textures;if(J.length!==de.length||J[0]!==s.COLOR_ATTACHMENT0){for(let pe=0,ce=de.length;pe<ce;pe++)J[pe]=s.COLOR_ATTACHMENT0+pe;J.length=de.length,be=!0}}else J[0]!==s.BACK&&(J[0]=s.BACK,be=!0);be&&s.drawBuffers(J)}function et(N){return _!==N?(s.useProgram(N),_=N,!0):!1}let Fe={[dr]:s.FUNC_ADD,[Gg]:s.FUNC_SUBTRACT,[Vg]:s.FUNC_REVERSE_SUBTRACT};Fe[Wg]=s.MIN,Fe[Xg]=s.MAX;let We={[qg]:s.ZERO,[Ba]:s.ONE,[Yg]:s.SRC_COLOR,[$f]:s.SRC_ALPHA,[Qg]:s.SRC_ALPHA_SATURATE,[jg]:s.DST_COLOR,[Kg]:s.DST_ALPHA,[$g]:s.ONE_MINUS_SRC_COLOR,[ic]:s.ONE_MINUS_SRC_ALPHA,[Jg]:s.ONE_MINUS_DST_COLOR,[Zg]:s.ONE_MINUS_DST_ALPHA,[e_]:s.CONSTANT_COLOR,[t_]:s.ONE_MINUS_CONSTANT_COLOR,[n_]:s.CONSTANT_ALPHA,[i_]:s.ONE_MINUS_CONSTANT_ALPHA};function yt(N,ee,J,be,de,pe,ce,Me,re,ne){if(N===hr){m===!0&&(ke(s.BLEND),m=!1);return}if(m===!1&&(me(s.BLEND),m=!0),N!==nc){if(N!==g||ne!==A){if((v!==dr||w!==dr)&&(s.blendEquation(s.FUNC_ADD),v=dr,w=dr),ne)switch(N){case zr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Rs:s.blendFunc(s.ONE,s.ONE);break;case qf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Yf:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:rt("WebGLState: Invalid blending: ",N);break}else switch(N){case zr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Rs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case qf:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yf:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",N);break}S=null,y=null,M=null,x=null,b.set(0,0,0),R=0,g=N,A=ne}return}de=de||ee,pe=pe||J,ce=ce||be,(ee!==v||de!==w)&&(s.blendEquationSeparate(Fe[ee],Fe[de]),v=ee,w=de),(J!==S||be!==y||pe!==M||ce!==x)&&(s.blendFuncSeparate(We[J],We[be],We[pe],We[ce]),S=J,y=be,M=pe,x=ce),(Me.equals(b)===!1||re!==R)&&(s.blendColor(Me.r,Me.g,Me.b,re),b.copy(Me),R=re),g=N,A=!1}function pt(N,ee){N.side===Cn?ke(s.CULL_FACE):me(s.CULL_FACE);let J=N.side===Tn;ee&&(J=!J),Z(J),N.blending===zr&&N.transparent===!1?yt(hr):yt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let be=N.stencilWrite;a.setTest(be),be&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),nt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?me(s.SAMPLE_ALPHA_TO_COVERAGE):ke(s.SAMPLE_ALPHA_TO_COVERAGE)}function Z(N){D!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),D=N)}function q(N){N!==kg?(me(s.CULL_FACE),N!==L&&(N===Xf?s.cullFace(s.BACK):N===zg?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ke(s.CULL_FACE),L=N}function fe(N){N!==O&&(H&&s.lineWidth(N),O=N)}function nt(N,ee,J){N?(me(s.POLYGON_OFFSET_FILL),(P!==ee||F!==J)&&(P=ee,F=J,o.getReversed()&&(ee=-ee,J=-J),s.polygonOffset(ee,J))):ke(s.POLYGON_OFFSET_FILL)}function tt(N){N?me(s.SCISSOR_TEST):ke(s.SCISSOR_TEST)}function bt(N){N===void 0&&(N=s.TEXTURE0+z-1),I!==N&&(s.activeTexture(N),I=N)}function wt(N,ee,J){J===void 0&&(I===null?J=s.TEXTURE0+z-1:J=I);let be=Q[J];be===void 0&&(be={type:void 0,texture:void 0},Q[J]=be),(be.type!==N||be.texture!==ee)&&(I!==J&&(s.activeTexture(J),I=J),s.bindTexture(N,ee||Ae[N]),be.type=N,be.texture=ee)}function B(){let N=Q[I];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function xt(){try{s.compressedTexImage2D(...arguments)}catch(N){rt("WebGLState:",N)}}function mt(){try{s.compressedTexImage3D(...arguments)}catch(N){rt("WebGLState:",N)}}function ze(){try{s.texSubImage2D(...arguments)}catch(N){rt("WebGLState:",N)}}function ae(){try{s.texSubImage3D(...arguments)}catch(N){rt("WebGLState:",N)}}function Tt(){try{s.compressedTexSubImage2D(...arguments)}catch(N){rt("WebGLState:",N)}}function Xe(){try{s.compressedTexSubImage3D(...arguments)}catch(N){rt("WebGLState:",N)}}function it(){try{s.texStorage2D(...arguments)}catch(N){rt("WebGLState:",N)}}function C(){try{s.texStorage3D(...arguments)}catch(N){rt("WebGLState:",N)}}function E(){try{s.texImage2D(...arguments)}catch(N){rt("WebGLState:",N)}}function W(){try{s.texImage3D(...arguments)}catch(N){rt("WebGLState:",N)}}function le(N){return f[N]!==void 0?f[N]:s.getParameter(N)}function se(N,ee){f[N]!==ee&&(s.pixelStorei(N,ee),f[N]=ee)}function xe(N){$.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),$.copy(N))}function ve(N){he.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),he.copy(N))}function X(N,ee){let J=c.get(ee);J===void 0&&(J=new WeakMap,c.set(ee,J));let be=J.get(N);be===void 0&&(be=s.getUniformBlockIndex(ee,N.name),s.uniformBlockBinding(ee,be,be),J.set(N,be))}function te(N,ee,J){let de=c.get(ee).get(N);l[de]!==J&&(s.bindBufferBase(s.UNIFORM_BUFFER,de,J),l[de]=J)}function ge(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},f={},I=null,Q={},h={},l={},d=new WeakMap,p=[],_=null,m=!1,g=null,v=null,S=null,y=null,w=null,M=null,x=null,b=new Ee(0,0,0),R=0,A=!1,D=null,L=null,O=null,P=null,F=null,$.set(0,0,s.canvas.width,s.canvas.height),he.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:me,disable:ke,bindFramebuffer:Dt,drawBuffers:Le,useProgram:et,setBlending:yt,setMaterial:pt,setFlipSided:Z,setCullFace:q,setLineWidth:fe,setPolygonOffset:nt,setScissorTest:tt,activeTexture:bt,bindTexture:wt,unbindTexture:B,compressedTexImage2D:xt,compressedTexImage3D:mt,texImage2D:E,texImage3D:W,pixelStorei:se,getParameter:le,updateUBOMapping:X,uniformBlockBinding:te,texStorage2D:it,texStorage3D:C,texSubImage2D:ze,texSubImage3D:ae,compressedTexSubImage2D:Tt,compressedTexSubImage3D:Xe,scissor:xe,viewport:ve,reset:ge}}function L2(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ge,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,_=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,E){return m?new OffscreenCanvas(C,E):Ma("canvas")}function v(C,E,W){let le=1,se=it(C);if((se.width>W||se.height>W)&&(le=W/Math.max(se.width,se.height)),le<1)if(typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&C instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&C instanceof ImageBitmap||typeof VideoFrame!="undefined"&&C instanceof VideoFrame){let xe=Math.floor(le*se.width),ve=Math.floor(le*se.height);h===void 0&&(h=g(xe,ve));let X=E?g(xe,ve):h;return X.width=xe,X.height=ve,X.getContext("2d").drawImage(C,0,0,xe,ve),Qe("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+xe+"x"+ve+")."),X}else return"data"in C&&Qe("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),C;return C}function S(C){return C.generateMipmaps}function y(C){s.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(C,E,W,le,se,xe=!1){if(C!==null){if(s[C]!==void 0)return s[C];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ve;le&&(ve=e.get("EXT_texture_norm16"),ve||Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=E;if(E===s.RED&&(W===s.FLOAT&&(X=s.R32F),W===s.HALF_FLOAT&&(X=s.R16F),W===s.UNSIGNED_BYTE&&(X=s.R8),W===s.UNSIGNED_SHORT&&ve&&(X=ve.R16_EXT),W===s.SHORT&&ve&&(X=ve.R16_SNORM_EXT)),E===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(X=s.R8UI),W===s.UNSIGNED_SHORT&&(X=s.R16UI),W===s.UNSIGNED_INT&&(X=s.R32UI),W===s.BYTE&&(X=s.R8I),W===s.SHORT&&(X=s.R16I),W===s.INT&&(X=s.R32I)),E===s.RG&&(W===s.FLOAT&&(X=s.RG32F),W===s.HALF_FLOAT&&(X=s.RG16F),W===s.UNSIGNED_BYTE&&(X=s.RG8),W===s.UNSIGNED_SHORT&&ve&&(X=ve.RG16_EXT),W===s.SHORT&&ve&&(X=ve.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(X=s.RG8UI),W===s.UNSIGNED_SHORT&&(X=s.RG16UI),W===s.UNSIGNED_INT&&(X=s.RG32UI),W===s.BYTE&&(X=s.RG8I),W===s.SHORT&&(X=s.RG16I),W===s.INT&&(X=s.RG32I)),E===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(X=s.RGB8UI),W===s.UNSIGNED_SHORT&&(X=s.RGB16UI),W===s.UNSIGNED_INT&&(X=s.RGB32UI),W===s.BYTE&&(X=s.RGB8I),W===s.SHORT&&(X=s.RGB16I),W===s.INT&&(X=s.RGB32I)),E===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(X=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(X=s.RGBA16UI),W===s.UNSIGNED_INT&&(X=s.RGBA32UI),W===s.BYTE&&(X=s.RGBA8I),W===s.SHORT&&(X=s.RGBA16I),W===s.INT&&(X=s.RGBA32I)),E===s.RGB&&(W===s.UNSIGNED_SHORT&&ve&&(X=ve.RGB16_EXT),W===s.SHORT&&ve&&(X=ve.RGB16_SNORM_EXT),W===s.UNSIGNED_INT_5_9_9_9_REV&&(X=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(X=s.R11F_G11F_B10F)),E===s.RGBA){let te=xe?Dl:Et.getTransfer(se);W===s.FLOAT&&(X=s.RGBA32F),W===s.HALF_FLOAT&&(X=s.RGBA16F),W===s.UNSIGNED_BYTE&&(X=te===Ht?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT&&ve&&(X=ve.RGBA16_EXT),W===s.SHORT&&ve&&(X=ve.RGBA16_SNORM_EXT),W===s.UNSIGNED_SHORT_4_4_4_4&&(X=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(X=s.RGB5_A1)}return(X===s.R16F||X===s.R32F||X===s.RG16F||X===s.RG32F||X===s.RGBA16F||X===s.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function x(C,E){let W;return C?E===null||E===Cs||E===Co?W=s.DEPTH24_STENCIL8:E===qi?W=s.DEPTH32F_STENCIL8:E===Ha&&(W=s.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Cs||E===Co?W=s.DEPTH_COMPONENT24:E===qi?W=s.DEPTH_COMPONENT32F:E===Ha&&(W=s.DEPTH_COMPONENT16),W}function b(C,E){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==wn&&C.minFilter!==rn?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function R(C){let E=new WeakRef(C);n.get(C).__ref=E,p.add(E),_.register(C,E,E)}function A(C){let E=n.get(C).__ref;E!==void 0&&(p.delete(E),_.unregister(E))}function D(C){O(C.target)}function L(C){P(C.target)}function O(C){C.removeEventListener("dispose",D),A(C),z(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&f.delete(C)}function P(C){C.removeEventListener("dispose",L),A(C),j(C)}function F(){for(let C of p){let E=C.deref();E!==void 0&&(E.isRenderTarget===!0?P(E):O(E))}p.clear(),f.clear()}function z(C){let E=n.get(C);if(E.__webglInit===void 0)return;let W=C.source,le=d.get(W);if(le){let se=le[E.__cacheKey];se.usedTimes--,se.usedTimes===0&&H(C),Object.keys(le).length===0&&d.delete(W)}n.remove(C)}function H(C){let E=n.get(C);s.deleteTexture(E.__webglTexture);let W=C.source,le=d.get(W);delete le[E.__cacheKey],o.memory.textures--}function j(C){let E=n.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();let W=C.depthTexture;if(W&&W.renderTarget===C&&O(W),C.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(E.__webglFramebuffer[se]))for(let xe=0;xe<E.__webglFramebuffer[se].length;xe++)s.deleteFramebuffer(E.__webglFramebuffer[se][xe]);else s.deleteFramebuffer(E.__webglFramebuffer[se]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[se])}else{if(Array.isArray(E.__webglFramebuffer))for(let se=0;se<E.__webglFramebuffer.length;se++)s.deleteFramebuffer(E.__webglFramebuffer[se]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let se=0;se<E.__webglColorRenderbuffer.length;se++)E.__webglColorRenderbuffer[se]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[se]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let le=C.textures;for(let se=0,xe=le.length;se<xe;se++){let ve=n.get(le[se]);ve.__webglTexture&&(s.deleteTexture(ve.__webglTexture),o.memory.textures--),n.remove(le[se])}n.remove(C)}let G=0;function I(){G=0}function Q(){return G}function _e(C){G=C}function Be(){let C=G;return C>=i.maxTextures&&Qe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),G+=1,C}function $(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function he(C,E){let W=n.get(C);if(C.isVideoTexture&&Tt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){let le=C.image;if(le===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{pt(W,C,E);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+E)}function Se(C,E){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){pt(W,C,E);return}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+E)}function Ae(C,E){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){pt(W,C,E);return}t.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+E)}function me(C,E){let W=n.get(C);if(C.version>0&&W.__version!==C.version){Z(W,C,E);return}t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+E)}let ke={[Ns]:s.REPEAT,[Di]:s.CLAMP_TO_EDGE,[ba]:s.MIRRORED_REPEAT},Dt={[wn]:s.NEAREST,[uh]:s.NEAREST_MIPMAP_NEAREST,[Ro]:s.NEAREST_MIPMAP_LINEAR,[rn]:s.LINEAR,[za]:s.LINEAR_MIPMAP_NEAREST,[Fi]:s.LINEAR_MIPMAP_LINEAR},Le={[h_]:s.NEVER,[dp]:s.ALWAYS,[d_]:s.LESS,[up]:s.LEQUAL,[f_]:s.EQUAL,[hp]:s.GEQUAL,[p_]:s.GREATER,[m_]:s.NOTEQUAL};function et(C,E){if(E.type===qi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===rn||E.magFilter===za||E.magFilter===Ro||E.magFilter===Fi||E.minFilter===rn||E.minFilter===za||E.minFilter===Ro||E.minFilter===Fi)&&Qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,ke[E.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,ke[E.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,ke[E.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,Dt[E.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,Dt[E.minFilter]),E.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,Le[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===wn||E.minFilter!==Ro&&E.minFilter!==Fi||E.type===qi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");s.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Fe(C,E){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",D),R(E));let le=E.source,se=d.get(le);se===void 0&&(se={},d.set(le,se));let xe=$(E);if(xe!==C.__cacheKey){se[xe]===void 0&&(se[xe]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,W=!0),se[xe].usedTimes++;let ve=se[C.__cacheKey];ve!==void 0&&(se[C.__cacheKey].usedTimes--,ve.usedTimes===0&&H(E)),C.__cacheKey=xe,C.__webglTexture=se[xe].texture}return W}function We(C,E,W){return Math.floor(Math.floor(C/W)/E)}function yt(C,E,W,le){let xe=C.updateRanges;if(xe.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,W,le,E.data);else{xe.sort((N,ee)=>N.start-ee.start);let ve=0;for(let N=1;N<xe.length;N++){let ee=xe[ve],J=xe[N],be=ee.start+ee.count,de=We(J.start,E.width,4),pe=We(ee.start,E.width,4);J.start<=be+1&&de===pe&&We(J.start+J.count-1,E.width,4)===de?ee.count=Math.max(ee.count,J.start+J.count-ee.start):(++ve,xe[ve]=J)}xe.length=ve+1;let X=t.getParameter(s.UNPACK_ROW_LENGTH),te=t.getParameter(s.UNPACK_SKIP_PIXELS),ge=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let N=0,ee=xe.length;N<ee;N++){let J=xe[N],be=Math.floor(J.start/4),de=Math.ceil(J.count/4),pe=be%E.width,ce=Math.floor(be/E.width),Me=de,re=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(s.UNPACK_SKIP_ROWS,ce),t.texSubImage2D(s.TEXTURE_2D,0,pe,ce,Me,re,W,le,E.data)}C.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,X),t.pixelStorei(s.UNPACK_SKIP_PIXELS,te),t.pixelStorei(s.UNPACK_SKIP_ROWS,ge)}}function pt(C,E,W){let le=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(le=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(le=s.TEXTURE_3D);let se=Fe(C,E),xe=E.source;t.bindTexture(le,C.__webglTexture,s.TEXTURE0+W);let ve=n.get(xe);if(xe.version!==ve.__version||se===!0){if(t.activeTexture(s.TEXTURE0+W),(typeof ImageBitmap!="undefined"&&E.image instanceof ImageBitmap)===!1){let re=Et.getPrimaries(Et.workingColorSpace),ne=E.colorSpace===pr?null:Et.getPrimaries(E.colorSpace),Te=E.colorSpace===pr||re===ne?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te)}t.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let te=v(E.image,!1,i.maxTextureSize);te=Xe(E,te);let ge=r.convert(E.format,E.colorSpace),N=r.convert(E.type),ee=M(E.internalFormat,ge,N,E.normalized,E.colorSpace,E.isVideoTexture);et(le,E);let J,be=E.mipmaps,de=E.isVideoTexture!==!0,pe=ve.__version===void 0||se===!0,ce=xe.dataReady,Me=b(E,te);if(E.isDepthTexture)ee=x(E.format===fr,E.type),pe&&(de?t.texStorage2D(s.TEXTURE_2D,1,ee,te.width,te.height):t.texImage2D(s.TEXTURE_2D,0,ee,te.width,te.height,0,ge,N,null));else if(E.isDataTexture)if(be.length>0){de&&pe&&t.texStorage2D(s.TEXTURE_2D,Me,ee,be[0].width,be[0].height);for(let re=0,ne=be.length;re<ne;re++)J=be[re],de?ce&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,J.width,J.height,ge,N,J.data):t.texImage2D(s.TEXTURE_2D,re,ee,J.width,J.height,0,ge,N,J.data);E.generateMipmaps=!1}else de?(pe&&t.texStorage2D(s.TEXTURE_2D,Me,ee,te.width,te.height),ce&&yt(E,te,ge,N)):t.texImage2D(s.TEXTURE_2D,0,ee,te.width,te.height,0,ge,N,te.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){de&&pe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Me,ee,be[0].width,be[0].height,te.depth);for(let re=0,ne=be.length;re<ne;re++)if(J=be[re],E.format!==os)if(ge!==null)if(de){if(ce)if(E.layerUpdates.size>0){let Te=Sp(J.width,J.height,E.format,E.type);for(let ie of E.layerUpdates){let De=J.data.subarray(ie*Te/J.data.BYTES_PER_ELEMENT,(ie+1)*Te/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,ie,J.width,J.height,1,ge,De)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,0,J.width,J.height,te.depth,ge,J.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,re,ee,J.width,J.height,te.depth,0,J.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?ce&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,0,J.width,J.height,te.depth,ge,N,J.data):t.texImage3D(s.TEXTURE_2D_ARRAY,re,ee,J.width,J.height,te.depth,0,ge,N,J.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{de&&pe&&t.texStorage2D(s.TEXTURE_2D,Me,ee,be[0].width,be[0].height);for(let re=0,ne=be.length;re<ne;re++)J=be[re],E.format!==os?ge!==null?de?ce&&t.compressedTexSubImage2D(s.TEXTURE_2D,re,0,0,J.width,J.height,ge,J.data):t.compressedTexImage2D(s.TEXTURE_2D,re,ee,J.width,J.height,0,J.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?ce&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,J.width,J.height,ge,N,J.data):t.texImage2D(s.TEXTURE_2D,re,ee,J.width,J.height,0,ge,N,J.data)}else if(E.isDataArrayTexture)if(de){if(pe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Me,ee,te.width,te.height,te.depth),ce)if(E.layerUpdates.size>0){let re=Sp(te.width,te.height,E.format,E.type);for(let ne of E.layerUpdates){let Te=te.data.subarray(ne*re/te.data.BYTES_PER_ELEMENT,(ne+1)*re/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ne,te.width,te.height,1,ge,N,Te)}E.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ge,N,te.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ee,te.width,te.height,te.depth,0,ge,N,te.data);else if(E.isData3DTexture)de?(pe&&t.texStorage3D(s.TEXTURE_3D,Me,ee,te.width,te.height,te.depth),ce&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ge,N,te.data)):t.texImage3D(s.TEXTURE_3D,0,ee,te.width,te.height,te.depth,0,ge,N,te.data);else if(E.isFramebufferTexture){if(pe)if(de)t.texStorage2D(s.TEXTURE_2D,Me,ee,te.width,te.height);else{let re=te.width,ne=te.height;for(let Te=0;Te<Me;Te++)t.texImage2D(s.TEXTURE_2D,Te,ee,re,ne,0,ge,N,null),re>>=1,ne>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in s){let re=s.canvas;if(re.hasAttribute("layoutsubtree")||re.setAttribute("layoutsubtree","true"),te.parentNode!==re){re.appendChild(te),f.add(E),re.onpaint=ne=>{let Te=ne.changedElements;for(let ie of f)Te.includes(ie.image)&&(ie.needsUpdate=!0)},re.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,te);else{let Te=s.RGBA,ie=s.RGBA,De=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Te,ie,De,te)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(be.length>0){if(de&&pe){let re=it(be[0]);t.texStorage2D(s.TEXTURE_2D,Me,ee,re.width,re.height)}for(let re=0,ne=be.length;re<ne;re++)J=be[re],de?ce&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,ge,N,J):t.texImage2D(s.TEXTURE_2D,re,ee,ge,N,J);E.generateMipmaps=!1}else if(de){if(pe){let re=it(te);t.texStorage2D(s.TEXTURE_2D,Me,ee,re.width,re.height)}ce&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ge,N,te)}else t.texImage2D(s.TEXTURE_2D,0,ee,ge,N,te);S(E)&&E.mipmapsAutoUpdate===!0&&y(le),ve.__version=xe.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Z(C,E,W){if(E.image.length!==6)return;let le=Fe(C,E),se=E.source;t.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+W);let xe=n.get(se);if(se.version!==xe.__version||le===!0){t.activeTexture(s.TEXTURE0+W);let ve=Et.getPrimaries(Et.workingColorSpace),X=E.colorSpace===pr?null:Et.getPrimaries(E.colorSpace),te=E.colorSpace===pr||ve===X?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ge=E.isCompressedTexture||E.image[0].isCompressedTexture,N=E.image[0]&&E.image[0].isDataTexture,ee=[];for(let ie=0;ie<6;ie++)!ge&&!N?ee[ie]=v(E.image[ie],!0,i.maxCubemapSize):ee[ie]=N?E.image[ie].image:E.image[ie],ee[ie]=Xe(E,ee[ie]);let J=ee[0],be=r.convert(E.format,E.colorSpace),de=r.convert(E.type),pe=M(E.internalFormat,be,de,E.normalized,E.colorSpace),ce=E.isVideoTexture!==!0,Me=xe.__version===void 0||le===!0,re=se.dataReady,ne=b(E,J);et(s.TEXTURE_CUBE_MAP,E);let Te;if(E.isDepthTexture){if(pe=x(E.format===fr,E.type),Me)if(ce)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,pe,J.width,J.height);else for(let ie=0;ie<6;ie++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,pe,J.width,J.height,0,be,de,null)}else if(ge){ce&&Me&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ne,pe,J.width,J.height);for(let ie=0;ie<6;ie++){Te=ee[ie].mipmaps;for(let De=0;De<Te.length;De++){let gt=Te[De];E.format!==os?be!==null?ce?re&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De,0,0,gt.width,gt.height,be,gt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De,pe,gt.width,gt.height,0,gt.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De,0,0,gt.width,gt.height,be,de,gt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De,pe,gt.width,gt.height,0,be,de,gt.data)}}}else{if(Te=E.mipmaps,ce&&Me){Te.length>0&&ne++;let ie=it(ee[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ne,pe,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(N){ce?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ee[ie].width,ee[ie].height,be,de,ee[ie].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,pe,ee[ie].width,ee[ie].height,0,be,de,ee[ie].data);for(let De=0;De<Te.length;De++){let lt=Te[De].image[ie].image;ce?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De+1,0,0,lt.width,lt.height,be,de,lt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De+1,pe,lt.width,lt.height,0,be,de,lt.data)}}else{ce?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,be,de,ee[ie]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,pe,be,de,ee[ie]);for(let De=0;De<Te.length;De++){let gt=Te[De];ce?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De+1,0,0,be,de,gt.image[ie]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De+1,pe,be,de,gt.image[ie])}}}S(E)&&E.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),xe.__version=se.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function q(C,E,W,le,se,xe){let ve=r.convert(W.format,W.colorSpace),X=r.convert(W.type),te=M(W.internalFormat,ve,X,W.normalized,W.colorSpace),ge=n.get(E),N=n.get(W);if(N.__renderTarget=E,!ge.__hasExternalTextures){let ee=Math.max(1,E.width>>xe),J=Math.max(1,E.height>>xe);se===s.TEXTURE_3D||se===s.TEXTURE_2D_ARRAY?t.texImage3D(se,xe,te,ee,J,E.depth,0,ve,X,null):t.texImage2D(se,xe,te,ee,J,0,ve,X,null)}t.bindFramebuffer(s.FRAMEBUFFER,C),ae(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,le,se,N.__webglTexture,0,ze(E)):(se===s.TEXTURE_2D||se>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,le,se,N.__webglTexture,xe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function fe(C,E,W){if(s.bindRenderbuffer(s.RENDERBUFFER,C),E.depthBuffer){let le=E.depthTexture,se=le&&le.isDepthTexture?le.type:null,xe=x(E.stencilBuffer,se),ve=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ae(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ze(E),xe,E.width,E.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,ze(E),xe,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,xe,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ve,s.RENDERBUFFER,C)}else{let le=E.textures;for(let se=0;se<le.length;se++){let xe=le[se],ve=r.convert(xe.format,xe.colorSpace),X=r.convert(xe.type),te=M(xe.internalFormat,ve,X,xe.normalized,xe.colorSpace);ae(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ze(E),te,E.width,E.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,ze(E),te,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,te,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function nt(C,E,W){let le=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=n.get(E.depthTexture);se.__renderTarget=E;let xe=le?E.depthTexture.image[0]:E.depthTexture.image;(!se.__webglTexture||xe.width!==E.width||xe.height!==E.height)&&(xe.width=E.width,xe.height=E.height,E.depthTexture.needsUpdate=!0),le?me(E.depthTexture,0):he(E.depthTexture,0);let ve=se.__webglTexture,X=ze(E),te=le?s.TEXTURE_CUBE_MAP_POSITIVE_X+W:s.TEXTURE_2D,ge=E.depthTexture.format===fr?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===rr)ae(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ge,te,ve,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,ge,te,ve,0);else if(E.depthTexture.format===fr)ae(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ge,te,ve,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,ge,te,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tt(C){let E=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let le=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),le){let se=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,le.removeEventListener("dispose",se)};le.addEventListener("dispose",se),E.__depthDisposeCallback=se}E.__boundDepthTexture=le}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(W)for(let le=0;le<6;le++)nt(E.__webglFramebuffer[le],C,le);else C.texture.mipmaps.length>0?nt(E.__webglFramebuffer[0],C,0):nt(E.__webglFramebuffer,C,0);else if(W){E.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[le]),E.__webglDepthbuffer[le]===void 0)E.__webglDepthbuffer[le]=s.createRenderbuffer(),fe(E.__webglDepthbuffer[le],C,!1);else{let se=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xe=E.__webglDepthbuffer[le];s.bindRenderbuffer(s.RENDERBUFFER,xe),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,xe)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),fe(E.__webglDepthbuffer,C,!1);else{let se=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xe=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,xe),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,xe)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function bt(C,E,W){let le=n.get(C);E!==void 0&&q(le.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&tt(C)}function wt(C){let E=C.texture,W=n.get(C),le=n.get(E);C.addEventListener("dispose",L),R(C);let se=C.textures,xe=C.isWebGLCubeRenderTarget===!0,ve=se.length>1;if(ve||(le.__webglTexture===void 0&&(le.__webglTexture=s.createTexture()),le.__version=E.version,o.memory.textures++),xe){W.__webglFramebuffer=[];for(let X=0;X<6;X++)if(E.mipmaps.length>0){W.__webglFramebuffer[X]=[];for(let te=0;te<E.mipmaps.length;te++)W.__webglFramebuffer[X][te]=s.createFramebuffer()}else W.__webglFramebuffer[X]=s.createFramebuffer()}else{if(E.mipmaps.length>0){W.__webglFramebuffer=[];for(let X=0;X<E.mipmaps.length;X++)W.__webglFramebuffer[X]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(ve)for(let X=0,te=se.length;X<te;X++){let ge=n.get(se[X]);ge.__webglTexture===void 0&&(ge.__webglTexture=s.createTexture(),o.memory.textures++)}if(C.samples>0&&ae(C)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let X=0;X<se.length;X++){let te=se[X];W.__webglColorRenderbuffer[X]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[X]);let ge=r.convert(te.format,te.colorSpace),N=r.convert(te.type),ee=M(te.internalFormat,ge,N,te.normalized,te.colorSpace,C.isXRRenderTarget===!0),J=ze(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,J,ee,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+X,s.RENDERBUFFER,W.__webglColorRenderbuffer[X])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),fe(W.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(xe){t.bindTexture(s.TEXTURE_CUBE_MAP,le.__webglTexture),et(s.TEXTURE_CUBE_MAP,E);for(let X=0;X<6;X++)if(E.mipmaps.length>0)for(let te=0;te<E.mipmaps.length;te++)q(W.__webglFramebuffer[X][te],C,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+X,te);else q(W.__webglFramebuffer[X],C,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);S(E)?y(s.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let X=0,te=se.length;X<te;X++){let ge=se[X],N=n.get(ge),ee=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ee=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ee,N.__webglTexture),et(ee,ge),q(W.__webglFramebuffer,C,ge,s.COLOR_ATTACHMENT0+X,ee,0),S(ge)&&y(ee)}t.unbindTexture()}else{let X=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(X=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(X,le.__webglTexture),et(X,E),E.mipmaps.length>0)for(let te=0;te<E.mipmaps.length;te++)q(W.__webglFramebuffer[te],C,E,s.COLOR_ATTACHMENT0,X,te);else q(W.__webglFramebuffer,C,E,s.COLOR_ATTACHMENT0,X,0);S(E)?y(X):E.mipmaps.length>0&&s.texParameteri(X,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&tt(C)}function B(C){let E=C.textures;for(let W=0,le=E.length;W<le;W++){let se=E[W];if(S(se)&&se.mipmapsAutoUpdate===!0){let xe=w(C),ve=n.get(se).__webglTexture;t.bindTexture(xe,ve),y(xe),t.unbindTexture()}}}let xt=[];function mt(C){if(C.samples>0){if(ae(C)===!1){let E=C.textures,W=C.width,le=C.height,se=s.COLOR_BUFFER_BIT,xe=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=n.get(C),X=E.length>1;if(X)for(let ge=0;ge<E.length;ge++)t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let ge=0;ge<E.length;ge++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(se|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(se|=s.STENCIL_BUFFER_BIT)),X){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ve.__webglColorRenderbuffer[ge]);let N=n.get(E[ge]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,N,0)}s.blitFramebuffer(0,0,W,le,0,0,W,le,se,s.NEAREST),l===!0&&(xt.length=0,xt.push(s.COLOR_ATTACHMENT0+ge),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&xt.push(xe),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,xt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),X)for(let ge=0;ge<E.length;ge++){t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.RENDERBUFFER,ve.__webglColorRenderbuffer[ge]);let N=n.get(E[ge]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.TEXTURE_2D,N,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let E=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function ze(C){return Math.min(i.maxSamples,C.samples)}function ae(C){let E=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Tt(C){let E=o.render.frame;u.get(C)!==E&&(u.set(C,E),C.update())}function Xe(C,E){let W=C.colorSpace,le=C.format,se=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==_i&&W!==pr&&(Et.getTransfer(W)===Ht?(le!==os||se!==oi)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",W)),E}function it(C){return typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame!="undefined"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Be,this.resetTextureUnits=I,this.getTextureUnits=Q,this.setTextureUnits=_e,this.setTexture2D=he,this.setTexture2DArray=Se,this.setTexture3D=Ae,this.setTextureCube=me,this.rebindTextures=bt,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=q,this.useMultisampledRTT=ae,this.dispose=F}function D2(s,e){function t(n,i=pr){let r,o=Et.getTransfer(i);if(n===oi)return s.UNSIGNED_BYTE;if(n===dh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===fh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===rp)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===op)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===ip)return s.BYTE;if(n===sp)return s.SHORT;if(n===Ha)return s.UNSIGNED_SHORT;if(n===hh)return s.INT;if(n===Cs)return s.UNSIGNED_INT;if(n===qi)return s.FLOAT;if(n===bi)return s.HALF_FLOAT;if(n===ap)return s.ALPHA;if(n===lp)return s.RGB;if(n===os)return s.RGBA;if(n===rr)return s.DEPTH_COMPONENT;if(n===fr)return s.DEPTH_STENCIL;if(n===ph)return s.RED;if(n===mh)return s.RED_INTEGER;if(n===Hr)return s.RG;if(n===gh)return s.RG_INTEGER;if(n===_h)return s.RGBA_INTEGER;if(n===rc||n===oc||n===ac||n===lc)if(o===Ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===rc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ac)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===lc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===rc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ac)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===lc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xh||n===vh||n===yh||n===bh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sh||n===Mh||n===wh||n===Th||n===Eh||n===cc||n===Ah)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sh||n===Mh)return o===Ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wh)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Th)return r.COMPRESSED_R11_EAC;if(n===Eh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===cc)return r.COMPRESSED_RG11_EAC;if(n===Ah)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Rh||n===Ch||n===Ph||n===Ih||n===Lh||n===Dh||n===Nh||n===Oh||n===Fh||n===Uh||n===Bh||n===kh||n===zh||n===Hh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rh)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ch)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ph)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ih)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lh)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dh)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nh)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oh)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fh)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uh)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bh)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kh)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zh)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hh)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gh||n===Vh||n===Wh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Gh)return o===Ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xh||n===qh||n===uc||n===Yh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===qh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===uc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Co?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var N2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,O2=`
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

}`,Fp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ql(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new sn({vertexShader:N2,fragmentShader:O2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new on(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Up=class extends Os{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,p=null,_=typeof XRWebGLBinding!="undefined",m=new Fp,g={},v=t.getContextAttributes(),S=null,y=null,w=[],M=[],x=new Ge,b=null,R=null,A=new cn;A.viewport=new vt;let D=new cn;D.viewport=new vt;let L=[A,D],O=new oh,P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let he=w[$];return he===void 0&&(he=new Aa,w[$]=he),he.getTargetRaySpace()},this.getControllerGrip=function($){let he=w[$];return he===void 0&&(he=new Aa,w[$]=he),he.getGripSpace()},this.getHand=function($){let he=w[$];return he===void 0&&(he=new Aa,w[$]=he),he.getHandSpace()};function z($){let he=M.indexOf($.inputSource);if(he===-1)return;let Se=w[he];Se!==void 0&&(Se.update($.inputSource,$.frame,c||o),Se.dispatchEvent({type:$.type,data:$.inputSource}))}function H(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",j);for(let $=0;$<w.length;$++){let he=M[$];he!==null&&(M[$]=null,w[$].disconnect(he))}P=null,F=null,m.reset();for(let $ in g)delete g[$];if(e.setRenderTarget(S),d=null,h=null,f=null,i=null,y=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),R!==null){let $=R.camera;$.fov=R.fov,$.zoom=R.zoom,$.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(i,t)),f},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",H),i.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Ae=null,me=null;v.depth&&(me=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=v.stencil?fr:rr,Ae=v.stencil?Co:Cs);let ke={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(ke),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new Yn(h.textureWidth,h.textureHeight,{format:os,type:oi,depthTexture:new Ts(h.textureWidth,h.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Se={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,Se),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Yn(d.framebufferWidth,d.framebufferHeight,{format:os,type:oi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Be.setContext(i),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j($){for(let he=0;he<$.removed.length;he++){let Se=$.removed[he],Ae=M.indexOf(Se);Ae>=0&&(M[Ae]=null,w[Ae].disconnect(Se))}for(let he=0;he<$.added.length;he++){let Se=$.added[he],Ae=M.indexOf(Se);if(Ae===-1){for(let ke=0;ke<w.length;ke++)if(ke>=M.length){M.push(Se),Ae=ke;break}else if(M[ke]===null){M[ke]=Se,Ae=ke;break}if(Ae===-1)break}let me=w[Ae];me&&me.connect(Se)}}function G($,he){he===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(he.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let he=$.near,Se=$.far;m.texture!==null&&(m.depthNear>0&&(he=m.depthNear),m.depthFar>0&&(Se=m.depthFar)),O.near=D.near=A.near=he,O.far=D.far=A.far=Se,(P!==O.near||F!==O.far)&&(i.updateRenderState({depthNear:O.near,depthFar:O.far}),P=O.near,F=O.far),O.layers.mask=$.layers.mask|6,A.layers.mask=O.layers.mask&-5,D.layers.mask=O.layers.mask&-3;let Ae=$.parent,me=O.cameras;G(O,Ae);for(let ke=0;ke<me.length;ke++)G(me[ke],Ae);O.projectionMatrix.copy(A.projectionMatrix),O.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&$.isPerspectiveCamera&&(R={camera:$,fov:$.fov,zoom:$.zoom}),I($,O,Ae)};function I($,he,Se){Se===null?$.matrix.copy(he.matrixWorld):($.matrix.copy(Se.matrixWorld),$.matrix.invert(),$.matrix.multiply(he.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(he.projectionMatrix),$.projectionMatrixInverse.copy(he.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=_o*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function($){l=$,h!==null&&(h.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function($){return g[$]};let Q=null;function _e($,he){if(u=he.getViewerPose(c||o),p=he,u!==null){let Se=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Ae=!1;Se.length!==O.cameras.length&&(O.cameras.length=0,Ae=!0);for(let Le=0;Le<Se.length;Le++){let et=Se[Le],Fe=null;if(d!==null)Fe=d.getViewport(et);else{let yt=f.getViewSubImage(h,et);Fe=yt.viewport,Le===0&&(e.setRenderTargetTextures(y,yt.colorTexture,yt.depthStencilTexture),e.setRenderTarget(y))}let We=L[Le];We===void 0&&(We=new cn,We.layers.enable(Le),We.viewport=new vt,L[Le]=We),We.matrix.fromArray(et.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(et.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),Le===0&&(O.matrix.copy(We.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Ae===!0&&O.cameras.push(We)}let me=i.enabledFeatures;if(me&&me.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let Le=f.getDepthInformation(Se[0]);Le&&Le.isValid&&Le.texture&&m.init(Le,i.renderState)}if(me&&me.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let Le=0;Le<Se.length;Le++){let et=Se[Le].camera;if(et){let Fe=g[et];Fe||(Fe=new ql,g[et]=Fe);let We=f.getCameraImage(et);Fe.sourceTexture=We}}}}for(let Se=0;Se<w.length;Se++){let Ae=M[Se],me=w[Se];Ae!==null&&me!==void 0&&me.update(Ae,he,c||o)}Q&&Q($,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),p=null}let Be=new X_;Be.setAnimationLoop(_e),this.setAnimationLoop=function($){Q=$},this.dispose=function(){}}},F2=new st,t1=new at;t1.set(-1,0,0,0,1,0,0,0,1);function U2(s,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,vp(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,v,S,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,v,S):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Tn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Tn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),S=v.envMap,y=v.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(F2.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(t1),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=S*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Tn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function B2(s,e,t,n){let i={},r={};function o(v,S){let y=S.program;n.uniformBlockBinding(v,y,i[v.id])}function a(v,S){let y=i[v.id];y===void 0&&(p(v),y=l(v),i[v.id]=y,v.addEventListener("dispose",m));let w=S.program;n.updateUBOMapping(v,w);let M=e.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let S=s.createBuffer(),y=v.__size,w=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,y,w),s.bindBuffer(s.UNIFORM_BUFFER,null),S}function c(v){let S=i[v.id],y=v.uniforms,w=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let M=0,x=y.length;M<x;M++){let b=y[M];if(Array.isArray(b))for(let R=0,A=b.length;R<A;R++)u(b[R],M,R,w);else u(b,M,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(v,S,y,w){if(h(v,S,y,w)===!0){let M=v.__offset,x=v.value;if(Array.isArray(x)){let b=0;for(let R=0;R<x.length;R++){let A=x[R],D=_(A,!0);f(A,v.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,M,v.__data)}}function f(v,S,y){typeof v=="number"||typeof v=="boolean"?S[y]=v:v.isMatrix3?(S[y]=v.elements[0],S[y+1]=v.elements[1],S[y+2]=v.elements[2],S[y+3]=0,S[y+4]=v.elements[3],S[y+5]=v.elements[4],S[y+6]=v.elements[5],S[y+7]=0,S[y+8]=v.elements[6],S[y+9]=v.elements[7],S[y+10]=v.elements[8],S[y+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-y),y):v.toArray(S,y)}function h(v,S,y,w){let M=v.value,x=S+"_"+y;if(Array.isArray(M)){w[x]===void 0&&(w[x]=[]);let b=w[x],R=!1;for(let A=0;A<M.length;A++)d(M[A],b,A)===!0&&(R=!0);return R}return d(M,w,x)}function d(v,S,y){if(S[y]===void 0)return typeof v=="number"||typeof v=="boolean"?S[y]=v:ArrayBuffer.isView(v)?S[y]=v.slice():S[y]=v.clone(),!0;{let w=S[y];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return S[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function p(v){let S=v.uniforms,y=0,w=16;for(let x=0,b=S.length;x<b;x++){let R=Array.isArray(S[x])?S[x]:[S[x]];for(let A=0,D=R.length;A<D;A++){let L=R[A],O=Array.isArray(L.value)?L.value:[L.value],P=Array.isArray(S[x])||Array.isArray(L.value),F=y;for(let H=0,j=O.length;H<j;H++){let G=O[H],I=_(G,P),Q=y%w,_e=Q%I.boundary,Be=Q+_e;y+=_e,Be!==0&&w-Be<I.storage&&(y+=w-Be),H===0&&(F=y),y+=I.storage}let z=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new z((y-F)/Float32Array.BYTES_PER_ELEMENT),L.__offset=F}}let M=y%w;return M>0&&(y+=w-M),v.__size=y,v.__cache={},this}function _(v,S){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Qe("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let S=v.target;S.removeEventListener("dispose",m),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function g(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:o,update:a,dispose:g}}var k2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zs=null;function z2(){return zs===null&&(zs=new Or(k2,16,16,Hr,bi),zs.name="DFG_LUT",zs.minFilter=rn,zs.magFilter=rn,zs.wrapS=Di,zs.wrapT=Di,zs.generateMipmaps=!1,zs.needsUpdate=!0),zs}var Lo=class{constructor(e={}){let{canvas:t=g_(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=oi}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=d,m=new Set([_h,gh,mh]),g=new Set([oi,Cs,Ha,Co,dh,fh]),v=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},w=null,M=null,x=[],b=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,L=null,O=null,P=null,F=null;this._outputColorSpace=Xt;let z=0,H=0,j=null,G=-1,I=null,Q=new vt,_e=new vt,Be=null,$=new Ee(0),he=0,Se=t.width,Ae=t.height,me=1,ke=null,Dt=null,Le=new vt(0,0,Se,Ae),et=new vt(0,0,Se,Ae),Fe=!1,We=new Fr,yt=new Yu,pt=!1,Z=!1,q=new st,fe=new U,nt=new vt,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},bt=!1;function wt(){return j===null?me:1}let B=n;function xt(T,k){return t.getContext(T,k)}let mt,ze,ae,Tt,Xe,it,C,E,W,le,se,xe,ve,X,te,ge,N,ee,J,be,de,pe,ce;try{let T={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",ie,!1),B===null){let k="webgl2";if(B=xt(k,T),B===null)throw xt(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Me()}catch(T){throw t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),rt("WebGLRenderer: "+T.message),T}function Me(){mt=new jM(B),mt.init(),de=new D2(B,mt),ze=new zM(B,mt,e,de),ae=new I2(B,mt),ze.reversedDepthBuffer&&h&&ae.buffers.depth.setReversed(!0),O=B.createFramebuffer(),P=B.createFramebuffer(),F=B.createFramebuffer(),Tt=new ew(B),Xe=new _2,it=new L2(B,mt,ae,Xe,ze,de,Tt),C=new ZM(A),E=new nb(B),pe=new BM(B,E),W=new JM(B,E,Tt,pe),le=new nw(B,W,E,pe,Tt),ee=new tw(B,ze,it),te=new HM(Xe),se=new g2(A,C,mt,ze,pe,te),xe=new U2(A,Xe),ve=new v2,X=new T2(mt),N=new UM(A,C,ae,le,p,l),ge=new P2(A,le,ze),ce=new B2(B,Tt,ze,ae),J=new kM(B,mt,Tt),be=new QM(B,mt,Tt),Tt.programs=se.programs,A.capabilities=ze,A.extensions=mt,A.properties=Xe,A.renderLists=ve,A.shadowMap=ge,A.state=ae,A.info=Tt}_!==oi&&(R=new sw(_,t.width,t.height,a,i,r));let re=new Up(A,B);this.xr=re,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=mt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=mt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(T){T!==void 0&&(me=T,this.setSize(Se,Ae,!1))},this.getSize=function(T){return T.set(Se,Ae)},this.setSize=function(T,k,K=!0){if(re.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=T,Ae=k,t.width=Math.floor(T*me),t.height=Math.floor(k*me),K===!0&&(t.style.width=T+"px",t.style.height=k+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(Se*me,Ae*me).floor()},this.setDrawingBufferSize=function(T,k,K){Se=T,Ae=k,me=K,t.width=Math.floor(T*K),t.height=Math.floor(k*K),this.setViewport(0,0,T,k)},this.setEffects=function(T){if(_===oi){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let k=0;k<T.length;k++)if(T[k].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Q)},this.getViewport=function(T){return T.copy(Le)},this.setViewport=function(T,k,K,V){T.isVector4?Le.set(T.x,T.y,T.z,T.w):Le.set(T,k,K,V),ae.viewport(Q.copy(Le).multiplyScalar(wt()).round())},this.getScissor=function(T){return T.copy(et)},this.setScissor=function(T,k,K,V){T.isVector4?et.set(T.x,T.y,T.z,T.w):et.set(T,k,K,V),ae.scissor(_e.copy(et).multiplyScalar(wt()).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(T){ae.setScissorTest(Fe=T)},this.setOpaqueSort=function(T){ke=T},this.setTransparentSort=function(T){Dt=T},this.getClearColor=function(T){return T.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,K=!0){let V=0;if(T){let Y=!1;if(j!==null){let Re=j.texture.format;Y=m.has(Re)}if(Y){let Re=j.texture.type,Ce=g.has(Re),we=N.getClearColor(),Pe=N.getClearAlpha(),He=we.r,ot=we.g,_t=we.b;Ce?(v[0]=He,v[1]=ot,v[2]=_t,v[3]=Pe,B.clearBufferuiv(B.COLOR,0,v)):(S[0]=He,S[1]=ot,S[2]=_t,S[3]=Pe,B.clearBufferiv(B.COLOR,0,S))}else V|=B.COLOR_BUFFER_BIT}k&&(V|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(V|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&B.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),L=T},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),N.dispose(),ve.dispose(),X.dispose(),it.dispose(),Xe.dispose(),C.dispose(),le.dispose(),W.dispose(),pe.dispose(),ce.dispose(),se.dispose(),re.dispose(),re.removeEventListener("sessionstart",Wt),re.removeEventListener("sessionend",Bt),Sn.stop()};function ne(T){T.preventDefault(),Nl("WebGLRenderer: Context Lost."),D=!0}function Te(){Nl("WebGLRenderer: Context Restored."),D=!1;let T=Tt.autoReset,k=ge.enabled,K=ge.autoUpdate,V=ge.needsUpdate,Y=ge.type;Me(),Tt.autoReset=T,ge.enabled=k,ge.autoUpdate=K,ge.needsUpdate=V,ge.type=Y}function ie(T){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function De(T){let k=T.target;k.removeEventListener("dispose",De),gt(k)}function gt(T){lt(T),Xe.remove(T)}function lt(T){let k=Xe.get(T).programs;k!==void 0&&(k.forEach(function(K){se.releaseProgram(K)}),T.isShaderMaterial&&se.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,K,V,Y,Re){k===null&&(k=tt);let Ce=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,we=Pt(T,k,K,V,Y);ae.setMaterial(V,Ce);let Pe=K.index,He=1;if(V.wireframe===!0){if(Pe=W.getWireframeAttribute(K),Pe===void 0)return;He=2}let ot=K.drawRange,_t=K.attributes.position,$e=ot.start*He,Lt=(ot.start+ot.count)*He;Re!==null&&($e=Math.max($e,Re.start*He),Lt=Math.min(Lt,(Re.start+Re.count)*He)),Pe!==null?($e=Math.max($e,0),Lt=Math.min(Lt,Pe.count)):_t!=null&&($e=Math.max($e,0),Lt=Math.min(Lt,_t.count));let An=Lt-$e;if(An<0||An===1/0)return;pe.setup(Y,V,we,K,Pe);let Jt,$t=J;if(Pe!==null&&(Jt=E.get(Pe),$t=be,$t.setIndex(Jt)),Y.isMesh)V.wireframe===!0?(ae.setLineWidth(V.wireframeLinewidth*wt()),$t.setMode(B.LINES)):$t.setMode(B.TRIANGLES);else if(Y.isLine){let Jn=V.linewidth;Jn===void 0&&(Jn=1),ae.setLineWidth(Jn*wt()),Y.isLineSegments?$t.setMode(B.LINES):Y.isLineLoop?$t.setMode(B.LINE_LOOP):$t.setMode(B.LINE_STRIP)}else Y.isPoints?$t.setMode(B.POINTS):Y.isSprite&&$t.setMode(B.TRIANGLES);if(Y.isBatchedMesh)if(mt.get("WEBGL_multi_draw"))$t.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Jn=Y._multiDrawStarts,Ke=Y._multiDrawCounts,mi=Y._multiDrawCount,kt=Pe?E.get(Pe).bytesPerElement:1,ao=Xe.get(V).currentProgram.getUniforms();for(let Qn=0;Qn<mi;Qn++)ao.setValue(B,"_gl_DrawID",Qn),$t.render(Jn[Qn]/kt,Ke[Qn])}else if(Y.isInstancedMesh)$t.renderInstances($e,An,Y.count);else if(K.isInstancedBufferGeometry){let Jn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ke=Math.min(K.instanceCount,Jn);$t.renderInstances($e,An,Ke)}else $t.render($e,An)};function Qt(T,k,K,V){L!==null&&T.isNodeMaterial&&L.setObject(V,T),pt===!0&&te.setState(T,K,!1),T.transparent===!0&&T.side===Cn&&T.forceSinglePass===!1?(T.side=Tn,T.needsUpdate=!0,Oe(T,k,V),T.side=As,T.needsUpdate=!0,Oe(T,k,V),T.side=Cn):Oe(T,k,V)}this.compile=function(T,k,K=null){K===null&&(K=T),L!==null&&L.renderStart(T,k,K),M=X.get(K),M.init(k),b.push(M),K.traverseVisible(function(Y){Y.isLight&&Y.layers.test(k.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),T!==K&&T.traverseVisible(function(Y){Y.isLight&&Y.layers.test(k.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),M.setupLights(),L!==null&&L.updateLights(M.state.lightsArray),Z=this.localClippingEnabled,pt=te.init(this.clippingPlanes,Z),pt===!0&&te.setGlobalState(this.clippingPlanes,k),L!==null&&ge.render(M.state.shadowsArray,K,k);let V=new Set;return T.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Re=Y.material;if(Re)if(Array.isArray(Re))for(let Ce=0;Ce<Re.length;Ce++){let we=Re[Ce];Qt(we,K,k,Y),V.add(we)}else Qt(Re,K,k,Y),V.add(Re)}),M=b.pop(),L!==null&&L.renderEnd(),V},this.compileAsync=function(T,k,K=null){let V=this.compile(T,k,K);return new Promise(Y=>{function Re(){if(V.forEach(function(Ce){let Pe=Xe.get(Ce).currentProgram;(Pe===void 0||Pe.isReady())&&V.delete(Ce)}),V.size===0){Y(T);return}setTimeout(Re,10)}mt.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let bn=null;function en(T){bn&&bn(T)}function Wt(){Sn.stop()}function Bt(){Sn.start()}let Sn=new X_;Sn.setAnimationLoop(en),typeof self!="undefined"&&Sn.setContext(self),this.setAnimationLoop=function(T){bn=T,re.setAnimationLoop(T),T===null?Sn.stop():Sn.start()},re.addEventListener("sessionstart",Wt),re.addEventListener("sessionend",Bt),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;L!==null&&L.renderStart(T,k);let K=re.enabled===!0&&re.isPresenting===!0,V=R!==null&&(j===null||K)&&R.begin(A,j);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(k),k=re.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,k,j),M=X.get(T,b.length),M.init(k),M.state.textureUnits=it.getTextureUnits(),b.push(M),q.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?yt.setFromArrayCamera(k):We.setFromProjectionMatrix(q,ns,k.reversedDepth),Z=this.localClippingEnabled,pt=te.init(this.clippingPlanes,Z),w=ve.get(T,x.length),w.init(),x.push(w),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Ce=A.xr.getDepthSensingMesh();Ce!==null&&zt(Ce,k,-1/0,A.sortObjects)}zt(T,k,0,A.sortObjects),w.finish(),L!==null&&L.updateLights(M.state.lightsArray),A.sortObjects===!0&&w.sort(ke,Dt),bt=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,bt&&N.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),pt===!0&&te.beginShadows();let Y=M.state.shadowsArray;if(ge.render(Y,T,k),pt===!0&&te.endShadows(),(V&&R.hasRenderPass())===!1){let Ce=w.opaque,we=w.transmissive;if(M.setupLights(),k.isArrayCamera){let Pe=k.cameras;if(we.length>0)for(let He=0,ot=Pe.length;He<ot;He++){let _t=Pe[He];Xn(Ce,we,T,_t)}bt&&N.render(T);for(let He=0,ot=Pe.length;He<ot;He++){let _t=Pe[He];kn(w,T,_t,_t.viewport)}}else we.length>0&&Xn(Ce,we,T,k),bt&&N.render(T),kn(w,T,k)}j!==null&&H===0&&(it.updateMultisampleRenderTarget(j),it.updateRenderTargetMipmap(j)),V&&R.end(A),T.isScene===!0&&T.onAfterRender(A,T,k),pe.resetDefaultState(),G=-1,I=null,b.pop(),b.length>0?(M=b[b.length-1],it.setTextureUnits(M.state.textureUnits),pt===!0&&te.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,L!==null&&L.renderEnd()};function zt(T,k,K,V){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)K=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){let Ce=k.isArrayCamera?yt:We;if(!T.frustumCulled||T.intersectsFrustum(Ce)){V&&nt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(q);let we=le.update(T),Pe=T.material;Pe.visible&&w.push(T,we,Pe,K,nt.z,null,k)}}else if(T.isMesh||T.isLine||T.isPoints){let Ce=k.isArrayCamera?yt:We;if(!T.frustumCulled||T.intersectsFrustum(Ce)){let we=le.update(T),Pe=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),nt.copy(T.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),nt.copy(we.boundingSphere.center)),nt.applyMatrix4(T.matrixWorld).applyMatrix4(q)),Array.isArray(Pe)){let He=we.groups;for(let ot=0,_t=He.length;ot<_t;ot++){let $e=He[ot],Lt=Pe[$e.materialIndex];Lt&&Lt.visible&&w.push(T,we,Lt,K,nt.z,$e,k)}}else Pe.visible&&w.push(T,we,Pe,K,nt.z,null,k)}}}let Re=T.children;for(let Ce=0,we=Re.length;Ce<we;Ce++)zt(Re[Ce],k,K,V)}function kn(T,k,K,V){let{opaque:Y,transmissive:Re,transparent:Ce}=T;M.setupLightsView(K),pt===!0&&te.setGlobalState(A.clippingPlanes,K),V&&ae.viewport(Q.copy(V)),Y.length>0&&oe(Y,k,K),Re.length>0&&oe(Re,k,K),Ce.length>0&&oe(Ce,k,K),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function Xn(T,k,K,V){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[V.id]===void 0){let $e=mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[V.id]=new Yn(1,1,{generateMipmaps:!0,type:$e?bi:oi,minFilter:Fi,samples:Math.max(4,ze.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Et.workingColorSpace})}let Re=M.state.transmissionRenderTarget[V.id],Ce=V.viewport||Q;Re.setSize(Ce.z*A.transmissionResolutionScale,Ce.w*A.transmissionResolutionScale);let we=A.getRenderTarget(),Pe=A.getActiveCubeFace(),He=A.getActiveMipmapLevel();A.setRenderTarget(Re),A.getClearColor($),he=A.getClearAlpha(),he<1&&A.setClearColor(16777215,.5),A.clear(),bt&&N.render(K);let ot=A.toneMapping;A.toneMapping=Bs;let _t=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),M.setupLightsView(V),pt===!0&&te.setGlobalState(A.clippingPlanes,V),oe(T,K,V),it.updateMultisampleRenderTarget(Re),it.updateRenderTargetMipmap(Re),mt.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let Lt=0,An=k.length;Lt<An;Lt++){let Jt=k[Lt],{object:$t,geometry:Jn,material:Ke,group:mi}=Jt;if(Ke.side===Cn&&$t.layers.test(V.layers)){let kt=Ke.side;Ke.side=Tn,Ke.needsUpdate=!0,ue($t,K,V,Jn,Ke,mi),Ke.side=kt,Ke.needsUpdate=!0,$e=!0}}$e===!0&&(it.updateMultisampleRenderTarget(Re),it.updateRenderTargetMipmap(Re))}A.setRenderTarget(we,Pe,He),A.setClearColor($,he),_t!==void 0&&(V.viewport=_t),A.toneMapping=ot}function oe(T,k,K){let V=k.isScene===!0?k.overrideMaterial:null;for(let Y=0,Re=T.length;Y<Re;Y++){let Ce=T[Y],{object:we,geometry:Pe,group:He}=Ce,ot=Ce.material;ot.allowOverride===!0&&V!==null&&(ot=V),we.layers.test(K.layers)&&ue(we,k,K,Pe,ot,He)}}function ue(T,k,K,V,Y,Re){L!==null&&Y.isNodeMaterial&&L.setObject(T,Y),T.onBeforeRender(A,k,K,V,Y,Re),T.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Y.onBeforeRender(A,k,K,V,T,Re),Y.transparent===!0&&Y.side===Cn&&Y.forceSinglePass===!1?(Y.side=Tn,Y.needsUpdate=!0,A.renderBufferDirect(K,k,V,Y,T,Re),Y.side=As,Y.needsUpdate=!0,A.renderBufferDirect(K,k,V,Y,T,Re),Y.side=Cn):A.renderBufferDirect(K,k,V,Y,T,Re),T.onAfterRender(A,k,K,V,Y,Re)}function Ie(T){let k=0;for(let K of T)K.texture!==null&&k++;return k}function Oe(T,k,K){k.isScene!==!0&&(k=tt);let V=Xe.get(T),Y=M.state.lights,Re=M.state.shadowsArray,Ce=Y.state.version,we=se.getParameters(T,Y.state,Re,k,K,M.state.lightProbeGridArray),Pe=se.getProgramCacheKey(we),He=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?k.environment:null,V.fog=k.fog;let ot=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=C.get(T.envMap||V.environment,ot),V.envMapRotation=V.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,He===void 0&&(T.addEventListener("dispose",De),He=new Map,V.programs=He,V.programVariants=new Map);let _t=He.get(Pe);if(_t!==void 0){if(V.currentProgram===_t&&V.lightsStateVersion===Ce)return Ze(T,we),_t}else we.uniforms=se.getUniforms(T),L!==null&&T.isNodeMaterial&&L.build(T,K,we),T.onBeforeCompile(we,A),_t=se.acquireProgram(we,Pe),He.set(Pe,_t),V.uniforms=we.uniforms;let $e=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&($e.clippingPlanes=te.uniform),Ze(T,we),V.needsLights=Je(T),V.lightsStateVersion=Ce,V.needsLights&&($e.ambientLightColor.value=Y.state.ambient,$e.lightProbe.value=Y.state.probe,$e.sunLights.value=Y.state.sun,$e.sunLightShadows.value=Y.state.sunShadow,$e.directionalLights.value=Y.state.directional,$e.directionalLightShadows.value=Y.state.directionalShadow,$e.spotLights.value=Y.state.spot,$e.spotLightShadows.value=Y.state.spotShadow,$e.rectAreaLights.value=Y.state.rectArea,$e.ltc_1.value=Y.state.rectAreaLTC1,$e.ltc_2.value=Y.state.rectAreaLTC2,$e.pointLights.value=Y.state.point,$e.pointLightShadows.value=Y.state.pointShadow,$e.hemisphereLights.value=Y.state.hemi,$e.sunShadowMatrix.value=Y.state.sunShadowMatrix,$e.sunShadowCascade.value=Y.state.sunShadowCascade,$e.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,$e.spotLightMatrix.value=Y.state.spotLightMatrix,$e.spotLightMap.value=Y.state.spotLightMap,$e.pointShadowMatrix.value=Y.state.pointShadowMatrix),V.numLightProbeGrids=Ie(M.state.lightProbeGridArray),V.currentProgram=_t,V.uniformsList=null,_t}function ct(T,k,K,V,Y){let Re=Xe.get(T),Ce=Re.currentProgram.id+","+V+","+Y,we=Re.programVariants.get(Ce);return we===void 0?(we=Oe(T,k,K),Re.programVariants.set(Ce,we)):(Re.currentProgram=we,Re.uniformsList=null,Re.outputColorSpace=V,Re.toneMapping=Y),we}function je(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=Va.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function Ze(T,k){let K=Xe.get(T);K.outputColorSpace=k.outputColorSpace,K.batching=k.batching,K.batchingColor=k.batchingColor,K.instancing=k.instancing,K.instancingColor=k.instancingColor,K.instancingMorph=k.instancingMorph,K.skinning=k.skinning,K.morphTargets=k.morphTargets,K.morphNormals=k.morphNormals,K.morphColors=k.morphColors,K.morphTargetsCount=k.morphTargetsCount,K.numClippingPlanes=k.numClippingPlanes,K.numIntersection=k.numClipIntersection,K.vertexAlphas=k.vertexAlphas,K.vertexTangents=k.vertexTangents,K.toneMapping=k.toneMapping}function Pt(T,k,K,V,Y){k.isScene!==!0&&(k=tt),it.resetTextureUnits();let Re=k.fog,Ce=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?k.environment:null,we=j===null?A.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Et.workingColorSpace,Pe=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,He=C.get(V.envMap||Ce,Pe),ot=V.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,_t=!!K.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),$e=!!K.morphAttributes.position,Lt=!!K.morphAttributes.normal,An=!!K.morphAttributes.color,Jt=Bs;V.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Jt=A.toneMapping);let $t=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Jn=$t!==void 0?$t.length:0,Ke=Xe.get(V),mi=M.state.lights;if(pt===!0&&(Z===!0||T!==I)){let ln=T===I&&V.id===G;te.setState(V,T,ln)}let kt=!1,ao=!1;V.version===Ke.__version?Ke.needsLights&&Ke.lightsStateVersion!==mi.state.version||Y.isBatchedMesh&&Ke.batching===!1||!Y.isBatchedMesh&&Ke.batching===!0||Y.isBatchedMesh&&Ke.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ke.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ke.instancing===!1||!Y.isInstancedMesh&&Ke.instancing===!0||Y.isSkinnedMesh&&Ke.skinning===!1||!Y.isSkinnedMesh&&Ke.skinning===!0||Y.isInstancedMesh&&Ke.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ke.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ke.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ke.instancingMorph===!1&&Y.morphTexture!==null||Ke.envMap!==He||V.fog===!0&&Ke.fog!==Re||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==te.numPlanes||Ke.numIntersection!==te.numIntersection)||Ke.vertexAlphas!==ot||Ke.vertexTangents!==_t||Ke.morphTargets!==$e||Ke.morphNormals!==Lt||Ke.morphColors!==An||Ke.morphTargetsCount!==Jn||Ke.numLightProbeGrids!==Ie(M.state.lightProbeGridArray)?kt=!0:(Ke.outputColorSpace!==we||Ke.toneMapping!==Jt)&&(ao=!0):(kt=!0,Ke.__version=V.version);let Qn=Ke.currentProgram;(kt===!0||ao===!0)&&(Qn=ao===!0?ct(V,k,Y,we,Jt):Oe(V,k,Y),L&&V.isNodeMaterial&&L.onUpdateProgram(V,Qn,Ke));let ou=!1,Er=!1,lo=!1,Ft=Qn.getUniforms(),qn=Ke.uniforms;if(ae.useProgram(Qn.program)&&(ou=!0,Er=!0,lo=!0),V.id!==G&&(G=V.id,Er=!0),ou||I!==T){ae.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ft.setValue(B,"projectionMatrix",T.projectionMatrix),Ft.setValue(B,"viewMatrix",T.matrixWorldInverse);let zn=Ft.map.cameraPosition;zn!==void 0&&zn.setValue(B,fe.setFromMatrixPosition(T.matrixWorld)),ze.logarithmicDepthBuffer&&Ft.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Ft.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),I!==T&&(I=T,Er=!0,lo=!0)}if(Ke.needsLights&&(mi.state.sunShadowMap.length>0&&Ft.setValue(B,"sunShadowMap",mi.state.sunShadowMap,it),mi.state.directionalShadowMap.length>0&&Ft.setValue(B,"directionalShadowMap",mi.state.directionalShadowMap,it),mi.state.spotShadowMap.length>0&&Ft.setValue(B,"spotShadowMap",mi.state.spotShadowMap,it),mi.state.pointShadowMap.length>0&&Ft.setValue(B,"pointShadowMap",mi.state.pointShadowMap,it)),Y.isSkinnedMesh){Ft.setOptional(B,Y,"bindMatrix"),Ft.setOptional(B,Y,"bindMatrixInverse");let ln=Y.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),Ft.setValue(B,"boneTexture",ln.boneTexture,it))}Y.isBatchedMesh&&(Ft.setOptional(B,Y,"batchingTexture"),Ft.setValue(B,"batchingTexture",Y._matricesTexture,it),Ft.setOptional(B,Y,"batchingIdTexture"),Ft.setValue(B,"batchingIdTexture",Y._indirectTexture,it),Ft.setOptional(B,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Ft.setValue(B,"batchingColorTexture",Y._colorsTexture,it));let ys=K.morphAttributes;if((ys.position!==void 0||ys.normal!==void 0||ys.color!==void 0)&&ee.update(Y,K,Qn),(Er||Ke.receiveShadow!==Y.receiveShadow)&&(Ke.receiveShadow=Y.receiveShadow,Ft.setValue(B,"receiveShadow",Y.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&k.environment!==null&&(qn.envMapIntensity.value=k.environmentIntensity),qn.dfgLUT!==void 0&&(qn.dfgLUT.value=z2()),Er){if(Ft.setValue(B,"toneMappingExposure",A.toneMappingExposure),Ke.needsLights&&ye(qn,lo),Re&&V.fog===!0&&xe.refreshFogUniforms(qn,Re),xe.refreshMaterialUniforms(qn,V,me,Ae,M.state.transmissionRenderTarget[T.id]),Ke.needsLights&&Ke.numLightProbeGrids>0){let ln=y,zn=0;for(let Zs of M.state.lightProbeGridArray)Zs.texture!==null&&(ln.textures[zn]=Zs.texture,ln.min[zn]=Zs.boundingBox.min,ln.max[zn]=Zs.boundingBox.max,ln.resolution[zn]=Zs.resolution,zn++);for(let Zs in ln)ln[Zs].length=zn;qn.probesSH.value=ln.textures,qn.probesMin.value=ln.min,qn.probesMax.value=ln.max,qn.probesResolution.value=ln.resolution}Va.upload(B,je(Ke),qn,it)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Va.upload(B,je(Ke),qn,it),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Ft.setValue(B,"center",Y.center),Ft.setValue(B,"modelViewMatrix",Y.modelViewMatrix),Ft.setValue(B,"normalMatrix",Y.normalMatrix),Ft.setValue(B,"modelMatrix",Y.matrixWorld),V.uniformsGroups!==void 0){let ln=V.uniformsGroups;for(let zn=0,Zs=ln.length;zn<Zs;zn++){let $m=ln[zn];ce.update($m,Qn),ce.bind($m,Qn)}}return Qn}function ye(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.sunLights.needsUpdate=k,T.sunLightShadows.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function Je(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(T,k,K){let V=Xe.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Xe.get(T.texture).__webglTexture=k,Xe.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:K,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){let K=Xe.get(T);K.__webglFramebuffer=k,K.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(T,k=0,K=0){j=T,z=k,H=K;let V=null,Y=!1,Re=!1;if(T){let we=Xe.get(T);if(we.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(B.FRAMEBUFFER,we.__webglFramebuffer),Q.copy(T.viewport),_e.copy(T.scissor),Be=T.scissorTest,ae.viewport(Q),ae.scissor(_e),ae.setScissorTest(Be),G=-1;return}else if(we.__webglFramebuffer===void 0)it.setupRenderTarget(T);else if(we.__hasExternalTextures)it.rebindTextures(T,Xe.get(T.texture).__webglTexture,Xe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ot=T.depthTexture;if(we.__boundDepthTexture!==ot){if(ot!==null&&Xe.has(ot)&&(T.width!==ot.image.width||T.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");it.setupDepthRenderbuffer(T)}}let Pe=T.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(Re=!0);let He=Xe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(He[k])?V=He[k][K]:V=He[k],Y=!0):T.samples>0&&it.useMultisampledRTT(T)===!1?V=Xe.get(T).__webglMultisampledFramebuffer:Array.isArray(He)?V=He[K]:V=He,Q.copy(T.viewport),_e.copy(T.scissor),Be=T.scissorTest}else Q.copy(Le).multiplyScalar(me).floor(),_e.copy(et).multiplyScalar(me).floor(),Be=Fe;if(K!==0&&(V=O),ae.bindFramebuffer(B.FRAMEBUFFER,V)&&ae.drawBuffers(T,V),ae.viewport(Q),ae.scissor(_e),ae.setScissorTest(Be),Y){let we=Xe.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+k,we.__webglTexture,K)}else if(Re){let we=k;for(let Pe=0;Pe<T.textures.length;Pe++){let He=Xe.get(T.textures[Pe]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Pe,He.__webglTexture,K,we)}}else if(T!==null&&K!==0){let we=Xe.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,we.__webglTexture,K)}G=-1};function Ot(T){let k=Xe.get(T);return(k.__readFormat!==T.format||k.__readType!==T.type)&&(k.__readFormat=T.format,k.__readType=T.type,k.__formatReadable=ze.textureFormatReadable(T.format),k.__typeReadable=ze.textureTypeReadable(T.type)),k}this.readRenderTargetPixels=function(T,k,K,V,Y,Re,Ce,we=0){if(!(T&&T.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Xe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ce!==void 0&&(Pe=Pe[Ce],Array.isArray(Pe)&&(Pe=Pe[0])),Pe){ae.bindFramebuffer(B.FRAMEBUFFER,Pe);try{let He=T.textures[we],ot=He.format,_t=He.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+we);let $e=Ot(He);if($e.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($e.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-V&&K>=0&&K<=T.height-Y&&B.readPixels(k,K,V,Y,de.convert(ot),de.convert(_t),Re)}finally{let He=j!==null?Xe.get(j).__webglFramebuffer:null;ae.bindFramebuffer(B.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(T,k,K,V,Y,Re,Ce,we=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Xe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ce!==void 0&&(Pe=Pe[Ce],Array.isArray(Pe)&&(Pe=Pe[0])),Pe)if(k>=0&&k<=T.width-V&&K>=0&&K<=T.height-Y){ae.bindFramebuffer(B.FRAMEBUFFER,Pe);let He=T.textures[we],ot=He.format,_t=He.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+we);let $e=Ot(He);if($e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Lt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Lt),B.bufferData(B.PIXEL_PACK_BUFFER,Re.byteLength,B.STREAM_READ),B.readPixels(k,K,V,Y,de.convert(ot),de.convert(_t),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let An=j!==null?Xe.get(j).__webglFramebuffer:null;ae.bindFramebuffer(B.FRAMEBUFFER,An);let Jt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await x_(B,Jt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Lt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Re),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Lt),B.deleteSync(Jt),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,K=0){let V=Math.pow(2,-K),Y=Math.floor(T.image.width*V),Re=Math.floor(T.image.height*V),Ce=k!==null?k.x:0,we=k!==null?k.y:0;it.setTexture2D(T,0),B.copyTexSubImage2D(B.TEXTURE_2D,K,0,0,Ce,we,Y,Re),ae.unbindTexture()},this.copyTextureToTexture=function(T,k,K=null,V=null,Y=0,Re=0){let Ce,we,Pe,He,ot,_t,$e,Lt,An,Jt=T.isCompressedTexture?T.mipmaps[Re]:T.image;if(K!==null)Ce=K.max.x-K.min.x,we=K.max.y-K.min.y,Pe=K.isBox3?K.max.z-K.min.z:1,He=K.min.x,ot=K.min.y,_t=K.isBox3?K.min.z:0;else{let Ft=Math.pow(2,-Y);Ce=Math.floor(Jt.width*Ft),we=Math.floor(Jt.height*Ft),T.isDataArrayTexture?Pe=Jt.depth:T.isData3DTexture?Pe=Math.floor(Jt.depth*Ft):Pe=1,He=0,ot=0,_t=0}V!==null?($e=V.x,Lt=V.y,An=V.z):($e=0,Lt=0,An=0);let $t=de.convert(k.format),Jn=de.convert(k.type),Ke;k.isData3DTexture?(it.setTexture3D(k,0),Ke=B.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(it.setTexture2DArray(k,0),Ke=B.TEXTURE_2D_ARRAY):(it.setTexture2D(k,0),Ke=B.TEXTURE_2D),ae.activeTexture(B.TEXTURE0),ae.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,k.flipY),ae.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),ae.pixelStorei(B.UNPACK_ALIGNMENT,k.unpackAlignment);let mi=ae.getParameter(B.UNPACK_ROW_LENGTH),kt=ae.getParameter(B.UNPACK_IMAGE_HEIGHT),ao=ae.getParameter(B.UNPACK_SKIP_PIXELS),Qn=ae.getParameter(B.UNPACK_SKIP_ROWS),ou=ae.getParameter(B.UNPACK_SKIP_IMAGES);ae.pixelStorei(B.UNPACK_ROW_LENGTH,Jt.width),ae.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Jt.height),ae.pixelStorei(B.UNPACK_SKIP_PIXELS,He),ae.pixelStorei(B.UNPACK_SKIP_ROWS,ot),ae.pixelStorei(B.UNPACK_SKIP_IMAGES,_t);let Er=T.isDataArrayTexture||T.isData3DTexture,lo=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){let Ft=Xe.get(T),qn=Xe.get(k),ys=Xe.get(Ft.__renderTarget),ln=Xe.get(qn.__renderTarget);ae.bindFramebuffer(B.READ_FRAMEBUFFER,ys.__webglFramebuffer),ae.bindFramebuffer(B.DRAW_FRAMEBUFFER,ln.__webglFramebuffer);for(let zn=0;zn<Pe;zn++)Er&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Xe.get(T).__webglTexture,Y,_t+zn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Xe.get(k).__webglTexture,Re,An+zn)),B.blitFramebuffer(He,ot,He+Ce,ot+we,$e,Lt,$e+Ce,Lt+we,B.DEPTH_BUFFER_BIT,B.NEAREST);ae.bindFramebuffer(B.READ_FRAMEBUFFER,null),ae.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Y!==0||T.isRenderTargetTexture||Xe.has(T)){let Ft=Xe.get(T),qn=Xe.get(k);ae.bindFramebuffer(B.READ_FRAMEBUFFER,P),ae.bindFramebuffer(B.DRAW_FRAMEBUFFER,F);for(let ys=0;ys<Pe;ys++)Er?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ft.__webglTexture,Y,_t+ys):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ft.__webglTexture,Y),lo?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,qn.__webglTexture,Re,An+ys):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,qn.__webglTexture,Re),Y!==0?B.blitFramebuffer(He,ot,He+Ce,ot+we,$e,Lt,$e+Ce,Lt+we,B.COLOR_BUFFER_BIT,B.NEAREST):lo?B.copyTexSubImage3D(Ke,Re,$e,Lt,An+ys,He,ot,Ce,we):B.copyTexSubImage2D(Ke,Re,$e,Lt,He,ot,Ce,we);ae.bindFramebuffer(B.READ_FRAMEBUFFER,null),ae.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else lo?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(Ke,Re,$e,Lt,An,Ce,we,Pe,$t,Jn,Jt.data):k.isCompressedArrayTexture?B.compressedTexSubImage3D(Ke,Re,$e,Lt,An,Ce,we,Pe,$t,Jt.data):B.texSubImage3D(Ke,Re,$e,Lt,An,Ce,we,Pe,$t,Jn,Jt):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Re,$e,Lt,Ce,we,$t,Jn,Jt.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Re,$e,Lt,Jt.width,Jt.height,$t,Jt.data):B.texSubImage2D(B.TEXTURE_2D,Re,$e,Lt,Ce,we,$t,Jn,Jt);ae.pixelStorei(B.UNPACK_ROW_LENGTH,mi),ae.pixelStorei(B.UNPACK_IMAGE_HEIGHT,kt),ae.pixelStorei(B.UNPACK_SKIP_PIXELS,ao),ae.pixelStorei(B.UNPACK_SKIP_ROWS,Qn),ae.pixelStorei(B.UNPACK_SKIP_IMAGES,ou),Re===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&B.generateMipmap(Ke),ae.unbindTexture()},this.initRenderTarget=function(T){Xe.get(T).__webglFramebuffer===void 0&&it.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?it.setTextureCube(T,0):T.isData3DTexture?it.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?it.setTexture2DArray(T,0):it.setTexture2D(T,0),ae.unbindTexture()},this.resetState=function(){z=0,H=0,j=null,ae.reset(),pe.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ns}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}};function mr(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function u1(s,e){s.prototype=Object.create(e.prototype),s.prototype.constructor=s,s.__proto__=e}var zi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},bc={duration:.5,overwrite:!1,delay:0},Qp,$n,an,ls=1e8,qt=1/ls,Xp=Math.PI*2,H2=Xp/4,G2=0,h1=Math.sqrt,V2=Math.cos,W2=Math.sin,Un=function(e){return typeof e=="string"},_n=function(e){return typeof e=="function"},_r=function(e){return typeof e=="number"},pd=function(e){return typeof e=="undefined"},Ws=function(e){return typeof e=="object"},ki=function(e){return e!==!1},e0=function(){return typeof window!="undefined"},id=function(e){return _n(e)||Un(e)},d1=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},ci=Array.isArray,X2=/random\([^)]+\)/g,q2=/,\s*/g,n1=/(?:-?\.?\d|\.)+/gi,t0=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Fo=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Bp=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,n0=/[+-]=-?[.\d]+/,Y2=/[^,'"\[\]\s]+/gi,$2=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,dn,Gs,qp,i0,$i={},ad={},f1,p1=function(e){return(ad=qa(e,$i))&&ui},md=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Sc=function(e,t){return!t&&console.warn(e)},m1=function(e,t){return e&&($i[e]=t)&&ad&&(ad[e]=t)||$i},Mc=function(){return 0},K2={suppressEvents:!0,isStart:!0,kill:!1},sd={suppressEvents:!0,kill:!1},Z2={suppressEvents:!0},s0={},Wr=[],Yp={},g1,Ui={},kp={},i1=30,rd=[],r0="",o0=function(e){var t=e[0],n,i;if(Ws(t)||_n(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=rd.length;i--&&!rd[i].targetTest(t););n=rd[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new u0(e[i],n)))||e.splice(i,1);return e},Xr=function(e){return e._gsap||o0(cs(e))[0]._gsap},a0=function(e,t,n){return(n=e[t])&&_n(n)?e[t]():pd(n)&&e.getAttribute&&e.getAttribute(t)||n},Si=function(e,t){return(e=e.split(",")).forEach(t)||e},xn=function(e){return Math.round(e*1e5)/1e5||0},hn=function(e){return Math.round(e*1e7)/1e7||0},Uo=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},j2=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},ld=function(){var e=Wr.length,t=Wr.slice(0),n,i;for(Yp={},Wr.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},l0=function(e){return!!(e._initted||e._startAt||e.add)},_1=function(e,t,n,i){Wr.length&&!$n&&ld(),e.render(t,n,i||!!($n&&t<0&&l0(e))),Wr.length&&!$n&&ld()},x1=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(Y2).length<2?t:Un(e)?e.trim():e},v1=function(e){return e},Ki=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},J2=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},qa=function(e,t){for(var n in t)e[n]=t[n];return e},s1=function s(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=Ws(t[n])?s(e[n]||(e[n]={}),t[n]):t[n]);return e},cd=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},xc=function(e){var t=e.parent||dn,n=e.keyframes?J2(ci(e.keyframes)):Ki;if(ki(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},Q2=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},y1=function(e,t,n,i,r){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=e[i],a;if(r)for(a=t[r];o&&o[r]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=o,t.parent=t._dp=e,t},gd=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=t._prev,o=t._next;r?r._next=o:e[n]===t&&(e[n]=o),o?o._prev=r:e[i]===t&&(e[i]=r),t._next=t._prev=t.parent=null},qr=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Do=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},eT=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},$p=function(e,t,n,i){return e._startAt&&($n?e._startAt.revert(sd):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},tT=function s(e){return!e||e._ts&&s(e.parent)},r1=function(e){return e._repeat?Ya(e._tTime,e=e.duration()+e._rDelay)*e:0},Ya=function(e,t){var n=Math.floor(e=hn(e/t));return e&&n===e?n-1:n},ud=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},_d=function(e){return e._end=hn(e._start+(e._tDur/Math.abs(e._ts||e._rts||qt)||0))},xd=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=hn(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),_d(e),n._dirty||Do(n,e)),e},b1=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=ud(e.rawTime(),t),(!t._dur||Ac(0,t.totalDuration(),n)-t._tTime>qt)&&t.render(n,!0)),Do(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-qt}},Vs=function(e,t,n,i){return t.parent&&qr(t),t._start=hn((_r(n)?n:!n&&hd(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==dn?as(e,n,t):e._time)+t._delay),t._end=hn(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),y1(e,t,"_first","_last",e._sort?"_start":0),hd(t)||(e._recent=t),i||b1(e,t),e._ts<0&&xd(e,e._tTime),e},S1=function(e,t){return($i.ScrollTrigger||md("scrollTrigger",t))&&$i.ScrollTrigger.create(t,e)},M1=function(e,t,n,i,r){if(f0(e,t,r),!e._initted)return 1;if(!n&&e._pt&&!$n&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&g1!==Bi.frame)return Wr.push(e),e._lazy=[r,i],1},nT=function s(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||s(t))},hd=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},iT=function(e,t,n,i){var r=e.ratio,o=t<0||!t&&(!e._start&&nT(e)&&!(!e._initted&&hd(e))||(e._ts<0||e._dp._ts<0)&&!hd(e))?0:1,a=e._rDelay,l=0,c,u,f;if(a&&e._repeat&&(l=Ac(0,e._tDur,t),u=Ya(l,a),e._yoyo&&u&1&&(o=1-o),u!==Ya(e._tTime,a)&&(r=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==r||$n||i||e._zTime===qt||!t&&e._zTime){if(!e._initted&&M1(e,t,i,n,l))return;for(f=e._zTime,e._zTime=t||(n?qt:0),n||(n=t&&!f),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&$p(e,t,n,!0),e._onUpdate&&!n&&Yi(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&Yi(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&qr(e,1),!n&&!$n&&(Yi(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},sT=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},$a=function(e,t,n,i){var r=e._repeat,o=hn(t)||0,a=e._tTime/e._tDur;return a&&!i&&(e._time*=o/e._dur),e._dur=o,e._tDur=r?r<0?1e10:hn(o*(r+1)+e._rDelay*r):o,a>0&&!i&&xd(e,e._tTime=e._tDur*a),e.parent&&_d(e),n||Do(e.parent,e),e},o1=function(e){return e instanceof li?Do(e):$a(e,e._dur)},rT={_start:0,endTime:Mc,totalDuration:Mc},as=function s(e,t,n){var i=e.labels,r=e._recent||rT,o=e.duration()>=ls?r.endTime(!1):e._dur,a,l,c;return Un(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?r:n).totalDuration()/100:1)):a<0?(t in i||(i[t]=o),i[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&n&&(l=l/100*(ci(n)?n[0]:n).totalDuration()),a>1?s(e,t.substr(0,a-1),n)+l:o+l)):t==null?o:+t},vc=function(e,t,n){var i=_r(t[1]),r=(i?2:1)+(e<2?0:1),o=t[r],a,l;if(i&&(o.duration=t[1]),o.parent=n,e){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=ki(l.vars.inherit)&&l.parent;o.immediateRender=ki(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[r-1]}return new En(t[0],o,t[r+1])},Yr=function(e,t){return e||e===0?t(e):t},Ac=function(e,t,n){return n<e?e:n>t?t:n},Kn=function(e,t){return!Un(e)||!(t=$2.exec(e))?"":t[1]},oT=function(e,t,n){return Yr(n,function(i){return Ac(e,t,i)})},Kp=[].slice,w1=function(e,t){return e&&Ws(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Ws(e[0]))&&!e.nodeType&&e!==Gs},aT=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var r;return Un(i)&&!t||w1(i,1)?(r=n).push.apply(r,cs(i)):n.push(i)})||n},cs=function(e,t,n){return an&&!t&&an.selector?an.selector(e):Un(e)&&!n&&(qp||!Ka())?Kp.call((t||i0).querySelectorAll(e),0):ci(e)?aT(e,n):w1(e)?Kp.call(e,0):e?[e]:[]},Zp=function(e){return e=cs(e)[0]||Sc("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return cs(t,n.querySelectorAll?n:n===e?Sc("Invalid scope")||i0.createElement("div"):e)}},T1=function(e){return e.sort(function(){return .5-Math.random()})},E1=function(e){if(_n(e))return e;var t=Ws(e)?e:{each:e},n=No(t.ease),i=t.from||0,r=parseFloat(t.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=t.axis,u=i,f=i;return Un(i)?u=f={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(u=i[0],f=i[1]),function(h,d,p){var _=(p||t).length,m=o[_],g,v,S,y,w,M,x,b,R;if(!m){if(R=t.grid==="auto"?0:(t.grid||[1,ls])[1],!R){for(x=-ls;x<(x=p[R++].getBoundingClientRect().left)&&R<_;);R<_&&R--}for(m=o[_]=[],g=l?Math.min(R,_)*u-.5:i%R,v=R===ls?0:l?_*f/R-.5:i/R|0,x=0,b=ls,M=0;M<_;M++)S=M%R-g,y=v-(M/R|0),m[M]=w=c?Math.abs(c==="y"?y:S):h1(S*S+y*y),w>x&&(x=w),w<b&&(b=w);i==="random"&&T1(m),m.max=x-b,m.min=b,m.v=_=(parseFloat(t.amount)||parseFloat(t.each)*(R>_?_-1:c?c==="y"?_/R:R:Math.max(R,_/R))||0)*(i==="edges"?-1:1),m.b=_<0?r-_:r,m.u=Kn(t.amount||t.each)||0,n=n&&_<0?yT(n):n}return _=(m[h]-m.min)/m.max||0,hn(m.b+(n?n(_):_)*m.v)+m.u}},jp=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=hn(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(_r(n)?0:Kn(n))}},A1=function(e,t){var n=ci(e),i,r;return!n&&Ws(e)&&(i=n=e.radius||ls,e.values?(e=cs(e.values),(r=!_r(e[0]))&&(i*=i)):e=jp(e.increment)),Yr(t,n?_n(e)?function(o){return r=e(o),Math.abs(r-o)<=i?r:o}:function(o){for(var a=parseFloat(r?o.x:o),l=parseFloat(r?o.y:0),c=ls,u=0,f=e.length,h,d;f--;)r?(h=e[f].x-a,d=e[f].y-l,h=h*h+d*d):h=Math.abs(e[f]-a),h<c&&(c=h,u=f);return u=!i||c<=i?e[u]:o,r||u===o||_r(o)?u:u+Kn(o)}:jp(e))},R1=function(e,t,n,i){return Yr(ci(e)?!t:n===!0?!!(n=0):!i,function(){return ci(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},lT=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(r,o){return o(r)},i)}},cT=function(e,t){return function(n){return e(parseFloat(n))+(t||Kn(n))}},uT=function(e,t,n){return P1(e,t,0,1,n)},C1=function(e,t,n){return Yr(n,function(i){return e[~~t(i)]})},hT=function s(e,t,n){var i=t-e;return ci(e)?C1(e,s(0,e.length),t):Yr(n,function(r){return(i+(r-e)%i)%i+e})},dT=function s(e,t,n){var i=t-e,r=i*2;return ci(e)?C1(e,s(0,e.length-1),t):Yr(n,function(o){return o=(r+(o-e)%r)%r||0,e+(o>i?r-o:o)})},Za=function(e){return e.replace(X2,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(q2);return R1(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},P1=function(e,t,n,i,r){var o=t-e,a=i-n;return Yr(r,function(l){return n+((l-e)/o*a||0)})},fT=function s(e,t,n,i){var r=isNaN(e+t)?0:function(d){return(1-d)*e+d*t};if(!r){var o=Un(e),a={},l,c,u,f,h;if(n===!0&&(i=1)&&(n=null),o)e={p:e},t={p:t};else if(ci(e)&&!ci(t)){for(u=[],f=e.length,h=f-2,c=1;c<f;c++)u.push(s(e[c-1],e[c]));f--,r=function(p){p*=f;var _=Math.min(h,~~p);return u[_](p-_)},n=t}else i||(e=qa(ci(e)?[]:{},e));if(!u){for(l in t)h0.call(a,e,l,"get",t[l]);r=function(p){return g0(p,a)||(o?e.p:e)}}}return Yr(n,r)},a1=function(e,t,n){var i=e.labels,r=ls,o,a,l;for(o in i)a=i[o]-t,a<0==!!n&&a&&r>(a=Math.abs(a))&&(l=o,r=a);return l},Yi=function(e,t,n){var i=e.vars,r=i[t],o=an,a=e._ctx,l,c,u;if(r)return l=i[t+"Params"],c=i.callbackScope||e,n&&Wr.length&&ld(),a&&(an=a),u=l?r.apply(c,l):r.call(c),an=o,u},gc=function(e){return qr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!$n),e.progress()<1&&Yi(e,"onInterrupt"),e},Xa,I1=[],L1=function(e){if(e)if(e=!e.name&&e.default||e,e0()||e.headless){var t=e.name,n=_n(e),i=t&&!n&&e.init?function(){this._props=[]}:e,r={init:Mc,render:g0,add:h0,kill:PT,modifier:CT,rawVars:0},o={targetTest:0,get:0,getSetter:vd,aliases:{},register:0};if(Ka(),e!==i){if(Ui[t])return;Ki(i,Ki(cd(e,r),o)),qa(i.prototype,qa(r,cd(e,o))),Ui[i.prop=t]=i,e.targetTest&&(rd.push(i),s0[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}m1(t,i),e.register&&e.register(ui,i,Mi)}else I1.push(e)},jt=255,_c={aqua:[0,jt,jt],lime:[0,jt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,jt],navy:[0,0,128],white:[jt,jt,jt],olive:[128,128,0],yellow:[jt,jt,0],orange:[jt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[jt,0,0],pink:[jt,192,203],cyan:[0,jt,jt],transparent:[jt,jt,jt,0]},zp=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*jt+.5|0},D1=function(e,t,n){var i=e?_r(e)?[e>>16,e>>8&jt,e&jt]:0:_c.black,r,o,a,l,c,u,f,h,d,p;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),_c[e])i=_c[e];else if(e.charAt(0)==="#"){if(e.length<6&&(r=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+r+r+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&jt,i&jt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&jt,e&jt]}else if(e.substr(0,3)==="hsl"){if(i=p=e.match(n1),!t)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(c+1):u+c-u*c,r=u*2-o,i.length>3&&(i[3]*=1),i[0]=zp(l+1/3,r,o),i[1]=zp(l,r,o),i[2]=zp(l-1/3,r,o);else if(~e.indexOf("="))return i=e.match(t0),n&&i.length<4&&(i[3]=1),i}else i=e.match(n1)||_c.transparent;i=i.map(Number)}return t&&!p&&(r=i[0]/jt,o=i[1]/jt,a=i[2]/jt,f=Math.max(r,o,a),h=Math.min(r,o,a),u=(f+h)/2,f===h?l=c=0:(d=f-h,c=u>.5?d/(2-f-h):d/(f+h),l=f===r?(o-a)/d+(o<a?6:0):f===o?(a-r)/d+2:(r-o)/d+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},N1=function(e){var t=[],n=[],i=-1;return e.split(gr).forEach(function(r){var o=r.match(Fo)||[];t.push.apply(t,o),n.push(i+=o.length+1)}),t.c=n,t},l1=function(e,t,n){var i="",r=(e+i).match(gr),o=t?"hsla(":"rgba(",a=0,l,c,u,f;if(!r)return e;if(r=r.map(function(h){return(h=D1(h,t,1))&&o+(t?h[0]+","+h[1]+"%,"+h[2]+"%,"+h[3]:h.join(","))+")"}),n&&(u=N1(e),l=n.c,l.join(i)!==u.c.join(i)))for(c=e.replace(gr,"1").split(Fo),f=c.length-1;a<f;a++)i+=c[a]+(~l.indexOf(a)?r.shift()||o+"0,0,0,0)":(u.length?u:r.length?r:n).shift());if(!c)for(c=e.split(gr),f=c.length-1;a<f;a++)i+=c[a]+r[a];return i+c[f]},gr=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in _c)s+="|"+e+"\\b";return new RegExp(s+")","gi")})(),pT=/hsl[a]?\(/,c0=function(e){var t=e.join(" "),n;if(gr.lastIndex=0,gr.test(t))return n=pT.test(t),e[1]=l1(e[1],n),e[0]=l1(e[0],n,N1(e[1])),!0},wc,Bi=(function(){var s=Date.now,e=500,t=33,n=s(),i=n,r=1e3/240,o=r,a=[],l,c,u,f,h,d,p=function _(m){var g=s()-i,v=m===!0,S,y,w,M;if((g>e||g<0)&&(n+=g-t),i+=g,w=i-n,S=w-o,(S>0||v)&&(M=++f.frame,h=w-f.time*1e3,f.time=w=w/1e3,o+=S+(S>=r?0:r-S),y=1),v||(l=c(_)),y)for(d=0;d<a.length;d++)a[d](w,h,M,m)};return f={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(m){return h/(1e3/(m||60))},wake:function(){f1&&(!qp&&e0()&&(Gs=qp=window,i0=Gs.document||{},$i.gsap=ui,(Gs.gsapVersions||(Gs.gsapVersions=[])).push(ui.version),p1(ad||Gs.GreenSockGlobals||!Gs.gsap&&Gs||{}),I1.forEach(L1)),u=typeof requestAnimationFrame!="undefined"&&requestAnimationFrame,l&&f.sleep(),c=u||function(m){return setTimeout(m,o-f.time*1e3+1|0)},wc=1,p(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),wc=0,c=Mc},lagSmoothing:function(m,g){e=m||1/0,t=Math.min(g||33,e)},fps:function(m){r=1e3/(m||240),o=f.time*1e3+r},add:function(m,g,v){var S=g?function(y,w,M,x){m(y,w,M,x),f.remove(S)}:m;return f.remove(m),a[v?"unshift":"push"](S),Ka(),S},remove:function(m,g){~(g=a.indexOf(m))&&a.splice(g,1)&&d>=g&&d--},_listeners:a},f})(),Ka=function(){return!wc&&Bi.wake()},Nt={},mT=/^[\d.\-M][\d.\-,\s]/,gT=/["']/g,_T=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],r=1,o=n.length,a,l,c;r<o;r++)l=n[r],a=r!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[i]=isNaN(c)?c.replace(gT,"").trim():+c,i=l.substr(a+1).trim();return t},xT=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},vT=function(e){var t=(e+"").split("("),n=Nt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[_T(t[1])]:xT(e).split(",").map(x1)):Nt._CE&&mT.test(e)?Nt._CE("",e):n},yT=function(e){return function(t){return 1-e(1-t)}},No=function(e,t){return e&&(_n(e)?e:Nt[e]||vT(e))||t},Bo=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var r={easeIn:t,easeOut:n,easeInOut:i},o;return Si(e,function(a){Nt[a]=$i[a]=r,Nt[o=a.toLowerCase()]=n;for(var l in r)Nt[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Nt[a+"."+l]=r[l]}),r},O1=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Hp=function s(e,t,n){var i=t>=1?t:1,r=(n||(e?.3:.45))/(t<1?t:1),o=r/Xp*(Math.asin(1/i)||0),a=function(u){return u===1?1:i*Math.pow(2,-10*u)*W2((u-o)*r)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:O1(a);return r=Xp/r,l.config=function(c,u){return s(e,c,u)},l},Gp=function s(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},i=e==="out"?n:e==="in"?function(r){return 1-n(1-r)}:O1(n);return i.config=function(r){return s(e,r)},i};Si("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,e){var t=e<5?e+1:e;Bo(s+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});Nt.Linear.easeNone=Nt.none=Nt.Linear.easeIn;Bo("Elastic",Hp("in"),Hp("out"),Hp());(function(s,e){var t=1/e,n=2*t,i=2.5*t,r=function(a){return a<t?s*a*a:a<n?s*Math.pow(a-1.5/e,2)+.75:a<i?s*(a-=2.25/e)*a+.9375:s*Math.pow(a-2.625/e,2)+.984375};Bo("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);Bo("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});Bo("Circ",function(s){return-(h1(1-s*s)-1)});Bo("Sine",function(s){return s===1?1:-V2(s*H2)+1});Bo("Back",Gp("in"),Gp("out"),Gp());Nt.SteppedEase=Nt.steps=$i.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),r=t?1:0,o=1-qt;return function(a){return((i*Ac(0,o,a)|0)+r)*n}}};bc.ease=Nt["quad.out"];Si("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return r0+=s+","+s+"Params,"});var u0=function(e,t){this.id=G2++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:a0,this.set=t?t.getSetter:vd},Tc=(function(){function s(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,$a(this,+t.duration,1,1),this.data=t.data,an&&(this._ctx=an,an.data.push(this)),wc||Bi.wake()}var e=s.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,$a(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(Ka(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(xd(this,n),!r._dp||r.parent||b1(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Vs(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===qt||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),_1(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+r1(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+r1(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?Ya(this._tTime,r)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-qt?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?ud(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-qt?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||r>0&&r<a)&&this.totalTime(Ac(-Math.abs(this._delay),a,r),i!==!1),_d(this),eT(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Ka(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==qt,o;if(r)for(this._tTime-=qt,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+qt){r=!1;break}o=o._next}this.totalTime(i,r)}return this},e.startTime=function(n){if(arguments.length){this._start=hn(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Vs(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(ki(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?ud(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=Z2);var i=$n;return $n=n,l0(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),$n=i,this},e.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,o1(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,o1(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(as(this,n),ki(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,ki(i)),this._dur||(this._zTime=-qt),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-qt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-qt,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-qt)},e.eventCallback=function(n,i,r){var o=this.vars;return arguments.length>1?(i?(o[n]=i,r&&(o[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},e.then=function(n){var i=this,r=i._prom;return new Promise(function(o){var a=_n(n)?n:v1,l=function(){var u=i.then;i.then=null,r&&r(),_n(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=u),o(a),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){gc(this)},s})();Ki(Tc.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-qt,_prom:0,_ps:!1,_rts:1});var li=(function(s){u1(e,s);function e(n,i){var r;return n===void 0&&(n={}),r=s.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=ki(n.sortChildren),dn&&Vs(n.parent||dn,mr(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&S1(mr(r),n.scrollTrigger),r}var t=e.prototype;return t.to=function(i,r,o){return vc(0,arguments,this),this},t.from=function(i,r,o){return vc(1,arguments,this),this},t.fromTo=function(i,r,o,a){return vc(2,arguments,this),this},t.set=function(i,r,o){return r.duration=0,r.parent=this,xc(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new En(i,r,as(this,o),1),this},t.call=function(i,r,o){return Vs(this,En.delayedCall(0,i,r),o)},t.staggerTo=function(i,r,o,a,l,c,u){return o.duration=r,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new En(i,o,as(this,l)),this},t.staggerFrom=function(i,r,o,a,l,c,u){return o.runBackwards=1,xc(o).immediateRender=ki(o.immediateRender),this.staggerTo(i,r,o,a,l,c,u)},t.staggerFromTo=function(i,r,o,a,l,c,u,f){return a.startAt=o,xc(a).immediateRender=ki(a.immediateRender),this.staggerTo(i,r,a,l,c,u,f)},t.render=function(i,r,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:hn(i),f=this._zTime<0!=i<0&&(this._initted||!c),h,d,p,_,m,g,v,S,y,w,M,x;if(this!==dn&&u>l&&i>=0&&(u=l),u!==this._tTime||o||f){if(a!==this._time&&c&&(u+=this._time-a,i+=this._time-a),h=u,y=this._start,S=this._ts,g=!S,f&&(c||(a=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(M=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,r,o);if(h=hn(u%m),u===l?(_=this._repeat,h=c):(w=hn(u/m),_=~~w,_&&_===w&&(h=c,_--),h>c&&(h=c)),w=Ya(this._tTime,m),!a&&this._tTime&&w!==_&&this._tTime-w*m-this._dur<=0&&(w=_),M&&_&1&&(h=c-h,x=1),_!==w&&!this._lock){var b=M&&w&1,R=b===(M&&_&1);if(_<w&&(b=!b),a=b?0:u%c?c:u,this._lock=1,this.render(a||(x?0:hn(_*m)),r,!c)._lock=0,this._tTime=u,!r&&this.parent&&Yi(this,"onRepeat"),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,w=_),a&&a!==this._time||g!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,R&&(this._lock=2,a=b?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!g)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=sT(this,hn(a),hn(h)),v&&(u-=h-(h=v._start))),this._tTime=u,this._time=h,this._act=!!S,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&u&&c&&!r&&!w&&(Yi(this,"onStart"),this._tTime!==u))return this;if(h>=a&&i>=0)for(d=this._first;d;){if(p=d._next,(d._act||h>=d._start)&&d._ts&&v!==d){if(d.parent!==this)return this.render(i,r,o);if(d.render(d._ts>0?(h-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(h-d._start)*d._ts,r,o),h!==this._time||!this._ts&&!g){v=0,p&&(u+=this._zTime=-qt);break}}d=p}else{d=this._last;for(var A=i<0?i:h;d;){if(p=d._prev,(d._act||A<=d._end)&&d._ts&&v!==d){if(d.parent!==this)return this.render(i,r,o);if(d.render(d._ts>0?(A-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(A-d._start)*d._ts,r,o||$n&&l0(d)),h!==this._time||!this._ts&&!g){v=0,p&&(u+=this._zTime=A?-qt:qt);break}}d=p}}if(v&&!r&&(this.pause(),v.render(h>=a?0:-qt)._zTime=h>=a?1:-1,this._ts))return this._start=y,_d(this),this.render(i,r,o);this._onUpdate&&!r&&Yi(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(y===this._start||Math.abs(S)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&qr(this,1),!r&&!(i<0&&!a)&&(u||a||!l)&&(Yi(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,r){var o=this;if(_r(r)||(r=as(this,r,i)),!(i instanceof Tc)){if(ci(i))return i.forEach(function(a){return o.add(a,r)}),this;if(Un(i))return this.addLabel(i,r);if(_n(i))i=En.delayedCall(0,i);else return this}return this!==i?Vs(this,i,r):this},t.getChildren=function(i,r,o,a){i===void 0&&(i=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),a===void 0&&(a=-ls);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof En?r&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,r,o)))),c=c._next;return l},t.getById=function(i){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===i)return r[o]},t.remove=function(i){return Un(i)?this.removeLabel(i):_n(i)?this.killTweensOf(i):(i.parent===this&&gd(this,i),i===this._recent&&(this._recent=this._last),Do(this))},t.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=hn(Bi.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),s.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},t.addLabel=function(i,r){return this.labels[i]=as(this,r),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,r,o){var a=En.delayedCall(0,r||Mc,o);return a.data="isPause",this._hasPause=1,Vs(this,a,as(this,i))},t.removePause=function(i){var r=this._first;for(i=as(this,i);r;)r._start===i&&r.data==="isPause"&&qr(r),r=r._next},t.killTweensOf=function(i,r,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)Vr!==a[l]&&a[l].kill(i,r);return this},t.getTweensOf=function(i,r){for(var o=[],a=cs(i),l=this._first,c=_r(r),u;l;)l instanceof En?j2(l._targets,a)&&(c?(!Vr||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&o.push(l):(u=l.getTweensOf(a,r)).length&&o.push.apply(o,u),l=l._next;return o},t.tweenTo=function(i,r){r=r||{};var o=this,a=as(o,i),l=r,c=l.startAt,u=l.onStart,f=l.onStartParams,h=l.immediateRender,d,p=En.to(o,Ki({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||qt,onStart:function(){if(o.pause(),!d){var m=r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());p._dur!==m&&$a(p,m,0,1).render(p._time,!0,!0),d=1}u&&u.apply(p,f||[])}},r));return h?p.render(0):p},t.tweenFromTo=function(i,r,o){return this.tweenTo(r,Ki({startAt:{time:as(this,i)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),a1(this,as(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),a1(this,as(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+qt)},t.shiftChildren=function(i,r,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=hn(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(r)for(c in l)l[c]>=o&&(l[c]+=i);return Do(this)},t.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return s.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Do(this)},t.totalDuration=function(i){var r=0,o=this,a=o._last,l=ls,c,u,f;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(f=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Vs(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(r-=u,(!f&&!o._dp||f&&f.smoothChildTiming)&&(o._start+=hn(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>r&&a._ts&&(r=a._end),a=c;$a(o,o===dn&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(i){if(dn._ts&&(_1(dn,ud(i,dn)),g1=Bi.frame),Bi.frame>=i1){i1+=zi.autoSleep||120;var r=dn._first;if((!r||!r._ts)&&zi.autoSleep&&Bi._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||Bi.sleep()}}},e})(Tc);Ki(li.prototype,{_lock:0,_hasPause:0,_forcing:0});var bT=function(e,t,n,i,r,o,a){var l=new Mi(this._pt,e,t,0,1,m0,null,r),c=0,u=0,f,h,d,p,_,m,g,v;for(l.b=n,l.e=i,n+="",i+="",(g=~i.indexOf("random("))&&(i=Za(i)),o&&(v=[n,i],o(v,e,t),n=v[0],i=v[1]),h=n.match(Bp)||[];f=Bp.exec(i);)p=f[0],_=i.substring(c,f.index),d?d=(d+1)%5:_.substr(-5)==="rgba("&&(d=1),p!==h[u++]&&(m=parseFloat(h[u-1])||0,l._pt={_next:l._pt,p:_||u===1?_:",",s:m,c:p.charAt(1)==="="?Uo(m,p)-m:parseFloat(p)-m,m:d&&d<4?Math.round:0},c=Bp.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(n0.test(i)||g)&&(l.e=0),this._pt=l,l},h0=function(e,t,n,i,r,o,a,l,c,u){_n(i)&&(i=i(r||0,e,o));var f=e[t],h=n!=="get"?n:_n(f)?c?e[t.indexOf("set")||!_n(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():f,d=_n(f)?c?ET:U1:p0,p;if(Un(i)&&(~i.indexOf("random(")&&(i=Za(i)),i.charAt(1)==="="&&(p=Uo(h,i)+(Kn(h)||0),(p||p===0)&&(i=p))),!u||h!==i||Jp)return!isNaN(h*i)&&i!==""?(p=new Mi(this._pt,e,t,+h||0,i-(h||0),typeof f=="boolean"?RT:B1,0,d),c&&(p.fp=c),a&&p.modifier(a,this,e),this._pt=p):(!f&&!(t in e)&&md(t,i),bT.call(this,e,t,h,i,d,l||zi.stringFilter,c))},ST=function(e,t,n,i,r){if(_n(e)&&(e=yc(e,r,t,n,i)),!Ws(e)||e.style&&e.nodeType||ci(e)||d1(e))return Un(e)?yc(e,r,t,n,i):e;var o={},a;for(a in e)o[a]=yc(e[a],r,t,n,i);return o},d0=function(e,t,n,i,r,o){var a,l,c,u;if(Ui[e]&&(a=new Ui[e]).init(r,a.rawVars?t[e]:ST(t[e],i,r,o,n),n,i,o)!==!1&&(n._pt=l=new Mi(n._pt,r,e,0,1,a.render,a,0,a.priority),n!==Xa))for(c=n._ptLookup[n._targets.indexOf(r)],u=a._props.length;u--;)c[a._props[u]]=l;return a},Vr,Jp,f0=function s(e,t,n){var i=e.vars,r=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,f=i.yoyoEase,h=i.keyframes,d=i.autoRevert,p=e._dur,_=e._startAt,m=e._targets,g=e.parent,v=g&&g.data==="nested"?g.vars.targets:m,S=e._overwrite==="auto"&&!Qp,y=e.timeline,w=i.easeReverse||f,M,x,b,R,A,D,L,O,P,F,z,H,j;if(y&&(!h||!r)&&(r="none"),e._ease=No(r,bc.ease),e._rEase=w&&(No(w)||e._ease),e._from=!y&&!!i.runBackwards,e._from&&(e.ratio=1),!y||h&&!i.stagger){if(O=m[0]?Xr(m[0]).harness:0,H=O&&i[O.prop],M=cd(i,s0),_&&(_._zTime<0&&_.progress(1),t<0&&u&&a&&!d?_.render(-1,!0):_.revert(u&&p?sd:K2),_._lazy=0),o){if(qr(e._startAt=En.set(m,Ki({data:"isStart",overwrite:!1,parent:g,immediateRender:!0,lazy:!_&&ki(l),startAt:null,delay:0,onUpdate:c&&function(){return Yi(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&($n||!a&&!d)&&e._startAt.revert(sd),a&&p&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&p&&!_){if(t&&(a=!1),b=Ki({overwrite:!1,data:"isFromStart",lazy:a&&!_&&ki(l),immediateRender:a,stagger:0,parent:g},M),H&&(b[O.prop]=H),qr(e._startAt=En.set(m,b)),e._startAt._dp=0,e._startAt._sat=e,t<0&&($n?e._startAt.revert(sd):e._startAt.render(-1,!0)),e._zTime=t,!a)s(e._startAt,qt,qt);else if(!t)return}for(e._pt=e._ptCache=0,l=p&&ki(l)||l&&!p,x=0;x<m.length;x++){if(A=m[x],L=A._gsap||o0(m)[x]._gsap,e._ptLookup[x]=F={},Yp[L.id]&&Wr.length&&ld(),z=v===m?x:v.indexOf(A),O&&(P=new O).init(A,H||M,e,z,v)!==!1&&(e._pt=R=new Mi(e._pt,A,P.name,0,1,P.render,P,0,P.priority),P._props.forEach(function(G){F[G]=R}),P.priority&&(D=1)),!O||H)for(b in M)Ui[b]&&(P=d0(b,M,e,z,A,v))?P.priority&&(D=1):F[b]=R=h0.call(e,A,b,"get",M[b],z,v,0,i.stringFilter);e._op&&e._op[x]&&e.kill(A,e._op[x]),S&&e._pt&&(Vr=e,dn.killTweensOf(A,F,e.globalTime(t)),j=!e.parent,Vr=0),e._pt&&l&&(Yp[L.id]=1)}D&&_0(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!j,h&&t<=0&&y.render(ls,!0,!0)},MT=function(e,t,n,i,r,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,f,h,d;if(!c)for(c=e._ptCache[t]=[],h=e._ptLookup,d=e._targets.length;d--;){if(u=h[d][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return Jp=1,e.vars[t]="+=0",f0(e,a),Jp=0,l?Sc(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(d=c.length;d--;)f=c[d],u=f._pt||f,u.s=(i||i===0)&&!r?i:u.s+(i||0)+o*u.c,u.c=n-u.s,f.e&&(f.e=xn(n)+Kn(f.e)),f.b&&(f.b=u.s+Kn(f.b))},wT=function(e,t){var n=e[0]?Xr(e[0]).harness:0,i=n&&n.aliases,r,o,a,l;if(!i)return t;r=qa({},t);for(o in i)if(o in r)for(l=i[o].split(","),a=l.length;a--;)r[l[a]]=r[o];return r},TT=function(e,t,n,i){var r=t.ease||i||"power1.inOut",o,a;if(ci(t))a=n[e]||(n[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:r})});else for(o in t)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:r})},yc=function(e,t,n,i,r){return _n(e)?e.call(t,n,i,r):Un(e)&&~e.indexOf("random(")?Za(e):e},dd=r0+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",F1={};Si(dd+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return F1[s]=1});dd=dd.split(",");var En=(function(s){u1(e,s);function e(n,i,r,o){var a;typeof i=="number"&&(r.duration=i,i=r,r=null),a=s.call(this,o?i:xc(i))||this;var l=a.vars,c=l.duration,u=l.delay,f=l.immediateRender,h=l.stagger,d=l.overwrite,p=l.keyframes,_=l.defaults,m=l.scrollTrigger,g=i.parent||dn,v=(ci(n)||d1(n)?_r(n[0]):"length"in i)?[n]:cs(n),S,y,w,M,x,b,R,A;if(a._targets=v.length?o0(v):Sc("GSAP target "+n+" not found. https://gsap.com",!zi.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,p||h||id(c)||id(u)){i=a.vars;var D=i.easeReverse||i.yoyoEase;if(S=a.timeline=new li({data:"nested",defaults:_||{},targets:g&&g.data==="nested"?g.vars.targets:v}),S.kill(),S.parent=S._dp=mr(a),S._start=0,h||id(c)||id(u)){if(M=v.length,R=h&&E1(h),Ws(h))for(x in h)~dd.indexOf(x)&&(A||(A={}),A[x]=h[x]);for(y=0;y<M;y++)w=cd(i,F1),w.stagger=0,D&&(w.easeReverse=D),A&&qa(w,A),b=v[y],w.duration=+yc(c,mr(a),y,b,v),w.delay=(+yc(u,mr(a),y,b,v)||0)-a._delay,!h&&M===1&&w.delay&&(a._delay=u=w.delay,a._start+=u,w.delay=0),S.to(b,w,R?R(y,b,v):0),S._ease=Nt.none;S.duration()?c=u=0:a.timeline=0}else if(p){xc(Ki(S.vars.defaults,{ease:"none"})),S._ease=No(p.ease||i.ease||"none");var L=0,O,P,F;if(ci(p))p.forEach(function(z){return S.to(v,z,">")}),S.duration();else{w={};for(x in p)x==="ease"||x==="easeEach"||TT(x,p[x],w,p.easeEach);for(x in w)for(O=w[x].sort(function(z,H){return z.t-H.t}),L=0,y=0;y<O.length;y++)P=O[y],F={ease:P.e,duration:(P.t-(y?O[y-1].t:0))/100*c},F[x]=P.v,S.to(v,F,L),L+=F.duration;S.duration()<c&&S.to({},{duration:c-S.duration()})}}c||a.duration(c=S.duration())}else a.timeline=0;return d===!0&&!Qp&&(Vr=mr(a),dn.killTweensOf(v),Vr=0),Vs(g,mr(a),r),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(f||!c&&!p&&a._start===hn(g._time)&&ki(f)&&tT(mr(a))&&g.data!=="nested")&&(a._tTime=-qt,a.render(Math.max(0,-u)||0)),m&&S1(mr(a),m),a}var t=e.prototype;return t.render=function(i,r,o){var a=this._time,l=this._tDur,c=this._dur,u=i<0,f=i>l-qt&&!u?l:i<qt?0:i,h,d,p,_,m,g,v,S;if(!c)iT(this,i,r,o);else if(f!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(h=f,S=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(_*100+i,r,o);if(h=hn(f%_),f===l?(p=this._repeat,h=c):(m=hn(f/_),p=~~m,p&&p===m?(h=c,p--):h>c&&(h=c)),g=this._yoyo&&p&1,g&&(h=c-h),m=Ya(this._tTime,_),h===a&&!o&&this._initted&&p===m)return this._tTime=f,this;p!==m&&this.vars.repeatRefresh&&!g&&!this._lock&&h!==_&&this._initted&&(this._lock=o=1,this.render(hn(_*p),!0).invalidate()._lock=0)}if(!this._initted){if(M1(this,u?i:h,o,r,f))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&p!==m))return this;if(c!==this._dur)return this.render(i,r,o)}if(this._rEase){var y=h<a;if(y!==this._inv){var w=y?a:c-a;this._inv=y,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=w?(y?-1:1)/w:0,this._invScale=y?-this.ratio:1-this.ratio,this._invEase=y?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((h-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(h/c);if(this._from&&(this.ratio=v=1-v),this._tTime=f,this._time=h,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&f&&!r&&!m&&(Yi(this,"onStart"),this._tTime!==f))return this;for(d=this._pt;d;)d.r(v,d.d),d=d._next;S&&S.render(i<0?i:S._dur*S._ease(h/this._dur),r,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(u&&$p(this,i,r,o),Yi(this,"onUpdate")),this._repeat&&p!==m&&this.vars.onRepeat&&!r&&this.parent&&Yi(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f&&(u&&!this._onUpdate&&$p(this,i,!0,!0),(i||!c)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&qr(this,1),!r&&!(u&&!a)&&(f||a||g)&&(Yi(this,f===l?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),s.prototype.invalidate.call(this,i)},t.resetTo=function(i,r,o,a,l){wc||Bi.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||f0(this,c),u=this._ease(c/this._dur),MT(this,i,r,o,a,u,c,l)?this.resetTo(i,r,o,a,1):(xd(this,0),this.parent||y1(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?gc(this):this.scrollTrigger&&this.scrollTrigger.kill(!!$n),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,Vr&&Vr.vars.overwrite!==!0)._first||gc(this),this.parent&&o!==this.timeline.totalDuration()&&$a(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?cs(i):a,c=this._ptLookup,u=this._pt,f,h,d,p,_,m,g;if((!r||r==="all")&&Q2(a,l))return r==="all"&&(this._pt=0),gc(this);for(f=this._op=this._op||[],r!=="all"&&(Un(r)&&(_={},Si(r,function(v){return _[v]=1}),r=_),r=wT(a,r)),g=a.length;g--;)if(~l.indexOf(a[g])){h=c[g],r==="all"?(f[g]=r,p=h,d={}):(d=f[g]=f[g]||{},p=r);for(_ in p)m=h&&h[_],m&&((!("kill"in m.d)||m.d.kill(_)===!0)&&gd(this,m,"_pt"),delete h[_]),d!=="all"&&(d[_]=1)}return this._initted&&!this._pt&&u&&gc(this),this},e.to=function(i,r){return new e(i,r,arguments[2])},e.from=function(i,r){return vc(1,arguments)},e.delayedCall=function(i,r,o,a){return new e(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(i,r,o){return vc(2,arguments)},e.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new e(i,r)},e.killTweensOf=function(i,r,o){return dn.killTweensOf(i,r,o)},e})(Tc);Ki(En.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Si("staggerTo,staggerFrom,staggerFromTo",function(s){En[s]=function(){var e=new li,t=Kp.call(arguments,0);return t.splice(s==="staggerFromTo"?5:4,0,0),e[s].apply(e,t)}});var p0=function(e,t,n){return e[t]=n},U1=function(e,t,n){return e[t](n)},ET=function(e,t,n,i){return e[t](i.fp,n)},AT=function(e,t,n){return e.setAttribute(t,n)},vd=function(e,t){return _n(e[t])?U1:pd(e[t])&&e.setAttribute?AT:p0},B1=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},RT=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},m0=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},g0=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},CT=function(e,t,n,i){for(var r=this._pt,o;r;)o=r._next,r.p===i&&r.modifier(e,t,n),r=o},PT=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?gd(this,t,"_pt"):t.dep||(n=1),t=i;return!n},IT=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},_0=function(e){for(var t=e._pt,n,i,r,o;t;){for(n=t._next,i=r;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:o)?t._prev._next=t:r=t,(t._next=i)?i._prev=t:o=t,t=n}e._pt=r},Mi=(function(){function s(t,n,i,r,o,a,l,c,u){this.t=n,this.s=r,this.c=o,this.p=i,this.r=a||B1,this.d=l||this,this.set=c||p0,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=s.prototype;return e.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=IT,this.m=n,this.mt=r,this.tween=i},s})();Si(r0+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return s0[s]=1});$i.TweenMax=$i.TweenLite=En;$i.TimelineLite=$i.TimelineMax=li;dn=new li({sortChildren:!1,defaults:bc,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});zi.stringFilter=c0;var Oo=[],od={},LT=[],c1=0,DT=0,Vp=function(e){return(od[e]||LT).map(function(t){return t()})},Ec=function(){var e=Date.now(),t=[];e-c1>2&&(Vp("matchMediaInit"),Oo.forEach(function(n){var i=n.queries,r=n.conditions,o,a,l,c;for(a in i)o=Gs.matchMedia(i[a]).matches,o&&(l=1),o!==r[a]&&(r[a]=o,c=1);c&&(n.revert(),l&&t.push(n))}),Vp("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),c1=e,Vp("matchMedia"))},k1=(function(){function s(t,n){this.selector=n&&Zp(n),this.data=[],this._r=[],this.isReverted=!1,this.id=DT++,t&&this.add(t)}var e=s.prototype;return e.add=function(n,i,r){_n(n)&&(r=i,i=n,n=_n);var o=this,a=function(){var c=an,u=o.selector,f;return c&&c!==o&&c.data.push(o),r&&(o.selector=Zp(r)),an=o,f=i.apply(o,arguments),_n(f)&&o._r.push(f),an=c,o.selector=u,o.isReverted=!1,f};return o.last=a,n===_n?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},e.ignore=function(n){var i=an;an=null,n(this),an=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof s?n.push.apply(n,i.getTweens()):i instanceof En&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var r=this;if(n?(function(){for(var a=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,f){return f.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof li?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof En)&&c.revert&&c.revert(n);r._r.forEach(function(u){return u(n,r)}),r.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=Oo.length;o--;)Oo[o].id===this.id&&Oo.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(Ec):a.removeEventListener("change",Ec)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},s})(),NT=(function(){function s(t){this.contexts=[],this.scope=t,an&&an.data.push(this)}var e=s.prototype;return e.add=function(n,i,r){Ws(n)||(n={matches:n});var o=new k1(0,r||this.scope),a=o.conditions={},l,c,u;an&&!o.selector&&(o.selector=an.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?u=1:(l=Gs.matchMedia(n[c]),l&&(Oo.indexOf(o)<0&&Oo.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(Ec):l.addEventListener("change",Ec),(o._mqs||(o._mqs=[])).push(l)));return u&&i(o,function(f){return o.add(null,f)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},s})(),fd={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return L1(i)})},timeline:function(e){return new li(e)},getTweensOf:function(e,t){return dn.getTweensOf(e,t)},getProperty:function(e,t,n,i){Un(e)&&(e=cs(e)[0]);var r=Xr(e||{}).get,o=n?v1:x1;return n==="native"&&(n=""),e&&(t?o((Ui[t]&&Ui[t].get||r)(e,t,n,i)):function(a,l,c){return o((Ui[a]&&Ui[a].get||r)(e,a,l,c))})},quickSetter:function(e,t,n){if(e=cs(e),e.length>1){var i=e.map(function(u){return ui.quickSetter(u,t,n)}),r=i.length;return function(u){for(var f=r;f--;)i[f](u)}}e=e[0]||{};var o=Ui[t],a=Xr(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(u){var f=new o;Xa._pt=0,f.init(e,n?u+n:u,Xa,0,[e]),f.render(1,f),Xa._pt&&g0(1,Xa)}:a.set(e,l);return o?c:function(u){return c(e,l,n?u+n:u,a,1)}},quickTo:function(e,t,n){var i,r=ui.to(e,Ki((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,u){return r.resetTo(t,l,c,u)};return o.tween=r,o},isTweening:function(e){return dn.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=No(e.ease,bc.ease)),s1(bc,e||{})},config:function(e){return s1(zi,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,r=e.defaults,o=e.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!Ui[a]&&!$i[a]&&Sc(t+" effect requires "+a+" plugin.")}),kp[t]=function(a,l,c){return n(cs(a),Ki(l||{},r),c)},o&&(li.prototype[t]=function(a,l,c){return this.add(kp[t](a,Ws(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){Nt[e]=No(t)},parseEase:function(e,t){return arguments.length?No(e,t):Nt},getById:function(e){return dn.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new li(e),i,r;for(n.smoothChildTiming=ki(e.smoothChildTiming),dn.remove(n),n._dp=0,n._time=n._tTime=dn._time,i=dn._first;i;)r=i._next,(t||!(!i._dur&&i instanceof En&&i.vars.onComplete===i._targets[0]))&&Vs(n,i,i._start-i._delay),i=r;return Vs(dn,n,0),n},context:function(e,t){return e?new k1(e,t):an},matchMedia:function(e){return new NT(e)},matchMediaRefresh:function(){return Oo.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||Ec()},addEventListener:function(e,t){var n=od[e]||(od[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=od[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:hT,wrapYoyo:dT,distribute:E1,random:R1,snap:A1,normalize:uT,getUnit:Kn,clamp:oT,splitColor:D1,toArray:cs,selector:Zp,mapRange:P1,pipe:lT,unitize:cT,interpolate:fT,shuffle:T1},install:p1,effects:kp,ticker:Bi,updateRoot:li.updateRoot,plugins:Ui,globalTimeline:dn,core:{PropTween:Mi,globals:m1,Tween:En,Timeline:li,Animation:Tc,getCache:Xr,_removeLinkedListItem:gd,reverting:function(){return $n},context:function(e){return e&&an&&(an.data.push(e),e._ctx=an),an},suppressOverwrites:function(e){return Qp=e}}};Si("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return fd[s]=En[s]});Bi.add(li.updateRoot);Xa=fd.to({},{duration:0});var OT=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},FT=function(e,t){var n=e._targets,i,r,o;for(i in t)for(r=n.length;r--;)o=e._ptLookup[r][i],o&&(o=o.d)&&(o._pt&&(o=OT(o,i)),o&&o.modifier&&o.modifier(t[i],e,n[r],i))},Wp=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,r,o){o._onInit=function(a){var l,c;if(Un(r)&&(l={},Si(r,function(u){return l[u]=1}),r=l),t){l={};for(c in r)l[c]=t(r[c]);r=l}FT(a,r)}}}},ui=fd.registerPlugin({name:"attr",init:function(e,t,n,i,r){var o,a,l;this.tween=n;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],i,r,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)$n?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},Wp("roundProps",jp),Wp("modifiers"),Wp("snap",A1))||fd;En.version=li.version=ui.version="3.15.1";f1=1;e0()&&Ka();var UT=Nt.Power0,BT=Nt.Power1,kT=Nt.Power2,zT=Nt.Power3,HT=Nt.Power4,GT=Nt.Linear,VT=Nt.Quad,WT=Nt.Cubic,XT=Nt.Quart,qT=Nt.Quint,YT=Nt.Strong,$T=Nt.Elastic,KT=Nt.Back,ZT=Nt.SteppedEase,jT=Nt.Bounce,JT=Nt.Sine,QT=Nt.Expo,eE=Nt.Circ;var z1,$r,Ja,M0,Go,tE,H1,w0,nE=function(){return typeof window!="undefined"},vr={},Ho=180/Math.PI,Qa=Math.PI/180,ja=Math.atan2,G1=1e8,T0=/([A-Z])/g,iE=/(left|right|width|margin|padding|x)/i,sE=/[\s,\(]\S/,Xs={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},v0=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},rE=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},oE=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},aE=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},lE=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},Z1=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},j1=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},cE=function(e,t,n){return e.style[t]=n},uE=function(e,t,n){return e.style.setProperty(t,n)},hE=function(e,t,n){return e._gsap[t]=n},dE=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},fE=function(e,t,n,i,r){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(r,o)},pE=function(e,t,n,i,r){var o=e._gsap;o[t]=n,o.renderTransform(r,o)},fn="transform",Hi=fn+"Origin",mE=function s(e,t){var n=this,i=this.target,r=i.style,o=i._gsap;if(e in vr&&r){if(this.tfm=this.tfm||{},e!=="transform")e=Xs[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return n.tfm[a]=xr(i,a)}):this.tfm[e]=o.x?o[e]:xr(i,e),e===Hi&&(this.tfm.zOrigin=o.zOrigin);else return Xs.transform.split(",").forEach(function(a){return s.call(n,a,t)});if(this.props.indexOf(fn)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Hi,t,"")),e=fn}(r||t)&&this.props.push(e,t,r[e])},J1=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},gE=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,r,o;for(r=0;r<e.length;r+=3)e[r+1]?e[r+1]===2?t[e[r]](e[r+2]):t[e[r]]=e[r+2]:e[r+2]?n[e[r]]=e[r+2]:n.removeProperty(e[r].substr(0,2)==="--"?e[r]:e[r].replace(T0,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),r=w0(),(!r||!r.isStart)&&!n[fn]&&(J1(n),i.zOrigin&&n[Hi]&&(n[Hi]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Q1=function(e,t){var n={target:e,props:[],revert:gE,save:mE};return e._gsap||ui.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},ex,y0=function(e,t){var n=$r.createElementNS?$r.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):$r.createElement(e);return n&&n.style?n:$r.createElement(e)},Zi=function s(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(T0,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&s(e,el(t)||t,1)||""},V1="O,Moz,ms,Ms,Webkit".split(","),el=function(e,t,n){var i=t||Go,r=i.style,o=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(V1[o]+e in r););return o<0?null:(o===3?"ms":o>=0?V1[o]:"")+e},b0=function(){nE()&&window.document&&(z1=window,$r=z1.document,Ja=$r.documentElement,Go=y0("div")||{style:{}},tE=y0("div"),fn=el(fn),Hi=fn+"Origin",Go.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",ex=!!el("perspective"),w0=ui.core.reverting,M0=1)},W1=function(e){var t=e.ownerSVGElement,n=y0("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),r;i.style.display="block",n.appendChild(i),Ja.appendChild(n);try{r=i.getBBox()}catch{}return n.removeChild(i),Ja.removeChild(n),r},X1=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},tx=function(e){var t,n;try{t=e.getBBox()}catch{t=W1(e),n=1}return t&&(t.width||t.height)||n||(t=W1(e)),t&&!t.width&&!t.x&&!t.y?{x:+X1(e,["x","cx","x1"])||0,y:+X1(e,["y","cy","y1"])||0,width:0,height:0}:t},nx=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&tx(e))},Zr=function(e,t){if(t){var n=e.style,i;t in vr&&t!==Hi&&(t=fn),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(T0,"-$1").toLowerCase())):n.removeAttribute(t)}},Kr=function(e,t,n,i,r,o){var a=new Mi(e._pt,t,n,0,1,o?j1:Z1);return e._pt=a,a.b=i,a.e=r,e._props.push(n),a},q1={deg:1,rad:1,turn:1},_E={grid:1,flex:1},jr=function s(e,t,n,i){var r=parseFloat(n)||0,o=(n+"").trim().substr((r+"").length)||"px",a=Go.style,l=iE.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),f=100,h=i==="px",d=i==="%",p,_,m,g;if(i===o||!r||q1[i]||q1[o])return r;if(o!=="px"&&!h&&(r=s(e,t,n,"px")),g=e.getCTM&&nx(e),(d||o==="%")&&(vr[t]||~t.indexOf("adius")))return p=g?e.getBBox()[l?"width":"height"]:e[u],xn(d?r/p*f:r/100*p);if(a[l?"width":"height"]=f+(h?o:i),_=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,g&&(_=(e.ownerSVGElement||{}).parentNode),(!_||_===$r||!_.appendChild)&&(_=$r.body),m=_._gsap,m&&d&&m.width&&l&&m.time===Bi.time&&!m.uncache)return xn(r/m.width*f);if(d&&(t==="height"||t==="width")){var v=e.style[t];e.style[t]=f+i,p=e[u],v?e.style[t]=v:Zr(e,t)}else(d||o==="%")&&!_E[Zi(_,"display")]&&(a.position=Zi(e,"position")),_===e&&(a.position="static"),_.appendChild(Go),p=Go[u],_.removeChild(Go),a.position="absolute";return l&&d&&(m=Xr(_),m.time=Bi.time,m.width=_[u]),xn(h?p*r/f:p&&r?f/p*r:0)},xr=function(e,t,n,i){var r;return M0||b0(),t in Xs&&t!=="transform"&&(t=Xs[t],~t.indexOf(",")&&(t=t.split(",")[0])),vr[t]&&t!=="transform"?(r=Pc(e,i),r=t!=="transformOrigin"?r[t]:r.svg?r.origin:bd(Zi(e,Hi))+" "+r.zOrigin+"px"):(r=e.style[t],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=yd[t]&&yd[t](e,t,n)||Zi(e,t)||a0(e,t)||(t==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?jr(e,t,r,n)+n:r},xE=function(e,t,n,i){if(!n||n==="none"){var r=el(t,e,1),o=r&&Zi(e,r,1);o&&o!==n?(t=r,n=o):t==="borderColor"&&(n=Zi(e,"borderTopColor"))}var a=new Mi(this._pt,e.style,t,0,1,m0),l=0,c=0,u,f,h,d,p,_,m,g,v,S,y,w;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=Zi(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(_=e.style[t],e.style[t]=i,i=Zi(e,t)||i,_?e.style[t]=_:Zr(e,t)),u=[n,i],c0(u),n=u[0],i=u[1],h=n.match(Fo)||[],w=i.match(Fo)||[],w.length){for(;f=Fo.exec(i);)m=f[0],v=i.substring(l,f.index),p?p=(p+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(p=1),m!==(_=h[c++]||"")&&(d=parseFloat(_)||0,y=_.substr((d+"").length),m.charAt(1)==="="&&(m=Uo(d,m)+y),g=parseFloat(m),S=m.substr((g+"").length),l=Fo.lastIndex-S.length,S||(S=S||zi.units[t]||y,l===i.length&&(i+=S,a.e+=S)),y!==S&&(d=jr(e,t,_,S)||0),a._pt={_next:a._pt,p:v||c===1?v:",",s:d,c:g-d,m:p&&p<4||t==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=t==="display"&&i==="none"?j1:Z1;return n0.test(i)&&(a.e=0),this._pt=a,a},Y1={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},vE=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=Y1[n]||n,t[1]=Y1[i]||i,t.join(" ")},yE=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,r=t.u,o=n._gsap,a,l,c;if(r==="all"||r===!0)i.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)a=r[c],vr[a]&&(l=1,a=a==="transformOrigin"?Hi:fn),Zr(n,a);l&&(Zr(n,fn),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Pc(n,1),o.uncache=1,J1(i)))}},yd={clearProps:function(e,t,n,i,r){if(r.data!=="isFromStart"){var o=e._pt=new Mi(e._pt,t,n,0,0,yE);return o.u=i,o.pr=-10,o.tween=r,e._props.push(n),1}}},Cc=[1,0,0,1,0,0],ix={},sx=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},$1=function(e){var t=Zi(e,fn);return sx(t)?Cc:t.substr(7).match(t0).map(xn)},E0=function(e,t){var n=e._gsap||Xr(e),i=e.style,r=$1(e),o,a,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?Cc:r):(r===Cc&&!e.offsetParent&&e!==Ja&&!n.svg&&(l=i.display,i.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,a=e.nextElementSibling,Ja.appendChild(e)),r=$1(e),l?i.display=l:Zr(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):Ja.removeChild(e))),t&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},S0=function(e,t,n,i,r,o){var a=e._gsap,l=r||E0(e,!0),c=a.xOrigin||0,u=a.yOrigin||0,f=a.xOffset||0,h=a.yOffset||0,d=l[0],p=l[1],_=l[2],m=l[3],g=l[4],v=l[5],S=t.split(" "),y=parseFloat(S[0])||0,w=parseFloat(S[1])||0,M,x,b,R;n?l!==Cc&&(x=d*m-p*_)&&(b=y*(m/x)+w*(-_/x)+(_*v-m*g)/x,R=y*(-p/x)+w*(d/x)-(d*v-p*g)/x,y=b,w=R):(M=tx(e),y=M.x+(~S[0].indexOf("%")?y/100*M.width:y),w=M.y+(~(S[1]||S[0]).indexOf("%")?w/100*M.height:w)),i||i!==!1&&a.smooth?(g=y-c,v=w-u,a.xOffset=f+(g*d+v*_)-g,a.yOffset=h+(g*p+v*m)-v):a.xOffset=a.yOffset=0,a.xOrigin=y,a.yOrigin=w,a.smooth=!!i,a.origin=t,a.originIsAbsolute=!!n,e.style[Hi]="0px 0px",o&&(Kr(o,a,"xOrigin",c,y),Kr(o,a,"yOrigin",u,w),Kr(o,a,"xOffset",f,a.xOffset),Kr(o,a,"yOffset",h,a.yOffset)),e.setAttribute("data-svg-origin",y+" "+w)},Pc=function(e,t){var n=e._gsap||new u0(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,r=n.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=Zi(e,Hi)||"0",u,f,h,d,p,_,m,g,v,S,y,w,M,x,b,R,A,D,L,O,P,F,z,H,j,G,I,Q,_e,Be,$,he;return u=f=h=_=m=g=v=S=y=0,d=p=1,n.svg=!!(e.getCTM&&nx(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[fn]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[fn]!=="none"?l[fn]:"")),i.scale=i.rotate=i.translate="none"),x=E0(e,n.svg),n.svg&&(n.uncache?(j=e.getBBox(),c=n.xOrigin-j.x+"px "+(n.yOrigin-j.y)+"px",H=""):H=!t&&e.getAttribute("data-svg-origin"),S0(e,H||c,!!H||n.originIsAbsolute,n.smooth!==!1,x)),w=n.xOrigin||0,M=n.yOrigin||0,x!==Cc&&(D=x[0],L=x[1],O=x[2],P=x[3],u=F=x[4],f=z=x[5],x.length===6?(d=Math.sqrt(D*D+L*L),p=Math.sqrt(P*P+O*O),_=D||L?ja(L,D)*Ho:0,v=O||P?ja(O,P)*Ho+_:0,v&&(p*=Math.abs(Math.cos(v*Qa))),n.svg&&(u-=w-(w*D+M*O),f-=M-(w*L+M*P))):(he=x[6],Be=x[7],I=x[8],Q=x[9],_e=x[10],$=x[11],u=x[12],f=x[13],h=x[14],b=ja(he,_e),m=b*Ho,b&&(R=Math.cos(-b),A=Math.sin(-b),H=F*R+I*A,j=z*R+Q*A,G=he*R+_e*A,I=F*-A+I*R,Q=z*-A+Q*R,_e=he*-A+_e*R,$=Be*-A+$*R,F=H,z=j,he=G),b=ja(-O,_e),g=b*Ho,b&&(R=Math.cos(-b),A=Math.sin(-b),H=D*R-I*A,j=L*R-Q*A,G=O*R-_e*A,$=P*A+$*R,D=H,L=j,O=G),b=ja(L,D),_=b*Ho,b&&(R=Math.cos(b),A=Math.sin(b),H=D*R+L*A,j=F*R+z*A,L=L*R-D*A,z=z*R-F*A,D=H,F=j),m&&Math.abs(m)+Math.abs(_)>359.9&&(m=_=0,g=180-g),d=xn(Math.sqrt(D*D+L*L+O*O)),p=xn(Math.sqrt(z*z+he*he)),b=ja(F,z),v=Math.abs(b)>2e-4?b*Ho:0,y=$?1/($<0?-$:$):0),n.svg&&(H=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!sx(Zi(e,fn)),H&&e.setAttribute("transform",H))),Math.abs(v)>90&&Math.abs(v)<270&&(r?(d*=-1,v+=_<=0?180:-180,_+=_<=0?180:-180):(p*=-1,v+=v<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=f-((n.yPercent=f&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-f)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=h+o,n.scaleX=xn(d),n.scaleY=xn(p),n.rotation=xn(_)+a,n.rotationX=xn(m)+a,n.rotationY=xn(g)+a,n.skewX=v+a,n.skewY=S+a,n.transformPerspective=y+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[Hi]=bd(c)),n.xOffset=n.yOffset=0,n.force3D=zi.force3D,n.renderTransform=n.svg?SE:ex?rx:bE,n.uncache=0,n},bd=function(e){return(e=e.split(" "))[0]+" "+e[1]},x0=function(e,t,n){var i=Kn(t);return xn(parseFloat(t)+parseFloat(jr(e,"x",n+"px",i)))+i},bE=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,rx(e,t)},ko="0deg",Rc="0px",zo=") ",rx=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,f=n.rotationX,h=n.skewX,d=n.skewY,p=n.scaleX,_=n.scaleY,m=n.transformPerspective,g=n.force3D,v=n.target,S=n.zOrigin,y="",w=g==="auto"&&e&&e!==1||g===!0;if(S&&(f!==ko||u!==ko)){var M=parseFloat(u)*Qa,x=Math.sin(M),b=Math.cos(M),R;M=parseFloat(f)*Qa,R=Math.cos(M),o=x0(v,o,x*R*-S),a=x0(v,a,-Math.sin(M)*-S),l=x0(v,l,b*R*-S+S)}m!==Rc&&(y+="perspective("+m+zo),(i||r)&&(y+="translate("+i+"%, "+r+"%) "),(w||o!==Rc||a!==Rc||l!==Rc)&&(y+=l!==Rc||w?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+zo),c!==ko&&(y+="rotate("+c+zo),u!==ko&&(y+="rotateY("+u+zo),f!==ko&&(y+="rotateX("+f+zo),(h!==ko||d!==ko)&&(y+="skew("+h+", "+d+zo),(p!==1||_!==1)&&(y+="scale("+p+", "+_+zo),v.style[fn]=y||"translate(0, 0)"},SE=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,f=n.scaleX,h=n.scaleY,d=n.target,p=n.xOrigin,_=n.yOrigin,m=n.xOffset,g=n.yOffset,v=n.forceCSS,S=parseFloat(o),y=parseFloat(a),w,M,x,b,R;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=Qa,c*=Qa,w=Math.cos(l)*f,M=Math.sin(l)*f,x=Math.sin(l-c)*-h,b=Math.cos(l-c)*h,c&&(u*=Qa,R=Math.tan(c-u),R=Math.sqrt(1+R*R),x*=R,b*=R,u&&(R=Math.tan(u),R=Math.sqrt(1+R*R),w*=R,M*=R)),w=xn(w),M=xn(M),x=xn(x),b=xn(b)):(w=f,b=h,M=x=0),(S&&!~(o+"").indexOf("px")||y&&!~(a+"").indexOf("px"))&&(S=jr(d,"x",o,"px"),y=jr(d,"y",a,"px")),(p||_||m||g)&&(S=xn(S+p-(p*w+_*x)+m),y=xn(y+_-(p*M+_*b)+g)),(i||r)&&(R=d.getBBox(),S=xn(S+i/100*R.width),y=xn(y+r/100*R.height)),R="matrix("+w+","+M+","+x+","+b+","+S+","+y+")",d.setAttribute("transform",R),v&&(d.style[fn]=R)},ME=function(e,t,n,i,r){var o=360,a=Un(r),l=parseFloat(r)*(a&&~r.indexOf("rad")?Ho:1),c=l-i,u=i+c+"deg",f,h;return a&&(f=r.split("_")[1],f==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),f==="cw"&&c<0?c=(c+o*G1)%o-~~(c/o)*o:f==="ccw"&&c>0&&(c=(c-o*G1)%o-~~(c/o)*o)),e._pt=h=new Mi(e._pt,t,n,i,c,rE),h.e=u,h.u="deg",e._props.push(n),h},K1=function(e,t){for(var n in t)e[n]=t[n];return e},wE=function(e,t,n){var i=K1({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,f,h,d,p;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[fn]=t,a=Pc(n,1),Zr(n,fn),n.setAttribute("transform",c)):(c=getComputedStyle(n)[fn],o[fn]=t,a=Pc(n,1),o[fn]=c);for(l in vr)c=i[l],u=a[l],c!==u&&r.indexOf(l)<0&&(d=Kn(c),p=Kn(u),f=d!==p?jr(n,l,c,p):parseFloat(c),h=parseFloat(u),e._pt=new Mi(e._pt,a,l,f,h-f,v0),e._pt.u=p||0,e._props.push(l));K1(a,i)};Si("padding,margin,Width,Radius",function(s,e){var t="Top",n="Right",i="Bottom",r="Left",o=(e<3?[t,n,i,r]:[t+r,t+n,i+n,i+r]).map(function(a){return e<2?s+a:"border"+a+s});yd[e>1?"border"+s:s]=function(a,l,c,u,f){var h,d;if(arguments.length<4)return h=o.map(function(p){return xr(a,p,c)}),d=h.join(" "),d.split(h[0]).length===5?h[0]:d;h=(u+"").split(" "),d={},o.forEach(function(p,_){return d[p]=h[_]=h[_]||h[(_-1)/2|0]}),a.init(l,d,f)}});var A0={name:"css",register:b0,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,r){var o=this._props,a=e.style,l=n.vars.startAt,c,u,f,h,d,p,_,m,g,v,S,y,w,M,x,b,R;M0||b0(),this.styles=this.styles||Q1(e),b=this.styles.props,this.tween=n;for(_ in t)if(_!=="autoRound"&&(u=t[_],!(Ui[_]&&d0(_,t,n,i,e,r)))){if(d=typeof u,p=yd[_],d==="function"&&(u=u.call(n,i,e,r),d=typeof u),d==="string"&&~u.indexOf("random(")&&(u=Za(u)),p)p(this,e,_,u,n)&&(x=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(_)+"").trim(),u+="",gr.lastIndex=0,gr.test(c)||(m=Kn(c),g=Kn(u),g?m!==g&&(c=jr(e,_,c,g)+g):m&&(u+=m)),this.add(a,"setProperty",c,u,i,r,0,0,_),o.push(_),b.push(_,0,a[_]);else if(d!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,i,e,r):l[_],Un(c)&&~c.indexOf("random(")&&(c=Za(c)),Kn(c+"")||c==="auto"||(c+=zi.units[_]||Kn(xr(e,_))||""),(c+"").charAt(1)==="="&&(c=xr(e,_))):c=xr(e,_),h=parseFloat(c),v=d==="string"&&u.charAt(1)==="="&&u.substr(0,2),v&&(u=u.substr(2)),f=parseFloat(u),_ in Xs&&(_==="autoAlpha"&&(h===1&&xr(e,"visibility")==="hidden"&&f&&(h=0),b.push("visibility",0,a.visibility),Kr(this,a,"visibility",h?"inherit":"hidden",f?"inherit":"hidden",!f)),_!=="scale"&&_!=="transform"&&(_=Xs[_],~_.indexOf(",")&&(_=_.split(",")[0]))),S=_ in vr,S){if(this.styles.save(_),R=u,d==="string"&&u.substring(0,6)==="var(--"){if(u=Zi(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var A=e.style.perspective;e.style.perspective=u,u=Zi(e,"perspective"),A?e.style.perspective=A:Zr(e,"perspective")}f=parseFloat(u)}if(y||(w=e._gsap,w.renderTransform&&!t.parseTransform||Pc(e,t.parseTransform),M=t.smoothOrigin!==!1&&w.smooth,y=this._pt=new Mi(this._pt,a,fn,0,1,w.renderTransform,w,0,-1),y.dep=1),_==="scale")this._pt=new Mi(this._pt,w,"scaleY",w.scaleY,(v?Uo(w.scaleY,v+f):f)-w.scaleY||0,v0),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){b.push(Hi,0,a[Hi]),u=vE(u),w.svg?S0(e,u,0,M,0,this):(g=parseFloat(u.split(" ")[2])||0,g!==w.zOrigin&&Kr(this,w,"zOrigin",w.zOrigin,g),Kr(this,a,_,bd(c),bd(u)));continue}else if(_==="svgOrigin"){S0(e,u,1,M,0,this);continue}else if(_ in ix){ME(this,w,_,h,v?Uo(h,v+u):u);continue}else if(_==="smoothOrigin"){Kr(this,w,"smooth",w.smooth,u);continue}else if(_==="force3D"){w[_]=u;continue}else if(_==="transform"){wE(this,u,e);continue}}else _ in a||(_=el(_)||_);if(S||(f||f===0)&&(h||h===0)&&!sE.test(u)&&_ in a)m=(c+"").substr((h+"").length),f||(f=0),g=Kn(u)||(_ in zi.units?zi.units[_]:m),m!==g&&(h=jr(e,_,c,g)),this._pt=new Mi(this._pt,S?w:a,_,h,(v?Uo(h,v+f):f)-h,!S&&(g==="px"||_==="zIndex")&&t.autoRound!==!1?lE:v0),this._pt.u=g||0,S&&R!==u?(this._pt.b=c,this._pt.e=R,this._pt.r=aE):m!==g&&g!=="%"&&(this._pt.b=c,this._pt.r=oE);else if(_ in a)xE.call(this,e,_,c,v?v+u:u);else if(_ in e)this.add(e,_,c||e[_],v?v+u:u,i,r);else if(_!=="parseTransform"){md(_,u);continue}S||(_ in a?b.push(_,0,a[_]):typeof e[_]=="function"?b.push(_,2,e[_]()):b.push(_,1,c||e[_])),o.push(_)}}x&&_0(this)},render:function(e,t){if(t.tween._time||!w0())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:xr,aliases:Xs,getSetter:function(e,t,n){var i=Xs[t];return i&&i.indexOf(",")<0&&(t=i),t in vr&&t!==Hi&&(e._gsap.x||xr(e,"x"))?n&&H1===n?t==="scale"?dE:hE:(H1=n||{})&&(t==="scale"?fE:pE):e.style&&!pd(e.style[t])?cE:~t.indexOf("-")?uE:vd(e,t)},core:{_removeProperty:Zr,_getMatrix:E0}};ui.utils.checkPrefix=el;ui.core.getStyleSaver=Q1;(function(s,e,t,n){var i=Si(s+","+e+","+t,function(r){vr[r]=1});Si(e,function(r){zi.units[r]="deg",ix[r]=1}),Xs[i[13]]=s+","+e,Si(n,function(r){var o=r.split(":");Xs[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Si("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){zi.units[s]="px"});ui.registerPlugin(A0);var Ut=ui.registerPlugin(A0)||ui,e5=Ut.core.Tween;function ox(s,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(s,n.key,n)}}function TE(s,e,t){return e&&ox(s.prototype,e),t&&ox(s,t),s}var Zn,wd,EE,Gi,Jr,Qr,nl,lx,Vo,il,cx,yr,Ps,ux,hx=function(){return Zn||typeof window!="undefined"&&(Zn=window.gsap)&&Zn.registerPlugin&&Zn},dx=1,tl=[],Mt=[],Is=[],Lc=Date.now,R0=function(e,t){return t},AE=function(){var e=il.core,t=e.bridge||{},n=e._scrollers,i=e._proxies;n.push.apply(n,Mt),i.push.apply(i,Is),Mt=n,Is=i,R0=function(o,a){return t[o](a)}},Sr=function(e,t){return~Is.indexOf(e)&&Is[Is.indexOf(e)+1][t]},Dc=function(e){return!!~cx.indexOf(e)},Ti=function(e,t,n,i,r){return e.addEventListener(t,n,{passive:i!==!1,capture:!!r})},wi=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},Sd="scrollLeft",Md="scrollTop",C0=function(){return yr&&yr.isPressed||Mt.cache++},Td=function(e,t){var n=function i(r){if(r||r===0){dx&&Gi.history.scrollRestoration!=="manual"&&(Gi.history.scrollRestoration="manual");var o=yr&&yr.isPressed;r=i.v=Math.round(r)||(yr&&yr.iOS?1:0),e(r),i.cacheID=Mt.cache,o&&R0("ss",r)}else(t||Mt.cache!==i.cacheID||R0("ref"))&&(i.cacheID=Mt.cache,i.v=e());return i.v+i.offset};return n.offset=0,e&&n},hi={s:Sd,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Td(function(s){return arguments.length?Gi.scrollTo(s,Pn.sc()):Gi.pageXOffset||Jr[Sd]||Qr[Sd]||nl[Sd]||0})},Pn={s:Md,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:hi,sc:Td(function(s){return arguments.length?Gi.scrollTo(hi.sc(),s):Gi.pageYOffset||Jr[Md]||Qr[Md]||nl[Md]||0})},Ei=function(e,t){return(t&&t._ctx&&t._ctx.selector||Zn.utils.toArray)(e)[0]||(typeof e=="string"&&Zn.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},RE=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},br=function(e,t){var n=t.s,i=t.sc;Dc(e)&&(e=Jr.scrollingElement||Qr);var r=Mt.indexOf(e),o=i===Pn.sc?1:2;!~r&&(r=Mt.push(e)-1),Mt[r+o]||Ti(e,"scroll",C0);var a=Mt[r+o],l=a||(Mt[r+o]=Td(Sr(e,n),!0)||(Dc(e)?i:Td(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,a||(l.smooth=Zn.getProperty(e,"scrollBehavior")==="smooth"),l},Ed=function(e,t,n){var i=e,r=e,o=Lc(),a=o,l=t||50,c=Math.max(500,l*3),u=function(p,_){var m=Lc();_||m-o>l?(r=i,i=p,a=o,o=m):n?i+=p:i=r+(p-r)/(m-a)*(o-a)},f=function(){r=i=n?0:i,a=o=0},h=function(p){var _=a,m=r,g=Lc();return(p||p===0)&&p!==i&&u(p),o===a||g-a>c?0:(i+(n?m:-m))/((n?g:o)-_)*1e3};return{update:u,reset:f,getVelocity:h}},Ic=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},ax=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},fx=function(){il=Zn.core.globals().ScrollTrigger,il&&il.core&&AE()},px=function(e){return Zn=e||hx(),!wd&&Zn&&typeof document!="undefined"&&document.body&&(Gi=window,Jr=document,Qr=Jr.documentElement,nl=Jr.body,cx=[Gi,Jr,Qr,nl],EE=Zn.utils.clamp,ux=Zn.core.context||function(){},Vo="onpointerenter"in nl?"pointer":"mouse",lx=vn.isTouch=Gi.matchMedia&&Gi.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Gi||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Ps=vn.eventTypes=("ontouchstart"in Qr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Qr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return dx=0},500),wd=1),il||fx(),wd};hi.op=Pn;Mt.cache=0;var vn=(function(){function s(t){this.init(t)}var e=s.prototype;return e.init=function(n){wd||px(Zn)||console.warn("Please gsap.registerPlugin(Observer)"),il||fx();var i=n.tolerance,r=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,f=n.onStop,h=n.onStopDelay,d=n.ignore,p=n.wheelSpeed,_=n.event,m=n.onDragStart,g=n.onDragEnd,v=n.onDrag,S=n.onPress,y=n.onRelease,w=n.onRight,M=n.onLeft,x=n.onUp,b=n.onDown,R=n.onChangeX,A=n.onChangeY,D=n.onChange,L=n.onToggleX,O=n.onToggleY,P=n.onHover,F=n.onHoverEnd,z=n.onMove,H=n.ignoreCheck,j=n.isNormalizer,G=n.onGestureStart,I=n.onGestureEnd,Q=n.onWheel,_e=n.onEnable,Be=n.onDisable,$=n.onClick,he=n.scrollSpeed,Se=n.capture,Ae=n.allowClicks,me=n.lockAxis,ke=n.onLockAxis;this.target=a=Ei(a)||Qr,this.vars=n,d&&(d=Zn.utils.toArray(d)),i=i||1e-9,r=r||0,p=p||1,he=he||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(Gi.getComputedStyle(nl).lineHeight)||22);var Dt,Le,et,Fe,We,yt,pt,Z=this,q=0,fe=0,nt=n.passive||!u&&n.passive!==!1,tt=br(a,hi),bt=br(a,Pn),wt=tt(),B=bt(),xt=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Ps[0]==="pointerdown",mt=Dc(a),ze=a.ownerDocument||Jr,ae=[0,0,0],Tt=[0,0,0],Xe=0,it=function(){return Xe=Lc()},C=function(Me,re){return(Z.event=Me)&&d&&RE(Me.target,d)||re&&xt&&Me.pointerType!=="touch"||H&&H(Me,re)},E=function(){Z._vx.reset(),Z._vy.reset(),Le.pause(),f&&f(Z)},W=function(){var Me=Z.deltaX=ax(ae),re=Z.deltaY=ax(Tt),ne=Math.abs(Me)>=i,Te=Math.abs(re)>=i;D&&(ne||Te)&&D(Z,Me,re,ae,Tt),ne&&(w&&Z.deltaX>0&&w(Z),M&&Z.deltaX<0&&M(Z),R&&R(Z),L&&Z.deltaX<0!=q<0&&L(Z),q=Z.deltaX,ae[0]=ae[1]=ae[2]=0),Te&&(b&&Z.deltaY>0&&b(Z),x&&Z.deltaY<0&&x(Z),A&&A(Z),O&&Z.deltaY<0!=fe<0&&O(Z),fe=Z.deltaY,Tt[0]=Tt[1]=Tt[2]=0),(Fe||et)&&(z&&z(Z),et&&(m&&et===1&&m(Z),v&&v(Z),et=0),Fe=!1),yt&&!(yt=!1)&&ke&&ke(Z),We&&(Q(Z),We=!1),Dt=0},le=function(Me,re,ne){ae[ne]+=Me,Tt[ne]+=re,Z._vx.update(Me),Z._vy.update(re),c?Dt||(Dt=requestAnimationFrame(W)):W()},se=function(Me,re){me&&!pt&&(Z.axis=pt=Math.abs(Me)>Math.abs(re)?"x":"y",yt=!0),pt!=="y"&&(ae[2]+=Me,Z._vx.update(Me,!0)),pt!=="x"&&(Tt[2]+=re,Z._vy.update(re,!0)),c?Dt||(Dt=requestAnimationFrame(W)):W()},xe=function(Me){if(!C(Me,1)){Me=Ic(Me,u);var re=Me.clientX,ne=Me.clientY,Te=re-Z.x,ie=ne-Z.y,De=Z.isDragging;Z.x=re,Z.y=ne,(De||(Te||ie)&&(Math.abs(Z.startX-re)>=r||Math.abs(Z.startY-ne)>=r))&&(et||(et=De?2:1),De||(Z.isDragging=!0),se(Te,ie))}},ve=Z.onPress=function(ce){C(ce,1)||ce&&ce.button||(Z.axis=pt=null,Le.pause(),Z.isPressed=!0,ce=Ic(ce),q=fe=0,Z.startX=Z.x=ce.clientX,Z.startY=Z.y=ce.clientY,Z._vx.reset(),Z._vy.reset(),Ti(j?a:ze,Ps[1],xe,nt,!0),Z.deltaX=Z.deltaY=0,S&&S(Z))},X=Z.onRelease=function(ce){if(!C(ce,1)){wi(j?a:ze,Ps[1],xe,!0);var Me=!isNaN(Z.y-Z.startY),re=Z.isDragging,ne=re&&(Math.abs(Z.x-Z.startX)>3||Math.abs(Z.y-Z.startY)>3),Te=Ic(ce);!ne&&Me&&(Z._vx.reset(),Z._vy.reset(),u&&Ae&&Zn.delayedCall(.08,function(){if(Lc()-Xe>300&&!ce.defaultPrevented){if(ce.target.click)ce.target.click();else if(ze.createEvent){var ie=ze.createEvent("MouseEvents");ie.initMouseEvent("click",!0,!0,Gi,1,Te.screenX,Te.screenY,Te.clientX,Te.clientY,!1,!1,!1,!1,0,null),ce.target.dispatchEvent(ie)}}})),Z.isDragging=Z.isGesturing=Z.isPressed=!1,f&&re&&!j&&Le.restart(!0),et&&W(),g&&re&&g(Z),y&&y(Z,ne)}},te=function(Me){return Me.touches&&Me.touches.length>1&&(Z.isGesturing=!0)&&G(Me,Z.isDragging)},ge=function(){return(Z.isGesturing=!1)||I(Z)},N=function(Me){if(!C(Me)){var re=tt(),ne=bt();le((re-wt)*he,(ne-B)*he,1),wt=re,B=ne,f&&Le.restart(!0)}},ee=function(Me){if(!C(Me)){Me=Ic(Me,u),Q&&(We=!0);var re=(Me.deltaMode===1?l:Me.deltaMode===2?Gi.innerHeight:1)*p;le(Me.deltaX*re,Me.deltaY*re,0),f&&!j&&Le.restart(!0)}},J=function(Me){if(!C(Me)){var re=Me.clientX,ne=Me.clientY,Te=re-Z.x,ie=ne-Z.y;Z.x=re,Z.y=ne,Fe=!0,f&&Le.restart(!0),(Te||ie)&&se(Te,ie)}},be=function(Me){Z.event=Me,P(Z)},de=function(Me){Z.event=Me,F(Z)},pe=function(Me){return C(Me)||Ic(Me,u)&&$(Z)};Le=Z._dc=Zn.delayedCall(h||.25,E).pause(),Z.deltaX=Z.deltaY=0,Z._vx=Ed(0,50,!0),Z._vy=Ed(0,50,!0),Z.scrollX=tt,Z.scrollY=bt,Z.isDragging=Z.isGesturing=Z.isPressed=!1,ux(this),Z.enable=function(ce){return Z.isEnabled||(Ti(mt?ze:a,"scroll",C0),o.indexOf("scroll")>=0&&Ti(mt?ze:a,"scroll",N,nt,Se),o.indexOf("wheel")>=0&&Ti(a,"wheel",ee,nt,Se),(o.indexOf("touch")>=0&&lx||o.indexOf("pointer")>=0)&&(Ti(a,Ps[0],ve,nt,Se),Ti(ze,Ps[2],X),Ti(ze,Ps[3],X),Ae&&Ti(a,"click",it,!0,!0),$&&Ti(a,"click",pe),G&&Ti(ze,"gesturestart",te),I&&Ti(ze,"gestureend",ge),P&&Ti(a,Vo+"enter",be),F&&Ti(a,Vo+"leave",de),z&&Ti(a,Vo+"move",J)),Z.isEnabled=!0,Z.isDragging=Z.isGesturing=Z.isPressed=Fe=et=!1,Z._vx.reset(),Z._vy.reset(),wt=tt(),B=bt(),ce&&ce.type&&ve(ce),_e&&_e(Z)),Z},Z.disable=function(){Z.isEnabled&&(tl.filter(function(ce){return ce!==Z&&Dc(ce.target)}).length||wi(mt?ze:a,"scroll",C0),Z.isPressed&&(Z._vx.reset(),Z._vy.reset(),wi(j?a:ze,Ps[1],xe,!0)),wi(mt?ze:a,"scroll",N,Se),wi(a,"wheel",ee,Se),wi(a,Ps[0],ve,Se),wi(ze,Ps[2],X),wi(ze,Ps[3],X),wi(a,"click",it,!0),wi(a,"click",pe),wi(ze,"gesturestart",te),wi(ze,"gestureend",ge),wi(a,Vo+"enter",be),wi(a,Vo+"leave",de),wi(a,Vo+"move",J),Z.isEnabled=Z.isPressed=Z.isDragging=!1,Be&&Be(Z))},Z.kill=Z.revert=function(){Z.disable();var ce=tl.indexOf(Z);ce>=0&&tl.splice(ce,1),yr===Z&&(yr=0)},tl.push(Z),j&&Dc(a)&&(yr=Z),Z.enable(_)},TE(s,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),s})();vn.version="3.15.1";vn.create=function(s){return new vn(s)};vn.register=px;vn.getAll=function(){return tl.slice()};vn.getById=function(s){return tl.filter(function(e){return e.vars.id===s})[0]};hx()&&Zn.registerPlugin(vn);var Ve,al,Rt,Vt,Qi,Gt,V0,Gd,qc,zc,Oc,Ad,di,Xd,F0,Ri,mx,gx,ll,Lx,P0,Dx,Ai,U0,Nx,Ox,eo,B0,W0,cl,X0,to,k0,I0,Rd=1,fi=Date.now,L0=fi(),ds=0,Fc=0,_x=function(e,t,n){var i=Ji(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=i,i?e.substr(6,e.length-7):e},xx=function(e,t){return t&&(!Ji(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},CE=function s(){return Fc&&requestAnimationFrame(s)},vx=function(){return Xd=1},yx=function(){return Xd=0},qs=function(e){return e},Uc=function(e){return Math.round(e*1e5)/1e5||0},Fx=function(){return typeof window!="undefined"},Ux=function(){return Ve||Fx()&&(Ve=window.gsap)&&Ve.registerPlugin&&Ve},Ko=function(e){return!!~V0.indexOf(e)},Bx=function(e){return(e==="Height"?X0:Rt["inner"+e])||Qi["client"+e]||Gt["client"+e]},kx=function(e){return Sr(e,"getBoundingClientRect")||(Ko(e)?function(){return Hd.width=Rt.innerWidth,Hd.height=X0,Hd}:function(){return Mr(e)})},PE=function(e,t,n){var i=n.d,r=n.d2,o=n.a;return(o=Sr(e,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(t?Bx(r):e["client"+r])||0}},IE=function(e,t){return!t||~Is.indexOf(e)?kx(e):function(){return Hd}},Ys=function(e,t){var n=t.s,i=t.d2,r=t.d,o=t.a;return Math.max(0,(n="scroll"+i)&&(o=Sr(e,n))?o()-kx(e)()[r]:Ko(e)?(Qi[n]||Gt[n])-Bx(i):e[n]-e["offset"+i])},Cd=function(e,t){for(var n=0;n<ll.length;n+=3)(!t||~t.indexOf(ll[n+1]))&&e(ll[n],ll[n+1],ll[n+2])},Ji=function(e){return typeof e=="string"},pi=function(e){return typeof e=="function"},Bc=function(e){return typeof e=="number"},Wo=function(e){return typeof e=="object"},Nc=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},sl=function(e,t,n){if(e.enabled){var i=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);i&&i.totalTime&&(e.callbackAnimation=i)}},rl=Math.abs,zx="left",Hx="top",q0="right",Y0="bottom",qo="width",Yo="height",Hc="Right",Gc="Left",Vc="Top",Wc="Bottom",In="padding",us="margin",hl="Width",$0="Height",Bn="px",hs=function(e){return Rt.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},LE=function(e){var t=hs(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},bx=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Mr=function(e,t){var n=t&&hs(e)[F0]!=="matrix(1, 0, 0, 1, 0, 0)"&&Ve.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},Vd=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},Gx=function(e){var t=[],n=e.labels,i=e.duration(),r;for(r in n)t.push(n[r]/i);return t},DE=function(e){return function(t){return Ve.utils.snap(Gx(e),t)}},K0=function(e){var t=Ve.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(i,r){return i-r});return n?function(i,r,o){o===void 0&&(o=.001);var a;if(!r)return t(i);if(r>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,r,o){o===void 0&&(o=.001);var a=t(i);return!r||Math.abs(a-i)<o||a-i<0==r<0?a:t(r<0?i-e:i+e)}},NE=function(e){return function(t,n){return K0(Gx(e))(t,n.direction)}},Pd=function(e,t,n,i){return n.split(",").forEach(function(r){return e(t,r,i)})},Wn=function(e,t,n,i,r){return e.addEventListener(t,n,{passive:!i,capture:!!r})},Vn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},Id=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},Sx={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Ld={toggleActions:"play",anticipatePin:0},Wd={top:0,left:0,center:.5,bottom:1,right:1},Ud=function(e,t){if(Ji(e)){var n=e.indexOf("="),i=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(i*=t/100),e=e.substr(0,n-1)),e=i+(e in Wd?Wd[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},Dd=function(e,t,n,i,r,o,a,l){var c=r.startColor,u=r.endColor,f=r.fontSize,h=r.indent,d=r.fontWeight,p=Vt.createElement("div"),_=Ko(n)||Sr(n,"pinType")==="fixed",m=e.indexOf("scroller")!==-1,g=_?Gt:n.tagName==="IFRAME"?n.contentDocument.body:n,v=e.indexOf("start")!==-1,S=v?c:u,y="border-color:"+S+";font-size:"+f+";color:"+S+";font-weight:"+d+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return y+="position:"+((m||l)&&_?"fixed;":"absolute;"),(m||l||!_)&&(y+=(i===Pn?q0:Y0)+":"+(o+parseFloat(h))+"px;"),a&&(y+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),p._isStart=v,p.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),p.style.cssText=y,p.innerText=t||t===0?e+"-"+t:e,g.children[0]?g.insertBefore(p,g.children[0]):g.appendChild(p),p._offset=p["offset"+i.op.d2],Bd(p,0,i,v),p},Bd=function(e,t,n,i){var r={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];e._isFlipped=i,r[n.a+"Percent"]=i?-100:0,r[n.a]=i?"1px":0,r["border"+o+hl]=1,r["border"+a+hl]=0,r[n.p]=t+"px",Ve.set(e,r)},At=[],z0={},Yc,Mx=function(){return fi()-ds>34&&(Yc||(Yc=requestAnimationFrame(wr)))},ol=function(){(!Ai||!Ai.isPressed||Ai.startX>Gt.clientWidth)&&(Mt.cache++,Ai?Yc||(Yc=requestAnimationFrame(wr)):wr(),ds||jo("scrollStart"),ds=fi())},D0=function(){Ox=Rt.innerWidth,Nx=Rt.innerHeight},kc=function(e){Mt.cache++,(e===!0||!di&&!Dx&&!Vt.fullscreenElement&&!Vt.webkitFullscreenElement&&(!U0||Ox!==Rt.innerWidth||Math.abs(Rt.innerHeight-Nx)>Rt.innerHeight*.25))&&Gd.restart(!0)},Zo={},OE=[],Vx=function s(){return Vn(ft,"scrollEnd",s)||Xo(!0)},jo=function(e){return Zo[e]&&Zo[e].map(function(t){return t()})||OE},ji=[],Wx=function(e){for(var t=0;t<ji.length;t+=5)(!e||ji[t+4]&&ji[t+4].query===e)&&(ji[t].style.cssText=ji[t+1],ji[t].getBBox&&ji[t].setAttribute("transform",ji[t+2]||""),ji[t+3].uncache=1)},Xx=function(){Mt.cache++,Mt.forEach(function(e){return pi(e)&&(e.rec=e())})},Z0=function(e,t){var n;for(Ri=0;Ri<At.length;Ri++)n=At[Ri],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));to=!0,t&&Wx(t),t||jo("revert")},qx=function(e,t){Mt.cache++,(t||!Ci)&&Mt.forEach(function(n){return pi(n)&&n.cacheID++&&(n.rec=0)}),Ji(e)&&(W0=e,Rt.history.scrollRestoration!==e&&(Rt.history.scrollRestoration=e))},Ci,$o=0,wx,FE=function(){if(wx!==$o){var e=wx=$o;requestAnimationFrame(function(){return e===$o&&Xo(!0)})}},Yx=function(){Gt.appendChild(cl),X0=!Ai&&cl.offsetHeight||Rt.innerHeight,Gt.removeChild(cl)},Tx=function(e){return qc(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},Xo=function(e,t){if(Qi=Vt.documentElement,Gt=Vt.body,V0=[Rt,Vt,Qi,Gt],ds&&!e&&!to){Wn(ft,"scrollEnd",Vx);return}Yx(),Ci=ft.isRefreshing=!0,to||Xx();var n=jo("refreshInit");Lx&&ft.sort(),t||Z0(),Mt.forEach(function(i){pi(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),At.slice(0).forEach(function(i){return i.refresh()}),to=!1,At.forEach(function(i){if(i._subPinOffset&&i.pin){var r=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[r];i.revert(!0,1),i.adjustPinSpacing(i.pin[r]-o),i.refresh()}}),k0=1,Tx(!0),At.forEach(function(i){var r=Ys(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>r,a=i._startClamp&&i.start>=r;(o||a)&&i.setPositions(a?r-1:i.start,o?Math.max(a?r:i.start+1,r):i.end,!0)}),Tx(!1),k0=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),Mt.forEach(function(i){pi(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),qx(W0,1),Gd.pause(),$o++,Ci=2,wr(2),At.forEach(function(i){return pi(i.vars.onRefresh)&&i.vars.onRefresh(i)}),Ci=ft.isRefreshing=!1,jo("refresh")},H0=0,kd=1,Xc,wr=function(e){if(e===2||!Ci&&!to){ft.isUpdating=!0,Xc&&Xc.update(0);var t=At.length,n=fi(),i=n-L0>=50,r=t&&At[0].scroll();if(kd=H0>r?-1:1,Ci||(H0=r),i&&(ds&&!Xd&&n-ds>200&&(ds=0,jo("scrollEnd")),Oc=L0,L0=n),kd<0){for(Ri=t;Ri-- >0;)At[Ri]&&At[Ri].update(0,i);kd=1}else for(Ri=0;Ri<t;Ri++)At[Ri]&&At[Ri].update(0,i);ft.isUpdating=!1}Yc=0},G0=[zx,Hx,Y0,q0,us+Wc,us+Hc,us+Vc,us+Gc,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],zd=G0.concat([qo,Yo,"boxSizing","max"+hl,"max"+$0,"position",us,In,In+Vc,In+Hc,In+Wc,In+Gc]),UE=function(e,t,n){ul(n);var i=e._gsap;if(i.spacerIsNative)ul(i.spacerState);else if(e._gsap.swappedIn){var r=t.parentNode;r&&(r.insertBefore(e,t),r.removeChild(t))}e._gsap.swappedIn=!1},N0=function(e,t,n,i){if(!e._gsap.swappedIn){for(var r=G0.length,o=t.style,a=e.style,l;r--;)l=G0[r],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[Y0]=a[q0]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[qo]=Vd(e,hi)+Bn,o[Yo]=Vd(e,Pn)+Bn,o[In]=a[us]=a[Hx]=a[zx]="0",ul(i),a[qo]=a["max"+hl]=n[qo],a[Yo]=a["max"+$0]=n[Yo],a[In]=n[In],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},BE=/([A-Z])/g,ul=function(e){if(e){var t=e.t.style,n=e.length,i=0,r,o;for((e.t._gsap||Ve.core.getCache(e.t)).uncache=1;i<n;i+=2)o=e[i+1],r=e[i],o?t[r]=o:t[r]&&t.removeProperty(r.replace(BE,"-$1").toLowerCase())}},Nd=function(e){for(var t=zd.length,n=e.style,i=[],r=0;r<t;r++)i.push(zd[r],n[zd[r]]);return i.t=e,i},kE=function(e,t,n){for(var i=[],r=e.length,o=n?8:0,a;o<r;o+=2)a=e[o],i.push(a,a in t?t[a]:e[o+1]);return i.t=e.t,i},Hd={left:0,top:0},Ex=function(e,t,n,i,r,o,a,l,c,u,f,h,d,p){pi(e)&&(e=e(l)),Ji(e)&&e.substr(0,3)==="max"&&(e=h+(e.charAt(4)==="="?Ud("0"+e.substr(3),n):0));var _=d?d.time():0,m,g,v;if(d&&d.seek(0),isNaN(e)||(e=+e),Bc(e))d&&(e=Ve.utils.mapRange(d.scrollTrigger.start,d.scrollTrigger.end,0,h,e)),a&&Bd(a,n,i,!0);else{pi(t)&&(t=t(l));var S=(e||"0").split(" "),y,w,M,x;v=Ei(t,l)||Gt,y=Mr(v)||{},(!y||!y.left&&!y.top)&&hs(v).display==="none"&&(x=v.style.display,v.style.display="block",y=Mr(v),x?v.style.display=x:v.style.removeProperty("display")),w=Ud(S[0],y[i.d]),M=Ud(S[1]||"0",n),e=y[i.p]-c[i.p]-u+w+r-M,a&&Bd(a,M,i,n-M<20||a._isStart&&M>20),n-=n-M}if(p&&(l[p]=e||-.001,e<0&&(e=0)),o){var b=e+n,R=o._isStart;m="scroll"+i.d2,Bd(o,b,i,R&&b>20||!R&&(f?Math.max(Gt[m],Qi[m]):o.parentNode[m])<=b+1),f&&(c=Mr(a),f&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+Bn))}return d&&v&&(m=Mr(v),d.seek(h),g=Mr(v),d._caScrollDist=m[i.p]-g[i.p],e=e/d._caScrollDist*h),d&&d.seek(_),d?e:Math.round(e)},zE=/(webkit|moz|length|cssText|inset)/i,Ax=function(e,t,n,i){if(e.parentNode!==t){var r=e.style,o,a;if(t===Gt){e._stOrig=r.cssText,a=hs(e);for(o in a)!+o&&!zE.test(o)&&a[o]&&typeof r[o]=="string"&&o!=="0"&&(r[o]=a[o]);r.top=n,r.left=i}else r.cssText=e._stOrig;Ve.core.getCache(e).uncache=1,t.appendChild(e)}},$x=function(e,t,n){var i=t,r=i;return function(o){var a=Math.round(e());return a!==i&&a!==r&&Math.abs(a-i)>3&&Math.abs(a-r)>3&&(o=a,n&&n()),r=i,i=Math.round(o),i}},Od=function(e,t,n){var i={};i[t.p]="+="+n,Ve.set(e,i)},Rx=function(e,t){var n=br(e,t),i="_scroll"+t.p2,r=function o(a,l,c,u,f){var h=o.tween,d=l.onComplete,p={};c=c||n();var _=$x(n,c,function(){h.kill(),o.tween=0});return f=u&&f||0,u=u||a-c,h&&h.kill(),l[i]=a,l.inherit=!1,l.modifiers=p,p[i]=function(){return _(c+u*h.ratio+f*h.ratio*h.ratio)},l.onUpdate=function(){Mt.cache++,o.tween&&wr()},l.onComplete=function(){o.tween=0,d&&d.call(h)},h=o.tween=Ve.to(e,l),h};return e[i]=n,n.wheelHandler=function(){return r.tween&&r.tween.kill()&&(r.tween=0)},Wn(e,"wheel",n.wheelHandler),ft.isTouch&&Wn(e,"touchmove",n.wheelHandler),r},ft=(function(){function s(t,n){al||s.register(Ve)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),B0(this),this.init(t,n)}var e=s.prototype;return e.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Fc){this.update=this.refresh=this.kill=qs;return}n=bx(Ji(n)||Bc(n)||n.nodeType?{trigger:n}:n,Ld);var r=n,o=r.onUpdate,a=r.toggleClass,l=r.id,c=r.onToggle,u=r.onRefresh,f=r.scrub,h=r.trigger,d=r.pin,p=r.pinSpacing,_=r.invalidateOnRefresh,m=r.anticipatePin,g=r.onScrubComplete,v=r.onSnapComplete,S=r.once,y=r.snap,w=r.pinReparent,M=r.pinSpacer,x=r.containerAnimation,b=r.fastScrollEnd,R=r.preventOverlaps,A=n.horizontal||n.containerAnimation&&n.horizontal!==!1?hi:Pn,D=!f&&f!==0,L=Ei(n.scroller||Rt),O=Ve.core.getCache(L),P=Ko(L),F=("pinType"in n?n.pinType:Sr(L,"pinType")||P&&"fixed")==="fixed",z=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],H=D&&n.toggleActions.split(" "),j="markers"in n?n.markers:Ld.markers,G=P?0:parseFloat(hs(L)["border"+A.p2+hl])||0,I=this,Q=n.onRefreshInit&&function(){return n.onRefreshInit(I)},_e=PE(L,P,A),Be=IE(L,P),$=0,he=0,Se=0,Ae=br(L,A),me,ke,Dt,Le,et,Fe,We,yt,pt,Z,q,fe,nt,tt,bt,wt,B,xt,mt,ze,ae,Tt,Xe,it,C,E,W,le,se,xe,ve,X,te,ge,N,ee,J,be,de;if(I._startClamp=I._endClamp=!1,I._dir=A,m*=45,I.scroller=L,I.scroll=x?x.time.bind(x):Ae,Le=Ae(),to&&Ae.rec==null&&(Ae.rec=Le),I.vars=n,i=i||n.animation,"refreshPriority"in n&&(Lx=1,n.refreshPriority===-9999&&(Xc=I)),O.tweenScroll=O.tweenScroll||{top:Rx(L,Pn),left:Rx(L,hi)},I.tweenTo=me=O.tweenScroll[A.p],I.scrubDuration=function(ne){te=Bc(ne)&&ne,te?X?X.duration(ne):X=Ve.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:te,paused:!0,onComplete:function(){return g&&g(I)}}):(X&&X.progress(1).kill(),X=0)},i&&(i.vars.lazy=!1,i._initted&&!I.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),I.animation=i.pause(),i.scrollTrigger=I,I.scrubDuration(f),xe=0,l||(l=i.vars.id)),y&&((!Wo(y)||y.push)&&(y={snapTo:y}),"scrollBehavior"in Gt.style&&Ve.set(P?[Gt,Qi]:L,{scrollBehavior:"auto"}),Mt.forEach(function(ne){return pi(ne)&&ne.target===(P?Vt.scrollingElement||Qi:L)&&(ne.smooth=!1)}),Dt=pi(y.snapTo)?y.snapTo:y.snapTo==="labels"?DE(i):y.snapTo==="labelsDirectional"?NE(i):y.directional!==!1?function(ne,Te){return K0(y.snapTo)(ne,fi()-he<500?0:Te.direction)}:Ve.utils.snap(y.snapTo),ge=y.duration||{min:.1,max:2},ge=Wo(ge)?zc(ge.min,ge.max):zc(ge,ge),N=Ve.delayedCall(y.delay||te/2||.1,function(){var ne=Ae(),Te=fi()-he<500,ie=me.tween;if((Te||Math.abs(I.getVelocity())<10)&&!ie&&!Xd&&$!==ne){var De=(ne-Fe)/tt,gt=i&&!D?i.totalProgress():De,lt=Te?0:(gt-ve)/(fi()-Oc)*1e3||0,Qt=Ve.utils.clamp(-De,1-De,rl(lt/2)*lt/.185),bn=De+(y.inertia===!1?0:Qt),en,Wt,Bt=y,Sn=Bt.onStart,zt=Bt.onInterrupt,kn=Bt.onComplete;if(en=Dt(bn,I),Bc(en)||(en=bn),Wt=Math.max(0,Math.round(Fe+en*tt)),ne<=We&&ne>=Fe&&Wt!==ne){if(ie&&!ie._initted&&ie.data<=rl(Wt-ne))return;y.inertia===!1&&(Qt=en-De),me(Wt,{duration:ge(rl(Math.max(rl(bn-gt),rl(en-gt))*.185/lt/.05||0)),ease:y.ease||"power3",data:rl(Wt-ne),onInterrupt:function(){return N.restart(!0)&&zt&&sl(I,zt)},onComplete:function(){I.update(),$=Ae(),i&&!D&&(X?X.resetTo("totalProgress",en,i._tTime/i._tDur):i.progress(en)),xe=ve=i&&!D?i.totalProgress():I.progress,v&&v(I),kn&&sl(I,kn)}},ne,Qt*tt,Wt-ne-Qt*tt),Sn&&sl(I,Sn,me.tween)}}else I.isActive&&$!==ne&&N.restart(!0)}).pause()),l&&(z0[l]=I),h=I.trigger=Ei(h||d!==!0&&d),de=h&&h._gsap&&h._gsap.stRevert,de&&(de=de(I)),d=d===!0?h:Ei(d),Ji(a)&&(a={targets:h,className:a}),d&&(p===!1||p===us||(p=!p&&d.parentNode&&d.parentNode.style&&hs(d.parentNode).display==="flex"?!1:In),I.pin=d,ke=Ve.core.getCache(d),ke.spacer?bt=ke.pinState:(M&&(M=Ei(M),M&&!M.nodeType&&(M=M.current||M.nativeElement),ke.spacerIsNative=!!M,M&&(ke.spacerState=Nd(M))),ke.spacer=xt=M||Vt.createElement("div"),xt.classList.add("pin-spacer"),l&&xt.classList.add("pin-spacer-"+l),ke.pinState=bt=Nd(d)),n.force3D!==!1&&Ve.set(d,{force3D:!0}),I.spacer=xt=ke.spacer,se=hs(d),it=se[p+A.os2],ze=Ve.getProperty(d),ae=Ve.quickSetter(d,A.a,Bn),N0(d,xt,se),B=Nd(d)),j){fe=Wo(j)?bx(j,Sx):Sx,Z=Dd("scroller-start",l,L,A,fe,0),q=Dd("scroller-end",l,L,A,fe,0,Z),mt=Z["offset"+A.op.d2];var pe=Ei(Sr(L,"content")||L);yt=this.markerStart=Dd("start",l,pe,A,fe,mt,0,x),pt=this.markerEnd=Dd("end",l,pe,A,fe,mt,0,x),x&&(be=Ve.quickSetter([yt,pt],A.a,Bn)),!F&&!(Is.length&&Sr(L,"fixedMarkers")===!0)&&(LE(P?Gt:L),Ve.set([Z,q],{force3D:!0}),E=Ve.quickSetter(Z,A.a,Bn),le=Ve.quickSetter(q,A.a,Bn))}if(x){var ce=x.vars.onUpdate,Me=x.vars.onUpdateParams;x.eventCallback("onUpdate",function(){I.update(0,0,1),ce&&ce.apply(x,Me||[])})}if(I.previous=function(){return At[At.indexOf(I)-1]},I.next=function(){return At[At.indexOf(I)+1]},I.revert=function(ne,Te){if(!Te)return I.kill(!0);var ie=ne!==!1||!I.enabled,De=di;ie!==I.isReverted&&(ie&&(ee=Math.max(Ae(),I.scroll.rec||0),Se=I.progress,J=i&&i.progress()),yt&&[yt,pt,Z,q].forEach(function(gt){return gt.style.display=ie?"none":"block"}),ie&&(di=I,I.update(ie)),d&&(!w||!I.isActive)&&(ie?UE(d,xt,bt):N0(d,xt,hs(d),C)),ie||I.update(ie),di=De,I.isReverted=ie)},I.refresh=function(ne,Te,ie,De){if(!((di||!I.enabled)&&!Te)){if(d&&ne&&ds){Wn(s,"scrollEnd",Vx);return}!Ci&&Q&&Q(I),di=I,me.tween&&!ie&&(me.tween.kill(),me.tween=0),X&&X.pause(),_&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(V){return V.vars.immediateRender&&V.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),I.isReverted||I.revert(!0,!0),I._subPinOffset=!1;var gt=_e(),lt=Be(),Qt=x?x.duration():Ys(L,A),bn=tt<=.01||!tt,en=0,Wt=De||0,Bt=Wo(ie)?ie.end:n.end,Sn=n.endTrigger||h,zt=Wo(ie)?ie.start:n.start||(n.start===0||!h?0:d?"0 0":"0 100%"),kn=I.pinnedContainer=n.pinnedContainer&&Ei(n.pinnedContainer,I),Xn=h&&Math.max(0,At.indexOf(I))||0,oe=Xn,ue,Ie,Oe,ct,je,Ze,Pt,ye,Je,Ot,T,k,K;for(j&&Wo(ie)&&(k=Ve.getProperty(Z,A.p),K=Ve.getProperty(q,A.p));oe-- >0;)Ze=At[oe],Ze.end||Ze.refresh(0,1)||(di=I),Pt=Ze.pin,Pt&&(Pt===h||Pt===d||Pt===kn)&&!Ze.isReverted&&(Ot||(Ot=[]),Ot.unshift(Ze),Ze.revert(!0,!0)),Ze!==At[oe]&&(Xn--,oe--);for(pi(zt)&&(zt=zt(I)),zt=_x(zt,"start",I),Fe=Ex(zt,h,gt,A,Ae(),yt,Z,I,lt,G,F,Qt,x,I._startClamp&&"_startClamp")||(d?-.001:0),pi(Bt)&&(Bt=Bt(I)),Ji(Bt)&&!Bt.indexOf("+=")&&(~Bt.indexOf(" ")?Bt=(Ji(zt)?zt.split(" ")[0]:"")+Bt:(en=Ud(Bt.substr(2),gt),Bt=Ji(zt)?zt:(x?Ve.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,Fe):Fe)+en,Sn=h)),Bt=_x(Bt,"end",I),We=Math.max(Fe,Ex(Bt||(Sn?"100% 0":Qt),Sn,gt,A,Ae()+en,pt,q,I,lt,G,F,Qt,x,I._endClamp&&"_endClamp"))||-.001,en=0,oe=Xn;oe--;)Ze=At[oe]||{},Pt=Ze.pin,Pt&&Ze.start-Ze._pinPush<=Fe&&!x&&Ze.end>0&&(ue=Ze.end-(I._startClamp?Math.max(0,Ze.start):Ze.start),(Pt===h&&Ze.start-Ze._pinPush<Fe||Pt===kn)&&isNaN(zt)&&(en+=ue*(1-Ze.progress)),Pt===d&&(Wt+=ue));if(Fe+=en,We+=en,I._startClamp&&(I._startClamp+=en),I._endClamp&&!Ci&&(I._endClamp=We||-.001,We=Math.min(We,Ys(L,A))),tt=We-Fe||(Fe-=.01)&&.001,bn&&(Se=Ve.utils.clamp(0,1,Ve.utils.normalize(Fe,We,ee))),I._pinPush=Wt,yt&&en&&(ue={},ue[A.a]="+="+en,kn&&(ue[A.p]="-="+Ae()),Ve.set([yt,pt],ue)),d&&!(k0&&I.end>=Ys(L,A)))ue=hs(d),ct=A===Pn,Oe=Ae(),Tt=parseFloat(ze(A.a))+Wt,!Qt&&We>1&&(T=(P?Vt.scrollingElement||Qi:L).style,T={style:T,value:T["overflow"+A.a.toUpperCase()]},P&&hs(Gt)["overflow"+A.a.toUpperCase()]!=="scroll"&&(T.style["overflow"+A.a.toUpperCase()]="scroll")),N0(d,xt,ue),B=Nd(d),Ie=Mr(d,!0),ye=F&&br(L,ct?hi:Pn)(),p?(C=[p+A.os2,tt+Wt+Bn],C.t=xt,oe=p===In?Vd(d,A)+tt+Wt:0,oe&&(C.push(A.d,oe+Bn),xt.style.flexBasis!=="auto"&&(xt.style.flexBasis=oe+Bn)),ul(C),kn&&At.forEach(function(V){V.pin===kn&&V.vars.pinSpacing!==!1&&(V._subPinOffset=!0)}),F&&Ae(ee)):(oe=Vd(d,A),oe&&xt.style.flexBasis!=="auto"&&(xt.style.flexBasis=oe+Bn)),F&&(je={top:Ie.top+(ct?Oe-Fe:ye)+Bn,left:Ie.left+(ct?ye:Oe-Fe)+Bn,boxSizing:"border-box",position:"fixed"},je[qo]=je["max"+hl]=Math.ceil(Ie.width)+Bn,je[Yo]=je["max"+$0]=Math.ceil(Ie.height)+Bn,je[us]=je[us+Vc]=je[us+Hc]=je[us+Wc]=je[us+Gc]="0",je[In]=ue[In],je[In+Vc]=ue[In+Vc],je[In+Hc]=ue[In+Hc],je[In+Wc]=ue[In+Wc],je[In+Gc]=ue[In+Gc],wt=kE(bt,je,w),Ci&&Ae(0)),i?(Je=i._initted,P0(1),i.render(i.duration(),!0,!0),Xe=ze(A.a)-Tt+tt+Wt,W=Math.abs(tt-Xe)>1,F&&W&&wt.splice(wt.length-2,2),i.render(0,!0,!0),Je||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),P0(0)):Xe=tt,T&&(T.value?T.style["overflow"+A.a.toUpperCase()]=T.value:T.style.removeProperty("overflow-"+A.a));else if(h&&Ae()&&!x)for(Ie=h.parentNode;Ie&&Ie!==Gt;)Ie._pinOffset&&(Fe-=Ie._pinOffset,We-=Ie._pinOffset),Ie=Ie.parentNode;Ot&&Ot.forEach(function(V){return V.revert(!1,!0)}),I.start=Fe,I.end=We,Le=et=Ci?ee:Ae(),!x&&!Ci&&!to&&(Le<ee&&Ae(ee),I.scroll.rec=0),I.revert(!1,!0),he=fi(),N&&($=-1,N.restart(!0)),di=0,i&&D&&(i._initted||J)&&i.progress()!==J&&i.progress(J||0,!0).render(i.time(),!0,!0),(bn||Se!==I.progress||x||_||i&&!i._initted)&&(i&&!D&&(i._initted||Se||i.vars.immediateRender!==!1)&&i.totalProgress(x&&Fe<-.001&&!Se?Ve.utils.normalize(Fe,We,0):Se,!0),I.progress=bn||(Le-Fe)/tt===Se?0:Se),d&&p&&(xt._pinOffset=Math.round(I.progress*Xe)),X&&X.invalidate(),isNaN(k)||(k-=Ve.getProperty(Z,A.p),K-=Ve.getProperty(q,A.p),Od(Z,A,k),Od(yt,A,k-(De||0)),Od(q,A,K),Od(pt,A,K-(De||0))),bn&&!Ci&&I.update(),u&&!Ci&&!nt&&(nt=!0,u(I),nt=!1)}},I.getVelocity=function(){return(Ae()-et)/(fi()-Oc)*1e3||0},I.endAnimation=function(){Nc(I.callbackAnimation),i&&(X?X.progress(1):i.paused()?D||Nc(i,I.direction<0,1):Nc(i,i.reversed()))},I.labelToScroll=function(ne){return i&&i.labels&&(Fe||I.refresh()||Fe)+i.labels[ne]/i.duration()*tt||0},I.getTrailing=function(ne){var Te=At.indexOf(I),ie=I.direction>0?At.slice(0,Te).reverse():At.slice(Te+1);return(Ji(ne)?ie.filter(function(De){return De.vars.preventOverlaps===ne}):ie).filter(function(De){return I.direction>0?De.end<=Fe:De.start>=We})},I.update=function(ne,Te,ie){if(!(x&&!ie&&!ne)){var De=Ci===!0?ee:I.scroll(),gt=ne?0:(De-Fe)/tt,lt=gt<0?0:gt>1?1:gt||0,Qt=I.progress,bn,en,Wt,Bt,Sn,zt,kn,Xn;if(Te&&(et=Le,Le=x?Ae():De,y&&(ve=xe,xe=i&&!D?i.totalProgress():lt)),m&&d&&!di&&!Rd&&ds&&(!lt&&Fe<De+(De-et)/(fi()-Oc)*m?lt=1e-4:lt===1&&We>De+(De-et)/(fi()-Oc)*m&&(lt=.9999)),lt!==Qt&&I.enabled){if(bn=I.isActive=!!lt&&lt<1,en=!!Qt&&Qt<1,zt=bn!==en,Sn=zt||!!lt!=!!Qt,I.direction=lt>Qt?1:-1,I.progress=lt,Sn&&!di&&(Wt=lt&&!Qt?0:lt===1?1:Qt===1?2:3,D&&(Bt=!zt&&H[Wt+1]!=="none"&&H[Wt+1]||H[Wt],Xn=i&&(Bt==="complete"||Bt==="reset"||Bt in i))),R&&(zt||Xn)&&(Xn||f||!i)&&(pi(R)?R(I):I.getTrailing(R).forEach(function(Oe){return Oe.endAnimation()})),D||(X&&!di&&!Rd?(X._dp._time-X._start!==X._time&&X.render(X._dp._time-X._start),X.resetTo?X.resetTo("totalProgress",lt,i._tTime/i._tDur):(X.vars.totalProgress=lt,X.invalidate().restart())):i&&i.totalProgress(lt,!!(di&&(he||ne)))),d){if(ne&&p&&(xt.style[p+A.os2]=it),!F)ae(Uc(Tt+Xe*lt));else if(Sn){if(kn=!ne&&lt>Qt&&We+1>De&&De+1>=Ys(L,A),w)if(!ne&&(bn||kn)){var oe=Mr(d,!0),ue=De-Fe;Ax(d,Gt,oe.top+(A===Pn?ue:0)+Bn,oe.left+(A===Pn?0:ue)+Bn)}else Ax(d,xt);ul(bn||kn?wt:B),W&&lt<1&&bn||ae(Tt+(lt===1&&!kn?Xe:0))}}y&&!me.tween&&!di&&!Rd&&N.restart(!0),a&&(zt||S&&lt&&(lt<1||!I0))&&qc(a.targets).forEach(function(Oe){return Oe.classList[bn||S?"add":"remove"](a.className)}),o&&!D&&!ne&&o(I),Sn&&!di?(D&&(Xn&&(Bt==="complete"?i.pause().totalProgress(1):Bt==="reset"?i.restart(!0).pause():Bt==="restart"?i.restart(!0):i[Bt]()),o&&o(I)),(zt||!I0)&&(c&&zt&&sl(I,c),z[Wt]&&sl(I,z[Wt]),S&&(lt===1?I.kill(!1,1):z[Wt]=0),zt||(Wt=lt===1?1:3,z[Wt]&&sl(I,z[Wt]))),b&&!bn&&Math.abs(I.getVelocity())>(Bc(b)?b:2500)&&(Nc(I.callbackAnimation),X?X.progress(1):Nc(i,Bt==="reverse"?1:!lt,1))):D&&o&&!di&&o(I)}if(le){var Ie=x?De/x.duration()*(x._caScrollDist||0):De;E(Ie+(Z._isFlipped?1:0)),le(Ie)}be&&be(-De/x.duration()*(x._caScrollDist||0))}},I.enable=function(ne,Te){I.enabled||(I.enabled=!0,Wn(L,"resize",kc),P||Wn(L,"scroll",ol),Q&&Wn(s,"refreshInit",Q),ne!==!1&&(I.progress=Se=0,Le=et=$=Ae()),Te!==!1&&I.refresh())},I.getTween=function(ne){return ne&&me?me.tween:X},I.setPositions=function(ne,Te,ie,De){if(x){var gt=x.scrollTrigger,lt=x.duration(),Qt=gt.end-gt.start;ne=gt.start+Qt*ne/lt,Te=gt.start+Qt*Te/lt}I.refresh(!1,!1,{start:xx(ne,ie&&!!I._startClamp),end:xx(Te,ie&&!!I._endClamp)},De),I.update()},I.adjustPinSpacing=function(ne){if(C&&ne){var Te=C.indexOf(A.d)+1;C[Te]=parseFloat(C[Te])+ne+Bn,C[1]=parseFloat(C[1])+ne+Bn,ul(C)}},I.disable=function(ne,Te){if(ne!==!1&&I.revert(!0,!0),I.enabled&&(I.enabled=I.isActive=!1,Te||X&&X.pause(),ee=0,ke&&(ke.uncache=1),Q&&Vn(s,"refreshInit",Q),N&&(N.pause(),me.tween&&me.tween.kill()&&(me.tween=0)),!P)){for(var ie=At.length;ie--;)if(At[ie].scroller===L&&At[ie]!==I)return;Vn(L,"resize",kc),P||Vn(L,"scroll",ol)}},I.kill=function(ne,Te){I.disable(ne,Te),X&&!Te&&X.kill(),l&&delete z0[l];var ie=At.indexOf(I);ie>=0&&At.splice(ie,1),ie===Ri&&kd>0&&Ri--,ie=0,At.forEach(function(De){return De.scroller===I.scroller&&(ie=1)}),ie||Ci||to||(I.scroll.rec=0),i&&(i.scrollTrigger=null,ne&&i.revert({kill:!1}),Te||i.kill()),yt&&[yt,pt,Z,q].forEach(function(De){return De.parentNode&&De.parentNode.removeChild(De)}),Xc===I&&(Xc=0),d&&(ke&&(ke.uncache=1),ie=0,At.forEach(function(De){return De.pin===d&&ie++}),ie||(ke.spacer=0)),n.onKill&&n.onKill(I)},At.push(I),I.enable(!1,!1),de&&de(I),i&&i.add&&!tt){var re=I.update;I.update=function(){I.update=re,Mt.cache++,Fe||We||I.refresh()},Ve.delayedCall(.01,I.update),tt=.01,Fe=We=0}else I.refresh();d&&FE()},s.register=function(n){return al||(Ve=n||Ux(),Fx()&&window.document&&s.enable(),al=Fc),al},s.defaults=function(n){if(n)for(var i in n)Ld[i]=n[i];return Ld},s.disable=function(n,i){Fc=0,At.forEach(function(o){return o[i?"kill":"disable"](n)}),Vn(Rt,"wheel",ol),Vn(Vt,"scroll",ol),clearInterval(Ad),Vn(Vt,"touchcancel",qs),Vn(Gt,"touchstart",qs),Pd(Vn,Vt,"pointerdown,touchstart,mousedown",vx),Pd(Vn,Vt,"pointerup,touchend,mouseup",yx),Gd.kill(),Cd(Vn);for(var r=0;r<Mt.length;r+=3)Id(Vn,Mt[r],Mt[r+1]),Id(Vn,Mt[r],Mt[r+2])},s.enable=function(){if(Rt=window,Vt=document,Qi=Vt.documentElement,Gt=Vt.body,Ve){if(qc=Ve.utils.toArray,zc=Ve.utils.clamp,B0=Ve.core.context||qs,P0=Ve.core.suppressOverwrites||qs,W0=Rt.history.scrollRestoration||"auto",H0=Rt.pageYOffset||0,Ve.core.globals("ScrollTrigger",s),Gt){Fc=1,cl=document.createElement("div"),cl.style.height="100vh",cl.style.position="absolute",Yx(),CE(),vn.register(Ve),s.isTouch=vn.isTouch,eo=vn.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),U0=vn.isTouch===1,Wn(Rt,"wheel",ol),V0=[Rt,Vt,Qi,Gt],Ve.matchMedia?(s.matchMedia=function(u){var f=Ve.matchMedia(),h;for(h in u)f.add(h,u[h]);return f},Ve.addEventListener("matchMediaInit",function(){Xx(),Z0()}),Ve.addEventListener("matchMediaRevert",function(){return Wx()}),Ve.addEventListener("matchMedia",function(){Xo(0,1),jo("matchMedia")}),Ve.matchMedia().add("(orientation: portrait)",function(){return D0(),D0})):console.warn("Requires GSAP 3.11.0 or later"),D0(),Wn(Vt,"scroll",ol);var n=Gt.hasAttribute("style"),i=Gt.style,r=i.borderTopStyle,o=Ve.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=Mr(Gt),Pn.m=Math.round(a.top+Pn.sc())||0,hi.m=Math.round(a.left+hi.sc())||0,r?i.borderTopStyle=r:i.removeProperty("border-top-style"),n||(Gt.setAttribute("style",""),Gt.removeAttribute("style")),Ad=setInterval(Mx,250),Ve.delayedCall(.5,function(){return Rd=0}),Wn(Vt,"touchcancel",qs),Wn(Gt,"touchstart",qs),Pd(Wn,Vt,"pointerdown,touchstart,mousedown",vx),Pd(Wn,Vt,"pointerup,touchend,mouseup",yx),F0=Ve.utils.checkPrefix("transform"),zd.push(F0),al=fi(),Gd=Ve.delayedCall(.2,Xo).pause(),ll=[Vt,"visibilitychange",function(){var u=Rt.innerWidth,f=Rt.innerHeight;Vt.hidden?(mx=u,gx=f):(mx!==u||gx!==f)&&kc()},Vt,"DOMContentLoaded",Xo,Rt,"load",Xo,Rt,"resize",kc],Cd(Wn),At.forEach(function(u){return u.enable(0,1)}),l=0;l<Mt.length;l+=3)Id(Vn,Mt[l],Mt[l+1]),Id(Vn,Mt[l],Mt[l+2])}else if(Vt){var c=function u(){s.enable(),Vt.removeEventListener("DOMContentLoaded",u)};Vt.addEventListener("DOMContentLoaded",c)}}},s.config=function(n){"limitCallbacks"in n&&(I0=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(Ad)||(Ad=i)&&setInterval(Mx,i),"ignoreMobileResize"in n&&(U0=s.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Cd(Vn)||Cd(Wn,n.autoRefreshEvents||"none"),Dx=(n.autoRefreshEvents+"").indexOf("resize")===-1)},s.scrollerProxy=function(n,i){var r=Ei(n),o=Mt.indexOf(r),a=Ko(r);~o&&Mt.splice(o,a?6:2),i&&(a?Is.unshift(Rt,i,Gt,i,Qi,i):Is.unshift(r,i))},s.clearMatchMedia=function(n){At.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},s.isInViewport=function(n,i,r){var o=(Ji(n)?Ei(n):n).getBoundingClientRect(),a=o[r?qo:Yo]*i||0;return r?o.right-a>0&&o.left+a<Rt.innerWidth:o.bottom-a>0&&o.top+a<Rt.innerHeight},s.positionInViewport=function(n,i,r){Ji(n)&&(n=Ei(n));var o=n.getBoundingClientRect(),a=o[r?qo:Yo],l=i==null?a/2:i in Wd?Wd[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return r?(o.left+l)/Rt.innerWidth:(o.top+l)/Rt.innerHeight},s.killAll=function(n){if(At.slice(0).forEach(function(r){return r.vars.id!=="ScrollSmoother"&&r.kill()}),n!==!0){var i=Zo.killAll||[];Zo={},i.forEach(function(r){return r()})}},s})();ft.version="3.15.1";ft.saveStyles=function(s){return s?qc(s).forEach(function(e){if(e&&e.style){var t=ji.indexOf(e);t>=0&&ji.splice(t,5),ji.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Ve.core.getCache(e),B0())}}):ji};ft.revert=function(s,e){return Z0(!s,e)};ft.create=function(s,e){return new ft(s,e)};ft.refresh=function(s){return s?kc(!0):(al||ft.register())&&Xo(!0)};ft.update=function(s){return++Mt.cache&&wr(s===!0?2:0)};ft.clearScrollMemory=qx;ft.maxScroll=function(s,e){return Ys(s,e?hi:Pn)};ft.getScrollFunc=function(s,e){return br(Ei(s),e?hi:Pn)};ft.getById=function(s){return z0[s]};ft.getAll=function(){return At.filter(function(s){return s.vars.id!=="ScrollSmoother"})};ft.isScrolling=function(){return!!ds};ft.snapDirectional=K0;ft.addEventListener=function(s,e){var t=Zo[s]||(Zo[s]=[]);~t.indexOf(e)||t.push(e)};ft.removeEventListener=function(s,e){var t=Zo[s],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};ft.batch=function(s,e){var t=[],n={},i=e.interval||.016,r=e.batchMax||1e9,o=function(c,u){var f=[],h=[],d=Ve.delayedCall(i,function(){u(f,h),f=[],h=[]}).pause();return function(p){f.length||d.restart(!0),f.push(p.trigger),h.push(p),r<=f.length&&d.progress(1)}},a;for(a in e)n[a]=a.substr(0,2)==="on"&&pi(e[a])&&a!=="onRefreshInit"?o(a,e[a]):e[a];return pi(r)&&(r=r(),Wn(ft,"refresh",function(){return r=e.batchMax()})),qc(s).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,t.push(ft.create(c))}),t};var Cx=function(e,t,n,i){return t>i?e(i):t<0&&e(0),n>i?(i-t)/(n-t):n<0?t/(t-n):1},O0=function s(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(vn.isTouch?" pinch-zoom":""):"none",e===Qi&&s(Gt,t)},Fd={auto:1,scroll:1},HE=function(e){var t=e.event,n=e.target,i=e.axis,r=(t.changedTouches?t.changedTouches[0]:t).target,o=r._gsap||Ve.core.getCache(r),a=fi(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;r&&r!==Gt&&(r.scrollHeight<=r.clientHeight&&r.scrollWidth<=r.clientWidth||!(Fd[(l=hs(r)).overflowY]||Fd[l.overflowX]));)r=r.parentNode;o._isScroll=r&&r!==n&&!Ko(r)&&(Fd[(l=hs(r)).overflowY]||Fd[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},Kx=function(e,t,n,i){return vn.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:i=i&&HE,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&Wn(Vt,vn.eventTypes[0],Ix,!1,!0)},onDisable:function(){return Vn(Vt,vn.eventTypes[0],Ix,!0)}})},GE=/(input|label|select|textarea)/i,Px,Ix=function(e){var t=GE.test(e.target.tagName);(t||Px)&&(e._gsapAllow=!0,Px=t)},VE=function(e){Wo(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,i=t.momentum,r=t.allowNestedScroll,o=t.onRelease,a,l,c=Ei(e.target)||Qi,u=Ve.core.globals().ScrollSmoother,f=u&&u.get(),h=eo&&(e.content&&Ei(e.content)||f&&e.content!==!1&&!f.smooth()&&f.content()),d=br(c,Pn),p=br(c,hi),_=1,m=(vn.isTouch&&Rt.visualViewport?Rt.visualViewport.scale*Rt.visualViewport.width:Rt.outerWidth)/Rt.innerWidth,g=0,v=pi(i)?function(){return i(a)}:function(){return i||2.8},S,y,w=Kx(c,e.type,!0,r),M=function(){return y=!1},x=qs,b=qs,R=function(){l=Ys(c,Pn),b=zc(eo?1:0,l),n&&(x=zc(0,Ys(c,hi))),S=$o},A=function(){h._gsap.y=Uc(parseFloat(h._gsap.y)+d.offset)+"px",h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(h._gsap.y)+", 0, 1)",d.offset=d.cacheID=0},D=function(){if(y){requestAnimationFrame(M);var j=Uc(a.deltaY/2),G=b(d.v-j);if(h&&G!==d.v+d.offset){d.offset=G-d.v;var I=Uc((parseFloat(h&&h._gsap.y)||0)-d.offset);h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+I+", 0, 1)",h._gsap.y=I+"px",d.cacheID=Mt.cache,wr()}return!0}d.offset&&A(),y=!0},L,O,P,F,z=function(){R(),L.isActive()&&L.vars.scrollY>l&&(d()>l?L.progress(1)&&d(l):L.resetTo("scrollY",l))};return h&&Ve.set(h,{y:"+=0"}),e.ignoreCheck=function(H){return eo&&H.type==="touchmove"&&D(H)||_>1.05&&H.type!=="touchstart"||a.isGesturing||H.touches&&H.touches.length>1},e.onPress=function(){y=!1;var H=_;_=Uc((Rt.visualViewport&&Rt.visualViewport.scale||1)/m),L.pause(),H!==_&&O0(c,_>1.01?!0:n?!1:"x"),O=p(),P=d(),R(),S=$o},e.onRelease=e.onGestureStart=function(H,j){if(d.offset&&A(),!j)F.restart(!0);else{Mt.cache++;var G=v(),I,Q;n&&(I=p(),Q=I+G*.05*-H.velocityX/.227,G*=Cx(p,I,Q,Ys(c,hi)),L.vars.scrollX=x(Q)),I=d(),Q=I+G*.05*-H.velocityY/.227,G*=Cx(d,I,Q,Ys(c,Pn)),L.vars.scrollY=b(Q),L.invalidate().duration(G).play(.01),(eo&&L.vars.scrollY>=l||I>=l-1)&&Ve.to({},{onUpdate:z,duration:G})}o&&o(H)},e.onWheel=function(){L._ts&&L.pause(),fi()-g>1e3&&(S=0,g=fi())},e.onChange=function(H,j,G,I,Q){if($o!==S&&R(),j&&n&&p(x(I[2]===j?O+(H.startX-H.x):p()+j-I[1])),G){d.offset&&A();var _e=Q[2]===G,Be=_e?P+H.startY-H.y:d()+G-Q[1],$=b(Be);_e&&Be!==$&&(P+=$-Be),d($)}(G||j)&&wr()},e.onEnable=function(){O0(c,n?!1:"x"),ft.addEventListener("refresh",z),Wn(Rt,"resize",z),d.smooth&&(d.target.style.scrollBehavior="auto",d.smooth=p.smooth=!1),w.enable()},e.onDisable=function(){O0(c,!0),Vn(Rt,"resize",z),ft.removeEventListener("refresh",z),w.kill()},e.lockAxis=e.lockAxis!==!1,a=new vn(e),a.iOS=eo,eo&&!d()&&d(1),eo&&Ve.ticker.add(qs),F=a._dc,L=Ve.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:$x(d,d(),function(){return L.pause()})},onUpdate:wr,onComplete:F.vars.onComplete}),a};ft.sort=function(s){if(pi(s))return At.sort(s);var e=Rt.pageYOffset||0;return ft.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+Rt.innerHeight}),At.sort(s||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};ft.observe=function(s){return new vn(s)};ft.normalizeScroll=function(s){if(typeof s=="undefined")return Ai;if(s===!0&&Ai)return Ai.enable();if(s===!1){Ai&&Ai.kill(),Ai=s;return}var e=s instanceof vn?s:VE(s);return Ai&&Ai.target===e.target&&Ai.kill(),Ko(e.target)&&(Ai=e),e};ft.core={_getVelocityProp:Ed,_inputObserver:Kx,_scrollers:Mt,_proxies:Is,bridge:{ss:function(){ds||jo("scrollStart"),ds=fi()},ref:function(){return di}}};Ux()&&Ve.registerPlugin(ft);var Zx="1.3.28";function Qx(s,e,t){return Math.max(s,Math.min(e,t))}function WE(s,e,t){return(1-t)*s+t*e}function XE(s,e,t,n){return WE(s,e,1-Math.exp(-t*n))}function qE(s,e){return(s%e+e)%e}var YE=class{constructor(){qe(this,"isRunning",!1);qe(this,"value",0);qe(this,"from",0);qe(this,"to",0);qe(this,"currentTime",0);qe(this,"lerp");qe(this,"duration");qe(this,"easing");qe(this,"onUpdate")}advance(s){var t;if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=s;let n=Qx(0,this.currentTime/this.duration,1);e=n>=1;let i=e?1:this.easing(n);this.value=this.from+(this.to-this.from)*i}else this.lerp?(this.value=XE(this.value,this.to,this.lerp*60,s),Math.round(this.value)===Math.round(this.to)&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),(t=this.onUpdate)==null||t.call(this,this.value,e)}stop(){this.isRunning=!1}fromTo(s,e,{lerp:t,duration:n,easing:i,onStart:r,onUpdate:o}){this.from=this.value=s,this.to=e,this.lerp=t,this.duration=n,this.easing=i,this.currentTime=0,this.isRunning=!0,r==null||r(),this.onUpdate=o}};function $E(s,e){let t;return function(...n){clearTimeout(t),t=setTimeout(()=>{t=void 0,s.apply(this,n)},e)}}var KE=class{constructor(s,e,{autoResize:t=!0,debounce:n=250}={}){qe(this,"wrapper");qe(this,"content");qe(this,"width",0);qe(this,"height",0);qe(this,"scrollHeight",0);qe(this,"scrollWidth",0);qe(this,"debouncedResize");qe(this,"wrapperResizeObserver");qe(this,"contentResizeObserver");qe(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});qe(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});qe(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=s,this.content=e,t&&(this.debouncedResize=$E(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){var s,e;(s=this.wrapperResizeObserver)==null||s.disconnect(),(e=this.contentResizeObserver)==null||e.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},ev=class{constructor(){qe(this,"events",{})}emit(s,...e){var n;let t=this.events[s]||[];for(let i=0,r=t.length;i<r;i++)(n=t[i])==null||n.call(t,...e)}on(s,e){return this.events[s]?this.events[s].push(e):this.events[s]=[e],()=>{var t;this.events[s]=(t=this.events[s])==null?void 0:t.filter(n=>e!==n)}}off(s,e){var t;this.events[s]=(t=this.events[s])==null?void 0:t.filter(n=>e!==n)}destroy(){this.events={}}},ZE=100/6,no={passive:!1};function jx(s,e){return s===1?ZE:s===2?e:1}var jE=class{constructor(s,e={wheelMultiplier:1,touchMultiplier:1}){qe(this,"element");qe(this,"options");qe(this,"touchStart",{x:0,y:0});qe(this,"lastDelta",{x:0,y:0});qe(this,"window",{width:0,height:0});qe(this,"emitter",new ev);qe(this,"onTouchStart",s=>{let{clientX:e,clientY:t}=s.targetTouches?s.targetTouches[0]:s;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:s})});qe(this,"onTouchMove",s=>{let{clientX:e,clientY:t}=s.targetTouches?s.targetTouches[0]:s,n=-(e-this.touchStart.x)*this.options.touchMultiplier,i=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:n,y:i},this.emitter.emit("scroll",{deltaX:n,deltaY:i,event:s})});qe(this,"onTouchEnd",s=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:s})});qe(this,"onWheel",s=>{let{deltaX:e,deltaY:t,deltaMode:n}=s,i=jx(n,this.window.width),r=jx(n,this.window.height);e*=i,t*=r,e*=this.options.wheelMultiplier,t*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:t,event:s})});qe(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=s,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,no),this.element.addEventListener("touchstart",this.onTouchStart,no),this.element.addEventListener("touchmove",this.onTouchMove,no),this.element.addEventListener("touchend",this.onTouchEnd,no)}on(s,e){return this.emitter.on(s,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,no),this.element.removeEventListener("touchstart",this.onTouchStart,no),this.element.removeEventListener("touchmove",this.onTouchMove,no),this.element.removeEventListener("touchend",this.onTouchEnd,no)}},Jx=s=>Math.min(1,1.001-2**(-10*s)),j0=class{constructor({wrapper:s=window,content:e=document.documentElement,eventsTarget:t=s,smoothWheel:n=!0,syncTouch:i=!1,syncTouchLerp:r=.075,touchInertiaExponent:o=1.7,duration:a,easing:l,lerp:c=.1,infinite:u=!1,orientation:f="vertical",gestureOrientation:h=f==="horizontal"?"both":"vertical",touchMultiplier:d=1,wheelMultiplier:p=1,autoResize:_=!0,prevent:m,virtualScroll:g,overscroll:v=!0,autoRaf:S=!1,anchors:y=!1,autoToggle:w=!1,allowNestedScroll:M=!1,__experimental__naiveDimensions:x=!1,naiveDimensions:b=x,stopInertiaOnNavigate:R=!1,respectReducedMotion:A=!0}={}){qe(this,"_isScrolling",!1);qe(this,"_isStopped",!1);qe(this,"_isLocked",!1);qe(this,"_preventNextNativeScrollEvent",!1);qe(this,"_resetVelocityTimeout",null);qe(this,"_rafId",null);qe(this,"_isDraggingSelection",!1);qe(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));qe(this,"isTouching");qe(this,"isIos");qe(this,"time",0);qe(this,"userData",{});qe(this,"lastVelocity",0);qe(this,"velocity",0);qe(this,"direction",0);qe(this,"options");qe(this,"targetScroll");qe(this,"animatedScroll");qe(this,"animate",new YE);qe(this,"emitter",new ev);qe(this,"dimensions");qe(this,"virtualScroll");qe(this,"onScrollEnd",s=>{s instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&s.stopPropagation()});qe(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});qe(this,"onTransitionEnd",s=>{var e;(e=s.propertyName)!=null&&e.includes("overflow")&&s.target===this.rootElement&&this.checkOverflow()});qe(this,"onClick",s=>{let e=s.composedPath().filter(n=>n instanceof HTMLAnchorElement&&n.href).map(n=>new URL(n.href)),t=new URL(window.location.href);if(this.options.anchors){let n=e.find(i=>t.host===i.host&&t.pathname===i.pathname&&i.hash);if(n){let i=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,r=decodeURIComponent(n.hash);this.scrollTo(r,i);return}}if(this.options.stopInertiaOnNavigate&&e.some(n=>t.host===n.host&&t.pathname!==n.pathname)){this.reset();return}});qe(this,"onPointerDown",s=>{s.button===1&&this.reset()});qe(this,"onVirtualScroll",s=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(s)===!1)return;let{deltaX:e,deltaY:t,event:n}=s;if(this.emitter.emit("virtual-scroll",{deltaX:e,deltaY:t,event:n}),n.ctrlKey||n.lenisStopPropagation)return;let i=n.type.includes("touch"),r=n.type.includes("wheel");if(i&&this.isIos&&(n.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(n)),this._isDraggingSelection)){n.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=n.type==="touchstart"||n.type==="touchmove";let o=e===0&&t===0;if(this.options.syncTouch&&i&&n.type==="touchstart"&&o&&!this.isStopped&&!this.isLocked){this.reset();return}let a=this.options.gestureOrientation==="vertical"&&t===0||this.options.gestureOrientation==="horizontal"&&e===0;if(o||a)return;let l=n.composedPath();l=l.slice(0,l.indexOf(this.rootElement));let c=this.options.prevent,u=Math.abs(e)>=Math.abs(t)?"horizontal":"vertical";if(l.find(p=>{var _,m,g,v,S;return p instanceof HTMLElement&&(typeof c=="function"&&(c==null?void 0:c(p))||((_=p.hasAttribute)==null?void 0:_.call(p,"data-lenis-prevent"))||u==="vertical"&&((m=p.hasAttribute)==null?void 0:m.call(p,"data-lenis-prevent-vertical"))||u==="horizontal"&&((g=p.hasAttribute)==null?void 0:g.call(p,"data-lenis-prevent-horizontal"))||i&&((v=p.hasAttribute)==null?void 0:v.call(p,"data-lenis-prevent-touch"))||r&&((S=p.hasAttribute)==null?void 0:S.call(p,"data-lenis-prevent-wheel"))||this.options.allowNestedScroll&&this.hasNestedScroll(p,{deltaX:e,deltaY:t}))}))return;if(this.isStopped||this.isLocked){n.cancelable&&n.preventDefault();return}if(!(this.options.syncTouch&&i||this.options.smoothWheel&&r)){this.isScrolling="native",this.animate.stop(),n.lenisStopPropagation=!0;return}let f=t;this.options.gestureOrientation==="both"?f=Math.abs(t)>Math.abs(e)?t:e:this.options.gestureOrientation==="horizontal"&&(f=e),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&t>0||this.animatedScroll===this.limit&&t<0))&&(n.lenisStopPropagation=!0),n.cancelable&&n.preventDefault();let h=i&&this.options.syncTouch,d=i&&n.type==="touchend";d&&(f=Math.sign(f)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+f,{programmatic:!1,...h?{lerp:d?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});qe(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let s=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-s,this.direction=Math.sign(this.animatedScroll-s),this.isStopped||(this.isScrolling="native"),this.emit(),this.velocity!==0&&(this._resetVelocityTimeout=setTimeout(()=>{this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()},400))}});qe(this,"raf",s=>{let e=s-(this.time||s);this.time=s,this.animate.advance(e*.001),this.options.autoRaf&&(this._rafId=requestAnimationFrame(this.raf))});window.lenisVersion=Zx,window.lenis||(window.lenis={}),window.lenis.version=Zx,f==="horizontal"&&(window.lenis.horizontal=!0),i===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!s||s===document.documentElement)&&(s=window),typeof a=="number"&&typeof l!="function"?l=Jx:typeof l=="function"&&typeof a!="number"&&(a=1),this.options={wrapper:s,content:e,eventsTarget:t,smoothWheel:n,syncTouch:i,syncTouchLerp:r,touchInertiaExponent:o,duration:a,easing:l,lerp:c,infinite:u,gestureOrientation:h,orientation:f,touchMultiplier:d,wheelMultiplier:p,autoResize:_,prevent:m,virtualScroll:g,overscroll:v,autoRaf:S,anchors:y,autoToggle:w,allowNestedScroll:M,naiveDimensions:b,stopInertiaOnNavigate:R,respectReducedMotion:A},this.dimensions=new KE(s,e,{autoResize:_}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new jE(t,{touchMultiplier:d,wheelMultiplier:p}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),this.options.autoRaf&&(this._rafId=requestAnimationFrame(this.raf))}destroy(){this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(s,e){return this.emitter.on(s,e)}off(s,e){return this.emitter.off(s,e)}get overflow(){let s=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[s]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(s){this.isHorizontal?this.options.wrapper.scrollTo({left:s,behavior:"instant"}):this.options.wrapper.scrollTo({top:s,behavior:"instant"})}isTouchOnSelectionHandle(s){var c;let e=window.getSelection();if(!e||e.isCollapsed||e.rangeCount===0)return!1;let t=(c=s.targetTouches[0])!=null?c:s.changedTouches[0];if(!t)return!1;let n=e.getRangeAt(0).getClientRects();if(n.length===0)return!1;let i=n[0],r=n[n.length-1],o=40,a=Math.hypot(t.clientX-i.left,t.clientY-i.top)<=o,l=Math.hypot(t.clientX-r.right,t.clientY-r.bottom)<=o;return a||l}resize(){this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}reset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.reset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.reset(),this.isStopped=!0,this.emit())}scrollTo(s,{offset:e=0,immediate:t=!1,lock:n=!1,programmatic:i=!0,lerp:r=i?this.options.lerp:void 0,duration:o=i?this.options.duration:void 0,easing:a=i?this.options.easing:void 0,onStart:l,onComplete:c,force:u=!1,userData:f}={}){if(this.prefersReducedMotion&&(i?t=!0:(r=1,o=void 0,a=void 0)),(this.isStopped||this.isLocked)&&!u)return;let h=s,d=e;if(typeof h=="string"&&["top","left","start","#"].includes(h))h=0;else if(typeof h=="string"&&["bottom","right","end"].includes(h))h=this.limit;else{let p=null;if(typeof h=="string"?(p=h.startsWith("#")?document.getElementById(h.slice(1)):document.querySelector(h),p||(h==="#top"?h=0:console.warn("Lenis: Target not found",h))):h instanceof Element&&(p=h),p){if(this.options.wrapper!==window){let y=this.rootElement.getBoundingClientRect();d-=this.isHorizontal?y.left:y.top}let _=p.getBoundingClientRect(),m=getComputedStyle(p),g=this.isHorizontal?Number.parseFloat(m.scrollMarginLeft):Number.parseFloat(m.scrollMarginTop),v=getComputedStyle(this.rootElement),S=this.isHorizontal?Number.parseFloat(v.scrollPaddingLeft):Number.parseFloat(v.scrollPaddingTop);h=(this.isHorizontal?_.left:_.top)+this.animatedScroll-(Number.isNaN(g)?0:g)-(Number.isNaN(S)?0:S)}}if(typeof h=="number"){if(h+=d,this.options.infinite){if(i){this.targetScroll=this.animatedScroll=this.scroll;let p=h-this.animatedScroll;p>this.limit/2?h-=this.limit:p<-this.limit/2&&(h+=this.limit)}}else h=Qx(0,h,this.limit);if(h===this.targetScroll){l==null||l(this),c==null||c(this);return}if(this.userData=f!=null?f:{},t){this.animatedScroll=this.targetScroll=h,this.setScroll(this.scroll),this.reset(),this.preventNextNativeScrollEvent(),this.emit(),c==null||c(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}i||(this.targetScroll=h),typeof o=="number"&&typeof a!="function"?a=Jx:typeof a=="function"&&typeof o!="number"&&(o=1),this.animate.fromTo(this.animatedScroll,h,{duration:o,easing:a,lerp:r,onStart:()=>{n&&(this.isLocked=!0),this.isScrolling="smooth",l==null||l(this)},onUpdate:(p,_)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=p-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=p,this.setScroll(this.scroll),i&&(this.targetScroll=p),_||this.emit(),_&&(this.reset(),this.emit(),c==null||c(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}})}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}hasNestedScroll(s,{deltaX:e,deltaY:t}){var M;let n=Date.now();s._lenis||(s._lenis={});let i=s._lenis,r,o,a,l,c,u,f,h,d,p;if(n-((M=i.time)!=null?M:0)>2e3){i.time=Date.now();let x=window.getComputedStyle(s);if(i.computedStyle=x,r=["auto","overlay","scroll"].includes(x.overflowX),o=["auto","overlay","scroll"].includes(x.overflowY),c=["auto"].includes(x.overscrollBehaviorX),u=["auto"].includes(x.overscrollBehaviorY),i.hasOverflowX=r,i.hasOverflowY=o,!(r||o))return!1;f=s.scrollWidth,h=s.scrollHeight,d=s.clientWidth,p=s.clientHeight,a=f>d,l=h>p,i.isScrollableX=a,i.isScrollableY=l,i.scrollWidth=f,i.scrollHeight=h,i.clientWidth=d,i.clientHeight=p,i.hasOverscrollBehaviorX=c,i.hasOverscrollBehaviorY=u}else a=i.isScrollableX,l=i.isScrollableY,r=i.hasOverflowX,o=i.hasOverflowY,f=i.scrollWidth,h=i.scrollHeight,d=i.clientWidth,p=i.clientHeight,c=i.hasOverscrollBehaviorX,u=i.hasOverscrollBehaviorY;if(!(r&&a||o&&l))return!1;let _=Math.abs(e)>=Math.abs(t)?"horizontal":"vertical",m,g,v,S,y,w;if(_==="horizontal")m=Math.round(s.scrollLeft),g=f-d,v=e,S=r,y=a,w=c;else if(_==="vertical")m=Math.round(s.scrollTop),g=h-p,v=t,S=o,y=l,w=u;else return!1;return!w&&(m>=g||m<=0)?!0:(v>0?m<g:m>0)&&S&&y}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){var e,t;let s=this.options.wrapper;return this.isHorizontal?(e=s.scrollX)!=null?e:s.scrollLeft:(t=s.scrollY)!=null?t:s.scrollTop}get scroll(){return this.options.infinite?qE(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(s){this._isScrolling!==s&&(this._isScrolling=s,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(s){this._isStopped!==s&&(this._isStopped=s,this.updateClassName())}get isLocked(){return this._isLocked}set isLocked(s){this._isLocked!==s&&(this._isLocked=s,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let s="lenis";return this.options.autoToggle&&(s+=" lenis-autoToggle"),this.isStopped&&(s+=" lenis-stopped"),this.isLocked&&(s+=" lenis-locked"),this.isScrolling&&(s+=" lenis-scrolling"),this.isScrolling==="smooth"&&(s+=" lenis-smooth"),s}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(s=>{this.rootElement.classList.add(s)})}cleanUpClassName(){for(let s of Array.from(this.rootElement.classList))(s==="lenis"||s.startsWith("lenis-"))&&this.rootElement.classList.remove(s)}};function J0(s,e){if(e===cp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Ga||e===hc){let t=s.getIndex();if(t===null){let r=[],o=s.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Ga)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function tv(s){let e=new Map,t=new Map,n=s.clone();return nv(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function nv(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)nv(s.children[n],e.children[n],t)}var qd=class extends Us{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new rm(t)}),this.register(function(t){return new om(t)}),this.register(function(t){return new am(t)}),this.register(function(t){return new gm(t)}),this.register(function(t){return new _m(t)}),this.register(function(t){return new xm(t)}),this.register(function(t){return new cm(t)}),this.register(function(t){return new um(t)}),this.register(function(t){return new hm(t)}),this.register(function(t){return new dm(t)}),this.register(function(t){return new sm(t)}),this.register(function(t){return new fm(t)}),this.register(function(t){return new lm(t)}),this.register(function(t){return new mm(t)}),this.register(function(t){return new pm(t)}),this.register(function(t){return new nm(t)}),this.register(function(t){return new Yd(t,Ct.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Yd(t,Ct.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new vm(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=ur.extractUrlBase(e);o=ur.resolveURL(c,this.path)}else o=ur.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Na(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===av){try{o[Ct.KHR_BINARY_GLTF]=new ym(e)}catch(f){i&&i(f);return}r=JSON.parse(o[Ct.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Am(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let f=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(f){case Ct.KHR_MATERIALS_UNLIT:o[f]=new im;break;case Ct.KHR_DRACO_MESH_COMPRESSION:o[f]=new bm(r,this.dracoLoader);break;case Ct.KHR_TEXTURE_TRANSFORM:o[f]=new Sm;break;case Ct.KHR_MESH_QUANTIZATION:o[f]=new Mm;break;default:h.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function JE(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function pn(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},nm=class{constructor(e){this.parser=e,this.name=Ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Ee(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],_i);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Br(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new wo(u),c.distance=f;break;case"spot":c=new Ql(u),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),$s(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},im=class{constructor(){this.name=Ct.KHR_MATERIALS_UNLIT}getMaterialType(){return Nn}extendParams(e,t,n){let i=[];e.color=new Ee(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],_i),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Xt))}return Promise.all(i)}},sm=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=pn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},rm=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return pn(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){let n=pn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ge(r,r)}return Promise.all(i)}},om=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return pn(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){let n=pn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},am=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_DISPERSION}getMaterialType(e){return pn(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){let n=pn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},lm=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return pn(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){let n=pn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},cm=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_SHEEN}getMaterialType(e){return pn(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){let n=pn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new Ee(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],_i)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Xt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},um=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return pn(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){let n=pn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},hm=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_VOLUME}getMaterialType(e){return pn(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){let n=pn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ee().setRGB(r[0],r[1],r[2],_i),Promise.all(i)}},dm=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_IOR}getMaterialType(e){return pn(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){let n=pn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},fm=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_SPECULAR}getMaterialType(e){return pn(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){let n=pn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ee().setRGB(r[0],r[1],r[2],_i),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Xt)),Promise.all(i)}},pm=class{constructor(e){this.parser=e,this.name=Ct.EXT_MATERIALS_BUMP}getMaterialType(e){return pn(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){let n=pn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},mm=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return pn(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){let n=pn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},gm=class{constructor(e){this.parser=e,this.name=Ct.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},_m=class{constructor(e){this.parser=e,this.name=Ct.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},xm=class{constructor(e){this.parser=e,this.name=Ct.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Yd=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,f=i.byteStride,h=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,f,h,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*f);return o.decodeGltfBuffer(new Uint8Array(d),u,f,h,i.mode,i.filter),d})})}else return null}},vm=class{constructor(e){this.name=Ct.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==fs.TRIANGLES&&c.mode!==fs.TRIANGLE_STRIP&&c.mode!==fs.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),f=u.isGroup?u.children:[u],h=c[0].count,d=[];for(let p of f){let _=new st,m=new U,g=new xi,v=new U(1,1,1),S=new vo(p.geometry,p.material,h);for(let w=0;w<h;w++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,w),l.SCALE&&v.fromBufferAttribute(l.SCALE,w),S.setMatrixAt(w,_.compose(m,g,v));let y=null;for(let w in l)if(w==="_COLOR_0"){let M=l[w];S.instanceColor=new Gn(M.array,M.itemSize,M.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(y===null){let x=S.geometry;y=new gn,y.name=x.name;for(let b in x.attributes)y.setAttribute(b,x.attributes[b]);for(let b in x.morphAttributes)y.morphAttributes[b]=x.morphAttributes[b];x.index!==null&&y.setIndex(x.index),y.morphTargetsRelative=x.morphTargetsRelative;for(let b of x.groups)y.addGroup(b.start,b.count,b.materialIndex);x.boundingBox!==null&&(y.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(y.boundingSphere=x.boundingSphere.clone()),y.drawRange.start=x.drawRange.start,y.drawRange.count=x.drawRange.count,y.userData=Object.assign({},x.userData),S.geometry=y}let M=l[w];y.setAttribute(w,new Gn(M.array,M.itemSize,M.normalized))}nn.prototype.copy.call(S,p),this.parser.assignFinalMaterial(S),d.push(S)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},av="glTF",$c=12,iv={JSON:1313821514,BIN:5130562},ym=class{constructor(e){this.name=Ct.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,$c),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==av)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-$c,r=new DataView(e,$c),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===iv.JSON){let c=new Uint8Array(e,$c+o,a);this.content=n.decode(c)}else if(l===iv.BIN){let c=$c+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},bm=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ct.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let f=Tm[u]||u.toLowerCase();a[f]=o[u]}for(let u in e.attributes){let f=Tm[u]||u.toLowerCase();if(o[u]!==void 0){let h=n.accessors[e.attributes[u]],d=dl[h.componentType];c[f]=d.name,l[f]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,h){i.decodeDracoFile(u,function(d){for(let p in d.attributes){let _=d.attributes[p],m=l[p];m!==void 0&&(_.normalized=m)}f(d)},a,c,_i,h)})})}},Sm=class{constructor(){this.name=Ct.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Mm=class{constructor(){this.name=Ct.KHR_MESH_QUANTIZATION}},$d=class extends Fs{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=i-t,f=(n-t)/u,h=f*f,d=h*f,p=e*c,_=p-c,m=-2*d+3*h,g=d-h,v=1-m,S=g-h+f;for(let y=0;y!==a;y++){let w=o[_+y+a],M=o[_+y+l]*u,x=o[p+y+a],b=o[p+y]*u;r[y]=v*w+S*M+m*x+g*b}return r}},QE=new xi,wm=class extends $d{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return QE.fromArray(r).normalize().toArray(r),r}},fs={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},dl={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},sv={9728:wn,9729:rn,9984:uh,9985:za,9986:Ro,9987:Fi},rv={33071:Di,33648:ba,10497:Ns},Q0={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Tm={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},io={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},eA={CUBICSPLINE:void 0,LINEAR:go,STEP:mo},em={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function tA(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new ri({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:As})),s.DefaultMaterial}function Jo(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function $s(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function nA(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let f=e[c];if(n){let h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):s.attributes.position;o.push(h)}if(i){let h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):s.attributes.normal;a.push(h)}if(r){let h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):s.attributes.color;l.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],f=c[1],h=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=f),r&&(s.morphAttributes.color=h),s.morphTargetsRelative=!0,s})}function iA(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function sA(s){let e,t=s.extensions&&s.extensions[Ct.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+tm(t.attributes):e=s.indices+":"+tm(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+tm(s.targets[n]);return e}function tm(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Em(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function rA(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var oA=new st,Am=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new JE,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator!="undefined"&&typeof navigator.userAgent!="undefined"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap=="undefined"||n&&i<17||r&&o<98?(this.textureLoader=new Es(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ec(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Na(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Jo(r,a,i),$s(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ct.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(ur.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Q0[i.type],a=dl[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new tn(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Q0[i.type],c=dl[i.componentType],u=c.BYTES_PER_ELEMENT,f=u*l,h=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,_,m;if(d&&d!==f){let g=Math.floor(h/d),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count,S=t.cache.get(v);S||(_=new c(a,g*d,i.count*d/u),S=new xo(_,d/u),t.cache.add(v,S)),m=new Dr(S,l,h%d/u,p)}else a===null?_=new c(i.count*l):_=new c(a,h,i.count*l),m=new tn(_,l,p);if(i.sparse!==void 0){let g=Q0.SCALAR,v=dl[i.sparse.indices.componentType],S=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,w=new v(o[1],S,i.sparse.count*g),M=new c(o[2],y,i.sparse.count*l);a!==null&&(m=new tn(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,b=w.length;x<b;x++){let R=w[x];if(m.setX(R,M[x*l]),l>=2&&m.setY(R,M[x*l+1]),l>=3&&m.setZ(R,M[x*l+2]),l>=4&&m.setW(R,M[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let h=(r.samplers||{})[o.sampler]||{};return u.magFilter=sv[h.magFilter]||rn,u.minFilter=sv[h.minFilter]||Fi,u.wrapS=rv[h.wrapS]||Ns,u.wrapT=rv[h.wrapT]||Ns,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==wn&&u.minFilter!==rn,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(h){return new Promise(function(d,p){t.parse(h,d,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(h){return new Promise(function(d,p){let _=d;t.isImageBitmapLoader===!0&&(_=function(m){let g=new Dn(m);g.needsUpdate=!0,d(g)}),t.load(ur.resolveURL(h,r.path),_,void 0,p)})})}let f=u.then(function(h){return c===!0&&a.revokeObjectURL(l),$s(h,o),h.userData.mimeType=o.mimeType||rA(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=f,f}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Ct.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Ct.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[Ct.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ia,yi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Pa,yi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ri}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[Ct.KHR_MATERIALS_UNLIT]){let f=i[Ct.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),c.push(f.extendParams(a,r,t))}else{let f=r.pbrMetallicRoughness||{};if(a.color=new Ee(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){let h=f.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],_i),a.opacity=h[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",f.baseColorTexture,Xt)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Cn);let u=r.alphaMode||em.OPAQUE;if(u===em.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===em.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Nn&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ge(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==Nn&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Nn){let f=r.emissiveFactor;a.emissive=new Ee().setRGB(f[0],f[1],f[2],_i)}return r.emissiveTexture!==void 0&&o!==Nn&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Xt)),Promise.all(c).then(function(){let f=new o(a);return r.name&&(f.name=r.name),$s(f,r),t.associations.set(f,{materials:e}),r.extensions&&Jo(i,f,r),f})}createUniqueName(e){let t=Kt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return ov(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=sA(c),f=i[u];if(f)o.push(f.promise);else{let h;c.extensions&&c.extensions[Ct.KHR_DRACO_MESH_COMPRESSION]?h=r(c):h=ov(new gn,c,t),c.mode===fs.TRIANGLE_STRIP?h=h.then(d=>J0(d,hc)):c.mode===fs.TRIANGLE_FAN&&(h=h.then(d=>J0(d,Ga))),i[u]={primitive:c,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?tA(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],f=[];for(let d=0,p=u.length;d<p;d++){let _=u[d],m=o[d],g,v=c[d];if(m.mode===fs.TRIANGLES||m.mode===fs.TRIANGLE_STRIP||m.mode===fs.TRIANGLE_FAN||m.mode===void 0){let S=r.isSkinnedMesh===!0,y=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");S&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=S&&y?new zl(_,v):new ut(_,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===fs.LINES)g=new Gl(_,v);else if(m.mode===fs.LINE_STRIP)g=new yo(_,v);else if(m.mode===fs.LINE_LOOP)g=new Vl(_,v);else if(m.mode===fs.POINTS)g=new bo(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&iA(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),$s(g,r),m.extensions&&Jo(i,g,m),t.assignFinalMaterial(g),f.push(g)}for(let d=0,p=f.length;d<p;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&Jo(i,f[0],r),f[0];let h=new ii;r.extensions&&Jo(i,h,r),t.associations.set(h,{meshes:e});for(let d=0,p=f.length;d<p;d++)h.add(f[d]);return h})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new cn(Po.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new rs(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),$s(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let f=o[c];if(f){a.push(f);let h=new st;r!==null&&h.fromArray(r.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Hl(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let f=0,h=i.channels.length;f<h;f++){let d=i.channels[f],p=i.samplers[d.sampler],_=d.target,m=_.node,g=i.parameters!==void 0?i.parameters[p.input]:p.input,v=i.parameters!==void 0?i.parameters[p.output]:p.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",v)),c.push(p),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(f){let h=f[0],d=f[1],p=f[2],_=f[3],m=f[4],g=[];for(let S=0,y=h.length;S<y;S++){let w=h[S],M=d[S],x=p[S],b=_[S],R=m[S];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let A=n._createAnimationTracks(w,M,x,b,R);if(A)for(let D=0;D<A.length;D++)g.push(A[D])}let v=new Zl(r,void 0,g);return $s(v,i),v})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],f=c[1],h=c[2];h!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(h,oA)});for(let d=0,p=f.length;d<p;d++)u.add(f[d]);if(u.userData.pivot!==void 0&&f.length>0){let d=u.userData.pivot,p=f[0];u.pivot=new U().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Ca:c.length>1?u=new ii:c.length===1?u=c[0]:u=new nn,u!==c[0])for(let f=0,h=c.length;f<h;f++)u.add(c[f]);if(r.name&&(u.userData.name=r.name,u.name=o),$s(u,r),r.extensions&&Jo(n,u,r),r.matrix!==void 0){let f=new st;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let f=i.associations.get(u);i.associations.set(u,{...f})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new ii;n.name&&(r.name=i.createUniqueName(n.name)),$s(r,n),n.extensions&&Jo(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,f=l.length;u<f;u++){let h=l[u];h.parent!==null?r.add(tv(h)):r.add(h)}let c=u=>{let f=new Map;for(let[h,d]of i.associations)(h instanceof yi||h instanceof Dn)&&f.set(h,d);return u.traverse(h=>{let d=i.associations.get(h);d!=null&&f.set(h,d)}),f};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}io[r.path]===io.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(io[r.path]){case io.weights:u=ar;break;case io.rotation:u=lr;break;case io.translation:case io.scale:u=Ur;break;default:n.itemSize===1?u=ar:u=Ur;break}let f=i.interpolation!==void 0?eA[i.interpolation]:go,h=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let _=new u(l[d]+"."+io[r.path],t.array,h,f);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Em(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof lr?wm:$d;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function aA(s,e,t){let n=e.attributes,i=new vi;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new U(l[0],l[1],l[2]),new U(c[0],c[1],c[2])),a.normalized){let u=Em(dl[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new U,l=new U;for(let c=0,u=r.length;c<u;c++){let f=r[c];if(f.POSITION!==void 0){let h=t.json.accessors[f.POSITION],d=h.min,p=h.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),h.normalized){let _=Em(dl[h.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Ni;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function ov(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=Tm[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Et.workingColorSpace!==_i&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Et.workingColorSpace}" not supported.`),$s(s,e),aA(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?nA(s,e.targets,t):s})}var Rm=Mn,lA=new qd,cA=new Es;function uA(s){let e=new si;e.background=new Ee(1841688);let t=(o,a,l,c,u,f,h=16777215)=>{let d=new ut(new on(o,a),new Nn({color:new Ee(h).multiplyScalar(f),side:Cn}));d.position.set(l,c,u),d.lookAt(0,0,0),e.add(d)};t(5,26,-22,4,6,4.2,16773858),t(5,26,22,4,4,4.2,15266047),t(26,18,0,26,0,3.2),t(30,10,0,2,26,2.2),t(24,5,0,1,-26,3);let n=new ut(new on(80,80),new Nn({color:9077882}));n.rotation.x=-Math.PI/2,n.position.y=-12,e.add(n);let i=new Gr(s),r=i.fromScene(e,.02).texture;return i.dispose(),r}var hA=s=>Uint8Array.from(atob(s),e=>e.charCodeAt(0)).buffer,dA=()=>new un({color:16758346,metalness:1,roughness:.07,envMapIntensity:1.5,clearcoat:.3,clearcoatRoughness:.05});async function lv(s,e,{base:t="",bg:n=null,onReady:i,pixelRatio:r}={}){let o=Rm[e];if(!o)throw new Error("no 3D model for "+e);let a=new Lo({canvas:s,antialias:!0,alpha:!n,powerPreference:"high-performance"});a.setPixelRatio(r||Math.min(devicePixelRatio||1,2)),a.toneMapping=sc,a.outputColorSpace=Xt;let l=new si;if(n)if(Array.isArray(n)){let O=document.createElement("canvas");O.width=256,O.height=256;let P=O.getContext("2d"),F=P.createRadialGradient(128,118,4,128,118,190);F.addColorStop(0,n[0]),F.addColorStop(1,n[1]),P.fillStyle=F,P.fillRect(0,0,256,256);let z=new ws(O);z.colorSpace=Xt,l.background=z}else l.background=new Ee(n);let c=new cn(22,1,.5,200);l.environment=uA(a);let u=(()=>{let O=document.createElement("canvas");O.width=O.height=256;let P=O.getContext("2d"),F=P.createRadialGradient(128,128,0,128,128,128);F.addColorStop(0,"rgba(30,22,14,.55)"),F.addColorStop(.35,"rgba(30,22,14,.28)"),F.addColorStop(1,"rgba(30,22,14,0)"),P.fillStyle=F,P.fillRect(0,0,256,256);let z=new ws(O);return z.colorSpace=Xt,z})(),f=new ut(new on(1,1),new Nn({map:u,transparent:!0,depthWrite:!1}));f.rotation.x=-Math.PI/2,f.position.y=.002,l.add(f);let h=await(await fetch(t+"models/"+e+".txt")).text(),p=(await new Promise((O,P)=>lA.parse(hA(h),"",O,P))).scene;{let O=new vi().setFromObject(p);p.userData.s=o.H/10/(O.max.y-Math.min(0,O.min.y)),p.scale.setScalar(p.userData.s)}let _=o.H/10,m=o.R/10,g=dA();p.traverse(O=>{if(!O.isMesh)return;let P=O.name;if(P==="LABEL"){let F=new ri({transparent:!0,roughness:.38,polygonOffset:!0,polygonOffsetFactor:-2,depthWrite:!1});cA.load(t+"models/labels/"+e+".png",z=>{z.colorSpace=Xt,z.anisotropy=8,z.flipY=!1,F.map=z,F.emissiveMap=z,F.emissive=new Ee(16777215),F.emissiveIntensity=o.ink==="light"?.9:.35,F.needsUpdate=!0}),O.material=F,O.renderOrder=5;return}if(/_cap$|_collar$|_button$|_lid$/.test(P))O.material=g;else if(/flakes/.test(P))O.material=new ri({color:16761943,metalness:.85,roughness:.28,side:Cn,flatShading:!0,envMapIntensity:1.2,emissive:7030544,emissiveIntensity:.6});else if(/Threads/.test(P))O.material=new ri({color:11804682,roughness:.5,side:Cn,emissive:4852226,emissiveIntensity:.5});else if(/_glass$/.test(P))O.material=new un({color:new Ee(...o.glass_tint||[1,1,1]),roughness:o.frost||0,transmission:1,ior:1.5,thickness:o.tpl==="jar"?.25:.12,envMapIntensity:.8});else if(/_pipette$/.test(P))O.material=new un({color:16777215,roughness:0,transmission:1,ior:1.5,thickness:.15});else if(/_dip$/.test(P))O.material=new un({color:16777215,roughness:.15,transmission:.9,ior:1.45,thickness:.1});else if(/_liquid$/.test(P)){let F=new un({color:new Ee(o.web),emissive:new Ee(o.web).multiplyScalar(.75),emissiveIntensity:.32,roughness:.35,side:Tn,envMapIntensity:.25});if(o.grad){let z=O.geometry,H=z.attributes.position,j=1e9,G=-1e9;for(let _e=0;_e<H.count;_e++)j=Math.min(j,H.getY(_e)),G=Math.max(G,H.getY(_e));let I=o.grad.map(_e=>new Ee(_e)),Q=new Float32Array(H.count*3);for(let _e=0;_e<H.count;_e++){let Be=1-(H.getY(_e)-j)/(G-j),$=Be*(I.length-1),he=Math.min(I.length-2,Math.floor($)),Se=I[he].clone().lerp(I[he+1],$-he);Q.set([Se.r,Se.g,Se.b],_e*3)}z.setAttribute("color",new tn(Q,3)),F.vertexColors=!0,F.color.set(16777215),F.emissive.set(0),F.emissiveIntensity=0,F.userData.grad=!0}O.material=F,O.renderOrder=1}else/_cream$/.test(P)&&(O.material=new un({color:new Ee(o.web),emissive:new Ee(o.web),emissiveIntensity:.3,roughness:.38,clearcoat:.2,clearcoatRoughness:.15,sheen:.5,sheenColor:new Ee(16774104)}),O.renderOrder=1)}),l.add(p);let v=()=>s.clientWidth/Math.max(1,s.clientHeight),S=()=>{let O=v(),P=Po.degToRad(c.fov/2),F=Math.max(_*1.3/2,m*2*1.95/(2*O));c.aspect=O,c.updateProjectionMatrix();let z=F/Math.tan(P);c.position.set(0,_*.52,z),c.lookAt(0,_*.5,0),f.scale.set(m*6.2,m*6.2,1)},y=()=>{let O=s.clientWidth,P=s.clientHeight;!O||!P||(a.setSize(O,P,!1),S())};y();let w=new ResizeObserver(y);w.observe(s);let M={scroll:0,sx:0,sy:0,px:0,py:0,rot:0,run:!0,dragA:0},x=O=>{let P=s.getBoundingClientRect();M.px=(O.clientX-P.left)/P.width*2-1,M.py=(O.clientY-P.top)/P.height*2-1};addEventListener("pointermove",x);let b=new Eo,R=0,A=()=>{if(R=requestAnimationFrame(A),!M.run)return;let O=b.getElapsedTime();M.sx+=(M.px-M.sx)*.06,M.sy+=(M.py-M.sy)*.06;let P=-.35+M.scroll*Math.PI*1.1+Math.sin(O*.3)*.08+M.sx*.2;M.rot+=(P-M.rot)*.06,p.rotation.y=M.rot,l.environmentRotation.y=-M.sx*1.1+M.scroll*.8,f.position.x=M.sx*_*.1,f.position.z=-M.sy*_*.04,p.position.y=Math.sin(O*.7)*.01*_,a.render(l,c)};A();let D=new IntersectionObserver(O=>{M.run=O[0].isIntersecting});D.observe(s);let L={setScroll:O=>{M.scroll=O},pause:O=>{M.run=!O},dispose:()=>{cancelAnimationFrame(R),w.disconnect(),D.disconnect(),removeEventListener("pointermove",x),a.dispose(),a.forceContextLoss()},state:M};return i&&i(L),L}var Pi=[{id:"radiance-elixir",name:"Intense Radiance 24K Gold Oil Serum",type:"Natural peptides collagen boost with saffron & gold",size:"30 ml",price:199,tint:"#F4E2BF"},{id:"aurora-bloom",name:"Absolute Brillance Cr\xE8me",type:"Firming & barrier renewal with bakuchi & saffron",size:"50 g",price:99,tint:"#F6DEDC"},{id:"ageless-oasis",name:"Bio-Collagen Glow Oil",type:"Age-defying formula with pomegranate & saffron",size:"30 ml",price:109,tint:"#F5E9BC"},{id:"celestial-glow",name:"Phyto-Active Hydrating Cleanser",type:"Brightening & barrier support with saffron, turmeric & sandalwood",size:"100 ml",price:79,tint:"#F3EDCB"},{id:"lifting-serum",name:"Advanced Youth Lifting Serum",type:"Visible firmness & barrier support with bakuchi, bearberry & saffron",size:"50 ml",price:149,tint:"#EADFEE"},{id:"longevity-serum",name:"Eternal Youth Longevity Serum",type:"Advanced tone renewal & dark spot care with kumkumadi, saffron & gold",size:"50 ml",price:169,tint:"#EADCC8"},{id:"eye-creme",name:"Evergen\xE8 Eye Cr\xE8me",type:"Brightening & firming with omegas, saffron & gold",size:"20 g",price:89,tint:"#F1E4D8"},{id:"triphase-essence",name:"Eternal Glow Triphase Essence",type:"Illuminating hydration & dewy radiance with saffron, gold & fermented botanicals",size:"100 ml",price:119,tint:"#F3D7C0"},{id:"serene-flora",name:"Botanic Calm Moisturiser",type:"Brightening & pore perfecting with licorice & fermented infusions",size:"50 g",price:99,tint:"#E4ECDD"},{id:"twilight-whispers",name:"Cell-Renewal Toning Mist",type:"Anti-inflammatory toner with vetiver & calendula",size:"100 ml",price:59,tint:"#E3E1F0"},{id:"floral-harmony",name:"Brightening & Hydrating Toning Mist",type:"Antioxidant-rich hydrosols of guava & rose",size:"100 ml",price:59,tint:"#F3E5EA"},{id:"gel-mask",name:"Cloud Skin Recovery Gel Mask",type:"Calming hydration & barrier support with calendula & saffron",size:"100 g",price:89,tint:"#DEECEA"},{id:"mud",name:"Mineral Resurfacing Mud",type:"Exfoliates, smooths & brightens with sandalwood, madderroot & rose honey",size:"100 g",price:79,tint:"#EADDD3"},{id:"body-essence",name:"Pure Gold Body Essence",type:"Luminous hydration & silken glow with apricot, saffron & gold",size:"100 ml",price:99,tint:"#F6E3B8"},{id:"lip-oil",name:"Saffron Lip Oil",type:"Plumping hydration & nourishment with rosehip & lychee",size:"10 ml",price:45,tint:"#F7DAD3"},{id:"mango-glaze",name:"Mango Lip Glaze",type:"Plumping hydration & nourishment with mango & lychee",size:"10 ml",price:45,tint:"#F8E3B4"},{id:"rose-plum",name:"Anti-oxidant Rich Lip Cr\xE8me",type:"Plumping & collagen boost with mango & malabar plum",size:"10 g",price:35,tint:"#ECD4DF"}],Cm=[{key:"floral-harmony",id:"floral-harmony",x:.382,y:.585,s:1},{key:"body-essence",id:"body-essence",x:.462,y:.612,s:.93},{key:"triphase-essence",id:"triphase-essence",x:.541,y:.612,s:.9},{key:"celestial-glow",id:"celestial-glow",x:.62,y:.585,s:1}],Kc={"radiance-elixir":"24K gold & saffron","aurora-bloom":"Bakuchi & saffron","ageless-oasis":"Pomegranate & saffron","celestial-glow":"Turmeric & sandalwood","lifting-serum":"Bakuchi & bearberry","longevity-serum":"Kumkumadi & gold","eye-creme":"Colloidal gold & loban","triphase-essence":"Saffron & Fermentologie 21","serene-flora":"Licorice","twilight-whispers":"Vetiver & calendula","floral-harmony":"Guava & rose","gel-mask":"Calendula & saffron",mud:"Sandalwood & rose honey","body-essence":"Apricot & gold","lip-oil":"Rosehip & lychee","mango-glaze":"Mango & lychee","rose-plum":"Mango & Malabar plum"},fl={"radiance-elixir":"lifestyle/l-bed.jpg","aurora-bloom":"lifestyle/l-vanity.jpg","ageless-oasis":"lifestyle/l-oildrop.jpg","celestial-glow":"lifestyle/r-morning.jpg","lifting-serum":"lifestyle/r-morning.jpg","longevity-serum":"lifestyle/r-evening.jpg","eye-creme":"lifestyle/r-evening.jpg","triphase-essence":"lifestyle/hero-slab.jpg","serene-flora":"lifestyle/l-portrait.jpg","twilight-whispers":"lifestyle/l-tennis.jpg","floral-harmony":"lifestyle/l-mist.jpg","gel-mask":"lifestyle/r-reset.jpg",mud:"lifestyle/r-reset.jpg","body-essence":"lifestyle/l-body.jpg","lip-oil":"lifestyle/r-lipsbody.jpg","mango-glaze":"lifestyle/r-lipsbody.jpg","rose-plum":"lifestyle/r-lipsbody.jpg"},Zc={"radiance-elixir":{line:"When skin looks alive, you stop performing put-together.",desc:"Visible radiance from the very first use. Saffron, rose and Swarn Bhasma are slow-infused into rosehip, jojoba and almond oils, so skin looks luminous and feels nourished from the first application.",how:"Warm two to three pumps between your palms, then massage gently into the face, neck and d\xE9colletage. Use the last thing before bed, or apply before makeup for a radiant base. Shake well before use.",best:1,award:"Gold Winner 2025"},"aurora-bloom":{line:"Your skin looks brightest when its barrier is strong.",desc:"You notice the difference first in how your skin holds up through the day. Bakuchi, often used as a gentler alternative to retinol, is paired with saffron in a daily cr\xE8me that strengthens the barrier first, so firmness follows.",how:"Gently massage a small amount onto the face, neck and d\xE9colletage after cleansing. For all skin types.",best:1,award:"Over 50s 2026"},"ageless-oasis":{line:"Skin that looks like it has kept something in reserve.",desc:"You reach for this oil on the mornings you want skin to look rested without effort. Pomegranate and saffron are carried in a lightweight daily oil that sits well under makeup or on its own.",how:"Dispense two to three drops onto damp skin and massage gently into the face, neck and d\xE9colletage in upward strokes until fully absorbed. Use morning and evening. For dry to normal skin.",best:1,award:"Over 40s 2026"},"celestial-glow":{line:"The most repeated step in your routine, finally treated like one.",desc:"Skin cleansed with a comfortable finish. Saffron, turmeric and sandalwood are infused into a hydrating cleanser that lifts away makeup and impurities while leaving skin feeling calm and supported.",how:"Apply two to three pumps to damp skin and massage in gentle circles over the face and neck. Rinse thoroughly. Use morning and evening.",best:1,award:"Finalist 2024"},"lifting-serum":{line:"Your skin builds resilience, every morning.",desc:"Your morning routine is the one you keep, so this serum builds resilience there. Bakuchi, often used as a gentler alternative to retinol, is paired with bearberry and saffron in a lightweight serum that layers easily under moisturiser and sunscreen.",how:"Apply two to three drops to damp skin each morning and allow to absorb before layering with your moisturiser and sunscreen. Shake well before use.",isNew:1},"longevity-serum":{line:"Sleep on it and skin takes it from there.",desc:"You do the least for your skin at night, and this serum makes those hours count. Kumkumadi, saffron and Swarn Bhasma come together in a nightly serum that settles in as you sleep, so you wake to skin that looks more even, rested and radiant.",how:"Apply two to three drops to damp skin nightly and allow to absorb before sealing with your moisturiser or facial oil. Shake well before use.",isNew:1},"eye-creme":{line:"The first place tiredness shows. The first place it should ease.",desc:"The eye area looking visibly brighter and firmer, with a featherlight feel. Colloidal gold, loban and saffron are held in a lightweight cr\xE8me formulated specifically for the delicate skin around the eyes.",how:"Apply a pearl-sized amount around the eye contour and gently pat with your ring finger until absorbed. Use morning and evening.",isNew:1},"triphase-essence":{line:"Your radiance builds one layer at a time.",desc:"Your skin gets something different from each phase. Hydrosols of rose, marigold, gotu kola and saffron come first, then Swarn Bhasma, then MY\u015AAA Fermentologie 21, pressed in daily for radiance that builds layer by layer.",how:"Shake well before use. Dispense into the palms and gently press onto the face, neck and d\xE9colletage until absorbed. Use daily, morning and evening.",isNew:1},"serene-flora":{line:"Your skin can feel calm and light at once.",desc:"You get the calm of a richer moisturiser with the lightness your skin needs. Licorice and fermented botanicals are set into a base made for oily to normal skin, leaving it brighter with an airy finish.",how:"Gently massage a small amount onto the face, neck and d\xE9colletage after cleansing. For oily to normal skin."},"twilight-whispers":{line:"Thirty seconds that reset how the rest of your routine sits.",desc:"Your skin feels calmer the moment this touches it. Vetiver and calendula are distilled into a lightweight mist that preps skin before the rest of your routine, or resets it any time of day.",how:"Two to three spritzes on cleansed skin. Reapply whenever the mood strikes. Shake well before use. For dry to normal skin."},"floral-harmony":{line:"Freshness you can carry with you all day long.",desc:"You carry this for the middle of the day, when skin starts to feel flat. Guava and rose hydrosols, rich in antioxidants, bring back a brighter, hydrated look with every spritz.",how:"Two to three spritzes on cleansed skin. Reapply whenever the mood strikes. Shake well before use. For all skin types."},"gel-mask":{line:"For the days your skin needs a reset.",desc:"Skin that feels calm, hydrated and steady again. Calendula, saffron and vanilla are folded into a cooling gel mask alongside MY\u015AAA Fermentologie 21, our signature 21-botanical ferment, so skin is soothed on the surface and supported beneath it.",how:"Apply a generous layer to clean skin and leave on for 15 to 20 minutes. Rinse thoroughly or remove with a damp cloth. Use two to three times a week, or whenever skin feels stressed.",isNew:1},mud:{line:"The skin underneath is already there. This just clears the way.",desc:"A visibly brighter, smoother complexion after every use. Dead Sea mud draws out what is sitting on the surface, while sandalwood, manjistha and rose honey leave skin looking clear and renewed.",how:"Apply a thin layer to clean, dry skin. Leave on for 10 to 15 minutes, gently massage with damp fingertips and rinse thoroughly. Use one to two times weekly.",isNew:1},"body-essence":{line:"Every part of you gets the same care now.",desc:"Skin, from neck to ankle, left with the same luminous hydration usually reserved for the face. Apricot kernel oil, saffron and Swarn Bhasma are blended into a silky body essence that absorbs into a silken finish.",how:"Shake well before use. Apply evenly to clean skin for luminous hydration and a radiant golden glow. Use daily.",isNew:1},"lip-oil":{line:"The step lips finally get.",desc:"Lips left soft, plump and nourished, cared for the way the rest of skin already is. Saffron, rosehip and lychee come together in an oil rich enough for overnight repair, light enough for daytime wear.",how:"Apply generously as needed throughout the day, or leave on overnight for deep nourishment, plumping hydration and renewal.",isNew:1},"mango-glaze":{line:"A little gloss, a lot of care.",desc:"Lips left soft, glossy and nourished. Mango and lychee are set into a light glaze that wears comfortably through the day.",how:"Apply generously as needed throughout the day, or leave on overnight for deep nourishment.",isNew:1},"rose-plum":{line:"Lips remember what they are given.",desc:"Lips left soft and protected through the day. Mango and Malabar plum are melted into a rich cr\xE8me that locks in moisture, so lips stay comfortable far longer than a balm alone.",how:"Apply generously as needed throughout the day, or leave on overnight as a lip mask for deep nourishment.",award:"Editors\u2019 Choice 2024"}},cv={"radiance-elixir":[["Carol","Magnificent product that my skin loves, not greasy and absorbed easily. I use it in the mornings with moisturiser and on its own in the evenings. My face is always glowing."],["Aum","Beautiful facial oil with a luxurious feel. Gives my skin a healthy glow, keeps it hydrated, and works perfectly before makeup."]],"aurora-bloom":[["Jane Thompson","It is strongly hydrating and beautiful under make-up. It stops my foundation clinging to dry spots."],["Taj","The texture is smooth and absorbs well without leaving any greasy residue. My skin feels more balanced and looks healthier overall."]],"ageless-oasis":[["Esther","I love how lightweight it is and glides smoothly on my skin. Deeply hydrated and glowing skin is what I get."],["C.","My skin felt glowier, brighter. I loved putting it under my makeup as a base layer."]],"celestial-glow":[["Lee-Ann De Wet","My skin feels clean without the dried out feeling. It is like a gel without the foam, and good for my sensitive skin."],["Melody","Even from the first application I could feel my skin liven up. My skin is brighter."]],"floral-harmony":[["Nina","It smells gorgeous, so hydrating and full of goodness for your skin. I use it under makeup and under my nightly serum."],["Helmut Uhlmann","The perfect pick-me-up whenever I feel drowsy, dehydrated or flat."]],"serene-flora":[["Sunayana Menon","Incredibly lightweight on the skin and absorbs like a dream. My skin feels fresh, soft, and perfectly hydrated."],["Lee-Ann De Wet","Works for my combination skin and calms my breakouts. No oily feel after applying."]],"twilight-whispers":[["Esther","This mist now lives in my bag. I love it on my bare face or over makeup for a dewy look."],["Sarah","I have used loads of facial mists and this is my favourite one ever."]]};var ps=Object.fromEntries(Pi.map(s=>[s.id,s])),Pm=s=>`$${s} AUD`,Kd=[["cleanse","Cleanse & tone",["celestial-glow","twilight-whispers","floral-harmony","triphase-essence"]],["serums","Serums & oils",["radiance-elixir","lifting-serum","longevity-serum","ageless-oasis","eye-creme"]],["moisturise","Moisturise",["aurora-bloom","serene-flora"]],["masks","Masks",["gel-mask","mud"]],["body","Body & lips",["body-essence","lip-oil","mango-glaze","rose-plum"]]],uv=s=>(Kd.find(e=>e[2].includes(s))||[])[0],hv={cleanse:"Massage onto damp skin morning and evening, then rinse with lukewarm water. Follow with a toning mist.",serums:"After cleansing and toning, warm a few drops between the palms and press into face and neck. Morning and night.",moisturise:"Smooth over face and neck as the last step of your ritual, morning and night.",masks:"Apply an even layer to clean skin, leave for 10 to 15 minutes, then rinse or remove gently. Use once or twice a week.",body:"Press one to two pumps into the palm, warm gently and smooth over the skin, from neck to ankle."},fA=s=>{let e=s.type.split(/ with /)[1];return e?e.split(/,\s*|\s&\s/).map(t=>t.trim()).filter(Boolean):[]},pA=[["saffron","Kashmiri saffron carries crocin and safranal, plant compounds studied for their antioxidant activity and long prized for a luminous complexion."],["turmeric","Turmeric\u2019s curcumin is a well-studied antioxidant and a staple of Ayurvedic rituals for brighter-looking skin."],["sandalwood","Sandalwood is a classic Ayurvedic ingredient, used to cool and calm skin and leave it feeling soft."],["gold","24K gold is used for its smooth, light-reflecting finish and a long tradition in Ayurvedic beauty."],["bakuchi","Bakuchi (bakuchiol) is a plant-derived alternative to retinol, studied for visibly firmer-looking skin without the usual irritation."],["licorice","Licorice root contains glabridin, studied for helping skin look more even in tone."],["licence","Licorice root contains glabridin, studied for helping skin look more even in tone."],["guava","Guava is rich in vitamin C-type antioxidants that help skin look fresh and bright."],["rose honey","Rose honey is a natural humectant: it draws water to the skin and leaves it soft."],["rose","Rose hydrosol is steam-distilled, gentle and softening, a long-loved toning ingredient."],["vetiver","Vetiver is a grounding root extract traditionally used to calm and balance stressed skin."],["calendula","Calendula is well known for soothing skin that feels tired or sensitive."],["pomegranate","Pomegranate is rich in polyphenols, plant antioxidants that help protect skin from daily stress."],["kumkumadi","Kumkumadi is a classical Ayurvedic blend, centred on saffron, used for tone and radiance."],["omega","Plant omegas cushion the delicate eye area and help support the skin barrier."],["madderroot","Madderroot (manjistha) is an Ayurvedic root used in clarifying, brightening rituals."],["apricot","Apricot oil is light, rich in fatty acids and absorbs quickly to soften skin."],["peptide","Peptides are short amino-acid chains used to support the look of firmer, bouncier skin."],["ferment","Fermented botanicals are used to refine the look of texture and pores while staying gentle."],["beerberry","Berry extracts bring plant antioxidants that help shield skin from everyday stress."]],mA=s=>{let e=s.toLowerCase(),t=pA.find(n=>e.includes(n[0]));return t?t[1]:"A Himalayan botanical, cold-pressed or gently processed to keep its active compounds intact."},gA=[["brighten","Brighter-looking skin","Helps skin look clearer and more radiant with regular use."],["illuminat","Dewy radiance","A soft, light-catching glow that looks like skin, not shimmer."],["barrier","Barrier support","Helps skin hold on to moisture and stay comfortable through the day."],["firm","Visible firmness","Helps skin look smoother, plumper and more lifted."],["hydrat","Deep hydration","Water-binding botanicals leave skin soft, supple and cushioned."],["calm","Calmer skin","Soothing plants help skin that feels tired or reactive settle down."],["inflammat","Soothing balance","Gentle plant extracts help skin feel calm and even."],["pore","Refined texture","Helps skin look smoother with a more even surface."],["renewal","Tone renewal","Supports a fresher, more even-looking complexion."],["tone","Even-looking tone","Targets the look of dullness and dark spots."],["age","Youthful look","Antioxidant-rich botanicals help skin look rested and resilient."],["plump","Plumped finish","Cushioning oils leave a fuller, smoother look."],["exfol","Smoother surface","Gently polishes away dullness to reveal softer skin."],["nourish","Rich nourishment","Plant oils feed skin and leave it feeling comfortable."],["glow","Luminous finish","A silken, healthy-looking glow."]],_A=s=>{let e=s.type.toLowerCase().split(" with ")[0],t=[];return gA.forEach(n=>{e.includes(n[0])&&t.length<4&&t.push(n)}),[["","Certified organic","Plant-based formulas, made without harsh additives."],["","Small-batch freshness","Made in small runs so every bottle arrives fresh."],["","Gentle on skin","Cruelty-free and designed for daily use."]].forEach(n=>{t.length<4&&t.push(n)}),t},xA=[["Certified organic","Himalayan botanicals, Kashmiri saffron and cold-pressed oils, grown and gathered with care."],["Cruelty-free","Never tested on animals, at any stage."],["Small batch","Handcrafted in limited runs so every bottle arrives fresh."],["Ingredients you can read","Every formula pairs time-honoured botanicals with the science to make them work."]],jc=s=>s.charAt(0).toUpperCase()+s.slice(1),vA=(s,e)=>`<a class="pc" href="#/product/${s.id}" style="--tint:${s.tint}"><span class="pc-img"><img src="products/${s.id}.webp" alt="${s.name}" loading="lazy"><img class="ing" src="${fl[s.id]||"lifestyle/r-morning.jpg"}" alt="" loading="lazy"></span><span class="pc-no">${String(e+1).padStart(2,"0")}</span><b>${s.name}</b><i>${s.size} \xB7 ${Pm(s.price)}</i></a>`,yA=`
#pg{position:fixed;inset:0;z-index:35;background:#FBF8F3;color:#22131B;overflow-y:auto;overflow-x:hidden;opacity:0;visibility:hidden;transition:opacity .55s ease,visibility 0s .55s;-webkit-overflow-scrolling:touch}
#pg.on{opacity:1;visibility:visible;transition:opacity .55s ease}
body.pg #gl,body.pg #skip,body.pg #enter2{visibility:hidden}
#pg .w{padding:calc(var(--hdr)*2 + 40px) var(--pad) 0;max-width:1480px;margin:0 auto}
#pg .eyebrow{display:block;font-size:11px;letter-spacing:.34em;text-transform:uppercase;color:#8C6B28;margin-bottom:18px}
#pg h1{font-size:clamp(40px,6vw,96px);line-height:1.02;letter-spacing:-.02em;max-width:16ch}
#pg h2{font-size:clamp(28px,3.4vw,52px);line-height:1.08}
#pg .lead{font-size:clamp(16px,1.35vw,20px);line-height:1.6;color:rgba(34,19,27,.76);max-width:56ch;margin:26px 0 0}
#pg .sec{padding:clamp(56px,9vh,110px) 0 0}
#pg .rule{height:1px;background:rgba(34,19,27,.14);border:0;margin:0}
#pg.shop-pg{background:#fff}
#pg .shop{padding-top:calc(var(--hdr)*2)}
#pg .shead{padding:clamp(44px,8vh,96px) var(--pad) clamp(34px,5vh,60px);max-width:1480px;margin:0 auto;display:grid;grid-template-columns:1.2fr 1fr;gap:clamp(24px,5vw,90px);align-items:end}
#pg .shead h1{max-width:none;font-size:clamp(34px,5.4vw,92px)}#pg .shead h1 span{display:block;white-space:nowrap}
#pg .shead .lead{margin:0 0 6px;max-width:44ch}
#pg .sbar{position:sticky;top:calc(var(--hdr)*2);z-index:3;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:14px var(--pad);background:#fff;border-top:1px solid rgba(34,19,27,.1);border-bottom:1px solid rgba(34,19,27,.1)}
#pg .sbar .cnt{font-size:11px;letter-spacing:.22em;text-transform:uppercase;color:rgba(34,19,27,.55)}
#pg .sbar .chips{margin:0;gap:6px;justify-content:flex-end}
#pg .sbar .chips button{padding:8px 13px;font-size:10px}
#pg .sgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:clamp(26px,3.4vw,52px) clamp(10px,1.2vw,18px);padding:clamp(24px,4vh,44px) var(--pad) clamp(40px,7vh,90px);background:#fff;max-width:1560px;margin:0 auto}
#pg .sc{position:relative;display:block}
#pg .sc .im{position:relative;display:block;aspect-ratio:4/5;background:var(--tint);overflow:hidden}
#pg .sc .im img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;transition:transform 1.4s cubic-bezier(.2,.7,.1,1),opacity .6s}
#pg .sc .im img.ing{opacity:0;transform:scale(1.08)}
#pg .sc:hover .im img.ing{opacity:1;transform:scale(1)}
#pg .sc .chip{position:absolute;left:12px;bottom:12px;right:12px;z-index:2;padding:10px 12px;background:rgba(255,255,255,.92);font-size:10px;letter-spacing:.18em;text-transform:uppercase;color:#22131B;opacity:0;transform:translateY(8px);transition:opacity .5s,transform .6s cubic-bezier(.2,.7,.1,1)}
#pg .sc .chip em{display:block;font-style:normal;color:#8C6B28;margin-bottom:3px}
#pg .sc:hover .chip{opacity:1;transform:none}
#pg .sc .tag{position:absolute;left:12px;top:12px;z-index:2;font-size:10px;letter-spacing:.22em;text-transform:uppercase;background:#22131B;color:#fff;padding:6px 10px}
#pg .sc .meta{display:flex;justify-content:space-between;gap:12px;align-items:baseline;margin-top:16px}
#pg .sc h4{margin:0;font-size:clamp(17px,1.4vw,22px);font-weight:400;line-height:1.15}
#pg .sc i{font-style:normal;font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:rgba(34,19,27,.62);white-space:nowrap}
#pg .sc small{display:block;margin-top:5px;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:rgba(34,19,27,.5)}
@media(max-width:700px){#pg .sc .meta{flex-direction:column;gap:4px}}
@media(max-width:1100px){#pg .sgrid{grid-template-columns:repeat(3,1fr)}}
@media(max-width:700px){#pg .sgrid{grid-template-columns:repeat(2,1fr)}#pg .shead{grid-template-columns:1fr}#pg .sbar .chips{display:none}}
#pg .chips{display:flex;gap:10px;flex-wrap:wrap;margin:44px 0 38px}
#pg .chips button{padding:11px 18px;border:1px solid rgba(34,19,27,.25);border-radius:40px;font-size:11px;letter-spacing:.2em;text-transform:uppercase;transition:background .3s,color .3s,border-color .3s}
#pg .chips button.on,#pg .chips button:hover{background:#22131B;color:#FBF8F3;border-color:#22131B}
#pg .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,260px),1fr));gap:clamp(18px,2vw,34px) clamp(12px,1.4vw,22px)}
#pg .pc{position:relative;display:block}
#pg .pc-img{display:block;aspect-ratio:4/5;background:var(--tint);overflow:hidden;position:relative}
#pg .pc-img img{width:100%;height:100%;object-fit:cover;display:block;transition:transform 1.4s cubic-bezier(.2,.7,.1,1)}
#pg .pc-img img.ing{position:absolute;inset:0;opacity:0;transform:scale(1.08);transition:opacity .6s,transform 1.4s cubic-bezier(.2,.7,.1,1)}
#pg .pc:hover .pc-img img.ing{opacity:1;transform:scale(1)}
#pg .pc-no{position:absolute;left:14px;top:14px;font-size:11px;letter-spacing:.26em;color:#8C6B28}
#pg .pc b{display:block;font-family:var(--serif);font-weight:400;font-size:clamp(18px,1.5vw,22px);line-height:1.15;margin:16px 0 6px}
#pg .pc i{font-style:normal;font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:rgba(34,19,27,.6)}
#pg .btn{display:inline-block;margin-top:30px}
#pg .split{display:grid;grid-template-columns:1fr 1fr;gap:clamp(30px,6vw,110px);align-items:start}
#pg .steps{display:grid;gap:0}
#pg .step{display:grid;grid-template-columns:90px 1fr 1.2fr;gap:clamp(16px,3vw,50px);padding:clamp(34px,6vh,64px) 0;border-top:1px solid rgba(34,19,27,.14);align-items:start}
#pg .step .n{font-family:var(--serif);font-size:clamp(34px,4vw,60px);color:#B58B35;font-weight:300}
#pg .step h3{font-size:clamp(26px,2.6vw,40px);margin-bottom:12px}
#pg .step p{margin:0;color:rgba(34,19,27,.72);line-height:1.6;max-width:44ch}
#pg .mini{display:flex;gap:14px;flex-wrap:wrap}
#pg .mini a{display:block;width:clamp(110px,10vw,150px)}
#pg .mini a span{display:block;aspect-ratio:4/5;background:var(--tint);overflow:hidden}
#pg .mini img{width:100%;height:100%;object-fit:cover;display:block}
#pg .mini small{display:block;margin-top:10px;font-size:12px;line-height:1.35}
#pg .band{background:#3E0A16;color:#F4E6C6;margin-top:clamp(70px,11vh,130px);padding:clamp(60px,10vh,120px) var(--pad)}
#pg .band .in{max-width:1480px;margin:0 auto}
#pg .band .eyebrow{color:#F1DDA0}
#pg .cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:clamp(24px,3vw,48px);margin-top:46px}
#pg .cols div{border-top:1px solid rgba(241,221,160,.35);padding-top:20px}
#pg .cols b{display:block;font-family:var(--serif);font-weight:400;font-size:24px;margin-bottom:10px}
#pg .cols p{margin:0;line-height:1.6;opacity:.82;font-size:15px}

#pg .rv{opacity:0;transform:translateY(34px);transition:opacity 1s ease,transform 1.2s cubic-bezier(.2,.7,.1,1)}#pg .rv.in{opacity:1;transform:none}
#pg .sh{position:relative;height:min(94vh,980px);min-height:560px;color:#fff;display:flex;align-items:flex-end;overflow:hidden;background:#1a1210}
#pg .sh img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
#pg .sh::after{content:'';position:absolute;inset:0;background:linear-gradient(to top,rgba(14,8,8,.78),rgba(14,8,8,.1) 60%,rgba(14,8,8,.3))}
#pg .sh .in{position:relative;z-index:1;padding:0 var(--pad) clamp(44px,8vh,96px);max-width:1480px;margin:0 auto;width:100%}
#pg .sh .eyebrow{color:#F1DDA0}#pg .sh h1{color:#fff;max-width:11ch;font-size:clamp(52px,8.4vw,148px)}
#pg .sh p{max-width:46ch;margin:26px 0 0;font-size:clamp(16px,1.4vw,21px);line-height:1.6;color:rgba(255,255,255,.86)}
#pg .stIntro{padding:clamp(80px,14vh,170px) var(--pad);max-width:1280px;margin:0 auto;text-align:center}
#pg .stIntro h2{font-size:clamp(34px,4.8vw,78px);max-width:18ch;margin:0 auto;letter-spacing:-.015em}
#pg .stIntro p{margin:30px auto 0;max-width:58ch;font-size:clamp(16px,1.3vw,20px);line-height:1.75;color:rgba(34,19,27,.76)}
#pg .fnd{display:grid;grid-template-columns:.85fr 1.15fr;gap:clamp(30px,7vw,120px);align-items:center;max-width:1480px;margin:0 auto;padding:0 var(--pad) clamp(80px,13vh,160px)}
#pg .fnd .pt{aspect-ratio:4/5;overflow:hidden;background:#eee}#pg .fnd .pt img{width:100%;height:100%;object-fit:cover;display:block}
#pg .fnd p{font-size:clamp(16px,1.3vw,20px);line-height:1.75;color:rgba(34,19,27,.78);margin:22px 0 0;max-width:54ch}
#pg .fnd blockquote{margin:clamp(30px,5vw,54px) 0 0;padding-top:26px;border-top:1px solid rgba(34,19,27,.2);font-family:var(--serif);font-size:clamp(24px,2.8vw,42px);line-height:1.18;max-width:20ch}
#pg .fnd cite{display:block;margin-top:18px;font-style:normal;font-size:11px;letter-spacing:.24em;text-transform:uppercase;color:#8C6B28}
#pg .pil{background:#1a0d10;color:#F4E6C6;padding:clamp(70px,11vh,140px) var(--pad)}
#pg .pil .in{max-width:1480px;margin:0 auto}#pg .pil .eyebrow{color:#E3C27A}#pg .pil h2{color:#F4E6C6;max-width:16ch;font-size:clamp(34px,4.6vw,74px)}
#pg .pil .pg3{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(12px,1.6vw,26px);margin-top:clamp(40px,6vw,80px)}
#pg .pil .pc3{position:relative;aspect-ratio:3/4.2;overflow:hidden;display:flex;align-items:flex-end;padding:clamp(20px,2vw,32px)}
#pg .pil .pc3 img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform 1.6s cubic-bezier(.2,.7,.1,1)}
#pg .pil .pc3:hover img{transform:scale(1.06)}
#pg .pil .pc3::after{content:'';position:absolute;inset:0;background:linear-gradient(to top,rgba(14,6,8,.88),rgba(14,6,8,0) 62%)}
#pg .pil .pc3 div{position:relative;z-index:1}#pg .pil .pc3 em{font-style:normal;font-size:11px;letter-spacing:.28em;color:#E3C27A}
#pg .pil .pc3 h3{margin:10px 0 10px;font-size:clamp(22px,2vw,32px);font-weight:400;color:#fff}#pg .pil .pc3 p{margin:0;font-size:14.5px;line-height:1.6;color:rgba(244,230,198,.84)}
#pg .prc{max-width:1480px;margin:0 auto;padding:clamp(80px,13vh,160px) var(--pad) 0}
#pg .prc .steps2{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(12px,1.6vw,26px);margin-top:clamp(36px,5vw,64px)}
#pg .prc figure{margin:0}#pg .prc figure .im{aspect-ratio:4/5;overflow:hidden;display:block}
#pg .prc figure img{width:100%;height:100%;object-fit:cover;display:block;transition:transform 1.6s cubic-bezier(.2,.7,.1,1)}#pg .prc figure:hover img{transform:scale(1.05)}
#pg .prc figcaption{padding-top:18px}#pg .prc figcaption em{font-style:normal;font-size:11px;letter-spacing:.28em;color:#8C6B28}
#pg .prc figcaption b{display:block;font-family:var(--serif);font-weight:400;font-size:clamp(22px,2vw,30px);margin:8px 0}#pg .prc figcaption p{margin:0;font-size:15px;line-height:1.6;color:rgba(34,19,27,.72)}
#pg .stats{display:grid;grid-template-columns:repeat(4,1fr);max-width:1480px;margin:clamp(70px,11vh,130px) auto 0;padding:0 var(--pad)}
#pg .stats div{border-top:1px solid rgba(34,19,27,.2);padding:24px 20px 0 0}#pg .stats b{display:block;font-family:var(--serif);font-weight:400;font-size:clamp(34px,4vw,64px);line-height:1}#pg .stats span{display:block;margin-top:12px;font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:rgba(34,19,27,.6);line-height:1.5}
#pg .pano{position:relative;margin-top:clamp(80px,13vh,160px);height:min(80vh,760px);overflow:hidden;color:#fff;display:flex;align-items:center;justify-content:center;text-align:center}
#pg .pano img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}#pg .pano::after{content:'';position:absolute;inset:0;background:rgba(14,10,10,.42)}
#pg .pano div{position:relative;z-index:1;padding:0 var(--pad)}#pg .pano .eyebrow{color:#F1DDA0}#pg .pano h2{color:#fff;max-width:18ch;margin:0 auto;font-size:clamp(34px,5.2vw,86px);line-height:1.04}
#pg .pano p{margin:24px auto 0;max-width:46ch;line-height:1.7;color:rgba(255,255,255,.86)}
#pg .cta{background:#EFE5D6;text-align:center;padding:clamp(70px,11vh,130px) var(--pad)}#pg .cta h2{max-width:16ch;margin:0 auto}#pg .cta .btn{display:inline-block;margin-top:34px}
#pg .jh{max-width:1480px;margin:0 auto;padding:calc(var(--hdr)*2 + clamp(40px,8vh,90px)) var(--pad) 0}
#pg .jh h1{max-width:12ch;font-size:clamp(52px,8vw,136px)}
#pg .jh .lead{max-width:48ch}
#pg .jf{display:grid;grid-template-columns:1.35fr 1fr;gap:clamp(20px,3vw,50px);align-items:end;margin-top:clamp(40px,6vw,80px)}
#pg .jf .ph{display:block;aspect-ratio:4/3.1;overflow:hidden;position:relative;background:#222}
#pg .jf .ph img,#pg .jc .ph img{width:100%;height:100%;object-fit:cover;display:block;transition:transform 1.6s cubic-bezier(.2,.7,.1,1)}
#pg .jf:hover .ph img,#pg .jc:hover .ph img{transform:scale(1.05)}
#pg .jf .tx{padding-bottom:12px}#pg .jf h2{font-size:clamp(30px,3.6vw,60px);line-height:1.06;margin:14px 0 20px}#pg .jf p{margin:0;font-size:16px;line-height:1.7;color:rgba(34,19,27,.74);max-width:42ch}
#pg .meta2{display:flex;gap:16px;align-items:center;font-size:11px;letter-spacing:.22em;text-transform:uppercase;color:rgba(34,19,27,.55)}#pg .meta2 b{font-weight:400;color:#8C6B28}
#pg .rd{display:inline-flex;gap:10px;align-items:center;margin-top:26px;font-size:11px;letter-spacing:.24em;text-transform:uppercase;border-bottom:1px solid #22131B;padding-bottom:5px}
#pg .jchips{margin:clamp(50px,8vw,100px) 0 0}
#pg .jg{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(30px,4vw,64px) clamp(16px,2vw,32px);margin-top:36px}
#pg .jc{display:block}#pg .jc .ph{aspect-ratio:3/4.4;overflow:hidden;position:relative;background:#222}
#pg .jc:nth-child(3n+2){margin-top:clamp(30px,6vw,90px)}
#pg .jc h3{font-size:clamp(22px,2vw,32px);font-weight:400;line-height:1.12;margin:18px 0 10px}#pg .jc p{margin:0;font-size:15px;line-height:1.6;color:rgba(34,19,27,.72);max-width:38ch}
#pg .jc .meta2{margin-top:18px}
#pg .press{max-width:1480px;margin:clamp(80px,12vh,150px) auto 0;padding:34px var(--pad) 0;border-top:1px solid rgba(34,19,27,.16);text-align:center}
#pg .press .row{display:flex;flex-wrap:wrap;justify-content:center;gap:12px clamp(28px,5vw,70px);margin-top:26px;font-family:var(--serif);font-size:clamp(20px,2vw,30px);color:rgba(34,19,27,.62)}
#pg .nl{background:#3A0F14;color:#F4E6C6;margin-top:clamp(70px,11vh,130px);padding:clamp(60px,10vh,120px) var(--pad);text-align:center}#pg .nl h2{color:#F4E6C6;margin:0 auto;max-width:16ch}#pg .nl p{margin:18px auto 0;max-width:44ch;color:rgba(244,230,198,.76);line-height:1.6}
#pg .nl form{display:flex;gap:10px;max-width:520px;margin:34px auto 0}#pg .nl input{flex:1;background:transparent;border:0;border-bottom:1px solid rgba(244,230,198,.5);color:#F4E6C6;padding:12px 2px;font:inherit}#pg .nl button{border:1px solid #E3C27A;color:#E3C27A;padding:12px 22px;font-size:11px;letter-spacing:.22em;text-transform:uppercase}
@media(max-width:900px){#pg .fnd,#pg .jf{grid-template-columns:1fr}#pg .pil .pg3,#pg .prc .steps2,#pg .jg{grid-template-columns:1fr}#pg .stats{grid-template-columns:1fr 1fr}#pg .jc:nth-child(3n+2){margin-top:0}}
#pg .quote{font-family:var(--serif);font-size:clamp(26px,3.2vw,50px);line-height:1.18;max-width:26ch;font-weight:350}
#pg .jr{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,340px),1fr));gap:clamp(24px,3vw,46px);margin-top:50px}
#pg .jr a{display:block;border-top:1px solid rgba(34,19,27,.14);padding-top:20px}
#pg .jr .ph{aspect-ratio:3/2;margin-bottom:22px;overflow:hidden;background:var(--tint)}
#pg .jr .ph img{width:100%;height:100%;object-fit:cover;display:block;transition:transform 1.4s cubic-bezier(.2,.7,.1,1)}
#pg .jr a:hover img{transform:scale(1.05)}
#pg .jr h3{font-size:clamp(22px,2vw,30px);line-height:1.15;margin:8px 0 12px}
#pg .jr p{margin:0;color:rgba(34,19,27,.7);line-height:1.55;font-size:15px}
#pg form{display:grid;gap:22px}
#pg label{display:block;font-size:10px;letter-spacing:.3em;text-transform:uppercase;color:#8C6B28;margin-bottom:8px}
#pg input,#pg textarea,#pg select{width:100%;font:inherit;font-size:17px;color:#22131B;background:transparent;border:0;border-bottom:1px solid rgba(34,19,27,.3);padding:10px 0;border-radius:0;outline:0}
#pg input:focus,#pg textarea:focus,#pg select:focus{border-color:#B58B35}
#pg textarea{min-height:120px;resize:vertical}
#pg .ok{display:none;padding:22px;border:1px solid #B58B35;margin-top:10px;font-family:var(--serif);font-size:22px}
#pg dl{margin:0}#pg dt{font-size:10px;letter-spacing:.3em;text-transform:uppercase;color:#8C6B28;margin:30px 0 8px}#pg dd{margin:0;line-height:1.6;font-size:17px}
#pg .prod{display:grid;grid-template-columns:1.1fr 1fr;gap:clamp(28px,5vw,90px);align-items:start}
#pg .prod .big{background:var(--tint);aspect-ratio:4/5;position:sticky;top:calc(var(--hdr)*2 + 20px);overflow:hidden}
#pg .prod .big img{width:100%;height:100%;object-fit:cover;display:block}
#pg .prod h1{font-size:clamp(34px,4vw,62px);max-width:14ch}
#pg .price{font-family:var(--serif);font-size:30px;margin:22px 0 4px}
#pg .size{font-size:11px;letter-spacing:.24em;text-transform:uppercase;color:rgba(34,19,27,.6)}
#pg .qty{display:flex;gap:14px;align-items:stretch;margin:30px 0 0}
#pg .qty .btn{margin:0;flex:1;text-align:center;padding:18px 28px}
#pg .acc{margin-top:40px;border-top:1px solid rgba(34,19,27,.16)}
#pg details{border-bottom:1px solid rgba(34,19,27,.16);padding:20px 0}
#pg summary{cursor:pointer;list-style:none;font-size:11px;letter-spacing:.26em;text-transform:uppercase;display:flex;justify-content:space-between}
#pg summary::after{content:'+';font-size:18px;letter-spacing:0}#pg details[open] summary::after{content:'\u2013'}
#pg summary::-webkit-details-marker{display:none}
#pg details p,#pg details ul{margin:16px 0 0;line-height:1.65;color:rgba(34,19,27,.76);padding-left:0}
#pg details ul{list-style:none}#pg details li{padding:5px 0;border-bottom:1px dotted rgba(34,19,27,.15)}
#pg .foot{margin-top:clamp(80px,12vh,150px);background:#EFE5D6;padding:56px var(--pad) 40px}
#pg .foot .in{max-width:1480px;margin:0 auto;display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:34px}
#pg .foot small{display:block;font-size:12px;line-height:1.7;color:rgba(34,19,27,.7)}
#pg .foot b{display:block;font-size:10px;letter-spacing:.3em;text-transform:uppercase;color:#8C6B28;margin-bottom:14px;font-weight:400}
#pg .foot a{display:block;font-size:14px;margin:7px 0;opacity:.85}#pg .foot a:hover{opacity:1}
#pg .copy{max-width:1480px;margin:34px auto 0;font-size:12px;color:rgba(34,19,27,.55)}

#pg .pdp{max-width:1640px;margin:0 auto;padding:calc(var(--hdr)*2 + 16px) clamp(10px,1.2vw,20px) 0;display:grid;grid-template-columns:minmax(0,1fr) clamp(340px,30vw,460px);gap:clamp(10px,1.2vw,20px);align-items:start}
#pg .gal{display:grid;gap:clamp(8px,.8vw,12px);min-width:0}
#pg .g3{position:relative;height:190vh}
#pg .g3 .stage{position:sticky;top:calc(var(--hdr)*2 + 16px);height:calc(100vh - var(--hdr)*2 - 32px);min-height:460px;background:radial-gradient(70% 60% at 50% 45%,#F1EFEB 0%,#E6E3DD 100%);overflow:hidden}
#pg .g3 canvas.p3d{position:absolute;inset:0;width:100%;height:100%;display:block;cursor:grab;opacity:0;transition:opacity 1.1s .15s}
#pg .g3 canvas.p3d.in{opacity:1}
#pg .g3 .stage img.pk{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
#pg .g3 .stage .tag{position:absolute;left:22px;bottom:20px;font-size:10px;letter-spacing:.28em;text-transform:uppercase;color:rgba(34,19,27,.5)}
#pg .g3 .stage .badge{position:absolute;left:22px;top:20px;font-size:10px;letter-spacing:.24em;text-transform:uppercase;background:#22131B;color:#fff;padding:7px 12px}
#pg .tiles2{display:grid;grid-template-columns:1fr 1fr;gap:clamp(8px,.8vw,12px)}
#pg .tile{position:relative;background:var(--tint);aspect-ratio:4/5;overflow:hidden}
#pg .tile img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;transition:transform 1.6s cubic-bezier(.2,.7,.1,1)}
#pg .tile:hover img{transform:scale(1.04)}
#pg .tile .cap{position:absolute;left:18px;bottom:16px;z-index:1;font-size:10px;letter-spacing:.24em;text-transform:uppercase;background:rgba(255,255,255,.92);padding:8px 12px}
#pg .edit{background:#0D0A0B;color:#F4EFE6;padding:clamp(48px,7vw,110px) clamp(24px,5vw,80px);text-align:center;min-height:62vh;display:flex;flex-direction:column;justify-content:center;align-items:center}
#pg .edit .eyebrow{color:#E3C27A;margin-bottom:26px}
#pg .edit h2{font-size:clamp(34px,4.6vw,76px);line-height:1.04;max-width:14ch;letter-spacing:-.015em;color:#F4EFE6}
#pg .edit p{margin:clamp(22px,3vw,40px) auto 0;max-width:46ch;font-size:clamp(15px,1.2vw,18px);line-height:1.7;color:rgba(244,239,230,.76)}
#pg .gacc{display:grid;gap:clamp(8px,.8vw,12px)}
#pg .gacc details{background:#ECEAE6;border:0;padding:0}
#pg .gacc summary{font-family:var(--serif);font-size:clamp(26px,2.8vw,44px);letter-spacing:-.01em;text-transform:none;padding:clamp(34px,4.4vw,64px) clamp(22px,2.6vw,40px);align-items:center}
#pg .gacc summary::after{font-size:30px;font-family:Aileron,system-ui,sans-serif;font-weight:300}
#pg .gacc .bd{padding:0 clamp(22px,2.6vw,40px) clamp(30px,3.6vw,52px);max-width:62ch}
#pg .gacc .bd p,#pg .gacc .bd ul{margin:0;font-size:16px;line-height:1.7;color:rgba(34,19,27,.78)}
#pg .gacc .bd ul{list-style:none;padding:0}#pg .gacc .bd li{padding:9px 0;border-bottom:1px solid rgba(34,19,27,.12)}
#pg .buy{position:sticky;top:calc(var(--hdr)*2 + 16px);padding:clamp(20px,2.2vw,34px) clamp(12px,1.4vw,22px) 30px}
#pg .buy .pr1{display:flex;justify-content:space-between;align-items:center}
#pg .buy .price{margin:0;font-family:Aileron,system-ui,sans-serif;font-size:20px;letter-spacing:.01em}
#pg .buy .heart{width:24px;height:24px;transition:transform .3s}#pg .buy .heart:hover{transform:scale(1.15)}#pg .buy .heart.on path{fill:#22131B}
#pg .buy .sm{margin:6px 0 0;font-size:12px;color:rgba(34,19,27,.6)}
#pg .buy h1{font-size:clamp(30px,2.8vw,46px);line-height:1.04;margin:clamp(22px,3vw,40px) 0 0;max-width:none;letter-spacing:-.01em}
#pg .buy .ty{margin:10px 0 0;font-size:14px;color:rgba(34,19,27,.7)}
#pg .buy .bdg{display:inline-block;margin-top:18px;font-size:10px;letter-spacing:.22em;text-transform:uppercase;border:1px solid #22131B;padding:6px 10px}
#pg .buy .sw{display:flex;gap:8px;flex-wrap:wrap;margin:26px 0 0}
#pg .buy .sw a{display:block;width:56px;aspect-ratio:4/5;background:var(--tint);overflow:hidden;opacity:.7;border:1px solid transparent;transition:opacity .3s}
#pg .buy .sw a:hover{opacity:1}#pg .buy .sw a.cur{opacity:1;border-color:#22131B}
#pg .buy .sw img{width:100%;height:100%;object-fit:cover;display:block}
#pg .buy .qty{margin:30px 0 0}
#pg .buy .qty .btn{border-radius:40px;background:#0D0A0B;border-color:#0D0A0B;color:#fff;padding:19px 28px;width:100%;font-size:11px;letter-spacing:.24em}
#pg .buy .qty .btn:hover{background:#3A0F14}
#pg .buy .dl{margin:24px 0 0;border-top:1px solid rgba(34,19,27,.14)}
#pg .buy .dl div{display:flex;gap:14px;align-items:flex-start;padding:15px 0;border-bottom:1px solid rgba(34,19,27,.14);font-size:13px;line-height:1.5}
#pg .buy .dl svg{flex:none;width:22px;height:22px;margin-top:1px}
#pg .buy .dl b{display:block;font-weight:400;font-size:13px}#pg .buy .dl span{color:rgba(34,19,27,.6)}
#pg .buy .cert{margin:22px 0 0;background:#ECEAE6;padding:18px 20px;font-size:12px;line-height:1.55;color:rgba(34,19,27,.74)}
#pg .rev{padding:clamp(70px,10vw,140px) var(--pad);max-width:1480px;margin:0 auto}
#pg .rev h2{font-size:clamp(30px,3.6vw,56px);max-width:16ch}
#pg .rev .rg{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:clamp(16px,2vw,30px);margin-top:clamp(30px,4vw,56px)}
#pg .rev figure{margin:0;border-top:1px solid rgba(34,19,27,.2);padding-top:22px}
#pg .rev .st{letter-spacing:.2em;color:#8C6B28;font-size:13px}
#pg .rev blockquote{margin:14px 0 0;font-family:var(--serif);font-size:clamp(18px,1.5vw,23px);line-height:1.45}
#pg .rev figcaption{margin-top:16px;font-size:11px;letter-spacing:.22em;text-transform:uppercase;color:rgba(34,19,27,.55)}
#pg .sci{padding:clamp(80px,12vw,170px) var(--pad);max-width:1480px;margin:0 auto}
#pg .sci h2,#pg .ben h2{font-size:clamp(32px,4.4vw,70px);line-height:1.04;max-width:16ch;letter-spacing:-.015em}
#pg .sci .row{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:2px;margin-top:clamp(36px,5vw,70px);background:rgba(34,19,27,.12)}
#pg .sci .cell{background:#FBF8F3;padding:clamp(24px,2.6vw,42px);min-height:240px;display:flex;flex-direction:column;justify-content:space-between;gap:30px}
#pg .sci .cell em{font-style:normal;font-size:11px;letter-spacing:.28em;color:#8C6B28}
#pg .sci .cell b{display:block;font-family:var(--serif);font-weight:400;font-size:clamp(24px,2.2vw,34px);line-height:1.1;margin:0 0 12px;text-transform:capitalize}
#pg .sci .cell p{margin:0;font-size:15px;line-height:1.6;color:rgba(34,19,27,.74)}
#pg .ben{background:#F1EADF;padding:clamp(80px,12vw,170px) var(--pad)}
#pg .ben .in{max-width:1480px;margin:0 auto}
#pg .ben ol{list-style:none;margin:clamp(36px,5vw,70px) 0 0;padding:0;border-top:1px solid rgba(34,19,27,.18)}
#pg .ben li{display:grid;grid-template-columns:70px 1.1fr 1.4fr;gap:20px;align-items:baseline;padding:clamp(22px,2.4vw,36px) 0;border-bottom:1px solid rgba(34,19,27,.18)}
#pg .ben li i{font-style:normal;font-size:11px;letter-spacing:.28em;color:#8C6B28}
#pg .ben li b{font-family:var(--serif);font-weight:400;font-size:clamp(22px,2.4vw,38px)}
#pg .ben li p{margin:0;font-size:15px;line-height:1.6;color:rgba(34,19,27,.74)}
#pg .promise{background:#3A0F14;color:#F4E6C6;padding:clamp(90px,13vw,190px) var(--pad);text-align:center}
#pg .promise .eyebrow{color:#E3C27A}
#pg .promise h2{font-size:clamp(34px,5vw,84px);line-height:1.04;max-width:16ch;margin:0 auto;letter-spacing:-.015em;color:#F4E6C6}
#pg .promise .pr{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:clamp(24px,3vw,50px);max-width:1200px;margin:clamp(46px,6vw,90px) auto 0;text-align:left}
#pg .promise .pr div{border-top:1px solid rgba(244,230,198,.3);padding-top:20px}
#pg .promise .pr b{display:block;font-family:var(--serif);font-weight:400;font-size:clamp(20px,1.8vw,26px);margin-bottom:10px}
#pg .promise .pr p{margin:0;font-size:14px;line-height:1.6;color:rgba(244,230,198,.74)}
#pg .promise .btn{display:inline-block;margin-top:clamp(40px,5vw,70px);border-color:#E3C27A;color:#E3C27A}
#ld{position:fixed;inset:0;z-index:60;background:#F4EEE4;color:#22131B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:34px;transform:translateY(0);clip-path:inset(0 0 0 0);visibility:hidden;pointer-events:none}
#ld.on{visibility:visible;pointer-events:auto}
#ld.out{clip-path:inset(0 0 100% 0);transition:clip-path .95s cubic-bezier(.7,0,.2,1)}
#ld small{font-size:11px;letter-spacing:.42em;text-transform:uppercase;color:#8C6B28;opacity:0;transform:translateY(8px);transition:opacity .6s .1s,transform .6s .1s}
#ld.on small{opacity:1;transform:none}
#ld h2{margin:0;max-width:14ch;text-align:center;font-family:var(--serif);font-weight:400;font-size:clamp(34px,5.4vw,84px);line-height:1.04;letter-spacing:-.015em}
#ld h2 span{display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.08em}
#ld h2 span i{display:inline-block;font-style:normal;transform:translateY(105%);transition:transform .9s cubic-bezier(.2,.8,.1,1)}
#ld.on h2 span i{transform:none}
#ld .bar{width:min(260px,60vw);height:1px;background:rgba(34,19,27,.16);position:relative;overflow:hidden}
#ld .bar b{position:absolute;inset:0;background:#22131B;transform-origin:left;transform:scaleX(0)}
#ld .pct{font-size:11px;letter-spacing:.3em;color:rgba(34,19,27,.55);font-variant-numeric:tabular-nums}
@media(max-width:900px){#pg .pdp{grid-template-columns:1fr}#pg .g3{height:auto}#pg .g3 .stage{position:relative;top:0;height:74vh}#pg .buy{position:relative;top:0;order:-1;padding-top:6px}#pg .gal{order:2}#pg .ben li{grid-template-columns:44px 1fr}#pg .ben li p{grid-column:2}}
@media(max-width:860px){#pg .split,#pg .prod,#pg .foot .in{grid-template-columns:1fr}#pg .step{grid-template-columns:50px 1fr}#pg .step .mini{grid-column:2}#pg .prod .big{position:relative;top:0}}
`,pl=`<div class="foot"><div class="in"><div><svg viewBox="0 0 10 1" style="display:none"></svg><b>MY\u015AAA</b><small>Certified organic, small batch skincare, rooted in Himalayan botanicals.<br>Ships from Australia. Free shipping on orders over $150.</small></div>
<div><b>Shop</b><a href="#/shop">All products</a><a href="#/rituals">Rituals</a></div><div><b>The House</b><a href="#/story">Our story</a><a href="#/journal">Journal</a><a href="#/contact">Contact</a></div><div><b>Follow</b><a href="https://www.instagram.com/" rel="noopener">Instagram</a><a href="https://www.facebook.com/" rel="noopener">Facebook</a><a href="https://www.youtube.com/" rel="noopener">YouTube</a></div></div>
<div class="copy">\xA9 2026 MY\u015AAA. Concept preview. Prices in AUD.</div></div>`,Zd={shop(s){let e=s||"all",t=e==="all"?Pi:Pi.filter(i=>uv(i.id)===e),n=i=>`<a class="sc" href="#/product/${i.id}" style="--tint:${i.tint}"><span class="im"><img src="products/${i.id}.webp" alt="${i.name}" loading="lazy"><img class="ing" src="${fl[i.id]||"lifestyle/r-morning.jpg"}" alt="" loading="lazy">${(Zc[i.id]||{}).award?`<span class="tag">${Zc[i.id].award}</span>`:(Zc[i.id]||{}).isNew?'<span class="tag">New</span>':""}<span class="chip"><em>Hero ingredients</em>${Kc[i.id]||""}</span></span><span class="meta"><span><h4>${i.name}</h4><small>${i.size}</small></span><i>${Pm(i.price)}</i></span></a>`;return`<div class="shop"><div class="shead"><div><span class="eyebrow">The collection</span><h1><span>Himalayan care,</span><span>made slowly.</span></h1></div><p class="lead">Saffron, 24K gold and cold-pressed oils, in small-batch formulas for every step of the ritual. Certified organic, cruelty-free and packed in glass.</p></div>
      <div class="sbar"><span class="cnt">${t.length} products</span>
      <div class="chips"><button data-cat="all" class="${e==="all"?"on":""}">All</button>${Kd.map(i=>`<button data-cat="${i[0]}" class="${e===i[0]?"on":""}">${i[1]}</button>`).join("")}</div></div>
      <div class="sgrid">${t.map(n).join("")}</div></div>${pl}`},rituals(){return`<div class="w"><span class="eyebrow">Rituals</span><h1>Skincare as a daily ritual.</h1><p class="lead">Rooted in ancient Ayurvedic tradition and refined with modern science, MY\u015AAA is meant to be done slowly. Five steps, in the order your skin likes them.</p>
      <div class="sec steps">${[["Cleanse","Begin by lifting the day away. A botanical cleanser clears without stripping and leaves the barrier calm.",["celestial-glow"]],["Tone","Hydrosols, steam-distilled from flowers and herbs, settle the skin and prepare it to receive what follows.",["twilight-whispers","floral-harmony","triphase-essence"]],["Treat","Serums and oils carry the work: saffron, gold, and cold-pressed oils, warmed in the palm and pressed in.",["radiance-elixir","longevity-serum","lifting-serum","eye-creme"]],["Moisturise","Seal the ritual with a cream that cushions and protects, morning and night.",["aurora-bloom","serene-flora"]],["Glow","Finish the body and the lips, and treat yourself weekly to a mask.",["body-essence","gel-mask","mud","lip-oil"]]].map((e,t)=>`<div class="step"><span class="n">0${t+1}</span><div><h3>${e[0]}</h3><p>${e[1]}</p></div><div class="mini">${e[2].map(n=>`<a href="#/product/${n}" style="--tint:${ps[n].tint}"><span><img src="products/${n}.webp" alt="${ps[n].name}" loading="lazy"></span><small>${ps[n].name}</small></a>`).join("")}</div></div>`).join("")}</div></div>
      <div class="band"><div class="in"><span class="eyebrow">Ritual sets</span><h2 style="max-width:18ch">Curated for where your skin is now.</h2>
      <div class="cols"><div><b>Luxe</b><p>High-performance care with rare botanicals and 24K gold.</p></div><div><b>Youth</b><p>Gentle, balancing care for teens and young skin.</p></div><div><b>Baby</b><p>A nurturing, protective range of soothing botanicals for growing skin.</p></div><div><b>Ritual</b><p>Complete steps, paired for a full routine.</p></div></div>
      <a class="btn" style="border-color:#F1DDA0;color:#F1DDA0;display:inline-block;margin-top:40px" href="#/shop">Shop the collection</a></div></div>${pl}`},story(){return`<section class="sh"><img src="story/j1.jpg" alt=""><div class="in"><span class="eyebrow">Our story</span><h1>MY\u015AAA\u2019s story.</h1><p>Skincare for the body, the mind and the spirit, born in the Himalayan foothills and made slowly.</p></div></section>
    <section class="stIntro rv"><span class="eyebrow">Where it began</span><h2>Born from a simple yet powerful vision.</h2><p>To create skincare that truly nurtures: organic, pure and effective, with the wisdom of Ayurveda behind it and the proof of modern science beside it. Safe enough for everyone, babies included.</p></section>
    <section class="fnd"><div class="pt rv"><img src="story/founder.jpg" alt="Shefali, founder of MY\u015AAA"></div><div class="rv"><span class="eyebrow">The founder</span><h2>A personal search for something gentler.</h2>
      <p>Shefali began MY\u015AAA after her own long search for care that her skin could trust. Living with psoriasis, she turned back to the healing traditions she grew up around, and found that the simplest, purest ingredients did what nothing else had.</p><p>That search became a brand: botanicals grown in the Himalayan foothills, formulas kept short, and nothing in the bottle that she would not put on her own skin.</p>
      <blockquote>In Himalayan stillness, MY\u015AAA finds truth.</blockquote><cite>Shefali, founder</cite></div></section>
    <section class="pil"><div class="in"><span class="eyebrow">What we believe</span><h2 class="rv">Three ideas behind every bottle.</h2><div class="pg3">
      <div class="pc3 rv"><img src="story/saffron.jpg" alt=""><div><em>01</em><h3>A quest for purity</h3><p>Certified organic botanicals, hand-picked at peak potency and never diluted with fillers.</p></div></div>
      <div class="pc3 rv"><img src="ingredients/radiance-elixir.jpg" alt=""><div><em>02</em><h3>The formulations</h3><p>Rare ingredients such as saffron and 24K gold, set in cold-pressed oils and steam-distilled waters.</p></div></div>
      <div class="pc3 rv"><img src="story/rest.jpg" alt=""><div><em>03</em><h3>Less is more</h3><p>Short, honest formulas for a slower routine, so skin gets what it needs and nothing it does not.</p></div></div></div></div></section>
    <section class="prc"><span class="eyebrow">How it is made</span><h2 class="rv" style="max-width:18ch">Rooted in slow beauty.</h2><div class="steps2">
      <figure class="rv"><span class="im"><img src="story/j3.jpg" alt=""></span><figcaption><em>STEP 01</em><b>Cold-pressed</b><p>Seeds and kernels are pressed slowly and gently, so the oils keep everything that makes them work.</p></figcaption></figure>
      <figure class="rv"><span class="im"><img src="story/j4.jpg" alt=""></span><figcaption><em>STEP 02</em><b>Slow-infused</b><p>Saffron, rose and flowers steep in oils over days, not hours, until the oil carries their colour and calm.</p></figcaption></figure>
      <figure class="rv"><span class="im"><img src="story/j5.jpg" alt=""></span><figcaption><em>STEP 03</em><b>Filled by hand</b><p>Made in small batches and filled into glass by hand, so each bottle reaches you fresh.</p></figcaption></figure></div></section>
    <section class="stats rv"><div><b>100%</b><span>Certified organic formulas</span></div><div><b>0</b><span>Animal testing, at any stage</span></div><div><b>Glass</b><span>Eco-friendly packaging</span></div><div><b>AU</b><span>Proudly Australian, shipped from Australia</span></div></section>
    <section class="pano"><img src="story/pano.jpg" alt=""><div class="rv"><span class="eyebrow">Our promise</span><h2>Guided by nature, reassured by science.</h2><p>Every ingredient is chosen for what it does, and every claim is something we can explain.</p></div></section>
    <section class="cta"><span class="eyebrow">Begin the ritual</span><h2 class="rv">Meet the collection.</h2><a class="btn fill" href="#/shop">Shop the collection</a></section>${pl}`},journal(){let s=[["Ritual","The five-step evening ritual","Why order matters, and how a slow routine changes how skin feels by morning.","story/rest.jpg","5 min read"],["Ingredients","Saffron, explained","What Kashmiri saffron does for skin, and why we hand-pick it.","story/j2.jpg","4 min read"],["Process","Inside the cold-press","A look at how our oils are pressed slowly, in small batches, and why it matters.","story/j3.jpg","6 min read"],["Science","Hydrosols vs. toners","Steam-distilled flower waters, and what they bring to a routine.","story/j4.jpg","4 min read"],["Ritual","Body Essence, from neck to ankle","Pressing, warming and melting a few drops into the skin.","story/hand.jpg","3 min read"],["Our story","Born from a personal search","The journey that led to MY\u015AAA, in the founder\u2019s words.","story/founder.jpg","7 min read"],["Sustainability","Why we choose glass","The thinking behind our packaging, and how to reuse it.","story/silk.jpg","3 min read"],["Ingredients","The quiet power of turmeric","A staple of Ayurvedic rituals, and how we use it.","story/foliage.jpg","4 min read"]],e=s[1],t=s.filter(i=>i!==e),n=["All",...new Set(s.map(i=>i[0]))];return`<div class="jh"><span class="eyebrow">Journal</span><h1>Notes from the valley.</h1><p class="lead">Rituals, ingredients and the people and places behind MY\u015AAA.</p>
      <a class="jf rv" href="#/journal"><span class="ph"><img src="${e[3]}" alt=""></span><span class="tx"><span class="meta2"><b>Featured \xB7 ${e[0]}</b>${e[4]}</span><h2>${e[1]}</h2><p>${e[2]}</p><span class="rd">Read the story \u2192</span></span></a>
      <div class="chips jchips">${n.map((i,r)=>`<button class="${r?"":"on"}" data-j="${i}">${i}</button>`).join("")}</div>
      <div class="jg">${t.map(i=>`<a class="jc rv" data-cat="${i[0]}" href="#/journal"><span class="ph" style="display:block"><img src="${i[3]}" alt="" loading="lazy"></span><span class="meta2" style="margin-top:18px"><b>${i[0]}</b>${i[4]}</span><h3>${i[1]}</h3><p>${i[2]}</p></a>`).join("")}</div></div>
      <div class="press"><span class="eyebrow">As seen in</span><div class="row">${["Natural Parent","Professional Beauty","Style Magazine","Cream Magazine","LOAEL.org","The Paige"].map(i=>`<span>${i}</span>`).join("")}</div></div>
      <section class="nl"><span class="eyebrow" style="color:#E3C27A">Newsletter</span><h2>Letters from the valley.</h2><p>New rituals, ingredient notes and first access to new arrivals, a few times a year.</p><form onsubmit="event.preventDefault();this.innerHTML='<p style=&quot;margin:0&quot;>Thank you. You are on the list.</p>'"><input type="email" placeholder="Your email" aria-label="Email"><button>Subscribe</button></form></section>${pl}`},contact(){return`<div class="w"><span class="eyebrow">Contact</span><h1>We would love to hear from you.</h1>
      <div class="sec split"><form id="cf" novalidate><div><label for="c1">Name</label><input id="c1" autocomplete="name"></div><div><label for="c2">Email</label><input id="c2" type="email" autocomplete="email"></div>
      <div><label for="c3">Topic</label><select id="c3"><option>Product advice</option><option>My order</option><option>Stockists &amp; spa partners</option><option>Wholesale</option><option>Something else</option></select></div>
      <div><label for="c4">Message</label><textarea id="c4"></textarea></div><div><button class="btn fill" type="submit" style="margin:0">Send message</button></div><div class="ok" id="cok">Thank you. We will be in touch soon.</div></form>
      <dl><dt>Write to us</dt><dd>PO Box 167<br>Northlands WA 6905<br>Australia</dd><dt>Shipping</dt><dd>Ships from Australia. Free shipping on orders over $150.</dd><dt>Gift wrapping</dt><dd>Wrapped with a handwritten note on request.</dd><dt>Follow</dt><dd><a href="https://www.instagram.com/" rel="noopener">Instagram</a> \xB7 <a href="https://www.facebook.com/" rel="noopener">Facebook</a> \xB7 <a href="https://www.youtube.com/" rel="noopener">YouTube</a></dd></dl></div></div>${pl}`},product(s){let e=ps[s];if(!e)return Zd.shop();let t=uv(e.id),n=fA(e),i=!!Rm[s],r=(Kd.find(d=>d[0]===t)||[0,0,[]])[2].filter(d=>d!==s).concat(Pi.map(d=>d.id)).filter((d,p,_)=>_.indexOf(d)===p&&d!==s).slice(0,4),o=(n.length?n:["Himalayan botanicals","Kashmiri saffron","Cold-pressed oils"]).slice(0,3),a=_A(e),l=Zc[s]||{},c=(Kd.find(d=>d[0]===t)||[0,0,[s]])[2],u=fl[s]||"lifestyle/r-morning.jpg",f=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2">${d}</svg>`,h=cv[s]||[];return`<div class="pdp"><div class="gal">
      <div class="g3"><div class="stage" style="--tint:${e.tint}">${i?'<canvas class="p3d" aria-label="3D model of '+e.name+'"></canvas>':`<img class="pk" src="products/${e.id}.webp" alt="${e.name}">`}${l.award?`<span class="badge">${l.award}</span>`:""}<span class="tag">${i?"Drag to turn \xB7 scroll to rotate":e.size}</span></div></div>
      <div class="tiles2"><div class="tile" style="--tint:${e.tint}"><img src="${u}" alt="" loading="lazy"><span class="cap">Hero ingredients \xB7 ${Kc[s]||"Himalayan botanicals"}</span></div><div class="tile" style="--tint:${e.tint}"><img src="products/${e.id}.webp" alt="${e.name}" loading="lazy"></div></div>
      <div class="edit"><span class="eyebrow">MY\u015AAA</span><h2>${e.name}</h2><p>${l.line||""} ${l.desc||jc(e.type)+"."}</p></div>
      <div class="gacc"><details open><summary>Product details</summary><div class="bd"><p>${l.desc||jc(e.type)+". Handcrafted in small batches with Himalayan botanicals, certified organic and cruelty-free."}</p></div></details>
      <details><summary>Key ingredients</summary><div class="bd">${n.length?`<ul>${n.map(d=>`<li>${jc(d)}</li>`).join("")}</ul>`:"<p>Himalayan botanicals, Kashmiri saffron and cold-pressed oils.</p>"}</div></details>
      <details><summary>How to use</summary><div class="bd"><p>${l.how||hv[t]||hv.serums}</p></div></details>
      <details><summary>Free shipping and returns</summary><div class="bd"><p>Ships from Australia. Free shipping on orders over $150. See Contact for returns.</p></div></details></div>
    </div>
    <aside class="buy"><div class="pr1"><div class="price">${Pm(e.price)}</div><button class="heart" aria-label="Save"><svg viewBox="0 0 24 24" fill="none" stroke="#22131B" stroke-width="1.3"><path d="M12 20.5s-7.5-4.6-7.5-10A4.4 4.4 0 0 1 12 7.7a4.4 4.4 0 0 1 7.5 2.8c0 5.4-7.5 10-7.5 10z"/></svg></button></div>
      <p class="sm">Free shipping over $150 \xB7 Pay securely, in AUD</p>
      <h1>${e.name}</h1><p class="ty">${jc(e.type)} \xB7 ${e.size}</p>${l.best?'<span class="bdg">Best seller</span>':l.isNew?'<span class="bdg">New</span>':""}
      <div class="sw">${c.map(d=>`<a href="#/product/${d}" class="${d===s?"cur":""}" style="--tint:${ps[d].tint}" aria-label="${ps[d].name}"><img src="products/${d}.webp" alt=""></a>`).join("")}</div>
      <div class="qty"><button class="btn fill" id="addbag">Add to bag</button></div>
      <div class="dl"><div>${f('<path d="M2 7h11v9H2zM13 10h5l3 3v3h-8z"/><circle cx="7" cy="17.5" r="1.6"/><circle cx="17" cy="17.5" r="1.6"/>')}<p style="margin:0"><b>Free shipping over $150</b><span>Ships from Australia</span></p></div>
      <div>${f('<rect x="3" y="9" width="18" height="12"/><path d="M12 9v12M3 13h18M12 9c-3-5-6-2-4 0M12 9c3-5 6-2 4 0"/>')}<p style="margin:0"><b>Gift wrapping</b><span>With a handwritten note, on request</span></p></div></div>
      <p class="cert">Certified organic \xB7 cruelty-free \xB7 packed in glass. Handcrafted in small batches with Himalayan botanicals.</p></aside></div>
        <section class="sci"><span class="eyebrow">Science-backed</span><h2>Time-honoured botanicals, backed by science.</h2>
      <div class="row">${o.map((d,p)=>`<div class="cell"><em>0${p+1}</em><div><b>${d}</b><p>${mA(d)}</p></div></div>`).join("")}</div></section>
    <section class="ben"><div class="in"><span class="eyebrow">Benefits</span><h2>What it does for your skin.</h2>
      <ol>${a.map((d,p)=>`<li><i>0${p+1}</i><b>${d[1]}</b><p>${d[2]}</p></li>`).join("")}</ol></div></section>
    <section class="promise"><span class="eyebrow">The MY\u015AAA promise</span><h2>Rooted in the Himalaya. Made for the skin you live in.</h2>
      <div class="pr">${xA.map(d=>`<div><b>${d[0]}</b><p>${d[1]}</p></div>`).join("")}</div><a class="btn" href="#/shop">Shop the collection</a></section>
    ${h.length?`<section class="rev"><span class="eyebrow">Reviews</span><h2>What people say.</h2><div class="rg">${h.map(d=>`<figure><div class="st">\u2605\u2605\u2605\u2605\u2605</div><blockquote>${d[1]}</blockquote><figcaption>${d[0]}</figcaption></figure>`).join("")}</div></section>`:""}
    <div class="w"><div class="sec"><h2>Pairs well with</h2><div class="grid" style="margin-top:34px">${r.map(d=>vA(ps[d],Pi.indexOf(ps[d]))).join("")}</div></div></div>${pl}`}};function dv({lenis:s,onOpen:e,onClose:t}){let n=document.createElement("div");n.id="ld",n.setAttribute("aria-hidden","true"),document.body.appendChild(n);let i=null,r=0,o=()=>{if(i){try{i.dispose()}catch{}i=null}},a=g=>{clearTimeout(r),n.classList.remove("out"),n.innerHTML=`<small>MY\u015AAA</small><h2>${g.split(" ").map((M,x)=>`<span><i style="transition-delay:${.12+x*.07}s">${M}</i></span>`).join(" ")}</h2><div class="bar"><b></b></div><div class="pct">0%</div>`,n.classList.add("on");let v=n.querySelector(".bar b"),S=n.querySelector(".pct"),y=0,w=performance.now();return n._v=()=>y,n._tick=setInterval(()=>{let M=performance.now()-w;y=Math.max(y,Math.min(.9,1-Math.exp(-M/700))),v.style.transform=`scaleX(${y})`,S.textContent=Math.round(y*100)+"%"},40),{done:()=>{clearInterval(n._tick),y=1,v.style.transition="transform .35s",v.style.transform="scaleX(1)",S.textContent="100%",r=setTimeout(()=>{n.classList.add("out"),r=setTimeout(()=>{n.classList.remove("on","out")},1e3)},450)}}},l=document.createElement("style");l.textContent=yA,document.head.appendChild(l);let c=document.createElement("div");c.id="pg",c.setAttribute("data-lenis-prevent",""),document.body.appendChild(c);let u=0,f=()=>document.querySelector("#hdr nav.r a:nth-child(2)"),h=!1,d=()=>{let g=location.hash.replace(/^#\/?/,"");if(!g)return null;let[v,S]=g.split("/");return Zd[v]?[v,S]:null},p=null,_=g=>{p&&p.disconnect(),p=new IntersectionObserver(y=>y.forEach(w=>{w.isIntersecting&&(w.target.classList.add("in"),p.unobserve(w.target))}),{root:c,rootMargin:"0px 0px -8% 0px",threshold:.08}),c.querySelectorAll(".rv").forEach(y=>p.observe(y)),c.querySelectorAll("[data-j]").forEach(y=>{y.onclick=()=>{c.querySelectorAll("[data-j]").forEach(w=>w.classList.toggle("on",w===y)),c.querySelectorAll(".jc").forEach(w=>{w.style.display=y.dataset.j==="All"||w.dataset.cat===y.dataset.j?"":"none"})}}),c.querySelectorAll("[data-cat]").forEach(y=>{y.onclick=()=>{c.innerHTML=Zd.shop(y.dataset.cat),_("shop")}});let v=c.querySelector("#cf");v&&(v.onsubmit=y=>{y.preventDefault(),v.querySelector("button").disabled=!0,c.querySelector("#cok").style.display="block"});let S=c.querySelector("#addbag");S&&(S.onclick=()=>{u++;let y=f();y&&(y.textContent=`Bag (${u})`),S.textContent="Added",setTimeout(()=>{S.textContent="Add to bag"},1400)})},m=()=>{let g=d();if(!g){o(),c.onscroll=null,h&&(h=!1,c.classList.remove("on"),document.body.classList.remove("pg","shop-open"),document.body.classList.contains("p2")||document.body.classList.remove("light-ui"),t&&t());return}o(),c.onscroll=null;let v=g[0]==="product"&&ps[g[1]],S=v?a(ps[g[1]].name):null,y=performance.now();if(c.innerHTML=Zd[g[0]](g[1]),c.scrollTop=0,_(g[0]),v){let w=c.querySelector("canvas.p3d"),M=()=>setTimeout(()=>S.done(),Math.max(0,2e3-(performance.now()-y)));w?lv(w,g[1],{base:"",bg:["#F1EFEB","#E6E3DD"],pixelRatio:Math.min(devicePixelRatio||1,1.5)}).then(x=>{i=x,w.classList.add("in");let b=c.querySelector(".g3"),R=c.querySelector(".g3 .stage");c.onscroll=()=>{let A=b.getBoundingClientRect(),D=R.offsetTop||0,L=Math.max(1,A.height-R.offsetHeight);x.setScroll(Math.max(0,Math.min(1,(-A.top+parseFloat(getComputedStyle(R).top))/L)))},M()}).catch(x=>{console.error(x),M()}):M()}h||(h=!0,e&&e()),c.classList.toggle("shop-pg",g[0]==="shop"),document.body.classList.toggle("shop-open",g[0]==="shop"),document.body.classList.add("pg","light-ui"),requestAnimationFrame(()=>c.classList.add("on")),document.title="MY\u015AAA \xB7 "+(g[0]==="product"&&ps[g[1]]?ps[g[1]].name:jc(g[0]))};return addEventListener("hashchange",m),addEventListener("keydown",g=>{g.key==="Escape"&&h&&(location.hash="")}),setTimeout(m,0),{close:()=>{location.hash=""},get open(){return h}}}var fv=`
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }
`,pv=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tA, dA, tB, dB, tMask;
uniform vec2 uRes;
uniform float uAspA, uAspB;
uniform vec4 uCamA, uCamB;   // zoom, panX, panY, dolly
uniform vec4 uFxA, uFxB;     // focalX, focalY, blur, coverShiftX
uniform float uMix, uTransK, uRoll, uTime;
uniform vec2 uMouse; uniform float uPar;
uniform vec4 uVeil;          // rgb, amount
uniform float uCloud, uCloudT;
uniform vec3 uLight;         // screen uv x,y + amount
uniform float uWater;
uniform vec3 uRip[5];        // image uv x,y + age (seconds, <0 = off)
uniform vec4 uDrop;          // image uv x,y of the pool, phase 0..1, amount
uniform float uGold, uWipe, uVig, uExpo;

float hash(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float a=.5, s=0.; for(int i=0;i<5;i++){ s+=a*noise(p); p=p*2.03+17.1; a*=.5; } return s; }

vec2 coverUV(vec2 s, float asp, float shift){
  float va = uRes.x/uRes.y;
  vec2 sc = va > asp ? vec2(1., asp/va) : vec2(va/asp, 1.);
  vec2 uv = (s-.5)*sc + .5;
  uv.x += shift;
  return uv;
}

// maps a screen point to image uv for one shot, with depth-aware dolly + parallax
vec2 camUV(sampler2D d, vec2 s, float asp, vec4 cam, vec4 fx, out float dep){
  vec2 c = fx.xy;
  vec2 uv = coverUV(s, asp, fx.w);
  uv = c + (uv - c)/cam.x + cam.yz;
  dep = texture2D(d, uv).r;
  uv = c + (uv - c)/(1. + cam.w*(dep-.3));
  uv += uMouse*uPar*(dep-.42);
  dep = texture2D(d, uv).r;
  return uv;
}

vec3 radial(sampler2D t, vec2 uv, vec2 c, float bl, float j){
  if(bl < .003) return texture2D(t, uv).rgb;
  vec3 col = vec3(0.); float tot = 0.;
  for(int i=0;i<16;i++){
    float f = (float(i)+j)/16.;
    float w = 1.-f*.55;
    col += texture2D(t, c + (uv-c)*(1.-bl*f)).rgb*w; tot += w;
  }
  return col/tot;
}

vec3 goldLiquid(vec2 p, float t){
  float n1 = fbm(p*1.25 + vec2(t*.06, -t*.045));
  vec2 w = p + 1.25*vec2(n1, fbm(p*1.05 - 7. + t*.05));
  float n = fbm(w*1.5 + t*.035);
  vec3 deep = vec3(.5,.25,.04), mid = vec3(.87,.58,.15), hi = vec3(1.,.9,.62);
  vec3 c = mix(deep, mid, smoothstep(.22,.58,n));
  c = mix(c, hi, pow(smoothstep(.52,.86,n), 2.2));
  c += hi*pow(abs(sin(n*8.5 + t*.25)), 22.)*.22;
  return c;
}

void main(){
  vec2 asp2 = vec2(uRes.x/uRes.y, 1.);
  // roll (banking) about the frame centre
  vec2 s = vUv - .5; s.x *= asp2.x;
  float cr = cos(uRoll), sr = sin(uRoll);
  s = vec2(cr*s.x - sr*s.y, sr*s.x + cr*s.y); s.x /= asp2.x; s += .5;
  float j = hash(vUv*uRes + fract(uTime)*91.7);

  float depA, depB = 0.;
  vec2 uvA = camUV(dA, s, uAspA, uCamA, uFxA, depA);

  // --- lake: slow swell + ripples that follow the cursor
  float glint = 0.;
  if(uWater > .001){
    float m = texture2D(tMask, uvA).r * uWater;
    vec2 disp = vec2(sin(uvA.y*120. + uTime*1.2)*.0011 + sin(uvA.y*47. - uTime*.7)*.0009, sin(uvA.x*38. + uTime*.8)*.0006);
    for(int i=0;i<5;i++){
      float age = uRip[i].z;
      if(age >= 0.){
        vec2 q = (uvA - uRip[i].xy)*vec2(uAspA, 2.7);
        float r = length(q);
        float wv = sin((r - age*.085)*95.)*exp(-r*9.)*exp(-age*1.35)*smoothstep(0., .12, age)*smoothstep(age*.085+.03, age*.085-.02, r);
        disp += normalize(q + 1e-5)*wv*.0045; glint += wv;
      }
    }
    uvA += disp*m; glint *= m;
  }

  vec3 colA = radial(tA, uvA, uFxA.xy, uFxA.z, j);
  colA += glint*vec3(.55,.42,.75)*.5;

  // --- palm: falling drops act as small lenses, then ring the pool
  if(uDrop.w > .001){
    float ph = uDrop.z; vec3 gold = vec3(1.,.74,.27);
    float a = (ph-.4)/.6;
    if(a > 0.){
      vec2 rq = (uvA - uDrop.xy)*vec2(uAspA, 2.3); float rd = length(rq);
      float wv = sin((rd - a*.07)*150.)*exp(-rd*26.)*(1.-a)*(1.-a)*smoothstep(0., .1, a);
      vec3 rc = texture2D(tA, uvA + normalize(rq + 1e-5)*wv*.006).rgb;
      colA = mix(colA, rc + wv*gold*.35, uDrop.w);
      colA += gold*exp(-rd*60.)*(1.-a)*smoothstep(0.,.06,a)*.5*uDrop.w;
    }
    if(ph < .4){
      float f = ph/.4; float y = mix(uDrop.y + .7, uDrop.y + .012, f*f);
      vec2 dc = vec2(uDrop.x, y); float rad = .0125;
      vec2 q = (uvA - dc)*vec2(uAspA, 1.);
      if(q.y > 0.) q.y /= (1. + f*1.5);
      float dist = length(q)/rad;
      if(dist < 1.){
        vec2 n = q/rad; float z = sqrt(max(1.-dist*dist, 0.));
        vec3 rc = texture2D(tA, dc - (uvA-dc)*1.6).rgb;
        vec3 N = normalize(vec3(n, z));
        vec3 dcol = rc*gold*1.35 + gold*.12;
        dcol += pow(max(dot(N, normalize(vec3(-.45,.62,.64))), 0.), 30.)*1.3;
        dcol += pow(1.-z, 3.)*gold*.5;
        colA = mix(colA, dcol, smoothstep(1., .82, dist)*uDrop.w);
      }
    }
  }

  vec3 col = colA;
  if(uMix > .001){
    vec2 uvB = camUV(dB, s, uAspB, uCamB, uFxB, depB);
    vec3 colB = radial(tB, uvB, uFxB.xy, uFxB.z, j);
    float n = fbm(vUv*3.2 + 3.7);
    float m = clamp(uMix*(1.+.5*uTransK) - (n)*.5*uTransK, 0., 1.);
    m = smoothstep(0., 1., m);
    col = mix(colA, colB, m);
  }

  vec2 p = (vUv-.5)*asp2; float r = length(p);

  // --- light that follows the cursor: relights from the depth map, wakes the flowers
  if(uLight.z > .001){
    vec2 dd = (vUv - uLight.xy)*asp2; float fall = exp(-dot(dd,dd)*9.);
    float e = .004;
    float dx = texture2D(dA, uvA+vec2(e,0.)).r - texture2D(dA, uvA-vec2(e,0.)).r;
    float dy = texture2D(dA, uvA+vec2(0.,e)).r - texture2D(dA, uvA-vec2(0.,e)).r;
    vec3 N = normalize(vec3(-dx*9., -dy*9., 1.));
    vec3 L = normalize(vec3(-dd*2.2, .42));
    float lam = max(dot(N, L), 0.);
    float mx = max(col.r, max(col.g, col.b)), mn = min(col.r, min(col.g, col.b));
    float sat = smoothstep(.12, .5, mx-mn);
    col += col*vec3(1.,.8,.55)*fall*lam*1.25*uLight.z;
    col += col*sat*fall*1.1*uLight.z;
  }

  // --- veil: spindrift / bloom / mist that carries the joins between shots
  if(uVeil.a > .001){
    float vn = fbm(p*2.1 + vec2(0., uTime*.25));
    float w = uVeil.a*clamp(.72 + .55*vn - r*.28, 0., 1.4);
    col = mix(col, uVeil.rgb, clamp(w, 0., 1.));
    col += uVeil.rgb*uVeil.a*exp(-r*r*5.)*.35;
  }

  // --- cloud streaming past the lens
  if(uCloud > .001){
    float c = 0.;
    for(int i=0;i<3;i++){
      float ph = fract(uCloudT + float(i)/3.);
      float sc = mix(3.4, .28, ph);
      c += fbm(p*sc + float(i)*9.7 + 3.)*sin(ph*3.14159);
    }
    c /= 1.55;
    float al = smoothstep(1.02 - uCloud*1.5, 1.42 - uCloud*1.5, c);
    col = mix(col, mix(vec3(.9,.925,.96), vec3(1.), smoothstep(.2,.9,c)), al);
  }

  col *= uExpo;
  col *= 1. - uVig*smoothstep(.42, 1.12, r);

  float alpha = 1.;
  if(uGold > .001 || uWipe > .001){
    vec3 g = goldLiquid(p*1.5, uTime);
    col = mix(col, g, uGold);
    if(uWipe > .001){
      float v = fbm(p*1.7 + vec2(0., -uTime*.05))*.62 + (vUv.y)*.38;
      float e0 = mix(-.24, .9, uWipe);
      alpha = smoothstep(e0, e0 + .2, v);
      col += vec3(1.,.93,.7)*smoothstep(e0+.2, e0+.06, v)*smoothstep(e0-.02, e0+.06, v)*.55;
    }
  }
  col += (j-.5)*.028;
  gl_FragColor = vec4(col*alpha, alpha);
}
`,mv=`
varying vec3 vObj, vN, vV, vNo;
void main(){
  vObj = position; vNo = normal;
  vec4 mv = modelViewMatrix*vec4(position, 1.);
  vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz);
  gl_Position = projectionMatrix*mv;
}
`,gv=`
precision highp float;
varying vec3 vObj, vN, vV, vNo;
uniform sampler2D map;
uniform vec4 uBox;           // centreU, topV, bottomV, heightOverWidth
uniform float uOp, uGlow, uRefl;
uniform vec3 uRim, uTint; uniform vec2 uL;
void main(){
  float y = vObj.y + .5;
  vec2 uv = vec2(uBox.x + vObj.x*uBox.w, 1. - (uBox.z - y*(uBox.z-uBox.y)));
  vec3 base = texture2D(map, uv).rgb;
  float back = smoothstep(.12, -.3, normalize(vNo).z);
  base *= mix(1., .7, back);
  vec3 N = normalize(vN), V = normalize(vV);
  float ndv = max(dot(N,V), 0.);
  float fr = pow(1.-ndv, 2.4);
  vec3 col = base*uTint;
  vec3 L = normalize(vec3(uL, .85));
  float sp = pow(max(dot(reflect(-L,N), V), 0.), 46.);
  float sb = smoothstep(.5,.68,N.x)*smoothstep(.93,.8,N.x) + .55*smoothstep(-.58,-.7,N.x)*smoothstep(-.92,-.82,N.x);
  col += sb*.07*(1.-back*.5) + sp*.4;
  col += uRim*fr*.85;
  col *= 1. + uGlow*.22;
  col *= mix(.8, 1., smoothstep(-.5, .1, vObj.y));
  float a = uOp;
  if(uRefl > .5){ a *= smoothstep(-.36, -.5, vObj.y); col *= vec3(.86,.68,.42); }
  gl_FragColor = vec4(col, a);
}
`,_v=`
attribute vec4 aSeed;
uniform float uTime, uFly, uSize, uOp;
uniform vec2 uMouseW;
varying float vA; varying float vS;
void main(){
  vec3 p = position;
  p.x += sin(uTime*.23*(.5+aSeed.x) + aSeed.y*40.)*.09;
  p.y += sin(uTime*.19*(.5+aSeed.z) + aSeed.x*30.)*.07 + mod(uTime*.012*(.4+aSeed.w), 1.)*.0;
  p.z = mod(p.z + uFly*(.6+aSeed.w*.8) + 6., 6.) - 4.2;
  vec2 d = p.xy - uMouseW; float dl = length(d);
  p.xy += normalize(d + 1e-4)*.16*exp(-dl*dl*7.);
  vec4 mv = modelViewMatrix*vec4(p, 1.);
  gl_Position = projectionMatrix*mv;
  float tw = .55 + .45*sin(uTime*(1.2+aSeed.y*2.) + aSeed.z*50.);
  vS = aSeed.x;
  vA = uOp*tw*smoothstep(-4.2, -3.2, p.z)*smoothstep(1.9, .6, p.z);
  gl_PointSize = uSize*(.5+aSeed.w)*(3.7/max(-mv.z, .2));
}
`,xv=`
precision highp float;
varying float vA; varying float vS;
uniform vec3 uColA, uColB;
void main(){
  vec2 q = gl_PointCoord-.5; float d = length(q);
  float a = smoothstep(.5, 0., d); a = a*a;
  gl_FragColor = vec4(mix(uColA, uColB, vS)*a*vA, a*vA);
}
`,vv=`
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }
`,Im=`
float hsh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7)))*43758.5453); }
float vno(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(hsh(i), hsh(i+vec2(1.,0.)), f.x), mix(hsh(i+vec2(0.,1.)), hsh(i+vec2(1.,1.)), f.x), f.y); }
float fbm5(vec2 p){ float s = 0., a = .5; for(int i=0;i<5;i++){ s += a*vno(p); p = p*2.03 + 7.1; a *= .5; } return s; }
`,yv=`
precision highp float;
varying vec2 vUv; uniform float uP, uTime, uAsp;
${Im}
void main(){
  vec2 p = (vUv - .5)*vec2(uAsp, 1.);
  float r = length(p), ang = atan(p.y, p.x);
  float k = 1. - uP;
  float n = fbm5(p*2.1 + vec2(uTime*.18, -uTime*.1));
  float m = fbm5(p*5.2 + n*2.4 + 3.7);
  float ring = sin(r*38. - uTime*7.5)*.010*smoothstep(0., .25, uP)*(1.-smoothstep(.6, 1., uP));   // ripples spreading on the surface
  float swirl = (sin(ang*5. + n*6.2 + uTime*.8)*.035*k + sin(ang*11. - m*5.)*.016*k)*smoothstep(.0, .25, r);
  float Rmax = length(vec2(uAsp, 1.))*.5 + .5;
  float R = -.5 + uP*(Rmax + .5);
  float d = r + (n - .5)*.30*(1. - uP*.45) + (m - .5)*.11 + ring + swirl - R;      // < 0: open water
  float rim = .06*(1. - smoothstep(.72, 1., uP))*smoothstep(0., .06, uP);
  // dark liquid band with chrome-like glints along the edge
  float b = clamp((d + rim)/max(rim, 1e-3), 0., 1.);
  float spec = pow(1. - abs(b*2. - 1.), 3.);
  vec3 ink = vec3(.025, .02, .05);
  vec3 irid = mix(vec3(.50,.42,.80), vec3(.50,.72,.72), smoothstep(.3,.7,m));
  irid = mix(irid, vec3(.80,.52,.72), smoothstep(.5,.9,n)*.6);
  vec3 band = ink + irid*spec*(.22 + .55*m) + vec3(.92,.94,1.)*pow(spec, 5.)*.7*(.4 + n);
  // soft smears bleeding out onto the white
  float sm = exp(-max(d, 0.)*8.)*smoothstep(.34, .78, fbm5(p*2.3 + n*1.6 + uTime*.05 + 9.))*(1. - smoothstep(.55, 1., uP));
  vec3 outside = mix(vec3(1.), vec3(.05,.04,.09), clamp(sm*.9, 0., 1.));
  float aOut = smoothstep(0., .014, d);
  vec3 col = mix(band, outside, aOut);
  float a = smoothstep(-rim - .014, -rim, d);
  gl_FragColor = vec4(col*a, a);
}
`,bv=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tColor, tDepth;
uniform float uNear, uFar, uFocus, uAp, uEdge, uAsp, uMax, uDbg, uTime, uMistK; uniform vec3 uMistC; uniform int uTaps;
float mh(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float mn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mh(i),mh(i+vec2(1,0)),f.x), mix(mh(i+vec2(0,1)),mh(i+vec2(1,1)),f.x), f.y); }
float mf(vec2 p){ float s=0., a=.5; for(int i=0;i<4;i++){ s+=a*mn(p); p=p*2.03+1.7; a*=.5; } return s; }
#include <packing>
float linZ(vec2 uv){ return -perspectiveDepthToViewZ(texture2D(tDepth, uv).x, uNear, uFar); }
float edgeK(vec2 uv){ vec2 q = (uv - .5)*vec2(uAsp, 1.); return pow(clamp(length(q)*1.1, 0., 1.5), 3.2); }
float coc(vec2 uv, float z){ float ap = z > 25. ? 0. : uAp*abs(z - uFocus)/max(z, .5); return min(ap + uEdge*edgeK(uv), uMax); }
void main(){
  float z0 = linZ(vUv), c0 = coc(vUv, z0), e = edgeK(vUv);
  if(uDbg > .5){ gl_FragColor = vec4(fract(z0/10.), c0*30., texture2D(tDepth, vUv).x, 1.); return; }
  vec2 q = (vUv - .5)*vec2(uAsp, 1.); vec2 dir = normalize(q + 1e-4); vec2 tdir = vec2(-dir.y, dir.x);
  float stretch = 1. + 2.2*e;
  vec3 acc = texture2D(tColor, vUv).rgb; float ws = 1.;
  for(int i = 0; i < 24; i++){
    if(i >= uTaps) break;
    float a = float(i)*2.39996, rr = sqrt((float(i) + .5)/float(uTaps));
    vec2 o = vec2(cos(a), sin(a))*rr;
    vec2 off = (dir*o.x*stretch + tdir*o.y)*c0;
    off.x /= uAsp;
    vec2 uv = vUv + off;
    float ci = coc(uv, linZ(uv));
    float w = clamp(ci/max(rr*c0, 1e-4), 0., 1.);
    acc += texture2D(tColor, uv).rgb*w; ws += w;
  }
  vec3 col = acc/ws;
  // drifting mist gathers along the frame edges, heavier at the bottom
  float rr = length(q);
  float nn = mf(q*2.3 + vec2(uTime*.018, 0.))*.65 + mf(q*5. + vec2(-uTime*.03, uTime*.012))*.35;
  float em = smoothstep(.3, 1.0, rr*1.08 + (nn - .5)*.55 - q.y*.18);
  col = mix(col, uMistC*(.7 + .6*nn), em*uMistK);
  col *= 1. - .24*smoothstep(.45, 1.05, rr);
  float lum = dot(col, vec3(.2126,.7152,.0722)); col = mix(vec3(lum), col, 1.1); col = pow(max(col, 0.), vec3(1.05));
  gl_FragColor = vec4(col, 1.);
  #include <colorspace_fragment>
}
`,Sv=`
precision highp float;
varying vec2 vUv; uniform vec4 uVeil; uniform float uVig, uTime, uAsp;
${Im}
void main(){
  vec2 p = (vUv - .5)*vec2(uAsp, 1.);
  float r = length(p);
  float vn = fbm5(p*2.1 + vec2(0., uTime*.25));
  float w = clamp(uVeil.a*clamp(.72 + .55*vn - r*.28, 0., 1.4), 0., 1.);
  float vg = uVig*smoothstep(.42, 1.12, r*1.1);
  float a = 1. - (1.-w)*(1.-vg);
  vec3 rgb = uVeil.rgb*w + uVeil.rgb*uVeil.a*exp(-r*r*5.)*.35;
  gl_FragColor = vec4(rgb, a);
}
`,Mv=`
precision highp float;
varying vec2 vUv; uniform float uC, uTime, uAsp, uOut;
${Im}
void main(){
  vec2 p = vec2(vUv.x*uAsp, vUv.y);
  float yy = mix(vUv.y, 1. - vUv.y, uOut);
  float n = fbm5(p*vec2(1.6, 1.1) + vec2(uTime*.05, uTime*.03));
  float m = fbm5(p*3.4 + n*2.2 + vec2(0., uTime*.08));
  float wave = sin(vUv.x*uAsp*7. + n*6. + uTime*1.2)*.035 + sin(vUv.x*uAsp*15. - m*7.)*.015;
  float f = uC*1.75 - (yy*.95 + (n - .5)*.55 + (m - .5)*.22 + wave) - .06;   // > 0 = gold
  float a = smoothstep(0., .012, f);
  float rim = smoothstep(.0, .02, f)*(1. - smoothstep(.02, .16, f));          // bright meniscus at the leading edge
  float depth = smoothstep(.0, .9, f);
  float sh = fbm5(p*2.2 + vec2(n*3., uTime*.06)) ;
  vec3 deep = vec3(.50, .29, .07), mid = vec3(.84, .60, .24), hi = vec3(1., .88, .58);
  vec3 col = mix(mid, deep, depth*.7 + (sh - .5)*.5);
  col = mix(col, hi, rim*.85 + pow(max(0., sh - .55)*2.2, 2.)*.28);
  col += vec3(1., .9, .7)*pow(max(0., sin((p.x + p.y*.6)*5. + n*9. + uTime*.4)), 18.)*.08*a;
  gl_FragColor = vec4(col*a, a);
}
`;var Jc=class s extends ut{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,i=t.color!==void 0?new Ee(t.color):new Ee(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||s.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new ni,f=new U,h=new U,d=new U,p=new st,_=new U(0,0,-1),m=new vt,g=new U,v=new U,S=new vt,y=new st,w=new Yn(r,o,{samples:c,type:bi}),M=new sn({name:l.name!==void 0?l.name:"unspecified",uniforms:jh.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});M.uniforms.tDiffuse.value=w.texture,M.uniforms.color.value=i,M.uniforms.textureMatrix.value=y,this.material=M,this.onBeforeRender=function(x,b,R){let A=this.getReflectionCamera(R);if(h.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(R.matrixWorld),p.extractRotation(n.matrixWorld),f.set(0,0,1),f.applyMatrix4(p),g.subVectors(h,d),g.dot(f)>0===!0&&this.forceUpdate===!1)return;g.reflect(f).negate(),g.add(h),p.extractRotation(R.matrixWorld),_.set(0,0,-1),_.applyMatrix4(p),_.add(d),v.subVectors(h,_),v.reflect(f).negate(),v.add(h),A.position.copy(g),A.up.set(0,1,0),A.up.applyMatrix4(p),A.up.reflect(f),A.lookAt(v),A.far=R.far,A.updateMatrixWorld(),A.projectionMatrix.copy(R.projectionMatrix),A.projectionMatrix.elements[8]*=-1,A.projectionMatrix.elements[12]*=-1,y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(A.projectionMatrix),y.multiply(A.matrixWorldInverse),y.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(f,h),u.applyMatrix4(A.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let L=A.projectionMatrix;A.isOrthographicCamera?(S.x=(Math.sign(m.x)+L.elements[8])/L.elements[0],S.y=(Math.sign(m.y)+L.elements[9])/L.elements[5],S.z=-R.far,S.w=1):(S.x=(Math.sign(m.x)+L.elements[8])/L.elements[0],S.y=(Math.sign(m.y)+L.elements[9])/L.elements[5],S.z=-1,S.w=(1+L.elements[10])/L.elements[14]),m.multiplyScalar(2/m.dot(S)),L.elements[2]=m.x,L.elements[6]=m.y,A.isOrthographicCamera?(L.elements[10]=m.z-a,L.elements[14]=m.w-1):(L.elements[10]=m.z+1-a,L.elements[14]=m.w),n.visible=!1;let O=x.getRenderTarget(),P=x.xr.enabled,F=x.shadowMap.autoUpdate;x.xr.enabled=!1,x.shadowMap.autoUpdate=!1,x.setRenderTarget(w),x.state.buffers.depth.setMask(!0),x.autoClear===!1&&x.clear(),x.render(b,A),x.xr.enabled=P,x.shadowMap.autoUpdate=F,x.setRenderTarget(O);let z=R.viewport;z!==void 0&&x.state.viewport(z),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),n.material.dispose()},this.getReflectionCamera=function(x){let b=this._reflectionCameras.get(x);return b===void 0&&(b=x.clone(),this._reflectionCameras.set(x,b)),b}}};Jc.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var z5=Math.PI*2;function Lm(s){let e=new si;e.add(new ut(new ss(12,12,12),new Nn({color:2826265,side:Tn})));let t=(r,o,a,l,c=16777215)=>{let u=new ut(new on(r,o),new Nn({color:new Ee(c).multiplyScalar(l),side:Cn}));u.position.set(...a),u.lookAt(0,0,0),e.add(u)};t(6,5,[0,5.4,1.2],5.5),t(1.1,7,[-4.9,.2,1.6],9,16774118),t(1.6,7,[4.9,.2,1.2],6,16771538),t(7,1.8,[0,.6,-5.4],3,16773344),t(9,3,[0,-1.5,5.4],1.1,16178368),t(.6,6,[-2.6,0,5.2],3.2);let n=new Gr(s),i=n.fromScene(e,.025);return n.dispose(),i.texture}var bA={"body-essence":{kind:"spray",liquid:"#e2ad4c",flecks:!0,label:{gold:!0}},"celestial-glow":{kind:"spray",liquid:"#ecd77a"},"floral-harmony":{kind:"spray",frosted:"#cfc9bc"},"twilight-whispers":{kind:"spray",frosted:"#c9c5ba"},"triphase-essence":{kind:"spray",gradient:!0},"ageless-oasis":{kind:"dropper",liquid:"#b88a12",label:{gold:!0}},"radiance-elixir":{kind:"dropper",liquid:"#cf6a18",label:{gold:!0}},"lifting-serum":{kind:"dropper",liquid:"#9ed4d8",r:.94},"longevity-serum":{kind:"dropper",liquid:"#f2d247",r:.94},"aurora-bloom":{kind:"jar",r:.68,liquid:"#ecb9bf"},"eye-creme":{kind:"jar",r:.62,liquid:"#f2e7d0"},"gel-mask":{kind:"jar",r:.72,liquid:"#f28a1a",glossy:!0},mud:{kind:"jar",r:.69,liquid:"#8a5236",matte:!0},"rose-plum":{kind:"jar",r:.66,liquid:"#7c3d57"},"serene-flora":{kind:"jar",r:.68,liquid:"#f5f2eb",matte:!0},"lip-oil":{kind:"lip",liquid:"#ff7d68"},"mango-glaze":{kind:"lip",liquid:"#ffb21c"}};var H5=Object.keys(bA);var es=(s,e,t)=>s+(e-s)*t,wv=(s,e=0,t=1)=>Math.min(t,Math.max(e,s));function Dm(s){let e=s>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Tv(s){let t=new Float32Array(65536);for(let n=0;n<t.length;n++)t[n]=s();return(n,i)=>{let r=Math.floor(n),o=Math.floor(i),a=n-r,l=i-o,c=a*a*(3-2*a),u=l*l*(3-2*l),f=t[(o&255)*256+(r&255)],h=t[(o&255)*256+(r+1&255)],d=t[(o+1&255)*256+(r&255)],p=t[(o+1&255)*256+(r+1&255)];return f+(h-f)*c+(d-f)*u+(f-h-d+p)*c*u}}function SA(s,e,t,n=!0){let i=document.createElement("canvas");i.width=s,i.height=e;let r=i.getContext("2d");t(r,s,e,i);let o=new ws(i);return n&&(o.colorSpace=Xt),o.anisotropy=4,o}function MA(){return SA(128,256,s=>{s.scale(1,1);let e=new Path2D;e.moveTo(64,250),e.bezierCurveTo(10,205,4,100,64,4),e.bezierCurveTo(124,100,118,205,64,250),e.closePath();let t=s.createLinearGradient(0,250,0,4);t.addColorStop(0,"#8a5a1c"),t.addColorStop(.35,"#e4aa4c"),t.addColorStop(.7,"#ffd98a"),t.addColorStop(1,"#fff0c4"),s.fillStyle=t,s.fill(e),s.save(),s.clip(e);let n=s.createRadialGradient(40,120,4,40,120,130);n.addColorStop(0,"rgba(255,255,255,.4)"),n.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=n,s.fillRect(0,0,128,256),s.strokeStyle="rgba(120,70,10,.55)",s.lineWidth=2.2,s.beginPath(),s.moveTo(64,248),s.lineTo(64,14),s.stroke();for(let i=1;i<9;i++){let r=240-i*25,o=46*Math.sin(Math.PI*(r/250)*.95+.1);s.lineWidth=1.1,s.strokeStyle="rgba(120,70,10,.38)",s.beginPath(),s.moveTo(64,r),s.quadraticCurveTo(64+o*.5,r-16,64+o,r-40),s.stroke(),s.beginPath(),s.moveTo(64,r),s.quadraticCurveTo(64-o*.5,r-16,64-o,r-40),s.stroke()}s.strokeStyle="rgba(255,248,220,.7)",s.lineWidth=5,s.stroke(e),s.restore()})}function Ev({renderer:s,coarse:e}){let t=Dm(20261127),n=Tv(Dm(99)),i=new si,r=new Ee(10841648);i.fog=new Fl(r,.0085);let o=new cn(32,16/9,.1,400),a=-.62,l={value:0},c=Lm(s);i.environment=c,i.environmentIntensity=.85;let u=new ut(new $l(150,32,16),new sn({side:Tn,depthWrite:!1,fog:!1,uniforms:{uTime:l},vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 vD; uniform float uTime;
      float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
      float fbm(vec2 p){ float s=0., a=.5; for(int i=0;i<5;i++){ s+=a*vn(p); p*=2.03; a*=.5; } return s; }
      void main(){
        vec3 dn = normalize(vD); float y = dn.y;
        vec3 top = vec3(.10,.05,.02), mid = vec3(.40,.22,.08), hor = vec3(.82,.55,.25);
        vec3 c = mix(hor, mid, smoothstep(.0,.2,y)); c = mix(c, top, smoothstep(.14,.7,y));
        vec3 sd = normalize(vec3(.02,.16,-1.)); float s = max(dot(dn,sd),0.);
        c += vec3(1.,.78,.42)*(pow(s,22.)*.38 + pow(s,160.)*.4) + vec3(1.,.56,.2)*pow(s,4.)*.1;
        vec2 q = dn.xz/(abs(dn.y)+.3)*1.1;
        float cl = fbm(q*1.1 + vec2(uTime*.003,0.));
        c += (cl-.45)*.1*smoothstep(.02,.35,y)*(1.-smoothstep(.5,.9,y))*vec3(1.,.8,.5);
        c = mix(c, hor, smoothstep(.0,-.2,y));
        gl_FragColor = vec4(pow(c, vec3(2.2)), 1.);
        #include <colorspace_fragment>
      }`}));u.renderOrder=-10,u.frustumCulled=!1,u.visible=!1;let f=[[-24,-42,13,15,4.4,-1],[26,-44,15,16,5.2,1],[-2,-66,36,15,3.8,1],[-58,-54,15,13,4.2,-1],[60,-58,18,14,4.8,1],[-9,-32,7,6.5,1.2,1],[11,-30,8,6,1,-1],[-38,-32,9,8,2.2,-1],[40,-34,10,8,2.5,1]],h=(oe,ue)=>{let Ie=0;for(let[Oe,ct,je,Ze,Pt,ye]of f){let Je=(oe-Oe)/je,Ot=(ue-ct)/Ze,T=Je*ye>0?1:.3;Ie+=Pt*Math.exp(-(T*Je*Je+Ot*Ot))}return Ie};{let Ie=e?170:260,Oe=e?70:110,ct=new on(230,100,Ie,Oe).rotateX(-Math.PI/2),je=ct.attributes.position,Ze=new Float32Array(je.count*3),Pt=new Ee(4859400),ye=new Ee(15250526),Je=new Ee;for(let Ce=0;Ce<je.count;Ce++){let we=je.getX(Ce),Pe=je.getZ(Ce)-62,He=h(we,Pe),ot=.11*Math.sin((we*.9+Pe*.4)*1.3+n(we*.07,Pe*.07)*6)*Math.min(1,He*.5),_t=He+ot+.05*(n(we*.4,Pe*.4)-.5);je.setXYZ(Ce,we,a+Math.max(_t,-.6),Pe),Je.copy(Pt).lerp(ye,Math.min(1,.1+He*.11)),Ze[Ce*3]=Je.r,Ze[Ce*3+1]=Je.g,Ze[Ce*3+2]=Je.b}ct.computeVertexNormals();let Ot=ct.attributes.normal,T=new U(.82,.36,.45).normalize(),k=new Ee(3020292),K=new Ee(11037218),V=new Ee(16767108),Y=new U;for(let Ce=0;Ce<je.count;Ce++){Y.set(Ot.getX(Ce),Ot.getY(Ce),Ot.getZ(Ce));let we=Y.dot(T),Pe=Math.min(1,Math.max(0,(we+.15)/1)),He=je.getX(Ce),ot=je.getZ(Ce),_t=.94+.12*n(He*2.3,ot*2.3);Pe<.5?Je.copy(k).lerp(K,Pe*2):Je.copy(K).lerp(V,(Pe-.5)*2),Ze[Ce*3]=Je.r*_t,Ze[Ce*3+1]=Je.g*_t,Ze[Ce*3+2]=Je.b*_t}ct.setAttribute("color",new tn(Ze,3));let Re=new ut(ct,new Nn({vertexColors:!0,fog:!0}));Re.frustumCulled=!1,Re.visible=!1}let d={name:"LakeShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uTime:l,uFog:{value:r},uFogK:{value:.04},uDeep:{value:new Ee(1707267)},uRip:{value:Array.from({length:6},()=>new U(0,0,-1))}},vertexShader:`uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vW;
      void main(){ vUv = textureMatrix*vec4(position,1.); vec4 wp = modelMatrix*vec4(position,1.); vW = wp.xyz; gl_Position = projectionMatrix*viewMatrix*wp; }`,fragmentShader:`uniform vec3 color; uniform sampler2D tDiffuse; uniform float uTime, uFogK; uniform vec3 uFog, uDeep; uniform vec3 uRip[6];
      varying vec4 vUv; varying vec3 vW;
      void main(){
        vec2 p = vW.xz; vec2 d = vec2(0.);
        d += vec2(sin(p.x*.85+uTime*.32+p.y*.5), cos(p.y*.75-uTime*.28+p.x*.3))*.0085;
        d += vec2(sin(p.x*2.4-uTime*.55+p.y*1.6), cos(p.y*2.1+uTime*.48-p.x*1.1))*.0036;
        d += vec2(sin(p.x*6.5-uTime*.85+p.y*3.9), cos(p.y*5.7+uTime*.75-p.x*2.8))*.0011;
        for(int i=0;i<6;i++){ vec3 r = uRip[i]; if(r.z >= 0.){ vec2 q = p - r.xy; float dist = length(q); float rad = r.z*1.25;
          float w = exp(-pow((dist-rad)*4.2, 2.))*exp(-r.z*.7)*smoothstep(0.,.2,r.z); d += q/(dist+1e-3)*w*.024; } }
        vec3 toCam = cameraPosition - vW; float dist = length(toCam); vec3 V = toCam/dist;
        vec4 uv = vUv; uv.xy += d*uv.w*5.;
        float o = .0036*uv.w*(1.+dist*.02);
        vec3 refl = texture2DProj(tDiffuse, uv).rgb*.3
          + texture2DProj(tDiffuse, uv+vec4(o,0.,0.,0.)).rgb*.175 + texture2DProj(tDiffuse, uv-vec4(o,0.,0.,0.)).rgb*.175
          + texture2DProj(tDiffuse, uv+vec4(0.,o*1.6,0.,0.)).rgb*.175 + texture2DProj(tDiffuse, uv-vec4(0.,o*1.6,0.,0.)).rgb*.175;
        float fres = pow(1.-max(V.y,0.), 2.6);
        vec3 col = mix(uDeep, refl*vec3(1.0,.86,.64), clamp(.4+.55*fres, 0., 1.));
        // satin streaks where the swells catch the light
        float sw = d.x*28.+d.y*22.; col += vec3(.55,.33,.1)*smoothstep(.15,.9,sw)*.22*(1.-fres*.5);
        float f = 1. - exp(-pow(dist*uFogK, 2.));
        col = mix(col, uFog, f);
        gl_FragColor = vec4(col, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`},p=new Jc(new on(400,400),{textureWidth:960,textureHeight:540,clipBias:.003,shader:d,multisample:e?0:2});p.rotation.x=-Math.PI/2,p.position.y=a;let _=new si,m=new rs(-1,1,1,-1,0,1),g=26,v=new Es,S=v.load("img/env/plate.webp"),y=v.load("img/env/dm.webp");S.colorSpace=Xt,S.minFilter=rn,S.generateMipmaps=!1,S.anisotropy=4,y.minFilter=rn,y.generateMipmaps=!1;let w=Array.from({length:6},()=>new U(0,0,-1)),M=0,x={tP:{value:S},tD:{value:y},uA:{value:16/9},uPar:{value:new Ge},uPush:{value:0},uIntro:{value:1},uTime:l,uRip:{value:w},uPD:{value:.99}},b=new ut(new on(2,2),new sn({uniforms:x,depthTest:!1,depthWrite:!0,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`precision highp float; varying vec2 vUv;
      uniform sampler2D tP, tD; uniform float uA, uPush, uIntro, uTime, uPD; uniform vec2 uPar; uniform vec3 uRip[6];
      float hh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7)))*43758.5453); }
      float nn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3. - 2.*f); return mix(mix(hh(i), hh(i + vec2(1, 0)), f.x), mix(hh(i + vec2(0, 1)), hh(i + vec2(1, 1)), f.x), f.y); }
      vec2 fit(vec2 s){
        float ia = 1.7778; vec2 u = s - .5;
        if(uA > ia) u.y *= ia/uA; else u.x *= uA/ia;
        float z = 1.07*(1. + .2*uPush)*(1. + (1. - uIntro)*.12);
        u /= z; u.y += .06*uPush; return u + .5;
      }
      void main(){
        vec2 s = vUv; vec2 uv = fit(s);
        vec4 d0 = texture2D(tD, uv); float dn = d0.r;
        float depthK = .25 + (1. - dn)*1.6;
        vec2 par = uPar*.018*depthK; par.y *= .6;
        uv = fit(s) + par;
        vec4 dm = texture2D(tD, uv); float wm = smoothstep(.3, .7, dm.g);
        vec3 add = vec3(0.);
        if(wm > .01){
          float nearK = 1. - dn;                         // water close to us moves more
          vec2 w = vec2(sin(uv.y*260. + uTime*1.1 + nn(uv*30.)*5.), cos(uv.x*180. - uTime*.8 + nn(uv*22. + 3.)*4.));
          uv += w*.00055*(.3 + nearK*1.6)*wm;
          for(int i = 0; i < 6; i++){
            if(uRip[i].z < 0.) continue;
            float a = uRip[i].z; vec2 dv = (s - uRip[i].xy)*vec2(uA, 2.3);
            float d = length(dv), r = a*.2 + .01, wd = .02 + a*.012;
            float ring = exp(-pow((d - r)/wd, 2.))*(1. - a/4.5)*(1. - a/4.5);
            float ring2 = exp(-pow((d - r*.62)/wd, 2.))*(1. - a/4.5)*.55;
            float rr = ring + ring2;
            uv += normalize(dv + 1e-4)*rr*.0045*wm*vec2(1., .5);
            add += vec3(1., .78, .42)*rr*.16*wm;
          }
        }
        vec3 col = texture2D(tP, uv).rgb;
        col += add*(.4 + col*1.2);
        gl_FragColor = vec4(col, 1.);
        gl_FragDepth = uPD;
      }`}));b.frustumCulled=!1,_.add(b);let R=null,A=1,D=1;{let oe=new Image;oe.onload=()=>{let ue=document.createElement("canvas");ue.width=A=oe.width,ue.height=D=oe.height;let Ie=ue.getContext("2d");Ie.drawImage(oe,0,0),R=Ie.getImageData(0,0,ue.width,ue.height).data},oe.src="img/env/dm.webp"}let L=(oe,ue)=>{if(!R)return!0;let Ie=(Math.min(D-1,Math.max(0,Math.floor((1-ue)*D)))*A+Math.min(A-1,Math.max(0,Math.floor(oe*A))))*4;return R[Ie+1]>128},O=new U,P=(oe,ue,Ie=0)=>{O.set(oe,a,ue).project(o);let Oe=O.x*.5+.5,ct=O.y*.5+.5;if(Oe<0||Oe>1||ct<0||ct>1||!L(Oe,ct))return;let je=w.find(Ze=>Ze.z<0);je&&je.set(Oe,ct,Ie)};i.add(new jl(16765850,3809288,.32));let F=new Br(16761466,2.4);F.position.set(16,3.2,4),i.add(F);let z=new Br(16754768,1.1);z.position.set(-14,3,-10),i.add(z);let H=new wo(16765594,5,12,1.6);H.position.set(0,2.2,3),i.add(H);let j=new ri({color:13605958,metalness:.7,roughness:.42,envMapIntensity:.9}),G=new ii;{let oe=new So(.36,.43,3.4,48,20,!0),ue=oe.attributes.position;for(let Ze=0;Ze<ue.count;Ze++){let Pt=ue.getX(Ze),ye=ue.getZ(Ze),Je=Math.atan2(ye,Pt),Ot=1-.055*(.5+.5*Math.cos(Je*20));ue.setX(Ze,Pt*Ot),ue.setZ(Ze,ye*Ot)}oe.computeVertexNormals();let Ie=new ut(oe,j);Ie.position.y=1.7+.3,G.add(Ie);let Oe=(Ze,Pt,ye)=>{let Je=new ut(new So(Ze,Ze,Pt,48),j);Je.position.y=ye,G.add(Je)};Oe(.5,.12,.36),Oe(.46,.1,.48),Oe(.44,.08,3.98),Oe(.5,.14,4.1),Oe(.58,.1,4.22);let ct=new ut(new ss(1.25,.2,1.25),j);ct.position.y=4.4,G.add(ct);let je=new ut(new ss(1.2,.26,1.2),j);je.position.y=.1,G.add(je)}G.position.set(4.3,a-.35,-7.2),G.rotation.set(-.04,.5,.13),G.scale.setScalar(.88);let I=(oe,ue)=>{let Ie=new Yl(1,1),Oe=Ie.attributes.position,ct=Tv(Dm(oe));for(let je=0;je<Oe.count;je++){let Ze=Oe.getX(je),Pt=Oe.getY(je),ye=Oe.getZ(je),Je=.72+.62*ct(Ze*1.7+11+ye*.9,Pt*1.9+ye*1.4+7);Oe.setXYZ(je,Ze*Je*ue[0],Pt*Je*ue[1],ye*Je*ue[2])}return Ie.computeVertexNormals(),Ie},Q=new ri({color:14263886,metalness:.8,roughness:.4,flatShading:!0,envMapIntensity:1.2}),_e=[[-4.6,2.2,-3.6,.42,1],[4.9,2.7,-4.6,.62,2],[-1.5,3.9,-7.4,.42,3],[6.4,1.5,-3.2,.32,4],[-6.3,1.2,-2.6,.38,5],[1.2,3.1,-10,.3,6],[-5.2,3.5,-9.5,.55,7],[2.7,4.5,-6.5,.26,8]].map(([oe,ue,Ie,Oe,ct])=>{let je=new ut(I(ct*13,[1,.8+ct%3*.15,.9]),Q);return je.scale.setScalar(Oe),je.position.set(oe,ue,Ie),je.userData={y0:ue,ph:ct*1.7,sp:.15+ct%4*.06,s:Oe},i.add(je),je}),Be=[[-2.9,-5.2,1.3,.14,.8,.3],[2.1,-6.6,1,.12,.65,-.5],[-.5,-9.4,1.5,.15,.9,.15],[-6.8,-7,1.1,.12,.7,.7]].map(([oe,ue,Ie,Oe,ct,je])=>{let Ze=new ut(new ss(Ie,Oe,ct,1,1,1),Q);return Ze.position.set(oe,a+Oe*.35,ue),Ze.rotation.y=je,Ze.userData={y0:a+Oe*.35,ph:oe},i.add(Ze),Ze});function $(oe,ue){let Ie=oe.length,Oe=new To().copy(new on(1,1)),ct=new Float32Array(Ie*3),je=new Float32Array(Ie*3),Ze=new Float32Array(Ie),Pt=new Float32Array(Ie);oe.forEach((Ot,T)=>{ct.set(Ot.p,T*3),je.set(Ot.c,T*3),Ze[T]=Ot.s,Pt[T]=t()}),Oe.setAttribute("iPos",new Gn(ct,3)),Oe.setAttribute("iCol",new Gn(je,3)),Oe.setAttribute("iSize",new Gn(Ze,1)),Oe.setAttribute("iPh",new Gn(Pt,1)),Oe.instanceCount=Ie;let ye=new sn({uniforms:{uTime:l,uDrift:{value:ue},uGain:{value:1}},transparent:!0,depthWrite:!1,blending:Rs,fog:!1,vertexShader:`attribute vec3 iPos, iCol; attribute float iSize, iPh; uniform float uTime, uDrift; varying vec2 vUv; varying vec3 vC; varying float vA;
        void main(){ vUv = uv; vC = iCol; vec3 p = iPos;
          p += uDrift*vec3(sin(uTime*.3+iPh*40.)*.3, sin(uTime*.22+iPh*23.)*.2, sin(uTime*.17+iPh*11.)*.25);
          vA = .72+.28*sin(uTime*(.7+iPh*1.6)+iPh*60.);
          vec4 mv = viewMatrix*vec4(p,1.); mv.xy += (uv-.5)*iSize; gl_Position = projectionMatrix*mv; }`,fragmentShader:`varying vec2 vUv; varying vec3 vC; varying float vA; uniform float uGain;
        void main(){ float d = length(vUv-.5); float a = smoothstep(.5,0.,d); a *= a; gl_FragColor = vec4(vC*vA*uGain, a);
          #include <colorspace_fragment>
        }`}),Je=new ut(Oe,ye);return Je.frustumCulled=!1,Je.renderOrder=4,i.add(Je),Je}let he=$([{p:[0,1,-16],c:[.34,.19,.06],s:20},{p:[4.3,a+.5,-7.2],c:[.4,.24,.08],s:3.2},..._e.map(oe=>({p:[oe.position.x,oe.position.y,oe.position.z],c:[.3,.19,.06],s:1.6*oe.userData.s+.4}))],0),Se=[];for(let oe=0;oe<12;oe++)Se.push({p:[es(-8,8,t()),es(.3,5.5,t()),es(-10,2.5,t())],c:[1,.78,.36],s:.04+t()*.07});$(Se,1);let Ae=e?22:46,me=new To().copy(new on(1,1));{let oe=new Float32Array(Ae*3),ue=new Float32Array(Ae*4);for(let Ie=0;Ie<Ae;Ie++){let Oe=t()<.3;oe.set([es(-4.6,4.6,t())*(t()<.25?1.6:1),Oe?a+.05:es(0,4.6,t()),es(-3,3.2,t())],Ie*3),ue.set([t(),.35+t()*.9,t(),t()],Ie*4)}me.setAttribute("iPos",new Gn(oe,3)),me.setAttribute("iR",new Gn(ue,4)),me.instanceCount=Ae}let ke={uTime:l,uPtr:{value:new U(0,0,99)},uBase:{value:a},uGain:{value:1}},Dt=new ut(me,new sn({uniforms:ke,transparent:!0,depthWrite:!1,blending:Rs,fog:!1,vertexShader:`attribute vec3 iPos; attribute vec4 iR; uniform float uTime, uBase; uniform vec3 uPtr; varying vec2 vUv; varying vec4 vR; varying float vA;
      void main(){ vUv = uv; vR = iR;
        float rise = uTime*iR.y*.16 + iR.x*7.; float u = fract(rise/5.2 + iR.w);
        vec3 p = iPos; p.y = uBase + .05 + u*5.2;
        p += vec3(sin(uTime*.7*iR.y+iR.x*50.)*.45, sin(uTime*.5+iR.z*30.)*.18, cos(uTime*.6*iR.y+iR.w*20.)*.4);
        vec2 d = p.xy - uPtr.xy; float k = exp(-dot(d,d)*1.1); p.xy += normalize(d+1e-3)*k*.95; p.z += k*.4;
        vA = smoothstep(0.,.08,u)*smoothstep(1.,.78,u)*(.45+.55*sin(uTime*(2.5+iR.z*6.)+iR.x*90.));
        vec4 mv = viewMatrix*vec4(p,1.); mv.xy += (uv-.5)*(.055+.11*iR.z*iR.z); gl_Position = projectionMatrix*mv; }`,fragmentShader:`varying vec2 vUv; varying vec4 vR; varying float vA; uniform float uGain;
      void main(){ vec2 q = (vUv-.5)*2.; float r = length(q); float core = exp(-r*r*16.);
        float st = exp(-abs(q.x)*26.-abs(q.y)*3.2) + exp(-abs(q.y)*26.-abs(q.x)*3.2);
        float a = (core + .7*st)*smoothstep(1.,.6,r+.15*abs(q.x*q.y)) * vA;
        vec3 c = mix(vec3(1.,.76,.36), vec3(1.,.9,.64), step(.5,vR.z)); c = mix(c, vec3(1.,.98,.9), step(.84,vR.z));
        gl_FragColor = vec4(c*a*uGain*1.45, a);
        #include <colorspace_fragment>
      }`}));Dt.frustumCulled=!1,Dt.renderOrder=5,i.add(Dt);let Le=150,et=new Float32Array(Le*3).fill(-100),Fe=new Float32Array(Le*3),We=new Float32Array(Le),yt=new Float32Array(Le),pt=new To().copy(new on(1,1)),Z=new Gn(et,3).setUsage(Kh),q=new Gn(yt,1).setUsage(Kh);pt.setAttribute("iPos",Z),pt.setAttribute("iSize",q),pt.instanceCount=Le;let fe=new ut(pt,new sn({transparent:!0,depthWrite:!1,blending:Rs,fog:!1,vertexShader:"attribute vec3 iPos; attribute float iSize; varying vec2 vUv; void main(){ vUv = uv; vec4 mv = viewMatrix*vec4(iPos,1.); mv.xy += (uv-.5)*iSize*vec2(1.,1.6); gl_Position = projectionMatrix*mv; }",fragmentShader:`varying vec2 vUv; void main(){ vec2 q=(vUv-.5)*2.; float a = exp(-dot(q*vec2(1.,.62),q*vec2(1.,.62))*5.); gl_FragColor = vec4(vec3(1.,.84,.52)*a*1.3, a);
#include <colorspace_fragment>
}`}));fe.frustumCulled=!1,fe.renderOrder=5,i.add(fe);let nt=(oe,ue,Ie=1)=>{for(let Oe=0;Oe<Le;Oe++)if(We[Oe]<=0){We[Oe]=1,et.set([oe,a+.02,ue],Oe*3),Fe.set([(t()-.5)*.9*Ie,1.8+t()*2.6*Ie,(t()-.5)*.9*Ie],Oe*3),yt[Oe]=.018+t()*.03;return}},tt=0,bt=[],wt=(oe,ue,Ie,Oe,ct)=>new sn({uniforms:{uTime:l,uC:{value:new Ee(oe)},uO:{value:ue},uScale:{value:Ie},uSpeed:{value:Oe},uSeed:{value:ct}},transparent:!0,depthWrite:!1,fog:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 vUv; uniform float uTime, uO, uScale, uSpeed, uSeed; uniform vec3 uC;
      float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
      float fbm(vec2 p){ float s=0., a=.5; for(int i=0;i<4;i++){ s+=a*vn(p); p=p*2.07+3.1; a*=.5; } return s; }
      void main(){
        vec2 p = vec2(vUv.x*uScale*2.6 + uTime*uSpeed, vUv.y*uScale) + uSeed;
        float n = fbm(p), m = fbm(p*1.8 - vec2(uTime*uSpeed*1.6, uTime*uSpeed*.3) + 5.);
        float f = smoothstep(.30, .78, n*.62 + m*.46);
        float vy = pow(sin(3.14159*clamp(vUv.y,0.,1.)), 1.3);
        float hx = smoothstep(0., .2, vUv.x)*smoothstep(1., .8, vUv.x);
        gl_FragColor = vec4(uC*(.85 + .3*m), f*vy*hx*uO);
      }`}),B=(oe,ue,Ie,Oe,ct,je,Ze,Pt,ye,Je=!1)=>{let Ot=new ut(new on(Oe,ct),wt(Ze,je,Pt,ye,t()*40));return Je&&(Ot.rotation.x=-Math.PI/2),Ot.position.set(oe,ue,Ie),Ot.renderOrder=3,Ot.userData={x:oe,o:je,ph:t()*6},i.add(Ot),bt.push(Ot),Ot};B(0,1.2,-30,140,9,.16,15118952,3.2,.01),B(0,3,-58,180,16,.15,14262356,2.4,.007),B(-20,.9,-40,80,6,.15,15317102,3.5,.013),B(22,.8,-38,80,6,.15,15317102,3.5,-.011),B(0,-.25,-14,70,3,.2,15844476,5,.02),B(0,-.3,-6,46,2.2,.16,15976576,5,-.016),B(-7,-.3,-2,22,1.8,.12,16043144,4,.022),B(8,-.3,-2.2,22,1.8,.12,16043144,4,-.02),B(0,a+.12,-.6,17,17,.13,16175244,4.5,.018,!0),B(0,-.3,5.4,30,1.6,.06,16175244,4,.03),B(0,1.5,-72,220,7,.1,13604432,2.8,.006),B(-34,.3,-46,90,5,.14,14985820,3,.012),B(36,.3,-45,90,5,.14,14985820,3,-.01),B(0,.8,-24,100,3.6,.1,15317102,3.6,.016);let xt=e?4:6,mt=new on(1,1,3,6).translate(0,.5,0);{let oe=mt.attributes.position;for(let ue=0;ue<oe.count;ue++){let Ie=oe.getY(ue),Oe=oe.getX(ue)*2;oe.setZ(ue,.3*Oe*Oe*.3+.22*Ie*Ie-.05*Ie)}mt.computeVertexNormals()}let ze=new ri({map:MA(),alphaTest:.45,side:Cn,metalness:.5,roughness:.42,envMapIntensity:1.2,emissive:7029264,emissiveIntensity:.55}),ae=new vo(mt,ze,xt);ae.frustumCulled=!1;{let oe=new Ee;for(let ue=0;ue<xt;ue++)ae.setColorAt(ue,oe.setRGB(.85+t()*.2,.8+t()*.2,.7+t()*.3))}i.add(ae);let Tt=Array.from({length:xt},()=>({p:new U(es(-4.8,4.8,t()),es(.1,4.8,t()),es(-3,2.6,t())),v:es(.04,.1,t()),ph:t()*6.28,sp:es(.4,1.3,t()),s:es(.07,.13,t()),vel:new U})),Xe=new st,it=new xi,C=new is;Be.forEach(oe=>{oe.visible=!1}),_e.forEach((oe,ue)=>{ue!==1&&ue!==4&&(oe.visible=!1)});let E=[-1.72,-.57,.57,1.72],W=[.55,.95,.95,.55],le=[2.4,2.28,2.22,2.4],se=-.1,xe=s.extensions.has("EXT_color_buffer_float")||s.extensions.has("EXT_color_buffer_half_float")?bi:oi,ve=new Yn(8,8,{type:xe,depthTexture:new Ts(8,8),samples:e?0:4}),X={tColor:{value:ve.texture},tDepth:{value:ve.depthTexture},uNear:{value:o.near},uFar:{value:o.far},uFocus:{value:8},uAp:{value:.0058},uEdge:{value:.0034},uAsp:{value:1.78},uMax:{value:.028},uDbg:{value:0},uTime:l,uMistK:{value:.3},uMistC:{value:new Ee(.95,.66,.3)},uTaps:{value:e?10:18}},te=new si,ge=new rs(-1,1,1,-1,0,1),N=new ut(new on(2,2),new sn({vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:bv,uniforms:X,depthTest:!1,depthWrite:!1}));N.frustumCulled=!1,te.add(N);let ee=new U(0,.5,.4),J=new U,be=new U,de=new U,pe=16/9,ce=7.6,Me=0,re=new kr,ne=new U(0,0,99),Te=new ni(new U(0,0,1),-.3),ie=new U,De=!1,gt=0,lt=new U,Qt=new U,bn=new U,en=new U,Wt=new is,Bt=new st,Sn=new U,zt=new kr,kn=new ni(new U(0,1,0),-a),Xn=new U;return{scene:i,camera:o,dof:X,setSize(oe,ue,Ie){pe=oe/ue,o.aspect=pe,o.updateProjectionMatrix(),ce=wv(Math.max(8.8,3.1/(Math.tan(.2793)*pe)),8.8,16);let Oe=Math.min(Ie,1.5)*(e?.75:1);ve.setSize(Math.max(64,Math.round(oe*Oe)),Math.max(64,Math.round(ue*Oe))),X.uAsp.value=pe},update({t:oe,dt:ue,px:Ie,py:Oe,push:ct,intro:je,mist:Ze}){l.value=oe,x.uPar.value.set(Ie,Oe),x.uPush.value=ct,x.uIntro.value=je,x.uA.value=pe,o.position.set(Ie*.9*(1-ct*.6),1.5+Oe*.26+ct*.2,ce+(1-je)*1.8-ct*(ce-5.4)),o.lookAt(Ie*.2,.62+ct*1,0),X.uFocus.value=o.position.distanceTo(ee);{let ye=o.near,Je=o.far;x.uPD.value=((Je+ye)/(Je-ye)-2*Je*ye/((Je-ye)*g))*.5+.5}o.updateMatrixWorld(),i.fog.density=.0105+Ze*.04,bt.forEach(ye=>{let Je=ye.userData;ye.position.x=Je.x+Math.sin(oe*.03+Je.ph)*2.4,ye.material.uniforms.uO.value=Math.min(1,Je.o*(1+Ze*.9))});let Pt=null;for(De?(Pt=re.ray.intersectPlane(Te,ne)?ne:null,Pt&&(gt+=(Math.min(4,ie.distanceTo(Pt)/Math.max(ue,.001))-gt)*.2,ie.copy(Pt),ke.uPtr.value.copy(Pt))):(ke.uPtr.value.set(0,0,99),gt*=.9),Tt.forEach((ye,Je)=>{if(ye.vel.multiplyScalar(Math.exp(-ue*1.3)),Pt){let Ot=ye.p.x-Pt.x,T=ye.p.y-Pt.y,k=Ot*Ot+T*T;if(k<1.8){let K=Math.exp(-k*2),V=1/Math.sqrt(k+.03),Y=.7+gt*.9;ye.vel.x+=(Ot*V*Y-T*V*.5)*K*ue*7,ye.vel.y+=(T*V*Y+.9)*K*ue*6,ye.vel.z+=Math.sin(ye.ph*9)*.6*K*ue*4}}ye.p.y-=ye.v*ue,ye.p.x+=(Math.sin(oe*.4+ye.ph)*.12+ye.vel.x)*ue,ye.p.z+=(Math.cos(oe*.33+ye.ph)*.08+ye.vel.z)*ue,ye.p.y+=ye.vel.y*ue,ye.p.y<a+.05&&(ye.p.y=4.8,ye.p.x=es(-4.8,4.8,t()),ye.vel.set(0,0,0)),C.set(oe*ye.sp*.6+ye.ph+ye.vel.length()*1.5,oe*ye.sp*.8,oe*ye.sp*.5+ye.ph*2),it.setFromEuler(C),Xe.compose(ye.p,it,Sn.set(ye.s,ye.s*1.6,1)),ae.setMatrixAt(Je,Xe)}),ae.instanceMatrix.needsUpdate=!0,_e.forEach(ye=>{let Je=ye.userData;ye.position.y=Je.y0+Math.sin(oe*.35+Je.ph)*.14,ye.rotation.set(oe*Je.sp*.5+Je.ph,oe*Je.sp,oe*Je.sp*.3)}),Be.forEach(ye=>{let Je=ye.userData;ye.position.y=Je.y0+Math.sin(oe*.5+Je.ph)*.012,ye.rotation.z=Math.sin(oe*.4+Je.ph)*.012}),tt+=ue*0;tt>1;){tt-=1;let ye=t()*6.283,Je=1.2+t()*4.8;nt(Math.cos(ye)*Je,Math.min(Math.sin(ye)*Je*.7+.6,2.8),.8)}for(let ye=0;ye<Le;ye++)We[ye]>0&&(Fe[ye*3+1]-=7.4*ue,et[ye*3]+=Fe[ye*3]*ue,et[ye*3+1]+=Fe[ye*3+1]*ue,et[ye*3+2]+=Fe[ye*3+2]*ue,et[ye*3+1]<a&&(We[ye]=0,et[ye*3+1]=-100,t()<.12&&P(et[ye*3],et[ye*3+2],.2)));Z.needsUpdate=!0,q.needsUpdate=!0;for(let ye of w)ye.z>=0&&(ye.z+=ue,ye.z>4.5&&(ye.z=-1))},pointerToWater(oe,ue){if(zt.setFromCamera({x:oe,y:ue},o),!zt.ray.intersectPlane(kn,Xn))return null;let Ie=oe*.5+.5,Oe=ue*.5+.5;return L(Ie,Oe)&&Oe<.5?[Xn.x,Xn.z]:null},ripple(oe,ue){P(oe,ue,0)},setPointer(oe,ue,Ie){De=Ie,Ie&&re.setFromCamera({x:oe,y:ue},o)},anchors(){let oe=wv(pe/1.45,.62,1);return E.map((ue,Ie)=>(J.set(ue*oe,se,W[Ie]).project(o),be.set(ue*oe,se+le[Ie],W[Ie]).project(o),de.set(ue*oe,a,W[Ie]).project(o),{x:J.x*pe,y:J.y,h:be.y-J.y,wy:Math.max(de.y,J.y-.1)}))},render(oe){oe.setRenderTarget(ve),oe.clear(),oe.render(_,m);let ue=oe.autoClear;oe.autoClear=!1,oe.render(i,o),oe.autoClear=ue,oe.setRenderTarget(null),oe.render(te,ge)},glowGain(oe){he.material.uniforms.uGain.value=oe}}}var j5=Math.PI*2;var Av={"radiance-elixir":{pts:[[.0254,1],[.0842,.9895],[.0919,.9789],[.0919,.9684],[.0919,.9579],[.0919,.9474],[.0923,.9368],[.1301,.9263],[.1306,.9158],[.1306,.9053],[.1306,.8947],[.1306,.8842],[.1306,.8737],[.1306,.8632],[.1311,.8526],[.1311,.8421],[.1311,.8316],[.1311,.8211],[.1311,.8105],[.1311,.8],[.1311,.7895],[.1311,.7789],[.1311,.7684],[.1311,.7579],[.1311,.7474],[.1311,.7368],[.1306,.7263],[.1306,.7158],[.1306,.7053],[.1306,.6947],[.1306,.6842],[.1316,.6737],[.1316,.6632],[.1316,.6526],[.1316,.6421],[.1316,.6316],[.1316,.6211],[.1316,.6105],[.1316,.6],[.1321,.5895],[.1967,.5789],[.2244,.5684],[.2258,.5579],[.2258,.5474],[.2258,.5368],[.2258,.5263],[.2258,.5158],[.2258,.5053],[.2258,.4947],[.2258,.4842],[.2258,.4737],[.2258,.4632],[.2258,.4526],[.2258,.4421],[.2258,.4316],[.2258,.4211],[.2258,.4105],[.2258,.4],[.2254,.3895],[.2254,.3789],[.2254,.3684],[.2254,.3579],[.2254,.3474],[.2254,.3368],[.2254,.3263],[.2249,.3158],[.2249,.3053],[.2249,.2947],[.2249,.2842],[.2249,.2737],[.2249,.2632],[.2258,.2526],[.2258,.2421],[.2254,.2316],[.2254,.2211],[.2258,.2105],[.2258,.2],[.2254,.1895],[.2254,.1789],[.2254,.1684],[.2254,.1579],[.2254,.1474],[.2254,.1368],[.2254,.1263],[.2254,.1158],[.2254,.1053],[.2254,.0947],[.2254,.0842],[.2249,.0737],[.2234,.0632],[.2172,.0526],[.2072,.0421],[.1904,.0316],[.1622,.0211],[.1211,.0105],[.0311,0]],box:[.5009469696969697,.025431425976385105,.9745685740236149,1.9791666666666667],rmax:.22583732057416267,ar:2.2139830508474576},"aurora-bloom":{pts:[[.1794,1],[.4555,.9906],[.5398,.9797],[.5577,.9688],[.5616,.9594],[.5624,.9485],[.5624,.9376],[.5624,.9267],[.5624,.9173],[.5624,.9064],[.5624,.8955],[.5624,.8846],[.5624,.8752],[.5624,.8643],[.5624,.8534],[.5624,.8424],[.5624,.8331],[.5632,.8222],[.5632,.8112],[.5632,.8003],[.5632,.791],[.5632,.78],[.5632,.7691],[.5632,.7582],[.5632,.7488],[.5632,.7379],[.5632,.727],[.5632,.7161],[.5632,.7067],[.5632,.6958],[.5624,.6849],[.5624,.6739],[.5632,.6646],[.564,.6537],[.5632,.6427],[.5616,.6318],[.5632,.6225],[.5686,.6115],[.5694,.6006],[.5694,.5897],[.5694,.5803],[.5694,.5694],[.5694,.5585],[.5694,.5476],[.5694,.5382],[.5694,.5273],[.5694,.5164],[.5686,.5055],[.5686,.4961],[.5686,.4852],[.5686,.4743],[.5679,.4633],[.5679,.454],[.5679,.4431],[.5679,.4321],[.5671,.4212],[.5671,.4119],[.5671,.4009],[.5671,.39],[.5671,.3791],[.5671,.3697],[.5671,.3588],[.5671,.3479],[.5663,.337],[.5663,.3276],[.5663,.3167],[.5663,.3058],[.5663,.2949],[.5663,.2855],[.5655,.2746],[.5655,.2637],[.5655,.2527],[.5655,.2434],[.5655,.2324],[.5647,.2215],[.5647,.2106],[.5647,.2012],[.564,.1903],[.564,.1794],[.564,.1685],[.564,.1591],[.564,.1482],[.5632,.1373],[.5608,.1264],[.5569,.117],[.5507,.1061],[.5429,.0952],[.5289,.0842],[.5133,.0749],[.486,.064],[.454,.053],[.415,.0421],[.3736,.0328],[.3144,.0218],[.2363,.0109],[.014,0]],box:[.5,.059147180192572216,.9408528198074277,.7855392156862745],rmax:.5694227769110765,ar:.8780821917808219},"ageless-oasis":{pts:[[.0046,1],[.0796,.9895],[.0894,.979],[.0894,.9684],[.0894,.9579],[.0891,.9474],[.1059,.9369],[.1262,.9264],[.1259,.9158],[.1262,.9053],[.1262,.8948],[.1262,.8843],[.1262,.8738],[.1262,.8633],[.1262,.8527],[.1262,.8422],[.1259,.8317],[.1259,.8212],[.1262,.8107],[.1262,.8001],[.1262,.7896],[.1262,.7791],[.1262,.7686],[.1262,.7581],[.1262,.7475],[.1262,.737],[.1262,.7265],[.1262,.716],[.1262,.7055],[.1262,.695],[.1262,.6844],[.1262,.6739],[.1262,.6634],[.1262,.6529],[.1266,.6424],[.1266,.6318],[.1266,.6213],[.1266,.6108],[.1269,.6003],[.1269,.5898],[.128,.5792],[.2125,.5687],[.2356,.5582],[.2367,.5477],[.2367,.5372],[.2367,.5266],[.2367,.5161],[.2367,.5056],[.2367,.4951],[.2367,.4846],[.2367,.4741],[.2367,.4635],[.2367,.453],[.2367,.4425],[.2367,.432],[.2367,.4215],[.2367,.4109],[.2367,.4004],[.2367,.3899],[.2367,.3794],[.2367,.3689],[.2367,.3583],[.2367,.3478],[.2367,.3373],[.2367,.3268],[.2367,.3163],[.2367,.3058],[.2363,.2952],[.2363,.2847],[.2363,.2742],[.2363,.2637],[.2363,.2532],[.2363,.2426],[.2363,.2321],[.2363,.2216],[.2363,.2111],[.2363,.2006],[.2363,.19],[.236,.1795],[.236,.169],[.236,.1585],[.236,.148],[.236,.1374],[.2356,.1269],[.2356,.1164],[.2356,.1059],[.2356,.0954],[.2356,.0849],[.2363,.0743],[.2363,.0638],[.2356,.0533],[.2318,.0428],[.2255,.0323],[.21,.0217],[.1644,.0112],[.0109,0]],box:[.5,.023317788141239172,.9733510992671552,1.8887417218543046],rmax:.23667601683029452,ar:2.1125925925925926},"celestial-glow":{pts:[[.0359,1],[.1019,.9899],[.11,.9792],[.11,.9685],[.11,.9584],[.1103,.9477],[.1107,.937],[.1107,.9269],[.1107,.9162],[.111,.9054],[.111,.8954],[.111,.8846],[.111,.8739],[.111,.8632],[.111,.8531],[.111,.8424],[.1113,.8317],[.1117,.8216],[.1117,.8109],[.1117,.8001],[.1117,.7901],[.1117,.7793],[.1123,.7686],[.1154,.7586],[.1157,.7478],[.1157,.7371],[.1157,.7264],[.1157,.7163],[.1157,.7056],[.1157,.6948],[.1157,.6848],[.1157,.674],[.1157,.6633],[.1157,.6533],[.1157,.6425],[.1154,.6318],[.1154,.6211],[.1154,.611],[.1154,.6003],[.1154,.5895],[.1154,.5795],[.1154,.5687],[.1154,.558],[.1154,.548],[.1154,.5372],[.1154,.5265],[.1154,.5164],[.1154,.5057],[.1154,.495],[.1154,.4842],[.1154,.4742],[.1154,.4634],[.1154,.4527],[.1154,.4427],[.1154,.4319],[.1154,.4212],[.1154,.4111],[.1154,.4004],[.1154,.3897],[.1154,.3796],[.1154,.3689],[.115,.3581],[.115,.3474],[.115,.3374],[.115,.3266],[.115,.3159],[.115,.3058],[.115,.2951],[.115,.2844],[.115,.2743],[.115,.2636],[.115,.2529],[.115,.2421],[.115,.2321],[.115,.2213],[.115,.2106],[.115,.2005],[.115,.1898],[.115,.1791],[.115,.169],[.115,.1583],[.115,.1476],[.115,.1375],[.115,.1268],[.115,.116],[.115,.1053],[.1147,.0952],[.1147,.0845],[.1147,.0738],[.1147,.0637],[.1147,.053],[.1147,.0423],[.1144,.0322],[.1107,.0215],[.0979,.0107],[.0195,0]],box:[.5012987012987012,.013063357282821686,.9869366427171783,3.8727272727272726],rmax:.11569416498993963,ar:4.321739130434783},"lifting-serum":{pts:[[.0155,1],[.0782,.9899],[.0868,.979],[.0868,.9689],[.0868,.958],[.0868,.9479],[.1101,.9369],[.1239,.9269],[.1239,.9159],[.1239,.9059],[.1239,.8949],[.1239,.8848],[.1239,.8739],[.1239,.8638],[.1239,.8528],[.1234,.8428],[.1234,.8318],[.1234,.8218],[.1234,.8108],[.1234,.8007],[.1234,.7898],[.1234,.7797],[.1234,.7687],[.1234,.7587],[.1234,.7477],[.1234,.7377],[.1239,.7267],[.1239,.7166],[.1239,.7057],[.1239,.6956],[.1239,.6846],[.1239,.6746],[.1239,.6636],[.1239,.6527],[.1243,.6426],[.1243,.6316],[.1243,.6216],[.1252,.6106],[.1892,.6005],[.2134,.5896],[.2153,.5795],[.2153,.5686],[.2153,.5585],[.2153,.5475],[.2153,.5375],[.2153,.5265],[.2153,.5165],[.2153,.5055],[.2153,.4954],[.2153,.4845],[.2153,.4744],[.2153,.4634],[.2153,.4534],[.2148,.4424],[.2148,.4324],[.2148,.4214],[.2148,.4113],[.2148,.4004],[.2148,.3903],[.2148,.3793],[.2148,.3693],[.2148,.3583],[.2148,.3483],[.2148,.3373],[.2153,.3263],[.2153,.3163],[.2153,.3053],[.2153,.2952],[.2153,.2843],[.2153,.2742],[.2153,.2633],[.2148,.2532],[.2148,.2422],[.2148,.2322],[.2148,.2212],[.2148,.2112],[.2148,.2002],[.2148,.1901],[.2148,.1792],[.2148,.1691],[.2144,.1581],[.2144,.1481],[.2144,.1371],[.2144,.1271],[.2148,.1161],[.2148,.106],[.2148,.0951],[.2148,.085],[.2144,.074],[.2139,.064],[.2102,.053],[.2025,.043],[.1874,.032],[.1654,.0219],[.1239,.011],[.0302,0]],box:[.5,.02434782608695652,.9756521739130435,2.0759013282732446],rmax:.2152650822669104,ar:2.3227176220806793},"longevity-serum":{pts:[[.0099,1],[.0788,.9901],[.086,.9793],[.086,.9685],[.086,.9586],[.0856,.9477],[.1113,.9369],[.1221,.927],[.1221,.9162],[.1221,.9054],[.1221,.8955],[.1221,.8847],[.1221,.8739],[.1221,.864],[.1221,.8532],[.1221,.8423],[.1221,.8324],[.1221,.8216],[.1221,.8108],[.1216,.8],[.1216,.7901],[.1216,.7793],[.1216,.7685],[.1216,.7586],[.1216,.7477],[.1216,.7369],[.1216,.727],[.1216,.7162],[.1221,.7054],[.1221,.6955],[.1221,.6847],[.1221,.6739],[.1221,.664],[.1221,.6532],[.1221,.6423],[.1221,.6324],[.1225,.6216],[.123,.6108],[.1959,.6],[.2113,.5901],[.2131,.5793],[.2131,.5685],[.2131,.5586],[.2131,.5477],[.2131,.5369],[.2131,.527],[.2131,.5162],[.2131,.5054],[.2131,.4955],[.2126,.4847],[.2126,.4739],[.2126,.464],[.2126,.4532],[.2126,.4423],[.2126,.4324],[.2126,.4216],[.2126,.4108],[.2126,.4],[.2126,.3901],[.2126,.3793],[.2122,.3685],[.2122,.3586],[.2122,.3477],[.2122,.3369],[.2122,.327],[.2122,.3162],[.2122,.3054],[.2122,.2955],[.2122,.2847],[.2122,.2739],[.2122,.264],[.2122,.2532],[.2122,.2423],[.2122,.2324],[.2122,.2216],[.2122,.2108],[.2122,.2],[.2122,.1901],[.2122,.1793],[.2122,.1685],[.2122,.1586],[.2122,.1477],[.2122,.1369],[.2122,.127],[.2122,.1162],[.2122,.1054],[.2122,.0955],[.2122,.0847],[.2122,.0739],[.2113,.064],[.2077,.0532],[.2005,.0423],[.1887,.0324],[.1662,.0216],[.1248,.0108],[.0189,0]],box:[.5,.024013722126929673,.9759862778730704,2.0982986767485823],rmax:.21306306306306305,ar:2.346723044397463},"eye-creme":{pts:[[.0963,1],[.3409,.9913],[.4697,.9805],[.5303,.9697],[.5563,.9589],[.566,.9481],[.5714,.9372],[.5714,.9264],[.5714,.9177],[.5714,.9069],[.5714,.8961],[.5714,.8853],[.5714,.8745],[.5714,.8636],[.5714,.8528],[.5714,.8442],[.5714,.8333],[.5714,.8225],[.5714,.8117],[.5714,.8009],[.5714,.79],[.5714,.7792],[.5714,.7706],[.5714,.7597],[.5714,.7489],[.5714,.7381],[.5714,.7273],[.5714,.7165],[.5714,.7056],[.5714,.6948],[.5714,.6861],[.5714,.6753],[.5714,.6645],[.5714,.6537],[.5714,.6429],[.5714,.632],[.5703,.6212],[.566,.6126],[.5682,.6017],[.5725,.5909],[.5747,.5801],[.5747,.5693],[.5747,.5584],[.5747,.5476],[.5736,.539],[.5736,.5281],[.5747,.5173],[.5736,.5065],[.5736,.4957],[.5736,.4848],[.5736,.474],[.5736,.4632],[.5736,.4545],[.5736,.4437],[.5736,.4329],[.5736,.4221],[.5736,.4113],[.5736,.4004],[.5736,.3896],[.5736,.381],[.5725,.3701],[.5725,.3593],[.5725,.3485],[.5725,.3377],[.5725,.3268],[.5725,.316],[.5725,.3074],[.5714,.2965],[.5714,.2857],[.5714,.2749],[.5714,.2641],[.5714,.2532],[.5703,.2424],[.5714,.2316],[.5703,.2229],[.5693,.2121],[.5693,.2013],[.5693,.1905],[.5693,.1797],[.5693,.1688],[.5693,.158],[.5693,.1494],[.5693,.1385],[.5693,.1277],[.5682,.1169],[.5649,.1061],[.5606,.0952],[.5541,.0844],[.5465,.0758],[.5325,.0649],[.5108,.0541],[.4816,.0433],[.4372,.0325],[.3647,.0216],[.2695,.0108],[.0639,0]],box:[.5008431703204047,.05916030534351145,.9408396946564885,.7790893760539629],rmax:.5746753246753247,ar:.8700564971751412},"triphase-essence":{pts:[[.0195,1],[.1,.9899],[.1104,.9792],[.1104,.9685],[.1104,.9584],[.1104,.9477],[.1104,.9369],[.1104,.9268],[.1107,.9161],[.1107,.9054],[.1107,.8953],[.1107,.8846],[.1111,.8738],[.1111,.8638],[.1114,.853],[.1114,.8423],[.1114,.8322],[.1114,.8215],[.1117,.8107],[.1117,.8],[.1117,.7899],[.1117,.7792],[.1131,.7685],[.1168,.7584],[.1171,.7477],[.1171,.7369],[.1171,.7268],[.1171,.7161],[.1168,.7054],[.1168,.6953],[.1168,.6846],[.1168,.6738],[.1168,.6638],[.1168,.653],[.1164,.6423],[.1164,.6322],[.1164,.6215],[.1164,.6107],[.1164,.6],[.1164,.5899],[.1161,.5792],[.1161,.5685],[.1161,.5584],[.1161,.5477],[.1161,.5369],[.1161,.5268],[.1161,.5161],[.1158,.5054],[.1158,.4953],[.1158,.4846],[.1158,.4738],[.1158,.4638],[.1158,.453],[.1158,.4423],[.1154,.4322],[.1154,.4215],[.1154,.4107],[.1154,.4],[.1154,.3899],[.1154,.3792],[.1154,.3685],[.1154,.3584],[.1154,.3477],[.1154,.3369],[.1154,.3268],[.1154,.3161],[.1154,.3054],[.1154,.2953],[.1154,.2846],[.1154,.2738],[.1154,.2638],[.1154,.253],[.1154,.2423],[.1154,.2322],[.1151,.2215],[.1151,.2107],[.1151,.2],[.1151,.1899],[.1151,.1792],[.1151,.1685],[.1151,.1584],[.1148,.1477],[.1148,.1369],[.1148,.1268],[.1148,.1161],[.1148,.1054],[.1148,.0953],[.1148,.0846],[.1148,.0738],[.1148,.0638],[.1148,.053],[.1144,.0423],[.1141,.0322],[.1081,.0215],[.0869,.0107],[.0245,0]],box:[.5012853470437018,.013071895424836602,.9869281045751634,3.8303341902313623],rmax:.11711409395973155,ar:4.269340974212034},"serene-flora":{pts:[[.1998,1],[.4925,.991],[.5354,.9804],[.543,.9698],[.546,.9593],[.5475,.9487],[.5475,.9382],[.5475,.9276],[.5475,.917],[.5475,.9065],[.5483,.8959],[.5483,.8854],[.5483,.8748],[.5483,.8643],[.5483,.8537],[.549,.8431],[.549,.8326],[.549,.822],[.549,.8115],[.549,.8009],[.5498,.7903],[.5505,.7798],[.5505,.7692],[.5505,.7587],[.5513,.7481],[.5513,.7376],[.5513,.727],[.5513,.7164],[.552,.7059],[.552,.6953],[.552,.6848],[.552,.6742],[.5528,.6637],[.5558,.6531],[.5611,.6425],[.5626,.632],[.5626,.6214],[.5626,.6109],[.5626,.6003],[.5626,.5897],[.5626,.5792],[.5618,.5686],[.5618,.5581],[.5618,.5475],[.5611,.537],[.5611,.5264],[.5611,.5158],[.5611,.5053],[.5611,.4962],[.5611,.4857],[.5603,.4751],[.5603,.4646],[.5603,.454],[.5596,.4434],[.5596,.4329],[.5596,.4223],[.5588,.4118],[.5588,.4012],[.5588,.3906],[.5588,.3801],[.5588,.3695],[.5588,.359],[.5588,.3484],[.5588,.3379],[.5588,.3273],[.5581,.3167],[.5581,.3062],[.5581,.2956],[.5588,.2851],[.5588,.2745],[.5588,.264],[.5588,.2534],[.5581,.2428],[.5581,.2323],[.5581,.2217],[.5581,.2112],[.5581,.2006],[.5581,.19],[.5573,.1795],[.5573,.1689],[.5566,.1584],[.5566,.1478],[.5558,.1373],[.5535,.1267],[.5483,.1161],[.5407,.1056],[.5324,.095],[.5204,.0845],[.503,.0739],[.4804,.0633],[.4532,.0528],[.4178,.0422],[.3748,.0317],[.3167,.0211],[.2308,.0106],[.083,0]],box:[.5,.05858854860186418,.9414114513981359,.7949640287769785],rmax:.5625942684766214,ar:.8887399463806971},"twilight-whispers":{pts:[[.0121,1],[.1005,.9899],[.1109,.9791],[.1109,.969],[.1109,.9582],[.1109,.9474],[.1113,.9373],[.1116,.9265],[.1116,.9164],[.1116,.9056],[.1116,.8948],[.1116,.8847],[.1116,.8739],[.1119,.8638],[.1123,.853],[.1123,.8422],[.1123,.8321],[.1123,.8213],[.1123,.8112],[.1123,.8004],[.1123,.7896],[.1123,.7795],[.1126,.7687],[.116,.7579],[.117,.7478],[.117,.737],[.117,.7269],[.117,.7161],[.117,.7053],[.117,.6952],[.117,.6844],[.117,.6743],[.1167,.6635],[.1167,.6527],[.1167,.6426],[.1167,.6318],[.1167,.6217],[.1167,.6109],[.1167,.6001],[.1167,.59],[.1167,.5792],[.1167,.5684],[.1167,.5583],[.1167,.5475],[.1167,.5374],[.1167,.5266],[.1167,.5158],[.1167,.5057],[.1167,.4949],[.1167,.4848],[.1163,.474],[.1163,.4633],[.1163,.4531],[.1163,.4423],[.1163,.4322],[.116,.4214],[.116,.4107],[.116,.4005],[.116,.3898],[.116,.379],[.116,.3688],[.116,.3581],[.116,.3479],[.116,.3372],[.116,.3264],[.116,.3163],[.116,.3055],[.116,.2953],[.116,.2846],[.116,.2738],[.116,.2637],[.116,.2529],[.1156,.2428],[.1156,.232],[.1156,.2212],[.1156,.2111],[.1156,.2003],[.1156,.1895],[.1156,.1794],[.1156,.1686],[.1156,.1585],[.1156,.1477],[.1156,.1369],[.1156,.1268],[.1156,.116],[.1156,.1059],[.1156,.0951],[.1153,.0843],[.1153,.0742],[.1153,.0634],[.1153,.0533],[.1153,.0425],[.1146,.0317],[.1113,.0216],[.0971,.0108],[.0108,0]],box:[.5012919896640827,.013131976362442548,.9868680236375574,3.8320413436692506],rmax:.1169925826028321,ar:4.273775216138328},"floral-harmony":{pts:[[.0129,1],[.0984,.9899],[.111,.979],[.1113,.9689],[.1113,.9581],[.1113,.9479],[.1113,.9371],[.1116,.9269],[.1116,.9161],[.1116,.9053],[.112,.8951],[.112,.8843],[.112,.8742],[.1123,.8633],[.1123,.8532],[.1123,.8424],[.1123,.8322],[.1123,.8214],[.1123,.8106],[.1123,.8004],[.1123,.7896],[.1123,.7794],[.1127,.7686],[.116,.7585],[.1174,.7476],[.1174,.7375],[.1174,.7267],[.1174,.7158],[.1174,.7057],[.1174,.6949],[.1174,.6847],[.1171,.6739],[.1167,.6637],[.1167,.6529],[.1167,.6428],[.1167,.6319],[.1167,.6211],[.1167,.611],[.1167,.6001],[.1167,.59],[.1171,.5792],[.1167,.569],[.1167,.5582],[.1171,.548],[.1171,.5372],[.1167,.5264],[.1167,.5162],[.1164,.5054],[.1164,.4953],[.1164,.4844],[.1167,.4743],[.1167,.4635],[.1167,.4526],[.1167,.4425],[.1167,.4317],[.1164,.4215],[.1164,.4107],[.1164,.4005],[.1164,.3897],[.1164,.3796],[.1164,.3687],[.1164,.3579],[.116,.3478],[.116,.3369],[.116,.3268],[.1164,.316],[.1164,.3058],[.1164,.295],[.1164,.2848],[.1164,.274],[.116,.2632],[.1164,.253],[.1164,.2422],[.1164,.2321],[.1164,.2212],[.1164,.2111],[.1164,.2003],[.116,.1901],[.116,.1793],[.116,.1685],[.116,.1583],[.116,.1475],[.116,.1373],[.116,.1265],[.116,.1164],[.116,.1055],[.116,.0954],[.116,.0846],[.116,.0737],[.1157,.0636],[.1157,.0528],[.1157,.0426],[.115,.0318],[.112,.0217],[.0998,.0108],[.021,0]],box:[.5012919896640827,.013175230566534914,.9868247694334651,3.8191214470284236],rmax:.11738836265223275,ar:4.259365994236311},"gel-mask":{pts:[[.0846,1],[.4133,.9902],[.521,.979],[.5427,.9692],[.5524,.958],[.5559,.9483],[.558,.9371],[.558,.9273],[.5587,.9161],[.5587,.9063],[.5587,.8951],[.5587,.8853],[.5587,.8741],[.5587,.8643],[.5587,.8531],[.5594,.8434],[.5594,.8322],[.5594,.8224],[.5594,.8112],[.5594,.8],[.5594,.7902],[.5594,.779],[.5594,.7692],[.5594,.758],[.5594,.7483],[.5594,.7371],[.5601,.7273],[.5601,.7161],[.5601,.7063],[.5601,.6951],[.5587,.6853],[.5587,.6741],[.5629,.6643],[.5671,.6531],[.5685,.6434],[.5692,.6322],[.5699,.6224],[.5699,.6112],[.5699,.6],[.5699,.5902],[.5699,.579],[.5699,.5692],[.5699,.558],[.5699,.5483],[.5699,.5371],[.5699,.5273],[.5699,.5161],[.5699,.5063],[.5692,.4951],[.5692,.4853],[.5685,.4741],[.5685,.4643],[.5685,.4531],[.5685,.4434],[.5685,.4322],[.5685,.4224],[.5678,.4112],[.5678,.4],[.5678,.3902],[.5678,.379],[.5678,.3692],[.5671,.358],[.5671,.3483],[.5671,.3371],[.5671,.3273],[.5664,.3161],[.5664,.3063],[.5664,.2951],[.5657,.2853],[.5657,.2741],[.5657,.2643],[.5657,.2531],[.565,.2434],[.565,.2322],[.565,.2224],[.565,.2112],[.565,.2],[.565,.1902],[.565,.179],[.5636,.1692],[.5643,.158],[.5643,.1483],[.5643,.1371],[.5636,.1273],[.5629,.1161],[.5622,.1063],[.5601,.0951],[.5545,.0853],[.5503,.0741],[.5427,.0643],[.521,.0531],[.4944,.0434],[.4469,.0322],[.3902,.0224],[.2881,.0112],[.0483,0]],box:[.5005488474204172,.059186189889025895,.9408138101109741,.7848518111964874],rmax:.5699300699300699,ar:.8773006134969326},mud:{pts:[[.0031,1],[.0173,.9901],[.0371,.979],[.0606,.9691],[.0828,.958],[.1527,.9481],[.2614,.937],[.2899,.9271],[.3109,.9159],[.3195,.9061],[.3288,.8949],[.3399,.885],[.3931,.8739],[.4561,.864],[.4697,.8529],[.4703,.843],[.4697,.8319],[.4697,.822],[.471,.8109],[.4765,.801],[.4771,.7899],[.4759,.78],[.4833,.7689],[.4889,.759],[.4833,.7478],[.4765,.7379],[.4716,.7268],[.471,.7169],[.471,.7058],[.4691,.6959],[.4716,.6848],[.5198,.6749],[.5494,.6638],[.5637,.6527],[.5667,.6428],[.5674,.6316],[.5674,.6218],[.5674,.6106],[.5674,.6007],[.5674,.5896],[.5674,.5797],[.5674,.5686],[.5674,.5587],[.5674,.5476],[.5674,.5377],[.5667,.5266],[.5667,.5167],[.5667,.5056],[.5667,.4957],[.5667,.4845],[.5667,.4747],[.5661,.4635],[.5661,.4536],[.5655,.4425],[.5655,.4326],[.5655,.4215],[.5655,.4116],[.5655,.4005],[.5655,.3906],[.5655,.3795],[.5655,.3696],[.5655,.3585],[.5655,.3486],[.5655,.3375],[.5649,.3263],[.5649,.3164],[.5649,.3053],[.5649,.2954],[.5643,.2843],[.5643,.2744],[.5643,.2633],[.5637,.2534],[.5637,.2423],[.5637,.2324],[.5637,.2213],[.5637,.2114],[.5637,.2002],[.5637,.1904],[.5637,.1792],[.5637,.1693],[.5637,.1582],[.5637,.1483],[.5637,.1372],[.5637,.1273],[.563,.1162],[.5612,.1063],[.5569,.0952],[.5501,.0853],[.5414,.0742],[.5272,.0643],[.5025,.0532],[.4623,.0433],[.4141,.0321],[.3443,.0222],[.2441,.0111],[.0426,0]],box:[.5004863813229572,.05984766050054407,.940152339499456,.7869649805447471],rmax:.5673671199011124,ar:.8812636165577342},"body-essence":{pts:[[.0342,1],[.1104,.9895],[.1175,.979],[.1175,.9685],[.1175,.9581],[.1175,.9476],[.1175,.9371],[.1181,.9266],[.1181,.9161],[.1181,.9056],[.1181,.8951],[.1184,.8846],[.1184,.8742],[.1184,.8637],[.1184,.8532],[.1184,.8427],[.1184,.8316],[.1188,.8211],[.1191,.8106],[.1191,.8001],[.1191,.7896],[.1191,.7791],[.1191,.7687],[.1203,.7582],[.1234,.7477],[.1234,.7372],[.1234,.7267],[.1234,.7162],[.1234,.7057],[.1231,.6952],[.1231,.6848],[.1231,.6743],[.1231,.6632],[.1231,.6527],[.1231,.6422],[.1231,.6317],[.1231,.6212],[.1231,.6107],[.1231,.6002],[.1231,.5898],[.1231,.5793],[.1231,.5688],[.1231,.5583],[.1231,.5478],[.1231,.5373],[.1231,.5268],[.1231,.5163],[.1231,.5059],[.1231,.4948],[.1231,.4843],[.1231,.4738],[.1231,.4633],[.1231,.4528],[.1228,.4423],[.1228,.4318],[.1228,.4213],[.1228,.4109],[.1228,.4004],[.1228,.3899],[.1228,.3794],[.1228,.3689],[.1228,.3584],[.1228,.3479],[.1228,.3374],[.1231,.3263],[.1231,.3159],[.1231,.3054],[.1231,.2949],[.1228,.2844],[.1228,.2739],[.1228,.2634],[.1228,.2529],[.1228,.2424],[.1228,.232],[.1228,.2215],[.1228,.211],[.1228,.2005],[.1225,.19],[.1225,.1795],[.1225,.169],[.1225,.1579],[.1225,.1474],[.1225,.137],[.1225,.1265],[.1225,.116],[.1225,.1055],[.1225,.095],[.1221,.0845],[.1221,.074],[.1221,.0635],[.1218,.0531],[.1218,.0426],[.1206,.0321],[.1144,.0216],[.099,.0111],[.0188,0]],box:[.5011160714285714,.014379868184541641,.9856201318154584,3.6183035714285716],rmax:.12338062924120913,ar:4.0525}};var Rv={s0:{aspect:1.7916666666666667},s1:{aspect:1.7916666666666667},s2:{aspect:1.768421052631579},s3:{aspect:1.7916666666666667},s4:{aspect:1.7691373025516404},s5:{aspect:1.7691373025516404},s6:{aspect:1.7916666666666667}};Ut.registerPlugin(ft);var dt=(s,e=document)=>e.querySelector(s),oo=(s,e=0,t=1)=>Math.min(t,Math.max(e,s)),ht=(s,e,t)=>oo((s-e)/(t-e)),Yt=(s,e,t)=>s+(e-s)*t,Ii=s=>s*s*(3-2*s),jd=s=>s*s,Cv=s=>s*s*s,Bm=s=>1-Math.pow(1-s,3),Pv=s=>s<.5?4*s*s*s:1-Math.pow(-2*s+2,3)/2,EA=(s,e,t,n)=>s<=e||s>=n?0:s<t?Ii((s-e)/(t-e)):Ii((n-s)/(n-t)),nu=(s,e,t,n,i)=>Ii(ht(s,e,t))*(1-Ii(ht(s,n,i))),Nm=matchMedia("(prefers-reduced-motion: reduce)").matches,su=matchMedia("(pointer: coarse)").matches,Li=[{id:"s0",c:[.52,.4],sh:.5},{id:"s1",c:[.5,.79],sh:.5},{id:"s2",c:[.5,.45],sh:.5},{id:"s3",c:[.5,.6],sh:.5},{id:"s4",c:[.6,.5],sh:.6},{id:"s5",c:[.33,.65],sh:.66},{id:"s6",c:[.53,.575],sh:.52}];Li.forEach(s=>s.asp=Rv[s.id].aspect);var sf=Li.map(()=>({z:1.1,px:0,py:0,dolly:0,blur:0})),AA=Li.map(()=>({z:1,px:0,py:0,sc:[1,1],shift:0})),Ue={q:0,cloud:1,cloudT:0,roll:0,shake:1,par:0,light:0,water:0,motes:0,flySpeed:1.6,vig:.1,gold:0,wipe:0,transK:.6,drop:0,copy:0,snow:1,veil:{r:1,g:1,b:1,a:0},reveal:1,mist:1,intro:0,push:0},jn=null,km=Cm.map(()=>({in:0,hov:0})),RA=(()=>{try{let s=document.createElement("canvas");return!!(s.getContext("webgl2")||s.getContext("webgl"))}catch{return!1}})();if(!RA)throw document.body.classList.add("nogl","go","dark-ui","flown"),document.documentElement.classList.remove("lock"),dt("#loader").remove(),dt("#brand").classList.add("docked"),dt("#brand svg g").removeAttribute("filter"),new Error("WebGL unavailable");var Uv=dt("#gl"),Vi=new Lo({canvas:Uv,antialias:!0,alpha:!0,premultipliedAlpha:!0,powerPreference:"high-performance"});Vi.setClearColor(0,0);Vi.autoClear=!1;var xs=1,gs=1,vs=1,ea=1,rf=new si,xl=new cn(30,1,.1,30);xl.position.z=1/Math.tan(15*Math.PI/180);var Bv=new si,Qd=new rs(-1,1,1,-1,0,1),kv=0,zv=new Da;zv.onProgress=(s,e,t)=>{kv=e/t};var CA=new Es(zv),tf=(s,e=!0)=>{let t=CA.load(s);return t.wrapS=t.wrapT=Di,t.minFilter=e?Fi:rn,t.generateMipmaps=e,t.anisotropy=4,t},Hv=new Or(new Uint8Array([20,18,30,255]),1,1);Hv.needsUpdate=!0;Li.forEach((s,e)=>{e<3?s.t=s.d=Hv:(s.t=tf(`img/${s.id}.jpg`),s.d=tf(`img/${s.id}-d.jpg`,!1))});var PA=tf("img/s3-m.jpg",!1),yn={tA:{value:Li[0].t},dA:{value:Li[0].d},tB:{value:Li[1].t},dB:{value:Li[1].d},tMask:{value:PA},uRes:{value:new Ge(1,1)},uAspA:{value:1.78},uAspB:{value:1.78},uCamA:{value:new vt(1,0,0,0)},uCamB:{value:new vt(1,0,0,0)},uFxA:{value:new vt(.5,.5,0,0)},uFxB:{value:new vt(.5,.5,0,0)},uMix:{value:0},uTransK:{value:0},uRoll:{value:0},uTime:{value:0},uMouse:{value:new Ge},uPar:{value:0},uVeil:{value:new vt(1,1,1,0)},uCloud:{value:1},uCloudT:{value:0},uLight:{value:new U(.5,.5,0)},uWater:{value:0},uRip:{value:[0,1,2,3,4].map(()=>new U(0,0,-1))},uDrop:{value:new vt(.53,.425,0,0)},uGold:{value:0},uWipe:{value:0},uVig:{value:.1},uExpo:{value:1}},Gv=new ut(new on(2,2),new sn({vertexShader:fv,fragmentShader:pv,uniforms:yn,depthTest:!1,depthWrite:!1,blending:hr}));Gv.frustumCulled=!1;Bv.add(Gv);var Vm=(s,e)=>{let t=new si,n=new ut(new on(2,2),new sn({vertexShader:vv,fragmentShader:s,uniforms:e,transparent:!0,depthTest:!1,depthWrite:!1,blending:nc,blendEquation:dr,blendSrc:Ba,blendDst:ic}));return n.frustumCulled=!1,t.add(n),t},nf={uP:{value:0},uTime:{value:0},uAsp:{value:1.78}},tu={uVeil:{value:new vt},uVig:{value:.1},uTime:{value:0},uAsp:{value:1.78}},IA=Vm(yv,nf),LA=Vm(Sv,tu),ru=Cm.map((s,e)=>{let t=Av[s.key],n=[new Ge(4e-4,-.5)];for(let u=t.pts.length-1;u>=0;u--)n.push(new Ge(Math.max(t.pts[u][0]*.985,4e-4),t.pts[u][1]-.5));n.push(new Ge(4e-4,.5));let i=new La(n,80),r=new sn({vertexShader:mv,fragmentShader:gv,transparent:!0,uniforms:{map:{value:tf(`img/b-${s.key}.jpg`)},uBox:{value:new vt(...t.box)},uOp:{value:0},uGlow:{value:0},uRim:{value:new Ee(1,.7,.3)},uTint:{value:new Ee(1,.97,.92)},uL:{value:new Ge(-.4,.5)}}}),o=new ut(i,r);o.renderOrder=5+e,o.userData.i=e;let a=new ii;a.add(o),a.visible=!1,rf.add(a);let l=r.clone();l.uniforms.map.value=r.uniforms.map.value,l.uniforms.uRefl={value:1},r.uniforms.uRefl={value:0};let c=new ut(i,l);return c.renderOrder=3,c.scale.y=-1,a.add(c),{g:a,mesh:o,mat:r,rmat:l,refl:c,h:s,prod:Pi.find(u=>u.id===s.id),rmax:t.rmax}}),Wm=s=>{let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=t.createRadialGradient(64,64,0,64,64,64);return s.forEach(([i,r])=>n.addColorStop(i,r)),t.fillStyle=n,t.fillRect(0,0,128,128),new ws(e)},Vv=Wm([[0,"rgba(255,226,150,1)"],[.3,"rgba(255,184,86,.5)"],[1,"rgba(200,120,30,0)"]]),DA=Wm([[0,"rgba(8,4,14,.62)"],[.55,"rgba(8,4,14,.3)"],[1,"rgba(8,4,14,0)"]]),of=(s,e,t)=>{let n=new kl(new Ra({map:s,blending:e,depthTest:!1,depthWrite:!1,transparent:!0,opacity:0}));return n.renderOrder=t,rf.add(n),n},Om=of(DA,zr,1),NA=Wm([[0,"rgba(255,236,176,.9)"],[.2,"rgba(255,200,104,.5)"],[.55,"rgba(240,160,60,.16)"],[1,"rgba(200,120,30,0)"]]),OA=ru.map(()=>of(NA,Rs,4)),FA=ru.map(()=>of(Vv,Rs,2)),Iv=of(Vv,Rs,20),Xm=su?150:280,ef=new Float32Array(Xm*3),Wv=new Float32Array(Xm*4);for(let s=0;s<Xm;s++)ef[s*3]=(Math.random()*2-1)*2.6,ef[s*3+1]=(Math.random()*2-1)*1.25,ef[s*3+2]=Math.random()*6-4.2,Wv.set([Math.random(),Math.random(),Math.random(),Math.random()],s*4);var qm=new gn;qm.setAttribute("position",new tn(ef,3));qm.setAttribute("aSeed",new tn(Wv,4));var ro={uTime:{value:0},uFly:{value:0},uSize:{value:10},uOp:{value:0},uMouseW:{value:new Ge(9,9)},uColA:{value:new Ee(1,1,1)},uColB:{value:new Ee(1,1,1)}},Ym=new bo(qm,new sn({vertexShader:_v,fragmentShader:xv,uniforms:ro,transparent:!0,depthTest:!1,depthWrite:!1,blending:nc,blendSrc:Ba,blendDst:Ba}));Ym.frustumCulled=!1;Ym.renderOrder=30;rf.add(Ym);function Xv(){xs=innerWidth,gs=innerHeight,vs=xs/gs,ea=Math.min(devicePixelRatio||1,su?1.25:1.5),Vi.setPixelRatio(ea),Vi.setSize(xs,gs,!1),yn.uRes.value.set(xs*ea,gs*ea),xl.aspect=vs,xl.updateProjectionMatrix(),ro.uSize.value=9*ea*(gs/900),nf.uAsp.value=tu.uAsp.value=vs,jn&&jn.setSize(xs,gs,ea)}addEventListener("resize",Xv);Xv();var Ye={x:0,y:0,sx:0,sy:0,active:!1,moved:0,lastRip:0,lx:0,ly:0};addEventListener("pointermove",s=>{Ye.x=s.clientX/xs*2-1,Ye.y=-(s.clientY/gs*2-1),Ye.active=s.pointerType!=="touch",Ye.moved=performance.now(),Ye.cx=s.clientX,Ye.cy=s.clientY});addEventListener("pointerdown",s=>{Ye.x=s.clientX/xs*2-1,Ye.y=-(s.clientY/gs*2-1),kA()});function qv(s,e){let t=Li[s],n=sf[s],i=AA[s],r=vs>t.asp?[1,t.asp/vs]:[vs/t.asp,1],o=oo(t.sh-.5,-(1-r[0])/2,(1-r[0])/2),a=Math.max(n.z,1),l=t.c[0],c=1-t.c[1],u=Ue.shake*.0022,f=n.px+u*(Math.sin(e*7.1+s)+.6*Math.sin(e*13.7)),h=n.py+u*(Math.sin(e*8.3+2+s)+.6*Math.sin(e*11.9)),d=.016+Math.abs(Ue.roll)*.5,p=.5*r[0]/a,_=.5*r[1]/a,m=l+(.5+o-l)/a,g=c+(.5-c)/a;return f=p+d>=.5?.5-m:oo(f,p+d-m,1-p-d-m),h=_+d>=.5?.5-g:oo(h,_+d-g,1-_-d-g),i.z=a,i.px=f,i.py=h,i.sc=r,i.shift=o,i.unit=2*a/r[1],i}function Lv(s,e,t){let n=Li[e],i=sf[e],r=qv(e,t);yn["t"+s].value=n.t,yn["d"+s].value=n.d,yn["uAsp"+s].value=n.asp,yn["uCam"+s].value.set(r.z,r.px,r.py,i.dolly),yn["uFx"+s].value.set(n.c[0],1-n.c[1],i.blur,r.shift)}var _s=0,Ks=!1,UA=.7;function BA(s){let[,,,e,t,,n]=sf;Ue.copy=1-ht(s,0,.04),Ue.q=3+Ii(ht(s,.15,.255))+2*Ii(ht(s,.688,.708)),Ue.transK=Ue.q<4?.8:.6,e.z=Yt(1.12,1.62,jd(ht(s,0,.27))),e.blur=Yt(0,.2,jd(ht(s,.08,.27))),e.dolly=Yt(0,.25,ht(s,0,.27)),e.px=e.py=0;{let r=Ii(ht(s,.4,.64));Li[4].c[0]=Yt(.6,.33,r),Li[4].c[1]=Yt(.5,.65,r),t.z=Yt(1.05,1.15,ht(s,.13,.62))*Yt(1,3.1,Cv(ht(s,.62,.725))),t.blur=Yt(.2,0,Bm(ht(s,.15,.3)))+Yt(0,.26,jd(ht(s,.63,.725))),t.dolly=Yt(0,.2,ht(s,.62,.725));let o=Li[4],a=Math.min(1,vs/o.asp),l=oo(o.sh-.5,-(1-a)/2,(1-a)/2);t.px=a<.72?(.705-(o.c[0]+(.5+l-o.c[0])/t.z))*Ii(ht(s,.36,.5))*(1-Ii(ht(s,.62,.7))):0}n.z=Yt(1.05,1.17,ht(s,.665,.87))*Yt(1,6.5,Cv(ht(s,.865,.945))),n.blur=Yt(.22,0,Bm(ht(s,.665,.77)))+Yt(0,.34,jd(ht(s,.87,.945)));let i=EA(s,.652,.698,.745)*1;Object.assign(Ue.veil,{r:.99,g:.8,b:.52,a:i}),Ue.drop=nu(s,.735,.765,.875,.9),Ue.gold=Ii(ht(s,.872,.932)),Ue.wipe=ht(s,.938,1),Ue.par=1-ht(s,.86,.9),Ue.light=1-ht(s,.02,.12),Ue.water=1-ht(s,.2,.24),Ue.motes=Yt(.35,.5,ht(s,.1,.25))*(1-ht(s,.86,.9)),Ue.push=Ii(ht(s,0,.23)),Ue.vig=Yt(.28,.4,ht(s,.1,.3)),Ue.cloud=0,Ue.roll=0,Ue.shake=0,Ue.flySpeed=0,Ue.snow=0}var Dv=new kr,iu=-1,_l=dt("#tip");function Yv(){Dv.setFromCamera(new Ge(Ye.x,Ye.y),xl);let s=Dv.intersectObjects(ru.map(e=>e.mesh),!1)[0];return s?s.object.userData.i:-1}function zm(s){if(s!==iu)if(iu=s,document.body.style.cursor=s>=0?"pointer":"",s>=0){let e=ru[s].prod;_l.className=s<2?"L":"R",_l.innerHTML=`<em>No. ${String(s+1).padStart(2,"0")}</em><b>${e.name}</b><span>${e.type}</span><i>${e.size} \xB7 $${e.price} AUD</i>`,requestAnimationFrame(()=>_l.classList.add("on"))}else _l.classList.remove("on")}function kA(){Ks&&_s<.03&&zm(Yv())}var Nv=new Eo,Ov=0,Fm=0,Um=0,Hm=!0,Qo={copy:dt("#hero-copy"),cap1:dt("#cap1"),cap2:dt("#cap2"),cue:dt("#cue")};function zA(s,e){let t=jn?jn.anchors():null,n=2,i=vs<.9?.15:0,r=0,o=0,a=9,l=-9;ru.forEach((f,h)=>{let d=km[h],p=f.h,_=h===1,m=d.hov=Yt(d.hov,iu===h?1:0,.12),g=t?t[h]:{x:(h-1.5)*.4,y:-.2,h:.5},v=g.h,S=g.y+i,y=g.wy===void 0?g.y:g.wy,w=g.x,M=S+v*.5+.012*n+Math.sin(s*.8+h*1.7)*.011*n+m*.035*n-(1-d.in)*.14*n;w+=Ye.sx*.006*n*(h%2?1.25:1),r+=w/4,o+=S/4,a=Math.min(a,w),l=Math.max(l,w);let x=v*(.92+.08*d.in)*(1+m*.17),b=d.in,R=-Ye.sy*.1,A=Math.sin(s*.5+h*1.3)*.2+Ye.sx*.45+m*(Ye.sx-w/vs)*.5,D=Math.sin(s*.4+h*2.1)*.025,L=FA[h],O=.3*d.in,P=w;if(e>0)if(_){let z=Pv(ht(e,0,.21)),H=Math.PI*2,j=1-ht(e,0,.05);R=R*j,A=A*j+H*.75*z,D=D*j;let G=Pv(ht(e,0,.12));w=Yt(w,-.02*vs,G),M=Yt(M,.02,G),x=Yt(x,.96,G)*(1+.95*z),b=1-Ii(ht(e,.1,.215)),O*=1-ht(e,0,.1),Iv.material.opacity=0}else{let z=Bm(ht(e,0,.14));w+=(h===0?-1:1)*z*.5*(h===2?.7:1),M-=z*.1,b*=1-Ii(ht(e,.02,.13)),O*=1-ht(e,0,.1)}else Iv.material.opacity=0;f.g.visible=b>.004,f.g.position.set(w,M,_&&e>0?.25*ht(e,0,.1):0),f.g.scale.setScalar(x),f.mesh.rotation.set(R,A,D,"ZXY"),f.refl.visible=b>.004&&e<.02&&!i,f.refl.rotation.copy(f.mesh.rotation),f.refl.position.y=-1-(M-x*.5-y)/x*2,f.rmat.uniforms.uOp.value=b*.3*(1-ht(e,0,.02)),f.rmat.uniforms.uL.value.set(0,0),f.mat.uniforms.uOp.value=b,f.mat.uniforms.uGlow.value=m+(_?ht(e,.02,.12)*.6:0),f.mat.uniforms.uL.value.set(Ye.sx*.9,.35+Ye.sy*.6);let F=OA[h];if(F.position.set(w,M,-.02),F.scale.setScalar(x*(1.5+m*.45)),F.material.opacity=Math.min(1,.5*m*b*(_&&e>0?1-ht(e,.02,.1):1)),L.position.set(P,y,0),L.scale.set(v*.62*(1+m*.4),v*.16,1),L.material.opacity=O*(.75+.25*Math.sin(s*1.3+h)),iu===h)if(xs>900&&t){let z=h<2,H=t[z?0:3],j=(H.x/vs+1)/2*xs,G=.19*H.h*gs/2*1.2,I=z?j-G-26:j+G+26,Q=(1-M)/2*gs;_l.style.transform=`translate(${I}px, ${Q}px) translate(${z?"-100%":"0"}, -50%)`}else{let z=new U(w,M-x*.52,0).project(xl),H=Math.min(xs-150,Math.max(150,(z.x+1)/2*xs));_l.style.transform=`translate(${H}px, ${(1-z.y)/2*gs+18}px) translate(-50%, 0)`}});let c=Math.min(...km.map(f=>f.in))*(1-ht(e,0,.1)),u=t?t[0].h:.5;Om.position.set(r,o-.004,-.01),Om.scale.set(l-a+u*1.2,u*.22,1),Om.material.opacity=0}function $v(){if(requestAnimationFrame($v),!Hm||document.body.classList.contains("pg")){Um=Nv.getElapsedTime();return}let s=Nv.getElapsedTime(),e=Math.min(s-Um,.05);Um=s,Ye.active||(Ye.x=Math.sin(s*.23)*.35,Ye.y=Math.sin(s*.31+1)*.25),Ye.sx=Yt(Ye.sx,Ye.x,.055),Ye.sy=Yt(Ye.sy,Ye.y,.055),Ks&&BA(_s);let t=Ue.q<=3.5,n=Ue.q>3.5&&Ue.q<4?4:Ue.q,i=n<4?Math.floor(n+1e-6):4,r=n<4?Math.min(i+1,4):6,o=n<4?n-i:(n-4)/2;jn&&(jn.setPointer(Ye.x||0,Ye.y||0,!!Ye.moved&&!su),jn.update({t:s,dt:e,px:Ye.sx,py:Ye.sy,push:Ue.push,intro:Ue.intro,mist:Ue.mist})),Lv("A",i,s),Lv("B",r,s);for(let u=3;u<=4;u++)u!==i&&u!==r&&qv(u,s);yn.uMix.value=r===i?0:o,yn.uTransK.value=Ue.transK,yn.uRoll.value=Ue.roll,yn.uTime.value=s,yn.uMouse.value.set(Ye.sx*Ue.par,Ye.sy*.6*Ue.par),yn.uPar.value=.02,yn.uVeil.value.set(Ue.veil.r,Ue.veil.g,Ue.veil.b,Ue.veil.a),yn.uCloud.value=Ue.cloud,yn.uCloudT.value=Ue.cloudT+s*.05,yn.uLight.value.set((Ye.sx+1)/2,(Ye.sy+1)/2,Ue.light*.9),yn.uVig.value=Ue.vig,yn.uWater.value=0,yn.uGold.value=Ue.gold,yn.uWipe.value=Ue.wipe,nf.uP.value=Ue.reveal,nf.uTime.value=s,tu.uVeil.value.set(Ue.veil.r,Ue.veil.g,Ue.veil.b,Ue.veil.a),tu.uVig.value=Ue.vig,tu.uTime.value=s;let a=performance.now();if(jn&&t&&Ue.reveal>.8){let u=Math.hypot(Ye.sx-Ye.lx,Ye.sy-Ye.ly)>.04;if(Ye.active&&u&&a-Ye.lastRip>300){let f=jn.pointerToWater(Ye.x,Ye.y);f&&jn.ripple(f[0],f[1]),Ye.lastRip=a,Ye.lx=Ye.sx,Ye.ly=Ye.sy}else a-Ye.lastRip>4200&&(jn.ripple((Math.random()-.5)*9,2+Math.random()*5),Ye.lastRip=a)}Fm=Ue.drop>.01?(Fm+e/1.9)%1:0,yn.uDrop.value.set(Li[6].c[0],1-Li[6].c[1],Fm,Ue.drop),Ov+=Ue.flySpeed*e,ro.uFly.value=Ov,ro.uTime.value=s,ro.uOp.value=Math.max(Ue.motes*.9,Ue.snow*.55*Math.min(1,Ue.flySpeed)),ro.uMouseW.value.set(Ye.sx*vs,Ye.sy),ro.uColA.value.setRGB(Yt(1,1,Ue.snow),Yt(.8,1,Ue.snow),Yt(.45,1,Ue.snow)),ro.uColB.value.setRGB(Yt(.85,1,Ue.snow),Yt(.6,1,Ue.snow),1),zA(s,Ks?_s:0),Ks&&_s<.03&&Ye.active?zm(Yv()):_s>=.03&&iu>=0&&zm(-1),Qo.copy.style.opacity=Ue.copy,Qo.copy.style.transform=`translateY(${(1-Ue.copy)*-24}px)`,Qo.cue.style.opacity=Ue.copy;let l=Ks?nu(_s,.27,.3,.42,.45):0,c=Ks?nu(_s,.765,.795,.86,.885):0;Qo.cap1.style.opacity=l,Qo.cap1.style.transform=`translateY(${(1-l)*18}px)`,Qo.cap2.style.opacity=c,Qo.cap2.style.transform=`translateY(${(1-c)*18}px)`,Vi.clear(),t?(jn&&jn.render(Vi),Vi.clearDepth(),Vi.render(LA,Qd)):Vi.render(Bv,Qd),Vi.clearDepth(),Vi.render(rf,xl),Ue.reveal<.999&&(Vi.clearDepth(),Vi.render(IA,Qd))}function HA(){let s=Ut.timeline({paused:!0,defaults:{ease:"none"}});return s.to(Ue,{reveal:1,duration:1.35,ease:"power2.inOut"},0).to(Ue,{mist:0,duration:2.6,ease:"power2.out"},.1).to(Ue,{intro:1,duration:2.2,ease:"power3.out"},0).to(Ue,{water:1,light:1,par:1,motes:.35,vig:.3,duration:1.4,ease:"power2.out"},.3),km.forEach((e,t)=>s.to(e,{in:1,duration:.8,ease:"power3.out"},.75+t*.09)),s.to(Ue,{copy:1,duration:.7,ease:"power2.out"},1.3),s.call(()=>document.body.classList.add("dark-ui"),null,.45),s}var Ln,mn,so,eu,Gm=null;function GA(){Ln=new j0({lerp:.075,smoothWheel:!0}),Ln.on("scroll",ft.update),Ut.ticker.add(q=>Ln.raf(q*1e3)),Ut.ticker.lagSmoothing(0),Ln.stop(),ft.create({trigger:"#drive",start:"top top",end:"bottom bottom",onUpdate:q=>{_s=q.progress*UA;let fe=q.progress<.9995;fe!==Hm&&(Hm=fe,Uv.style.visibility=fe?"visible":"hidden"),document.body.classList.toggle("past-film",q.progress>.97)}});let s=dt("#vid"),e=dt("#vid-wrap"),t=0,n=0;ft.create({trigger:e,start:"top top",end:"bottom bottom",onUpdate:q=>{t=q.progress;let fe=q.progress,nt=nu(fe,.12,.2,.8,.88),tt=dt("#vcap1");tt.style.opacity=nt,tt.style.transform=`translateY(${(1-nt)*18}px)`}}),Ut.ticker.add(()=>{if(!s||!s.duration||!isFinite(s.duration))return;let q=oo((t-.06)/.84,0,1)*(s.duration-.05);n+=(q-n)*.16,Math.abs(s.currentTime-n)>.015&&(s.currentTime=n)});let i=dt("#fx"),r=new Lo({canvas:i,alpha:!0,premultipliedAlpha:!0,antialias:!1,powerPreference:"high-performance"});r.setClearColor(0,0);let o={uC:{value:0},uTime:{value:0},uAsp:{value:1.78},uOut:{value:0}},a=Vm(Mv,o),l=!1,c=()=>{r.setPixelRatio(1),r.setSize(innerWidth,innerHeight,!1),o.uAsp.value=innerWidth/innerHeight};c(),addEventListener("resize",c);let u={yD:0,ys:0},f=()=>{u.yD=Math.max(1,dt("#drive").offsetHeight-innerHeight),u.ys=u.yD+e.offsetHeight-innerHeight};f(),addEventListener("resize",f),ft.addEventListener("refresh",f),Ut.ticker.add(q=>{let fe=window.scrollY,nt=innerHeight,{yD:tt,ys:bt}=u;document.body.classList.toggle("z-vid",fe>=tt&&fe<bt),document.body.classList.toggle("z-st",fe>=bt);let wt=Ks&&_s<.5?nu(_s,.1,.17,.235,.31):0,B=Tt=>Ii(ht(fe,Tt-.5*nt,Tt-.08*nt))*(1-Ii(ht(fe,Tt+.08*nt,Tt+.5*nt))),xt=B(tt),mt=B(bt),ze=Math.max(wt,xt,mt);o.uC.value=ze,o.uTime.value=q,o.uOut.value=ze===wt?_s>.2?1:0:ze===xt?fe>tt?1:0:fe>bt?1:0;let ae=ze>.002;ae!==l&&(l=ae,i.style.visibility=ae?"visible":"hidden"),ae&&r.render(a,Qd)});let h=dt("#st-text");h.innerHTML=h.textContent.trim().split(/\s+/).map(q=>`<span>${q}</span>`).join(" "),Ut.fromTo("#st-text span",{opacity:.16},{opacity:1,stagger:.12,ease:"none",scrollTrigger:{trigger:"#statement-wrap",start:()=>"top+="+Math.round(innerHeight*.75)+" top",end:"bottom bottom",scrub:.4}});let d=Pi.length,p=dt("#page2"),_=dt("#track"),m=dt("#scroller"),g=dt("#ticks"),v=dt("#grid"),S=dt("#row-wrap"),y=q=>Kc[q.id]||(()=>{let fe=q.type.split(/ with | of /).pop().trim();return fe.charAt(0).toUpperCase()+fe.slice(1)})(),w=(q,fe)=>`<article class="card" data-id="${q.id}" style="--tint:${q.tint}" tabindex="0"><div class="cw"><div class="ph"><img src="products/${q.id}.webp" alt="${q.name}" loading="lazy"><img class="ing" src="${fl[q.id]||"lifestyle/r-morning.jpg"}" alt="" loading="lazy"></div><span class="no">${String(fe+1).padStart(2,"0")}</span><div class="meta"><h4>${q.name}</h4><p><span>Hero ingredients</span>${y(q)}</p><i>${q.size} \xB7 $${q.price} AUD</i></div></div></article>`;_.innerHTML=Pi.slice(0,d).map(w).join("")+`<article class="card va"><div class="cw"><button id="view-all" aria-label="View all ${Pi.length} products"><span class="caps">MY\u015AAA Luxe</span><b>View all</b><i>${Pi.length} products</i></button></div></article>`,dt("#grid-list").innerHTML=Pi.map(w).join(""),g.innerHTML=Pi.slice(0,d).map(q=>`<button aria-label="Go to ${q.name}"><span></span></button>`).join("");let M=[..._.children],x=M.map(q=>q.firstElementChild),b=[...g.children];M.forEach((q,fe)=>{q.style.zIndex=100-fe});let R=!su&&innerWidth>860;R||document.body.classList.add("touch-row"),mn=new j0({wrapper:p,content:dt("#p2in"),lerp:.09,smoothWheel:!0,gestureOrientation:"both"});let A=2.6;Ut.ticker.add(q=>mn.raf(q*1e3)),mn.stop();let D=0,L=()=>{let q=(R?innerWidth:m.clientWidth)/2;M.forEach((fe,nt)=>{x[nt].style.transform=`translate3d(${Math.round(q-(fe.offsetLeft+fe.offsetWidth/2))}px,0,0)`}),D=R?Math.max(0,_.scrollWidth-innerWidth):0,S.style.setProperty("--dist",D/A+"px")},O=-1,P=q=>{let fe=Math.min(d-1,Math.max(0,Math.round(q*(d-1))));fe!==O&&(O=fe,b.forEach((nt,tt)=>{nt.classList.toggle("act",tt===fe),nt.classList.toggle("near",Math.abs(tt-fe)===1)}))};if(L(),P(0),R){mn.on("scroll",()=>{let fe=Math.min(D,Math.max(0,mn.scroll*A));Ut.set(_,{x:-fe}),P(D?fe/D:0)});let q=fe=>mn.scrollTo(D/A*Math.min(1,Math.max(0,fe/(d-1))),{duration:1.1});b.forEach((fe,nt)=>{fe.onclick=()=>q(nt)}),addEventListener("keydown",fe=>{F!==2||z||v.classList.contains("on")||mn.scroll>D/A+4||(fe.key==="ArrowRight"&&q(O+1),fe.key==="ArrowLeft"&&q(O-1))})}else m.addEventListener("scroll",()=>P(m.scrollLeft/Math.max(1,m.scrollWidth-m.clientWidth)),{passive:!0}),b.forEach((q,fe)=>{q.onclick=()=>m.scrollTo({left:M[fe].offsetLeft-(m.clientWidth-M[fe].offsetWidth)/2,behavior:"smooth"})});addEventListener("resize",()=>{if(F===2&&!z){let q=_.classList.contains("open");L(),q&&mn.resize()}else F===1&&L()});let F=1,z=!1,H=!1,j=0,G=!1,I=!1,Q=1250;so=q=>{F===2||z||(z=!0,F=2,Gm&&Gm(),Ln.scrollTo(Ln.limit,{immediate:!0,force:!0}),Ln.stop(),_.classList.remove("open","done"),g.classList.remove("on"),Ut.set(_,{x:0}),R||(m.scrollLeft=0),mn.scrollTo(0,{immediate:!0,force:!0}),L(),P(0),p.classList.add("on"),document.body.classList.add("p2","light-ui"),Ut.delayedCall(.5,()=>{_.classList.add("open")}),Ut.delayedCall(.5+.8,()=>g.classList.add("on")),Ut.delayedCall(.5+Q/1e3,()=>{_.classList.add("done"),mn.resize(),mn.start(),z=!1,typeof q=="function"&&q()}))},eu=q=>{F!==2||z||(z=!0,mn.stop(),_.classList.remove("done","open"),g.classList.remove("on"),Ut.delayedCall(1.1,()=>{p.classList.remove("on"),document.body.classList.remove("p2","light-ui")}),Ut.delayedCall(1.75,()=>{F=1,z=!1,j=performance.now(),Ln.start(),typeof q=="function"&&q()}))},Ln.on("scroll",()=>{let q=Ln.limit>0&&Ln.scroll>=Ln.limit-2;q!==H&&(H=q,j=performance.now(),document.body.classList.toggle("at-end",q))});let _e=0,Be=0,$=!1;addEventListener("wheel",q=>{let fe=performance.now(),nt=fe-_e>170;if(_e=fe,z||document.body.classList.contains("pg")||v.classList.contains("on")){Be=0,$=!1;return}let tt=F===1&&H&&q.deltaY>0&&Math.abs(q.deltaY)>=Math.abs(q.deltaX),bt=F===2&&mn.scroll<=1&&(q.deltaY<0||Math.abs(q.deltaX)>Math.abs(q.deltaY)&&q.deltaX<0);if(!tt&&!bt){Be=0,$=!1;return}nt&&(Be=0,$=fe-j>320),$&&(Be+=Math.abs(q.deltaY),Be>50&&(Be=0,$=!1,tt?so():eu()))},{passive:!0});let he=0,Se=0;addEventListener("touchstart",q=>{he=q.touches[0].clientY,Se=F===1&&H?1:F===2&&p.scrollTop<=1?2:0},{passive:!0}),addEventListener("touchend",q=>{if(z||document.body.classList.contains("pg")||v.classList.contains("on"))return;let fe=he-q.changedTouches[0].clientY;Se===1&&F===1&&fe>56?so():Se===2&&F===2&&fe<-70&&p.scrollTop<=1&&eu()},{passive:!0}),addEventListener("keydown",q=>{z||document.body.classList.contains("pg")||v.classList.contains("on")||(F===1&&H&&["ArrowDown","PageDown"," ","Enter"].includes(q.key)&&q.target===document.body?so():F===2&&mn.scroll<=1&&["ArrowUp","PageUp"].includes(q.key)&&eu())});let Ae=()=>{document.body.classList.remove("menu-open"),document.documentElement.classList.remove("menu-lock"),v.classList.contains("on")&&yt(!1),Ut.killTweensOf(_),p.classList.remove("on"),document.body.classList.remove("p2","light-ui","at-end"),_.classList.remove("open","done"),g.classList.remove("on"),M.forEach(q=>q.classList.remove("pick")),G=!1,F=1,z=!1,H=!1,mn.stop(),j=performance.now(),Ln.start(),Ln.scrollTo(0,{immediate:!0,force:!0}),window.scrollTo(0,0)},me=()=>{document.body.classList.contains("pg")?(I=!0,location.hash="",Ut.delayedCall(.35,Ae)):Ae()};window.__home=Ae;let ke=dt("#burger"),Dt=dt("#mnav"),Le=q=>{document.body.classList.toggle("menu-open",q),document.documentElement.classList.toggle("menu-lock",q),ke.setAttribute("aria-expanded",String(q)),q?Ln.stop():Ks&&F===1&&!document.body.classList.contains("pg")&&Ln.start()};ke.onclick=()=>Le(!document.body.classList.contains("menu-open")),Dt.addEventListener("click",q=>{let fe=q.target.closest("a");fe&&(Le(!1),fe.hasAttribute("data-home")&&(q.preventDefault(),me()))}),addEventListener("keydown",q=>{q.key==="Escape"&&document.body.classList.contains("menu-open")&&Le(!1)}),addEventListener("resize",()=>{innerWidth>900&&document.body.classList.contains("menu-open")&&Le(!1)}),dt("#brand").addEventListener("click",()=>{if(dt("#brand").classList.contains("docked")){if(document.body.classList.contains("pg")||F===2||z){me();return}Ln.scrollTo(0,{duration:1.6})}}),dt("#enter2").onclick=()=>so();let et=(q,fe)=>{if(F!==2||z||!_.classList.contains("done")){fe();return}z=!0,mn.stop(),g.classList.remove("on");let nt=R?Ut.getProperty(_,"x"):-m.scrollLeft,tt=(R?innerWidth:m.clientWidth)/2;M.forEach((bt,wt)=>{x[wt].style.transform=`translate3d(${Math.round(tt-(bt.offsetLeft+nt+bt.offsetWidth/2))}px,0,0)`,bt.classList.toggle("pick",bt===q)}),_.classList.remove("done","open"),G=!0,Ut.delayedCall(1.2,fe)},Fe=(q,fe)=>{q.closest("#track")?et(q,()=>{location.hash=fe}):location.hash=fe};dv({lenis:Ln,onClose:()=>{if(I){I=!1,G=!1;return}G&&(G=!1,Ut.delayedCall(.55,()=>{_.classList.add("open"),Ut.delayedCall(.8,()=>g.classList.add("on")),Ut.delayedCall(Q/1e3,()=>{_.classList.add("done"),M.forEach(q=>q.classList.remove("pick")),mn.resize(),mn.start(),z=!1})}))}}),document.addEventListener("click",q=>{let fe=q.target.closest&&q.target.closest(".card[data-id]");!fe||q.target.closest("#view-all")||(v.classList.contains("on")&&yt(!1),Fe(fe,"#/product/"+fe.dataset.id))}),document.addEventListener("keydown",q=>{q.key==="Enter"&&q.target.matches&&q.target.matches(".card[data-id]")&&Fe(q.target,"#/product/"+q.target.dataset.id)}),document.querySelectorAll('a[href="#row-wrap"]').forEach(q=>q.addEventListener("click",fe=>{fe.preventDefault(),F===2?mn.scrollTo(0,{duration:1.2}):so()})),document.querySelectorAll('a[href="#close"]').forEach(q=>q.addEventListener("click",fe=>{fe.preventDefault();let nt=()=>mn.scrollTo("#close",{duration:1.6});F===2?nt():so(nt)}));let yt=q=>{v.classList.toggle("on",q),v.setAttribute("aria-hidden",String(!q)),q?(v.scrollTop=0,mn.stop(),dt("#grid-close").focus({preventScroll:!0})):mn.start()};dt("#view-all").onclick=()=>et(dt("#view-all").closest(".card"),()=>{location.hash="#/shop"}),dt("#grid-close").onclick=()=>yt(!1),addEventListener("keydown",q=>{q.key==="Escape"&&v.classList.contains("on")&&yt(!1)}),dt("#replay").onclick=()=>Ae();let pt=dt("#nlf");pt.addEventListener("submit",q=>{q.preventDefault();let fe=pt.querySelector("input");if(!fe.value.includes("@")){fe.focus();return}pt.innerHTML='<p class="ok">Thank you. You are on the list.</p>'});let Z=null;if(Z){let q=-1,fe=!1,nt=0,tt=performance.now(),bt=[];M.forEach((wt,B)=>{B<d&&(wt.addEventListener("pointerenter",()=>{q=B}),wt.addEventListener("pointerleave",()=>{q===B&&(q=-1)}))}),addEventListener("resize",Z.resize),Ut.ticker.add(()=>{let wt=performance.now(),B=Math.min((wt-tt)/1e3,.05);tt=wt;let xt=F===2&&_.classList.contains("done")&&!v.classList.contains("on");if(xt!==fe&&(fe=xt,nt=wt,_.classList.toggle("on3d",fe),Z.el.style.opacity=fe?1:0),!fe&&wt-nt>600)return;let mt=[];for(let ze=0;ze<d;ze++){q===ze&&(bt[ze]=wt+900);let ae=q===ze||(bt[ze]||0)>wt;M[ze].classList.contains("is3d")!==ae&&M[ze].classList.toggle("is3d",ae),ae&&mt.push({id:Pi[ze].id,rect:x[ze].getBoundingClientRect(),hover:q===ze,k:ze})}Z.frame(mt,wt/1e3,B,Ye.cx==null?innerWidth/2:Ye.cx,Ye.cy==null?innerHeight/2:Ye.cy)})}}var gl=dt("#brand"),Jd=dt("#pl"),Fv=dt("#gold"),Kv=dt("#brand svg"),ms=Kv.getAttribute("viewBox").split(/\s+/).map(Number),Tr={x:innerWidth/2,y:innerHeight*.46},ml=!1;(function s(){let e=performance.now()/1e3,t=Kv.getBoundingClientRect();ml=ml||gl.classList.contains("docked");let n=Ye.moved&&Ye.cy<140,i=ml?n?Ye.cx:Tr.x:Ye.moved?Ye.cx:t.left+t.width*(.5+.4*Math.sin(e*.9)),r=ml?n?Ye.cy:Tr.y:Ye.moved?Ye.cy:t.top+t.height*(.5+.35*Math.cos(e*.7)),o=i-Tr.x,a=r-Tr.y;if(ml&&Math.abs(o)+Math.abs(a)<.6){requestAnimationFrame(s);return}if(Tr.x+=o*.16,Tr.y+=a*.16,Jd&&t.width){let l=ms[0]+(Tr.x-t.left)/t.width*ms[2],c=ms[1]+(Tr.y-t.top)/t.height*ms[3];Jd.setAttribute("x",oo(l,ms[0]-ms[2]*.3,ms[0]+ms[2]*1.3)),Jd.setAttribute("y",oo(c,ms[1]-ms[3]*1.2,ms[1]+ms[3]*2.2)),Jd.setAttribute("z",340)}Fv&&Fv.setAttribute("gradientTransform",`translate(${(Tr.x/innerWidth-.5)*2800+(ml?0:Math.sin(e*.5)*240)} 0)`),requestAnimationFrame(s)})();function VA(){let s=HA();Gm=()=>Qc(s),window.__v5={tl:s,S:Ue,CAM:sf,lenis:Ln,get hero(){return jn},get lenis2(){return mn},enter2:o=>so(o),exit2:o=>eu(o),setP:o=>{_s=o},done:()=>Qc(s)},document.body.classList.add("go");let e=dt("#brand-slot").getBoundingClientRect(),t=gl.getBoundingClientRect(),n=t.left+t.width/2,i=t.top+t.height/2,r=()=>{Ut.to(gl,{x:e.left+e.width/2-n,y:e.top+e.height/2-i,scale:e.width/t.width,duration:.8,ease:"power3.inOut",onComplete:()=>{Ut.set(gl,{clearProps:"transform,translate,scale,rotate"}),gl.classList.add("docked")}})};Nm?r():Ut.to(gl,{y:innerHeight*.17-i,duration:.8,ease:"power3.inOut",delay:.15,onComplete:r}),Ut.to("#loader .l",{xPercent:-101,duration:1.25,ease:"power4.inOut",delay:.3}),Ut.to("#loader .r",{xPercent:101,duration:1.25,ease:"power4.inOut",delay:.3}),Ut.to("#loader .lx",{opacity:0,duration:.4}),Ut.delayedCall(1.7,()=>{let o=dt("#loader");o&&o.remove()}),Nm||Ut.delayedCall(.45,()=>s.play(0)),s.eventCallback("onComplete",()=>Qc(s)),dt("#skip").onclick=()=>Qc(s),Nm&&Qc(s)}function Qc(s){Ks||(s.progress(1),Ks=!0,document.body.classList.add("dark-ui","flown"),document.documentElement.classList.remove("lock"),Ln.start(),ft.refresh())}function WA(){history.scrollRestoration="manual",scrollTo(0,0),GA(),$v();let s=!1;requestAnimationFrame(()=>setTimeout(()=>{try{jn=Ev({renderer:Vi,coarse:su}),jn.setSize(xs,gs,ea)}catch(c){console.error("HERO",c&&c.stack||c),jn=null}s=!0},60));let e=dt("#pct"),t=dt("#lbar"),n=dt("#lmsg"),i=performance.now(),r=0,o=!1,a=-1,l=["Gathering saffron in the valley","Cold-pressing the oils","Warming the 24K gold","Your ritual is ready"];(function c(){let u=(performance.now()-i)/1e3,f=Math.min(1,u/2.4);r=Math.min(Yt(r,Math.min(kv,f,s?1:.92)+.002,.09),1),e.textContent=String(Math.round(r*100)).padStart(2,"0"),t.style.transform=`scaleX(${r})`;let h=r<.3?0:r<.62?1:r<.93?2:3;if(h!==a&&(a=h,n.classList.add("sw"),setTimeout(()=>{n.textContent=l[h],n.classList.remove("sw")},a?280:0)),r>.995&&!o&&s){o=!0,e.textContent="100",setTimeout(VA,380);return}requestAnimationFrame(c)})()}(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(WA);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

gsap/gsap-core.js:
  (*!
   * GSAP 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/CSSPlugin.js:
  (*!
   * CSSPlugin 3.15.1
   * https://gsap.com
   *
   * Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/Observer.js:
  (*!
   * Observer 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/ScrollTrigger.js:
  (*!
   * ScrollTrigger 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)
*/
