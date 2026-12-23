(()=>{var _h="170",As={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Cs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Op=0,Lu=1,Fp=2;var qa=1,xh=2,Ai=3,gi=0,$t=1,xt=2,mi=0,io=1,Gt=2,Du=3,Hu=4,zp=5,vs=100,Gp=101,Vp=102,Wp=103,Xp=104,Yp=200,qp=201,$p=202,Zp=203,ec=204,tc=205,jp=206,Kp=207,Jp=208,Qp=209,e0=210,t0=211,n0=212,i0=213,s0=214,nc=0,ic=1,sc=2,lo=3,oc=4,rc=5,ac=6,lc=7,rf=0,o0=1,r0=2,Ki=0,vh=1,Eh=2,Mh=3,bh=4,a0=5,gr=6,wh=7,Nu="attached",l0="detached",af=300,co=301,ho=302,tr=303,cc=304,$a=306,yi=1e3,li=1001,nr=1002,xn=1003,Th=1004;var eo=1005;var qt=1006,Zo=1007;var ci=1008;var Di=1009,lf=1010,cf=1011,ir=1012,Sh=1013,Ms=1014,Tn=1015,un=1016,Rh=1017,Ah=1018,uo=1020,hf=35902,uf=1021,df=1022,Vn=1023,ff=1024,pf=1025,so=1026,fo=1027,Ch=1028,Ph=1029,mf=1030,Ih=1031;var Lh=1033,ca=33776,ha=33777,ua=33778,da=33779,hc=35840,uc=35841,dc=35842,fc=35843,pc=36196,mc=37492,gc=37496,yc=37808,_c=37809,xc=37810,vc=37811,Ec=37812,Mc=37813,bc=37814,wc=37815,Tc=37816,Sc=37817,Rc=37818,Ac=37819,Cc=37820,Pc=37821,fa=36492,Ic=36494,Lc=36495,gf=36283,Dc=36284,Hc=36285,Nc=36286;var po=2300,mo=2301,yl=2302,Bu=2400,Uu=2401,ku=2402,c0=2500;var yf=0,Za=1,yr=2,h0=3200,u0=3201;var _f=0,d0=1,Zi="",Nt="srgb",dn="srgb-linear",ja="linear",Ht="srgb";var Ns=7680;var Ou=519,f0=512,p0=513,m0=514,xf=515,g0=516,y0=517,_0=518,x0=519,Bc=35044;var Fu="300 es",Ii=2e3,pa=2001,Hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,e);e.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zu=1234567,oo=Math.PI/180,go=180/Math.PI;function Wn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function Kt(i,e,t){return Math.max(e,Math.min(t,i))}function Dh(i,e){return(i%e+e)%e}function v0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function E0(i,e,t){return i!==e?(t-i)/(e-i):0}function jo(i,e,t){return(1-t)*i+t*e}function M0(i,e,t,n){return jo(i,e,1-Math.exp(-t*n))}function b0(i,e=1){return e-Math.abs(Dh(i,e*2)-e)}function w0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function T0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function S0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function R0(i,e){return i+Math.random()*(e-i)}function A0(i){return i*(.5-Math.random())}function C0(i){i!==void 0&&(zu=i);let e=zu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function P0(i){return i*oo}function I0(i){return i*go}function L0(i){return(i&i-1)===0&&i!==0}function D0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function H0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function N0(i,e,t,n,s){let o=Math.cos,r=Math.sin,a=o(t/2),l=r(t/2),c=o((e+n)/2),h=r((e+n)/2),u=o((e-n)/2),d=r((e-n)/2),f=o((n-e)/2),m=r((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ai(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Bt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ps={DEG2RAD:oo,RAD2DEG:go,generateUUID:Wn,clamp:Kt,euclideanModulo:Dh,mapLinear:v0,inverseLerp:E0,lerp:jo,damp:M0,pingpong:b0,smoothstep:w0,smootherstep:T0,randInt:S0,randFloat:R0,randFloatSpread:A0,seededRandom:C0,degToRad:P0,radToDeg:I0,isPowerOfTwo:L0,ceilPowerOfTwo:D0,floorPowerOfTwo:H0,setQuaternionFromProperEuler:N0,normalize:Bt,denormalize:ai},Te=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),o=this.x-e.x,r=this.y-e.y;return this.x=o*n-r*s+e.x,this.y=o*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dt=class i{constructor(e,t,n,s,o,r,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,r,a,l,c)}set(e,t,n,s,o,r,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=o,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],_=s[0],y=s[3],p=s[6],E=s[1],x=s[4],g=s[7],w=s[2],S=s[5],T=s[8];return o[0]=r*_+a*E+l*w,o[3]=r*y+a*x+l*S,o[6]=r*p+a*g+l*T,o[1]=c*_+h*E+u*w,o[4]=c*y+h*x+u*S,o[7]=c*p+h*g+u*T,o[2]=d*_+f*E+m*w,o[5]=d*y+f*x+m*S,o[8]=d*p+f*g+m*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*a*c-n*o*h+n*a*l+s*o*c-s*r*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*r-a*c,d=a*l-h*o,f=c*o-r*l,m=t*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(a*n-s*r)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*o-a*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(r*t-n*o)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,o,r,a){let l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+e,-s*c,s*l,-s*(-c*r+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(_l.makeScale(e,t)),this}rotate(e){return this.premultiply(_l.makeRotation(-e)),this}translate(e,t){return this.premultiply(_l.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_l=new dt;function vf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function B0(){let i=sr("canvas");return i.style.display="block",i}var Gu={};function qo(i){i in Gu||(Gu[i]=!0,console.warn(i))}function U0(i,e,t){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:n()}}setTimeout(o,t)})}function k0(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function O0(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var _t={enabled:!0,workingColorSpace:dn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Ht&&(i.r=Li(i.r),i.g=Li(i.g),i.b=Li(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ht&&(i.r=ro(i.r),i.g=ro(i.g),i.b=ro(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Zi?ja:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ro(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vu=[.64,.33,.3,.6,.15,.06],Wu=[.2126,.7152,.0722],Xu=[.3127,.329],Yu=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qu=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);_t.define({[dn]:{primaries:Vu,whitePoint:Xu,transfer:ja,toXYZ:Yu,fromXYZ:qu,luminanceCoefficients:Wu,workingColorSpaceConfig:{unpackColorSpace:Nt},outputColorSpaceConfig:{drawingBufferColorSpace:Nt}},[Nt]:{primaries:Vu,whitePoint:Xu,transfer:Ht,toXYZ:Yu,fromXYZ:qu,luminanceCoefficients:Wu,outputColorSpaceConfig:{drawingBufferColorSpace:Nt}}});var Bs,Uc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Bs===void 0&&(Bs=sr("canvas")),Bs.width=e.width,Bs.height=e.height;let n=Bs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Bs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Li(o[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Li(t[n]/255)*255):t[n]=Li(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},F0=0,ma=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=Wn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(xl(s[r].image)):o.push(xl(s[r]))}else o=xl(s);n.url=o}return t||(e.images[this.uuid]=n),n}};function xl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Uc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var z0=0,cn=class i extends Hi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=li,s=li,o=qt,r=ci,a=Vn,l=Di,c=i.DEFAULT_ANISOTROPY,h=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=Wn(),this.name="",this.source=new ma(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==af)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yi:e.x=e.x-Math.floor(e.x);break;case li:e.x=e.x<0?0:1;break;case nr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yi:e.y=e.y-Math.floor(e.y);break;case li:e.y=e.y<0?0:1;break;case nr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=af;cn.DEFAULT_ANISOTROPY=1;var It=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,o=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,o,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],_=l[2],y=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-y)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+y)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,g=(f+1)/2,w=(p+1)/2,S=(h+d)/4,T=(u+_)/4,R=(m+y)/4;return x>g&&x>w?x<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(x),s=S/n,o=T/n):g>w?g<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(g),n=S/s,o=R/s):w<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(w),n=T/o,s=R/o),this.set(n,s,o,t),this}let E=Math.sqrt((y-m)*(y-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(y-m)/E,this.y=(u-_)/E,this.z=(d-h)/E,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kc=class extends Hi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let o=new cn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ma(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends kc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ga=class extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oc=class extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,o,r,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=o[r+0],f=o[r+1],m=o[r+2],_=o[r+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=_;return}if(u!==_||l!==d||c!==f||h!==m){let y=1-a,p=l*d+c*f+h*m+u*_,E=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let w=Math.sqrt(x),S=Math.atan2(w,p*E);y=Math.sin(y*S)/w,a=Math.sin(a*S)/w}let g=a*E;if(l=l*y+d*g,c=c*y+f*g,h=h*y+m*g,u=u*y+_*g,y===1-a){let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,o,r){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=o[r],d=o[r+1],f=o[r+2],m=o[r+3];return e[t]=a*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-a*f,e[t+2]=c*m+h*f+a*d-l*u,e[t+3]=h*m-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,o=e._z,r=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(o/2),d=l(n/2),f=l(s/2),m=l(o/2);switch(r){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],o=t[8],r=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(o-c)*f,this._z=(r-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(o-c)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(r-s)/f,this._x=(o+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Kt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,o=e._z,r=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+r*a+s*c-o*l,this._y=s*h+r*l+o*a-n*c,this._z=o*h+r*c+n*l-s*a,this._w=r*h-n*a-s*l-o*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,o=this._z,r=this._w,a=r*e._w+n*e._x+s*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*r+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*o+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=o*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($u.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($u.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*s,this.y=o[1]*t+o[4]*n+o[7]*s,this.z=o[2]*t+o[5]*n+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,o=e.elements,r=1/(o[3]*t+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*t+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*t+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,o=e.x,r=e.y,a=e.z,l=e.w,c=2*(r*s-a*n),h=2*(a*t-o*s),u=2*(o*n-r*t);return this.x=t+l*c+r*u-a*h,this.y=n+l*h+a*c-o*u,this.z=s+l*u+o*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s,this.y=o[1]*t+o[5]*n+o[9]*s,this.z=o[2]*t+o[6]*n+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,o=e.z,r=t.x,a=t.y,l=t.z;return this.x=s*l-o*a,this.y=o*r-n*l,this.z=n*a-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return vl.copy(this).projectOnVector(e),this.sub(vl)}reflect(e){return this.sub(vl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vl=new U,$u=new vn,Sn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,ii):ii.fromBufferAttribute(o,r),ii.applyMatrix4(e.matrixWorld),this.expandByPoint(ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Rr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rr.copy(n.boundingBox)),Rr.applyMatrix4(e.matrixWorld),this.union(Rr)}let s=e.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ii),ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Bo),Ar.subVectors(this.max,Bo),Us.subVectors(e.a,Bo),ks.subVectors(e.b,Bo),Os.subVectors(e.c,Bo),Vi.subVectors(ks,Us),Wi.subVectors(Os,ks),fs.subVectors(Us,Os);let t=[0,-Vi.z,Vi.y,0,-Wi.z,Wi.y,0,-fs.z,fs.y,Vi.z,0,-Vi.x,Wi.z,0,-Wi.x,fs.z,0,-fs.x,-Vi.y,Vi.x,0,-Wi.y,Wi.x,0,-fs.y,fs.x,0];return!El(t,Us,ks,Os,Ar)||(t=[1,0,0,0,1,0,0,0,1],!El(t,Us,ks,Os,Ar))?!1:(Cr.crossVectors(Vi,Wi),t=[Cr.x,Cr.y,Cr.z],El(t,Us,ks,Os,Ar))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Mi=[new U,new U,new U,new U,new U,new U,new U,new U],ii=new U,Rr=new Sn,Us=new U,ks=new U,Os=new U,Vi=new U,Wi=new U,fs=new U,Bo=new U,Ar=new U,Cr=new U,ps=new U;function El(i,e,t,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){ps.fromArray(i,o);let a=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),l=e.dot(ps),c=t.dot(ps),h=n.dot(ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var G0=new Sn,Uo=new U,Ml=new U,Un=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):G0.setFromPoints(e).getCenter(n);let s=0;for(let o=0,r=e.length;o<r;o++)s=Math.max(s,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Uo.subVectors(e,this.center);let t=Uo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Uo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ml.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Uo.copy(e.center).add(Ml)),this.expandByPoint(Uo.copy(e.center).sub(Ml))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},bi=new U,bl=new U,Pr=new U,Xi=new U,wl=new U,Ir=new U,Tl=new U,Ni=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){bl.copy(e).add(t).multiplyScalar(.5),Pr.copy(t).sub(e).normalize(),Xi.copy(this.origin).sub(bl);let o=e.distanceTo(t)*.5,r=-this.direction.dot(Pr),a=Xi.dot(this.direction),l=-Xi.dot(Pr),c=Xi.lengthSq(),h=Math.abs(1-r*r),u,d,f,m;if(h>0)if(u=r*l-a,d=r*a-l,m=o*h,u>=0)if(d>=-m)if(d<=m){let _=1/h;u*=_,d*=_,f=u*(u+r*d+2*a)+d*(r*u+d+2*l)+c}else d=o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d=-o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-r*o+a)),d=u>0?-o:Math.min(Math.max(-o,-l),o),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-o,-l),o),f=d*(d+2*l)+c):(u=Math.max(0,-(r*o+a)),d=u>0?o:Math.min(Math.max(-o,-l),o),f=-u*u+d*(d+2*l)+c);else d=r>0?-o:o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(bl).addScaledVector(Pr,d),f}intersectSphere(e,t){bi.subVectors(e.center,this.origin);let n=bi.dot(this.direction),s=bi.dot(bi)-n*n,o=e.radius*e.radius;if(s>o)return null;let r=Math.sqrt(o-s),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,o,r,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(o=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h):(o=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,n,s,o){wl.subVectors(t,e),Ir.subVectors(n,e),Tl.crossVectors(wl,Ir);let r=this.direction.dot(Tl),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Xi.subVectors(this.origin,e);let l=a*this.direction.dot(Ir.crossVectors(Xi,Ir));if(l<0)return null;let c=a*this.direction.dot(wl.cross(Xi));if(c<0||l+c>r)return null;let h=-a*Xi.dot(Tl);return h<0?null:this.at(h/r,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nt=class i{constructor(e,t,n,s,o,r,a,l,c,h,u,d,f,m,_,y){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,r,a,l,c,h,u,d,f,m,_,y)}set(e,t,n,s,o,r,a,l,c,h,u,d,f,m,_,y){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=o,p[5]=r,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Fs.setFromMatrixColumn(e,0).length(),o=1/Fs.setFromMatrixColumn(e,1).length(),r=1/Fs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,o=e.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(o),u=Math.sin(o);if(e.order==="XYZ"){let d=r*h,f=r*u,m=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=m+f*c,t[10]=r*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=c*h,_=c*u;t[0]=d+_*a,t[4]=m*a-f,t[8]=r*c,t[1]=r*u,t[5]=r*h,t[9]=-a,t[2]=f*a-m,t[6]=_+d*a,t[10]=r*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=c*h,_=c*u;t[0]=d-_*a,t[4]=-r*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=r*h,t[9]=_-d*a,t[2]=-r*c,t[6]=a,t[10]=r*l}else if(e.order==="ZYX"){let d=r*h,f=r*u,m=a*h,_=a*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=r*l}else if(e.order==="YZX"){let d=r*l,f=r*c,m=a*l,_=a*c;t[0]=l*h,t[4]=_-d*u,t[8]=m*u+f,t[1]=u,t[5]=r*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-_*u}else if(e.order==="XZY"){let d=r*l,f=r*c,m=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=r*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(V0,e,W0)}lookAt(e,t,n){let s=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),Yi.crossVectors(n,Nn),Yi.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),Yi.crossVectors(n,Nn)),Yi.normalize(),Lr.crossVectors(Nn,Yi),s[0]=Yi.x,s[4]=Lr.x,s[8]=Nn.x,s[1]=Yi.y,s[5]=Lr.y,s[9]=Nn.y,s[2]=Yi.z,s[6]=Lr.z,s[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],_=n[6],y=n[10],p=n[14],E=n[3],x=n[7],g=n[11],w=n[15],S=s[0],T=s[4],R=s[8],b=s[12],M=s[1],D=s[5],O=s[9],F=s[13],H=s[2],V=s[6],N=s[10],Q=s[14],W=s[3],Z=s[7],ae=s[11],ce=s[15];return o[0]=r*S+a*M+l*H+c*W,o[4]=r*T+a*D+l*V+c*Z,o[8]=r*R+a*O+l*N+c*ae,o[12]=r*b+a*F+l*Q+c*ce,o[1]=h*S+u*M+d*H+f*W,o[5]=h*T+u*D+d*V+f*Z,o[9]=h*R+u*O+d*N+f*ae,o[13]=h*b+u*F+d*Q+f*ce,o[2]=m*S+_*M+y*H+p*W,o[6]=m*T+_*D+y*V+p*Z,o[10]=m*R+_*O+y*N+p*ae,o[14]=m*b+_*F+y*Q+p*ce,o[3]=E*S+x*M+g*H+w*W,o[7]=E*T+x*D+g*V+w*Z,o[11]=E*R+x*O+g*N+w*ae,o[15]=E*b+x*F+g*Q+w*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],o=e[12],r=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],_=e[7],y=e[11],p=e[15];return m*(+o*l*u-s*c*u-o*a*d+n*c*d+s*a*f-n*l*f)+_*(+t*l*f-t*c*d+o*r*d-s*r*f+s*c*h-o*l*h)+y*(+t*c*u-t*a*f-o*r*u+n*r*f+o*a*h-n*c*h)+p*(-s*a*h-t*l*u+t*a*d+s*r*u-n*r*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],_=e[13],y=e[14],p=e[15],E=u*y*c-_*d*c+_*l*f-a*y*f-u*l*p+a*d*p,x=m*d*c-h*y*c-m*l*f+r*y*f+h*l*p-r*d*p,g=h*_*c-m*u*c+m*a*f-r*_*f-h*a*p+r*u*p,w=m*u*l-h*_*l-m*a*d+r*_*d+h*a*y-r*u*y,S=t*E+n*x+s*g+o*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return e[0]=E*T,e[1]=(_*d*o-u*y*o-_*s*f+n*y*f+u*s*p-n*d*p)*T,e[2]=(a*y*o-_*l*o+_*s*c-n*y*c-a*s*p+n*l*p)*T,e[3]=(u*l*o-a*d*o-u*s*c+n*d*c+a*s*f-n*l*f)*T,e[4]=x*T,e[5]=(h*y*o-m*d*o+m*s*f-t*y*f-h*s*p+t*d*p)*T,e[6]=(m*l*o-r*y*o-m*s*c+t*y*c+r*s*p-t*l*p)*T,e[7]=(r*d*o-h*l*o+h*s*c-t*d*c-r*s*f+t*l*f)*T,e[8]=g*T,e[9]=(m*u*o-h*_*o-m*n*f+t*_*f+h*n*p-t*u*p)*T,e[10]=(r*_*o-m*a*o+m*n*c-t*_*c-r*n*p+t*a*p)*T,e[11]=(h*a*o-r*u*o-h*n*c+t*u*c+r*n*f-t*a*f)*T,e[12]=w*T,e[13]=(h*_*s-m*u*s+m*n*d-t*_*d-h*n*y+t*u*y)*T,e[14]=(m*a*s-r*_*s-m*n*l+t*_*l+r*n*y-t*a*y)*T,e[15]=(r*u*s-h*a*s+h*n*l-t*u*l-r*n*d+t*a*d)*T,this}scale(e){let t=this.elements,n=e.x,s=e.y,o=e.z;return t[0]*=n,t[4]*=s,t[8]*=o,t[1]*=n,t[5]*=s,t[9]*=o,t[2]*=n,t[6]*=s,t[10]*=o,t[3]*=n,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),o=1-n,r=e.x,a=e.y,l=e.z,c=o*r,h=o*a;return this.set(c*r+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*r,0,c*l-s*a,h*l+s*r,o*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,o,r){return this.set(1,n,o,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,o=t._x,r=t._y,a=t._z,l=t._w,c=o+o,h=r+r,u=a+a,d=o*c,f=o*h,m=o*u,_=r*h,y=r*u,p=a*u,E=l*c,x=l*h,g=l*u,w=n.x,S=n.y,T=n.z;return s[0]=(1-(_+p))*w,s[1]=(f+g)*w,s[2]=(m-x)*w,s[3]=0,s[4]=(f-g)*S,s[5]=(1-(d+p))*S,s[6]=(y+E)*S,s[7]=0,s[8]=(m+x)*T,s[9]=(y-E)*T,s[10]=(1-(d+_))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,o=Fs.set(s[0],s[1],s[2]).length(),r=Fs.set(s[4],s[5],s[6]).length(),a=Fs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),e.x=s[12],e.y=s[13],e.z=s[14],si.copy(this);let c=1/o,h=1/r,u=1/a;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=u,si.elements[9]*=u,si.elements[10]*=u,t.setFromRotationMatrix(si),n.x=o,n.y=r,n.z=a,this}makePerspective(e,t,n,s,o,r,a=Ii){let l=this.elements,c=2*o/(t-e),h=2*o/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),f,m;if(a===Ii)f=-(r+o)/(r-o),m=-2*r*o/(r-o);else if(a===pa)f=-r/(r-o),m=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,o,r,a=Ii){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(r-o),d=(t+e)*c,f=(n+s)*h,m,_;if(a===Ii)m=(r+o)*u,_=-2*u;else if(a===pa)m=o*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Fs=new U,si=new nt,V0=new U(0,0,0),W0=new U(1,1,1),Yi=new U,Lr=new U,Nn=new U,Zu=new nt,ju=new vn,Xn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Kt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ju.setFromEuler(this),this.setFromQuaternion(ju,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var or=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},X0=0,Ku=new U,zs=new vn,wi=new nt,Dr=new U,ko=new U,Y0=new U,q0=new vn,Ju=new U(1,0,0),Qu=new U(0,1,0),ed=new U(0,0,1),td={type:"added"},$0={type:"removed"},Gs={type:"childadded",child:null},Sl={type:"childremoved",child:null},vt=class i extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=Wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new Xn,n=new vn,s=new U(1,1,1);function o(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nt},normalMatrix:{value:new dt}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.multiply(zs),this}rotateOnWorldAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.premultiply(zs),this}rotateX(e){return this.rotateOnAxis(Ju,e)}rotateY(e){return this.rotateOnAxis(Qu,e)}rotateZ(e){return this.rotateOnAxis(ed,e)}translateOnAxis(e,t){return Ku.copy(e).applyQuaternion(this.quaternion),this.position.add(Ku.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ju,e)}translateY(e){return this.translateOnAxis(Qu,e)}translateZ(e){return this.translateOnAxis(ed,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Dr.copy(e):Dr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(ko,Dr,this.up):wi.lookAt(Dr,ko,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(wi),this.quaternion.premultiply(zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(td),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($0),Sl.child=e,this.dispatchEvent(Sl),Sl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(td),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,e,Y0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,q0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];o(e.shapes,u)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(e.materials,this.material[l]));s.material=a}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(o(e.animations,l))}}if(t){let a=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),u=r(e.shapes),d=r(e.skeletons),f=r(e.animations),m=r(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function r(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};vt.DEFAULT_UP=new U(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var oi=new U,Ti=new U,Rl=new U,Si=new U,Vs=new U,Ws=new U,nd=new U,Al=new U,Cl=new U,Pl=new U,Il=new It,Ll=new It,Dl=new It,Ci=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),oi.subVectors(e,t),s.cross(oi);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,n,s,o){oi.subVectors(s,t),Ti.subVectors(n,t),Rl.subVectors(e,t);let r=oi.dot(oi),a=oi.dot(Ti),l=oi.dot(Rl),c=Ti.dot(Ti),h=Ti.dot(Rl),u=r*c-a*a;if(u===0)return o.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,m=(r*h-a*l)*d;return o.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,t,n,s,o,r,a,l){return this.getBarycoord(e,t,n,s,Si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Si.x),l.addScaledVector(r,Si.y),l.addScaledVector(a,Si.z),l)}static getInterpolatedAttribute(e,t,n,s,o,r){return Il.setScalar(0),Ll.setScalar(0),Dl.setScalar(0),Il.fromBufferAttribute(e,t),Ll.fromBufferAttribute(e,n),Dl.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Il,o.x),r.addScaledVector(Ll,o.y),r.addScaledVector(Dl,o.z),r}static isFrontFacing(e,t,n,s){return oi.subVectors(n,t),Ti.subVectors(e,t),oi.cross(Ti).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),oi.cross(Ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,o){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,o)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,o=this.c,r,a;Vs.subVectors(s,n),Ws.subVectors(o,n),Al.subVectors(e,n);let l=Vs.dot(Al),c=Ws.dot(Al);if(l<=0&&c<=0)return t.copy(n);Cl.subVectors(e,s);let h=Vs.dot(Cl),u=Ws.dot(Cl);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return r=l/(l-h),t.copy(n).addScaledVector(Vs,r);Pl.subVectors(e,o);let f=Vs.dot(Pl),m=Ws.dot(Pl);if(m>=0&&f<=m)return t.copy(o);let _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Ws,a);let y=h*m-f*u;if(y<=0&&u-h>=0&&f-m>=0)return nd.subVectors(o,s),a=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(nd,a);let p=1/(y+_+d);return r=_*p,a=d*p,t.copy(n).addScaledVector(Vs,r).addScaledVector(Ws,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ef={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},Hr={h:0,s:0,l:0};function Hl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=_t.workingColorSpace){if(e=Dh(e,1),t=Kt(t,0,1),n=Kt(n,0,1),t===0)this.r=this.g=this.b=n;else{let o=n<=.5?n*(1+t):n+t-n*t,r=2*n-o;this.r=Hl(r,o,e+1/3),this.g=Hl(r,o,e),this.b=Hl(r,o,e-1/3)}return _t.toWorkingColorSpace(this,s),this}setStyle(e,t=Nt){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nt){let n=Ef[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Li(e.r),this.g=Li(e.g),this.b=Li(e.b),this}copyLinearToSRGB(e){return this.r=ro(e.r),this.g=ro(e.g),this.b=ro(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return _t.fromWorkingColorSpace(_n.copy(this),e),Math.round(Kt(_n.r*255,0,255))*65536+Math.round(Kt(_n.g*255,0,255))*256+Math.round(Kt(_n.b*255,0,255))}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.fromWorkingColorSpace(_n.copy(this),t);let n=_n.r,s=_n.g,o=_n.b,r=Math.max(n,s,o),a=Math.min(n,s,o),l,c,h=(a+r)/2;if(a===r)l=0,c=0;else{let u=r-a;switch(c=h<=.5?u/(r+a):u/(2-r-a),r){case n:l=(s-o)/u+(s<o?6:0);break;case s:l=(o-n)/u+2;break;case o:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=_t.workingColorSpace){return _t.fromWorkingColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=Nt){_t.fromWorkingColorSpace(_n.copy(this),e);let t=_n.r,n=_n.g,s=_n.b;return e!==Nt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(qi),this.setHSL(qi.h+e,qi.s+t,qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qi),e.getHSL(Hr);let n=jo(qi.h,Hr.h,t),s=jo(qi.s,Hr.s,t),o=jo(qi.l,Hr.l,t);return this.setHSL(n,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*s,this.g=o[1]*t+o[4]*n+o[7]*s,this.b=o[2]*t+o[5]*n+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new ve;ve.NAMES=Ef;var Z0=0,Pn=class extends Hi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=Wn(),this.name="",this.blending=io,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ec,this.blendDst=tc,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ve(0,0,0),this.blendAlpha=0,this.depthFunc=lo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ou,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ns,this.stencilZFail=Ns,this.stencilZPass=Ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==io&&(n.blending=this.blending),this.side!==gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ec&&(n.blendSrc=this.blendSrc),this.blendDst!==tc&&(n.blendDst=this.blendDst),this.blendEquation!==vs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==lo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ou&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){let r=[];for(let a in o){let l=o[a];delete l.metadata,r.push(l)}return r}if(t){let o=s(e.textures),r=s(e.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},gt=class extends Pn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=rf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Pi=j0();function j0(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let o=new Uint32Array(2048),r=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(c&8388608);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,o[l]=c|h}for(let l=1024;l<2048;++l)o[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)r[l]=l<<23;r[31]=1199570944,r[32]=2147483648;for(let l=33;l<63;++l)r[l]=2147483648+(l-32<<23);r[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:o,exponentTable:r,offsetTable:a}}function K0(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Kt(i,-65504,65504),Pi.floatView[0]=i;let e=Pi.uint32View[0],t=e>>23&511;return Pi.baseTable[t]+((e&8388607)>>Pi.shiftTable[t])}function J0(i){let e=i>>10;return Pi.uint32View[0]=Pi.mantissaTable[Pi.offsetTable[e]+(i&1023)]+Pi.exponentTable[e],Pi.floatView[0]}var _r={toHalfFloat:K0,fromHalfFloat:J0},jt=new U,Nr=new Te,ct=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bc,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Nr.fromBufferAttribute(this,t),Nr.applyMatrix3(e),this.setXY(t,Nr.x,Nr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ai(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ai(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ai(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ai(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ai(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),s=Bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),s=Bt(s,this.array),o=Bt(o,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Bc&&(e.usage=this.usage),e}};var ya=class extends ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var _a=class extends ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var rt=class extends ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},Q0=0,Gn=new nt,Nl=new vt,Xs=new U,Bn=new Sn,Oo=new Sn,ln=new U,it=class i extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=Wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vf(e)?_a:ya)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let o=new dt().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,t,n){return Gn.makeTranslation(e,t,n),this.applyMatrix4(Gn),this}scale(e,t,n){return Gn.makeScale(e,t,n),this.applyMatrix4(Gn),this}lookAt(e){return Nl.lookAt(e),Nl.updateMatrix(),this.applyMatrix4(Nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,o=e.length;s<o;s++){let r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new rt(n,3))}else{for(let n=0,s=t.count;n<s;n++){let o=e[n];t.setXYZ(n,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let o=t[n];Bn.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),t)for(let o=0,r=t.length;o<r;o++){let a=t[o];Oo.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(Bn.min,Oo.min),Bn.expandByPoint(ln),ln.addVectors(Bn.max,Oo.max),Bn.expandByPoint(ln)):(Bn.expandByPoint(Oo.min),Bn.expandByPoint(Oo.max))}Bn.getCenter(n);let s=0;for(let o=0,r=e.count;o<r;o++)ln.fromBufferAttribute(e,o),s=Math.max(s,n.distanceToSquared(ln));if(t)for(let o=0,r=t.length;o<r;o++){let a=t[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ln.fromBufferAttribute(a,c),l&&(Xs.fromBufferAttribute(e,c),ln.add(Xs)),s=Math.max(s,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ct(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new U,l[R]=new U;let c=new U,h=new U,u=new U,d=new Te,f=new Te,m=new Te,_=new U,y=new U;function p(R,b,M){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),d.fromBufferAttribute(o,R),f.fromBufferAttribute(o,b),m.fromBufferAttribute(o,M),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let D=1/(f.x*m.y-m.x*f.y);isFinite(D)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(D),y.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(D),a[R].add(_),a[b].add(_),a[M].add(_),l[R].add(y),l[b].add(y),l[M].add(y))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let R=0,b=E.length;R<b;++R){let M=E[R],D=M.start,O=M.count;for(let F=D,H=D+O;F<H;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let x=new U,g=new U,w=new U,S=new U;function T(R){w.fromBufferAttribute(s,R),S.copy(w);let b=a[R];x.copy(b),x.sub(w.multiplyScalar(w.dot(b))).normalize(),g.crossVectors(S,b);let D=g.dot(l[R])<0?-1:1;r.setXYZW(R,x.x,x.y,x.z,D)}for(let R=0,b=E.length;R<b;++R){let M=E[R],D=M.start,O=M.count;for(let F=D,H=D+O;F<H;F+=3)T(e.getX(F+0)),T(e.getX(F+1)),T(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new U,o=new U,r=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),_=e.getX(d+1),y=e.getX(d+2);s.fromBufferAttribute(t,m),o.fromBufferAttribute(t,_),r.fromBufferAttribute(t,y),h.subVectors(r,o),u.subVectors(s,o),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,y),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(y,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),o.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),h.subVectors(r,o),u.subVectors(s,o),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let _=0,y=l.length;_<y;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new ct(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let o=this.morphAttributes;for(let a in o){let l=[],c=o[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,l=r.length;a<l;a++){let c=r[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},o=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let o=e.morphAttributes;for(let c in o){let h=[],u=o[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,h=r.length;c<h;c++){let u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},id=new nt,ms=new Ni,Br=new Un,sd=new U,Ur=new U,kr=new U,Or=new U,Bl=new U,Fr=new U,od=new U,zr=new U,C=class extends vt{constructor(e=new it,t=new gt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(o&&a){Fr.set(0,0,0);for(let l=0,c=o.length;l<c;l++){let h=a[l],u=o[l];h!==0&&(Bl.fromBufferAttribute(u,e),r?Fr.addScaledVector(Bl,h):Fr.addScaledVector(Bl.sub(t),h))}t.add(Fr)}return t}raycast(e,t){let n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(o),ms.copy(e.ray).recast(e.near),!(Br.containsPoint(ms.origin)===!1&&(ms.intersectSphere(Br,sd)===null||ms.origin.distanceToSquared(sd)>(e.far-e.near)**2))&&(id.copy(o).invert(),ms.copy(e.ray).applyMatrix4(id),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,n){let s,o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,d=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,_=d.length;m<_;m++){let y=d[m],p=r[y.materialIndex],E=Math.max(y.start,f.start),x=Math.min(a.count,Math.min(y.start+y.count,f.start+f.count));for(let g=E,w=x;g<w;g+=3){let S=a.getX(g),T=a.getX(g+1),R=a.getX(g+2);s=Gr(this,p,e,n,c,h,u,S,T,R),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let y=m,p=_;y<p;y+=3){let E=a.getX(y),x=a.getX(y+1),g=a.getX(y+2);s=Gr(this,r,e,n,c,h,u,E,x,g),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,_=d.length;m<_;m++){let y=d[m],p=r[y.materialIndex],E=Math.max(y.start,f.start),x=Math.min(l.count,Math.min(y.start+y.count,f.start+f.count));for(let g=E,w=x;g<w;g+=3){let S=g,T=g+1,R=g+2;s=Gr(this,p,e,n,c,h,u,S,T,R),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let y=m,p=_;y<p;y+=3){let E=y,x=y+1,g=y+2;s=Gr(this,r,e,n,c,h,u,E,x,g),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}}};function em(i,e,t,n,s,o,r,a){let l;if(e.side===$t?l=n.intersectTriangle(r,o,s,!0,a):l=n.intersectTriangle(s,o,r,e.side===gi,a),l===null)return null;zr.copy(a),zr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(zr);return c<t.near||c>t.far?null:{distance:c,point:zr.clone(),object:i}}function Gr(i,e,t,n,s,o,r,a,l,c){i.getVertexPosition(a,Ur),i.getVertexPosition(l,kr),i.getVertexPosition(c,Or);let h=em(i,e,t,n,Ur,kr,Or,od);if(h){let u=new U;Ci.getBarycoord(od,Ur,kr,Or,u),s&&(h.uv=Ci.getInterpolatedAttribute(s,a,l,c,u,new Te)),o&&(h.uv1=Ci.getInterpolatedAttribute(o,a,l,c,u,new Te)),r&&(h.normal=Ci.getInterpolatedAttribute(r,a,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new U,materialIndex:0};Ci.getNormal(Ur,kr,Or,d.normal),h.face=d,h.barycoord=u}return h}var Qe=class i extends it{constructor(e=1,t=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};let a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,r,o,0),m("z","y","x",1,-1,n,t,-e,r,o,1),m("x","z","y",1,1,e,n,t,s,r,2),m("x","z","y",1,-1,e,n,-t,s,r,3),m("x","y","z",1,-1,e,t,n,s,o,4),m("x","y","z",-1,-1,e,t,-n,s,o,5),this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(u,2));function m(_,y,p,E,x,g,w,S,T,R,b){let M=g/T,D=w/R,O=g/2,F=w/2,H=S/2,V=T+1,N=R+1,Q=0,W=0,Z=new U;for(let ae=0;ae<N;ae++){let ce=ae*D-F;for(let ne=0;ne<V;ne++){let pe=ne*M-O;Z[_]=pe*E,Z[y]=ce*x,Z[p]=H,c.push(Z.x,Z.y,Z.z),Z[_]=0,Z[y]=0,Z[p]=S>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(ne/T),u.push(1-ae/R),Q+=1}}for(let ae=0;ae<R;ae++)for(let ce=0;ce<T;ce++){let ne=d+ce+V*ae,pe=d+ce+V*(ae+1),X=d+(ce+1)+V*(ae+1),oe=d+(ce+1)+V*ae;l.push(ne,pe,oe),l.push(pe,X,oe),W+=6}a.addGroup(f,W,b),f+=W,d+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function yo(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function wn(i){let e={};for(let t=0;t<i.length;t++){let n=yo(i[t]);for(let s in n)e[s]=n[s]}return e}function tm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Mf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}var os={clone:yo,merge:wn},nm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,im=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bt=class extends Pn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nm,this.fragmentShader=im,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yo(e.uniforms),this.uniformsGroups=tm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},xa=class extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=Ii}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},$i=new U,rd=new Te,ad=new Te,en=class extends xa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=go*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(oo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return go*2*Math.atan(Math.tan(oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($i.x,$i.y).multiplyScalar(-e/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($i.x,$i.y).multiplyScalar(-e/$i.z)}getViewSize(e,t){return this.getViewBounds(e,rd,ad),t.subVectors(ad,rd)}setViewOffset(e,t,n,s,o,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(oo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,o=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,t-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}let a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ys=-90,qs=1,Fc=class extends vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(Ys,qs,e,t);s.layers=this.layers,this.add(s);let o=new en(Ys,qs,e,t);o.layers=this.layers,this.add(o);let r=new en(Ys,qs,e,t);r.layers=this.layers,this.add(r);let a=new en(Ys,qs,e,t);a.layers=this.layers,this.add(a);let l=new en(Ys,qs,e,t);l.layers=this.layers,this.add(l);let c=new en(Ys,qs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,o,r,a,l]=t;for(let c of t)this.remove(c);if(e===Ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===pa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,r,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,o),e.setRenderTarget(n,1,s),e.render(t,r),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},va=class extends cn{constructor(e,t,n,s,o,r,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:co,super(e,t,n,s,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zc=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new va(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:qt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qe(5,5,5),o=new bt({name:"CubemapFromEquirect",uniforms:yo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$t,blending:mi});o.uniforms.tEquirect.value=t;let r=new C(s,o),a=t.minFilter;return t.minFilter===ci&&(t.minFilter=qt),new Fc(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,n,s){let o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(o)}},Ul=new U,sm=new U,om=new dt,ri=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ul.subVectors(n,t).cross(sm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ul),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||om.getNormalMatrix(e),s=this.coplanarPoint(Ul).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},gs=new Un,Vr=new U,rr=class{constructor(e=new ri,t=new ri,n=new ri,s=new ri,o=new ri,r=new ri){this.planes=[e,t,n,s,o,r]}set(e,t,n,s,o,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ii){let n=this.planes,s=e.elements,o=s[0],r=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],m=s[9],_=s[10],y=s[11],p=s[12],E=s[13],x=s[14],g=s[15];if(n[0].setComponents(l-o,d-c,y-f,g-p).normalize(),n[1].setComponents(l+o,d+c,y+f,g+p).normalize(),n[2].setComponents(l+r,d+h,y+m,g+E).normalize(),n[3].setComponents(l-r,d-h,y-m,g-E).normalize(),n[4].setComponents(l-a,d-u,y-_,g-x).normalize(),t===Ii)n[5].setComponents(l+a,d+u,y+_,g+x).normalize();else if(t===pa)n[5].setComponents(a,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){return gs.center.set(0,0,0),gs.radius=.7071067811865476,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Vr.x=s.normal.x>0?e.max.x:e.min.x,Vr.y=s.normal.y>0?e.max.y:e.min.y,Vr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Vr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function bf(){let i=null,e=!1,t=null,n=null;function s(o,r){t(o,r),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){i=o}}}function rm(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],_=u[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let _=u[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}var Mt=class i extends it{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let o=e/2,r=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],m=[],_=[],y=[];for(let p=0;p<h;p++){let E=p*d-r;for(let x=0;x<c;x++){let g=x*u-o;m.push(g,-E,0),_.push(0,0,1),y.push(x/a),y.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<a;E++){let x=E+c*p,g=E+c*(p+1),w=E+1+c*(p+1),S=E+1+c*p;f.push(x,g,S),f.push(g,w,S)}this.setIndex(f),this.setAttribute("position",new rt(m,3)),this.setAttribute("normal",new rt(_,3)),this.setAttribute("uv",new rt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},am=`#ifdef USE_ALPHAHASH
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
#endif`,cm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,um=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fm=`#ifdef USE_AOMAP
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
#endif`,pm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mm=`#ifdef USE_BATCHING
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
#endif`,gm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ym=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_m=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vm=`#ifdef USE_IRIDESCENCE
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
#endif`,Em=`#ifdef USE_BUMPMAP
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
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Am=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Cm=`#if defined( USE_COLOR_ALPHA )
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
} // validated`,Im=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Lm=`vec3 transformedNormal = objectNormal;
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
#endif`,Dm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Um="gl_FragColor = linearToOutputTexel( gl_FragColor );",km=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Om=`#ifdef USE_ENVMAP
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
#endif`,Fm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ym=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$m=`#ifdef USE_GRADIENTMAP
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
}`,Zm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jm=`uniform bool receiveShadow;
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
#endif`,Qm=`#ifdef USE_ENVMAP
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
#endif`,eg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ng=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sg=`PhysicalMaterial material;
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
#endif`,og=`struct PhysicalMaterial {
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
}`,rg=`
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
#endif`,ag=`#if defined( RE_IndirectDiffuse )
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
#endif`,lg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ug=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gg=`#if defined( USE_POINTS_UV )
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
#endif`,yg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_g=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Eg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mg=`#ifdef USE_MORPHTARGETS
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
#endif`,bg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ag=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cg=`#ifdef USE_NORMALMAP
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
#endif`,Pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ig=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ng=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ug=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Og=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xg=`float getShadowMask() {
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
}`,Yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qg=`#ifdef USE_SKINNING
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
#endif`,$g=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zg=`#ifdef USE_SKINNING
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
#endif`,jg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ey=`#ifdef USE_TRANSMISSION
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
#endif`,ty=`#ifdef USE_TRANSMISSION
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
#endif`,ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ry=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ay=`uniform sampler2D t2D;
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
}`,ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dy=`#include <common>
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
}`,fy=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,py=`#define DISTANCE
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
}`,my=`#define DISTANCE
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
}`,gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_y=`uniform float scale;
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
}`,xy=`uniform vec3 diffuse;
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
}`,vy=`#include <common>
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
}`,Ey=`uniform vec3 diffuse;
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
}`,My=`#define LAMBERT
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
}`,by=`#define LAMBERT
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
}`,wy=`#define MATCAP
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
}`,Ty=`#define MATCAP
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
}`,Sy=`#define NORMAL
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
}`,Ry=`#define NORMAL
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
}`,Ay=`#define PHONG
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
}`,Cy=`#define PHONG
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
}`,Py=`#define STANDARD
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
}`,Iy=`#define STANDARD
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
}`,Ly=`#define TOON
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
}`,Dy=`#define TOON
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
}`,Hy=`uniform float size;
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
}`,Ny=`uniform vec3 diffuse;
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
}`,By=`#include <common>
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
}`,Uy=`uniform vec3 color;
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
}`,ky=`uniform float rotation;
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
}`,Oy=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:am,alphahash_pars_fragment:lm,alphamap_fragment:cm,alphamap_pars_fragment:hm,alphatest_fragment:um,alphatest_pars_fragment:dm,aomap_fragment:fm,aomap_pars_fragment:pm,batching_pars_vertex:mm,batching_vertex:gm,begin_vertex:ym,beginnormal_vertex:_m,bsdfs:xm,iridescence_fragment:vm,bumpmap_pars_fragment:Em,clipping_planes_fragment:Mm,clipping_planes_pars_fragment:bm,clipping_planes_pars_vertex:wm,clipping_planes_vertex:Tm,color_fragment:Sm,color_pars_fragment:Rm,color_pars_vertex:Am,color_vertex:Cm,common:Pm,cube_uv_reflection_fragment:Im,defaultnormal_vertex:Lm,displacementmap_pars_vertex:Dm,displacementmap_vertex:Hm,emissivemap_fragment:Nm,emissivemap_pars_fragment:Bm,colorspace_fragment:Um,colorspace_pars_fragment:km,envmap_fragment:Om,envmap_common_pars_fragment:Fm,envmap_pars_fragment:zm,envmap_pars_vertex:Gm,envmap_physical_pars_fragment:Qm,envmap_vertex:Vm,fog_vertex:Wm,fog_pars_vertex:Xm,fog_fragment:Ym,fog_pars_fragment:qm,gradientmap_pars_fragment:$m,lightmap_pars_fragment:Zm,lights_lambert_fragment:jm,lights_lambert_pars_fragment:Km,lights_pars_begin:Jm,lights_toon_fragment:eg,lights_toon_pars_fragment:tg,lights_phong_fragment:ng,lights_phong_pars_fragment:ig,lights_physical_fragment:sg,lights_physical_pars_fragment:og,lights_fragment_begin:rg,lights_fragment_maps:ag,lights_fragment_end:lg,logdepthbuf_fragment:cg,logdepthbuf_pars_fragment:hg,logdepthbuf_pars_vertex:ug,logdepthbuf_vertex:dg,map_fragment:fg,map_pars_fragment:pg,map_particle_fragment:mg,map_particle_pars_fragment:gg,metalnessmap_fragment:yg,metalnessmap_pars_fragment:_g,morphinstance_vertex:xg,morphcolor_vertex:vg,morphnormal_vertex:Eg,morphtarget_pars_vertex:Mg,morphtarget_vertex:bg,normal_fragment_begin:wg,normal_fragment_maps:Tg,normal_pars_fragment:Sg,normal_pars_vertex:Rg,normal_vertex:Ag,normalmap_pars_fragment:Cg,clearcoat_normal_fragment_begin:Pg,clearcoat_normal_fragment_maps:Ig,clearcoat_pars_fragment:Lg,iridescence_pars_fragment:Dg,opaque_fragment:Hg,packing:Ng,premultiplied_alpha_fragment:Bg,project_vertex:Ug,dithering_fragment:kg,dithering_pars_fragment:Og,roughnessmap_fragment:Fg,roughnessmap_pars_fragment:zg,shadowmap_pars_fragment:Gg,shadowmap_pars_vertex:Vg,shadowmap_vertex:Wg,shadowmask_pars_fragment:Xg,skinbase_vertex:Yg,skinning_pars_vertex:qg,skinning_vertex:$g,skinnormal_vertex:Zg,specularmap_fragment:jg,specularmap_pars_fragment:Kg,tonemapping_fragment:Jg,tonemapping_pars_fragment:Qg,transmission_fragment:ey,transmission_pars_fragment:ty,uv_pars_fragment:ny,uv_pars_vertex:iy,uv_vertex:sy,worldpos_vertex:oy,background_vert:ry,background_frag:ay,backgroundCube_vert:ly,backgroundCube_frag:cy,cube_vert:hy,cube_frag:uy,depth_vert:dy,depth_frag:fy,distanceRGBA_vert:py,distanceRGBA_frag:my,equirect_vert:gy,equirect_frag:yy,linedashed_vert:_y,linedashed_frag:xy,meshbasic_vert:vy,meshbasic_frag:Ey,meshlambert_vert:My,meshlambert_frag:by,meshmatcap_vert:wy,meshmatcap_frag:Ty,meshnormal_vert:Sy,meshnormal_frag:Ry,meshphong_vert:Ay,meshphong_frag:Cy,meshphysical_vert:Py,meshphysical_frag:Iy,meshtoon_vert:Ly,meshtoon_frag:Dy,points_vert:Hy,points_frag:Ny,shadow_vert:By,shadow_frag:Uy,sprite_vert:ky,sprite_frag:Oy},ze={common:{diffuse:{value:new ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new ve(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},pi={basic:{uniforms:wn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:wn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new ve(0)}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:wn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new ve(0)},specular:{value:new ve(1118481)},shininess:{value:30}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:wn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:wn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new ve(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:wn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:wn([ze.points,ze.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:wn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:wn([ze.common,ze.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:wn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:wn([ze.sprite,ze.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distanceRGBA:{uniforms:wn([ze.common,ze.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distanceRGBA_vert,fragmentShader:pt.distanceRGBA_frag},shadow:{uniforms:wn([ze.lights,ze.fog,{color:{value:new ve(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};pi.physical={uniforms:wn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new ve(0)},specularColor:{value:new ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var Wr={r:0,b:0,g:0},ys=new Xn,Fy=new nt;function zy(i,e,t,n,s,o,r){let a=new ve(0),l=o===!0?0:1,c,h,u=null,d=0,f=null;function m(E){let x=E.isScene===!0?E.background:null;return x&&x.isTexture&&(x=(E.backgroundBlurriness>0?t:e).get(x)),x}function _(E){let x=!1,g=m(E);g===null?p(a,l):g&&g.isColor&&(p(g,1),x=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(E,x){let g=m(x);g&&(g.isCubeTexture||g.mapping===$a)?(h===void 0&&(h=new C(new Qe(1,1,1),new bt({name:"BackgroundCubeMaterial",uniforms:yo(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ys.copy(x.backgroundRotation),ys.x*=-1,ys.y*=-1,ys.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),h.material.uniforms.envMap.value=g,h.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Fy.makeRotationFromEuler(ys)),h.material.toneMapped=_t.getTransfer(g.colorSpace)!==Ht,(u!==g||d!==g.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=g,d=g.version,f=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new C(new Mt(2,2),new bt({name:"BackgroundMaterial",uniforms:yo(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=_t.getTransfer(g.colorSpace)!==Ht,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||d!==g.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=g,d=g.version,f=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function p(E,x){E.getRGB(Wr,Mf(i)),n.buffers.color.setClear(Wr.r,Wr.g,Wr.b,x,r)}return{getClearColor:function(){return a},setClearColor:function(E,x=1){a.set(E),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,p(a,l)},render:_,addToRenderList:y}}function Gy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),o=s,r=!1;function a(M,D,O,F,H){let V=!1,N=u(F,O,D);o!==N&&(o=N,c(o.object)),V=f(M,F,O,H),V&&m(M,F,O,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(V||r)&&(r=!1,g(M,D,O,F),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,D,O){let F=O.wireframe===!0,H=n[M.id];H===void 0&&(H={},n[M.id]=H);let V=H[D.id];V===void 0&&(V={},H[D.id]=V);let N=V[F];return N===void 0&&(N=d(l()),V[F]=N),N}function d(M){let D=[],O=[],F=[];for(let H=0;H<t;H++)D[H]=0,O[H]=0,F[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:O,attributeDivisors:F,object:M,attributes:{},index:null}}function f(M,D,O,F){let H=o.attributes,V=D.attributes,N=0,Q=O.getAttributes();for(let W in Q)if(Q[W].location>=0){let ae=H[W],ce=V[W];if(ce===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(ce=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(ce=M.instanceColor)),ae===void 0||ae.attribute!==ce||ce&&ae.data!==ce.data)return!0;N++}return o.attributesNum!==N||o.index!==F}function m(M,D,O,F){let H={},V=D.attributes,N=0,Q=O.getAttributes();for(let W in Q)if(Q[W].location>=0){let ae=V[W];ae===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(ae=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(ae=M.instanceColor));let ce={};ce.attribute=ae,ae&&ae.data&&(ce.data=ae.data),H[W]=ce,N++}o.attributes=H,o.attributesNum=N,o.index=F}function _(){let M=o.newAttributes;for(let D=0,O=M.length;D<O;D++)M[D]=0}function y(M){p(M,0)}function p(M,D){let O=o.newAttributes,F=o.enabledAttributes,H=o.attributeDivisors;O[M]=1,F[M]===0&&(i.enableVertexAttribArray(M),F[M]=1),H[M]!==D&&(i.vertexAttribDivisor(M,D),H[M]=D)}function E(){let M=o.newAttributes,D=o.enabledAttributes;for(let O=0,F=D.length;O<F;O++)D[O]!==M[O]&&(i.disableVertexAttribArray(O),D[O]=0)}function x(M,D,O,F,H,V,N){N===!0?i.vertexAttribIPointer(M,D,O,H,V):i.vertexAttribPointer(M,D,O,F,H,V)}function g(M,D,O,F){_();let H=F.attributes,V=O.getAttributes(),N=D.defaultAttributeValues;for(let Q in V){let W=V[Q];if(W.location>=0){let Z=H[Q];if(Z===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(Z=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(Z=M.instanceColor)),Z!==void 0){let ae=Z.normalized,ce=Z.itemSize,ne=e.get(Z);if(ne===void 0)continue;let pe=ne.buffer,X=ne.type,oe=ne.bytesPerElement,v=X===i.INT||X===i.UNSIGNED_INT||Z.gpuType===Sh;if(Z.isInterleavedBufferAttribute){let A=Z.data,B=A.stride,G=Z.offset;if(A.isInstancedInterleavedBuffer){for(let q=0;q<W.locationSize;q++)p(W.location+q,A.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=A.meshPerAttribute*A.count)}else for(let q=0;q<W.locationSize;q++)y(W.location+q);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let q=0;q<W.locationSize;q++)x(W.location+q,ce/W.locationSize,X,ae,B*oe,(G+ce/W.locationSize*q)*oe,v)}else{if(Z.isInstancedBufferAttribute){for(let A=0;A<W.locationSize;A++)p(W.location+A,Z.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let A=0;A<W.locationSize;A++)y(W.location+A);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let A=0;A<W.locationSize;A++)x(W.location+A,ce/W.locationSize,X,ae,ce*oe,ce/W.locationSize*A*oe,v)}}else if(N!==void 0){let ae=N[Q];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(W.location,ae);break;case 3:i.vertexAttrib3fv(W.location,ae);break;case 4:i.vertexAttrib4fv(W.location,ae);break;default:i.vertexAttrib1fv(W.location,ae)}}}}E()}function w(){R();for(let M in n){let D=n[M];for(let O in D){let F=D[O];for(let H in F)h(F[H].object),delete F[H];delete D[O]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;let D=n[M.id];for(let O in D){let F=D[O];for(let H in F)h(F[H].object),delete F[H];delete D[O]}delete n[M.id]}function T(M){for(let D in n){let O=n[D];if(O[M.id]===void 0)continue;let F=O[M.id];for(let H in F)h(F[H].object),delete F[H];delete O[M.id]}}function R(){b(),r=!0,o!==s&&(o=s,c(o.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:y,disableUnusedAttributes:E}}function Vy(i,e,t){let n;function s(c){n=c}function o(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function r(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)r(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*d[_];t.update(m,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Wy(i,e,t,n){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(T){return!(T!==Vn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let R=T===un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Di&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Tn&&!R)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:y,maxAttributes:p,maxVertexUniforms:E,maxVaryings:x,maxFragmentUniforms:g,vertexTextures:w,maxSamples:S}}function Xy(i){let e=this,t=null,n=0,s=!1,o=!1,r=new ri,a=new dt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,_=u.clipIntersection,y=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||o&&!y)o?h(null):c();else{let E=o?0:n,x=E*4,g=p.clippingState||null;l.value=g,g=h(m,d,x,f);for(let w=0;w!==x;++w)g[w]=t[w];p.clippingState=g,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let _=u!==null?u.length:0,y=null;if(_!==0){if(y=l.value,m!==!0||y===null){let p=f+_*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(y===null||y.length<p)&&(y=new Float32Array(p));for(let x=0,g=f;x!==_;++x,g+=4)r.copy(u[x]).applyMatrix4(E,a),r.normal.toArray(y,g),y[g+3]=r.constant}l.value=y,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,y}}function Yy(i){let e=new WeakMap;function t(r,a){return a===tr?r.mapping=co:a===cc&&(r.mapping=ho),r}function n(r){if(r&&r.isTexture){let a=r.mapping;if(a===tr||a===cc)if(e.has(r)){let l=e.get(r).texture;return t(l,r.mapping)}else{let l=r.image;if(l&&l.height>0){let c=new zc(l.height);return c.fromEquirectangularTexture(i,r),e.set(r,c),r.addEventListener("dispose",s),t(c.texture,r.mapping)}else return null}}return r}function s(r){let a=r.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function o(){e=new WeakMap}return{get:n,dispose:o}}var Ji=class extends xa{constructor(e=-1,t=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=n-e,r=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},to=4,ld=[.125,.215,.35,.446,.526,.582],Es=20,kl=new Ji,cd=new ve,Ol=null,Fl=0,zl=0,Gl=!1,xs=(1+Math.sqrt(5))/2,$s=1/xs,hd=[new U(-xs,$s,0),new U(xs,$s,0),new U(-$s,0,xs),new U($s,0,xs),new U(0,xs,-$s),new U(0,xs,$s),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],_o=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Ol=this._renderer.getRenderTarget(),Fl=this._renderer.getActiveCubeFace(),zl=this._renderer.getActiveMipmapLevel(),Gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,n,s,o),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ol,Fl,zl),this._renderer.xr.enabled=Gl,e.scissorTest=!1,Xr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===co||e.mapping===ho?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ol=this._renderer.getRenderTarget(),Fl=this._renderer.getActiveCubeFace(),zl=this._renderer.getActiveMipmapLevel(),Gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:qt,minFilter:qt,generateMipmaps:!1,type:un,format:Vn,colorSpace:dn,depthBuffer:!1},s=ud(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ud(e,t,n);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qy(o)),this._blurMaterial=$y(o,e,t)}return s}_compileMaterial(e){let t=new C(this._lodPlanes[0],e);this._renderer.compile(t,kl)}_sceneToCubeUV(e,t,n,s){let a=new en(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(cd),h.toneMapping=Ki,h.autoClear=!1;let f=new gt({name:"PMREM.Background",side:$t,depthWrite:!1,depthTest:!1}),m=new C(new Qe,f),_=!1,y=e.background;y?y.isColor&&(f.color.copy(y),e.background=null,_=!0):(f.color.copy(cd),_=!0);for(let p=0;p<6;p++){let E=p%3;E===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):E===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let x=this._cubeSize;Xr(s,E*x,p>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(m,a),h.render(e,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===co||e.mapping===ho;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=fd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=dd());let o=s?this._cubemapMaterial:this._equirectMaterial,r=new C(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;let l=this._cubeSize;Xr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(r,kl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let o=1;o<s;o++){let r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=hd[(s-o-1)%hd.length];this._blur(e,o-1,o,r,a)}t.autoClear=n}_blur(e,t,n,s,o){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,s,"latitudinal",o),this._halfBlur(r,e,n,n,s,"longitudinal",o)}_halfBlur(e,t,n,s,o,r,a){let l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new C(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*Es-1),_=o/m,y=isFinite(o)?1+Math.floor(h*_):Es;y>Es&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Es}`);let p=[],E=0;for(let T=0;T<Es;++T){let R=T/_,b=Math.exp(-R*R/2);p.push(b),T===0?E+=b:T<y&&(E+=2*b)}for(let T=0;T<p.length;T++)p[T]=p[T]/E;d.envMap.value=e.texture,d.samples.value=y,d.weights.value=p,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:x}=this;d.dTheta.value=m,d.mipInt.value=x-n;let g=this._sizeLods[s],w=3*g*(s>x-to?s-x+to:0),S=4*(this._cubeSize-g);Xr(t,w,S,3*g,2*g),l.setRenderTarget(t),l.render(u,kl)}};function qy(i){let e=[],t=[],n=[],s=i,o=i-to+1+ld.length;for(let r=0;r<o;r++){let a=Math.pow(2,s);t.push(a);let l=1/a;r>i-to?l=ld[r-i+to-1]:r===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,_=3,y=2,p=1,E=new Float32Array(_*m*f),x=new Float32Array(y*m*f),g=new Float32Array(p*m*f);for(let S=0;S<f;S++){let T=S%3*2/3-1,R=S>2?0:-1,b=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];E.set(b,_*m*S),x.set(d,y*m*S);let M=[S,S,S,S,S,S];g.set(M,p*m*S)}let w=new it;w.setAttribute("position",new ct(E,_)),w.setAttribute("uv",new ct(x,y)),w.setAttribute("faceIndex",new ct(g,p)),e.push(w),s>to&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ud(i,e,t){let n=new gn(i,e,t);return n.texture.mapping=$a,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function $y(i,e,t){let n=new Float32Array(Es),s=new U(0,1,0);return new bt({name:"SphericalGaussianBlur",defines:{n:Es,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Hh(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function dd(){return new bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hh(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function fd(){return new bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Hh(){return`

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
	`}function Zy(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===tr||l===cc,h=l===co||l===ho;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new _o(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new _o(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function o(a){let l=a.target;l.removeEventListener("dispose",o);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function jy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&qo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ky(i,e,t,n){let s={},o=new WeakMap;function r(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);for(let m in d.morphAttributes){let _=d.morphAttributes[m];for(let y=0,p=_.length;y<p;y++)e.remove(_[y])}d.removeEventListener("dispose",r),delete s[d.id];let f=o.get(d);f&&(e.remove(f),o.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let m in d)e.update(d[m],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let _=f[m];for(let y=0,p=_.length;y<p;y++)e.update(_[y],i.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,m=u.attributes.position,_=0;if(f!==null){let E=f.array;_=f.version;for(let x=0,g=E.length;x<g;x+=3){let w=E[x+0],S=E[x+1],T=E[x+2];d.push(w,S,S,T,T,w)}}else if(m!==void 0){let E=m.array;_=m.version;for(let x=0,g=E.length/3-1;x<g;x+=3){let w=x+0,S=x+1,T=x+2;d.push(w,S,S,T,T,w)}}else return;let y=new(vf(d)?_a:ya)(d,1);y.version=_;let p=o.get(u);p&&e.remove(p),o.set(u,y)}function h(u){let d=o.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return o.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Jy(i,e,t){let n;function s(d){n=d}let o,r;function a(d){o=d.type,r=d.bytesPerElement}function l(d,f){i.drawElements(n,f,o,d*r),t.update(f,n,1)}function c(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,o,d*r,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,d,0,m);let y=0;for(let p=0;p<m;p++)y+=f[p];t.update(y,n,1)}function u(d,f,m,_){if(m===0)return;let y=e.get("WEBGL_multi_draw");if(y===null)for(let p=0;p<d.length;p++)c(d[p]/r,f[p],_[p]);else{y.multiDrawElementsInstancedWEBGL(n,f,0,o,d,0,_,0,m);let p=0;for(let E=0;E<m;E++)p+=f[E]*_[E];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Qy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=a*(o/3);break;case i.LINES:t.lines+=a*(o/2);break;case i.LINE_STRIP:t.lines+=a*(o-1);break;case i.LINE_LOOP:t.lines+=a*o;break;case i.POINTS:t.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function e_(i,e,t){let n=new WeakMap,s=new It;function o(r,a,l){let c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let b=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,y=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],x=0;f===!0&&(x=1),m===!0&&(x=2),_===!0&&(x=3);let g=a.attributes.position.count*x,w=1;g>e.maxTextureSize&&(w=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let S=new Float32Array(g*w*4*u),T=new ga(S,g,w,u);T.type=Tn,T.needsUpdate=!0;let R=x*4;for(let M=0;M<u;M++){let D=y[M],O=p[M],F=E[M],H=g*w*4*M;for(let V=0;V<D.count;V++){let N=V*R;f===!0&&(s.fromBufferAttribute(D,V),S[H+N+0]=s.x,S[H+N+1]=s.y,S[H+N+2]=s.z,S[H+N+3]=0),m===!0&&(s.fromBufferAttribute(O,V),S[H+N+4]=s.x,S[H+N+5]=s.y,S[H+N+6]=s.z,S[H+N+7]=0),_===!0&&(s.fromBufferAttribute(F,V),S[H+N+8]=s.x,S[H+N+9]=s.y,S[H+N+10]=s.z,S[H+N+11]=F.itemSize===4?s.w:1)}}d={count:u,texture:T,size:new Te(g,w)},n.set(a,d),a.addEventListener("dispose",b)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:o}}function t_(i,e,t,n){let s=new WeakMap;function o(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function r(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:r}}var Ea=class extends cn{constructor(e,t,n,s,o,r,a,l,c,h=so){if(h!==so&&h!==fo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===so&&(n=Ms),n===void 0&&h===fo&&(n=uo),super(null,s,o,r,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:xn,this.minFilter=l!==void 0?l:xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},wf=new cn,pd=new Ea(1,1),Tf=new ga,Sf=new Oc,Rf=new va,md=[],gd=[],yd=new Float32Array(16),_d=new Float32Array(9),xd=new Float32Array(4);function So(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,o=md[s];if(o===void 0&&(o=new Float32Array(s),md[s]=o),e!==0){n.toArray(o,0);for(let r=1,a=0;r!==e;++r)a+=t,i[r].toArray(o,a)}return o}function tn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function nn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ka(i,e){let t=gd[e];t===void 0&&(t=new Int32Array(e),gd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function n_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function i_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2fv(this.addr,e),nn(t,e)}}function s_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;i.uniform3fv(this.addr,e),nn(t,e)}}function o_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4fv(this.addr,e),nn(t,e)}}function r_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;xd.set(n),i.uniformMatrix2fv(this.addr,!1,xd),nn(t,n)}}function a_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;_d.set(n),i.uniformMatrix3fv(this.addr,!1,_d),nn(t,n)}}function l_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;yd.set(n),i.uniformMatrix4fv(this.addr,!1,yd),nn(t,n)}}function c_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function h_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2iv(this.addr,e),nn(t,e)}}function u_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3iv(this.addr,e),nn(t,e)}}function d_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4iv(this.addr,e),nn(t,e)}}function f_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function p_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2uiv(this.addr,e),nn(t,e)}}function m_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3uiv(this.addr,e),nn(t,e)}}function g_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4uiv(this.addr,e),nn(t,e)}}function y_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(pd.compareFunction=xf,o=pd):o=wf,t.setTexture2D(e||o,s)}function __(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Sf,s)}function x_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Rf,s)}function v_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Tf,s)}function E_(i){switch(i){case 5126:return n_;case 35664:return i_;case 35665:return s_;case 35666:return o_;case 35674:return r_;case 35675:return a_;case 35676:return l_;case 5124:case 35670:return c_;case 35667:case 35671:return h_;case 35668:case 35672:return u_;case 35669:case 35673:return d_;case 5125:return f_;case 36294:return p_;case 36295:return m_;case 36296:return g_;case 35678:case 36198:case 36298:case 36306:case 35682:return y_;case 35679:case 36299:case 36307:return __;case 35680:case 36300:case 36308:case 36293:return x_;case 36289:case 36303:case 36311:case 36292:return v_}}function M_(i,e){i.uniform1fv(this.addr,e)}function b_(i,e){let t=So(e,this.size,2);i.uniform2fv(this.addr,t)}function w_(i,e){let t=So(e,this.size,3);i.uniform3fv(this.addr,t)}function T_(i,e){let t=So(e,this.size,4);i.uniform4fv(this.addr,t)}function S_(i,e){let t=So(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function R_(i,e){let t=So(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function A_(i,e){let t=So(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function C_(i,e){i.uniform1iv(this.addr,e)}function P_(i,e){i.uniform2iv(this.addr,e)}function I_(i,e){i.uniform3iv(this.addr,e)}function L_(i,e){i.uniform4iv(this.addr,e)}function D_(i,e){i.uniform1uiv(this.addr,e)}function H_(i,e){i.uniform2uiv(this.addr,e)}function N_(i,e){i.uniform3uiv(this.addr,e)}function B_(i,e){i.uniform4uiv(this.addr,e)}function U_(i,e,t){let n=this.cache,s=e.length,o=Ka(t,s);tn(n,o)||(i.uniform1iv(this.addr,o),nn(n,o));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||wf,o[r])}function k_(i,e,t){let n=this.cache,s=e.length,o=Ka(t,s);tn(n,o)||(i.uniform1iv(this.addr,o),nn(n,o));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Sf,o[r])}function O_(i,e,t){let n=this.cache,s=e.length,o=Ka(t,s);tn(n,o)||(i.uniform1iv(this.addr,o),nn(n,o));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||Rf,o[r])}function F_(i,e,t){let n=this.cache,s=e.length,o=Ka(t,s);tn(n,o)||(i.uniform1iv(this.addr,o),nn(n,o));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Tf,o[r])}function z_(i){switch(i){case 5126:return M_;case 35664:return b_;case 35665:return w_;case 35666:return T_;case 35674:return S_;case 35675:return R_;case 35676:return A_;case 5124:case 35670:return C_;case 35667:case 35671:return P_;case 35668:case 35672:return I_;case 35669:case 35673:return L_;case 5125:return D_;case 36294:return H_;case 36295:return N_;case 36296:return B_;case 35678:case 36198:case 36298:case 36306:case 35682:return U_;case 35679:case 36299:case 36307:return k_;case 35680:case 36300:case 36308:case 36293:return O_;case 36289:case 36303:case 36311:case 36292:return F_}}var Gc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=E_(t.type)}},Vc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=z_(t.type)}},Wc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let o=0,r=s.length;o!==r;++o){let a=s[o];a.setValue(e,t[a.id],n)}}},Vl=/(\w+)(\])?(\[|\.)?/g;function vd(i,e){i.seq.push(e),i.map[e.id]=e}function G_(i,e,t){let n=i.name,s=n.length;for(Vl.lastIndex=0;;){let o=Vl.exec(n),r=Vl.lastIndex,a=o[1],l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){vd(t,c===void 0?new Gc(a,i,e):new Vc(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Wc(a),vd(t,u)),t=u}}}var ao=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let o=e.getActiveUniform(t,s),r=e.getUniformLocation(t,o.name);G_(o,r,this)}}setValue(e,t,n,s){let o=this.map[t];o!==void 0&&o.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let o=0,r=t.length;o!==r;++o){let a=t[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,o=e.length;s!==o;++s){let r=e[s];r.id in t&&n.push(r)}return n}};function Ed(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var V_=37297,W_=0;function X_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let r=s;r<o;r++){let a=r+1;n.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return n.join(`
`)}var Md=new dt;function Y_(i){_t._getMatrix(Md,_t.workingColorSpace,i);let e=`mat3( ${Md.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(i)){case ja:return[e,"LinearTransferOETF"];case Ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function bd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let r=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+X_(i.getShaderSource(e),r)}else return s}function q_(i,e){let t=Y_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function $_(i,e){let t;switch(e){case vh:t="Linear";break;case Eh:t="Reinhard";break;case Mh:t="Cineon";break;case bh:t="ACESFilmic";break;case gr:t="AgX";break;case wh:t="Neutral";break;case a0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Yr=new U;function Z_(){_t.getLuminanceCoefficients(Yr);let i=Yr.x.toFixed(4),e=Yr.y.toFixed(4),t=Yr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function j_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($o).join(`
`)}function K_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function J_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let o=i.getActiveAttrib(e,s),r=o.name,a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),t[r]={type:o.type,location:i.getAttribLocation(e,r),locationSize:a}}return t}function $o(i){return i!==""}function wd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Td(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Q_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xc(i){return i.replace(Q_,tx)}var ex=new Map;function tx(i,e){let t=pt[e];if(t===void 0){let n=ex.get(e);if(n!==void 0)t=pt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Xc(t)}var nx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sd(i){return i.replace(nx,ix)}function ix(i,e,t,n){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Rd(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function sx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===qa?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===xh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ai&&(e="SHADOWMAP_TYPE_VSM"),e}function ox(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case co:case ho:e="ENVMAP_TYPE_CUBE";break;case $a:e="ENVMAP_TYPE_CUBE_UV";break}return e}function rx(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ho:e="ENVMAP_MODE_REFRACTION";break}return e}function ax(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case rf:e="ENVMAP_BLENDING_MULTIPLY";break;case o0:e="ENVMAP_BLENDING_MIX";break;case r0:e="ENVMAP_BLENDING_ADD";break}return e}function lx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function cx(i,e,t,n){let s=i.getContext(),o=t.defines,r=t.vertexShader,a=t.fragmentShader,l=sx(t),c=ox(t),h=rx(t),u=ax(t),d=lx(t),f=j_(t),m=K_(o),_=s.createProgram(),y,p,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter($o).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter($o).join(`
`),p.length>0&&(p+=`
`)):(y=[Rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($o).join(`
`),p=[Rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ki?"#define TONE_MAPPING":"",t.toneMapping!==Ki?pt.tonemapping_pars_fragment:"",t.toneMapping!==Ki?$_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,q_("linearToOutputTexel",t.outputColorSpace),Z_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($o).join(`
`)),r=Xc(r),r=wd(r,t),r=Td(r,t),a=Xc(a),a=wd(a,t),a=Td(a,t),r=Sd(r),a=Sd(a),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===Fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=E+y+r,g=E+p+a,w=Ed(s,s.VERTEX_SHADER,x),S=Ed(s,s.FRAGMENT_SHADER,g);s.attachShader(_,w),s.attachShader(_,S),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(D){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(_).trim(),F=s.getShaderInfoLog(w).trim(),H=s.getShaderInfoLog(S).trim(),V=!0,N=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,w,S);else{let Q=bd(s,w,"vertex"),W=bd(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+O+`
`+Q+`
`+W)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(F===""||H==="")&&(N=!1);N&&(D.diagnostics={runnable:V,programLog:O,vertexShader:{log:F,prefix:y},fragmentShader:{log:H,prefix:p}})}s.deleteShader(w),s.deleteShader(S),R=new ao(s,_),b=J_(s,_)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,V_)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=W_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=S,this}var hx=0,Yc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new qc(e),t.set(e,n)),n}},qc=class{constructor(e){this.id=hx++,this.code=e,this.usedTimes=0}};function ux(i,e,t,n,s,o,r){let a=new or,l=new Yc,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function y(b,M,D,O,F){let H=O.fog,V=F.geometry,N=b.isMeshStandardMaterial?O.environment:null,Q=(b.isMeshStandardMaterial?t:e).get(b.envMap||N),W=Q&&Q.mapping===$a?Q.image.height:null,Z=m[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let ae=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ce=ae!==void 0?ae.length:0,ne=0;V.morphAttributes.position!==void 0&&(ne=1),V.morphAttributes.normal!==void 0&&(ne=2),V.morphAttributes.color!==void 0&&(ne=3);let pe,X,oe,v;if(Z){let ft=pi[Z];pe=ft.vertexShader,X=ft.fragmentShader}else pe=b.vertexShader,X=b.fragmentShader,l.update(b),oe=l.getVertexShaderID(b),v=l.getFragmentShaderID(b);let A=i.getRenderTarget(),B=i.state.buffers.depth.getReversed(),G=F.isInstancedMesh===!0,q=F.isBatchedMesh===!0,le=!!b.map,$=!!b.matcap,Y=!!Q,L=!!b.aoMap,de=!!b.lightMap,j=!!b.bumpMap,_e=!!b.normalMap,xe=!!b.displacementMap,Ie=!!b.emissiveMap,Pe=!!b.metalnessMap,k=!!b.roughnessMap,I=b.anisotropy>0,ie=b.clearcoat>0,ge=b.dispersion>0,Me=b.iridescence>0,K=b.sheen>0,Se=b.transmission>0,ee=I&&!!b.anisotropyMap,he=ie&&!!b.clearcoatMap,we=ie&&!!b.clearcoatNormalMap,me=ie&&!!b.clearcoatRoughnessMap,Ce=Me&&!!b.iridescenceMap,He=Me&&!!b.iridescenceThicknessMap,Ge=K&&!!b.sheenColorMap,Ne=K&&!!b.sheenRoughnessMap,Xe=!!b.specularMap,Ae=!!b.specularColorMap,tt=!!b.specularIntensityMap,z=Se&&!!b.transmissionMap,ue=Se&&!!b.thicknessMap,J=!!b.gradientMap,fe=!!b.alphaMap,De=b.alphaTest>0,Be=!!b.alphaHash,Ke=!!b.extensions,yt=Ki;b.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(yt=i.toneMapping);let At={shaderID:Z,shaderType:b.type,shaderName:b.name,vertexShader:pe,fragmentShader:X,defines:b.defines,customVertexShaderID:oe,customFragmentShaderID:v,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:q,batchingColor:q&&F._colorsTexture!==null,instancing:G,instancingColor:G&&F.instanceColor!==null,instancingMorph:G&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:A===null?i.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:dn,alphaToCoverage:!!b.alphaToCoverage,map:le,matcap:$,envMap:Y,envMapMode:Y&&Q.mapping,envMapCubeUVHeight:W,aoMap:L,lightMap:de,bumpMap:j,normalMap:_e,displacementMap:d&&xe,emissiveMap:Ie,normalMapObjectSpace:_e&&b.normalMapType===d0,normalMapTangentSpace:_e&&b.normalMapType===_f,metalnessMap:Pe,roughnessMap:k,anisotropy:I,anisotropyMap:ee,clearcoat:ie,clearcoatMap:he,clearcoatNormalMap:we,clearcoatRoughnessMap:me,dispersion:ge,iridescence:Me,iridescenceMap:Ce,iridescenceThicknessMap:He,sheen:K,sheenColorMap:Ge,sheenRoughnessMap:Ne,specularMap:Xe,specularColorMap:Ae,specularIntensityMap:tt,transmission:Se,transmissionMap:z,thicknessMap:ue,gradientMap:J,opaque:b.transparent===!1&&b.blending===io&&b.alphaToCoverage===!1,alphaMap:fe,alphaTest:De,alphaHash:Be,combine:b.combine,mapUv:le&&_(b.map.channel),aoMapUv:L&&_(b.aoMap.channel),lightMapUv:de&&_(b.lightMap.channel),bumpMapUv:j&&_(b.bumpMap.channel),normalMapUv:_e&&_(b.normalMap.channel),displacementMapUv:xe&&_(b.displacementMap.channel),emissiveMapUv:Ie&&_(b.emissiveMap.channel),metalnessMapUv:Pe&&_(b.metalnessMap.channel),roughnessMapUv:k&&_(b.roughnessMap.channel),anisotropyMapUv:ee&&_(b.anisotropyMap.channel),clearcoatMapUv:he&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:we&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:He&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&_(b.sheenRoughnessMap.channel),specularMapUv:Xe&&_(b.specularMap.channel),specularColorMapUv:Ae&&_(b.specularColorMap.channel),specularIntensityMapUv:tt&&_(b.specularIntensityMap.channel),transmissionMapUv:z&&_(b.transmissionMap.channel),thicknessMapUv:ue&&_(b.thicknessMap.channel),alphaMapUv:fe&&_(b.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(_e||I),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!V.attributes.uv&&(le||fe),fog:!!H,useFog:b.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:B,skinning:F.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:ne,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:yt,decodeVideoTexture:le&&b.map.isVideoTexture===!0&&_t.getTransfer(b.map.colorSpace)===Ht,decodeVideoTextureEmissive:Ie&&b.emissiveMap.isVideoTexture===!0&&_t.getTransfer(b.emissiveMap.colorSpace)===Ht,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===xt,flipSided:b.side===$t,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ke&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&b.extensions.multiDraw===!0||q)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return At.vertexUv1s=c.has(1),At.vertexUv2s=c.has(2),At.vertexUv3s=c.has(3),c.clear(),At}function p(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let D in b.defines)M.push(D),M.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(E(M,b),x(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function E(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function x(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function g(b){let M=m[b.type],D;if(M){let O=pi[M];D=os.clone(O.uniforms)}else D=b.uniforms;return D}function w(b,M){let D;for(let O=0,F=h.length;O<F;O++){let H=h[O];if(H.cacheKey===M){D=H,++D.usedTimes;break}}return D===void 0&&(D=new cx(i,M,b,o),h.push(D)),D}function S(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function T(b){l.remove(b)}function R(){l.dispose()}return{getParameters:y,getProgramCacheKey:p,getUniforms:g,acquireProgram:w,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:R}}function dx(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,l){i.get(r)[a]=l}function o(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:o}}function fx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ad(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Cd(){let i=[],e=0,t=[],n=[],s=[];function o(){e=0,t.length=0,n.length=0,s.length=0}function r(u,d,f,m,_,y){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:_,group:y},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=y),e++,p}function a(u,d,f,m,_,y){let p=r(u,d,f,m,_,y);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,m,_,y){let p=r(u,d,f,m,_,y);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||fx),n.length>1&&n.sort(d||Ad),s.length>1&&s.sort(d||Ad)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:o,push:a,unshift:l,finish:h,sort:c}}function px(){let i=new WeakMap;function e(n,s){let o=i.get(n),r;return o===void 0?(r=new Cd,i.set(n,[r])):s>=o.length?(r=new Cd,o.push(r)):r=o[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function mx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new ve};break;case"SpotLight":t={position:new U,direction:new U,color:new ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new ve,groundColor:new ve};break;case"RectAreaLight":t={color:new ve,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function gx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var yx=0;function _x(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function xx(i){let e=new mx,t=gx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,o=new nt,r=new nt;function a(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,m=0,_=0,y=0,p=0,E=0,x=0,g=0,w=0,S=0,T=0;c.sort(_x);for(let b=0,M=c.length;b<M;b++){let D=c[b],O=D.color,F=D.intensity,H=D.distance,V=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=O.r*F,u+=O.g*F,d+=O.b*F;else if(D.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(D.sh.coefficients[N],F);T++}else if(D.isDirectionalLight){let N=e.get(D);if(N.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Q=D.shadow,W=t.get(D);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=D.shadow.matrix,E++}n.directional[f]=N,f++}else if(D.isSpotLight){let N=e.get(D);N.position.setFromMatrixPosition(D.matrixWorld),N.color.copy(O).multiplyScalar(F),N.distance=H,N.coneCos=Math.cos(D.angle),N.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),N.decay=D.decay,n.spot[_]=N;let Q=D.shadow;if(D.map&&(n.spotLightMap[w]=D.map,w++,Q.updateMatrices(D),D.castShadow&&S++),n.spotLightMatrix[_]=Q.matrix,D.castShadow){let W=t.get(D);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=V,g++}_++}else if(D.isRectAreaLight){let N=e.get(D);N.color.copy(O).multiplyScalar(F),N.halfWidth.set(D.width*.5,0,0),N.halfHeight.set(0,D.height*.5,0),n.rectArea[y]=N,y++}else if(D.isPointLight){let N=e.get(D);if(N.color.copy(D.color).multiplyScalar(D.intensity),N.distance=D.distance,N.decay=D.decay,D.castShadow){let Q=D.shadow,W=t.get(D);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,W.shadowCameraNear=Q.camera.near,W.shadowCameraFar=Q.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=D.shadow.matrix,x++}n.point[m]=N,m++}else if(D.isHemisphereLight){let N=e.get(D);N.skyColor.copy(D.color).multiplyScalar(F),N.groundColor.copy(D.groundColor).multiplyScalar(F),n.hemi[p]=N,p++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==f||R.pointLength!==m||R.spotLength!==_||R.rectAreaLength!==y||R.hemiLength!==p||R.numDirectionalShadows!==E||R.numPointShadows!==x||R.numSpotShadows!==g||R.numSpotMaps!==w||R.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=y,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=g+w-S,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,R.directionalLength=f,R.pointLength=m,R.spotLength=_,R.rectAreaLength=y,R.hemiLength=p,R.numDirectionalShadows=E,R.numPointShadows=x,R.numSpotShadows=g,R.numSpotMaps=w,R.numLightProbes=T,n.version=yx++)}function l(c,h){let u=0,d=0,f=0,m=0,_=0,y=h.matrixWorldInverse;for(let p=0,E=c.length;p<E;p++){let x=c[p];if(x.isDirectionalLight){let g=n.directional[u];g.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(y),u++}else if(x.isSpotLight){let g=n.spot[f];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(y),g.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(y),f++}else if(x.isRectAreaLight){let g=n.rectArea[m];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(y),r.identity(),o.copy(x.matrixWorld),o.premultiply(y),r.extractRotation(o),g.halfWidth.set(x.width*.5,0,0),g.halfHeight.set(0,x.height*.5,0),g.halfWidth.applyMatrix4(r),g.halfHeight.applyMatrix4(r),m++}else if(x.isPointLight){let g=n.point[d];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(y),d++}else if(x.isHemisphereLight){let g=n.hemi[_];g.direction.setFromMatrixPosition(x.matrixWorld),g.direction.transformDirection(y),_++}}}return{setup:a,setupView:l,state:n}}function Pd(i){let e=new xx(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function o(h){t.push(h)}function r(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function vx(i){let e=new WeakMap;function t(s,o=0){let r=e.get(s),a;return r===void 0?(a=new Pd(i),e.set(s,[a])):o>=r.length?(a=new Pd(i),r.push(a)):a=r[o],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var $c=class extends Pn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=h0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Zc=class extends Pn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Ex=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mx=`uniform sampler2D shadow_pass;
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
}`;function bx(i,e,t){let n=new rr,s=new Te,o=new Te,r=new It,a=new $c({depthPacking:u0}),l=new Zc,c={},h=t.maxTextureSize,u={[gi]:$t,[$t]:gi,[xt]:xt},d=new bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:Ex,fragmentShader:Mx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new it;m.setAttribute("position",new ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new C(m,d),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qa;let p=this.type;this.render=function(S,T,R){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||S.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),O=i.state;O.setBlending(mi),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let F=p!==Ai&&this.type===Ai,H=p===Ai&&this.type!==Ai;for(let V=0,N=S.length;V<N;V++){let Q=S[V],W=Q.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let Z=W.getFrameExtents();if(s.multiply(Z),o.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/Z.x),s.x=o.x*Z.x,W.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/Z.y),s.y=o.y*Z.y,W.mapSize.y=o.y)),W.map===null||F===!0||H===!0){let ce=this.type!==Ai?{minFilter:xn,magFilter:xn}:{};W.map!==null&&W.map.dispose(),W.map=new gn(s.x,s.y,ce),W.map.texture.name=Q.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let ae=W.getViewportCount();for(let ce=0;ce<ae;ce++){let ne=W.getViewport(ce);r.set(o.x*ne.x,o.y*ne.y,o.x*ne.z,o.y*ne.w),O.viewport(r),W.updateMatrices(Q,ce),n=W.getFrustum(),g(T,R,W.camera,Q,this.type)}W.isPointLightShadow!==!0&&this.type===Ai&&E(W,R),W.needsUpdate=!1}p=this.type,y.needsUpdate=!1,i.setRenderTarget(b,M,D)};function E(S,T){let R=e.update(_);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new gn(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(T,null,R,d,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(T,null,R,f,_,null)}function x(S,T,R,b){let M=null,D=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)M=D;else if(M=R.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let O=M.uuid,F=T.uuid,H=c[O];H===void 0&&(H={},c[O]=H);let V=H[F];V===void 0&&(V=M.clone(),H[F]=V,T.addEventListener("dispose",w)),M=V}if(M.visible=T.visible,M.wireframe=T.wireframe,b===Ai?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:u[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let O=i.properties.get(M);O.light=R}return M}function g(S,T,R,b,M){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===Ai)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);let F=e.update(S),H=S.material;if(Array.isArray(H)){let V=F.groups;for(let N=0,Q=V.length;N<Q;N++){let W=V[N],Z=H[W.materialIndex];if(Z&&Z.visible){let ae=x(S,Z,b,M);S.onBeforeShadow(i,S,T,R,F,ae,W),i.renderBufferDirect(R,null,F,ae,S,W),S.onAfterShadow(i,S,T,R,F,ae,W)}}}else if(H.visible){let V=x(S,H,b,M);S.onBeforeShadow(i,S,T,R,F,V,null),i.renderBufferDirect(R,null,F,V,S,null),S.onAfterShadow(i,S,T,R,F,V,null)}}let O=S.children;for(let F=0,H=O.length;F<H;F++)g(O[F],T,R,b,M)}function w(S){S.target.removeEventListener("dispose",w);for(let R in c){let b=c[R],M=S.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var wx={[nc]:ic,[sc]:ac,[oc]:lc,[lo]:rc,[ic]:nc,[ac]:sc,[lc]:oc,[rc]:lo};function Tx(i,e){function t(){let z=!1,ue=new It,J=null,fe=new It(0,0,0,0);return{setMask:function(De){J!==De&&!z&&(i.colorMask(De,De,De,De),J=De)},setLocked:function(De){z=De},setClear:function(De,Be,Ke,yt,At){At===!0&&(De*=yt,Be*=yt,Ke*=yt),ue.set(De,Be,Ke,yt),fe.equals(ue)===!1&&(i.clearColor(De,Be,Ke,yt),fe.copy(ue))},reset:function(){z=!1,J=null,fe.set(-1,0,0,0)}}}function n(){let z=!1,ue=!1,J=null,fe=null,De=null;return{setReversed:function(Be){if(ue!==Be){let Ke=e.get("EXT_clip_control");ue?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT);let yt=De;De=null,this.setClear(yt)}ue=Be},getReversed:function(){return ue},setTest:function(Be){Be?A(i.DEPTH_TEST):B(i.DEPTH_TEST)},setMask:function(Be){J!==Be&&!z&&(i.depthMask(Be),J=Be)},setFunc:function(Be){if(ue&&(Be=wx[Be]),fe!==Be){switch(Be){case nc:i.depthFunc(i.NEVER);break;case ic:i.depthFunc(i.ALWAYS);break;case sc:i.depthFunc(i.LESS);break;case lo:i.depthFunc(i.LEQUAL);break;case oc:i.depthFunc(i.EQUAL);break;case rc:i.depthFunc(i.GEQUAL);break;case ac:i.depthFunc(i.GREATER);break;case lc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=Be}},setLocked:function(Be){z=Be},setClear:function(Be){De!==Be&&(ue&&(Be=1-Be),i.clearDepth(Be),De=Be)},reset:function(){z=!1,J=null,fe=null,De=null,ue=!1}}}function s(){let z=!1,ue=null,J=null,fe=null,De=null,Be=null,Ke=null,yt=null,At=null;return{setTest:function(ft){z||(ft?A(i.STENCIL_TEST):B(i.STENCIL_TEST))},setMask:function(ft){ue!==ft&&!z&&(i.stencilMask(ft),ue=ft)},setFunc:function(ft,at,Qt){(J!==ft||fe!==at||De!==Qt)&&(i.stencilFunc(ft,at,Qt),J=ft,fe=at,De=Qt)},setOp:function(ft,at,Qt){(Be!==ft||Ke!==at||yt!==Qt)&&(i.stencilOp(ft,at,Qt),Be=ft,Ke=at,yt=Qt)},setLocked:function(ft){z=ft},setClear:function(ft){At!==ft&&(i.clearStencil(ft),At=ft)},reset:function(){z=!1,ue=null,J=null,fe=null,De=null,Be=null,Ke=null,yt=null,At=null}}}let o=new t,r=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,_=!1,y=null,p=null,E=null,x=null,g=null,w=null,S=null,T=new ve(0,0,0),R=0,b=!1,M=null,D=null,O=null,F=null,H=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,Q=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),N=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),N=Q>=2);let Z=null,ae={},ce=i.getParameter(i.SCISSOR_BOX),ne=i.getParameter(i.VIEWPORT),pe=new It().fromArray(ce),X=new It().fromArray(ne);function oe(z,ue,J,fe){let De=new Uint8Array(4),Be=i.createTexture();i.bindTexture(z,Be),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ke=0;Ke<J;Ke++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ue,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,De):i.texImage2D(ue+Ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,De);return Be}let v={};v[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),v[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),v[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),v[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),A(i.DEPTH_TEST),r.setFunc(lo),j(!1),_e(Lu),A(i.CULL_FACE),L(mi);function A(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function B(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function G(z,ue){return u[z]!==ue?(i.bindFramebuffer(z,ue),u[z]=ue,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ue),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ue),!0):!1}function q(z,ue){let J=f,fe=!1;if(z){J=d.get(ue),J===void 0&&(J=[],d.set(ue,J));let De=z.textures;if(J.length!==De.length||J[0]!==i.COLOR_ATTACHMENT0){for(let Be=0,Ke=De.length;Be<Ke;Be++)J[Be]=i.COLOR_ATTACHMENT0+Be;J.length=De.length,fe=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,fe=!0);fe&&i.drawBuffers(J)}function le(z){return m!==z?(i.useProgram(z),m=z,!0):!1}let $={[vs]:i.FUNC_ADD,[Gp]:i.FUNC_SUBTRACT,[Vp]:i.FUNC_REVERSE_SUBTRACT};$[Wp]=i.MIN,$[Xp]=i.MAX;let Y={[Yp]:i.ZERO,[qp]:i.ONE,[$p]:i.SRC_COLOR,[ec]:i.SRC_ALPHA,[e0]:i.SRC_ALPHA_SATURATE,[Jp]:i.DST_COLOR,[jp]:i.DST_ALPHA,[Zp]:i.ONE_MINUS_SRC_COLOR,[tc]:i.ONE_MINUS_SRC_ALPHA,[Qp]:i.ONE_MINUS_DST_COLOR,[Kp]:i.ONE_MINUS_DST_ALPHA,[t0]:i.CONSTANT_COLOR,[n0]:i.ONE_MINUS_CONSTANT_COLOR,[i0]:i.CONSTANT_ALPHA,[s0]:i.ONE_MINUS_CONSTANT_ALPHA};function L(z,ue,J,fe,De,Be,Ke,yt,At,ft){if(z===mi){_===!0&&(B(i.BLEND),_=!1);return}if(_===!1&&(A(i.BLEND),_=!0),z!==zp){if(z!==y||ft!==b){if((p!==vs||g!==vs)&&(i.blendEquation(i.FUNC_ADD),p=vs,g=vs),ft)switch(z){case io:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gt:i.blendFunc(i.ONE,i.ONE);break;case Du:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case io:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gt:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Du:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}E=null,x=null,w=null,S=null,T.set(0,0,0),R=0,y=z,b=ft}return}De=De||ue,Be=Be||J,Ke=Ke||fe,(ue!==p||De!==g)&&(i.blendEquationSeparate($[ue],$[De]),p=ue,g=De),(J!==E||fe!==x||Be!==w||Ke!==S)&&(i.blendFuncSeparate(Y[J],Y[fe],Y[Be],Y[Ke]),E=J,x=fe,w=Be,S=Ke),(yt.equals(T)===!1||At!==R)&&(i.blendColor(yt.r,yt.g,yt.b,At),T.copy(yt),R=At),y=z,b=!1}function de(z,ue){z.side===xt?B(i.CULL_FACE):A(i.CULL_FACE);let J=z.side===$t;ue&&(J=!J),j(J),z.blending===io&&z.transparent===!1?L(mi):L(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),r.setFunc(z.depthFunc),r.setTest(z.depthTest),r.setMask(z.depthWrite),o.setMask(z.colorWrite);let fe=z.stencilWrite;a.setTest(fe),fe&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Ie(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?A(i.SAMPLE_ALPHA_TO_COVERAGE):B(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(z){M!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),M=z)}function _e(z){z!==Op?(A(i.CULL_FACE),z!==D&&(z===Lu?i.cullFace(i.BACK):z===Fp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):B(i.CULL_FACE),D=z}function xe(z){z!==O&&(N&&i.lineWidth(z),O=z)}function Ie(z,ue,J){z?(A(i.POLYGON_OFFSET_FILL),(F!==ue||H!==J)&&(i.polygonOffset(ue,J),F=ue,H=J)):B(i.POLYGON_OFFSET_FILL)}function Pe(z){z?A(i.SCISSOR_TEST):B(i.SCISSOR_TEST)}function k(z){z===void 0&&(z=i.TEXTURE0+V-1),Z!==z&&(i.activeTexture(z),Z=z)}function I(z,ue,J){J===void 0&&(Z===null?J=i.TEXTURE0+V-1:J=Z);let fe=ae[J];fe===void 0&&(fe={type:void 0,texture:void 0},ae[J]=fe),(fe.type!==z||fe.texture!==ue)&&(Z!==J&&(i.activeTexture(J),Z=J),i.bindTexture(z,ue||v[z]),fe.type=z,fe.texture=ue)}function ie(){let z=ae[Z];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ge(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Me(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Se(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ee(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function he(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function we(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function me(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ce(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function He(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ge(z){pe.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),pe.copy(z))}function Ne(z){X.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),X.copy(z))}function Xe(z,ue){let J=c.get(ue);J===void 0&&(J=new WeakMap,c.set(ue,J));let fe=J.get(z);fe===void 0&&(fe=i.getUniformBlockIndex(ue,z.name),J.set(z,fe))}function Ae(z,ue){let fe=c.get(ue).get(z);l.get(ue)!==fe&&(i.uniformBlockBinding(ue,fe,z.__bindingPointIndex),l.set(ue,fe))}function tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Z=null,ae={},u={},d=new WeakMap,f=[],m=null,_=!1,y=null,p=null,E=null,x=null,g=null,w=null,S=null,T=new ve(0,0,0),R=0,b=!1,M=null,D=null,O=null,F=null,H=null,pe.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:A,disable:B,bindFramebuffer:G,drawBuffers:q,useProgram:le,setBlending:L,setMaterial:de,setFlipSided:j,setCullFace:_e,setLineWidth:xe,setPolygonOffset:Ie,setScissorTest:Pe,activeTexture:k,bindTexture:I,unbindTexture:ie,compressedTexImage2D:ge,compressedTexImage3D:Me,texImage2D:Ce,texImage3D:He,updateUBOMapping:Xe,uniformBlockBinding:Ae,texStorage2D:we,texStorage3D:me,texSubImage2D:K,texSubImage3D:Se,compressedTexSubImage2D:ee,compressedTexSubImage3D:he,scissor:Ge,viewport:Ne,reset:tt}}function Id(i,e,t,n){let s=Sx(n);switch(t){case uf:return i*e;case ff:return i*e;case pf:return i*e*2;case Ch:return i*e/s.components*s.byteLength;case Ph:return i*e/s.components*s.byteLength;case mf:return i*e*2/s.components*s.byteLength;case Ih:return i*e*2/s.components*s.byteLength;case df:return i*e*3/s.components*s.byteLength;case Vn:return i*e*4/s.components*s.byteLength;case Lh:return i*e*4/s.components*s.byteLength;case ca:case ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ua:case da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uc:case fc:return Math.max(i,16)*Math.max(e,8)/4;case hc:case dc:return Math.max(i,8)*Math.max(e,8)/2;case pc:case mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case gc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _c:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case xc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case vc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Mc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case bc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case wc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Cc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Pc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case fa:case Ic:case Lc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case gf:case Dc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Hc:case Nc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Sx(i){switch(i){case Di:case lf:return{byteLength:1,components:1};case ir:case cf:case un:return{byteLength:2,components:1};case Rh:case Ah:return{byteLength:2,components:4};case Ms:case Sh:case Tn:return{byteLength:4,components:1};case hf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Rx(i,e,t,n,s,o,r){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(k,I){return f?new OffscreenCanvas(k,I):sr("canvas")}function _(k,I,ie){let ge=1,Me=Pe(k);if((Me.width>ie||Me.height>ie)&&(ge=ie/Math.max(Me.width,Me.height)),ge<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let K=Math.floor(ge*Me.width),Se=Math.floor(ge*Me.height);u===void 0&&(u=m(K,Se));let ee=I?m(K,Se):u;return ee.width=K,ee.height=Se,ee.getContext("2d").drawImage(k,0,0,K,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Me.width+"x"+Me.height+") to ("+K+"x"+Se+")."),ee}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Me.width+"x"+Me.height+")."),k;return k}function y(k){return k.generateMipmaps}function p(k){i.generateMipmap(k)}function E(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(k,I,ie,ge,Me=!1){if(k!==null){if(i[k]!==void 0)return i[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let K=I;if(I===i.RED&&(ie===i.FLOAT&&(K=i.R32F),ie===i.HALF_FLOAT&&(K=i.R16F),ie===i.UNSIGNED_BYTE&&(K=i.R8)),I===i.RED_INTEGER&&(ie===i.UNSIGNED_BYTE&&(K=i.R8UI),ie===i.UNSIGNED_SHORT&&(K=i.R16UI),ie===i.UNSIGNED_INT&&(K=i.R32UI),ie===i.BYTE&&(K=i.R8I),ie===i.SHORT&&(K=i.R16I),ie===i.INT&&(K=i.R32I)),I===i.RG&&(ie===i.FLOAT&&(K=i.RG32F),ie===i.HALF_FLOAT&&(K=i.RG16F),ie===i.UNSIGNED_BYTE&&(K=i.RG8)),I===i.RG_INTEGER&&(ie===i.UNSIGNED_BYTE&&(K=i.RG8UI),ie===i.UNSIGNED_SHORT&&(K=i.RG16UI),ie===i.UNSIGNED_INT&&(K=i.RG32UI),ie===i.BYTE&&(K=i.RG8I),ie===i.SHORT&&(K=i.RG16I),ie===i.INT&&(K=i.RG32I)),I===i.RGB_INTEGER&&(ie===i.UNSIGNED_BYTE&&(K=i.RGB8UI),ie===i.UNSIGNED_SHORT&&(K=i.RGB16UI),ie===i.UNSIGNED_INT&&(K=i.RGB32UI),ie===i.BYTE&&(K=i.RGB8I),ie===i.SHORT&&(K=i.RGB16I),ie===i.INT&&(K=i.RGB32I)),I===i.RGBA_INTEGER&&(ie===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),ie===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),ie===i.UNSIGNED_INT&&(K=i.RGBA32UI),ie===i.BYTE&&(K=i.RGBA8I),ie===i.SHORT&&(K=i.RGBA16I),ie===i.INT&&(K=i.RGBA32I)),I===i.RGB&&ie===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),I===i.RGBA){let Se=Me?ja:_t.getTransfer(ge);ie===i.FLOAT&&(K=i.RGBA32F),ie===i.HALF_FLOAT&&(K=i.RGBA16F),ie===i.UNSIGNED_BYTE&&(K=Se===Ht?i.SRGB8_ALPHA8:i.RGBA8),ie===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),ie===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function g(k,I){let ie;return k?I===null||I===Ms||I===uo?ie=i.DEPTH24_STENCIL8:I===Tn?ie=i.DEPTH32F_STENCIL8:I===ir&&(ie=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Ms||I===uo?ie=i.DEPTH_COMPONENT24:I===Tn?ie=i.DEPTH_COMPONENT32F:I===ir&&(ie=i.DEPTH_COMPONENT16),ie}function w(k,I){return y(k)===!0||k.isFramebufferTexture&&k.minFilter!==xn&&k.minFilter!==qt?Math.log2(Math.max(I.width,I.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?I.mipmaps.length:1}function S(k){let I=k.target;I.removeEventListener("dispose",S),R(I),I.isVideoTexture&&h.delete(I)}function T(k){let I=k.target;I.removeEventListener("dispose",T),M(I)}function R(k){let I=n.get(k);if(I.__webglInit===void 0)return;let ie=k.source,ge=d.get(ie);if(ge){let Me=ge[I.__cacheKey];Me.usedTimes--,Me.usedTimes===0&&b(k),Object.keys(ge).length===0&&d.delete(ie)}n.remove(k)}function b(k){let I=n.get(k);i.deleteTexture(I.__webglTexture);let ie=k.source,ge=d.get(ie);delete ge[I.__cacheKey],r.memory.textures--}function M(k){let I=n.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),n.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(I.__webglFramebuffer[ge]))for(let Me=0;Me<I.__webglFramebuffer[ge].length;Me++)i.deleteFramebuffer(I.__webglFramebuffer[ge][Me]);else i.deleteFramebuffer(I.__webglFramebuffer[ge]);I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer[ge])}else{if(Array.isArray(I.__webglFramebuffer))for(let ge=0;ge<I.__webglFramebuffer.length;ge++)i.deleteFramebuffer(I.__webglFramebuffer[ge]);else i.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&i.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let ge=0;ge<I.__webglColorRenderbuffer.length;ge++)I.__webglColorRenderbuffer[ge]&&i.deleteRenderbuffer(I.__webglColorRenderbuffer[ge]);I.__webglDepthRenderbuffer&&i.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let ie=k.textures;for(let ge=0,Me=ie.length;ge<Me;ge++){let K=n.get(ie[ge]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),r.memory.textures--),n.remove(ie[ge])}n.remove(k)}let D=0;function O(){D=0}function F(){let k=D;return k>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+s.maxTextures),D+=1,k}function H(k){let I=[];return I.push(k.wrapS),I.push(k.wrapT),I.push(k.wrapR||0),I.push(k.magFilter),I.push(k.minFilter),I.push(k.anisotropy),I.push(k.internalFormat),I.push(k.format),I.push(k.type),I.push(k.generateMipmaps),I.push(k.premultiplyAlpha),I.push(k.flipY),I.push(k.unpackAlignment),I.push(k.colorSpace),I.join()}function V(k,I){let ie=n.get(k);if(k.isVideoTexture&&xe(k),k.isRenderTargetTexture===!1&&k.version>0&&ie.__version!==k.version){let ge=k.image;if(ge===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(ie,k,I);return}}t.bindTexture(i.TEXTURE_2D,ie.__webglTexture,i.TEXTURE0+I)}function N(k,I){let ie=n.get(k);if(k.version>0&&ie.__version!==k.version){X(ie,k,I);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ie.__webglTexture,i.TEXTURE0+I)}function Q(k,I){let ie=n.get(k);if(k.version>0&&ie.__version!==k.version){X(ie,k,I);return}t.bindTexture(i.TEXTURE_3D,ie.__webglTexture,i.TEXTURE0+I)}function W(k,I){let ie=n.get(k);if(k.version>0&&ie.__version!==k.version){oe(ie,k,I);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture,i.TEXTURE0+I)}let Z={[yi]:i.REPEAT,[li]:i.CLAMP_TO_EDGE,[nr]:i.MIRRORED_REPEAT},ae={[xn]:i.NEAREST,[Th]:i.NEAREST_MIPMAP_NEAREST,[eo]:i.NEAREST_MIPMAP_LINEAR,[qt]:i.LINEAR,[Zo]:i.LINEAR_MIPMAP_NEAREST,[ci]:i.LINEAR_MIPMAP_LINEAR},ce={[f0]:i.NEVER,[x0]:i.ALWAYS,[p0]:i.LESS,[xf]:i.LEQUAL,[m0]:i.EQUAL,[_0]:i.GEQUAL,[g0]:i.GREATER,[y0]:i.NOTEQUAL};function ne(k,I){if(I.type===Tn&&e.has("OES_texture_float_linear")===!1&&(I.magFilter===qt||I.magFilter===Zo||I.magFilter===eo||I.magFilter===ci||I.minFilter===qt||I.minFilter===Zo||I.minFilter===eo||I.minFilter===ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(k,i.TEXTURE_WRAP_S,Z[I.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,Z[I.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,Z[I.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,ae[I.magFilter]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,ae[I.minFilter]),I.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,ce[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===xn||I.minFilter!==eo&&I.minFilter!==ci||I.type===Tn&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||n.get(I).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");i.texParameterf(k,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy}}}function pe(k,I){let ie=!1;k.__webglInit===void 0&&(k.__webglInit=!0,I.addEventListener("dispose",S));let ge=I.source,Me=d.get(ge);Me===void 0&&(Me={},d.set(ge,Me));let K=H(I);if(K!==k.__cacheKey){Me[K]===void 0&&(Me[K]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,ie=!0),Me[K].usedTimes++;let Se=Me[k.__cacheKey];Se!==void 0&&(Me[k.__cacheKey].usedTimes--,Se.usedTimes===0&&b(I)),k.__cacheKey=K,k.__webglTexture=Me[K].texture}return ie}function X(k,I,ie){let ge=i.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(ge=i.TEXTURE_2D_ARRAY),I.isData3DTexture&&(ge=i.TEXTURE_3D);let Me=pe(k,I),K=I.source;t.bindTexture(ge,k.__webglTexture,i.TEXTURE0+ie);let Se=n.get(K);if(K.version!==Se.__version||Me===!0){t.activeTexture(i.TEXTURE0+ie);let ee=_t.getPrimaries(_t.workingColorSpace),he=I.colorSpace===Zi?null:_t.getPrimaries(I.colorSpace),we=I.colorSpace===Zi||ee===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let me=_(I.image,!1,s.maxTextureSize);me=Ie(I,me);let Ce=o.convert(I.format,I.colorSpace),He=o.convert(I.type),Ge=x(I.internalFormat,Ce,He,I.colorSpace,I.isVideoTexture);ne(ge,I);let Ne,Xe=I.mipmaps,Ae=I.isVideoTexture!==!0,tt=Se.__version===void 0||Me===!0,z=K.dataReady,ue=w(I,me);if(I.isDepthTexture)Ge=g(I.format===fo,I.type),tt&&(Ae?t.texStorage2D(i.TEXTURE_2D,1,Ge,me.width,me.height):t.texImage2D(i.TEXTURE_2D,0,Ge,me.width,me.height,0,Ce,He,null));else if(I.isDataTexture)if(Xe.length>0){Ae&&tt&&t.texStorage2D(i.TEXTURE_2D,ue,Ge,Xe[0].width,Xe[0].height);for(let J=0,fe=Xe.length;J<fe;J++)Ne=Xe[J],Ae?z&&t.texSubImage2D(i.TEXTURE_2D,J,0,0,Ne.width,Ne.height,Ce,He,Ne.data):t.texImage2D(i.TEXTURE_2D,J,Ge,Ne.width,Ne.height,0,Ce,He,Ne.data);I.generateMipmaps=!1}else Ae?(tt&&t.texStorage2D(i.TEXTURE_2D,ue,Ge,me.width,me.height),z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me.width,me.height,Ce,He,me.data)):t.texImage2D(i.TEXTURE_2D,0,Ge,me.width,me.height,0,Ce,He,me.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){Ae&&tt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ue,Ge,Xe[0].width,Xe[0].height,me.depth);for(let J=0,fe=Xe.length;J<fe;J++)if(Ne=Xe[J],I.format!==Vn)if(Ce!==null)if(Ae){if(z)if(I.layerUpdates.size>0){let De=Id(Ne.width,Ne.height,I.format,I.type);for(let Be of I.layerUpdates){let Ke=Ne.data.subarray(Be*De/Ne.data.BYTES_PER_ELEMENT,(Be+1)*De/Ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,Be,Ne.width,Ne.height,1,Ce,Ke)}I.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Ne.width,Ne.height,me.depth,Ce,Ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,Ge,Ne.width,Ne.height,me.depth,0,Ne.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ae?z&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Ne.width,Ne.height,me.depth,Ce,He,Ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,J,Ge,Ne.width,Ne.height,me.depth,0,Ce,He,Ne.data)}else{Ae&&tt&&t.texStorage2D(i.TEXTURE_2D,ue,Ge,Xe[0].width,Xe[0].height);for(let J=0,fe=Xe.length;J<fe;J++)Ne=Xe[J],I.format!==Vn?Ce!==null?Ae?z&&t.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,Ne.width,Ne.height,Ce,Ne.data):t.compressedTexImage2D(i.TEXTURE_2D,J,Ge,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ae?z&&t.texSubImage2D(i.TEXTURE_2D,J,0,0,Ne.width,Ne.height,Ce,He,Ne.data):t.texImage2D(i.TEXTURE_2D,J,Ge,Ne.width,Ne.height,0,Ce,He,Ne.data)}else if(I.isDataArrayTexture)if(Ae){if(tt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ue,Ge,me.width,me.height,me.depth),z)if(I.layerUpdates.size>0){let J=Id(me.width,me.height,I.format,I.type);for(let fe of I.layerUpdates){let De=me.data.subarray(fe*J/me.data.BYTES_PER_ELEMENT,(fe+1)*J/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,fe,me.width,me.height,1,Ce,He,De)}I.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Ce,He,me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ge,me.width,me.height,me.depth,0,Ce,He,me.data);else if(I.isData3DTexture)Ae?(tt&&t.texStorage3D(i.TEXTURE_3D,ue,Ge,me.width,me.height,me.depth),z&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Ce,He,me.data)):t.texImage3D(i.TEXTURE_3D,0,Ge,me.width,me.height,me.depth,0,Ce,He,me.data);else if(I.isFramebufferTexture){if(tt)if(Ae)t.texStorage2D(i.TEXTURE_2D,ue,Ge,me.width,me.height);else{let J=me.width,fe=me.height;for(let De=0;De<ue;De++)t.texImage2D(i.TEXTURE_2D,De,Ge,J,fe,0,Ce,He,null),J>>=1,fe>>=1}}else if(Xe.length>0){if(Ae&&tt){let J=Pe(Xe[0]);t.texStorage2D(i.TEXTURE_2D,ue,Ge,J.width,J.height)}for(let J=0,fe=Xe.length;J<fe;J++)Ne=Xe[J],Ae?z&&t.texSubImage2D(i.TEXTURE_2D,J,0,0,Ce,He,Ne):t.texImage2D(i.TEXTURE_2D,J,Ge,Ce,He,Ne);I.generateMipmaps=!1}else if(Ae){if(tt){let J=Pe(me);t.texStorage2D(i.TEXTURE_2D,ue,Ge,J.width,J.height)}z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce,He,me)}else t.texImage2D(i.TEXTURE_2D,0,Ge,Ce,He,me);y(I)&&p(ge),Se.__version=K.version,I.onUpdate&&I.onUpdate(I)}k.__version=I.version}function oe(k,I,ie){if(I.image.length!==6)return;let ge=pe(k,I),Me=I.source;t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+ie);let K=n.get(Me);if(Me.version!==K.__version||ge===!0){t.activeTexture(i.TEXTURE0+ie);let Se=_t.getPrimaries(_t.workingColorSpace),ee=I.colorSpace===Zi?null:_t.getPrimaries(I.colorSpace),he=I.colorSpace===Zi||Se===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let we=I.isCompressedTexture||I.image[0].isCompressedTexture,me=I.image[0]&&I.image[0].isDataTexture,Ce=[];for(let fe=0;fe<6;fe++)!we&&!me?Ce[fe]=_(I.image[fe],!0,s.maxCubemapSize):Ce[fe]=me?I.image[fe].image:I.image[fe],Ce[fe]=Ie(I,Ce[fe]);let He=Ce[0],Ge=o.convert(I.format,I.colorSpace),Ne=o.convert(I.type),Xe=x(I.internalFormat,Ge,Ne,I.colorSpace),Ae=I.isVideoTexture!==!0,tt=K.__version===void 0||ge===!0,z=Me.dataReady,ue=w(I,He);ne(i.TEXTURE_CUBE_MAP,I);let J;if(we){Ae&&tt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,Xe,He.width,He.height);for(let fe=0;fe<6;fe++){J=Ce[fe].mipmaps;for(let De=0;De<J.length;De++){let Be=J[De];I.format!==Vn?Ge!==null?Ae?z&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De,0,0,Be.width,Be.height,Ge,Be.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De,Xe,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ae?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De,0,0,Be.width,Be.height,Ge,Ne,Be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De,Xe,Be.width,Be.height,0,Ge,Ne,Be.data)}}}else{if(J=I.mipmaps,Ae&&tt){J.length>0&&ue++;let fe=Pe(Ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,Xe,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(me){Ae?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Ce[fe].width,Ce[fe].height,Ge,Ne,Ce[fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Xe,Ce[fe].width,Ce[fe].height,0,Ge,Ne,Ce[fe].data);for(let De=0;De<J.length;De++){let Ke=J[De].image[fe].image;Ae?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De+1,0,0,Ke.width,Ke.height,Ge,Ne,Ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De+1,Xe,Ke.width,Ke.height,0,Ge,Ne,Ke.data)}}else{Ae?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Ge,Ne,Ce[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Xe,Ge,Ne,Ce[fe]);for(let De=0;De<J.length;De++){let Be=J[De];Ae?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De+1,0,0,Ge,Ne,Be.image[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De+1,Xe,Ge,Ne,Be.image[fe])}}}y(I)&&p(i.TEXTURE_CUBE_MAP),K.__version=Me.version,I.onUpdate&&I.onUpdate(I)}k.__version=I.version}function v(k,I,ie,ge,Me,K){let Se=o.convert(ie.format,ie.colorSpace),ee=o.convert(ie.type),he=x(ie.internalFormat,Se,ee,ie.colorSpace),we=n.get(I),me=n.get(ie);if(me.__renderTarget=I,!we.__hasExternalTextures){let Ce=Math.max(1,I.width>>K),He=Math.max(1,I.height>>K);Me===i.TEXTURE_3D||Me===i.TEXTURE_2D_ARRAY?t.texImage3D(Me,K,he,Ce,He,I.depth,0,Se,ee,null):t.texImage2D(Me,K,he,Ce,He,0,Se,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,k),_e(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,Me,me.__webglTexture,0,j(I)):(Me===i.TEXTURE_2D||Me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ge,Me,me.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function A(k,I,ie){if(i.bindRenderbuffer(i.RENDERBUFFER,k),I.depthBuffer){let ge=I.depthTexture,Me=ge&&ge.isDepthTexture?ge.type:null,K=g(I.stencilBuffer,Me),Se=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=j(I);_e(I)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee,K,I.width,I.height):ie?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,K,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,K,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,k)}else{let ge=I.textures;for(let Me=0;Me<ge.length;Me++){let K=ge[Me],Se=o.convert(K.format,K.colorSpace),ee=o.convert(K.type),he=x(K.internalFormat,Se,ee,K.colorSpace),we=j(I);ie&&_e(I)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,we,he,I.width,I.height):_e(I)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we,he,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,he,I.width,I.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function B(k,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,k),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ge=n.get(I.depthTexture);ge.__renderTarget=I,(!ge.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),V(I.depthTexture,0);let Me=ge.__webglTexture,K=j(I);if(I.depthTexture.format===so)_e(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Me,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Me,0);else if(I.depthTexture.format===fo)_e(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Me,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Me,0);else throw new Error("Unknown depthTexture format")}function G(k){let I=n.get(k),ie=k.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==k.depthTexture){let ge=k.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),ge){let Me=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,ge.removeEventListener("dispose",Me)};ge.addEventListener("dispose",Me),I.__depthDisposeCallback=Me}I.__boundDepthTexture=ge}if(k.depthTexture&&!I.__autoAllocateDepthBuffer){if(ie)throw new Error("target.depthTexture not supported in Cube render targets");B(I.__webglFramebuffer,k)}else if(ie){I.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[ge]),I.__webglDepthbuffer[ge]===void 0)I.__webglDepthbuffer[ge]=i.createRenderbuffer(),A(I.__webglDepthbuffer[ge],k,!1);else{let Me=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=I.__webglDepthbuffer[ge];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,K)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=i.createRenderbuffer(),A(I.__webglDepthbuffer,k,!1);else{let ge=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=I.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,Me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function q(k,I,ie){let ge=n.get(k);I!==void 0&&v(ge.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ie!==void 0&&G(k)}function le(k){let I=k.texture,ie=n.get(k),ge=n.get(I);k.addEventListener("dispose",T);let Me=k.textures,K=k.isWebGLCubeRenderTarget===!0,Se=Me.length>1;if(Se||(ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture()),ge.__version=I.version,r.memory.textures++),K){ie.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(I.mipmaps&&I.mipmaps.length>0){ie.__webglFramebuffer[ee]=[];for(let he=0;he<I.mipmaps.length;he++)ie.__webglFramebuffer[ee][he]=i.createFramebuffer()}else ie.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){ie.__webglFramebuffer=[];for(let ee=0;ee<I.mipmaps.length;ee++)ie.__webglFramebuffer[ee]=i.createFramebuffer()}else ie.__webglFramebuffer=i.createFramebuffer();if(Se)for(let ee=0,he=Me.length;ee<he;ee++){let we=n.get(Me[ee]);we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture(),r.memory.textures++)}if(k.samples>0&&_e(k)===!1){ie.__webglMultisampledFramebuffer=i.createFramebuffer(),ie.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let ee=0;ee<Me.length;ee++){let he=Me[ee];ie.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ie.__webglColorRenderbuffer[ee]);let we=o.convert(he.format,he.colorSpace),me=o.convert(he.type),Ce=x(he.internalFormat,we,me,he.colorSpace,k.isXRRenderTarget===!0),He=j(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,He,Ce,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,ie.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(ie.__webglDepthRenderbuffer=i.createRenderbuffer(),A(ie.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,ge.__webglTexture),ne(i.TEXTURE_CUBE_MAP,I);for(let ee=0;ee<6;ee++)if(I.mipmaps&&I.mipmaps.length>0)for(let he=0;he<I.mipmaps.length;he++)v(ie.__webglFramebuffer[ee][he],k,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,he);else v(ie.__webglFramebuffer[ee],k,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);y(I)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let ee=0,he=Me.length;ee<he;ee++){let we=Me[ee],me=n.get(we);t.bindTexture(i.TEXTURE_2D,me.__webglTexture),ne(i.TEXTURE_2D,we),v(ie.__webglFramebuffer,k,we,i.COLOR_ATTACHMENT0+ee,i.TEXTURE_2D,0),y(we)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(ee=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,ge.__webglTexture),ne(ee,I),I.mipmaps&&I.mipmaps.length>0)for(let he=0;he<I.mipmaps.length;he++)v(ie.__webglFramebuffer[he],k,I,i.COLOR_ATTACHMENT0,ee,he);else v(ie.__webglFramebuffer,k,I,i.COLOR_ATTACHMENT0,ee,0);y(I)&&p(ee),t.unbindTexture()}k.depthBuffer&&G(k)}function $(k){let I=k.textures;for(let ie=0,ge=I.length;ie<ge;ie++){let Me=I[ie];if(y(Me)){let K=E(k),Se=n.get(Me).__webglTexture;t.bindTexture(K,Se),p(K),t.unbindTexture()}}}let Y=[],L=[];function de(k){if(k.samples>0){if(_e(k)===!1){let I=k.textures,ie=k.width,ge=k.height,Me=i.COLOR_BUFFER_BIT,K=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(k),ee=I.length>1;if(ee)for(let he=0;he<I.length;he++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let he=0;he<I.length;he++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(Me|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(Me|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[he]);let we=n.get(I[he]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,we,0)}i.blitFramebuffer(0,0,ie,ge,0,0,ie,ge,Me,i.NEAREST),l===!0&&(Y.length=0,L.length=0,Y.push(i.COLOR_ATTACHMENT0+he),k.depthBuffer&&k.resolveDepthBuffer===!1&&(Y.push(K),L.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Y))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let he=0;he<I.length;he++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,Se.__webglColorRenderbuffer[he]);let we=n.get(I[he]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,we,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&l){let I=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[I])}}}function j(k){return Math.min(s.maxSamples,k.samples)}function _e(k){let I=n.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function xe(k){let I=r.render.frame;h.get(k)!==I&&(h.set(k,I),k.update())}function Ie(k,I){let ie=k.colorSpace,ge=k.format,Me=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||ie!==dn&&ie!==Zi&&(_t.getTransfer(ie)===Ht?(ge!==Vn||Me!==Di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ie)),I}function Pe(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=O,this.setTexture2D=V,this.setTexture2DArray=N,this.setTexture3D=Q,this.setTextureCube=W,this.rebindTextures=q,this.setupRenderTarget=le,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=G,this.setupFrameBufferTexture=v,this.useMultisampledRTT=_e}function Ax(i,e){function t(n,s=Zi){let o,r=_t.getTransfer(s);if(n===Di)return i.UNSIGNED_BYTE;if(n===Rh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ah)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lf)return i.BYTE;if(n===cf)return i.SHORT;if(n===ir)return i.UNSIGNED_SHORT;if(n===Sh)return i.INT;if(n===Ms)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===un)return i.HALF_FLOAT;if(n===uf)return i.ALPHA;if(n===df)return i.RGB;if(n===Vn)return i.RGBA;if(n===ff)return i.LUMINANCE;if(n===pf)return i.LUMINANCE_ALPHA;if(n===so)return i.DEPTH_COMPONENT;if(n===fo)return i.DEPTH_STENCIL;if(n===Ch)return i.RED;if(n===Ph)return i.RED_INTEGER;if(n===mf)return i.RG;if(n===Ih)return i.RG_INTEGER;if(n===Lh)return i.RGBA_INTEGER;if(n===ca||n===ha||n===ua||n===da)if(r===Ht)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===ca)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ha)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ua)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===da)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===ca)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ha)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ua)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===da)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hc||n===uc||n===dc||n===fc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===hc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===uc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pc||n===mc||n===gc)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===pc||n===mc)return r===Ht?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===gc)return r===Ht?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===yc||n===_c||n===xc||n===vc||n===Ec||n===Mc||n===bc||n===wc||n===Tc||n===Sc||n===Rc||n===Ac||n===Cc||n===Pc)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===yc)return r===Ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_c)return r===Ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xc)return r===Ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vc)return r===Ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ec)return r===Ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mc)return r===Ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bc)return r===Ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wc)return r===Ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tc)return r===Ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sc)return r===Ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rc)return r===Ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ac)return r===Ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cc)return r===Ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pc)return r===Ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fa||n===Ic||n===Lc)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===fa)return r===Ht?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ic)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gf||n===Dc||n===Hc||n===Nc)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===fa)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Dc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Hc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===uo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var jc=class extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Re=class extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cx={type:"move"},Ko=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,o=null,r=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let _ of e.hand.values()){let y=t.getJointPose(_,n),p=this._getHandJoint(c,_);y!==null&&(p.matrix.fromArray(y.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=y.radius),p.visible=y!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Cx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Re;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Px=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ix=`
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

}`,Kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new cn,o=e.properties.get(s);o.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bt({vertexShader:Px,fragmentShader:Ix,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new C(new Mt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jc=class extends Hi{constructor(e,t){super();let n=this,s=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,_=new Kc,y=t.getContextAttributes(),p=null,E=null,x=[],g=[],w=new Te,S=null,T=new en;T.viewport=new It;let R=new en;R.viewport=new It;let b=[T,R],M=new jc,D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let oe=x[X];return oe===void 0&&(oe=new Ko,x[X]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(X){let oe=x[X];return oe===void 0&&(oe=new Ko,x[X]=oe),oe.getGripSpace()},this.getHand=function(X){let oe=x[X];return oe===void 0&&(oe=new Ko,x[X]=oe),oe.getHandSpace()};function F(X){let oe=g.indexOf(X.inputSource);if(oe===-1)return;let v=x[oe];v!==void 0&&(v.update(X.inputSource,X.frame,c||r),v.dispatchEvent({type:X.type,data:X.inputSource}))}function H(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",V);for(let X=0;X<x.length;X++){let oe=g[X];oe!==null&&(g[X]=null,x[X].disconnect(oe))}D=null,O=null,_.reset(),e.setRenderTarget(p),f=null,d=null,u=null,s=null,E=null,pe.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",H),s.addEventListener("inputsourceschange",V),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(w),s.renderState.layers===void 0){let oe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new gn(f.framebufferWidth,f.framebufferHeight,{format:Vn,type:Di,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let oe=null,v=null,A=null;y.depth&&(A=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=y.stencil?fo:so,v=y.stencil?uo:Ms);let B={colorFormat:t.RGBA8,depthFormat:A,scaleFactor:o};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(B),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new gn(d.textureWidth,d.textureHeight,{format:Vn,type:Di,depthTexture:new Ea(d.textureWidth,d.textureHeight,v,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),pe.setContext(s),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function V(X){for(let oe=0;oe<X.removed.length;oe++){let v=X.removed[oe],A=g.indexOf(v);A>=0&&(g[A]=null,x[A].disconnect(v))}for(let oe=0;oe<X.added.length;oe++){let v=X.added[oe],A=g.indexOf(v);if(A===-1){for(let G=0;G<x.length;G++)if(G>=g.length){g.push(v),A=G;break}else if(g[G]===null){g[G]=v,A=G;break}if(A===-1)break}let B=x[A];B&&B.connect(v)}}let N=new U,Q=new U;function W(X,oe,v){N.setFromMatrixPosition(oe.matrixWorld),Q.setFromMatrixPosition(v.matrixWorld);let A=N.distanceTo(Q),B=oe.projectionMatrix.elements,G=v.projectionMatrix.elements,q=B[14]/(B[10]-1),le=B[14]/(B[10]+1),$=(B[9]+1)/B[5],Y=(B[9]-1)/B[5],L=(B[8]-1)/B[0],de=(G[8]+1)/G[0],j=q*L,_e=q*de,xe=A/(-L+de),Ie=xe*-L;if(oe.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ie),X.translateZ(xe),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),B[10]===-1)X.projectionMatrix.copy(oe.projectionMatrix),X.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let Pe=q+xe,k=le+xe,I=j-Ie,ie=_e+(A-Ie),ge=$*le/k*Pe,Me=Y*le/k*Pe;X.projectionMatrix.makePerspective(I,ie,ge,Me,Pe,k),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function Z(X,oe){oe===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(oe.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let oe=X.near,v=X.far;_.texture!==null&&(_.depthNear>0&&(oe=_.depthNear),_.depthFar>0&&(v=_.depthFar)),M.near=R.near=T.near=oe,M.far=R.far=T.far=v,(D!==M.near||O!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),D=M.near,O=M.far),T.layers.mask=X.layers.mask|2,R.layers.mask=X.layers.mask|4,M.layers.mask=T.layers.mask|R.layers.mask;let A=X.parent,B=M.cameras;Z(M,A);for(let G=0;G<B.length;G++)Z(B[G],A);B.length===2?W(M,T,R):M.projectionMatrix.copy(T.projectionMatrix),ae(X,M,A)};function ae(X,oe,v){v===null?X.matrix.copy(oe.matrixWorld):(X.matrix.copy(v.matrixWorld),X.matrix.invert(),X.matrix.multiply(oe.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(oe.projectionMatrix),X.projectionMatrixInverse.copy(oe.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=go*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let ce=null;function ne(X,oe){if(h=oe.getViewerPose(c||r),m=oe,h!==null){let v=h.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let A=!1;v.length!==M.cameras.length&&(M.cameras.length=0,A=!0);for(let G=0;G<v.length;G++){let q=v[G],le=null;if(f!==null)le=f.getViewport(q);else{let Y=u.getViewSubImage(d,q);le=Y.viewport,G===0&&(e.setRenderTargetTextures(E,Y.colorTexture,d.ignoreDepthValues?void 0:Y.depthStencilTexture),e.setRenderTarget(E))}let $=b[G];$===void 0&&($=new en,$.layers.enable(G),$.viewport=new It,b[G]=$),$.matrix.fromArray(q.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(q.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(le.x,le.y,le.width,le.height),G===0&&(M.matrix.copy($.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),A===!0&&M.cameras.push($)}let B=s.enabledFeatures;if(B&&B.includes("depth-sensing")){let G=u.getDepthInformation(v[0]);G&&G.isValid&&G.texture&&_.init(e,G,s.renderState)}}for(let v=0;v<x.length;v++){let A=g[v],B=x[v];A!==null&&B!==void 0&&B.update(A,oe,c||r)}ce&&ce(X,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),m=null}let pe=new bf;pe.setAnimationLoop(ne),this.setAnimationLoop=function(X){ce=X},this.dispose=function(){}}},_s=new Xn,Lx=new nt;function Dx(i,e){function t(y,p){y.matrixAutoUpdate===!0&&y.updateMatrix(),p.value.copy(y.matrix)}function n(y,p){p.color.getRGB(y.fogColor.value,Mf(i)),p.isFog?(y.fogNear.value=p.near,y.fogFar.value=p.far):p.isFogExp2&&(y.fogDensity.value=p.density)}function s(y,p,E,x,g){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(y,p):p.isMeshToonMaterial?(o(y,p),u(y,p)):p.isMeshPhongMaterial?(o(y,p),h(y,p)):p.isMeshStandardMaterial?(o(y,p),d(y,p),p.isMeshPhysicalMaterial&&f(y,p,g)):p.isMeshMatcapMaterial?(o(y,p),m(y,p)):p.isMeshDepthMaterial?o(y,p):p.isMeshDistanceMaterial?(o(y,p),_(y,p)):p.isMeshNormalMaterial?o(y,p):p.isLineBasicMaterial?(r(y,p),p.isLineDashedMaterial&&a(y,p)):p.isPointsMaterial?l(y,p,E,x):p.isSpriteMaterial?c(y,p):p.isShadowMaterial?(y.color.value.copy(p.color),y.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(y,p){y.opacity.value=p.opacity,p.color&&y.diffuse.value.copy(p.color),p.emissive&&y.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(y.map.value=p.map,t(p.map,y.mapTransform)),p.alphaMap&&(y.alphaMap.value=p.alphaMap,t(p.alphaMap,y.alphaMapTransform)),p.bumpMap&&(y.bumpMap.value=p.bumpMap,t(p.bumpMap,y.bumpMapTransform),y.bumpScale.value=p.bumpScale,p.side===$t&&(y.bumpScale.value*=-1)),p.normalMap&&(y.normalMap.value=p.normalMap,t(p.normalMap,y.normalMapTransform),y.normalScale.value.copy(p.normalScale),p.side===$t&&y.normalScale.value.negate()),p.displacementMap&&(y.displacementMap.value=p.displacementMap,t(p.displacementMap,y.displacementMapTransform),y.displacementScale.value=p.displacementScale,y.displacementBias.value=p.displacementBias),p.emissiveMap&&(y.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,y.emissiveMapTransform)),p.specularMap&&(y.specularMap.value=p.specularMap,t(p.specularMap,y.specularMapTransform)),p.alphaTest>0&&(y.alphaTest.value=p.alphaTest);let E=e.get(p),x=E.envMap,g=E.envMapRotation;x&&(y.envMap.value=x,_s.copy(g),_s.x*=-1,_s.y*=-1,_s.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),y.envMapRotation.value.setFromMatrix4(Lx.makeRotationFromEuler(_s)),y.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=p.reflectivity,y.ior.value=p.ior,y.refractionRatio.value=p.refractionRatio),p.lightMap&&(y.lightMap.value=p.lightMap,y.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,y.lightMapTransform)),p.aoMap&&(y.aoMap.value=p.aoMap,y.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,y.aoMapTransform))}function r(y,p){y.diffuse.value.copy(p.color),y.opacity.value=p.opacity,p.map&&(y.map.value=p.map,t(p.map,y.mapTransform))}function a(y,p){y.dashSize.value=p.dashSize,y.totalSize.value=p.dashSize+p.gapSize,y.scale.value=p.scale}function l(y,p,E,x){y.diffuse.value.copy(p.color),y.opacity.value=p.opacity,y.size.value=p.size*E,y.scale.value=x*.5,p.map&&(y.map.value=p.map,t(p.map,y.uvTransform)),p.alphaMap&&(y.alphaMap.value=p.alphaMap,t(p.alphaMap,y.alphaMapTransform)),p.alphaTest>0&&(y.alphaTest.value=p.alphaTest)}function c(y,p){y.diffuse.value.copy(p.color),y.opacity.value=p.opacity,y.rotation.value=p.rotation,p.map&&(y.map.value=p.map,t(p.map,y.mapTransform)),p.alphaMap&&(y.alphaMap.value=p.alphaMap,t(p.alphaMap,y.alphaMapTransform)),p.alphaTest>0&&(y.alphaTest.value=p.alphaTest)}function h(y,p){y.specular.value.copy(p.specular),y.shininess.value=Math.max(p.shininess,1e-4)}function u(y,p){p.gradientMap&&(y.gradientMap.value=p.gradientMap)}function d(y,p){y.metalness.value=p.metalness,p.metalnessMap&&(y.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,y.metalnessMapTransform)),y.roughness.value=p.roughness,p.roughnessMap&&(y.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,y.roughnessMapTransform)),p.envMap&&(y.envMapIntensity.value=p.envMapIntensity)}function f(y,p,E){y.ior.value=p.ior,p.sheen>0&&(y.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),y.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(y.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,y.sheenColorMapTransform)),p.sheenRoughnessMap&&(y.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,y.sheenRoughnessMapTransform))),p.clearcoat>0&&(y.clearcoat.value=p.clearcoat,y.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(y.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,y.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(y.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$t&&y.clearcoatNormalScale.value.negate())),p.dispersion>0&&(y.dispersion.value=p.dispersion),p.iridescence>0&&(y.iridescence.value=p.iridescence,y.iridescenceIOR.value=p.iridescenceIOR,y.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(y.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,y.iridescenceMapTransform)),p.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),p.transmission>0&&(y.transmission.value=p.transmission,y.transmissionSamplerMap.value=E.texture,y.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(y.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,y.transmissionMapTransform)),y.thickness.value=p.thickness,p.thicknessMap&&(y.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=p.attenuationDistance,y.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(y.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(y.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=p.specularIntensity,y.specularColor.value.copy(p.specularColor),p.specularColorMap&&(y.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,y.specularColorMapTransform)),p.specularIntensityMap&&(y.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,y.specularIntensityMapTransform))}function m(y,p){p.matcap&&(y.matcap.value=p.matcap)}function _(y,p){let E=e.get(p).light;y.referencePosition.value.setFromMatrixPosition(E.matrixWorld),y.nearDistance.value=E.shadow.camera.near,y.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Hx(i,e,t,n){let s={},o={},r=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,x){let g=x.program;n.uniformBlockBinding(E,g)}function c(E,x){let g=s[E.id];g===void 0&&(m(E),g=h(E),s[E.id]=g,E.addEventListener("dispose",y));let w=x.program;n.updateUBOMapping(E,w);let S=e.render.frame;o[E.id]!==S&&(d(E),o[E.id]=S)}function h(E){let x=u();E.__bindingPointIndex=x;let g=i.createBuffer(),w=E.__size,S=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,w,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,g),g}function u(){for(let E=0;E<a;E++)if(r.indexOf(E)===-1)return r.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let x=s[E.id],g=E.uniforms,w=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let S=0,T=g.length;S<T;S++){let R=Array.isArray(g[S])?g[S]:[g[S]];for(let b=0,M=R.length;b<M;b++){let D=R[b];if(f(D,S,b,w)===!0){let O=D.__offset,F=Array.isArray(D.value)?D.value:[D.value],H=0;for(let V=0;V<F.length;V++){let N=F[V],Q=_(N);typeof N=="number"||typeof N=="boolean"?(D.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,O+H,D.__data)):N.isMatrix3?(D.__data[0]=N.elements[0],D.__data[1]=N.elements[1],D.__data[2]=N.elements[2],D.__data[3]=0,D.__data[4]=N.elements[3],D.__data[5]=N.elements[4],D.__data[6]=N.elements[5],D.__data[7]=0,D.__data[8]=N.elements[6],D.__data[9]=N.elements[7],D.__data[10]=N.elements[8],D.__data[11]=0):(N.toArray(D.__data,H),H+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(E,x,g,w){let S=E.value,T=x+"_"+g;if(w[T]===void 0)return typeof S=="number"||typeof S=="boolean"?w[T]=S:w[T]=S.clone(),!0;{let R=w[T];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return w[T]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function m(E){let x=E.uniforms,g=0,w=16;for(let T=0,R=x.length;T<R;T++){let b=Array.isArray(x[T])?x[T]:[x[T]];for(let M=0,D=b.length;M<D;M++){let O=b[M],F=Array.isArray(O.value)?O.value:[O.value];for(let H=0,V=F.length;H<V;H++){let N=F[H],Q=_(N),W=g%w,Z=W%Q.boundary,ae=W+Z;g+=Z,ae!==0&&w-ae<Q.storage&&(g+=w-ae),O.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=g,g+=Q.storage}}}let S=g%w;return S>0&&(g+=w-S),E.__size=g,E.__cache={},this}function _(E){let x={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(x.boundary=4,x.storage=4):E.isVector2?(x.boundary=8,x.storage=8):E.isVector3||E.isColor?(x.boundary=16,x.storage=12):E.isVector4?(x.boundary=16,x.storage=16):E.isMatrix3?(x.boundary=48,x.storage=48):E.isMatrix4?(x.boundary=64,x.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),x}function y(E){let x=E.target;x.removeEventListener("dispose",y);let g=r.indexOf(x.__bindingPointIndex);r.splice(g,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete o[x.id]}function p(){for(let E in s)i.deleteBuffer(s[E]);r=[],s={},o={}}return{bind:l,update:c,dispose:p}}var Ma=class{constructor(e={}){let{canvas:t=B0(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;let m=new Uint32Array(4),_=new Int32Array(4),y=null,p=null,E=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Nt,this.toneMapping=Ki,this.toneMappingExposure=1;let g=this,w=!1,S=0,T=0,R=null,b=-1,M=null,D=new It,O=new It,F=null,H=new ve(0),V=0,N=t.width,Q=t.height,W=1,Z=null,ae=null,ce=new It(0,0,N,Q),ne=new It(0,0,N,Q),pe=!1,X=new rr,oe=!1,v=!1,A=new nt,B=new nt,G=new U,q=new It,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$=!1;function Y(){return R===null?W:1}let L=n;function de(P,te){return t.getContext(P,te)}try{let P={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${_h}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",Be,!1),L===null){let te="webgl2";if(L=de(te,P),L===null)throw de(te)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let j,_e,xe,Ie,Pe,k,I,ie,ge,Me,K,Se,ee,he,we,me,Ce,He,Ge,Ne,Xe,Ae,tt,z;function ue(){j=new jy(L),j.init(),Ae=new Ax(L,j),_e=new Wy(L,j,e,Ae),xe=new Tx(L,j),_e.reverseDepthBuffer&&d&&xe.buffers.depth.setReversed(!0),Ie=new Qy(L),Pe=new dx,k=new Rx(L,j,xe,Pe,_e,Ae,Ie),I=new Yy(g),ie=new Zy(g),ge=new rm(L),tt=new Gy(L,ge),Me=new Ky(L,ge,Ie,tt),K=new t_(L,Me,ge,Ie),Ge=new e_(L,_e,k),me=new Xy(Pe),Se=new ux(g,I,ie,j,_e,tt,me),ee=new Dx(g,Pe),he=new px,we=new vx(j),He=new zy(g,I,ie,xe,K,f,l),Ce=new bx(g,K,_e),z=new Hx(L,Ie,_e,xe),Ne=new Vy(L,j,Ie),Xe=new Jy(L,j,Ie),Ie.programs=Se.programs,g.capabilities=_e,g.extensions=j,g.properties=Pe,g.renderLists=he,g.shadowMap=Ce,g.state=xe,g.info=Ie}ue();let J=new Jc(g,L);this.xr=J,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let P=j.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=j.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(P){P!==void 0&&(W=P,this.setSize(N,Q,!1))},this.getSize=function(P){return P.set(N,Q)},this.setSize=function(P,te,ye=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=P,Q=te,t.width=Math.floor(P*W),t.height=Math.floor(te*W),ye===!0&&(t.style.width=P+"px",t.style.height=te+"px"),this.setViewport(0,0,P,te)},this.getDrawingBufferSize=function(P){return P.set(N*W,Q*W).floor()},this.setDrawingBufferSize=function(P,te,ye){N=P,Q=te,W=ye,t.width=Math.floor(P*ye),t.height=Math.floor(te*ye),this.setViewport(0,0,P,te)},this.getCurrentViewport=function(P){return P.copy(D)},this.getViewport=function(P){return P.copy(ce)},this.setViewport=function(P,te,ye,Ee){P.isVector4?ce.set(P.x,P.y,P.z,P.w):ce.set(P,te,ye,Ee),xe.viewport(D.copy(ce).multiplyScalar(W).round())},this.getScissor=function(P){return P.copy(ne)},this.setScissor=function(P,te,ye,Ee){P.isVector4?ne.set(P.x,P.y,P.z,P.w):ne.set(P,te,ye,Ee),xe.scissor(O.copy(ne).multiplyScalar(W).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(P){xe.setScissorTest(pe=P)},this.setOpaqueSort=function(P){Z=P},this.setTransparentSort=function(P){ae=P},this.getClearColor=function(P){return P.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor.apply(He,arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha.apply(He,arguments)},this.clear=function(P=!0,te=!0,ye=!0){let Ee=0;if(P){let se=!1;if(R!==null){let Ue=R.texture.format;se=Ue===Lh||Ue===Ih||Ue===Ph}if(se){let Ue=R.texture.type,We=Ue===Di||Ue===Ms||Ue===ir||Ue===uo||Ue===Rh||Ue===Ah,$e=He.getClearColor(),Ze=He.getClearAlpha(),ot=$e.r,ut=$e.g,je=$e.b;We?(m[0]=ot,m[1]=ut,m[2]=je,m[3]=Ze,L.clearBufferuiv(L.COLOR,0,m)):(_[0]=ot,_[1]=ut,_[2]=je,_[3]=Ze,L.clearBufferiv(L.COLOR,0,_))}else Ee|=L.COLOR_BUFFER_BIT}te&&(Ee|=L.DEPTH_BUFFER_BIT),ye&&(Ee|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),he.dispose(),we.dispose(),Pe.dispose(),I.dispose(),ie.dispose(),K.dispose(),tt.dispose(),z.dispose(),Se.dispose(),J.dispose(),J.removeEventListener("sessionstart",an),J.removeEventListener("sessionend",pn),re.stop()};function fe(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let P=Ie.autoReset,te=Ce.enabled,ye=Ce.autoUpdate,Ee=Ce.needsUpdate,se=Ce.type;ue(),Ie.autoReset=P,Ce.enabled=te,Ce.autoUpdate=ye,Ce.needsUpdate=Ee,Ce.type=se}function Be(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Ke(P){let te=P.target;te.removeEventListener("dispose",Ke),yt(te)}function yt(P){At(P),Pe.remove(P)}function At(P){let te=Pe.get(P).programs;te!==void 0&&(te.forEach(function(ye){Se.releaseProgram(ye)}),P.isShaderMaterial&&Se.releaseShaderCache(P))}this.renderBufferDirect=function(P,te,ye,Ee,se,Ue){te===null&&(te=le);let We=se.isMesh&&se.matrixWorld.determinant()<0,$e=Ds(P,te,ye,Ee,se);xe.setMaterial(Ee,We);let Ze=ye.index,ot=1;if(Ee.wireframe===!0){if(Ze=Me.getWireframeAttribute(ye),Ze===void 0)return;ot=2}let ut=ye.drawRange,je=ye.attributes.position,Tt=ut.start*ot,Ft=(ut.start+ut.count)*ot;Ue!==null&&(Tt=Math.max(Tt,Ue.start*ot),Ft=Math.min(Ft,(Ue.start+Ue.count)*ot)),Ze!==null?(Tt=Math.max(Tt,0),Ft=Math.min(Ft,Ze.count)):je!=null&&(Tt=Math.max(Tt,0),Ft=Math.min(Ft,je.count));let Vt=Ft-Tt;if(Vt<0||Vt===1/0)return;tt.setup(se,Ee,$e,ye,Ze);let Cn,Lt=Ne;if(Ze!==null&&(Cn=ge.get(Ze),Lt=Xe,Lt.setIndex(Cn)),se.isMesh)Ee.wireframe===!0?(xe.setLineWidth(Ee.wireframeLinewidth*Y()),Lt.setMode(L.LINES)):Lt.setMode(L.TRIANGLES);else if(se.isLine){let Je=Ee.linewidth;Je===void 0&&(Je=1),xe.setLineWidth(Je*Y()),se.isLineSegments?Lt.setMode(L.LINES):se.isLineLoop?Lt.setMode(L.LINE_LOOP):Lt.setMode(L.LINE_STRIP)}else se.isPoints?Lt.setMode(L.POINTS):se.isSprite&&Lt.setMode(L.TRIANGLES);if(se.isBatchedMesh)if(se._multiDrawInstances!==null)Lt.renderMultiDrawInstances(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount,se._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))Lt.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{let Je=se._multiDrawStarts,Ei=se._multiDrawCounts,Dt=se._multiDrawCount,ni=Ze?ge.get(Ze).bytesPerElement:1,Hs=Pe.get(Ee).currentProgram.getUniforms();for(let Hn=0;Hn<Dt;Hn++)Hs.setValue(L,"_gl_DrawID",Hn),Lt.render(Je[Hn]/ni,Ei[Hn])}else if(se.isInstancedMesh)Lt.renderInstances(Tt,Vt,se.count);else if(ye.isInstancedBufferGeometry){let Je=ye._maxInstanceCount!==void 0?ye._maxInstanceCount:1/0,Ei=Math.min(ye.instanceCount,Je);Lt.renderInstances(Tt,Vt,Ei)}else Lt.render(Tt,Vt)};function ft(P,te,ye){P.transparent===!0&&P.side===xt&&P.forceSinglePass===!1?(P.side=$t,P.needsUpdate=!0,kt(P,te,ye),P.side=gi,P.needsUpdate=!0,kt(P,te,ye),P.side=xt):kt(P,te,ye)}this.compile=function(P,te,ye=null){ye===null&&(ye=P),p=we.get(ye),p.init(te),x.push(p),ye.traverseVisible(function(se){se.isLight&&se.layers.test(te.layers)&&(p.pushLight(se),se.castShadow&&p.pushShadow(se))}),P!==ye&&P.traverseVisible(function(se){se.isLight&&se.layers.test(te.layers)&&(p.pushLight(se),se.castShadow&&p.pushShadow(se))}),p.setupLights();let Ee=new Set;return P.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let Ue=se.material;if(Ue)if(Array.isArray(Ue))for(let We=0;We<Ue.length;We++){let $e=Ue[We];ft($e,ye,se),Ee.add($e)}else ft(Ue,ye,se),Ee.add(Ue)}),x.pop(),p=null,Ee},this.compileAsync=function(P,te,ye=null){let Ee=this.compile(P,te,ye);return new Promise(se=>{function Ue(){if(Ee.forEach(function(We){Pe.get(We).currentProgram.isReady()&&Ee.delete(We)}),Ee.size===0){se(P);return}setTimeout(Ue,10)}j.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let at=null;function Qt(P){at&&at(P)}function an(){re.stop()}function pn(){re.start()}let re=new bf;re.setAnimationLoop(Qt),typeof self<"u"&&re.setContext(self),this.setAnimationLoop=function(P){at=P,J.setAnimationLoop(P),P===null?re.stop():re.start()},J.addEventListener("sessionstart",an),J.addEventListener("sessionend",pn),this.render=function(P,te){if(te!==void 0&&te.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),te.parent===null&&te.matrixWorldAutoUpdate===!0&&te.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(te),te=J.getCamera()),P.isScene===!0&&P.onBeforeRender(g,P,te,R),p=we.get(P,x.length),p.init(te),x.push(p),B.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),X.setFromProjectionMatrix(B),v=this.localClippingEnabled,oe=me.init(this.clippingPlanes,v),y=he.get(P,E.length),y.init(),E.push(y),J.enabled===!0&&J.isPresenting===!0){let Ue=g.xr.getDepthSensingMesh();Ue!==null&&Le(Ue,te,-1/0,g.sortObjects)}Le(P,te,0,g.sortObjects),y.finish(),g.sortObjects===!0&&y.sort(Z,ae),$=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,$&&He.addToRenderList(y,P),this.info.render.frame++,oe===!0&&me.beginShadows();let ye=p.state.shadowsArray;Ce.render(ye,P,te),oe===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();let Ee=y.opaque,se=y.transmissive;if(p.setupLights(),te.isArrayCamera){let Ue=te.cameras;if(se.length>0)for(let We=0,$e=Ue.length;We<$e;We++){let Ze=Ue[We];ht(Ee,se,P,Ze)}$&&He.render(P);for(let We=0,$e=Ue.length;We<$e;We++){let Ze=Ue[We];Ye(y,P,Ze,Ze.viewport)}}else se.length>0&&ht(Ee,se,P,te),$&&He.render(P),Ye(y,P,te);R!==null&&(k.updateMultisampleRenderTarget(R),k.updateRenderTargetMipmap(R)),P.isScene===!0&&P.onAfterRender(g,P,te),tt.resetDefaultState(),b=-1,M=null,x.pop(),x.length>0?(p=x[x.length-1],oe===!0&&me.setGlobalState(g.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?y=E[E.length-1]:y=null};function Le(P,te,ye,Ee){if(P.visible===!1)return;if(P.layers.test(te.layers)){if(P.isGroup)ye=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(te);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||X.intersectsSprite(P)){Ee&&q.setFromMatrixPosition(P.matrixWorld).applyMatrix4(B);let We=K.update(P),$e=P.material;$e.visible&&y.push(P,We,$e,ye,q.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||X.intersectsObject(P))){let We=K.update(P),$e=P.material;if(Ee&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),q.copy(P.boundingSphere.center)):(We.boundingSphere===null&&We.computeBoundingSphere(),q.copy(We.boundingSphere.center)),q.applyMatrix4(P.matrixWorld).applyMatrix4(B)),Array.isArray($e)){let Ze=We.groups;for(let ot=0,ut=Ze.length;ot<ut;ot++){let je=Ze[ot],Tt=$e[je.materialIndex];Tt&&Tt.visible&&y.push(P,We,Tt,ye,q.z,je)}}else $e.visible&&y.push(P,We,$e,ye,q.z,null)}}let Ue=P.children;for(let We=0,$e=Ue.length;We<$e;We++)Le(Ue[We],te,ye,Ee)}function Ye(P,te,ye,Ee){let se=P.opaque,Ue=P.transmissive,We=P.transparent;p.setupLightsView(ye),oe===!0&&me.setGlobalState(g.clippingPlanes,ye),Ee&&xe.viewport(D.copy(Ee)),se.length>0&&lt(se,te,ye),Ue.length>0&&lt(Ue,te,ye),We.length>0&&lt(We,te,ye),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function ht(P,te,ye,Ee){if((ye.isScene===!0?ye.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Ee.id]===void 0&&(p.state.transmissionRenderTarget[Ee.id]=new gn(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?un:Di,minFilter:ci,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_t.workingColorSpace}));let Ue=p.state.transmissionRenderTarget[Ee.id],We=Ee.viewport||D;Ue.setSize(We.z,We.w);let $e=g.getRenderTarget();g.setRenderTarget(Ue),g.getClearColor(H),V=g.getClearAlpha(),V<1&&g.setClearColor(16777215,.5),g.clear(),$&&He.render(ye);let Ze=g.toneMapping;g.toneMapping=Ki;let ot=Ee.viewport;if(Ee.viewport!==void 0&&(Ee.viewport=void 0),p.setupLightsView(Ee),oe===!0&&me.setGlobalState(g.clippingPlanes,Ee),lt(P,ye,Ee),k.updateMultisampleRenderTarget(Ue),k.updateRenderTargetMipmap(Ue),j.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let je=0,Tt=te.length;je<Tt;je++){let Ft=te[je],Vt=Ft.object,Cn=Ft.geometry,Lt=Ft.material,Je=Ft.group;if(Lt.side===xt&&Vt.layers.test(Ee.layers)){let Ei=Lt.side;Lt.side=$t,Lt.needsUpdate=!0,Ct(Vt,ye,Ee,Cn,Lt,Je),Lt.side=Ei,Lt.needsUpdate=!0,ut=!0}}ut===!0&&(k.updateMultisampleRenderTarget(Ue),k.updateRenderTargetMipmap(Ue))}g.setRenderTarget($e),g.setClearColor(H,V),ot!==void 0&&(Ee.viewport=ot),g.toneMapping=Ze}function lt(P,te,ye){let Ee=te.isScene===!0?te.overrideMaterial:null;for(let se=0,Ue=P.length;se<Ue;se++){let We=P[se],$e=We.object,Ze=We.geometry,ot=Ee===null?We.material:Ee,ut=We.group;$e.layers.test(ye.layers)&&Ct($e,te,ye,Ze,ot,ut)}}function Ct(P,te,ye,Ee,se,Ue){P.onBeforeRender(g,te,ye,Ee,se,Ue),P.modelViewMatrix.multiplyMatrices(ye.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),se.onBeforeRender(g,te,ye,Ee,P,Ue),se.transparent===!0&&se.side===xt&&se.forceSinglePass===!1?(se.side=$t,se.needsUpdate=!0,g.renderBufferDirect(ye,te,Ee,se,P,Ue),se.side=gi,se.needsUpdate=!0,g.renderBufferDirect(ye,te,Ee,se,P,Ue),se.side=xt):g.renderBufferDirect(ye,te,Ee,se,P,Ue),P.onAfterRender(g,te,ye,Ee,se,Ue)}function kt(P,te,ye){te.isScene!==!0&&(te=le);let Ee=Pe.get(P),se=p.state.lights,Ue=p.state.shadowsArray,We=se.state.version,$e=Se.getParameters(P,se.state,Ue,te,ye),Ze=Se.getProgramCacheKey($e),ot=Ee.programs;Ee.environment=P.isMeshStandardMaterial?te.environment:null,Ee.fog=te.fog,Ee.envMap=(P.isMeshStandardMaterial?ie:I).get(P.envMap||Ee.environment),Ee.envMapRotation=Ee.environment!==null&&P.envMap===null?te.environmentRotation:P.envMapRotation,ot===void 0&&(P.addEventListener("dispose",Ke),ot=new Map,Ee.programs=ot);let ut=ot.get(Ze);if(ut!==void 0){if(Ee.currentProgram===ut&&Ee.lightsStateVersion===We)return vi(P,$e),ut}else $e.uniforms=Se.getUniforms(P),P.onBeforeCompile($e,g),ut=Se.acquireProgram($e,Ze),ot.set(Ze,ut),Ee.uniforms=$e.uniforms;let je=Ee.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(je.clippingPlanes=me.uniform),vi(P,$e),Ee.needsLights=Pt(P),Ee.lightsStateVersion=We,Ee.needsLights&&(je.ambientLightColor.value=se.state.ambient,je.lightProbe.value=se.state.probe,je.directionalLights.value=se.state.directional,je.directionalLightShadows.value=se.state.directionalShadow,je.spotLights.value=se.state.spot,je.spotLightShadows.value=se.state.spotShadow,je.rectAreaLights.value=se.state.rectArea,je.ltc_1.value=se.state.rectAreaLTC1,je.ltc_2.value=se.state.rectAreaLTC2,je.pointLights.value=se.state.point,je.pointLightShadows.value=se.state.pointShadow,je.hemisphereLights.value=se.state.hemi,je.directionalShadowMap.value=se.state.directionalShadowMap,je.directionalShadowMatrix.value=se.state.directionalShadowMatrix,je.spotShadowMap.value=se.state.spotShadowMap,je.spotLightMatrix.value=se.state.spotLightMatrix,je.spotLightMap.value=se.state.spotLightMap,je.pointShadowMap.value=se.state.pointShadowMap,je.pointShadowMatrix.value=se.state.pointShadowMatrix),Ee.currentProgram=ut,Ee.uniformsList=null,ut}function mn(P){if(P.uniformsList===null){let te=P.currentProgram.getUniforms();P.uniformsList=ao.seqWithValue(te.seq,P.uniforms)}return P.uniformsList}function vi(P,te){let ye=Pe.get(P);ye.outputColorSpace=te.outputColorSpace,ye.batching=te.batching,ye.batchingColor=te.batchingColor,ye.instancing=te.instancing,ye.instancingColor=te.instancingColor,ye.instancingMorph=te.instancingMorph,ye.skinning=te.skinning,ye.morphTargets=te.morphTargets,ye.morphNormals=te.morphNormals,ye.morphColors=te.morphColors,ye.morphTargetsCount=te.morphTargetsCount,ye.numClippingPlanes=te.numClippingPlanes,ye.numIntersection=te.numClipIntersection,ye.vertexAlphas=te.vertexAlphas,ye.vertexTangents=te.vertexTangents,ye.toneMapping=te.toneMapping}function Ds(P,te,ye,Ee,se){te.isScene!==!0&&(te=le),k.resetTextureUnits();let Ue=te.fog,We=Ee.isMeshStandardMaterial?te.environment:null,$e=R===null?g.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:dn,Ze=(Ee.isMeshStandardMaterial?ie:I).get(Ee.envMap||We),ot=Ee.vertexColors===!0&&!!ye.attributes.color&&ye.attributes.color.itemSize===4,ut=!!ye.attributes.tangent&&(!!Ee.normalMap||Ee.anisotropy>0),je=!!ye.morphAttributes.position,Tt=!!ye.morphAttributes.normal,Ft=!!ye.morphAttributes.color,Vt=Ki;Ee.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Vt=g.toneMapping);let Cn=ye.morphAttributes.position||ye.morphAttributes.normal||ye.morphAttributes.color,Lt=Cn!==void 0?Cn.length:0,Je=Pe.get(Ee),Ei=p.state.lights;if(oe===!0&&(v===!0||P!==M)){let zn=P===M&&Ee.id===b;me.setState(Ee,P,zn)}let Dt=!1;Ee.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==Ei.state.version||Je.outputColorSpace!==$e||se.isBatchedMesh&&Je.batching===!1||!se.isBatchedMesh&&Je.batching===!0||se.isBatchedMesh&&Je.batchingColor===!0&&se.colorTexture===null||se.isBatchedMesh&&Je.batchingColor===!1&&se.colorTexture!==null||se.isInstancedMesh&&Je.instancing===!1||!se.isInstancedMesh&&Je.instancing===!0||se.isSkinnedMesh&&Je.skinning===!1||!se.isSkinnedMesh&&Je.skinning===!0||se.isInstancedMesh&&Je.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&Je.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&Je.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&Je.instancingMorph===!1&&se.morphTexture!==null||Je.envMap!==Ze||Ee.fog===!0&&Je.fog!==Ue||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==me.numPlanes||Je.numIntersection!==me.numIntersection)||Je.vertexAlphas!==ot||Je.vertexTangents!==ut||Je.morphTargets!==je||Je.morphNormals!==Tt||Je.morphColors!==Ft||Je.toneMapping!==Vt||Je.morphTargetsCount!==Lt)&&(Dt=!0):(Dt=!0,Je.__version=Ee.version);let ni=Je.currentProgram;Dt===!0&&(ni=kt(Ee,te,se));let Hs=!1,Hn=!1,Ho=!1,Wt=ni.getUniforms(),fi=Je.uniforms;if(xe.useProgram(ni.program)&&(Hs=!0,Hn=!0,Ho=!0),Ee.id!==b&&(b=Ee.id,Hn=!0),Hs||M!==P){xe.buffers.depth.getReversed()?(A.copy(P.projectionMatrix),k0(A),O0(A),Wt.setValue(L,"projectionMatrix",A)):Wt.setValue(L,"projectionMatrix",P.projectionMatrix),Wt.setValue(L,"viewMatrix",P.matrixWorldInverse);let zi=Wt.map.cameraPosition;zi!==void 0&&zi.setValue(L,G.setFromMatrixPosition(P.matrixWorld)),_e.logarithmicDepthBuffer&&Wt.setValue(L,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Ee.isMeshPhongMaterial||Ee.isMeshToonMaterial||Ee.isMeshLambertMaterial||Ee.isMeshBasicMaterial||Ee.isMeshStandardMaterial||Ee.isShaderMaterial)&&Wt.setValue(L,"isOrthographic",P.isOrthographicCamera===!0),M!==P&&(M=P,Hn=!0,Ho=!0)}if(se.isSkinnedMesh){Wt.setOptional(L,se,"bindMatrix"),Wt.setOptional(L,se,"bindMatrixInverse");let zn=se.skeleton;zn&&(zn.boneTexture===null&&zn.computeBoneTexture(),Wt.setValue(L,"boneTexture",zn.boneTexture,k))}se.isBatchedMesh&&(Wt.setOptional(L,se,"batchingTexture"),Wt.setValue(L,"batchingTexture",se._matricesTexture,k),Wt.setOptional(L,se,"batchingIdTexture"),Wt.setValue(L,"batchingIdTexture",se._indirectTexture,k),Wt.setOptional(L,se,"batchingColorTexture"),se._colorsTexture!==null&&Wt.setValue(L,"batchingColorTexture",se._colorsTexture,k));let No=ye.morphAttributes;if((No.position!==void 0||No.normal!==void 0||No.color!==void 0)&&Ge.update(se,ye,ni),(Hn||Je.receiveShadow!==se.receiveShadow)&&(Je.receiveShadow=se.receiveShadow,Wt.setValue(L,"receiveShadow",se.receiveShadow)),Ee.isMeshGouraudMaterial&&Ee.envMap!==null&&(fi.envMap.value=Ze,fi.flipEnvMap.value=Ze.isCubeTexture&&Ze.isRenderTargetTexture===!1?-1:1),Ee.isMeshStandardMaterial&&Ee.envMap===null&&te.environment!==null&&(fi.envMapIntensity.value=te.environmentIntensity),Hn&&(Wt.setValue(L,"toneMappingExposure",g.toneMappingExposure),Je.needsLights&&ke(fi,Ho),Ue&&Ee.fog===!0&&ee.refreshFogUniforms(fi,Ue),ee.refreshMaterialUniforms(fi,Ee,W,Q,p.state.transmissionRenderTarget[P.id]),ao.upload(L,mn(Je),fi,k)),Ee.isShaderMaterial&&Ee.uniformsNeedUpdate===!0&&(ao.upload(L,mn(Je),fi,k),Ee.uniformsNeedUpdate=!1),Ee.isSpriteMaterial&&Wt.setValue(L,"center",se.center),Wt.setValue(L,"modelViewMatrix",se.modelViewMatrix),Wt.setValue(L,"normalMatrix",se.normalMatrix),Wt.setValue(L,"modelMatrix",se.matrixWorld),Ee.isShaderMaterial||Ee.isRawShaderMaterial){let zn=Ee.uniformsGroups;for(let zi=0,Gi=zn.length;zi<Gi;zi++){let Iu=zn[zi];z.update(Iu,ni),z.bind(Iu,ni)}}return ni}function ke(P,te){P.ambientLightColor.needsUpdate=te,P.lightProbe.needsUpdate=te,P.directionalLights.needsUpdate=te,P.directionalLightShadows.needsUpdate=te,P.pointLights.needsUpdate=te,P.pointLightShadows.needsUpdate=te,P.spotLights.needsUpdate=te,P.spotLightShadows.needsUpdate=te,P.rectAreaLights.needsUpdate=te,P.hemisphereLights.needsUpdate=te}function Pt(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(P,te,ye){Pe.get(P.texture).__webglTexture=te,Pe.get(P.depthTexture).__webglTexture=ye;let Ee=Pe.get(P);Ee.__hasExternalTextures=!0,Ee.__autoAllocateDepthBuffer=ye===void 0,Ee.__autoAllocateDepthBuffer||j.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Ee.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,te){let ye=Pe.get(P);ye.__webglFramebuffer=te,ye.__useDefaultFramebuffer=te===void 0},this.setRenderTarget=function(P,te=0,ye=0){R=P,S=te,T=ye;let Ee=!0,se=null,Ue=!1,We=!1;if(P){let Ze=Pe.get(P);if(Ze.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(L.FRAMEBUFFER,null),Ee=!1;else if(Ze.__webglFramebuffer===void 0)k.setupRenderTarget(P);else if(Ze.__hasExternalTextures)k.rebindTextures(P,Pe.get(P.texture).__webglTexture,Pe.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let je=P.depthTexture;if(Ze.__boundDepthTexture!==je){if(je!==null&&Pe.has(je)&&(P.width!==je.image.width||P.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");k.setupDepthRenderbuffer(P)}}let ot=P.texture;(ot.isData3DTexture||ot.isDataArrayTexture||ot.isCompressedArrayTexture)&&(We=!0);let ut=Pe.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(ut[te])?se=ut[te][ye]:se=ut[te],Ue=!0):P.samples>0&&k.useMultisampledRTT(P)===!1?se=Pe.get(P).__webglMultisampledFramebuffer:Array.isArray(ut)?se=ut[ye]:se=ut,D.copy(P.viewport),O.copy(P.scissor),F=P.scissorTest}else D.copy(ce).multiplyScalar(W).floor(),O.copy(ne).multiplyScalar(W).floor(),F=pe;if(xe.bindFramebuffer(L.FRAMEBUFFER,se)&&Ee&&xe.drawBuffers(P,se),xe.viewport(D),xe.scissor(O),xe.setScissorTest(F),Ue){let Ze=Pe.get(P.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ze.__webglTexture,ye)}else if(We){let Ze=Pe.get(P.texture),ot=te||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ze.__webglTexture,ye||0,ot)}b=-1},this.readRenderTargetPixels=function(P,te,ye,Ee,se,Ue,We){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $e=Pe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&We!==void 0&&($e=$e[We]),$e){xe.bindFramebuffer(L.FRAMEBUFFER,$e);try{let Ze=P.texture,ot=Ze.format,ut=Ze.type;if(!_e.textureFormatReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_e.textureTypeReadable(ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}te>=0&&te<=P.width-Ee&&ye>=0&&ye<=P.height-se&&L.readPixels(te,ye,Ee,se,Ae.convert(ot),Ae.convert(ut),Ue)}finally{let Ze=R!==null?Pe.get(R).__webglFramebuffer:null;xe.bindFramebuffer(L.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(P,te,ye,Ee,se,Ue,We){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $e=Pe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&We!==void 0&&($e=$e[We]),$e){let Ze=P.texture,ot=Ze.format,ut=Ze.type;if(!_e.textureFormatReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_e.textureTypeReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(te>=0&&te<=P.width-Ee&&ye>=0&&ye<=P.height-se){xe.bindFramebuffer(L.FRAMEBUFFER,$e);let je=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,je),L.bufferData(L.PIXEL_PACK_BUFFER,Ue.byteLength,L.STREAM_READ),L.readPixels(te,ye,Ee,se,Ae.convert(ot),Ae.convert(ut),0);let Tt=R!==null?Pe.get(R).__webglFramebuffer:null;xe.bindFramebuffer(L.FRAMEBUFFER,Tt);let Ft=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await U0(L,Ft,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,je),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Ue),L.deleteBuffer(je),L.deleteSync(Ft),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,te=null,ye=0){P.isTexture!==!0&&(qo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),te=arguments[0]||null,P=arguments[1]);let Ee=Math.pow(2,-ye),se=Math.floor(P.image.width*Ee),Ue=Math.floor(P.image.height*Ee),We=te!==null?te.x:0,$e=te!==null?te.y:0;k.setTexture2D(P,0),L.copyTexSubImage2D(L.TEXTURE_2D,ye,0,0,We,$e,se,Ue),xe.unbindTexture()},this.copyTextureToTexture=function(P,te,ye=null,Ee=null,se=0){P.isTexture!==!0&&(qo("WebGLRenderer: copyTextureToTexture function signature has changed."),Ee=arguments[0]||null,P=arguments[1],te=arguments[2],se=arguments[3]||0,ye=null);let Ue,We,$e,Ze,ot,ut,je,Tt,Ft,Vt=P.isCompressedTexture?P.mipmaps[se]:P.image;ye!==null?(Ue=ye.max.x-ye.min.x,We=ye.max.y-ye.min.y,$e=ye.isBox3?ye.max.z-ye.min.z:1,Ze=ye.min.x,ot=ye.min.y,ut=ye.isBox3?ye.min.z:0):(Ue=Vt.width,We=Vt.height,$e=Vt.depth||1,Ze=0,ot=0,ut=0),Ee!==null?(je=Ee.x,Tt=Ee.y,Ft=Ee.z):(je=0,Tt=0,Ft=0);let Cn=Ae.convert(te.format),Lt=Ae.convert(te.type),Je;te.isData3DTexture?(k.setTexture3D(te,0),Je=L.TEXTURE_3D):te.isDataArrayTexture||te.isCompressedArrayTexture?(k.setTexture2DArray(te,0),Je=L.TEXTURE_2D_ARRAY):(k.setTexture2D(te,0),Je=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,te.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,te.unpackAlignment);let Ei=L.getParameter(L.UNPACK_ROW_LENGTH),Dt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),ni=L.getParameter(L.UNPACK_SKIP_PIXELS),Hs=L.getParameter(L.UNPACK_SKIP_ROWS),Hn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Vt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Vt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ze),L.pixelStorei(L.UNPACK_SKIP_ROWS,ot),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ut);let Ho=P.isDataArrayTexture||P.isData3DTexture,Wt=te.isDataArrayTexture||te.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){let fi=Pe.get(P),No=Pe.get(te),zn=Pe.get(fi.__renderTarget),zi=Pe.get(No.__renderTarget);xe.bindFramebuffer(L.READ_FRAMEBUFFER,zn.__webglFramebuffer),xe.bindFramebuffer(L.DRAW_FRAMEBUFFER,zi.__webglFramebuffer);for(let Gi=0;Gi<$e;Gi++)Ho&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pe.get(P).__webglTexture,se,ut+Gi),P.isDepthTexture?(Wt&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pe.get(te).__webglTexture,se,Ft+Gi),L.blitFramebuffer(Ze,ot,Ue,We,je,Tt,Ue,We,L.DEPTH_BUFFER_BIT,L.NEAREST)):Wt?L.copyTexSubImage3D(Je,se,je,Tt,Ft+Gi,Ze,ot,Ue,We):L.copyTexSubImage2D(Je,se,je,Tt,Ft+Gi,Ze,ot,Ue,We);xe.bindFramebuffer(L.READ_FRAMEBUFFER,null),xe.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Wt?P.isDataTexture||P.isData3DTexture?L.texSubImage3D(Je,se,je,Tt,Ft,Ue,We,$e,Cn,Lt,Vt.data):te.isCompressedArrayTexture?L.compressedTexSubImage3D(Je,se,je,Tt,Ft,Ue,We,$e,Cn,Vt.data):L.texSubImage3D(Je,se,je,Tt,Ft,Ue,We,$e,Cn,Lt,Vt):P.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,se,je,Tt,Ue,We,Cn,Lt,Vt.data):P.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,se,je,Tt,Vt.width,Vt.height,Cn,Vt.data):L.texSubImage2D(L.TEXTURE_2D,se,je,Tt,Ue,We,Cn,Lt,Vt);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ei),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Dt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ni),L.pixelStorei(L.UNPACK_SKIP_ROWS,Hs),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Hn),se===0&&te.generateMipmaps&&L.generateMipmap(Je),xe.unbindTexture()},this.copyTextureToTexture3D=function(P,te,ye=null,Ee=null,se=0){return P.isTexture!==!0&&(qo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ye=arguments[0]||null,Ee=arguments[1]||null,P=arguments[2],te=arguments[3],se=arguments[4]||0),qo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,te,ye,Ee,se)},this.initRenderTarget=function(P){Pe.get(P).__webglFramebuffer===void 0&&k.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?k.setTextureCube(P,0):P.isData3DTexture?k.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?k.setTexture2DArray(P,0):k.setTexture2D(P,0),xe.unbindTexture()},this.resetState=function(){S=0,T=0,R=null,xe.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}},ba=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ve(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var bs=class extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},xo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Bc,this.updateRanges=[],this.version=0,this.uuid=Wn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,o=this.stride;s<o;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},bn=new U,ws=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ai(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Bt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ai(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ai(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ai(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ai(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),s=Bt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),s=Bt(s,this.array),o=Bt(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=o,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return new ct(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Yn=class extends Pn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zs,Fo=new U,js=new U,Ks=new U,Js=new Te,zo=new Te,Af=new nt,qr=new U,Go=new U,$r=new U,Ld=new Te,Wl=new Te,Dd=new Te,hi=class extends vt{constructor(e=new Yn){if(super(),this.isSprite=!0,this.type="Sprite",Zs===void 0){Zs=new it;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xo(t,5);Zs.setIndex([0,1,2,0,2,3]),Zs.setAttribute("position",new ws(n,3,0,!1)),Zs.setAttribute("uv",new ws(n,2,3,!1))}this.geometry=Zs,this.material=e,this.center=new Te(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),js.setFromMatrixScale(this.matrixWorld),Af.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ks.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&js.multiplyScalar(-Ks.z);let n=this.material.rotation,s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));let r=this.center;Zr(qr.set(-.5,-.5,0),Ks,r,js,s,o),Zr(Go.set(.5,-.5,0),Ks,r,js,s,o),Zr($r.set(.5,.5,0),Ks,r,js,s,o),Ld.set(0,0),Wl.set(1,0),Dd.set(1,1);let a=e.ray.intersectTriangle(qr,Go,$r,!1,Fo);if(a===null&&(Zr(Go.set(-.5,.5,0),Ks,r,js,s,o),Wl.set(0,1),a=e.ray.intersectTriangle(qr,$r,Go,!1,Fo),a===null))return;let l=e.ray.origin.distanceTo(Fo);l<e.near||l>e.far||t.push({distance:l,point:Fo.clone(),uv:Ci.getInterpolation(Fo,qr,Go,$r,Ld,Wl,Dd,new Te),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Zr(i,e,t,n,s,o){Js.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(zo.x=o*Js.x-s*Js.y,zo.y=s*Js.x+o*Js.y):zo.copy(Js),i.copy(e),i.x+=zo.x,i.y+=zo.y,i.applyMatrix4(Af)}var Hd=new U,Nd=new It,Bd=new It,Nx=new U,Ud=new nt,jr=new U,Xl=new Un,kd=new nt,Yl=new Ni,wa=class extends C{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Nu,this.bindMatrix=new nt,this.bindMatrixInverse=new nt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Sn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,jr),this.boundingBox.expandByPoint(jr)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Un),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,jr),this.boundingSphere.expandByPoint(jr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xl.copy(this.boundingSphere),Xl.applyMatrix4(s),e.ray.intersectsSphere(Xl)!==!1&&(kd.copy(s).invert(),Yl.copy(e.ray).applyMatrix4(kd),!(this.boundingBox!==null&&Yl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Yl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new It,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let o=1/e.manhattanLength();o!==1/0?e.multiplyScalar(o):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Nu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===l0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Nd.fromBufferAttribute(s.attributes.skinIndex,e),Bd.fromBufferAttribute(s.attributes.skinWeight,e),Hd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let o=0;o<4;o++){let r=Bd.getComponent(o);if(r!==0){let a=Nd.getComponent(o);Ud.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Nx.copy(Hd).applyMatrix4(Ud),r)}}return t.applyMatrix4(this.bindMatrixInverse)}},ar=class extends vt{constructor(){super(),this.isBone=!0,this.type="Bone"}},lr=class extends cn{constructor(e=null,t=1,n=1,s,o,r,a,l,c=xn,h=xn,u,d){super(null,r,a,l,c,h,s,o,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Od=new nt,Bx=new nt,Ta=class i{constructor(e=[],t=[]){this.uuid=Wn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new nt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new nt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let o=0,r=e.length;o<r;o++){let a=e[o]?e[o].matrixWorld:Bx;Od.multiplyMatrices(a,t[o]),Od.toArray(n,o*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new lr(t,e,e,Vn,Tn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let o=e.bones[n],r=t[o];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",o),r=new ar),this.bones.push(r),this.boneInverses.push(new nt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,o=t.length;s<o;s++){let r=t[s];e.bones.push(r.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Ts=class extends ct{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qs=new nt,Fd=new nt,Kr=[],zd=new Sn,Ux=new nt,Vo=new C,Wo=new Un,In=class extends C{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ts(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ux)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qs),zd.copy(e.boundingBox).applyMatrix4(Qs),this.boundingBox.union(zd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Un),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qs),Wo.copy(e.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union(Wo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=e*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Vo.geometry=this.geometry,Vo.material=this.material,Vo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wo.copy(this.boundingSphere),Wo.applyMatrix4(n),e.ray.intersectsSphere(Wo)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Qs),Fd.multiplyMatrices(n,Qs),Vo.matrixWorld=Fd,Vo.raycast(e,Kr);for(let r=0,a=Kr.length;r<a;r++){let l=Kr[r];l.instanceId=o,l.object=this,t.push(l)}Kr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ts(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new lr(new Float32Array(s*this.count),s,this.count,Ch,Tn));let o=this.morphTexture.source.data.data,r=0;for(let c=0;c<n.length;c++)r+=n[c];let a=this.geometry.morphTargetsRelative?1:1-r,l=s*e;o[l]=a,o.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ut=class extends Pn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Sa=new U,Ra=new U,Gd=new nt,Xo=new Ni,Jr=new Un,ql=new U,Vd=new U,kn=class extends vt{constructor(e=new it,t=new Ut){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,o=t.count;s<o;s++)Sa.fromBufferAttribute(t,s-1),Ra.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Sa.distanceTo(Ra);e.setAttribute("lineDistance",new rt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,o=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere),Jr.applyMatrix4(s),Jr.radius+=o,e.ray.intersectsSphere(Jr)===!1)return;Gd.copy(s).invert(),Xo.copy(e.ray).applyMatrix4(Gd);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,r.start),m=Math.min(h.count,r.start+r.count);for(let _=f,y=m-1;_<y;_+=c){let p=h.getX(_),E=h.getX(_+1),x=Qr(this,e,Xo,l,p,E);x&&t.push(x)}if(this.isLineLoop){let _=h.getX(m-1),y=h.getX(f),p=Qr(this,e,Xo,l,_,y);p&&t.push(p)}}else{let f=Math.max(0,r.start),m=Math.min(d.count,r.start+r.count);for(let _=f,y=m-1;_<y;_+=c){let p=Qr(this,e,Xo,l,_,_+1);p&&t.push(p)}if(this.isLineLoop){let _=Qr(this,e,Xo,l,m-1,f);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};function Qr(i,e,t,n,s,o){let r=i.geometry.attributes.position;if(Sa.fromBufferAttribute(r,s),Ra.fromBufferAttribute(r,o),t.distanceSqToSegment(Sa,Ra,ql,Vd)>n)return;ql.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ql);if(!(l<e.near||l>e.far))return{distance:l,point:Vd.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Wd=new U,Xd=new U,Xt=class extends kn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,o=t.count;s<o;s+=2)Wd.fromBufferAttribute(t,s),Xd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Wd.distanceTo(Xd);e.setAttribute("lineDistance",new rt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Aa=class extends kn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},En=class extends Pn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Yd=new nt,Qc=new Ni,ea=new Un,ta=new U,sn=class extends vt{constructor(e=new it,t=new En){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,o=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(s),ea.radius+=o,e.ray.intersectsSphere(ea)===!1)return;Yd.copy(s).invert(),Qc.copy(e.ray).applyMatrix4(Yd);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let m=d,_=f;m<_;m++){let y=c.getX(m);ta.fromBufferAttribute(u,y),qd(ta,y,l,s,e,t,this)}}else{let d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let m=d,_=f;m<_;m++)ta.fromBufferAttribute(u,m),qd(ta,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};function qd(i,e,t,n,s,o,r){let a=Qc.distanceSqToPoint(i);if(a<t){let l=new U;Qc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var qn=class extends cn{constructor(e,t,n,s,o,r,a,l,c){super(e,t,n,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},$n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),o=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),o+=n.distanceTo(s),t.push(o),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,o=n.length,r;t?r=t:r=e*n[o-1];let a=0,l=o-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-r,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(o-1);let h=n[s],d=n[s+1]-h,f=(r-h)/d;return(s+f)/(o-1)}getTangent(e,t){let s=e-1e-4,o=e+1e-4;s<0&&(s=0),o>1&&(o=1);let r=this.getPoint(s),a=this.getPoint(o),l=t||(r.isVector2?new Te:new U);return l.copy(a).sub(r).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new U,s=[],o=[],r=[],a=new U,l=new nt;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new U)}o[0]=new U,r[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let f=1;f<=e;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Kt(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(l.makeRotationAxis(a,m))}r[f].crossVectors(s[f],o[f])}if(t===!0){let f=Math.acos(Kt(o[0].dot(o[e]),-1,1));f/=e,s[0].dot(a.crossVectors(o[0],o[e]))>0&&(f=-f);for(let m=1;m<=e;m++)o[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),r[m].crossVectors(s[m],o[m])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},cr=class extends $n{constructor(e=0,t=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Te){let n=t,s=Math.PI*2,o=this.aEndAngle-this.aStartAngle,r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);let a=this.aStartAngle+e*o,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},eh=class extends cr{constructor(e,t,n,s,o,r){super(e,t,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}};function Nh(){let i=0,e=0,t=0,n=0;function s(o,r,a,l){i=o,e=a,t=-3*o+3*r-2*a-l,n=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){s(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,h,u){let d=(r-o)/c-(a-o)/(c+h)+(a-r)/h,f=(a-r)/h-(l-r)/(h+u)+(l-a)/u;d*=h,f*=h,s(r,a,d,f)},calc:function(o){let r=o*o,a=r*o;return i+e*o+t*r+n*a}}}var na=new U,$l=new Nh,Zl=new Nh,jl=new Nh,Ln=class extends $n{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,o=s.length,r=(o-(this.closed?0:1))*e,a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%o]:(na.subVectors(s[0],s[1]).add(s[0]),c=na);let u=s[a%o],d=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(na.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=na),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),m<1e-4&&(m=_),y<1e-4&&(y=_),$l.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,_,y),Zl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,_,y),jl.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,_,y)}else this.curveType==="catmullrom"&&($l.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Zl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),jl.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set($l.calc(l),Zl.calc(l),jl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function $d(i,e,t,n,s){let o=(n-e)*.5,r=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+o+r)*l+(-3*t+3*n-2*o-r)*a+o*i+t}function kx(i,e){let t=1-i;return t*t*e}function Ox(i,e){return 2*(1-i)*i*e}function Fx(i,e){return i*i*e}function Jo(i,e,t,n){return kx(i,e)+Ox(i,t)+Fx(i,n)}function zx(i,e){let t=1-i;return t*t*t*e}function Gx(i,e){let t=1-i;return 3*t*t*i*e}function Vx(i,e){return 3*(1-i)*i*i*e}function Wx(i,e){return i*i*i*e}function Qo(i,e,t,n,s){return zx(i,e)+Gx(i,t)+Vx(i,n)+Wx(i,s)}var Ca=class extends $n{constructor(e=new Te,t=new Te,n=new Te,s=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Te){let n=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Qo(e,s.x,o.x,r.x,a.x),Qo(e,s.y,o.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},th=class extends $n{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Qo(e,s.x,o.x,r.x,a.x),Qo(e,s.y,o.y,r.y,a.y),Qo(e,s.z,o.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Pa=class extends $n{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nh=class extends $n{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ia=class extends $n{constructor(e=new Te,t=new Te,n=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Te){let n=t,s=this.v0,o=this.v1,r=this.v2;return n.set(Jo(e,s.x,o.x,r.x),Jo(e,s.y,o.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},La=class extends $n{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,o=this.v1,r=this.v2;return n.set(Jo(e,s.x,o.x,r.x),Jo(e,s.y,o.y,r.y),Jo(e,s.z,o.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Da=class extends $n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){let n=t,s=this.points,o=(s.length-1)*e,r=Math.floor(o),a=o-r,l=s[r===0?r:r-1],c=s[r],h=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return n.set($d(a,l.x,c.x,h.x,u.x),$d(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Te().fromArray(s))}return this}},Ha=Object.freeze({__proto__:null,ArcCurve:eh,CatmullRomCurve3:Ln,CubicBezierCurve:Ca,CubicBezierCurve3:th,EllipseCurve:cr,LineCurve:Pa,LineCurve3:nh,QuadraticBezierCurve:Ia,QuadraticBezierCurve3:La,SplineCurve:Da}),ih=class extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ha[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),o=0;for(;o<s.length;){if(s[o]>=n){let r=s[o]-n,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,t)}o++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,o=this.curves;s<o.length;s++){let r=o[s],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ha[s.type]().fromJSON(s))}return this}},Na=class extends ih{constructor(e){super(),this.type="Path",this.currentPoint=new Te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Pa(this.currentPoint.clone(),new Te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let o=new Ia(this.currentPoint.clone(),new Te(e,t),new Te(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,o,r){let a=new Ca(this.currentPoint.clone(),new Te(e,t),new Te(n,s),new Te(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Da(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,o,r){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,o,r),this}absarc(e,t,n,s,o,r){return this.absellipse(e,t,n,n,s,o,r),this}ellipse(e,t,n,s,o,r,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,o,r,a,l),this}absellipse(e,t,n,s,o,r,a,l){let c=new cr(e,t,n,s,o,r,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Oe=class i extends it{constructor(e=1,t=1,n=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),o=Math.floor(o);let h=[],u=[],d=[],f=[],m=0,_=[],y=n/2,p=0;E(),r===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(f,2));function E(){let g=new U,w=new U,S=0,T=(t-e)/n;for(let R=0;R<=o;R++){let b=[],M=R/o,D=M*(t-e)+e;for(let O=0;O<=s;O++){let F=O/s,H=F*l+a,V=Math.sin(H),N=Math.cos(H);w.x=D*V,w.y=-M*n+y,w.z=D*N,u.push(w.x,w.y,w.z),g.set(V,T,N).normalize(),d.push(g.x,g.y,g.z),f.push(F,1-M),b.push(m++)}_.push(b)}for(let R=0;R<s;R++)for(let b=0;b<o;b++){let M=_[b][R],D=_[b+1][R],O=_[b+1][R+1],F=_[b][R+1];(e>0||b!==0)&&(h.push(M,D,F),S+=3),(t>0||b!==o-1)&&(h.push(D,O,F),S+=3)}c.addGroup(p,S,0),p+=S}function x(g){let w=m,S=new Te,T=new U,R=0,b=g===!0?e:t,M=g===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,y*M,0),d.push(0,M,0),f.push(.5,.5),m++;let D=m;for(let O=0;O<=s;O++){let H=O/s*l+a,V=Math.cos(H),N=Math.sin(H);T.x=b*N,T.y=y*M,T.z=b*V,u.push(T.x,T.y,T.z),d.push(0,M,0),S.x=V*.5+.5,S.y=N*.5*M+.5,f.push(S.x,S.y),m++}for(let O=0;O<s;O++){let F=w+O,H=D+O;g===!0?h.push(H,H+1,F):h.push(H+1,H,F),R+=3}c.addGroup(p,R,g===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},wt=class i extends Oe{constructor(e=1,t=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,e,t,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},hr=class i extends it{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let o=[],r=[];a(s),c(n),h(),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(o.slice(),3)),this.setAttribute("uv",new rt(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let x=new U,g=new U,w=new U;for(let S=0;S<t.length;S+=3)f(t[S+0],x),f(t[S+1],g),f(t[S+2],w),l(x,g,w,E)}function l(E,x,g,w){let S=w+1,T=[];for(let R=0;R<=S;R++){T[R]=[];let b=E.clone().lerp(g,R/S),M=x.clone().lerp(g,R/S),D=S-R;for(let O=0;O<=D;O++)O===0&&R===S?T[R][O]=b:T[R][O]=b.clone().lerp(M,O/D)}for(let R=0;R<S;R++)for(let b=0;b<2*(S-R)-1;b++){let M=Math.floor(b/2);b%2===0?(d(T[R][M+1]),d(T[R+1][M]),d(T[R][M])):(d(T[R][M+1]),d(T[R+1][M+1]),d(T[R+1][M]))}}function c(E){let x=new U;for(let g=0;g<o.length;g+=3)x.x=o[g+0],x.y=o[g+1],x.z=o[g+2],x.normalize().multiplyScalar(E),o[g+0]=x.x,o[g+1]=x.y,o[g+2]=x.z}function h(){let E=new U;for(let x=0;x<o.length;x+=3){E.x=o[x+0],E.y=o[x+1],E.z=o[x+2];let g=y(E)/2/Math.PI+.5,w=p(E)/Math.PI+.5;r.push(g,1-w)}m(),u()}function u(){for(let E=0;E<r.length;E+=6){let x=r[E+0],g=r[E+2],w=r[E+4],S=Math.max(x,g,w),T=Math.min(x,g,w);S>.9&&T<.1&&(x<.2&&(r[E+0]+=1),g<.2&&(r[E+2]+=1),w<.2&&(r[E+4]+=1))}}function d(E){o.push(E.x,E.y,E.z)}function f(E,x){let g=E*3;x.x=e[g+0],x.y=e[g+1],x.z=e[g+2]}function m(){let E=new U,x=new U,g=new U,w=new U,S=new Te,T=new Te,R=new Te;for(let b=0,M=0;b<o.length;b+=9,M+=6){E.set(o[b+0],o[b+1],o[b+2]),x.set(o[b+3],o[b+4],o[b+5]),g.set(o[b+6],o[b+7],o[b+8]),S.set(r[M+0],r[M+1]),T.set(r[M+2],r[M+3]),R.set(r[M+4],r[M+5]),w.copy(E).add(x).add(g).divideScalar(3);let D=y(w);_(S,M+0,E,D),_(T,M+2,x,D),_(R,M+4,g,D)}}function _(E,x,g,w){w<0&&E.x===1&&(r[x]=E.x-1),g.x===0&&g.z===0&&(r[x]=w/2/Math.PI+.5)}function y(E){return Math.atan2(E.z,-E.x)}function p(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Ba=class i extends hr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ia=new U,sa=new U,Kl=new U,oa=new Ci,Jt=class extends it{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),o=Math.cos(oo*t),r=e.getIndex(),a=e.getAttribute("position"),l=r?r.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let m=0;m<l;m+=3){r?(c[0]=r.getX(m),c[1]=r.getX(m+1),c[2]=r.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:_,b:y,c:p}=oa;if(_.fromBufferAttribute(a,c[0]),y.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),oa.getNormal(Kl),u[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,u[1]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let E=0;E<3;E++){let x=(E+1)%3,g=u[E],w=u[x],S=oa[h[E]],T=oa[h[x]],R=`${g}_${w}`,b=`${w}_${g}`;b in d&&d[b]?(Kl.dot(d[b].normal)<=o&&(f.push(S.x,S.y,S.z),f.push(T.x,T.y,T.z)),d[b]=null):R in d||(d[R]={index0:c[E],index1:c[x],normal:Kl.clone()})}}for(let m in d)if(d[m]){let{index0:_,index1:y}=d[m];ia.fromBufferAttribute(a,_),sa.fromBufferAttribute(a,y),f.push(ia.x,ia.y,ia.z),f.push(sa.x,sa.y,sa.z)}this.setAttribute("position",new rt(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Qi=class extends Na{constructor(e){super(e),this.uuid=Wn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Na().fromJSON(s))}return this}},Xx={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,o=Cf(i,0,s,t,!0),r=[];if(!o||o.next===o.prev)return r;let a,l,c,h,u,d,f;if(n&&(o=jx(i,e,o,t)),i.length>80*t){a=c=i[0],l=h=i[1];for(let m=t;m<s;m+=t)u=i[m],d=i[m+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return ur(o,r,t,a,l,f,0),r}};function Cf(i,e,t,n,s){let o,r;if(s===a1(i,e,t,n)>0)for(o=e;o<t;o+=n)r=Zd(o,i[o],i[o+1],r);else for(o=t-n;o>=e;o-=n)r=Zd(o,i[o],i[o+1],r);return r&&Ja(r,r.next)&&(fr(r),r=r.next),r}function Ss(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ja(t,t.next)||Yt(t.prev,t,t.next)===0)){if(fr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ur(i,e,t,n,s,o,r){if(!i)return;!r&&o&&t1(i,n,s,o);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,o?qx(i,n,s,o):Yx(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),fr(i),i=c.next,a=c.next;continue}if(i=c,i===a){r?r===1?(i=$x(Ss(i),e,t),ur(i,e,t,n,s,o,2)):r===2&&Zx(i,e,t,n,s,o):ur(Ss(i),e,t,n,s,o,1);break}}}function Yx(i){let e=i.prev,t=i,n=i.next;if(Yt(e,t,n)>=0)return!1;let s=e.x,o=t.x,r=n.x,a=e.y,l=t.y,c=n.y,h=s<o?s<r?s:r:o<r?o:r,u=a<l?a<c?a:c:l<c?l:c,d=s>o?s>r?s:r:o>r?o:r,f=a>l?a>c?a:c:l>c?l:c,m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&no(s,a,o,l,r,c,m.x,m.y)&&Yt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function qx(i,e,t,n){let s=i.prev,o=i,r=i.next;if(Yt(s,o,r)>=0)return!1;let a=s.x,l=o.x,c=r.x,h=s.y,u=o.y,d=r.y,f=a<l?a<c?a:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,_=a>l?a>c?a:c:l>c?l:c,y=h>u?h>d?h:d:u>d?u:d,p=sh(f,m,e,t,n),E=sh(_,y,e,t,n),x=i.prevZ,g=i.nextZ;for(;x&&x.z>=p&&g&&g.z<=E;){if(x.x>=f&&x.x<=_&&x.y>=m&&x.y<=y&&x!==s&&x!==r&&no(a,h,l,u,c,d,x.x,x.y)&&Yt(x.prev,x,x.next)>=0||(x=x.prevZ,g.x>=f&&g.x<=_&&g.y>=m&&g.y<=y&&g!==s&&g!==r&&no(a,h,l,u,c,d,g.x,g.y)&&Yt(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=_&&x.y>=m&&x.y<=y&&x!==s&&x!==r&&no(a,h,l,u,c,d,x.x,x.y)&&Yt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;g&&g.z<=E;){if(g.x>=f&&g.x<=_&&g.y>=m&&g.y<=y&&g!==s&&g!==r&&no(a,h,l,u,c,d,g.x,g.y)&&Yt(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0}function $x(i,e,t){let n=i;do{let s=n.prev,o=n.next.next;!Ja(s,o)&&Pf(s,n,n.next,o)&&dr(s,o)&&dr(o,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(o.i/t|0),fr(n),fr(n.next),n=i=o),n=n.next}while(n!==i);return Ss(n)}function Zx(i,e,t,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&s1(r,a)){let l=If(r,a);r=Ss(r,r.next),l=Ss(l,l.next),ur(r,e,t,n,s,o,0),ur(l,e,t,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function jx(i,e,t,n){let s=[],o,r,a,l,c;for(o=0,r=e.length;o<r;o++)a=e[o]*n,l=o<r-1?e[o+1]*n:i.length,c=Cf(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(i1(c));for(s.sort(Kx),o=0;o<s.length;o++)t=Jx(s[o],t);return t}function Kx(i,e){return i.x-e.x}function Jx(i,e){let t=Qx(i,e);if(!t)return e;let n=If(t,i);return Ss(n,n.next),Ss(t,t.next)}function Qx(i,e){let t=e,n=-1/0,s,o=i.x,r=i.y;do{if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=o&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===o))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;t=s;do o>=t.x&&t.x>=l&&o!==t.x&&no(r<c?o:n,r,l,c,r<c?n:o,r,t.x,t.y)&&(u=Math.abs(r-t.y)/(o-t.x),dr(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&e1(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function e1(i,e){return Yt(i.prev,i,e.prev)<0&&Yt(e.next,i,i.next)<0}function t1(i,e,t,n){let s=i;do s.z===0&&(s.z=sh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,n1(s)}function n1(i){let e,t,n,s,o,r,a,l,c=1;do{for(t=i,i=null,o=null,r=0;t;){for(r++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;t=n}o.nextZ=null,c*=2}while(r>1);return i}function sh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function i1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function no(i,e,t,n,s,o,r,a){return(s-r)*(e-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(t-r)*(e-a)&&(t-r)*(o-a)>=(s-r)*(n-a)}function s1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!o1(i,e)&&(dr(i,e)&&dr(e,i)&&r1(i,e)&&(Yt(i.prev,i,e.prev)||Yt(i,e.prev,e))||Ja(i,e)&&Yt(i.prev,i,i.next)>0&&Yt(e.prev,e,e.next)>0)}function Yt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ja(i,e){return i.x===e.x&&i.y===e.y}function Pf(i,e,t,n){let s=aa(Yt(i,e,t)),o=aa(Yt(i,e,n)),r=aa(Yt(t,n,i)),a=aa(Yt(t,n,e));return!!(s!==o&&r!==a||s===0&&ra(i,t,e)||o===0&&ra(i,n,e)||r===0&&ra(t,i,n)||a===0&&ra(t,e,n))}function ra(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function aa(i){return i>0?1:i<0?-1:0}function o1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Pf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function dr(i,e){return Yt(i.prev,i,i.next)<0?Yt(i,e,i.next)>=0&&Yt(i,i.prev,e)>=0:Yt(i,e,i.prev)<0||Yt(i,i.next,e)<0}function r1(i,e){let t=i,n=!1,s=(i.x+e.x)/2,o=(i.y+e.y)/2;do t.y>o!=t.next.y>o&&t.next.y!==t.y&&s<(t.next.x-t.x)*(o-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function If(i,e){let t=new oh(i.i,i.x,i.y),n=new oh(e.i,e.x,e.y),s=i.next,o=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,o.next=n,n.prev=o,n}function Zd(i,e,t,n){let s=new oh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function fr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function oh(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function a1(i,e,t,n){let s=0;for(let o=e,r=t-n;o<t;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}var er=class i{static area(e){let t=e.length,n=0;for(let s=t-1,o=0;o<t;s=o++)n+=e[s].x*e[o].y-e[o].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],o=[];jd(e),Kd(n,e);let r=e.length;t.forEach(jd);for(let l=0;l<t.length;l++)s.push(r),r+=t[l].length,Kd(n,t[l]);let a=Xx.triangulate(n,s);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}};function jd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Kd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var es=class i extends it{constructor(e=new Qi([new Te(.5,.5),new Te(-.5,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];r(c)}this.setAttribute("position",new rt(s,3)),this.setAttribute("uv",new rt(o,2)),this.computeVertexNormals();function r(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,y=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:l1,x,g=!1,w,S,T,R;p&&(x=p.getSpacedPoints(h),g=!0,d=!1,w=p.computeFrenetFrames(h,!1),S=new U,T=new U,R=new U),d||(y=0,f=0,m=0,_=0);let b=a.extractPoints(c),M=b.shape,D=b.holes;if(!er.isClockWise(M)){M=M.reverse();for(let $=0,Y=D.length;$<Y;$++){let L=D[$];er.isClockWise(L)&&(D[$]=L.reverse())}}let F=er.triangulateShape(M,D),H=M;for(let $=0,Y=D.length;$<Y;$++){let L=D[$];M=M.concat(L)}function V($,Y,L){return Y||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(Y,L)}let N=M.length,Q=F.length;function W($,Y,L){let de,j,_e,xe=$.x-Y.x,Ie=$.y-Y.y,Pe=L.x-$.x,k=L.y-$.y,I=xe*xe+Ie*Ie,ie=xe*k-Ie*Pe;if(Math.abs(ie)>Number.EPSILON){let ge=Math.sqrt(I),Me=Math.sqrt(Pe*Pe+k*k),K=Y.x-Ie/ge,Se=Y.y+xe/ge,ee=L.x-k/Me,he=L.y+Pe/Me,we=((ee-K)*k-(he-Se)*Pe)/(xe*k-Ie*Pe);de=K+xe*we-$.x,j=Se+Ie*we-$.y;let me=de*de+j*j;if(me<=2)return new Te(de,j);_e=Math.sqrt(me/2)}else{let ge=!1;xe>Number.EPSILON?Pe>Number.EPSILON&&(ge=!0):xe<-Number.EPSILON?Pe<-Number.EPSILON&&(ge=!0):Math.sign(Ie)===Math.sign(k)&&(ge=!0),ge?(de=-Ie,j=xe,_e=Math.sqrt(I)):(de=xe,j=Ie,_e=Math.sqrt(I/2))}return new Te(de/_e,j/_e)}let Z=[];for(let $=0,Y=H.length,L=Y-1,de=$+1;$<Y;$++,L++,de++)L===Y&&(L=0),de===Y&&(de=0),Z[$]=W(H[$],H[L],H[de]);let ae=[],ce,ne=Z.concat();for(let $=0,Y=D.length;$<Y;$++){let L=D[$];ce=[];for(let de=0,j=L.length,_e=j-1,xe=de+1;de<j;de++,_e++,xe++)_e===j&&(_e=0),xe===j&&(xe=0),ce[de]=W(L[de],L[_e],L[xe]);ae.push(ce),ne=ne.concat(ce)}for(let $=0;$<y;$++){let Y=$/y,L=f*Math.cos(Y*Math.PI/2),de=m*Math.sin(Y*Math.PI/2)+_;for(let j=0,_e=H.length;j<_e;j++){let xe=V(H[j],Z[j],de);A(xe.x,xe.y,-L)}for(let j=0,_e=D.length;j<_e;j++){let xe=D[j];ce=ae[j];for(let Ie=0,Pe=xe.length;Ie<Pe;Ie++){let k=V(xe[Ie],ce[Ie],de);A(k.x,k.y,-L)}}}let pe=m+_;for(let $=0;$<N;$++){let Y=d?V(M[$],ne[$],pe):M[$];g?(T.copy(w.normals[0]).multiplyScalar(Y.x),S.copy(w.binormals[0]).multiplyScalar(Y.y),R.copy(x[0]).add(T).add(S),A(R.x,R.y,R.z)):A(Y.x,Y.y,0)}for(let $=1;$<=h;$++)for(let Y=0;Y<N;Y++){let L=d?V(M[Y],ne[Y],pe):M[Y];g?(T.copy(w.normals[$]).multiplyScalar(L.x),S.copy(w.binormals[$]).multiplyScalar(L.y),R.copy(x[$]).add(T).add(S),A(R.x,R.y,R.z)):A(L.x,L.y,u/h*$)}for(let $=y-1;$>=0;$--){let Y=$/y,L=f*Math.cos(Y*Math.PI/2),de=m*Math.sin(Y*Math.PI/2)+_;for(let j=0,_e=H.length;j<_e;j++){let xe=V(H[j],Z[j],de);A(xe.x,xe.y,u+L)}for(let j=0,_e=D.length;j<_e;j++){let xe=D[j];ce=ae[j];for(let Ie=0,Pe=xe.length;Ie<Pe;Ie++){let k=V(xe[Ie],ce[Ie],de);g?A(k.x,k.y+x[h-1].y,x[h-1].x+L):A(k.x,k.y,u+L)}}}X(),oe();function X(){let $=s.length/3;if(d){let Y=0,L=N*Y;for(let de=0;de<Q;de++){let j=F[de];B(j[2]+L,j[1]+L,j[0]+L)}Y=h+y*2,L=N*Y;for(let de=0;de<Q;de++){let j=F[de];B(j[0]+L,j[1]+L,j[2]+L)}}else{for(let Y=0;Y<Q;Y++){let L=F[Y];B(L[2],L[1],L[0])}for(let Y=0;Y<Q;Y++){let L=F[Y];B(L[0]+N*h,L[1]+N*h,L[2]+N*h)}}n.addGroup($,s.length/3-$,0)}function oe(){let $=s.length/3,Y=0;v(H,Y),Y+=H.length;for(let L=0,de=D.length;L<de;L++){let j=D[L];v(j,Y),Y+=j.length}n.addGroup($,s.length/3-$,1)}function v($,Y){let L=$.length;for(;--L>=0;){let de=L,j=L-1;j<0&&(j=$.length-1);for(let _e=0,xe=h+y*2;_e<xe;_e++){let Ie=N*_e,Pe=N*(_e+1),k=Y+de+Ie,I=Y+j+Ie,ie=Y+j+Pe,ge=Y+de+Pe;G(k,I,ie,ge)}}}function A($,Y,L){l.push($),l.push(Y),l.push(L)}function B($,Y,L){q($),q(Y),q(L);let de=s.length/3,j=E.generateTopUV(n,s,de-3,de-2,de-1);le(j[0]),le(j[1]),le(j[2])}function G($,Y,L,de){q($),q(Y),q(de),q(Y),q(L),q(de);let j=s.length/3,_e=E.generateSideWallUV(n,s,j-6,j-3,j-2,j-1);le(_e[0]),le(_e[1]),le(_e[3]),le(_e[1]),le(_e[2]),le(_e[3])}function q($){s.push(l[$*3+0]),s.push(l[$*3+1]),s.push(l[$*3+2])}function le($){o.push($.x),o.push($.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return c1(t,n,e)}static fromJSON(e,t){let n=[];for(let o=0,r=e.shapes.length;o<r;o++){let a=t[e.shapes[o]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ha[s.type]().fromJSON(s)),new i(n,e.options)}},l1={generateTopUV:function(i,e,t,n,s){let o=e[t*3],r=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Te(o,r),new Te(a,l),new Te(c,h)]},generateSideWallUV:function(i,e,t,n,s,o){let r=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],_=e[o*3],y=e[o*3+1],p=e[o*3+2];return Math.abs(a-h)<Math.abs(r-c)?[new Te(r,1-l),new Te(c,1-u),new Te(d,1-m),new Te(_,1-p)]:[new Te(a,1-l),new Te(h,1-u),new Te(f,1-m),new Te(y,1-p)]}};function c1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let o=i[n];t.shapes.push(o.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var _i=class i extends hr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ua=class i extends hr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},vo=class i extends it{constructor(e=.5,t=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new U,m=new Te;for(let _=0;_<=s;_++){for(let y=0;y<=n;y++){let p=o+y/n*r;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let _=0;_<s;_++){let y=_*(n+1);for(let p=0;p<n;p++){let E=p+y,x=E,g=E+n+1,w=E+n+2,S=E+1;a.push(x,g,S),a.push(g,w,S)}}this.setIndex(a),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var et=class i extends it{constructor(e=1,t=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(r+a,Math.PI),c=0,h=[],u=new U,d=new U,f=[],m=[],_=[],y=[];for(let p=0;p<=n;p++){let E=[],x=p/n,g=0;p===0&&r===0?g=.5/t:p===n&&l===Math.PI&&(g=-.5/t);for(let w=0;w<=t;w++){let S=w/t;u.x=-e*Math.cos(s+S*o)*Math.sin(r+x*a),u.y=e*Math.cos(r+x*a),u.z=e*Math.sin(s+S*o)*Math.sin(r+x*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),y.push(S+g,1-x),E.push(c++)}h.push(E)}for(let p=0;p<n;p++)for(let E=0;E<t;E++){let x=h[p][E+1],g=h[p][E],w=h[p+1][E],S=h[p+1][E+1];(p!==0||r>0)&&f.push(x,g,S),(p!==n-1||l<Math.PI)&&f.push(g,w,S)}this.setIndex(f),this.setAttribute("position",new rt(m,3)),this.setAttribute("normal",new rt(_,3)),this.setAttribute("uv",new rt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Zt=class i extends it{constructor(e=1,t=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);let r=[],a=[],l=[],c=[],h=new U,u=new U,d=new U;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){let _=m/s*o,y=f/n*Math.PI*2;u.x=(e+t*Math.cos(y))*Math.cos(_),u.y=(e+t*Math.cos(y))*Math.sin(_),u.z=t*Math.sin(y),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){let _=(s+1)*f+m-1,y=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,E=(s+1)*f+m;r.push(_,y,E),r.push(y,p,E)}this.setIndex(r),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Eo=class i extends it{constructor(e=new La(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:o};let r=e.computeFrenetFrames(t,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let a=new U,l=new U,c=new Te,h=new U,u=[],d=[],f=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(f,2));function _(){for(let x=0;x<t;x++)y(x);y(o===!1?t:0),E(),p()}function y(x){h=e.getPointAt(x/t,h);let g=r.normals[x],w=r.binormals[x];for(let S=0;S<=s;S++){let T=S/s*Math.PI*2,R=Math.sin(T),b=-Math.cos(T);l.x=b*g.x+R*w.x,l.y=b*g.y+R*w.y,l.z=b*g.z+R*w.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=t;x++)for(let g=1;g<=s;g++){let w=(s+1)*(x-1)+(g-1),S=(s+1)*x+(g-1),T=(s+1)*x+g,R=(s+1)*(x-1)+g;m.push(w,S,R),m.push(S,T,R)}}function E(){for(let x=0;x<=t;x++)for(let g=0;g<=s;g++)c.x=x/t,c.y=g/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ha[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var ka=class extends bt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},Ve=class extends Pn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_f,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Rn=class extends Ve{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Te(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function la(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function h1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function u1(i){function e(s,o){return i[s]-i[o]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Jd(i,e,t){let n=i.length,s=new i.constructor(n);for(let o=0,r=0;r!==n;++o){let a=t[o]*e;for(let l=0;l!==e;++l)s[r++]=i[a+l]}return s}function Lf(i,e,t,n){let s=1,o=i[0];for(;o!==void 0&&o[n]===void 0;)o=i[s++];if(o===void 0)return;let r=o[n];if(r!==void 0)if(Array.isArray(r))do r=o[n],r!==void 0&&(e.push(o.time),t.push.apply(t,r)),o=i[s++];while(o!==void 0);else if(r.toArray!==void 0)do r=o[n],r!==void 0&&(e.push(o.time),r.toArray(t,t.length)),o=i[s++];while(o!==void 0);else do r=o[n],r!==void 0&&(e.push(o.time),t.push(r)),o=i[s++];while(o!==void 0)}var ts=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],o=t[n-1];n:{e:{let r;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<o)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=s,s=t[++n],e<s)break e}r=t.length;break t}if(!(e>=o)){let a=t[1];e<a&&(n=2,o=a);for(let l=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=o,o=t[--n-1],e>=o)break e}r=n,n=0;break t}break n}for(;n<r;){let a=n+r>>>1;e<t[a]?r=a:n=a+1}if(s=t[n],o=t[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,s)}return this.interpolate_(n,o,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s;for(let r=0;r!==s;++r)t[r]=n[o+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},rh=class extends ts{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bu,endingEnd:Bu}}intervalChanged_(e,t,n){let s=this.parameterPositions,o=e-2,r=e+1,a=s[o],l=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case Uu:o=e,a=2*t-n;break;case ku:o=s.length-2,a=t+s[o]-s[o+1];break;default:o=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Uu:r=e,l=2*n-t;break;case ku:r=1,l=n+s[1]-s[0];break;default:r=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=o*h,this._offsetNext=r*h}interpolate_(e,t,n,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),_=m*m,y=_*m,p=-d*y+2*d*_-d*m,E=(1+d)*y+(-1.5-2*d)*_+(-.5+d)*m+1,x=(-1-f)*y+(1.5+f)*_+.5*m,g=f*y-f*_;for(let w=0;w!==a;++w)o[w]=p*r[h+w]+E*r[c+w]+x*r[l+w]+g*r[u+w];return o}},ah=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)o[d]=r[c+d]*u+r[l+d]*h;return o}},lh=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Zn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=la(t,this.TimeBufferType),this.values=la(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:la(e.times,Array),values:la(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new lh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ah(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case po:t=this.InterpolantFactoryMethodDiscrete;break;case mo:t=this.InterpolantFactoryMethodLinear;break;case yl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return po;case this.InterpolantFactoryMethodLinear:return mo;case this.InterpolantFactoryMethodSmooth:return yl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,o=0,r=s-1;for(;o!==s&&n[o]<e;)++o;for(;r!==-1&&n[r]>t;)--r;if(++r,o!==0||r!==s){o>=r&&(r=Math.max(r,1),o=r-1);let a=this.getValueSize();this.times=n.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,o=n.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let a=0;a!==o;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,r),e=!1;break}r=l}if(s!==void 0&&h1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===yl,o=e.length-1,r=1;for(let a=1;a<o;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let _=t[u+m];if(_!==t[d+m]||_!==t[f+m]){l=!0;break}}}if(l){if(a!==r){e[r]=e[a];let u=a*n,d=r*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++r}}if(o>0){e[r]=e[o];for(let a=o*n,l=r*n,c=0;c!==n;++c)t[l+c]=t[a+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=mo;var ns=class extends Zn{constructor(e,t,n){super(e,t,n)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=po;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends Zn{};Oa.prototype.ValueTypeName="color";var Bi=class extends Zn{};Bi.prototype.ValueTypeName="number";var ch=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)vn.slerpFlat(o,0,r,c-a,r,c,l);return o}},Ui=class extends Zn{InterpolantFactoryMethodLinear(e){return new ch(this.times,this.values,this.getValueSize(),e)}};Ui.prototype.ValueTypeName="quaternion";Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends Zn{constructor(e,t,n){super(e,t,n)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=po;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends Zn{};ki.prototype.ValueTypeName="vector";var Fa=class{constructor(e="",t=-1,n=[],s=c0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Wn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let r=0,a=n.length;r!==a;++r)t.push(f1(n[r]).scale(s));let o=new this(e.name,e.duration,t,e.blendMode);return o.uuid=e.uuid,o}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let o=0,r=n.length;o!==r;++o)t.push(Zn.toJSON(n[o]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let o=t.length,r=[];for(let a=0;a<o;a++){let l=[],c=[];l.push((a+o-1)%o,a,(a+1)%o),c.push(0,1,0);let h=u1(l);l=Jd(l,1,h),c=Jd(c,1,h),!s&&l[0]===0&&(l.push(o),c.push(c[0])),r.push(new Bi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},o=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(o);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let r=[];for(let a in s)r.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return r}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,m,_){if(f.length!==0){let y=[],p=[];Lf(f,y,p,m),y.length!==0&&_.push(new u(d,y,p))}},s=[],o=e.name||"default",r=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let _=0;_<d[m].morphTargets.length;_++)f[d[m].morphTargets[_]]=-1;for(let _ in f){let y=[],p=[];for(let E=0;E!==d[m].morphTargets.length;++E){let x=d[m];y.push(x.time),p.push(x.morphTarget===_?1:0)}s.push(new Bi(".morphTargetInfluence["+_+"]",y,p))}l=f.length*r}else{let f=".bones["+t[u].name+"]";n(ki,f+".position",d,"pos",s),n(Ui,f+".quaternion",d,"rot",s),n(ki,f+".scale",d,"scl",s)}}return s.length===0?null:new this(o,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let o=this.tracks[n];t=Math.max(t,o.times[o.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function d1(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Bi;case"vector":case"vector2":case"vector3":case"vector4":return ki;case"color":return Oa;case"quaternion":return Ui;case"bool":case"boolean":return ns;case"string":return is}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function f1(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=d1(i.type);if(i.times===void 0){let t=[],n=[];Lf(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var ji={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},hh=class{constructor(e,t,n){let s=this,o=!1,r=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,o===!1&&s.onStart!==void 0&&s.onStart(h,r,a),o=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},p1=new hh,xi=class{constructor(e){this.manager=e!==void 0?e:p1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,o){n.load(e,s,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};xi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ri={},uh=class extends Error{constructor(e,t){super(e),this.response=t}},Mo=class extends xi{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let o=ji.get(e);if(o!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(o),this.manager.itemEnd(e)},0),o;if(Ri[e]!==void 0){Ri[e].push({onLoad:t,onProgress:n,onError:s});return}Ri[e]=[],Ri[e].push({onLoad:t,onProgress:n,onError:s});let r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ri[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,_=0,y=new ReadableStream({start(p){E();function E(){u.read().then(({done:x,value:g})=>{if(x)p.close();else{_+=g.byteLength;let w=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:f});for(let S=0,T=h.length;S<T;S++){let R=h[S];R.onProgress&&R.onProgress(w)}p.enqueue(g),E()}},x=>{p.error(x)})}}});return new Response(y)}else throw new uh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{ji.add(e,c);let h=Ri[e];delete Ri[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Ri[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ri[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var dh=class extends xi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let o=this,r=ji.get(e);if(r!==void 0)return o.manager.itemStart(e),setTimeout(function(){t&&t(r),o.manager.itemEnd(e)},0),r;let a=sr("img");function l(){h(),ji.add(e,this),t&&t(this),o.manager.itemEnd(e)}function c(u){h(),s&&s(u),o.manager.itemError(e),o.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(e),a.src=e,a}};var za=class extends xi{constructor(e){super(e)}load(e,t,n,s){let o=this,r=new lr,a=new Mo(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(o.withCredentials),a.load(e,function(l){let c;try{c=o.parse(l)}catch(h){if(s!==void 0)s(h);else{console.error(h);return}}c.image!==void 0?r.image=c.image:c.data!==void 0&&(r.image.width=c.width,r.image.height=c.height,r.image.data=c.data),r.wrapS=c.wrapS!==void 0?c.wrapS:li,r.wrapT=c.wrapT!==void 0?c.wrapT:li,r.magFilter=c.magFilter!==void 0?c.magFilter:qt,r.minFilter=c.minFilter!==void 0?c.minFilter:qt,r.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(r.colorSpace=c.colorSpace),c.flipY!==void 0&&(r.flipY=c.flipY),c.format!==void 0&&(r.format=c.format),c.type!==void 0&&(r.type=c.type),c.mipmaps!==void 0&&(r.mipmaps=c.mipmaps,r.minFilter=ci),c.mipmapCount===1&&(r.minFilter=qt),c.generateMipmaps!==void 0&&(r.generateMipmaps=c.generateMipmaps),r.needsUpdate=!0,t&&t(r,c)},n,s),r}},Ga=class extends xi{constructor(e){super(e)}load(e,t,n,s){let o=new cn,r=new dh(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){o.image=a,o.needsUpdate=!0,t!==void 0&&t(o)},n,s),o}},bo=class extends vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Va=class extends bo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Jl=new nt,Qd=new U,ef=new U,pr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rr,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new It(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Qd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qd),ef.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ef),t.updateMatrixWorld(),Jl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},fh=class extends pr{constructor(){super(new en(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=go*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,o=e.distance||t.far;(n!==t.fov||s!==t.aspect||o!==t.far)&&(t.fov=n,t.aspect=s,t.far=o,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},wo=class extends bo{constructor(e,t,n=0,s=Math.PI/3,o=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.distance=n,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new fh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},tf=new nt,Yo=new U,Ql=new U,ph=class extends pr{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Te(4,2),this._viewportCount=6,this._viewports=[new It(2,1,1,1),new It(0,1,1,1),new It(3,1,1,1),new It(1,1,1,1),new It(3,0,1,1),new It(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,o=e.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Yo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Yo),Ql.copy(n.position),Ql.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ql),n.updateMatrixWorld(),s.makeTranslation(-Yo.x,-Yo.y,-Yo.z),tf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tf)}},hn=class extends bo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ph}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},mh=class extends pr{constructor(){super(new Ji(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Rs=class extends bo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new mh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ss=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Wa=class extends xi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let o=this,r=ji.get(e);if(r!==void 0){if(o.manager.itemStart(e),r.then){r.then(c=>{t&&t(c),o.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(r),o.manager.itemEnd(e)},0),r}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(o.options,{colorSpaceConversion:"none"}))}).then(function(c){return ji.add(e,c),t&&t(c),o.manager.itemEnd(e),c}).catch(function(c){s&&s(c),ji.remove(e),o.manager.itemError(e),o.manager.itemEnd(e)});ji.add(e,l),o.manager.itemStart(e)}};var To=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=nf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=nf();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function nf(){return performance.now()}var Bh="\\[\\]\\.:\\/",m1=new RegExp("["+Bh+"]","g"),Uh="[^"+Bh+"]",g1="[^"+Bh.replace("\\.","")+"]",y1=/((?:WC+[\/:])*)/.source.replace("WC",Uh),_1=/(WCOD+)?/.source.replace("WCOD",g1),x1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uh),v1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uh),E1=new RegExp("^"+y1+_1+x1+v1+"$"),M1=["material","materials","bones","map"],gh=class{constructor(e,t,n){let s=n||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=n.length;s!==o;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},zt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(m1,"")}static parseTrackName(e){let t=E1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=n.nodeName.substring(s+1);M1.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(o){for(let r=0;r<o.length;r++){let a=o[r];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,o=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[s];if(r===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=gh;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kv=new Float32Array(1);var sf=new nt,Xa=class{constructor(e,t,n=0,s=1/0){this.ray=new Ni(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new or,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return sf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sf),this}intersectObject(e,t=!0,n=[]){return yh(e,this,n,t),n.sort(of),n}intersectObjects(e,t=!0,n=[]){for(let s=0,o=e.length;s<o;s++)yh(e[s],this,n,t);return n.sort(of),n}};function of(i,e){return i.distance-e.distance}function yh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let o=i.children;for(let r=0,a=o.length;r<a;r++)yh(o[r],e,t,!0)}}var mr=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Kt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ya=class extends Hi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_h}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_h);var Df={type:"change"},Oh={type:"start"},Nf={type:"end"},Qa=new Ni,Hf=new ri,b1=Math.cos(70*Ps.DEG2RAD),on=new U,Dn=2*Math.PI,Ot={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},kh=1e-6,el=class extends Ya{constructor(e,t=null){super(e,t),this.state=Ot.NONE,this.enabled=!0,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:As.ROTATE,MIDDLE:As.DOLLY,RIGHT:As.PAN},this.touches={ONE:Cs.ROTATE,TWO:Cs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new vn,this._lastTargetPosition=new U,this._quat=new vn().setFromUnitVectors(e.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new mr,this._sphericalDelta=new mr,this._scale=1,this._panOffset=new U,this._rotateStart=new Te,this._rotateEnd=new Te,this._rotateDelta=new Te,this._panStart=new Te,this._panEnd=new Te,this._panDelta=new Te,this._dollyStart=new Te,this._dollyEnd=new Te,this._dollyDelta=new Te,this._dollyDirection=new U,this._mouse=new Te,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=T1.bind(this),this._onPointerDown=w1.bind(this),this._onPointerUp=S1.bind(this),this._onContextMenu=D1.bind(this),this._onMouseWheel=C1.bind(this),this._onKeyDown=P1.bind(this),this._onTouchStart=I1.bind(this),this._onTouchMove=L1.bind(this),this._onMouseDown=R1.bind(this),this._onMouseMove=A1.bind(this),this._interceptControlDown=H1.bind(this),this._interceptControlUp=N1.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Df),this.update(),this.state=Ot.NONE}update(e=null){let t=this.object.position;on.copy(t).sub(this.target),on.applyQuaternion(this._quat),this._spherical.setFromVector3(on),this.autoRotate&&this.state===Ot.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Dn:n>Math.PI&&(n-=Dn),s<-Math.PI?s+=Dn:s>Math.PI&&(s-=Dn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(on.setFromSpherical(this._spherical),on.applyQuaternion(this._quatInverse),t.copy(this.target).add(on),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let a=on.length();r=this._clampDistance(a*this._scale);let l=a-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),o=!!l}else if(this.object.isOrthographicCamera){let a=new U(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=l!==this.object.zoom;let c=new U(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),r=on.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Qa.origin.copy(this.object.position),Qa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Qa.direction))<b1?this.object.lookAt(this.target):(Hf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Qa.intersectPlane(Hf,this.target))))}else if(this.object.isOrthographicCamera){let r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>kh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>kh||this._lastTargetPosition.distanceToSquared(this.target)>kh?(this.dispatchEvent(Df),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Dn/60*this.autoRotateSpeed*e:Dn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){on.setFromMatrixColumn(t,0),on.multiplyScalar(-e),this._panOffset.add(on)}_panUp(e,t){this.screenSpacePanning===!0?on.setFromMatrixColumn(t,1):(on.setFromMatrixColumn(t,0),on.crossVectors(this.object.up,on)),on.multiplyScalar(e),this._panOffset.add(on)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;on.copy(s).sub(this.target);let o=on.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*o/n.clientHeight,this.object.matrix),this._panUp(2*t*o/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,o=t-n.top,r=n.width,a=n.height;this._mouse.x=s/r*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Dn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Dn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Dn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Dn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Dn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Dn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,o=Math.sqrt(n*n+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),o=.5*(e.pageY+n.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Dn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Dn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,o=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Te,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function w1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function T1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function S1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Nf),this.state=Ot.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function R1(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case As.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ot.DOLLY;break;case As.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ot.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ot.ROTATE}break;case As.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ot.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ot.PAN}break;default:this.state=Ot.NONE}this.state!==Ot.NONE&&this.dispatchEvent(Oh)}function A1(i){switch(this.state){case Ot.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ot.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ot.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function C1(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ot.NONE||(i.preventDefault(),this.dispatchEvent(Oh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Nf))}function P1(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function I1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Cs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Ot.TOUCH_ROTATE;break;case Cs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Ot.TOUCH_PAN;break;default:this.state=Ot.NONE}break;case 2:switch(this.touches.TWO){case Cs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ot.TOUCH_DOLLY_PAN;break;case Cs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ot.TOUCH_DOLLY_ROTATE;break;default:this.state=Ot.NONE}break;default:this.state=Ot.NONE}this.state!==Ot.NONE&&this.dispatchEvent(Oh)}function L1(i){switch(this._trackPointer(i),this.state){case Ot.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ot.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ot.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ot.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ot.NONE}}function D1(i){this.enabled!==!1&&i.preventDefault()}function H1(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function N1(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var tl=class extends bs{constructor(){super();let e=new Qe;e.deleteAttribute("uv");let t=new Ve({side:$t}),n=new Ve,s=new hn(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let o=new C(e,t);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let r=new C(e,n);r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-.195,0),r.scale.set(2.328,7.905,4.651),this.add(r);let a=new C(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new C(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new C(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new C(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new C(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new C(e,Ro(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let f=new C(e,Ro(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let m=new C(e,Ro(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let _=new C(e,Ro(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);let y=new C(e,Ro(20));y.position.set(3.235,11.486,-12.541),y.scale.set(2.5,2,.1),this.add(y);let p=new C(e,Ro(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ro(i){let e=new gt;return e.color.setScalar(i),e}var nl=class extends za{constructor(e){super(e),this.type=un}parse(e){let r=function(R,b){switch(R){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(b||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(b||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(b||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(b||""))}},h=`
`,u=function(R,b,M){b=b||1024;let O=R.pos,F=-1,H=0,V="",N=String.fromCharCode.apply(null,new Uint16Array(R.subarray(O,O+128)));for(;0>(F=N.indexOf(h))&&H<b&&O<R.byteLength;)V+=N,H+=N.length,O+=128,N+=String.fromCharCode.apply(null,new Uint16Array(R.subarray(O,O+128)));return-1<F?(M!==!1&&(R.pos+=H+F+1),V+N.slice(0,F)):!1},d=function(R){let b=/^#\?(\S+)/,M=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,D=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,O=/^\s*FORMAT=(\S+)\s*$/,F=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,H={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},V,N;for((R.pos>=R.byteLength||!(V=u(R)))&&r(1,"no header found"),(N=V.match(b))||r(3,"bad initial token"),H.valid|=1,H.programtype=N[1],H.string+=V+`
`;V=u(R),V!==!1;){if(H.string+=V+`
`,V.charAt(0)==="#"){H.comments+=V+`
`;continue}if((N=V.match(M))&&(H.gamma=parseFloat(N[1])),(N=V.match(D))&&(H.exposure=parseFloat(N[1])),(N=V.match(O))&&(H.valid|=2,H.format=N[1]),(N=V.match(F))&&(H.valid|=4,H.height=parseInt(N[1],10),H.width=parseInt(N[2],10)),H.valid&2&&H.valid&4)break}return H.valid&2||r(3,"missing format specifier"),H.valid&4||r(3,"missing image size specifier"),H},f=function(R,b,M){let D=b;if(D<8||D>32767||R[0]!==2||R[1]!==2||R[2]&128)return new Uint8Array(R);D!==(R[2]<<8|R[3])&&r(3,"wrong scanline width");let O=new Uint8Array(4*b*M);O.length||r(4,"unable to allocate buffer space");let F=0,H=0,V=4*D,N=new Uint8Array(4),Q=new Uint8Array(V),W=M;for(;W>0&&H<R.byteLength;){H+4>R.byteLength&&r(1),N[0]=R[H++],N[1]=R[H++],N[2]=R[H++],N[3]=R[H++],(N[0]!=2||N[1]!=2||(N[2]<<8|N[3])!=D)&&r(3,"bad rgbe scanline format");let Z=0,ae;for(;Z<V&&H<R.byteLength;){ae=R[H++];let ne=ae>128;if(ne&&(ae-=128),(ae===0||Z+ae>V)&&r(3,"bad scanline data"),ne){let pe=R[H++];for(let X=0;X<ae;X++)Q[Z++]=pe}else Q.set(R.subarray(H,H+ae),Z),Z+=ae,H+=ae}let ce=D;for(let ne=0;ne<ce;ne++){let pe=0;O[F]=Q[ne+pe],pe+=D,O[F+1]=Q[ne+pe],pe+=D,O[F+2]=Q[ne+pe],pe+=D,O[F+3]=Q[ne+pe],F+=4}W--}return O},m=function(R,b,M,D){let O=R[b+3],F=Math.pow(2,O-128)/255;M[D+0]=R[b+0]*F,M[D+1]=R[b+1]*F,M[D+2]=R[b+2]*F,M[D+3]=1},_=function(R,b,M,D){let O=R[b+3],F=Math.pow(2,O-128)/255;M[D+0]=_r.toHalfFloat(Math.min(R[b+0]*F,65504)),M[D+1]=_r.toHalfFloat(Math.min(R[b+1]*F,65504)),M[D+2]=_r.toHalfFloat(Math.min(R[b+2]*F,65504)),M[D+3]=_r.toHalfFloat(1)},y=new Uint8Array(e);y.pos=0;let p=d(y),E=p.width,x=p.height,g=f(y.subarray(y.pos),E,x),w,S,T;switch(this.type){case Tn:T=g.length/4;let R=new Float32Array(T*4);for(let M=0;M<T;M++)m(g,M*4,R,M*4);w=R,S=Tn;break;case un:T=g.length/4;let b=new Uint16Array(T*4);for(let M=0;M<T;M++)_(g,M*4,b,M*4);w=b,S=un;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:E,height:x,data:w,header:p.string,gamma:p.gamma,exposure:p.exposure,type:S}}setDataType(e){return this.type=e,this}load(e,t,n,s){function o(r,a){switch(r.type){case Tn:case un:r.colorSpace=dn,r.minFilter=qt,r.magFilter=qt,r.generateMipmaps=!1,r.flipY=!0;break}t&&t(r,a)}return super.load(e,o,n,s)}};function qe(i,e,t){return Math.max(e,Math.min(t,i))}function Fe(i,e,t){return i+(e-i)*t}function B1(i,e,t){return e===i?0:qe((t-i)/(e-i),0,1)}function St(i,e,t){let n=B1(i,e,t);return n*n*(3-2*n)}function Fh(i){let e=qe(i,0,1);return e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2}function U1(i){return i*Math.PI/180}function zh(i){return i*180/Math.PI}function Bf(i){return i<18?{key:"closed",label:"0\xB0 \u5408\u62E2",description:"\u7CBE\u88C5\u4E66\u5408\u62E2\u6536\u7EB3"}:i<50?{key:"opening",label:"30\xB0 \u521D\u542F",description:"\u4E66\u9875\u6380\u5F00\u6298\u75D5\u62C9\u4F38"}:i<85?{key:"terrain",label:"60\xB0 \u5730\u5F62\u5347\u8D77",description:"\u96EA\u4E18\u4E0E\u51B0\u6E56\u5F39\u51FA"}:i<155?{key:"elevate",label:"90\xB0 \u5EFA\u7B51\u7ACB\u8D77",description:"\u6728\u5C4B\u4E0E\u5723\u8BDE\u6811\u8212\u5C55"}:{key:"open",label:"180\xB0 \u5B8C\u5168\u5C55\u5F00",description:"\u7ACB\u4F53\u7EB8\u827A\u5FAE\u7F29\u4E16\u754C\u5C31\u7EEA"}}function Uf(i){let e=qe(i,6,24),t=Math.round(e*60),n=Math.floor(t/60),s=t%60;return`${String(n).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function Gh(i){return i<10.5?{key:"morning",label:"\u6E05\u6668",colorTempK:3900}:i<15.8?{key:"day",label:"\u5348\u540E",colorTempK:6200}:i<18.8?{key:"twilight",label:"\u9EC4\u660F",colorTempK:2800}:{key:"night",label:"\u96EA\u591C",colorTempK:9200}}function il(i){let e=i>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Ao(i,e,t){let n=1+.14*Math.sin(i*2),s=.28*Math.cos(i*2),o=-.56*Math.sin(i*2),r=Math.cos(i),a=Math.sin(i),l=a*e*n,c=r*t*n,h=e*(r*n+a*s),u=t*(-a*n+r*s),d=Math.atan2(h,u),f=e*(-a*n+2*r*s+a*o),m=t*(-r*n-2*a*s+r*o),_=h*m-u*f,y=h*h+u*u+1e-4,p=qe(_/Math.pow(y,1.5)*.16,-.26,.26);return{x:l,z:c,heading:d,roll:p}}function kf(i){let e=qe(i,0,180),t=U1(180-e),n=-t,s=-t*.5,o=Fe(-3.8,0,St(0,175,e)),r=Fe(.02,1,St(22,128,e)),a=Fe(.02,1,St(24,152,e)),l=Fe(.76,1,St(24,145,e)),c=e>16;return{leftHingeRotZ:n,spineCenterRotZ:s,bookShiftX:o,pageScaleY:r,treeScaleX:a,treeScaleY:l,itemsVisible:c,cavityHeight:.32}}function Rt(i,e,t=42,n=1,s=1,o=!0){let r=document.createElement("canvas");r.width=i,r.height=i;let a=r.getContext("2d");e(a,i,il(t));let l=new qn(r);return l.wrapS=yi,l.wrapT=yi,l.repeat.set(n,s),o&&(l.colorSpace=Nt),l.needsUpdate=!0,l}function Of(){let i=[],e=v=>(i.push(v),v),t=e(Rt(256,(v,A,B)=>{v.fillStyle="#E8D5B5",v.fillRect(0,0,A,A);for(let G=0;G<4200;G++){let q=B()*A,le=B()*A,$=.04+B()*.08;v.fillStyle=B()>.45?`rgba(148,112,72,${$})`:`rgba(255,248,232,${$})`,v.fillRect(q,le,1+B()*2,1+B()*1.5)}v.strokeStyle="rgba(130,96,60,0.08)",v.lineWidth=.7;for(let G=0;G<240;G++){let q=B()*A,le=B()*A,$=4+B()*10,Y=B()*Math.PI*2;v.beginPath(),v.moveTo(q,le),v.lineTo(q+Math.cos(Y)*$,le+Math.sin(Y)*$),v.stroke()}},101,2,2,!0)),n=e(Rt(256,(v,A,B)=>{v.fillStyle="#808080",v.fillRect(0,0,A,A);for(let G=0;G<5e3;G++){let q=Math.floor(100+B()*56);v.fillStyle=`rgb(${q},${q},${q})`,v.fillRect(B()*A,B()*A,2,2)}},102,2,2,!1)),s=e(Rt(256,(v,A,B)=>{v.fillStyle="#808080",v.fillRect(0,0,A,A);for(let G=0;G<2600;G++){let q=Math.floor(86+B()*88);v.strokeStyle=`rgba(${q},${q},${q},0.45)`,v.lineWidth=.9;let le=B()*A,$=B()*A,Y=B()*Math.PI*2;v.beginPath(),v.moveTo(le,$),v.lineTo(le+Math.cos(Y)*6,$+Math.sin(Y)*6),v.stroke()}},201,2,2,!1)),o=e(Rt(256,(v,A)=>{let B=v.createLinearGradient(0,0,16,0);for(let G=0;G<A;G+=16){let q=v.createLinearGradient(G,0,G+16,0);q.addColorStop(0,"#303030"),q.addColorStop(.5,"#efefef"),q.addColorStop(1,"#303030"),v.fillStyle=q,v.fillRect(G,0,16,A)}},301,3,2,!1)),r=e(Rt(256,(v,A,B)=>{v.fillStyle="#808080",v.fillRect(0,0,A,A);for(let G=0;G<1200;G++){let q=Math.floor(90+B()*78);v.fillStyle=`rgba(${q},${q},${q},0.28)`;let le=B()*A,$=B()*A;v.beginPath(),v.arc(le,$,2+B()*5,0,Math.PI*2),v.fill()}},401,1,1,!1)),a=e(Rt(256,(v,A,B)=>{v.fillStyle="#DED3C0",v.fillRect(0,0,A,A);for(let G=0;G<A;G+=4)v.fillStyle=G%8===0?"rgba(130,115,95,0.12)":"rgba(255,250,240,0.16)",v.fillRect(0,G,A,2),v.fillRect(G,0,2,A);for(let G=0;G<800;G++)v.fillStyle=`rgba(110,95,75,${.04+B()*.05})`,v.fillRect(B()*A,B()*A,2,2)},501,3,3,!0)),l=e(Rt(512,(v,A,B)=>{v.fillStyle="#6A452A",v.fillRect(0,0,A,A);for(let G=0;G<22;G++){let q=B()*A,le=20+B()*54;v.fillStyle=B()>.48?"rgba(146,98,60,0.12)":"rgba(46,27,15,0.16)",v.fillRect(0,q,A,le)}for(let G=0;G<A;G+=2){let q=Math.sin(G*.032+B()*.18)*8+Math.cos(G*.11)*4,le=Math.floor(On(102+q+(B()-.5)*14));v.fillStyle=`rgba(${le},${Math.floor(le*.67)},${Math.floor(le*.42)},0.40)`,v.fillRect(0,G,A,2)}v.fillStyle="rgba(34,19,10,0.18)",v.fillRect(0,Math.floor(A*.34),A,2),v.fillRect(0,Math.floor(A*.68),A,2)},601,2,2,!0)),c=e(Rt(256,(v,A)=>{let B=v.createRadialGradient(A/2,A/2,A*.14,A/2,A/2,A*.46);B.addColorStop(0,"#ffffff"),B.addColorStop(.54,"#ffffff"),B.addColorStop(.76,"#6e6e6e"),B.addColorStop(1,"#000000"),v.fillStyle=B,v.fillRect(0,0,A,A)},602,1,1,!1)),h=e(Rt(512,(v,A,B)=>{let G=v.createRadialGradient(A/2,A/2,20,A/2,A/2,A*.52);G.addColorStop(0,"#DDF0F8"),G.addColorStop(.68,"#B8D8E8"),G.addColorStop(1,"#98BED2"),v.fillStyle=G,v.fillRect(0,0,A,A),v.strokeStyle="rgba(255,255,255,0.48)";for(let q=0;q<42;q++){v.lineWidth=.7+B()*1.1,v.beginPath();let le=A*(.25+B()*.5),$=A*(.25+B()*.5),Y=24+B()*75,L=B()*Math.PI*2;v.arc(le,$,Y,L,L+.6+B()*1.4),v.stroke()}},701,1,1,!0)),u=e(Rt(128,(v,A,B)=>{v.fillStyle="#EFE6D5",v.fillRect(0,0,A,A);for(let G=0;G<A;G+=3){let q=Math.floor(205+(B()-.5)*32);v.fillStyle=`rgb(${q},${q-10},${q-26})`,v.fillRect(0,G,A,1.5)}},801,2,1,!0)),d=v=>e(Rt(256,(A,B)=>{let G=B/8;for(let q=0;q<8;q++)A.fillStyle=q%2===0?v:"#F5EFEB",A.fillRect(q*G,0,G,B)},901,1,1,!0)),f=e(Rt(128,(v,A)=>{let B=v.createRadialGradient(A/2,A/2,6,A/2,A/2,A*.65);B.addColorStop(0,"#FFF1BD"),B.addColorStop(.6,"#F2BE5C"),B.addColorStop(1,"#B8722B"),v.fillStyle=B,v.fillRect(0,0,A,A),v.strokeStyle="#6A4428",v.lineWidth=10,v.strokeRect(5,5,A-10,A-10),v.lineWidth=6,v.beginPath(),v.moveTo(A/2,0),v.lineTo(A/2,A),v.moveTo(0,A/2),v.lineTo(A,A/2),v.stroke()},1001,1,1,!0)),m=e(Rt(64,(v,A)=>{let B=v.createRadialGradient(A/2,A/2,1,A/2,A/2,A*.48);B.addColorStop(0,"rgba(255,255,255,1)"),B.addColorStop(.45,"rgba(255,255,255,0.88)"),B.addColorStop(.8,"rgba(245,250,255,0.28)"),B.addColorStop(1,"rgba(255,255,255,0)"),v.fillStyle=B,v.fillRect(0,0,A,A)},1101,1,1,!0)),_=v=>e(Rt(512,(A,B,G)=>{let q=A.createRadialGradient(B*(v==="left"?.62:.38),B*.52,B*.08,B*.5,B*.5,B*.72);q.addColorStop(0,"#F6F1E8"),q.addColorStop(.65,"#ECE5DA"),q.addColorStop(1,"#DFD7CC"),A.fillStyle=q,A.fillRect(0,0,B,B);for(let $=0;$<28;$++){let Y=G()*B,L=G()*B,de=38+G()*90,j=A.createRadialGradient(Y,L,2,Y,L,de);j.addColorStop(0,G()>.45?"rgba(176,192,208,0.11)":"rgba(255,253,248,0.18)"),j.addColorStop(1,"rgba(255,255,255,0)"),A.fillStyle=j,A.fillRect(Y-de,L-de,de*2,de*2)}for(let $=0;$<4200;$++){let Y=.025+G()*.045;A.fillStyle=G()>.5?`rgba(128,112,92,${Y})`:`rgba(255,253,249,${Y})`,A.fillRect(G()*B,G()*B,2.2,1.6)}let le=v==="left"?A.createLinearGradient(B,0,B-110,0):A.createLinearGradient(0,0,110,0);le.addColorStop(0,"rgba(84,64,44,0.32)"),le.addColorStop(.28,"rgba(104,82,60,0.13)"),le.addColorStop(1,"rgba(243,236,224,0)"),A.fillStyle=le,A.fillRect(0,0,B,B),A.strokeStyle="rgba(156,132,104,0.28)",A.lineWidth=4,A.strokeRect(12,12,B-24,B-24)},v==="left"?1201:1202,1,1,!0)),y=e(Rt(512,(v,A,B)=>{v.fillStyle="#7D7266",v.fillRect(0,0,A,A);let G=16,q=A/G;for(let $=0;$<G;$++){let Y=-($%2)*20;for(;Y<A;){let L=34+Math.floor(B()*18),de=Math.floor((B()-.5)*30),j=Math.floor((B()-.5)*10);v.fillStyle=`rgb(${On(184+de+j)},${On(173+de)},${On(158+de-j)})`,v.fillRect(Y+2,$*q+2,L-4,q-4),v.fillStyle="rgba(255,250,242,0.16)",v.fillRect(Y+3,$*q+2,L-6,2),Y+=L}}let le=v.createRadialGradient(A*.5,A*.5,A*.31,A*.5,A*.5,A*.52);le.addColorStop(0,"rgba(244,238,230,0)"),le.addColorStop(.76,"rgba(244,238,230,0.06)"),le.addColorStop(1,"rgba(244,238,230,0.82)"),v.fillStyle=le,v.fillRect(0,0,A,A)},1210,1,1,!0)),p=e(Rt(256,(v,A)=>{let B=v.createRadialGradient(A*.5,A*.5,A*.26,A*.5,A*.5,A*.49);B.addColorStop(0,"#ffffff"),B.addColorStop(.76,"#ffffff"),B.addColorStop(.92,"#777777"),B.addColorStop(1,"#000000"),v.fillStyle=B,v.fillRect(0,0,A,A)},1211,1,1,!1)),E=e(Rt(256,(v,A)=>{v.fillStyle="#E6D6BC",v.fillRect(0,0,A,A);let B=A/2,G=A/2;v.strokeStyle="rgba(130,104,76,0.32)",v.lineWidth=2;for(let q of[34,62,92,118])v.beginPath(),v.arc(B,G,q,0,Math.PI*2),v.stroke();for(let q=0;q<16;q++){let le=q/16*Math.PI*2;v.beginPath(),v.moveTo(B+Math.cos(le)*34,G+Math.sin(le)*34),v.lineTo(B+Math.cos(le)*124,G+Math.sin(le)*124),v.stroke()}},1301,1,1,!0)),x=e(Rt(128,(v,A,B)=>{v.fillStyle="#E5DAC8",v.fillRect(0,0,A,A);let G=8,q=A/G,le=A/4;for(let $=0;$<G;$++){let Y=$%2*(le*.5);for(let L=-1;L<5;L++){let de=Math.floor(B()*24-12);v.fillStyle=`rgb(${156+de},${76+Math.floor(de*.5)},${59+Math.floor(de*.4)})`,v.fillRect(L*le+Y+2,$*q+2,le-4,q-4)}}},1401,1,1,!0)),g=e(Rt(128,(v,A)=>{let B=v.createRadialGradient(A/2,A/2,4,A/2,A/2,A*.48);B.addColorStop(0,"rgba(26,18,14,0.68)"),B.addColorStop(.52,"rgba(34,25,19,0.32)"),B.addColorStop(1,"rgba(34,25,19,0)"),v.fillStyle=B,v.fillRect(0,0,A,A)},1501,1,1,!0)),w=e(Rt(64,(v,A)=>{let B=v.createRadialGradient(A/2,A/2,1,A/2,A/2,A*.5);B.addColorStop(0,"rgba(255,244,204,0.92)"),B.addColorStop(.32,"rgba(255,196,102,0.45)"),B.addColorStop(.7,"rgba(255,160,72,0.12)"),B.addColorStop(1,"rgba(255,160,72,0)"),v.fillStyle=B,v.fillRect(0,0,A,A)},1601,1,1,!0)),S=e(Rt(128,(v,A)=>{v.fillStyle="#E8D5B5",v.fillRect(0,0,A,A),v.strokeStyle="#6C4830",v.lineWidth=8,v.strokeRect(6,6,A-12,A-12),v.fillStyle="#9E4A3B",v.beginPath(),v.arc(A/2,A/2,24,0,Math.PI*2),v.fill(),v.fillStyle="#FAF6F0",v.beginPath(),v.arc(A/2,A/2-2,10,0,Math.PI*2),v.fill()},1701,1,1,!0)),T=e(Rt(256,(v,A,B)=>{v.fillStyle="#5D3E28",v.fillRect(0,0,A,A);let G=8,q=8,le=A/G,$=A/q;for(let Y=0;Y<G;Y++){let L=Y%2*($*.5);for(let de=-1;de<=q;de++){let j=de*$+L,_e=Y*le,xe=Math.floor((B()-.5)*26),Ie=On(116+xe),Pe=On(78+Math.floor(xe*.72)),k=On(50+Math.floor(xe*.55));v.fillStyle=`rgb(${Ie},${Pe},${k})`,v.beginPath(),v.moveTo(j+1,_e),v.lineTo(j+$-1,_e),v.lineTo(j+$-1,_e+le*.74),v.quadraticCurveTo(j+$*.5,_e+le*1.1,j+1,_e+le*.74),v.closePath(),v.fill(),v.strokeStyle="rgba(42,24,14,0.48)",v.lineWidth=1.6,v.stroke()}}},1801,2.2,2,!0)),R=e(Rt(256,(v,A)=>{v.fillStyle="#484848",v.fillRect(0,0,A,A);let B=8,G=8,q=A/B,le=A/G;for(let $=0;$<B;$++){let Y=$%2*(le*.5);for(let L=-1;L<=G;L++){let de=L*le+Y,j=$*q,_e=v.createLinearGradient(0,j,0,j+q);_e.addColorStop(0,"#606060"),_e.addColorStop(.8,"#e6e6e6"),_e.addColorStop(1,"#252525"),v.fillStyle=_e,v.fillRect(de+1,j,le-2,q-1)}}},1802,2.2,2,!1)),b=e(Rt(256,(v,A,B)=>{v.fillStyle="#EDE0C8",v.fillRect(0,0,A,A);for(let q=0;q<2400;q++){let le=.03+B()*.05;v.fillStyle=B()>.5?`rgba(148,120,88,${le})`:`rgba(255,250,240,${le})`,v.fillRect(B()*A,B()*A,2,2)}let G=Math.floor(A*.76);v.fillStyle="#A87B51",v.fillRect(0,G,A,A-G),v.strokeStyle="rgba(72,46,24,0.36)",v.lineWidth=2;for(let q=0;q<A;q+=24)v.beginPath(),v.moveTo(q,G),v.lineTo(q,A),v.stroke();v.fillStyle="#6A4428",v.fillRect(0,G-4,A,8)},1901,1,1,!0)),M=e(Rt(256,(v,A,B)=>{v.fillStyle="#C9BFB0",v.fillRect(0,0,A,A);let G=5,q=A/G;for(let le=0;le<G;le++){let $=le%2*-18;for(;$<A;){let Y=34+B()*34,L=Math.floor((B()-.5)*32);v.fillStyle=`rgb(${138+L},${128+Math.floor(L*.9)},${116+Math.floor(L*.8)})`,v.fillRect($+2,le*q+2,Y-4,q-4),$+=Y}}},2001,2,1,!0)),D=e(Rt(256,(v,A,B)=>{v.fillStyle="#383838",v.fillRect(0,0,A,A);let G=5,q=A/G;for(let le=0;le<G;le++){let $=le%2*-18;for(;$<A;){let Y=34+B()*34,L=Math.floor(175+B()*55);v.fillStyle=`rgb(${L},${L},${L})`,v.fillRect($+3,le*q+3,Y-6,q-6),$+=Y}}},2002,2,1,!1)),O=e(Rt(256,(v,A,B)=>{v.fillStyle="#B8895B",v.fillRect(0,0,A,A);let G=10,q=A/G;for(let le=0;le<G;le++){let $=Math.floor((B()-.5)*20),Y=le*q,L=v.createLinearGradient(0,Y,0,Y+q);L.addColorStop(0,`rgb(${On(192+$)},${On(148+$)},${On(102+$)})`),L.addColorStop(.86,`rgb(${On(168+$)},${On(126+$)},${On(82+$)})`),L.addColorStop(1,"rgb(98,66,40)"),v.fillStyle=L,v.fillRect(0,Y,A,q);let de=(le*73+31)%(A-32)+16;v.fillStyle="rgba(72,46,24,0.34)",v.fillRect(de,Y,2,q)}},2101,1.5,1.5,!0)),F=e(Rt(256,(v,A)=>{let G=A/10;for(let q=0;q<10;q++){let le=q*G,$=v.createLinearGradient(0,le,0,le+G);$.addColorStop(0,"#9a9a9a"),$.addColorStop(.85,"#efefef"),$.addColorStop(1,"#303030"),v.fillStyle=$,v.fillRect(0,le,A,G)}},2102,1.5,1.5,!1)),H=e(Rt(256,(v,A,B)=>{v.fillStyle="#E6DDD0",v.fillRect(0,0,A,A);let G=A/2,q=A/2,le=[28,52,76,100,124];for(let $=0;$<le.length-1;$++){let Y=le[$],L=le[$+1],de=12+$*4;for(let j=0;j<de;j++){let _e=j/de*Math.PI*2+$%2*.14,xe=(j+1)/de*Math.PI*2+$%2*.14,Ie=Math.floor((B()-.5)*26);v.fillStyle=`rgb(${212+Ie},${198+Math.floor(Ie*.9)},${178+Math.floor(Ie*.8)})`,v.beginPath(),v.arc(G,q,L-1.5,_e+.015,xe-.015),v.arc(G,q,Y+1.5,xe-.015,_e+.015,!0),v.closePath(),v.fill()}}v.fillStyle="#C9BBA4",v.beginPath(),v.arc(G,q,26,0,Math.PI*2),v.fill()},2201,1,1,!0)),V=e(Rt(512,(v,A)=>{v.fillStyle="#C99640",v.fillRect(0,0,A,A);let B=8,G=A/B;for(let q=0;q<B;q++){let le=q*G;v.fillStyle="#E8B85B",v.fillRect(le+2,12,G-4,A-24),v.fillStyle="#F5EFEB",v.fillRect(le+8,28,G-16,A-56),v.strokeStyle=q%2===0?"#9E4A3B":"#3D6A53",v.lineWidth=4,v.strokeRect(le+12,34,G-24,A-68),v.fillStyle="#D9A04B",v.beginPath(),v.moveTo(le+G*.5,A*.34),v.lineTo(le+G*.62,A*.5),v.lineTo(le+G*.5,A*.66),v.lineTo(le+G*.38,A*.5),v.closePath(),v.fill()}},2301,1,1,!0)),N=(v,A)=>e(Rt(256,(B,G)=>{B.fillStyle=v,B.fillRect(0,0,G,G),B.strokeStyle="rgba(20,10,8,0.18)",B.lineWidth=2;for(let q=0;q<G;q+=12)B.beginPath(),B.moveTo(q,0),B.lineTo(q,G),B.stroke();B.strokeStyle=A,B.lineWidth=8,B.strokeRect(10,12,G-20,G-24),B.lineWidth=3,B.strokeRect(20,22,G-40,G-44)},2401,1,1,!0)),Q=N("#9E3F32","#E3AC52"),W=N("#2E5943","#E3AC52"),Z=_("left"),ae=_("right"),ce=d("#9E4A3B"),ne=d("#3D6A53"),pe=e(Rt(256,(v,A)=>{let B=["#9E4A3B","#F5EFEB","#3D6A53","#F5EFEB"],G=A/12;for(let q=0;q<12;q++)v.fillStyle=B[q%B.length],v.fillRect(q*G,0,G,A)},902,1,1,!0)),X={woodDesk:new Ve({map:l,alphaMap:c,transparent:!0,roughness:.86,metalness:.02,bumpMap:n,bumpScale:.012}),bookCover:new Ve({color:3891791,map:s,bumpMap:s,bumpScale:.025,roughness:.9,metalness:.02}),bookSpineGold:new Ve({color:14262347,bumpMap:r,bumpScale:.02,roughness:.3,metalness:.82}),pageEdge:new Ve({map:u,roughness:.92,metalness:0}),paperSnow:new Ve({color:16117739,bumpMap:n,bumpScale:.018,roughness:.93,metalness:0}),pageLinen:new Ve({map:a,bumpMap:n,bumpScale:.016,roughness:.95,metalness:0}),pageTopLeft:new Ve({map:Z,bumpMap:n,bumpScale:.015,roughness:.94}),pageTopRight:new Ve({map:ae,bumpMap:n,bumpScale:.015,roughness:.94}),plazaStone:new Ve({map:E,bumpMap:n,bumpScale:.022,roughness:.9}),brick:new Ve({map:x,bumpMap:n,bumpScale:.032,roughness:.88}),scissorBlue:new Ve({color:3894927,roughness:.42,metalness:.08}),stoneBase:new Ve({color:9339767,bumpMap:n,bumpScale:.03,roughness:.92}),coal:new Ve({color:2500910,roughness:.88,metalness:.12}),kraft:new Ve({map:t,bumpMap:n,bumpScale:.02,roughness:.88,metalness:0}),corrugatedBrown:new Ve({color:11633494,bumpMap:o,bumpScale:.045,roughness:.86,metalness:.02}),cottageWood:new Ve({color:12751716,bumpMap:o,bumpScale:.024,roughness:.85,metalness:.02}),feltGreen:new Ve({color:4024915,bumpMap:s,bumpScale:.032,roughness:.92,metalness:0}),feltGreenLight:new Ve({color:5210984,bumpMap:s,bumpScale:.028,roughness:.9,metalness:0}),crimson:new Ve({color:10373691,bumpMap:s,bumpScale:.026,roughness:.86,metalness:.02}),twilightBlue:new Ve({color:2307142,bumpMap:s,bumpScale:.02,roughness:.72,metalness:.14}),goldFoil:new Ve({color:14920786,bumpMap:r,bumpScale:.022,roughness:.28,metalness:.8,emissive:7029512,emissiveIntensity:.2}),cotton:new Ve({color:16513267,bumpMap:s,bumpScale:.036,roughness:.98,metalness:0}),ice:new Ve({map:h,roughness:.18,metalness:.16,emissive:2247266,emissiveIntensity:.08}),awningRed:new Ve({map:ce,bumpMap:s,bumpScale:.018,roughness:.88,side:xt}),awningGreen:new Ve({map:ne,bumpMap:s,bumpScale:.018,roughness:.88,side:xt}),awningTri:new Ve({map:pe,bumpMap:s,bumpScale:.018,roughness:.88,side:xt}),windowGlow:new Ve({map:f,roughness:.45,emissive:16758860,emissiveMap:f,emissiveIntensity:.5}),lanternBulb:new Ve({color:16770208,emissive:16758850,emissiveIntensity:.8,roughness:.25}),barkDark:new Ve({color:7096368,bumpMap:n,bumpScale:.025,roughness:.9}),metalDark:new Ve({color:3883335,roughness:.42,metalness:.68}),brass:new Ve({color:13211200,roughness:.32,metalness:.78}),contactShadow:new gt({map:g,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,opacity:.86}),marketSign:new Ve({map:S,roughness:.86}),headlampBeam:new gt({color:16769180,transparent:!0,opacity:0,side:xt,depthWrite:!1,blending:Gt}),shingleRoof:new Ve({map:T,bumpMap:R,bumpScale:.055,roughness:.88,metalness:.02}),tudorWall:new Ve({map:b,bumpMap:n,bumpScale:.024,roughness:.9,metalness:0}),stonePlinth:new Ve({map:M,bumpMap:D,bumpScale:.048,roughness:.92,metalness:.02}),woodClapboard:new Ve({map:O,bumpMap:F,bumpScale:.036,roughness:.86,metalness:.02}),plazaTile:new Ve({map:H,bumpMap:n,bumpScale:.026,roughness:.9,metalness:0}),marketCourtyard:new Ve({map:y,alphaMap:p,bumpMap:n,bumpScale:.02,transparent:!0,roughness:.92,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),carouselFrieze:new Ve({map:V,bumpMap:r,bumpScale:.018,roughness:.45,metalness:.42}),coachSideRed:new Ve({map:Q,bumpMap:n,bumpScale:.018,roughness:.72,metalness:.14}),coachSideGreen:new Ve({map:W,bumpMap:n,bumpScale:.018,roughness:.72,metalness:.14})},oe=new Ut({color:10373691,transparent:!0,opacity:.78});return{materials:X,softDotMap:m,glowHaloMap:w,foldLineMaterial:oe,attachFoldLines(v,A){if(!v||!v.geometry)return;let B=new Jt(v.geometry,24),G=new Xt(B,oe);G.visible=!1,G.renderOrder=4,v.add(G),A.push(G)},dispose(){i.forEach(v=>v.dispose()),Object.values(X).forEach(v=>v.dispose()),oe.dispose()}}}function On(i){return Math.max(0,Math.min(255,i))}var xr=new U;function jn(i,e,t,n,s,o){let r=2*Math.PI*s/4,a=Math.max(o-2*s,0),l=Math.PI/4;xr.copy(e),xr[n]=0,xr.normalize();let c=.5*r/(r+a),h=1-xr.angleTo(i)/l;return Math.sign(xr[t])===1?h*c:a/(r+a)+c+c*(1-h)}var sl=class extends Qe{constructor(e=1,t=1,n=1,s=2,o=.1){if(s=s*2+1,o=Math.min(e/2,t/2,n/2,o),super(1,1,1,s,s,s),s===1)return;let r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;let a=new U,l=new U,c=new U(e,t,n).divideScalar(2).subScalar(o),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,m=new U,_=.5/s;for(let y=0,p=0;y<h.length;y+=3,p+=2)switch(a.fromArray(h,y),l.copy(a),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),h[y+0]=c.x*Math.sign(a.x)+l.x*o,h[y+1]=c.y*Math.sign(a.y)+l.y*o,h[y+2]=c.z*Math.sign(a.z)+l.z*o,u[y+0]=l.x,u[y+1]=l.y,u[y+2]=l.z,Math.floor(y/f)){case 0:m.set(1,0,0),d[p+0]=jn(m,l,"z","y",o,n),d[p+1]=1-jn(m,l,"y","z",o,t);break;case 1:m.set(-1,0,0),d[p+0]=1-jn(m,l,"z","y",o,n),d[p+1]=1-jn(m,l,"y","z",o,t);break;case 2:m.set(0,1,0),d[p+0]=1-jn(m,l,"x","z",o,e),d[p+1]=jn(m,l,"z","x",o,n);break;case 3:m.set(0,-1,0),d[p+0]=1-jn(m,l,"x","z",o,e),d[p+1]=1-jn(m,l,"z","x",o,n);break;case 4:m.set(0,0,1),d[p+0]=1-jn(m,l,"x","y",o,e),d[p+1]=1-jn(m,l,"y","x",o,t);break;case 5:m.set(0,0,-1),d[p+0]=jn(m,l,"x","y",o,e),d[p+1]=1-jn(m,l,"y","x",o,t);break}}};function be(i,e,t,n=.04,s=2){let o=Math.min(i,e,t)*.42,r=Math.max(.002,Math.min(n,o));return new sl(i,e,t,s,r)}var Co=7.6,ui=10.2,Kn=.28,Jn=.14,Oi=.16;function zf(i,e){let t=i.materials,n=new Re;n.name="craft-desk";let s=new C(be(46,.56,20.4,.12,2),t.woodDesk);s.position.set(0,-.7,1.45),s.receiveShadow=!0,n.add(s),k1(n,t,-8.95,-.4,2.55,.56),Vh(n,t,-8.75,-.27,-1.65,14262347,.38),Vh(n,t,-9.05,-.27,-2.55,4024915,.18),Vh(n,t,-8.65,-.27,-.85,10373691,.52),O1(n,t,-8.85,-.39,.55,.42),F1(n,t,8.85,-.31,2.75,-.58),z1(n,t,8.95,.36,-2.15),G1(n,t);let o=new Re;o.name="layer-book-casing";let r=Ff(t,"right",e);o.add(r);let a=new Re;a.name="right-page-surface",a.position.set(0,0,0),o.add(a);let l=new Re;l.name="left-page-hinge",l.position.set(0,Oi,0);let c=new Re;c.position.set(0,-Oi,0);let h=Ff(t,"left",e);c.add(h),l.add(c);let u=new Re;u.name="left-page-surface",u.position.set(0,-Oi,0),l.add(u),o.add(l);let d=new Re,f=new C(new Qe(.52,.14,ui+.62),t.bookCover);f.position.set(0,-Kn-Jn*.5,0),f.receiveShadow=!0,f.castShadow=!0,d.add(f);for(let x of[-3.4,-1.1,1.1,3.4]){let g=new C(new Qe(.54,.15,.15),t.bookSpineGold);g.position.set(0,-Kn-Jn*.5,x),d.add(g)}let m=new C(new Qe(Jn,Oi*2+Kn*2+Jn,ui+.62),t.bookCover);m.position.set(-.08,Oi,0),m.visible=!1,d.add(m),o.add(d);let _=new Re;_.name="spine-vfold-center",_.position.set(0,Oi,0),o.add(_);let y=new C(new Mt(.18,ui-.12),t.kraft);y.rotation.x=-Math.PI/2,y.position.set(0,.002,0),y.receiveShadow=!0,o.add(y);let p=new C(new Qe(.24,.016,1.38),t.crimson);p.position.set(.02,-.26,ui*.5+.56),p.rotation.x=.16,p.castShadow=!0,o.add(p);function E(x){let g=kf(x);return l.rotation.z=g.leftHingeRotZ,_.rotation.z=g.spineCenterRotZ,o.position.x=g.bookShiftX,m.visible=x<75,m.position.x=x<15?0:-.14,g}return{deskGroup:n,bookRoot:o,rightPageSurface:a,leftPageSurface:u,spineCenterGroup:_,leftHinge:l,updateOpenAngle:E}}function Ff(i,e,t){let n=new Re,s=e==="right"?1:-1,o=Co+.36,r=ui+.6,a=s*(o*.5+.04),l=new C(be(o,Jn,r,.055,2),i.bookCover);l.position.set(a,-Kn-Jn*.5,0),l.castShadow=!0,l.receiveShadow=!0,n.add(l);let c=new C(be(o+.03,.032,r+.03,.014,2),i.bookSpineGold);if(c.position.set(a,-Kn-.014,0),n.add(c),e==="left"){let _=new C(new Qe(o-1.15,.024,r-1.35),i.bookSpineGold);_.position.set(a,-Kn-Jn-.008,0),n.add(_);let y=new C(new Qe(o-1.38,.03,r-1.58),i.bookCover);y.position.set(a,-Kn-Jn-.01,0),n.add(y);let p=new C(new Oe(1.05,1.05,.036,28),i.bookSpineGold);p.position.set(a,-Kn-Jn-.014,-.35),n.add(p);let E=new C(new Oe(.84,.84,.04,24),i.crimson);E.position.set(a,-Kn-Jn-.015,-.35),n.add(E)}for(let _ of[-1,1]){let y=new C(be(.68,Jn+.025,.68,.04,2),i.bookSpineGold);y.position.set(s*(o-.24),-Kn-Jn*.5,_*(r*.5-.26)),n.add(y)}let h=e==="left"?i.pageTopLeft:i.pageTopRight,u=[i.pageEdge,i.pageEdge,h,i.pageLinen,i.pageEdge,i.pageEdge],d=Co-.08,f=new C(new Qe(d,Kn,ui),u);f.position.set(s*(d*.5+.08),-Kn*.5,0),f.castShadow=!0,f.receiveShadow=!0,n.add(f);for(let _ of[.05,.11]){let y=new C(new Qe(d-_*.9,.028,ui-_*.5),i.paperSnow);y.position.set(s*(d*.5+.08),-_*1.4,0),y.receiveShadow=!0,n.add(y)}let m=new Xt(new Jt(f.geometry,30),new Ut({color:10373691,transparent:!0,opacity:.55}));return m.visible=!1,f.add(m),t.push(m),n}function k1(i,e,t,n,s,o){let r=new Re;r.position.set(t,n,s),r.rotation.y=o;let a=new Qe(.16,.04,2.45),l=new C(a,e.metalDark);l.position.set(.08,.02,.65),l.rotation.y=-.13,l.castShadow=!0;let c=new C(a,e.metalDark);c.position.set(-.08,.055,.65),c.rotation.y=.13,c.castShadow=!0;let h=new Zt(.38,.095,10,22),u=new C(h,e.scissorBlue);u.rotation.x=Math.PI/2,u.scale.set(1,1.18,1),u.position.set(-.36,.075,-.82),u.castShadow=!0;let d=new C(h,e.scissorBlue);d.rotation.x=Math.PI/2,d.scale.set(1,1.18,1),d.position.set(.36,.075,-.82),d.castShadow=!0;let f=new C(new Oe(.085,.085,.11,12),e.brass);f.position.set(0,.05,.12),r.add(l,c,u,d,f),i.add(r)}function O1(i,e,t,n,s,o){let r=new Re;r.position.set(t,n,s),r.rotation.y=o;for(let l=0;l<3;l++){let c=new C(new Qe(1.05,.024,.11),e.paperSnow);c.rotation.y=l*Math.PI/3,c.castShadow=!0,c.receiveShadow=!0,r.add(c)}let a=new C(new Oe(.18,.18,.026,6),e.paperSnow);r.add(a),i.add(r)}function Vh(i,e,t,n,s,o,r){let a=new Re;a.position.set(t,n,s),a.rotation.set(0,r,Math.PI/2);let l=new Ve({color:o,roughness:.72}),c=new C(new Oe(.15,.15,2.05,12),l);c.castShadow=!0;let h=new C(new wt(.15,.38,12),l);h.position.y=1.21;let u=new C(new Oe(.158,.158,1.25,12),e.kraft);a.add(c,h,u),i.add(a)}function F1(i,e,t,n,s,o){let r=new Re;r.position.set(t,n,s),r.rotation.set(0,o,Math.PI/2);let a=new C(new Oe(.12,.12,3,6),e.kraft);a.castShadow=!0;let l=new C(new wt(.12,.38,8),e.cottageWood);l.position.y=1.69;let c=new C(new wt(.04,.14,8),e.metalDark);c.position.y=1.82;let h=new C(new Oe(.125,.125,.22,10),e.brass);h.position.y=-1.52;let u=new C(new Oe(.12,.12,.22,10),e.crimson);u.position.y=-1.72,r.add(a,l,c,h,u),i.add(r)}function z1(i,e,t,n,s){let o=new Re;o.position.set(t,n,s);let r=new C(new et(.76,18,14),e.cotton);r.castShadow=!0,r.receiveShadow=!0,o.add(r);let a=new Zt(.77,.048,8,28);for(let h=0;h<6;h++){let u=new C(a,h%2===0?e.paperSnow:e.cotton);u.rotation.set(h*.72,h*.58,.35+h*.18),o.add(u)}let l=new Ln([new U(.4,-.5,.45),new U(.95,-.68,.85),new U(1.3,-.72,1.28),new U(1.05,-.72,1.82)]),c=new C(new Eo(l,18,.036,6,!1),e.paperSnow);o.add(c),i.add(o)}function G1(i,e){let t=[{x:9,z:.4,w:2.15,d:1.65,r:.25,mat:e.kraft},{x:9.6,z:1.45,w:1.45,d:1.08,r:-.38,mat:e.paperSnow},{x:-9.1,z:1.35,w:1.65,d:1.2,r:-.26,mat:e.kraft},{x:-9.4,z:-.35,w:1.15,d:.85,r:.48,mat:e.paperSnow},{x:2.1,z:6.1,w:1.45,d:.88,r:.18,mat:e.kraft}];for(let n of t){let s=new C(new Qe(n.w,.032,n.d),n.mat);s.position.set(n.x,-.4,n.z),s.rotation.y=n.r,s.receiveShadow=!0,s.castShadow=!0,i.add(s)}}function Gf(i){let e='<svg viewBox="0 0 260 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="\u7EB8\u827A\u63D2\u753B">',t="</svg>";switch(i){case"tree":return`${e}
        <rect width="260" height="120" fill="#F2E7D5"/>
        <path d="M0 96 Q65 82 130 96 T260 92 L260 120 L0 120Z" fill="#FAF6F0"/>
        <g stroke="#233446" stroke-width="1.2" stroke-linejoin="round">
          <polygon points="130,18 96,52 164,52" fill="#3D6A53"/>
          <polygon points="130,18 130,52 164,52" fill="#2F5441"/>
          <polygon points="130,36 86,74 174,74" fill="#46795E"/>
          <polygon points="130,36 130,74 174,74" fill="#315945"/>
          <polygon points="130,56 76,96 184,96" fill="#3D6A53"/>
          <polygon points="130,56 130,96 184,96" fill="#2B4E3C"/>
          <rect x="122" y="96" width="16" height="14" fill="#7D5438"/>
          <polygon points="130,6 133,14 141,14 135,19 137,27 130,22 123,27 125,19 119,14 127,14" fill="#D9A04B"/>
        </g>
        <circle cx="114" cy="48" r="3.2" fill="#9E4A3B"/>
        <circle cx="144" cy="64" r="3.4" fill="#D9A04B"/>
        <circle cx="104" cy="80" r="3.4" fill="#D9A04B"/>
        <circle cx="154" cy="84" r="3.2" fill="#9E4A3B"/>
        <rect x="92" y="94" width="16" height="14" rx="2" fill="#9E4A3B" stroke="#233446" stroke-width="1"/>
        <rect x="150" y="96" width="14" height="12" rx="2" fill="#D9A04B" stroke="#233446" stroke-width="1"/>
        <circle cx="54" cy="30" r="2" fill="#FAF6F0"/>
        <circle cx="204" cy="28" r="2.6" fill="#FAF6F0"/>
        <path d="M40 50 L44 50 M42 48 L42 52" stroke="#D9A04B" stroke-width="1.2"/>
        <path d="M214 58 L220 58 M217 55 L217 61" stroke="#3D6A53" stroke-width="1.2"/>
      ${t}`;case"train":return`${e}
        <rect width="260" height="120" fill="#ECE1CF"/>
        <path d="M12 96 L248 96" stroke="#7D5438" stroke-width="3"/>
        <g stroke="#7D5438" stroke-width="2">
          <line x1="28" y1="92" x2="28" y2="100"/><line x1="52" y1="92" x2="52" y2="100"/>
          <line x1="76" y1="92" x2="76" y2="100"/><line x1="100" y1="92" x2="100" y2="100"/>
          <line x1="124" y1="92" x2="124" y2="100"/><line x1="148" y1="92" x2="148" y2="100"/>
          <line x1="172" y1="92" x2="172" y2="100"/><line x1="196" y1="92" x2="196" y2="100"/>
          <line x1="220" y1="92" x2="220" y2="100"/>
        </g>
        <g fill="#FAF6F0" opacity="0.92" stroke="#B6A58C" stroke-width="0.8">
          <circle cx="196" cy="40" r="8"/><circle cx="182" cy="28" r="10"/><circle cx="164" cy="22" r="7"/><circle cx="146" cy="18" r="5"/>
        </g>
        <g stroke="#233446" stroke-width="1.2" stroke-linejoin="round">
          <rect x="44" y="56" width="52" height="28" rx="3" fill="#9E4A3B"/>
          <rect x="52" y="62" width="12" height="10" fill="#F2C86B"/>
          <rect x="72" y="62" width="12" height="10" fill="#F2C86B"/>
          <rect x="104" y="56" width="52" height="28" rx="3" fill="#3D6A53"/>
          <rect x="112" y="62" width="12" height="10" fill="#F2C86B"/>
          <rect x="132" y="62" width="12" height="10" fill="#F2C86B"/>
          <rect x="164" y="48" width="24" height="36" rx="2" fill="#3D6A53"/>
          <rect x="188" y="60" width="32" height="24" rx="2" fill="#9E4A3B"/>
          <rect x="196" y="46" width="8" height="14" fill="#233446"/>
          <polygon points="220,76 232,84 220,84" fill="#D9A04B"/>
          <line x1="96" y1="78" x2="104" y2="78" stroke-width="2"/>
          <line x1="156" y1="78" x2="164" y2="78" stroke-width="2"/>
          <circle cx="58" cy="88" r="6" fill="#233446"/>
          <circle cx="82" cy="88" r="6" fill="#233446"/>
          <circle cx="118" cy="88" r="6" fill="#233446"/>
          <circle cx="142" cy="88" r="6" fill="#233446"/>
          <circle cx="176" cy="88" r="7" fill="#D9A04B"/>
          <circle cx="204" cy="88" r="7" fill="#D9A04B"/>
        </g>
      ${t}`;case"cottage":return`${e}
        <rect width="260" height="120" fill="#EFE4D2"/>
        <path d="M0 98 Q80 86 160 98 T260 92 L260 120 L0 120Z" fill="#FAF6F0"/>
        <g stroke="#233446" stroke-width="1.2" stroke-linejoin="round">
          <rect x="78" y="54" width="104" height="46" fill="#C9A276"/>
          <polygon points="66,58 130,22 194,58" fill="#FAF6F0"/>
          <polygon points="130,22 194,58 182,62 130,32" fill="#E8D5B5"/>
          <rect x="158" y="24" width="14" height="22" fill="#9E4A3B"/>
          <rect x="120" y="70" width="20" height="30" rx="2" fill="#7D5438"/>
          <rect x="90" y="66" width="18" height="16" fill="#F2C86B"/>
          <rect x="152" y="66" width="18" height="16" fill="#F2C86B"/>
          <line x1="99" y1="66" x2="99" y2="82"/><line x1="90" y1="74" x2="108" y2="74"/>
          <line x1="161" y1="66" x2="161" y2="82"/><line x1="152" y1="74" x2="170" y2="74"/>
          <polygon points="44,98 30,98 37,70" fill="#3D6A53"/>
          <polygon points="222,98 206,98 214,66" fill="#3D6A53"/>
        </g>
        <path d="M165 20 Q176 12 168 4" fill="none" stroke="#FAF6F0" stroke-width="4" stroke-linecap="round"/>
      ${t}`;case"market":return`${e}
        <rect width="260" height="120" fill="#F2E7D5"/>
        <path d="M0 98 L260 98 L260 120 L0 120Z" fill="#FAF6F0"/>
        <path d="M62 42 Q130 58 198 42" fill="none" stroke="#635B51" stroke-width="1"/>
        <polygon points="94,48 102,49 98,59" fill="#D9A04B"/>
        <polygon points="118,52 126,52 122,62" fill="#9E4A3B"/>
        <polygon points="142,51 150,50 146,61" fill="#3D6A53"/>
        <polygon points="166,47 174,45 170,56" fill="#D9A04B"/>
        <g stroke="#233446" stroke-width="1.2" stroke-linejoin="round">
          <rect x="34" y="64" width="60" height="34" fill="#D2B086"/>
          <rect x="30" y="76" width="68" height="22" fill="#A98258"/>
          <polygon points="24,64 104,64 96,42 32,42" fill="#9E4A3B"/>
          <polygon points="44,42 54,42 49,64 38,64" fill="#FAF6F0"/>
          <polygon points="74,42 84,42 88,64 78,64" fill="#FAF6F0"/>
          <rect x="166" y="64" width="60" height="34" fill="#D2B086"/>
          <rect x="162" y="76" width="68" height="22" fill="#A98258"/>
          <polygon points="156,64 236,64 228,42 164,42" fill="#3D6A53"/>
          <polygon points="178,42 188,42 184,64 172,64" fill="#FAF6F0"/>
          <polygon points="206,42 216,42 220,64 210,64" fill="#FAF6F0"/>
        </g>
        <circle cx="130" cy="82" r="7" fill="#9E4A3B" stroke="#233446" stroke-width="1"/>
        <circle cx="130" cy="70" r="5" fill="#E8D5B5" stroke="#233446" stroke-width="1"/>
      ${t}`;case"pond":return`${e}
        <rect width="260" height="120" fill="#EBE2D4"/>
        <ellipse cx="130" cy="72" rx="92" ry="30" fill="#C6DDE8" stroke="#89AAB9" stroke-width="3"/>
        <ellipse cx="130" cy="72" rx="74" ry="20" fill="#DCECF4" stroke="#FAF6F0" stroke-width="1.2" opacity="0.8"/>
        <path d="M88 76 Q116 58 148 74 T182 68" fill="none" stroke="#FFFFFF" stroke-width="1.2" stroke-dasharray="4 3"/>
        <g stroke="#233446" stroke-width="1.2">
          <circle cx="102" cy="54" r="5" fill="#E8D5B5"/>
          <path d="M96 60 L108 60 L105 74 L99 74Z" fill="#9E4A3B"/>
          <circle cx="158" cy="58" r="5" fill="#E8D5B5"/>
          <path d="M152 64 L164 64 L161 78 L155 78Z" fill="#3D6A53"/>
          <line x1="216" y1="28" x2="216" y2="74" stroke-width="2"/>
          <circle cx="216" cy="26" r="6" fill="#F2C86B"/>
        </g>
      ${t}`;case"carousel":default:return`${e}
        <rect width="260" height="120" fill="#EFE4D2"/>
        <g stroke="#233446" stroke-width="1.2" stroke-linejoin="round">
          <rect x="38" y="88" width="96" height="12" rx="4" fill="#9E4A3B"/>
          <line x1="56" y1="54" x2="56" y2="88" stroke="#D9A04B" stroke-width="2"/>
          <line x1="86" y1="50" x2="86" y2="88" stroke="#D9A04B" stroke-width="2.4"/>
          <line x1="116" y1="54" x2="116" y2="88" stroke="#D9A04B" stroke-width="2"/>
          <polygon points="30,54 86,24 142,54" fill="#9E4A3B"/>
          <polygon points="58,54 86,24 114,54" fill="#FAF6F0"/>
          <circle cx="86" cy="22" r="4" fill="#D9A04B"/>
          <rect x="184" y="54" width="34" height="46" fill="#C9A276"/>
          <polygon points="180,54 201,34 222,54" fill="#FAF6F0"/>
          <g transform="translate(201,56) rotate(24)">
            <line x1="-26" y1="0" x2="26" y2="0" stroke="#7D5438" stroke-width="2.4"/>
            <line x1="0" y1="-26" x2="0" y2="26" stroke="#7D5438" stroke-width="2.4"/>
            <rect x="8" y="-8" width="16" height="7" fill="#E8D5B5"/>
            <rect x="-24" y="1" width="16" height="7" fill="#E8D5B5"/>
          </g>
        </g>
      ${t}`}}var Mn=[{id:"tree",code:"01",name:"\u6298\u7EB8\u624B\u98CE\u7434\u5723\u8BDE\u6811",shortName:"\u5723\u8BDE\u6811",category:"\u4E2D\u5FC3\u5730\u6807 \xB7 \u97F3\u4E50\u76D2",hotspotPos:[0,5.2,-.3],target:[0,2.2,-.3],cameraPos:[4.8,4.9,7.6],story:"\u8DE8\u5750\u4E8E\u7CBE\u88C5\u7ACB\u4F53\u4E66\u4E2D\u592E\u4E66\u810A\u4E0A\uFF0C\u7531 7 \u5C42\u624B\u98CE\u7434\u5361\u7EB8\u5C42\u53E0\u6491\u8D77\u3002\u7FFB\u5F00\u4E66\u9875\u65F6\u8936\u76B1\u5982\u7434\u98CE\u7BB1\u822C\u8212\u5C55\uFF0C\u9876\u7AEF\u70EB\u91D1\u4E94\u89D2\u661F\u968F\u516B\u97F3\u76D2\u65CB\u5F8B\u8F7B\u8F7B\u65CB\u8F6C\uFF0C\u6811\u4E0B\u6446\u6EE1\u624B\u5DE5\u624E\u5E26\u7684\u7EB8\u793C\u76D2\u3002",craftNote:"\u5DE5\u827A\uFF1A\u653E\u5C04\u624B\u98CE\u7434\u94F0\u94FE \xB7 \u70EB\u91D1\u661F\u9970 \xB7 \u547C\u5438\u706F\u4E32",actionLabel:"\u594F\u54CD\u516B\u97F3\u76D2\u5E76\u65CB\u8F6C",actionKind:"tree-music",audioPos:[0,2,-.3],audioHint:"\u516B\u97F3\u76D2\u5723\u8BDE\u65CB\u5F8B \xB7 \u53D1\u6761\u8F7B\u54CD"},{id:"train",code:"02",name:"\u84B8\u6C7D\u7EB8\u677F\u5C0F\u706B\u8F66",shortName:"\u5C0F\u706B\u8F66",category:"\u52A8\u6001\u673A\u68B0 \xB7 \u8F68\u9053",hotspotPos:[-2,1.35,3.95],target:[-.8,.75,2.8],cameraPos:[-6.8,3.8,8.6],story:"\u91C7\u7528\u7EA2\u7EFF\u53CC\u8272\u74E6\u695E\u5361\u7EB8\u62FC\u642D\u800C\u6210\uFF0C\u914D\u5907\u8F66\u5934\u6696\u5149\u63A2\u7167\u706F\u3001\u5F80\u590D\u8054\u52A8\u9A71\u52A8\u8FDE\u6746\u4E0E\u4E24\u8282\u4EAE\u7A97\u5BA2\u8F66\u53A2\u3002\u6CBF\u7740\u4E66\u9875\u4E0A\u7684\u6298\u75D5\u6728\u8F68\u7F13\u7F13\u7A7F\u884C\uFF0C\u70DF\u56F1\u5410\u51FA\u84EC\u677E\u7684\u68C9\u82B1\u7EB8\u70DF\u56E2\u3002",craftNote:"\u5DE5\u827A\uFF1A\u95ED\u5408\u6837\u6761\u6298\u75D5\u8F68\u9053 \xB7 \u8FDE\u6746\u8F66\u8F6E \xB7 \u68C9\u82B1\u84B8\u6C7D",actionLabel:"\u62C9\u54CD\u84B8\u6C7D\u6C7D\u7B1B",actionKind:"train-whistle",audioPos:[-2,.8,3.8],audioHint:"\u84B8\u6C7D\u8282\u594F \xB7 \u9EC4\u94DC\u53CC\u97F3\u6C7D\u7B1B"},{id:"cottage",code:"03",name:"\u7EB8\u96D5\u6696\u5FC3\u5C0F\u5C4B",shortName:"\u6696\u5FC3\u5C0F\u5C4B",category:"\u5EFA\u7B51\u4EA4\u4E92 \xB7 \u7FFB\u9876",hotspotPos:[4.48,2.25,-3.85],target:[4.2,.72,-3.85],cameraPos:[6.4,7.6,1.9],story:"\u56DB\u680B\u8986\u7740\u8C61\u7259\u96EA\u6BE1\u7684\u6696\u6728\u8272\u5C0F\u5C4B\u73AF\u62B1\u5723\u8BDE\u5E7F\u573A\u300203 \u53F7\u4E3B\u5C4B\u91C7\u7528\u53CC\u9762\u94F0\u94FE\u5C4B\u9876\u8BBE\u8BA1\u2014\u2014\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u5373\u53EF\u6380\u5F00\u539A\u96EA\u5C4B\u9876\uFF0C\u7AA5\u89C1\u5C4B\u5185\u6E29\u6696\u8DF3\u52A8\u7684\u5FAE\u7F29\u58C1\u7089\u3001\u6276\u624B\u6905\u4E0E\u5723\u8BDE\u889C\u3002",craftNote:"\u5DE5\u827A\uFF1A\u53CC\u6298\u75D5\u7FFB\u76D6\u5C4B\u9876 \xB7 \u900F\u5149\u7A97\u819C \xB7 \u5FAE\u7F29\u58C1\u7089",actionLabel:"\u7FFB\u5F00/\u5408\u4E0A\u5C0F\u5C4B\u5C4B\u9876",actionKind:"cottage-roof",audioPos:[4.6,1.1,-1.75],audioHint:"\u6696\u7089\u67F4\u706B\u8F7B\u7206 \xB7 \u5BA4\u5185\u4F4E\u8BED"},{id:"market",code:"04",name:"\u7F8A\u6BDB\u6BE1\u51AC\u65E5\u5E02\u96C6",shortName:"\u51AC\u65E5\u5E02\u96C6",category:"\u7FA4\u843D\u7EC6\u8282 \xB7 \u644A\u4F4D",hotspotPos:[3.25,2.1,2.25],target:[3.25,.85,2.25],cameraPos:[7.4,4.2,7.6],story:"\u56DB\u5EA7\u7EA2\u767D\u4E0E\u68EE\u6797\u7EFF\u6761\u7EB9\u906E\u9633\u7BF7\u644A\u4F4D\u9519\u843D\u6392\u5F00\uFF0C\u7BF7\u9876\u8986\u96EA\u5E76\u914D\u5706\u5F27\u6CE2\u6D6A\u5782\u8FB9\u4E0E\u5F69\u8272\u4E09\u89D2\u7EB8\u65D7\u4E32\u3002\u67DC\u53F0\u4E0A\u6446\u7740\u70ED\u53EF\u53EF\u676F\u4E0E\u8774\u8776\u7ED3\u793C\u76D2\uFF0C\u6234\u7740\u7ED2\u7403\u6BDB\u7EBF\u5E3D\u7684\u7F8A\u6BDB\u6BE1\u6751\u6C11\u6B63\u51D1\u5728\u706F\u5F71\u4E0B\u4E92\u9053\u8282\u65E5\u795D\u798F\u3002",craftNote:"\u5DE5\u827A\uFF1A\u538B\u5236\u7F8A\u6BDB\u6BE1\u6CE2\u6D6A\u7BF7\u5E03 \xB7 \u5F69\u65D7\u4E32 \xB7 \u67DC\u53F0\u5FAE\u7F29\u9053\u5177",actionLabel:"\u70B9\u4EAE\u5E02\u96C6\u4E32\u706F\u4E0E\u94C3\u58F0",actionKind:"market-cheer",audioPos:[3.05,.9,2.05],audioHint:"\u5E02\u96C6\u94DC\u94C3 \xB7 \u6E29\u6696\u8282\u65E5\u55A7\u56A3"},{id:"pond",code:"05",name:"\u51B0\u5C01\u6E9C\u51B0\u573A",shortName:"\u6E9C\u51B0\u573A",category:"\u666F\u89C2\u5207\u9762 \xB7 \u8F68\u8FF9",hotspotPos:[-3.05,1.4,2.05],target:[-3.05,.45,2.05],cameraPos:[-7.2,4.8,7.8],story:"\u4ECE\u5DE6\u4E66\u9875\u526A\u88C1\u51FA\u7684\u6709\u673A\u80BE\u5F62\u53CC\u5C42\u53E0\u7EB8\u51B0\u6E56\uFF0C\u56DB\u5468\u73AF\u7ED5\u6728\u6805\u680F\u3001\u957F\u6905\u4E0E\u590D\u53E4\u6696\u5149\u8DEF\u706F\u3002\u4E09\u4F4D\u6BDB\u6BE1\u6ED1\u51B0\u5C0F\u4EBA\u4EA4\u66FF\u8E6C\u51B0\u3001\u8212\u5C55\u53CC\u81C2\uFF0C\u6CBF\u76F8\u4F4D\u9519\u5F00\u7684\u82B1\u6837\u8F68\u8FF9\u8F7B\u76C8\u6ED1\u884C\u4E14\u6C38\u4E0D\u76F8\u649E\u3002",craftNote:"\u5DE5\u827A\uFF1A\u80BE\u5F62\u53CC\u5C42\u96EA\u5CB8 \xB7 \u53C2\u6570\u5316\u65E0\u78B0\u649E\u8F68\u8FF9 \xB7 \u590D\u53E4\u8DEF\u706F",actionLabel:"\u82B1\u6837\u6ED1\u51B0\u65CB\u8F6C\u52A0\u901F",actionKind:"pond-twirl",audioPos:[-3.05,.5,2.05],audioHint:"\u51B0\u5200\u5212\u51B0 \xB7 \u8F7B\u76C8\u98CE\u94C3\u58F0"},{id:"carousel",code:"06",name:"\u65CB\u8F6C\u6728\u9A6C\u4E0E\u7EB8\u98CE\u8F66",shortName:"\u6728\u9A6C\u98CE\u8F66",category:"\u52A8\u529B\u5B66 \xB7 \u53CC\u673A\u5173",hotspotPos:[-4.15,2.1,-4.08],target:[-4.15,.9,-4.08],cameraPos:[-8.2,4.6,2.8],story:"\u5E7F\u573A\u897F\u4FA7\u77D7\u7ACB\u7740\u516B\u89D2\u6761\u7EB9\u9876\u68DA\u7684\u7EB8\u827A\u65CB\u8F6C\u6728\u9A6C\uFF0C\u516D\u5339\u5C0F\u9A6C\u968F\u4E50\u5F8B\u4E0A\u4E0B\u8D77\u4F0F\uFF1B\u4E1C\u540E\u65B9\u96EA\u4E18\u4E0A\u7684\u56DB\u53F6\u6728\u683C\u98CE\u8F66\u501F\u7740\u51AC\u65E5\u5FAE\u98CE\u7F13\u7F13\u8F6C\u52A8\uFF0C\u5171\u540C\u6784\u6210\u7ACB\u4F53\u4E66\u7684\u7AE5\u8BDD\u673A\u68B0\u5FC3\u810F\u3002",craftNote:"\u5DE5\u827A\uFF1A\u5206\u5C42\u5706\u9525\u4F1E\u9876 \xB7 \u66F2\u67C4\u4E0A\u4E0B\u8D77\u4F0F \xB7 \u56DB\u53F6\u98CE\u8F6E",actionLabel:"\u5F00\u542F\u6728\u9A6C\u534E\u5C14\u5179\u52A0\u901F",actionKind:"carousel-boost",audioPos:[-3.9,1.2,-1.65],audioHint:"\u6E38\u56ED\u98CE\u7434 \xB7 \u9F7F\u8F6E\u8F7B\u8F6C\u58F0"}],fn=[{id:"book",name:"01 \xB7 \u7CBE\u88C5\u4E66\u58F3\u4E0E\u4E66\u810A",offsetY:0,labelPos:[3.2,.2,3.8]},{id:"terrain",name:"02 \xB7 \u6298\u75D5\u5730\u5F62\u4E0E\u51B0\u6E56\u5207\u5C42",offsetY:.95,labelPos:[-3.8,1.2,2]},{id:"arch",name:"03 \xB7 \u5C0F\u5C4B\u3001\u5E02\u96C6\u4E0E\u56F4\u680F\u7FA4",offsetY:2.1,labelPos:[3.8,2.5,-.8]},{id:"tree",name:"04 \xB7 \u4E2D\u5FC3\u624B\u98CE\u7434\u5723\u8BDE\u6811",offsetY:3.4,labelPos:[0,5.2,-.3]},{id:"kinetic",name:"05 \xB7 \u5C0F\u706B\u8F66\u4E0E\u6ED1\u51B0\u4EBA",offsetY:4.5,labelPos:[-3.4,4.8,2.4]},{id:"fx",name:"06 \xB7 \u98D8\u96EA\u7C92\u5B50\u4E0E\u5149\u6655\u5C42",offsetY:5.6,labelPos:[2.4,5.9,0]}];function Qn(i,e,t,n,s=.008,o){let r=new C(new Mt(t,n),e.contactShadow);r.rotation.x=-Math.PI*.5,r.position.y=s,r.renderOrder=1,o&&o(r),i.add(r)}function vr(i){let e=new Re;for(let t of[-.06,.06]){let n=new C(be(.68,.042,.095,.015,2),i.woodClapboard);n.position.set(0,.16,t),n.castShadow=!0,e.add(n)}for(let t of[.25,.34]){let n=new C(be(.68,.055,.036,.014,2),i.woodClapboard);n.position.set(0,t,-.1),n.rotation.x=-.14,e.add(n)}for(let t of[-.28,.28]){let n=new C(be(.052,.18,.22,.016,2),i.barkDark);n.position.set(t,.09,0);let s=new C(be(.048,.038,.22,.014,2),i.barkDark);s.position.set(t,.24,0);let o=new C(be(.044,.24,.044,.014,2),i.barkDark);o.position.set(t,.26,-.1),o.rotation.x=-.14,e.add(n,s,o)}return e}function ol(i,e,t){let n=new Re,s=new C(new Oe(.072,.105,.14,6),i.metalDark);s.position.y=.07;let o=new C(new Oe(.052,.068,.08,6),i.metalDark);o.position.y=.17;let r=new C(new Oe(.028,.04,.88,6),i.metalDark);r.position.y=.62,r.castShadow=!0;let a=new C(new Oe(.115,.06,.05,6),i.metalDark);a.position.y=1.05;let l=i.lanternBulb.clone();e.push({mat:l,day:.22,night:2.6});let c=new C(new Oe(.1,.078,.18,6),l);c.position.y=1.16;for(let d=0;d<6;d++){let f=d/6*Math.PI*2,m=new C(new Qe(.012,.2,.012),i.metalDark);m.position.set(Math.cos(f)*.095,1.16,Math.sin(f)*.095),n.add(m)}let h=new C(new wt(.155,.12,6),i.metalDark);h.position.y=1.3;let u=new C(new et(.024,6,6),i.brass);return u.position.y=1.38,n.add(s,o,r,a,c,h,u),n}function Wh(i,e,t){let n=new Re,s=new Ve({color:e,roughness:.92}),o=new C(be(.052,.16,.058,.016,1),i.twilightBlue);o.position.set(-.045,.08,0);let r=new C(be(.052,.16,.058,.016,1),i.twilightBlue);if(r.position.set(.045,.08,0),t){let y=new Qe(.016,.024,.16),p=new C(y,i.paperSnow);p.position.set(0,-.08,.025);let E=p.clone();o.add(p),r.add(E)}let a=new C(new wt(.125,.34,10),s);a.position.y=.28,a.castShadow=!0;let l=new C(be(.048,.2,.048,.016,1),s);l.position.set(-.13,.32,0),l.rotation.z=t?.65:.3;let c=new C(be(.048,.2,.048,.016,1),s);c.position.set(.13,.32,0),c.rotation.z=t?-.65:-.3;let h=new C(new et(.09,10,10),i.kraft);h.position.y=.51,h.castShadow=!0;let u=new C(new wt(.1,.15,10),s);u.position.y=.62;let d=new C(new Zt(.092,.018,6,10),i.cotton);d.rotation.x=Math.PI*.5,d.position.y=.56;let f=new C(new et(.036,6,6),i.cotton);f.position.y=.7;let m=new C(new Zt(.082,.024,6,12),i.cotton);m.rotation.x=Math.PI*.5,m.position.y=.44;let _=new C(be(.04,.16,.022,.008,1),i.cotton);return _.position.set(.06,.37,-.08),_.rotation.x=.25,n.add(o,r,a,l,c,h,u,d,f,m,_),{root:n,legL:o,legR:r,armL:l,armR:c}}function rs(i,e,t,n){let s=t*2,o=[],r=[0,e*.5,0],a=-e*.5,l=[];for(let h=0;h<s;h++){let u=h/s*Math.PI*2,d=h%2===0?i:i*n,f=a+(h%2===0?-.055:.075);l.push([Math.cos(u)*d,f,Math.sin(u)*d])}for(let h=0;h<s;h++){let u=l[h],d=l[(h+1)%s];o.push(...r,...d,...u),o.push(0,a+.05,0,...u,...d)}let c=new it;return c.setAttribute("position",new rt(o,3)),c.computeVertexNormals(),c}function Vf(i,e,t){let n=new Qi;for(let o=0;o<10;o++){let r=o*Math.PI/5+Math.PI/2,a=o%2===0?i:e,l=Math.cos(r)*a,c=Math.sin(r)*a;o===0?n.moveTo(l,c):n.lineTo(l,c)}n.closePath();let s=new es(n,{depth:t,bevelEnabled:!0,bevelThickness:.03,bevelSize:.02,bevelSegments:2});return s.center(),s}function Wf(i,e,t,n,s,o,r,a,l,c){let h=[{parent:i,x:-1.85,z:-4.08,rot:.16,scale:.78,interactive:!1},{parent:i,x:-6.35,z:-2.35,rot:.9,scale:.72,interactive:!1},{parent:e,x:1.85,z:-4.08,rot:-.16,scale:.78,interactive:!1},{parent:e,x:4.48,z:-3.85,rot:-.32,scale:.82,interactive:!0}],u=null,d=null,f=null,m=null;return h.forEach((_,y)=>{let p=new Re;p.position.set(_.x,.16,_.z),p.rotation.y=_.rot,p.scale.setScalar(_.scale),l(p,_.interactive?"cottage-03":`cottage-${y}`,"cottage",["terrain"],.06),Qn(p,t,2.35,1.98,.01,c);let E=1.72,x=1.06,g=1.36,w=.18,S=new C(be(E+.16,.2,g+.16,.045,2),t.stonePlinth);S.position.y=.1,S.castShadow=!0,S.receiveShadow=!0,p.add(S);let T=new C(be(.56,.075,.22,.02,2),t.stonePlinth);T.position.set(0,.038,g*.5+.13);let R=new C(be(.5,.09,.16,.022,2),t.stonePlinth);if(R.position.set(0,.11,g*.5+.08),p.add(T,R),_.interactive){let he=new C(be(E,x,.11,.03,2),t.tudorWall);he.position.set(0,w+x*.5,g*.5-.11*.5);let we=new C(be(E,x,.11,.03,2),t.tudorWall);we.position.set(0,w+x*.5,-g*.5+.11*.5);let me=new C(be(.11,x,g-.11*2,.03,2),t.tudorWall);me.position.set(-E*.5+.11*.5,w+x*.5,0);let Ce=new C(be(.11,x,g-.11*2,.03,2),t.tudorWall);Ce.position.set(E*.5-.11*.5,w+x*.5,0);let He=new C(be(E-.1,.055,g-.1,.018,2),t.woodClapboard);He.position.set(0,w+.028,0),[he,we,me,Ce,He].forEach(lt=>{lt.castShadow=!0,lt.receiveShadow=!0,p.add(lt)});let Ge=new C(new Qe(E-.24,.28,.02),t.woodClapboard);Ge.position.set(0,w+.18,-g*.5+.115),p.add(Ge);let Ne=new C(new Oe(.46,.46,.02,20),t.crimson);Ne.position.set(.06,w+.065,.12);let Xe=new C(new Oe(.36,.36,.024,20),t.kraft);Xe.position.set(.06,w+.067,.12);let Ae=new C(new Oe(.24,.24,.028,20),t.feltGreen);Ae.position.set(.06,w+.069,.12),p.add(Ne,Xe,Ae);let tt=new C(be(.56,.62,.26,.036,2),t.brick);tt.position.set(-.22,w+.33,-g*.5+.23);let z=new C(be(.68,.075,.32,.024,2),t.barkDark);z.position.set(-.22,w+.66,-g*.5+.24);for(let lt of[-.18,0,.18]){let Ct=new C(be(.068,.13,.044,.018,2),t.crimson);Ct.position.set(-.22+lt,w+.55,-g*.5+.38);let kt=new C(be(.082,.036,.052,.012,2),t.cotton);kt.position.set(-.22+lt,w+.61,-g*.5+.38),p.add(Ct,kt)}for(let lt of[-.24,.24]){let Ct=new C(new Oe(.024,.024,.11,8),t.paperSnow);Ct.position.set(-.22+lt,w+.74,-g*.5+.24);let kt=new C(new et(.02,6,6),t.lanternBulb);kt.position.set(-.22+lt,w+.81,-g*.5+.24),p.add(Ct,kt)}let ue=new C(be(.3,.24,.08,.025,2),new gt({color:3086350}));ue.position.set(-.22,w+.18,-g*.5+.34);let J=new C(new Oe(.036,.036,.22,6),t.barkDark);J.rotation.z=Math.PI*.5,J.position.set(-.22,w+.12,-g*.5+.37),f=new C(new wt(.11,.26,6),new gt({color:16747563})),f.position.set(-.22,w+.22,-g*.5+.37),m=new C(new wt(.065,.18,6),new gt({color:16770168})),m.position.set(-.22,w+.2,-g*.5+.38),d=new hn(16751421,.8,4,1.5),d.position.set(-.1,w+.56,0),p.add(tt,z,ue,J,f,m,d);let fe=(lt,Ct,kt,mn,vi,Ds,ke)=>{let Pt=new Re;Pt.position.set(lt,Ct,kt),Pt.rotation.y=mn;let P=new C(be(vi,Ds,.03,.008,1),t.goldFoil),te=new C(new Mt(vi-.06,Ds-.06),ke);te.position.z=.017,Pt.add(P,te),p.add(Pt)};fe(-.22,w+.87,-g*.5+.125,0,.32,.22,t.ice),fe(E*.5-.125,w+.72,-.26,-Math.PI*.5,.22,.18,t.kraft),fe(E*.5-.125,w+.74,.04,-Math.PI*.5,.2,.22,t.feltGreenLight),fe(E*.5-.125,w+.54,.28,-Math.PI*.5,.22,.16,t.crimson);let De=new Re;De.position.set(.5,w+.06,-.34);let Be=new C(new Oe(.035,.045,.12,6),t.barkDark);Be.position.y=.06;let Ke=new C(new wt(.18,.26,7),t.feltGreen);Ke.position.y=.22;let yt=new C(new wt(.13,.24,7),t.feltGreenLight);yt.position.y=.38;let At=new C(new Ua(.04,0),t.goldFoil);At.position.y=.53,De.add(Be,Ke,yt,At);for(let lt=0;lt<4;lt++){let Ct=lt/4*Math.PI*2,kt=new C(new et(.022,6,6),lt%2===0?t.lanternBulb:t.crimson);kt.position.set(Math.cos(Ct)*.11,.26+lt%2*.08,Math.sin(Ct)*.11),De.add(kt)}p.add(De);let ft=new Re,at=new C(be(.32,.16,.28,.05,2),t.crimson);at.position.y=.08;let Qt=new C(be(.32,.3,.09,.042,2),t.crimson);Qt.position.set(0,.24,-.09);let an=new C(be(.16,.12,.055,.025,2),t.kraft);an.position.set(0,.2,-.02),an.rotation.x=-.25;for(let lt of[-.155,.155]){let Ct=new C(be(.068,.19,.26,.028,2),t.crimson);Ct.position.set(lt,.15,0),ft.add(Ct)}ft.add(at,Qt,an),ft.position.set(.46,w+.06,.16),ft.rotation.y=-.85,p.add(ft);let pn=new C(new Oe(.18,.15,.2,12),t.barkDark);pn.position.set(.04,w+.16,.14);let re=new C(new Oe(.075,.065,.02,10),t.paperSnow);re.position.set(.02,w+.27,.12);let Le=new C(new Oe(.036,.03,.065,8),t.crimson);Le.position.set(.12,w+.29,.17);let Ye=new C(new Oe(.036,.03,.065,8),t.paperSnow);Ye.position.set(-.04,w+.29,.21),p.add(pn,re,Le,Ye);for(let lt=-3;lt<=3;lt++){let Ct=new C(new et(.026,6,6),t.lanternBulb);Ct.position.set(lt*.21,w+.96-Math.cos(lt*.45)*.04,-g*.5+.14),p.add(Ct)}let ht=new Xt(new Jt(new Qe(E,x,g),24),new Ut({color:10373691,transparent:!0,opacity:.72}));ht.position.y=w+x*.5,ht.visible=!1,p.add(ht),n.push(ht)}else{let ee=new C(be(E,x,g,.055,2),t.tudorWall);ee.position.y=w+x*.5,ee.castShadow=!0,ee.receiveShadow=!0,p.add(ee);let he=new Xt(new Jt(new Qe(E,x,g),24),new Ut({color:10373691,transparent:!0,opacity:.58}));he.position.y=w+x*.5,he.visible=!1,p.add(he),n.push(he)}for(let ee of[-E*.5,E*.5])for(let he of[-g*.5,g*.5]){let we=new C(be(.105,x+.04,.105,.024,2),t.barkDark);we.position.set(ee,w+x*.5,he),p.add(we)}let b=new C(be(E+.06,.072,.08,.02,2),t.barkDark);b.position.set(0,w+x-.04,g*.5+.01);let M=b.clone();M.position.z=-g*.5-.01;let D=new C(be(E+.07,.055,g+.07,.018,2),t.barkDark);D.position.set(0,w+.028,0),p.add(b,M,D);for(let ee of[-1,1]){let he=new C(be(.05,x,.06,.014,1),t.barkDark);he.position.set(ee*(E*.5+.015),w+x*.5,0),p.add(he);for(let we of[-.46,.46]){let me=new C(be(.048,.86,.048,.014,1),t.barkDark);me.position.set(ee*(E*.5+.015),w+x*.54,we>0?.34:-.34),me.rotation.x=we,p.add(me)}}let O=new C(be(.46,.64,.065,.028,2),t.barkDark);O.position.set(0,w+.32,g*.5+.02);let F=new C(be(.36,.56,.062,.022,2),t.woodClapboard);F.position.set(0,w+.29,g*.5+.036);let H=new C(new et(.026,8,8),t.goldFoil);H.position.set(.11,w+.28,g*.5+.075);let V=new C(be(.56,.055,.22,.018,2),t.shingleRoof);V.position.set(0,w+.66,g*.5+.1),V.rotation.x=.22;let N=new C(be(.54,.068,.18,.03,2),t.paperSnow);N.position.set(0,w+.71,g*.5+.09),N.rotation.x=.22;for(let ee of[-.22,.22]){let he=new C(be(.04,.16,.04,.01,1),t.barkDark);he.position.set(ee,w+.59,g*.5+.08),he.rotation.x=-.6,p.add(he)}let Q=new C(new Zt(.095,.03,8,14),t.feltGreen);Q.position.set(0,w+.44,g*.5+.076);let W=new C(be(.085,.05,.03,.012,1),t.crimson);W.position.set(0,w+.525,g*.5+.084);let Z=t.lanternBulb.clone();s.push({mat:Z,day:.25,night:2.5});let ae=new C(new et(.044,8,8),Z);ae.position.set(.28,w+.56,g*.5+.086),p.add(O,F,H,V,N,Q,W,ae);let ce=t.windowGlow.clone();s.push({mat:ce,day:.32,night:2.5});let ne=(ee,he,we,me,Ce=1)=>{let He=new Re;He.position.set(ee,he,we),He.rotation.y=me,He.scale.setScalar(Ce);let Ge=new C(be(.4,.4,.038,.018,2),t.paperSnow),Ne=new C(new Mt(.3,.3),ce);Ne.position.z=.021;let Xe=new C(be(.32,.026,.026,.008,1),t.barkDark);Xe.position.z=.026;let Ae=new C(be(.026,.32,.026,.008,1),t.barkDark);Ae.position.z=.026;let tt=new C(be(.46,.07,.11,.028,2),t.paperSnow);tt.position.set(0,-.2,.035);for(let z of[-.23,.23]){let ue=new C(be(.09,.35,.034,.014,2),t.feltGreen);ue.position.set(z,0,.018),He.add(ue)}He.add(Ge,Ne,Xe,Ae,tt),p.add(He)};ne(-.54,w+.56,g*.5+.022,0),ne(.54,w+.56,g*.5+.022,0),ne(E*.5+.022,w+.56,0,Math.PI*.5),ne(-E*.5-.022,w+.56,0,-Math.PI*.5);for(let ee=0;ee<3;ee++){let he=new C(new Oe(.048,.048,.28,6),t.barkDark);he.rotation.x=Math.PI*.5,he.position.set(-E*.5-.07,w+.055+(ee===2?.07:0),.32+(ee===1?.1:ee===2?.05:0)),p.add(he)}let pe=new Re;pe.position.set(0,w+x,_.interactive?-g*.5:0);let X=new Re;X.position.set(0,0,_.interactive?g*.5:0);let oe=new Qi;oe.moveTo(-g*.5,0),oe.lineTo(0,.72),oe.lineTo(g*.5,0),oe.closePath();let v=new es(oe,{depth:.08,bevelEnabled:!1});v.rotateY(Math.PI*.5);for(let ee of[-1,1]){let he=new C(v,t.tudorWall);he.position.set(ee*(E*.5-.04)-.04,0,0),X.add(he);let we=new C(be(.05,.64,.05,.012,1),t.barkDark);we.position.set(ee*(E*.5+.012),.32,0),X.add(we);let me=new C(new Mt(.18,.2),ce);me.position.set(ee*(E*.5+.025),.3,0),me.rotation.y=ee>0?Math.PI*.5:-Math.PI*.5,X.add(me)}if(_.interactive)for(let ee=-2;ee<=2;ee++){let he=new C(be(.06,.06,1,.012,1),t.barkDark);he.position.set(ee*.38,.38,-.34),he.rotation.x=-.68;let we=he.clone();we.position.z=.34,we.rotation.x=.68,X.add(he,we)}let A=1.18,B=.7,G=E+.36,q=new C(be(G,.075,A,.022,2),t.shingleRoof);q.position.set(0,.38,-.44),q.rotation.x=-B,q.castShadow=!0,q.receiveShadow=!0;let le=new C(be(G,.075,A,.022,2),t.shingleRoof);le.position.set(0,.38,.44),le.rotation.x=B,le.castShadow=!0,le.receiveShadow=!0,X.add(q,le);let $=new C(be(G+.04,.09,.09,.02,2),t.barkDark);$.position.y=.76,X.add($);let Y=new C(be(G+.03,.088,.84,.04,2),t.paperSnow);Y.position.set(0,.53,-.37),Y.rotation.x=-B,Y.castShadow=!0,Y.receiveShadow=!0;let L=new C(be(G+.03,.088,.84,.04,2),t.paperSnow);L.position.set(0,.53,.37),L.rotation.x=B,L.castShadow=!0,L.receiveShadow=!0;let de=new C(new Oe(.085,.085,G+.08,12),t.paperSnow);de.rotation.z=Math.PI*.5,de.position.y=.83,X.add(Y,L,de);for(let ee=-3;ee<=3;ee++)for(let he of[-1,1]){let we=new C(new et(.095,8,6),t.paperSnow);we.scale.set(1.3,.58,.85),we.position.set(ee*.28,.28+Math.abs(ee)%2*.04,he*.61),X.add(we)}let j=new Re;j.position.set(0,.44,g*.28);let _e=new C(be(.44,.36,.44,.032,2),t.tudorWall),xe=new C(new Mt(.22,.22),ce);xe.position.set(0,0,.226);let Ie=new C(new Qe(.23,.02,.02),t.barkDark);Ie.position.set(0,0,.232);let Pe=new C(new Qe(.02,.23,.02),t.barkDark);Pe.position.set(0,0,.232);let k=new C(new wt(.36,.24,4),t.shingleRoof);k.position.set(0,.28,.02),k.rotation.y=Math.PI*.25;let I=new C(new wt(.32,.21,4),t.paperSnow);I.position.set(0,.33,.04),I.rotation.y=Math.PI*.25,j.add(_e,xe,Ie,Pe,k,I),X.add(j);let ie=new C(be(.32,.38,.32,.03,2),t.brick);ie.position.set(.52,.56,-.22),ie.castShadow=!0;let ge=new C(be(.26,.36,.26,.028,2),t.brick);ge.position.set(.52,.88,-.22),ge.castShadow=!0;let Me=new C(be(.34,.075,.34,.024,2),t.stonePlinth);Me.position.set(.52,1.08,-.22);for(let ee of[-.06,.06]){let he=new C(new Oe(.04,.048,.12,8),t.crimson);he.position.set(.52+ee,1.15,-.22),X.add(he)}let K=new C(be(.3,.045,.18,.02,2),t.paperSnow);K.position.set(.52,1.12,-.16),X.add(ie,ge,Me,K);let Se=new vt;if(Se.position.set(.52,1.22,-.22),X.add(Se),r.push(Se),pe.add(X),p.add(pe),_.interactive){u=pe;let ee=new hn(16758100,.15,4.6,1.8);ee.position.set(0,w+.72,1.18),p.add(ee),o.push({light:ee,day:0,night:1.8}),a(p,"cottage")}_.parent.add(p)}),{update(_,y,p){if(u&&(u.rotation.x=-_*.98),f&&m&&d){let E=.85+Math.sin(y*14)*.14+Math.cos(y*21)*.08;f.scale.set(1,E,1),m.scale.set(1,.8+E*.25,1),d.intensity=(.9+p*2.1+_*2.4)*E}}}}function Xf(i,e,t,n,s,o,r,a){let l=new Re;l.position.set(3.25,.06,2.25);let c=[{x:-.82,z:-.55,rot:.16,red:!0},{x:.72,z:-.62,rot:-.16,red:!1},{x:-.78,z:.65,rot:2.9,red:!1},{x:.8,z:.58,rot:-2.75,red:!0}],h=[];c.forEach((y,p)=>{let E=new Re;E.position.set(y.x,0,y.z),E.rotation.y=y.rot,r(E,`market-stall-${p}`,"market",["terrain"],.05),Qn(E,e,1.56,1,.008,a);let x=new C(be(1.18,.44,.58,.036,2),e.woodClapboard);x.position.y=.22,x.castShadow=!0,x.receiveShadow=!0;let g=new C(be(1.26,.065,.66,.025,2),e.kraft);g.position.y=.46;let w=new C(be(1.1,.52,.05,.014,1),e.woodClapboard);w.position.set(0,.72,-.25),E.add(x,g,w);for(let ae of[.64,.84]){let ce=new C(be(1.04,.038,.14,.012,1),e.barkDark);ce.position.set(0,ae,-.18),E.add(ce);for(let ne=-1;ne<=1;ne++){let pe=ae>.7?new C(new Oe(.044,.044,.1,8),ne===0?e.goldFoil:ne<0?e.crimson:e.feltGreen):new C(be(.11,.1,.1,.018,1),ne===0?e.crimson:ne<0?e.kraft:e.feltGreen);pe.position.set(ne*.28,ae+.07,-.18),E.add(pe)}}let S=be(.065,.98,.065,.018,2);for(let[ae,ce]of[[-.53,-.24],[.53,-.24],[-.53,.24],[.53,.24]]){let ne=new C(S,e.barkDark);ne.position.set(ae,.49,ce),E.add(ne)}for(let ae of[-.53,.53]){let ce=new C(be(.05,.05,.54,.012,1),e.barkDark);ce.position.set(ae,.96,0),E.add(ce)}let T=y.red?e.awningTri:e.awningGreen,R=new C(be(1.36,.08,.58,.032,2),T);R.position.set(0,1.07,.22),R.rotation.x=.42,R.castShadow=!0;let b=new C(be(1.36,.08,.54,.032,2),T);b.position.set(0,1.07,-.2),b.rotation.x=-.42,b.castShadow=!0;let M=new C(be(1.38,.068,.085,.024,2),e.paperSnow);M.position.set(0,1.19,.01);let D=new C(be(.56,.062,.28,.028,2),e.paperSnow);D.position.set(-.34,1.13,-.14),D.rotation.x=-.42,E.add(R,b,M,D);for(let ae=-3;ae<=3;ae++){let ce=new C(new Oe(.09,.09,.038,10),ae%2===0?y.red?e.crimson:e.feltGreen:e.paperSnow);ce.rotation.x=Math.PI*.5,ce.position.set(ae*.18,.91,.46),E.add(ce)}for(let ae of[-.14,.14]){let ce=new C(new Qe(.028,.14,.028),e.barkDark);ce.position.set(ae,1.22,.04),E.add(ce)}let O=new C(be(.42,.17,.038,.014,2),e.marketSign);O.position.set(0,1.3,.04),E.add(O);let F=new C(be(.16,.15,.15,.022,1),e.crimson);F.position.set(-.34,.565,.02);let H=new C(be(.175,.165,.032,.008,1),e.goldFoil);F.add(H);let V=new C(be(.15,.13,.15,.02,1),e.goldFoil);V.position.set(-.08,.555,.05);let N=new C(new Oe(.052,.042,.1,8),e.paperSnow);N.position.set(.22,.54,.02);let Q=new C(new Oe(.052,.042,.1,8),e.crimson);Q.position.set(.38,.54,-.02),E.add(F,V,N,Q);let W=new C(be(1.16,.095,.085,.038,2),e.feltGreen);W.position.set(0,.34,.31);for(let ae of[-.38,-.18,0,.18,.38]){let ce=new C(new et(.03,6,6),Math.abs(ae)===.18?e.lanternBulb:e.crimson);ce.position.set(ae,.34,.355),E.add(ce)}E.add(W);for(let ae=-2;ae<=2;ae++){let ce=new Ve({color:16770208,emissive:16757575,emissiveIntensity:.7,roughness:.3});h.push(ce),n.push({mat:ce,day:.22,night:2.3});let ne=new C(new et(.04,6,6),ce);ne.position.set(ae*.24,.87,.44),E.add(ne)}let Z=new Xt(new Jt(x.geometry,24),new Ut({color:10373691,transparent:!0,opacity:.65}));Z.visible=!1,x.add(Z),t.push(Z),l.add(E)});let u=[10373691,14262347,4024915,16117739],d=(y,p,E)=>{let x=new Ln([y,p,E]);l.add(new kn(new it().setFromPoints(x.getPoints(16)),new Ut({color:7096368})));for(let g=1;g<=5;g++){let w=x.getPoint(g/6),S=new C(new wt(.068,.14,3),new Ve({color:u[g%u.length],roughness:.85}));S.position.set(w.x,w.y-.06,w.z),S.rotation.z=Math.PI,l.add(S)}};d(new U(-1.18,1,-.45),new U(-.26,.78,-.3),new U(.58,1,-.7)),d(new U(-.7,1,.82),new U(.24,.78,.56),new U(1.16,1,.54));let f=[];[[-.12,.08,10373691],[.28,.24,4024915],[-1.45,.35,14262347],[.92,-.05,2307142],[.06,-.52,10373691],[-.22,.62,4024915]].forEach(([y,p,E],x)=>{let g=Wh(e,E,!1);g.root.position.set(y,0,p),g.root.rotation.y=x*1.05,l.add(g.root),f.push(g)});let _=new hn(16758876,0,5.2,1.7);return _.position.set(0,1.32,0),l.add(_),s.push({light:_,day:0,night:2.3}),o(l,"market"),i.add(l),{woodPoles:[],update(y,p,E){f.forEach((x,g)=>{let w=E?.16:.04,S=E?9.5:2.1;x.root.rotation.z=Math.sin(y*S+g*1.4)*w,x.root.position.y=E?Math.abs(Math.sin(y*8+g))*.09:0}),E?h.forEach((x,g)=>{x.emissiveIntensity=1.6+Math.sin(y*16+g*.8)*1.1}):h.forEach(x=>{x.emissiveIntensity=Fe(.25,2.3,p)})}}}function Yf(i,e,t,n,s,o){let r=new Re;r.position.set(-4.15,.12,-4.08),r.scale.setScalar(.65),s(r,"carousel","carousel",["terrain"],.08),Qn(r,e,3,3,.008,o);let a=new C(new Oe(1.26,1.34,.18,8),e.woodClapboard);a.position.y=.09,a.castShadow=!0,a.receiveShadow=!0;let l=new C(new Oe(1.16,1.2,.12,8),e.goldFoil);l.position.y=.22,r.add(a,l);let c=new Re;c.position.y=.28,r.add(c);let h=new C(new Oe(.14,.18,1.56,8),e.goldFoil);h.position.y=.78,c.add(h);let u=new C(new Oe(1.27,1.27,.28,8,1,!0),e.carouselFrieze);u.position.y=1.46,c.add(u);let d=new C(new Zt(1.29,.042,8,8),e.goldFoil);d.rotation.x=Math.PI*.5,d.rotation.z=Math.PI/8,d.position.y=1.6;let f=d.clone();f.position.y=1.32,c.add(d,f);let m=new C(new wt(1.36,.82,8),e.awningTri);m.position.y=2.02,m.castShadow=!0,c.add(m);let _=new C(new et(.13,10,10),e.goldFoil);_.position.y=2.48;let y=new C(new wt(.055,.18,8),e.goldFoil);y.position.y=2.62,c.add(_,y);let p=new Xt(new Jt(m.geometry,20),new Ut({color:10373691,transparent:!0,opacity:.65}));p.visible=!1,m.add(p),t.push(p);let E=[];for(let g=0;g<16;g++){let w=g/16*Math.PI*2,S=new Ve({color:16773058,emissive:16758860,emissiveIntensity:.85});E.push(S);let T=new C(new et(.048,6,6),S);T.position.set(Math.cos(w)*1.29,1.32,Math.sin(w)*1.29);let R=new C(new et(.04,6,6),S);R.position.set(Math.cos(w)*1.2,.01,Math.sin(w)*1.2),c.add(T,R)}let x=[];for(let g=0;g<6;g++){let w=g/6*Math.PI*2,S=.82,T=new C(new Oe(.022,.022,1.36,6),e.brass);T.position.set(Math.cos(w)*S,.68,Math.sin(w)*S),c.add(T);let R=new Re,b=g%2===0?e.paperSnow:e.kraft,M=new C(be(.15,.17,.38,.06,2),b),D=new C(be(.12,.22,.13,.045,2),b);D.position.set(0,.14,.14),D.rotation.x=.35;let O=new C(be(.11,.12,.19,.045,2),b);O.position.set(0,.23,.23),O.rotation.x=.2;let F=new C(be(.05,.16,.06,.02,2),e.goldFoil);F.position.set(0,.19,.09);let H=new C(be(.05,.14,.05,.02,2),e.goldFoil);H.position.set(0,.02,-.2),H.rotation.x=.4;let V=new C(be(.175,.072,.175,.03,2),g%2===0?e.crimson:e.feltGreen);V.position.y=.1;let N=be(.045,.18,.048,.018,2);for(let[Q,W,Z]of[[-.04,.12,-.45],[.04,.12,-.25],[-.04,-.12,.45],[.04,-.12,.25]]){let ae=new C(N,b);ae.position.set(Q,-.12,W),ae.rotation.x=Z,R.add(ae)}R.add(M,D,O,F,H,V),R.position.set(Math.cos(w)*S,.44,Math.sin(w)*S),R.rotation.y=-w,c.add(R),x.push({group:R,phase:g*1.05})}return n(r,"carousel"),i.add(r),{update(g,w,S,T){c.rotation.y=g,x.forEach(R=>{R.group.position.y=.44+Math.sin(g*2.5+R.phase)*.16}),E.forEach((R,b)=>{let M=T?(Math.sin(w*18+b*.9)*.5+.5)*2.2:0;R.emissiveIntensity=Fe(.32,2.2,S)+M})}}}function qf(i,e,t,n,s,o){let r=new Re;r.position.set(6.55,.02,-3.95),r.rotation.y=-.65,r.scale.setScalar(.76),s(r,"windmill","windmill",["terrain"],.08),Qn(r,e,1.85,1.85,.008,o);let a=new C(new Oe(.62,.72,.24,8),e.stonePlinth);a.position.y=.12;let l=new C(new Oe(.36,.58,1.85,8),e.woodClapboard);l.position.y=1.12,l.castShadow=!0,l.receiveShadow=!0;for(let w=0;w<8;w++){let S=w/8*Math.PI*2+Math.PI/8,T=new C(new Qe(.045,1.86,.045),e.barkDark);T.position.set(Math.cos(S)*.47,1.12,Math.sin(S)*.47),T.rotation.y=-S,T.rotation.z=Math.cos(S)*.115,T.rotation.x=-Math.sin(S)*.115,r.add(T)}let c=new C(new wt(.46,.62,8),e.shingleRoof);c.position.y=2.34,c.castShadow=!0;let h=new C(new et(.06,8,8),e.brass);h.position.y=2.66;let u=new C(new Mt(.24,.28),e.windowGlow);u.position.set(0,1.48,.43);let d=new C(be(.28,.32,.03,.01,1),e.barkDark);d.position.set(0,1.48,.41);let f=new C(be(.32,.5,.055,.024,2),e.barkDark);f.position.set(0,.46,.55);let m=new C(be(.24,.42,.06,.02,2),e.woodClapboard);m.position.set(0,.43,.56);let _=new C(new et(.024,6,6),e.goldFoil);_.position.set(.07,.41,.6),r.add(a,l,c,h,d,u,f,m,_);let y=new C(new Oe(.62,.6,.055,8),e.barkDark);y.position.y=1.04;let p=new C(new Zt(.58,.022,6,8),e.barkDark);p.rotation.x=Math.PI*.5,p.rotation.z=Math.PI/8,p.position.y=1.24,r.add(y,p);for(let w=0;w<8;w++){let S=w/8*Math.PI*2+Math.PI/8,T=new C(new Oe(.018,.018,.22,6),e.barkDark);T.position.set(Math.cos(S)*.57,1.14,Math.sin(S)*.57);let R=new C(be(.04,.14,.12,.01,1),e.barkDark);R.position.set(Math.cos(S)*.5,.96,Math.sin(S)*.5),R.rotation.y=-S+Math.PI*.5,R.rotation.x=.45,r.add(T,R)}let E=new Xt(new Jt(l.geometry,24),new Ut({color:10373691,transparent:!0,opacity:.6}));E.visible=!1,l.add(E),t.push(E);let x=new Re;x.position.set(0,1.84,.44);let g=new C(new Oe(.105,.105,.2,10),e.barkDark);g.rotation.x=Math.PI*.5,x.add(g);for(let w=0;w<4;w++){let S=new Re;S.rotation.z=w*Math.PI/2;let T=new C(new Qe(.055,1.04,.036),e.barkDark);T.position.y=.55;let R=new C(new Qe(.022,.78,.024),e.barkDark);R.position.set(.27,.62,.015);let b=new C(new Qe(.016,.78,.02),e.woodClapboard);b.position.set(.14,.62,.015),S.add(T,R,b);for(let D=0;D<6;D++){let O=new C(new Qe(.26,.018,.024),e.barkDark);O.position.set(.145,.25+D*.145,.018),S.add(O)}let M=new C(new Mt(.24,.76),new Ve({color:16117739,roughness:.9,side:xt,transparent:!0,opacity:.42}));M.position.set(.145,.62,.008),S.add(M),x.add(S)}return r.add(x),n(r,"carousel"),i.add(r),{root:r,update(w){x.rotation.z=-w}}}function $f(i,e,t,n,s,o,r,a,l,c,h,u){let d=new Re;d.position.set(0,0,-.35),h(d,"plaza-left","plaza",["terrain","tree-center"],.06);let f=new Re;f.position.set(0,0,-.35),h(f,"plaza-right","plaza",["terrain","tree-center"],.06);let m=new C(new Oe(1.7,1.8,.12,18,1,!1,Math.PI,Math.PI),n.plazaTile);m.position.y=.06,m.receiveShadow=!0;let _=new C(new Oe(1.16,1.24,.15,18,1,!1,Math.PI,Math.PI),n.paperSnow);_.position.y=.075,_.receiveShadow=!0,d.add(m,_);let y=new C(new Oe(1.7,1.8,.12,18,1,!1,0,Math.PI),n.plazaTile);y.position.y=.06,y.receiveShadow=!0;let p=new C(new Oe(1.16,1.24,.15,18,1,!1,0,Math.PI),n.paperSnow);p.position.y=.075,p.receiveShadow=!0,f.add(y,p);for(let K of[Math.PI*.25,Math.PI*.75,Math.PI*1.25,Math.PI*1.75]){let Se=Math.cos(K)*1.76,ee=Math.sin(K)*1.76,he=new C(be(.46,.065,.16,.016,1),n.stonePlinth);he.position.set(Se,.035,ee),he.rotation.y=-K+Math.PI*.5,(Se<0?d:f).add(he)}for(let K of[-1,1]){let Se=K<0?d:f,ee=vr(n);ee.position.set(K*1.42,.12,.42),ee.rotation.y=K>0?-Math.PI*.6:Math.PI*.6,Se.add(ee);let he=ol(n,r,l);he.position.set(K*1.38,.12,-.78),Se.add(he)}let E=[n.crimson,n.goldFoil,n.feltGreen,n.kraft,n.twilightBlue];for(let K=0;K<12;K++){let Se=K/12*Math.PI*2+.18,ee=Math.cos(Se)*(.78+K%2*.18),he=Math.sin(Se)*(.78+K%2*.18),we=Math.abs(ee)<.22?ee>=0?.26:-.26:ee,me=.22+K%3*.05,Ce=.18+(K+1)%3*.07,He=new C(be(me,Ce,me,.028,2),E[K%E.length]);He.position.set(we,Ce*.5+.14,he),He.rotation.y=Se*.65,He.castShadow=!0;let Ge=new C(be(me+.02,Ce+.02,.04,.01,1),n.goldFoil),Ne=new C(be(.04,Ce+.02,me+.02,.01,1),n.goldFoil),Xe=new C(new Zt(.04,.014,6,10),n.goldFoil);Xe.position.set(-.036,Ce*.5+.028,0);let Ae=Xe.clone();Ae.position.x=.036,He.add(Ge,Ne,Xe,Ae),(we<0?d:f).add(He)}e.add(d),t.add(f);let x=new Re;x.position.set(0,.16,-.35),h(x,"tree-center","tree",["plaza","terrain"],.1);let g=new Re;x.add(g);let w=new C(new Oe(.24,.36,.68,10),n.barkDark);w.position.y=.34,w.castShadow=!0,g.add(w);let S=n.feltGreen.clone(),T=n.feltGreenLight.clone(),R=S.color.clone(),b=T.color.clone(),M=[{r:1.48,h:.96,y:1.02,mat:S},{r:1.3,h:.9,y:1.54,mat:T},{r:1.12,h:.85,y:2.04,mat:S},{r:.94,h:.8,y:2.52,mat:T},{r:.76,h:.74,y:2.98,mat:S},{r:.58,h:.68,y:3.4,mat:T},{r:.39,h:.6,y:3.78,mat:S}],D=[],O=n.paperSnow.clone();M.forEach((K,Se)=>{let ee=rs(K.r,K.h,14,.74),he=new C(ee,K.mat);he.position.y=K.y,he.rotation.y=Se*.22,he.castShadow=!0,he.receiveShadow=!0,g.add(he);let we=new C(rs(K.r+.032,.155,14,.77),O);we.position.y=K.y-K.h*.45,we.rotation.y=Se*.22,g.add(we),(Se===1||Se===2)&&D.push(he,we);let me=new Xt(new Jt(ee,16),new Ut({color:10373691,transparent:!0,opacity:.7}));me.visible=!1,he.add(me),o.push(me)});let F=.96,H=2.08,V=[],N=220,Q=new et(.033,7,7),W=new In(Q,n.goldFoil,N),Z=new vt;for(let K=0;K<N;K++){let Se=K/(N-1),ee=Se*Math.PI*13,he=.68+Se*3.16+Math.sin(ee*3.2)*.05,we=Fe(1.48,.28,Se)+.048,me=Math.cos(ee)*we,Ce=Math.sin(ee)*we,He=Fe(1.12,.72,Se);Z.position.set(me,he,Ce),Z.scale.setScalar(He),Z.updateMatrix(),W.setMatrixAt(K,Z.matrix),he>=F&&he<=H&&V.push({inst:W,index:K,x:me,y:he,z:Ce,baseScale:He})}W.instanceMatrix.needsUpdate=!0,g.add(W);let ae=[16766574,16774088,16760402,16743778],ce=ae.map((K,Se)=>{let ee=new Ve({color:K,emissive:K,emissiveIntensity:1.05,roughness:.18});return a.push({mat:ee,phase:Se*1.4}),ee}),ne=new et(.048,7,6),pe=[[],[],[],[]],X=[];for(let K=0;K<108;K++){let Se=K/107,ee=K%2===0?0:Math.PI,he=Se*Math.PI*13.5+ee+.35,we=.66+Se*3.22+Math.sin(Se*Math.PI*14)*.04,me=Fe(1.48,.25,Se)+.036,Ce=K%ae.length,He=Math.cos(he)*me,Ge=Math.sin(he)*me;if(pe[Ce].push([He,we,Ge]),K%5===0){let Ne=new Yn({map:s,color:ae[Ce],transparent:!0,opacity:.26,blending:Gt,depthWrite:!1}),Xe=new hi(Ne);Xe.scale.set(.38,.38,1),Xe.position.set(He,we,Ge),u(Xe),g.add(Xe),X.push({mat:Ne,phase:K*.48,inWaist:we>=F&&we<=H})}}pe.forEach((K,Se)=>{let ee=new In(ne,ce[Se],K.length);K.forEach(([he,we,me],Ce)=>{Z.position.set(he,we,me),Z.scale.setScalar(1),Z.updateMatrix(),ee.setMatrixAt(Ce,Z.matrix),we>=F&&we<=H&&V.push({inst:ee,index:Ce,x:he,y:we,z:me,baseScale:1})}),ee.instanceMatrix.needsUpdate=!0,g.add(ee)});let oe=new et(.092,9,8),v=new Oe(.03,.03,.036,6),A=new Ve({color:15135487,roughness:.22,metalness:.35}),B=new In(oe,n.crimson,12),G=new In(oe,n.goldFoil,12),q=new In(oe,A,6),le=new In(v,n.brass,30),$=0,Y=0,L=0;for(let K=0;K<30;K++){let Se=(K+.35)/30,ee=K*2.39996,he=.78+Se*2.86,we=Fe(1.42,.38,Se),me=Math.cos(ee)*we,Ce=Math.sin(ee)*we,He=K%5,Ge,Ne;He===0||He===2?(Ge=B,Ne=$++):He===1||He===3?(Ge=G,Ne=Y++):(Ge=q,Ne=L++);let Xe=Fe(1.06,.78,Se);Z.position.set(me,he,Ce),Z.scale.setScalar(Xe),Z.updateMatrix(),Ge.setMatrixAt(Ne,Z.matrix),Z.position.set(me,he+.095*Xe,Ce),Z.updateMatrix(),le.setMatrixAt(K,Z.matrix),he>=F&&he<=H&&(V.push({inst:Ge,index:Ne,x:me,y:he,z:Ce,baseScale:Xe}),V.push({inst:le,index:K,x:me,y:he+.095*Xe,z:Ce,baseScale:Xe}))}B.instanceMatrix.needsUpdate=!0,G.instanceMatrix.needsUpdate=!0,q.instanceMatrix.needsUpdate=!0,le.instanceMatrix.needsUpdate=!0,g.add(B,G,q,le);let de=new C(new wt(.26,.28,10),n.paperSnow);de.position.y=4.02;let j=new C(Vf(.42,.18,.13),n.goldFoil),_e=new C(Vf(.28,.11,.18),n.goldFoil);_e.rotation.z=Math.PI/5;let xe=new Re;xe.position.y=4.38,xe.add(j,_e),g.add(de,xe);let Ie=new hn(16764782,.25,9,1.45);Ie.position.set(0,4.3,0),x.add(Ie),l.push({light:Ie,day:.25,night:3.4,zodMult:.56});let Pe=new hn(16758876,.15,7.6,1.5);Pe.position.set(0,2.2,1.4),x.add(Pe),l.push({light:Pe,day:.08,night:2.5,zodMult:.26}),c(x,"tree"),c(d,"tree"),c(f,"tree"),i.add(x);let k=0,I=1,ie=-1,ge=new Set;return{treeWrap:x,treeSpinGroup:g,starGroup:xe,topSnowCap:de,waistTier:D,treeTrimMat:O,treeGreenDarkMat:S,treeGreenLightMat:T,baseGreenDarkColor:R,baseGreenLightColor:b,leftPlazaGroup:d,rightPlazaGroup:f,setWaistClearance:K=>{let Se=Math.max(0,Math.min(1,K));if(!(Math.abs(Se-ie)<.002)){ie=Se,I=Math.max(0,Math.min(1,1-Se*1.25)),ge.clear();for(let ee of V)Z.position.set(ee.x,ee.y,ee.z),Z.scale.setScalar(ee.baseScale*I),Z.updateMatrix(),ee.inst.setMatrixAt(ee.index,Z.matrix),ge.add(ee.inst);ge.forEach(ee=>{ee.instanceMatrix.needsUpdate=!0})}},update(K,Se,ee,he,we){k+=K*(.04+he*.85),g.rotation.y=we?k:Math.sin(Se*.3)*.04,xe.rotation.y=Se*(we?2.8:.72),a.forEach(({mat:me,phase:Ce})=>{let He=Math.sin(Se*(we?9:3.2)+Ce)*.5+.5;me.emissiveIntensity=Fe(.35,2.3,ee)+He*(we?1.8:.65)}),X.forEach(({mat:me,phase:Ce,inWaist:He})=>{let Ge=Math.sin(Se*(we?9:3.2)+Ce)*.5+.5,Ne=Fe(.06,.55,ee)*(.65+.45*Ge)+(we?.25:0);me.opacity=He?Ne*I:Ne})}}}function Zf(i,e,t,n,s,o,r,a,l,c,h){let u=new Re;u.scale.setScalar(1.22),l(u,"train-engine","train",["terrain","plaza","pond-base"],.04);let d=new C(be(.48,.13,1.12,.032,2),n.metalDark);d.position.y=.2,d.castShadow=!0;for(let A of[-.26,.26]){let B=new C(new Oe(.075,.075,.26,10),n.brass);B.rotation.x=Math.PI*.5,B.position.set(A,.18,.36),u.add(B)}u.add(d);let f=new C(new Oe(.21,.21,.66,16),n.crimson);f.rotation.x=Math.PI*.5,f.position.set(0,.44,.2),f.castShadow=!0;let m=new C(new Oe(.215,.215,.18,16),n.feltGreen);m.rotation.x=Math.PI*.5,m.position.set(0,.44,.49);let _=new C(new Zt(.068,.014,6,12),n.brass);_.position.set(0,.44,.585);let y=new C(new Oe(.032,.032,.03,8),n.goldFoil);y.rotation.x=Math.PI*.5,y.position.set(0,.44,.59),u.add(f,m,_,y);for(let A of[-.06,.1,.28,.44]){let B=new C(new Zt(.215,.016,6,16),n.brass);B.position.set(0,.44,A),u.add(B)}for(let A of[-.23,.23]){let B=new C(new Oe(.012,.012,.58,6),n.brass);B.rotation.x=Math.PI*.5,B.position.set(A,.5,.2),u.add(B)}let p=new C(new et(.098,10,10),n.goldFoil);p.scale.set(1,1.15,1),p.position.set(0,.65,.06);let E=new C(new et(.082,10,10),n.brass);E.position.set(0,.63,.26);let x=new C(new Oe(.018,.018,.12,6),n.goldFoil);x.position.set(.08,.68,-.02),u.add(p,E,x);let g=new C(be(.5,.54,.42,.05,2),n.coachSideRed);g.position.set(0,.54,-.3),g.castShadow=!0;let w=new C(be(.58,.075,.52,.032,2),n.goldFoil);w.position.set(0,.83,-.3);for(let A of[-.255,.255]){let B=new C(new Mt(.22,.2),n.windowGlow);B.position.set(A,.58,-.3),B.rotation.y=A>0?Math.PI*.5:-Math.PI*.5,u.add(B)}u.add(g,w);let S=new C(new Oe(.115,.06,.36,12),n.feltGreen);S.position.set(0,.74,.43);let T=new C(new Zt(.115,.02,6,12),n.brass);T.rotation.x=Math.PI*.5,T.position.set(0,.91,.43),u.add(S,T);let R=new vt;R.position.set(0,.96,.43),u.add(R);let b=new C(be(.08,.08,.1,.015,1),n.brass);b.position.set(0,.62,.58);let M=new C(be(.12,.12,.11,.025,2),n.goldFoil);M.position.set(0,.66,.58);let D=new C(new et(.058,10,10),n.lanternBulb);D.position.set(0,.66,.635);let O=new hn(16765562,.2,4.2,1.8);O.position.set(0,.56,1);let F=new C(new wt(.55,1.85,16,1,!0),n.headlampBeam);F.rotation.x=-Math.PI*.5,F.position.set(0,.46,1.48),c(F),u.add(b,M,D,O,F),r.push({light:O,day:0,night:2.5});let H=new C(be(.46,.04,.05,.01,1),n.crimson);H.position.set(0,.18,.57),u.add(H);for(let A=-3;A<=3;A++){let B=new C(new Qe(.026,.22,.028),n.crimson);B.position.set(A*.064,.11,.64-Math.abs(A)*.018),B.rotation.x=-.52,B.rotation.y=A*.12,u.add(B)}let V=[],N=[],Q=(A,B)=>{let G=new Re,q=new C(new Zt(A,.022,6,16),n.goldFoil);q.rotation.y=Math.PI*.5;let le=new C(new Oe(A*.34,A*.34,B,10),n.crimson);le.rotation.z=Math.PI*.5,G.add(q,le);for(let $=0;$<6;$++){let Y=new C(new Qe(B*.65,A*1.85,.016),n.goldFoil);Y.rotation.x=$/6*Math.PI,G.add(Y)}return G};for(let A of[-.27,.27]){for(let G of[-.32,.04,.36]){let q=Q(.122,.048);q.position.set(A,.14,G),u.add(q),V.push(q)}let B=new C(be(.028,.038,.72,.008,1),n.paperSnow);B.position.set(A+(A>0?.035:-.035),.14,.02),u.add(B),N.push(B)}let W=new Xt(new Jt(g.geometry,24),new Ut({color:10373691,transparent:!0,opacity:.7}));W.visible=!1,g.add(W),s.push(W),a(u,"train");let Z=new Re;Z.scale.setScalar(1.22),l(Z,"train-tender","train",["terrain","plaza","pond-base"],.04);let ae=new C(be(.46,.12,.66,.032,2),n.metalDark);ae.position.y=.18;let ce=new C(be(.48,.34,.62,.048,2),n.coachSideGreen);ce.position.y=.38,ce.castShadow=!0;let ne=new C(be(.51,.038,.65,.014,1),n.goldFoil);ne.position.y=.55;for(let A=0;A<8;A++){let B=new C(new _i(.082,0),n.coal);B.scale.set(1.12,.68,1.08),B.position.set((A%4-1.5)*.08,.54+A%2*.028,(Math.floor(A/4)-.5)*.18),Z.add(B)}for(let A of[-.18,.18])for(let B of[-.25,.25]){let G=Q(.095,.04);G.position.set(B,.12,A),Z.add(G)}Z.add(ae,ce,ne),a(Z,"train");let pe=[0,1].map(A=>{let B=new Re;B.scale.setScalar(1.22),l(B,`train-car-${A}`,"train",["terrain","plaza","pond-base"],.04);let G=new C(be(.46,.12,.96,.032,2),n.metalDark);G.position.y=.18;let q=new C(be(.48,.44,.92,.048,2),A===0?n.coachSideRed:n.coachSideGreen);q.position.y=.46,q.castShadow=!0;let le=new C(be(.54,.072,.98,.032,2),n.paperSnow);le.position.y=.7;let $=new C(be(.28,.1,.74,.036,2),n.goldFoil);$.position.y=.76;for(let Y of[-.22,.22]){let L=new C(new Oe(.038,.038,.06,8),n.brass);L.position.set(0,.83,Y),B.add(L)}for(let Y of[-.47,.47]){let L=new C(new Qe(.38,.022,.022),n.brass);L.position.set(0,.34,Y),B.add(L);for(let de of[-.18,.18]){let j=new C(new Qe(.02,.14,.02),n.brass);j.position.set(de,.28,Y),B.add(j)}}for(let Y of[-.3,-.1,.1,.3])for(let L of[-.244,.244]){let de=new C(be(.018,.22,.165,.008,1),n.goldFoil);de.position.set(L,.48,Y);let j=new C(new Mt(.135,.175),n.windowGlow);j.position.set(L+(L>0?.011:-.011),.48,Y),j.rotation.y=L>0?Math.PI*.5:-Math.PI*.5,B.add(de,j)}for(let Y of[-.28,.28])for(let L of[-.25,.25]){let de=Q(.095,.04);de.position.set(L,.12,Y),B.add(de)}return B.add(G,q,le,$),a(B,"train"),B}),X=[{obj:u,offset:0},{obj:Z,offset:.96},{obj:pe[0],offset:2.02},{obj:pe[1],offset:3.3}];X.forEach(A=>t.add(A.obj));let oe=new U,v=o.getLength();return{chimneyAnchor:R,currentPos:oe,update(A,B,G,q,le,$,Y=0){n.headlampBeam.opacity=q?Fe(0,.2,Y):0,X.forEach((de,j)=>{let _e=((A-de.offset/v)%1+1)%1,xe=o.getPointAt(_e),Ie=o.getTangentAt(_e),Pe=q?$>.05?xe.x<0?e:t:i:xe.x<0?e:t;de.obj.parent!==Pe&&Pe.add(de.obj);let k=!q&&Math.abs(xe.x)<.98;de.obj.visible=le>35&&!k;let I=Pe===i?xe.y+.02+$*h[4].offsetY:xe.y+.02;de.obj.position.set(xe.x,I,xe.z),de.obj.rotation.set(0,Math.atan2(Ie.x,Ie.z),0),j===0&&oe.set(xe.x,I,xe.z)});let L=B*5.2*G;V.forEach(de=>de.rotation.x=L),N.forEach(de=>{de.position.y=.14+Math.sin(L)*.045,de.position.z=.02+Math.cos(L)*.05})}}}function as(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,l=new it,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in o){let u=jf(o[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in r){let u=r[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<r[h].length;++_)f.push(r[h][_][d]);let m=jf(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function jf(i){let e,t,n,s=-1,o=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*t}let r=new e(o),a=new ct(r,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let _=h.getComponent(d,m);a.setComponent(d+u,m,_)}}else r.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Xh(i,e){if(e===yf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===yr||e===Za){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)r.push(l);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===yr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let o=i.clone();return o.setIndex(s),o.clearGroups(),o}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Io=class extends xi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Jh(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new tu(t)}),this.register(function(t){return new nu(t)}),this.register(function(t){return new iu(t)}),this.register(function(t){return new su(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new eu(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new du(t)})}load(e,t,n,s){let o=this,r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){let c=ss.extractUrlBase(e);r=ss.resolveURL(c,this.path)}else r=ss.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),o.manager.itemError(e),o.manager.itemEnd(e)},l=new Mo(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{o.parse(c,r,function(h){t(h),o.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let o,r={},a={},l=new TextDecoder;if(typeof e=="string")o=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===tp){try{r[Et.KHR_BINARY_GLTF]=new fu(e)}catch(u){s&&s(u);return}o=JSON.parse(r[Et.KHR_BINARY_GLTF].content)}else o=JSON.parse(l.decode(e));else o=e;if(o.asset===void 0||o.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new vu(o,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,r[u.name]=!0}if(o.extensionsUsed)for(let h=0;h<o.extensionsUsed.length;++h){let u=o.extensionsUsed[h],d=o.extensionsRequired||[];switch(u){case Et.KHR_MATERIALS_UNLIT:r[u]=new jh;break;case Et.KHR_DRACO_MESH_COMPRESSION:r[u]=new pu(o,this.dracoLoader);break;case Et.KHR_TEXTURE_TRANSFORM:r[u]=new mu;break;case Et.KHR_MESH_QUANTIZATION:r[u]=new gu;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(r),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,o){n.parse(e,t,s,o)})}};function V1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Zh=class{constructor(e){this.parser=e,this.name=Et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let o=t[n];o.extensions&&o.extensions[this.name]&&o.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,o.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let o=t.json,l=((o.extensions&&o.extensions[this.name]||{}).lights||[])[e],c,h=new ve(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],dn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Rs(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new hn(h),c.distance=u;break;case"spot":c=new wo(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Fi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,o=n.json.nodes[e],a=(o.extensions&&o.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},jh=class{constructor(){this.name=Et.KHR_MATERIALS_UNLIT}getMaterialType(){return gt}extendParams(e,t,n){let s=[];e.color=new ve(1,1,1),e.opacity=1;let o=t.pbrMetallicRoughness;if(o){if(Array.isArray(o.baseColorFactor)){let r=o.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],dn),e.opacity=r[3]}o.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",o.baseColorTexture,Nt))}return Promise.all(s)}},Kh=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=s.extensions[this.name].emissiveStrength;return o!==void 0&&(t.emissiveIntensity=o),Promise.resolve()}},Jh=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[],r=s.extensions[this.name];if(r.clearcoatFactor!==void 0&&(t.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&o.push(n.assignTexture(t,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&o.push(n.assignTexture(t,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(o.push(n.assignTexture(t,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){let a=r.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Te(a,a)}return Promise.all(o)}},Qh=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=s.extensions[this.name];return t.dispersion=o.dispersion!==void 0?o.dispersion:0,Promise.resolve()}},eu=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[],r=s.extensions[this.name];return r.iridescenceFactor!==void 0&&(t.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&o.push(n.assignTexture(t,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(t.iridescenceIOR=r.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),r.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&o.push(n.assignTexture(t,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(o)}},tu=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[];t.sheenColor=new ve(0,0,0),t.sheenRoughness=0,t.sheen=1;let r=s.extensions[this.name];if(r.sheenColorFactor!==void 0){let a=r.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],dn)}return r.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&o.push(n.assignTexture(t,"sheenColorMap",r.sheenColorTexture,Nt)),r.sheenRoughnessTexture!==void 0&&o.push(n.assignTexture(t,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(o)}},nu=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[],r=s.extensions[this.name];return r.transmissionFactor!==void 0&&(t.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&o.push(n.assignTexture(t,"transmissionMap",r.transmissionTexture)),Promise.all(o)}},iu=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[],r=s.extensions[this.name];t.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&o.push(n.assignTexture(t,"thicknessMap",r.thicknessTexture)),t.attenuationDistance=r.attenuationDistance||1/0;let a=r.attenuationColor||[1,1,1];return t.attenuationColor=new ve().setRGB(a[0],a[1],a[2],dn),Promise.all(o)}},su=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=s.extensions[this.name];return t.ior=o.ior!==void 0?o.ior:1.5,Promise.resolve()}},ou=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[],r=s.extensions[this.name];t.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&o.push(n.assignTexture(t,"specularIntensityMap",r.specularTexture));let a=r.specularColorFactor||[1,1,1];return t.specularColor=new ve().setRGB(a[0],a[1],a[2],dn),r.specularColorTexture!==void 0&&o.push(n.assignTexture(t,"specularColorMap",r.specularColorTexture,Nt)),Promise.all(o)}},ru=class{constructor(e){this.parser=e,this.name=Et.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[],r=s.extensions[this.name];return t.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&o.push(n.assignTexture(t,"bumpMap",r.bumpTexture)),Promise.all(o)}},au=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[],r=s.extensions[this.name];return r.anisotropyStrength!==void 0&&(t.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(t.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&o.push(n.assignTexture(t,"anisotropyMap",r.anisotropyTexture)),Promise.all(o)}},lu=class{constructor(e){this.parser=e,this.name=Et.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let o=s.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,o.source,r)}},cu=class{constructor(e){this.parser=e,this.name=Et.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,o=s.textures[e];if(!o.extensions||!o.extensions[t])return null;let r=o.extensions[t],a=s.images[r.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,r.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},hu=class{constructor(e){this.parser=e,this.name=Et.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,o=s.textures[e];if(!o.extensions||!o.extensions[t])return null;let r=o.extensions[t],a=s.images[r.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,r.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},uu=class{constructor(e){this.name=Et.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],o=this.parser.getDependency("buffer",s.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return o.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,l,c);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):r.ready.then(function(){let f=new ArrayBuffer(h*u);return r.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},du=class{constructor(e){this.name=Et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==ei.TRIANGLES&&c.mode!==ei.TRIANGLE_STRIP&&c.mode!==ei.TRIANGLE_FAN&&c.mode!==void 0)return null;let r=n.extensions[this.name].attributes,a=[],l={};for(let c in r)a.push(this.parser.getDependency("accessor",r[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let m of u){let _=new nt,y=new U,p=new vn,E=new U(1,1,1),x=new In(m.geometry,m.material,d);for(let g=0;g<d;g++)l.TRANSLATION&&y.fromBufferAttribute(l.TRANSLATION,g),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,g),l.SCALE&&E.fromBufferAttribute(l.SCALE,g),x.setMatrixAt(g,_.compose(y,p,E));for(let g in l)if(g==="_COLOR_0"){let w=l[g];x.instanceColor=new Ts(w.array,w.itemSize,w.normalized)}else g!=="TRANSLATION"&&g!=="ROTATION"&&g!=="SCALE"&&m.geometry.setAttribute(g,l[g]);vt.prototype.copy.call(x,m),this.parser.assignFinalMaterial(x),f.push(x)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},tp="glTF",Er=12,Kf={JSON:1313821514,BIN:5130562},fu=class{constructor(e){this.name=Et.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Er),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==tp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Er,o=new DataView(e,Er),r=0;for(;r<s;){let a=o.getUint32(r,!0);r+=4;let l=o.getUint32(r,!0);if(r+=4,l===Kf.JSON){let c=new Uint8Array(e,Er+r,a);this.content=n.decode(c)}else if(l===Kf.BIN){let c=Er+r;this.body=e.slice(c,c+a)}r+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},pu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,o=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,a={},l={},c={};for(let h in r){let u=_u[h]||h.toLowerCase();a[u]=r[h]}for(let h in e.attributes){let u=_u[h]||h.toLowerCase();if(r[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Po[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",o).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let m in f.attributes){let _=f.attributes[m],y=l[m];y!==void 0&&(_.normalized=y)}u(f)},a,c,dn,d)})})}},mu=class{constructor(){this.name=Et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},gu=class{constructor(){this.name=Et.KHR_MESH_QUANTIZATION}},rl=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s*3+s;for(let r=0;r!==s;r++)t[r]=n[o+r];return t}interpolate_(e,t,n,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,m=e*c,_=m-c,y=-2*f+3*d,p=f-d,E=1-y,x=p-d+u;for(let g=0;g!==a;g++){let w=r[_+g+a],S=r[_+g+l]*h,T=r[m+g+a],R=r[m+g]*h;o[g]=E*w+x*S+y*T+p*R}return o}},W1=new vn,yu=class extends rl{interpolate_(e,t,n,s){let o=super.interpolate_(e,t,n,s);return W1.fromArray(o).normalize().toArray(o),o}},ei={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Po={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Jf={9728:xn,9729:qt,9984:Th,9985:Zo,9986:eo,9987:ci},Qf={33071:li,33648:nr,10497:yi},Yh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},_u={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ls={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},X1={CUBICSPLINE:void 0,LINEAR:mo,STEP:po},qh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Y1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ve({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:gi})),i.DefaultMaterial}function Is(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Fi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function q1(i,e,t){let n=!1,s=!1,o=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(o=!0),n&&s&&o)break}if(!n&&!s&&!o)return Promise.resolve(i);let r=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;r.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(d)}if(o){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),o&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function $1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Z1(i){let e,t=i.extensions&&i.extensions[Et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+$h(t.attributes):e=i.indices+":"+$h(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+$h(i.targets[n]);return e}function $h(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function xu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function j1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var K1=new nt,vu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new V1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,o=!1,r=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,o=a.indexOf("Firefox")>-1,r=o?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||o&&r<98?this.textureLoader=new Ga(this.options.manager):this.textureLoader=new Wa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Mo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,o=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){let a={scene:r[0][s.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:s.asset,parser:n,userData:{}};return Is(o,a,s),Fi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,o=t.length;s<o;s++){let r=t[s].joints;for(let a=0,l=r.length;a<l;a++)e[r[a]].isBone=!0}for(let s=0,o=e.length;s<o;s++){let r=e[s];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),o=(r,a)=>{let l=this.associations.get(r);l!=null&&this.associations.set(a,l);for(let[c,h]of r.children.entries())o(h,a.children[c])};return o(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let o=e(t[s]);o&&n.push(o)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(o){return o.loadNode&&o.loadNode(t)});break;case"mesh":s=this._invokeOne(function(o){return o.loadMesh&&o.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(o){return o.loadBufferView&&o.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(o){return o.loadMaterial&&o.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(o){return o.loadTexture&&o.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(o){return o.loadAnimation&&o.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(o){return o!=this&&o.getDependency&&o.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(o,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Et.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(o,r){n.load(ss.resolveURL(t.uri,s.path),o,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,o=t.byteOffset||0;return n.slice(o,o+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let r=Yh[s.type],a=Po[s.componentType],l=s.normalized===!0,c=new a(s.count*r);return Promise.resolve(new ct(c,r,l))}let o=[];return s.bufferView!==void 0?o.push(this.getDependency("bufferView",s.bufferView)):o.push(null),s.sparse!==void 0&&(o.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),o.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(o).then(function(r){let a=r[0],l=Yh[s.type],c=Po[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,_,y;if(f&&f!==u){let p=Math.floor(d/f),E="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,x=t.cache.get(E);x||(_=new c(a,p*f,s.count*f/h),x=new xo(_,f/h),t.cache.add(E,x)),y=new ws(x,l,d%f/h,m)}else a===null?_=new c(s.count*l):_=new c(a,d,s.count*l),y=new ct(_,l,m);if(s.sparse!==void 0){let p=Yh.SCALAR,E=Po[s.sparse.indices.componentType],x=s.sparse.indices.byteOffset||0,g=s.sparse.values.byteOffset||0,w=new E(r[1],x,s.sparse.count*p),S=new c(r[2],g,s.sparse.count*l);a!==null&&(y=new ct(y.array.slice(),y.itemSize,y.normalized)),y.normalized=!1;for(let T=0,R=w.length;T<R;T++){let b=w[T];if(y.setX(b,S[T*l]),l>=2&&y.setY(b,S[T*l+1]),l>=3&&y.setZ(b,S[T*l+2]),l>=4&&y.setW(b,S[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}y.normalized=m}return y})}loadTexture(e){let t=this.json,n=this.options,o=t.textures[e].source,r=t.images[o],a=this.textureLoader;if(r.uri){let l=n.manager.getHandler(r.uri);l!==null&&(a=l)}return this.loadTextureImage(e,o,a)}loadTextureImage(e,t,n){let s=this,o=this.json,r=o.textures[e],a=o.images[t],l=(a.uri||a.bufferView)+":"+r.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=r.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(o.samplers||{})[r.sampler]||{};return h.magFilter=Jf[d.magFilter]||qt,h.minFilter=Jf[d.minFilter]||ci,h.wrapS=Qf[d.wrapS]||yi,h.wrapT=Qf[d.wrapT]||yi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==xn&&h.minFilter!==qt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,o=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let r=s.images[e],a=self.URL||self.webkitURL,l=r.uri||"",c=!1;if(r.bufferView!==void 0)l=n.getDependency("bufferView",r.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:r.mimeType});return l=a.createObjectURL(d),l});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(_){let y=new cn(_);y.needsUpdate=!0,d(y)}),t.load(ss.resolveURL(u,o.path),m,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Fi(u,r),u.userData.mimeType=r.mimeType||j1(r.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let o=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),o.extensions[Et.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Et.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=o.associations.get(r);r=o.extensions[Et.KHR_TEXTURE_TRANSFORM].extendTexture(r,a),o.associations.set(r,l)}}return s!==void 0&&(r.colorSpace=s),e[t]=r,r})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,o=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new En,Pn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ut,Pn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||o||r){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),o&&(a+="vertex-colors:"),r&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),o&&(l.vertexColors=!0),r&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ve}loadMaterial(e){let t=this,n=this.json,s=this.extensions,o=n.materials[e],r,a={},l=o.extensions||{},c=[];if(l[Et.KHR_MATERIALS_UNLIT]){let u=s[Et.KHR_MATERIALS_UNLIT];r=u.getMaterialType(),c.push(u.extendParams(a,o,t))}else{let u=o.pbrMetallicRoughness||{};if(a.color=new ve(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],dn),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Nt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),r=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}o.doubleSided===!0&&(a.side=xt);let h=o.alphaMode||qh.OPAQUE;if(h===qh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===qh.MASK&&(a.alphaTest=o.alphaCutoff!==void 0?o.alphaCutoff:.5)),o.normalTexture!==void 0&&r!==gt&&(c.push(t.assignTexture(a,"normalMap",o.normalTexture)),a.normalScale=new Te(1,1),o.normalTexture.scale!==void 0)){let u=o.normalTexture.scale;a.normalScale.set(u,u)}if(o.occlusionTexture!==void 0&&r!==gt&&(c.push(t.assignTexture(a,"aoMap",o.occlusionTexture)),o.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=o.occlusionTexture.strength)),o.emissiveFactor!==void 0&&r!==gt){let u=o.emissiveFactor;a.emissive=new ve().setRGB(u[0],u[1],u[2],dn)}return o.emissiveTexture!==void 0&&r!==gt&&c.push(t.assignTexture(a,"emissiveMap",o.emissiveTexture,Nt)),Promise.all(c).then(function(){let u=new r(a);return o.name&&(u.name=o.name),Fi(u,o),t.associations.set(u,{materials:e}),o.extensions&&Is(s,u,o),u})}createUniqueName(e){let t=zt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function o(a){return n[Et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return ep(l,a,t)})}let r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=Z1(c),u=s[h];if(u)r.push(u.promise);else{let d;c.extensions&&c.extensions[Et.KHR_DRACO_MESH_COMPRESSION]?d=o(c):d=ep(new it,c,t),s[h]={primitive:c,promise:d},r.push(d)}}return Promise.all(r)}loadMesh(e){let t=this,n=this.json,s=this.extensions,o=n.meshes[e],r=o.primitives,a=[];for(let l=0,c=r.length;l<c;l++){let h=r[l].material===void 0?Y1(this.cache):this.getDependency("material",r[l].material);a.push(h)}return a.push(t.loadGeometries(r)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,m=h.length;f<m;f++){let _=h[f],y=r[f],p,E=c[f];if(y.mode===ei.TRIANGLES||y.mode===ei.TRIANGLE_STRIP||y.mode===ei.TRIANGLE_FAN||y.mode===void 0)p=o.isSkinnedMesh===!0?new wa(_,E):new C(_,E),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),y.mode===ei.TRIANGLE_STRIP?p.geometry=Xh(p.geometry,Za):y.mode===ei.TRIANGLE_FAN&&(p.geometry=Xh(p.geometry,yr));else if(y.mode===ei.LINES)p=new Xt(_,E);else if(y.mode===ei.LINE_STRIP)p=new kn(_,E);else if(y.mode===ei.LINE_LOOP)p=new Aa(_,E);else if(y.mode===ei.POINTS)p=new sn(_,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+y.mode);Object.keys(p.geometry.morphAttributes).length>0&&$1(p,o),p.name=t.createUniqueName(o.name||"mesh_"+e),Fi(p,o),y.extensions&&Is(s,p,y),t.assignFinalMaterial(p),u.push(p)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return o.extensions&&Is(s,u[0],o),u[0];let d=new Re;o.extensions&&Is(s,d,o),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new en(Ps.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ji(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Fi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,o=t.joints.length;s<o;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let o=s.pop(),r=s,a=[],l=[];for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u){a.push(u);let d=new nt;o!==null&&d.fromArray(o.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ta(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],o=s.name?s.name:"animation_"+e,r=[],a=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],m=s.samplers[f.sampler],_=f.target,y=_.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,E=s.parameters!==void 0?s.parameters[m.output]:m.output;_.node!==void 0&&(r.push(this.getDependency("node",y)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",E)),c.push(m),h.push(_))}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],m=u[2],_=u[3],y=u[4],p=[];for(let E=0,x=d.length;E<x;E++){let g=d[E],w=f[E],S=m[E],T=_[E],R=y[E];if(g===void 0)continue;g.updateMatrix&&g.updateMatrix();let b=n._createAnimationTracks(g,w,S,T,R);if(b)for(let M=0;M<b.length;M++)p.push(b[M])}return new Fa(o,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(o){let r=n._getNodeRef(n.meshCache,s.mesh,o);return s.weights!==void 0&&r.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),r})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],o=n._loadNodeShallow(e),r=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)r.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([o,Promise.all(r),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,K1)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let o=t.nodes[e],r=o.name?s.createUniqueName(o.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),o.camera!==void 0&&a.push(s.getDependency("camera",o.camera).then(function(c){return s._getNodeRef(s.cameraCache,o.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(o.isBone===!0?h=new ar:c.length>1?h=new Re:c.length===1?h=c[0]:h=new vt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(o.name&&(h.userData.name=o.name,h.name=r),Fi(h,o),o.extensions&&Is(n,h,o),o.matrix!==void 0){let u=new nt;u.fromArray(o.matrix),h.applyMatrix4(u)}else o.translation!==void 0&&h.position.fromArray(o.translation),o.rotation!==void 0&&h.quaternion.fromArray(o.rotation),o.scale!==void 0&&h.scale.fromArray(o.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,o=new Re;n.name&&(o.name=s.createUniqueName(n.name)),Fi(o,n),n.extensions&&Is(t,o,n);let r=n.nodes||[],a=[];for(let l=0,c=r.length;l<c;l++)a.push(s.getDependency("node",r[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)o.add(l[h]);let c=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof Pn||d instanceof cn)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(o),o})}_createAnimationTracks(e,t,n,s,o){let r=[],a=e.name?e.name:e.uuid,l=[];ls[o.path]===ls.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(ls[o.path]){case ls.weights:c=Bi;break;case ls.rotation:c=Ui;break;case ls.position:case ls.scale:c=ki;break;default:switch(n.itemSize){case 1:c=Bi;break;case 2:case 3:default:c=ki;break}break}let h=s.interpolation!==void 0?X1[s.interpolation]:mo,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let m=new c(l[d]+"."+ls[o.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),r.push(m)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=xu(t.constructor),s=new Float32Array(t.length);for(let o=0,r=t.length;o<r;o++)s[o]=t[o]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ui?yu:rl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function J1(i,e,t){let n=e.attributes,s=new Sn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new U(l[0],l[1],l[2]),new U(c[0],c[1],c[2])),a.normalized){let h=xu(Po[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let o=e.targets;if(o!==void 0){let a=new U,l=new U;for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let _=xu(Po[d.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let r=new Un;s.getCenter(r.center),r.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=r}function ep(i,e,t){let n=e.attributes,s=[];function o(r,a){return t.getDependency("accessor",r).then(function(l){i.setAttribute(a,l)})}for(let r in n){let a=_u[r]||r.toLowerCase();a in i.attributes||s.push(o(n[r],a))}if(e.indices!==void 0&&!i.index){let r=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(r)}return _t.workingColorSpace!==dn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${_t.workingColorSpace}" not supported.`),Fi(i,e),J1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?q1(i,e.targets,t):i})}var Q1={tree:"hero_tree.glb",props:"hero_props.glb",cottage:"hero_cottage.glb",train:"hero_train.glb",market:"hero_market.glb",pond:"hero_pond.glb",carouselWindmill:"hero_carousel_windmill.glb"},ev={treeClockwork:"sp_tree_clockwork.glb",train:"sp_train.glb",bridgeGears:"sp_bridge_gears.glb",cottageKit:"sp_cottage_kit.glb",carouselWindmill:"sp_carousel_windmill.glb",aerialFleet:"sp_aerial_fleet.glb"},tv={treeCelestial:"zod_tree_celestial.glb",train:"zod_train.glb",cottageKit:"zod_cottage_kit.glb",carouselWindmill:"zod_carousel_windmill.glb"},nv=[/^Cottage_(Root|RoofPivot|RoofLocal|Interior|Flame)$/,/^Train_(Engine|Tender|Rod_L|Rod_R|Coach_(Red|Green)|Wheel_\d+)$/,/^Carousel_(Root|Deck|Horse_\d+)$/,/^Windmill_(Root|Rotor)$/,/^Market_(Stall_(Cocoa|Bakery|Gifts|Florist)|Villager_\d+)$/,/^Pond_Base$/,/^Skater_\d+$/,/^Prop_(Lamp|Bench|Gift_\d+)$/,/^Tree_(Root|SpinGroup|Star|FairyBulb_\d+)$/,/^SP_TreePlaza_(Left|Right)$/,/^SP_TreeCollar_Root$/,/^SP_Collar_(Gear|SatGear)_\d+$/,/^SP_Orrery_(Root|Ring_\d+|SideGear_0)$/,/^SP_Train_(Engine|Tender|Rod_L|Rod_R|Coach_\d+|Wheel_\d+)$/,/^SP_PondBridge_Root$/,/^SP_GroundGear_[MS]$/,/^SP_Market_(GearPole|PoleGear)$/,/^SP_Cottage_(Wall|Roof)_[ABC]$/,/^SP_Cottage_(HandM|Gear_\d+)$/,/^SP_Carousel_(GearKit|RingGear)$/,/^SP_Windmill_(Root|Rotor)$/,/^SP_Airship_(Root|Prop(Rear|L|R))$/,/^SP_Balloon_(Red|Teal|Purple)$/,/^SP_MechBird_Root$/,/^SP_Bird_(Wing[LR]|BackGear)$/,/^ZOD_TreePlaza_(Left|Right)$/,/^ZOD_TreeSpiral_Root$/,/^ZOD_TreeGarlands_Root$/,/^ZOD_Garlands_(Outer|Waist)$/,/^ZOD_OrbitRing_(0|1|Top0|Top1|CotB)$/,/^ZOD_StarTopper_Root$/,/^ZOD_Top_Star$/,/^ZOD_Train_(Engine|Tender|Rod_L|Rod_R|Coach_\d+|Wheel_\d+)$/,/^ZOD_Cottage_(Wall|Roof)_[ABC]$/,/^ZOD_Carousel_(Kit|RingGear|Canopy|Crown)$/,/^ZOD_Windmill_(Root|Rotor)$/,/^ZOD_Market_StarPole$/,/^ZOD_Pegasus_Root$/,/^ZOD_Peg_Wing[LR]$/];function Eu(i){if(!i)return!1;for(let e of nv)if(e.test(i))return!0;return!1}function np(i,e,t=!1){let n=i.index?i.toNonIndexed():i.clone();if(n.applyMatrix4(e),!n.attributes.position)return n.dispose(),null;n.attributes.normal||n.computeVertexNormals();let s=n.attributes.position.count;for(let o of Object.keys(n.attributes))o!=="position"&&o!=="normal"&&o!=="uv"&&!(t&&o==="uv1")&&n.deleteAttribute(o);return n.attributes.uv||n.setAttribute("uv",new ct(new Float32Array(s*2),2)),t&&!n.attributes.uv1&&n.setAttribute("uv1",n.attributes.uv.clone()),n}function cs(i,e=new Set){i.updateMatrixWorld(!0);let t=i.matrixWorld.clone().invert(),n=new Map,s=a=>{if(!a||a===i)return!1;if(e.has(a))return!0;let l=typeof a.name=="string"&&a.name.startsWith("pine-");return!!(a.userData?.noBatch||a.userData?.landmarkId||a.userData?.clipEntity&&!l||a.isInstancedMesh||a.isLine||a.isLineSegments||a.isPoints||a.isSprite||a.isLight)},o=a=>{for(let l of[...a.children])if(!s(l))if(l.isMesh&&!Array.isArray(l.material)&&l.material&&l.geometry){if(l.children&&l.children.length>0){o(l);continue}let c=new nt().multiplyMatrices(t,l.matrixWorld),h=`${l.material.uuid}|${l.castShadow?1:0}|${l.receiveShadow?1:0}`,u=n.get(h);u||(u={mat:l.material,castShadow:l.castShadow,receiveShadow:l.receiveShadow,items:[]},n.set(h,u)),u.items.push({mesh:l,relMat:c})}else o(l)};o(i);for(let a of n.values()){if(a.items.length<2)continue;let l=a.items.some(d=>!!d.mesh.geometry?.attributes?.uv1),c=[];for(let d of a.items){let f=np(d.mesh.geometry,d.relMat,l);f&&c.push(f)}if(c.length<2){c.forEach(d=>d.dispose());continue}let h=as(c,!1);if(c.forEach(d=>d.dispose()),!h)continue;let u=new C(h,a.mat);u.name=`${i.name||"Static"}_Batch`,u.castShadow=a.castShadow,u.receiveShadow=a.receiveShadow,u.userData.clipIgnore=!0,i.add(u);for(let d of a.items)d.mesh.parent&&d.mesh.parent.remove(d.mesh)}let r=a=>{for(let l of[...a.children])s(l)||l.isMesh||(r(l),l.children.length===0&&a.remove(l))};r(i)}function Mu(i){i.updateMatrixWorld(!0);let e=[],t=(n,s)=>{(s||Eu(n.name))&&e.push(n);for(let o of n.children)t(o,!1)};t(i,!0);for(let n=e.length-1;n>=0;n--){let s=e[n],o=s.matrixWorld.clone().invert(),r=new Map,a=c=>{for(let h of[...c.children])if(!Eu(h.name))if(h.isMesh&&!Array.isArray(h.material)&&h.material&&h.geometry){let u=new nt().multiplyMatrices(o,h.matrixWorld),d=`${h.material.uuid}|${h.castShadow?1:0}|${h.receiveShadow?1:0}`,f=r.get(d);f||(f={mat:h.material,castShadow:h.castShadow,receiveShadow:h.receiveShadow,items:[]},r.set(d,f)),f.items.push({mesh:h,relMat:u})}else a(h)};a(s);for(let c of r.values()){if(c.items.length<2)continue;let h=c.items.some(m=>!!m.mesh.geometry?.attributes?.uv1),u=[];for(let m of c.items){let _=np(m.mesh.geometry,m.relMat,h);_&&u.push(_)}if(u.length<2){u.forEach(m=>m.dispose());continue}let d=as(u,!1);if(u.forEach(m=>m.dispose()),!d)continue;let f=new C(d,c.mat);f.name=`${s.name||"GLB"}_Merged_${c.mat.name||"Mat"}`,f.castShadow=c.castShadow,f.receiveShadow=c.receiveShadow,s.add(f);for(let m of c.items)m.mesh.parent&&m.mesh.parent.remove(m.mesh),m.mesh.geometry&&m.mesh.geometry.dispose()}let l=c=>{for(let h of[...c.children])Eu(h.name)||h.isMesh||(l(h),h.children.length===0&&c.remove(h))};l(s)}}function bu(i,e=8,t={}){let n=t.defaultCastShadow!==!1,s=!!t.isMobile;i.traverse(o=>{if(!o.isMesh)return;o.castShadow=n,o.receiveShadow=!0;let r=o.material;if(!r)return;let a=r.name||"";for(let l of["map","normalMap","bumpMap","roughnessMap","metalnessMap","emissiveMap","aoMap"]){let c=r[l];c&&c.isTexture&&(c.anisotropy=e,c.needsUpdate=!0)}if(r.aoMap&&(r.aoMapIntensity=a.includes("Mat_SP_")||a.includes("Mat_ZOD_")?1.2:1.12),a.includes("SailCloth"))r.transparent=!0,r.opacity=.56,r.side=xt,r.depthWrite=!1,o.castShadow=!1;else if(a.includes("LanternGlass")){o.material=new Ve({name:r.name,color:16774364,transparent:!0,opacity:.3,roughness:.14,metalness:.08,depthWrite:!1}),o.castShadow=!1;return}else if(a.includes("GlassDome")){o.material=new Ve({name:r.name,color:16054783,transparent:!0,opacity:.32,roughness:.12,metalness:.05,depthWrite:!1}),o.castShadow=!1;return}else if(a.includes("IcePond")){let l=new Ve({name:r.name,color:11196656,emissive:new ve(2052718),emissiveIntensity:.14,map:r.map||null,bumpMap:r.bumpMap||null,bumpScale:.005,roughness:.2,metalness:.06,envMapIntensity:.55});o.material=l,o.castShadow=!1;return}if(a.includes("SnowIvory")&&(r.roughness=.94,r.metalness=0),r.normalMap){let l=r.normalMap.name||r.normalMap.source?.data?.name||"";/Bump/i.test(l)||!a.includes("Mat_SP_")&&r.normalMap?(r.bumpMap=r.normalMap,r.normalMap=null,r.bumpScale=.012,r.needsUpdate=!0):a.includes("Mat_SP_")&&r.normalScale&&r.normalScale.set(.28,.28)}if(a.includes("Mat_SP_BrassBright")?(r.metalness=.78,r.roughness=r.roughnessMap?.26:.22,r.envMapIntensity=2.25):a.includes("Mat_SP_Brass")||a.includes("GoldBrass")||a.includes("Brass")?(r.metalness=.74,r.roughness=r.roughnessMap?.32:.28,a.includes("Mat_SP_")&&(r.envMapIntensity=2.05)):a.includes("Mat_SP_Copper")||a.includes("CopperWarm")?(r.metalness=.76,r.roughness=r.roughnessMap?.3:.26,a.includes("Mat_SP_")&&(r.envMapIntensity=2.05)):a.includes("Mat_SP_Bronze")||a.includes("Mat_SP_Iron")?(r.metalness=.62,r.roughness=r.roughnessMap?.42:.36,r.envMapIntensity=1.85):a.includes("Mat_ZOD_Gold")?(r.metalness=.82,r.roughness=r.roughnessMap?.27:.24,r.envMapIntensity=2.65):a.includes("Mat_ZOD_Brass")||a.includes("Mat_ZOD_Copper")||a.includes("Mat_ZOD_CopperBronze")?(r.metalness=.84,r.roughness=r.roughnessMap?.27:.22,r.envMapIntensity=2.55):a.includes("Mat_ZOD_Midnight")||a.includes("Mat_ZOD_TealEnamel")?(r.metalness=.34,r.roughness=r.roughnessMap?.3:.25,r.envMapIntensity=1.95):(a.includes("Mat_ZOD_Bronze")||a.includes("Mat_ZOD_Iron"))&&(r.metalness=.68,r.roughness=r.roughnessMap?.36:.3,r.envMapIntensity=2),!s&&(a.includes("Mat_ZOD_Midnight")||a.includes("Mat_ZOD_TealEnamel")||a.includes("Mat_ZOD_DialRing")||a.includes("Mat_ZOD_Canopy")||a.includes("Mat_ZOD_Valance")||a.includes("Mat_ZOD_TrainPanel")||a.includes("Mat_ZOD_CarouselPlinth"))){let l=new Rn({name:r.name,color:r.color?r.color.clone():new ve(16777215),map:r.map||null,aoMap:r.aoMap||null,aoMapIntensity:r.aoMapIntensity||1.25,emissive:r.emissive?r.emissive.clone():new ve(0),emissiveMap:r.emissiveMap||null,emissiveIntensity:r.emissiveIntensity||0,roughness:a.includes("DialRing")?.34:.28,metalness:a.includes("DialRing")?.24:.34,clearcoat:a.includes("DialRing")?.58:.72,clearcoatRoughness:.14,envMapIntensity:a.includes("DialRing")?1.35:1.95});o.material=l}r.bumpMap&&typeof r.bumpScale=="number"&&r.bumpScale>.03&&(r.bumpScale=.03),a.includes("WindowGlow")?(r.emissiveIntensity=.68,o.castShadow=!1):a.includes("Bulb")?(r.emissiveIntensity=.72,o.castShadow=!1):a.includes("FilamentGlow")||a.includes("MoonGlow")||a.includes("SunGlow")||a.includes("BurnerGlow")||a.includes("StarGlow")||a.includes("CyanGlow")?(r.emissiveIntensity=1.55,o.castShadow=!1):a.includes("RibbonGlow")?(r.metalness=.06,r.roughness=.52,r.envMapIntensity=.52,r.emissiveIntensity=.16,o.castShadow=!1):a.includes("Mat_ZOD_DialRing")?(r.roughness=.34,r.metalness=.24,r.envMapIntensity=1.35):a.includes("Flame")&&(r.emissiveIntensity=1.8,o.castShadow=!1)})}async function ip(i="./assets/models/",e=8){if(typeof window>"u"||window.location.protocol==="file:")return null;let t=new Io,n=Object.entries(Q1);try{let s=await Promise.all(n.map(async([o,r])=>{let a=await t.loadAsync(`${i}${r}?v=25`);return bu(a.scene,e,{defaultCastShadow:!0}),Mu(a.scene),[o,a.scene]}));return Object.fromEntries(s)}catch(s){return console.warn("[GLB\u52A0\u8F7D] \u56DE\u9000\u81F3\u7A0B\u5E8F\u5316\u8D44\u4EA7:",s?.message||s),null}}async function sp(i="./assets/models/",e=8){if(typeof window>"u"||window.location.protocol==="file:")return null;let t=new Io,n=Object.entries(ev);try{let s=await Promise.all(n.map(async([o,r])=>{let a=await t.loadAsync(`${i}${r}?v=25`),l=o==="train"||o==="carouselWindmill";return bu(a.scene,e,{defaultCastShadow:l}),Mu(a.scene),[o,a.scene]}));return Object.fromEntries(s)}catch(s){return console.warn("[\u84B8\u6C7D\u670B\u514BGLB\u52A0\u8F7D] \u52A0\u8F7D\u5931\u8D25\uFF0C\u8DF3\u8FC7\u673A\u68B0\u98CE\u683C\u5C42:",s?.message||s),null}}async function op(i="./assets/models/",e=8,t={}){if(typeof window>"u"||window.location.protocol==="file:")return null;let n=!!t.isMobile,s=new Io,o=Object.entries(tv);try{let r=await Promise.all(o.map(async([a,l])=>{let c=await s.loadAsync(`${i}${l}?v=48`),h=n?a==="train"||a==="carouselWindmill":!0;return bu(c.scene,e,{defaultCastShadow:h,isMobile:n}),Mu(c.scene),[a,c.scene]}));return Object.fromEntries(r)}catch(r){return console.warn("[\u661F\u5EA7GLB\u52A0\u8F7D] \u52A0\u8F7D\u5931\u8D25\uFF0C\u8DF3\u8FC7\u661F\u7A7A\u661F\u5EA7\u98CE\u683C\u5C42:",r?.message||r),null}}function st(i,e,t=!1){let n=i?.getObjectByName(e);if(!n)return null;let s=n.clone(!0);if(s.position.set(0,0,0),s.rotation.set(0,0,0),s.scale.set(1,1,1),t){let o=new Map;s.traverse(r=>{if(!r.isMesh||!r.material)return;let a=r.material.name||"";(a.includes("WindowGlow")||a.includes("Bulb")||a.includes("Flame")||a.includes("FilamentGlow")||a.includes("MoonGlow")||a.includes("SunGlow")||a.includes("BurnerGlow")||a.includes("StarGlow")||a.includes("CyanGlow")||a.includes("RibbonGlow"))&&(o.has(r.material.uuid)||o.set(r.material.uuid,r.material.clone()),r.material=o.get(r.material.uuid))})}return s}function al(i,e,t=.32,n=2.4,s=.25,o=2.4){let r=new Set;i.traverse(a=>{if(!a.isMesh||!a.material)return;let l=a.material;if(r.has(l.uuid))return;r.add(l.uuid);let c=l.name||"";c.includes("WindowGlow")?e.push({mat:l,day:t,night:n}):c.includes("Bulb")&&e.push({mat:l,day:s,night:o})})}function rp(i,e,t){let n=st(i,"Prop_Lamp",!1)||new Re;return al(n,e,.45,2.75,.4,2.9),n}function ap(i,e,t,n,s,o,r,a){let l=new Re;l.position.set(-3.05,.02,2.05),a(l,"pond-base","terrain",["skater-0","skater-1","skater-2","pond-fence","pond-bench","pond-lamp-0","pond-lamp-1"],.06);let c=st(t.pond,"Pond_Base");c&&l.add(c);let h=[];for(let _=0;_<=56;_++){let y=Ao(_/56*Math.PI*2,1.18,.72);h.push(new U(y.x,.156,y.z))}let u=new kn(new it().setFromPoints(h),new Ut({color:16777215,transparent:!0,opacity:.55}));l.add(u);let d=st(t.props,"Prop_Bench");d&&(d.position.set(-.35,.14,1.48),d.rotation.y=Math.PI,l.add(d));let f=rp(t.props,s,o);f.position.set(1.92,.12,-.58);let m=rp(t.props,s,o);m.position.set(-1.95,.12,-.45),l.add(f,m),r(l,"pond"),i.add(l)}function lp(i,e,t,n,s,o,r,a,l,c,h){let u=[{parent:i,x:-1.85,z:-4.08,rot:.16,scale:.78,interactive:!1},{parent:i,x:-6.35,z:-2.35,rot:.9,scale:.72,interactive:!1},{parent:e,x:1.85,z:-4.08,rot:-.16,scale:.78,interactive:!1},{parent:e,x:4.48,z:-3.85,rot:-.32,scale:.82,interactive:!0}],d=null,f=null,m=null,_=[];return u.forEach((y,p)=>{let E=new Re;E.position.set(y.x,.02,y.z),E.rotation.y=y.rot,E.scale.setScalar(y.scale),c(E,y.interactive?"cottage-03":`cottage-${p}`,"cottage",["terrain"],.06),Qn(E,t,2.35,1.98,.01,h);let x=st(n.cottage,"Cottage_Root",y.interactive),g=null;if(x){E.add(x),al(x,o,.68,2.55,.65,2.6);let S=x.getObjectByName("Cottage_RoofPivot");g=x.getObjectByName("Cottage_RoofLocal")||S||x;let T=g,R=new vt;if(R.position.set(.52,1.24,-.22),T.add(R),a.push(R),y.interactive){d=S,m=x.getObjectByName("Cottage_Flame"),f=new hn(16751421,.8,4,1.5),f.position.set(-.1,.76,0),E.add(f);let b=new hn(16758100,.15,4.6,1.8);b.position.set(0,.9,1.18),E.add(b),r.push({light:b,day:0,night:1.8}),l(E,"cottage")}else{let b=x.getObjectByName("Cottage_Interior");b&&(b.visible=!1)}}let w=new Xt(new Jt(new Qe(1.72,1.06,1.36),24),new Ut({color:10373691,transparent:!0,opacity:y.interactive?.72:.56}));w.position.y=.73,w.visible=!1,E.add(w),s.push(w),_.push({root:E,roofLocal:g,interactive:y.interactive,idx:p}),y.parent.add(E)}),{cottageNodes:_,update(y,p,E){if(d&&(d.rotation.x=-y*1.04),f){let x=.85+Math.sin(p*14)*.14+Math.cos(p*21)*.08;m&&m.scale.set(1,x,1),f.intensity=(.9+E*2.1+y*2.6)*x}}}}function cp(i,e,t,n,s,o,r,a,l){let c=new Re;c.position.set(3.42,.02,2.24);let h=new C(new Mt(3.48,2.7),e.marketCourtyard);h.rotation.x=-Math.PI*.5,h.position.set(0,.006,.04),h.receiveShadow=!0,l(h),c.add(h);let u=[{x:-.82,z:-.78,rot:.16,node:"Market_Stall_Cocoa"},{x:.84,z:-.78,rot:-.16,node:"Market_Stall_Bakery"},{x:-1.04,z:.34,rot:.52,node:"Market_Stall_Gifts"},{x:1.06,z:.34,rot:-.52,node:"Market_Stall_Florist"}],d=[];u.forEach((w,S)=>{let T=new Re;T.position.set(w.x,0,w.z),T.rotation.y=w.rot,T.scale.setScalar(.65),a(T,`market-stall-${S}`,"market",["terrain"],.05),Qn(T,e,1.56,1,.015,l);let R=st(t.market,w.node,!0);R&&(T.add(R),R.traverse(M=>{if(!M.isMesh||!M.material)return;(M.material.name||"").includes("Bulb")&&(d.push(M.material),s.push({mat:M.material,day:.72,night:2.5}))}));let b=new Xt(new Jt(new Qe(1.18,.44,.58),24),new Ut({color:10373691,transparent:!0,opacity:.62}));b.position.y=.22,b.visible=!1,T.add(b),n.push(b),c.add(T)});let f=[[-1.56,.56],[-1.3,-1.08],[1.32,-1.08],[1.56,.56]],m=[],_=f.map(([w,S])=>{let T=new C(new Oe(.024,.028,1.05,6),e.barkDark);return T.position.set(w,.525,S),T.castShadow=!0,l(T),c.add(T),m.push(T),new U(w,1.02,S)}),y=[10373691,14262347,4024915,16117739],p=e.lanternBulb.clone();d.push(p),s.push({mat:p,day:.75,night:2.6});for(let w=0;w<_.length-1;w++){let S=_[w],T=_[w+1],R=new U((S.x+T.x)*.5,.84,(S.z+T.z)*.5),b=new Ln([S,R,T]),M=new kn(new it().setFromPoints(b.getPoints(16)),new Ut({color:7096368}));l(M),c.add(M);for(let D=1;D<=5;D++){let O=b.getPoint(D/6),F=new C(new wt(.052,.11,3),new Ve({color:y[(D+w)%y.length],roughness:.88}));if(F.position.set(O.x,O.y-.05,O.z),F.rotation.z=Math.PI,l(F),c.add(F),D%2===1){let H=new C(new et(.026,6,5),p);H.position.set(O.x,O.y-.015,O.z),l(H),c.add(H)}}}let E=[];[{x:-.56,z:-.24,rot:Math.PI+.2},{x:.54,z:-.26,rot:Math.PI-.25},{x:-.58,z:.64,rot:-1.1},{x:.62,z:.6,rot:1.1},{x:.02,z:.26,rot:2.9}].forEach((w,S)=>{let T=st(t.market,`Market_Villager_${S%3}`);T&&(T.position.set(w.x,.01,w.z),T.rotation.y=w.rot,c.add(T),E.push(T))});let g=new hn(16760420,.5,5.4,1.6);return g.position.set(0,1.35,0),c.add(g),o.push({light:g,day:.5,night:2.8}),r(c,"market"),i.add(c),{marketRoot:c,poleCoords:f,woodPoles:m,update(w,S,T){E.forEach((R,b)=>{let M=T?.16:.035,D=T?9.5:2.1;R.rotation.z=Math.sin(w*D+b*1.4)*M,R.position.y=.01+(T?Math.abs(Math.sin(w*8+b))*.09:0)}),T?d.forEach((R,b)=>{R.emissiveIntensity=1.6+Math.sin(w*16+b*.8)*1.1}):d.forEach(R=>{R.emissiveIntensity=Fe(.72,2.5,S)})}}}function hp(i,e,t,n,s,o,r){let a=new Re;a.position.set(-4.15,.02,-4.08),a.scale.setScalar(.65),o(a,"carousel","carousel",["terrain"],.08),Qn(a,e,3,3,.008,r);let l=st(t.carouselWindmill,"Carousel_Root",!0),c=null,h=[],u=[];if(l){a.add(l),c=l.getObjectByName("Carousel_Deck");for(let f=0;f<6;f++){let m=l.getObjectByName(`Carousel_Horse_${f}`);m&&h.push({group:m,baseY:m.position.y,phase:f*1.05})}let d=new Set;l.traverse(f=>{f.isMesh&&f.material&&(f.material.name||"").includes("Bulb")&&!d.has(f.material.uuid)&&(d.add(f.material.uuid),u.push(f.material))})}return s(a,"carousel"),i.add(a),{root:a,deck:c,update(d,f,m,_){c&&(c.rotation.y=-d),h.forEach(y=>{y.group.position.y=y.baseY+Math.sin(d*2.5+y.phase)*.16}),u.forEach((y,p)=>{let E=_?(Math.sin(f*18+p*.9)*.5+.5)*2.2:0;y.emissiveIntensity=Fe(.35,2.2,m)+E})}}}function up(i,e,t,n,s,o,r,a,l,c,h,u,d){let f=new Re;f.scale.setScalar(1.22),h(f,"train-engine","train",["terrain","plaza","pond-base"],.04);let m=st(s.train,"Train_Engine",!0),_=[],y=[];if(m){f.add(m),al(m,a,.4,2.3,.35,2.6);for(let H=0;H<6;H++){let V=m.getObjectByName(`Train_Wheel_${H}`);V&&_.push(V)}let O=m.getObjectByName("Train_Rod_L"),F=m.getObjectByName("Train_Rod_R");O&&y.push(O),F&&y.push(F)}let p=new vt;p.position.set(0,.96,.43),f.add(p);let E=new wo(16767628,.8,10.5,Math.PI*.24,.58,1.35);E.position.set(0,.56,.62);let x=new vt;x.position.set(0,.02,4.2),f.add(E,x),E.target=x,l.push({light:E,day:.9,night:22});let g=new hn(16765562,.15,2.4,1.8);g.position.set(0,.56,.78),f.add(g),l.push({light:g,day:.15,night:2.2}),c(f,"train");let w=new Re;w.scale.setScalar(1.22),h(w,"train-tender","train",["terrain","plaza","pond-base"],.04);let S=st(s.train,"Train_Tender");S&&w.add(S),c(w,"train");let T=["Train_Coach_Red","Train_Coach_Green"].map((O,F)=>{let H=new Re;H.scale.setScalar(1.22),h(H,`train-car-${F}`,"train",["terrain","plaza","pond-base"],.04);let V=st(s.train,O,!0);return V&&(H.add(V),al(V,a,.4,2.3,.3,2.4)),c(H,"train"),H}),R=[{obj:f,offset:0},{obj:w,offset:.96},{obj:T[0],offset:2.02},{obj:T[1],offset:3.3}];R.forEach(O=>t.add(O.obj));let b=new U,M=r.getLength(),D=1;return{chimneyAnchor:p,currentPos:b,setMorphScale(O){D=O},update(O,F,H,V,N,Q,W=0){let Z=D>.015,ae=!V&&Math.abs(b.x)<.98,ce=N>35&&!ae&&V;E.intensity=ce?Fe(.9,22,W):0,g.intensity=ce?Fe(.15,2.2,W):0,m&&(m.visible=Z,m.scale.setScalar(Math.max(.01,D))),R.forEach((pe,X)=>{let oe=((O-pe.offset/M)%1+1)%1,v=r.getPointAt(oe),A=r.getTangentAt(oe),B=V?Q>.05?v.x<0?e:t:i:v.x<0?e:t;pe.obj.parent!==B&&B.add(pe.obj);let G=!V&&Math.abs(v.x)<.98;X===0?(pe.obj.visible=!0,pe.obj.scale.setScalar(1.22)):(pe.obj.visible=N>35&&!G&&Z,pe.obj.scale.setScalar(1.22*Math.max(.01,D)));let q=B===i?v.y+.02+Q*d[4].offsetY:v.y+.02;pe.obj.position.set(v.x,q,v.z),pe.obj.rotation.set(0,Math.atan2(A.x,A.z),0),X===0&&b.set(v.x,q,v.z)});let ne=F*5.2*H;_.forEach(pe=>pe.rotation.x=ne),y.forEach(pe=>{pe.position.y=.14+Math.sin(ne)*.04,pe.position.z=.02+Math.cos(ne)*.045})}}}function dp(i,e,t,n){let o=[{offset:0,rx:1.18,rz:.74},{offset:Math.PI*2/3,rx:1.12,rz:.7},{offset:Math.PI*4/3,rx:1.06,rz:.66}].map((r,a)=>{let l=st(e.pond,`Skater_${a}`)||new Re;return n(l,`skater-${a}`,"skater",["pond-base","terrain"],.03),t(l,"pond"),i.add(l),{root:l,...r}});return{update(r,a,l,c){for(let h of o){let u=Ao(r+h.offset,h.rx,h.rz);h.root.position.set(-3.05+u.x,.145,2.05+u.z),a?h.root.rotation.y+=c*9.5:h.root.rotation.y=u.heading,h.root.rotation.z=u.roll+Math.sin(l*4.5+h.offset)*.04}}}}function fp(i,e=14340290){let t=i.paperSnow.clone();return t.color=new ve(e),t.roughness=.94,t.polygonOffset=!0,t.polygonOffsetFactor=-2,t.polygonOffsetUnits=-2,t}function ll(i,e,t,n,s,o,r){let a=new Ln(e.map(([l,c])=>new U(l,.014,c)));for(let l=0;l<n;l++){let c=n===1?.5:l/(n-1),h=a.getPointAt(c),u=a.getTangentAt(c).normalize(),d=new U(-u.z,0,u.x),f=l%2===0?3:2,m=t*.92/(f===3?3:2.15);for(let _=0;_<f;_++){let y=(_-(f-1)*.5)*(m+.025),p=new C(be(m,.022,.165,.01,1),(l+_)%2===0?s:o);p.position.set(h.x+d.x*y,.013,h.z+d.z*y),p.rotation.y=Math.atan2(u.x,u.z)+((l*7+_*3)%5-2)*.02,p.receiveShadow=!0,r(p),i.add(p)}}}function pp(i,e){let t=new Re,n=new C(new et(.18,12,10),i.paperSnow);n.position.y=.14,n.scale.set(1.06,.88,1.06),n.castShadow=!0,n.receiveShadow=!0;let s=new C(new et(.125,12,10),i.paperSnow);s.position.y=.35,s.castShadow=!0;let o=new C(new Zt(.105,.028,7,14),i.crimson);o.rotation.x=Math.PI*.5,o.position.y=.268;let r=new C(be(.046,.145,.024,.008,1),i.crimson);r.position.set(.068,.195,.088),r.rotation.set(-.26,.18,-.22);let a=new C(new et(.116,12,8),e);a.scale.set(1.02,.86,1.02),a.position.set(0,.43,-.01),a.rotation.x=-.18;let l=new C(new Zt(.108,.024,7,14),i.paperSnow);l.rotation.x=Math.PI*.5,l.position.set(0,.41,-.008),l.rotation.x=Math.PI*.5-.16;let c=new C(new et(.036,8,6),i.paperSnow);c.position.set(0,.525,-.032);let h=new C(new wt(.022,.11,7),new Ve({color:14250806,roughness:.85}));h.rotation.x=Math.PI*.5,h.position.set(0,.345,.142);for(let u of[-.044,.044]){let d=new C(new et(.016,6,5),i.coal);d.position.set(u,.378,.114),t.add(d)}for(let u=-2;u<=2;u++){let d=new C(new et(.0085,5,4),i.coal);d.position.set(u*.024,.305+Math.abs(u)*.006,.12-Math.abs(u)*.008),t.add(d)}for(let u of[.185,.12]){let d=new C(new et(.018,6,5),i.coal);d.position.set(0,u,.178),t.add(d)}for(let u of[-1,1]){let d=new C(new Oe(.01,.015,.22,5),i.barkDark);d.position.set(u*.195,.225,.01),d.rotation.z=u*-.95;let f=new C(new Oe(.006,.009,.075,4),i.barkDark);f.position.set(u*.26,.275,.01),f.rotation.z=u*-.35,t.add(d,f)}return t.add(n,s,o,r,a,l,c,h),t}function mp(i){let e=new Re;for(let o of[-.145,.145]){let r=new C(be(.024,.024,.56,.008,1),i.metalDark);r.position.set(o,.025,0);let a=new C(new Zt(.06,.012,6,12,Math.PI*1.05),i.metalDark);a.rotation.y=Math.PI*.5,a.position.set(o,.078,.26);for(let l of[-.17,.11]){let c=new C(new Qe(.022,.09,.022),i.barkDark);c.position.set(o,.07,l),e.add(c)}e.add(r,a)}let t=new C(new Oe(.011,.011,.3,6),i.barkDark);t.rotation.z=Math.PI*.5,t.position.set(0,.115,.28),e.add(t);for(let o=-1;o<=1;o++){let r=new C(be(.092,.024,.46,.008,1),i.woodClapboard);r.position.set(o*.104,.12,-.02),r.castShadow=!0,e.add(r)}let n=[{x:-.04,y:.185,z:-.08,s:[.15,.12,.15],r:.16,mat:i.crimson},{x:.08,y:.175,z:.06,s:[.12,.1,.12],r:-.28,mat:i.feltGreen},{x:-.02,y:.285,z:-.06,s:[.1,.095,.1],r:.45,mat:i.crimson}];for(let o of n){let r=new C(be(o.s[0],o.s[1],o.s[2],.012,1),o.mat);r.position.set(o.x,o.y,o.z),r.rotation.y=o.r,r.castShadow=!0;let a=new C(new Qe(o.s[0]+.012,o.s[1]+.008,.022),i.goldFoil);a.position.copy(r.position),a.rotation.y=o.r,e.add(r,a)}let s=new C(new wt(.05,.16,6),i.feltGreenLight);return s.rotation.set(.9,.4,.25),s.position.set(.09,.16,-.14),e.add(s),e}function gp(i,e=1){let t=new Re;[[0,.16,0,.21],[-.16,.12,.07,.15],[.16,.12,-.06,.16]].forEach(([s,o,r,a],l)=>{let c=new C(new _i(a,1),l===0?i.feltGreen:i.feltGreenLight);c.scale.set(1.12,.94,1.06),c.position.set(s,o,r),c.castShadow=!0,c.receiveShadow=!0,t.add(c);for(let u=0;u<5;u++){let d=u/5*Math.PI*2+l*.5,f=new C(new wt(a*.44,a*.92,4),i.feltGreen);f.position.set(s+Math.cos(d)*a*.72,o+.01,r+Math.sin(d)*a*.72),f.rotation.set(Math.sin(d)*1.15,0,-Math.cos(d)*1.15),t.add(f)}let h=new C(new et(a*.78,10,8),i.paperSnow);h.scale.set(1.08,.42,.96),h.position.set(s,o+a*.68,r),t.add(h)});for(let[s,o,r]of[[-.08,.22,.17],[-.03,.25,.18],[.1,.19,.16],[.02,.27,-.13]]){let a=new C(new et(.03,6,5),i.crimson);a.position.set(s,o,r),t.add(a)}return t.scale.setScalar(e*1.18),t}function yp(i,e){let t=new Re,n=new C(new Oe(.065,.085,.07,8),i.stoneBase);n.position.y=.035;let s=new C(new Oe(.022,.026,.78,6),i.metalDark);s.position.y=.42,s.castShadow=!0;for(let a of[.74,-.74]){let l=new C(be(.36,.056,.026,.008,1),i.paperSnow);l.position.set(0,.72,.02),l.rotation.z=a,t.add(l);for(let c of[-.12,.12]){let h=new C(new Qe(.075,.059,.028),i.crimson);h.position.set(Math.cos(a)*c,.72+Math.sin(a)*c,.02),h.rotation.z=a,t.add(h)}}let o=new C(new Qe(.28,.026,.026),i.metalDark);o.position.set(0,.5,.02),t.add(o);let r=i.lanternBulb.clone();r.color=new ve(15224127),r.emissive=new ve(15088686),e.push({mat:r,day:.35,night:2.2});for(let a of[-.11,.11]){let l=new C(new Oe(.052,.052,.04,10),i.metalDark);l.rotation.x=Math.PI*.5,l.position.set(a,.49,.026);let c=new C(new et(.036,8,6),r);c.position.set(a,.49,.048),t.add(l,c)}return t.add(n,s),t}function iv(i){let e=new Re,t=new C(be(.24,.35,.026,.008,1),i.barkDark);t.position.set(0,.175,.048),t.rotation.x=-.18,t.castShadow=!0;let n=new C(be(.24,.35,.026,.008,1),i.barkDark);n.position.set(0,.175,-.048),n.rotation.x=.18,n.castShadow=!0,e.add(t,n);let s=new C(new Mt(.18,.24),i.twilightBlue);s.position.set(0,.015,.016),t.add(s);for(let[o,r]of[[.065,.11],[.02,.13],[-.025,.095],[-.065,.12]]){let a=new C(new Mt(r,.012),i.paperSnow);a.position.set(0,o,.002),s.add(a)}return e}function _p(i,e="gifts"){let t=new Re,n=new C(be(.32,.14,.24,.012,1),i.woodClapboard);n.position.y=.07,n.castShadow=!0,n.receiveShadow=!0,t.add(n);let s=new C(be(.34,.028,.26,.008,1),i.barkDark);if(s.position.y=.138,t.add(s),e==="gifts")for(let[o,r,a,l,c]of[[-.07,.2,.01,[.11,.11,.11],i.crimson],[.07,.19,-.02,[.1,.1,.1],i.feltGreen],[0,.26,.01,[.09,.09,.09],i.crimson]]){let h=new C(be(l[0],l[1],l[2],.01,1),c);h.position.set(o,r,a),h.castShadow=!0;let u=new C(new Qe(l[0]+.01,l[1]+.008,.018),i.goldFoil);u.position.copy(h.position),t.add(h,u)}else for(let[o,r]of[[-.08,-.04],[.02,-.04],[-.05,.05],[.06,.04]]){let a=new C(new Oe(.032,.028,.072,8),i.crimson);a.position.set(o,.17,r);let l=new C(new Oe(.026,.026,.012,8),i.paperSnow);l.position.set(o,.208,r),t.add(a,l)}return t}function xp(i){let e=new Re;for(let o of[-.17,.17])for(let r of[-.07,.07]){let a=new C(be(.032,.34,.032,.008,1),i.barkDark);a.position.set(o,.17,r),a.castShadow=!0,e.add(a)}let t=new C(be(.37,.026,.17,.006,1),i.barkDark);t.position.y=.026,e.add(t);for(let o=0;o<3;o++){let r=o===2?3:4;for(let a=0;a<r;a++){let l=new C(new Oe(.034,.034,.16,7),(a+o)%2===0?i.cottageWood:i.woodClapboard);l.rotation.x=Math.PI*.5,l.position.set(-((r-1)*.074)*.5+a*.074,.072+o*.068,0),e.add(l)}}let n=new Re;n.position.set(.32,.135,.01);let s=new C(new Oe(.088,.088,.26,12),i.woodClapboard);s.scale.set(1.06,1,1.06),s.castShadow=!0,n.add(s);for(let o of[-.075,.075]){let r=new C(new Zt(.095,.011,6,14),i.metalDark);r.rotation.x=Math.PI*.5,r.position.y=o,n.add(r)}return e.add(n),e}function sv(i,e=1){let t=new Re,n=[[0,.08,0,.16,1.25,.72,.98],[.18,.055,.08,.105,1.18,.65,1],[-.14,.045,.11,.085,1.12,.62,.95]];for(let[s,o,r,a,l,c,h]of n){let u=new C(new Ba(a,0),i.stoneBase);u.scale.set(l,c,h),u.position.set(s,o,r),u.castShadow=!0,u.receiveShadow=!0;let d=new C(new et(a*.82,8,6),i.paperSnow);d.scale.set(l*.94,.3,h*.9),d.position.set(s,o+a*c*.85,r),t.add(u,d)}return t.scale.setScalar(e),t}function ov(i,e=.65){let t=new Re,n=new C(new Oe(.05,.08,.3,6),i.barkDark);n.position.y=.15,t.add(n);for(let o=0;o<3;o++){let r=new C(rs(.46-o*.1,.56-o*.06,8,.76),o%2===0?i.feltGreen:i.feltGreenLight);r.position.y=.48+o*.3,r.castShadow=!0,r.receiveShadow=!0;let a=new C(rs(.47-o*.1,.1,8,.8),i.paperSnow);a.position.y=.25+o*.3,t.add(r,a)}let s=new C(new wt(.12,.18,8),i.paperSnow);return s.position.y=1.38,t.add(s),t.scale.setScalar(e),t}function vp(i,e,t,n,s,o,r){let a=fp(s,12628382),l=fp(s,11180678);ll(i,[[-.2,1.56],[-.2,2.58],[-.2,3.62]],.42,11,a,l,r),ll(e,[[.2,1.56],[.2,2.58],[.2,3.62]],.42,11,l,a,r),ll(i,[[-1.92,-.18],[-2.35,-.12],[-2.8,.22],[-3.04,.82]],.38,10,a,l,r),ll(e,[[1.92,-.18],[2.46,.02],[2.98,.36],[3.38,.86],[3.43,1.44]],.38,13,l,a,r);let c=pp(s,s.crimson);c.position.set(-2.08,.02,.44),c.rotation.y=.65,r(c),t.add(c);let h=pp(s,s.feltGreen);h.position.set(2.14,.02,.76),h.rotation.y=-.35,r(h),n.add(h);let u=mp(s);u.position.set(1.26,.02,1.98),u.rotation.y=.62,r(u),n.add(u);let d=mp(s);d.position.set(4.18,.02,-.02),d.rotation.y=-.45,r(d),n.add(d);let f=xp(s);f.position.set(5.48,.02,-2.62),f.rotation.y=-.32,r(f),n.add(f);let m=xp(s);m.position.set(-2.22,.02,-2.96),m.rotation.y=.16,r(m),t.add(m);let _=[[-6.62,.02,.18,.85],[-6.38,.02,-.78,.76]];for(let[b,M,D,O]of _){let F=gp(s,O);F.position.set(b,M,D),r(F),t.add(F)}let y=[[6.62,.02,.22,.85],[6.35,.02,-2.62,.82],[1.32,.02,3.42,.74]];for(let[b,M,D,O]of y){let F=gp(s,O);F.position.set(b,M,D),r(F),n.add(F)}let p=yp(s,o);p.position.set(5.16,.02,4.84),p.rotation.y=-.3,p.scale.setScalar(1.2),r(p),n.add(p);let E=yp(s,o);E.position.set(-6.42,.02,2.32),E.rotation.y=.45,E.scale.setScalar(1.12),r(E),t.add(E);let x=iv(s);x.position.set(3.44,.02,3.46),x.rotation.y=-.18,r(x),n.add(x);let g=_p(s,"gifts");g.position.set(2.46,.02,3.44),g.rotation.y=.35,r(g),n.add(g);let w=_p(s,"cocoa");w.position.set(4.38,.02,3.44),w.rotation.y=-.32,r(w),n.add(w);let S=vr(s);S.position.set(4.12,.02,-2.35),S.rotation.y=-.22,r(S),n.add(S);let T=[[t,-5.65,.02,4.74,.92],[t,-2.5,.02,4.82,.8],[n,2.75,.02,4.82,.88],[n,5.62,.02,4.78,.86]];for(let[b,M,D,O,F]of T){let H=sv(s,F);H.position.set(M,D,O),r(H),b.add(H)}let R=[[t,-6.96,.02,-.92,.56],[t,-5.85,.02,-4.42,.6],[n,6.96,.02,-.92,.56]];for(let[b,M,D,O,F]of R){let H=ov(s,F);H.position.set(M,D,O),Qn(H,s,.9,.9,.008,r),r(H),b.add(H)}}function cl(i){let e=qe(i,0,1);return{atmosphere:St(0,.45,e),core:St(.02,.36,e),treeStarOut:1-St(.1,.3,e),orrery:St(.22,.56,e),bridge:St(.16,.56,e),ground:St(.2,.58,e),buildings:St(.26,.7,e),market:St(.28,.64,e),trainPaper:1-St(.42,.62,e),trainSteam:St(.46,.74,e),aerial:St(.55,1,e),sky:St(.24,.86,e)}}function Mr(i){let e=qe(i,0,1);return{atmosphere:St(0,.45,e),core:St(.04,.38,e),treeStarOut:1-St(.12,.32,e),topper:St(.22,.56,e),pond:St(.16,.54,e),buildings:St(.26,.7,e),market:St(.28,.64,e),trainPaper:1-St(.42,.62,e),trainZodiac:St(.46,.74,e),sky:St(.4,.96,e)}}function hl(i,e="steampunk"){let t=qe(i,0,1);return t<.04?"\u7AE5\u8BDD\u7EB8\u827A":e==="constellation"?t<.22?"\u661F\u76D8\u521D\u542F":t<.42?"\u661F\u8F68\u7F20\u7ED5":t<.62?"\u5929\u6587\u843D\u6210":t<.8?"\u661F\u8FB0\u63A5\u8F68":t<.96?"\u94F6\u6CB3\u964D\u4E34":"\u661F\u7A7A\u661F\u5EA7":t<.22?"\u53D1\u6761\u89C9\u9192":t<.42?"\u9F7F\u8F6E\u5EF6\u5C55":t<.62?"\u673A\u68B0\u91CD\u6784":t<.8?"\u84B8\u6C7D\u63A5\u8F68":t<.96?"\u98DE\u8247\u5347\u7A7A":"\u84B8\u6C7D\u670B\u514B"}function wu(i){let e=i>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function rv(i,e){let t=i.index?i.toNonIndexed():i.clone();t.applyMatrix4(e),t.attributes.normal||t.computeVertexNormals();for(let n of Object.keys(t.attributes))n!=="position"&&n!=="normal"&&t.deleteAttribute(n);return t}function av(){if(typeof document>"u")return null;let i=128,e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=i*.5,s=i*.5,o=t.createRadialGradient(n,s,0,n,s,n*.65);o.addColorStop(0,"rgba(255,250,235,0.95)"),o.addColorStop(.22,"rgba(255,232,188,0.40)"),o.addColorStop(1,"rgba(0,0,0,0.0)"),t.fillStyle=o,t.fillRect(0,0,i,i);let r=n*.88,a=n*.82,l=n*.11;t.beginPath(),t.moveTo(n,s-r),t.quadraticCurveTo(n+l,s-l,n+a,s),t.quadraticCurveTo(n+l,s+l,n,s+r),t.quadraticCurveTo(n-l,s+l,n-a,s),t.quadraticCurveTo(n-l,s-l,n,s-r),t.closePath(),t.fillStyle="rgba(255,252,240,0.96)",t.fill();let c=new qn(e);return c.colorSpace=Nt,c}function Ep(i,e,t,n,s,o,r){let a=["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"];i.strokeStyle=o,i.lineWidth=Math.max(2.5,n*.014),i.beginPath(),i.arc(e,t,n,0,Math.PI*2),i.stroke(),i.lineWidth=Math.max(1.4,n*.006),i.beginPath(),i.arc(e,t,n*.965,0,Math.PI*2),i.stroke(),i.lineWidth=Math.max(2.2,n*.011),i.beginPath(),i.arc(e,t,s,0,Math.PI*2),i.stroke(),i.lineWidth=Math.max(1.2,n*.005),i.beginPath(),i.arc(e,t,s*.96,0,Math.PI*2),i.stroke();for(let h=0;h<60;h++){let u=h/60*Math.PI*2-Math.PI*.5,d=h%5===0,f=d?n*.925:n*.942,m=n*.965;i.lineWidth=d?Math.max(2,n*.009):Math.max(1,n*.004),i.beginPath(),i.moveTo(e+Math.cos(u)*f,t+Math.sin(u)*f),i.lineTo(e+Math.cos(u)*m,t+Math.sin(u)*m),i.stroke()}let l=(n*.93+s)*.5,c=Math.round((n-s)*.62);i.fillStyle=r,i.font=`600 ${c}px Georgia, "Times New Roman", serif`,i.textAlign="center",i.textBaseline="middle";for(let h=0;h<12;h++){let u=h/12*Math.PI*2-Math.PI*.5;i.save(),i.translate(e+Math.cos(u)*l,t+Math.sin(u)*l),i.rotate(u+Math.PI*.5),i.fillText(a[h],0,0),i.restore()}}function lv(){if(typeof document>"u")return null;let i=1024,e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=i*.5,s=i*.5;Ep(t,n,s,488,382,"rgba(242,208,142,0.92)","rgba(248,220,162,0.95)"),t.strokeStyle="rgba(232,192,122,0.55)",t.lineWidth=3;for(let a=0;a<72;a++){let l=a/72*Math.PI*2;t.beginPath(),t.moveTo(n+Math.cos(l)*490,s+Math.sin(l)*490),t.lineTo(n+Math.cos(l)*504,s+Math.sin(l)*504),t.stroke()}t.strokeStyle="rgba(238,200,132,0.52)",t.lineWidth=2.2;for(let a of[318,246,168,92])t.beginPath(),t.arc(n,s,a,0,Math.PI*2),t.stroke();t.strokeStyle="rgba(232,194,126,0.34)",t.lineWidth=1.6;for(let a=0;a<12;a++){let l=a/12*Math.PI*2;t.beginPath(),t.moveTo(n+Math.cos(l)*52,s+Math.sin(l)*52),t.lineTo(n+Math.cos(l)*380,s+Math.sin(l)*380),t.stroke()}let o=[{rx:354,ry:174,rot:-.34,beads:[.35,2.38,4.72]},{rx:326,ry:196,rot:.42,beads:[.95,3.65]},{rx:274,ry:230,rot:-.18,beads:[1.72,5.25]}];for(let a of o){t.save(),t.translate(n,s),t.rotate(a.rot),t.strokeStyle="rgba(246,216,154,0.72)",t.lineWidth=2.6,t.beginPath(),t.ellipse(0,0,a.rx,a.ry,0,0,Math.PI*2),t.stroke();for(let l of a.beads){let c=Math.cos(l)*a.rx,h=Math.sin(l)*a.ry,u=t.createRadialGradient(c,h,0,c,h,16);u.addColorStop(0,"rgba(255,246,214,0.98)"),u.addColorStop(.45,"rgba(242,202,130,0.78)"),u.addColorStop(1,"rgba(242,202,130,0.0)"),t.fillStyle=u,t.beginPath(),t.arc(c,h,16,0,Math.PI*2),t.fill()}t.restore()}t.fillStyle="rgba(248,220,162,0.85)",t.beginPath();for(let a=0;a<16;a++){let l=a/16*Math.PI*2,c=a%2===0?52:18,h=n+Math.cos(l)*c,u=s+Math.sin(l)*c;a===0?t.moveTo(h,u):t.lineTo(h,u)}t.closePath(),t.fill();let r=new qn(e);return r.colorSpace=Nt,r.anisotropy=4,r}function cv(){if(typeof document>"u")return null;let i=1024,e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=i*.5,s=i*.5;Ep(t,n,s,474,344,"rgba(236,196,128,0.92)","rgba(246,214,154,0.95)");let o=36;t.strokeStyle="rgba(232,190,122,0.78)",t.lineWidth=4,t.beginPath();for(let a=0;a<o;a++){let l=a/o*Math.PI*2,c=(a+.25)/o*Math.PI*2,h=(a+.55)/o*Math.PI*2,u=(a+.8)/o*Math.PI*2,d=286,f=318;a===0?t.moveTo(n+Math.cos(l)*d,s+Math.sin(l)*d):t.lineTo(n+Math.cos(l)*d,s+Math.sin(l)*d),t.lineTo(n+Math.cos(c)*f,s+Math.sin(c)*f),t.lineTo(n+Math.cos(h)*f,s+Math.sin(h)*f),t.lineTo(n+Math.cos(u)*d,s+Math.sin(u)*d)}t.closePath(),t.stroke(),t.strokeStyle="rgba(238,198,132,0.74)",t.lineWidth=7.5;for(let a=0;a<8;a++){let l=a/8*Math.PI*2;t.beginPath(),t.moveTo(n+Math.cos(l)*84,s+Math.sin(l)*84),t.lineTo(n+Math.cos(l)*284,s+Math.sin(l)*284),t.stroke()}t.lineWidth=6,t.beginPath(),t.arc(n,s,242,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(n,s,88,0,Math.PI*2),t.stroke(),t.strokeStyle="rgba(248,220,164,0.88)",t.lineWidth=10,t.lineCap="round",t.beginPath(),t.moveTo(n,s),t.lineTo(n+Math.cos(-.9)*235,s+Math.sin(-.9)*235),t.stroke(),t.lineWidth=7,t.beginPath(),t.moveTo(n,s),t.lineTo(n+Math.cos(-2.45)*320,s+Math.sin(-2.45)*320),t.stroke();let r=new qn(e);return r.colorSpace=Nt,r.anisotropy=4,r}function hv(){if(typeof document>"u")return null;let i=1024,e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=i*.5,s=i*.5,o=24,r=418,a=486,l=336,c=114;t.fillStyle="rgba(222,174,104,0.90)",t.beginPath();for(let m=0;m<o;m++){let _=m/o*Math.PI*2,y=(m+.16)/o*Math.PI*2,p=(m+.52)/o*Math.PI*2,E=(m+.68)/o*Math.PI*2;m===0?t.moveTo(n+Math.cos(_)*r,s+Math.sin(_)*r):t.lineTo(n+Math.cos(_)*r,s+Math.sin(_)*r),t.lineTo(n+Math.cos(y)*a,s+Math.sin(y)*a),t.lineTo(n+Math.cos(p)*a,s+Math.sin(p)*a),t.lineTo(n+Math.cos(E)*r,s+Math.sin(E)*r)}t.closePath(),t.fill(),t.save(),t.globalCompositeOperation="destination-out";let h=6,u=.13;for(let m=0;m<h;m++){let _=m/h*Math.PI*2+u,y=(m+1)/h*Math.PI*2-u;t.beginPath(),t.arc(n,s,l,_,y,!1),t.arc(n,s,c,y,_,!0),t.closePath(),t.fill()}t.beginPath(),t.arc(n,s,48,0,Math.PI*2),t.fill(),t.restore(),t.strokeStyle="rgba(255,228,168,0.92)",t.lineWidth=4.5,t.beginPath(),t.arc(n,s,r-12,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(n,s,l+8,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(n,s,c-8,0,Math.PI*2),t.stroke(),t.fillStyle="rgba(255,236,184,0.85)";let d=(r+l)*.5;for(let m=0;m<12;m++){let _=m/12*Math.PI*2;t.beginPath(),t.arc(n+Math.cos(_)*d,s+Math.sin(_)*d,8,0,Math.PI*2),t.fill()}let f=new qn(e);return f.colorSpace=Nt,f.anisotropy=4,f}function uv(i,e){let t=wu(188907),n=[],s=[],o=[],r=[],a=new nt,l=new vn,c=new U,h=new U(1,1,1),u=new U(0,1,0),d=new Qe(1,1,1),f=new Oe(1,1,1,12),m=new wt(1,1,4),_=new et(1,14,10,0,Math.PI*2,0,Math.PI*.5),y=new Oe(1,1,.12,16),p=(ne,pe,X,oe,v,A,B,G,q,le,$=0,Y=0)=>{let L=Math.sin(X),de=Math.cos(X),j=L*oe+de*v-L*B,_e=-de*oe+L*v+de*B;c.set(j,A,_e);let xe=new Xn(Y,-X+$,0,"YXZ");l.setFromEuler(xe),h.set(G,q,le),a.compose(c,l,h),ne.push(rv(pe,a))},E=-12.4,x=(ne,pe,X,oe,v=1.05)=>{let A=oe-1.65,B=A-E;p(ne,d,pe,X,0,E+B*.5,0,v,B,v),p(ne,d,pe,X,0,A-.36,0,v*1.18,.78,v*1.18),p(ne,d,pe,X,0,A+.06,0,v*1.28,.12,v*1.28),p(ne,m,pe,X,0,A+.78,0,v*.78,1.45,v*.78,Math.PI*.25),p(ne,f,pe,X,0,A+1.65,0,.036,.52,.036),p(o,y,pe,X,0,A-.36,v*.62,v*.34,1,v*.34,0,Math.PI*.5);for(let G=0;G<4;G++){let q=A-1.15-G*.52;for(let le of[-.2,.2])p(o,d,pe,X,le,q,v*.52,.09,.22,.06)}},g=(ne,pe,X,oe,v=3.2)=>{let A=oe-1.05,B=A-E;p(ne,d,pe,X,0,E+B*.5,0,v,B,1.5),p(r,_,pe,X,0,A,0,v*.32,1.12,.95),p(r,d,pe,X,-v*.33,A+.32,0,v*.28,.64,.98),p(r,d,pe,X,v*.33,A+.32,0,v*.28,.64,.98);for(let G=-5;G<=5;G++)p(ne,d,pe,X,G/5*v*.46,A+.36,.52,.055,.74,.09);p(ne,d,pe,X,0,A+.68,.52,v*.94,.055,.1),p(ne,f,pe,X,0,A+1.25,0,.04,.34,.04);for(let G=-4;G<=4;G++)p(o,d,pe,X,G*(v*.1),A-.34,.78,.16,.28,.06)},w=(ne,pe,X,oe,v=1.02)=>{let A=oe-v*.88,B=A-E;p(ne,f,pe,X,0,E+B*.5,0,v*1.04,B,v*1.04),p(ne,_,pe,X,0,A,0,v,v*.98,v),p(ne,f,pe,X,0,A+v*1.06,0,.045,.32,.045);for(let G of[-.36,0,.36])p(o,d,pe,X,G,A-.42,v*1.02,.11,.22,.06)},S=(ne,pe,X,oe,v,A,B,G)=>{let q=oe-.62,le=q-E;if(p(ne,d,pe,X,0,E+le*.5,0,v,le,1.35),p(ne,m,pe,X,0,q+.42,0,v*.66,.86,1.05,Math.PI*.25),A&&p(ne,m,pe,X,-v*.24,q+.96,0,.26,1.18,.26,Math.PI*.25),B&&(p(ne,f,pe,X,v*.28,q+.82,-.18,.095,1.48,.095),p(ne,f,pe,X,v*.28,q+1.56,-.18,.14,.1,.14)),G){let $=Math.max(2,Math.floor(v/.56));for(let Y=0;Y<$;Y++){let L=((Y+.5)/$-.5)*(v*.7);for(let de=0;de<4;de++){if(t()>.48)continue;let j=q-.38-de*.46;p(o,d,pe,X,L,j,.7,.11,.19,.06)}}}},T=27.6,R=ne=>ne*Math.PI/180,b=[{kind:"clock",a:R(-14.5),topY:-1.75,w:1.02},{kind:"conservatory",a:R(-32),topY:-4.45,w:3.1},{kind:"observatory",a:R(-45),topY:-4.15,w:.96},{kind:"observatory",a:R(28.5),topY:-4.05,w:1.04},{kind:"conservatory",a:R(38.5),topY:-4.4,w:3.3},{kind:"clock",a:R(76),topY:-1.95,w:1},{kind:"conservatory",a:R(112),topY:-4.45,w:3.2},{kind:"observatory",a:R(138),topY:-4.1,w:1},{kind:"clock",a:R(168),topY:-1.85,w:1.02},{kind:"conservatory",a:R(-156),topY:-4.42,w:3.1},{kind:"observatory",a:R(-124),topY:-4.12,w:.98},{kind:"clock",a:R(-96),topY:-1.9,w:1},{kind:"conservatory",a:R(-68),topY:-4.5,w:3.1}];for(let ne of b)ne.kind==="clock"?x(n,ne.a,T,ne.topY,ne.w):ne.kind==="conservatory"?g(n,ne.a,T,ne.topY,ne.w):w(n,ne.a,T,ne.topY,ne.w);let M=86;for(let ne=0;ne<M;ne++){let pe=ne/M*Math.PI*2,X=Math.atan2(Math.sin(pe),Math.cos(pe)),oe=Math.abs(X-R(3))<R(14),v=oe?-6.15+t()*.72:-5.65+t()*1.05,A=1.35+t()*.95,B=!oe&&t()>.76,G=t()>.58;S(n,pe,T+(t()-.5)*.75,v,A,B,G,!0)}let D=30.8,O=68;for(let ne=0;ne<O;ne++){let pe=(ne+.5)/O*Math.PI*2,X=Math.atan2(Math.sin(pe),Math.cos(pe)),v=Math.abs(X-R(3))<R(15)?-5.65+t()*.65:-5.05+t()*1.15,A=1.85+t()*1.15;S(s,pe,D+(t()-.5)*.85,v,A,t()>.78,t()>.66,!1)}d.dispose(),f.dispose(),m.dispose(),_.dispose(),y.dispose();let F=(ne,pe,X,oe)=>({mat:new bt({uniforms:{uOpacity:{value:0},uDarkCol:{value:new ve(ne)},uMistCol:{value:new ve(pe)},uMistAmt:{value:X}},transparent:!0,depthWrite:!0,fog:!1,vertexShader:`
        varying vec3 vWorldPos;
        varying vec3 vNormalW;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vNormalW = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform float uOpacity;
        uniform vec3 uDarkCol;
        uniform vec3 uMistCol;
        uniform float uMistAmt;
        varying vec3 vWorldPos;
        varying vec3 vNormalW;
        void main() {
          // \u4E0B\u6CBF\u6696\u96FE\u9010\u6E10\u541E\u6CA1\u5EFA\u7B51\u5E95\u5EA7\uFF0C\u4E0A\u90E8\u4FDD\u6301\u4F4E\u5BF9\u6BD4\u96FE\u5316\u6697\u8910\u975B\u526A\u5F71\uFF08\u4E0D\u4E0E\u524D\u666F\u5FAE\u7F29\u5C0F\u5C4B\u62A2\u620F\uFF09
          float lowFog = 1.0 - smoothstep(-8.8, -4.6, vWorldPos.y);
          float rim = pow(clamp(1.0 - abs(vNormalW.y), 0.0, 1.0), 1.8) * 0.24;
          vec3 col = mix(uDarkCol, uMistCol, clamp(lowFog * uMistAmt + rim * 0.32, 0.0, 0.90));
          gl_FragColor = vec4(col, uOpacity);
          #include <colorspace_fragment>
        }
      `}),renderOrder:oe}),H=F(2300964,9265990,.76,-4),V=F(3813176,10646610,.86,-5),N=new C(as(n,!1),H.mat);N.name="steampunk-skyline-near",N.renderOrder=H.renderOrder,n.forEach(ne=>ne.dispose());let Q=new C(as(s,!1),V.mat);Q.name="steampunk-skyline-far",Q.renderOrder=V.renderOrder,s.forEach(ne=>ne.dispose());let W=new gt({color:16765562,transparent:!0,opacity:0,fog:!1,toneMapped:!1}),Z=new C(as(o,!1),W);Z.name="steampunk-skyline-windows",Z.renderOrder=-3,o.forEach(ne=>ne.dispose());let ae=new gt({color:14261851,transparent:!0,opacity:0,fog:!1,depthWrite:!1,blending:Gt}),ce=new C(as(r,!1),ae);return ce.name="steampunk-skyline-glass",ce.renderOrder=-3,r.forEach(ne=>ne.dispose()),e(N),e(Q),e(Z),e(ce),i.add(Q,N,ce,Z),{nearMat:H.mat,farMat:V.mat,winMat:W,glassMat:ae}}function Mp(i,e,t){let n=new Re;n.name="steampunk-sky-360",n.visible=!1,t(n),i.add(n);let s={uOpacity:{value:0},uTime:{value:0}},o=new bt({uniforms:s,side:$t,transparent:!0,depthWrite:!1,fog:!1,vertexShader:`
      varying vec3 vDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uOpacity;
      uniform float uTime;
      varying vec3 vDir;

      vec3 toLin(vec3 srgb) {
        return pow(max(srgb, vec3(0.0)), vec3(2.2)) * 1.06;
      }

      float hash31(vec3 p) {
        p = fract(p * 0.1031);
        p += dot(p, p.yzx + 33.33);
        return fract((p.x + p.y) * p.z);
      }

      float noise3(vec3 p) {
        vec3 i = floor(p);
        vec3 f = fract(p);
        vec3 u = f * f * (3.0 - 2.0 * f);
        float n000 = hash31(i + vec3(0.0, 0.0, 0.0));
        float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
        float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
        float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
        float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
        float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
        float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
        float n111 = hash31(i + vec3(1.0, 1.0, 1.0));
        return mix(
          mix(mix(n000, n100, u.x), mix(n010, n110, u.x), u.y),
          mix(mix(n001, n101, u.x), mix(n011, n111, u.x), u.y),
          u.z
        );
      }

      float fbm3(vec3 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * noise3(p);
          p = p * 2.04 + vec3(2.7, 1.5, -1.9);
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 d = normalize(vDir);

        // \u7ED3\u5408\u5B9E\u673A\u76F8\u673A\u4FEF\u4EF0\u6295\u5F71\uFF1Ad.y \u2208 [-0.31, +0.08] \u6B63\u5BF9\u5E94\u9ED8\u8BA4\u89C6\u89D2\u4E66\u684C\u540E\u6CBF\u81F3\u5C4F\u5E55\u4E0A\u6CBF\u5929\u7A7A\u5E26
        vec3 cZenith   = toLin(vec3(0.036, 0.086, 0.162)); // \u6DF1\u7EF4\u591A\u5229\u4E9A\u666E\u9C81\u58EB\u5348\u591C\u84DD
        vec3 cMidTeal  = toLin(vec3(0.095, 0.188, 0.272)); // \u96FE\u9752\u677F\u5CA9\u66AE\u7A7A
        vec3 cCopper   = toLin(vec3(0.640, 0.415, 0.255)); // \u6696\u7425\u73C0\u53E4\u94DC\u5730\u5E73\u8F89\u5149
        vec3 cPeach    = toLin(vec3(0.845, 0.605, 0.365)); // \u84B8\u6C7D\u4E91\u4E0B\u6CBF\u6696\u91D1\u5FAE\u5149
        vec3 cLowSepia = toLin(vec3(0.200, 0.132, 0.098)); // \u4F4E\u4E8E\u5730\u5E73\u7EBF\u7684\u6DF1\u68D5\u8910\u8FC7\u6E21

        // \u538B\u4F4E\u6696\u94DC\u5730\u5E73\u5E26\uFF08\u8BA9\u4E0A\u7A7A\u4FDD\u6301\u53C2\u8003\u56FE\u7EA7\u6DF1\u9083\u666E\u9C81\u58EB\u5348\u591C\u84DD\uFF0C\u4EC5\u5730\u5E73\u7EBF\u57CE\u9645\u5E26\u6696\u96FE\u53D1\u5149\uFF09
        float upFromLow = smoothstep(-0.42, -0.23, d.y);
        float toTeal = smoothstep(-0.24, -0.10, d.y);
        float toZenith = smoothstep(-0.12, 0.06, d.y);
        vec3 col = mix(cLowSepia, cCopper, upFromLow);
        col = mix(col, cMidTeal, toTeal);
        col = mix(col, cZenith, toZenith);

        // 360\xB0 \u67D4\u548C\u6D41\u52A8\u84B8\u6C7D\u66AE\u4E91\uFF08\u53CC\u5C42\u57DF\u626D\u66F2 FBM\uFF0C\u4E91\u5E95\u627F\u63A5\u6696\u7425\u73C0\u8F89\u5149\uFF09
        vec3 drift = vec3(uTime * 0.008, 0.0, -uTime * 0.005);
        float w1 = fbm3(d * vec3(3.4, 7.2, 3.4) + drift);
        float w2 = fbm3(d * vec3(6.2, 11.5, 6.2) + vec3(w1 * 1.4, -w1 * 0.7, w1 * 1.1) - drift * 0.6);
        float cloudBand = exp(-pow((d.y + 0.21) / 0.11, 2.0));
        float cloudLobe = smoothstep(0.36, 0.76, w1 * 0.58 + w2 * 0.42);
        col = mix(col, mix(cCopper, cPeach, cloudLobe), cloudBand * cloudLobe * 0.44);

        // \u7D27\u8D34\u5730\u5E73\u7EBF\u7684\u67D4\u548C\u7425\u73C0\u5149\u6655\u5E26\uFF08\u6B63\u9762\u4E2D\u592E\u7565\u5F3A\u547C\u5E94\u5723\u8BDE\u6811\u5929\u4F53\u4EEA\uFF0C\u56DB\u5468 360\xB0 \u540C\u6837\u8FDE\u8D2F\u67D4\u548C\uFF09
        float horizGlow = exp(-pow((d.y + 0.24) / 0.085, 2.0));
        float azSoft = 0.78 + 0.22 * (0.5 + 0.5 * cos(atan(d.x, -d.z)));
        col += cPeach * horizGlow * azSoft * 0.28;

        // \u4E0A\u7A7A\u8F7B\u5FAE\u6C34\u5F69\u66AE\u96FE\u8D77\u4F0F\uFF08\u7834\u9664\u6570\u7801\u7EAF\u8272\u6B7B\u677F\u611F\uFF09
        float upperMist = fbm3(d * 4.2 + vec3(1.1, 2.3, -1.7));
        col *= (0.93 + 0.14 * upperMist);

        gl_FragColor = vec4(col, uOpacity);
        #include <colorspace_fragment>
      }
    `}),r=new C(new et(42,48,32),o);r.name="steampunk-sky-dome",r.renderOrder=-10,n.add(r);let a=av(),l=780,c=new Float32Array(l*3),h=new Float32Array(l),u=new Float32Array(l),d=wu(189212);for(let W=0;W<l;W++){let Z=d()*Math.PI*2,ae=-.14+Math.pow(d(),.78)*1.1,ce=Math.sqrt(Math.max(1e-4,1-ae*ae)),ne=39.2;c[W*3]=Math.sin(Z)*ce*ne,c[W*3+1]=ae*ne,c[W*3+2]=-Math.cos(Z)*ce*ne;let pe=d()>.9;h[W]=pe?.55+d()*.42:.16+d()*.24,u[W]=d()*Math.PI*2}let f=new it;f.setAttribute("position",new ct(c,3)),f.setAttribute("aSize",new ct(h,1)),f.setAttribute("aPhase",new ct(u,1));let m={uOpacity:{value:0},uTime:{value:0},uMap:{value:a},uPixelRatio:{value:typeof window<"u"?Math.min(window.devicePixelRatio||1,1.75):1}},_=new bt({uniforms:m,transparent:!0,depthWrite:!1,fog:!1,blending:Gt,vertexShader:`
      attribute float aSize;
      attribute float aPhase;
      uniform float uTime;
      uniform float uPixelRatio;
      varying float vTwinkle;
      varying float vElev;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vTwinkle = 0.70 + 0.30 * sin(uTime * 1.9 + aPhase);
        vElev = normalize(position).y;
        gl_PointSize = clamp((aSize * 210.0 * uPixelRatio) / max(1.0, -mv.z), 1.4, 24.0);
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      uniform float uOpacity;
      uniform sampler2D uMap;
      varying float vTwinkle;
      varying float vElev;
      void main() {
        vec4 tex = texture2D(uMap, gl_PointCoord);
        float horizonFade = smoothstep(-0.14, 0.02, vElev);
        float a = tex.a * uOpacity * vTwinkle * horizonFade * 0.85;
        if (a < 0.01) discard;
        gl_FragColor = vec4(tex.rgb * vec3(1.0, 0.94, 0.82), a);
      }
    `}),y=new sn(f,_);y.name="steampunk-sky-stars",y.renderOrder=-9,n.add(y);let p={astrolabe:lv(),roman:cv(),gear:hv()},E=(W,Z,ae=15911293)=>new bt({uniforms:{uMap:{value:W},uOpacity:{value:0},uBaseOp:{value:Z},uTint:{value:new ve(ae)}},transparent:!0,depthWrite:!1,side:xt,fog:!1,blending:Gt,vertexShader:`
        varying vec2 vUv;
        varying vec3 vWorldPos;
        void main() {
          vUv = uv;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform sampler2D uMap;
        uniform float uOpacity;
        uniform float uBaseOp;
        uniform vec3 uTint;
        varying vec2 vUv;
        varying vec3 vWorldPos;
        void main() {
          vec4 tex = texture2D(uMap, vUv);
          if (tex.a < 0.02) discard;
          // \u5E95\u90E8\u67D4\u548C\u6EB6\u5165\u6696\u94DC\u5730\u5E73\u96FE\uFF08-9.6 -> -3.2\uFF09\uFF0C\u4FDD\u8BC1\u5DE8\u578B\u661F\u76D8\u4E0E\u949F\u8F6E\u7EDD\u4E0D\u751F\u786C\u5207\u65AD
          float lowFade = smoothstep(-9.8, -2.6, vWorldPos.y);
          // \u8FD1\u5730\u5E73\u6696\u94DC\u3001\u9AD8\u7A7A\u9999\u69DF\u91D1\u7684\u7EC6\u5FAE\u51B7\u6696\u8FC7\u6E21
          vec3 warmCol = mix(vec3(0.95, 0.68, 0.36), uTint, smoothstep(-6.0, 3.0, vWorldPos.y));
          float a = tex.a * uOpacity * uBaseOp * (0.28 + 0.72 * lowFade);
          gl_FragColor = vec4(tex.rgb * warmCol, a);
        }
      `}),x=W=>W*Math.PI/180,g=[{kind:"astrolabe",a:x(0),r:35.4,y:-1.85,size:17.8,speed:.015,op:.38,tint:16043908},{kind:"roman",a:x(-26.5),r:34.4,y:-1.35,size:11.8,speed:-.024,op:.32,tint:15251824},{kind:"gear",a:x(-45),r:35.8,y:1.55,size:8.6,speed:.036,op:.24,tint:14262614},{kind:"gear",a:x(21.5),r:34.8,y:2.35,size:9.2,speed:-.032,op:.29,tint:14855778},{kind:"gear",a:x(27.5),r:33.8,y:-3.25,size:7,speed:.044,op:.26,tint:14459992},{kind:"roman",a:x(41.5),r:34.3,y:-.45,size:12.6,speed:-.02,op:.32,tint:15449460},{kind:"gear",a:x(65),r:35.5,y:1.95,size:8.4,speed:.035,op:.25,tint:14657628},{kind:"astrolabe",a:x(90),r:35.2,y:-1.65,size:15.8,speed:.016,op:.34,tint:15911552},{kind:"roman",a:x(118),r:34.5,y:-.95,size:11.4,speed:-.024,op:.3,tint:15251566},{kind:"gear",a:x(144),r:35.6,y:1.85,size:8.8,speed:.034,op:.26,tint:14460250},{kind:"astrolabe",a:x(178),r:35.4,y:-1.75,size:16.8,speed:-.016,op:.36,tint:16043908},{kind:"roman",a:x(-152),r:34.4,y:-1.05,size:11.8,speed:.022,op:.3,tint:15382896},{kind:"gear",a:x(-128),r:35.2,y:1.95,size:8.6,speed:-.035,op:.25,tint:14591580},{kind:"astrolabe",a:x(-92),r:35.2,y:-1.55,size:15.6,speed:.017,op:.34,tint:15911552},{kind:"roman",a:x(-67),r:34.5,y:-1.15,size:10.8,speed:-.026,op:.29,tint:15119980},{kind:"gear",a:x(-14),r:36.2,y:2.95,size:6.4,speed:.042,op:.21,tint:14459992}],w=new Mt(1,1),S=[];for(let W of g){let Z=p[W.kind];if(!Z)continue;let ae=new Re,ce=Math.sin(W.a)*W.r,ne=-Math.cos(W.a)*W.r;ae.position.set(ce,W.y,ne),ae.lookAt(0,W.y,0);let pe=E(Z,W.op,W.tint),X=new C(w,pe);X.scale.set(W.size,W.size,1),X.renderOrder=-7,ae.add(X),n.add(ae),S.push({mesh:X,mat:pe,speed:W.speed,basePhase:W.a*1.7})}let T=uv(n,t),R={uOpacity:{value:0},uTime:{value:0}},b=new bt({uniforms:R,side:$t,transparent:!0,depthWrite:!1,fog:!1,vertexShader:`
      varying vec2 vUv;
      varying vec3 vWorldPos;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uOpacity;
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vWorldPos;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      float noise2(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
          mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      void main() {
        // \u5229\u7528\u5706\u5468\u5468\u671F\u5750\u6807 (cos, sin) \u4FDD\u8BC1 360\xB0 \u63A5\u7F1D\u5904 100% \u8FDE\u7EED\u65E0\u75D5
        float ang = vUv.x * 6.2831853;
        vec2 p1 = vec2(cos(ang), sin(ang)) * 3.8 + vec2(uTime * 0.04, vUv.y * 3.2);
        vec2 p2 = vec2(cos(ang + 1.4), sin(ang + 1.4)) * 7.2 + vec2(-uTime * 0.06, vUv.y * 5.0);
        float wisp = noise2(p1) * 0.62 + noise2(p2) * 0.38;

        // \u4E0B\u7F18\uFF08\u9760\u8FD1\u4E66\u684C\u8FB9\uFF09\u6700\u6D53\u90C1\uFF0C\u5411\u4E0A\u5E73\u6ED1\u6D88\u6563\u9732\u51FA\u7EF4\u591A\u5229\u4E9A\u5EFA\u7B51\u5C16\u9876\u4E0E\u949F\u9762
        float vGrad = smoothstep(0.0, 0.24, vUv.y) * (1.0 - smoothstep(0.32, 0.98, vUv.y));
        vec3 col = mix(vec3(0.58, 0.36, 0.20), vec3(0.86, 0.60, 0.34), wisp);
        float a = vGrad * (0.34 + 0.32 * wisp) * uOpacity;
        gl_FragColor = vec4(col, a);
        #include <colorspace_fragment>
      }
    `}),M=new C(new Oe(26.8,26.8,7.6,64,1,!0),b);M.name="steampunk-horizon-mist",M.position.y=-7,M.renderOrder=-3,n.add(M);let D=220,O=new Float32Array(D*3),F=[],H=wu(189911);for(let W=0;W<D;W++){let Z=H()*Math.PI*2,ae=17.5+H()*8.5,ce=-5.5+H()*14;O[W*3]=Math.sin(Z)*ae,O[W*3+1]=ce,O[W*3+2]=-Math.cos(Z)*ae,F.push({a:Z,r:ae,y0:ce,vy:.28+H()*.46,sway:.35+H()*.65,phase:H()*Math.PI*2})}let V=new it;V.setAttribute("position",new ct(O,3));let N=new En({color:16765304,map:e||a,size:.28,transparent:!0,opacity:0,blending:Gt,depthWrite:!1,fog:!1}),Q=new sn(V,N);return Q.name="steampunk-embers",Q.renderOrder=-2,n.add(Q),{skyRoot:n,update(W,Z,ae,ce=1){let ne=W&&Z>.01;if(n.visible=ne,!ne)return;let pe=Math.max(0,Math.min(1,Z)),X=.35+Math.max(0,ce)*.65;s.uOpacity.value=pe,s.uTime.value=ae,m.uOpacity.value=pe,m.uTime.value=ae;for(let oe=0;oe<S.length;oe++){let v=S[oe];v.mat.uniforms.uOpacity.value=pe,v.mesh.rotation.z=v.basePhase+ae*v.speed*X}T.nearMat.uniforms.uOpacity.value=pe,T.farMat.uniforms.uOpacity.value=pe*.9,T.winMat.opacity=pe*(.78+Math.sin(ae*1.6)*.06),T.glassMat.opacity=pe*.16,R.uOpacity.value=pe,R.uTime.value=ae,N.opacity=pe*.62;for(let oe=0;oe<D;oe++){let v=F[oe],A=(v.y0+5.5+ae*v.vy)%14-5.5,B=v.a+Math.sin(ae*.45+v.phase)*.018*v.sway;O[oe*3]=Math.sin(B)*v.r,O[oe*3+1]=A,O[oe*3+2]=-Math.cos(B)*v.r}V.attributes.position.needsUpdate=!0}}}function hs(i,e,t=.65,n=2.6){let s=new Set;i.traverse(o=>{if(!o.isMesh||!o.material)return;let r=o.material;if(s.has(r.uuid))return;let a=r.name||"";(a.includes("WindowGlow")||a.includes("Bulb")||a.includes("FilamentGlow")||a.includes("MoonGlow")||a.includes("SunGlow")||a.includes("BurnerGlow"))&&(s.add(r.uuid),e.push({mat:r,day:a.includes("Filament")||a.includes("Moon")||a.includes("Sun")||a.includes("Burner")?1.45:t,night:a.includes("Filament")||a.includes("Moon")||a.includes("Sun")||a.includes("Burner")?3.2:n}))})}function us(i){let e=qe(i,0,1),t=.85;return 1+(t+1)*Math.pow(e-1,3)+t*Math.pow(e-1,2)}function bp(i){let{spAssets:e,leftTerrain:t,rightTerrain:n,leftArch:s,rightArch:o,leftKinetic:r,rightKinetic:a,fxRoot:l,treeResult:c,cottagesResult:h,marketResult:u,carouselResult:d,windmillResult:f,paperTrainResult:m,trackCurve:_,EXPLODED_LAYERS:y,emissiveWindows:p,localLights:E,glowHaloMap:x,markEntity:g,markIgnore:w}=i;if(!e)return{available:!1,update(){},getTrainChimneyAnchor:()=>null,getMorphSmokeBurst:()=>{}};let S=[],T=[],R=[],b=st(e.treeClockwork,"SP_TreePlaza_Left"),M=st(e.treeClockwork,"SP_TreePlaza_Right");b&&(b.position.set(0,0,-.35),b.visible=!1,w(b),t.add(b)),M&&(M.position.set(0,0,-.35),M.visible=!1,w(M),n.add(M));let D=c?.treeSpinGroup||c?.treeWrap,O=st(e.treeClockwork,"SP_TreeCollar_Root",!1),F=[],H=[],V=new ve(16118506),N=new ve(14198856),Q=new ve,W=(z,ue,J,fe,De,Be,Ke)=>{if(!x||!z)return;let yt=new Yn({map:x,color:Be,transparent:!0,opacity:0,blending:Gt,depthWrite:!1}),At=new hi(yt);At.position.set(ue,J,fe),At.scale.set(De,De,1),w(At),z.add(At),Ke.push({mat:yt,baseScale:De})};if(O&&D){O.position.set(0,0,0),O.visible=!1,w(O),hs(O,S,1.55,3.4);let z=[.44,-.58,.72];for(let ue=0;ue<3;ue++){let J=O.getObjectByName(`SP_Collar_Gear_${ue}`);J&&T.push({obj:J,axis:"y",speed:z[ue]})}for(let ue=0;ue<4;ue++){let J=O.getObjectByName(`SP_Collar_SatGear_${ue}`);J&&T.push({obj:J,axis:"y",speed:ue%2===0?-1.25:1.25})}for(let ue=0;ue<4;ue++){let J=ue/4*Math.PI*2+Math.PI*.25;W(O,Math.cos(J)*1.1,1.58,-Math.sin(J)*1.1,.82,16762467,F)}D.add(O)}let Z=st(e.treeClockwork,"SP_Orrery_Root",!1),ae=[];if(Z&&D){Z.position.set(0,3.98,0),Z.visible=!1,w(Z),hs(Z,S,1.65,3.6);for(let J=0;J<3;J++){let fe=Z.getObjectByName(`SP_Orrery_Ring_${J}`);fe&&ae.push({obj:fe,speed:J===0?.72:J===1?-.48:.3})}let z=Z.getObjectByName("SP_Orrery_SideGear_0");z&&T.push({obj:z,axis:"x",speed:1.4}),W(Z,0,.76,0,1.18,16769686,H);let ue=Z.getObjectByName("SP_Orrery_Sun");ue&&W(ue,0,0,0,.92,16759362,H),D.add(Z)}let ce=st(e.bridgeGears,"SP_PondBridge_Root"),ne=[];if(ce){ce.position.set(-4.08,.04,.88),ce.rotation.y=.52,ce.scale.setScalar(.92),ce.visible=!1;let z=new Map;ce.traverse(ue=>{if(ue.isMesh&&(ue.castShadow=!0,ue.material)){if(!z.has(ue.material.uuid)){let J=ue.material.clone();J.emissive=new ve(13211200),J.emissiveIntensity=0,z.set(ue.material.uuid,J),ne.push(J)}ue.material=z.get(ue.material.uuid)}}),w(ce),t.add(ce)}let pe=[];[{x:-1.42,z:.96,node:"SP_GroundGear_M",s:.72,speed:.42},{x:-1.08,z:1.18,node:"SP_GroundGear_S",s:.7,speed:-.66},{x:1.46,z:1.12,node:"SP_GroundGear_M",s:.72,speed:-.44},{x:1.8,z:.86,node:"SP_GroundGear_S",s:.68,speed:.68}].forEach((z,ue)=>{let J=st(e.bridgeGears,z.node);J&&(J.position.set(z.x,.014,z.z),J.scale.setScalar(z.s),J.visible=!1,w(J),(z.x<0?t:n).add(J),T.push({obj:J,axis:"y",speed:z.speed}),pe.push({obj:J,baseScale:z.s,baseY:.014,delay:ue*.08}))});let oe=[],v=h?.cottageNodes||[],A=["A","B","C","A"];v.forEach((z,ue)=>{let J=A[ue%A.length],fe=st(e.cottageKit,`SP_Cottage_Wall_${J}`);if(fe){fe.visible=!1,w(fe);let De=fe.getObjectByName("SP_Cottage_HandM");De&&T.push({obj:De,axis:"z",speed:-.22});for(let Be of["SP_Cottage_Gear_0","SP_Cottage_Gear_1","SP_Cottage_Gear_2"]){let Ke=fe.getObjectByName(Be);Ke&&T.push({obj:Ke,axis:"z",speed:Be.endsWith("1")?-.78:.56})}z.root.add(fe),oe.push({obj:fe,baseScale:1,baseY:0,delay:ue*.06,mode:"scale"})}if(z.roofLocal){let De=st(e.cottageKit,`SP_Cottage_Roof_${J}`);De&&(De.visible=!1,w(De),z.roofLocal.add(De),oe.push({obj:De,baseScale:1,baseY:0,delay:.05+ue*.06,mode:"scale"}))}});let B=st(e.carouselWindmill,"SP_Carousel_GearKit");if(B&&d?.root){B.visible=!1,w(B);let z=B.getObjectByName("SP_Carousel_RingGear");z&&T.push({obj:z,axis:"y",speed:.36}),d.root.add(B),oe.push({obj:B,baseScale:1,baseY:0,delay:.08,mode:"scaleY"})}let G=st(e.carouselWindmill,"SP_Windmill_Root",!1),q=null;G&&(G.position.set(6.55,.02,-3.95),G.rotation.y=-.65,G.scale.setScalar(.76),G.visible=!1,w(G),hs(G,S,.72,2.5),q=G.getObjectByName("SP_Windmill_Rotor"),o.add(G));let le=[],$=u?.woodPoles||[];u?.marketRoot&&Array.isArray(u.poleCoords)&&u.poleCoords.forEach(([z,ue],J)=>{let fe=st(e.bridgeGears,"SP_Market_GearPole",!1);if(!fe)return;fe.position.set(z,0,ue),fe.rotation.y=z<0?.25:-.25,fe.visible=!1,w(fe);let De=fe.getObjectByName("SP_Market_PoleGear");De&&T.push({obj:De,axis:"z",speed:J%2===0?.85:-.85}),u.marketRoot.add(fe),le.push({obj:fe,delay:J*.06})});let Y=new Re;Y.visible=!1;let L=st(e.train,"SP_Train_Engine",!1),de=[],j=[];if(L){Y.add(L),hs(L,S,.65,2.5);for(let J=0;J<6;J++){let fe=L.getObjectByName(`SP_Train_Wheel_${J}`);fe&&de.push(fe)}let z=L.getObjectByName("SP_Train_Rod_L"),ue=L.getObjectByName("SP_Train_Rod_R");z&&j.push(z),ue&&j.push(ue)}let _e=new vt;_e.position.set(0,.96,.43),Y.add(_e);let xe=new Re;xe.visible=!1;let Ie=st(e.train,"SP_Train_Tender");Ie&&xe.add(Ie);let Pe=["SP_Train_Coach_0","SP_Train_Coach_1"].map(z=>{let ue=new Re;ue.visible=!1;let J=st(e.train,z,!1);return J&&(ue.add(J),hs(J,S,.7,2.4)),ue}),k=[{obj:Y,offset:0},{obj:xe,offset:.96},{obj:Pe[0],offset:2.02},{obj:Pe[1],offset:3.3}];k.forEach(z=>{w(z.obj),a.add(z.obj)});let I=_.getLength(),ie=new Re;ie.name="steampunk-aerial-fleet",ie.visible=!1,w(ie),l.add(ie);let ge=st(e.aerialFleet,"SP_Airship_Root",!1),Me=[];if(ge){ge.scale.setScalar(1.06),ge.position.set(3.2,6.25,-3.55),ge.rotation.y=-.58,hs(ge,S,.85,2.6);for(let z of["SP_Airship_PropRear","SP_Airship_PropL","SP_Airship_PropR"]){let ue=ge.getObjectByName(z);ue&&Me.push(ue)}ie.add(ge),R.push({obj:ge,basePos:ge.position.clone(),baseScale:1.06,ampY:.22,freq:.65,phase:.4,rotAmp:.032})}[{node:"SP_Balloon_Teal",pos:[-7.35,4.75,-4.35],s:.96,phase:0},{node:"SP_Balloon_Red",pos:[-5.35,5.85,-4.65],s:1.22,phase:1.9},{node:"SP_Balloon_Purple",pos:[7.15,5,-3.45],s:1.1,phase:3.4}].forEach(z=>{let ue=st(e.aerialFleet,z.node,!1);ue&&(ue.position.set(...z.pos),ue.scale.setScalar(z.s),hs(ue,S,1.35,3.2),ie.add(ue),R.push({obj:ue,basePos:ue.position.clone(),baseScale:z.s,ampY:.25,freq:.58,phase:z.phase,rotAmp:.038}))});let Se=[];[{pos:[-2.85,6.05,-2.55],rotY:.68,s:1.02,phase:.2},{pos:[5.45,5.85,-3.2],rotY:-.78,s:.86,phase:2.4}].forEach(z=>{let ue=st(e.aerialFleet,"SP_MechBird_Root",!1);if(!ue)return;ue.position.set(...z.pos),ue.rotation.y=z.rotY,ue.scale.setScalar(z.s),hs(ue,S,1.1,2.8);let J=ue.getObjectByName("SP_Bird_WingL"),fe=ue.getObjectByName("SP_Bird_WingR"),De=ue.getObjectByName("SP_Bird_BackGear");De&&T.push({obj:De,axis:"y",speed:2}),ie.add(ue),Se.push({obj:ue,wingL:J,wingR:fe,basePos:ue.position.clone(),baseScale:z.s,phase:z.phase,baseRotY:z.rotY})});let he=72,we=new Float32Array(he*3),me=new Float32Array(he*3),Ce=new it;Ce.setAttribute("position",new ct(we,3));let He=new En({color:16043388,size:.19,transparent:!0,opacity:0,blending:Gt,depthWrite:!1}),Ge=new sn(Ce,He);w(Ge),l.add(Ge);let Ne=0,Xe=0,Ae=()=>{Xe=1.05;for(let z=0;z<he;z++){let ue=Math.random()*Math.PI*2,J=.6+Math.random()*5;we[z*3]=Math.cos(ue)*J,we[z*3+1]=.3+Math.random()*2.5,we[z*3+2]=Math.sin(ue)*J*.72,me[z*3]=(Math.random()-.5)*.45,me[z*3+1]=.9+Math.random()*1.8,me[z*3+2]=(Math.random()-.5)*.45}Ce.attributes.position.needsUpdate=!0},tt=Mp(l,x,w);return{available:!0,getTrainChimneyAnchor:()=>_e,triggerMorphBurst:Ae,setPrewarmVisible(z){b&&(b.visible=z),M&&(M.visible=z),O&&(O.visible=z),Z&&(Z.visible=z),ce&&(ce.visible=z),pe.forEach(ue=>ue.obj.visible=z),oe.forEach(ue=>ue.obj.visible=z),le.forEach(ue=>ue.obj.visible=z),G&&(G.visible=z),k.forEach(ue=>ue.obj.visible=z),ie.visible=z,tt.skyRoot.visible=z},update(z){let{progress:ue,dt:J,elapsed:fe,nightFactor:De,speedFactor:Be,openAngleDeg:Ke,explodedAmt:yt,trainProgress:At,windmillAngle:ft}=z,at=cl(ue),Qt=Ke>=166,an=Ke>20;Math.abs(ue-Ne)>.002&&Xe<.25&&Ae(),Ne=ue;let pn=us(at.core),re=an&&at.core>.01;if(b&&(b.visible=re,b.scale.set(Fe(.9,1,pn),Math.max(.01,pn),Fe(.9,1,pn))),M&&(M.visible=re,M.scale.set(Fe(.9,1,pn),Math.max(.01,pn),Fe(.9,1,pn))),c?.waistTier?.length){let ke=qe(1-at.core*1.15,0,1),Pt=Fe(.38,1,ke);c.waistTier.forEach(P=>{P.visible=at.core<.85,P.scale.set(Pt,Fe(.6,1,ke),Pt)})}if(c?.setWaistClearance&&c.setWaistClearance(at.core),O&&(O.visible=re,O.scale.set(Fe(.35,1,pn),Fe(.42,1,pn),Fe(.35,1,pn))),F.forEach((ke,Pt)=>{let P=.86+Math.sin(fe*5.2+Pt*1.7)*.14;ke.mat.opacity=at.core*.68*P}),Z){let ke=us(at.orrery);Z.visible=an&&at.orrery>.01,Z.scale.setScalar(Math.max(.01,ke*1.12)),Z.position.y=Fe(3.58,3.98,qe(ke,0,1.08))}H.forEach((ke,Pt)=>{let P=.9+Math.sin(fe*2.8+Pt*2.1)*.1;ke.mat.opacity=at.orrery*.72*P}),ae.forEach(ke=>{ke.obj.rotation.y+=J*ke.speed*(.25+Be*.75)});let Le=at.bridge??at.ground;if(ce){let ke=us(Le);if(ce.visible=an&&Le>.01,ce.visible){ce.scale.set(.92*Math.max(.01,ke),.92*Math.max(.01,qe(Le*1.15,0,1)),.92*Math.max(.01,ke)),ce.position.y=.04-(1-qe(Le,0,1))*.12;let Pt=Le>.1&&Le<.9?Math.sin(Le*Math.PI)*.55:0;ne.forEach(P=>P.emissiveIntensity=Pt)}}pe.forEach(ke=>{let Pt=qe((at.ground-ke.delay)/Math.max(.08,1-ke.delay),0,1),P=us(Pt);ke.obj.visible=an&&Pt>.01,ke.obj.visible&&(ke.obj.scale.setScalar(Math.max(.005,ke.baseScale*P)),ke.obj.position.y=ke.baseY-(1-qe(Pt,0,1))*.06)}),oe.forEach(ke=>{let Pt=qe((at.buildings-ke.delay)/Math.max(.08,1-ke.delay),0,1),P=us(Pt);ke.obj.visible=an&&Pt>.01,ke.obj.visible&&(ke.mode==="scaleY"?ke.obj.scale.set(ke.baseScale,Math.max(.01,ke.baseScale*P),ke.baseScale):ke.obj.scale.setScalar(Math.max(.01,ke.baseScale*P)))});let Ye=at.market??at.buildings;if(le.forEach(ke=>{let Pt=qe((Ye-ke.delay)/Math.max(.1,1-ke.delay),0,1),P=us(Pt);ke.obj.visible=an&&Pt>.02,ke.obj.visible&&ke.obj.scale.set(1,Math.max(.01,P),1)}),G){let ke=qe((at.buildings-.12)/.88,0,1);G.visible=an&&ke>.02,G.scale.setScalar(.76*Math.max(.01,us(ke))),q&&(q.rotation.z=-ft)}let ht=at.trainSteam,lt=ht>.015;k.forEach(ke=>{let Pt=((At-ke.offset/I)%1+1)%1,P=_.getPointAt(Pt),te=_.getTangentAt(Pt),ye=Qt?yt>.05?P.x<0?r:a:l:P.x<0?r:a;ke.obj.parent!==ye&&ye.add(ke.obj);let Ee=!Qt&&Math.abs(P.x)<.98;ke.obj.visible=Ke>35&&!Ee&&lt,ke.obj.scale.setScalar(1.22*Math.max(.01,ht));let se=ye===l?P.y+.02+yt*y[4].offsetY:P.y+.02;ke.obj.position.set(P.x,se,P.z),ke.obj.rotation.set(0,Math.atan2(te.x,te.z),0)});let Ct=fe*5.2*Be;de.forEach(ke=>ke.rotation.x=Ct),j.forEach(ke=>{ke.position.y=.14+Math.sin(Ct)*.04,ke.position.z=.02+Math.cos(Ct)*.045});let kt=Math.max(.15,Be);T.forEach(ke=>{ke.obj.rotation[ke.axis]+=J*ke.speed*kt});let mn=Ke>140&&at.aerial>.01;if(ie.visible=mn,mn){let ke=qe(at.aerial,0,1),Pt=us(ke);R.forEach((P,te)=>{let ye=Math.sin(fe*P.freq+P.phase);P.obj.scale.setScalar(Math.max(.01,P.baseScale*Pt)),P.obj.position.y=Fe(P.basePos.y+.9,P.basePos.y,ke)+ye*P.ampY,P.obj.position.x=P.basePos.x+Math.sin(fe*.35+te*1.7)*.22,P.obj.rotation.z=Math.sin(fe*.55+P.phase)*P.rotAmp}),Me.forEach((P,te)=>{P.rotation.z+=J*(te===0?9.5:13)*kt}),Se.forEach(P=>{let te=Math.sin(fe*5.8+P.phase)*.52;P.wingL&&(P.wingL.rotation.z=te),P.wingR&&(P.wingR.rotation.z=-te),P.obj.scale.setScalar(Math.max(.01,P.baseScale*Pt)),P.obj.position.y=Fe(P.basePos.y+.8,P.basePos.y,ke)+Math.sin(fe*1.4+P.phase)*.2,P.obj.position.x=P.basePos.x+Math.cos(fe*.45+P.phase)*.36,P.obj.rotation.y=P.baseRotY+Math.sin(fe*.45+P.phase)*.14})}let vi=ue>.002&&Ke>90&&(at.sky??at.atmosphere)>.01;tt.update(vi,at.sky??at.atmosphere,fe,kt);let Ds=qe(ue*1.25,0,1);if(S.forEach(ke=>{ke.mat.emissiveIntensity=Fe(ke.day,ke.night,De)*Math.max(.2,Ds)}),Xe>0){Xe=Math.max(0,Xe-J),Ge.visible=!0,He.opacity=Math.min(.85,Xe*1);for(let ke=0;ke<he;ke++)we[ke*3]+=me[ke*3]*J,we[ke*3+1]+=me[ke*3+1]*J,we[ke*3+2]+=me[ke*3+2]*J;Ce.attributes.position.needsUpdate=!0}else Ge.visible=!1}}}var ul=new U(.6614,-.7466,.0719).normalize(),dv=[{glyph:"\u264C",glyphPos:[-.56,.66],glyphColor:"#f7d282",x:-5.75,y:3.1,z:-14,s:1.24,hero:!0,lineColor:16107636,starColor:16775396,pts:[[-1.62,-.74,1.28],[-.98,.04,1.06],[-.66,-.46,.9],[-.78,-.92,.74],[-.46,-1.32,.78],[.24,.42,1.18],[.68,.24,.8],[.88,-.2,1.34],[.14,.82,.84],[.58,1.26,1.04],[1.36,1.56,.76],[1.32,1.12,.68],[.94,1.02,.72]],edges:[[0,1],[1,5],[5,6],[6,7],[7,2],[2,0],[2,3],[3,4],[5,8],[8,9],[9,10],[10,11],[11,12],[12,9]]},{glyph:"\u264E",glyphPos:[-.08,-.02],glyphColor:"#f5c28e",x:6.15,y:2.95,z:-14,s:1.22,hero:!0,lineColor:15906950,starColor:16774888,pts:[[.02,1.2,1.34],[1.06,.48,1.18],[-.54,.46,.84],[-1.12,.16,1.06],[-1.4,.48,.72],[.72,-.48,1.14],[-.22,-.84,.92],[-.32,-1.2,.74]],edges:[[0,1],[0,2],[2,3],[3,4],[0,5],[1,5],[5,6],[6,7]]},{x:-11.4,y:3.95,z:-13,s:.82,hero:!1,lineColor:8237800,starColor:14480127,pts:[[-1.35,.25,.92],[-.45,.05,1.18],[.42,.35,.96],[1.15,-.25,.84],[-.85,-.58,.88]],edges:[[0,1],[1,2],[2,3],[1,4]]},{x:-10.8,y:1.35,z:-13.6,s:.76,hero:!1,lineColor:7513822,starColor:13954815,pts:[[-.95,.45,.96],[-.25,.75,1.08],[.55,.38,.92],[.15,-.42,1.02],[-.68,-.52,.86],[.95,-.25,.82]],edges:[[0,1],[1,2],[2,3],[3,4],[4,0],[2,5]]},{x:11.4,y:4,z:-13,s:.8,hero:!1,lineColor:8237800,starColor:14480127,pts:[[-.85,.55,.92],[-.08,.12,1.2],[.82,.62,1.06],[.18,-.68,.92],[.95,-.45,.84]],edges:[[0,1],[1,2],[1,3],[3,4]]},{x:10.9,y:1.45,z:-13.6,s:.76,hero:!1,lineColor:7513822,starColor:13954815,pts:[[-.92,-.42,.88],[-.28,.12,.96],[.26,-.06,1.16],[.76,.52,.94],[1.15,.22,.82],[.55,-.68,.86]],edges:[[0,1],[1,2],[2,3],[3,4],[2,5]]},{x:-16,y:2.85,z:.8,s:.92,hero:!1,lineColor:8697580,starColor:15004927,pts:[[-1.05,-.38,.96],[-.15,.22,1.24],[.88,.62,1.05],[.35,-.42,.94],[-.22,-.88,.85]],edges:[[0,1],[1,2],[1,3],[3,4],[0,3]]},{x:16,y:2.95,z:.8,s:.92,hero:!1,lineColor:8697580,starColor:15004927,pts:[[-1.08,.32,1.02],[-.28,.58,1.2],[.42,.12,.98],[1.05,-.35,.9],[.22,-.72,.92]],edges:[[0,1],[1,2],[2,3],[2,4]]},{x:-6.2,y:3.15,z:14.4,s:.92,hero:!1,lineColor:8960238,starColor:15136255,pts:[[-1.02,.28,.98],[-.22,.65,1.22],[.48,.16,1.04],[1.08,-.28,.88],[.12,-.58,.92]],edges:[[0,1],[1,2],[2,3],[1,4],[4,2]]},{x:6.4,y:3.05,z:14.4,s:.92,hero:!1,lineColor:8960238,starColor:15136255,pts:[[-.92,-.28,.94],[-.18,.56,1.24],[.62,.42,1.06],[.92,-.36,.92],[-.08,-.74,.88]],edges:[[0,1],[1,2],[2,3],[3,0],[0,4]]}];function fv(){if(typeof document>"u")return null;let i=256,e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=i*.5,s=i*.5,o=t.createRadialGradient(n,s,0,n,s,n*.72);o.addColorStop(0,"rgba(255,255,252,0.88)"),o.addColorStop(.14,"rgba(255,244,218,0.44)"),o.addColorStop(.38,"rgba(204,224,255,0.11)"),o.addColorStop(1,"rgba(0,0,0,0.0)"),t.fillStyle=o,t.fillRect(0,0,i,i);let r=n*.95,a=n*.86,l=n*.095;t.beginPath(),t.moveTo(n,s-r),t.quadraticCurveTo(n+l,s-l,n+a,s),t.quadraticCurveTo(n+l,s+l,n,s+r),t.quadraticCurveTo(n-l,s+l,n-a,s),t.quadraticCurveTo(n-l,s-l,n,s-r),t.closePath();let c=t.createRadialGradient(n,s,0,n,s,r);c.addColorStop(0,"rgba(255,255,255,1.0)"),c.addColorStop(.24,"rgba(255,252,244,0.98)"),c.addColorStop(.68,"rgba(255,238,205,0.72)"),c.addColorStop(1,"rgba(255,230,192,0.0)"),t.fillStyle=c,t.fill();let h=t.createRadialGradient(n,s,0,n,s,n*.16);h.addColorStop(0,"rgba(255,255,255,1.0)"),h.addColorStop(.55,"rgba(255,254,248,0.92)"),h.addColorStop(1,"rgba(255,250,235,0.0)"),t.fillStyle=h,t.beginPath(),t.arc(n,s,n*.16,0,Math.PI*2),t.fill();let u=new qn(e);return u.colorSpace=Nt,u}function pv(i,e="#f8dc9e"){if(typeof document>"u")return null;let t=256,n=document.createElement("canvas");n.width=n.height=t;let s=n.getContext("2d");s.clearRect(0,0,t,t),s.textAlign="center",s.textBaseline="middle";let o=`${i}\uFE0E`;s.font='300 132px "Segoe UI Symbol", "Apple Symbols", "Cambria Math", Georgia, serif',s.shadowColor=e,s.shadowBlur=22,s.fillStyle=e,s.globalAlpha=.88,s.fillText(o,t*.5,t*.52),s.shadowBlur=6,s.fillStyle="#fff9ee",s.globalAlpha=.96,s.fillText(o,t*.5,t*.52);let r=new qn(n);return r.colorSpace=Nt,r}function mv(){let i=new et(42,64,48),e={uTime:{value:0},uOpacity:{value:0},uMwNormal:{value:ul.clone()}},t=new bt({uniforms:e,side:$t,transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uOpacity;
      uniform vec3 uMwNormal;
      varying vec3 vDir;

      // sRGB -> Linear\uFF08\u4E58\u4EE5 1.08 \u8F7B\u5EA6\u8865\u507F\u6E32\u67D3\u5668 exposure=0.94\uFF0C\u7CBE\u786E\u5BF9\u9F50\u65B9\u6848 B \u91C7\u6837\u8272\u677F\uFF09
      vec3 toLin(vec3 srgb) {
        return pow(max(srgb, vec3(0.0)), vec3(2.2)) * 1.08;
      }

      float hash31(vec3 p) {
        p = fract(p * 0.1031);
        p += dot(p, p.yzx + 33.33);
        return fract((p.x + p.y) * p.z);
      }

      // \u5E73\u6ED1\u4E09\u7EBF\u6027\u503C\u566A\u58F0\uFF08\u65E0\u952F\u9F7F\u65B9\u5757\uFF0C\u9002\u914D\u7403\u9762\u4EFB\u610F 360\xB0 \u65E0\u7F1D\u91C7\u6837\uFF09
      float noise3(vec3 p) {
        vec3 i = floor(p);
        vec3 f = fract(p);
        vec3 u = f * f * (3.0 - 2.0 * f);
        float n000 = hash31(i + vec3(0.0, 0.0, 0.0));
        float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
        float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
        float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
        float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
        float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
        float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
        float n111 = hash31(i + vec3(1.0, 1.0, 1.0));
        return mix(
          mix(mix(n000, n100, u.x), mix(n010, n110, u.x), u.y),
          mix(mix(n001, n101, u.x), mix(n011, n111, u.x), u.y),
          u.z
        );
      }

      // 5 \u5C42\u5206\u5F62\u5E03\u6717\u8FD0\u52A8\uFF08\u6784\u9020\u6C34\u5F69\u82B1\u6930\u83DC\u4E91\u56E2\u4E0E\u6D41\u6DCC\u6655\u8FB9\uFF09
      float fbm3(vec3 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 5; i++) {
          v += a * noise3(p);
          p = p * 2.06 + vec3(3.1, 1.7, 2.3);
          a *= 0.5;
        }
        return v;
      }

      // 4 \u5C42\u810A\u72B6\u5206\u5F62\uFF08\u6784\u9020\u94F6\u6CB3\u4E2D\u592E\u4E1D\u72B6\u6697\u5C18\u88C2\u9699 Great Rift\uFF09
      float ridged3(vec3 p) {
        float v = 0.0;
        float a = 0.52;
        for (int i = 0; i < 4; i++) {
          float n = 1.0 - abs(noise3(p) * 2.0 - 1.0);
          v += a * n * n;
          p = p * 2.12 + vec3(1.9, 4.3, -2.7);
          a *= 0.48;
        }
        return v;
      }

      void main() {
        vec3 d = normalize(vDir);

        // 1. \u94F6\u6CB3\u6B63\u4EA4 3D \u5C40\u90E8\u57FA\u5E95\uFF1A\u8BA9\u4E91\u6591\u987A\u7740\u94F6\u6CB3\u6CB3\u6D41\u659C\u5411\u6D41\u52A8\u3001\u6A2A\u5411\u7EC6\u817B\u8D77\u4F0F
        vec3 mwN = normalize(uMwNormal);
        vec3 mwU = normalize(cross(vec3(0.0, 0.0, 1.0), mwN));
        vec3 mwV = normalize(cross(mwN, mwU));
        float gDist = dot(d, mwN);
        vec3 flowCoord = vec3(dot(d, mwU) * 3.1, gDist * 5.2, dot(d, mwV) * 3.1);

        // 2. \u6DF1\u666E\u9C81\u58EB\u84DD -> \u5348\u591C\u975B\u84DD\u6E7F\u753B\u6CD5\u6C34\u5F69\u5929\u5E55\u57FA\u5E95\uFF08\u538B\u6DF1\u7EA6 20%\uFF0C\u589E\u5F3A\u661F\u94BB\u4E0E\u94F6\u6CB3\u6697\u88C2\u9699\u620F\u5267\u53CD\u5DEE\uFF09
        float skyGrad = smoothstep(-0.28, 0.20, d.y);
        vec3 cHorizon = toLin(vec3(0.098, 0.148, 0.268));
        vec3 cMidVoid = toLin(vec3(0.058, 0.096, 0.198));
        vec3 cZenith  = toLin(vec3(0.028, 0.050, 0.122));
        vec3 skyBase = mix(cHorizon, cMidVoid, smoothstep(0.0, 0.50, skyGrad));
        skyBase = mix(skyBase, cZenith, smoothstep(0.42, 1.0, skyGrad));

        // \u67D4\u548C\u5168\u5929\u7A7A\u6E7F\u753B\u6CD5\u975B\u84DD\u6C34\u75D5\uFF08\u7834\u9664\u6570\u7801\u7EAF\u8272\u6B7B\u677F\u611F\uFF0C\u5DE6\u53F3\u6697\u57DF\u4FDD\u7559\u68C9\u7EB8\u6C34\u5F69\u900F\u6C14\u611F\uFF09
        float skyWash = fbm3(d * 3.4 + vec3(1.2, -0.7, 2.4));
        float skyWashFine = fbm3(d * 7.8 + vec3(skyWash * 1.1));
        vec3 washTint = mix(toLin(vec3(0.054, 0.086, 0.182)), toLin(vec3(0.138, 0.194, 0.324)), skyWash);
        skyBase = mix(skyBase, washTint, 0.38) * (0.90 + 0.18 * skyWashFine);

        // 3. \u53CC\u91CD\u57DF\u626D\u66F2\u6C34\u5F69\u94F6\u6CB3\u82B1\u56E2\uFF08\u907F\u514D\u5E73\u6ED1\u96FE\u5E26\uFF0C\u5448\u73B0\u771F\u5B9E\u6C34\u5F69\u6655\u5F00\u4E0E\u82B1\u74E3\u8FB9\u754C\uFF09
        vec3 drift = vec3(uTime * 0.0022, -uTime * 0.0014, 0.0);
        float w1 = fbm3(flowCoord * 0.94 + drift);
        float w2 = fbm3(flowCoord * 1.72 + vec3(w1 * 1.80, -w1 * 1.50, w1 * 1.18));
        float fineCloud = fbm3(flowCoord * 3.65 + vec3(w2 * 1.35, w1 * 0.88, -w2 * 0.98));

        float distW = gDist + (w1 - 0.5) * 0.145 + (w2 - 0.5) * 0.070;

        // \u7CBE\u51C6\u6536\u675F\u94F6\u6CB3\u6CB3\u5BBD\uFF1A\u5DE6\u53F3 |distW|\u22480.18..0.22 \u5904\u5E72\u51C0\u56DE\u843D\u81F3\u6DF1\u666E\u9C81\u58EB\u84DD\uFF0C\u7EDD\u4E0D\u51B2\u6DE1\u72EE\u5B50\u5EA7/\u5929\u79E4\u5EA7
        float bandOuter = exp(-distW * distW * 40.0);
        float bandMid   = exp(-distW * distW * 106.0);
        float bandCore  = exp(-distW * distW * 275.0);

        // \u6C34\u5F69\u82B1\u56E2\u906E\u7F69 + \u989C\u6599\u8FB9\u7F18\u6C89\u6DC0\uFF08backrun\uFF1A\u6C34\u5F69\u6E7F\u8FB9\u8272\u7D20\u7565\u5FAE\u5806\u79EF\u5F62\u6210\u624B\u7ED8\u8F6E\u5ED3\uFF09
        float cloudField = w2 * 0.60 + fineCloud * 0.40;
        float bloomLobe = smoothstep(0.31, 0.69, cloudField);
        float bloomRim  = bloomLobe * (1.0 - bloomLobe) * 4.0;

        // 4. \u65B9\u6848 B \u4E94\u8272\u6C34\u5F69\u661F\u6CB3\u8272\u677F\uFF08\u6309\u533A\u57DF\u72EC\u7ACB\u566A\u58F0\u5206\u5757\uFF0C\u5448\u73B0\u51FA\u9752\u7EFF\u3001\u5170\u7D2B\u3001\u70DF\u7C89\u4E0E\u5976\u6CB9\u91D1\u4EA4\u7EC7\uFF09
        vec3 cOuterIndigo = toLin(vec3(0.21, 0.22, 0.44));
        vec3 cOrchid      = toLin(vec3(0.47, 0.33, 0.66));
        vec3 cDustyRose   = toLin(vec3(0.68, 0.31, 0.50));
        vec3 cTeal        = toLin(vec3(0.20, 0.64, 0.68));
        vec3 cCreamGold   = toLin(vec3(0.86, 0.74, 0.57));
        vec3 cRiftDark    = toLin(vec3(0.050, 0.064, 0.155));
        vec3 cEdgePool    = toLin(vec3(0.12, 0.11, 0.29));

        float tealPatch = smoothstep(0.38, 0.72, fbm3(flowCoord * 1.22 + vec3(2.8, -0.9, 1.4)));
        float rosePatch = smoothstep(0.42, 0.74, fbm3(flowCoord * 1.28 + vec3(-3.3, 1.4, 2.7)));
        float goldPocket = smoothstep(0.50, 0.78, fbm3(flowCoord * 1.92 + vec3(0.7, 2.9, -1.6)));

        vec3 nebCol = mix(cOuterIndigo, cOrchid, smoothstep(0.20, 0.70, bloomLobe));
        nebCol = mix(nebCol, cTeal, tealPatch * 0.80);
        nebCol = mix(nebCol, cDustyRose, rosePatch * 0.68);
        // \u5976\u6CB9\u6696\u91D1\u4EC5\u70B9\u7F00\u4E8E\u94F6\u6CB3\u6838\u5FC3\u5C40\u90E8\u5149\u888B\uFF0C\u62D2\u7EDD\u5927\u9762\u79EF\u53D1\u9EC4\u53D1\u7070
        nebCol = mix(nebCol, cCreamGold, bandCore * goldPocket * 0.90);

        // \u6C34\u5F69\u6655\u8FB9\u989C\u6599\u6C89\u6DC0\u538B\u6697\uFF0C\u52FE\u51FA\u6709\u673A\u6E7F\u753B\u6CD5\u5C42\u6B21
        nebCol = mix(nebCol, cEdgePool, bloomRim * 0.34);

        // 5. \u94F6\u6CB3\u4E2D\u810A\u7FBD\u6BDB\u72B6\u5B87\u5B99\u6697\u5C18\u88C2\u9699\uFF08Great Rift\uFF09\uFF0C\u52A0\u6DF1\u52A0\u5BBD\u62C9\u51FA\u53C2\u8003\u56FE\u7EA7\u6697\u8109\u5BF9\u6BD4
        float riftNoise = ridged3(flowCoord * 2.45 + vec3(w1 * 1.25, 3.6, -2.2));
        float darkRift = smoothstep(0.42, 0.80, riftNoise) * exp(-distW * distW * 105.0);

        float nebAlpha = clamp(
          bandOuter * (0.22 + bloomLobe * 0.66) + bandMid * (0.30 + fineCloud * 0.56),
          0.0,
          0.95
        );

        vec3 col = mix(skyBase, skyBase * 0.32 + nebCol, nebAlpha);
        // \u538B\u5165\u6697\u5C18\u88C2\u9699\uFF08\u6DF1\u975B\u6697\u8109\u800C\u975E\u6B7B\u9ED1\uFF09
        col = mix(col, cRiftDark, darkRift * 0.88);
        // \u6838\u5FC3\u6781\u7EC6\u5FAE\u5C40\u90E8\u63D0\u4EAE\uFF08\u4FDD\u6301\u514B\u5236\uFF0C\u4E0D\u89E6\u53D1\u5927\u9762\u79EF\u8FC7\u66DD\u6CDB\u767D\uFF09
        col += cCreamGold * (bandCore * goldPocket * (1.0 - darkRift * 0.88) * 0.28);

        // 6. \u7EC6\u817B\u51B7\u538B\u6C34\u5F69\u7EB8\u7EB9\u9897\u7C92\uFF08\u5168 3D \u5E73\u6ED1\u566A\u58F0\uFF0C\u5728\u661F\u4E91\u989C\u6599\u533A\u66F4\u5BCC\u624B\u611F\uFF0C\u96F6\u65B9\u5F62\u566A\u70B9\uFF09
        float paper = (noise3(d * 115.0) * 0.62 + noise3(d * 215.0) * 0.38 - 0.5);
        col += paper * mix(0.0045, 0.011, nebAlpha);

        // \u6781\u4F4E\u5730\u5E73\u7EBF\u4E0B\u5E73\u6ED1\u6C89\u5165\u6DF1\u5348\u591C\u666E\u9C81\u58EB\u84DD\uFF0C\u4FDD\u7559\u5B8C\u6574 alpha\uFF08360\xB0 \u73AF\u7ED5\u96F6\u900F\u660E\u63A5\u7F1D\uFF09
        float deepSub = smoothstep(-0.52, -0.24, d.y);
        col = mix(toLin(vec3(0.036, 0.062, 0.145)), col, deepSub);

        gl_FragColor = vec4(max(col, vec3(0.0)), uOpacity);
        #include <colorspace_fragment>
      }
    `});return{mesh:new C(i,t),uniforms:e}}function gv(i,e,t=.092,n=1.56){let s=[],o=[],r=[],a=0;for(let[u,d]of e){let f=d[0]-u[0],m=d[1]-u[1],_=Math.hypot(f,m)+1e-6,y=-m/_*t,p=f/_*t;s.push(u[0]-y,u[1]-p,0,u[0]+y,u[1]+p,0,d[0]+y,d[1]+p,0,d[0]-y,d[1]-p,0),o.push(0,0,0,1,1,1,1,0),r.push(a,a+1,a+2,a,a+2,a+3),a+=4}let l=new it;l.setAttribute("position",new rt(s,3)),l.setAttribute("uv",new rt(o,2)),l.setIndex(r);let c={uColor:{value:new ve(i)},uOpacity:{value:0},uBoost:{value:n}},h=new bt({uniforms:c,transparent:!0,depthWrite:!1,blending:Gt,toneMapped:!1,side:xt,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform float uBoost;
      varying vec2 vUv;
      void main() {
        float across = abs(vUv.y - 0.5) * 2.0;
        // \u7EA4\u7EC6\u8FDE\u7EED\u7684\u9488\u5C16\u9999\u69DF\u91D1\u4E1D\u82AF + \u6E29\u67D4\u6696\u91D1\u5FAE\u6655\uFF08\u4FDD\u7559\u7EAF\u6B63\u70EB\u91D1\u6696\u5EA6\u4E0D\u8FC7\u5EA6\u6F02\u767D\uFF09
        float core = exp(-across * across * 26.0);
        float halo = exp(-across * across * 4.4);
        // \u7AEF\u70B9\u5FAE\u6536\u53E3\u81EA\u7136\u878D\u5165\u56DB\u89D2\u661F\u94BB\u4E2D\u5FC3
        float endFade = smoothstep(0.0, 0.06, vUv.x) * smoothstep(1.0, 0.94, vUv.x);
        vec3 col = mix(uColor, vec3(1.0, 0.975, 0.89), core * 0.52) * uBoost;
        float a = (core * 0.96 + halo * 0.30) * endFade * uOpacity;
        gl_FragColor = vec4(col * a, a);
      }
    `});return{mesh:new C(l,h),uniforms:c}}function yv(i,e,t){let n=new Mt(e,t);n.translate(e*.5,0,0);let s={uColor:{value:new ve(i)},uOpacity:{value:0}},o=new bt({uniforms:s,transparent:!0,depthWrite:!1,blending:Gt,toneMapped:!1,side:xt,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uOpacity;
      varying vec2 vUv;
      void main() {
        // \u6781\u7EC6\u4E1D\u6ED1\u957F\u9525\u62D6\u5C3E\uFF08\u6CBF vUv.x: 0 \u5F57\u5934 -> 1 \u5C3E\u5C16\uFF09
        float tail = pow(max(0.0, 1.0 - vUv.x), 2.15);
        float y = abs(vUv.y - 0.5) * 2.0;
        float halfThick = mix(0.18, 0.018, pow(vUv.x, 0.75));
        float beamCore = exp(-(y * y) / (halfThick * halfThick * 0.32 + 1e-4));
        float beamHalo = exp(-(y * y) / (halfThick * halfThick * 2.4 + 1e-4));

        // \u5F57\u5934\u9488\u5C16\u4EAE\u6838 + \u5FAE\u56DB\u8292\u661F\u8292\uFF08\u63D0\u5347\u5934\u90E8\u5B9D\u77F3\u4EAE\u5EA6\uFF0C\u8BA9\u4E1D\u6ED1\u5C3E\u8FF9\u66F4\u6709\u89C6\u89C9\u5F15\u5BFC\u529B\uFF09
        vec2 hp = vec2((vUv.x - 0.028) * 13.5, (vUv.y - 0.5) * 2.3);
        float headCore = exp(-dot(hp, hp) * 11.5);
        float headGlint = exp(-abs(hp.x) * 9.0 - abs(hp.y) * 2.0) * 0.55 + exp(-abs(hp.y) * 9.0 - abs(hp.x) * 2.0) * 0.55;
        float head = clamp(headCore * 1.85 + headGlint * exp(-dot(hp, hp) * 2.2), 0.0, 1.9);

        float a = (beamCore * tail * 1.08 + beamHalo * tail * 0.38 + head) * uOpacity;
        vec3 col = mix(uColor, vec3(1.0, 0.995, 0.95), clamp(head * 0.85 + beamCore * tail * 0.44, 0.0, 1.0)) * 1.42;
        gl_FragColor = vec4(col * a, min(a, 1.0));
      }
    `}),r=new C(n,o);return r.visible=!1,{mesh:r,uniforms:s}}function wp(i,e,t){let n=new Re;n.name="zodiac-celestial-sky",n.visible=!1,t(n),i.add(n);let s=fv()||e,o=typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1,r=mv();r.mesh.renderOrder=-10,n.add(r.mesh);let a=1500,l=new Float32Array(a*3),c=new Float32Array(a*3),h=new Float32Array(a),u=new Float32Array(a),d=20261223,f=()=>(d=d*1664525+1013904223>>>0,d/4294967296),m=[new ve(16775920),new ve(14085887),new ve(16572590),new ve(15325439)],_=[new ve(16776694),new ve(10941183),new ve(16770744),new ve(16176383)],y=new U(0,0,1).cross(ul).normalize(),p=new U().crossVectors(ul,y).normalize(),E=new U;for(let H=0;H<a;H++){let V=H<Math.floor(a*.45),N=H<16||H>=675&&H<697;if(V){let ae=0;do{let ce=f()*Math.PI*2,ne=(f()+f()+f()-1.5)*.16;E.copy(y).multiplyScalar(Math.cos(ce)).addScaledVector(p,Math.sin(ce)).addScaledVector(ul,ne).normalize(),ae++}while(E.y<-.34&&ae<8)}else{let ae=f()*Math.PI*2,ce=-.34+f()*1.32,ne=Math.sqrt(Math.max(0,1-ce*ce));E.set(ne*Math.cos(ae),ce,ne*Math.sin(ae))}let Q=32+f()*7;l[H*3]=E.x*Q,l[H*3+1]=E.y*Q,l[H*3+2]=E.z*Q;let W=V?_:m,Z=N&&V?H%2===0?_[1]:_[2]:W[Math.floor(f()*W.length)];c[H*3]=Z.r,c[H*3+1]=Z.g,c[H*3+2]=Z.b,N?h[H]=1.05+f()*.65:V?h[H]=.14+Math.pow(f(),2.6)*.34:h[H]=.16+Math.pow(f(),2.4)*.38,u[H]=f()*Math.PI*2}[{x:-1.4,y:1.5,z:-26,col:10810623,size:1.75},{x:.4,y:3.1,z:-26.5,col:16775132,size:1.85},{x:2.1,y:4.9,z:-25.8,col:10416383,size:1.95},{x:1.5,y:2,z:-26.2,col:16770222,size:1.55},{x:-3.2,y:-.2,z:-26.4,col:16771258,size:1.6},{x:3.8,y:6.4,z:-25.5,col:11990271,size:1.65},{x:-.6,y:5.3,z:-26.8,col:16775654,size:1.45}].forEach((H,V)=>{let N=a-1-V;l[N*3]=H.x,l[N*3+1]=H.y,l[N*3+2]=H.z;let Q=new ve(H.col);c[N*3]=Q.r,c[N*3+1]=Q.g,c[N*3+2]=Q.b,h[N]=H.size,u[N]=V*1.15});let g=new it;g.setAttribute("position",new ct(l,3)),g.setAttribute("aColor",new ct(c,3)),g.setAttribute("aSize",new ct(h,1)),g.setAttribute("aPhase",new ct(u,1));let w={uTime:{value:0},uOpacity:{value:0},uMap:{value:s},uPixelRatio:{value:o}},S=new bt({uniforms:w,transparent:!0,depthWrite:!1,blending:Gt,toneMapped:!1,vertexShader:`
      attribute vec3 aColor;
      attribute float aSize;
      attribute float aPhase;
      uniform float uTime;
      uniform float uPixelRatio;
      varying vec3 vColor;
      varying float vTwinkle;
      void main() {
        vColor = aColor;
        vTwinkle = 0.48 + 0.52 * sin(uTime * (1.1 + fract(aPhase * 2.9) * 1.8) + aPhase);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = clamp(aSize * 500.0 * uPixelRatio / max(1.0, -mv.z), 1.8, 34.0);
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      uniform sampler2D uMap;
      uniform float uOpacity;
      varying vec3 vColor;
      varying float vTwinkle;
      void main() {
        vec4 tex = texture2D(uMap, gl_PointCoord);
        float a = tex.a * vTwinkle * uOpacity;
        if (a < 0.01) discard;
        gl_FragColor = vec4(vColor * tex.rgb * a * 1.18, a);
      }
    `}),T=new sn(g,S);T.renderOrder=-5,n.add(T);let R=[],b=[],M=[];dv.forEach(H=>{let V=new Re;V.position.set(H.x,H.y,H.z),V.lookAt(0,H.y*.45,0);let N=H.edges.map(([v,A])=>[[H.pts[v][0]*H.s,H.pts[v][1]*H.s],[H.pts[A][0]*H.s,H.pts[A][1]*H.s]]),Q=gv(H.lineColor,N,H.hero?.078:.052,H.hero?1.42:1.05);Q.mesh.renderOrder=-2,V.add(Q.mesh),R.push({u:Q.uniforms,hero:!!H.hero});let W=H.pts.length,Z=new Float32Array(W*3),ae=new Float32Array(W),ce=new Float32Array(W);H.pts.forEach(([v,A,B=1],G)=>{Z[G*3]=v*H.s,Z[G*3+1]=A*H.s,Z[G*3+2]=.03,ae[G]=(H.hero?1.14:.68)*B,ce[G]=G*1.53+H.x*.3});let ne=new it;ne.setAttribute("position",new ct(Z,3)),ne.setAttribute("aSize",new ct(ae,1)),ne.setAttribute("aPhase",new ct(ce,1));let pe={uTime:{value:0},uOpacity:{value:0},uColor:{value:new ve(H.starColor)},uMap:{value:s},uPixelRatio:{value:o},uBoost:{value:H.hero?1.52:1.08}},X=new bt({uniforms:pe,transparent:!0,depthWrite:!1,blending:Gt,toneMapped:!1,vertexShader:`
        attribute float aSize;
        attribute float aPhase;
        uniform float uTime;
        uniform float uPixelRatio;
        varying float vTwinkle;
        void main() {
          vTwinkle = 0.84 + 0.16 * sin(uTime * 2.0 + aPhase);
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = clamp(aSize * 545.0 * uPixelRatio / max(1.0, -mv.z), 8.0, 38.0);
          gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        uniform sampler2D uMap;
        uniform vec3 uColor;
        uniform float uOpacity;
        uniform float uBoost;
        varying float vTwinkle;
        void main() {
          vec4 tex = texture2D(uMap, gl_PointCoord);
          float a = tex.a * vTwinkle * uOpacity;
          if (a < 0.01) discard;
          gl_FragColor = vec4(uColor * tex.rgb * a * uBoost, a);
        }
      `}),oe=new sn(ne,X);if(oe.renderOrder=-1,V.add(oe),b.push({u:pe,hero:!!H.hero}),H.glyph){let v=pv(H.glyph,H.glyphColor);if(v){let A=new Yn({map:v,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,fog:!1}),B=new hi(A);B.position.set(H.glyphPos[0]*H.s,H.glyphPos[1]*H.s,.06),B.scale.set(1.36,1.36,1),B.renderOrder=0,V.add(B),M.push({mat:A,hero:!!H.hero})}}n.add(V)});let O=[{startX:-7.8,startY:3.15,vx:-3.2,vy:-1.55,z:-13.8,col:9368319,len:3.5,w:.3,dur:3,period:4.4,phase:.9},{startX:2.6,startY:4.45,vx:-3.4,vy:-1.6,z:-13.8,col:16769180,len:3.6,w:.29,dur:3.1,period:4.6,phase:2.1},{startX:11,startY:3.05,vx:-3.1,vy:-1.45,z:-13.6,col:16768162,len:3.3,w:.28,dur:3,period:4.5,phase:1.7},{startX:-14.8,startY:3.65,vx:.6,vy:-1.45,vz:3.1,z:-1.2,col:10154239,len:3.4,w:.29,dur:3,period:4.6,phase:1.5,side:!0},{startX:7.4,startY:3.75,vx:3.2,vy:-1.48,z:13.8,col:16769704,len:3.4,w:.29,dur:3,period:4.7,phase:2.7}].map(H=>{let V=yv(H.col,H.len,H.w);return H.side?(V.mesh.rotation.y=Math.PI*.5,V.mesh.rotation.z=Math.atan2(-H.vy,Math.hypot(H.vx,H.vz||0))):(V.mesh.rotation.z=Math.atan2(-H.vy,-H.vx),H.z>0&&(V.mesh.rotation.y=Math.PI)),V.mesh.renderOrder=1,n.add(V.mesh),{...H,...V}}),F={opacity:0};return{skyRoot:n,flareTex:s,update(H,V,N){n.visible=H,H&&(r.uniforms.uTime.value=N,r.uniforms.uOpacity.value=V,w.uTime.value=N,w.uOpacity.value=V*.96,R.forEach((Q,W)=>{let Z=.9+Math.sin(N*1.45+W*1.2)*.1;Q.u.uOpacity.value=V*(Q.hero?.95:.54)*Z}),b.forEach(Q=>{Q.u.uTime.value=N,Q.u.uOpacity.value=V*(Q.hero?1:.64)}),M.forEach((Q,W)=>{Q.mat.opacity=V*(Q.hero?.96:.62)*(.92+Math.sin(N*1.3+W)*.08)}),O.forEach(Q=>{let W=(N+Q.phase)%Q.period;if(W<Q.dur){let Z=W/Q.dur,ae=Q.vz||0;Q.mesh.position.set(Q.startX+Q.vx*Z,Q.startY+Q.vy*Z,Q.z+ae*Z);let ce=Math.sin(Math.pow(Z,.85)*Math.PI);Q.uniforms.uOpacity.value=V*ce*.96,Q.mesh.visible=!0}else Q.mesh.visible=!1}))},haloRing:{rotation:{z:0}},haloRingMat:F,hsMat:F,lineMats:[],starMats:[],nebulaMats:[],meteors:[]}}function di(i,e,t=.72,n=2.8){let s=new Set;i.traverse(o=>{if(!o.isMesh||!o.material)return;let r=o.material;if(s.has(r.uuid))return;let a=r.name||"";if(a.includes("WindowGlow")||a.includes("Bulb")||a.includes("StarGlow")||a.includes("CyanGlow")||a.includes("RibbonGlow")){s.add(r.uuid);let l=a.includes("StarGlow")||a.includes("CyanGlow"),c=a.includes("RibbonGlow");e.push({mat:r,day:l?1.65:c?.16:t,night:l?3.6:c?.34:n})}})}function br(i){let e=qe(i,0,1);return 1-Math.pow(1-e,3)}function _v(i,e,t){let n=new Re;n.name="zodiac-pond-constellation",n.position.set(-3.05,.161,2.05),n.visible=!1,t(n);let s=[[-.78,-.22],[-.42,.08],[-.14,-.18],[.18,.14],[.58,-.05],[.84,.24],[-.52,.38],[.02,.42],[.46,.36]],o=[[0,1],[1,2],[2,3],[3,4],[4,5],[1,6],[6,7],[7,3],[7,8],[8,4]],r=[];for(let[d,f]of o)r.push(s[d][0],0,s[d][1],s[f][0],0,s[f][1]);let a=new it;a.setAttribute("position",new rt(r,3));let l=new Ut({color:14676735,transparent:!0,opacity:0,blending:Gt,depthWrite:!1});n.add(new Xt(a,l));let c=[];for(let[d,f]of s)c.push(d,.004,f);let h=new it;h.setAttribute("position",new rt(c,3));let u=new En({color:16773822,map:e,size:.44,transparent:!0,opacity:0,blending:Gt,depthWrite:!1});return n.add(new sn(h,u)),i.add(n),{grp:n,lineMat:l,ptMat:u}}function Tp(i){let{zodAssets:e,leftTerrain:t,rightTerrain:n,rightArch:s,leftArch:o,leftKinetic:r,rightKinetic:a,fxRoot:l,treeResult:c,cottagesResult:h,marketResult:u,carouselResult:d,windmillResult:f,trackCurve:m,EXPLODED_LAYERS:_,glowHaloMap:y,bookCoverMat:p,markIgnore:E}=i;if(!e)return{available:!1,setPrewarmVisible(){},update(){},getMorphWaves:()=>Mr(0)};let x=[],g=[],w=[],S=(j,_e,xe,Ie,Pe,k,I=.65)=>{if(!y||!j)return;let ie=new Yn({map:y,color:k,transparent:!0,opacity:0,blending:Gt,depthWrite:!1}),ge=new hi(ie);ge.position.set(_e,xe,Ie),ge.scale.set(Pe,Pe,1),E(ge),j.add(ge),w.push({mat:ie,baseOp:I})},T=st(e.treeCelestial,"ZOD_TreePlaza_Left"),R=st(e.treeCelestial,"ZOD_TreePlaza_Right");T&&(T.position.set(0,0,-.35),T.visible=!1,E(T),t.add(T)),R&&(R.position.set(0,0,-.35),R.visible=!1,E(R),n.add(R));let b=c?.treeSpinGroup||c?.treeWrap,M=st(e.treeCelestial,"ZOD_TreeSpiral_Root",!1);if(M&&b){M.visible=!1,E(M),di(M,x,1.15,2.8);let j=M.getObjectByName("ZOD_OrbitRing_0"),_e=M.getObjectByName("ZOD_OrbitRing_1");j&&g.push({obj:j,axis:"y",speed:.42}),_e&&g.push({obj:_e,axis:"y",speed:-.58}),b.add(M)}let D=st(e.treeCelestial,"ZOD_StarTopper_Root",!1);if(D&&b){D.position.set(0,4.02,0),D.visible=!1,E(D),di(D,x,1.55,3.6);let j=D.getObjectByName("ZOD_Top_Star"),_e=D.getObjectByName("ZOD_OrbitRing_Top0"),xe=D.getObjectByName("ZOD_OrbitRing_Top1");j&&g.push({obj:j,axis:"y",speed:.68}),_e&&g.push({obj:_e,axis:"y",speed:-.82}),xe&&g.push({obj:xe,axis:"y",speed:.52}),S(D,0,.54,0,1.15,16770202,.22),b.add(D)}let O=_v(t,y,E),F=[],H=h?.cottageNodes||[],V=["A","B","C","A"];H.forEach((j,_e)=>{let xe=V[_e%V.length],Ie=st(e.cottageKit,`ZOD_Cottage_Wall_${xe}`);if(Ie&&(Ie.visible=!1,E(Ie),di(Ie,x,.9,2.8),j.root.add(Ie),F.push({obj:Ie,baseScale:1,delay:_e*.06,mode:"scale"})),j.roofLocal){let Pe=st(e.cottageKit,`ZOD_Cottage_Roof_${xe}`);if(Pe){Pe.visible=!1,E(Pe),di(Pe,x,.9,2.8);let k=Pe.getObjectByName("ZOD_OrbitRing_CotB");k&&g.push({obj:k,axis:"y",speed:.75}),j.roofLocal.add(Pe),F.push({obj:Pe,baseScale:1,delay:.05+_e*.06,mode:"scale"})}}});let N=st(e.carouselWindmill,"ZOD_Carousel_Kit");if(N&&d?.root){N.visible=!1,E(N);let j=N.getObjectByName("ZOD_Carousel_RingGear");j&&g.push({obj:j,axis:"y",speed:.25}),d.root.add(N),F.push({obj:N,baseScale:1,delay:.06,mode:"scaleY"})}let Q=st(e.carouselWindmill,"ZOD_Carousel_Canopy",!1);if(Q&&(d?.deck||d?.root)){Q.visible=!1,E(Q),di(Q,x,1,2.8);let j=Q.getObjectByName("ZOD_Carousel_Crown");j&&g.push({obj:j,axis:"y",speed:.7}),(d.deck||d.root).add(Q),F.push({obj:Q,baseScale:1,delay:.1,mode:"scaleY"})}let W=st(e.carouselWindmill,"ZOD_Pegasus_Root",!1),Z=null,ae=null;W&&(W.position.set(-4.8,.02,-2.3),W.rotation.y=.72,W.scale.setScalar(1.32),W.visible=!1,E(W),di(W,x,1.2,3),Z=W.getObjectByName("ZOD_Peg_WingL"),ae=W.getObjectByName("ZOD_Peg_WingR"),S(W,0,.45,0,.92,9287423,.42),o.add(W),F.push({obj:W,baseScale:1.32,delay:.14,mode:"scale"}));let ce=st(e.carouselWindmill,"ZOD_Windmill_Root",!1),ne=null;ce&&(ce.position.set(6.55,.02,-3.95),ce.rotation.y=-.65,ce.scale.setScalar(.76),ce.visible=!1,E(ce),di(ce,x,.85,2.7),ne=ce.getObjectByName("ZOD_Windmill_Rotor"),s.add(ce));let pe=[];u?.marketRoot&&Array.isArray(u.poleCoords)&&u.poleCoords.forEach(([j,_e],xe)=>{let Ie=st(e.carouselWindmill,"ZOD_Market_StarPole",!1);if(!Ie)return;Ie.position.set(j,0,_e),Ie.rotation.y=j<0?.25:-.25,Ie.visible=!1,E(Ie),di(Ie,x,1.3,3.2);let Pe=Ie.getObjectByName("ZOD_PoleStar");Pe&&g.push({obj:Pe,axis:"y",speed:xe%2===0?.95:-.95}),u.marketRoot.add(Ie),pe.push({obj:Ie,delay:xe*.06})});let X=new Re;X.visible=!1;let oe=st(e.train,"ZOD_Train_Engine",!1),v=[],A=[];if(oe){X.add(oe),di(oe,x,.85,2.8);for(let xe=0;xe<6;xe++){let Ie=oe.getObjectByName(`ZOD_Train_Wheel_${xe}`);Ie&&v.push(Ie)}let j=oe.getObjectByName("ZOD_Train_Rod_L"),_e=oe.getObjectByName("ZOD_Train_Rod_R");j&&A.push(j),_e&&A.push(_e)}let B=new Re;B.visible=!1;let G=st(e.train,"ZOD_Train_Tender",!1);G&&(B.add(G),di(G,x,1.25,3.2));let q=["ZOD_Train_Coach_0","ZOD_Train_Coach_1"].map(j=>{let _e=new Re;_e.visible=!1;let xe=st(e.train,j,!1);return xe&&(_e.add(xe),di(xe,x,.85,2.7)),_e}),le=[{obj:X,offset:0},{obj:B,offset:.96},{obj:q[0],offset:2.02},{obj:q[1],offset:3.3}];le.forEach(j=>{E(j.obj),a.add(j.obj)});let $=m.getLength(),Y=wp(l,y,E),L=p?p.color.clone():null,de=new ve(991044);return{available:!0,setPrewarmVisible(j){T&&(T.visible=j),R&&(R.visible=j),M&&(M.visible=j),D&&(D.visible=j),O.grp.visible=j,F.forEach(_e=>_e.obj.visible=j),pe.forEach(_e=>_e.obj.visible=j),ce&&(ce.visible=j),le.forEach(_e=>_e.obj.visible=j),Y.skyRoot.visible=j},update(j){let{progress:_e,dt:xe,elapsed:Ie,nightFactor:Pe,speedFactor:k,openAngleDeg:I,explodedAmt:ie,trainProgress:ge,windmillAngle:Me}=j,K=Mr(_e),Se=I>=166,ee=I>20,he=_e>.002;p&&L&&p.color.copy(L).lerp(de,K.atmosphere);let we=br(K.core),me=he&&ee&&K.core>.01;if(T&&(T.visible=me,T.scale.set(Fe(.92,1,we),Math.max(.01,we),Fe(.92,1,we))),R&&(R.visible=me,R.scale.set(Fe(.92,1,we),Math.max(.01,we),Fe(.92,1,we))),M&&(M.visible=me,M.scale.set(Fe(.86,1,we),Math.max(.01,we),Fe(.86,1,we))),D){let Ae=br(K.topper);D.visible=he&&ee&&K.topper>.01,D.scale.setScalar(Math.max(.01,Ae*1.08)),D.position.y=Fe(3.75,4.02,Ae)}if(O.grp.visible=he&&ee&&K.pond>.01,O.grp.visible){let Ae=.86+Math.sin(Ie*2.2)*.14;O.lineMat.opacity=K.pond*.94*Ae,O.ptMat.opacity=K.pond*1*Ae}if(F.forEach(Ae=>{let tt=qe((K.buildings-Ae.delay)/Math.max(.08,1-Ae.delay),0,1),z=br(tt);Ae.obj.visible=he&&ee&&tt>.01,Ae.obj.visible&&(Ae.mode==="scaleY"?Ae.obj.scale.set(Ae.baseScale,Math.max(.01,Ae.baseScale*z),Ae.baseScale):Ae.obj.scale.setScalar(Math.max(.01,Ae.baseScale*z)))}),W?.visible){let Ae=Math.sin(Ie*2.4)*.16;Z&&(Z.rotation.z=Ae),ae&&(ae.rotation.z=-Ae)}if(pe.forEach(Ae=>{let tt=qe((K.market-Ae.delay)/Math.max(.1,1-Ae.delay),0,1),z=br(tt);Ae.obj.visible=he&&ee&&tt>.02,Ae.obj.visible&&Ae.obj.scale.set(1,Math.max(.01,z),1)}),ce){let Ae=qe((K.buildings-.12)/.88,0,1);ce.visible=he&&ee&&Ae>.02,ce.scale.setScalar(.76*Math.max(.01,br(Ae))),ne&&(ne.rotation.z=-Me)}let Ce=he&&K.trainZodiac>.015;le.forEach(Ae=>{let tt=((ge-Ae.offset/$)%1+1)%1,z=m.getPointAt(tt),ue=m.getTangentAt(tt),J=Se?ie>.05?z.x<0?r:a:l:z.x<0?r:a;Ae.obj.parent!==J&&J.add(Ae.obj);let fe=!Se&&Math.abs(z.x)<.98;Ae.obj.visible=I>35&&!fe&&Ce,Ae.obj.scale.setScalar(1.22*Math.max(.01,K.trainZodiac));let De=J===l?z.y+.02+ie*_[4].offsetY:z.y+.02;Ae.obj.position.set(z.x,De,z.z),Ae.obj.rotation.set(0,Math.atan2(ue.x,ue.z),0)});let He=Ie*5.2*k;v.forEach(Ae=>Ae.rotation.x=He),A.forEach(Ae=>{Ae.position.y=.14+Math.sin(He)*.04,Ae.position.z=.02+Math.cos(He)*.045});let Ge=Math.max(.2,k);g.forEach(Ae=>{Ae.obj.rotation[Ae.axis]+=xe*Ae.speed*Ge}),w.forEach((Ae,tt)=>{let z=.85+Math.sin(Ie*3.1+tt*1.9)*.15;Ae.mat.opacity=K.topper*Ae.baseOp*z});let Ne=he&&I>90&&K.sky>.01;Y.update(Ne,K.sky,Ie);let Xe=qe(_e*1.2,0,1);x.forEach(Ae=>{Ae.mat.emissiveIntensity=Fe(Ae.day,Ae.night,Pe)*Math.max(.2,Xe)})}}}var YE=Co-.34,qE=ui*.5-.34;function Sp(i,e,t,n=null,s=null,o=null){let r=i.materials,a=il(20261225),l=new Re;l.name="left-page-content";let c=new Re;c.name="right-page-content";let h=new Re;h.name="spine-vfold-content",h.position.set(0,-Oi,0),t.leftPageSurface.add(l),t.rightPageSurface.add(c),t.spineCenterGroup.add(h);let u=new Re,d=new Re,f=new Re;l.add(u,d,f);let m=new Re,_=new Re,y=new Re;c.add(m,_,y);let p=new Re;h.add(p);let E=new Re;E.name="layer-fx";let x=(Y,L,de="solid",j=[],_e=.05)=>(Y.name=L,Y.userData.clipEntity=L,Y.userData.clipCategory=de,Y.userData.clipAllowWith=j,Y.userData.clipShrink=_e,Y),g=Y=>(Y.userData.clipIgnore=!0,Y),w=[],S=(Y,L)=>{Y.traverse(de=>{de.isMesh&&(de.userData.landmarkId=L,w.push(de))})},T=[],R=[],b=[],M=[],D=new Ln([new U(-5.85,.08,1.9),new U(-5.15,.08,4.08),new U(-2.5,.08,4.28),new U(0,.08,4.28),new U(2.5,.08,4.28),new U(5.15,.08,4.08),new U(5.85,.08,1.9),new U(5.75,.08,.25),new U(4.25,.08,-.95),new U(2.72,.08,-2.25),new U(0,.08,-2.75),new U(-2.72,.08,-2.25),new U(-4.25,.08,-.95),new U(-5.75,.08,.25)],!0,"catmullrom",.45);xv(u,m,r,D),vv(u,m,r,a),n&&n.pond&&n.props?ap(u,r,n,e,T,b,S,x):Ev(u,r,e,T,b,S,x);let O=n&&n.cottage?lp(d,_,r,n,e,T,b,M,S,x,g):Wf(d,_,r,e,T,b,M,S,x,g),F=n&&n.market?cp(_,r,n,e,T,b,S,x,g):Xf(_,r,e,T,b,S,x,g),H=n&&n.carouselWindmill?hp(d,r,n,e,S,x,g):Yf(d,r,e,S,x,g),V=qf(_,r,e,S,x,g);Mv(d,_,r,e,a,x,g),vp(u,m,d,_,r,T,g);let N=$f(p,u,m,r,i.glowHaloMap,e,T,R,b,S,x,g),Q=st(o?.treeCelestial,"ZOD_TreeGarlands_Root",!0),W=Q?.getObjectByName("ZOD_Garlands_Waist")||null;if(Q&&N?.treeSpinGroup){g(Q);let Y=new Set;Q.traverse(L=>{if(!L.isMesh||!L.material)return;(L.material.name||"").includes("Bulb")&&!Y.has(L.material.uuid)&&(Y.add(L.material.uuid),R.push({mat:L.material,phase:.7}))}),N.treeSpinGroup.add(Q)}let Z=n&&n.train?up(E,f,y,r,n,e,D,T,b,S,x,g,fn):Zf(E,f,y,r,e,D,b,S,x,g,fn),ae=n&&n.pond?dp(f,n,S,x):bv(f,r,S,x),ce=wv(E,r,M,Z.chimneyAnchor,g),ne=Tv(E,r,g),pe=Sv(E,a,i.softDotMap,g);cs(u),cs(m),cs(d),cs(_),V?.root&&cs(V.root,new Set(V.root.children.filter(Y=>Y.type==="Group")));let X=bp({spAssets:s,leftTerrain:u,rightTerrain:m,leftArch:d,rightArch:_,leftKinetic:f,rightKinetic:y,fxRoot:E,treeResult:N,cottagesResult:O,marketResult:F,carouselResult:H,windmillResult:V,paperTrainResult:Z,trackCurve:D,EXPLODED_LAYERS:fn,emissiveWindows:T,localLights:b,glowHaloMap:i.glowHaloMap,markEntity:x,markIgnore:g}),oe=Tp({zodAssets:o,leftTerrain:u,rightTerrain:m,leftArch:d,rightArch:_,leftKinetic:f,rightKinetic:y,fxRoot:E,treeResult:N,cottagesResult:O,marketResult:F,carouselResult:H,windmillResult:V,trackCurve:D,EXPLODED_LAYERS:fn,glowHaloMap:i.glowHaloMap,bookCoverMat:r.bookCover,markIgnore:g}),v={openAngleDeg:180,explodedAmount:0,targetExplodedAmount:0,themeId:"papercraft",activeStyleId:"steampunk",themeProgress:0,targetThemeProgress:0,steampunkProgress:0,constellationProgress:0,themeAnimActive:!1,themeTransitionDur:3.4,rpm:28,playing:!0,trainProgress:.14,trainBoost:0,treeSpinBoost:0,treeMusicTime:0,roofOpen:!1,roofProgress:0,marketCheerTime:0,pondTwirlTime:0,carouselBoostTime:0,carouselAngle:0,windmillAngle:0,skaterPhase:0,selectedLandmarkId:null,showAudioNodes:!1,snowEnabled:!0,confettiMode:!1,snowDensity:.65,windSpeed:.35};function A(Y){Y==="steampunk"||Y==="constellation"?(v.themeId=Y,v.activeStyleId=Y,v.targetThemeProgress=1,v.themeAnimActive=!0,Y==="steampunk"&&X.triggerMorphBurst&&X.triggerMorphBurst()):(v.themeId="papercraft",v.targetThemeProgress=0,v.themeAnimActive=!0,X.triggerMorphBurst&&v.steampunkProgress>.1&&X.triggerMorphBurst())}function B(Y,L=v.activeStyleId){let de=qe(Y,0,1),j=L==="constellation"?"constellation":"steampunk";v.activeStyleId=j,v.themeProgress=de,v.targetThemeProgress=de,v.themeAnimActive=!1,v.themeId=de>=.5?j:"papercraft",v.steampunkProgress=j==="steampunk"?de:0,v.constellationProgress=j==="constellation"?de:0}function G(Y){for(let L of e)L.visible=Y}function q(Y,L){let de=v.openAngleDeg,j=St(160,178,de);v.explodedAmount=Fe(v.explodedAmount,v.targetExplodedAmount*j,Math.min(1,Y*6.5));let _e=v.explodedAmount;u.position.y=_e*fn[1].offsetY,m.position.y=_e*fn[1].offsetY,d.position.y=_e*fn[2].offsetY,_.position.y=_e*fn[2].offsetY,p.position.y=_e*fn[3].offsetY,f.position.y=_e*fn[4].offsetY,y.position.y=_e*fn[4].offsetY,l.visible=L.itemsVisible,c.visible=L.itemsVisible,h.visible=L.itemsVisible,l.scale.set(1,L.pageScaleY,1),c.scale.set(1,L.pageScaleY,1);let xe=Fe(.02,1,St(38,165,de));N.treeWrap.scale.set(xe,L.treeScaleY,Fe(.18,1,St(32,158,de))),h.position.y=Fe(.12,-Oi,St(20,165,de)),E.visible=de>65}function le(Y){switch(Y){case"tree-music":return v.treeSpinBoost=2.6,v.treeMusicTime=4.2,"\u5DF2\u5C55\u5F00\u5723\u8BDE\u6811\u516B\u97F3\u76D2\uFF0C\u5F69\u706F\u5F8B\u52A8\u4E2D";case"train-whistle":return v.trainBoost=2.2,ce.burstTrainSteam(),"\u84B8\u6C7D\u5C0F\u706B\u8F66\u62C9\u54CD\u9EC4\u94DC\u53CC\u97F3\u6C7D\u7B1B\u5E76\u52A0\u901F\u51FA\u53D1";case"cottage-roof":return v.roofOpen=!v.roofOpen,v.roofOpen?"03 \u53F7\u5C0F\u5C4B\u539A\u96EA\u5C4B\u9876\u5DF2\u6380\u5F00\uFF0C\u7AA5\u89C1\u6696\u5FC3\u58C1\u7089\u4E0E\u6276\u624B\u6905":"03 \u53F7\u5C0F\u5C4B\u5C4B\u9876\u5DF2\u8F7B\u8F7B\u5408\u4E0A";case"market-cheer":return v.marketCheerTime=4,"\u51AC\u65E5\u5E02\u96C6\u4E32\u706F\u70B9\u4EAE\uFF0C\u6BDB\u6BE1\u6751\u6C11\u6B22\u547C\u6447\u94C3";case"pond-twirl":return v.pondTwirlTime=4.2,"\u51B0\u9762\u6ED1\u51B0\u5C0F\u4EBA\u5F00\u542F\u82B1\u6837\u65CB\u8F6C\u8868\u6F14";case"carousel-boost":return v.carouselBoostTime=4.5,"\u65CB\u8F6C\u6728\u9A6C\u4E0E\u7EB8\u98CE\u8F66\u5F00\u542F\u534E\u5C14\u5179\u52A0\u901F";default:return"\u673A\u5173\u5DF2\u89E6\u53D1"}}function $(Y,L,de,j){q(Y,j);let _e=v.playing?v.rpm/28:0;v.trainBoost=Math.max(0,v.trainBoost-Y*.72),v.treeSpinBoost=Math.max(0,v.treeSpinBoost-Y*.85),v.treeMusicTime=Math.max(0,v.treeMusicTime-Y),v.marketCheerTime=Math.max(0,v.marketCheerTime-Y),v.pondTwirlTime=Math.max(0,v.pondTwirlTime-Y),v.carouselBoostTime=Math.max(0,v.carouselBoostTime-Y);let xe=v.openAngleDeg>=166,Ie=xe?.044*_e+.085*v.trainBoost:0;v.trainProgress=(v.trainProgress+Y*Ie)%1,Z.update(v.trainProgress,L,_e+v.trainBoost,xe,v.openAngleDeg,v.explodedAmount,de);let Pe=.74*_e+(v.pondTwirlTime>0?1.55:0);v.skaterPhase+=Y*Pe,ae.update(v.skaterPhase,v.pondTwirlTime>0,L,Y);let k=.86*_e+(v.carouselBoostTime>0?2.2:0);v.carouselAngle+=Y*k,v.windmillAngle+=Y*(.9*_e+(v.carouselBoostTime>0?1.8:0)),H.update(v.carouselAngle,L,de,v.carouselBoostTime>0),V.update(v.windmillAngle),N.update(Y,L,de,v.treeSpinBoost,v.treeMusicTime>0);let I=v.roofOpen?1:0;if(v.roofProgress=Fe(v.roofProgress,I,Math.min(1,Y*6)),O.update(v.roofProgress,L,de),F.update(L,de,v.marketCheerTime>0),v.themeAnimActive){let ee=Y/Math.max(.5,v.themeTransitionDur),he=v.themeId==="steampunk"?1:0,we=v.themeId==="constellation"?1:0,me=he===0&&v.steampunkProgress>0,Ce=we===0&&v.constellationProgress>0;me?v.steampunkProgress=Math.max(0,v.steampunkProgress-ee*(we===1?2.6:1)):he===1&&v.constellationProgress<.12&&(v.steampunkProgress=Math.min(1,v.steampunkProgress+ee)),Ce?v.constellationProgress=Math.max(0,v.constellationProgress-ee*(he===1?2.6:1)):we===1&&v.steampunkProgress<.12&&(v.constellationProgress=Math.min(1,v.constellationProgress+ee)),v.themeProgress=v.activeStyleId==="constellation"?v.constellationProgress:v.steampunkProgress,Math.abs(v.steampunkProgress-he)<1e-4&&Math.abs(v.constellationProgress-we)<1e-4&&(v.steampunkProgress=he,v.constellationProgress=we,v.themeAnimActive=!1)}ce.update(Y,xe,_e+v.trainBoost),pe.update(Y,L,v.snowEnabled&&v.openAngleDeg>90,v.confettiMode,v.snowDensity,v.windSpeed),ne.update(L,v.selectedLandmarkId,v.showAudioNodes,Z.currentPos,v.explodedAmount);let ie=v.steampunkProgress,ge=v.constellationProgress;X.update({progress:ie,dt:Y,elapsed:L,nightFactor:de,speedFactor:_e+v.trainBoost,openAngleDeg:v.openAngleDeg,explodedAmt:v.explodedAmount,trainProgress:v.trainProgress,windmillAngle:v.windmillAngle}),oe.update({progress:ge,dt:Y,elapsed:L,nightFactor:de,speedFactor:_e+v.trainBoost,openAngleDeg:v.openAngleDeg,explodedAmt:v.explodedAmount,trainProgress:v.trainProgress,windmillAngle:v.windmillAngle});let Me=cl(ie),K=Mr(ge),Se=v.openAngleDeg>20;if(N?.starGroup){let ee=Math.min(Me.treeStarOut,K.treeStarOut);N.starGroup.visible=ee>.02,N.starGroup.scale.setScalar(Math.max(.01,ee))}if(N?.topSnowCap){let ee=Math.min(Me.treeStarOut,K.treeStarOut);N.topSnowCap.scale.setScalar(Fe(.65,1,ee))}if(Q&&(Q.visible=Se),W){let ee=qe(1-Me.core*1.15,0,1),he=Fe(.38,1,ee);W.visible=Me.core<.85,W.scale.set(he,Fe(.6,1,ee),he)}if(Z?.setMorphScale&&Z.setMorphScale(Math.min(Me.trainPaper,K.trainPaper)),V?.root){let ee=qe(1-Math.max(Me.buildings,K.buildings)*1.25,0,1);V.root.visible=Se&&ee>.02,V.root.scale.setScalar(.76*Math.max(.01,ee))}if(F?.woodPoles?.length){let ee=Math.max(Me.market,K.market);F.woodPoles.forEach((he,we)=>{let me=we*.06,Ce=qe((ee-me)/Math.max(.1,1-me),0,1),He=qe(1-Ce*1.35,0,1);he.visible=He>.02,he.scale.set(1,Math.max(.01,He),1)})}if(N?.treeTrimMat){let ee=new ve(16118506),he=new ve(14198856),we=new ve(14334058),me=qe(Math.max(Me.core,K.core),0,1);N.treeTrimMat.color.copy(ee).lerp(ge>=ie?we:he,me),N.treeTrimMat.metalness=Fe(0,.72,me),N.treeTrimMat.roughness=Fe(.92,.28,me)}if(N?.treeGreenDarkMat&&N?.treeGreenLightMat){let ee=new ve(737330),he=new ve(1334857),we=K.core;N.treeGreenDarkMat.color.copy(N.baseGreenDarkColor).lerp(ee,we),N.treeGreenLightMat.color.copy(N.baseGreenLightColor).lerp(he,we),N.treeGreenDarkMat.roughness=Fe(.92,.78,we),N.treeGreenLightMat.roughness=Fe(.92,.78,we)}}return{worldRoot:E,interactiveMeshes:w,emissiveWindows:T,treeFairyMats:R,localLights:b,state:v,steampunkAvailable:X.available,constellationAvailable:oe.available,setTheme:A,setThemeProgress:B,setSteampunkPrewarmVisible:Y=>{X.setPrewarmVisible&&X.setPrewarmVisible(Y),oe.setPrewarmVisible&&oe.setPrewarmVisible(Y)},getThemeProgress:()=>v.themeProgress,getTrainPosition:()=>Z.currentPos.clone(),getExplodedOffset:Y=>{let L=fn.findIndex(de=>de.id===Y);return L>=0?fn[L].offsetY*v.explodedAmount:0},setFoldBlueprintVisible:G,triggerAction:le,update:$}}function xv(i,e,t,n){let o=new Qe(.62,.055,.11),r=new Qe(.76,.025,.24),a=new U(0,1,0),l=[],c=[],h=180;for(let E=0;E<=h;E++){let x=E/h,g=n.getPointAt(x),w=n.getTangentAt(x).normalize(),S=new U().crossVectors(w,a).normalize(),T={l:g.clone().addScaledVector(S,-.19).add(new U(0,.05,0)),r:g.clone().addScaledVector(S,.19).add(new U(0,.05,0)),x:g.x};g.x<=-.06?l.push(T):g.x>=.06&&c.push(T)}let u=[],d=[],f=[],m=[],_=new vt;for(let E=0;E<86;E++){let x=E/86,g=n.getPointAt(x),w=n.getTangentAt(x).normalize(),S=g.x<-.02;_.position.set(g.x,.015,g.z),_.lookAt(g.x+w.x,.015,g.z+w.z),_.updateMatrix(),(S?u:d).push(_.matrix.clone()),_.position.set(g.x,.036,g.z),_.lookAt(g.x+w.x,.036,g.z+w.z),_.updateMatrix(),(S?f:m).push(_.matrix.clone())}let y=(E,x,g,w,S)=>{if(w.length===0)return;let T=new In(x,g,w.length);for(let R=0;R<w.length;R++)T.setMatrixAt(R,w[R]);T.instanceMatrix.needsUpdate=!0,T.castShadow=S,T.receiveShadow=!0,T.userData.clipIgnore=!0,E.add(T)};y(i,r,t.kraft,u,!1),y(e,r,t.kraft,d,!1),y(i,o,t.barkDark,f,!1),y(e,o,t.barkDark,m,!1);let p=(E,x)=>{let g=[],w=[];for(let S=0;S<E.length;S++){let T=E[S];w.length>0&&w[w.length-1].l.distanceTo(T.l)>.85&&(w.length>=2&&g.push(w),w=[]),w.push(T)}w.length>=2&&g.push(w);for(let S of g)for(let T of["l","r"]){let R=new Ln(S.map(M=>M[T]),!1),b=new C(new Eo(R,Math.max(16,S.length*2),.026,6,!1),t.metalDark);b.castShadow=!0,x.add(b)}};p(l,i),p(c,e)}function vv(i,e,t,n){let s=[[-6.95,.9],[-6.85,2.7],[-6.6,4.35],[-4.55,4.82],[-1.35,4.8]],o=[[6.95,.9],[6.85,2.7],[6.6,4.35],[4.55,4.82],[1.35,4.8]],r=(a,l,c)=>{let h=new Re;h.position.set(l,0,c);let u=2+Math.floor(n()*3);for(let d=0;d<u;d++){let f=.16+n()*.1,m=new C(new _i(f,1),t.cotton),_=.48;m.scale.set(1.12,_,.96),m.position.set((n()-.5)*.34,f*_+.01,(n()-.5)*.2),m.receiveShadow=!0,h.add(m)}a.add(h)};s.forEach(([a,l])=>r(i,a,l)),o.forEach(([a,l])=>r(e,a,l))}function Ev(i,e,t,n,s,o,r){let a=new Re;a.position.set(-3.05,.02,2.05),r(a,"pond-base","terrain",["skater-0","skater-1","skater-2","pond-fence","pond-bench","pond-lamp-0","pond-lamp-1"],.06);let l=(g=1)=>{let w=new Qi,S=[[-1.95,.15],[-1.65,1.05],[-.55,1.25],[.35,.85],[1.25,1.12],[1.95,.4],[1.75,-.68],[.75,-1.18],[-.45,-.95],[-1.55,-.88]].map(([T,R])=>new Te(T*g,R*g));return w.moveTo(S[0].x,S[0].y),w.splineThru([...S.slice(1),S[0]]),w},c=new es(l(1.06),{depth:.12,bevelEnabled:!0,bevelThickness:.02,bevelSize:.04,bevelSegments:2});c.rotateX(-Math.PI*.5);let h=new C(c,e.paperSnow);h.position.y=.02,h.receiveShadow=!0,h.castShadow=!0,a.add(h);let u=new es(l(.95),{depth:.145,bevelEnabled:!1});u.rotateX(-Math.PI*.5);let d=new C(u,e.ice);d.receiveShadow=!0,a.add(d);let f=[];for(let g=0;g<=56;g++){let w=Ao(g/56*Math.PI*2,1.18,.72);f.push(new U(w.x,.155,w.z))}let m=new kn(new it().setFromPoints(f),new Ut({color:16777215,transparent:!0,opacity:.58}));a.add(m);for(let g=0;g<8;g++){let w=-.3+g/7*(Math.PI*1.15),S=Math.cos(w)*2.08,T=Math.sin(w)*1.32,R=new C(be(.085,.36,.085,.025,2),e.barkDark);R.position.set(S,.24,T),R.castShadow=!0;let b=new C(new et(.048,8,6),e.paperSnow);if(b.scale.set(1.05,.65,1.05),b.position.set(S,.43,T),a.add(R,b),g<7){let M=-.3+(g+1)/7*(Math.PI*1.15),D=Math.cos(M)*2.08,O=Math.sin(M)*1.32,F=Math.hypot(D-S,O-T);for(let H of[.22,.34]){let V=new C(be(F,.048,.044,.016,2),e.corrugatedBrown);V.position.set((S+D)/2,H,(T+O)/2),V.rotation.y=-Math.atan2(O-T,D-S),a.add(V)}}}let _=vr(e);_.position.set(-.35,.14,1.48),_.rotation.y=Math.PI,a.add(_);let y=ol(e,n,s);y.position.set(1.92,.12,-.58);let p=ol(e,n,s);p.position.set(-1.95,.12,-.45),a.add(y,p);let E=[[-1.45,1.05,.34,.42],[1.48,.92,.3,.38],[1.25,-1.08,.28,.36]];for(let[g,w,S,T]of E){let R=new C(new _i(S,2),e.cotton);R.scale.set(1.45,T,.95),R.position.set(g,S*T+.08,w),R.receiveShadow=!0,a.add(R)}let x=new Xt(new Jt(c,28),new Ut({color:10373691,transparent:!0,opacity:.65}));x.visible=!1,h.add(x),t.push(x),o(a,"pond"),i.add(a)}function Mv(i,e,t,n,s,o,r){[[-6.95,-4.4],[-6.9,1.55],[-6.8,3.65],[-6.7,4.45],[-.48,-4.45],[6.95,-1.75],[6.85,1.55],[6.8,3.65],[6.7,4.45],[.48,-4.45]].forEach(([l,c],h)=>{let u=new Re;u.position.set(l,.08,c),o(u,`pine-${h}`,"pine",["terrain"],.12),Qn(u,t,1.25,1.25,.008,r);let d=.62+s()*.28,f=new C(new Oe(.06,.095,.36,6),t.barkDark);f.position.y=.18,u.add(f);let m=h%2===0?t.feltGreen:t.feltGreenLight;for(let y=0;y<3;y++){let p=rs(.54-y*.12,.66-y*.06,8,.76),E=new C(p,m);E.position.y=.58+y*.36,E.castShadow=!0,E.receiveShadow=!0,u.add(E);let x=new C(rs(.55-y*.12,.12,8,.8),t.paperSnow);if(x.position.y=.3+y*.36,u.add(x),y===0&&h%3===0){let g=new Xt(new Jt(p,18),new Ut({color:10373691,transparent:!0,opacity:.55}));g.visible=!1,E.add(g),n.push(g)}}let _=new C(new wt(.15,.2,8),t.paperSnow);_.position.y=1.62,u.add(_),u.scale.setScalar(d),(l<0?i:e).add(u)})}function bv(i,e,t,n){let o=[{offset:0,color:10373691,rx:1.18,rz:.74},{offset:Math.PI*2/3,color:4024915,rx:1.12,rz:.7},{offset:Math.PI*4/3,color:14262347,rx:1.06,rz:.66}].map((r,a)=>{let l=Wh(e,r.color,!0);return n(l.root,`skater-${a}`,"skater",["pond-base","terrain"],.03),t(l.root,"pond"),i.add(l.root),{...l,...r}});return{update(r,a,l,c){for(let h of o){let u=Ao(r+h.offset,h.rx,h.rz);h.root.position.set(-3.05+u.x,.145,2.05+u.z),a?h.root.rotation.y+=c*9.5:h.root.rotation.y=u.heading,h.root.rotation.z=u.roll;let d=Math.sin(l*5.2+h.offset)*.42;h.legL.rotation.x=d,h.legR.rotation.x=-d,h.armL.rotation.x=-d*.6,h.armR.rotation.x=d*.6}}}}function wv(i,e,t,n,s){let o=[],r=new _i(.15,1),a=d=>{let f=new Ve({color:16513267,roughness:.96,metalness:0,transparent:!0,opacity:0,depthWrite:!1}),m=new C(r,f);return s(m),m.visible=!1,i.add(m),{mesh:m,mat:f,isTrain:d,age:0,life:1.6+Math.random()*.7,vel:new U,active:!1,driftSeed:Math.random()*Math.PI*2}};for(let d=0;d<16;d++)o.push(a(!1));for(let d=0;d<16;d++)o.push(a(!0));let l=new U,c=0,h=0,u=(d,f,m=.55)=>{let _=o.find(y=>y.isTrain===f&&!y.active);!_||!d||(d.getWorldPosition(l),_.active=!0,_.age=0,_.life=f?1.55+Math.random()*.5:2.4+Math.random()*.85,_.mesh.position.copy(l),_.mesh.scale.setScalar(m),_.mat.opacity=f?.74:.62,_.mesh.visible=!0,_.vel.set((Math.random()-.5)*.16,f?.82:.44,(Math.random()-.5)*.16))};return{burstTrainSteam(){for(let d=0;d<6;d++)u(n,!0,.78+d*.08)},update(d,f,m){f&&(c+=d,c>.42&&t.length>0&&(c=0,u(t[Math.floor(Math.random()*t.length)],!1,.46)),h+=d*Math.max(.4,m),h>.19&&(h=0,u(n,!0,.5)));for(let _ of o){if(!_.active)continue;_.age+=d;let y=_.age/_.life;if(y>=1){_.active=!1,_.mesh.visible=!1,_.mat.opacity=0;continue}_.mesh.position.addScaledVector(_.vel,d),_.mesh.position.x+=Math.sin(_.age*3.2+_.driftSeed)*d*.2,_.mesh.position.z+=Math.cos(_.age*2.4+_.driftSeed)*d*.1;let p=(_.isTrain?.38:.32)+Math.pow(y,.72)*(_.isTrain?.92:.76);_.mesh.scale.setScalar(p);let E=Math.min(1,y/.14),x=Math.pow(Math.max(0,1-y),1.55);_.mat.opacity=(_.isTrain?.62:.46)*E*x}}}}function Tv(i,e,t){let n=new Re;t(n);let s=new C(new vo(.95,1.08,32),new gt({color:14262347,side:xt,transparent:!0,opacity:.9})),o=new C(new vo(1.26,1.33,32),new gt({color:10373691,side:xt,transparent:!0,opacity:.72}));s.rotation.x=-Math.PI*.5,o.rotation.x=-Math.PI*.5,n.add(s,o),n.visible=!1,i.add(n);let r=Mn.map(a=>{let l=new C(new vo(.8,.92,32),new gt({color:4024915,side:xt,transparent:!0,opacity:.55}));return t(l),l.rotation.x=-Math.PI*.5,l.position.set(a.audioPos[0],.22,a.audioPos[2]),l.visible=!1,i.add(l),{id:a.id,mesh:l,phase:Math.random()*6}});return{update(a,l,c,h,u){if(l&&u<.2){let d=Mn.find(f=>f.id===l);if(d){n.visible=!0;let f=l==="train"?[h.x,.24,h.z]:[d.target[0],.24,d.target[2]];n.position.set(f[0],f[1],f[2]),n.scale.setScalar(1+Math.sin(a*4.5)*.08),o.rotation.z=a*.6}}else n.visible=!1;for(let d of r){if(d.mesh.visible=c,!c)continue;d.id==="train"&&d.mesh.position.set(h.x,.24,h.z);let f=(a*.65+d.phase)%1;d.mesh.scale.setScalar(.65+f*1.9),d.mesh.material.opacity=(1-f)*.65}}}}function Sv(i,e,t,n){let r=new Float32Array(2040),a=new Float32Array(680),l=new Float32Array(680);for(let w=0;w<680;w++)r[w*3]=(e()-.5)*20,r[w*3+1]=.2+e()*11.5,r[w*3+2]=(e()-.5)*16,a[w]=.65+e()*1.1,l[w]=e()*Math.PI*2;let c=new it;c.setAttribute("position",new ct(r.subarray(0,460*3),3));let h=new En({color:16054524,map:t,size:.12,transparent:!0,opacity:.72,alphaTest:.03,depthWrite:!1}),u=new sn(c,h);n(u),i.add(u);let d=new it;d.setAttribute("position",new ct(r.subarray(460*3),3));let f=new En({color:16777215,map:t,size:.2,transparent:!0,opacity:.54,alphaTest:.03,depthWrite:!1}),m=new sn(d,f);n(m),i.add(m);let _=new Mt(.14,.1),y=new gt({side:xt}),p=260,E=new In(_,y,p);n(E);let x=[new ve(10373691),new ve(14262347),new ve(4024915),new ve(16117739)];for(let w=0;w<p;w++)E.setColorAt(w,x[w%x.length]);E.instanceColor.needsUpdate=!0,E.visible=!1,i.add(E);let g=new vt;return{update(w,S,T,R,b,M){let D=T&&!R;if(u.visible=D,m.visible=D,E.visible=T&&R,!T)return;let O=qe(b,0,1),F=R?Math.max(10,Math.floor(p*O)):Math.max(10,Math.floor(680*O));for(let H=0;H<F;H++){let V=H*3;r[V+1]-=w*a[H]*.88,r[V]+=Math.sin(S*.8+l[H])*w*.32+w*M*1.35,r[V+1]<.1&&(r[V+1]=11.2,r[V]=(e()-.5)*20,r[V+2]=(e()-.5)*16),r[V]>10.5&&(r[V]=-10.5)}if(R){E.count=F;for(let H=0;H<F;H++){let V=H*3;g.position.set(r[V],r[V+1],r[V+2]),g.rotation.set(S*2.1+l[H],S*1.5+H*.3,S*1.1+l[H]),g.updateMatrix(),E.setMatrixAt(H,g.matrix)}E.instanceMatrix.needsUpdate=!0}else{let H=Math.min(460,Math.max(6,Math.floor(460*O))),V=Math.min(220,Math.max(4,Math.floor(220*O)));c.setDrawRange(0,H),d.setDrawRange(0,V),c.attributes.position.needsUpdate=!0,d.attributes.position.needsUpdate=!0}}}}var ti=[{hour:6,skyTop:new ve(5390152),skyBottom:new ve(10384472),fog:new ve(8215110),keyColor:new ve(16765074),keyIntensity:1.92,keyPos:new U(-12,9.2,8.5),hemiSky:new ve(15259074),hemiGround:new ve(5651499),hemiIntensity:.58,fillIntensity:.28,fogDensity:.009,nightFactor:.22},{hour:13,skyTop:new ve(3285272),skyBottom:new ve(5979434),fog:new ve(4796706),keyColor:new ve(16769461),keyIntensity:2.05,keyPos:new U(12.5,11.6,9.5),hemiSky:new ve(12769518),hemiGround:new ve(4862240),hemiIntensity:.42,fillIntensity:.22,fogDensity:.0072,nightFactor:.08},{hour:17.5,skyTop:new ve(2629176),skyBottom:new ve(11689782),fog:new ve(5058616),keyColor:new ve(16749124),keyIntensity:1.55,keyPos:new U(14,6.8,6.5),hemiSky:new ve(7229282),hemiGround:new ve(3153944),hemiIntensity:.36,fillIntensity:.18,fogDensity:.011,nightFactor:.72},{hour:22,skyTop:new ve(462878),skyBottom:new ve(1254459),fog:new ve(924719),keyColor:new ve(8696557),keyIntensity:.66,keyPos:new U(-8.5,12.5,9),hemiSky:new ve(2441830),hemiGround:new ve(1314572),hemiIntensity:.22,fillIntensity:.13,fogDensity:.014,nightFactor:1}];function Rp(i,e,t={}){let n=!!t.isMobile,s=new Rs(16774628,2);s.position.set(10,16,11),s.castShadow=!0;let o=n?1024:2048;s.shadow.mapSize.set(o,o),n||(s.shadow.radius=2.4),s.shadow.camera.near=2,s.shadow.camera.far=36;let r=9.8;s.shadow.camera.left=-r,s.shadow.camera.right=r,s.shadow.camera.top=r,s.shadow.camera.bottom=-r,s.shadow.bias=-.0012,s.shadow.normalBias=.05,i.add(s);let a=new Va(16513008,9401436,1.2);i.add(a);let l=new Rs(11982062,.55);l.position.set(-11,7,-9),i.add(l);let c=new ba(15591130,.021);i.fog=c;let h={uTopColor:{value:new ve(11980509)},uBottomColor:{value:new ve(15920096)}},u=new et(56,28,18),d=new bt({uniforms:h,side:$t,depthWrite:!1,vertexShader:`
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform vec3 uTopColor;
      uniform vec3 uBottomColor;
      varying vec3 vWorldPos;
      void main() {
        // \u5C06\u9AD8\u5EA6\u5F52\u4E00\u5316\u5230 [0, 1]\uFF0C\u4F7F\u7528\u5E42\u6B21\u4F7F\u5730\u5E73\u7EBF\u6696\u5149\u533A\u57DF\u66F4\u5BBD\u9614\u67D4\u548C
        float h = clamp((normalize(vWorldPos).y + 0.12) / 0.88, 0.0, 1.0);
        vec3 col = mix(uBottomColor, uTopColor, pow(h, 0.72));
        gl_FragColor = vec4(col, 1.0);
      }
    `}),f=new C(u,d);i.add(f);let m=240,_=new Float32Array(m*3);for(let ne=0;ne<m;ne++){let pe=Math.random()*Math.PI*2,X=Math.acos(.25+Math.random()*.75),oe=42;_[ne*3]=oe*Math.sin(X)*Math.cos(pe),_[ne*3+1]=oe*Math.cos(X),_[ne*3+2]=oe*Math.sin(X)*Math.sin(pe)}let y=new it;y.setAttribute("position",new ct(_,3));let p=new En({color:16774088,map:e,size:.42,transparent:!0,opacity:0,alphaTest:.04,depthWrite:!1}),E=new sn(y,p);i.add(E);let x=0,g=new ve,w=new ve,S=new ve(463652),T=new ve(3810844),R=new ve(1447714),b=new ve(16757852),M=new ve(4088472),D=new ve(7028250),O=new ve(11982062),F=new ve(6196937),H=new ve(198420),V=new ve(727096),N=new ve(396580),Q=new ve(13623551),W=new ve(4942020),Z=new ve(1972284),ae=new ve(9349887);function ce(ne,pe,X=0,oe=0){let v=qe(ne,6,24),A=qe(X,0,1),B=qe(oe,0,1),G=Math.max(A,B),q=ti[0],le=ti[ti.length-1],$=0;if(v>=ti[ti.length-1].hour)q=le=ti[ti.length-1],$=0;else for(let j=0;j<ti.length-1;j++)if(v>=ti[j].hour&&v<=ti[j+1].hour){q=ti[j],le=ti[j+1],$=(v-q.hour)/(le.hour-q.hour);break}g.copy(q.skyTop).lerp(le.skyTop,$),w.copy(q.skyBottom).lerp(le.skyBottom,$),g.lerp(S,A*.92).lerp(H,B*.96),w.lerp(T,A*.92).lerp(V,B*.94),h.uTopColor.value.copy(g),h.uBottomColor.value.copy(w),c.color.copy(q.fog).lerp(le.fog,$).lerp(R,A*.85).lerp(N,B*.92),c.density=Fe(q.fogDensity??.012,le.fogDensity??.012,$)*Fe(1,.56,B)*Fe(1,.62,A),i.background&&i.background.isColor?i.background.copy(c.color):i.background=c.color.clone(),s.color.copy(q.keyColor).lerp(le.keyColor,$).lerp(b,A*.72).lerp(Q,B*.65);let Y=Fe(q.keyIntensity,le.keyIntensity,$);s.intensity=Fe(Y,Math.min(Y,1.38),G*.76),s.position.copy(q.keyPos).lerp(le.keyPos,$),s.position.y=Fe(s.position.y,Math.min(s.position.y,9.2),G*.55),a.color.copy(q.hemiSky).lerp(le.hemiSky,$).lerp(M,A*.72).lerp(W,B*.8),a.groundColor.copy(q.hemiGround).lerp(le.hemiGround,$).lerp(D,A*.72).lerp(Z,B*.82),a.intensity=Fe(Fe(q.hemiIntensity,le.hemiIntensity,$),.34,B*.88)*Fe(1,.82,A),l.color.copy(O).lerp(F,A*.65).lerp(ae,B*.85),l.intensity=Fe(Fe(q.fillIntensity,le.fillIntensity,$),.54,B*.86)+A*.08,x=Fe(q.nightFactor,le.nightFactor,$);let L=qe(Math.max(x,A*.78,B*.88),0,1);i.environmentIntensity=Fe(.24,.14,x)+A*Fe(.22,.16,x)+B*Fe(.42,.34,x);let de=qe((x-.35)/.65,0,.95);if(p.opacity=de*(1-Math.max(B,A)*.96),pe){for(let j of pe.emissiveWindows)j.mat.emissiveIntensity=Fe(j.day,j.night,L);for(let j of pe.localLights)j.light.intensity=Fe(j.day,j.night,L)*Fe(1,j.zodMult??1,B)}return L}return{applyHour:ce,getNightFactor:()=>x,update(ne){p.opacity>.05&&(E.rotation.y=ne*.008)}}}var dl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Fn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Rv=new Ji(-1,1,1,-1,0,1),Tu=class extends it{constructor(){super(),this.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new rt([0,2,0,0,2,0],2))}},Av=new Tu,ds=class{constructor(e){this._mesh=new C(Av,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Rv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Lo=class extends Fn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof bt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=os.clone(e.uniforms),this.material=new bt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new ds(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var wr=class extends Fn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}},fl=class extends Fn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var pl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Te);this._width=n.width,this._height=n.height,t=new gn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:un}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Lo(dl),this.copyPass.material.blending=mi,this.clock=new To}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,o=this.passes.length;s<o;s++){let r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}wr!==void 0&&(r instanceof wr?n=!0:r instanceof fl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Te);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ml=class extends Fn{constructor(e,t,n=null,s=null,o=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ve}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=s}};var Ap={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ve(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Do=class i extends Fn{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Te(e.x,e.y):new Te(256,256),this.clearColor=new ve(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new gn(o,r,{type:un}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new gn(o,r,{type:un});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new gn(o,r,{type:un});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),o=Math.round(o/2),r=Math.round(r/2)}let a=Ap;this.highPassUniforms=os.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new bt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Te(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=dl;this.copyUniforms=os.clone(h.uniforms),this.blendMaterial=new bt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Gt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ve,this.oldClearAlpha=1,this.basic=new gt,this.fsQuad=new ds(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,s),this.renderTargetsVertical[o].setSize(n,s),this.separableBlurMaterials[o].uniforms.invSize.value=new Te(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,o){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=r}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new bt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Te(.5,.5)},direction:{value:new Te(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new bt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Do.BlurDirectionX=new Te(1,0);Do.BlurDirectionY=new Te(0,1);var Cp={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var gl=class extends Fn{constructor(){super();let e=Cp;this.uniforms=os.clone(e.uniforms),this.material=new ka({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new ds(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},_t.getTransfer(this._outputColorSpace)===Ht&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===vh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Eh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Mh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===bh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===gr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===wh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Cv={uniforms:{tDiffuse:{value:null},uStrength:{value:0},uFocusY:{value:.5},uBandWidth:{value:.25},uVignette:{value:.16},uResolution:{value:new Te(1280,720)}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uStrength;
    uniform float uFocusY;
    uniform float uBandWidth;
    uniform float uVignette;
    uniform vec2 uResolution;
    varying vec2 vUv;

    vec3 safeSample(vec2 uv) {
      vec3 c = texture2D(tDiffuse, clamp(uv, vec2(0.001), vec2(0.999))).rgb;
      // \u6E05\u6D17 AMD \u6838\u663E\u5076\u53D1\u7684 NaN/Inf \u50CF\u7D20\uFF0C\u9632\u6B62\u9ED1\u5757\u6269\u6563\u95EA\u70C1
      c.r = (c.r >= 0.0 && c.r < 100.0) ? c.r : 0.0;
      c.g = (c.g >= 0.0 && c.g < 100.0) ? c.g : 0.0;
      c.b = (c.b >= 0.0 && c.b < 100.0) ? c.b : 0.0;
      return clamp(c, 0.0, 6.0);
    }

    void main() {
      vec3 base = safeSample(vUv);
      vec3 color = base;

      if (uStrength > 0.005) {
        float dist = abs(vUv.y - uFocusY);
        float blurMask = smoothstep(uBandWidth * 0.55, uBandWidth + 0.22, dist);
        float radiusPx = blurMask * uStrength * 6.5;

        if (radiusPx >= 0.35) {
          vec2 texel = radiusPx / max(uResolution, vec2(1.0));
          // \u8F7B\u91CF\u5316 5 tap \u5341\u5B57\u8F6F\u6A21\u7CCA\uFF08\u6BD4 9 tap \u518D\u7701 ~44% \u6838\u663E\u7EB9\u7406\u91C7\u6837\u5F00\u9500\uFF09
          vec3 sum = base * 0.36;
          sum += safeSample(vUv + vec2( 1.0,  0.0) * texel) * 0.16;
          sum += safeSample(vUv + vec2(-1.0,  0.0) * texel) * 0.16;
          sum += safeSample(vUv + vec2( 0.0,  1.0) * texel) * 0.16;
          sum += safeSample(vUv + vec2( 0.0, -1.0) * texel) * 0.16;
          color = sum;
        }
      }

      // \u6781\u8F7B\u67D4\u8FB9\u7F18\u6697\u89D2\uFF0C\u805A\u7126\u89C6\u7EBF\u81F3\u4E2D\u592E\u7ACB\u4F53\u5723\u8BDE\u4E66
      float dCenter = length((vUv - vec2(0.5)) * vec2(1.15, 1.0));
      float vig = 1.0 - smoothstep(0.45, 0.96, dCenter) * uVignette;
      color *= vig;

      gl_FragColor = vec4(color, 1.0);
    }
  `};function Pv(i){if(typeof window>"u"||typeof navigator>"u")return!1;let e=navigator.userAgent||"",t=/Android|iPhone|iPad|iPod|Mobile|MicroMessenger|WeChat/i.test(e),n=!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches);if(t||n)return!1;let s=i.getContext();return s?i.capabilities&&i.capabilities.isWebGL2?!!(s.getExtension("EXT_color_buffer_float")||s.getExtension("EXT_color_buffer_half_float")):!!(s.getExtension("EXT_color_buffer_half_float")&&s.getExtension("OES_texture_half_float_linear")):!1}function Pp(i,e,t){let n=Pv(i),s=null,o=null,r=null,a=0,l=0,c=1280,h=720,u=1,d=!1;function f(){if(!n)return!1;if(s)return!0;try{let m=i.getContext(),_=new gn(Math.max(1,Math.floor(c*u)),Math.max(1,Math.floor(h*u)),{type:un,minFilter:qt,magFilter:qt});s=new pl(i,_);let y=new ml(e,t);o=new Do(new Te(Math.max(1,Math.floor(c*.25)),Math.max(1,Math.floor(h*.25))),.06+l*.24,.38,1.18),r=new Lo(Cv),r.uniforms.uStrength.value=a,r.uniforms.uVignette.value=.14+l*.14,r.uniforms.uResolution.value.set(c*u,h*u);let p=new gl;if(s.addPass(y),s.addPass(o),s.addPass(r),s.addPass(p),s.setPixelRatio(u),s.setSize(c,h),!d&&m){d=!0,i.setRenderTarget(_);let E=m.checkFramebufferStatus(m.FRAMEBUFFER);if(i.setRenderTarget(null),E!==m.FRAMEBUFFER_COMPLETE)throw new Error(`HalfFloat FBO incomplete: 0x${E.toString(16)}`)}return!0}catch(m){return console.warn("[\u540E\u5904\u7406] \u56DE\u9000\u81F3\u539F\u751F\u76F4\u51FA\u6E32\u67D3:",m?.message||m),s&&(s.dispose(),s=null),n=!1,!1}}return{isSupported:()=>n,setTiltShift(m){a=Math.max(0,Math.min(1,m)),r&&(r.uniforms.uStrength.value=a)},setBloomForNight(m){l=Math.max(0,Math.min(1,m)),o&&(o.strength=.06+l*.24),r&&(r.uniforms.uVignette.value=.14+l*.14)},resize(m,_,y){c=Math.max(1,m),h=Math.max(1,_),u=y,s&&(s.setPixelRatio(y),s.setSize(c,h),o.setSize(Math.max(1,Math.floor(c*.25)),Math.max(1,Math.floor(h*.25))),r.uniforms.uResolution.value.set(c*y,h*y))},render(){if(!n||a<=.005&&l<.22){i.render(e,t);return}f()?s.render():i.render(e,t)},dispose(){s&&s.dispose()}}}function Su(i,e,t={}){let n=[`[\u7EB8\u827A\u666F\u89C2] ${e}`];for(let[o,r]of Object.entries(t))r!==void 0&&(typeof r=="number"&&!Number.isInteger(r)?n.push(`${o}=${r.toFixed(2)}`):n.push(`${o}=${String(r)}`));let s=n.join(" ");i==="error"?console.error(s):i==="warn"?console.warn(s):console.log(s)}var rn={info:(i,e)=>Su("info",i,e),warn:(i,e)=>Su("warn",i,e),error:(i,e)=>Su("error",i,e)};var Ip=[[659.25,.5],[659.25,.5],[659.25,1],[659.25,.5],[659.25,.5],[659.25,1],[659.25,.5],[783.99,.5],[523.25,.75],[587.33,.25],[659.25,1.5],[0,.5],[698.46,.5],[698.46,.5],[698.46,.75],[698.46,.25],[698.46,.5],[659.25,.5],[659.25,.5],[659.25,.25],[659.25,.25],[659.25,.5],[587.33,.5],[587.33,.5],[659.25,.5],[587.33,1],[783.99,1]];function Lp(){let i=null,e=null,t=null,n=null,s=null,o=null,r=null,a=null,l=0,c={unlocked:!1,enabled:!1,masterVol:.72,musicVol:.65,ambientVol:.55,sfxVol:.8};function h(){if(i)return!0;let g=window.AudioContext||window.webkitAudioContext;if(!g)return rn.warn("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 Web Audio API"),!1;i=new g,e=i.createGain(),t=i.createGain(),n=i.createGain(),s=i.createGain(),o=i.createAnalyser(),o.fftSize=256,e.gain.value=0,t.gain.value=c.musicVol,n.gain.value=c.ambientVol,s.gain.value=c.sfxVol,t.connect(e),n.connect(e),s.connect(e),e.connect(o),o.connect(i.destination);let w=i.sampleRate*2;r=i.createBuffer(1,w,i.sampleRate);let S=r.getChannelData(0);for(let T=0;T<w;T++)S[T]=Math.random()*2-1;return u(),f(),c.unlocked=!0,rn.info("\u7A7A\u95F4\u97F3\u666F\u5F15\u64CE\u5DF2\u521D\u59CB\u5316",{sampleRate:i.sampleRate}),!0}function u(){let g=i.createBufferSource();g.buffer=r,g.loop=!0;let w=i.createBiquadFilter();w.type="bandpass",w.frequency.value=340,w.Q.value=.85;let S=i.createOscillator(),T=i.createGain();S.frequency.value=.14,T.gain.value=180,S.connect(T),T.connect(w.frequency);let R=i.createGain();R.gain.value=.14,g.connect(w),w.connect(R),R.connect(n),g.start(),S.start()}function d(g,w=.8,S=0,T=.22){if(!i||!c.enabled||g<=0)return;let R=i.currentTime,b=i.createOscillator(),M=i.createOscillator(),D=i.createGain(),O=i.createStereoPanner();b.type="sine",b.frequency.setValueAtTime(g,R),M.type="triangle",M.frequency.setValueAtTime(g*2,R);let F=i.createGain();F.gain.value=.22,D.gain.setValueAtTime(1e-4,R),D.gain.exponentialRampToValueAtTime(T,R+.015),D.gain.exponentialRampToValueAtTime(1e-4,R+w),O.pan.value=qe(S,-.85,.85),b.connect(D),M.connect(F),F.connect(D),D.connect(O),O.connect(t),b.start(R),M.start(R),b.stop(R+w+.05),M.stop(R+w+.05)}function f(){let g=()=>{if(!i)return;let[w,S]=Ip[l%Ip.length];l++,c.enabled&&w>0&&d(w,S*.82,0,.16),a=window.setTimeout(g,S*380)};g()}function m(){if(!h()||!c.enabled)return;let g=i.currentTime,w=i.createBufferSource();w.buffer=r;let S=i.createBiquadFilter();S.type="bandpass",S.frequency.setValueAtTime(1600,g),S.frequency.exponentialRampToValueAtTime(750,g+.24),S.Q.value=1.6;let T=i.createGain();T.gain.setValueAtTime(.001,g),T.gain.linearRampToValueAtTime(.22,g+.05),T.gain.exponentialRampToValueAtTime(.001,g+.28),w.connect(S),S.connect(T),T.connect(s),w.start(g),w.stop(g+.3)}function _(){if(!h()||!c.enabled)return;let g=i.currentTime;for(let w of[0,.36])for(let S of[392,493.88,587.33]){let T=i.createOscillator(),R=i.createGain();T.type="triangle",T.frequency.setValueAtTime(S,g+w),R.gain.setValueAtTime(.001,g+w),R.gain.linearRampToValueAtTime(.085,g+w+.04),R.gain.exponentialRampToValueAtTime(.001,g+w+.32),T.connect(R),R.connect(s),T.start(g+w),T.stop(g+w+.35)}}function y(){!h()||!c.enabled||[1046.5,1318.5,1567.98].forEach((g,w)=>{window.setTimeout(()=>d(g,.6,(w-1)*.35,.14),w*95)})}function p(){if(!i)return;let g=i.currentTime,w=c.enabled?c.masterVol:0;e.gain.cancelScheduledValues(g),e.gain.setTargetAtTime(w,g,.08),t.gain.setTargetAtTime(c.musicVol,g,.06),n.gain.setTargetAtTime(c.ambientVol,g,.06),s.gain.setTargetAtTime(c.sfxVol,g,.06)}function E(g){if(!i||!c.enabled)return;let w=qe(1.15-(g-5)/26,.45,1);t.gain.setTargetAtTime(c.musicVol*w,i.currentTime,.12)}function x(g,w){if(!g)return;let S=g.getContext("2d"),T=g.width,R=g.height;S.clearRect(0,0,T,R),S.strokeStyle="rgba(130, 108, 82, 0.25)",S.lineWidth=1,S.beginPath(),S.moveTo(0,R/2),S.lineTo(T,R/2),S.stroke();let b=(D,O,F,H)=>{S.strokeStyle=D,S.lineWidth=1.6,S.beginPath();let V=48;for(let N=0;N<=V;N++){let Q=N/V,W=Q*T,Z=Math.sin(Q*Math.PI),ae=Math.sin(Q*Math.PI*H+w*3.2+F)*Z*O;if(o&&c.enabled){let ne=new Uint8Array(o.frequencyBinCount);o.getByteTimeDomainData(ne);let pe=Math.floor(Q*(ne.length-1)),X=(ne[pe]-128)/128;ae=ae*.4+X*R*.42*Z}let ce=R/2+ae;N===0?S.moveTo(W,ce):S.lineTo(W,ce)}S.stroke()},M=c.enabled?R*.28*c.masterVol:R*.04;b("#D9A04B",M,0,5.2),b("#3D6A53",M*.65,1.4,7.6)}return{state:c,async toggle(g){let w=g!==void 0?g:!c.enabled;if(c.enabled=w,w&&h()){if(i.state==="suspended")try{await i.resume()}catch{}d(783.99,.55,0,.14)}return p(),rn.info("\u5207\u6362\u7A7A\u95F4\u97F3\u6548\u5F00\u5173",{enabled:c.enabled}),c.enabled},setVolumes({master:g,music:w,ambient:S,sfx:T}){g!==void 0&&(c.masterVol=qe(g,0,1)),w!==void 0&&(c.musicVol=qe(w,0,1)),S!==void 0&&(c.ambientVol=qe(S,0,1)),T!==void 0&&(c.sfxVol=qe(T,0,1)),p()},playPaperRustle:m,playTrainWhistle:_,playBellBurst:y,playClockworkMorph(g=!0){if(!h()||!c.enabled)return;let w=i.currentTime;for(let M=0;M<8;M++){let D=i.createOscillator(),O=i.createGain(),F=w+M*.085,H=g?420+M*55:860-M*55;D.type="triangle",D.frequency.setValueAtTime(H,F),D.frequency.exponentialRampToValueAtTime(H*.55,F+.045),O.gain.setValueAtTime(.001,F),O.gain.linearRampToValueAtTime(.11,F+.006),O.gain.exponentialRampToValueAtTime(.001,F+.055),D.connect(O),O.connect(s),D.start(F),D.stop(F+.065)}let S=i.createBufferSource();S.buffer=r;let T=i.createBiquadFilter();T.type="bandpass",T.frequency.setValueAtTime(g?1100:1800,w+.15),T.frequency.exponentialRampToValueAtTime(g?2400:750,w+1.15),T.Q.value=1.6;let R=i.createGain();R.gain.setValueAtTime(.001,w+.12),R.gain.linearRampToValueAtTime(.16,w+.36),R.gain.exponentialRampToValueAtTime(.001,w+1.35),S.connect(T),T.connect(R),R.connect(s),S.start(w+.12),S.stop(w+1.4),(g?[392,493.88,587.33,783.99]:[523.25,659.25,783.99]).forEach((M,D)=>{window.setTimeout(()=>d(M,1.15,(D-1.5)*.22,.13),520+D*90)})},playMusicChord(){!h()||!c.enabled||[523.25,659.25,783.99,1046.5].forEach((g,w)=>{window.setTimeout(()=>d(g,1.1,(w-1.5)*.25,.15),w*110)})},playCelestialMorph(g=!0){if(!h()||!c.enabled)return;(g?[523.25,659.25,783.99,987.77,1318.5,1567.98]:[1318.5,987.77,783.99,659.25,523.25]).forEach((S,T)=>{window.setTimeout(()=>d(S,1.35,(T-2.5)*.2,.12),T*95)})},updateSpatial:E,drawWaveform:x,dispose(){a&&clearTimeout(a),i&&i.close().catch(()=>{})}}}function Tr(i){let e=i;for(;e;){if(!e.visible)return!1;e=e.parent}return!0}function Sr(i){let e=i;for(;e;){if(e.userData&&e.userData.clipIgnore)return!0;e=e.parent}return!1}function Dp(i,e=64,t=[]){let n=i.geometry;if(!n||!n.attributes||!n.attributes.position)return t;let s=n.attributes.position,o=s.count;if(o===0)return t;let r=Math.max(1,Math.floor(o/e)),a=new U;for(let l=0;l<o;l+=r)a.fromBufferAttribute(s,l).applyMatrix4(i.matrixWorld),t.push(a.clone());return t}function Iv(i,e=.04){let t=new Sn,n=new Sn,s=!1;return i.traverse(o=>{!o.isMesh||!Tr(o)||Sr(o)||o.material&&o.material.transparent&&o.material.opacity<.35||o.geometry&&(o.geometry.boundingBox||o.geometry.computeBoundingBox(),n.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld),n.isEmpty()||(t.union(n),s=!0))}),!s||t.isEmpty()||e>0&&(t.expandByVector(new U(-e,-e*.5,-e)),t.min.x>=t.max.x||t.min.y>=t.max.y||t.min.z>=t.max.z)?null:t}function Lv(i,e){let t=Math.min(i.max.x,e.max.x)-Math.max(i.min.x,e.min.x),n=Math.min(i.max.y,e.max.y)-Math.max(i.min.y,e.min.y),s=Math.min(i.max.z,e.max.z)-Math.max(i.min.z,e.min.z);if(t<=0||n<=0||s<=0)return null;let o=Math.min(t,n,s),r=new U((Math.max(i.min.x,e.min.x)+Math.min(i.max.x,e.max.x))*.5,(Math.max(i.min.y,e.min.y)+Math.min(i.max.y,e.max.y))*.5,(Math.max(i.min.z,e.min.z)+Math.min(i.max.z,e.max.z))*.5);return{depth:o,overlap:[t,n,s],center:r}}function Ls(i,e){if(!e)return{visibleInCamera:!0,ndc:null};let t=i.clone().project(e);return{visibleInCamera:t.z>=-1&&t.z<=1&&Math.abs(t.x)<=1.02&&Math.abs(t.y)<=1.02,ndc:[Number(t.x.toFixed(3)),Number(t.y.toFixed(3)),Number(t.z.toFixed(3))]}}function Np(i){let{bookRoot:e,leftPageSurface:t,rightPageSurface:n,spineCenterGroup:s,fxRoot:o,bookAngleDeg:r,bookHalfW:a,bookDepth:l,camera:c=null,label:h=`angle=${r}`,backTol:u=.05,overflowTol:d=.08,overlapTol:f=.14,checkSolidOverlap:m=!0}=i;e.updateMatrixWorld(!0),o&&o.updateMatrixWorld(!0);let _=t.matrixWorld.clone().invert(),y=n.matrixWorld.clone().invert(),p=[],E=(S,T,R)=>{let b=S.get(T);(!b||R.depth>b.depth)&&S.set(T,R)},x=new Map,g=new Map;if(r<=5){let S=[{tag:"left-content",node:t},{tag:"right-content",node:n},{tag:"spine-content",node:s}];for(let T of S)T.node&&T.node.traverse(R=>{if(!(!R.isMesh||Sr(R))&&Tr(R)){let b=new U;R.getWorldPosition(b),p.push({kind:"closed-leak",label:h,subject:R.name||T.tag,target:"closed-cover",depth:1,worldPos:[b.x,b.y,b.z],...Ls(b,c),message:`0\xB0 \u5408\u62E2\u6001\u4E0B\u4ECD\u5B58\u5728\u53EF\u89C1\u5185\u90E8\u7F51\u683C ${R.name||T.tag}`})}});return p}let w=(S,T)=>{let R=T==="left"?_:y;S.traverse(b=>{if(!b.isMesh||!Tr(b)||Sr(b))return;let M=Hp(b)||`${T}-mesh`,D=Dp(b,48);for(let O of D){let F=O.clone().applyMatrix4(R);if(F.y<-u){let H=-F.y,V=Ls(O,c);E(x,`${T}:${M}`,{kind:"book-back",label:h,subject:M,target:`${T}-book-back`,depth:H,worldPos:[O.x,O.y,O.z],...V,message:`${M} \u7A7F\u51FA${T==="left"?"\u5DE6":"\u53F3"}\u4E66\u9875\u80CC\u9762 depth=${H.toFixed(3)}`})}if(r>=165){let H=Math.abs(F.x)-(a+d),V=Math.abs(F.z)-(l*.5+d),N=Math.max(H,V);if(N>0){let Q=Ls(O,c);E(g,`${T}:${M}`,{kind:"page-overflow",label:h,subject:M,target:`${T}-page-edge`,depth:N,worldPos:[O.x,O.y,O.z],...Q,message:`${M} \u6EA2\u51FA${T==="left"?"\u5DE6":"\u53F3"}\u4E66\u9875\u8FB9\u7F18 over=${N.toFixed(3)}`})}}else{let H=T==="left"?F.x-.18:-.18-F.x;if(H>d){let V=Ls(O,c);E(x,`${T}-cross:${M}`,{kind:"vfold-clip",label:h,subject:M,target:`${T==="left"?"right":"left"}-page-plane`,depth:H,worldPos:[O.x,O.y,O.z],...V,message:`${M} \u7FFB\u4E66\u65F6\u8D8A\u8FC7\u4E66\u810A\u4E2D\u7F1D cross=${H.toFixed(3)}`})}}}})};w(t,"left"),w(n,"right"),s&&r>=25&&s.traverse(S=>{if(!S.isMesh||!Tr(S)||Sr(S))return;let T=Hp(S)||"vfold-tree",R=Dp(S,36);for(let b of R){let M=b.clone().applyMatrix4(_),D=b.clone().applyMatrix4(y);if(M.x<-.12&&M.y<-.14){let O=-M.y;E(x,`vfold-l:${T}`,{kind:"vfold-clip",label:h,subject:T,target:"left-page-back",depth:O,worldPos:[b.x,b.y,b.z],...Ls(b,c),message:`${T} \u7A7F\u5165\u5DE6\u4E66\u9875\u80CC\u9762 depth=${O.toFixed(3)}`})}if(D.x>.12&&D.y<-.14){let O=-D.y;E(x,`vfold-r:${T}`,{kind:"vfold-clip",label:h,subject:T,target:"right-page-back",depth:O,worldPos:[b.x,b.y,b.z],...Ls(b,c),message:`${T} \u7A7F\u5165\u53F3\u4E66\u9875\u80CC\u9762 depth=${O.toFixed(3)}`})}}});for(let S of x.values())p.push(S);for(let S of g.values())p.push(S);if(m&&r>=165){let S=[],T=new Set,R=b=>{b&&b.traverse(M=>{if(!M.userData||!M.userData.clipEntity||T.has(M)||!Tr(M)||Sr(M))return;T.add(M);let D=Iv(M,Number(M.userData.clipShrink??.05));D&&S.push({name:M.userData.clipEntity,category:M.userData.clipCategory||"solid",allowWith:M.userData.clipAllowWith||[],box:D})})};R(t),R(n),R(s),R(o);for(let b=0;b<S.length;b++)for(let M=b+1;M<S.length;M++){let D=S[b],O=S[M];if(Dv(D,O))continue;let F=Lv(D.box,O.box);if(!F||F.depth<f)continue;let H=Ls(F.center,c);p.push({kind:"solid-overlap",label:h,subject:D.name,target:O.name,depth:F.depth,overlap:F.overlap.map(V=>Number(V.toFixed(3))),worldPos:[F.center.x,F.center.y,F.center.z],...H,message:`\u5B9E\u4F53\u7A7F\u6A21 ${D.name} <-> ${O.name} depth=${F.depth.toFixed(3)}`})}}return p}function Hp(i){let e=i;for(;e;){if(e.userData&&e.userData.clipEntity)return e.userData.clipEntity;e=e.parent}return null}function Dv(i,e){return!!(i.name===e.name||i.allowWith.includes(e.name)||e.allowWith.includes(i.name)||i.allowWith.includes(e.category)||e.allowWith.includes(i.category)||i.category==="train"&&e.category==="train"||i.category==="pine"&&e.category==="pine"||i.category==="plaza"&&e.category==="plaza")}function Bp(i){let e=new Re;e.name="clipping-debug-markers",e.userData.clipIgnore=!0,i.add(e);let t=new et(.22,12,12),n=new gt({color:16722731,transparent:!0,opacity:.82,depthTest:!1});return{show(s){this.clear();for(let o of s){let r=new C(t,n);r.position.set(o.worldPos[0],o.worldPos[1],o.worldPos[2]),r.renderOrder=999,e.add(r)}},clear(){for(;e.children.length>0;)e.remove(e.children[0])}}}var Up={menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',sliders:'<path d="M5 6h14M5 12h14M5 18h14"/><circle cx="9" cy="6" r="2" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="2" fill="currentColor" stroke="none"/><circle cx="10" cy="18" r="2" fill="currentColor" stroke="none"/>',orbit:'<path d="M4.5 12a7.5 3.6 0 1 0 15 0a7.5 3.6 0 1 0 -15 0"/><path d="M12 4.5a7.5 7.5 0 0 1 6.7 4.2"/><path d="M16.2 8.7h2.7V6"/>',map:'<path d="M3 6.5l6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',sound:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6"/><path d="M18 6.5a7.5 7.5 0 0 1 0 11"/>',soundOff:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9.5l5 5M20.5 9.5l-5 5"/>',snow:'<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/><path d="M9.5 5.2L12 7.2l2.5-2M9.5 18.8L12 16.8l2.5 2"/>',book:'<path d="M12 6.5c-2.2-1.6-5.2-2-8-1.5v12.5c2.8-.5 5.8-.1 8 1.5 2.2-1.6 5.2-2 8-1.5V5c-2.8-.5-5.8-.1-8 1.5z"/><path d="M12 6.5V19"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"/>',moon:'<path d="M19.5 14.5A7.5 7.5 0 1 1 9.5 4.5a5.8 5.8 0 0 0 10 10z"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 4.2 1.8c-.9.7-1.8 1.2-1.8 2.4"/><circle cx="12" cy="16.8" r=".9" fill="currentColor" stroke="none"/>',home:'<path d="M4 11l8-7 8 7"/><path d="M6.5 9.5V20h11V9.5"/>',reset:'<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3L4.5 9"/><path d="M4.5 4.5V9H9"/>',scissors:'<circle cx="6.5" cy="7.5" r="2.5"/><circle cx="6.5" cy="16.5" r="2.5"/><path d="M8.6 9L19 16.5M8.6 15L19 7.5"/>',play:'<path d="M7.5 5.5l11 6.5-11 6.5z" fill="currentColor" stroke="none"/>',pause:'<rect x="7" y="5.5" width="3.2" height="13" rx="1" fill="currentColor" stroke="none"/><rect x="13.8" y="5.5" width="3.2" height="13" rx="1" fill="currentColor" stroke="none"/>',prev:'<path d="M15 6l-6 6 6 6"/>',next:'<path d="M9 6l6 6-6 6"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',layers:'<path d="M12 4l8 4.2-8 4.3-8-4.3z"/><path d="M4 12.2l8 4.2 8-4.2"/><path d="M4 16.2l8 4.2 8-4.2"/>',pin:'<path d="M12 21s6.5-5.6 6.5-11a6.5 6.5 0 1 0-13 0c0 5.4 6.5 11 6.5 11z"/><circle cx="12" cy="10" r="2.2"/>',spark:'<path d="M12 3l2.2 6.2L20.5 12l-6.3 2.8L12 21l-2.2-6.2L3.5 12l6.3-2.8z"/>',whistle:'<path d="M4 14.5a5 5 0 1 1 8.5 3.6H4z"/><path d="M12.5 12H20l-2-3h-5.5"/><path d="M16 5.5v2M19.5 6.5l-1.3 1.3"/>',compass:'<circle cx="12" cy="12" r="9"/><polygon points="12,6 14.4,12 12,18 9.6,12" fill="currentColor" stroke="none" opacity="0.22"/><path d="M12 6l2.4 6L12 18l-2.4-6z"/>'};function mt(i){return`<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${Up[i]||Up.spark}</svg></span>`}function kp(i){i.innerHTML=`
    <div class="app-shell">
      <!-- \u9876\u90E8\u5BFC\u822A\u680F (56px) -->
      <header class="topbar">
        <div class="topbar-left">
          <button type="button" class="icon-btn mobile-only" id="btn-left-drawer" aria-label="\u6253\u5F00\u624B\u4F5C\u5BFC\u89C8">
            ${mt("menu")}
          </button>
          <div class="brand">
            <span class="brand-mark" aria-hidden="true">${mt("book")}</span>
            <span class="brand-title">\u7EB8\u827A\u7AE5\u8BDD\u5FAE\u7F29\u5723\u8BDE\u666F\u89C2</span>
          </div>
          <span class="status-pill" id="mode-badge">\u81EA\u7531\u73AF\u7ED5</span>
        </div>

        <div class="topbar-right">
          <button type="button" class="pill-btn" id="btn-toggle-theme" title="\u5E73\u6ED1\u8F6C\u6362\u573A\u666F\u98CE\u683C\uFF08\u5FEB\u6377\u952E T\uFF09">
            ${mt("spark")}
            <span class="pill-label">\u84B8\u6C7D\u670B\u514B</span>
          </button>
          <button type="button" class="pill-btn" id="btn-toggle-book" title="\u7FFB\u5F00\u6216\u5408\u4E0A\u7ACB\u4F53\u4E66">
            ${mt("book")}
            <span class="pill-label">\u5408\u4E0A\u7ACB\u4F53\u4E66</span>
          </button>
          <button type="button" class="pill-btn" id="btn-toggle-daynight" title="\u4E00\u952E\u5207\u6362\u663C\u591C\u6C1B\u56F4">
            ${mt("moon")}
            <span class="pill-label">\u96EA\u591C\u6A21\u5F0F</span>
          </button>
          <button type="button" class="pill-btn" id="btn-toggle-audio" title="\u5F00\u542F\u6216\u5173\u95ED\u7A7A\u95F4\u97F3\u6548">
            ${mt("soundOff")}
            <span class="pill-label">\u97F3\u6548\u5173\u95ED</span>
          </button>
          <button type="button" class="icon-btn" id="btn-help" title="\u64CD\u4F5C\u6307\u5357" aria-label="\u64CD\u4F5C\u6307\u5357">
            ${mt("help")}
          </button>
          <button type="button" class="icon-btn mobile-only" id="btn-right-drawer" aria-label="\u6253\u5F00\u63A7\u5236\u9762\u677F">
            ${mt("sliders")}
          </button>
        </div>
      </header>

      <div class="workspace">
        <div class="drawer-backdrop" id="drawer-backdrop" hidden></div>

        <!-- \u5DE6\u4FA7\u624B\u4F5C\u5BFC\u89C8\u680F (248px) -->
        <aside class="sidebar-left" id="sidebar-left" aria-label="\u624B\u4F5C\u5BFC\u89C8">
          <div class="drawer-head mobile-only">
            <span class="panel-heading">\u624B\u4F5C\u5BFC\u89C8</span>
            <button type="button" class="icon-btn" id="btn-close-left" aria-label="\u5173\u95ED\u5BFC\u89C8">${mt("close")}</button>
          </div>

          <section class="nav-section">
            <h2 class="section-label">\u6838\u5FC3\u6A21\u5F0F</h2>
            <nav class="mode-list" aria-label="\u4E3B\u5BFC\u822A\u6A21\u5F0F">
              <button type="button" class="mode-item is-active" data-nav="overview">
                ${mt("orbit")}
                <span>\u7FFB\u5F00\u5168\u666F</span>
              </button>
              <button type="button" class="mode-item" data-nav="tour">
                ${mt("map")}
                <span>\u7EB8\u827A\u6F2B\u6E38</span>
              </button>
              <button type="button" class="mode-item" data-nav="sounds">
                ${mt("sound")}
                <span>\u624B\u5DE5\u4F5C\u574A\u58F0\u6548</span>
              </button>
              <button type="button" class="mode-item" data-nav="weather">
                ${mt("snow")}
                <span>\u526A\u7EB8\u5929\u6C14</span>
              </button>
            </nav>
          </section>

          <section class="nav-section">
            <h2 class="section-label">\u5730\u6807\u901F\u89C8</h2>
            <ul class="landmark-list" id="landmark-list">
              ${Mn.map(o=>`
                <li>
                  <button type="button" class="landmark-item" data-landmark="${o.id}">
                    <span class="landmark-code">${o.code}</span>
                    <span class="landmark-name">${o.shortName}</span>
                  </button>
                </li>`).join("")}
            </ul>
          </section>
        </aside>

        <!-- \u4E2D\u592E 3D \u821E\u53F0\u533A -->
        <main class="stage-column">
          <div class="viewport-frame" id="viewport-frame">
            <canvas id="scene-canvas" aria-label="\u7EB8\u827A\u7AE5\u8BDD\u5FAE\u7F29\u5723\u8BDE\u666F\u89C2 3D \u4EA4\u4E92\u753B\u5E03"></canvas>

            <!-- \u7206\u70B8\u62C6\u89E3\u89C6\u56FE\u5C42\u7EA7\u6807\u7B7E\u5C42 -->
            <div class="overlay-layer layer-labels" id="exploded-label-layer"></div>

            <!-- \u7EB8\u827A\u6F2B\u6E38\u6B65\u8FDB\u6D6E\u6761\uFF08\u4EC5\u6F2B\u6E38\u6A21\u5F0F\u663E\u793A\uFF09 -->
            <div class="tour-bar" id="tour-bar" hidden>
              <button type="button" class="mini-btn" id="btn-tour-prev" aria-label="\u4E0A\u4E00\u7AD9">${mt("prev")}</button>
              <button type="button" class="mini-btn" id="btn-tour-play" aria-label="\u81EA\u52A8\u64AD\u653E/\u6682\u505C">${mt("pause")}</button>
              <span class="tour-status" id="tour-status">01 / 06 \xB7 \u6298\u7EB8\u624B\u98CE\u7434\u5723\u8BDE\u6811</span>
              <button type="button" class="mini-btn" id="btn-tour-next" aria-label="\u4E0B\u4E00\u7AD9">${mt("next")}</button>
              <button type="button" class="mini-btn" id="btn-tour-exit" aria-label="\u9000\u51FA\u6F2B\u6E38">${mt("close")}</button>
            </div>

            <!-- \u53F3\u4E0A\u6307\u5357\u9488 + \u4FEF\u4EF0\u89D2 HUD\uFF08Sheet [06/10]\uFF09 -->
            <div class="viewport-hud-tr">
              <button type="button" class="compass-btn" id="btn-compass" title="\u70B9\u51FB\u56DE\u6B63\u5317\u65B9\u89C6\u89D2">
                <span class="compass-needle" id="compass-needle"></span>
                <span class="compass-label">N</span>
              </button>
              <span class="hud-readout" id="hud-pitch">\u4EF0\u89D2 38\xB0</span>
            </div>

            <!-- \u53F3\u4E0B\u7AD6\u5411\u7F29\u653E\u5FAE\u63A7\u4EF6\u4E0E\u590D\u4F4D\u6309\u94AE\uFF08Sheet [06/10]\uFF09 -->
            <div class="viewport-hud-br">
              <button type="button" class="hud-btn" id="btn-zoom-in" title="\u653E\u5927\u89C6\u89D2" aria-label="\u653E\u5927">${mt("plus")}</button>
              <span class="hud-zoom-val" id="hud-zoom">1.8x</span>
              <button type="button" class="hud-btn" id="btn-zoom-out" title="\u7F29\u5C0F\u89C6\u89D2" aria-label="\u7F29\u5C0F">${mt("minus")}</button>
              <button type="button" class="hud-btn" id="btn-reset-view" title="\u590D\u4F4D\u5168\u666F\u89C6\u89D2" aria-label="\u590D\u4F4D\u89C6\u89D2">${mt("reset")}</button>
            </div>

            <!-- \u6298\u7EB8\u5C55\u5F00\u5F0F\u4FE1\u606F\u5361\uFF08Sheet [07/10]\uFF0C\u5DE6\u53F3\u81EA\u52A8\u53CD\u5411\u505C\u9760\u907F\u514D\u906E\u6321\u76EE\u6807\uFF09 -->
            <article class="story-card" id="story-card" hidden aria-live="polite">
              <span class="card-tape" aria-hidden="true"></span>
              <button type="button" class="card-close" id="btn-card-close" aria-label="\u5173\u95ED\u6545\u4E8B\u5361">${mt("close")}</button>
              <div class="card-meta">
                <span class="card-code" id="card-code">01</span>
                <span class="card-category" id="card-category">\u4E2D\u5FC3\u5730\u6807</span>
              </div>
              <h3 class="card-title" id="card-title">\u6298\u7EB8\u624B\u98CE\u7434\u5723\u8BDE\u6811</h3>
              <div class="card-illustration" id="card-illustration"></div>
              <p class="card-story" id="card-story"></p>
              <p class="card-craft" id="card-craft"></p>
              <div class="card-actions">
                <button type="button" class="primary-btn" id="btn-card-action">
                  ${mt("spark")}
                  <span id="card-action-label">\u594F\u54CD\u516B\u97F3\u76D2</span>
                </button>
                <button type="button" class="secondary-btn" id="btn-card-sound" title="\u8BD5\u542C\u5730\u6807\u7A7A\u95F4\u97F3\u6548">
                  ${mt("sound")}
                </button>
              </div>
            </article>

            <!-- \u8F7B\u63D0\u793A Toast -->
            <div class="toast" id="toast" hidden role="status"></div>
          </div>

          <!-- \u72EC\u7ACB\u5E95\u90E8\u63A7\u5236\u680F\uFF1A3D \u89C6\u53E3\u63A7\u5236\u5668 + \u7AE5\u8BDD\u663C\u591C\u8F74\uFF08Sheet [01/10], [08/10]\uFF09 -->
          <section class="bottom-dock" aria-label="\u89C6\u53E3\u63A7\u5236\u4E0E\u7AE5\u8BDD\u663C\u591C\u8F74">
            <div class="dock-controls">
              <button type="button" class="dock-btn" id="btn-auto-orbit" title="360\xB0 \u81EA\u52A8\u73AF\u7ED5" aria-pressed="false">
                ${mt("orbit")}
                <span>\u73AF\u7ED5</span>
              </button>
              <button type="button" class="dock-btn" id="btn-replay-open" title="\u4ECE 0\xB0 \u91CD\u64AD\u7ACB\u4F53\u4E66\u5F39\u51FA\u52A8\u753B">
                ${mt("book")}
                <span>\u91CD\u64AD\u7FFB\u4E66</span>
              </button>
              <button type="button" class="dock-btn" id="btn-dock-home" title="\u56DE\u5230\u5168\u666F\u4E3B\u9875">
                ${mt("home")}
                <span>\u5168\u666F</span>
              </button>
              <button type="button" class="dock-btn" id="btn-dock-blueprint" title="\u6298\u75D5\u88C1\u5207\u84DD\u56FE" aria-pressed="false">
                ${mt("scissors")}
                <span>\u6298\u75D5\u7EBF</span>
              </button>
            </div>

            <div class="timeline-group">
              <div class="timeline-header">
                <span class="timeline-title">\u7AE5\u8BDD\u663C\u591C\u8F74</span>
                <span class="timeline-readout" id="time-readout">14:12 \xB7 \u5348\u540E</span>
              </div>
              <input type="range" id="slider-time" class="time-slider" min="6" max="24" step="0.1" value="14.2" aria-label="\u663C\u591C\u65F6\u95F4\u7EBF" />
              <div class="time-marks">
                <button type="button" class="time-mark" data-hour="7.0">\u6E05\u6668</button>
                <button type="button" class="time-mark is-active" data-hour="13.5">\u5348\u540E</button>
                <button type="button" class="time-mark" data-hour="17.5">\u9EC4\u660F</button>
                <button type="button" class="time-mark" data-hour="22.0">\u96EA\u591C</button>
              </div>
            </div>
          </section>
        </main>

        <!-- \u53F3\u4FA7\u624B\u4F5C\u63A7\u5236\u9762\u677F (296px) -->
        <aside class="sidebar-right" id="sidebar-right" aria-label="\u624B\u4F5C\u4EA4\u4E92\u63A7\u5236">
          <div class="drawer-head mobile-only">
            <span class="panel-heading">\u573A\u666F\u63A7\u5236</span>
            <button type="button" class="icon-btn" id="btn-close-right" aria-label="\u5173\u95ED\u63A7\u5236\u9762\u677F">${mt("close")}</button>
          </div>

          <div class="control-scroll" id="control-scroll">
            <!-- \u5206\u533A 0\uFF1A\u573A\u666F\u98CE\u683C\u53D8\u6362\uFF08\u53EF\u6269\u5C55\u591A\u98CE\u683C\u4E3B\u9898\uFF09 -->
            <section class="ctrl-section" id="section-theme">
              <div class="ctrl-head">
                <h2 class="section-label">\u573A\u666F\u98CE\u683C\u53D8\u6362</h2>
                <span class="phase-tag" id="theme-phase-tag">\u7AE5\u8BDD\u7EB8\u827A</span>
              </div>

              <div class="btn-pair btn-trio">
                <button type="button" class="secondary-btn is-full is-active" data-theme-btn="papercraft">
                  <span>\u7AE5\u8BDD\u7EB8\u827A</span>
                </button>
                <button type="button" class="secondary-btn is-full" data-theme-btn="steampunk">
                  <span>\u84B8\u6C7D\u670B\u514B</span>
                </button>
                <button type="button" class="secondary-btn is-full" data-theme-btn="constellation">
                  <span>\u661F\u7A7A\u661F\u5EA7</span>
                </button>
              </div>

              <label class="slider-row">
                <div class="slider-meta">
                  <span>\u8FC7\u6E21\u53D8\u5F62\u8FDB\u5EA6</span>
                  <span class="slider-val" id="val-theme-morph">0%</span>
                </div>
                <input type="range" id="slider-theme-morph" min="0" max="100" step="1" value="0" aria-label="\u573A\u666F\u98CE\u683C\u8FC7\u6E21\u8FDB\u5EA6" />
              </label>
            </section>

            <!-- \u5206\u533A 1\uFF1A\u7ACB\u4F53\u6298\u7EB8\u4E0E\u5C42\u7EA7 -->
            <section class="ctrl-section">
              <div class="ctrl-head">
                <h2 class="section-label">\u7ACB\u4F53\u6298\u7EB8\u4E0E\u5C42\u7EA7</h2>
                <span class="phase-tag" id="book-phase-tag">180\xB0 \u5B8C\u5168\u5C55\u5F00</span>
              </div>

              <label class="slider-row">
                <div class="slider-meta">
                  <span>\u7ACB\u4F53\u4E66\u5F00\u5408\u89D2</span>
                  <span class="slider-val" id="val-book-angle">180\xB0</span>
                </div>
                <input type="range" id="slider-book-angle" min="0" max="180" step="1" value="180" />
              </label>

              <div class="switch-row">
                <span>\u5C42\u7EA7\u7206\u70B8\u68C0\u89C6</span>
                <input type="checkbox" class="toggle-switch" id="chk-exploded" />
              </div>

              <label class="slider-row" id="row-exploded-gap">
                <div class="slider-meta">
                  <span>\u5206\u5C42\u95F4\u8DDD</span>
                  <span class="slider-val" id="val-exploded">0%</span>
                </div>
                <input type="range" id="slider-exploded" min="0" max="100" step="1" value="0" />
              </label>

              <div class="switch-row">
                <span>\u6298\u75D5\u88C1\u5207\u84DD\u56FE</span>
                <input type="checkbox" class="toggle-switch" id="chk-blueprint" />
              </div>
            </section>

            <!-- \u5206\u533A 2\uFF1A\u955C\u5934\u4E0E\u5FAE\u7F29\u666F\u6DF1 -->
            <section class="ctrl-section">
              <h2 class="section-label">\u955C\u5934\u4E0E\u666F\u6DF1</h2>

              <label class="slider-row">
                <div class="slider-meta">
                  <span>\u955C\u5934\u7F29\u653E</span>
                  <span class="slider-val" id="val-zoom">1.8x</span>
                </div>
                <input type="range" id="slider-zoom" min="1" max="10" step="0.1" value="1.8" />
              </label>

              <label class="slider-row">
                <div class="slider-meta">
                  <span>\u5FAE\u7F29\u79FB\u8F74\u666F\u6DF1</span>
                  <span class="slider-val" id="val-dof">0%</span>
                </div>
                <input type="range" id="slider-dof" min="0" max="100" step="1" value="0" />
              </label>
            </section>

            <!-- \u5206\u533A 3\uFF1A\u7EB8\u827A\u52A8\u529B\u5B66 -->
            <section class="ctrl-section">
              <h2 class="section-label">\u7EB8\u827A\u52A8\u529B\u5B66</h2>

              <label class="slider-row">
                <div class="slider-meta">
                  <span>\u673A\u5173\u8F6C\u901F</span>
                  <span class="slider-val" id="val-rpm">28 RPM</span>
                </div>
                <input type="range" id="slider-rpm" min="0" max="60" step="1" value="28" />
              </label>

              <div class="btn-pair">
                <button type="button" class="secondary-btn is-full" id="btn-kinetics-play">
                  ${mt("pause")}
                  <span>\u6682\u505C\u673A\u5173</span>
                </button>
                <button type="button" class="crimson-btn is-full" id="btn-train-whistle">
                  ${mt("whistle")}
                  <span>\u706B\u8F66\u9E23\u7B1B</span>
                </button>
              </div>
            </section>

            <!-- \u5206\u533A 4\uFF1A\u5929\u6C14\u4E0E\u526A\u7EB8\u7C92\u5B50 -->
            <section class="ctrl-section" id="section-weather">
              <h2 class="section-label">\u526A\u7EB8\u5929\u6C14</h2>

              <div class="switch-row">
                <span>\u98D8\u96EA\u7C92\u5B50</span>
                <input type="checkbox" class="toggle-switch" id="chk-snow" checked />
              </div>

              <div class="switch-row">
                <span>\u526A\u7EB8\u5F69\u5C51\u6A21\u5F0F</span>
                <input type="checkbox" class="toggle-switch" id="chk-confetti" />
              </div>

              <label class="slider-row">
                <div class="slider-meta">
                  <span>\u7C92\u5B50\u5BC6\u5EA6</span>
                  <span class="slider-val" id="val-snow-density">65%</span>
                </div>
                <input type="range" id="slider-snow-density" min="10" max="100" step="1" value="65" />
              </label>

              <label class="slider-row">
                <div class="slider-meta">
                  <span>\u98CE\u901F\u6F02\u79FB</span>
                  <span class="slider-val" id="val-wind">35%</span>
                </div>
                <input type="range" id="slider-wind" min="0" max="100" step="1" value="35" />
              </label>
            </section>

            <!-- \u5206\u533A 5\uFF1A\u7A7A\u95F4\u97F3\u666F\u8C03\u97F3\u53F0 -->
            <section class="ctrl-section" id="section-audio">
              <h2 class="section-label">\u7A7A\u95F4\u97F3\u666F\u8C03\u97F3\u53F0</h2>

              <div class="switch-row">
                <span>\u7A7A\u95F4\u97F3\u6E90\u5149\u5708</span>
                <input type="checkbox" class="toggle-switch" id="chk-audio-nodes" />
              </div>

              <label class="slider-row">
                <div class="slider-meta">
                  <span>\u4E3B\u97F3\u91CF</span>
                  <span class="slider-val" id="val-vol-master">72%</span>
                </div>
                <input type="range" id="slider-vol-master" min="0" max="100" step="1" value="72" />
              </label>

              <label class="slider-row">
                <div class="slider-meta">
                  <span>\u516B\u97F3\u76D2\u97F3\u4E50</span>
                  <span class="slider-val" id="val-vol-music">65%</span>
                </div>
                <input type="range" id="slider-vol-music" min="0" max="100" step="1" value="65" />
              </label>

              <label class="slider-row">
                <div class="slider-meta">
                  <span>\u51AC\u65E5\u98CE\u96EA\u5E95\u566A</span>
                  <span class="slider-val" id="val-vol-ambient">55%</span>
                </div>
                <input type="range" id="slider-vol-ambient" min="0" max="100" step="1" value="55" />
              </label>

              <label class="slider-row">
                <div class="slider-meta">
                  <span>\u673A\u5173\u97F3\u6548</span>
                  <span class="slider-val" id="val-vol-sfx">80%</span>
                </div>
                <input type="range" id="slider-vol-sfx" min="0" max="100" step="1" value="80" />
              </label>

              <canvas id="waveform-canvas" class="waveform-canvas" width="248" height="48" aria-label="\u5B9E\u65F6\u58F0\u6CE2\u66F2\u7EBF"></canvas>
            </section>
          </div>
        </aside>
      </div>
    </div>

    <!-- \u64CD\u4F5C\u6307\u5357\u6A21\u6001\u6846 -->
    <div class="modal-overlay" id="help-modal" hidden role="dialog" aria-modal="true" aria-labelledby="help-title">
      <div class="modal-card">
        <div class="modal-head">
          <h2 id="help-title">\u7EB8\u827A\u7ACB\u4F53\u4E66\u64CD\u4F5C\u6307\u5357</h2>
          <button type="button" class="icon-btn" id="btn-help-close" aria-label="\u5173\u95ED\u6307\u5357">${mt("close")}</button>
        </div>
        <ul class="help-list">
          <li><strong>\u5DE6\u952E\u62D6\u62FD / \u5355\u6307\u6ED1\u52A8</strong><span>360\xB0 \u73AF\u7ED5\u89C2\u5BDF\uFF08\u4FEF\u4EF0\u89D2\u9650\u5236\u5728 20\xB0~75\xB0\uFF0C\u9632\u6B62\u7A7F\u5230\u4E66\u5E95\uFF09</span></li>
          <li><strong>\u6EDA\u8F6E / \u53CC\u6307\u634F\u5408</strong><span>\u5728 1.0x~10.0x \u4E4B\u95F4\u5E73\u6ED1\u7F29\u653E\u5FAE\u7F29\u7EC6\u8282</span></li>
          <li><strong>\u70B9\u51FB\u70ED\u70B9\u6216\u5EFA\u7B51</strong><span>\u5E73\u6ED1\u98DE\u5411\u8BE5\u5730\u6807\u5E76\u5C55\u5F00\u6298\u7EB8\u6545\u4E8B\u5361\uFF0C\u53EF\u89E6\u53D1\u4E13\u5C5E\u673A\u5173</span></li>
          <li><strong>\u53CC\u51FB\u7A7A\u767D\u684C\u9762</strong><span>\u5FEB\u901F\u590D\u4F4D\u5168\u666F\u673A\u4F4D</span></li>
          <li><strong>\u5E95\u90E8\u7AE5\u8BDD\u663C\u591C\u8F74</strong><span>\u5728\u6E05\u6668\u3001\u5348\u540E\u3001\u9EC4\u660F\u3001\u96EA\u591C\u4E4B\u95F4\u65E0\u7EA7\u5207\u6362\u5149\u7167\u4E0E\u70B9\u706F</span></li>
          <li><strong>\u7ACB\u4F53\u4E66\u5F00\u5408 & \u5206\u5C42\u62C6\u89E3</strong><span>\u5728\u53F3\u4FA7\u8C03\u8282 0\xB0~180\xB0 \u6298\u53E0\u59FF\u6001\u6216\u62C9\u5F00 6 \u5927\u7EB8\u827A\u7ED3\u6784\u5C42</span></li>
          <li><strong>\u573A\u666F\u98CE\u683C\u53D8\u6362</strong><span>\u70B9\u51FB\u9876\u680F\u300C\u84B8\u6C7D\u670B\u514B\u300D\u6216\u6309 <code>T</code> \u952E\u5E73\u6ED1\u53D8\u5F62\uFF0C\u4EA6\u53EF\u7528\u53F3\u4FA7\u8FDB\u5EA6\u6761\u65E0\u7EA7\u62D6\u62FD</span></li>
          <li><strong>\u952E\u76D8\u5FEB\u6377\u952E</strong><span><code>1~6</code> \u76F4\u8FBE\u5730\u6807 \xB7 <code>T</code> \u5207\u6362\u98CE\u683C \xB7 <code>Space</code> \u542F\u505C\u673A\u5173 \xB7 <code>\u2190/\u2192</code> \u5207\u6362\u6F2B\u6E38 \xB7 <code>Esc</code> \u5173\u95ED\u5F39\u7A97</span></li>
        </ul>
      </div>
    </div>
  `;let e=i.querySelector("#exploded-label-layer"),t=fn.map(o=>{let r=document.createElement("span");return r.className="layer-tag",r.textContent=o.name,r.hidden=!0,e.appendChild(r),{layer:o,el:r}}),n=o=>i.querySelector(o),s=null;return{el:{viewport:n("#viewport-frame"),canvas:n("#scene-canvas"),waveform:n("#waveform-canvas"),modeBadge:n("#mode-badge"),sidebarLeft:n("#sidebar-left"),sidebarRight:n("#sidebar-right"),drawerBackdrop:n("#drawer-backdrop"),btnLeftDrawer:n("#btn-left-drawer"),btnRightDrawer:n("#btn-right-drawer"),btnCloseLeft:n("#btn-close-left"),btnCloseRight:n("#btn-close-right"),btnToggleBook:n("#btn-toggle-book"),btnToggleTheme:n("#btn-toggle-theme"),btnToggleDayNight:n("#btn-toggle-daynight"),themeButtons:Array.from(i.querySelectorAll("[data-theme-btn]")),themePhaseTag:n("#theme-phase-tag"),sliderThemeMorph:n("#slider-theme-morph"),valThemeMorph:n("#val-theme-morph"),btnToggleAudio:n("#btn-toggle-audio"),btnHelp:n("#btn-help"),btnHelpClose:n("#btn-help-close"),helpModal:n("#help-modal"),navButtons:Array.from(i.querySelectorAll("[data-nav]")),landmarkButtons:Array.from(i.querySelectorAll(".landmark-item")),tourBar:n("#tour-bar"),tourStatus:n("#tour-status"),btnTourPrev:n("#btn-tour-prev"),btnTourPlay:n("#btn-tour-play"),btnTourNext:n("#btn-tour-next"),btnTourExit:n("#btn-tour-exit"),btnCompass:n("#btn-compass"),compassNeedle:n("#compass-needle"),hudPitch:n("#hud-pitch"),hudZoom:n("#hud-zoom"),btnZoomIn:n("#btn-zoom-in"),btnZoomOut:n("#btn-zoom-out"),btnResetView:n("#btn-reset-view"),storyCard:n("#story-card"),cardCode:n("#card-code"),cardCategory:n("#card-category"),cardTitle:n("#card-title"),cardIllustration:n("#card-illustration"),cardStory:n("#card-story"),cardCraft:n("#card-craft"),btnCardClose:n("#btn-card-close"),btnCardAction:n("#btn-card-action"),cardActionLabel:n("#card-action-label"),btnCardSound:n("#btn-card-sound"),btnAutoOrbit:n("#btn-auto-orbit"),btnReplayOpen:n("#btn-replay-open"),btnDockHome:n("#btn-dock-home"),btnDockBlueprint:n("#btn-dock-blueprint"),sliderTime:n("#slider-time"),timeReadout:n("#time-readout"),timeMarks:Array.from(i.querySelectorAll(".time-mark")),bookPhaseTag:n("#book-phase-tag"),sliderBookAngle:n("#slider-book-angle"),valBookAngle:n("#val-book-angle"),chkExploded:n("#chk-exploded"),sliderExploded:n("#slider-exploded"),valExploded:n("#val-exploded"),chkBlueprint:n("#chk-blueprint"),sliderZoom:n("#slider-zoom"),valZoom:n("#val-zoom"),sliderDof:n("#slider-dof"),valDof:n("#val-dof"),sliderRpm:n("#slider-rpm"),valRpm:n("#val-rpm"),btnKineticsPlay:n("#btn-kinetics-play"),btnTrainWhistle:n("#btn-train-whistle"),chkSnow:n("#chk-snow"),chkConfetti:n("#chk-confetti"),sliderSnowDensity:n("#slider-snow-density"),valSnowDensity:n("#val-snow-density"),sliderWind:n("#slider-wind"),valWind:n("#val-wind"),chkAudioNodes:n("#chk-audio-nodes"),sliderVolMaster:n("#slider-vol-master"),valVolMaster:n("#val-vol-master"),sliderVolMusic:n("#slider-vol-music"),valVolMusic:n("#val-vol-music"),sliderVolAmbient:n("#slider-vol-ambient"),valVolAmbient:n("#val-vol-ambient"),sliderVolSfx:n("#slider-vol-sfx"),valVolSfx:n("#val-vol-sfx"),sectionWeather:n("#section-weather"),sectionAudio:n("#section-audio"),explodedLabelEls:t,toast:n("#toast")},showToast(o){let r=n("#toast");r.textContent=o,r.hidden=!1,r.classList.add("is-visible"),clearTimeout(s),s=window.setTimeout(()=>{r.classList.remove("is-visible"),window.setTimeout(()=>{r.hidden=!0},220)},2400)},syncTimeUI(o){let r=Gh(o);n("#slider-time").value=String(o),n("#time-readout").textContent=`${Uf(o)} \xB7 ${r.label}`,i.querySelectorAll(".time-mark").forEach(h=>{let u=Number(h.dataset.hour);h.classList.toggle("is-active",Gh(u).key===r.key)});let a=r.key==="night",l=n(".app-shell");l&&(l.dataset.theme=a?"night":"day");let c=n("#btn-toggle-daynight");c.innerHTML=`${mt(a?"sun":"moon")}<span class="pill-label">${a?"\u56DE\u5230\u5348\u540E":"\u96EA\u591C\u6A21\u5F0F"}</span>`},syncBookUI(o){let r=Math.round(o),a=Bf(r);n("#slider-book-angle").value=String(r),n("#val-book-angle").textContent=`${r}\xB0`,n("#book-phase-tag").textContent=a.label;let l=n("#btn-toggle-book"),c=r<30;l.innerHTML=`${mt("book")}<span class="pill-label">${c?"\u7FFB\u5F00\u7ACB\u4F53\u4E66":"\u5408\u4E0A\u7ACB\u4F53\u4E66"}</span>`},syncAudioUI(o){let r=n("#btn-toggle-audio");r.classList.toggle("is-active",o),r.innerHTML=`${mt(o?"sound":"soundOff")}<span class="pill-label">${o?"\u97F3\u6548\u5F00\u542F":"\u97F3\u6548\u5173\u95ED"}</span>`},syncThemeUI(o,r,a="papercraft"){let l=Math.round(Math.max(0,Math.min(1,o))*100),c=a==="steampunk"&&o>=.5,h=a==="constellation"&&o>=.5,u=h?"constellation":c?"steampunk":"papercraft",d=n(".app-shell");d&&(d.dataset.style=u),n("#slider-theme-morph").value=String(l),n("#val-theme-morph").textContent=`${l}%`,n("#theme-phase-tag").textContent=r||(h?"\u661F\u7A7A\u661F\u5EA7":c?"\u84B8\u6C7D\u670B\u514B":"\u7AE5\u8BDD\u7EB8\u827A"),i.querySelectorAll("[data-theme-btn]").forEach(m=>{m.classList.toggle("is-active",m.dataset.themeBtn===u)});let f=n("#btn-toggle-theme");if(f){f.classList.toggle("is-active",c||h);let m=h?"\u8FD8\u539F\u7EB8\u827A":c?"\u661F\u7A7A\u661F\u5EA7":"\u84B8\u6C7D\u670B\u514B";f.innerHTML=`${mt("spark")}<span class="pill-label">${m}</span>`}},openStoryCard(o,r){if(!o){n("#story-card").hidden=!0;return}n("#card-code").textContent=o.code,n("#card-category").textContent=o.category,n("#card-title").textContent=o.name,n("#card-illustration").innerHTML=Gf(o.id),n("#card-story").textContent=o.story,n("#card-craft").textContent=o.craftNote,n("#card-action-label").textContent=o.actionLabel;let a=n("#story-card");a.classList.toggle("dock-left",r>=.5),a.classList.toggle("dock-right",r<.5),a.hidden=!1,a.classList.remove("is-unfolding"),a.offsetWidth,a.classList.add("is-unfolding")},syncCameraHud(o,r,a){let l=zh(o);n("#compass-needle").style.transform=`rotate(${l.toFixed(1)}deg)`;let c=Math.round(90-zh(r));n("#hud-pitch").textContent=`\u4EF0\u89D2 ${c}\xB0`;let h=`${a.toFixed(1)}x`;n("#hud-zoom").textContent=h,n("#val-zoom").textContent=h,n("#slider-zoom").value=a.toFixed(1)},setDrawer(o,r){let a=n("#sidebar-left"),l=n("#sidebar-right"),c=n("#drawer-backdrop");o==="left"?(a.classList.toggle("is-open",r),r&&l.classList.remove("is-open")):o==="right"?(l.classList.toggle("is-open",r),r&&a.classList.remove("is-open")):(a.classList.remove("is-open"),l.classList.remove("is-open")),c.hidden=!(a.classList.contains("is-open")||l.classList.contains("is-open"))}}}var Hv=34,Ru=4.6,Au=24,Cu=new U(.4,11.4,21.8),Pu=new U(0,1.35,.25),Nv=new U(2.8,15.2,26.8),Bv=new U(0,2.9,0);async function Uv(){let i=document.getElementById("app");if(!i)return;let e=kp(i),{el:t}=e,n=/Android|iPhone|iPad|iPod|Mobile|MicroMessenger|WeChat/i.test(navigator.userAgent||"")||!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches),s=n?1:1.75,o=new Ma({canvas:t.canvas,antialias:!0,powerPreference:"default"});o.setPixelRatio(Math.min(window.devicePixelRatio||1,s)),o.shadowMap.enabled=!0,o.shadowMap.type=n?qa:xh,o.shadowMap.autoUpdate=!1,o.shadowMap.needsUpdate=!0,o.toneMapping=gr,o.toneMappingExposure=.94,o.outputColorSpace=Nt;let r=new bs,a=new _o(o),l=new tl,c=new C(new Mt(18,18),new gt({color:16767382,side:xt}));c.position.set(0,12,6),c.lookAt(0,0,0);let h=new C(new Mt(14,10),new gt({color:16759132,side:xt}));h.position.set(12,5,4),h.lookAt(0,0,0);let u=new C(new Mt(14,12),new gt({color:3429762,side:xt}));u.position.set(-12,6,-6),u.lookAt(0,0,0),l.add(c,h,u);let d=a.fromScene(l,.04),f=new bs;f.background=new ve(791590);let m=new C(new Mt(18,14),new gt({color:16775922,side:xt}));m.position.set(10,11,10),m.lookAt(0,0,0);let _=new C(new Mt(20,20),new gt({color:10665983,side:xt}));_.position.set(0,14,0),_.lookAt(0,0,0);let y=new C(new Mt(16,12),new gt({color:8033023,side:xt}));y.position.set(-12,7,-8),y.lookAt(0,0,0);let p=new C(new Mt(12,10),new gt({color:16770238,side:xt}));p.position.set(12,3,-4),p.lookAt(0,0,0),f.add(m,_,y,p);let E=a.fromScene(f,.035);r.environment=d.texture,r.environmentIntensity=.26;let x=new en(36,16/9,.5,85);x.position.copy(Cu);let g=new el(x,t.canvas);g.target.copy(Pu),g.enableDamping=!0,g.dampingFactor=.065,g.minDistance=Ru,g.maxDistance=Hv,g.minPolarAngle=Ps.degToRad(15),g.maxPolarAngle=Ps.degToRad(70),g.autoRotateSpeed=.85,g.update();let w=[],S=Of(),T=zf(S,w),R=n?2:Math.min(8,o.capabilities.getMaxAnisotropy()||4),b=async()=>{if(window.location.protocol==="file:")return null;try{let re=await new nl().loadAsync("./assets/env/victorian_studio.hdr?v=23");re.mapping=tr;let Le=a.fromEquirectangular(re);return re.dispose(),Le}catch(re){return rn.warn("\u68DA\u62CD HDRI \u52A0\u8F7D\u5931\u8D25\uFF0C\u7EE7\u7EED\u4F7F\u7528\u7A0B\u5E8F\u5316\u73AF\u5883\u53CD\u5C04",{error:re?.message||String(re)}),null}},[M,D,O,F]=await Promise.all([ip("./assets/models/",R),sp("./assets/models/",R),op("./assets/models/",R,{isMobile:n}),b()]),H=F?F.texture:d.texture;F&&(r.environment=F.texture,d.dispose()),a.dispose();let V=re=>{let Le=re>=.35?E.texture:H;r.environment!==Le&&(r.environment=Le)},N=Sp(S,w,{leftPageSurface:T.leftPageSurface,rightPageSurface:T.rightPageSurface,spineCenterGroup:T.spineCenterGroup},M,D,O),Q=Rp(r,S.softDotMap,{isMobile:n}),W=Pp(o,r,x),Z=Lp();r.add(T.deskGroup),r.add(T.bookRoot),r.add(N.worldRoot),cs(T.deskGroup),W.setTiltShift(0);let ae=Bp(r),ce=(re=!0)=>{let Le=Np({bookRoot:T.bookRoot,leftPageSurface:T.leftPageSurface,rightPageSurface:T.rightPageSurface,spineCenterGroup:T.spineCenterGroup,fxRoot:N.worldRoot,bookAngleDeg:X,bookHalfW:Co,bookDepth:ui,camera:x,label:`live angle=${X.toFixed(1)}`}),Ye=Le.filter(ht=>ht.visibleInCamera);return re&&ae.show(Ye),{total:Le.length,visible:Ye.length,findings:Ye}};window.__clippingKit={run:()=>ce(!1),highlight:()=>ce(!0),clear:()=>ae.clear()};let ne=!1;t.canvas.addEventListener("webglcontextlost",re=>{re.preventDefault(),ne=!0,rn.warn("WebGL \u4E0A\u4E0B\u6587\u4E22\u5931\uFF0C\u7B49\u5F85\u6D4F\u89C8\u5668\u6062\u590D"),e.showToast("\u56FE\u5F62\u6E32\u67D3\u4E0A\u4E0B\u6587\u6682\u65F6\u4E22\u5931\uFF0C\u6B63\u5728\u5C1D\u8BD5\u6062\u590D\u2026")}),t.canvas.addEventListener("webglcontextrestored",()=>{ne=!1,rn.info("WebGL \u4E0A\u4E0B\u6587\u5DF2\u6062\u590D\uFF0C\u91CD\u65B0\u7F16\u8BD1\u7740\u8272\u5668"),o.compile(r,x),e.showToast("\u753B\u9762\u5DF2\u6062\u590D")}),window.__perfStats=()=>({calls:o.info.render.calls,triangles:o.info.render.triangles,programs:o.info.programs?o.info.programs.length:0,geometries:o.info.memory.geometries,textures:o.info.memory.textures,contextLost:ne});let pe=14.2,X=52,oe={active:!0,from:52,to:180,t:0,dur:1.45},v=null,A=null,B=!1,G=!1,q=!0,le=0,$=0,Y={x:0,y:0},L=Q.applyHour(pe,N,N.state.steampunkProgress,N.state.constellationProgress),de=T.updateOpenAngle(X);N.state.openAngleDeg=X,N.setSteampunkPrewarmVisible(!0),o.compile(r,x),N.setSteampunkPrewarmVisible(!1),e.syncTimeUI(pe),e.syncBookUI(180),e.syncThemeUI(0,hl(0),"papercraft");function j(){let re=x.position.distanceTo(g.target);return 1+qe((Au-re)/(Au-Ru),0,1)*9}function _e(re){let Ye=(qe(re,1,10)-1)/9,ht=Fe(Au,Ru,Ye),lt=new U().subVectors(x.position,g.target).normalize();x.position.copy(g.target).addScaledVector(lt,ht),g.update()}function xe(re,Le,Ye=1.05){v={fromPos:x.position.clone(),toPos:new U(...re),fromTarget:g.target.clone(),toTarget:new U(...Le),t:0,dur:Ye}}function Ie(re,Le=1.65){oe={active:!0,from:X,to:qe(re,0,180),t:0,dur:Le},Z.playPaperRustle(),rn.info("\u64AD\u653E\u7ACB\u4F53\u4E66\u6298\u53E0\u52A8\u753B",{fromDeg:X,toDeg:re})}function Pe(re,Le={}){let Ye=Mn.find(kt=>kt.id===re);if(!Ye)return;X<150&&Ie(180,1.35),A=re,N.state.selectedLandmarkId=re;let ht=re==="train"?[N.getTrainPosition().x,.75,N.getTrainPosition().z]:[Ye.target[0],Ye.target[1]+N.getExplodedOffset(re==="tree"?"tree":re==="pond"?"terrain":"arch"),Ye.target[2]];if(!Le.skipFly){let kt=re==="train"?[ht[0]-4.2,3.8,ht[2]+5.2]:Ye.cameraPos;xe(kt,ht,1)}let Ct=(new U(...Ye.hotspotPos).project(x).x+1)*.5;e.openStoryCard(Ye,Ct),Z.playPaperRustle(),t.landmarkButtons.forEach(kt=>kt.classList.toggle("is-active",kt.dataset.landmark===re)),t.modeBadge.textContent=`\u805A\u7126 \xB7 ${Ye.shortName}`,rn.info("\u9009\u4E2D\u5730\u6807\u5E76\u5C55\u5F00\u6545\u4E8B\u5361",{landmarkId:re})}function k(){A=null,N.state.selectedLandmarkId=null,e.openStoryCard(null,0),t.landmarkButtons.forEach(re=>re.classList.remove("is-active")),G||(t.modeBadge.textContent=N.state.targetExplodedAmount>.05?"\u5206\u5C42\u62C6\u89E3\u4E2D":"\u81EA\u7531\u73AF\u7ED5")}function I(){k(),ge(),xe(Cu.toArray(),Pu.toArray(),1.05),X<170&&Ie(180,1.5),e.setDrawer("none",!1),rn.info("\u590D\u4F4D\u81F3\u5168\u666F\u89C6\u89D2")}function ie(){G=!0,q=!0,$=0,t.tourBar.hidden=!1,t.btnTourPlay.innerHTML=mt("pause"),t.modeBadge.textContent="\u7EB8\u827A\u6F2B\u6E38\u4E2D",Me(0),e.setDrawer("none",!1)}function ge(){G=!1,t.tourBar.hidden=!0,t.modeBadge.textContent=N.state.targetExplodedAmount>.05?"\u5206\u5C42\u62C6\u89E3\u4E2D":"\u81EA\u7531\u73AF\u7ED5"}function Me(re){le=(re%Mn.length+Mn.length)%Mn.length,$=0;let Le=Mn[le];t.tourStatus.textContent=`${Le.code} / 0${Mn.length} \xB7 ${Le.name}`,Pe(Le.id)}function K(re){pe=qe(re,6,24),V(N.state.constellationProgress),L=Q.applyHour(pe,N,N.state.steampunkProgress,N.state.constellationProgress),o.toneMappingExposure=Fe(.94,1.06,Math.max(N.state.steampunkProgress,N.state.constellationProgress)),W.setBloomForNight(L),e.syncTimeUI(pe)}W.setBloomForNight(L);function Se(re){if(re==="steampunk"&&!N.steampunkAvailable){e.showToast("\u84B8\u6C7D\u670B\u514B\u6A21\u578B\u5305\u672A\u52A0\u8F7D\uFF08\u8BF7\u901A\u8FC7\u672C\u5730 HTTP \u670D\u52A1\u6253\u5F00\uFF09");return}if(re==="constellation"&&!N.constellationAvailable){e.showToast("\u661F\u7A7A\u661F\u5EA7\u6A21\u578B\u5305\u672A\u52A0\u8F7D\uFF08\u8BF7\u901A\u8FC7\u672C\u5730 HTTP \u670D\u52A1\u6253\u5F00\uFF09");return}X<150&&Ie(180,1.35),N.setTheme(re),re==="constellation"?(Z.playCelestialMorph(!0),e.showToast("\u6B63\u5728\u70B9\u4EAE\u5341\u4E8C\u5BAB\u661F\u76D8\u4E0E\u94F6\u6CB3\uFF0C\u8FC7\u6E21\u81F3\u661F\u7A7A\u661F\u5EA7\u5947\u5883\u2026")):re==="steampunk"?(Z.playClockworkMorph(!0),e.showToast("\u6B63\u5728\u542F\u52A8\u53D1\u6761\u673A\u68B0\uFF0C\u8FC7\u6E21\u81F3\u84B8\u6C7D\u670B\u514B\u573A\u666F\u2026")):(Z.playCelestialMorph(!1),e.showToast("\u6B63\u5728\u6536\u8D77\u4E3B\u9898\u673A\u5173\uFF0C\u8FD8\u539F\u7AE5\u8BDD\u7EB8\u827A\u5723\u8BDE\u2026")),rn.info("\u89E6\u53D1\u573A\u666F\u98CE\u683C\u8FC7\u6E21",{themeId:re})}function ee(){let re=N.state.themeId;Se(re==="papercraft"?N.steampunkAvailable?"steampunk":"constellation":re==="steampunk"&&N.constellationAvailable?"constellation":"papercraft")}function he(re){let Le=Mn.find(ht=>ht.id===re);if(!Le)return;let Ye=N.triggerAction(Le.actionKind);e.showToast(Ye),Le.actionKind==="train-whistle"?Z.playTrainWhistle():Le.actionKind==="tree-music"?Z.playMusicChord():Le.actionKind==="market-cheer"||Le.actionKind==="pond-twirl"?Z.playBellBurst():Z.playPaperRustle(),rn.info("\u89E6\u53D1\u5730\u6807\u4E92\u52A8\u673A\u5173",{landmarkId:re,action:Le.actionKind})}t.btnLeftDrawer.addEventListener("click",()=>e.setDrawer("left",!0)),t.btnRightDrawer.addEventListener("click",()=>e.setDrawer("right",!0)),t.btnCloseLeft.addEventListener("click",()=>e.setDrawer("left",!1)),t.btnCloseRight.addEventListener("click",()=>e.setDrawer("right",!1)),t.drawerBackdrop.addEventListener("click",()=>e.setDrawer("none",!1)),t.btnToggleTheme.addEventListener("click",ee),t.themeButtons.forEach(re=>{re.addEventListener("click",()=>Se(re.dataset.themeBtn))}),t.sliderThemeMorph.addEventListener("input",re=>{let Le=Number(re.target.value)/100,Ye=N.state.activeStyleId||"steampunk";Ye==="steampunk"&&!N.steampunkAvailable&&Le>0||Ye==="constellation"&&!N.constellationAvailable&&Le>0||(N.setThemeProgress(Le,Ye),V(N.state.constellationProgress),L=Q.applyHour(pe,N,N.state.steampunkProgress,N.state.constellationProgress),o.toneMappingExposure=Fe(.94,1.06,Math.max(N.state.steampunkProgress,N.state.constellationProgress)),W.setBloomForNight(L),e.syncThemeUI(Le,hl(Le,Ye),N.state.themeId))}),t.btnToggleBook.addEventListener("click",()=>{let re=X<90?180:0;Ie(re,1.55),re===0&&k()}),t.btnToggleDayNight.addEventListener("click",()=>{let re=pe>=19?13.5:22;K(re),rn.info("\u4E00\u952E\u5207\u6362\u663C\u591C",{hour:re})}),t.btnToggleAudio.addEventListener("click",async()=>{let re=await Z.toggle();e.syncAudioUI(re),e.showToast(re?"\u5DF2\u5F00\u542F\u7A7A\u95F4\u516B\u97F3\u76D2\u4E0E\u51AC\u65E5\u97F3\u666F":"\u5DF2\u9759\u97F3\u7A7A\u95F4\u97F3\u666F")}),t.btnHelp.addEventListener("click",()=>{t.helpModal.hidden=!1}),t.btnHelpClose.addEventListener("click",()=>{t.helpModal.hidden=!0}),t.helpModal.addEventListener("click",re=>{re.target===t.helpModal&&(t.helpModal.hidden=!0)}),t.navButtons.forEach(re=>{re.addEventListener("click",()=>{t.navButtons.forEach(Ye=>Ye.classList.remove("is-active")),re.classList.add("is-active");let Le=re.dataset.nav;Le==="overview"?I():Le==="tour"?ie():Le==="sounds"?(N.state.showAudioNodes=!0,t.chkAudioNodes.checked=!0,Z.toggle(!0).then(Ye=>e.syncAudioUI(Ye)),t.sectionAudio.scrollIntoView({behavior:"smooth",block:"center"}),e.setDrawer("right",!0),e.showToast("\u5DF2\u6FC0\u6D3B 3D \u7A7A\u95F4\u97F3\u6E90\u8109\u51B2\u5149\u5708")):Le==="weather"&&(N.state.snowEnabled=!0,N.state.confettiMode=!N.state.confettiMode,t.chkSnow.checked=!0,t.chkConfetti.checked=N.state.confettiMode,t.sectionWeather.scrollIntoView({behavior:"smooth",block:"center"}),e.showToast(N.state.confettiMode?"\u5DF2\u5207\u6362\u4E3A\u526A\u7EB8\u5F69\u5C51\u6C1B\u56F4":"\u5DF2\u5207\u6362\u4E3A\u51AC\u65E5\u7ED2\u96EA\u6C1B\u56F4"))})}),t.landmarkButtons.forEach(re=>{re.addEventListener("click",()=>{Pe(re.dataset.landmark),e.setDrawer("none",!1)})}),t.btnTourPrev.addEventListener("click",()=>Me(le-1)),t.btnTourNext.addEventListener("click",()=>Me(le+1)),t.btnTourExit.addEventListener("click",()=>{ge(),k()}),t.btnTourPlay.addEventListener("click",()=>{q=!q,t.btnTourPlay.innerHTML=mt(q?"pause":"play")}),t.btnCardClose.addEventListener("click",k),t.btnCardAction.addEventListener("click",()=>{A&&he(A)}),t.btnCardSound.addEventListener("click",async()=>{if(!Z.state.enabled){let re=await Z.toggle(!0);e.syncAudioUI(re)}A==="train"?Z.playTrainWhistle():A==="tree"?Z.playMusicChord():Z.playBellBurst()}),t.btnCompass.addEventListener("click",()=>{let re=x.position.distanceTo(g.target),Le=g.getPolarAngle(),Ye=g.target.clone(),ht=[Ye.x,Ye.y+Math.cos(Le)*re,Ye.z+Math.sin(Le)*re];xe(ht,Ye.toArray(),.75)}),t.btnZoomIn.addEventListener("click",()=>_e(j()+1)),t.btnZoomOut.addEventListener("click",()=>_e(j()-1)),t.btnResetView.addEventListener("click",I),t.btnAutoOrbit.addEventListener("click",()=>{g.autoRotate=!g.autoRotate,t.btnAutoOrbit.setAttribute("aria-pressed",String(g.autoRotate)),t.btnAutoOrbit.classList.toggle("is-active",g.autoRotate)}),t.btnReplayOpen.addEventListener("click",()=>{k(),X=0,T.updateOpenAngle(0),N.state.openAngleDeg=0,Ie(180,2)}),t.btnDockHome.addEventListener("click",I);let we=re=>{B=re!==void 0?re:!B,N.setFoldBlueprintVisible(B),t.chkBlueprint.checked=B,t.btnDockBlueprint.setAttribute("aria-pressed",String(B)),t.btnDockBlueprint.classList.toggle("is-active",B),rn.info("\u5207\u6362\u6298\u75D5\u88C1\u5207\u84DD\u56FE",{visible:B})};t.btnDockBlueprint.addEventListener("click",()=>we()),t.chkBlueprint.addEventListener("change",re=>we(re.target.checked)),t.sliderTime.addEventListener("input",re=>K(Number(re.target.value))),t.timeMarks.forEach(re=>{re.addEventListener("click",()=>{K(Number(re.dataset.hour)),rn.info("\u5207\u6362\u663C\u591C\u5173\u952E\u5E27",{label:re.textContent,hour:Number(re.dataset.hour)})})}),t.sliderBookAngle.addEventListener("input",re=>{oe.active=!1,X=Number(re.target.value),de=T.updateOpenAngle(X),N.state.openAngleDeg=X,e.syncBookUI(X)});let me=re=>{let Le=qe(re,0,100),Ye=N.state.targetExplodedAmount<=.05;Le>5&&X<176&&Ie(180,.9),N.state.targetExplodedAmount=Le/100,t.sliderExploded.value=String(Le),t.valExploded.textContent=`${Le}%`,t.chkExploded.checked=Le>2,!A&&!G&&(t.modeBadge.textContent=Le>5?"\u5206\u5C42\u62C6\u89E3\u4E2D":"\u81EA\u7531\u73AF\u7ED5"),Ye&&Le>=50?(k(),xe(Nv.toArray(),Bv.toArray(),.9)):!Ye&&Le===0&&!A&&xe(Cu.toArray(),Pu.toArray(),.85)};t.chkExploded.addEventListener("change",re=>me(re.target.checked?100:0)),t.sliderExploded.addEventListener("input",re=>me(Number(re.target.value))),t.sliderZoom.addEventListener("input",re=>_e(Number(re.target.value))),t.sliderDof.addEventListener("input",re=>{let Le=Number(re.target.value);t.valDof.textContent=`${Le}%`,W.setTiltShift(Le/100)}),t.sliderRpm.addEventListener("input",re=>{let Le=Number(re.target.value);N.state.rpm=Le,t.valRpm.textContent=`${Le} RPM`}),t.btnKineticsPlay.addEventListener("click",()=>{N.state.playing=!N.state.playing,t.btnKineticsPlay.innerHTML=`${mt(N.state.playing?"pause":"play")}<span>${N.state.playing?"\u6682\u505C\u673A\u5173":"\u542F\u52A8\u673A\u5173"}</span>`,rn.info("\u5207\u6362\u673A\u5173\u542F\u505C",{playing:N.state.playing})}),t.btnTrainWhistle.addEventListener("click",()=>he("train")),t.chkSnow.addEventListener("change",re=>{N.state.snowEnabled=re.target.checked}),t.chkConfetti.addEventListener("change",re=>{N.state.confettiMode=re.target.checked}),t.sliderSnowDensity.addEventListener("input",re=>{let Le=Number(re.target.value);N.state.snowDensity=Le/100,t.valSnowDensity.textContent=`${Le}%`}),t.sliderWind.addEventListener("input",re=>{let Le=Number(re.target.value);N.state.windSpeed=Le/100,t.valWind.textContent=`${Le}%`}),t.chkAudioNodes.addEventListener("change",re=>{N.state.showAudioNodes=re.target.checked});let Ce=(re,Le,Ye)=>{re.addEventListener("input",ht=>{let lt=Number(ht.target.value);Le.textContent=`${lt}%`,Z.setVolumes({[Ye]:lt/100})})};Ce(t.sliderVolMaster,t.valVolMaster,"master"),Ce(t.sliderVolMusic,t.valVolMusic,"music"),Ce(t.sliderVolAmbient,t.valVolAmbient,"ambient"),Ce(t.sliderVolSfx,t.valVolSfx,"sfx");let He=new Xa,Ge=new Te,Ne=(re,Le)=>{let Ye=t.canvas.getBoundingClientRect();Ge.x=(re-Ye.left)/Ye.width*2-1,Ge.y=-((Le-Ye.top)/Ye.height)*2+1,He.setFromCamera(Ge,x);let ht=He.intersectObjects(N.interactiveMeshes,!1);return ht.length>0&&ht[0].object.userData.landmarkId||null};t.canvas.addEventListener("pointerdown",re=>{Y={x:re.clientX,y:re.clientY},v=null}),t.canvas.addEventListener("pointerup",re=>{if(Math.hypot(re.clientX-Y.x,re.clientY-Y.y)>6)return;let Ye=Ne(re.clientX,re.clientY);Ye&&Pe(Ye)});let Xe=0;t.canvas.addEventListener("pointermove",re=>{if(re.buttons!==0||N.state.themeAnimActive||oe.active)return;let Le=performance.now();if(Le-Xe<60)return;Xe=Le;let Ye=Ne(re.clientX,re.clientY);t.canvas.style.cursor=Ye?"pointer":"grab"}),t.canvas.addEventListener("dblclick",re=>{let Le=Ne(re.clientX,re.clientY);Le?Pe(Le):I()}),window.addEventListener("keydown",re=>{if(!(re.target&&["INPUT","TEXTAREA"].includes(re.target.tagName)))if(re.key==="Escape")t.helpModal.hidden?A&&k():t.helpModal.hidden=!0;else if(re.code==="Space")re.preventDefault(),t.btnKineticsPlay.click();else if(re.key==="t"||re.key==="T")ee();else if(re.key>="1"&&re.key<="6"){let Le=Number(re.key)-1;Mn[Le]&&Pe(Mn[Le].id)}else G&&re.key==="ArrowRight"?Me(le+1):G&&re.key==="ArrowLeft"&&Me(le-1)}),new URLSearchParams(window.location.search).get("clipping")==="1"&&window.setTimeout(()=>{let re=ce(!0);rn.info("\u7A7F\u6A21\u8C03\u8BD5\u6A21\u5F0F\u626B\u63CF\u5B8C\u6210",{visible:re.visible,total:re.total})},1800);let Ae=window.innerWidth<=1120,tt=1280,z=720;function ue(){let re=window.innerWidth<=1120;re&&!Ae&&e.setDrawer("none",!1),Ae=re;let Le=t.viewport.getBoundingClientRect(),Ye=Math.max(1,Math.floor(Le.width)),ht=Math.max(1,Math.floor(Le.height)),lt=Math.min(window.devicePixelRatio||1,s),Ct=Ye/ht;tt=Ye,z=ht,x.aspect=Ct,x.fov=Ct<.75?56:Ct<1?48:36,x.updateProjectionMatrix(),o.setPixelRatio(lt),o.setSize(Ye,ht,!1),W.resize(Ye,ht,lt)}new ResizeObserver(ue).observe(t.viewport),window.addEventListener("resize",ue),ue();let fe=new U,De=new To,Be=0;function Ke(){let re=N.state.explodedAmount>.25;for(let Le of t.explodedLabelEls)if(Le.el.hidden=!re,!!re)if(fe.set(Le.layer.labelPos[0],Le.layer.offsetY*N.state.explodedAmount+.5,Le.layer.labelPos[2]),fe.project(x),fe.z>-1&&fe.z<1){let Ye=qe((fe.x*.5+.5)*tt,86,tt-86),ht=qe((-fe.y*.5+.5)*z,26,z-26);Le.el.style.transform=`translate(${Ye.toFixed(1)}px, ${ht.toFixed(1)}px) translate(-50%, -50%)`}else Le.el.hidden=!0}let yt=null,At=document.hidden,ft=0,at=!1;g.addEventListener("start",()=>{at=!0}),g.addEventListener("end",()=>{at=!1});function Qt(){At||yt!==null||(yt=requestAnimationFrame(pn))}document.addEventListener("visibilitychange",()=>{At=document.hidden,At?yt!==null&&(cancelAnimationFrame(yt),yt=null):(De.getDelta(),Qt())});let an=0;function pn(re=0){if(yt=null,At||(Qt(),!(at||oe.active||!!v||g.autoRotate||N.state.themeAnimActive)&&re-ft<31))return;ft=re;let Ye=Math.min(De.getDelta(),.06),ht=De.elapsedTime;if(oe.active){oe.t+=Ye/oe.dur;let mn=Fh(Math.min(1,oe.t));X=Fe(oe.from,oe.to,mn),de=T.updateOpenAngle(X),N.state.openAngleDeg=X,oe.t>=1?(oe.active=!1,X=oe.to,de=T.updateOpenAngle(X),e.syncBookUI(X)):ht-Be>.08&&e.syncBookUI(X)}if(v){v.t+=Ye/v.dur;let mn=Fh(Math.min(1,v.t));x.position.lerpVectors(v.fromPos,v.toPos,mn),g.target.lerpVectors(v.fromTarget,v.toTarget,mn),v.t>=1&&(v=null)}g.target.x=qe(g.target.x,-7,7),g.target.z=qe(g.target.z,-6,6),g.target.y=qe(g.target.y,.2,4.5),g.update(),G&&q&&($+=Ye,$>6.5&&Me(le+1));let lt=N.state.steampunkProgress,Ct=N.state.constellationProgress;if(Q.update(ht),N.update(Ye,ht,L,de),Math.abs(N.state.steampunkProgress-lt)>1e-5||Math.abs(N.state.constellationProgress-Ct)>1e-5){let mn=N.state.themeProgress,vi=N.state.activeStyleId;V(N.state.constellationProgress),L=Q.applyHour(pe,N,N.state.steampunkProgress,N.state.constellationProgress),o.toneMappingExposure=Fe(.94,1.06,Math.max(N.state.steampunkProgress,N.state.constellationProgress)),W.setBloomForNight(L),(!N.state.themeAnimActive||re-Be>65)&&(Be=re,e.syncThemeUI(mn,hl(mn,vi),N.state.themeId))}an++;let kt=oe.active||N.state.themeAnimActive?3:6;if(an>=kt&&(an=0,o.shadowMap.needsUpdate=!0),W.render(),Ke(),Z.state.enabled){let mn=x.position.distanceTo(g.target);Z.updateSpatial(mn),Z.drawWaveform(t.waveform,ht)}ht-Be>.08&&(Be=ht,e.syncCameraHud(g.getAzimuthalAngle(),g.getPolarAngle(),j()))}rn.info("\u7EB8\u827A\u7AE5\u8BDD\u5FAE\u7F29\u5723\u8BDE\u666F\u89C2\u521D\u59CB\u5316\u5B8C\u6210",{landmarks:Mn.length,layers:fn.length,glbLoaded:!!M}),Qt()}Uv();})();
